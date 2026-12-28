var Jc=Object.defineProperty;var Qc=(t,e,n)=>e in t?Jc(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var en=(t,e,n)=>Qc(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();/**
* @vue/shared v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function gr(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Ce={},ss=[],Qt=()=>{},Tl=()=>!1,Fo=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Vo=t=>t.startsWith("onUpdate:"),tt=Object.assign,vr=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Zc=Object.prototype.hasOwnProperty,Re=(t,e)=>Zc.call(t,e),ge=Array.isArray,os=t=>Xs(t)==="[object Map]",Ho=t=>Xs(t)==="[object Set]",Qr=t=>Xs(t)==="[object Date]",xe=t=>typeof t=="function",Fe=t=>typeof t=="string",Bt=t=>typeof t=="symbol",je=t=>t!==null&&typeof t=="object",Ol=t=>(je(t)||xe(t))&&xe(t.then)&&xe(t.catch),_l=Object.prototype.toString,Xs=t=>_l.call(t),ed=t=>Xs(t).slice(8,-1),Ml=t=>Xs(t)==="[object Object]",br=t=>Fe(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,_s=gr(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Uo=t=>{const e=Object.create(null);return n=>e[n]||(e[n]=t(n))},td=/-\w/g,ft=Uo(t=>t.replace(td,e=>e.slice(1).toUpperCase())),nd=/\B([A-Z])/g,gn=Uo(t=>t.replace(nd,"-$1").toLowerCase()),zo=Uo(t=>t.charAt(0).toUpperCase()+t.slice(1)),da=Uo(t=>t?`on${zo(t)}`:""),ot=(t,e)=>!Object.is(t,e),go=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},Rl=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},qo=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let Zr;const Ko=()=>Zr||(Zr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Tt(t){if(ge(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],o=Fe(s)?rd(s):Tt(s);if(o)for(const a in o)e[a]=o[a]}return e}else if(Fe(t)||je(t))return t}const sd=/;(?![^(]*\))/g,od=/:([^]+)/,ad=/\/\*[^]*?\*\//g;function rd(t){const e={};return t.replace(ad,"").split(sd).forEach(n=>{if(n){const s=n.split(od);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function fe(t){let e="";if(Fe(t))e=t;else if(ge(t))for(let n=0;n<t.length;n++){const s=fe(t[n]);s&&(e+=s+" ")}else if(je(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const id="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",ld=gr(id);function jl(t){return!!t||t===""}function ud(t,e){if(t.length!==e.length)return!1;let n=!0;for(let s=0;n&&s<t.length;s++)n=Ys(t[s],e[s]);return n}function Ys(t,e){if(t===e)return!0;let n=Qr(t),s=Qr(e);if(n||s)return n&&s?t.getTime()===e.getTime():!1;if(n=Bt(t),s=Bt(e),n||s)return t===e;if(n=ge(t),s=ge(e),n||s)return n&&s?ud(t,e):!1;if(n=je(t),s=je(e),n||s){if(!n||!s)return!1;const o=Object.keys(t).length,a=Object.keys(e).length;if(o!==a)return!1;for(const r in t){const i=t.hasOwnProperty(r),l=e.hasOwnProperty(r);if(i&&!l||!i&&l||!Ys(t[r],e[r]))return!1}}return String(t)===String(e)}function cd(t,e){return t.findIndex(n=>Ys(n,e))}const Il=t=>!!(t&&t.__v_isRef===!0),M=t=>Fe(t)?t:t==null?"":ge(t)||je(t)&&(t.toString===_l||!xe(t.toString))?Il(t)?M(t.value):JSON.stringify(t,Dl,2):String(t),Dl=(t,e)=>Il(e)?Dl(t,e.value):os(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,o],a)=>(n[pa(s,a)+" =>"]=o,n),{})}:Ho(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>pa(n))}:Bt(e)?pa(e):je(e)&&!ge(e)&&!Ml(e)?String(e):e,pa=(t,e="")=>{var n;return Bt(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ge;class dd{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Ge&&(Ge.active?(this.parent=Ge,this.index=(Ge.scopes||(Ge.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const o=this.scopes.slice();for(e=0,n=o.length;e<n;e++)o[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=Ge;try{return Ge=this,e()}finally{Ge=n}}}on(){++this._on===1&&(this.prevScope=Ge,Ge=this)}off(){if(this._on>0&&--this._on===0){if(Ge===this)Ge=this.prevScope;else{let e=Ge;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const o=this.scopes.slice();for(n=0,s=o.length;n<s;n++)o[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function pd(){return Ge}function Go(t,e=!1){Ge&&Ge.cleanups.push(t)}let Le;const fa=new WeakSet;class Ll{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ge&&(Ge.active?Ge.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,fa.has(this)&&(fa.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Nl(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,ei(this),Bl(this);const e=Le,n=Dt;Le=this,Dt=!0;try{return this.fn()}finally{Fl(this),Le=e,Dt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)xr(e);this.deps=this.depsTail=void 0,ei(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?fa.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){La(this)&&this.run()}get dirty(){return La(this)}}let Pl=0,Ms,Rs;function Nl(t,e=!1){if(t.flags|=8,e){t.next=Rs,Rs=t;return}t.next=Ms,Ms=t}function yr(){Pl++}function wr(){if(--Pl>0)return;if(Rs){let e=Rs;for(Rs=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;Ms;){let e=Ms;for(Ms=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function Bl(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Fl(t){let e,n=t.depsTail,s=n;for(;s;){const o=s.prevDep;s.version===-1?(s===n&&(n=o),xr(s),fd(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=o}t.deps=e,t.depsTail=n}function La(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Vl(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Vl(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Bs)||(t.globalVersion=Bs,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!La(t))))return;t.flags|=2;const e=t.dep,n=Le,s=Dt;Le=t,Dt=!0;try{Bl(t);const o=t.fn(t._value);(e.version===0||ot(o,t._value))&&(t.flags|=128,t._value=o,e.version++)}catch(o){throw e.version++,o}finally{Le=n,Dt=s,Fl(t),t.flags&=-3}}function xr(t,e=!1){const{dep:n,prevSub:s,nextSub:o}=t;if(s&&(s.nextSub=o,t.prevSub=void 0),o&&(o.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let a=n.computed.deps;a;a=a.nextDep)xr(a,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function fd(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Dt=!0;const Hl=[];function dn(){Hl.push(Dt),Dt=!1}function pn(){const t=Hl.pop();Dt=t===void 0?!0:t}function ei(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Le;Le=void 0;try{e()}finally{Le=n}}}let Bs=0;class hd{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Wo{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Le||!Dt||Le===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Le)n=this.activeLink=new hd(Le,this),Le.deps?(n.prevDep=Le.depsTail,Le.depsTail.nextDep=n,Le.depsTail=n):Le.deps=Le.depsTail=n,Ul(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Le.depsTail,n.nextDep=void 0,Le.depsTail.nextDep=n,Le.depsTail=n,Le.deps===n&&(Le.deps=s)}return n}trigger(e){this.version++,Bs++,this.notify(e)}notify(e){yr();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{wr()}}}function Ul(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)Ul(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Pa=new WeakMap,Un=Symbol(""),Na=Symbol(""),Fs=Symbol("");function ut(t,e,n){if(Dt&&Le){let s=Pa.get(t);s||Pa.set(t,s=new Map);let o=s.get(n);o||(s.set(n,o=new Wo),o.map=s,o.key=n),o.track()}}function ln(t,e,n,s,o,a){const r=Pa.get(t);if(!r){Bs++;return}const i=l=>{l&&l.trigger()};if(yr(),e==="clear")r.forEach(i);else{const l=ge(t),u=l&&br(n);if(l&&n==="length"){const c=Number(s);r.forEach((d,p)=>{(p==="length"||p===Fs||!Bt(p)&&p>=c)&&i(d)})}else switch((n!==void 0||r.has(void 0))&&i(r.get(n)),u&&i(r.get(Fs)),e){case"add":l?u&&i(r.get("length")):(i(r.get(Un)),os(t)&&i(r.get(Na)));break;case"delete":l||(i(r.get(Un)),os(t)&&i(r.get(Na)));break;case"set":os(t)&&i(r.get(Un));break}}wr()}function Yn(t){const e=Me(t);return e===t?e:(ut(e,"iterate",Fs),Mt(t)?e:e.map(Ft))}function Xo(t){return ut(t=Me(t),"iterate",Fs),t}function Xt(t,e){return fn(t)?ds(zn(t)?Ft(e):e):Ft(e)}const md={__proto__:null,[Symbol.iterator](){return ha(this,Symbol.iterator,t=>Xt(this,t))},concat(...t){return Yn(this).concat(...t.map(e=>ge(e)?Yn(e):e))},entries(){return ha(this,"entries",t=>(t[1]=Xt(this,t[1]),t))},every(t,e){return tn(this,"every",t,e,void 0,arguments)},filter(t,e){return tn(this,"filter",t,e,n=>n.map(s=>Xt(this,s)),arguments)},find(t,e){return tn(this,"find",t,e,n=>Xt(this,n),arguments)},findIndex(t,e){return tn(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return tn(this,"findLast",t,e,n=>Xt(this,n),arguments)},findLastIndex(t,e){return tn(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return tn(this,"forEach",t,e,void 0,arguments)},includes(...t){return ma(this,"includes",t)},indexOf(...t){return ma(this,"indexOf",t)},join(t){return Yn(this).join(t)},lastIndexOf(...t){return ma(this,"lastIndexOf",t)},map(t,e){return tn(this,"map",t,e,void 0,arguments)},pop(){return ks(this,"pop")},push(...t){return ks(this,"push",t)},reduce(t,...e){return ti(this,"reduce",t,e)},reduceRight(t,...e){return ti(this,"reduceRight",t,e)},shift(){return ks(this,"shift")},some(t,e){return tn(this,"some",t,e,void 0,arguments)},splice(...t){return ks(this,"splice",t)},toReversed(){return Yn(this).toReversed()},toSorted(t){return Yn(this).toSorted(t)},toSpliced(...t){return Yn(this).toSpliced(...t)},unshift(...t){return ks(this,"unshift",t)},values(){return ha(this,"values",t=>Xt(this,t))}};function ha(t,e,n){const s=Xo(t),o=s[e]();return s!==t&&!Mt(t)&&(o._next=o.next,o.next=()=>{const a=o._next();return a.done||(a.value=n(a.value)),a}),o}const gd=Array.prototype;function tn(t,e,n,s,o,a){const r=Xo(t),i=r!==t&&!Mt(t),l=r[e];if(l!==gd[e]){const d=l.apply(t,a);return i?Ft(d):d}let u=n;r!==t&&(i?u=function(d,p){return n.call(this,Xt(t,d),p,t)}:n.length>2&&(u=function(d,p){return n.call(this,d,p,t)}));const c=l.call(r,u,s);return i&&o?o(c):c}function ti(t,e,n,s){const o=Xo(t),a=o!==t&&!Mt(t);let r=n,i=!1;o!==t&&(a?(i=s.length===0,r=function(u,c,d){return i&&(i=!1,u=Xt(t,u)),n.call(this,u,Xt(t,c),d,t)}):n.length>3&&(r=function(u,c,d){return n.call(this,u,c,d,t)}));const l=o[e](r,...s);return i?Xt(t,l):l}function ma(t,e,n){const s=Me(t);ut(s,"iterate",Fs);const o=s[e](...n);return(o===-1||o===!1)&&$r(n[0])?(n[0]=Me(n[0]),s[e](...n)):o}function ks(t,e,n=[]){dn(),yr();const s=Me(t)[e].apply(t,n);return wr(),pn(),s}const vd=gr("__proto__,__v_isRef,__isVue"),zl=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Bt));function bd(t){Bt(t)||(t=String(t));const e=Me(this);return ut(e,"has",t),e.hasOwnProperty(t)}class ql{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const o=this._isReadonly,a=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return a;if(n==="__v_raw")return s===(o?a?Td:Xl:a?Wl:Gl).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const r=ge(e);if(!o){let l;if(r&&(l=md[n]))return l;if(n==="hasOwnProperty")return bd}const i=Reflect.get(e,n,ht(e)?e:s);if((Bt(n)?zl.has(n):vd(n))||(o||ut(e,"get",n),a))return i;if(ht(i)){const l=r&&br(n)?i:i.value;return o&&je(l)?Fa(l):l}return je(i)?o?Fa(i):Pe(i):i}}class Kl extends ql{constructor(e=!1){super(!1,e)}set(e,n,s,o){let a=e[n];const r=ge(e)&&br(n);if(!this._isShallow){const u=fn(a);if(!Mt(s)&&!fn(s)&&(a=Me(a),s=Me(s)),!r&&ht(a)&&!ht(s))return u||(a.value=s),!0}const i=r?Number(n)<e.length:Re(e,n),l=Reflect.set(e,n,s,ht(e)?e:o);return e===Me(o)&&l&&(i?ot(s,a)&&ln(e,"set",n,s):ln(e,"add",n,s)),l}deleteProperty(e,n){const s=Re(e,n);e[n];const o=Reflect.deleteProperty(e,n);return o&&s&&ln(e,"delete",n,void 0),o}has(e,n){const s=Reflect.has(e,n);return(!Bt(n)||!zl.has(n))&&ut(e,"has",n),s}ownKeys(e){return ut(e,"iterate",ge(e)?"length":Un),Reflect.ownKeys(e)}}class yd extends ql{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const wd=new Kl,xd=new yd,kd=new Kl(!0);const Ba=t=>t,no=t=>Reflect.getPrototypeOf(t);function Sd(t,e,n){return function(...s){const o=this.__v_raw,a=Me(o),r=os(a),i=t==="entries"||t===Symbol.iterator&&r,l=t==="keys"&&r,u=o[t](...s),c=n?Ba:e?ds:Ft;return!e&&ut(a,"iterate",l?Na:Un),tt(Object.create(u),{next(){const{value:d,done:p}=u.next();return p?{value:d,done:p}:{value:i?[c(d[0]),c(d[1])]:c(d),done:p}}})}}function so(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function $d(t,e){const n={get(o){const a=this.__v_raw,r=Me(a),i=Me(o);t||(ot(o,i)&&ut(r,"get",o),ut(r,"get",i));const{has:l}=no(r),u=e?Ba:t?ds:Ft;if(l.call(r,o))return u(a.get(o));if(l.call(r,i))return u(a.get(i));a!==r&&a.get(o)},get size(){const o=this.__v_raw;return!t&&ut(Me(o),"iterate",Un),o.size},has(o){const a=this.__v_raw,r=Me(a),i=Me(o);return t||(ot(o,i)&&ut(r,"has",o),ut(r,"has",i)),o===i?a.has(o):a.has(o)||a.has(i)},forEach(o,a){const r=this,i=r.__v_raw,l=Me(i),u=e?Ba:t?ds:Ft;return!t&&ut(l,"iterate",Un),i.forEach((c,d)=>o.call(a,u(c),u(d),r))}};return tt(n,t?{add:so("add"),set:so("set"),delete:so("delete"),clear:so("clear")}:{add(o){const a=Me(this),r=no(a),i=Me(o),l=!e&&!Mt(o)&&!fn(o)?i:o;return r.has.call(a,l)||ot(o,l)&&r.has.call(a,o)||ot(i,l)&&r.has.call(a,i)||(a.add(l),ln(a,"add",l,l)),this},set(o,a){!e&&!Mt(a)&&!fn(a)&&(a=Me(a));const r=Me(this),{has:i,get:l}=no(r);let u=i.call(r,o);u||(o=Me(o),u=i.call(r,o));const c=l.call(r,o);return r.set(o,a),u?ot(a,c)&&ln(r,"set",o,a):ln(r,"add",o,a),this},delete(o){const a=Me(this),{has:r,get:i}=no(a);let l=r.call(a,o);l||(o=Me(o),l=r.call(a,o)),i&&i.call(a,o);const u=a.delete(o);return l&&ln(a,"delete",o,void 0),u},clear(){const o=Me(this),a=o.size!==0,r=o.clear();return a&&ln(o,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=Sd(o,t,e)}),n}function kr(t,e){const n=$d(t,e);return(s,o,a)=>o==="__v_isReactive"?!t:o==="__v_isReadonly"?t:o==="__v_raw"?s:Reflect.get(Re(n,o)&&o in s?n:s,o,a)}const Ed={get:kr(!1,!1)},Cd={get:kr(!1,!0)},Ad={get:kr(!0,!1)};const Gl=new WeakMap,Wl=new WeakMap,Xl=new WeakMap,Td=new WeakMap;function Od(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Pe(t){return fn(t)?t:Sr(t,!1,wd,Ed,Gl)}function Yl(t){return Sr(t,!1,kd,Cd,Wl)}function Fa(t){return Sr(t,!0,xd,Ad,Xl)}function Sr(t,e,n,s,o){if(!je(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const a=o.get(t);if(a)return a;const r=Od(ed(t));if(r===0)return t;const i=new Proxy(t,r===2?s:n);return o.set(t,i),i}function zn(t){return fn(t)?zn(t.__v_raw):!!(t&&t.__v_isReactive)}function fn(t){return!!(t&&t.__v_isReadonly)}function Mt(t){return!!(t&&t.__v_isShallow)}function $r(t){return t?!!t.__v_raw:!1}function Me(t){const e=t&&t.__v_raw;return e?Me(e):t}function _d(t){return!Re(t,"__v_skip")&&Object.isExtensible(t)&&Rl(t,"__v_skip",!0),t}const Ft=t=>je(t)?Pe(t):t,ds=t=>je(t)?Fa(t):t;function ht(t){return t?t.__v_isRef===!0:!1}function B(t){return Jl(t,!1)}function Er(t){return Jl(t,!0)}function Jl(t,e){return ht(t)?t:new Md(t,e)}class Md{constructor(e,n){this.dep=new Wo,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:Me(e),this._value=n?e:Ft(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||Mt(e)||fn(e);e=s?e:Me(e),ot(e,n)&&(this._rawValue=e,this._value=s?e:Ft(e),this.dep.trigger())}}function f(t){return ht(t)?t.value:t}const Rd={get:(t,e,n)=>e==="__v_raw"?t:f(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const o=t[e];return ht(o)&&!ht(n)?(o.value=n,!0):Reflect.set(t,e,n,s)}};function Ql(t){return zn(t)?t:new Proxy(t,Rd)}class jd{constructor(e){this.__v_isRef=!0,this._value=void 0;const n=this.dep=new Wo,{get:s,set:o}=e(n.track.bind(n),n.trigger.bind(n));this._get=s,this._set=o}get value(){return this._value=this._get()}set value(e){this._set(e)}}function Id(t){return new jd(t)}class Dd{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Wo(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Bs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Le!==this)return Nl(this,!0),!0}get value(){const e=this.dep.track();return Vl(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Ld(t,e,n=!1){let s,o;return xe(t)?s=t:(s=t.get,o=t.set),new Dd(s,o,n)}const oo={},ko=new WeakMap;let Nn;function Pd(t,e=!1,n=Nn){if(n){let s=ko.get(n);s||ko.set(n,s=[]),s.push(t)}}function Nd(t,e,n=Ce){const{immediate:s,deep:o,once:a,scheduler:r,augmentJob:i,call:l}=n,u=E=>o?E:Mt(E)||o===!1||o===0?un(E,1):un(E);let c,d,p,m,b=!1,g=!1;if(ht(t)?(d=()=>t.value,b=Mt(t)):zn(t)?(d=()=>u(t),b=!0):ge(t)?(g=!0,b=t.some(E=>zn(E)||Mt(E)),d=()=>t.map(E=>{if(ht(E))return E.value;if(zn(E))return u(E);if(xe(E))return l?l(E,2):E()})):xe(t)?e?d=l?()=>l(t,2):t:d=()=>{if(p){dn();try{p()}finally{pn()}}const E=Nn;Nn=c;try{return l?l(t,3,[m]):t(m)}finally{Nn=E}}:d=Qt,e&&o){const E=d,R=o===!0?1/0:o;d=()=>un(E(),R)}const y=pd(),v=()=>{c.stop(),y&&y.active&&vr(y.effects,c)};if(a&&e){const E=e;e=(...R)=>{const j=E(...R);return v(),j}}let x=g?new Array(t.length).fill(oo):oo;const S=E=>{if(!(!(c.flags&1)||!c.dirty&&!E))if(e){const R=c.run();if(E||o||b||(g?R.some((j,z)=>ot(j,x[z])):ot(R,x))){p&&p();const j=Nn;Nn=c;try{const z=[R,x===oo?void 0:g&&x[0]===oo?[]:x,m];x=R,l?l(e,3,z):e(...z)}finally{Nn=j}}}else c.run()};return i&&i(S),c=new Ll(d),c.scheduler=r?()=>r(S,!1):S,m=E=>Pd(E,!1,c),p=c.onStop=()=>{const E=ko.get(c);if(E){if(l)l(E,4);else for(const R of E)R();ko.delete(c)}},e?s?S(!0):x=c.run():r?r(S.bind(null,!0),!0):c.run(),v.pause=c.pause.bind(c),v.resume=c.resume.bind(c),v.stop=v,v}function un(t,e=1/0,n){if(e<=0||!je(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,ht(t))un(t.value,e,n);else if(ge(t))for(let s=0;s<t.length;s++)un(t[s],e,n);else if(Ho(t)||os(t))t.forEach(s=>{un(s,e,n)});else if(Ml(t)){for(const s in t)un(t[s],e,n);for(const s of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,s)&&un(t[s],e,n)}return t}/**
* @vue/runtime-core v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Js(t,e,n,s){try{return s?t(...s):t()}catch(o){Yo(o,e,n)}}function Vt(t,e,n,s){if(xe(t)){const o=Js(t,e,n,s);return o&&Ol(o)&&o.catch(a=>{Yo(a,e,n)}),o}if(ge(t)){const o=[];for(let a=0;a<t.length;a++)o.push(Vt(t[a],e,n,s));return o}}function Yo(t,e,n,s=!0){const o=e?e.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:r}=e&&e.appContext.config||Ce;if(e){let i=e.parent;const l=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;i;){const c=i.ec;if(c){for(let d=0;d<c.length;d++)if(c[d](t,l,u)===!1)return}i=i.parent}if(a){dn(),Js(a,null,10,[t,l,u]),pn();return}}Bd(t,n,o,s,r)}function Bd(t,e,n,s=!0,o=!1){if(o)throw t;console.error(t)}const bt=[];let Wt=-1;const as=[];let Cn=null,Qn=0;const Zl=Promise.resolve();let So=null;function ms(t){const e=So||Zl;return t?e.then(this?t.bind(this):t):e}function Fd(t){let e=Wt+1,n=bt.length;for(;e<n;){const s=e+n>>>1,o=bt[s],a=Vs(o);a<t||a===t&&o.flags&2?e=s+1:n=s}return e}function Cr(t){if(!(t.flags&1)){const e=Vs(t),n=bt[bt.length-1];!n||!(t.flags&2)&&e>=Vs(n)?bt.push(t):bt.splice(Fd(e),0,t),t.flags|=1,eu()}}function eu(){So||(So=Zl.then(nu))}function Vd(t){ge(t)?as.push(...t):Cn&&t.id===-1?Cn.splice(Qn+1,0,t):t.flags&1||(as.push(t),t.flags|=1),eu()}function ni(t,e,n=Wt+1){for(;n<bt.length;n++){const s=bt[n];if(s&&s.flags&2){if(t&&s.id!==t.uid)continue;bt.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function tu(t){if(as.length){const e=[...new Set(as)].sort((n,s)=>Vs(n)-Vs(s));if(as.length=0,Cn){Cn.push(...e);return}for(Cn=e,Qn=0;Qn<Cn.length;Qn++){const n=Cn[Qn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Cn=null,Qn=0}}const Vs=t=>t.id==null?t.flags&2?-1:1/0:t.id;function nu(t){try{for(Wt=0;Wt<bt.length;Wt++){const e=bt[Wt];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Js(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Wt<bt.length;Wt++){const e=bt[Wt];e&&(e.flags&=-2)}Wt=-1,bt.length=0,tu(),So=null,(bt.length||as.length)&&nu()}}let rt=null,su=null;function $o(t){const e=rt;return rt=t,su=t&&t.type.__scopeId||null,e}function D(t,e=rt,n){if(!e||t._n)return t;const s=(...o)=>{s._d&&Oo(-1);const a=$o(e),r=cn.length;let i;try{i=t(...o)}finally{for(let l=cn.length;l>r;l--)jr();$o(a),s._d&&Oo(1)}return i};return s._n=!0,s._c=!0,s._d=!0,s}function js(t,e){if(rt===null)return t;const n=ea(rt),s=t.dirs||(t.dirs=[]);for(let o=0;o<e.length;o++){let[a,r,i,l=Ce]=e[o];a&&(xe(a)&&(a={mounted:a,updated:a}),a.deep&&un(r),s.push({dir:a,instance:n,value:r,oldValue:void 0,arg:i,modifiers:l}))}return t}function Ln(t,e,n,s){const o=t.dirs,a=e&&e.dirs;for(let r=0;r<o.length;r++){const i=o[r];a&&(i.oldValue=a[r].value);let l=i.dir[s];l&&(dn(),Vt(l,n,8,[t.el,i,t,e]),pn())}}function vo(t,e){if(ct){let n=ct.provides;const s=ct.parent&&ct.parent.provides;s===n&&(n=ct.provides=Object.create(s)),n[t]=e}}function Lt(t,e,n=!1){const s=Ru();if(s||is){let o=is?is._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(o&&t in o)return o[t];if(arguments.length>1)return n&&xe(e)?e.call(s&&s.proxy):e}}const Hd=Symbol.for("v-scx"),Ud=()=>Lt(Hd);function zd(t,e){return Ar(t,null,{flush:"sync"})}function Te(t,e,n){return Ar(t,e,n)}function Ar(t,e,n=Ce){const{immediate:s,deep:o,flush:a,once:r}=n,i=tt({},n),l=e&&s||!e&&a!=="post";let u;if(zs){if(a==="sync"){const m=Ud();u=m.__watcherHandles||(m.__watcherHandles=[])}else if(!l){const m=()=>{};return m.stop=Qt,m.resume=Qt,m.pause=Qt,m}}const c=ct;i.call=(m,b,g)=>Vt(m,c,b,g);let d=!1;a==="post"?i.scheduler=m=>{yt(m,c&&c.suspense)}:a!=="sync"&&(d=!0,i.scheduler=(m,b)=>{b?m():Cr(m)}),i.augmentJob=m=>{e&&(m.flags|=4),d&&(m.flags|=2,c&&(m.id=c.uid,m.i=c))};const p=Nd(t,e,i);return zs&&(u?u.push(p):l&&p()),p}function qd(t,e,n){const s=this.proxy,o=Fe(t)?t.includes(".")?ou(s,t):()=>s[t]:t.bind(s,s);let a;xe(e)?a=e:(a=e.handler,n=e);const r=Qs(this),i=Ar(o,a.bind(s),n);return r(),i}function ou(t,e){const n=e.split(".");return()=>{let s=t;for(let o=0;o<n.length&&s;o++)s=s[n[o]];return s}}const Kd=Symbol("_vte"),Gd=t=>t.__isTeleport,ga=Symbol("_leaveCb");function Tr(t,e){t.shapeFlag&6&&t.component?(t.transition=e,Tr(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function Z(t,e){return xe(t)?tt({name:t.name},e,{setup:t}):t}function au(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function si(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const Eo=new WeakMap;function Is(t,e,n,s,o=!1){if(ge(t)){t.forEach((g,y)=>Is(g,e&&(ge(e)?e[y]:e),n,s,o));return}if(rs(s)&&!o){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Is(t,e,n,s.component.subTree);return}const a=s.shapeFlag&4?ea(s.component):s.el,r=o?null:a,{i,r:l}=t,u=e&&e.r,c=i.refs===Ce?i.refs={}:i.refs,d=i.setupState,p=Me(d),m=d===Ce?Tl:g=>si(c,g)?!1:Re(p,g),b=(g,y)=>!(y&&si(c,y));if(u!=null&&u!==l){if(oi(e),Fe(u))c[u]=null,m(u)&&(d[u]=null);else if(ht(u)){const g=e;b(u,g.k)&&(u.value=null),g.k&&(c[g.k]=null)}}if(xe(l))Js(l,i,12,[r,c]);else{const g=Fe(l),y=ht(l);if(g||y){const v=()=>{if(t.f){const x=g?m(l)?d[l]:c[l]:b()||!t.k?l.value:c[t.k];if(o)ge(x)&&vr(x,a);else if(ge(x))x.includes(a)||x.push(a);else if(g)c[l]=[a],m(l)&&(d[l]=c[l]);else{const S=[a];b(l,t.k)&&(l.value=S),t.k&&(c[t.k]=S)}}else g?(c[l]=r,m(l)&&(d[l]=r)):y&&(b(l,t.k)&&(l.value=r),t.k&&(c[t.k]=r))};if(r){const x=()=>{v(),Eo.delete(t)};x.id=-1,Eo.set(t,x),yt(x,n)}else oi(t),v()}}}function oi(t){const e=Eo.get(t);e&&(e.flags|=8,Eo.delete(t))}Ko().requestIdleCallback;Ko().cancelIdleCallback;const rs=t=>!!t.type.__asyncLoader,ru=t=>t.type.__isKeepAlive;function Wd(t,e){iu(t,"a",e)}function Xd(t,e){iu(t,"da",e)}function iu(t,e,n=ct){const s=t.__wdc||(t.__wdc=()=>{let o=n;for(;o;){if(o.isDeactivated)return;o=o.parent}return t()});if(Jo(e,s,n),n){let o=n.parent;for(;o&&o.parent;)ru(o.parent.vnode)&&Yd(s,e,n,o),o=o.parent}}function Yd(t,e,n,s){const o=Jo(e,t,s,!0);_r(()=>{vr(s[e],o)},n)}function Jo(t,e,n=ct,s=!1){if(n){const o=n[t]||(n[t]=[]),a=e.__weh||(e.__weh=(...r)=>{dn();const i=Qs(n),l=Vt(e,n,t,r);return i(),pn(),l});return s?o.unshift(a):o.push(a),a}}const vn=t=>(e,n=ct)=>{(!zs||t==="sp")&&Jo(t,(...s)=>e(...s),n)},Jd=vn("bm"),Or=vn("m"),Qd=vn("bu"),Zd=vn("u"),lu=vn("bum"),_r=vn("um"),ep=vn("sp"),tp=vn("rtg"),np=vn("rtc");function sp(t,e=ct){Jo("ec",t,e)}const op="components",uu=Symbol.for("v-ndc");function cu(t){return Fe(t)?ap(op,t,!1)||t:t||uu}function ap(t,e,n=!0,s=!1){const o=rt||ct;if(o){const a=o.type;{const i=Vp(a,!1);if(i&&(i===e||i===ft(e)||i===zo(ft(e))))return a}const r=ai(o[t]||a[t],e)||ai(o.appContext[t],e);return!r&&s?a:r}}function ai(t,e){return t&&(t[e]||t[ft(e)]||t[zo(ft(e))])}function ce(t,e,n,s){let o;const a=n,r=ge(t);if(r||Fe(t)){const i=r&&zn(t);let l=!1,u=!1;i&&(l=!Mt(t),u=fn(t),t=Xo(t)),o=new Array(t.length);for(let c=0,d=t.length;c<d;c++)o[c]=e(l?u?ds(Ft(t[c])):Ft(t[c]):t[c],c,void 0,a)}else if(typeof t=="number"){o=new Array(t);for(let i=0;i<t;i++)o[i]=e(i+1,i,void 0,a)}else if(je(t))if(t[Symbol.iterator])o=Array.from(t,(i,l)=>e(i,l,void 0,a));else{const i=Object.keys(t);o=new Array(i.length);for(let l=0,u=i.length;l<u;l++){const c=i[l];o[l]=e(t[c],c,l,a)}}else o=[];return o}function Co(t,e,n={},s,o,a){if(rt.ce||rt.parent&&rs(rt.parent)&&rt.parent.ce){const u=n,c=Object.keys(u).length>0;return e!=="default"&&(u.name=e),w(),W(te,null,[T("slot",u,s)],c?-2:64)}let r=t[e];r&&r._c&&(r._d=!1);const i=cn.length;w();let l;try{const u=r&&du(r(n)),c=n.key||a||u&&u.key;l=W(te,{key:(c&&!Bt(c)?c:`_${e}`)+(!u&&s?"_fb":"")},u||(s?s():[]),u&&t._===1?64:-2)}catch(u){for(let c=cn.length;c>i;c--)jr();throw u}finally{r&&r._c&&(r._d=!0)}return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function du(t){return t.some(e=>Us(e)?!(e.type===hn||e.type===te&&!du(e.children)):!0)?t:null}const Va=t=>t?ju(t)?ea(t):Va(t.parent):null,Ds=tt(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Va(t.parent),$root:t=>Va(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>fu(t),$forceUpdate:t=>t.f||(t.f=()=>{Cr(t.update)}),$nextTick:t=>t.n||(t.n=ms.bind(t.proxy)),$watch:t=>qd.bind(t)}),va=(t,e)=>t!==Ce&&!t.__isScriptSetup&&Re(t,e),rp={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:o,props:a,accessCache:r,type:i,appContext:l}=t;if(e[0]!=="$"){const p=r[e];if(p!==void 0)switch(p){case 1:return s[e];case 2:return o[e];case 4:return n[e];case 3:return a[e]}else{if(va(s,e))return r[e]=1,s[e];if(o!==Ce&&Re(o,e))return r[e]=2,o[e];if(Re(a,e))return r[e]=3,a[e];if(n!==Ce&&Re(n,e))return r[e]=4,n[e];Ha&&(r[e]=0)}}const u=Ds[e];let c,d;if(u)return e==="$attrs"&&ut(t.attrs,"get",""),u(t);if((c=i.__cssModules)&&(c=c[e]))return c;if(n!==Ce&&Re(n,e))return r[e]=4,n[e];if(d=l.config.globalProperties,Re(d,e))return d[e]},set({_:t},e,n){const{data:s,setupState:o,ctx:a}=t;return va(o,e)?(o[e]=n,!0):s!==Ce&&Re(s,e)?(s[e]=n,!0):Re(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(a[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:o,props:a,type:r}},i){let l;return!!(n[i]||t!==Ce&&i[0]!=="$"&&Re(t,i)||va(e,i)||Re(a,i)||Re(s,i)||Re(Ds,i)||Re(o.config.globalProperties,i)||(l=r.__cssModules)&&l[i])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:Re(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function Ao(t){return ge(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}function _n(t,e){return!t||!e?t||e:ge(t)&&ge(e)?t.concat(e):tt({},Ao(t),Ao(e))}let Ha=!0;function ip(t){const e=fu(t),n=t.proxy,s=t.ctx;Ha=!1,e.beforeCreate&&ri(e.beforeCreate,t,"bc");const{data:o,computed:a,methods:r,watch:i,provide:l,inject:u,created:c,beforeMount:d,mounted:p,beforeUpdate:m,updated:b,activated:g,deactivated:y,beforeDestroy:v,beforeUnmount:x,destroyed:S,unmounted:E,render:R,renderTracked:j,renderTriggered:z,errorCaptured:P,serverPrefetch:L,expose:I,inheritAttrs:ve,components:Ae,directives:q,filters:ae}=e;if(u&&lp(u,s,null),r)for(const ue in r){const G=r[ue];xe(G)&&(s[ue]=G.bind(n))}if(o){const ue=o.call(n,n);je(ue)&&(t.data=Pe(ue))}if(Ha=!0,a)for(const ue in a){const G=a[ue],ie=xe(G)?G.bind(n,n):xe(G.get)?G.get.bind(n,n):Qt,Se=!xe(G)&&xe(G.set)?G.set.bind(n):Qt,nt=$({get:ie,set:Se});Object.defineProperty(s,ue,{enumerable:!0,configurable:!0,get:()=>nt.value,set:X=>nt.value=X})}if(i)for(const ue in i)pu(i[ue],s,n,ue);if(l){const ue=xe(l)?l.call(n):l;Reflect.ownKeys(ue).forEach(G=>{vo(G,ue[G])})}c&&ri(c,t,"c");function J(ue,G){ge(G)?G.forEach(ie=>ue(ie.bind(n))):G&&ue(G.bind(n))}if(J(Jd,d),J(Or,p),J(Qd,m),J(Zd,b),J(Wd,g),J(Xd,y),J(sp,P),J(np,j),J(tp,z),J(lu,x),J(_r,E),J(ep,L),ge(I))if(I.length){const ue=t.exposed||(t.exposed={});I.forEach(G=>{Object.defineProperty(ue,G,{get:()=>n[G],set:ie=>n[G]=ie,enumerable:!0})})}else t.exposed||(t.exposed={});R&&t.render===Qt&&(t.render=R),ve!=null&&(t.inheritAttrs=ve),Ae&&(t.components=Ae),q&&(t.directives=q),L&&au(t)}function lp(t,e,n=Qt){ge(t)&&(t=Ua(t));for(const s in t){const o=t[s];let a;je(o)?"default"in o?a=Lt(o.from||s,o.default,!0):a=Lt(o.from||s):a=Lt(o),ht(a)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>a.value,set:r=>a.value=r}):e[s]=a}}function ri(t,e,n){Vt(ge(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function pu(t,e,n,s){let o=s.includes(".")?ou(n,s):()=>n[s];if(Fe(t)){const a=e[t];xe(a)&&Te(o,a)}else if(xe(t))Te(o,t.bind(n));else if(je(t))if(ge(t))t.forEach(a=>pu(a,e,n,s));else{const a=xe(t.handler)?t.handler.bind(n):e[t.handler];xe(a)&&Te(o,a,t)}}function fu(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:o,optionsCache:a,config:{optionMergeStrategies:r}}=t.appContext,i=a.get(e);let l;return i?l=i:!o.length&&!n&&!s?l=e:(l={},o.length&&o.forEach(u=>To(l,u,r,!0)),To(l,e,r)),je(e)&&a.set(e,l),l}function To(t,e,n,s=!1){const{mixins:o,extends:a}=e;a&&To(t,a,n,!0),o&&o.forEach(r=>To(t,r,n,!0));for(const r in e)if(!(s&&r==="expose")){const i=up[r]||n&&n[r];t[r]=i?i(t[r],e[r]):e[r]}return t}const up={data:ii,props:li,emits:li,methods:As,computed:As,beforeCreate:mt,created:mt,beforeMount:mt,mounted:mt,beforeUpdate:mt,updated:mt,beforeDestroy:mt,beforeUnmount:mt,destroyed:mt,unmounted:mt,activated:mt,deactivated:mt,errorCaptured:mt,serverPrefetch:mt,components:As,directives:As,watch:dp,provide:ii,inject:cp};function ii(t,e){return e?t?function(){return tt(xe(t)?t.call(this,this):t,xe(e)?e.call(this,this):e)}:e:t}function cp(t,e){return As(Ua(t),Ua(e))}function Ua(t){if(ge(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function mt(t,e){return t?[...new Set([].concat(t,e))]:e}function As(t,e){return t?tt(Object.create(null),t,e):e}function li(t,e){return t?ge(t)&&ge(e)?[...new Set([...t,...e])]:tt(Object.create(null),Ao(t),Ao(e??{})):e}function dp(t,e){if(!t)return e;if(!e)return t;const n=tt(Object.create(null),t);for(const s in e)n[s]=mt(t[s],e[s]);return n}function hu(){return{app:null,config:{isNativeTag:Tl,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let pp=0;function fp(t,e){return function(s,o=null){xe(s)||(s=tt({},s)),o!=null&&!je(o)&&(o=null);const a=hu(),r=new WeakSet,i=[];let l=!1;const u=a.app={_uid:pp++,_component:s,_props:o,_container:null,_context:a,_instance:null,version:Up,get config(){return a.config},set config(c){},use(c,...d){return r.has(c)||(c&&xe(c.install)?(r.add(c),c.install(u,...d)):xe(c)&&(r.add(c),c(u,...d))),u},mixin(c){return a.mixins.includes(c)||a.mixins.push(c),u},component(c,d){return d?(a.components[c]=d,u):a.components[c]},directive(c,d){return d?(a.directives[c]=d,u):a.directives[c]},mount(c,d,p){if(!l){const m=u._ceVNode||T(s,o);return m.appContext=a,p===!0?p="svg":p===!1&&(p=void 0),t(m,c,p),l=!0,u._container=c,c.__vue_app__=u,ea(m.component)}},onUnmount(c){i.push(c)},unmount(){l&&(Vt(i,u._instance,16),t(null,u._container),delete u._container.__vue_app__)},provide(c,d){return a.provides[c]=d,u},runWithContext(c){const d=is;is=u;try{return c()}finally{is=d}}};return u}}let is=null;function Mn(t,e,n=Ce){const s=Ru(),o=ft(e),a=gn(e),r=mu(t,o),i=Id((l,u)=>{let c,d=Ce,p;return zd(()=>{const m=t[o];ot(c,m)&&(c=m,u())}),{get(){return l(),n.get?n.get(c):c},set(m){const b=n.set?n.set(m):m;if(!ot(b,c)&&!(d!==Ce&&ot(m,d)))return;const g=s.vnode.props,y=!!(g&&(e in g||o in g||a in g)&&(`onUpdate:${e}`in g||`onUpdate:${o}`in g||`onUpdate:${a}`in g));y||(c=m,u()),s.emit(`update:${e}`,b),ot(m,d)&&(ot(m,b)&&!ot(b,p)||y&&d!==Ce&&!ot(b,c))&&u(),d=m,p=b}}});return i[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?r||Ce:i,done:!1}:{done:!0}}}},i}const mu=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${ft(e)}Modifiers`]||t[`${gn(e)}Modifiers`];function hp(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||Ce;let o=n;const a=e.startsWith("update:"),r=a&&mu(s,e.slice(7));r&&(r.trim&&(o=n.map(c=>Fe(c)?c.trim():c)),r.number&&(o=n.map(qo)));let i,l=s[i=da(e)]||s[i=da(ft(e))];!l&&a&&(l=s[i=da(gn(e))]),l&&Vt(l,t,6,o);const u=s[i+"Once"];if(u){if(!t.emitted)t.emitted={};else if(t.emitted[i])return;t.emitted[i]=!0,Vt(u,t,6,o)}}const mp=new WeakMap;function gu(t,e,n=!1){const s=n?mp:e.emitsCache,o=s.get(t);if(o!==void 0)return o;const a=t.emits;let r={},i=!1;if(!xe(t)){const l=u=>{const c=gu(u,e,!0);c&&(i=!0,tt(r,c))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!a&&!i?(je(t)&&s.set(t,null),null):(ge(a)?a.forEach(l=>r[l]=null):tt(r,a),je(t)&&s.set(t,r),r)}function Qo(t,e){return!t||!Fo(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),Re(t,e[0].toLowerCase()+e.slice(1))||Re(t,gn(e))||Re(t,e))}function ui(t){const{type:e,vnode:n,proxy:s,withProxy:o,propsOptions:[a],slots:r,attrs:i,emit:l,render:u,renderCache:c,props:d,data:p,setupState:m,ctx:b,inheritAttrs:g}=t,y=$o(t);let v,x;try{if(n.shapeFlag&4){const E=o||s,R=E;v=Yt(u.call(R,E,c,d,m,p,b)),x=i}else{const E=e;v=Yt(E.length>1?E(d,{attrs:i,slots:r,emit:l}):E(d,null)),x=e.props?i:gp(i)}}catch(E){cn.length=0,Yo(E,t,1),v=T(hn)}let S=v;if(x&&g!==!1){const E=Object.keys(x),{shapeFlag:R}=S;E.length&&R&7&&(a&&E.some(Vo)&&(x=vp(x,a)),S=ps(S,x,!1,!0))}return n.dirs&&(S=ps(S,null,!1,!0),S.dirs=S.dirs?S.dirs.concat(n.dirs):n.dirs),n.transition&&Tr(S,n.transition),v=S,$o(y),v}const gp=t=>{let e;for(const n in t)(n==="class"||n==="style"||Fo(n))&&((e||(e={}))[n]=t[n]);return e},vp=(t,e)=>{const n={};for(const s in t)(!Vo(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function bp(t,e,n){const{props:s,children:o,component:a}=t,{props:r,children:i,patchFlag:l}=e,u=a.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?ci(s,r,u):!!r;if(l&8){const c=e.dynamicProps;for(let d=0;d<c.length;d++){const p=c[d];if(vu(r,s,p)&&!Qo(u,p))return!0}}}else return(o||i)&&(!i||!i.$stable)?!0:s===r?!1:s?r?ci(s,r,u):!0:!!r;return!1}function ci(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let o=0;o<s.length;o++){const a=s[o];if(vu(e,t,a)&&!Qo(n,a))return!0}return!1}function vu(t,e,n){const s=t[n],o=e[n];return n==="style"&&je(s)&&je(o)?!Ys(s,o):s!==o}function yp({vnode:t,parent:e,suspense:n},s){for(;e;){const o=e.subTree;if(o.suspense&&o.suspense.activeBranch===t&&(o.suspense.vnode.el=o.el=s,t=o),o===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const bu={},yu=()=>Object.create(bu),wu=t=>Object.getPrototypeOf(t)===bu;function wp(t,e,n,s=!1){const o={},a=yu();t.propsDefaults=Object.create(null),xu(t,e,o,a);for(const r in t.propsOptions[0])r in o||(o[r]=void 0);n?t.props=s?o:Yl(o):t.type.props?t.props=o:t.props=a,t.attrs=a}function xp(t,e,n,s){const{props:o,attrs:a,vnode:{patchFlag:r}}=t,i=Me(o),[l]=t.propsOptions;let u=!1;if((s||r>0)&&!(r&16)){if(r&8){const c=t.vnode.dynamicProps;for(let d=0;d<c.length;d++){let p=c[d];if(Qo(t.emitsOptions,p))continue;const m=e[p];if(l)if(Re(a,p))m!==a[p]&&(a[p]=m,u=!0);else{const b=ft(p);o[b]=za(l,i,b,m,t,!1)}else m!==a[p]&&(a[p]=m,u=!0)}}}else{xu(t,e,o,a)&&(u=!0);let c;for(const d in i)(!e||!Re(e,d)&&((c=gn(d))===d||!Re(e,c)))&&(l?n&&(n[d]!==void 0||n[c]!==void 0)&&(o[d]=za(l,i,d,void 0,t,!0)):delete o[d]);if(a!==i)for(const d in a)(!e||!Re(e,d))&&(delete a[d],u=!0)}u&&ln(t.attrs,"set","")}function xu(t,e,n,s){const[o,a]=t.propsOptions;let r=!1,i;if(e)for(let l in e){if(_s(l))continue;const u=e[l];let c;o&&Re(o,c=ft(l))?!a||!a.includes(c)?n[c]=u:(i||(i={}))[c]=u:Qo(t.emitsOptions,l)||(!(l in s)||u!==s[l])&&(s[l]=u,r=!0)}if(a){const l=Me(n),u=i||Ce;for(let c=0;c<a.length;c++){const d=a[c];n[d]=za(o,l,d,u[d],t,!Re(u,d))}}return r}function za(t,e,n,s,o,a){const r=t[n];if(r!=null){const i=Re(r,"default");if(i&&s===void 0){const l=r.default;if(r.type!==Function&&!r.skipFactory&&xe(l)){const{propsDefaults:u}=o;if(n in u)s=u[n];else{const c=Qs(o);s=u[n]=l.call(null,e),c()}}else s=l;o.ce&&o.ce._setProp(n,s)}r[0]&&(a&&!i?s=!1:r[1]&&(s===""||s===gn(n))&&(s=!0))}return s}const kp=new WeakMap;function ku(t,e,n=!1){const s=n?kp:e.propsCache,o=s.get(t);if(o)return o;const a=t.props,r={},i=[];let l=!1;if(!xe(t)){const c=d=>{l=!0;const[p,m]=ku(d,e,!0);tt(r,p),m&&i.push(...m)};!n&&e.mixins.length&&e.mixins.forEach(c),t.extends&&c(t.extends),t.mixins&&t.mixins.forEach(c)}if(!a&&!l)return je(t)&&s.set(t,ss),ss;if(ge(a))for(let c=0;c<a.length;c++){const d=ft(a[c]);di(d)&&(r[d]=Ce)}else if(a)for(const c in a){const d=ft(c);if(di(d)){const p=a[c],m=r[d]=ge(p)||xe(p)?{type:p}:tt({},p),b=m.type;let g=!1,y=!0;if(ge(b))for(let v=0;v<b.length;++v){const x=b[v],S=xe(x)&&x.name;if(S==="Boolean"){g=!0;break}else S==="String"&&(y=!1)}else g=xe(b)&&b.name==="Boolean";m[0]=g,m[1]=y,(g||Re(m,"default"))&&i.push(d)}}const u=[r,i];return je(t)&&s.set(t,u),u}function di(t){return t[0]!=="$"&&!_s(t)}const Mr=t=>t==="_"||t==="_ctx"||t==="$stable",Rr=t=>ge(t)?t.map(Yt):[Yt(t)],Sp=(t,e,n)=>{if(e._n)return e;const s=D((...o)=>Rr(e(...o)),n);return s._c=!1,s},Su=(t,e,n)=>{const s=t._ctx;for(const o in t){if(Mr(o))continue;const a=t[o];if(xe(a))e[o]=Sp(o,a,s);else if(a!=null){const r=Rr(a);e[o]=()=>r}}},$u=(t,e)=>{const n=Rr(e);t.slots.default=()=>n},Eu=(t,e,n)=>{for(const s in e)(n||!Mr(s))&&(t[s]=e[s])},$p=(t,e,n)=>{const s=t.slots=yu();if(t.vnode.shapeFlag&32){const o=e._;o?(Eu(s,e,n),n&&Rl(s,"_",o,!0)):Su(e,s)}else e&&$u(t,e)},Ep=(t,e,n)=>{const{vnode:s,slots:o}=t;let a=!0,r=Ce;if(s.shapeFlag&32){const i=e._;i?n&&i===1?a=!1:Eu(o,e,n):(a=!e.$stable,Su(e,o)),r=e}else e&&($u(t,e),r={default:1});if(a)for(const i in o)!Mr(i)&&r[i]==null&&delete o[i]},yt=_p;function Cp(t){return Ap(t)}function Ap(t,e){const n=Ko();n.__VUE__=!0;const{insert:s,remove:o,patchProp:a,createElement:r,createText:i,createComment:l,setText:u,setElementText:c,parentNode:d,nextSibling:p,setScopeId:m=Qt,insertStaticContent:b}=t,g=(k,A,_,V=null,U=null,F=null,ne=void 0,Q=null,Y=!!A.dynamicChildren)=>{if(k===A)return;k&&!Ss(k,A)&&(V=H(k),X(k,U,F,!0),k=null),A.patchFlag===-2&&(Y=!1,A.dynamicChildren=null);const{type:K,ref:he,shapeFlag:oe}=A;switch(K){case Zo:y(k,A,_,V);break;case hn:v(k,A,_,V);break;case ya:k==null&&x(A,_,V,ne);break;case te:Ae(k,A,_,V,U,F,ne,Q,Y);break;default:oe&1?R(k,A,_,V,U,F,ne,Q,Y):oe&6?q(k,A,_,V,U,F,ne,Q,Y):(oe&64||oe&128)&&K.process(k,A,_,V,U,F,ne,Q,Y,de)}he!=null&&U?Is(he,k&&k.ref,F,A||k,!A):he==null&&k&&k.ref!=null&&Is(k.ref,null,F,k,!0)},y=(k,A,_,V)=>{if(k==null)s(A.el=i(A.children),_,V);else{const U=A.el=k.el;A.children!==k.children&&u(U,A.children)}},v=(k,A,_,V)=>{k==null?s(A.el=l(A.children||""),_,V):A.el=k.el},x=(k,A,_,V)=>{[k.el,k.anchor]=b(k.children,A,_,V,k.el,k.anchor)},S=({el:k,anchor:A},_,V)=>{let U;for(;k&&k!==A;)U=p(k),s(k,_,V),k=U;s(A,_,V)},E=({el:k,anchor:A})=>{let _;for(;k&&k!==A;)_=p(k),o(k),k=_;o(A)},R=(k,A,_,V,U,F,ne,Q,Y)=>{if(A.type==="svg"?ne="svg":A.type==="math"&&(ne="mathml"),k==null)j(A,_,V,U,F,ne,Q,Y);else{const K=k.el&&k.el._isVueCE?k.el:null;try{K&&K._beginPatch(),L(k,A,U,F,ne,Q,Y)}finally{K&&K._endPatch()}}},j=(k,A,_,V,U,F,ne,Q)=>{let Y,K;const{props:he,shapeFlag:oe,transition:pe,dirs:be}=k;if(Y=k.el=r(k.type,F,he&&he.is,he),oe&8?c(Y,k.children):oe&16&&P(k.children,Y,null,V,U,ba(k,F),ne,Q),be&&Ln(k,null,V,"created"),z(Y,k,k.scopeId,ne,V),he){for(const De in he)De!=="value"&&!_s(De)&&a(Y,De,null,he[De],F,V);"value"in he&&a(Y,"value",null,he.value,F),(K=he.onVnodeBeforeMount)&&Gt(K,V,k)}be&&Ln(k,null,V,"beforeMount");const $e=Tp(U,pe);$e&&pe.beforeEnter(Y),s(Y,A,_),((K=he&&he.onVnodeMounted)||$e||be)&&yt(()=>{try{K&&Gt(K,V,k),$e&&pe.enter(Y),be&&Ln(k,null,V,"mounted")}finally{}},U)},z=(k,A,_,V,U)=>{if(_&&m(k,_),V)for(let F=0;F<V.length;F++)m(k,V[F]);if(U){let F=U.subTree;if(A===F||Ou(F.type)&&(F.ssContent===A||F.ssFallback===A)){const ne=U.vnode;z(k,ne,ne.scopeId,ne.slotScopeIds,U.parent)}}},P=(k,A,_,V,U,F,ne,Q,Y=0)=>{for(let K=Y;K<k.length;K++){const he=k[K]=Q?rn(k[K]):Yt(k[K]);g(null,he,A,_,V,U,F,ne,Q)}},L=(k,A,_,V,U,F,ne)=>{const Q=A.el=k.el;let{patchFlag:Y,dynamicChildren:K,dirs:he}=A;Y|=k.patchFlag&16;const oe=k.props||Ce,pe=A.props||Ce;let be;if(_&&Pn(_,!1),(be=pe.onVnodeBeforeUpdate)&&Gt(be,_,A,k),he&&Ln(A,k,_,"beforeUpdate"),_&&Pn(_,!0),K&&(!k.dynamicChildren||k.dynamicChildren.length!==K.length)&&(Y=0,ne=!1,K=null),(oe.innerHTML&&pe.innerHTML==null||oe.textContent&&pe.textContent==null)&&c(Q,""),K?I(k.dynamicChildren,K,Q,_,V,ba(A,U),F):ne||G(k,A,Q,null,_,V,ba(A,U),F,!1),Y>0){if(Y&16)ve(Q,oe,pe,_,U);else if(Y&2&&oe.class!==pe.class&&a(Q,"class",null,pe.class,U),Y&4&&a(Q,"style",oe.style,pe.style,U),Y&8){const $e=A.dynamicProps;for(let De=0;De<$e.length;De++){const Ie=$e[De],Ue=oe[Ie],st=pe[Ie];(st!==Ue||Ie==="value")&&a(Q,Ie,Ue,st,U,_)}}Y&1&&k.children!==A.children&&c(Q,A.children)}else!ne&&K==null&&ve(Q,oe,pe,_,U);((be=pe.onVnodeUpdated)||he)&&yt(()=>{be&&Gt(be,_,A,k),he&&Ln(A,k,_,"updated")},V)},I=(k,A,_,V,U,F,ne)=>{for(let Q=0;Q<A.length;Q++){const Y=k[Q],K=A[Q],he=Y.el&&(Y.type===te||!Ss(Y,K)||Y.shapeFlag&198)?d(Y.el):_;g(Y,K,he,null,V,U,F,ne,!0)}},ve=(k,A,_,V,U)=>{if(A!==_){if(A!==Ce)for(const F in A)!_s(F)&&!(F in _)&&a(k,F,A[F],null,U,V);for(const F in _){if(_s(F))continue;const ne=_[F],Q=A[F];ne!==Q&&F!=="value"&&a(k,F,Q,ne,U,V)}"value"in _&&a(k,"value",A.value,_.value,U)}},Ae=(k,A,_,V,U,F,ne,Q,Y)=>{const K=A.el=k?k.el:i(""),he=A.anchor=k?k.anchor:i("");let{patchFlag:oe,dynamicChildren:pe,slotScopeIds:be}=A;be&&(Q=Q?Q.concat(be):be),k==null?(s(K,_,V),s(he,_,V),P(A.children||[],_,he,U,F,ne,Q,Y)):oe>0&&oe&64&&pe&&k.dynamicChildren&&k.dynamicChildren.length===pe.length?(I(k.dynamicChildren,pe,_,U,F,ne,Q),(A.key!=null||U&&A===U.subTree)&&Cu(k,A,!0)):G(k,A,_,he,U,F,ne,Q,Y)},q=(k,A,_,V,U,F,ne,Q,Y)=>{A.slotScopeIds=Q,k==null?A.shapeFlag&512?U.ctx.activate(A,_,V,ne,Y):ae(A,_,V,U,F,ne,Y):N(k,A,Y)},ae=(k,A,_,V,U,F,ne)=>{const Q=k.component=Lp(k,V,U);if(ru(k)&&(Q.ctx.renderer=de),Pp(Q,!1,ne),Q.asyncDep){if(U&&U.registerDep(Q,J,ne),!k.el){const Y=Q.subTree=T(hn);v(null,Y,A,_),k.placeholder=Y.el}}else J(Q,k,A,_,U,F,ne)},N=(k,A,_)=>{const V=A.component=k.component;if(bp(k,A,_))if(V.asyncDep&&!V.asyncResolved){ue(V,A,_);return}else V.next=A,V.update();else A.el=k.el,V.vnode=A},J=(k,A,_,V,U,F,ne)=>{const Q=()=>{if(k.isMounted){let{next:oe,bu:pe,u:be,parent:$e,vnode:De}=k;{const qt=Au(k);if(qt){oe&&(oe.el=De.el,ue(k,oe,ne)),qt.asyncDep.then(()=>{yt(()=>{k.isUnmounted||K()},U)});return}}let Ie=oe,Ue;Pn(k,!1),oe?(oe.el=De.el,ue(k,oe,ne)):oe=De,pe&&go(pe),(Ue=oe.props&&oe.props.onVnodeBeforeUpdate)&&Gt(Ue,$e,oe,De),Pn(k,!0);const st=ui(k),zt=k.subTree;k.subTree=st,g(zt,st,d(zt.el),H(zt),k,U,F),oe.el=st.el,Ie===null&&yp(k,st.el),be&&yt(be,U),(Ue=oe.props&&oe.props.onVnodeUpdated)&&yt(()=>Gt(Ue,$e,oe,De),U)}else{let oe;const{el:pe,props:be}=A,{bm:$e,m:De,parent:Ie,root:Ue,type:st}=k,zt=rs(A);Pn(k,!1),$e&&go($e),!zt&&(oe=be&&be.onVnodeBeforeMount)&&Gt(oe,Ie,A),Pn(k,!0);{Ue.ce&&Ue.ce._hasShadowRoot()&&Ue.ce._injectChildStyle(st,k.parent?k.parent.type:void 0);const qt=k.subTree=ui(k);g(null,qt,_,V,k,U,F),A.el=qt.el}if(De&&yt(De,U),!zt&&(oe=be&&be.onVnodeMounted)){const qt=A;yt(()=>Gt(oe,Ie,qt),U)}(A.shapeFlag&256||Ie&&rs(Ie.vnode)&&Ie.vnode.shapeFlag&256)&&k.a&&yt(k.a,U),k.isMounted=!0,A=_=V=null}};k.scope.on();const Y=k.effect=new Ll(Q);k.scope.off();const K=k.update=Y.run.bind(Y),he=k.job=Y.runIfDirty.bind(Y);he.i=k,he.id=k.uid,Y.scheduler=()=>Cr(he),Pn(k,!0),K()},ue=(k,A,_)=>{A.component=k;const V=k.vnode.props;k.vnode=A,k.next=null,xp(k,A.props,V,_),Ep(k,A.children,_),dn(),ni(k),pn()},G=(k,A,_,V,U,F,ne,Q,Y=!1)=>{const K=k&&k.children,he=k?k.shapeFlag:0,oe=A.children,{patchFlag:pe,shapeFlag:be}=A;if(pe>0){if(pe&128){Se(K,oe,_,V,U,F,ne,Q,Y);return}else if(pe&256){ie(K,oe,_,V,U,F,ne,Q,Y);return}}be&8?(he&16&&lt(K,U,F),oe!==K&&c(_,oe)):he&16?be&16?Se(K,oe,_,V,U,F,ne,Q,Y):lt(K,U,F,!0):(he&8&&c(_,""),be&16&&P(oe,_,V,U,F,ne,Q,Y))},ie=(k,A,_,V,U,F,ne,Q,Y)=>{k=k||ss,A=A||ss;const K=k.length,he=A.length,oe=Math.min(K,he);let pe;for(pe=0;pe<oe;pe++){const be=A[pe]=Y?rn(A[pe]):Yt(A[pe]);g(k[pe],be,_,null,U,F,ne,Q,Y)}K>he?lt(k,U,F,!0,!1,oe):P(A,_,V,U,F,ne,Q,Y,oe)},Se=(k,A,_,V,U,F,ne,Q,Y)=>{let K=0;const he=A.length;let oe=k.length-1,pe=he-1;for(;K<=oe&&K<=pe;){const be=k[K],$e=A[K]=Y?rn(A[K]):Yt(A[K]);if(Ss(be,$e))g(be,$e,_,null,U,F,ne,Q,Y);else break;K++}for(;K<=oe&&K<=pe;){const be=k[oe],$e=A[pe]=Y?rn(A[pe]):Yt(A[pe]);if(Ss(be,$e))g(be,$e,_,null,U,F,ne,Q,Y);else break;oe--,pe--}if(K>oe){if(K<=pe){const be=pe+1,$e=be<he?A[be].el:V;for(;K<=pe;)g(null,A[K]=Y?rn(A[K]):Yt(A[K]),_,$e,U,F,ne,Q,Y),K++}}else if(K>pe)for(;K<=oe;)X(k[K],U,F,!0),K++;else{const be=K,$e=K,De=new Map;for(K=$e;K<=pe;K++){const $t=A[K]=Y?rn(A[K]):Yt(A[K]);$t.key!=null&&De.set($t.key,K)}let Ie,Ue=0;const st=pe-$e+1;let zt=!1,qt=0;const xs=new Array(st);for(K=0;K<st;K++)xs[K]=0;for(K=be;K<=oe;K++){const $t=k[K];if(Ue>=st){X($t,U,F,!0);continue}let Kt;if($t.key!=null)Kt=De.get($t.key);else for(Ie=$e;Ie<=pe;Ie++)if(xs[Ie-$e]===0&&Ss($t,A[Ie])){Kt=Ie;break}Kt===void 0?X($t,U,F,!0):(xs[Kt-$e]=K+1,Kt>=qt?qt=Kt:zt=!0,g($t,A[Kt],_,null,U,F,ne,Q,Y),Ue++)}const Xr=zt?Op(xs):ss;for(Ie=Xr.length-1,K=st-1;K>=0;K--){const $t=$e+K,Kt=A[$t],Yr=A[$t+1],Jr=$t+1<he?Yr.el||Tu(Yr):V;xs[K]===0?g(null,Kt,_,Jr,U,F,ne,Q,Y):zt&&(Ie<0||K!==Xr[Ie]?nt(Kt,_,Jr,2):Ie--)}}},nt=(k,A,_,V,U=null)=>{const{el:F,type:ne,transition:Q,children:Y,shapeFlag:K}=k;if(K&6){nt(k.component.subTree,A,_,V);return}if(K&128){k.suspense.move(A,_,V);return}if(K&64){ne.move(k,A,_,de);return}if(ne===te){s(F,A,_);for(let oe=0;oe<Y.length;oe++)nt(Y[oe],A,_,V);s(k.anchor,A,_);return}if(ne===ya){S(k,A,_);return}if(V!==2&&K&1&&Q)if(V===0)Q.persisted&&!F[ga]?s(F,A,_):(Q.beforeEnter(F),s(F,A,_),yt(()=>Q.enter(F),U));else{const{leave:oe,delayLeave:pe,afterLeave:be}=Q,$e=()=>{k.ctx.isUnmounted?o(F):s(F,A,_)},De=()=>{const Ie=F._isLeaving||!!F[ga];F._isLeaving&&F[ga](!0),Q.persisted&&!Ie?$e():oe(F,()=>{$e(),be&&be()})};pe?pe(F,$e,De):De()}else s(F,A,_)},X=(k,A,_,V=!1,U=!1)=>{const{type:F,props:ne,ref:Q,children:Y,dynamicChildren:K,shapeFlag:he,patchFlag:oe,dirs:pe,cacheIndex:be,memo:$e}=k;if(oe===-2&&(U=!1),Q!=null&&(dn(),Is(Q,null,_,k,!0),pn()),be!=null&&(A.renderCache[be]=void 0),he&256){A.ctx.deactivate(k);return}const De=he&1&&pe,Ie=!rs(k);let Ue;if(Ie&&(Ue=ne&&ne.onVnodeBeforeUnmount)&&Gt(Ue,A,k),he&6)qe(k.component,_,V);else{if(he&128){k.suspense.unmount(_,V);return}De&&Ln(k,null,A,"beforeUnmount"),he&64?k.type.remove(k,A,_,de,V):K&&!K.hasOnce&&(F!==te||oe>0&&oe&64)?lt(K,A,_,!1,!0):(F===te&&oe&384||!U&&he&16)&&lt(Y,A,_),V&&me(k)}const st=$e!=null&&be==null;(Ie&&(Ue=ne&&ne.onVnodeUnmounted)||De||st)&&yt(()=>{Ue&&Gt(Ue,A,k),De&&Ln(k,null,A,"unmounted"),st&&(k.el=null)},_)},me=k=>{const{type:A,el:_,anchor:V,transition:U}=k;if(A===te){Oe(_,V);return}if(A===ya){E(k);return}const F=()=>{o(_),U&&!U.persisted&&U.afterLeave&&U.afterLeave()};if(k.shapeFlag&1&&U&&!U.persisted){const{leave:ne,delayLeave:Q}=U,Y=()=>ne(_,F);Q?Q(k.el,F,Y):Y()}else F()},Oe=(k,A)=>{let _;for(;k!==A;)_=p(k),o(k),k=_;o(A)},qe=(k,A,_)=>{const{bum:V,scope:U,job:F,subTree:ne,um:Q,m:Y,a:K}=k;pi(Y),pi(K),V&&go(V),U.stop(),F&&(F.flags|=8,X(ne,k,A,_)),Q&&yt(Q,A),yt(()=>{k.isUnmounted=!0},A)},lt=(k,A,_,V=!1,U=!1,F=0)=>{for(let ne=F;ne<k.length;ne++)X(k[ne],A,_,V,U)},H=k=>{if(k.shapeFlag&6)return H(k.component.subTree);if(k.shapeFlag&128)return k.suspense.next();const A=p(k.anchor||k.el),_=A&&A[Kd];return _?p(_):A};let le=!1;const se=(k,A,_)=>{let V;k==null?A._vnode&&(X(A._vnode,null,null,!0),V=A._vnode.component):g(A._vnode||null,k,A,null,null,null,_),A._vnode=k,le||(le=!0,ni(V),tu(),le=!1)},de={p:g,um:X,m:nt,r:me,mt:ae,mc:P,pc:G,pbc:I,n:H,o:t};return{render:se,hydrate:void 0,createApp:fp(se)}}function ba({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Pn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function Tp(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Cu(t,e,n=!1){const s=t.children,o=e.children;if(ge(s)&&ge(o))for(let a=0;a<s.length;a++){const r=s[a];let i=o[a];i.shapeFlag&1&&!i.dynamicChildren&&((i.patchFlag<=0||i.patchFlag===32)&&(i=o[a]=rn(o[a]),i.el=r.el),!n&&i.patchFlag!==-2&&Cu(r,i)),i.type===Zo&&(i.patchFlag===-1&&(i=o[a]=rn(i)),i.el=r.el),i.type===hn&&!i.el&&(i.el=r.el)}}function Op(t){const e=t.slice(),n=[0];let s,o,a,r,i;const l=t.length;for(s=0;s<l;s++){const u=t[s];if(u!==0){if(o=n[n.length-1],t[o]<u){e[s]=o,n.push(s);continue}for(a=0,r=n.length-1;a<r;)i=a+r>>1,t[n[i]]<u?a=i+1:r=i;u<t[n[a]]&&(a>0&&(e[s]=n[a-1]),n[a]=s)}}for(a=n.length,r=n[a-1];a-- >0;)n[a]=r,r=e[r];return n}function Au(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Au(e)}function pi(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function Tu(t){if(t.placeholder)return t.placeholder;const e=t.component;return e?Tu(e.subTree):null}const Ou=t=>t.__isSuspense;function _p(t,e){e&&e.pendingBranch?ge(t)?e.effects.push(...t):e.effects.push(t):Vd(t)}const te=Symbol.for("v-fgt"),Zo=Symbol.for("v-txt"),hn=Symbol.for("v-cmt"),ya=Symbol.for("v-stc"),cn=[];let Ct=null;function w(t=!1){cn.push(Ct=t?null:[])}function jr(){cn.pop(),Ct=cn[cn.length-1]||null}let Hs=1;function Oo(t,e=!1){Hs+=t,t<0&&Ct&&e&&(Ct.hasOnce=!0)}function _u(t){return t.dynamicChildren=Hs>0?Ct||ss:null,jr(),Hs>0&&Ct&&Ct.push(t),t}function C(t,e,n,s,o,a){return _u(h(t,e,n,s,o,a,!0))}function W(t,e,n,s,o){return _u(T(t,e,n,s,o,!0))}function Us(t){return t?t.__v_isVNode===!0:!1}function Ss(t,e){return t.type===e.type&&t.key===e.key}const Mu=({key:t})=>t??null,bo=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Fe(t)||ht(t)||xe(t)?{i:rt,r:t,k:e,f:!!n}:t:null);function h(t,e=null,n=null,s=0,o=null,a=t===te?0:1,r=!1,i=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&Mu(e),ref:e&&bo(e),scopeId:su,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:s,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:rt};return i?(_o(l,n),a&128&&t.normalize(l)):n&&(l.shapeFlag|=Fe(n)?8:16),Hs>0&&!r&&Ct&&(l.patchFlag>0||a&6)&&l.patchFlag!==32&&Ct.push(l),l}const T=Mp;function Mp(t,e=null,n=null,s=0,o=null,a=!1){if((!t||t===uu)&&(t=hn),Us(t)){const i=ps(t,e,!0);return n&&_o(i,n),Hs>0&&!a&&Ct&&(i.shapeFlag&6?Ct[Ct.indexOf(t)]=i:Ct.push(i)),i.patchFlag=-2,i}if(Hp(t)&&(t=t.__vccOpts),e){e=Rp(e);let{class:i,style:l}=e;i&&!Fe(i)&&(e.class=fe(i)),je(l)&&($r(l)&&!ge(l)&&(l=tt({},l)),e.style=Tt(l))}const r=Fe(t)?1:Ou(t)?128:Gd(t)?64:je(t)?4:xe(t)?2:0;return h(t,e,n,s,o,r,a,!0)}function Rp(t){return t?$r(t)||wu(t)?tt({},t):t:null}function ps(t,e,n=!1,s=!1){const{props:o,ref:a,patchFlag:r,children:i,transition:l}=t,u=e?jp(o||{},e):o,c={__v_isVNode:!0,__v_skip:!0,type:t.type,props:u,key:u&&Mu(u),ref:e&&e.ref?n&&a?ge(a)?a.concat(bo(e)):[a,bo(e)]:bo(e):a,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:i,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==te?r===-1?16:r|16:r,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&ps(t.ssContent),ssFallback:t.ssFallback&&ps(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return l&&s&&Tr(c,l.clone(c)),c}function O(t=" ",e=0){return T(Zo,null,t,e)}function re(t="",e=!1){return e?(w(),W(hn,null,t)):T(hn,null,t)}function Yt(t){return t==null||typeof t=="boolean"?T(hn):ge(t)?T(te,null,t.slice()):Us(t)?rn(t):T(Zo,null,String(t))}function rn(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:ps(t)}function _o(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(ge(e))n=16;else if(typeof e=="object")if(s&65){const o=e.default;o&&(o._c&&(o._d=!1),_o(t,o()),o._c&&(o._d=!0));return}else{n=32;const o=e._;!o&&!wu(e)?e._ctx=rt:o===3&&rt&&(rt.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(xe(e)){if(s&65){_o(t,{default:e});return}e={default:e,_ctx:rt},n=32}else e=String(e),s&64?(n=16,e=[O(e)]):n=8;t.children=e,t.shapeFlag|=n}function jp(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const o in s)if(o==="class")e.class!==s.class&&(e.class=fe([e.class,s.class]));else if(o==="style")e.style=Tt([e.style,s.style]);else if(Fo(o)){const a=e[o],r=s[o];r&&a!==r&&!(ge(a)&&a.includes(r))?e[o]=a?[].concat(a,r):r:r==null&&a==null&&!Vo(o)&&(e[o]=r)}else o!==""&&(e[o]=s[o])}return e}function Gt(t,e,n,s=null){Vt(t,e,7,[n,s])}const Ip=hu();let Dp=0;function Lp(t,e,n){const s=t.type,o=(e?e.appContext:t.appContext)||Ip,a={uid:Dp++,vnode:t,type:s,parent:e,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new dd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(o.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:ku(s,o),emitsOptions:gu(s,o),emit:null,emitted:null,propsDefaults:Ce,inheritAttrs:s.inheritAttrs,ctx:Ce,data:Ce,props:Ce,attrs:Ce,slots:Ce,refs:Ce,setupState:Ce,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=e?e.root:a,a.emit=hp.bind(null,a),t.ce&&t.ce(a),a}let ct=null;const Ru=()=>ct||rt;let Mo,qa;{const t=Ko(),e=(n,s)=>{let o;return(o=t[n])||(o=t[n]=[]),o.push(s),a=>{o.length>1?o.forEach(r=>r(a)):o[0](a)}};Mo=e("__VUE_INSTANCE_SETTERS__",n=>ct=n),qa=e("__VUE_SSR_SETTERS__",n=>zs=n)}const Qs=t=>{const e=ct;return Mo(t),t.scope.on(),()=>{t.scope.off(),Mo(e)}},fi=()=>{ct&&ct.scope.off(),Mo(null)};function ju(t){return t.vnode.shapeFlag&4}let zs=!1;function Pp(t,e=!1,n=!1){e&&qa(e);const{props:s,children:o}=t.vnode,a=ju(t);wp(t,s,a,e),$p(t,o,n||e);const r=a?Np(t,e):void 0;return e&&qa(!1),r}function Np(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,rp);const{setup:s}=n;if(s){dn();const o=t.setupContext=s.length>1?Fp(t):null,a=Qs(t),r=Js(s,t,0,[t.props,o]),i=Ol(r);if(pn(),a(),(i||t.sp)&&!rs(t)&&au(t),i){if(r.then(fi,fi),e)return r.then(l=>{hi(t,l)}).catch(l=>{Yo(l,t,0)});t.asyncDep=r}else hi(t,r)}else Iu(t)}function hi(t,e,n){xe(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:je(e)&&(t.setupState=Ql(e)),Iu(t)}function Iu(t,e,n){const s=t.type;t.render||(t.render=s.render||Qt);{const o=Qs(t);dn();try{ip(t)}finally{pn(),o()}}}const Bp={get(t,e){return ut(t,"get",""),t[e]}};function Fp(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,Bp),slots:t.slots,emit:t.emit,expose:e}}function ea(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(Ql(_d(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in Ds)return Ds[n](t)},has(e,n){return n in e||n in Ds}})):t.proxy}function Vp(t,e=!0){return xe(t)?t.displayName||t.name:t.name||e&&t.__name}function Hp(t){return xe(t)&&"__vccOpts"in t}const $=(t,e)=>Ld(t,e,zs);function Du(t,e,n){try{Oo(-1);const s=arguments.length;return s===2?je(e)&&!ge(e)?Us(e)?T(t,null,[e]):T(t,e):T(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&Us(n)&&(n=[n]),T(t,e,n))}finally{Oo(1)}}const Up="3.5.40";/**
* @vue/runtime-dom v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ka;const mi=typeof window<"u"&&window.trustedTypes;if(mi)try{Ka=mi.createPolicy("vue",{createHTML:t=>t})}catch{}const Lu=Ka?t=>Ka.createHTML(t):t=>t,zp="http://www.w3.org/2000/svg",qp="http://www.w3.org/1998/Math/MathML",an=typeof document<"u"?document:null,gi=an&&an.createElement("template"),Kp={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const o=e==="svg"?an.createElementNS(zp,t):e==="mathml"?an.createElementNS(qp,t):n?an.createElement(t,{is:n}):an.createElement(t);return t==="select"&&s&&s.multiple!=null&&o.setAttribute("multiple",s.multiple),o},createText:t=>an.createTextNode(t),createComment:t=>an.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>an.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,o,a){const r=n?n.previousSibling:e.lastChild;if(o&&(o===a||o.nextSibling))for(;e.insertBefore(o.cloneNode(!0),n),!(o===a||!(o=o.nextSibling)););else{gi.innerHTML=Lu(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const i=gi.content;if(s==="svg"||s==="mathml"){const l=i.firstChild;for(;l.firstChild;)i.appendChild(l.firstChild);i.removeChild(l)}e.insertBefore(i,n)}return[r?r.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},Gp=Symbol("_vtc");function Wp(t,e,n){const s=t[Gp];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const vi=Symbol("_vod"),Xp=Symbol("_vsh"),Yp=Symbol(""),Jp=/(?:^|;)\s*display\s*:/;function Qp(t,e,n){const s=t.style,o=Fe(n);let a=!1;if(n&&!o){if(e)if(Fe(e))for(const r of e.split(";")){const i=r.slice(0,r.indexOf(":")).trim();n[i]==null&&Ts(s,i,"")}else for(const r in e)n[r]==null&&Ts(s,r,"");for(const r in n){r==="display"&&(a=!0);const i=n[r];i!=null?ef(t,r,!Fe(e)&&e?e[r]:void 0,i)||Ts(s,r,i):Ts(s,r,"")}}else if(o){if(e!==n){const r=s[Yp];r&&(n+=";"+r),s.cssText=n,a=Jp.test(n)}}else e&&t.removeAttribute("style");vi in t&&(t[vi]=a?s.display:"",t[Xp]&&(s.display="none"))}const bi=/\s*!important$/;function Ts(t,e,n){if(ge(n))n.forEach(s=>Ts(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const s=Zp(t,e);bi.test(n)?t.setProperty(gn(s),n.replace(bi,""),"important"):t[s]=n}}const yi=["Webkit","Moz","ms"],wa={};function Zp(t,e){const n=wa[e];if(n)return n;let s=ft(e);if(s!=="filter"&&s in t)return wa[e]=s;s=zo(s);for(let o=0;o<yi.length;o++){const a=yi[o]+s;if(a in t)return wa[e]=a}return e}function ef(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Fe(s)&&n===s}const wi="http://www.w3.org/1999/xlink";function xi(t,e,n,s,o,a=ld(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(wi,e.slice(6,e.length)):t.setAttributeNS(wi,e,n):n==null||a&&!jl(n)?t.removeAttribute(e):t.setAttribute(e,a?"":Bt(n)?String(n):n)}function ki(t,e,n,s,o){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?Lu(n):n);return}const a=t.tagName;if(e==="value"&&a!=="PROGRESS"&&!a.includes("-")){const i=a==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(i!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let r=!1;if(n===""||n==null){const i=typeof t[e];i==="boolean"?n=jl(n):n==null&&i==="string"?(n="",r=!0):i==="number"&&(n=0,r=!0)}try{t[e]=n}catch{}r&&t.removeAttribute(o||e)}function Bn(t,e,n,s){t.addEventListener(e,n,s)}function tf(t,e,n,s){t.removeEventListener(e,n,s)}const Si=Symbol("_vei");function nf(t,e,n,s,o=null){const a=t[Si]||(t[Si]={}),r=a[e];if(s&&r)r.value=s;else{const[i,l]=af(e);if(s){const u=a[e]=uf(s,o);Bn(t,i,u,l)}else r&&(tf(t,i,r,l),a[e]=void 0)}}const sf=/(Once|Passive|Capture)$/,of=/^on:?(?:Once|Passive|Capture)$/;function af(t){let e,n;for(;(n=t.match(sf))&&!of.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):gn(t.slice(2)),e]}let xa=0;const rf=Promise.resolve(),lf=()=>xa||(rf.then(()=>xa=0),xa=Date.now());function uf(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const o=n.value;if(ge(o)){const a=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{a.call(s),s._stopped=!0};const r=o.slice(),i=[s];for(let l=0;l<r.length&&!s._stopped;l++){const u=r[l];u&&Vt(u,e,5,i)}}else Vt(o,e,5,[s])};return n.value=t,n.attached=lf(),n}const $i=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,cf=(t,e,n,s,o,a)=>{const r=o==="svg";e==="class"?Wp(t,s,r):e==="style"?Qp(t,n,s):Fo(e)?Vo(e)||nf(t,e,n,s,a):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):df(t,e,s,r))?(ki(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&xi(t,e,s,r,a,e!=="value")):t._isVueCE&&(pf(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!Fe(s)))?ki(t,ft(e),s,a,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),xi(t,e,s,r))};function df(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&$i(e)&&xe(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const o=t.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return $i(e)&&Fe(n)?!1:e in t}function pf(t,e){const n=t._def.props;if(!n)return!1;const s=ft(e);return Array.isArray(n)?n.some(o=>ft(o)===s):Object.keys(n).some(o=>ft(o)===s)}const Ro=t=>{const e=t.props["onUpdate:modelValue"]||!1;return ge(e)?n=>go(e,n):e};function ff(t){t.target.composing=!0}function Ei(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const ls=Symbol("_assign");function Ci(t,e,n){return e&&(t=t.trim()),n&&(t=qo(t)),t}const jo={created(t,{modifiers:{lazy:e,trim:n,number:s}},o){t[ls]=Ro(o);const a=s||o.props&&o.props.type==="number";Bn(t,e?"change":"input",r=>{r.target.composing||t[ls](Ci(t.value,n,a))}),(n||a)&&Bn(t,"change",()=>{t.value=Ci(t.value,n,a)}),e||(Bn(t,"compositionstart",ff),Bn(t,"compositionend",Ei),Bn(t,"change",Ei))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:o,number:a}},r){if(t[ls]=Ro(r),t.composing)return;const i=(a||t.type==="number")&&!/^0\d/.test(t.value)?qo(t.value):t.value,l=e??"";if(i===l)return;const u=t.getRootNode();(u instanceof Document||u instanceof ShadowRoot)&&u.activeElement===t&&t.type!=="range"&&(s&&e===n||o&&t.value.trim()===l)||(t.value=l)}},hf={deep:!0,created(t,{value:e,modifiers:{number:n}},s){t._modelValue=e,Bn(t,"change",()=>{const o=Array.prototype.filter.call(t.options,a=>a.selected).map(a=>n?qo(Io(a)):Io(a));t[ls](t.multiple?Ho(t._modelValue)?new Set(o):o:o[0]),t._assigning=!0,ms(()=>{t._assigning=!1})}),t[ls]=Ro(s)},mounted(t,{value:e}){Ai(t,e)},beforeUpdate(t,{value:e},n){t._modelValue=e,t[ls]=Ro(n)},updated(t,{value:e}){t._assigning||Ai(t,e)}};function Ai(t,e){const n=t.multiple,s=ge(e);if(!(n&&!s&&!Ho(e))){for(let o=0,a=t.options.length;o<a;o++){const r=t.options[o],i=Io(r);if(n)if(s){const l=typeof i;l==="string"||l==="number"?r.selected=e.some(u=>String(u)===String(i)):r.selected=cd(e,i)>-1}else r.selected=e.has(i);else if(Ys(Io(r),e)){t.selectedIndex!==o&&(t.selectedIndex=o);return}}!n&&t.selectedIndex!==-1&&(t.selectedIndex=-1)}}function Io(t){return"_value"in t?t._value:t.value}const mf=["ctrl","shift","alt","meta"],gf={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>mf.some(n=>t[`${n}Key`]&&!e.includes(n))},nn=(t,e)=>{if(!t)return t;const n=t._withMods||(t._withMods={}),s=e.join(".");return n[s]||(n[s]=(o,...a)=>{for(let r=0;r<e.length;r++){const i=gf[e[r]];if(i&&i(o,e))return}return t(o,...a)})},vf={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},It=(t,e)=>{const n=t._withKeys||(t._withKeys={}),s=e.join(".");return n[s]||(n[s]=o=>{if(!("key"in o))return;const a=gn(o.key);if(e.some(r=>r===a||vf[r]===a))return t(o)})},bf=tt({patchProp:cf},Kp);let Ti;function yf(){return Ti||(Ti=Cp(bf))}const wf=(...t)=>{const e=yf().createApp(...t),{mount:n}=e;return e.mount=s=>{const o=kf(s);if(!o)return;const a=e._component;!xe(a)&&!a.render&&!a.template&&(a.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const r=n(o,!1,xf(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),r},e};function xf(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function kf(t){return Fe(t)?document.querySelector(t):t}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Zn=typeof document<"u";function Pu(t){return typeof t=="object"||"displayName"in t||"props"in t||"__vccOpts"in t}function Sf(t){return t.__esModule||t[Symbol.toStringTag]==="Module"||t.default&&Pu(t.default)}const _e=Object.assign;function ka(t,e){const n={};for(const s in e){const o=e[s];n[s]=Ht(o)?o.map(t):t(o)}return n}const Ls=()=>{},Ht=Array.isArray;function Oi(t,e){const n={};for(const s in t)n[s]=s in e?e[s]:t[s];return n}const Nu=/#/g,$f=/&/g,Ef=/\//g,Cf=/=/g,Af=/\?/g,Bu=/\+/g,Tf=/%5B/g,Of=/%5D/g,Fu=/%5E/g,_f=/%60/g,Vu=/%7B/g,Mf=/%7C/g,Hu=/%7D/g,Rf=/%20/g;function Ir(t){return t==null?"":encodeURI(""+t).replace(Mf,"|").replace(Tf,"[").replace(Of,"]")}function jf(t){return Ir(t).replace(Vu,"{").replace(Hu,"}").replace(Fu,"^")}function Ga(t){return Ir(t).replace(Bu,"%2B").replace(Rf,"+").replace(Nu,"%23").replace($f,"%26").replace(_f,"`").replace(Vu,"{").replace(Hu,"}").replace(Fu,"^")}function If(t){return Ga(t).replace(Cf,"%3D")}function Df(t){return Ir(t).replace(Nu,"%23").replace(Af,"%3F")}function Lf(t){return Df(t).replace(Ef,"%2F")}function qs(t){if(t==null)return null;try{return decodeURIComponent(""+t)}catch{}return""+t}const Pf=/\/$/,Nf=t=>t.replace(Pf,"");function Sa(t,e,n="/"){let s,o={},a="",r="";const i=e.indexOf("#");let l=e.indexOf("?");return l=i>=0&&l>i?-1:l,l>=0&&(s=e.slice(0,l),a=e.slice(l,i>0?i:e.length),o=t(a.slice(1))),i>=0&&(s=s||e.slice(0,i),r=e.slice(i,e.length)),s=Hf(s??e,n),{fullPath:s+a+r,path:s,query:o,hash:qs(r)}}function Bf(t,e){const n=e.query?t(e.query):"";return e.path+(n&&"?")+n+(e.hash||"")}function _i(t,e){return!e||!t.toLowerCase().startsWith(e.toLowerCase())?t:t.slice(e.length)||"/"}function Ff(t,e,n){const s=e.matched.length-1,o=n.matched.length-1;return s>-1&&s===o&&fs(e.matched[s],n.matched[o])&&Uu(e.params,n.params)&&t(e.query)===t(n.query)&&e.hash===n.hash}function fs(t,e){return(t.aliasOf||t)===(e.aliasOf||e)}function Uu(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(var n in t)if(!Vf(t[n],e[n]))return!1;return!0}function Vf(t,e){return Ht(t)?Mi(t,e):Ht(e)?Mi(e,t):(t==null?void 0:t.valueOf())===(e==null?void 0:e.valueOf())}function Mi(t,e){return Ht(e)?t.length===e.length&&t.every((n,s)=>n===e[s]):t.length===1&&t[0]===e}function Hf(t,e){if(t.startsWith("/"))return t;if(!t)return e;const n=e.split("/"),s=t.split("/"),o=s[s.length-1];(o===".."||o===".")&&s.push("");let a=n.length-1,r,i;for(r=0;r<s.length;r++)if(i=s[r],i!==".")if(i==="..")a>1&&a--;else break;return n.slice(0,a).join("/")+"/"+s.slice(r).join("/")}const $n={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let Wa=function(t){return t.pop="pop",t.push="push",t}({}),$a=function(t){return t.back="back",t.forward="forward",t.unknown="",t}({});function Uf(t){if(!t)if(Zn){const e=document.querySelector("base");t=e&&e.getAttribute("href")||"/",t=t.replace(/^\w+:\/\/[^\/]+/,"")}else t="/";return t[0]!=="/"&&t[0]!=="#"&&(t="/"+t),Nf(t)}const zf=/^[^#]+#/;function qf(t,e){return t.replace(zf,"#")+e}function Kf(t,e){const n=document.documentElement.getBoundingClientRect(),s=t.getBoundingClientRect();return{behavior:e.behavior,left:s.left-n.left-(e.left||0),top:s.top-n.top-(e.top||0)}}const ta=()=>({left:window.scrollX,top:window.scrollY});function Gf(t){let e;if("el"in t){const n=t.el,s=typeof n=="string"&&n.startsWith("#"),o=typeof n=="string"?s?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!o)return;e=Kf(o,t)}else e=t;"scrollBehavior"in document.documentElement.style?window.scrollTo(e):window.scrollTo(e.left!=null?e.left:window.scrollX,e.top!=null?e.top:window.scrollY)}function Ri(t,e){return(history.state?history.state.position-e:-1)+t}const Xa=new Map;function Wf(t,e){Xa.set(t,e)}function Xf(t){const e=Xa.get(t);return Xa.delete(t),e}function Yf(t){return typeof t=="string"||t&&typeof t=="object"}function zu(t){return typeof t=="string"||typeof t=="symbol"}let Ve=function(t){return t[t.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",t[t.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",t[t.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",t[t.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",t[t.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",t}({});const qu=Symbol("");Ve.MATCHER_NOT_FOUND+"",Ve.NAVIGATION_GUARD_REDIRECT+"",Ve.NAVIGATION_ABORTED+"",Ve.NAVIGATION_CANCELLED+"",Ve.NAVIGATION_DUPLICATED+"";function hs(t,e){return _e(new Error,{type:t,[qu]:!0},e)}function sn(t,e){return t instanceof Error&&qu in t&&(e==null||!!(t.type&e))}const Jf=["params","query","hash"];function Qf(t){if(typeof t=="string")return t;if(t.path!=null)return t.path;const e={};for(const n of Jf)n in t&&(e[n]=t[n]);return JSON.stringify(e,null,2)}function Zf(t){const e={};if(t===""||t==="?")return e;const n=(t[0]==="?"?t.slice(1):t).split("&");for(let s=0;s<n.length;++s){const o=n[s].replace(Bu," "),a=o.indexOf("="),r=qs(a<0?o:o.slice(0,a)),i=a<0?null:qs(o.slice(a+1));if(r in e){let l=e[r];Ht(l)||(l=e[r]=[l]),l.push(i)}else e[r]=i}return e}function ji(t){let e="";for(let n in t){const s=t[n];if(n=If(n),s==null){s!==void 0&&(e+=(e.length?"&":"")+n);continue}(Ht(s)?s.map(o=>o&&Ga(o)):[s&&Ga(s)]).forEach(o=>{o!==void 0&&(e+=(e.length?"&":"")+n,o!=null&&(e+="="+o))})}return e}function eh(t){const e={};for(const n in t){const s=t[n];s!==void 0&&(e[n]=Ht(s)?s.map(o=>o==null?null:""+o):s==null?s:""+s)}return e}const th=Symbol(""),Ii=Symbol(""),na=Symbol(""),Dr=Symbol(""),Ya=Symbol("");function $s(){let t=[];function e(s){return t.push(s),()=>{const o=t.indexOf(s);o>-1&&t.splice(o,1)}}function n(){t=[]}return{add:e,list:()=>t.slice(),reset:n}}function An(t,e,n,s,o,a=r=>r()){const r=s&&(s.enterCallbacks[o]=s.enterCallbacks[o]||[]);return()=>new Promise((i,l)=>{const u=p=>{p===!1?l(hs(Ve.NAVIGATION_ABORTED,{from:n,to:e})):p instanceof Error?l(p):Yf(p)?l(hs(Ve.NAVIGATION_GUARD_REDIRECT,{from:e,to:p})):(r&&s.enterCallbacks[o]===r&&typeof p=="function"&&r.push(p),i())},c=a(()=>t.call(s&&s.instances[o],e,n,u));let d=Promise.resolve(c);t.length<3&&(d=d.then(u)),d.catch(p=>l(p))})}function Ea(t,e,n,s,o=a=>a()){const a=[];for(const r of t)for(const i in r.components){let l=r.components[i];if(!(e!=="beforeRouteEnter"&&!r.instances[i]))if(Pu(l)){const u=(l.__vccOpts||l)[e];u&&a.push(An(u,n,s,r,i,o))}else{let u=l();a.push(()=>u.then(c=>{if(!c)throw new Error(`Couldn't resolve component "${i}" at "${r.path}"`);const d=Sf(c)?c.default:c;r.mods[i]=c,r.components[i]=d;const p=(d.__vccOpts||d)[e];return p&&An(p,n,s,r,i,o)()}))}}return a}function nh(t,e){const n=[],s=[],o=[],a=Math.max(e.matched.length,t.matched.length);for(let r=0;r<a;r++){const i=e.matched[r];i&&(t.matched.find(u=>fs(u,i))?s.push(i):n.push(i));const l=t.matched[r];l&&(e.matched.find(u=>fs(u,l))||o.push(l))}return[n,s,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let sh=()=>location.protocol+"//"+location.host;function Ku(t,e){const{pathname:n,search:s,hash:o}=e,a=t.indexOf("#");if(a>-1){let r=o.includes(t.slice(a))?t.slice(a).length:1,i=o.slice(r);return i[0]!=="/"&&(i="/"+i),_i(i,"")}return _i(n,t)+s+o}function oh(t,e,n,s){let o=[],a=[],r=null;const i=({state:p})=>{const m=Ku(t,location),b=n.value,g=e.value;let y=0;if(p){if(n.value=m,e.value=p,r&&r===b){r=null;return}y=g?p.position-g.position:0}else s(m);o.forEach(v=>{v(n.value,b,{delta:y,type:Wa.pop,direction:y?y>0?$a.forward:$a.back:$a.unknown})})};function l(){r=n.value}function u(p){o.push(p);const m=()=>{const b=o.indexOf(p);b>-1&&o.splice(b,1)};return a.push(m),m}function c(){if(document.visibilityState==="hidden"){const{history:p}=window;if(!p.state)return;p.replaceState(_e({},p.state,{scroll:ta()}),"")}}function d(){for(const p of a)p();a=[],window.removeEventListener("popstate",i),window.removeEventListener("pagehide",c),document.removeEventListener("visibilitychange",c)}return window.addEventListener("popstate",i),window.addEventListener("pagehide",c),document.addEventListener("visibilitychange",c),{pauseListeners:l,listen:u,destroy:d}}function Di(t,e,n,s=!1,o=!1){return{back:t,current:e,forward:n,replaced:s,position:window.history.length,scroll:o?ta():null}}function ah(t){const{history:e,location:n}=window,s={value:Ku(t,n)},o={value:e.state};o.value||a(s.value,{back:null,current:s.value,forward:null,position:e.length-1,replaced:!0,scroll:null},!0);function a(l,u,c){const d=t.indexOf("#"),p=d>-1?(n.host&&document.querySelector("base")?t:t.slice(d))+l:sh()+t+l;try{e[c?"replaceState":"pushState"](u,"",p),o.value=u}catch(m){console.error(m),n[c?"replace":"assign"](p)}}function r(l,u){a(l,_e({},e.state,Di(o.value.back,l,o.value.forward,!0),u,{position:o.value.position}),!0),s.value=l}function i(l,u){const c=_e({},o.value,e.state,{forward:l,scroll:ta()});a(c.current,c,!0),a(l,_e({},Di(s.value,l,null),{position:c.position+1},u),!1),s.value=l}return{location:s,state:o,push:i,replace:r}}function rh(t){t=Uf(t);const e=ah(t),n=oh(t,e.state,e.location,e.replace);function s(a,r=!0){r||n.pauseListeners(),history.go(a)}const o=_e({location:"",base:t,go:s,createHref:qf.bind(null,t)},e,n);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>e.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>e.state.value}),o}function ih(t){return t=location.host?t||location.pathname+location.search:"",t.includes("#")||(t+="#"),rh(t)}let Vn=function(t){return t[t.Static=0]="Static",t[t.Param=1]="Param",t[t.Group=2]="Group",t}({});var Ke=function(t){return t[t.Static=0]="Static",t[t.Param=1]="Param",t[t.ParamRegExp=2]="ParamRegExp",t[t.ParamRegExpEnd=3]="ParamRegExpEnd",t[t.EscapeNext=4]="EscapeNext",t}(Ke||{});const lh={type:Vn.Static,value:""},uh=/[a-zA-Z0-9_]/;function ch(t){if(!t)return[[]];if(t==="/")return[[lh]];if(!t.startsWith("/"))throw new Error(`Invalid path "${t}"`);function e(m){throw new Error(`ERR (${n})/"${u}": ${m}`)}let n=Ke.Static,s=n;const o=[];let a;function r(){a&&o.push(a),a=[]}let i=0,l,u="",c="";function d(){u&&(n===Ke.Static?a.push({type:Vn.Static,value:u}):n===Ke.Param||n===Ke.ParamRegExp||n===Ke.ParamRegExpEnd?(a.length>1&&(l==="*"||l==="+")&&e(`A repeatable param (${u}) must be alone in its segment. eg: '/:ids+.`),a.push({type:Vn.Param,value:u,regexp:c,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):e("Invalid state to consume buffer"),u="")}function p(){u+=l}for(;i<t.length;){if(l=t[i++],l==="\\"&&n!==Ke.ParamRegExp){s=n,n=Ke.EscapeNext;continue}switch(n){case Ke.Static:l==="/"?(u&&d(),r()):l===":"?(d(),n=Ke.Param):p();break;case Ke.EscapeNext:p(),n=s;break;case Ke.Param:l==="("?n=Ke.ParamRegExp:uh.test(l)?p():(d(),n=Ke.Static,l!=="*"&&l!=="?"&&l!=="+"&&i--);break;case Ke.ParamRegExp:l===")"?c[c.length-1]=="\\"?c=c.slice(0,-1)+l:n=Ke.ParamRegExpEnd:c+=l;break;case Ke.ParamRegExpEnd:d(),n=Ke.Static,l!=="*"&&l!=="?"&&l!=="+"&&i--,c="";break;default:e("Unknown state");break}}return n===Ke.ParamRegExp&&e(`Unfinished custom RegExp for param "${u}"`),d(),r(),o}const Li="[^/]+?",dh={sensitive:!1,strict:!1,start:!0,end:!0};var gt=function(t){return t[t._multiplier=10]="_multiplier",t[t.Root=90]="Root",t[t.Segment=40]="Segment",t[t.SubSegment=30]="SubSegment",t[t.Static=40]="Static",t[t.Dynamic=20]="Dynamic",t[t.BonusCustomRegExp=10]="BonusCustomRegExp",t[t.BonusWildcard=-50]="BonusWildcard",t[t.BonusRepeatable=-20]="BonusRepeatable",t[t.BonusOptional=-8]="BonusOptional",t[t.BonusStrict=.7000000000000001]="BonusStrict",t[t.BonusCaseSensitive=.25]="BonusCaseSensitive",t}(gt||{});const ph=/[.+*?^${}()[\]/\\]/g;function fh(t,e){const n=_e({},dh,e),s=[];let o=n.start?"^":"";const a=[];for(const u of t){const c=u.length?[]:[gt.Root];n.strict&&!u.length&&(o+="/");for(let d=0;d<u.length;d++){const p=u[d];let m=gt.Segment+(n.sensitive?gt.BonusCaseSensitive:0);if(p.type===Vn.Static)d||(o+="/"),o+=p.value.replace(ph,"\\$&"),m+=gt.Static;else if(p.type===Vn.Param){const{value:b,repeatable:g,optional:y,regexp:v}=p;a.push({name:b,repeatable:g,optional:y});const x=v||Li;if(x!==Li){m+=gt.BonusCustomRegExp;try{`${x}`}catch(E){throw new Error(`Invalid custom RegExp for param "${b}" (${x}): `+E.message)}}let S=g?`((?:${x})(?:/(?:${x}))*)`:`(${x})`;d||(S=y&&u.length<2?`(?:/${S})`:"/"+S),y&&(S+="?"),o+=S,m+=gt.Dynamic,y&&(m+=gt.BonusOptional),g&&(m+=gt.BonusRepeatable),x===".*"&&(m+=gt.BonusWildcard)}c.push(m)}s.push(c)}if(n.strict&&n.end){const u=s.length-1;s[u][s[u].length-1]+=gt.BonusStrict}n.strict||(o+="/?"),n.end?o+="$":n.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const r=new RegExp(o,n.sensitive?"":"i");function i(u){const c=u.match(r),d={};if(!c)return null;for(let p=1;p<c.length;p++){const m=c[p]||"",b=a[p-1];d[b.name]=m&&b.repeatable?m.split("/"):m}return d}function l(u){let c="",d=!1;for(const p of t){(!d||!c.endsWith("/"))&&(c+="/"),d=!1;for(const m of p)if(m.type===Vn.Static)c+=m.value;else if(m.type===Vn.Param){const{value:b,repeatable:g,optional:y}=m,v=b in u?u[b]:"";if(Ht(v)&&!g)throw new Error(`Provided param "${b}" is an array but it is not repeatable (* or + modifiers)`);const x=Ht(v)?v.join("/"):v;if(!x)if(y)p.length<2&&(c.endsWith("/")?c=c.slice(0,-1):d=!0);else throw new Error(`Missing required param "${b}"`);c+=x}}return c||"/"}return{re:r,score:s,keys:a,parse:i,stringify:l}}function hh(t,e){let n=0;for(;n<t.length&&n<e.length;){const s=e[n]-t[n];if(s)return s;n++}return t.length<e.length?t.length===1&&t[0]===gt.Static+gt.Segment?-1:1:t.length>e.length?e.length===1&&e[0]===gt.Static+gt.Segment?1:-1:0}function Gu(t,e){let n=0;const s=t.score,o=e.score;for(;n<s.length&&n<o.length;){const a=hh(s[n],o[n]);if(a)return a;n++}if(Math.abs(o.length-s.length)===1){if(Pi(s))return 1;if(Pi(o))return-1}return o.length-s.length}function Pi(t){const e=t[t.length-1];return t.length>0&&e[e.length-1]<0}const mh={strict:!1,end:!0,sensitive:!1};function gh(t,e,n){const s=fh(ch(t.path),n),o=_e(s,{record:t,parent:e,children:[],alias:[]});return e&&!o.record.aliasOf==!e.record.aliasOf&&e.children.push(o),o}function vh(t,e){const n=[],s=new Map;e=Oi(mh,e);function o(d){return s.get(d)}function a(d,p,m){const b=!m,g=Bi(d);g.aliasOf=m&&m.record;const y=Oi(e,d),v=[g];if("alias"in d){const E=typeof d.alias=="string"?[d.alias]:d.alias;for(const R of E)v.push(Bi(_e({},g,{components:m?m.record.components:g.components,path:R,aliasOf:m?m.record:g})))}let x,S;for(const E of v){const{path:R}=E;if(p&&R[0]!=="/"){const j=p.record.path,z=j[j.length-1]==="/"?"":"/";E.path=p.record.path+(R&&z+R)}if(x=gh(E,p,y),m?m.alias.push(x):(S=S||x,S!==x&&S.alias.push(x),b&&d.name&&!Fi(x)&&r(d.name)),Wu(x)&&l(x),g.children){const j=g.children;for(let z=0;z<j.length;z++)a(j[z],x,m&&m.children[z])}m=m||x}return S?()=>{r(S)}:Ls}function r(d){if(zu(d)){const p=s.get(d);p&&(s.delete(d),n.splice(n.indexOf(p),1),p.children.forEach(r),p.alias.forEach(r))}else{const p=n.indexOf(d);p>-1&&(n.splice(p,1),d.record.name&&s.delete(d.record.name),d.children.forEach(r),d.alias.forEach(r))}}function i(){return n}function l(d){const p=wh(d,n);n.splice(p,0,d),d.record.name&&!Fi(d)&&s.set(d.record.name,d)}function u(d,p){let m,b={},g,y;if("name"in d&&d.name){if(m=s.get(d.name),!m)throw hs(Ve.MATCHER_NOT_FOUND,{location:d});y=m.record.name,b=_e(Ni(p.params,m.keys.filter(S=>!S.optional).concat(m.parent?m.parent.keys.filter(S=>S.optional):[]).map(S=>S.name)),d.params&&Ni(d.params,m.keys.map(S=>S.name))),g=m.stringify(b)}else if(d.path!=null)g=d.path,m=n.find(S=>S.re.test(g)),m&&(b=m.parse(g),y=m.record.name);else{if(m=p.name?s.get(p.name):n.find(S=>S.re.test(p.path)),!m)throw hs(Ve.MATCHER_NOT_FOUND,{location:d,currentLocation:p});y=m.record.name,b=_e({},p.params,d.params),g=m.stringify(b)}const v=[];let x=m;for(;x;)v.unshift(x.record),x=x.parent;return{name:y,path:g,params:b,matched:v,meta:yh(v)}}t.forEach(d=>a(d));function c(){n.length=0,s.clear()}return{addRoute:a,resolve:u,removeRoute:r,clearRoutes:c,getRoutes:i,getRecordMatcher:o}}function Ni(t,e){const n={};for(const s of e)s in t&&(n[s]=t[s]);return n}function Bi(t){const e={path:t.path,redirect:t.redirect,name:t.name,meta:t.meta||{},aliasOf:t.aliasOf,beforeEnter:t.beforeEnter,props:bh(t),children:t.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in t?t.components||null:t.component&&{default:t.component}};return Object.defineProperty(e,"mods",{value:{}}),e}function bh(t){const e={},n=t.props||!1;if("component"in t)e.default=n;else for(const s in t.components)e[s]=typeof n=="object"?n[s]:n;return e}function Fi(t){for(;t;){if(t.record.aliasOf)return!0;t=t.parent}return!1}function yh(t){return t.reduce((e,n)=>_e(e,n.meta),{})}function wh(t,e){let n=0,s=e.length;for(;n!==s;){const a=n+s>>1;Gu(t,e[a])<0?s=a:n=a+1}const o=xh(t);return o&&(s=e.lastIndexOf(o,s-1)),s}function xh(t){let e=t;for(;e=e.parent;)if(Wu(e)&&Gu(t,e)===0)return e}function Wu({record:t}){return!!(t.name||t.components&&Object.keys(t.components).length||t.redirect)}function Vi(t){const e=Lt(na),n=Lt(Dr),s=$(()=>{const l=f(t.to);return e.resolve(l)}),o=$(()=>{const{matched:l}=s.value,{length:u}=l,c=l[u-1],d=n.matched;if(!c||!d.length)return-1;const p=d.findIndex(fs.bind(null,c));if(p>-1)return p;const m=Hi(l[u-2]);return u>1&&Hi(c)===m&&d[d.length-1].path!==m?d.findIndex(fs.bind(null,l[u-2])):p}),a=$(()=>o.value>-1&&Eh(n.params,s.value.params)),r=$(()=>o.value>-1&&o.value===n.matched.length-1&&Uu(n.params,s.value.params));function i(l={}){if($h(l)){const u=e[f(t.replace)?"replace":"push"](f(t.to)).catch(Ls);return t.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>u),u}return Promise.resolve()}return{route:s,href:$(()=>s.value.href),isActive:a,isExactActive:r,navigate:i}}function kh(t){return t.length===1?t[0]:t}const Sh=Z({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Vi,setup(t,{slots:e}){const n=Pe(Vi(t)),{options:s}=Lt(na),o=$(()=>({[Ui(t.activeClass,s.linkActiveClass,"router-link-active")]:n.isActive,[Ui(t.exactActiveClass,s.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const a=e.default&&kh(e.default(n));return t.custom?a:Du("a",{"aria-current":n.isExactActive?t.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:o.value},a)}}}),Ks=Sh;function $h(t){if(!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)&&!t.defaultPrevented&&!(t.button!==void 0&&t.button!==0)){if(t.currentTarget&&t.currentTarget.getAttribute){const e=t.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(e))return}return t.preventDefault&&t.preventDefault(),!0}}function Eh(t,e){for(const n in e){const s=e[n],o=t[n];if(typeof s=="string"){if(s!==o)return!1}else if(!Ht(o)||o.length!==s.length||s.some((a,r)=>a.valueOf()!==o[r].valueOf()))return!1}return!0}function Hi(t){return t?t.aliasOf?t.aliasOf.path:t.path:""}const Ui=(t,e,n)=>t??e??n,Ch=Z({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(t,{attrs:e,slots:n}){const s=Lt(Ya),o=$(()=>t.route||s.value),a=Lt(Ii,0),r=$(()=>{let u=f(a);const{matched:c}=o.value;let d;for(;(d=c[u])&&!d.components;)u++;return u}),i=$(()=>o.value.matched[r.value]);vo(Ii,$(()=>r.value+1)),vo(th,i),vo(Ya,o);const l=B();return Te(()=>[l.value,i.value,t.name],([u,c,d],[p,m,b])=>{c&&(c.instances[d]=u,m&&m!==c&&u&&u===p&&(c.leaveGuards.size||(c.leaveGuards=m.leaveGuards),c.updateGuards.size||(c.updateGuards=m.updateGuards))),u&&c&&(!m||!fs(c,m)||!p)&&(c.enterCallbacks[d]||[]).forEach(g=>g(u))},{flush:"post"}),()=>{const u=o.value,c=t.name,d=i.value,p=d&&d.components[c];if(!p)return zi(n.default,{Component:p,route:u});const m=d.props[c],b=m?m===!0?u.params:typeof m=="function"?m(u):m:null,y=Du(p,_e({},b,e,{onVnodeUnmounted:v=>{v.component.isUnmounted&&(d.instances[c]=null)},ref:l}));return zi(n.default,{Component:y,route:u})||y}}});function zi(t,e){if(!t)return null;const n=t(e);return n.length===1?n[0]:n}const Xu=Ch;function Ah(t){const e=vh(t.routes,t),n=t.parseQuery||Zf,s=t.stringifyQuery||ji,o=t.history,a=$s(),r=$s(),i=$s(),l=Er($n);let u=$n;Zn&&t.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const c=ka.bind(null,H=>""+H),d=ka.bind(null,Lf),p=ka.bind(null,qs);function m(H,le){let se,de;return zu(H)?(se=e.getRecordMatcher(H),de=le):de=H,e.addRoute(de,se)}function b(H){const le=e.getRecordMatcher(H);le&&e.removeRoute(le)}function g(){return e.getRoutes().map(H=>H.record)}function y(H){return!!e.getRecordMatcher(H)}function v(H,le){if(le=_e({},le||l.value),typeof H=="string"){const _=Sa(n,H,le.path),V=e.resolve({path:_.path},le),U=o.createHref(_.fullPath);return _e(_,V,{params:p(V.params),hash:qs(_.hash),redirectedFrom:void 0,href:U})}let se;if(H.path!=null)se=_e({},H,{path:Sa(n,H.path,le.path).path});else{const _=_e({},H.params);for(const V in _)_[V]==null&&delete _[V];se=_e({},H,{params:d(_)}),le.params=d(le.params)}const de=e.resolve(se,le),ke=H.hash||"";de.params=c(p(de.params));const k=Bf(s,_e({},H,{hash:jf(ke),path:de.path})),A=o.createHref(k);return _e({fullPath:k,hash:ke,query:s===ji?eh(H.query):H.query||{}},de,{redirectedFrom:void 0,href:A})}function x(H){return typeof H=="string"?Sa(n,H,l.value.path):_e({},H)}function S(H,le){if(u!==H)return hs(Ve.NAVIGATION_CANCELLED,{from:le,to:H})}function E(H){return z(H)}function R(H){return E(_e(x(H),{replace:!0}))}function j(H,le){const se=H.matched[H.matched.length-1];if(se&&se.redirect){const{redirect:de}=se;let ke=typeof de=="function"?de(H,le):de;return typeof ke=="string"&&(ke=ke.includes("?")||ke.includes("#")?ke=x(ke):{path:ke},ke.params={}),_e({query:H.query,hash:H.hash,params:ke.path!=null?{}:H.params},ke)}}function z(H,le){const se=u=v(H),de=l.value,ke=H.state,k=H.force,A=H.replace===!0,_=j(se,de);if(_)return z(_e(x(_),{state:typeof _=="object"?_e({},ke,_.state):ke,force:k,replace:A}),le||se);const V=se;V.redirectedFrom=le;let U;return!k&&Ff(s,de,se)&&(U=hs(Ve.NAVIGATION_DUPLICATED,{to:V,from:de}),nt(de,de,!0,!1)),(U?Promise.resolve(U):I(V,de)).catch(F=>sn(F)?sn(F,Ve.NAVIGATION_GUARD_REDIRECT)?F:Se(F):G(F,V,de)).then(F=>{if(F){if(sn(F,Ve.NAVIGATION_GUARD_REDIRECT))return z(_e({replace:A},x(F.to),{state:typeof F.to=="object"?_e({},ke,F.to.state):ke,force:k}),le||V)}else F=Ae(V,de,!0,A,ke);return ve(V,de,F),F})}function P(H,le){const se=S(H,le);return se?Promise.reject(se):Promise.resolve()}function L(H){const le=Oe.values().next().value;return le&&typeof le.runWithContext=="function"?le.runWithContext(H):H()}function I(H,le){let se;const[de,ke,k]=nh(H,le);se=Ea(de.reverse(),"beforeRouteLeave",H,le);for(const _ of de)_.leaveGuards.forEach(V=>{se.push(An(V,H,le))});const A=P.bind(null,H,le);return se.push(A),lt(se).then(()=>{se=[];for(const _ of a.list())se.push(An(_,H,le));return se.push(A),lt(se)}).then(()=>{se=Ea(ke,"beforeRouteUpdate",H,le);for(const _ of ke)_.updateGuards.forEach(V=>{se.push(An(V,H,le))});return se.push(A),lt(se)}).then(()=>{se=[];for(const _ of k)if(_.beforeEnter)if(Ht(_.beforeEnter))for(const V of _.beforeEnter)se.push(An(V,H,le));else se.push(An(_.beforeEnter,H,le));return se.push(A),lt(se)}).then(()=>(H.matched.forEach(_=>_.enterCallbacks={}),se=Ea(k,"beforeRouteEnter",H,le,L),se.push(A),lt(se))).then(()=>{se=[];for(const _ of r.list())se.push(An(_,H,le));return se.push(A),lt(se)}).catch(_=>sn(_,Ve.NAVIGATION_CANCELLED)?_:Promise.reject(_))}function ve(H,le,se){i.list().forEach(de=>L(()=>de(H,le,se)))}function Ae(H,le,se,de,ke){const k=S(H,le);if(k)return k;const A=le===$n,_=Zn?history.state:{};se&&(de||A?o.replace(H.fullPath,_e({scroll:A&&_&&_.scroll},ke)):o.push(H.fullPath,ke)),l.value=H,nt(H,le,se,A),Se()}let q;function ae(){q||(q=o.listen((H,le,se)=>{if(!qe.listening)return;const de=v(H),ke=j(de,qe.currentRoute.value);if(ke){z(_e(ke,{replace:!0,force:!0}),de).catch(Ls);return}u=de;const k=l.value;Zn&&Wf(Ri(k.fullPath,se.delta),ta()),I(de,k).catch(A=>sn(A,Ve.NAVIGATION_ABORTED|Ve.NAVIGATION_CANCELLED)?A:sn(A,Ve.NAVIGATION_GUARD_REDIRECT)?(z(_e(x(A.to),{force:!0}),de).then(_=>{sn(_,Ve.NAVIGATION_ABORTED|Ve.NAVIGATION_DUPLICATED)&&!se.delta&&se.type===Wa.pop&&o.go(-1,!1)}).catch(Ls),Promise.reject()):(se.delta&&o.go(-se.delta,!1),G(A,de,k))).then(A=>{A=A||Ae(de,k,!1),A&&(se.delta&&!sn(A,Ve.NAVIGATION_CANCELLED)?o.go(-se.delta,!1):se.type===Wa.pop&&sn(A,Ve.NAVIGATION_ABORTED|Ve.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),ve(de,k,A)}).catch(Ls)}))}let N=$s(),J=$s(),ue;function G(H,le,se){Se(H);const de=J.list();return de.length?de.forEach(ke=>ke(H,le,se)):console.error(H),Promise.reject(H)}function ie(){return ue&&l.value!==$n?Promise.resolve():new Promise((H,le)=>{N.add([H,le])})}function Se(H){return ue||(ue=!H,ae(),N.list().forEach(([le,se])=>H?se(H):le()),N.reset()),H}function nt(H,le,se,de){const{scrollBehavior:ke}=t;if(!Zn||!ke)return Promise.resolve();const k=!se&&Xf(Ri(H.fullPath,0))||(de||!se)&&history.state&&history.state.scroll||null;return ms().then(()=>ke(H,le,k)).then(A=>A&&Gf(A)).catch(A=>G(A,H,le))}const X=H=>o.go(H);let me;const Oe=new Set,qe={currentRoute:l,listening:!0,addRoute:m,removeRoute:b,clearRoutes:e.clearRoutes,hasRoute:y,getRoutes:g,resolve:v,options:t,push:E,replace:R,go:X,back:()=>X(-1),forward:()=>X(1),beforeEach:a.add,beforeResolve:r.add,afterEach:i.add,onError:J.add,isReady:ie,install(H){H.component("RouterLink",Ks),H.component("RouterView",Xu),H.config.globalProperties.$router=qe,Object.defineProperty(H.config.globalProperties,"$route",{enumerable:!0,get:()=>f(l)}),Zn&&!me&&l.value===$n&&(me=!0,E(o.location).catch(de=>{}));const le={};for(const de in $n)Object.defineProperty(le,de,{get:()=>l.value[de],enumerable:!0});H.provide(na,qe),H.provide(Dr,Yl(le)),H.provide(Ya,l);const se=H.unmount;Oe.add(H),H.unmount=function(){Oe.delete(H),Oe.size<1&&(u=$n,q&&q(),q=null,l.value=$n,me=!1,ue=!1),se()}}};function lt(H){return H.reduce((le,se)=>le.then(()=>L(se)),Promise.resolve())}return qe}function Lr(){return Lt(na)}function Yu(t){return Lt(Dr)}const Be=(t,e,n,s,o,a,r)=>({array:[...t],comparing:e,swapping:n,sorted:[...s],comparisons:o,swaps:a,done:!1,line:r}),Rt=(t,e,n,s)=>({array:[...t],comparing:[],swapping:[],sorted:t.map((o,a)=>a),comparisons:e,swaps:n,done:!0,line:s});function*Th(t){const e=[...t],n=e.length,s=new Set;let o=0,a=0;for(let r=0;r<n-1;r++){let i=!1;for(let l=0;l<n-1-r;l++)o++,yield Be(e,[l,l+1],[],s,o,a,2),e[l]>e[l+1]&&([e[l],e[l+1]]=[e[l+1],e[l]],a++,i=!0,yield Be(e,[],[l,l+1],s,o,a,3));if(s.add(n-1-r),!i)break}yield Rt(e,o,a,6)}function*Oh(t){const e=[...t],n=e.length,s=new Set;let o=0,a=0;for(let r=0;r<n;r++){let i=r;for(let l=r+1;l<n;l++)o++,yield Be(e,[i,l],[],s,o,a,3),e[l]<e[i]&&(i=l);i!==r&&([e[r],e[i]]=[e[i],e[r]],a++,yield Be(e,[],[r,i],s,o,a,5)),s.add(r)}yield Rt(e,o,a,7)}function*_h(t){const e=[...t],n=e.length,s=new Set;let o=0,a=0;for(let r=1;r<n;r++){let i=r;for(;i>0&&(o++,yield Be(e,[i-1,i],[],s,o,a,2),e[i-1]>e[i]);)[e[i-1],e[i]]=[e[i],e[i-1]],a++,yield Be(e,[],[i-1,i],s,o,a,3),i--}yield Rt(e,o,a,5)}function*Mh(t){const e=[...t],n=new Set;let s=0,o=0;function*a(r,i){if(i-r<=1)return;const l=r+i>>1;yield*a(r,l),yield*a(l,i);const u=[];let c=r,d=l;for(;c<l&&d<i;)s++,yield Be(e,[c,d],[],n,s,o,5),e[c]<=e[d]?u.push(e[c++]):u.push(e[d++]);for(;c<l;)u.push(e[c++]);for(;d<i;)u.push(e[d++]);for(let p=0;p<u.length;p++)e[r+p]=u[p],o++,yield Be(e,[],[r+p],n,s,o,7)}yield*a(0,e.length),yield Rt(e,s,o,8)}function*Rh(t){const e=[...t],n=new Set;let s=0,o=0;function*a(r,i){if(r>i)return;if(r===i){n.add(r);return}const l=e[i];let u=r;for(let c=r;c<i;c++)s++,yield Be(e,[c,i],[],n,s,o,4),e[c]<l&&(u!==c&&([e[u],e[c]]=[e[c],e[u]],o++,yield Be(e,[],[u,c],n,s,o,5)),u++);u!==i&&([e[u],e[i]]=[e[i],e[u]],o++,yield Be(e,[],[u,i],n,s,o,6)),n.add(u),yield*a(r,u-1),yield*a(u+1,i)}yield*a(0,e.length-1),yield Rt(e,s,o,8)}function*jh(t){const e=[...t],n=e.length,s=new Set;let o=0,a=0;function*r(i,l){for(;2*i+1<=l;){let u=2*i+1;if(u+1<=l&&(o++,yield Be(e,[u,u+1],[],s,o,a,2),e[u]<e[u+1]&&u++),o++,yield Be(e,[i,u],[],s,o,a,3),e[i]<e[u])[e[i],e[u]]=[e[u],e[i]],a++,yield Be(e,[],[i,u],s,o,a,4),i=u;else return}}for(let i=(n>>1)-1;i>=0;i--)yield*r(i,n-1);for(let i=n-1;i>0;i--)[e[0],e[i]]=[e[i],e[0]],a++,yield Be(e,[],[0,i],s,o,a,8),s.add(i),yield*r(0,i-1);s.add(0),yield Rt(e,o,a,10)}function*Ih(t){const e=[...t],n=e.length,s=new Set;let o=0,a=0;for(let r=Math.floor(n/2);r>0;r=Math.floor(r/2))for(let i=r;i<n;i++){let l=i;for(;l>=r&&(o++,yield Be(e,[l-r,l],[],s,o,a,3),e[l-r]>e[l]);)[e[l-r],e[l]]=[e[l],e[l-r]],a++,yield Be(e,[],[l-r,l],s,o,a,4),l-=r}yield Rt(e,o,a,6)}const Dh=1.3;function*Lh(t){const e=[...t],n=e.length,s=new Set;let o=0,a=0,r=n,i=!0;for(;r>1||i;){r=Math.floor(r/Dh),r<1&&(r=1),i=!1;for(let l=0;l+r<n;l++)o++,yield Be(e,[l,l+r],[],s,o,a,5),e[l]>e[l+r]&&([e[l],e[l+r]]=[e[l+r],e[l]],a++,i=!0,yield Be(e,[],[l,l+r],s,o,a,6))}yield Rt(e,o,a,7)}function*Ph(t){const e=[...t],n=e.length,s=new Set,o=0;let a=0;if(n===0){yield Rt(e,o,a,8);return}const r=Math.max(...e),i=new Array(r+1).fill(0);for(let u=0;u<n;u++)yield Be(e,[u],[],s,o,a,2),i[e[u]]++;for(let u=1;u<=r;u++)i[u]+=i[u-1];const l=new Array(n).fill(0);for(let u=n-1;u>=0;u--){const c=e[u],d=--i[c];l[d]=c,a++,yield Be(l,[],[d],s,o,a,7)}yield Rt(l,o,a,8)}const ao=10;function*Nh(t){let e=[...t];const n=e.length,s=new Set,o=0;let a=0;if(n===0){yield Rt(e,o,a,11);return}const r=Math.max(...e);for(let i=1;Math.floor(r/i)>0;i*=ao){const l=d=>Math.floor(d/i)%ao,u=new Array(ao).fill(0);for(let d=0;d<n;d++)yield Be(e,[d],[],s,o,a,4),u[l(e[d])]++;for(let d=1;d<ao;d++)u[d]+=u[d-1];const c=new Array(n).fill(0);for(let d=n-1;d>=0;d--){const p=--u[l(e[d])];c[p]=e[d],a++,yield Be(c,[],[p],s,o,a,9)}e=c}yield Rt(e,o,a,11)}const us={bubble:{name:"Bubble Sort",generator:Th,description:"Repeatedly compares adjacent elements and swaps them if out of order, letting the largest values bubble to the end each pass.",complexity:{best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!0},selection:{name:"Selection Sort",generator:Oh,description:"Scans the unsorted region for the minimum element and swaps it into place, growing a sorted prefix from the front.",complexity:{best:"O(n²)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!1},insertion:{name:"Insertion Sort",generator:_h,description:"Builds the sorted array one item at a time by shifting each new element left until it sits in the correct spot.",complexity:{best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!0},merge:{name:"Merge Sort",generator:Mh,description:"Divides the array in half recursively, sorts each half, then merges the sorted halves back together. Consistent O(n log n).",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)",space:"O(n)"},stable:!0},quick:{name:"Quick Sort",generator:Rh,description:"Partitions the array around a pivot so smaller values sit left and larger right, then recurses into each side. Fast in practice.",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n²)",space:"O(log n)"},stable:!1},heap:{name:"Heap Sort",generator:jh,description:"Builds a max-heap, then repeatedly moves the largest element to the end and re-heapifies the shrinking heap.",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)",space:"O(1)"},stable:!1},shell:{name:"Shell Sort",generator:Ih,description:"Generalizes insertion sort by comparing and swapping elements far apart first, shrinking the gap each pass until a final gap-1 pass leaves the array sorted.",complexity:{best:"O(n log n)",average:"O(n^1.5)",worst:"O(n²)",space:"O(1)"},stable:!1},comb:{name:"Comb Sort",generator:Lh,description:"Improves bubble sort by comparing elements separated by a shrinking gap (÷1.3 each pass) instead of only adjacent ones, clearing small trailing values much faster.",complexity:{best:"O(n log n)",average:"O(n²/2ᵖ)",worst:"O(n²)",space:"O(1)"},stable:!1},counting:{name:"Counting Sort",generator:Ph,description:"Counts how many times each value occurs, turns those counts into placement offsets, and drops every element straight into its final slot — no comparisons needed.",complexity:{best:"O(n + k)",average:"O(n + k)",worst:"O(n + k)",space:"O(n + k)"},stable:!0},radix:{name:"Radix Sort",generator:Nh,description:"Sorts integers one decimal digit at a time, least significant first, using a stable counting sort per digit until every digit position has been processed.",complexity:{best:"O(d·(n + b))",average:"O(d·(n + b))",worst:"O(d·(n + b))",space:"O(n + b)"},stable:!0}},Gn=(t,e,n,s,o,a,r)=>({array:[...t],low:e,high:n,mid:s,checking:o,target:a,foundIndex:null,comparisons:r,done:!1}),At=(t,e,n,s)=>({array:[...t],low:null,high:null,mid:null,checking:null,target:e,foundIndex:n,comparisons:s,done:!0});function*Bh(t,e){const n=[...t],s=n.length;let o=0;for(let a=0;a<s;a++)if(o++,yield Gn(n,0,s-1,null,a,e,o),n[a]===e){yield At(n,e,a,o);return}yield At(n,e,null,o)}function*Fh(t,e){const n=[...t];let s=0,o=n.length-1,a=0;for(;s<=o;){const r=Math.floor((s+o)/2);if(a++,yield Gn(n,s,o,r,r,e,a),n[r]===e){yield At(n,e,r,a);return}n[r]<e?s=r+1:o=r-1}yield At(n,e,null,a)}function*Vh(t,e){const n=[...t],s=n.length;let o=0;if(s===0){yield At(n,e,null,o);return}const a=Math.max(1,Math.floor(Math.sqrt(s)));let r=0,i=Math.min(a,s)-1;for(;;){if(o++,yield Gn(n,r,i,null,i,e,o),n[i]===e){yield At(n,e,i,o);return}if(n[i]>e||i===s-1)break;r=i+1,i=Math.min(i+a,s-1)}for(let l=r;l<i;l++)if(o++,yield Gn(n,r,i,null,l,e,o),n[l]===e){yield At(n,e,l,o);return}yield At(n,e,null,o)}function*Hh(t,e){const n=[...t];let s=0,o=n.length-1,a=0;for(;s<=o&&e>=n[s]&&e<=n[o];){let r;if(n[s]===n[o]?r=s:r=s+Math.floor((e-n[s])*(o-s)/(n[o]-n[s])),a++,yield Gn(n,s,o,r,r,e,a),n[r]===e){yield At(n,e,r,a);return}n[r]<e?s=r+1:o=r-1}yield At(n,e,null,a)}function*Uh(t,e){const n=[...t],s=n.length;let o=0,a=0,r=1;for(;r<s;){if(o++,yield Gn(n,a,r,null,r,e,o),n[r]===e){yield At(n,e,r,o);return}if(n[r]>e)break;a=r,r*=2}let i=Math.min(r,s-1);for(;a<=i;){const l=Math.floor((a+i)/2);if(o++,yield Gn(n,a,i,l,l,e,o),n[l]===e){yield At(n,e,l,o);return}n[l]<e?a=l+1:i=l-1}yield At(n,e,null,o)}const sa={linear:{name:"Linear Search",generator:Bh,description:"Scans the array from left to right, comparing each element to the target until a match is found or every element has been checked.",complexity:{best:"O(1)",average:"O(n)",worst:"O(n)",space:"O(1)"}},binary:{name:"Binary Search",generator:Fh,description:"Repeatedly compares the target to the middle element of a sorted array and discards the half that cannot contain it, halving the search range each step.",complexity:{best:"O(1)",average:"O(log n)",worst:"O(log n)",space:"O(1)"}},jump:{name:"Jump Search",generator:Vh,description:"Advances through a sorted array in fixed-size blocks of about √n, testing only the last element of each block, then falls back to a linear scan of the block where the target must lie.",complexity:{best:"O(1)",average:"O(√n)",worst:"O(√n)",space:"O(1)"}},interpolation:{name:"Interpolation Search",generator:Hh,description:"Estimates where the target should be by linearly interpolating between the values at the low and high ends of the search range, rather than always probing the midpoint like binary search.",complexity:{best:"O(1)",average:"O(log log n)",worst:"O(n)",space:"O(1)"}},exponential:{name:"Exponential Search",generator:Uh,description:"Doubles a bound (1, 2, 4, 8, ...) until it overshoots the target, then binary searches within the range that doubling identified.",complexity:{best:"O(1)",average:"O(log n)",worst:"O(log n)",space:"O(1)"}}},gs=(t,e,n)=>({visited:[...t],frontier:[...e],current:n,path:[],done:!1}),Xe=(t,e)=>({visited:[...t],frontier:[],current:null,path:[...e],done:!0}),vs=[[-1,0],[1,0],[0,-1],[0,1]],Ze=(t,e)=>`${t},${e}`;function bs(t){const e=t.length,n=e>0?t[0].length:0,s=(a,r)=>a>=0&&a<e&&r>=0&&r<n;return{rows:e,cols:n,inBounds:s,isOpen:(a,r)=>s(a,r)&&t[a][r]===0}}function Zs(t,e){const n=[e];let s=Ze(e.row,e.col);for(;t.has(s);){const o=t.get(s);n.push(o),s=Ze(o.row,o.col)}return n.reverse()}function*zh(t,e,n){const{isOpen:s}=bs(t);if(!s(e.row,e.col)||!s(n.row,n.col)){yield Xe([],[]);return}const o=new Map,a=new Set([Ze(e.row,e.col)]),r=[],i=[e];for(;i.length>0;){const l=i.shift();if(r.push(l),yield gs(r,i,l),l.row===n.row&&l.col===n.col){yield Xe(r,Zs(o,n));return}for(const[u,c]of vs){const d=l.row+u,p=l.col+c;if(!s(d,p))continue;const m=Ze(d,p);a.has(m)||(a.add(m),o.set(m,l),i.push({row:d,col:p}))}}yield Xe(r,[])}function*qh(t,e,n){const{isOpen:s}=bs(t);if(!s(e.row,e.col)||!s(n.row,n.col)){yield Xe([],[]);return}const o=new Map,a=new Set([Ze(e.row,e.col)]),r=[],i=[e];for(;i.length>0;){const l=i.pop();if(r.push(l),yield gs(r,i,l),l.row===n.row&&l.col===n.col){yield Xe(r,Zs(o,n));return}for(const[u,c]of vs){const d=l.row+u,p=l.col+c;if(!s(d,p))continue;const m=Ze(d,p);a.has(m)||(a.add(m),o.set(m,l),i.push({row:d,col:p}))}}yield Xe(r,[])}function*Kh(t,e,n){const{isOpen:s}=bs(t);if(!s(e.row,e.col)||!s(n.row,n.col)){yield Xe([],[]);return}const o=Ze(e.row,e.col),a=new Map([[o,0]]),r=new Map,i=new Set,l=new Map([[o,e]]),u=[];for(;l.size>0;){let c=null,d=null,p=1/0;for(const[m,b]of l){const g=a.get(m);g<p&&(p=g,c=m,d=b)}if(l.delete(c),i.add(c),u.push(d),yield gs(u,[...l.values()],d),d.row===n.row&&d.col===n.col){yield Xe(u,Zs(r,n));return}for(const[m,b]of vs){const g=d.row+m,y=d.col+b;if(!s(g,y))continue;const v=Ze(g,y);if(i.has(v))continue;const x=p+1;x<(a.get(v)??1/0)&&(a.set(v,x),r.set(v,d),l.set(v,{row:g,col:y}))}}yield Xe(u,[])}function qi(t,e,n){return Math.abs(t-n.row)+Math.abs(e-n.col)}function*Gh(t,e,n){const{isOpen:s}=bs(t);if(!s(e.row,e.col)||!s(n.row,n.col)){yield Xe([],[]);return}const o=Ze(e.row,e.col),a=new Map([[o,0]]),r=new Map([[o,qi(e.row,e.col,n)]]),i=new Map,l=new Set,u=new Map([[o,e]]),c=[];for(;u.size>0;){let d=null,p=null,m=1/0;for(const[g,y]of u){const v=r.get(g)??1/0;v<m&&(m=v,d=g,p=y)}if(u.delete(d),l.add(d),c.push(p),yield gs(c,[...u.values()],p),p.row===n.row&&p.col===n.col){yield Xe(c,Zs(i,n));return}const b=a.get(d);for(const[g,y]of vs){const v=p.row+g,x=p.col+y;if(!s(v,x))continue;const S=Ze(v,x);if(l.has(S))continue;const E=b+1;E<(a.get(S)??1/0)&&(a.set(S,E),r.set(S,E+qi(v,x,n)),i.set(S,p),u.set(S,{row:v,col:x}))}}yield Xe(c,[])}function*Wh(t,e,n){const{rows:s,cols:o,isOpen:a}=bs(t);if(!a(e.row,e.col)||!a(n.row,n.col)){yield Xe([],[]);return}const r=[];for(let c=0;c<s;c++)for(let d=0;d<o;d++)a(c,d)&&r.push({row:c,col:d});const i=new Map([[Ze(e.row,e.col),0]]),l=new Map,u=[e];for(let c=0;c<r.length-1;c++){const d=[];for(const p of r){const m=i.get(Ze(p.row,p.col));if(m!==void 0)for(const[b,g]of vs){const y=p.row+b,v=p.col+g;if(!a(y,v))continue;const x=Ze(y,v),S=m+1,E=i.get(x);E!==void 0&&S>=E||(E===void 0&&u.push({row:y,col:v}),i.set(x,S),l.set(x,p),d.push({row:y,col:v}),yield gs(u,d,{row:y,col:v}))}}if(d.length===0)break}if(!i.has(Ze(n.row,n.col))){yield Xe(u,[]);return}yield Xe(u,Zs(l,n))}const Xh=600;function*Yh(t,e,n){const{rows:s,cols:o,isOpen:a}=bs(t);if(!a(e.row,e.col)||!a(n.row,n.col)){yield Xe([],[]);return}const r=[],i=new Map;for(let y=0;y<s;y++)for(let v=0;v<o;v++)a(y,v)&&(i.set(Ze(y,v),r.length),r.push({row:y,col:v}));const l=r.length;if(l>Xh){yield Xe([],[]);return}const u=new Float64Array(l*l).fill(1/0),c=new Int32Array(l*l).fill(-1);for(let y=0;y<l;y++){u[y*l+y]=0,c[y*l+y]=y;const{row:v,col:x}=r[y];for(const[S,E]of vs){const R=i.get(Ze(v+S,x+E));R!==void 0&&(u[y*l+R]=1,c[y*l+R]=R)}}const d=i.get(Ze(e.row,e.col)),p=i.get(Ze(n.row,n.col)),m=()=>{const y=[];for(let v=0;v<l;v++)u[d*l+v]!==1/0&&y.push(r[v]);return y};for(let y=0;y<l;y++){const v=y*l,x=[];for(let S=0;S<l;S++){const E=S*l,R=u[E+y];if(R!==1/0)for(let j=0;j<l;j++){const z=R+u[v+j];z>=u[E+j]||(u[E+j]=z,c[E+j]=c[E+y],S===d&&x.push(r[j]))}}yield gs(m(),[r[y],...x],r[y])}if(c[d*l+p]===-1){yield Xe(m(),[]);return}const b=[r[d]];let g=d;for(;g!==p;)g=c[g*l+p],b.push(r[g]);yield Xe(m(),b)}const oa={bfs:{name:"BFS",generator:zh,description:"Explores the grid ring by ring using a FIFO queue. Guarantees the shortest path on this unweighted grid, since every step costs the same.",complexity:{best:"O(rows×cols)",average:"O(rows×cols)",worst:"O(rows×cols)",space:"O(rows×cols)"}},dfs:{name:"DFS",generator:qh,description:"Dives down one path as far as possible before backtracking. Finds *a* connected path to the goal but does NOT guarantee the shortest one.",complexity:{best:"O(rows×cols)",average:"O(rows×cols)",worst:"O(rows×cols)",space:"O(rows×cols)"}},dijkstra:{name:"Dijkstra",generator:Kh,description:"Settles the unvisited cell with the smallest known distance each round (uniform edge weight of 1). This implementation selects that cell with a plain array scan rather than a binary heap, so it is honestly O((rows×cols)²) worst case, not the idealized heap-backed O(E log V).",complexity:{best:"O((rows×cols)²)",average:"O((rows×cols)²)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},astar:{name:"A*",generator:Gh,description:"Like Dijkstra, but prioritizes cells by distance-so-far plus a Manhattan-distance estimate to the goal, so it usually expands far fewer cells. Still selects the next cell via a plain array scan, so the worst case remains O((rows×cols)²), same as this Dijkstra implementation — the heuristic helps in practice, not in the asymptotic bound.",complexity:{best:"O(rows×cols)",average:"O((rows×cols)²)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},bellmanFord:{name:"Bellman-Ford",generator:Wh,description:"Sweeps the entire edge list over and over, letting better distances trickle one hop further per pass, until a whole pass changes nothing. It reaches the same answer as Dijkstra far more slowly and with no priority queue at all — watch the frontier collapse and rebuild to see where one pass ends and the next begins. Unlike the four searches above it never stops early at the goal: it has no way to know a distance is final until the sweeps settle, so it always solves for every reachable cell.",complexity:{best:"O(rows×cols)",average:"O((rows+cols)×rows×cols)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},floydWarshall:{name:"Floyd-Warshall",generator:Yh,description:"The all-pairs algorithm: instead of searching, it fills a full every-cell-to-every-cell distance table by letting each cell in turn act as an intermediate stop. The single amber cell marching through the grid is that pivot; the answer to this particular query is one row of the table, read out at the end. Genuinely cubic — it does roughly 30 million relaxations on this grid to answer a question BFS answers in 375 — and it is here to show that shape, not to compete.",complexity:{best:"O((rows×cols)³)",average:"O((rows×cols)³)",worst:"O((rows×cols)³)",space:"O((rows×cols)²)"}}};function*Jh(t,e){const n=[],s=new Set,o=[];if(!t.has(e)){yield{visited:n,frontier:[],current:null,done:!0};return}for(o.push(e),s.add(e);o.length>0;){const a=o.shift();n.push(a);for(const r of t.get(a)??[])s.has(r)||(s.add(r),o.push(r));yield{visited:[...n],frontier:[...o],current:a,done:!1}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*Qh(t,e){const n=[],s=new Set,o=[];if(!t.has(e)){yield{visited:n,frontier:[],current:null,done:!0};return}for(o.push(e);o.length>0;){const a=o.pop();if(s.has(a))continue;s.add(a),n.push(a);const r=t.get(a)??[];for(let i=r.length-1;i>=0;i--){const l=r[i];s.has(l)||o.push(l)}yield{visited:[...n],frontier:[...o],current:a,done:!1}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*Zh(t,e){const n=[],s=new Set;if(!t.has(e)){yield{visited:n,frontier:[],current:null,done:!0};return}const o=[e,...[...t.keys()].filter(a=>a!==e)];for(const a of o){if(s.has(a))continue;const r=[[a,null]];for(;r.length>0;){const[i,l]=r.pop();if(s.has(i))continue;s.add(i),n.push(i);const u=t.get(i)??[];let c=!1;for(let d=u.length-1;d>=0;d--){const p=u[d];if(!c&&p===l){c=!0;continue}if(s.has(p)){yield{visited:[...n],frontier:[],current:p,done:!0};return}r.push([p,i])}yield{visited:[...n],frontier:r.map(([d])=>d),current:i,done:!1}}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*em(t,e){const n=[],s=new Set,o=new Map;if(!t.has(e)){yield{visited:n,frontier:[],current:null,done:!0};return}const a=[e,...[...t.keys()].filter(r=>r!==e)];for(const r of a){if(s.has(r))continue;const i=[r];for(s.add(r),o.set(r,0);i.length>0;){const l=i.shift();n.push(l);const u=o.get(l),c=u===0?1:0;for(const d of t.get(l)??[])if(!s.has(d))s.add(d),o.set(d,c),i.push(d);else if(o.get(d)===u){yield{visited:[...n],frontier:[...i],current:d,done:!0};return}yield{visited:[...n],frontier:[...i],current:l,done:!1}}}yield{visited:[...n],frontier:[],current:null,done:!0}}const aa={bfs:{name:"BFS Traversal",generator:Jh,description:"Explores the graph level by level from the start node, visiting every neighbor of the current node before moving deeper, using a queue to track the frontier.",complexity:{time:"O(V + E)",space:"O(V)"}},dfs:{name:"DFS Traversal",generator:Qh,description:"Explores as far as possible down one branch from the start node before backtracking, using a stack to track nodes still waiting to be explored.",complexity:{time:"O(V + E)",space:"O(V)"}},"cycle-detection":{name:"Cycle Detection",generator:Zh,description:"Walks the graph depth-first looking for an edge back to an already-visited node other than the one just arrived from — undirected only, and sweeps every component, not just the one the start node reaches, since a cycle elsewhere still counts.",complexity:{time:"O(V + E)",space:"O(V)"}},"bipartite-check":{name:"Bipartite Check",generator:em,description:"Attempts to 2-colour the graph breadth-first, alternating colour with every hop; finds no valid colouring exists the moment an edge connects two same-coloured nodes. Checks every component, since one component alone being bipartite says nothing about the rest.",complexity:{time:"O(V + E)",space:"O(V)"}}},qn=1/0,Ja=900,tm=2e3;function Do(t,e){const n=t;if(n.kind!==e.kind)return`This algorithm needs a ${n.kind} input.`;const s=n.validate(e);if(s)return s;const{rows:o,cols:a}=n.dims(e),r=o*a;return r>Ja?`That table would be ${o} x ${a} = ${r} cells; the limit is ${Ja}.`:null}function Ju(t,e){const n=t,s=e.kind===n.kind?e:n.defaults;return{input:s,recurrence:n.recurrence,axes:n.axes(s),dims:n.dims(s),naiveCalls:n.naiveCalls(s),depsOf:(o,a,r)=>n.depsOf(s,o,a,r),generator:()=>n.generator(s)}}function jn(t,e){return{table:Array.from({length:t},()=>new Array(e).fill(null)),path:[],cellsFilled:0}}function kt(t,e,n,s){t.table[e][n]===null&&(t.cellsFilled+=1),t.table[e][n]=s}function Ot(t,e){t.path.push({row:e.row,col:e.col})}function Xn(t){return{row:t.row,col:t.col}}function Qu(t){return t.map(e=>[...e])}function Ee(t,e,n,s,o,a){return{table:Qu(t.table),cursor:e,deps:n,chosen:s,explain:o,path:[...t.path],result:null,cellsFilled:t.cellsFilled,done:!1,line:a}}function In(t,e,n,s){return{table:Qu(t.table),cursor:null,deps:[],chosen:null,explain:n,path:[...t.path],result:e,cellsFilled:t.cellsFilled,done:!0,line:s}}function We(t,e,n,s){return{row:e,col:n,label:s,value:t[e][n]}}function St(t,e){let n=null;for(const s of t)(n===null||(e==="max"?s.score>n.score:s.score<n.score))&&(n=s);return n}function Wn(t){return t===null?"·":t===qn?"∞":String(t)}function Qe(t){return`dp[${t}]`}function we(t,e){return`dp[${t}][${e}]`}function ys(t,e){return`${t}(${e.map(n=>n.text).join(", ")})`}function Pt(t,e,n){return`${t} = ${e} = ${Wn(n)}`}function mn(t,e,n){return`${t} = ${Wn(e)}  (${n})`}const Qa=Number.MAX_SAFE_INTEGER;function dt(t,e){const n=t+e;return n>=Qa?Qa:n}function Zu(t){return t>=Qa}function Ki(t){return Zu(t)?"> 9.0e15":t<1e6?t.toLocaleString():t.toExponential(1)}function nm(t){if(t<0)return 0;const e=[1,1];for(let n=2;n<=t;n++)e[n]=dt(1,dt(e[n-1],e[n-2]));return e[Math.min(t,e.length-1)]}function sm(t,e){if(e<0)return 0;const n=new Array(e+1).fill(0);n[0]=1;for(let s=1;s<=e;s++){let o=1;for(const a of t)a>0&&a<=s&&(o=dt(o,n[s-a]));n[s]=o}return n[e]}function om(t){const e=t.length,n=new Array(e).fill(1);let s=0;for(let o=0;o<e;o++){let a=1;for(let r=0;r<o;r++)t[r]<t[o]&&(a=dt(a,n[r]));n[o]=a,s=dt(s,a)}return s}function ec(t,e){if(e<0)return 0;let n=new Array(e+1).fill(1);for(const s of t){const o=new Array(e+1).fill(0);for(let a=0;a<=e;a++){let r=dt(1,n[a]);s>=0&&s<=a&&(r=dt(r,n[a-s])),o[a]=r}n=o}return n[e]}function am(t,e){const n=t.length,s=e.length;let o=new Array(s+1).fill(1);for(let a=1;a<=n;a++){const r=new Array(s+1).fill(1);for(let i=1;i<=s;i++)r[i]=t[a-1]===e[i-1]?dt(1,o[i-1]):dt(1,dt(o[i],r[i-1]));o=r}return o[s]}function rm(t,e){const n=t.length,s=e.length;let o=new Array(s+1).fill(1);for(let a=1;a<=n;a++){const r=new Array(s+1).fill(1);for(let i=1;i<=s;i++)t[a-1]===e[i-1]?r[i]=dt(1,o[i-1]):r[i]=dt(1,dt(o[i-1],dt(o[i],r[i-1])));o=r}return o[s]}function im(t){if(t<=0)return 0;const e=Array.from({length:t},()=>new Array(t).fill(1));for(let n=2;n<=t;n++)for(let s=0;s+n-1<t;s++){const o=s+n-1;let a=1;for(let r=s;r<o;r++)a=dt(a,dt(e[s][r],e[r+1][o]));e[s][o]=a}return e[0][t-1]}function tc(t,e){if(t<2)return[];const n=We(e,0,t-1,"f(k-1)"),s=We(e,0,t-2,"f(k-2)");return[{deps:[n],score:n.value??0,text:`${Qe(t-1)}=${n.value??0}`},{deps:[s],score:s.value??0,text:`${Qe(t-2)}=${s.value??0}`}]}function lm(t,e,n,s){return tc(n,s).flatMap(o=>o.deps)}function*um(t){const e=t.n,n=jn(1,e+1);for(let a=0;a<=e;a++){if(a<2){kt(n,0,a,a);const d={row:0,col:a},p=mn(Qe(a),a,"base case");yield Ee(n,d,[],null,p,0);continue}const r=tc(a,n.table),i=r.flatMap(d=>d.deps),l=r[0].score+r[1].score;kt(n,0,a,l);const u={row:0,col:a},c=Pt(Qe(a),r.map(d=>d.text).join(" + "),l);yield Ee(n,u,i,null,c,1)}for(let a=e;a>=0;a--){Ot(n,{row:0,col:a});const r=`${Qe(a)} = ${n.table[0][a]} contributed to every later cell`;yield Ee(n,null,[],null,r,2)}const s=n.table[0][e]??0,o=`fib(${e}) = ${s}`;yield In(n,o,`${Qe(e)} = ${s}`,3)}const cm={kind:"scalar",defaults:{kind:"scalar",n:12},recurrence:"dp[k] = dp[k-1] + dp[k-2]",axes:t=>({rowHeaders:["fib(k)"],colHeaders:Array.from({length:t.n+1},(e,n)=>String(n)),rowTitle:"",colTitle:"k"}),dims:t=>({rows:1,cols:t.n+1,fillable:t.n+1}),validate:t=>Number.isInteger(t.n)&&t.n>=0&&t.n<=40?null:"n must be a whole number from 0 to 40.",depsOf:lm,generator:um,naiveCalls:t=>nm(t.n)};function Za(t,e,n){if(e===0)return[];const s=[];for(const o of t.coins){if(o>e)continue;const a=We(n,0,e-o,`coin ${o}`),r=a.value??qn,i=r===qn?qn:r+1;s.push({deps:[a],score:i,text:`1+${Qe(e-o)}=${Wn(i)}`})}return s}function dm(t,e,n,s){return Za(t,n,s).flatMap(o=>o.deps)}function*pm(t){const{amount:e}=t,n=jn(1,e+1);kt(n,0,0,0),yield Ee(n,{row:0,col:0},[],null,mn(Qe(0),0,"zero coins make 0"),0);for(let l=1;l<=e;l++){const u=Za(t,l,n.table),c=u.flatMap(y=>y.deps),d=St(u,"min"),p=d===null?qn:d.score;kt(n,0,l,p);const m={row:0,col:l},b=d!==null&&p!==qn?Xn(d.deps[0]):null,g=u.length===0?mn(Qe(l),p,"no coin is small enough"):Pt(Qe(l),ys("min",u),p);yield Ee(n,m,c,b,g,2)}const s=[];let o=e;const a=n.table[0][e]!==qn;if(a){Ot(n,{row:0,col:o});const l=`start at ${Qe(o)} = ${Wn(n.table[0][o])}`;for(yield Ee(n,null,[],null,l,3);o>0;){const u=St(Za(t,o,n.table),"min");if(u===null)break;const c=u.deps[0].col,d=o-c;s.push(d),o=c,Ot(n,{row:0,col:o});const p=`take coin ${d} — ${Qe(o+d)} came from ${Qe(o)}`;yield Ee(n,null,[],null,p,3)}}const r=n.table[0][e],i=a?`${s.join(" + ")} = ${e}  (${s.length} coin${s.length===1?"":"s"})`:`no combination of {${t.coins.join(", ")}} makes ${e}`;yield In(n,i,`${Qe(e)} = ${Wn(r)}`,4)}const fm={kind:"coins",defaults:{kind:"coins",coins:[1,3,4],amount:11},recurrence:"dp[a] = 1 + min(dp[a - c]) over coins c <= a",axes:t=>({rowHeaders:["min coins"],colHeaders:Array.from({length:t.amount+1},(e,n)=>String(n)),rowTitle:"",colTitle:"amount"}),dims:t=>({rows:1,cols:t.amount+1,fillable:t.amount+1}),validate:t=>t.coins.length===0?"Enter at least one coin.":t.coins.some(e=>!Number.isInteger(e)||e<1)?"Coin values must be whole numbers of at least 1.":new Set(t.coins).size!==t.coins.length?"Coin values must be distinct.":!Number.isInteger(t.amount)||t.amount<0?"Amount must be 0 or more.":null,depsOf:dm,generator:pm,naiveCalls:t=>sm(t.coins,t.amount)};function er(t,e,n){const s=t.values,o=[];for(let a=0;a<e;a++){if(s[a]>=s[e])continue;const r=We(n,0,a,`a[${a}]=${s[a]}`);o.push({deps:[r],score:(r.value??0)+1,text:`${Qe(a)}=${r.value??0}`})}return o}function hm(t,e,n,s){return er(t,n,s).flatMap(o=>o.deps)}function*mm(t){const e=t.values,n=e.length,s=jn(1,n);for(let c=0;c<n;c++){const d=er(t,c,s.table),p=d.flatMap(y=>y.deps),m=St(d,"max"),b=m===null?1:m.score;kt(s,0,c,b);const g={row:0,col:c};if(m===null){const y=mn(Qe(c),1,`nothing to the left is smaller than ${e[c]}`);yield Ee(s,g,p,null,y,0)}else{const y=`1 + ${ys("max",d)}`,v=Pt(Qe(c),y,b);yield Ee(s,g,p,Xn(m.deps[0]),v,2)}}let o=-1;for(let c=0;c<n;c++)(o===-1||(s.table[0][c]??0)>(s.table[0][o]??0))&&(o=c);const a=[];let r=o;for(;r>=0;){a.push(r),Ot(s,{row:0,col:r});const c=`a[${r}]=${e[r]} is in the subsequence (${Qe(r)}=${s.table[0][r]})`;yield Ee(s,null,[],null,c,3);const d=St(er(t,r,s.table),"max");r=d===null?-1:d.deps[0].col}a.reverse();const i=o===-1?0:s.table[0][o]??0,l=a.map(c=>e[c]).join(", "),u=o===-1?"the sequence is empty":`[${l}]  (length ${i})`;yield In(s,u,`longest increasing subsequence has length ${i}`,4)}const gm={kind:"sequence",defaults:{kind:"sequence",values:[3,10,2,1,20,4,6,21,5]},recurrence:"dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]",axes:t=>({rowHeaders:["LIS ending here"],colHeaders:t.values.map(String),rowTitle:"",colTitle:"a[i]"}),dims:t=>({rows:1,cols:t.values.length,fillable:t.values.length}),validate:t=>t.values.length===0?"Enter at least one number.":t.values.length>40?"Enter at most 40 numbers.":null,depsOf:hm,generator:mm,naiveCalls:t=>om(t.values)};function tr(t,e,n,s){if(e===0)return[];const o=t.items[e-1],a=We(s,e-1,n,"skip"),r=[{deps:[a],score:a.value??0,text:`${we(e-1,n)}=${a.value??0}`}];if(o.weight<=n){const i=We(s,e-1,n-o.weight,"take"),l=(i.value??0)+o.value,u=we(e-1,n-o.weight);r.push({deps:[i],score:l,text:`${o.value}+${u}=${l}`})}return r}function vm(t,e,n,s){return tr(t,e,n,s).flatMap(o=>o.deps)}function*bm(t){const{items:e,capacity:n}=t,s=e.length+1,o=jn(s,n+1);for(let p=0;p<=n;p++){kt(o,0,p,0);const m={row:0,col:p},b=mn(we(0,p),0,"no items to choose from");yield Ee(o,m,[],null,b,0)}for(let p=1;p<s;p++)for(let m=0;m<=n;m++){const b=tr(t,p,m,o.table),g=b.flatMap(R=>R.deps),y=St(b,"max"),v=y===null?0:y.score;kt(o,p,m,v);const x={row:p,col:m},S=y===null?null:Xn(y.deps[0]),E=Pt(we(p,m),ys("max",b),v);yield Ee(o,x,g,S,E,4)}const a=[];let r=s-1,i=n;for(Ot(o,{row:r,col:i}),yield Ee(o,null,[],null,`start at ${we(r,i)} = ${o.table[r][i]}`,5);r>0;){const p=St(tr(t,r,i,o.table),"max");if(p===null)break;const m=p.deps[0],b=m.label==="take";b&&a.push(r);const g=e[r-1],y=b?`take item #${r} (w=${g.weight}, v=${g.value}) — drop to ${we(m.row,m.col)}`:`skip item #${r} — ${we(r,i)} equals ${we(m.row,m.col)}`;r=m.row,i=m.col,Ot(o,{row:r,col:i}),yield Ee(o,null,[],null,y,5)}a.reverse();const l=a.reduce((p,m)=>p+e[m-1].weight,0),u=o.table[s-1][n]??0,c=a.map(p=>`#${p}`).join(", "),d=a.length?`take {${c}} — weight ${l}/${n}, value ${u}`:`take nothing — no item fits in ${n}`;yield In(o,d,`${we(s-1,n)} = ${u}`,6)}const ym={kind:"items",defaults:{kind:"items",items:[{weight:2,value:3},{weight:3,value:4},{weight:4,value:5},{weight:5,value:8}],capacity:9},recurrence:"dp[i][c] = max(dp[i-1][c], v_i + dp[i-1][c - w_i])",axes:t=>({rowHeaders:["—",...t.items.map((e,n)=>`#${n+1} w${e.weight} v${e.value}`)],colHeaders:Array.from({length:t.capacity+1},(e,n)=>String(n)),rowTitle:"items",colTitle:"capacity"}),dims:t=>{const e=t.items.length+1,n=t.capacity+1;return{rows:e,cols:n,fillable:e*n}},validate:t=>nc(t,"capacity"),depsOf:vm,generator:bm,naiveCalls:t=>ec(t.items.map(e=>e.weight),t.capacity)};function nc(t,e){return t.items.length===0?"Enter at least one item.":t.items.some(n=>!Number.isInteger(n.weight)||n.weight<1)?"Item weights must be whole numbers of at least 1.":t.items.some(n=>!Number.isInteger(n.value)||n.value<0)?"Item values must be whole numbers of 0 or more.":!Number.isInteger(t.capacity)||t.capacity<0?`The ${e} must be 0 or more.`:null}function nr(t,e,n,s){if(e===0)return[];const o=t.items[e-1],a=We(s,e-1,n,"skip"),r=[{deps:[a],score:a.value??0,text:`${we(e-1,n)}=${a.value??0}`}];if(o.weight<=n){const i=We(s,e-1,n-o.weight,"take"),l=i.value??0;r.push({deps:[i],score:l,text:`${we(e-1,n-o.weight)}=${l}`})}return r}function wm(t,e,n,s){return nr(t,e,n,s).flatMap(o=>o.deps)}function*xm(t){const{items:e,capacity:n}=t,s=e.length+1,o=jn(s,n+1);for(let d=0;d<=n;d++){const p=d===0?1:0;kt(o,0,d,p);const m={row:0,col:d},b=mn(we(0,d),p,d===0?"the empty set sums to 0":"no items yet");yield Ee(o,m,[],null,b,0)}for(let d=1;d<s;d++)for(let p=0;p<=n;p++){const m=nr(t,d,p,o.table),b=m.flatMap(R=>R.deps),g=St(m,"max"),y=g===null?0:g.score;kt(o,d,p,y);const v={row:d,col:p},x=y===1&&g!==null?Xn(g.deps[0]):null,S=m.map(R=>R.text).join(" or "),E=Pt(we(d,p),S,y);yield Ee(o,v,b,x,E,4)}const a=o.table[s-1][n]===1,r=[];let i=s-1,l=n;if(a)for(Ot(o,{row:i,col:l}),yield Ee(o,null,[],null,`start at ${we(i,l)} = 1`,5);i>0;){const d=St(nr(t,i,l,o.table),"max");if(d===null||d.score!==1)break;const p=d.deps[0],m=p.label==="take";m&&r.push(i);const b=e[i-1],g=m?`take item #${i} (w=${b.weight}) — drop to ${we(p.row,p.col)}`:`skip item #${i} — ${we(p.row,p.col)} is already 1`;i=p.row,l=p.col,Ot(o,{row:i,col:l}),yield Ee(o,null,[],null,g,5)}r.reverse();const u=r.map(d=>e[d-1].weight),c=a?`{${u.join(", ")}} sums to ${n}`:`no subset of {${e.map(d=>d.weight).join(", ")}} sums to ${n}`;yield In(o,c,`${we(s-1,n)} = ${a?1:0}`,6)}const km={kind:"items",defaults:{kind:"items",items:[{weight:3,value:0},{weight:34,value:0},{weight:4,value:0},{weight:12,value:0},{weight:5,value:0},{weight:2,value:0}],capacity:9},recurrence:"dp[i][t] = dp[i-1][t] OR dp[i-1][t - w_i]",axes:t=>({rowHeaders:["—",...t.items.map((e,n)=>`#${n+1} w${e.weight}`)],colHeaders:Array.from({length:t.capacity+1},(e,n)=>String(n)),rowTitle:"items",colTitle:"target"}),dims:t=>{const e=t.items.length+1,n=t.capacity+1;return{rows:e,cols:n,fillable:e*n}},validate:t=>nc(t,"target"),depsOf:wm,generator:xm,naiveCalls:t=>ec(t.items.map(e=>e.weight),t.capacity)};function sr(t,e,n,s){if(e===0||n===0)return[];if(t.a[e-1]===t.b[n-1]){const r=We(s,e-1,n-1,"match"),i=(r.value??0)+1;return[{deps:[r],score:i,text:`1+${we(e-1,n-1)}=${i}`}]}const o=We(s,e-1,n,"drop from a"),a=We(s,e,n-1,"drop from b");return[{deps:[o],score:o.value??0,text:`${we(e-1,n)}=${o.value??0}`},{deps:[a],score:a.value??0,text:`${we(e,n-1)}=${a.value??0}`}]}function Sm(t,e,n,s){return sr(t,e,n,s).flatMap(o=>o.deps)}function*$m(t){const{a:e,b:n}=t,s=e.length+1,o=n.length+1,a=jn(s,o);for(let p=0;p<s;p++)for(let m=0;m<o;m++){if(p===0||m===0){kt(a,p,m,0);const E={row:p,col:m},R=mn(we(p,m),0,"one side is empty");yield Ee(a,E,[],null,R,0);continue}const b=sr(t,p,m,a.table),g=b.flatMap(E=>E.deps),y=St(b,"max"),v=y===null?0:y.score;kt(a,p,m,v);const x={row:p,col:m},S=y===null?null:Xn(y.deps[0]);if(e[p-1]===n[m-1]){const E=Pt(we(p,m),b[0].text,v);yield Ee(a,x,g,S,E,2)}else{const E=Pt(we(p,m),ys("max",b),v);yield Ee(a,x,g,S,E,3)}}const r=[];let i=s-1,l=o-1;for(Ot(a,{row:i,col:l}),yield Ee(a,null,[],null,`start at ${we(i,l)} = ${a.table[i][l]}`,4);i>0&&l>0;){const p=St(sr(t,i,l,a.table),"max");if(p===null)break;const m=p.deps[0],b=m.label==="match";b&&r.push(e[i-1]);const g=b?`'${e[i-1]}' matches — take it and step diagonally to ${we(m.row,m.col)}`:`${m.label} — ${we(i,l)} inherits ${we(m.row,m.col)}`;i=m.row,l=m.col,Ot(a,{row:i,col:l}),yield Ee(a,null,[],null,g,4)}r.reverse();const u=a.table[s-1][o-1]??0,c=r.join(""),d=u===0?"no common subsequence":`"${c}"  (length ${u})`;yield In(a,d,`${we(s-1,o-1)} = ${u}`,5)}function sc(t){return t.a.length===0||t.b.length===0?"Both strings need at least one character.":t.a.length>28||t.b.length>28?"Each string may be at most 28 characters.":/\s/.test(t.a)||/\s/.test(t.b)?"Whitespace is not allowed.":null}const Em={kind:"strings2",defaults:{kind:"strings2",a:"AGGTAB",b:"GXTXAYB"},recurrence:"dp[i][j] = match ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])",axes:t=>({rowHeaders:["ε",...t.a.split("")],colHeaders:["ε",...t.b.split("")],rowTitle:"a",colTitle:"b"}),dims:t=>{const e=t.a.length+1,n=t.b.length+1;return{rows:e,cols:n,fillable:e*n}},validate:sc,depsOf:Sm,generator:$m,naiveCalls:t=>am(t.a,t.b)};function or(t,e,n,s){if(e===0&&n===0)return[];if(n===0){const i=We(s,e-1,0,"delete"),l=(i.value??0)+1;return[{deps:[i],score:l,text:`1+${we(e-1,0)}=${l}`}]}if(e===0){const i=We(s,0,n-1,"insert"),l=(i.value??0)+1;return[{deps:[i],score:l,text:`1+${we(0,n-1)}=${l}`}]}if(t.a[e-1]===t.b[n-1]){const i=We(s,e-1,n-1,"match"),l=i.value??0;return[{deps:[i],score:l,text:`${we(e-1,n-1)}=${l}`}]}const o=We(s,e-1,n-1,"substitute"),a=We(s,e-1,n,"delete"),r=We(s,e,n-1,"insert");return[{deps:[o],score:(o.value??0)+1,text:`1+${we(e-1,n-1)}=${(o.value??0)+1}`},{deps:[a],score:(a.value??0)+1,text:`1+${we(e-1,n)}=${(a.value??0)+1}`},{deps:[r],score:(r.value??0)+1,text:`1+${we(e,n-1)}=${(r.value??0)+1}`}]}function Cm(t,e,n,s){return or(t,e,n,s).flatMap(o=>o.deps)}function Am(t,e,n){return t==="match"?`keep '${e}'`:t==="substitute"?`sub '${e}'→'${n}'`:t==="delete"?`del '${e}'`:`ins '${n}'`}function*Tm(t){const{a:e,b:n}=t,s=e.length+1,o=n.length+1,a=jn(s,o);for(let p=0;p<s;p++)for(let m=0;m<o;m++){const b=or(t,p,m,a.table),g=b.flatMap(E=>E.deps),y=St(b,"min"),v=y===null?0:y.score;kt(a,p,m,v);const x={row:p,col:m},S=y===null?null:Xn(y.deps[0]);if(p===0&&m===0){const E=mn(we(0,0),0,"both prefixes are empty");yield Ee(a,x,g,null,E,0)}else if(p===0||m===0){const E=p===0?"insertions":"deletions",R=Pt(we(p,m),`${b[0].text}`,v)+`  (${E} only)`;yield Ee(a,x,g,S,R,0)}else if(e[p-1]===n[m-1]){const E=Pt(we(p,m),b[0].text,v)+`  ('${e[p-1]}' matches)`;yield Ee(a,x,g,S,E,2)}else{const E=Pt(we(p,m),ys("min",b),v);yield Ee(a,x,g,S,E,3)}}const r=[];let i=s-1,l=o-1;for(Ot(a,{row:i,col:l}),yield Ee(a,null,[],null,`start at ${we(i,l)} = ${a.table[i][l]}`,4);i>0||l>0;){const p=St(or(t,i,l,a.table),"min");if(p===null)break;const m=p.deps[0],b=i>0?e[i-1]:"",g=l>0?n[l-1]:"",y=Am(m.label,b,g);r.push(y),i=m.row,l=m.col,Ot(a,{row:i,col:l}),yield Ee(a,null,[],null,`${y} — step to ${we(i,l)}`,4)}r.reverse();const u=a.table[s-1][o-1]??0,c=r.filter(p=>!p.startsWith("keep")),d=u===0?"already identical — 0 edits":`${c.join(", ")}  (${u} edits)`;yield In(a,d,`${we(s-1,o-1)} = ${u}`,5)}const Om={kind:"strings2",defaults:{kind:"strings2",a:"kitten",b:"sitting"},recurrence:"dp[i][j] = match ? dp[i-1][j-1] : 1 + min(sub, del, ins)",axes:t=>({rowHeaders:["ε",...t.a.split("")],colHeaders:["ε",...t.b.split("")],rowTitle:"a",colTitle:"b"}),dims:t=>{const e=t.a.length+1,n=t.b.length+1;return{rows:e,cols:n,fillable:e*n}},validate:sc,depsOf:Cm,generator:Tm,naiveCalls:t=>rm(t.a,t.b)};function Pr(t,e,n,s){if(e>=n)return[];const o=t.dims,a=[];for(let r=e;r<n;r++){const i=We(s,e,r,`split at k=${r}`),l=We(s,r+1,n,`split at k=${r}`),u=o[e]*o[r+1]*o[n+1],c=(i.value??0)+(l.value??0)+u;a.push({deps:[i,l],score:c,text:`k=${r}:${c}`})}return a}function _m(t,e,n,s){return Pr(t,e,n,s).flatMap(o=>o.deps)}function*ar(t,e,n,s){if(Ot(e,{row:n,col:s}),n===s){const u=`A${n+1}`;return yield Ee(e,null,[],null,`${u} on its own costs nothing`,4),u}const o=St(Pr(t,n,s,e.table),"min");if(o===null)return`A${n+1}..A${s+1}`;const a=o.deps[0].col,r=`split A${n+1}..A${s+1} after A${a+1} — cost ${o.score}`;yield Ee(e,null,[],null,r,4);const i=yield*ar(t,e,n,a),l=yield*ar(t,e,a+1,s);return`(${i}${l})`}function*Mm(t){const n=t.dims.length-1,s=jn(n,n);for(let i=0;i<n;i++){kt(s,i,i,0);const l={row:i,col:i},u=mn(we(i,i),0,`A${i+1} alone needs no multiplication`);yield Ee(s,l,[],null,u,0)}for(let i=2;i<=n;i++)for(let l=0;l+i-1<n;l++){const u=l+i-1,c=Pr(t,l,u,s.table),d=c.flatMap(v=>v.deps),p=St(c,"min"),m=p===null?0:p.score;kt(s,l,u,m);const b={row:l,col:u},g=p===null?null:Xn(p.deps[0]),y=Pt(we(l,u),ys("min",c),m);yield Ee(s,b,d,g,y,2)}const o=yield*ar(t,s,0,n-1),a=s.table[0][n-1]??0,r=`${o} — ${a.toLocaleString()} scalar multiplications`;yield In(s,r,`${we(0,n-1)} = ${a}`,5)}const Rm={kind:"chain",defaults:{kind:"chain",dims:[40,20,30,10,30]},recurrence:"dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]",axes:t=>{const e=Math.max(0,t.dims.length-1),n=Array.from({length:e},(s,o)=>`A${o+1}`);return{rowHeaders:n,colHeaders:n,rowTitle:"i",colTitle:"j"}},dims:t=>{const e=Math.max(0,t.dims.length-1);return{rows:e,cols:e,fillable:e*(e+1)/2}},validate:t=>t.dims.length<2?"Enter at least two dimensions (one matrix).":t.dims.some(e=>!Number.isInteger(e)||e<1)?"Dimensions must be whole numbers of at least 1.":t.dims.length>31?"Enter at most 31 dimensions (30 matrices).":null,depsOf:_m,generator:Mm,naiveCalls:t=>im(Math.max(0,t.dims.length-1))},Jt={fib:{...cm,name:"Fibonacci",description:"Fills one row left to right, each cell the sum of the two before it. The smallest example of the whole idea: 40 cells replace 331 million recursive calls.",complexity:{time:"O(n)",space:"O(n)"}},"coin-change":{...fm,name:"Coin Change",description:"Fewest coins that make each amount from 0 upwards, each cell taking the best of one more coin on top of a smaller amount. Amounts no combination can reach stay at infinity.",complexity:{time:"O(amount × coins)",space:"O(amount)"}},lis:{...gm,name:"Longest Increasing Subsequence",description:"Each cell holds the longest increasing run ending at that element, extending the best smaller element to its left. The answer is the largest cell, not the last one.",complexity:{time:"O(n²)",space:"O(n)"}},knapsack:{...ym,name:"0/1 Knapsack",description:"One row per item, one column per capacity. Each cell chooses between skipping the item and taking it, and the traceback reads those choices straight back out of the table.",complexity:{time:"O(n × capacity)",space:"O(n × capacity)"}},"subset-sum":{...km,name:"Subset Sum",description:"Knapsack’s table answering a yes/no question instead: can any subset hit the target exactly? Same shape, same traversal, OR in place of max.",complexity:{time:"O(n × target)",space:"O(n × target)"}},lcs:{...Em,name:"Longest Common Subsequence",description:"A grid of two strings. Matching characters extend the diagonal by one; mismatches take the better of dropping a character from either side.",complexity:{time:"O(m × n)",space:"O(m × n)"}},"edit-distance":{...Om,name:"Edit Distance",description:"Fewest insert/delete/substitute operations turning one string into the other. Same grid as LCS, but a mismatch forks three ways instead of two.",complexity:{time:"O(m × n)",space:"O(m × n)"}},"matrix-chain":{...Rm,name:"Matrix Chain",description:"Where to put the parentheses so a chain of matrix products costs the least. Fills along diagonals rather than row by row, because a cell needs every shorter sub-chain first.",complexity:{time:"O(n³)",space:"O(n²)"}}};class Nr{constructor(e){en(this,"n");en(this,"parents");en(this,"ranks");en(this,"sizes");en(this,"findCount",0);en(this,"unionCount",0);en(this,"compressionCount",0);en(this,"componentCount");this.n=Math.max(0,Math.floor(e)),this.parents=Array.from({length:this.n},(n,s)=>s),this.ranks=new Array(this.n).fill(0),this.sizes=new Array(this.n).fill(1),this.componentCount=this.n}get components(){return this.componentCount}get finds(){return this.findCount}get unions(){return this.unionCount}get compressions(){return this.compressionCount}isRoot(e){return this.parents[e]===e}rankOf(e){return this.ranks[e]}sizeOf(e){return this.sizes[e]}pathTo(e){const n=[e];let s=e;for(;this.parents[s]!==s;)s=this.parents[s],n.push(s);return n}completeFind(e){if(this.findCount+=1,e.length===0)return[];const n=e[e.length-1],s=[];for(const o of e)o!==n&&this.parents[o]!==n&&(this.parents[o]=n,s.push(o));return this.compressionCount+=s.length,s}find(e){const n=this.pathTo(e);return this.completeFind(n),n[n.length-1]}rootOf(e){let n=e;for(;this.parents[n]!==n;)n=this.parents[n];return n}link(e,n){if(e===n)return!1;let s=e,o=n;return this.ranks[s]<this.ranks[o]&&([s,o]=[o,s]),this.parents[o]=s,this.sizes[s]+=this.sizes[o],this.ranks[s]===this.ranks[o]&&(this.ranks[s]+=1),this.unionCount+=1,this.componentCount-=1,!0}union(e,n){return this.link(this.find(e),this.find(n))}connected(e,n){return this.find(e)===this.find(n)}isConnected(e,n){return this.rootOf(e)===this.rootOf(n)}maxDepth(){const e=new Array(this.n).fill(-1);let n=0;for(let s=0;s<this.n;s++){const o=[];let a=s;for(;e[a]===-1&&this.parents[a]!==a;)o.push(a),a=this.parents[a];e[a]===-1&&(e[a]=0);let r=e[a];for(;o.length>0;)r+=1,e[o.pop()]=r;r>n&&(n=r)}return n}snapshot(e=[],n=[]){return{parent:[...this.parents],rank:[...this.ranks],setSize:[...this.sizes],findPath:[...e],compressed:[...n],finds:this.findCount,unions:this.unionCount,compressions:this.compressionCount,maxDepth:this.maxDepth()}}}const jm=1;function Lo(t){return t.weight??jm}function rr(t,e){const n=Lo(t)-Lo(e);return n!==0?n:t.id.localeCompare(e.id)}function oc(t){return new Map(t.map((e,n)=>[e.id,n]))}function ac(t){return t.map(e=>e.label)}function Im(t,e,n){return t===n?e:t}const Ne=Object.freeze([]),on=(t,e,n,s,o,a,r)=>({kind:"dsu",forest:t.snapshot(o,a),op:e,active:n,explain:s,done:!1,line:r}),Dm=(t,e,n)=>({kind:"dsu",forest:t.snapshot(),op:null,active:null,explain:e,done:!0,line:n});function rc(t){return{dsu:t,considering:null,acceptedEdges:[],rejectedEdges:[],queue:[],totalWeight:0}}const _t=(t,e,n,s)=>({kind:"mst",forest:t.dsu.snapshot(n),consideringEdge:t.considering,acceptedEdges:[...t.acceptedEdges],rejectedEdges:[...t.rejectedEdges],queue:[...t.queue],totalWeight:t.totalWeight,components:t.dsu.components,explain:e,done:!1,line:s}),ir=(t,e,n)=>({kind:"mst",forest:t.dsu.snapshot(),consideringEdge:null,acceptedEdges:[...t.acceptedEdges],rejectedEdges:[...t.rejectedEdges],queue:[],totalWeight:t.totalWeight,components:t.dsu.components,explain:e,done:!0,line:n});function lr(t,e,n){const s=t.acceptedEdges.length,o=t.dsu.components,a=t.totalWeight;return e===0?`${n} finished: the graph has no nodes.`:o===1?`${n} finished: spanning tree with ${s} edges (V - 1 = ${e-1}), total weight ${a}.`:`${n} finished: the graph is disconnected, so this is a spanning forest — ${o} components, ${s} edges (V - components = ${e} - ${o}), total weight ${a}. No spanning tree exists.`}function ic(t,e,n){return`${t[e]??e} — ${t[n]??n}`}function*Lm(t,e){const n=Math.max(0,Math.floor(t)),s=new Nr(n),o=p=>p!==void 0&&p>=0&&p<n,a=e.filter(p=>p.kind==="union"?o(p.a)&&o(p.b):o(p.a)),r=e.length-a.length,i=r>0?` (${r} operation(s) skipped: node out of range)`:"",l=`${n} singleton sets — every node is its own parent, every rank 0${i}.`;yield on(s,null,null,l,Ne,Ne,0);function*u(p,m){const b=s.pathTo(m),g=`find(${m}): walking up from ${m} to its root.`;yield on(s,p,m,g,[m],Ne,1);for(let S=1;S<b.length;S++){const E=b[S],R=b.slice(0,S+1),z=S===b.length-1?`${E} is its own parent — that is the root of ${m}'s set.`:`parent[${b[S-1]}] = ${E}, still not a root — keep walking.`;yield on(s,p,E,z,R,Ne,2)}const y=b[b.length-1],v=s.completeFind(b),x=v.length===0?`Nothing to compress: ${m} already pointed straight at root ${y}.`:`Path compression: ${v.join(", ")} now point straight at root ${y}.`;return yield on(s,p,y,x,b,v,3),y}for(const p of a){if(p.kind==="find"){yield*u(p,p.a);continue}const m=p.a,b=p.b,g=`union(${m}, ${b}): find both roots first.`;yield on(s,p,m,g,Ne,Ne,4);const y=yield*u(p,m),v=yield*u(p,b),x=`Roots are ${y} and ${v}.`;if(yield on(s,p,v,x,Ne,Ne,5),y===v){const L=`${m} and ${b} are already in the same set — union does nothing.`;yield on(s,p,y,L,Ne,Ne,6);continue}const S=s.rankOf(y),E=s.rankOf(v),R=S===E;s.link(y,v);const j=S>=E?y:v,P=`rank[${y}]=${S}, rank[${v}]=${E} — hang ${j===y?v:y} under ${j}.`;if(yield on(s,p,j,P,Ne,Ne,7),R){const L=`Ranks were equal, so rank[${j}] goes up to ${S+1}.`;yield on(s,p,j,L,Ne,Ne,8)}}const d=`Script finished: ${s.components===1?"1 set":`${s.components} sets`} remain, deepest tree is ${s.maxDepth()} level(s).`;yield Dm(s,d,9)}function*Pm(t){const e=t.nodes,n=e.length,s=oc(e),o=ac(e),a=new Nr(n),r=rc(a),i=[...t.edges].sort(rr);r.queue=i.map(c=>c.id);const l=`Sorted ${i.length} edges by weight, lightest first.`;yield _t(r,l,Ne,0);const u=`${n} singleton components — no node is connected to any other yet.`;yield _t(r,u,Ne,1);for(let c=0;c<i.length;c++){const d=i[c],p=s.get(d.from),m=s.get(d.to);if(p===void 0||m===void 0)continue;const b=Lo(d);r.considering=d.id,r.queue=i.slice(c+1).map(S=>S.id);const g=[...a.pathTo(p),...a.pathTo(m)],y=`Considering ${ic(o,p,m)} (weight ${b}) — same set?`;yield _t(r,y,g,2);const v=a.find(p),x=a.find(m);if(v===x){r.rejectedEdges.push(d.id);const S=`Both ends are in set ${v} already — this edge would close a cycle. Reject.`;yield _t(r,S,g,3)}else{a.link(v,x),r.acceptedEdges.push(d.id),r.totalWeight+=b;const S=`Sets ${v} and ${x} were separate — accept, and merge them. Total ${r.totalWeight}.`;yield _t(r,S,g,4)}if(r.acceptedEdges.length===n-1){r.considering=null,r.queue=[];const S=`${n-1} edges accepted — every node is connected, so the rest cannot help.`;yield _t(r,S,Ne,5);break}}r.considering=null,r.queue=[],yield ir(r,lr(r,n,"Kruskal"),6)}function*Nm(t,e){const n=t.nodes,s=n.length,o=oc(n),a=ac(n),r=new Nr(s),i=rc(r);if(s===0){yield ir(i,lr(i,s,"Prim"),6);return}const l=Array.from({length:s},()=>[]),u=new Map;for(const v of t.edges){const x=o.get(v.from),S=o.get(v.to);x===void 0||S===void 0||x===S||(l[x].push(v),l[S].push(v),u.set(v.id,[x,S]))}const c=new Array(s).fill(!1),d=[];function p(v){c[v]=!0;for(const x of l[v]){const[S,E]=u.get(x.id);c[Im(S,E,v)]||d.push(x)}}function m(){return[...d].sort(rr).map(v=>v.id)}const b=e!==void 0&&o.has(e)?o.get(e):0;p(b),i.queue=m();const g=`Starting from ${a[b]??b}; the tree is that node alone.`;yield _t(i,g,Ne,0);const y=`${d.length} edge(s) leave the tree — these are the candidates.`;for(yield _t(i,y,Ne,1);;){if(d.length===0){const L=c.indexOf(!1);if(L===-1)break;i.considering=null;const I=`No candidate crosses the cut, but ${a[L]??L} is still unreached — that component is done. Restarting there.`;yield _t(i,I,Ne,5),p(L),i.queue=m();continue}let v=0;for(let L=1;L<d.length;L++)rr(d[L],d[v])<0&&(v=L);const x=d[v];d.splice(v,1);const[S,E]=u.get(x.id),R=Lo(x);i.considering=x.id,i.queue=m();const j=`Lightest candidate is ${ic(a,S,E)} (weight ${R}).`;yield _t(i,j,Ne,2);const z=c[S]?E:S;if(c[S]&&c[E]){i.rejectedEdges.push(x.id),yield _t(i,"Both ends joined the tree by other routes — it no longer crosses the cut, so taking it would close a cycle. Reject.",Ne,3);continue}r.link(r.find(S),r.find(E)),i.acceptedEdges.push(x.id),i.totalWeight+=R,p(z),i.queue=m();const P=`Accept: ${a[z]??z} joins the tree and offers its own edges. Total ${i.totalWeight}.`;yield _t(i,P,Ne,4)}i.considering=null,i.queue=[],yield ir(i,lr(i,s,"Prim"),6)}const ra={dsu:{name:"Union-Find",mode:"dsu",generator:Lm,description:"The disjoint-set forest on its own: compose a script of union and find operations and watch the trees merge. Each find walks to its root and then re-hangs the whole walk onto it — path compression — while union always hangs the shallower tree under the deeper, which is what keeps the forest from degenerating into a linked list.",complexity:{time:"O(α(n)) amortized per op",space:"O(n)"}},kruskal:{name:"Kruskal's MST",mode:"mst",generator:Pm,description:'Sorts every edge by weight and walks that list once, accepting an edge whenever its endpoints are still in different components and rejecting it when they are not. The "still different?" question is answered by the disjoint set, which is the only reason the greedy rule is affordable.',complexity:{time:"O(E log E)",space:"O(V + E)"}},prim:{name:"Prim's MST",mode:"mst",generator:Nm,description:"Grows a single tree from a root, repeatedly taking the cheapest edge that crosses from the tree to a node outside it. Reaches the same total weight as Kruskal on any connected graph, by a completely different route — one growing tree instead of many merging ones.",complexity:{time:"O(V · E)",space:"O(V + E)"}}},Bm=2654435761;function Fm(t){let e=5381;for(let n=0;n<t.length;n++)e=(Math.imul(e,33)^t.charCodeAt(n))>>>0;return e>>>0}function Vm(t){let e=0;for(let n=0;n<t.length;n++)e=Math.imul(e,31)+t.charCodeAt(n)|0;return Math.imul(e,Bm)>>>8}function Hm(t){let e=0;for(let n=0;n<t.length;n++)e+=t.charCodeAt(n);return e}function Um(t){return t.length===0?0:t.charCodeAt(0)}const Kn={djb2:{name:"djb2",description:"Classic string hash — mixes every character, spreads keys evenly.",hash:Fm},knuth:{name:"Knuth",description:"Multiplicative hash against 2^32/φ; well-spread, cheap to compute.",hash:Vm},mod:{name:"Sum + mod",description:"Adds the character codes. Simple, but every anagram collides.",hash:Hm},weak:{name:"Weak (first char)",description:"First character only. Awful on purpose — collisions on demand.",hash:Um}},lc="djb2",Ca=4;function ia(t){const e=Math.max(Ca,Math.floor(t)||Ca);let n=Ca;for(;n<e;)n*=2;return n}function zm(t,e){return(Math.imul(t^t>>>15,739982445)>>>0)%e|1}function Br(t,e){return t%e}const qm=.25,Km=.9,Gm=4096;function uc(t,e){const n=Math.max(qm,e);return t==="chaining"?n:Math.min(Km,n)}function Wm(){return{entries:[],state:"empty"}}function cc(t){const e=t.strategy,n=t.hashFnKey,s=ia(t.capacity),o=uc(e,t.threshold),a=Kn[n].hash,r=t.counters??{probes:0,collisions:0,resizes:0},i=t.arrivals??{next:1},l=Array.from({length:s},Wm),u=e==="chaining";let c=0,d=0;function p(q){return Br(q,s)}function m(q){return e==="double"?zm(q,s):1}function b(q,ae){switch(e){case"quadratic":return q*(q+1)/2;case"double":return q*ae;case"linear":return q;default:return 0}}function g(q,ae){const N=p(q);return u?{index:N,chainPos:ae}:{index:(N+b(ae,m(q)))%s,chainPos:0}}function y(q){return u?l[q].entries.length+1:s}function v(q){return l[q.index].entries[q.chainPos]??null}function x(q,ae){const N=l[q.index];if(u){const J=N.entries[q.chainPos];return J?J.key===ae?"match":"occupied":"free"}return N.state==="empty"?"free":N.state==="tombstone"?"tombstone":N.entries[0].key===ae?"match":"occupied"}function S(q,ae){const N={key:ae,value:i.next++},J=l[q.index];return u?(J.entries.push(N),J.state="occupied"):(J.state==="tombstone"&&(d-=1),J.entries=[N],J.state="occupied"),c+=1,N}function E(q){const ae=l[q.index].entries[q.chainPos];return ae.value=i.next++,ae}function R(q){const ae=l[q.index];u?(ae.entries.splice(q.chainPos,1),ae.entries.length===0&&(ae.state="empty")):(ae.entries=[],ae.state="tombstone",d+=1),c-=1}function j(){const q=[];for(const ae of l)q.push(...ae.entries);return q}function z(){return l.map(q=>({entries:q.entries.map(ae=>({...ae})),state:q.state}))}function P(){return c+d}function L(){return P()/s>o}function I(){return s*2<=Gm}function ve(){return r.resizes+=1,cc({strategy:e,hashFnKey:n,capacity:s*2,threshold:o,counters:r,arrivals:i})}function Ae(q){const ae=a(q.key),N=p(ae),J=m(ae),ue=y(N);for(let G=0;G<ue;G++){const ie=u?{index:N,chainPos:l[N].entries.length}:{index:(N+b(G,J))%s};if(r.probes+=1,u||l[ie.index].state==="empty")return l[ie.index].entries=u?[...l[ie.index].entries,q]:[q],l[ie.index].state="occupied",c+=1,{hash:ae,home:N,index:ie.index,probes:G+1}}return{hash:ae,home:N,index:-1,probes:ue}}return{strategy:e,hashFnKey:n,capacity:s,threshold:o,counters:r,size:()=>c,tombstones:()=>d,fill:P,loadFactor:()=>c/s,hash:a,home:p,stride:m,offset:b,cursor:g,maxProbes:y,classify:x,entryAt:v,stateAt:q=>l[q].state,chainLength:q=>l[q].entries.length,place:S,overwrite:E,remove:R,entries:j,snapshot:z,overThreshold:L,canGrow:I,growEmpty:ve,insertDirect:Ae}}function Gi(){return{op:null,key:null,hash:null,homeIndex:null,probeIndex:null,probeSeq:[],phase:"idle",explain:null}}const pt=(t,e,n)=>({buckets:t.snapshot(),capacity:t.capacity,size:t.size(),loadFactor:t.loadFactor(),op:e.op,key:e.key,hash:e.hash,homeIndex:e.homeIndex,probeIndex:e.probeIndex,probeSeq:[...e.probeSeq],probes:t.counters.probes,collisions:t.counters.collisions,resizes:t.counters.resizes,phase:e.phase,explain:e.explain,done:!1,line:n}),Xm=(t,e,n)=>({...pt(t,e,n),done:!0});function Ym(t,e,n,s){return`h("${t}") = ${e} → ${e} mod ${n} = ${s}`}function Hn(t,e){return`${t} ${e}${t===1?"":"s"}`}function Fr(t,e,n,s,o,a){const r=n+1;if(t.strategy==="chaining")return a?`probe ${r}: bucket ${e}, end of chain`:`probe ${r}: bucket ${e}, link ${r}`;if(n===0)return`probe 1: slot ${e} (home)`;const i=t.capacity;if(t.strategy==="double")return`probe ${r}: (${e} + ${n}×${s}) mod ${i} = ${o}`;const l=t.offset(n,s);return t.strategy==="quadratic"?`probe ${r}: (${e} + ${l}) mod ${i} = ${o}  [k(k+1)/2, k=${n}]`:`probe ${r}: (${e} + ${l}) mod ${i} = ${o}`}function*Jm(t,e,n,s,o,a){var l;let r=null;const i=t.maxProbes(o);for(let u=0;u<i;u++){const c=t.cursor(s,u),d=t.classify(c,n),p=Fr(t,o,u,a,c.index,d==="free");if(t.counters.probes+=1,e.probeSeq.push(c.index),e.probeIndex=c.index,d==="match"){const g=t.overwrite(c);e.phase="updated",e.explain=`${p} — "${n}" is already here → overwrite (now #${g.value})`,yield pt(t,e,3);break}if(d==="occupied"){t.counters.collisions+=1;const g=((l=t.entryAt(c))==null?void 0:l.key)??"?";e.phase="probing",e.explain=`${p} — taken by "${g}" → collision, keep walking`,yield pt(t,e,5);continue}if(d==="tombstone"){r===null&&(r=c),e.phase="probing",e.explain=`${p} — tombstone; remember it, but keep looking for "${n}"`,yield pt(t,e,2);continue}const m=r??c,b=t.place(m,n);e.probeIndex=m.index,e.phase="inserted",e.explain=Qm(t,p,n,b.value,m,r!==null),yield pt(t,e,4);break}return t.overThreshold()&&t.canGrow()?yield*ng(t,e):t}function Qm(t,e,n,s,o,a){if(t.strategy==="chaining"){const r=Hn(t.chainLength(o.index),"link");return`${e} → append "${n}" (#${s}); the chain is now ${r}`}return a?`${e} — free, but slot ${o.index} was a tombstone → reuse it for "${n}"`:`${e} — empty → insert "${n}" (#${s})`}function*Zm(t,e,n,s,o,a){var i;const r=t.maxProbes(o);for(let l=0;l<r;l++){const u=t.cursor(s,l),c=t.classify(u,n),d=Fr(t,o,l,a,u.index,c==="free");if(t.counters.probes+=1,e.probeSeq.push(u.index),e.probeIndex=u.index,c==="match"){const p=t.entryAt(u);e.phase="found",e.explain=`${d} — found "${n}" (inserted #${p==null?void 0:p.value})`,yield pt(t,e,8);return}if(c==="free"){e.phase="not-found",e.explain=`${d} — ${dc(t)} → "${n}" is not in the table`,yield pt(t,e,9);return}e.phase="probing",e.explain=c==="tombstone"?`${d} — tombstone; a deleted slot never ends a search → keep walking`:`${d} — holds "${(i=t.entryAt(u))==null?void 0:i.key}", not "${n}" → keep walking`,yield pt(t,e,7)}e.phase="not-found",e.explain=`walked all ${r} probes without finding "${n}"`,yield pt(t,e,9)}function*eg(t,e,n,s,o,a){const r=t.maxProbes(o);for(let i=0;i<r;i++){const l=t.cursor(s,i),u=t.classify(l,n),c=Fr(t,o,i,a,l.index,u==="free");if(t.counters.probes+=1,e.probeSeq.push(l.index),e.probeIndex=l.index,u==="match"){t.remove(l),e.phase="deleted",e.explain=tg(t,c,n,l.index),yield pt(t,e,11);return}if(u==="free"){e.phase="not-found",e.explain=`${c} — ${dc(t)} → nothing to delete`,yield pt(t,e,9);return}e.phase="probing",e.explain=`${c} — not "${n}" → keep walking`,yield pt(t,e,10)}e.phase="not-found",e.explain=`walked all ${r} probes without finding "${n}"`,yield pt(t,e,9)}function dc(t){return t.strategy==="chaining"?"chain ends here":"slot is EMPTY"}function tg(t,e,n,s){if(t.strategy==="chaining"){const o=Hn(t.chainLength(s),"link");return`${e} — unlink "${n}"; bucket ${s}'s chain is now ${o}`}return`${e} — remove "${n}" and leave a TOMBSTONE, so probes still walk past slot ${s}`}function*ng(t,e){const n=t.entries(),s=t.fill(),o=(s/t.capacity).toFixed(2),a=t.threshold.toFixed(2),r=t.strategy==="chaining"?`load factor ${s}/${t.capacity} = ${o}`:`slots used ${s}/${t.capacity} = ${o} (${t.size()} keys${t.tombstones()>0?` + ${t.tombstones()} tombstones`:""})`;e.phase="resizing",e.probeIndex=null,e.probeSeq=[],e.explain=`${r} > ${a} → grow to ${t.capacity*2} slots and rehash ${Hn(n.length,"key")}`,yield pt(t,e,6);const i=t.growEmpty();for(const l of n){const u=i.insertDirect(l);e.key=l.key,e.hash=u.hash,e.homeIndex=u.home,e.probeIndex=u.index,e.probeSeq=[u.index],e.phase="rehashed",e.explain=`rehash "${l.key}": ${u.hash} mod ${i.capacity} = ${u.home}`+(u.index===u.home?` → slot ${u.index}`:` → slot ${u.home} taken, landed in ${u.index}`),yield pt(i,e,6)}return i}function*sg(t,e,n){let s=cc({strategy:n,...e});const o=Gi();for(const u of t){const c=s.hash(u.key),d=s.home(c),p=s.stride(c);o.op=u.kind,o.key=u.key,o.hash=c,o.homeIndex=d,o.probeIndex=d,o.probeSeq=[],o.phase="hashing",o.explain=Ym(u.key,c,s.capacity,d),yield pt(s,o,1),u.kind==="insert"?s=yield*Jm(s,o,u.key,c,d,p):u.kind==="search"?yield*Zm(s,o,u.key,c,d,p):yield*eg(s,o,u.key,c,d,p)}const{probes:a,collisions:r,resizes:i}=s.counters,l=Gi();l.explain=`script complete — ${Hn(t.length,"operation")}, ${Hn(a,"probe")}, ${Hn(r,"collision")}, ${Hn(i,"resize")}`,yield Xm(s,l,12)}function ro(t){return(e,n)=>sg(e,n,t)}const la={chaining:{name:"Separate Chaining",generator:ro("chaining"),description:"Every bucket holds a list. Colliding keys are appended to the list at their home bucket, so a lookup hashes once and then walks a chain whose length is the load factor on average.",complexity:{best:"O(1)",average:"O(1 + α)",worst:"O(n)",space:"O(n + m)"}},linear:{name:"Linear Probing",generator:ro("linear"),description:"On a collision, try the very next slot, and the next. Cache-friendly and trivial to implement, but colliding keys pile into contiguous runs — primary clustering — and each run makes itself more likely to grow.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}},quadratic:{name:"Quadratic Probing",generator:ro("quadratic"),description:"Jump k(k+1)/2 slots away on the k-th probe, so colliding keys scatter instead of forming runs. Two keys sharing a home slot still share the entire jump sequence, which is secondary clustering.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}},double:{name:"Double Hashing",generator:ro("double"),description:"A second hash of the key decides the stride, so two keys that collide at their home slot almost never collide again. The closest of the three to the uniform-hashing ideal, at the cost of a second hash per key.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}}},pc="chaining",og={key:"racy-counter",name:"Racy counter",description:"Two threads each run counter = counter + 1, one machine step at a time.",bug:"If both threads read before either writes, both compute the same value and one increment is lost.",threads:[{name:"T0",instructions:[{label:"local = counter",exec:(t,e)=>{t.threads[e].locals.local=t.shared.counter}},{label:"local = local + 1",exec:(t,e)=>{t.threads[e].locals.local+=1}},{label:"counter = local",exec:(t,e)=>{t.shared.counter=t.threads[e].locals.local}}]},{name:"T1",instructions:[{label:"local = counter",exec:(t,e)=>{t.threads[e].locals.local=t.shared.counter}},{label:"local = local + 1",exec:(t,e)=>{t.threads[e].locals.local+=1}},{label:"counter = local",exec:(t,e)=>{t.shared.counter=t.threads[e].locals.local}}]}],invariant:{label:"counter === 2 once both threads finish",holds:(t,e)=>!e||t.shared.counter===2},createState:()=>({shared:{counter:0},locks:{},threads:[{id:0,pc:0,status:"ready",locals:{local:0}},{id:1,pc:0,status:"ready",locals:{local:0}}]})},ag={key:"mutex-violation",name:"Mutex violation",description:"Two threads guard a critical section with a check-then-acquire lock.",bug:"Checking the lock and taking it are separate steps, so both threads can see it free and both enter.",threads:[0,1].map((t,e)=>({name:`T${e}`,instructions:[{label:"saw = (lock == free)",exec:(n,s)=>{n.threads[s].locals.saw=n.locks.L===null?1:0}},{label:"if saw: take lock",exec:(n,s)=>{n.threads[s].locals.saw===1&&(n.locks.L=s,n.threads[s].status="critical")}},{label:"critical section",exec:(n,s)=>{n.shared.entered+=1}},{label:"release lock",exec:(n,s)=>{n.threads[s].status==="critical"&&(n.threads[s].status="ready",n.locks.L===s&&(n.locks.L=null))}}]})),invariant:{label:"at most one thread in the critical section",holds:t=>t.threads.filter(e=>e.status==="critical").length<=1},createState:()=>({shared:{entered:0},locks:{L:null},threads:[{id:0,pc:0,status:"ready",locals:{saw:0}},{id:1,pc:0,status:"ready",locals:{saw:0}}]})},Gs={"racy-counter":og,"mutex-violation":ag},fc="racy-counter",hc="algoviz-last-visited";function rg(){try{return localStorage.getItem(hc)||null}catch{return null}}const Wi=B(rg());function ig(t){try{localStorage.setItem(hc,t)}catch{}}function mc(){function t(n){Wi.value=n,ig(n)}function e(n,s){n.afterEach(o=>{const a=typeof o.name=="string"?o.name:null;a&&s(a)&&t(a)})}return{lastVisited:Wi,record:t,trackLastVisited:e}}const lg={class:"space-y-12"},ug={class:"max-w-3xl"},cg={class:"mt-7 flex flex-wrap gap-x-8 gap-y-3"},dg={class:"nums font-mono text-xl font-semibold text-ink"},pg={class:"nums font-mono text-xl font-semibold text-ink"},fg={key:0},hg={class:"mt-1 block font-semibold text-ink"},mg={class:"grid gap-3 sm:grid-cols-2 lg:grid-cols-3"},gg={class:"flex items-baseline justify-between gap-2"},vg={class:"font-display font-bold text-ink"},bg={key:0,class:"nums shrink-0 font-mono text-2xs text-ink-faint"},yg={class:"mt-2 text-sm text-ink-muted"},wg=Z({__name:"LandingView",setup(t){const{lastVisited:e}=mc(),n=$(()=>e.value?On.find(o=>o.name===e.value):void 0),s=$(()=>On.reduce((o,a)=>{var r;return o+(((r=a.meta)==null?void 0:r.count)??0)},0));return(o,a)=>(w(),C("div",lg,[h("section",ug,[a[3]||(a[3]=h("p",{class:"text-2xs font-semibold uppercase text-accent"},"Algorithm Visualizer",-1)),a[4]||(a[4]=h("h2",{class:"mt-3 font-display text-d-1 font-extrabold text-ink sm:text-d-2"}," See how algorithms actually run. ",-1)),a[5]||(a[5]=h("p",{class:"mt-4 max-w-2xl text-base text-ink-muted"}," Every algorithm here is a generator that yields a snapshot after each meaningful step. Nothing is pre-rendered or faked — play, pause and scrub through the real sequence of comparisons, swaps and visits, one step at a time. ",-1)),h("dl",cg,[h("div",null,[a[0]||(a[0]=h("dt",{class:"text-2xs uppercase text-ink-faint"},"Categories",-1)),h("dd",dg,M(f(On).length),1)]),h("div",null,[a[1]||(a[1]=h("dt",{class:"text-2xs uppercase text-ink-faint"},"Algorithms",-1)),h("dd",pg,M(s.value),1)]),a[2]||(a[2]=h("div",null,[h("dt",{class:"text-2xs uppercase text-ink-faint"},"Themes"),h("dd",{class:"nums font-mono text-xl font-semibold text-ink"},"8")],-1))])]),n.value?(w(),C("section",fg,[T(f(Ks),{to:n.value.path,class:"group flex items-center justify-between gap-4 rounded-xl border border-accent/40 bg-accent-soft px-5 py-4 transition-colors hover:border-accent"},{default:D(()=>{var r;return[h("span",null,[a[6]||(a[6]=h("span",{class:"block text-2xs font-semibold uppercase text-accent"}," Continue where you left off ",-1)),h("span",hg,M((r=n.value.meta)==null?void 0:r.label),1)]),a[7]||(a[7]=h("span",{"aria-hidden":"true",class:"text-xl text-accent transition-transform group-hover:translate-x-1"},"→",-1))]}),_:1},8,["to"])])):re("",!0),h("section",null,[a[8]||(a[8]=h("h3",{class:"mb-4 text-2xs font-semibold uppercase text-ink-faint"},"Categories",-1)),h("ul",mg,[(w(!0),C(te,null,ce(f(On),r=>(w(),C("li",{key:r.path},[T(f(Ks),{to:r.path,class:"flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-surface-alt"},{default:D(()=>{var i,l,u;return[h("span",gg,[h("span",vg,M((i=r.meta)==null?void 0:i.label),1),(l=r.meta)!=null&&l.count?(w(),C("span",bg,M(r.meta.count),1)):re("",!0)]),h("span",yg,M((u=r.meta)==null?void 0:u.pitch),1)]}),_:2},1032,["to"])]))),128))])])]))}}),xg=/^\s*yield\s+(?:snap|done)\(.*?,\s*(\d+)\s*\)\s*;?\s*$/;function kg(t){const e=new Map;return t.split(`
`).forEach((n,s)=>{const o=xg.exec(n);if(!o)return;const a=Number(o[1]);e.set(a,[...e.get(a)??[],s])}),e}function ua(t){const e=new Map;return n=>{let s=e.get(n);return s||(s=kg(t[n].text),e.set(n,s)),s}}const Sg=`import type { SortStep } from '@/types';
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
`,Cg=`import type { SortStep } from '@/types';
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
`,Ag=`import type { SortStep } from '@/types';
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
`,Tg=`import type { SortStep } from '@/types';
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
`,Og=`import type { SortStep } from '@/types';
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
`,_g=`import type { SortStep } from '@/types';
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
`,Rg=`import type { SortStep } from '@/types';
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
`,gc={bubble:{file:"bubbleSort.ts",text:Sg},selection:{file:"selectionSort.ts",text:$g},insertion:{file:"insertionSort.ts",text:Eg},merge:{file:"mergeSort.ts",text:Cg},quick:{file:"quickSort.ts",text:Ag},heap:{file:"heapSort.ts",text:Tg},shell:{file:"shellSort.ts",text:Og},comb:{file:"combSort.ts",text:_g},counting:{file:"countingSort.ts",text:Mg},radix:{file:"radixSort.ts",text:Rg}},jg=ua(gc),Ig={compare:{wave:"sine",freq:330,durationMs:18,gain:.25},swap:{wave:"triangle",freq:660,durationMs:28,gain:.4},hit:{wave:"triangle",freq:495,durationMs:26,gain:.35},miss:{wave:"sine",freq:220,durationMs:22,gain:.22}},Zt=Object.freeze([]),io=t=>t.comparing.length>0?["compare"]:t.swapping.length>0?["swap"]:Zt,lo={bubble:io,insertion:io,quick:io,merge:io};function it(t){let e=t>>>0;function n(){e=e+1831565813|0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}function s(a,r){return r<a?a:a+Math.floor(n()*(r-a+1))}function o(a){if(a.length!==0)return a[s(0,a.length-1)]}return{next:n,int:s,pick:o}}function ze(){return Math.floor(Math.random()*4294967296)>>>0}function Dg(t){if(t==null)return null;const e=t.trim();if(e==="")return null;const n=Number(e);return!Number.isFinite(n)||!Number.isInteger(n)?null:n>>>0}function Vr(t){return $(()=>Math.max(4,Math.round(204-t.value*2)))}const Lg=5e4,Pg=2e3;function bn(t){const e=t.maxSteps??Lg,n=B("idle"),s=B(-1),o=B(0),a=B(!1),r=B(!1),i=B(0);let l=[],u=null,c=null,d=0,p=null;const m=Vr(t.speed),b=$(()=>n.value==="running"),g=$(()=>n.value==="paused"),y=$(()=>n.value==="done"),v=$(()=>n.value==="idle"||n.value==="done"),x=$(()=>s.value+1),S=$(()=>s.value>=0?l[s.value]:null),E=$(()=>s.value>=0),R=$(()=>n.value==="idle"||s.value<o.value-1||!a.value);function j(){c!==null&&(clearTimeout(c),c=null)}function z(){p=Date.now()}function P(){p!==null&&(d+=Date.now()-p,p=null),i.value=d}function L(){i.value=d+(p===null?0:Date.now()-p)}function I(){if(!u)return null;if(l.length>=e)return r.value=!0,a.value=!0,u=null,null;const{value:X,done:me}=u.next();return me||!X?(a.value=!0,u=null,null):(l.push(X),o.value=l.length,X.done&&(a.value=!0,u=null),X)}function ve(X){if(s.value=X,X<0){t.clearStep();return}t.applyStep(l[X],X)}function Ae(){return j(),l=[],o.value=0,s.value=-1,a.value=!1,r.value=!1,d=0,p=null,i.value=0,u=t.createGenerator(),u!==null}function q(){j(),P(),n.value="done"}function ae(){var me;if(n.value!=="running")return;let X;if(s.value<l.length-1)X=l[s.value+1],ve(s.value+1);else{if(X=I(),X===null){q();return}ve(l.length-1)}if((me=t.onAdvance)==null||me.call(t,X,s.value),L(),X.done){q();return}c=setTimeout(ae,m.value)}function N(){if(n.value!=="running"){if(n.value==="paused"){n.value="running",z(),ae();return}Ae()&&(n.value="running",z(),ae())}}function J(){n.value==="running"&&(j(),P(),n.value="paused")}function ue(){j(),u=null,l=[],o.value=0,s.value=-1,a.value=!1,r.value=!1,d=0,p=null,i.value=0,t.clearStep(),n.value="idle"}function G(X){n.value==="running"&&J();let me=Math.max(-1,X),Oe=0;for(;me>=l.length&&u!==null&&Oe<Pg&&I()!==null;)Oe+=1;me=Math.min(me,l.length-1),ve(me),me>=0&&l[me].done?n.value="done":me<0&&l.length===0?n.value="idle":n.value="paused"}function ie(){var me;if(n.value==="idle"&&!Ae())return;const X=s.value;G(s.value+1),s.value>X&&((me=t.onAdvance)==null||me.call(t,l[s.value],s.value))}function Se(){G(s.value-1)}function nt(){if(!(n.value==="idle"&&!Ae())){for(n.value==="running"&&J();u!==null&&I()!==null;);ve(l.length-1),P(),n.value=l.length>0?"done":"idle"}}return Go(j),{status:n,isRunning:b,isPaused:g,isDone:y,canEdit:v,delayMs:m,elapsedMs:i,cursor:s,stepCount:x,bufferedCount:o,fullyBuffered:a,truncated:r,current:S,canStepBack:E,canStepForward:R,run:N,pause:J,reset:ue,stepForward:ie,stepBack:Se,seek:G,skipToEnd:nt}}const Ng=45,Bg=.0015,Xi=1e-4,Fg=.5;function Vg(){try{const t=window,e=window.AudioContext??t.webkitAudioContext;return e?new e:null}catch{return null}}function Yi(t){Promise.resolve(t).catch(()=>{})}function Hg(t={}){const e=t.createContext??Vg,n=t.minIntervalMs??Ng,s=t.now??(()=>performance.now());let o=null,a=null,r=!1,i=1,l={};const u=()=>Fg*i*i;function c(){if(o)return!0;if(r)return!1;let g=null;try{g=e()}catch{g=null}return g?(o=g,a=o.createGain(),a.gain.value=u(),a.connect(o.destination),!0):(r=!0,!1)}function d(g){i=Math.min(1,Math.max(0,g)),a&&(a.gain.value=u())}function p(){!c()||!o||o.state==="suspended"&&Yi(o.resume())}function m(g,y){const v=s(),x=l[y];if(x!==void 0&&v-x<n||!c()||!o||!a)return!1;try{const S=o.currentTime,E=S+g.durationMs/1e3,R=o.createOscillator(),j=o.createGain();R.type=g.wave,R.frequency.value=g.freq,j.gain.setValueAtTime(Xi,S),j.gain.linearRampToValueAtTime(g.gain,Math.min(S+Bg,E)),j.gain.exponentialRampToValueAtTime(Xi,E),R.connect(j),j.connect(a),R.onended=()=>{R.disconnect(),j.disconnect()},R.start(S),R.stop(E+.01)}catch{return!1}return l[y]=v,!0}function b(){const g=o;o=null,a=null,l={},g&&Yi(g.close())}return{get available(){return!r},setVolume:d,unlock:p,play:m,dispose:b}}const vc="algoviz-audio-enabled",bc="algoviz-audio-volume",Aa=.4;function Ug(){try{return localStorage.getItem(vc)==="1"}catch{return!1}}function zg(){try{const t=localStorage.getItem(bc);if(t===null||t==="")return Aa;const e=Number(t);return Number.isFinite(e)&&e>=0&&e<=1?e:Aa}catch{return Aa}}const es=B(Ug()),Ps=B(zg());let ns=null;function Ji(){try{localStorage.setItem(vc,es.value?"1":"0"),localStorage.setItem(bc,String(Ps.value))}catch{}}function Qi(){const t=ns??Hg();return ns=t,t.setVolume(Ps.value),t.unlock(),t}function eo(){function t(){es.value=!es.value,Ji(),es.value&&Qi()}function e(s){Ps.value=Math.min(1,Math.max(0,s)),Ji(),ns==null||ns.setVolume(Ps.value)}function n(s){if(!es.value||s.length===0||document.hidden)return;const o=ns??Qi();for(const a of s)o.play(Ig[a],a)}return{enabled:es,volume:Ps,toggle:t,setVolume:e,play:n}}function qg(t,e){const n=t[e],s=Array.isArray(n)?n[0]:n;return typeof s=="string"?s:void 0}function jt(t){const e=Lr(),n=Object.keys(t),s=new Set,o=e.currentRoute.value.query;for(const l of n){const u=qg(o,l);if(u===void 0)continue;const c=t[l].decode(u);c!==void 0&&(t[l].ref.value=c,s.add(l))}let a=null;function r(){const l=e.currentRoute.value.query,u={...l};for(const d of n){const p=t[d].encode(t[d].ref.value);p===null?delete u[d]:u[d]=p}(n.some(d=>u[d]!==l[d])||Object.keys(u).length!==Object.keys(l).length)&&e.replace({query:u}).catch(()=>{})}const i=Math.max(0,...n.map(l=>t[l].debounceMs??0));return Te(n.map(l=>t[l].ref),()=>{if(i===0){r();return}a!==null&&clearTimeout(a),a=setTimeout(r,i)},{flush:"post"}),Go(()=>{a!==null&&clearTimeout(a)}),{hydrated:s}}const Kg=1,Gg=999,Wg=200;function Fn(t,e){const n=(e==null?void 0:e.min)??Kg,s=(e==null?void 0:e.max)??Gg,o=(e==null?void 0:e.maxLength)??Wg,a=t.trim().split(/[\s,]+/).filter(Boolean);if(a.length===0)return{values:[],error:"Enter at least one number."};if(a.length>o)return{values:[],error:`Enter at most ${o} numbers.`};const r=[];for(const i of a){const l=Number(i);if(!Number.isFinite(l)||!Number.isInteger(l))return{values:[],error:`"${i}" is not a whole number.`};r.push(Math.min(s,Math.max(n,l)))}return{values:r,error:null}}function Je(t,e,n){if(t.trim()==="")return;const s=Number(t);if(!(!Number.isFinite(s)||!Number.isInteger(s)))return Math.min(n,Math.max(e,s))}function Ut(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return e}function Zi(t){return`${t.row},${t.col}`}function el(t,e,n){const s=t.split(",");if(s.length!==2)return;const[o,a]=s;if(o.trim()===""||a.trim()==="")return;const r=Number(o),i=Number(a);if(!(!Number.isFinite(r)||!Number.isInteger(r))&&!(!Number.isFinite(i)||!Number.isInteger(i))&&!(r<0||r>=e||i<0||i>=n))return{row:r,col:i}}const yc="-",Xg=64;function Po(t,e){return t.map(e.encodeOp).join(yc)}function wc(t,e){const n=t.trim();if(n==="")return[];const s=n.split(yc);if(s.length>(e.maxOps??Xg))return;const o=[];for(const a of s){const r=e.decodeOp(a);if(r===void 0)return;o.push(r)}return o}const En=t=>t.cursor!==null?["compare"]:t.path.length>0?["hit"]:Zt,uo={fib:En,"coin-change":En,lis:En,knapsack:En,"subset-sum":En,lcs:En,"edit-distance":En,"matrix-chain":En},Yg={fib:["dp[0] = 0; dp[1] = 1","for k = 2 to n:  dp[k] = dp[k - 1] + dp[k - 2]","traceback: every dp[k] fed the two cells after it","done — fib(n) = dp[n]"],"coin-change":["dp[0] = 0   // zero coins make zero","for a = 1 to amount","  dp[a] = 1 + min(dp[a - c]) over coins c <= a","traceback: subtract the winning coin, repeat","done — dp[amount] is the fewest coins"],lis:["dp[i] = 1   // a[i] on its own is a subsequence","for i = 0 to n - 1","  dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]","traceback: from argmax dp, hop to the predecessor that won","done — the answer is max(dp), not dp[n - 1]"],knapsack:["dp[0][c] = 0 for every c   // no items, no value","for i = 1 to n","  for c = 0 to capacity","    skip = dp[i-1][c];  take = v_i + dp[i-1][c - w_i] if w_i <= c","    dp[i][c] = max(skip, take)","traceback: dp[i][c] != dp[i-1][c] means item i was taken","done — dp[n][capacity] is the best value"],"subset-sum":["dp[0][0] = 1; dp[0][t] = 0 for t > 0","for i = 1 to n","  for t = 0 to target","    skip = dp[i-1][t];  take = dp[i-1][t - w_i] if w_i <= t","    dp[i][t] = skip OR take","traceback: follow whichever branch held 1","done — dp[n][target] = 1 means the target is reachable"],lcs:["dp[i][0] = dp[0][j] = 0","for i = 1 to m, for j = 1 to n","  if a[i-1] == b[j-1]:  dp[i][j] = 1 + dp[i-1][j-1]","  else:                 dp[i][j] = max(dp[i-1][j], dp[i][j-1])","traceback: on a match take the character and step diagonally","done — dp[m][n] is the LCS length"],"edit-distance":["dp[i][0] = i   // delete everything","dp[0][j] = j   // insert everything","  if a[i-1] == b[j-1]:  dp[i][j] = dp[i-1][j-1]","  else:  dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])","traceback: read the edit script off the winning branches","done — dp[m][n] is the edit distance"],"matrix-chain":["dp[i][i] = 0   // one matrix needs no multiplication","for len = 2 to n:  for each i, with j = i + len - 1","  dp[i][j] = min over k in [i, j) of","             dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]","traceback: descend into the winning split on both sides","done — dp[0][n-1] is the fewest scalar multiplications"]},Jg=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,ev=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,tv=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,nv=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,sv=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,ov=`import type { DpBoard } from './_utils';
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
`,xc={fib:{file:"fib.ts",text:Jg},"coin-change":{file:"coinChange.ts",text:Qg},lis:{file:"lis.ts",text:Zg},knapsack:{file:"knapsack.ts",text:ev},"subset-sum":{file:"subsetSum.ts",text:tv},lcs:{file:"lcs.ts",text:nv},"edit-distance":{file:"editDistance.ts",text:sv},"matrix-chain":{file:"matrixChain.ts",text:ov}},av=ua(xc),tl="fib";function Ns(t){switch(t.kind){case"scalar":return`scalar:${t.n}`;case"coins":return`coins:${t.coins.join(",")}:${t.amount}`;case"sequence":return`sequence:${t.values.join(",")}`;case"items":return`items:${t.items.map(e=>`${e.weight}/${e.value}`).join(",")}:${t.capacity}`;case"strings2":return`strings2:${t.a}:${t.b}`;case"chain":return`chain:${t.dims.join(",")}`}}const nl="ABCDEF";function sl(t,e,n){const s=t.int(e,n);return Array.from({length:s},()=>nl[t.int(0,nl.length-1)]).join("")}function rv(t,e){switch(t){case"scalar":return{kind:"scalar",n:e.int(10,22)};case"coins":{const n=[];let s=1;for(let o=0;o<3;o++)n.push(s),s+=e.int(1,4);return{kind:"coins",coins:n,amount:e.int(9,18)}}case"sequence":return{kind:"sequence",values:Array.from({length:e.int(7,10)},()=>e.int(1,30))};case"items":{const n=e.int(3,6);return{kind:"items",items:Array.from({length:n},()=>({weight:e.int(1,7),value:e.int(1,12)})),capacity:e.int(7,14)}}case"strings2":return{kind:"strings2",a:sl(e,5,7),b:sl(e,5,7)};case"chain":return{kind:"chain",dims:Array.from({length:e.int(4,6)},()=>e.int(1,8)*5)}}}function iv(t,e){return Array.from({length:t},()=>new Array(e).fill(null))}function lv(t={}){const{audio:e=!0}=t,n=eo(),s=B(tl),o=B(Jt[tl].defaults),a=B(60),r=B(ze()),i=B([]),l=Pe({cursor:null,deps:[],chosen:null,path:[],explain:null,result:null,cellsFilled:0}),u=B(null),c=$(()=>Jt[s.value]),d=$(()=>Ju(c.value,o.value)),p=$(()=>d.value.axes),m=$(()=>d.value.dims),b=$(()=>d.value.recurrence),g=$(()=>d.value.naiveCalls),y=$(()=>Do(c.value,o.value)),v=$(()=>y.value===null),x=$(()=>{var ie;const N=u.value;if(N===null)return[];const{rows:J,cols:ue}=m.value,G=i.value;return G.length!==J||(((ie=G[0])==null?void 0:ie.length)??0)!==ue?[]:N.row<0||N.row>=J||N.col<0||N.col>=ue?[]:d.value.depsOf(N.row,N.col,G)}),S=$(()=>({cellsFilled:l.cellsFilled,fillable:m.value.fillable,rows:m.value.rows,cols:m.value.cols,naiveCalls:g.value,speedup:m.value.fillable>0?g.value/m.value.fillable:0}));function E(){i.value=iv(m.value.rows,m.value.cols),l.cursor=null,l.deps=[],l.chosen=null,l.path=[],l.explain=null,l.result=null,l.cellsFilled=0}const R=bn({speed:a,createGenerator:()=>(E(),v.value?d.value.generator():null),applyStep:N=>{i.value=N.table,l.cursor=N.cursor,l.deps=N.deps,l.chosen=N.chosen,l.path=N.path,l.explain=N.explain,l.result=N.result,l.cellsFilled=N.cellsFilled},clearStep:E,onAdvance:e?N=>{var J;return n.play(((J=uo[s.value])==null?void 0:J.call(uo,N))??Zt)}:void 0,maxSteps:tm});function j(N){R.canEdit.value&&(o.value=N,R.reset())}function z(){j(rv(c.value.kind,it(r.value)))}function P(){r.value=ze(),z()}function L(N){u.value=N}Te(s,N=>{Jt[N].kind!==o.value.kind&&(o.value=Jt[N].defaults),R.reset()});const I=$(()=>{var N;return((N=R.current.value)==null?void 0:N.line)??null}),ve=$(()=>Yg[s.value]),Ae=$(()=>xc[s.value]),q=$(()=>{var J;const N=(J=R.current.value)==null?void 0:J.line;return N===void 0?[]:av(s.value).get(N)??[]}),ae=$(()=>s.value in uo);return jt(nb({algoKey:s,input:o,speed:a,seed:r})),E(),{algoKey:s,input:o,speed:a,seed:r,currentAlgo:c,axes:p,dims:m,recurrence:b,naiveCalls:g,inputError:y,canRun:v,table:i,view:l,hoverCell:u,hoverDeps:x,stats:S,activeLine:I,pseudocodeLines:ve,sourceCode:Ae,activeSourceLines:q,hasSoundCues:ae,status:R.status,isRunning:R.isRunning,isPaused:R.isPaused,isDone:R.isDone,canEdit:R.canEdit,delayMs:R.delayMs,elapsedMs:R.elapsedMs,stepCount:R.stepCount,cursor:R.cursor,bufferedCount:R.bufferedCount,fullyBuffered:R.fullyBuffered,truncated:R.truncated,current:R.current,canStepBack:R.canStepBack,canStepForward:R.canStepForward,setInput:j,randomizeInput:z,randomizeSeed:P,setHoverCell:L,run:R.run,pause:R.pause,reset:R.reset,stepForward:R.stepForward,stepBack:R.stepBack,seek:R.seek,skipToEnd:R.skipToEnd}}const uv=`import type { DsuOp, DsuStep } from '@/types';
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
`,cv=`import type { GraphModel, MstStep } from '@/types';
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
`,dv=`import type { GraphEdge, GraphModel, MstStep } from '@/types';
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
`,kc={dsu:{file:"dsuOps.ts",text:uv},kruskal:{file:"kruskal.ts",text:cv},prim:{file:"prim.ts",text:dv}},pv=ua(kc),fv={dsu:["parent[i] = i, rank[i] = 0        // n singleton sets","find(x):","  walk parent pointers up to the root","  re-hang every node walked onto the root   // path compression","union(a, b):","  ra = find(a); rb = find(b)","  if ra == rb: already one set — nothing to do","  hang the lower-rank root under the higher   // union by rank","  on a tie, the surviving root’s rank goes up by 1","done — every operation in the script has run"],kruskal:["sort every edge by weight, lightest first","parent[i] = i        // every node starts as its own component","for each edge (u, v) in that order","  if find(u) == find(v): reject — u and v are already connected","  else accept (u, v) and union(u, v)","  stop early once V - 1 edges have been accepted","done — spanning tree, or a spanning forest if the graph was disconnected"],prim:["pick a start node; the tree holds just that node","offer every edge leaving the tree as a candidate","take the lightest candidate","  if both its ends are already in the tree, drop it   // it would close a cycle","  otherwise accept it: its far end joins the tree and offers its own edges","no candidate left but nodes remain — restart from an unreached node","done — spanning tree, or a spanning forest if the graph was disconnected"]},ol=t=>{if(t.kind!=="mst")return Zt;const e=t.consideringEdge;return e===null?Zt:t.acceptedEdges.includes(e)?["hit"]:t.rejectedEdges.includes(e)?["miss"]:["compare"]},hv=7,mv=6,gv=2,vv=t=>t.kind!=="dsu"?Zt:t.line===hv?["hit"]:t.line===mv?["miss"]:t.line===gv?["compare"]:Zt,co={dsu:vv,kruskal:ol,prim:ol},al=400,bv=.42,yv=.35,wv=20;function Sc(t=10,e=it(ze()),n){const s=Math.max(1,Math.floor(t)),o=al/2,a=al*bv,r=(n==null?void 0:n.weighted)??!1,i=(n==null?void 0:n.maxWeight)??wv,l=Array.from({length:s},(b,g)=>{const y=2*Math.PI*g/s-Math.PI/2;return{id:g,label:`N${g}`,x:o+a*Math.cos(y),y:o+a*Math.sin(y)}}),u=new Set,c=[];function d(b,g){if(b===g)return;const y=b<g?`${b}-${g}`:`${g}-${b}`;if(u.has(y))return;u.add(y);const v=r?e.int(1,i):void 0;c.push(v===void 0?{id:y,from:b,to:g}:{id:y,from:b,to:g,weight:v})}for(let b=0;b<s;b++)d(b,(b+1)%s);const p=s>2?Math.max(1,Math.round(s*yv)):0;for(let b=0;b<p;b++){const g=e.int(0,s-1),y=e.int(0,s-1);d(g,y)}const m=new Map(l.map(b=>[b.id,[]]));for(const b of c)m.get(b.from).push(b.to),m.get(b.to).push(b.from);return{nodes:l,edges:c,adjacency:m}}const Ta=8,$c=3,Ec=14,xv=20;function rl(t){return{parent:Array.from({length:t},(e,n)=>n),rank:new Array(t).fill(0),setSize:new Array(t).fill(1),findPath:[],compressed:[],finds:0,unions:0,compressions:0,maxDepth:0}}function ur(t,e){const n=it(e),s=Math.max(2,t),o=[];for(let a=0;a<Math.min(6,s-1);a++)o.push({kind:"union",a:n.int(0,s-1),b:n.int(0,s-1)});for(let a=0;a<3;a++)o.push({kind:"find",a:n.int(0,s-1)});return o}function kv(t={}){const{audio:e=!0}=t,n=eo(),s=B("kruskal"),o=B(Ta),a=B(60),r=B(ze()),i=B([]),l=B(null),u=B({nodes:[],edges:[],adjacency:new Map}),c=B(rl(Ta)),d=Pe({consideringEdge:null,acceptedEdges:[],rejectedEdges:[],queue:[],totalWeight:0,components:Ta}),p=B(null),m=B(null),b=B(null),g=$(()=>ra[s.value]),y=$(()=>g.value.mode==="dsu"),v=$(()=>[...u.value.edges].sort((X,me)=>{const Oe=(X.weight??1)-(me.weight??1);return Oe!==0?Oe:X.id.localeCompare(me.id)}));function x(X,me){let Oe=me;for(let qe=0;qe<X.length&&X[Oe]!==Oe;qe++)Oe=X[Oe];return Oe}const S=$(()=>new Map(u.value.nodes.map((X,me)=>[X.id,me]))),E=$(()=>{const X=new Map;for(const me of d.rejectedEdges)X.set(me,"rejected");for(const me of d.acceptedEdges)X.set(me,"accepted");return d.consideringEdge!==null&&!X.has(d.consideringEdge)&&X.set(d.consideringEdge,"considering"),X}),R=$(()=>{const X=new Map,me=new Set(d.acceptedEdges);for(const qe of u.value.edges)me.has(qe.id)&&(X.set(qe.from,"accepted"),X.set(qe.to,"accepted"));const Oe=u.value.edges.find(qe=>qe.id===d.consideringEdge);return Oe&&(X.set(Oe.from,"considering"),X.set(Oe.to,"considering")),X}),j=$(()=>{var Oe;const X=new Map;if(y.value)return X;const me=c.value.parent;for(const qe of u.value.nodes){const lt=S.value.get(qe.id);if(lt===void 0||lt>=me.length)continue;const H=x(me,lt);X.set(qe.id,`set ${((Oe=u.value.nodes[H])==null?void 0:Oe.label)??H}`)}return X}),z=$(()=>({finds:c.value.finds,unions:c.value.unions,compressions:c.value.compressions,maxDepth:c.value.maxDepth,totalWeight:d.totalWeight,components:d.components}));function P(){d.consideringEdge=null,d.acceptedEdges=[],d.rejectedEdges=[],d.queue=[],d.totalWeight=0,d.components=y.value?o.value:u.value.nodes.length}function L(){c.value=rl(y.value?o.value:u.value.nodes.length),p.value=null,m.value=null,b.value=null,P()}const I=bn({speed:a,createGenerator:()=>{L();const X=g.value;if(X.mode==="dsu")return X.generator(o.value,[...i.value]);if(u.value.nodes.length===0)return null;const me=typeof l.value=="number"?l.value:u.value.nodes[0].id;return X.generator(u.value,me)},applyStep:X=>{if(c.value=X.forest,b.value=X.explain,X.kind==="dsu"){p.value=X.op,m.value=X.active,d.consideringEdge=null,d.acceptedEdges=[],d.rejectedEdges=[],d.queue=[],d.totalWeight=0,d.components=X.forest.parent.filter((me,Oe)=>me===Oe).length;return}p.value=null,m.value=null,d.consideringEdge=X.consideringEdge,d.acceptedEdges=X.acceptedEdges,d.rejectedEdges=X.rejectedEdges,d.queue=X.queue,d.totalWeight=X.totalWeight,d.components=X.components},clearStep:L,onAdvance:e?X=>{var me;return n.play(((me=co[s.value])==null?void 0:me.call(co,X))??Zt)}:void 0});function ve(X=!1){var Oe;u.value=Sc(o.value,it(r.value),{weighted:!0,maxWeight:xv}),X&&l.value!==null&&u.value.adjacency.has(l.value)||(l.value=((Oe=u.value.nodes[0])==null?void 0:Oe.id)??null),I.reset()}function Ae(X){I.canEdit.value&&(i.value=[...X],I.reset())}function q(){Ae(ur(o.value,r.value))}function ae(X){I.canEdit.value&&u.value.adjacency.has(X)&&(l.value=X)}function N(){r.value=ze(),ve(),q()}const J=$(()=>{var X;return((X=I.current.value)==null?void 0:X.line)??null}),ue=$(()=>fv[s.value]??[]),G=$(()=>kc[s.value]),ie=$(()=>{var me;const X=(me=I.current.value)==null?void 0:me.line;return X===void 0?[]:pv(s.value).get(X)??[]}),Se=$(()=>s.value in co),{hydrated:nt}=jt(sb({algoKey:s,nodeCount:o,speed:a,seed:r,startId:l,opScript:i}));return ve(nt.has("start")),nt.has("ops")||(i.value=ur(o.value,r.value)),{algoKey:s,nodeCount:o,speed:a,seed:r,opScript:i,startId:l,graph:u,sortedEdges:v,forest:c,highlights:d,activeOp:p,activeNode:m,explain:b,stats:z,nodeTone:R,edgeTone:E,nodeBadge:j,currentAlgo:g,isDsuMode:y,activeLine:J,pseudocodeLines:ue,sourceCode:G,activeSourceLines:ie,hasSoundCues:Se,status:I.status,isRunning:I.isRunning,isPaused:I.isPaused,isDone:I.isDone,canEdit:I.canEdit,delayMs:I.delayMs,elapsedMs:I.elapsedMs,stepCount:I.stepCount,cursor:I.cursor,bufferedCount:I.bufferedCount,fullyBuffered:I.fullyBuffered,current:I.current,canStepBack:I.canStepBack,canStepForward:I.canStepForward,generate:ve,setOpScript:Ae,randomizeOpScript:q,randomizeSeed:N,setStart:ae,run:I.run,pause:I.pause,reset:I.reset,stepForward:I.stepForward,stepBack:I.stepBack,seek:I.seek,skipToEnd:I.skipToEnd}}const Cc="abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",Sv=3;function*Ac(){const t=[...Cc],e=t.length;for(let n=1;n<=Sv;n++){const s=e**n;for(let o=0;o<s;o++){let a="",r=o;for(let i=0;i<n;i++)a=t[r%e]+a,r=Math.floor(r/e);yield a}}}function $v(t,e,n){const s=ia(n.capacity),o=Kn[n.hashFnKey].hash,a=n.exclude??new Set,r=(t%s+s)%s,i=[];for(const l of Ac())if(!a.has(l)&&Br(o(l),s)===r&&(i.push(l),i.length>=e))break;return i}function Ev(t,e,n){const s=ia(e.capacity),o=Kn[e.hashFnKey].hash,a=e.exclude??new Set;if(n!==void 0){const l=$v(n,t,e),u=(n%s+s)%s;if(l.length===t)return{bucket:u,keys:l}}const r=new Map;for(const l of Ac()){if(a.has(l))continue;const u=Br(o(l),s),c=r.get(u)??[];if(c.push(l),r.set(u,c),c.length>=t)return{bucket:u,keys:c}}let i={bucket:0,keys:[]};for(const[l,u]of r)u.length>i.keys.length&&(i={bucket:l,keys:u});return i}function Tc(t,e,n){const s=new Set(n??[]),o=[];for(let a=0;a<e*50&&o.length<e;a++){const r=t.int(2,3);let i="";for(let l=0;l<r;l++)i+=Cc[t.int(0,25)];s.has(i)||(s.add(i),o.push(i))}return o}const Cv={chaining:["insert(key):","  h = hash(key);  home = h mod capacity","  walk bucket[home]’s chain, link by link","    key already in the chain -> overwrite its value","    end of the chain reached -> append the key","    a different key here -> collision; the chain just gets longer","  if size / capacity > threshold: grow, then rehash every key","search(key): walk the same chain from the front","  key found -> report the bucket holding it","  end of chain -> the key is not in the table","delete(key): walk the chain to find the key","  unlink it; the chain simply gets shorter","done — every operation in the script has run"],linear:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; probe the next slot","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],quadratic:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k(k+1)/2) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; widen the jump and probe again","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],double:["insert(key):","  h = hash(key);  home = h mod capacity;  step = h2(h) | 1","  probe (home + k * step) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; jump another step","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"]},po=`// The generators that turn a script of hash-table operations into watchable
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
`,Oc={chaining:{file:"hashtable/ops.ts",text:po},linear:{file:"hashtable/ops.ts",text:po},quadratic:{file:"hashtable/ops.ts",text:po},double:{file:"hashtable/ops.ts",text:po}},Av=ua(Oc),il=Object.freeze(["compare"]),Tv=Object.freeze(["hit"]),ll=Object.freeze(["miss"]),Ov=Object.freeze(["swap"]);function _v(t){if(t.probeIndex===null||t.key===null)return!1;const e=t.buckets[t.probeIndex];if(!e||e.state!=="occupied")return!1;const n=e.entries[t.probeSeq.length-1]??e.entries[0];return n!==void 0&&n.key!==t.key}const Mv=t=>{switch(t.phase){case"probing":return _v(t)?ll:il;case"hashing":return il;case"inserted":case"updated":case"found":case"deleted":return Tv;case"not-found":return ll;case"resizing":return Ov;default:return Zt}},Rv=new Set(["inserted","updated","found","not-found","deleted"]),_c=8,jv=3;function ul(t){return Array.from({length:t},()=>({entries:[],state:"empty"}))}function Mc(t,e=_c){const n=Tc(it(t),e),s=n.map(o=>({kind:"insert",key:o}));return n.length===0||(s.push({kind:"search",key:n[Math.floor(n.length/2)]}),s.push({kind:"delete",key:n[0]})),s}function Iv(t={}){const{audio:e=!0}=t,n=eo(),s=B(pc),o=B(lc),a=B(8),r=B(.75),i=B(60),l=B(ze()),u=B([]),c=$(()=>ia(a.value)),d=$(()=>uc(s.value,r.value)),p=$(()=>la[s.value]),{hydrated:m}=jt(ub({strategyKey:s,hashFnKey:o,capacity:a,threshold:r,speed:i,seed:l,script:u}));m.has("ops")||(u.value=Mc(l.value));const b=B(ul(c.value)),g=Pe({capacity:c.value,size:0,loadFactor:0,op:null,key:null,hash:null,homeIndex:null,probeIndex:null,probeSeq:[],phase:"idle",explain:null}),y=Pe({probes:0,collisions:0,resizes:0,opsDone:0});let v=[];function*x(G){let ie=0;for(const Se of G)Rv.has(Se.phase)&&(ie+=1),v.push(ie),yield Se}function S(){b.value=ul(c.value),g.capacity=c.value,g.size=0,g.loadFactor=0,g.op=null,g.key=null,g.hash=null,g.homeIndex=null,g.probeIndex=null,g.probeSeq=[],g.phase="idle",g.explain=null,y.probes=0,y.collisions=0,y.resizes=0,y.opsDone=0}const E=bn({speed:i,createGenerator:()=>{S(),v=[];const G=u.value.map(ie=>({...ie}));return x(p.value.generator(G,{hashFnKey:o.value,capacity:a.value,threshold:r.value}))},applyStep:(G,ie)=>{b.value=G.buckets,g.capacity=G.capacity,g.size=G.size,g.loadFactor=G.loadFactor,g.op=G.op,g.key=G.key,g.hash=G.hash,g.homeIndex=G.homeIndex,g.probeIndex=G.probeIndex,g.probeSeq=G.probeSeq,g.phase=G.phase,g.explain=G.explain,y.probes=G.probes,y.collisions=G.collisions,y.resizes=G.resizes,y.opsDone=v[ie]??0},clearStep:S,onAdvance:e?G=>n.play(Mv(G)):void 0}),R=$(()=>y.opsDone===0?0:y.probes/y.opsDone);function j(){return new Set(u.value.map(G=>G.key))}function z(G){u.value=G.map(ie=>({...ie})),E.reset()}function P(G,ie){ie!==""&&(u.value=[...u.value,{kind:G,key:ie}],E.reset())}function L(G){u.value=u.value.filter((ie,Se)=>Se!==G),E.reset()}function I(){u.value=[],E.reset()}function ve(G=_c){const ie=Tc(it(l.value),G,j());u.value=[...u.value,...ie.map(Se=>({kind:"insert",key:Se}))],E.reset()}function Ae(G=jv,ie){const Se=Ev(G,{hashFnKey:o.value,capacity:a.value,exclude:j()},ie);return u.value=[...u.value,...Se.keys.map(nt=>({kind:"insert",key:nt}))],E.reset(),Se.bucket}function q(){l.value=ze()}Te([s,o,a,r],()=>E.reset());const ae=$(()=>{var G;return((G=E.current.value)==null?void 0:G.line)??null}),N=$(()=>Cv[s.value]),J=$(()=>Oc[s.value]),ue=$(()=>{var ie;const G=(ie=E.current.value)==null?void 0:ie.line;return G===void 0?[]:Av(s.value).get(G)??[]});return{strategyKey:s,hashFnKey:o,capacity:a,threshold:r,speed:i,seed:l,script:u,startCapacity:c,activeThreshold:d,currentAlgo:p,buckets:b,view:g,stats:y,avgProbes:R,activeLine:ae,pseudocodeLines:N,sourceCode:J,activeSourceLines:ue,status:E.status,isRunning:E.isRunning,isPaused:E.isPaused,isDone:E.isDone,canEdit:E.canEdit,delayMs:E.delayMs,elapsedMs:E.elapsedMs,stepCount:E.stepCount,cursor:E.cursor,bufferedCount:E.bufferedCount,fullyBuffered:E.fullyBuffered,current:E.current,canStepBack:E.canStepBack,canStepForward:E.canStepForward,setScript:z,addOp:P,removeOp:L,clearScript:I,bulkLoad:ve,forceCollision:Ae,randomizeSeed:q,run:E.run,pause:E.pause,reset:E.reset,stepForward:E.stepForward,stepBack:E.stepBack,seek:E.seek,skipToEnd:E.skipToEnd}}function Hr(t){return t.threads.map(e=>e.instructions.length)}function Dv(t){return t.map(e=>({id:e.id,pc:e.pc,status:e.status,locals:{...e.locals}}))}function Lv(t,e){return t.threads.every((n,s)=>n.pc>=e[s])}function cr(t,e){const n=Hr(t),s=n.map(()=>0);for(const o of e)if(!Number.isInteger(o)||o<0||o>=n.length||(s[o]+=1,s[o]>n[o]))return!1;return s.every((o,a)=>o===n[a])}function*Rc(t,e){const n=Hr(t),s=t.createState();for(let o=0;o<e.length;o++){const a=e[o],r=s.threads[a],i=t.threads[a].instructions[r.pc];if(!i)continue;i.exec(s,a),r.pc+=1,r.pc>=n[a]&&(r.status="done");const l=Lv(s,n);yield{threads:Dv(s.threads),sharedMem:{...s.shared},lockOwners:{...s.locks},lastAction:{threadId:a,instruction:i.label},violated:!t.invariant.holds(s,l),done:l}}}function Pv(t,e){let n=-1,s=0;for(const o of Rc(t,e))o.violated&&n===-1&&(n=s),s+=1;return{schedule:[...e],violates:n!==-1,firstViolationIndex:n}}const jc=6e3;function Nv(t){let e="";for(const n of t)e+=String.fromCharCode(n);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Bv(t){const e=t.replace(/-/g,"+").replace(/_/g,"/");try{const n=atob(e),s=new Uint8Array(n.length);for(let o=0;o<n.length;o++)s[o]=n.charCodeAt(o);return s}catch{return}}function Fv(t){return t.length>jc?null:Nv(new TextEncoder().encode(t))}function Vv(t){const e=Bv(t);if(e!==void 0)try{const n=new TextDecoder("utf-8",{fatal:!0}).decode(e);return n.length>jc?void 0:n}catch{return}}const Ur=2e4,Hv=3e3,Uv=5e3,zv=250,Ws=500,Ic=5,zr=60,Dc=22,Lc=60,dr=`// Write any sorting algorithm you like.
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
`;function yn(t){return String(t)}function wn(t){const e=Dg(t);return e===null?void 0:e}function ts(t){if(t.trim()==="")return;const e=Number(t);return Number.isInteger(e)?e:void 0}function yo(t){const e=[];for(const n of t.split(",")){const s=ts(n);if(s===void 0)return;e.push(s)}return e}const Oa={algo:"bubble",size:45,speed:60};function qv(t){return{algo:{ref:t.algoKey,encode:e=>e===Oa.algo?null:e,decode:e=>Ut(us,e)},size:{ref:t.size,encode:e=>e===Oa.size?null:String(e),decode:e=>Je(e,10,100),debounceMs:250},speed:{ref:t.speed,encode:e=>e===Oa.speed?null:String(e),decode:e=>Je(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:yn,decode:wn}}}const fo={algo:"binary",size:20,speed:60,target:0};function Kv(t){return{algo:{ref:t.algoKey,encode:e=>e===fo.algo?null:e,decode:e=>Ut(sa,e)},size:{ref:t.size,encode:e=>e===fo.size?null:String(e),decode:e=>Je(e,10,50),debounceMs:250},speed:{ref:t.speed,encode:e=>e===fo.speed?null:String(e),decode:e=>Je(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:yn,decode:wn},target:{ref:t.target,encode:e=>e===fo.target?null:String(e),decode:e=>Je(e,0,99)}}}const Gv=200,pr={values:[50,30,70,20,40,60,80],speed:60},fr={values:[4,9,12,27,15,31,18],speed:60};function Pc(t,e){return{ref:t,encode:n=>n.join()===e.join()?null:n.join(","),decode:n=>{if(n.trim()==="")return[];const s=yo(n);return s&&s.length<=Gv?s:void 0}}}function Nc(t,e){return{ref:t,encode:n=>n===e?null:String(n),decode:n=>Je(n,1,100),debounceMs:250}}function Wv(t){return{vals:Pc(t.values,pr.values),speed:Nc(t.speed,pr.speed)}}function Xv(t){return{vals:Pc(t.values,fr.values),mode:{ref:t.isMinHeap,encode:e=>e?null:"max",decode:e=>e==="max"?!1:e==="min"?!0:void 0},speed:Nc(t.speed,fr.speed)}}function Yv(t,e){const n="bfs",o={row:Math.floor(e.rows/2),col:0},a={row:Math.floor(e.rows/2),col:e.cols-1},r=(i,l)=>i.row===l.row&&i.col===l.col;return{algo:{ref:t.algoKey,encode:i=>i===n?null:i,decode:i=>Ut(oa,i)},speed:{ref:t.speed,encode:i=>i===60?null:String(i),decode:i=>Je(i,1,100),debounceMs:250},seed:{ref:t.seed,encode:yn,decode:wn},start:{ref:t.start,encode:i=>r(i,o)?null:Zi(i),decode:i=>el(i,e.rows,e.cols)},end:{ref:t.end,encode:i=>r(i,a)?null:Zi(i),decode:i=>el(i,e.rows,e.cols)}}}function cl(t){return $({get:()=>({row:t.row,col:t.col}),set:e=>{t.row=e.row,t.col=e.col}})}const dl={algo:"bfs",speed:60};function Jv(t){return{algo:{ref:t.algoKey,encode:e=>e===dl.algo?null:e,decode:e=>Ut(aa,e)},speed:{ref:t.speed,encode:e=>e===dl.speed?null:String(e),decode:e=>Je(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:yn,decode:wn},start:{ref:t.startId,encode:e=>e===null?null:String(e),decode:e=>Je(e,0,9999)}}}const pl={size:Dc,speed:Lc};function Qv(t){return{src:{ref:t.source,encode:e=>e===dr?null:Fv(e),decode:Vv,debounceMs:400},size:{ref:t.size,encode:e=>e===pl.size?null:String(e),decode:e=>Je(e,Ic,zr),debounceMs:250},speed:{ref:t.speed,encode:e=>e===pl.speed?null:String(e),decode:e=>Je(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:yn,decode:wn}}}const fl={scenario:fc,speed:60};function Zv(t,e){return{scenario:{ref:t.scenarioKey,encode:n=>n===fl.scenario?null:n,decode:n=>Ut(Gs,n)},speed:{ref:t.speed,encode:n=>n===fl.speed?null:String(n),decode:n=>Je(n,1,100),debounceMs:250},seed:{ref:t.seed,encode:yn,decode:wn},sched:{ref:$({get:()=>t.schedule.value.join(""),set:n=>{t.schedule.value=[...n].map(Number)}}),encode:n=>n===""?null:n,decode:n=>{if(/^[0-9]+$/.test(n))return cr(e(),[...n].map(Number))?n:void 0}}}}const hl={algo:"fib",speed:60};function eb(t,e){switch(t){case"scalar":{const n=ts(e);return n===void 0?void 0:{kind:"scalar",n}}case"coins":{const n=e.split(":");if(n.length!==2)return;const s=yo(n[0]),o=ts(n[1]);return s===void 0||o===void 0?void 0:{kind:"coins",coins:s,amount:o}}case"sequence":{const n=yo(e);return n===void 0?void 0:{kind:"sequence",values:n}}case"items":{const n=e.split(":");if(n.length!==2)return;const s=ts(n[1]);if(s===void 0)return;const o=[];for(const a of n[0].split(",")){const r=a.split("/");if(r.length!==2)return;const i=ts(r[0]),l=ts(r[1]);if(i===void 0||l===void 0)return;o.push({weight:i,value:l})}return{kind:"items",items:o,capacity:s}}case"strings2":{const n=e.split(":");return n.length!==2?void 0:{kind:"strings2",a:n[0],b:n[1]}}case"chain":{const n=yo(e);return n===void 0?void 0:{kind:"chain",dims:n}}}}function tb(t,e){const n=t.indexOf(":"),s=n===-1?t:t.slice(0,n),o=n===-1?"":t.slice(n+1);if(s!==e.kind)return;const a=eb(e.kind,o);if(a!==void 0)return Do(e,a)===null?a:void 0}function nb(t){return{algo:{ref:t.algoKey,encode:e=>e===hl.algo?null:e,decode:e=>Ut(Jt,e)},speed:{ref:t.speed,encode:e=>e===hl.speed?null:String(e),decode:e=>Je(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:yn,decode:wn},in:{ref:t.input,encode:e=>{const n=Ns(e),s=Ns(Jt[t.algoKey.value].defaults);return n===s?null:n},decode:e=>tb(e,Jt[t.algoKey.value])}}}const _a={algo:"kruskal",n:8,speed:60};function ml(t){const e=n=>n>=0&&n<t;return{encodeOp:n=>n.kind==="union"?`u${n.a}.${n.b??n.a}`:`f${n.a}`,decodeOp:n=>{const s=/^([uf])(\d+)(?:\.(\d+))?$/.exec(n);if(s===null)return;const o=Number(s[2]);if(!e(o))return;if(s[1]==="f")return s[3]===void 0?{kind:"find",a:o}:void 0;if(s[3]===void 0)return;const a=Number(s[3]);return e(a)?{kind:"union",a:o,b:a}:void 0}}}function sb(t){return{algo:{ref:t.algoKey,encode:e=>e===_a.algo?null:e,decode:e=>Ut(ra,e)},n:{ref:t.nodeCount,encode:e=>e===_a.n?null:String(e),decode:e=>Je(e,$c,Ec),debounceMs:250},speed:{ref:t.speed,encode:e=>e===_a.speed?null:String(e),decode:e=>Je(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:yn,decode:wn},start:{ref:t.startId,encode:e=>e===null?null:String(e),decode:e=>Je(e,0,9999)},ops:{ref:t.opScript,encode:e=>{const n=ml(t.nodeCount.value),s=Po(e,n),o=ur(t.nodeCount.value,t.seed.value);return s===Po(o,n)?null:s},decode:e=>wc(e,ml(t.nodeCount.value))}}}const Es={strategy:pc,fn:lc,capacity:8,threshold:.75,speed:60},ob=25,ab=150,Ma=t=>Math.round(t*100),rb={insert:"i",search:"s",delete:"d"},ib={i:"insert",s:"search",d:"delete"},lb=/^([isd])([A-Za-z0-9]{1,12})$/,Ra={encodeOp:t=>`${rb[t.kind]}${t.key}`,decodeOp:t=>{const e=lb.exec(t);if(e!==null)return{kind:ib[e[1]],key:e[2]}}};function ub(t){return{strategy:{ref:t.strategyKey,encode:e=>e===Es.strategy?null:e,decode:e=>Ut(la,e)},fn:{ref:t.hashFnKey,encode:e=>e===Es.fn?null:e,decode:e=>Ut(Kn,e)},cap:{ref:t.capacity,encode:e=>e===Es.capacity?null:String(e),decode:e=>Je(e,4,64),debounceMs:250},thr:{ref:t.threshold,encode:e=>Ma(e)===Ma(Es.threshold)?null:String(Ma(e)),decode:e=>{const n=Je(e,ob,ab);return n===void 0?void 0:n/100},debounceMs:250},speed:{ref:t.speed,encode:e=>e===Es.speed?null:String(e),decode:e=>Je(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:yn,decode:wn},ops:{ref:t.script,encode:e=>{const n=Po(e,Ra),s=Mc(t.seed.value);return n===Po(s,Ra)?null:n},decode:e=>wc(e,Ra)}}}function gl(t={}){const{syncUrl:e=!0,audio:n=!0}=t,s=eo(),o=B(45),a=B(60),r=B("bubble"),i=B(ze()),l=B([]),u=Pe({comparing:[],swapping:[],sorted:[]}),c=Pe({comparisons:0,swaps:0}),d=B([]),p=$(()=>us[r.value]),m=B(1);function b(L){const I=it(i.value);return Array.from({length:L},()=>I.int(1,99))}function g(){u.comparing=[],u.swapping=[],u.sorted=[]}function y(){c.comparisons=0,c.swaps=0}const v=bn({speed:a,createGenerator:()=>(l.value=[...d.value],g(),y(),p.value.generator([...d.value])),applyStep:L=>{l.value=L.array,u.comparing=L.comparing,u.swapping=L.swapping,u.sorted=L.sorted,c.comparisons=L.comparisons,c.swaps=L.swaps},clearStep:()=>{l.value=[...d.value],g(),y()},onAdvance:n?L=>{var I;return s.play(((I=lo[r.value])==null?void 0:I.call(lo,L))??Zt)}:void 0});function x(){d.value=b(o.value),m.value=Math.max(...d.value,1),v.reset()}function S(L){L.length!==0&&(d.value=[...L],o.value=L.length,m.value=Math.max(...L,1),v.reset())}const E=$(()=>{var L;return((L=v.current.value)==null?void 0:L.line)??null}),R=$(()=>gc[r.value]),j=$(()=>{var I;const L=(I=v.current.value)==null?void 0:I.line;return L===void 0?[]:jg(r.value).get(L)??[]}),z=$(()=>r.value in lo);function P(){i.value=ze(),x()}return e&&jt(qv({algoKey:r,size:o,speed:a,seed:i})),x(),{size:o,speed:a,algoKey:r,seed:i,array:l,baseArray:d,highlights:u,stats:c,maxValue:m,currentAlgo:p,status:v.status,isRunning:v.isRunning,isPaused:v.isPaused,isDone:v.isDone,canEdit:v.canEdit,delayMs:v.delayMs,elapsedMs:v.elapsedMs,stepCount:v.stepCount,cursor:v.cursor,bufferedCount:v.bufferedCount,fullyBuffered:v.fullyBuffered,current:v.current,activeLine:E,sourceCode:R,activeSourceLines:j,hasSoundCues:z,canStepBack:v.canStepBack,canStepForward:v.canStepForward,generate:x,randomizeSeed:P,setArray:S,run:v.run,pause:v.pause,reset:v.reset,stepForward:v.stepForward,stepBack:v.stepBack,seek:v.seek,skipToEnd:v.skipToEnd}}const cb={bubble:["for i = 0 to n - 2","  for j = 0 to n - 2 - i","    if a[j] > a[j + 1]","      swap a[j] and a[j + 1]","  a[n - 1 - i] is now in its final position","  if nothing was swapped: stop early","done — array is sorted"],selection:["for i = 0 to n - 1","  min = i","  for j = i + 1 to n - 1","    if a[j] < a[min]: min = j","  if min != i","    swap a[i] and a[min]","  a[i] is now in its final position","done — array is sorted"],insertion:["for i = 1 to n - 1","  j = i","  while j > 0 and a[j - 1] > a[j]","    swap a[j - 1] and a[j]","    j = j - 1","done — array is sorted"],merge:["mergesort(lo, hi):","  if hi - lo <= 1: return","  mid = (lo + hi) / 2","  mergesort(lo, mid); mergesort(mid, hi)","  while both halves still have items","    compare a[i] and a[j]; move the smaller into buffer","  append whatever remains of either half","  copy the buffer back into a[lo..hi)","done — array is sorted"],quick:["quicksort(lo, hi):","  if lo >= hi: return","  pivot = a[hi]; i = lo","  for j = lo to hi - 1","    if a[j] < pivot","      swap a[i] and a[j]; i = i + 1","  swap a[i] and a[hi]   // pivot into its final position","  quicksort(lo, i - 1); quicksort(i + 1, hi)","done — array is sorted"],heap:["siftDown(root, hi):","  while root still has a child at or before hi","    child = the larger child of root","    if a[root] >= a[child]: stop","    swap a[root] and a[child]; root = child","build the max-heap: for i = n/2 - 1 down to 0","  siftDown(i, n - 1)","for end = n - 1 down to 1","  swap a[0] and a[end]   // the max lands in its final slot","  siftDown(0, end - 1)","done — array is sorted"],shell:["for gap = n/2; gap > 0; gap = gap/2","  for i = gap to n - 1","    j = i","    while j >= gap and a[j - gap] > a[j]","      swap a[j - gap] and a[j]","      j = j - gap","done — array is sorted"],comb:["gap = n; swapped = true","while gap > 1 or swapped","  gap = max(1, floor(gap / 1.3))","  swapped = false","  for i = 0 while i + gap < n","    if a[i] > a[i + gap]","      swap a[i] and a[i + gap]; swapped = true","done — array is sorted"],counting:["count = zeros, sized max(a) + 1","for i = 0 to n - 1","  count[a[i]] = count[a[i]] + 1","for v = 1 to max","  count[v] = count[v] + count[v - 1]   // where each value ends","for i = n - 1 down to 0   // backwards keeps equal values in order","  d = count[a[i]] - 1; count[a[i]] = d","  output[d] = a[i]","done — array is sorted"],radix:["for exp = 1, 10, 100, ... while max / exp > 0","  digit(v) = (v / exp) mod 10","  count = ten zeros","  for i = 0 to n - 1","    count[digit(a[i])] = count[digit(a[i])] + 1","  for d = 1 to 9","    count[d] = count[d] + count[d - 1]   // where each digit ends","  for i = n - 1 down to 0   // backwards keeps the pass stable","    k = count[digit(a[i])] - 1; count[digit(a[i])] = k","    output[k] = a[i]","  a = output   // now ordered by every digit up to exp","done — array is sorted"]},db={class:"av-card p-4 sm:p-5"},pb={key:0,class:"mb-3 flex items-center justify-between"},fb={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},hb={key:1,class:"mb-3 text-xs font-semibold uppercase tracking-wider text-ink-faint"},ye=Z({__name:"AvPanel",props:{title:{}},setup(t){return(e,n)=>(w(),C("div",db,[e.$slots.header?(w(),C("div",pb,[h("h2",fb,M(t.title),1),Co(e.$slots,"header")])):t.title?(w(),C("h2",hb,M(t.title),1)):re("",!0),Co(e.$slots,"default")]))}}),mb=["disabled","aria-pressed"],gb="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none",vb="rounded-xl bg-surface-alt px-3 py-2 text-xs font-semibold text-ink-muted transition-all hover:bg-surface-raised hover:text-ink disabled:cursor-not-allowed disabled:opacity-50",ee=Z({__name:"AvButton",props:{variant:{default:"neutral"},active:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1}},setup(t){const e=t,n={primary:"bg-ok text-ink-inverse shadow-md shadow-ok/30 hover:bg-ok/90",warning:"bg-warn text-ink-inverse shadow-md shadow-warn/30 hover:bg-warn/90",danger:"bg-danger text-ink-inverse shadow-md shadow-danger/30 hover:bg-danger/90",neutral:"bg-surface-alt text-ink hover:bg-surface-raised"},s={primary:"hover:shadow-lg",warning:"hover:shadow-lg",danger:"hover:shadow-lg",neutral:""},o={selector:{base:"rounded-xl px-3 py-2 text-sm font-medium transition-all disabled:cursor-not-allowed",on:"bg-accent text-accent-ink shadow-md shadow-accent/30",off:"bg-surface-alt text-ink-muted hover:bg-surface-raised hover:text-ink disabled:opacity-50"},toggle:{base:"rounded-lg px-3 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed",on:"bg-accent text-accent-ink shadow-sm",off:"text-ink-muted hover:bg-surface-raised hover:text-ink"}},a=$(()=>e.variant==="selector"||e.variant==="toggle"),r=$(()=>{const l=e.variant;if(l==="selector"||l==="toggle"){const u=o[l];return[u.base,e.active?u.on:u.off]}return l==="quiet"?vb:[gb,n[l],s[l]]}),i=$(()=>a.value?e.active:void 0);return(l,u)=>(w(),C("button",{type:"button",class:fe(r.value),disabled:t.disabled,"aria-pressed":i.value},[Co(l.$slots,"default")],10,mb))}}),bb={key:0,class:"mt-4 rounded-xl bg-surface-alt p-4"},yb={class:"text-sm leading-relaxed text-ink-muted"},wb={class:"mt-3 flex flex-wrap gap-2"},xb={class:"uppercase tracking-wide text-[10px] text-ink-faint"},kb={class:"font-mono font-semibold text-accent"},Rn=Z({__name:"AvAlgorithmSelector",props:_n({algorithms:{},title:{default:"Algorithm"},disabled:{type:Boolean,default:!1},columns:{default:2}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(t){const e=t,n=Mn(t,"modelValue"),s=$(()=>Object.keys(e.algorithms)),o=$(()=>e.algorithms[n.value]),a=$(()=>o.value?Object.entries(o.value.complexity):[]),r={2:"grid grid-cols-2 gap-2",3:"grid grid-cols-2 gap-2 sm:grid-cols-3",4:"grid grid-cols-2 gap-2 sm:grid-cols-4"},i=$(()=>r[e.columns]);function l(u){e.disabled||(n.value=u)}return(u,c)=>(w(),W(ye,{title:t.title},{default:D(()=>[h("div",{class:fe(i.value)},[(w(!0),C(te,null,ce(s.value,d=>(w(),W(ee,{key:d,variant:"selector",active:d===n.value,disabled:t.disabled,onClick:p=>l(d)},{default:D(()=>[O(M(t.algorithms[d].name),1)]),_:2},1032,["active","disabled","onClick"]))),128))],2),o.value?(w(),C("div",bb,[h("p",yb,M(o.value.description),1),h("div",wb,[(w(!0),C(te,null,ce(a.value,([d,p])=>(w(),C("span",{key:d,class:"inline-flex items-center gap-1 rounded-lg bg-surface-raised px-2.5 py-1 text-xs font-medium text-ink-muted shadow-sm"},[h("span",xb,M(d),1),h("span",kb,M(p),1)]))),128)),o.value.stable!==void 0?(w(),C("span",{key:0,class:fe(["inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium shadow-sm",o.value.stable?"bg-ok-soft text-ok-ink":"bg-warn-soft text-warn-ink"])},M(o.value.stable?"Stable":"Unstable"),3)):re("",!0)])])):re("",!0)]),_:1},8,["title"]))}}),Sb={class:"block"},$b={class:"mb-1.5 flex items-center justify-between text-sm"},Eb={class:"font-medium text-ink-muted"},Cb={class:"font-mono text-accent"},Ab=["min","max","step","value","disabled","aria-valuetext"],He=Z({__name:"AvSlider",props:_n({label:{},min:{},max:{},step:{default:1},suffix:{default:""},disabled:{type:Boolean,default:!1}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(t){const e=t,n=Mn(t,"modelValue"),s=$(()=>`${n.value}${e.suffix}`);function o(a){n.value=Number(a.target.value)}return(a,r)=>(w(),C("label",Sb,[h("div",$b,[h("span",Eb,M(t.label),1),h("span",Cb,M(s.value),1)]),h("input",{type:"range",min:t.min,max:t.max,step:t.step,value:n.value,disabled:t.disabled,"aria-valuetext":s.value,class:"w-full",onInput:o},null,40,Ab)]))}}),Tb={class:"space-y-4"},Ob={key:1,class:"mt-2 text-center text-xs text-ink-faint"},_b={class:"mt-2 grid grid-cols-2 gap-2"},Mb=Z({__name:"ControlsPanel",props:{size:{},speed:{},status:{},canEdit:{type:Boolean},isRunning:{type:Boolean},isPaused:{type:Boolean},compare:{type:Boolean,default:!1},sound:{type:Boolean,default:!1},volume:{default:.4},hasSoundCues:{type:Boolean,default:!0}},emits:["update:size","update:speed","update:compare","update:sound","update:volume","generate","run","runBoth","pause","reset"],setup(t,{emit:e}){const n=t,s=e;function o(){n.compare?s("runBoth"):s("run")}return(a,r)=>(w(),W(ye,{title:"Controls"},{default:D(()=>[h("div",Tb,[T(He,{label:"Array size","model-value":t.size,min:10,max:100,disabled:!t.canEdit,"onUpdate:modelValue":r[0]||(r[0]=i=>s("update:size",i))},null,8,["model-value","disabled"]),T(He,{label:"Speed","model-value":t.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":r[1]||(r[1]=i=>s("update:speed",i))},null,8,["model-value"])]),T(ee,{variant:"toggle",class:"mt-5 w-full",active:t.compare,disabled:!t.canEdit,onClick:r[2]||(r[2]=i=>s("update:compare",!t.compare))},{default:D(()=>[...r[8]||(r[8]=[O(" Compare two algorithms ",-1)])]),_:1},8,["active","disabled"]),T(ee,{variant:"toggle",class:"mt-2 w-full",active:t.sound,onClick:r[3]||(r[3]=i=>s("update:sound",!t.sound))},{default:D(()=>[...r[9]||(r[9]=[O(" Sound cues ",-1)])]),_:1},8,["active"]),t.sound?(w(),W(He,{key:0,label:"Volume",class:"mt-3","model-value":Math.round(t.volume*100),min:0,max:100,suffix:"%","onUpdate:modelValue":r[4]||(r[4]=i=>s("update:volume",i/100))},null,8,["model-value"])):re("",!0),t.sound&&!t.hasSoundCues?(w(),C("p",Ob," Sound cues aren't mapped for this algorithm yet. ")):re("",!0),h("div",_b,[t.isRunning?(w(),W(ee,{key:1,variant:"warning",class:"col-span-2",onClick:r[5]||(r[5]=i=>s("pause"))},{default:D(()=>[...r[11]||(r[11]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M6 4h4v16H6zM14 4h4v16h-4z"})],-1),O(" Pause ",-1)])]),_:1})):(w(),W(ee,{key:0,variant:"primary",class:"col-span-2",onClick:o},{default:D(()=>[r[10]||(r[10]=h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M8 5v14l11-7z"})],-1)),O(" "+M(t.isPaused?"Resume":"Run"),1)]),_:1})),T(ee,{variant:"neutral",onClick:r[6]||(r[6]=i=>s("reset"))},{default:D(()=>[...r[12]||(r[12]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8"}),h("path",{d:"M3 3v5h5"})],-1),O(" Reset ",-1)])]),_:1}),T(ee,{variant:"neutral",disabled:!t.canEdit,onClick:r[7]||(r[7]=i=>s("generate"))},{default:D(()=>[...r[13]||(r[13]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16"})],-1),O(" Shuffle ",-1)])]),_:1},8,["disabled"])]),r[14]||(r[14]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Size & algorithm lock while a sort is running. ",-1))]),_:1}))}}),Rb={key:1,class:"text-sm text-ink-faint"},jb={class:"mt-3 grid grid-cols-3 gap-2"},xn=Z({__name:"PlaybackScrubber",props:{cursor:{},bufferedCount:{},fullyBuffered:{type:Boolean},canStepBack:{type:Boolean},canStepForward:{type:Boolean}},emits:["seek","step-back","step-forward","skip-to-end"],setup(t,{emit:e}){const n=e;return(s,o)=>(w(),W(ye,{title:"History"},{default:D(()=>[t.bufferedCount>0?(w(),W(He,{key:0,label:"Step",min:0,max:Math.max(0,t.bufferedCount-1),suffix:` / ${Math.max(0,t.bufferedCount-1)}`,"model-value":t.cursor,"onUpdate:modelValue":o[0]||(o[0]=a=>n("seek",a))},null,8,["max","suffix","model-value"])):(w(),C("p",Rb,"Press Run or Step to begin.")),h("div",jb,[T(ee,{variant:"quiet",disabled:!t.canStepBack,onClick:o[1]||(o[1]=a=>n("step-back"))},{default:D(()=>[...o[4]||(o[4]=[O(" ◀ Step ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"quiet",disabled:!t.canStepForward,onClick:o[2]||(o[2]=a=>n("step-forward"))},{default:D(()=>[...o[5]||(o[5]=[O(" Step ▶ ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"quiet",disabled:t.fullyBuffered&&t.cursor===t.bufferedCount-1,onClick:o[3]||(o[3]=a=>n("skip-to-end"))},{default:D(()=>[...o[6]||(o[6]=[O(" Skip to end ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),Ib={class:"flex gap-1 rounded-xl bg-surface-alt p-1"},Db={key:0,class:"mb-2 font-mono text-[0.65rem] uppercase tracking-wider text-ink-faint"},Lb={key:1,class:"text-xs text-ink-faint"},Pb=["data-active"],Nb={class:"whitespace-pre font-mono"},ca=Z({__name:"CodePanel",props:{lines:{},source:{},sourceFile:{default:""},activeLine:{default:null},activeSourceLines:{default:()=>[]},title:{default:"Code"}},setup(t){const e=t,n=B("pseudo"),s=$(()=>e.source.split(`
`)),o=$(()=>n.value==="source"?s.value:e.lines);function a(c){return n.value==="source"?e.activeSourceLines.includes(c):c===e.activeLine}const r=/^\s*(\/\/|\/\*|\*)/;function i(c){return n.value==="source"&&r.test(c)}const l=$(()=>n.value==="source"?e.activeSourceLines[0]??null:e.activeLine),u=B(null);return Te([l,n],async()=>{var d,p;if(l.value===null)return;await ms();const c=(d=u.value)==null?void 0:d.querySelector('[data-active="true"]');(p=c==null?void 0:c.scrollIntoView)==null||p.call(c,{block:"nearest"})}),(c,d)=>(w(),W(ye,{title:t.title,class:"max-h-96 overflow-y-auto"},{header:D(()=>[h("div",Ib,[T(ee,{variant:"toggle",active:n.value==="pseudo",onClick:d[0]||(d[0]=p=>n.value="pseudo")},{default:D(()=>[...d[2]||(d[2]=[O(" Pseudocode ",-1)])]),_:1},8,["active"]),T(ee,{variant:"toggle",active:n.value==="source",onClick:d[1]||(d[1]=p=>n.value="source")},{default:D(()=>[...d[3]||(d[3]=[O(" Source ",-1)])]),_:1},8,["active"])])]),default:D(()=>[n.value==="source"&&t.sourceFile?(w(),C("p",Db,M(t.sourceFile),1)):re("",!0),o.value.length===0?(w(),C("p",Lb," Pseudocode isn't written for this algorithm yet — switch to Source to watch the generator itself. ")):(w(),C("ol",{key:2,ref_key:"list",ref:u,class:"space-y-0.5 text-xs"},[(w(!0),C(te,null,ce(o.value,(p,m)=>(w(),C("li",{key:m,"data-active":a(m),class:fe(["flex gap-3 rounded px-1.5 py-0.5 transition-colors",a(m)?"bg-tone-probe/20 text-tone-probe-ink":i(p)?"text-ink-faint":"text-ink-muted"])},[h("span",{class:fe(["nums w-5 flex-none text-right",a(m)?"font-semibold text-tone-probe-ink":"text-ink-faint"])},M(m+1),3),h("span",Nb,M(p),1)],10,Pb))),128))],512))]),_:1},8,["title"]))}}),Bb={class:"block"},Fb={class:"mb-1.5 flex items-center justify-between text-sm"},Vb={class:"font-medium text-ink-muted"},Hb=["value","placeholder","disabled","aria-invalid"],Ub={key:0,class:"mt-1.5 text-xs text-danger-ink"},Et=Z({__name:"AvTextField",props:_n({label:{},placeholder:{default:""},error:{default:null},disabled:{type:Boolean,default:!1},monospace:{type:Boolean,default:!1}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(t){const e=Mn(t,"modelValue");function n(s){e.value=s.target.value}return(s,o)=>(w(),C("label",Bb,[h("div",Fb,[h("span",Vb,M(t.label),1)]),h("input",{type:"text",value:e.value,placeholder:t.placeholder,disabled:t.disabled,"aria-invalid":!!t.error,class:fe(["w-full rounded-xl border bg-surface-raised px-3 py-2 text-sm text-ink transition-colors disabled:cursor-not-allowed disabled:opacity-50",[t.monospace?"font-mono":"",t.error?"border-danger ring-1 ring-danger":"border-line"]]),onInput:n},null,42,Hb),t.error?(w(),C("p",Ub,M(t.error),1)):re("",!0)]))}}),zb={class:"space-y-4"},qb={class:"mt-4 grid grid-cols-2 gap-2"},Bc=Z({__name:"DatasetPanel",props:{seed:{},custom:{},error:{},canEdit:{type:Boolean}},emits:["update:seed","update:custom","apply","randomize"],setup(t,{emit:e}){const n=e;function s(o){const a=Number(o);Number.isInteger(a)&&n("update:seed",a)}return(o,a)=>(w(),W(ye,{title:"Dataset"},{default:D(()=>[h("div",zb,[T(Et,{label:"Seed",monospace:"","model-value":String(t.seed),disabled:!t.canEdit,"onUpdate:modelValue":s},null,8,["model-value","disabled"]),T(Et,{label:"Custom array",monospace:"",placeholder:"e.g. 5, 3, 9, 1","model-value":t.custom,error:t.error,disabled:!t.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:custom",r))},null,8,["model-value","error","disabled"])]),h("div",qb,[T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:a[1]||(a[1]=r=>n("apply"))},{default:D(()=>[...a[3]||(a[3]=[O("Apply",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:a[2]||(a[2]=r=>n("randomize"))},{default:D(()=>[...a[4]||(a[4]=[O("New seed",-1)])]),_:1},8,["disabled"])]),a[5]||(a[5]=h("p",{class:"mt-3 text-xs text-ink-faint"},"The same seed always reproduces the same data.",-1))]),_:1}))}}),xt={idle:"bg-tone-idle-soft",probe:"bg-tone-probe-soft",active:"bg-tone-active-soft",settled:"bg-tone-settled-soft",rejected:"bg-tone-rejected-soft",trace:"bg-tone-trace-soft",blocked:"bg-tone-blocked-soft"},Tn={idle:"text-tone-idle-ink",probe:"text-tone-probe-ink",active:"text-tone-active-ink",settled:"text-tone-settled-ink",rejected:"text-tone-rejected-ink",trace:"text-tone-trace-ink",blocked:"text-tone-blocked-ink"},Ye={idle:"border-tone-idle/60",probe:"border-tone-probe/60",active:"border-tone-active/60",settled:"border-tone-settled/60",rejected:"border-tone-rejected/60",trace:"border-tone-trace/60",blocked:"border-tone-blocked/60"},vt={idle:"fill-tone-idle",probe:"fill-tone-probe",active:"fill-tone-active",settled:"fill-tone-settled",rejected:"fill-tone-rejected"},wt={idle:"stroke-tone-idle",probe:"stroke-tone-probe",active:"stroke-tone-active",settled:"stroke-tone-settled",rejected:"stroke-tone-rejected",trace:"stroke-tone-trace",blocked:"stroke-tone-blocked"},et={idle:"viz-mark bg-tone-idle [--tone-pat:var(--av-tone-idle-pat)]",probe:"viz-mark bg-tone-probe [--tone-pat:var(--av-tone-probe-pat)]",active:"viz-mark bg-tone-active [--tone-pat:var(--av-tone-active-pat)]",settled:"viz-mark bg-tone-settled [--tone-pat:var(--av-tone-settled-pat)]",rejected:"viz-mark bg-tone-rejected [--tone-pat:var(--av-tone-rejected-pat)]",trace:"viz-mark bg-tone-trace [--tone-pat:var(--av-tone-trace-pat)]",blocked:"viz-mark bg-tone-blocked [--tone-pat:var(--av-tone-blocked-pat)]"},Kb={idle:"Untouched",probe:"Comparing",active:"Current",settled:"Settled",rejected:"Rejected",trace:"Path",blocked:"Blocked"};function kn(t){return t.map(e=>typeof e=="string"?{tone:e,label:Kb[e]}:e)}const Gb={class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},Dn=Z({__name:"AvLegend",props:{items:{}},setup(t){return(e,n)=>(w(),C("div",Gb,[(w(!0),C(te,null,ce(t.items,s=>(w(),C("span",{key:s.label,class:"flex items-center gap-1.5"},[h("i",{class:fe(["h-3 w-3 rounded-mark",f(et)[s.tone]])},null,2),O(M(s.label),1)]))),128))]))}}),Wb={key:0,class:"mt-1 select-none","aria-hidden":"true"},Xb={class:"flex items-start gap-[2px] sm:gap-1"},Yb={key:0,class:"nums mt-0.5 font-mono text-[9px] leading-none text-ink-faint"},Jb=Z({__name:"AvRulerRail",props:{length:{},step:{default:5},minLength:{default:12}},setup(t){const e=t,n=$(()=>e.length>=e.minLength),s=$(()=>{const a=Math.ceil(e.length/12);return Math.max(e.step,Math.ceil(a/e.step)*e.step)}),o=$(()=>Array.from({length:e.length},(a,r)=>({index:r,major:r%s.value===0})));return(a,r)=>n.value?(w(),C("div",Wb,[h("div",Xb,[(w(!0),C(te,null,ce(o.value,i=>(w(),C("div",{key:i.index,class:"flex flex-1 flex-col items-center"},[h("span",{class:fe(["w-px bg-line-strong",i.major?"h-1.5 opacity-100":"h-1 opacity-40"])},null,2),i.major?(w(),C("span",Yb,M(i.index),1)):re("",!0)]))),128))])])):re("",!0)}});function Qb(t,e){return t.swapping.has(e)?"active":t.comparing.has(e)?"probe":t.sorted.has(e)?"settled":"idle"}function qr(t,e){return`${t/e*98+2}%`}const Zb={class:"flex min-h-[280px] flex-1 items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},ey=["data-tone"],ty={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},ny=Z({__name:"BarsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(t){const e=t;return(n,s)=>(w(),C("div",Zb,[(w(!0),C(te,null,ce(t.items,o=>(w(),C("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[t.showLabels?(w(),C("span",ty,M(o.value),1)):re("",!0),h("div",{class:fe(["w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",f(et)[o.tone]]),style:Tt({height:f(qr)(o.value,e.maxValue)})},null,6)],8,ey))),128))]))}}),sy={class:"flex min-h-[280px] flex-1 flex-col rounded-xl bg-surface-alt p-3"},oy={class:"flex flex-1 items-end gap-[2px] sm:gap-1"},ay=["data-tone"],ry={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},iy=Z({__name:"SpinesSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(t){const e=t;return(n,s)=>(w(),C("div",sy,[h("div",oy,[(w(!0),C(te,null,ce(t.items,o=>(w(),C("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[t.showLabels?(w(),C("span",ry,M(o.value),1)):re("",!0),h("div",{class:fe(["relative w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",f(et)[o.tone]]),style:Tt({height:f(qr)(o.value,e.maxValue)})},[...s[0]||(s[0]=[h("div",{class:"absolute inset-x-0 top-1/3 border-t border-line-strong"},null,-1)])],6)],8,ay))),128))]),s[1]||(s[1]=h("div",{class:"border-t-2 border-line-strong"},null,-1))]))}}),ly={class:"flex min-h-[280px] flex-1 items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},uy=["data-tone"],cy={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},dy=Z({__name:"PeopleSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(t){const e=t;return(n,s)=>(w(),C("div",ly,[(w(!0),C(te,null,ce(t.items,o=>(w(),C("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[t.showLabels?(w(),C("span",cy,M(o.value),1)):re("",!0),h("div",{class:"flex w-full flex-col items-center transition-[height] duration-150 ease-out",style:Tt({height:f(qr)(o.value,e.maxValue)})},[h("div",{class:fe(["aspect-square w-[55%] flex-none rounded-full transition-colors duration-150 ease-out",f(et)[o.tone]])},null,2),h("div",{class:fe(["w-full min-h-0 flex-1 rounded-t-mark transition-colors duration-150 ease-out",f(et)[o.tone]])},null,2)],4)],8,uy))),128))]))}}),py={class:"flex min-h-[280px] flex-1 flex-col gap-px rounded-xl bg-surface-alt p-3"},fy=["data-tone"],hy={class:"nums w-6 shrink-0 text-right text-[10px] text-ink-faint"},my={class:"relative h-4 min-h-0 flex-1 rounded-mark border-b border-line"},gy=Z({__name:"CarsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(t){const e=t;function n(s,o){return`${s/Math.max(o,1)*92+4}%`}return(s,o)=>(w(),C("div",py,[(w(!0),C(te,null,ce(t.items,a=>(w(),C("div",{key:a.key,"data-testid":"sort-skin-item","data-tone":a.tone,class:"relative flex min-h-0 flex-1 items-center gap-2"},[h("span",hy,M(a.index),1),h("div",my,[h("div",{class:fe(["absolute top-1/2 h-3 w-5 -translate-y-1/2 rounded-full transition-[left] duration-150 ease-out",f(et)[a.tone]]),style:Tt({left:n(a.value,e.maxValue)})},null,6),t.showLabels?(w(),C("span",{key:0,class:"nums absolute top-1/2 -translate-x-1/2 -translate-y-full text-[9px] text-ink-faint",style:Tt({left:n(a.value,e.maxValue)})},M(a.value),5)):re("",!0)])],8,fy))),128))]))}}),vy={class:"flex min-h-[280px] flex-1 flex-wrap items-center gap-2 rounded-xl bg-surface-alt p-3"},by=["data-tone"],yy=Z({__name:"CardsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(t){const e=t,n=$(()=>{const s=e.items.length;return s<=20?{card:"h-20 w-14",text:"text-2xl"}:s<=50?{card:"h-16 w-11",text:"text-lg"}:{card:"h-12 w-8",text:"text-sm"}});return(s,o)=>(w(),C("div",vy,[(w(!0),C(te,null,ce(t.items,a=>(w(),C("div",{key:a.key,"data-testid":"sort-skin-item","data-tone":a.tone,class:fe(["flex shrink-0 items-center justify-center rounded-lg border-2 shadow-sm",[n.value.card,f(Ye)[a.tone],f(xt)[a.tone]]])},[h("span",{class:fe(["nums font-bold",[n.value.text,f(Tn)[a.tone]]])},M(a.value),3)],10,by))),128))]))}}),cs={bars:{name:"Bars",description:"The classic bar chart — value is height.",component:ny,encoding:"magnitude"},spines:{name:"Book spines",description:"A shelf of books — taller spine, bigger value.",component:iy,encoding:"magnitude"},people:{name:"People",description:"People lining up by height — taller person, bigger value.",component:dy,encoding:"magnitude"},cars:{name:"Race cars",description:"One lane per element — further along the track, bigger value.",component:gy,encoding:"position",maxComfortableN:40,showsRail:!1},cards:{name:"Cards",description:"A hand of cards — the printed number is the value, not the size.",component:yy,encoding:"glyph",maxComfortableN:30,showsRail:!1}},No="bars",wy={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},xy={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},ky=["aria-label"],wo=Z({__name:"SortStage",props:{array:{},comparing:{default:()=>[]},swapping:{default:()=>[]},sorted:{default:()=>[]},maxValue:{default:1},title:{default:"Visualization"},showLegend:{type:Boolean,default:!0},skin:{default:No}},setup(t){const e=t,n=$(()=>cs[e.skin]??cs[No]),s=$(()=>e.array.length<=25),o=$(()=>{const i={comparing:new Set(e.comparing),swapping:new Set(e.swapping),sorted:new Set(e.sorted)};return e.array.map((l,u)=>({index:u,value:l,key:u,tone:Qb(i,u)}))}),a=kn([{tone:"idle",label:"Unsorted"},{tone:"probe",label:"Comparing"},{tone:"active",label:"Swapping"},{tone:"settled",label:"Sorted"}]),r=$(()=>e.swapping.length>0?`Swapping values at positions ${e.swapping.join(", ")}`:e.comparing.length>0?`Comparing values at positions ${e.comparing.join(", ")}`:e.array.length>0&&e.sorted.length===e.array.length?`${n.value.name} view: array fully sorted`:`${n.value.name} view: ${e.array.length} elements, ${e.sorted.length} sorted so far`);return(i,l)=>(w(),W(ye,{class:"flex h-full flex-col"},{default:D(()=>[h("div",wy,[h("h2",xy,M(t.title),1),t.showLegend?(w(),W(Dn,{key:0,items:f(a)},null,8,["items"])):re("",!0)]),h("div",{role:"img","aria-label":r.value,class:"flex flex-1 flex-col"},[(w(),W(cu(n.value.component),{items:o.value,"max-value":t.maxValue,"show-labels":s.value},null,8,["items","max-value","show-labels"]))],8,ky),n.value.showsRail!==!1?(w(),W(Jb,{key:0,length:t.array.length},null,8,["length"])):re("",!0)]),_:1}))}}),Sy={class:"grid grid-cols-2 gap-2 sm:grid-cols-3"},$y={class:"mt-4 rounded-xl bg-surface-alt p-4"},Ey={class:"text-sm leading-relaxed text-ink-muted"},Cy={key:0,class:"mt-2 text-xs text-warn"},Ay=Z({__name:"SkinPicker",props:_n({count:{}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(t){const e=t,n=Mn(t,"modelValue"),s=$(()=>Object.keys(cs)),o=$(()=>cs[n.value]),a=$(()=>{const i=o.value.maxComfortableN;return i!==void 0&&e.count>i});function r(i){n.value=i}return(i,l)=>(w(),W(ye,{title:"Skin"},{default:D(()=>[h("div",Sy,[(w(!0),C(te,null,ce(s.value,u=>(w(),W(ee,{key:u,variant:"selector",active:u===n.value,onClick:c=>r(u)},{default:D(()=>[O(M(f(cs)[u].name),1)]),_:2},1032,["active","onClick"]))),128))]),h("div",$y,[h("p",Ey,M(o.value.description),1),a.value?(w(),C("p",Cy,M(o.value.name)+" gets crowded above ~"+M(o.value.maxComfortableN)+" items — try Bars for a large array. ",1)):re("",!0)])]),_:1}))}}),Ty={class:"rounded-xl bg-surface-alt p-3 text-center"},Oy={class:"nums font-mono text-xl font-bold text-ink sm:text-2xl"},_y={class:"mt-0.5 text-[11px] font-medium uppercase tracking-wide text-ink-faint"},Nt=Z({__name:"AvStatCell",props:{label:{},value:{}},setup(t){return(e,n)=>(w(),C("div",Ty,[h("div",Oy,M(t.value),1),h("div",_y,M(t.label),1)]))}}),Sn=Z({__name:"AvStatusPill",props:{status:{},label:{default:""}},setup(t){const e=t,n={idle:"bg-surface-alt text-ink-muted",running:"bg-ok-soft text-ok-ink",paused:"bg-warn-soft text-warn-ink",done:"bg-accent-soft text-accent",error:"bg-danger-soft text-danger-ink"},s={idle:"Idle",running:"Running",paused:"Paused",done:"Done",error:"Error"},o=$(()=>n[e.status]),a=$(()=>e.label||s[e.status]);return(r,i)=>(w(),C("span",{class:fe(["rounded-full px-2.5 py-1 text-xs font-semibold",o.value])},M(a.value),3))}}),My={class:"grid grid-cols-2 gap-2 sm:grid-cols-4"},xo=Z({__name:"StatsDisplay",props:{comparisons:{},swaps:{},steps:{},elapsedMs:{},status:{}},setup(t){const e=t,n=$(()=>`${(e.elapsedMs/1e3).toFixed(2)}s`),s=$(()=>e.status==="done"?"Sorted":void 0),o=$(()=>[{label:"Comparisons",value:e.comparisons.toLocaleString()},{label:"Swaps",value:e.swaps.toLocaleString()},{label:"Steps",value:e.steps.toLocaleString()},{label:"Elapsed",value:n.value}]);return(a,r)=>(w(),W(ye,{title:"Stats"},{header:D(()=>[T(Sn,{status:t.status,label:s.value},null,8,["status","label"])]),default:D(()=>[h("div",My,[(w(!0),C(te,null,ce(o.value,i=>(w(),W(Nt,{key:i.label,label:i.label,value:i.value},null,8,["label","value"]))),128))])]),_:1}))}}),Ry={class:"grid gap-4 lg:grid-cols-[minmax(0,340px)_1fr]"},jy={class:"flex flex-col gap-4"},Iy={key:0,class:"grid gap-4 lg:grid-cols-2"},Dy={class:"flex flex-col gap-4"},Ly={class:"flex flex-col gap-4"},Py={key:1,class:"flex flex-col gap-4"},Ny=Z({__name:"SortingView",setup(t){const e=gl(),n=eo(),s=gl({syncUrl:!1,audio:!1}),o=B(!1),a=B(No);jt({cmp:{ref:o,encode:c=>c?"1":null,decode:c=>c==="1"},algo2:{ref:s.algoKey,encode:c=>c,decode:c=>Ut(us,c)},skin:{ref:a,encode:c=>c===No?null:c,decode:c=>Ut(cs,c)}}),Te([e.baseArray,o],()=>{o.value&&s.setArray([...e.baseArray.value])},{immediate:!0}),Te(e.speed,c=>s.speed.value=c,{immediate:!0}),Te(o,c=>{c||s.reset()});function r(){e.run(),s.run()}const i=B(""),l=B(null);function u(){const{values:c,error:d}=Fn(i.value);l.value=d,d||e.setArray(c)}return Te(e.size,()=>{e.canEdit.value&&e.generate()}),Te(e.seed,()=>{e.canEdit.value&&e.generate()}),Te(e.algoKey,()=>{e.isDone.value&&e.reset()}),(c,d)=>(w(),C("div",Ry,[h("div",jy,[T(Rn,{modelValue:f(e).algoKey.value,"onUpdate:modelValue":d[0]||(d[0]=p=>f(e).algoKey.value=p),algorithms:f(us),columns:3,disabled:!f(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),o.value?(w(),W(Rn,{key:0,modelValue:f(s).algoKey.value,"onUpdate:modelValue":d[1]||(d[1]=p=>f(s).algoKey.value=p),title:"Compare against",algorithms:f(us),columns:3,disabled:!f(e).canEdit.value},null,8,["modelValue","algorithms","disabled"])):re("",!0),T(Ay,{modelValue:a.value,"onUpdate:modelValue":d[2]||(d[2]=p=>a.value=p),count:f(e).array.value.length},null,8,["modelValue","count"]),T(Mb,{size:f(e).size.value,"onUpdate:size":d[3]||(d[3]=p=>f(e).size.value=p),speed:f(e).speed.value,"onUpdate:speed":d[4]||(d[4]=p=>f(e).speed.value=p),compare:o.value,"onUpdate:compare":d[5]||(d[5]=p=>o.value=p),status:f(e).status.value,"can-edit":f(e).canEdit.value,"is-running":f(e).isRunning.value,"is-paused":f(e).isPaused.value,sound:f(n).enabled.value,volume:f(n).volume.value,"has-sound-cues":f(e).hasSoundCues.value,onGenerate:d[6]||(d[6]=p=>f(e).generate()),onRun:d[7]||(d[7]=p=>f(e).run()),onRunBoth:d[8]||(d[8]=p=>r()),onPause:d[9]||(d[9]=p=>{f(e).pause(),f(s).pause()}),onReset:d[10]||(d[10]=p=>{f(e).reset(),f(s).reset()}),"onUpdate:sound":d[11]||(d[11]=p=>f(n).toggle()),"onUpdate:volume":d[12]||(d[12]=p=>f(n).setVolume(p))},null,8,["size","speed","compare","status","can-edit","is-running","is-paused","sound","volume","has-sound-cues"]),T(Bc,{custom:i.value,"onUpdate:custom":d[13]||(d[13]=p=>i.value=p),seed:f(e).seed.value,error:l.value,"can-edit":f(e).canEdit.value,"onUpdate:seed":d[14]||(d[14]=p=>f(e).seed.value=p),onApply:d[15]||(d[15]=p=>u()),onRandomize:d[16]||(d[16]=p=>f(e).randomizeSeed())},null,8,["custom","seed","error","can-edit"]),T(xn,{cursor:f(e).cursor.value,"buffered-count":f(e).bufferedCount.value,"fully-buffered":f(e).fullyBuffered.value,"can-step-back":f(e).canStepBack.value,"can-step-forward":f(e).canStepForward.value,onSeek:d[17]||(d[17]=p=>f(e).seek(p)),onStepBack:d[18]||(d[18]=p=>f(e).stepBack()),onStepForward:d[19]||(d[19]=p=>f(e).stepForward()),onSkipToEnd:d[20]||(d[20]=p=>f(e).skipToEnd())},null,8,["cursor","buffered-count","fully-buffered","can-step-back","can-step-forward"]),T(ca,{lines:f(cb)[f(e).algoKey.value]??[],"active-line":f(e).activeLine.value,source:f(e).sourceCode.value.text,"source-file":f(e).sourceCode.value.file,"active-source-lines":f(e).activeSourceLines.value},null,8,["lines","active-line","source","source-file","active-source-lines"])]),o.value?(w(),C("div",Iy,[h("div",Dy,[T(xo,{comparisons:f(e).stats.comparisons,swaps:f(e).stats.swaps,steps:f(e).stepCount.value,"elapsed-ms":f(e).elapsedMs.value,status:f(e).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"]),T(wo,{class:"flex-1",title:f(e).currentAlgo.value.name,array:f(e).array.value,comparing:f(e).highlights.comparing,swapping:f(e).highlights.swapping,sorted:f(e).highlights.sorted,"max-value":f(e).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"])]),h("div",Ly,[T(xo,{comparisons:f(s).stats.comparisons,swaps:f(s).stats.swaps,steps:f(s).stepCount.value,"elapsed-ms":f(s).elapsedMs.value,status:f(s).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"]),T(wo,{class:"flex-1",title:f(s).currentAlgo.value.name,"show-legend":!1,array:f(s).array.value,comparing:f(s).highlights.comparing,swapping:f(s).highlights.swapping,sorted:f(s).highlights.sorted,"max-value":f(s).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"])])])):(w(),C("div",Py,[T(xo,{comparisons:f(e).stats.comparisons,swaps:f(e).stats.swaps,steps:f(e).stepCount.value,"elapsed-ms":f(e).elapsedMs.value,status:f(e).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"]),T(wo,{class:"flex-1",array:f(e).array.value,comparing:f(e).highlights.comparing,swapping:f(e).highlights.swapping,sorted:f(e).highlights.sorted,"max-value":f(e).maxValue.value,skin:a.value},null,8,["array","comparing","swapping","sorted","max-value","skin"])]))]))}});function By(){const t=B(20),e=B(60),n=B("binary"),s=B(ze()),o=B(0),a=B([]),r=Pe({low:null,high:null,mid:null,checking:null}),i=B(null),l=Pe({comparisons:0});let u=[];const c=$(()=>sa[n.value]),d=B(1);function p(j){const z=it(s.value);return Array.from({length:j},()=>z.int(1,99)).sort((P,L)=>P-L)}function m(){r.low=null,r.high=null,r.mid=null,r.checking=null}function b(){l.comparisons=0}function g(j=it(ze())){u.length!==0&&(o.value=u[j.int(0,u.length-1)])}function y(){const j=new Set(u);for(let z=0;z<=100;z++)if(!j.has(z)){o.value=z;return}o.value=-1}const v=bn({speed:e,createGenerator:()=>(a.value=[...u],m(),b(),i.value=null,c.value.generator([...u],o.value)),applyStep:j=>{a.value=j.array,r.low=j.low,r.high=j.high,r.mid=j.mid,r.checking=j.checking,i.value=j.foundIndex,l.comparisons=j.comparisons},clearStep:()=>{a.value=[...u],m(),b(),i.value=null}});function x(j=!1){u=p(t.value),a.value=[...u],d.value=Math.max(...u,1),v.reset(),j||g(it(s.value))}function S(j){j.length!==0&&(u=[...j].sort((z,P)=>z-P),a.value=[...u],t.value=u.length,d.value=Math.max(...u,1),v.reset(),g(it(s.value)))}function E(){s.value=ze(),x()}const{hydrated:R}=jt(Kv({algoKey:n,size:t,speed:e,seed:s,target:o}));return x(R.has("target")),{size:t,speed:e,algoKey:n,seed:s,target:o,array:a,highlights:r,foundIndex:i,stats:l,maxValue:d,currentAlgo:c,status:v.status,isRunning:v.isRunning,isPaused:v.isPaused,isDone:v.isDone,canEdit:v.canEdit,delayMs:v.delayMs,elapsedMs:v.elapsedMs,stepCount:v.stepCount,cursor:v.cursor,bufferedCount:v.bufferedCount,fullyBuffered:v.fullyBuffered,current:v.current,canStepBack:v.canStepBack,canStepForward:v.canStepForward,generate:x,randomizeSeed:E,setArray:S,pickPresentTarget:g,pickMissingTarget:y,run:v.run,pause:v.pause,reset:v.reset,stepForward:v.stepForward,stepBack:v.stepBack,seek:v.seek,skipToEnd:v.skipToEnd}}const Fy={class:"space-y-4"},Vy={class:"block"},Hy=["value","disabled"],Uy={class:"mt-3 grid grid-cols-2 gap-2"},zy={class:"mt-5 grid grid-cols-2 gap-2"},qy=Z({__name:"SearchControls",props:{size:{},speed:{},target:{},status:{},canEdit:{type:Boolean},isRunning:{type:Boolean},isPaused:{type:Boolean}},emits:["update:size","update:speed","update:target","pick-present-target","pick-missing-target","generate","run","pause","reset"],setup(t,{emit:e}){const n=e,s=o=>n("update:target",Number(o.target.value));return(o,a)=>(w(),W(ye,{title:"Controls"},{default:D(()=>[h("div",Fy,[T(He,{label:"Array size","model-value":t.size,min:10,max:50,disabled:!t.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:size",r))},null,8,["model-value","disabled"]),T(He,{label:"Speed","model-value":t.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":a[1]||(a[1]=r=>n("update:speed",r))},null,8,["model-value"]),h("label",Vy,[a[8]||(a[8]=h("div",{class:"mb-1.5 flex items-center justify-between text-sm"},[h("span",{class:"font-medium text-ink-muted"},"Target")],-1)),h("input",{type:"number",value:t.target,disabled:!t.canEdit,class:"nums w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50",onInput:s},null,40,Hy)])]),h("div",Uy,[T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:a[2]||(a[2]=r=>n("pick-present-target"))},{default:D(()=>[...a[9]||(a[9]=[O(" Random present target ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:a[3]||(a[3]=r=>n("pick-missing-target"))},{default:D(()=>[...a[10]||(a[10]=[O(" Random missing target ",-1)])]),_:1},8,["disabled"])]),h("div",zy,[t.isRunning?(w(),W(ee,{key:1,variant:"warning",class:"col-span-2",onClick:a[5]||(a[5]=r=>n("pause"))},{default:D(()=>[...a[12]||(a[12]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M6 4h4v16H6zM14 4h4v16h-4z"})],-1),O(" Pause ",-1)])]),_:1})):(w(),W(ee,{key:0,variant:"primary",class:"col-span-2",onClick:a[4]||(a[4]=r=>n("run"))},{default:D(()=>[a[11]||(a[11]=h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M8 5v14l11-7z"})],-1)),O(" "+M(t.isPaused?"Resume":"Run"),1)]),_:1})),T(ee,{variant:"neutral",onClick:a[6]||(a[6]=r=>n("reset"))},{default:D(()=>[...a[13]||(a[13]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8"}),h("path",{d:"M3 3v5h5"})],-1),O(" Reset ",-1)])]),_:1}),T(ee,{variant:"neutral",disabled:!t.canEdit,onClick:a[7]||(a[7]=r=>n("generate"))},{default:D(()=>[...a[14]||(a[14]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16"})],-1),O(" Shuffle ",-1)])]),_:1},8,["disabled"])]),a[15]||(a[15]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Size, algorithm & target lock while a search is running. ",-1))]),_:1}))}}),Ky={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},Gy={class:"flex min-h-[280px] flex-1 items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},Wy={key:0,class:"mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},Xy=Z({__name:"SearchBarChart",props:{array:{},low:{default:null},high:{default:null},checking:{default:null},foundIndex:{default:null},maxValue:{default:1}},setup(t){const e=t,n=$(()=>e.array.length<=25),s=$(()=>e.low!==null&&e.high!==null&&!(e.low===0&&e.high===e.array.length-1)),o=kn([{tone:"idle",label:"Default"},{tone:"trace",label:"Active range"},{tone:"probe",label:"Checking"},{tone:"settled",label:"Found"}]);function a(i){return e.foundIndex!==null&&i===e.foundIndex?et.settled:e.checking!==null&&i===e.checking?et.probe:s.value&&i>=e.low&&i<=e.high?et.trace:et.idle}function r(i){return`${i/e.maxValue*98+2}%`}return(i,l)=>(w(),W(ye,{class:"flex h-full flex-col"},{default:D(()=>[h("div",Ky,[l[0]||(l[0]=h("h2",{class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},"Visualization",-1)),T(Dn,{items:f(o)},null,8,["items"])]),h("div",Gy,[(w(!0),C(te,null,ce(t.array,(u,c)=>(w(),C("div",{key:c,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[n.value?(w(),C("span",Wy,M(u),1)):re("",!0),h("div",{class:fe(["w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",a(c)]),style:Tt({height:r(u)})},null,6)]))),128))])]),_:1}))}}),Yy={class:"grid grid-cols-3 gap-2"},Jy=Z({__name:"SearchStats",props:{comparisons:{},steps:{},elapsedMs:{},status:{},foundIndex:{default:null}},setup(t){const e=t,n=$(()=>`${(e.elapsedMs/1e3).toFixed(2)}s`),s=$(()=>[{label:"Comparisons",value:e.comparisons.toLocaleString()},{label:"Steps",value:e.steps.toLocaleString()},{label:"Elapsed",value:n.value}]),o=$(()=>e.status==="done"),a=$(()=>e.foundIndex!==null);return(r,i)=>(w(),W(ye,{title:"Stats"},{header:D(()=>[T(Sn,{status:t.status},null,8,["status"])]),default:D(()=>[o.value?(w(),C("div",{key:0,class:fe(["mb-3 rounded-xl p-3 text-center text-sm font-semibold",a.value?"bg-ok-soft text-ok-ink":"bg-warn-soft text-warn-ink"])},M(a.value?`Found at index ${t.foundIndex}`:"Not found"),3)):re("",!0),h("div",Yy,[(w(!0),C(te,null,ce(s.value,l=>(w(),W(Nt,{key:l.label,label:l.label,value:l.value},null,8,["label","value"]))),128))])]),_:1}))}}),Qy={class:"grid gap-4 lg:grid-cols-[minmax(0,340px)_1fr]"},Zy={class:"flex flex-col gap-4"},ew={class:"flex flex-col gap-4"},tw=Z({__name:"SearchView",setup(t){const e=By(),n=B(""),s=B(null);function o(){const{values:a,error:r}=Fn(n.value);s.value=r,r||e.setArray(a)}return Te(e.size,()=>{e.canEdit.value&&e.generate()}),Te(e.seed,()=>{e.canEdit.value&&e.generate()}),Te(e.algoKey,()=>{e.isDone.value&&e.reset()}),(a,r)=>(w(),C("div",Qy,[h("div",Zy,[T(Rn,{modelValue:f(e).algoKey.value,"onUpdate:modelValue":r[0]||(r[0]=i=>f(e).algoKey.value=i),algorithms:f(sa),columns:3,disabled:!f(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),T(qy,{size:f(e).size.value,"onUpdate:size":r[1]||(r[1]=i=>f(e).size.value=i),speed:f(e).speed.value,"onUpdate:speed":r[2]||(r[2]=i=>f(e).speed.value=i),target:f(e).target.value,"onUpdate:target":r[3]||(r[3]=i=>f(e).target.value=i),status:f(e).status.value,"can-edit":f(e).canEdit.value,"is-running":f(e).isRunning.value,"is-paused":f(e).isPaused.value,onPickPresentTarget:r[4]||(r[4]=i=>f(e).pickPresentTarget()),onPickMissingTarget:r[5]||(r[5]=i=>f(e).pickMissingTarget()),onGenerate:r[6]||(r[6]=i=>f(e).generate()),onRun:r[7]||(r[7]=i=>f(e).run()),onPause:r[8]||(r[8]=i=>f(e).pause()),onReset:r[9]||(r[9]=i=>f(e).reset())},null,8,["size","speed","target","status","can-edit","is-running","is-paused"]),T(Bc,{custom:n.value,"onUpdate:custom":r[10]||(r[10]=i=>n.value=i),seed:f(e).seed.value,error:s.value,"can-edit":f(e).canEdit.value,"onUpdate:seed":r[11]||(r[11]=i=>f(e).seed.value=i),onApply:r[12]||(r[12]=i=>o()),onRandomize:r[13]||(r[13]=i=>f(e).randomizeSeed())},null,8,["custom","seed","error","can-edit"]),T(xn,{cursor:f(e).cursor.value,"buffered-count":f(e).bufferedCount.value,"fully-buffered":f(e).fullyBuffered.value,"can-step-back":f(e).canStepBack.value,"can-step-forward":f(e).canStepForward.value,onSeek:r[14]||(r[14]=i=>f(e).seek(i)),onStepBack:r[15]||(r[15]=i=>f(e).stepBack()),onStepForward:r[16]||(r[16]=i=>f(e).stepForward()),onSkipToEnd:r[17]||(r[17]=i=>f(e).skipToEnd())},null,8,["cursor","buffered-count","fully-buffered","can-step-back","can-step-forward"])]),h("div",ew,[T(Jy,{comparisons:f(e).stats.comparisons,steps:f(e).stepCount.value,"elapsed-ms":f(e).elapsedMs.value,status:f(e).status.value,"found-index":f(e).foundIndex.value},null,8,["comparisons","steps","elapsed-ms","status","found-index"]),T(Xy,{class:"flex-1",array:f(e).array.value,low:f(e).highlights.low,high:f(e).highlights.high,checking:f(e).highlights.checking,"found-index":f(e).foundIndex.value,"max-value":f(e).maxValue.value},null,8,["array","low","high","checking","found-index","max-value"])])]))}}),Jn=15,Cs=25,ho=(t,e)=>`${t},${e}`;function nw(){const t=B(60),e=B("bfs"),n=Pe(new Set),s=Pe({row:Math.floor(Jn/2),col:0}),o=Pe({row:Math.floor(Jn/2),col:Cs-1}),a=B(ze());jt(Yv({algoKey:e,speed:t,seed:a,start:cl(s),end:cl(o)},{rows:Jn,cols:Cs}));const r=B([]),i=B([]),l=B([]),u=Pe({visitedCount:0,pathLength:0}),c=$(()=>oa[e.value]);function d(j,z){return s.row===j&&s.col===z}function p(j,z){return o.row===j&&o.col===z}function m(){const j=Array.from({length:Jn},()=>Array(Cs).fill(0));for(const z of n){const[P,L]=z.split(",").map(Number);j[P][L]=1}return j}function b(){r.value=[],i.value=[],l.value=[]}function g(){u.visitedCount=0,u.pathLength=0}const y=bn({speed:t,createGenerator:()=>(b(),g(),c.value.generator(m(),{...s},{...o})),applyStep:j=>{r.value=j.visited,i.value=j.frontier,l.value=j.path,u.visitedCount=j.visited.length,u.pathLength=j.path.length},clearStep:()=>{b(),g()}});function v(j,z){if(!y.canEdit.value||d(j,z)||p(j,z))return;const P=ho(j,z);n.has(P)?n.delete(P):n.add(P),y.isDone.value&&y.reset()}function x(){y.canEdit.value&&(n.clear(),y.reset())}function S(j,z){y.canEdit.value&&(p(j,z)||n.has(ho(j,z))||(s.row=j,s.col=z,y.reset()))}function E(j,z){y.canEdit.value&&(d(j,z)||n.has(ho(j,z))||(o.row=j,o.col=z,y.reset()))}function R(j=.25){if(!y.canEdit.value)return;const z=it(a.value);n.clear();for(let P=0;P<Jn;P++)for(let L=0;L<Cs;L++)d(P,L)||p(P,L)||z.next()<j&&n.add(ho(P,L));y.reset()}return{rows:Jn,cols:Cs,speed:t,algoKey:e,walls:n,start:s,end:o,seed:a,visited:r,frontier:i,path:l,stats:u,currentAlgo:c,status:y.status,isRunning:y.isRunning,isPaused:y.isPaused,isDone:y.isDone,canEdit:y.canEdit,delayMs:y.delayMs,elapsedMs:y.elapsedMs,stepCount:y.stepCount,cursor:y.cursor,bufferedCount:y.bufferedCount,fullyBuffered:y.fullyBuffered,current:y.current,canStepBack:y.canStepBack,canStepForward:y.canStepForward,toggleWall:v,clearWalls:x,placeStart:S,placeEnd:E,randomizeWalls:R,run:y.run,pause:y.pause,reset:y.reset,stepForward:y.stepForward,stepBack:y.stepBack,seek:y.seek,skipToEnd:y.skipToEnd}}const sw={class:"mt-5 grid grid-cols-2 gap-2"},ow=Z({__name:"PathfindingControls",props:{speed:{},status:{},canEdit:{type:Boolean},isRunning:{type:Boolean},isPaused:{type:Boolean}},emits:["update:speed","run","pause","reset","clear-walls","randomize-walls"],setup(t,{emit:e}){const n=e;return(s,o)=>(w(),W(ye,{title:"Controls"},{default:D(()=>[T(He,{label:"Speed","model-value":t.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":o[0]||(o[0]=a=>n("update:speed",a))},null,8,["model-value"]),h("div",sw,[t.isRunning?(w(),W(ee,{key:1,variant:"warning",class:"col-span-2",onClick:o[2]||(o[2]=a=>n("pause"))},{default:D(()=>[...o[7]||(o[7]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M6 4h4v16H6zM14 4h4v16h-4z"})],-1),O(" Pause ",-1)])]),_:1})):(w(),W(ee,{key:0,variant:"primary",class:"col-span-2",onClick:o[1]||(o[1]=a=>n("run"))},{default:D(()=>[o[6]||(o[6]=h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M8 5v14l11-7z"})],-1)),O(" "+M(t.isPaused?"Resume":"Run"),1)]),_:1})),T(ee,{variant:"neutral",onClick:o[3]||(o[3]=a=>n("reset"))},{default:D(()=>[...o[8]||(o[8]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8"}),h("path",{d:"M3 3v5h5"})],-1),O(" Reset ",-1)])]),_:1}),T(ee,{variant:"neutral",disabled:!t.canEdit,onClick:o[4]||(o[4]=a=>n("clear-walls"))},{default:D(()=>[...o[9]||(o[9]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6"})],-1),O(" Clear Walls ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"neutral",disabled:!t.canEdit,class:"col-span-2",onClick:o[5]||(o[5]=a=>n("randomize-walls"))},{default:D(()=>[...o[10]||(o[10]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16"})],-1),O(" Random Walls ",-1)])]),_:1},8,["disabled"])]),o[11]||(o[11]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Walls, start, and end lock while a search is running. ",-1))]),_:1}))}}),aw={class:"mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"},rw={class:"mb-3 grid grid-cols-3 gap-2"},iw=["aria-label"],lw=["data-key","tabindex","aria-label","onPointerdown","onPointerenter","onKeydown"],uw={key:0,class:"flex h-[70%] w-[70%] items-center justify-center rounded-full bg-ok text-[8px] font-bold text-ink-inverse shadow"},cw={key:1,class:"flex h-[70%] w-[70%] items-center justify-center rounded-full bg-danger text-[8px] font-bold text-ink-inverse shadow"},dw=Z({__name:"GridCanvas",props:{rows:{},cols:{},walls:{},start:{},end:{},visited:{default:()=>[]},frontier:{default:()=>[]},path:{default:()=>[]},canEdit:{type:Boolean}},emits:["toggle-wall","place-start","place-end"],setup(t,{emit:e}){const n=t,s=e,o=(N,J)=>`${N},${J}`,a=B("wall"),r={wall:"Draw Walls",start:"Move Start",end:"Move End"},i=Object.entries(r),l=$(()=>new Set(n.visited.map(N=>o(N.row,N.col)))),u=$(()=>new Set(n.frontier.map(N=>o(N.row,N.col)))),c=$(()=>new Set(n.path.map(N=>o(N.row,N.col)))),d=$(()=>{const N=[];for(let J=0;J<n.rows;J++){const ue=[];for(let G=0;G<n.cols;G++)ue.push({row:J,col:G,key:o(J,G)});N.push(ue)}return N});function p(N,J){return n.start.row===N&&n.start.col===J}function m(N,J){return n.end.row===N&&n.end.col===J}const b=kn([{tone:"blocked",label:"Wall"},{tone:"probe",label:"Frontier"},{tone:"settled",label:"Visited"},{tone:"trace",label:"Path"}]);function g(N){const J=N.key;return n.walls.has(J)?et.blocked:c.value.has(J)?et.trace:u.value.has(J)?et.probe:l.value.has(J)?et.settled:"bg-surface-alt"}function y(N){return p(N.row,N.col)?"start":m(N.row,N.col)?"end":n.walls.has(N.key)?"wall":c.value.has(N.key)?"path":u.value.has(N.key)?"frontier":l.value.has(N.key)?"visited":"empty"}function v(N){return`Row ${N.row+1}, column ${N.col+1}, ${y(N)}`}const x=$(()=>`Pathfinding grid, ${r[a.value]} mode`),S=B(!1);let E=!0;function R(){S.value=!1}Or(()=>{window.addEventListener("pointerup",R),window.addEventListener("pointercancel",R)}),_r(()=>{window.removeEventListener("pointerup",R),window.removeEventListener("pointercancel",R)});const j=B({row:0,col:0}),z=B(null),P=(N,J)=>Math.min(Math.max(N,0),J-1);function L(N,J){var ue,G;j.value={row:N,col:J},(G=(ue=z.value)==null?void 0:ue.querySelector(`[data-key="${N},${J}"]`))==null||G.focus()}function I(N,J,ue){L(P(N.row+J,n.rows),P(N.col+ue,n.cols))}function ve(N){if(n.canEdit){if(j.value={row:N.row,col:N.col},a.value==="start"){s("place-start",{row:N.row,col:N.col});return}if(a.value==="end"){s("place-end",{row:N.row,col:N.col});return}p(N.row,N.col)||m(N.row,N.col)||(E=!n.walls.has(N.key),s("toggle-wall",{row:N.row,col:N.col}),S.value=!0)}}function Ae(N,J){var ue,G;(G=(ue=N.currentTarget).releasePointerCapture)==null||G.call(ue,N.pointerId),ve(J)}function q(N){ve(N),S.value=!1}function ae(N){if(!n.canEdit||a.value!=="wall"||!S.value||p(N.row,N.col)||m(N.row,N.col))return;n.walls.has(N.key)!==E&&s("toggle-wall",{row:N.row,col:N.col})}return(N,J)=>(w(),W(ye,{class:"flex h-full flex-col"},{default:D(()=>[h("div",aw,[J[1]||(J[1]=h("h2",{class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},"Grid",-1)),T(Dn,{items:f(b)},null,8,["items"])]),h("div",rw,[(w(!0),C(te,null,ce(f(i),([ue,G])=>(w(),W(ee,{key:ue,variant:"toggle",active:a.value===ue,disabled:!t.canEdit,onClick:ie=>a.value=ue},{default:D(()=>[O(M(G),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),h("div",{ref_key:"gridEl",ref:z,role:"grid","aria-label":x.value,"aria-describedby":"grid-help",class:fe(["grid flex-1 select-none gap-px rounded-xl bg-line p-1",t.canEdit?"touch-none":""]),style:Tt({gridTemplateColumns:`repeat(${t.cols}, minmax(0, 1fr))`,gridTemplateRows:`repeat(${t.rows}, minmax(0, 1fr))`,aspectRatio:`${t.cols} / ${t.rows}`}),onDragstart:J[0]||(J[0]=nn(()=>{},["prevent"]))},[(w(!0),C(te,null,ce(d.value,(ue,G)=>(w(),C("div",{key:G,role:"row",class:"contents"},[(w(!0),C(te,null,ce(ue,ie=>(w(),C("div",{key:ie.key,role:"gridcell","data-key":ie.key,tabindex:j.value.row===ie.row&&j.value.col===ie.col?0:-1,"aria-label":v(ie),class:fe(["relative flex items-center justify-center rounded-mark transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",[g(ie),t.canEdit?"cursor-pointer":"cursor-default"]]),onPointerdown:nn(Se=>Ae(Se,ie),["prevent"]),onPointerenter:Se=>ae(ie),onKeydown:[It(nn(Se=>I(ie,-1,0),["prevent"]),["up"]),It(nn(Se=>I(ie,1,0),["prevent"]),["down"]),It(nn(Se=>I(ie,0,-1),["prevent"]),["left"]),It(nn(Se=>I(ie,0,1),["prevent"]),["right"]),It(nn(Se=>L(ie.row,0),["prevent"]),["home"]),It(nn(Se=>L(ie.row,t.cols-1),["prevent"]),["end"]),It(nn(Se=>q(ie),["prevent"]),["space"]),It(Se=>q(ie),["enter"])]},[p(ie.row,ie.col)?(w(),C("span",uw,"S")):m(ie.row,ie.col)?(w(),C("span",cw,"E")):re("",!0)],42,lw))),128))]))),128))],46,iw),J[2]||(J[2]=h("p",{id:"grid-help",class:"mt-3 text-center text-xs text-ink-faint"}," Drag or press Space to draw walls. Arrow keys move, Enter places. Switch mode to relocate start/end. ",-1))]),_:1}))}}),pw={class:"grid grid-cols-3 gap-2"},fw={key:0,class:"mt-3 rounded-xl bg-ok-soft px-3 py-2 text-center text-sm font-semibold text-ok-ink"},hw={key:1,class:"mt-3 rounded-xl bg-warn-soft px-3 py-2 text-center text-sm font-semibold text-warn-ink"},mw=Z({__name:"PathfindingStats",props:{visitedCount:{},pathLength:{},elapsedMs:{},status:{}},setup(t){const e=t,n=$(()=>`${(e.elapsedMs/1e3).toFixed(2)}s`),s=$(()=>e.status==="done"?"Finished":void 0),o=$(()=>[{label:"Visited",value:e.visitedCount.toLocaleString()},{label:"Path Length",value:e.pathLength.toLocaleString()},{label:"Elapsed",value:n.value}]),a=$(()=>e.status==="done"&&e.pathLength>0),r=$(()=>e.status==="done"&&e.pathLength===0),i=$(()=>Math.max(e.pathLength-1,0));return(l,u)=>(w(),W(ye,{title:"Stats"},{header:D(()=>[T(Sn,{status:t.status,label:s.value},null,8,["status","label"])]),default:D(()=>[h("div",pw,[(w(!0),C(te,null,ce(o.value,c=>(w(),W(Nt,{key:c.label,label:c.label,value:c.value},null,8,["label","value"]))),128))]),a.value?(w(),C("div",fw," Path found ("+M(i.value)+" steps) ",1)):r.value?(w(),C("div",hw," No path exists ")):re("",!0)]),_:1}))}}),gw={class:"grid gap-4 lg:grid-cols-[minmax(0,340px)_1fr]"},vw={class:"flex flex-col gap-4"},bw={class:"flex flex-col gap-4"},yw=Z({__name:"PathfindingView",setup(t){const e=nw();return Te(e.algoKey,()=>{e.isDone.value&&e.reset()}),(n,s)=>(w(),C("div",gw,[h("div",vw,[T(Rn,{modelValue:f(e).algoKey.value,"onUpdate:modelValue":s[0]||(s[0]=o=>f(e).algoKey.value=o),algorithms:f(oa),columns:3,disabled:!f(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),T(ow,{speed:f(e).speed.value,"onUpdate:speed":s[1]||(s[1]=o=>f(e).speed.value=o),status:f(e).status.value,"can-edit":f(e).canEdit.value,"is-running":f(e).isRunning.value,"is-paused":f(e).isPaused.value,onRun:s[2]||(s[2]=o=>f(e).run()),onPause:s[3]||(s[3]=o=>f(e).pause()),onReset:s[4]||(s[4]=o=>f(e).reset()),onClearWalls:s[5]||(s[5]=o=>f(e).clearWalls()),onRandomizeWalls:s[6]||(s[6]=o=>f(e).randomizeWalls())},null,8,["speed","status","can-edit","is-running","is-paused"]),T(xn,{cursor:f(e).cursor.value,"buffered-count":f(e).bufferedCount.value,"fully-buffered":f(e).fullyBuffered.value,"can-step-back":f(e).canStepBack.value,"can-step-forward":f(e).canStepForward.value,onSeek:s[7]||(s[7]=o=>f(e).seek(o)),onStepBack:s[8]||(s[8]=o=>f(e).stepBack()),onStepForward:s[9]||(s[9]=o=>f(e).stepForward()),onSkipToEnd:s[10]||(s[10]=o=>f(e).skipToEnd())},null,8,["cursor","buffered-count","fully-buffered","can-step-back","can-step-forward"])]),h("div",bw,[T(mw,{"visited-count":f(e).stats.visitedCount,"path-length":f(e).stats.pathLength,"elapsed-ms":f(e).elapsedMs.value,status:f(e).status.value},null,8,["visited-count","path-length","elapsed-ms","status"]),T(dw,{class:"flex-1",rows:f(e).rows,cols:f(e).cols,walls:f(e).walls,start:f(e).start,end:f(e).end,visited:f(e).visited.value,frontier:f(e).frontier.value,path:f(e).path.value,"can-edit":f(e).canEdit.value,onToggleWall:s[11]||(s[11]=o=>f(e).toggleWall(o.row,o.col)),onPlaceStart:s[12]||(s[12]=o=>f(e).placeStart(o.row,o.col)),onPlaceEnd:s[13]||(s[13]=o=>f(e).placeEnd(o.row,o.col))},null,8,["rows","cols","walls","start","end","visited","frontier","path","can-edit"])])]))}});let ww=1;function ja(t){return{id:ww++,value:t,left:null,right:null}}function at(t){return t?{id:t.id,value:t.value,left:at(t.left),right:at(t.right)}:null}function*Fc(t,e){const n=at(t);if(!n){const o=ja(e);yield{tree:at(o),visiting:o.id,phase:"inserted",done:!0};return}let s=n;for(;;)if(yield{tree:at(n),visiting:s.id,phase:"searching",done:!1},e<s.value){if(!s.left){s.left=ja(e),yield{tree:at(n),visiting:s.left.id,phase:"inserted",done:!0};return}s=s.left}else{if(!s.right){s.right=ja(e),yield{tree:at(n),visiting:s.right.id,phase:"inserted",done:!0};return}s=s.right}}function*xw(t,e){const n=at(t);let s=n,o=null;for(;s&&s.value!==e;)yield{tree:at(n),visiting:s.id,phase:"searching",done:!1},o=s,s=e<s.value?s.left:s.right;if(!s){yield{tree:at(n),visiting:null,phase:"not-found",done:!0};return}yield{tree:at(n),visiting:s.id,phase:"removing",done:!1};const a=s.id;if(s.left&&s.right){let r=s,i=s.right;for(;i.left;)r=i,i=i.left;s.value=i.value,r.left===i?r.left=i.right:r.right=i.right}else{const r=s.left||s.right;if(!o){yield{tree:r?at(r):null,visiting:null,phase:"deleted",done:!0};return}o.left===s?o.left=r:o.right=r}yield{tree:at(n),visiting:a,phase:"deleted",done:!0}}function*kw(t,e){const n=at(t);let s=n;for(;s;){if(yield{tree:at(n),visiting:s.id,phase:"searching",done:!1},s.value===e){yield{tree:at(n),visiting:s.id,phase:"found",done:!0};return}s=e<s.value?s.left:s.right}yield{tree:at(n),visiting:null,phase:"not-found",done:!0}}function vl(t){let e=null;for(const n of t)for(const s of Fc(e,n))e=s.tree;return e}function hr(t){return t?[t.value,...hr(t.left),...hr(t.right)]:[]}function Sw(){const t=B(null),e=B([...pr.values]),n=B("idle"),s=B(60),o=Pe({comparisons:0,steps:0}),a=B(null),r=B(null),i=B(null);let l=null;const u=Vr(s),c=$(()=>n.value!=="running");function d(){l!==null&&(clearTimeout(l),l=null)}function p(){o.comparisons=0,o.steps=0}function m(R){t.value=R.tree,a.value=R.visiting??null,r.value=R.phase,R.phase==="searching"&&(o.comparisons+=1),o.steps+=1}function b(R,j){p(),n.value="running";function z(){const{value:P,done:L}=R.next();if(L||!P){n.value="done";return}if(m(P),P.done){n.value="done";return}l=setTimeout(z,u.value)}z()}function g(R){c.value&&(typeof R!="number"||!Number.isFinite(R)||(i.value=R,b(Fc(t.value,R))))}function y(R){c.value&&(typeof R!="number"||!Number.isFinite(R)||(i.value=R,b(kw(t.value,R))))}function v(R){c.value&&(typeof R!="number"||!Number.isFinite(R)||(i.value=R,b(xw(t.value,R))))}function x(R){d(),t.value=R,a.value=null,r.value=null,i.value=null,p(),n.value="idle"}function S(){x(null)}function E(R){if(!c.value)return;const j=Math.min(Math.max(0,Math.floor(R)),200),z=new Set,P=it(ze());for(let L=0;z.size<j&&L<j*50+100;L++)z.add(P.int(1,999));x(vl([...z]))}return jt(Wv({values:e,speed:s})),x(vl(e.value)),Te([t,n],()=>{n.value!=="running"&&(e.value=hr(t.value))}),Go(d),{tree:t,status:n,speed:s,stats:o,visiting:a,phase:r,operand:i,canEdit:c,insert:g,search:y,remove:v,reset:S,seed:E}}const $w={class:"block"},Ew=["disabled"],Cw={class:"mt-3 grid grid-cols-3 gap-2"},Aw={class:"mt-4 grid grid-cols-2 gap-2"},Tw=Z({__name:"BstControls",props:{canEdit:{type:Boolean},speed:{}},emits:["insert","search","remove","seed","reset","update:speed"],setup(t,{emit:e}){const n=t,s=e,o=B(""),a=$(()=>String(o.value).trim()===""?!1:Number.isFinite(Number(o.value)));function r(){!a.value||!n.canEdit||(s("insert",Number(o.value)),o.value="")}function i(){!a.value||!n.canEdit||s("search",Number(o.value))}function l(){!a.value||!n.canEdit||(s("remove",Number(o.value)),o.value="")}return(u,c)=>(w(),W(ye,{title:"BST Controls"},{default:D(()=>[h("label",$w,[c[4]||(c[4]=h("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"},"Value",-1)),js(h("input",{"onUpdate:modelValue":c[0]||(c[0]=d=>o.value=d),type:"number",placeholder:"e.g. 42",disabled:!t.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50",onKeyup:It(r,["enter"])},null,40,Ew),[[jo,o.value]])]),h("div",Cw,[T(ee,{variant:"primary",disabled:!t.canEdit||!a.value,onClick:r},{default:D(()=>[...c[5]||(c[5]=[O(" Insert ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"neutral",disabled:!t.canEdit||!a.value,onClick:i},{default:D(()=>[...c[6]||(c[6]=[O(" Search ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"danger",disabled:!t.canEdit||!a.value,onClick:l},{default:D(()=>[...c[7]||(c[7]=[O(" Delete ",-1)])]),_:1},8,["disabled"])]),T(He,{label:"Speed",class:"mt-4","model-value":t.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":c[1]||(c[1]=d=>s("update:speed",d))},null,8,["model-value"]),h("div",Aw,[T(ee,{variant:"neutral",disabled:!t.canEdit,onClick:c[2]||(c[2]=d=>s("seed",10))},{default:D(()=>[...c[8]||(c[8]=[O(" Random tree ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"neutral",disabled:!t.canEdit,onClick:c[3]||(c[3]=d=>s("reset"))},{default:D(()=>[...c[9]||(c[9]=[O(" Clear ",-1)])]),_:1},8,["disabled"])]),c[10]||(c[10]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Controls lock while an operation is playing. ",-1))]),_:1}))}}),Ow=["viewBox"],_w=["x1","y1","x2","y2"],Mw=["cx","cy"],Rw=["x","y"],Vc=Z({__name:"TreeDiagram",props:{nodes:{},edges:{},viewBoxWidth:{default:600},viewBoxHeight:{default:320}},setup(t){const e=t,n={default:{fill:vt.idle,stroke:wt.idle},visiting:{fill:vt.probe,stroke:wt.probe},removing:{fill:vt.active,stroke:wt.active},inserted:{fill:vt.settled,stroke:wt.settled}};function s(a){return n[a??"default"]??n.default}function o(a){return e.nodes.find(r=>r.id===a)}return(a,r)=>(w(),C("svg",{viewBox:`0 0 ${t.viewBoxWidth} ${t.viewBoxHeight}`,class:"h-full w-full",preserveAspectRatio:"xMidYMin meet"},[(w(!0),C(te,null,ce(t.edges,(i,l)=>{var u,c,d,p;return w(),C("line",{key:`edge-${l}`,x1:(u=o(i.from))==null?void 0:u.x,y1:(c=o(i.from))==null?void 0:c.y,x2:(d=o(i.to))==null?void 0:d.x,y2:(p=o(i.to))==null?void 0:p.y,class:"stroke-line","stroke-width":"2"},null,8,_w)}),128)),(w(!0),C(te,null,ce(t.nodes,i=>(w(),C("g",{key:i.id},[h("circle",{cx:i.x,cy:i.y,r:"18","stroke-width":"2",class:fe(["transition-all duration-300",[s(i.state).fill,s(i.state).stroke]])},null,10,Mw),h("text",{x:i.x,y:i.y,"text-anchor":"middle","dominant-baseline":"central",class:"select-none fill-ink-inverse text-xs font-semibold"},M(i.value),9,Rw)]))),128))],8,Ow))}}),jw={class:"grid gap-4 lg:grid-cols-[minmax(0,340px)_1fr]"},Iw={class:"flex flex-col gap-4"},Dw={class:"flex flex-col gap-4"},Lw={class:"grid grid-cols-2 gap-2"},Pw={key:0,class:"mt-3 text-center text-sm font-semibold text-ink",role:"status"},Nw={key:0,class:"text-sm text-ink-faint"},bl=50,yl=60,wl=40,xl=40,Bw=Z({__name:"BstView",setup(t){const e=Sw();function n(d){const p=[],m=[];let b=0;function g(y,v){if(!y)return;g(y.left,v+1);const x=wl+b*bl,S=xl+v*yl;b+=1,p.push({id:y.id,x,y:S,value:y.value,node:y,depth:v}),g(y.right,v+1),y.left&&m.push({from:y.id,to:y.left.id}),y.right&&m.push({from:y.id,to:y.right.id})}return g(d,0),{nodes:p,edges:m,slotCount:b}}const s=$(()=>n(e.tree.value)),o=$(()=>s.value.nodes.map(d=>({id:d.id,x:d.x,y:d.y,value:d.value,state:d.id===e.visiting.value?a(e.phase.value):"default"})));function a(d){return d==="searching"?"visiting":d==="removing"?"removing":d==="inserted"||d==="deleted"||d==="found"?"inserted":"default"}const r=$(()=>s.value.edges),i=$(()=>Math.max(320,wl*2+s.value.slotCount*bl)),l=$(()=>{const d=s.value.nodes.reduce((p,m)=>Math.max(p,m.depth),0);return Math.max(200,xl*2+d*yl)}),u=$(()=>{const d=e.operand.value;if(e.status.value!=="done"||d===null)return null;const p=`${e.stats.comparisons} ${e.stats.comparisons===1?"comparison":"comparisons"}`;return e.phase.value==="found"?`Found ${d} after ${p}.`:e.phase.value==="not-found"?`${d} is not in the tree (${p}).`:e.phase.value==="inserted"?`Inserted ${d} after ${p}.`:e.phase.value==="deleted"?`Deleted ${d}.`:null}),c=$(()=>e.tree.value===null);return(d,p)=>(w(),C("div",jw,[h("div",Iw,[T(Tw,{"can-edit":f(e).canEdit.value,speed:f(e).speed.value,onInsert:p[0]||(p[0]=m=>f(e).insert(m)),onSearch:p[1]||(p[1]=m=>f(e).search(m)),onRemove:p[2]||(p[2]=m=>f(e).remove(m)),onSeed:p[3]||(p[3]=m=>f(e).seed(m)),onReset:p[4]||(p[4]=m=>f(e).reset()),"onUpdate:speed":p[5]||(p[5]=m=>f(e).speed.value=m)},null,8,["can-edit","speed"])]),h("div",Dw,[T(ye,{title:"Stats"},{header:D(()=>[T(Sn,{status:f(e).status.value},null,8,["status"])]),default:D(()=>[h("div",Lw,[T(Nt,{label:"Comparisons",value:String(f(e).stats.comparisons)},null,8,["value"]),T(Nt,{label:"Steps",value:String(f(e).stats.steps)},null,8,["value"])]),u.value?(w(),C("p",Pw,M(u.value),1)):re("",!0)]),_:1}),T(ye,{class:"flex min-h-[320px] flex-1 items-center justify-center"},{default:D(()=>[c.value?(w(),C("p",Nw," The tree is empty — insert a value to get started. ")):(w(),W(Vc,{key:1,nodes:o.value,edges:r.value,"view-box-width":i.value,"view-box-height":l.value,class:"max-h-[60vh]"},null,8,["nodes","edges","view-box-width","view-box-height"]))]),_:1})])]))}});function mr(t,e,n){return n?t<e:t>e}function*Hc(t,e,n){const s=[...t,e];let o=s.length-1;for(;o>0;){const a=o-1>>1;if(yield{heap:[...s],comparing:[o,a],swapping:[],done:!1},mr(s[o],s[a],n))[s[o],s[a]]=[s[a],s[o]],yield{heap:[...s],comparing:[],swapping:[o,a],done:!1},o=a;else break}yield{heap:[...s],comparing:[],swapping:[],done:!0}}function Ia(t,e){let n=[];for(const s of t)for(const o of Hc(n,s,e))n=o.heap;return n}function*Fw(t,e){if(t.length===0){yield{heap:[],comparing:[],swapping:[],done:!0,extracted:null};return}const n=[...t],s=n[0],o=n.pop();if(n.length===0){yield{heap:[],comparing:[],swapping:[],done:!0,extracted:s};return}n[0]=o;let a=0;const r=n.length;for(;;){const i=2*a+1,l=2*a+2;let u=a;if(i<r&&(yield{heap:[...n],comparing:[u,i],swapping:[],done:!1},mr(n[i],n[u],e)&&(u=i)),l<r&&(yield{heap:[...n],comparing:[u,l],swapping:[],done:!1},mr(n[l],n[u],e)&&(u=l)),u===a)break;[n[a],n[u]]=[n[u],n[a]],yield{heap:[...n],comparing:[],swapping:[a,u],done:!1},a=u}yield{heap:[...n],comparing:[],swapping:[],done:!0,extracted:s}}function Vw(){const t=B([]),e=B(!0),n=B([...fr.values]),s=B("idle"),o=B(60),a=Pe({comparing:[],swapping:[]}),r=Pe({comparisons:0,swaps:0,steps:0}),i=B(null);let l=null;const u=Vr(o),c=$(()=>s.value!=="running");function d(){l!==null&&(clearTimeout(l),l=null)}function p(){r.comparisons=0,r.swaps=0,r.steps=0}function m(){a.comparing=[],a.swapping=[]}function b(j){t.value=j.heap,a.comparing=j.comparing,a.swapping=j.swapping,j.comparing.length>0&&(r.comparisons+=1),j.swapping.length>0&&(r.swaps+=1),r.steps+=1}function g(j,z){p(),m(),s.value="running";function P(){const{value:L,done:I}=j.next();if(I||!L){s.value="done";return}if(b(L),L.done){"extracted"in L&&(i.value=L.extracted),m(),s.value="done";return}l=setTimeout(P,u.value)}P()}function y(j){c.value&&(typeof j!="number"||!Number.isFinite(j)||g(Hc(t.value,j,e.value)))}function v(){c.value&&g(Fw(t.value,e.value))}function x(){c.value&&(e.value=!e.value,S(Ia(t.value,e.value)))}function S(j){d(),t.value=j,i.value=null,m(),p(),s.value="idle"}function E(){S([])}function R(j){if(!c.value)return;const z=Math.min(Math.max(0,Math.floor(j)),200),P=it(ze());S(Ia(Array.from({length:z},()=>P.int(1,99)),e.value))}return jt(Xv({values:n,isMinHeap:e,speed:o})),S(Ia(n.value,e.value)),Te([t,s],()=>{s.value!=="running"&&(n.value=[...t.value])}),Go(d),{heap:t,isMinHeap:e,status:s,speed:o,highlights:a,stats:r,lastExtracted:i,canEdit:c,insert:y,extractRoot:v,toggleMode:x,reset:E,seed:R}}const Hw={class:"mb-4 flex items-center justify-between rounded-xl bg-surface-alt p-2"},Uw={class:"grid grid-cols-2 gap-1"},zw={class:"block"},qw=["disabled"],Kw={class:"mt-3 grid grid-cols-2 gap-2"},Gw={class:"mt-4 grid grid-cols-2 gap-2"},Ww=Z({__name:"HeapControls",props:{canEdit:{type:Boolean},speed:{},isMinHeap:{type:Boolean}},emits:["insert","extract","toggle-mode","seed","reset","update:speed"],setup(t,{emit:e}){const n=t,s=e,o=B(""),a=$(()=>String(o.value).trim()===""?!1:Number.isFinite(Number(o.value)));function r(){!a.value||!n.canEdit||(s("insert",Number(o.value)),o.value="")}return(i,l)=>(w(),W(ye,{title:"Heap Controls"},{default:D(()=>[h("div",Hw,[l[9]||(l[9]=h("span",{class:"pl-2 text-sm font-medium text-ink-muted"},"Mode",-1)),h("div",Uw,[T(ee,{variant:"toggle",active:t.isMinHeap,disabled:!t.canEdit,onClick:l[0]||(l[0]=u=>!t.isMinHeap&&s("toggle-mode"))},{default:D(()=>[...l[7]||(l[7]=[O(" Min ",-1)])]),_:1},8,["active","disabled"]),T(ee,{variant:"toggle",active:!t.isMinHeap,disabled:!t.canEdit,onClick:l[1]||(l[1]=u=>t.isMinHeap&&s("toggle-mode"))},{default:D(()=>[...l[8]||(l[8]=[O(" Max ",-1)])]),_:1},8,["active","disabled"])])]),h("label",zw,[l[10]||(l[10]=h("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"},"Value",-1)),js(h("input",{"onUpdate:modelValue":l[2]||(l[2]=u=>o.value=u),type:"number",placeholder:"e.g. 42",disabled:!t.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50",onKeyup:It(r,["enter"])},null,40,qw),[[jo,o.value]])]),h("div",Kw,[T(ee,{variant:"primary",disabled:!t.canEdit||!a.value,onClick:r},{default:D(()=>[...l[11]||(l[11]=[O(" Insert ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"danger",disabled:!t.canEdit,onClick:l[3]||(l[3]=u=>s("extract"))},{default:D(()=>[O(" Extract "+M(t.isMinHeap?"Min":"Max"),1)]),_:1},8,["disabled"])]),T(He,{label:"Speed",class:"mt-4","model-value":t.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":l[4]||(l[4]=u=>s("update:speed",u))},null,8,["model-value"]),h("div",Gw,[T(ee,{variant:"neutral",disabled:!t.canEdit,onClick:l[5]||(l[5]=u=>s("seed",10))},{default:D(()=>[...l[12]||(l[12]=[O(" Random heap ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"neutral",disabled:!t.canEdit,onClick:l[6]||(l[6]=u=>s("reset"))},{default:D(()=>[...l[13]||(l[13]=[O(" Clear ",-1)])]),_:1},8,["disabled"])]),l[14]||(l[14]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Controls lock while an insert/extract animation is playing. ",-1))]),_:1}))}}),Xw={class:"grid gap-4 lg:grid-cols-[minmax(0,340px)_1fr]"},Yw={class:"flex flex-col gap-4"},Jw={class:"flex flex-col gap-4"},Qw={class:"grid grid-cols-3 gap-2"},Zw={key:0,class:"mt-3 text-center text-xs text-ink-faint"},ex={class:"nums font-mono font-semibold text-accent"},tx={key:0,class:"text-sm text-ink-faint"},nx={key:0,class:"text-sm text-ink-faint"},sx={key:1,class:"flex flex-wrap gap-1.5"},ox={class:"w-full bg-surface-raised/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"},ax={class:"nums py-1 font-mono text-sm font-semibold text-ink"},kl=50,Sl=60,$l=40,El=40,rx=Z({__name:"HeapView",setup(t){const e={visiting:Ye.probe,inserted:Ye.settled,removing:Ye.rejected,default:"border-line"},n={visiting:xt.probe,inserted:xt.settled,removing:xt.rejected,default:"bg-surface-alt"},s=Vw();function o(p){const m=[],b=[];let g=0;const y=p.length;function v(x,S){if(x>=y)return;const E=2*x+1,R=2*x+2;v(E,S+1);const j=$l+g*kl,z=El+S*Sl;g+=1,m.push({id:x,x:j,y:z,value:p[x],depth:S}),v(R,S+1),E<y&&b.push({from:x,to:E}),R<y&&b.push({from:x,to:R})}return v(0,0),{nodes:m,edges:b,slotCount:g}}const a=$(()=>o(s.heap.value));function r(p){return s.highlights.comparing.includes(p)?"visiting":s.highlights.swapping.includes(p)?"inserted":"default"}const i=$(()=>a.value.nodes.map(p=>({id:p.id,x:p.x,y:p.y,value:p.value,state:r(p.id)}))),l=$(()=>a.value.edges),u=$(()=>Math.max(320,$l*2+a.value.slotCount*kl)),c=$(()=>{const p=a.value.nodes.reduce((m,b)=>Math.max(m,b.depth),0);return Math.max(200,El*2+p*Sl)}),d=$(()=>s.heap.value.length===0);return(p,m)=>(w(),C("div",Xw,[h("div",Yw,[T(Ww,{"can-edit":f(s).canEdit.value,speed:f(s).speed.value,"is-min-heap":f(s).isMinHeap.value,onInsert:m[0]||(m[0]=b=>f(s).insert(b)),onExtract:m[1]||(m[1]=b=>f(s).extractRoot()),onToggleMode:m[2]||(m[2]=b=>f(s).toggleMode()),onSeed:m[3]||(m[3]=b=>f(s).seed(b)),onReset:m[4]||(m[4]=b=>f(s).reset()),"onUpdate:speed":m[5]||(m[5]=b=>f(s).speed.value=b)},null,8,["can-edit","speed","is-min-heap"])]),h("div",Jw,[T(ye,{title:"Stats"},{header:D(()=>[T(Sn,{status:f(s).status.value},null,8,["status"])]),default:D(()=>[h("div",Qw,[T(Nt,{label:"Comparisons",value:String(f(s).stats.comparisons)},null,8,["value"]),T(Nt,{label:"Swaps",value:String(f(s).stats.swaps)},null,8,["value"]),T(Nt,{label:"Steps",value:String(f(s).stats.steps)},null,8,["value"])]),f(s).lastExtracted.value!==null?(w(),C("p",Zw,[m[6]||(m[6]=O(" Last extracted: ",-1)),h("span",ex,M(f(s).lastExtracted.value),1)])):re("",!0)]),_:1}),T(ye,{class:"flex min-h-[280px] flex-1 items-center justify-center"},{default:D(()=>[d.value?(w(),C("p",tx," The heap is empty — insert a value to get started. ")):(w(),W(Vc,{key:1,nodes:i.value,edges:l.value,"view-box-width":u.value,"view-box-height":c.value,class:"max-h-[55vh]"},null,8,["nodes","edges","view-box-width","view-box-height"]))]),_:1}),T(ye,{title:"Backing Array"},{default:D(()=>[d.value?(w(),C("div",nx,"Empty.")):(w(),C("div",sx,[(w(!0),C(te,null,ce(f(s).heap.value,(b,g)=>(w(),C("div",{key:g,class:fe(["flex w-12 flex-col items-center overflow-hidden rounded-lg border transition-colors",[e[r(g)],n[r(g)]]])},[h("div",ox,M(g),1),h("div",ax,M(b),1)],2))),128))]))]),_:1})])]))}}),ix=10;function lx(){const t=B({nodes:[],edges:[],adjacency:new Map}),e=B("bfs"),n=B(null),s=B(60),o=B(ze()),a=Pe({visited:[],frontier:[],current:null}),r=Pe({visitedCount:0,totalNodes:0}),i=$(()=>aa[e.value]),l=$(()=>{const y=new Map,v=new Set(a.visited),x=new Set(a.frontier);for(const S of t.value.nodes)S.id===a.current?y.set(S.id,"current"):v.has(S.id)?y.set(S.id,"visited"):x.has(S.id)&&y.set(S.id,"frontier");return y}),u=$(()=>{const y=new Map,v=new Set(a.visited);for(const x of t.value.edges)v.has(x.from)&&v.has(x.to)&&y.set(x.id,"visited");return y});function c(){a.visited=[],a.frontier=[],a.current=null}function d(){r.visitedCount=0,r.totalNodes=t.value.nodes.length}const p=bn({speed:s,createGenerator:()=>n.value===null?null:(c(),d(),i.value.generator(t.value.adjacency,n.value)),applyStep:y=>{a.visited=y.visited,a.frontier=y.frontier,a.current=y.current,r.visitedCount=y.visited.length},clearStep:()=>{c(),d()}});function m(y=!1){var x;t.value=Sc(ix,it(o.value)),y&&n.value!==null&&t.value.adjacency.has(n.value)||(n.value=((x=t.value.nodes[0])==null?void 0:x.id)??null),p.reset()}function b(y){p.canEdit.value&&t.value.adjacency.has(y)&&(n.value=y)}const{hydrated:g}=jt(Jv({algoKey:e,speed:s,seed:o,startId:n}));return m(g.has("start")),{graph:t,algoKey:e,startId:n,speed:s,seed:o,highlights:a,nodeTone:l,edgeTone:u,stats:r,currentAlgo:i,status:p.status,isRunning:p.isRunning,isPaused:p.isPaused,isDone:p.isDone,canEdit:p.canEdit,delayMs:p.delayMs,elapsedMs:p.elapsedMs,stepCount:p.stepCount,cursor:p.cursor,bufferedCount:p.bufferedCount,fullyBuffered:p.fullyBuffered,current:p.current,canStepBack:p.canStepBack,canStepForward:p.canStepForward,generate:m,setStart:b,run:p.run,pause:p.pause,reset:p.reset,stepForward:p.stepForward,stepBack:p.stepBack,seek:p.seek,skipToEnd:p.skipToEnd}}const ux={class:"mt-5 grid grid-cols-2 gap-2"},cx=Z({__name:"GraphControls",props:{speed:{},status:{},canEdit:{type:Boolean},isRunning:{type:Boolean},isPaused:{type:Boolean}},emits:["update:speed","generate","run","pause","reset"],setup(t,{emit:e}){const n=e;return(s,o)=>(w(),W(ye,{title:"Controls"},{default:D(()=>[T(He,{label:"Speed","model-value":t.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":o[0]||(o[0]=a=>n("update:speed",a))},null,8,["model-value"]),h("div",ux,[t.isRunning?(w(),W(ee,{key:1,variant:"warning",class:"col-span-2",onClick:o[2]||(o[2]=a=>n("pause"))},{default:D(()=>[...o[6]||(o[6]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M6 4h4v16H6zM14 4h4v16h-4z"})],-1),O(" Pause ",-1)])]),_:1})):(w(),W(ee,{key:0,variant:"primary",class:"col-span-2",onClick:o[1]||(o[1]=a=>n("run"))},{default:D(()=>[o[5]||(o[5]=h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M8 5v14l11-7z"})],-1)),O(" "+M(t.isPaused?"Resume":"Run"),1)]),_:1})),T(ee,{variant:"neutral",onClick:o[3]||(o[3]=a=>n("reset"))},{default:D(()=>[...o[7]||(o[7]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8"}),h("path",{d:"M3 3v5h5"})],-1),O(" Reset ",-1)])]),_:1}),T(ee,{variant:"neutral",disabled:!t.canEdit,onClick:o[4]||(o[4]=a=>n("generate"))},{default:D(()=>[...o[8]||(o[8]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16"})],-1),O(" New Graph ",-1)])]),_:1},8,["disabled"])]),o[9]||(o[9]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Click a node in the diagram to set the start point. ",-1))]),_:1}))}}),mo={idle:"idle",frontier:"probe",current:"active",visited:"settled"},dx={idle:vt.idle,frontier:vt.probe,current:vt.active,visited:vt.settled,considering:vt.probe,accepted:vt.settled,rejected:vt.rejected},px={idle:wt.idle,frontier:wt.probe,current:wt.active,visited:wt.settled,considering:wt.probe,accepted:wt.settled,rejected:wt.rejected},fx=kn([{tone:mo.idle,label:"Unvisited"},{tone:mo.frontier,label:"Frontier"},{tone:mo.current,label:"Current"},{tone:mo.visited,label:"Visited"}]),hx={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},mx={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},gx={class:"flex min-h-[320px] flex-1 items-center justify-center rounded-xl bg-surface-alt p-3"},vx={viewBox:"0 0 400 400",class:"h-full max-h-[480px] w-full max-w-[480px]"},bx=["x1","y1","x2","y2","stroke-width"],yx=["x","y"],wx=["x","y"],xx=["onClick"],kx=["cx","cy","stroke-width"],Sx=["x","y"],$x=["x","y"],Ex={class:"mt-3 text-center text-xs text-ink-faint"},Uc=Z({__name:"GraphCanvas",props:{nodes:{},edges:{},nodeTone:{default:()=>new Map},edgeTone:{default:()=>new Map},nodeBadge:{default:()=>new Map},showWeights:{type:Boolean,default:!1},legend:{default:()=>fx},title:{default:"Graph"},hint:{default:"Click a node to set the traversal start point."},startId:{default:null},canEdit:{type:Boolean,default:!1}},emits:["set-start"],setup(t,{emit:e}){const n=t,s=e,o=$(()=>new Map(n.nodes.map(c=>[c.id,c]))),a=$(()=>{const c=new Map;for(const d of n.edges){const p=o.value.get(d.from),m=o.value.get(d.to);p&&m&&c.set(d.id,{x:(p.x+m.x)/2,y:(p.y+m.y)/2})}return c});function r(c){return dx[n.nodeTone.get(c)??"idle"]}function i(c){return px[n.edgeTone.get(c.id)??"idle"]}function l(c){return n.edgeTone.get(c.id)==="accepted"?3:2}function u(c){n.canEdit&&s("set-start",c)}return(c,d)=>(w(),W(ye,{class:"flex h-full flex-col"},{default:D(()=>[h("div",hx,[h("h2",mx,M(t.title),1),T(Dn,{items:t.legend},null,8,["items"])]),h("div",gx,[(w(),C("svg",vx,[(w(!0),C(te,null,ce(t.edges,p=>{var m,b,g,y;return w(),C("line",{key:p.id,x1:(m=o.value.get(p.from))==null?void 0:m.x,y1:(b=o.value.get(p.from))==null?void 0:b.y,x2:(g=o.value.get(p.to))==null?void 0:g.x,y2:(y=o.value.get(p.to))==null?void 0:y.y,"stroke-width":l(p),class:fe(i(p))},null,10,bx)}),128)),t.showWeights?(w(!0),C(te,{key:0},ce(t.edges,p=>(w(),C("g",{key:`w-${p.id}`},[p.weight!==void 0&&a.value.get(p.id)?(w(),C(te,{key:0},[h("rect",{x:a.value.get(p.id).x-10,y:a.value.get(p.id).y-7,width:"20",height:"14",rx:"3",class:"fill-surface-alt"},null,8,yx),h("text",{x:a.value.get(p.id).x,y:a.value.get(p.id).y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-muted text-[9px] font-semibold"},M(p.weight),9,wx)],64)):re("",!0)]))),128)):re("",!0),(w(!0),C(te,null,ce(t.nodes,p=>(w(),C("g",{key:p.id,class:"cursor-pointer",onClick:m=>u(p.id)},[h("circle",{cx:p.x,cy:p.y,r:"16","stroke-width":p.id===t.startId?3:0,class:fe(["transition-colors duration-150 ease-out",[r(p.id),p.id===t.startId?"stroke-accent":"stroke-transparent"]])},null,10,kx),h("text",{x:p.x,y:p.y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-inverse text-[10px] font-semibold"},M(p.label),9,Sx),t.nodeBadge.get(p.id)!==void 0?(w(),C("text",{key:0,x:p.x,y:p.y+27,"text-anchor":"middle",class:"pointer-events-none select-none fill-ink-faint text-[9px] font-medium"},M(t.nodeBadge.get(p.id)),9,$x)):re("",!0)],8,xx))),128))]))]),h("p",Ex,M(t.hint),1)]),_:1}))}}),Cx={class:"grid grid-cols-3 gap-2"},Ax=Z({__name:"GraphStats",props:{visitedCount:{},totalNodes:{},steps:{},elapsedMs:{},status:{}},setup(t){const e=t,n=$(()=>`${(e.elapsedMs/1e3).toFixed(2)}s`),s=$(()=>[{label:"Visited",value:`${e.visitedCount} / ${e.totalNodes}`},{label:"Steps",value:e.steps.toLocaleString()},{label:"Elapsed",value:n.value}]);return(o,a)=>(w(),W(ye,{title:"Stats"},{header:D(()=>[T(Sn,{status:t.status},null,8,["status"])]),default:D(()=>[h("div",Cx,[(w(!0),C(te,null,ce(s.value,r=>(w(),W(Nt,{key:r.label,label:r.label,value:r.value},null,8,["label","value"]))),128))])]),_:1}))}}),Tx={class:"grid gap-4 lg:grid-cols-[minmax(0,340px)_1fr]"},Ox={class:"flex flex-col gap-4"},_x={class:"flex flex-col gap-4"},Mx=Z({__name:"GraphView",setup(t){const e=lx();return Te(e.algoKey,()=>{e.isDone.value&&e.reset()}),(n,s)=>(w(),C("div",Tx,[h("div",Ox,[T(Rn,{modelValue:f(e).algoKey.value,"onUpdate:modelValue":s[0]||(s[0]=o=>f(e).algoKey.value=o),algorithms:f(aa),title:"Traversal Algorithm",disabled:!f(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),T(cx,{speed:f(e).speed.value,"onUpdate:speed":s[1]||(s[1]=o=>f(e).speed.value=o),status:f(e).status.value,"can-edit":f(e).canEdit.value,"is-running":f(e).isRunning.value,"is-paused":f(e).isPaused.value,onGenerate:s[2]||(s[2]=o=>f(e).generate()),onRun:s[3]||(s[3]=o=>f(e).run()),onPause:s[4]||(s[4]=o=>f(e).pause()),onReset:s[5]||(s[5]=o=>f(e).reset())},null,8,["speed","status","can-edit","is-running","is-paused"]),T(xn,{cursor:f(e).cursor.value,"buffered-count":f(e).bufferedCount.value,"fully-buffered":f(e).fullyBuffered.value,"can-step-back":f(e).canStepBack.value,"can-step-forward":f(e).canStepForward.value,onSeek:s[6]||(s[6]=o=>f(e).seek(o)),onStepBack:s[7]||(s[7]=o=>f(e).stepBack()),onStepForward:s[8]||(s[8]=o=>f(e).stepForward()),onSkipToEnd:s[9]||(s[9]=o=>f(e).skipToEnd())},null,8,["cursor","buffered-count","fully-buffered","can-step-back","can-step-forward"])]),h("div",_x,[T(Ax,{"visited-count":f(e).stats.visitedCount,"total-nodes":f(e).stats.totalNodes,steps:f(e).stepCount.value,"elapsed-ms":f(e).elapsedMs.value,status:f(e).status.value},null,8,["visited-count","total-nodes","steps","elapsed-ms","status"]),T(Uc,{class:"flex-1",nodes:f(e).graph.value.nodes,edges:f(e).graph.value.edges,"node-tone":f(e).nodeTone.value,"edge-tone":f(e).edgeTone.value,"start-id":f(e).startId.value,"can-edit":f(e).canEdit.value,onSetStart:s[10]||(s[10]=o=>f(e).setStart(o))},null,8,["nodes","edges","node-tone","edge-tone","start-id","can-edit"])])]))}}),Rx=`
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
`,jx="<\/script>",Ix=`<!doctype html>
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
${jx}
</body>
</html>`;function Os(t){return typeof t=="number"&&Number.isFinite(t)}function Da(t,e,n){if(t===void 0)return[];if(!Array.isArray(t))return`${n} must be an array of indices`;if(t.length>Ws)return`${n} has too many entries`;const s=[];for(const o of t){if(!Os(o)||!Number.isInteger(o))return`${n} must contain whole numbers`;if(o<0||o>=e)return`${n} contains index ${o}, outside the array (0..${e-1})`;s.push(o)}return s}function Dx(t){if(t===null||typeof t!="object")return{ok:!1,reason:"step is not an object"};const e=t;if(!Array.isArray(e.array))return{ok:!1,reason:"step.array must be an array"};if(e.array.length>Ws)return{ok:!1,reason:`step.array has ${e.array.length} entries, over the ${Ws} limit`};const n=[];for(const i of e.array){if(!Os(i))return{ok:!1,reason:"step.array must contain finite numbers"};n.push(i)}const s=Da(e.comparing,n.length,"step.comparing");if(typeof s=="string")return{ok:!1,reason:s};const o=Da(e.swapping,n.length,"step.swapping");if(typeof o=="string")return{ok:!1,reason:o};const a=Da(e.sorted,n.length,"step.sorted");if(typeof a=="string")return{ok:!1,reason:a};if(e.comparisons!==void 0&&!Os(e.comparisons))return{ok:!1,reason:"step.comparisons must be a number"};if(e.swaps!==void 0&&!Os(e.swaps))return{ok:!1,reason:"step.swaps must be a number"};const r={array:n,comparing:s,swapping:o,sorted:a,comparisons:Math.max(0,Math.floor(e.comparisons??0)),swaps:Math.max(0,Math.floor(e.swaps??0)),done:e.done===!0};return Os(e.line)&&e.line>=0&&(r.line=Math.floor(e.line)),{ok:!0,step:r}}class zc extends Error{constructor(e){super(e),this.name="SandboxError"}}function*Lx(t){for(const e of t)yield e}function Px(t){const e=t.maxSteps??Ur,n=t.maxMs??Hv,s=t.silenceMs??Uv,o=[];let a=0,r=null;const i=Date.now();let l=null,u=null,c=!1,d,p;const m=new Promise((S,E)=>{d=S,p=E});function b(){var S;if(u!==null&&(clearTimeout(u),u=null),window.removeEventListener("message",x),l){try{(S=l.contentWindow)==null||S.postMessage({type:"sandbox:kill"},"*")}catch{}l.remove(),l=null}}function g(S){c||(c=!0,b(),d({steps:o,reason:S,rejected:a,firstRejectReason:r,elapsedMs:Date.now()-i}))}function y(S){c||(c=!0,b(),p(new zc(S)))}function v(){u!==null&&clearTimeout(u),u=setTimeout(()=>g("watchdog"),s)}function x(S){if(!l||S.source!==l.contentWindow)return;const E=S.data;if(!(!E||typeof E!="object"||typeof E.type!="string"))switch(v(),E.type){case"sandbox:steps":{if(!Array.isArray(E.steps))return;for(const R of E.steps){const j=Dx(R);if(!j.ok){a+=1,r===null&&(r=j.reason);continue}o.push(j.step)}return}case"sandbox:done":g(E.reason);return;case"sandbox:error":y(E.message||"The sandbox reported an unknown error.");return;default:return}}return window.addEventListener("message",x),l=document.createElement("iframe"),l.setAttribute("sandbox","allow-scripts"),l.setAttribute("aria-hidden","true"),l.setAttribute("title","Algorithm sandbox runner"),l.style.cssText="position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none;left:-9999px;",l.srcdoc=Ix,l.addEventListener("load",()=>{var S;c||!l||(S=l.contentWindow)==null||S.postMessage({type:"sandbox:run",workerSource:Rx,code:t.code,input:Array.from(t.input,Number),maxSteps:e,maxMs:n,batchSize:zv,arrayCap:Ws},"*")}),document.body.appendChild(l),v(),{result:m,cancel:()=>g("cancelled")}}function Nx(t){switch(t.reason){case"watchdog":return"Force-stopped: the snippet stopped responding without yielding anything — that is what a loop with no yield inside it looks like. The worker was terminated; this page was never blocked.";case"step-budget":case"time-budget":return"Stopped at the budget before the snippet yielded a single snapshot.";case"cancelled":return"Cancelled before the snippet yielded anything.";default:return t.rejected>0?`Every snapshot was rejected. First problem: ${t.firstRejectReason}`:"The snippet ran but never yielded a snapshot. Use `yield` to draw a frame."}}function Bx(){const t=B(dr),e=B(Dc),n=B(Lc),s=B(ze()),o=B("idle"),a=B(null),r=B(null),i=Er([]);let l=null;const u=B([]),c=B([]),d=Pe({comparing:[],swapping:[],sorted:[]}),p=Pe({comparisons:0,swaps:0}),m=B(1);function b(){d.comparing=[],d.swapping=[],d.sorted=[]}function g(){p.comparisons=0,p.swaps=0}function y(){const q=it(s.value);u.value=Array.from({length:e.value},()=>q.int(1,99)),c.value=[...u.value],v()}function v(){let q=1;for(const ae of u.value)ae>q&&(q=ae);for(const ae of i.value)for(const N of ae.array)N>q&&(q=N);m.value=q}const x=bn({speed:n,createGenerator:()=>i.value.length===0?null:(c.value=[...u.value],b(),g(),Lx(i.value)),applyStep:q=>{c.value=q.array,d.comparing=q.comparing,d.swapping=q.swapping,d.sorted=q.sorted,p.comparisons=q.comparisons,p.swaps=q.swaps},clearStep:()=>{c.value=[...u.value],b(),g()}});function S(){i.value=[],x.reset(),v()}function E(){z(),y(),S(),o.value="idle",a.value=null,r.value=null}function R(){s.value=ze(),E()}async function j(){z(),a.value=null,r.value=null,o.value="executing",i.value=[],x.reset();const q=Px({code:t.value,input:u.value});l=q;try{const ae=await q.result;if(l!==q)return;if(i.value=ae.steps,r.value=ae,v(),ae.steps.length===0){o.value="error",a.value=Nx(ae);return}o.value="ready",x.run()}catch(ae){if(l!==q)return;o.value="error",a.value=ae instanceof zc?ae.message:"The sandbox failed to start."}finally{l===q&&(l=null)}}function z(){l&&(l.cancel(),l=null)}function P(){t.value=dr}const{hydrated:L}=jt(Qv({source:t,size:e,speed:n,seed:s})),I=L.has("src");y();const ve=$(()=>r.value!==null&&r.value.reason!=="complete"&&i.value.length>0),Ae=$(()=>{const q=r.value;if(!q)return null;switch(q.reason){case"complete":return null;case"step-budget":return`Stopped at the ${Ur.toLocaleString()}-step budget — the snippet never finished.`;case"time-budget":return"Stopped at the time budget — the snippet was still running.";case"watchdog":return"Force-stopped: the sandbox went silent, which is what a loop that never yields looks like.";case"cancelled":return"Cancelled.";default:return null}});return{source:t,size:e,speed:n,seed:s,phase:o,error:a,lastRun:r,truncated:ve,stopLabel:Ae,stepsCollected:$(()=>i.value.length),fromSharedLink:I,array:c,baseArray:u,highlights:d,stats:p,maxValue:m,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,canStepBack:x.canStepBack,canStepForward:x.canStepForward,activeLine:$(()=>{var q;return((q=x.current.value)==null?void 0:q.line)??null}),execute:j,cancel:z,regenerate:E,randomizeSeed:R,resetSource:P,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}function ws(){const t=Yu();return $(()=>t.meta.embed===!0)}const Fx={class:"relative flex max-h-[420px] min-h-[260px] overflow-hidden rounded-xl bg-surface-alt font-mono text-xs"},Vx={"aria-hidden":"true",class:"select-none overflow-hidden border-r border-line bg-surface-alt py-3 text-right",style:{minWidth:"2.75rem"}},Hx=["value","disabled"],Ux=Z({__name:"CodeEditor",props:{modelValue:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(t,{emit:e}){const n=t,s=e,o=B(null),a=$(()=>{const d=n.modelValue.split(`
`).length;return Array.from({length:d},(p,m)=>m+1)}),r=B(0);function i(d){r.value=d.target.scrollTop}const l=B(!1);function u(d){if(d.key==="Escape"){l.value=!0;return}if(d.key!=="Tab"||l.value)return;d.preventDefault();const p=o.value;if(!p)return;const{selectionStart:m,selectionEnd:b,value:g}=p,y=`${g.slice(0,m)}  ${g.slice(b)}`;s("update:modelValue",y),requestAnimationFrame(()=>{p.selectionStart=p.selectionEnd=m+2})}function c(d){l.value=!1,s("update:modelValue",d.target.value)}return(d,p)=>(w(),W(ye,{title:"Your algorithm"},{header:D(()=>[...p[0]||(p[0]=[h("span",{class:"text-[11px] text-ink-faint"}," Tab indents · Esc then Tab to leave ",-1)])]),default:D(()=>[h("div",Fx,[h("div",Vx,[h("div",{style:Tt({transform:`translateY(${-r.value}px)`})},[(w(!0),C(te,null,ce(a.value,m=>(w(),C("div",{key:m,class:"px-2 leading-5 text-ink-faint"},M(m),1))),128))],4)]),h("textarea",{ref_key:"textarea",ref:o,value:t.modelValue,disabled:t.disabled,spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off","aria-label":"Algorithm source code",class:"flex-1 resize-none bg-transparent p-3 leading-5 text-ink outline-none disabled:opacity-60",onInput:c,onKeydown:u,onScroll:i},null,40,Hx)])]),_:1}))}}),zx=["open"],qx={class:"flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden"},Kx={class:"min-w-0"},Gx={class:"block text-xs font-semibold uppercase tracking-wider text-ink-faint"},Wx={key:0,class:"mt-1 block text-sm text-ink-muted"},Xx={class:"mt-4 border-t border-line pt-4 text-sm"},to=Z({__name:"AvExplainer",props:{title:{},summary:{default:""},startOpen:{type:Boolean,default:!1}},setup(t){return(e,n)=>(w(),C("details",{class:"av-card group p-4 sm:p-5",open:t.startOpen},[h("summary",qx,[h("span",Kx,[h("span",Gx,M(t.title),1),t.summary?(w(),C("span",Wx,M(t.summary),1)):re("",!0)]),n[0]||(n[0]=h("span",{class:"shrink-0 text-ink-faint transition-transform group-open:rotate-180","aria-hidden":"true"}," ▾ ",-1))]),h("div",Xx,[Co(e.$slots,"default")])],8,zx))}}),Yx={class:"mb-4 overflow-x-auto"},Jx={class:"w-full border-collapse text-left text-xs"},Qx={class:"py-1.5 pr-3 font-mono font-semibold text-ink"},Zx={class:"py-1.5 pr-3 font-mono text-ink-faint"},e1={class:"py-1.5 text-ink-muted"},t1={class:"mb-4 list-disc space-y-1.5 pl-5 text-ink-muted"},n1=Z({__name:"SandboxGuide",setup(t){const e=[{name:"array",type:"number[]",note:"Required. The values as they stand right now."},{name:"comparing",type:"number[]",note:"Indices to mark as being compared. Defaults to none."},{name:"swapping",type:"number[]",note:"Indices to mark as swapping."},{name:"sorted",type:"number[]",note:"Indices to mark as sorted — settled for good."},{name:"comparisons",type:"number",note:"Shown in Stats. Your own running count."},{name:"swaps",type:"number",note:"Shown in Stats."},{name:"done",type:"boolean",note:"true on the final snapshot only. Ends the run."}];return(n,s)=>(w(),W(to,{title:"How this works",summary:"Write a generator, yield a snapshot per frame. Read this first — the shape is strict.","start-open":""},{default:D(()=>[s[4]||(s[4]=h("p",{class:"mb-3 text-ink-muted"},[O(" Your code runs in a sandboxed frame on its own thread, and everything it "),h("code",{class:"font-mono text-xs"},"yield"),O("s is drawn on the chart to the right. It is the same contract every built-in algorithm here uses, so anything you write plays back with the same scrubber, speed control and step history. ")],-1)),s[5]||(s[5]=h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Required shape ",-1)),s[6]||(s[6]=h("pre",{class:"mb-4 overflow-x-auto rounded-xl bg-surface-alt p-3 font-mono text-[11px] leading-5 text-ink"},[h("code",null,`// name and function* are both required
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
}`)],-1)),s[7]||(s[7]=h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Snapshot fields ",-1)),h("div",Yx,[h("table",Jx,[h("tbody",null,[(w(),C(te,null,ce(e,o=>h("tr",{key:o.name,class:"border-b border-line last:border-0"},[h("td",Qx,M(o.name),1),h("td",Zx,M(o.type),1),h("td",e1,M(o.note),1)])),64))])])]),s[8]||(s[8]=h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Rules worth knowing ",-1)),h("ul",t1,[s[0]||(s[0]=h("li",null,[h("b",null,"JavaScript only."),O(" The runner evaluates JS — other languages and WebAssembly are not supported. ")],-1)),s[1]||(s[1]=h("li",null,[O(" Highlight indices must be whole numbers "),h("b",null,"inside"),O(" the array. An out-of-range index is rejected rather than clamped, because a clamped index quietly highlights the wrong bar. ")],-1)),s[2]||(s[2]=h("li",null," A rejected snapshot is skipped and reported in the Sandbox panel with the reason — the run keeps going. ",-1)),s[3]||(s[3]=h("li",null,[O(" Helper functions are fine. Only "),h("code",{class:"font-mono text-xs"},"run"),O(" is special. ")],-1)),h("li",null," Limits: "+M(f(Ur).toLocaleString())+" snapshots per run, arrays up to "+M(f(Ws))+" entries (the size slider stops at "+M(f(zr))+"). ",1)]),s[9]||(s[9]=h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why it is safe to run a link someone sent you ",-1)),s[10]||(s[10]=h("p",{class:"mb-2 text-ink-muted"}," Code executes inside an isolated frame with no access to this page — not its DOM, its storage, or its cookies — and on a separate thread, so even an infinite loop cannot freeze the tab. A run that stops responding is terminated automatically. ",-1)),s[11]||(s[11]=h("p",{class:"text-ink-faint"},[O(" One honest limitation: isolation stops shared code touching "),h("em",null,"this app"),O(", but it can still make network requests, the same as any script on any page you open. Treat a shared snippet the way you would treat any link. ")],-1))]),_:1}))}}),s1={class:"flex flex-col gap-3"},o1={class:"grid grid-cols-2 gap-2"},a1={class:"grid grid-cols-2 gap-2"},r1=Z({__name:"SandboxControls",props:_n({status:{},executing:{type:Boolean},canEdit:{type:Boolean},isRunning:{type:Boolean},isPaused:{type:Boolean},hasTape:{type:Boolean},seed:{}},{size:{required:!0},sizeModifiers:{},speed:{required:!0},speedModifiers:{}}),emits:_n(["execute","cancel","run","pause","reset","randomize","reset-source","update:seed"],["update:size","update:speed"]),setup(t,{emit:e}){const n=Mn(t,"size"),s=Mn(t,"speed"),o=e;function a(r){const i=Number(r);Number.isInteger(i)&&o("update:seed",i)}return(r,i)=>(w(),W(ye,{title:"Run"},{default:D(()=>[h("div",s1,[h("div",o1,[T(ee,{variant:"primary",class:"col-span-2",disabled:t.executing,onClick:i[0]||(i[0]=l=>o("execute"))},{default:D(()=>[O(M(t.executing?"Running in sandbox…":"▶ Run in sandbox"),1)]),_:1},8,["disabled"]),t.executing?(w(),W(ee,{key:0,variant:"danger",class:"col-span-2",onClick:i[1]||(i[1]=l=>o("cancel"))},{default:D(()=>[...i[9]||(i[9]=[O(" Stop ",-1)])]),_:1})):(w(),C(te,{key:1},[t.isRunning?(w(),W(ee,{key:0,variant:"warning",disabled:!t.hasTape,onClick:i[2]||(i[2]=l=>o("pause"))},{default:D(()=>[...i[10]||(i[10]=[O(" ❚❚ Pause ",-1)])]),_:1},8,["disabled"])):(w(),W(ee,{key:1,variant:"neutral",disabled:!t.hasTape,onClick:i[3]||(i[3]=l=>o("run"))},{default:D(()=>[O(M(t.isPaused?"▶ Resume":"▶ Replay"),1)]),_:1},8,["disabled"])),T(ee,{variant:"neutral",disabled:!t.hasTape,onClick:i[4]||(i[4]=l=>o("reset"))},{default:D(()=>[...i[11]||(i[11]=[O("Reset",-1)])]),_:1},8,["disabled"])],64))]),T(He,{modelValue:n.value,"onUpdate:modelValue":i[5]||(i[5]=l=>n.value=l),label:"Input size",min:f(Ic),max:f(zr),disabled:!t.canEdit||t.executing},null,8,["modelValue","min","max","disabled"]),T(He,{modelValue:s.value,"onUpdate:modelValue":i[6]||(i[6]=l=>s.value=l),label:"Speed",min:1,max:100,suffix:"%"},null,8,["modelValue"]),T(Et,{label:"Seed",monospace:"","model-value":String(t.seed),disabled:!t.canEdit||t.executing,"onUpdate:modelValue":a},null,8,["model-value","disabled"]),h("div",a1,[T(ee,{variant:"quiet",disabled:!t.canEdit||t.executing,onClick:i[7]||(i[7]=l=>o("randomize"))},{default:D(()=>[...i[12]||(i[12]=[O(" New seed ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"quiet",disabled:t.executing,onClick:i[8]||(i[8]=l=>o("reset-source"))},{default:D(()=>[...i[13]||(i[13]=[O(" Starter code ",-1)])]),_:1},8,["disabled"])])])]),_:1}))}}),i1={key:0,class:"mb-3 rounded-lg bg-accent-soft px-3 py-2 text-xs text-accent"},l1={key:1,class:"text-sm text-danger"},u1={key:0,class:"mb-2 text-sm text-warn"},c1={key:1,class:"nums text-sm text-ink-muted"},d1={key:0},p1={key:2,class:"text-sm text-ink-muted"},f1={key:3,class:"nums mt-2 text-xs text-warn"},h1=Z({__name:"SandboxStatus",props:{phase:{},error:{},stopLabel:{},stepsCollected:{},rejected:{},firstRejectReason:{},elapsedMs:{},fromSharedLink:{type:Boolean}},setup(t){const e=t,n=$(()=>e.phase==="error"?"error":e.stopLabel||e.rejected>0?"warn":e.phase==="ready"?"ok":"idle"),s=$(()=>({idle:"bg-surface-alt text-ink-muted",ok:"bg-ok-soft text-ok-ink",warn:"bg-warn-soft text-warn-ink",error:"bg-danger-soft text-danger-ink"})[n.value]);return(o,a)=>(w(),W(ye,{title:"Sandbox"},{header:D(()=>[h("span",{class:fe(["rounded-full px-2.5 py-0.5 text-xs font-semibold",s.value])},M(t.phase==="executing"?"Executing":t.phase==="ready"?"Isolated · OK":t.phase==="error"?"Failed":"Idle"),3)]),default:D(()=>[t.fromSharedLink?(w(),C("p",i1," This code came from a shared link. It runs in an isolated frame with no access to this page, but it is not code you wrote. ")):re("",!0),t.error?(w(),C("p",l1,M(t.error),1)):(w(),C(te,{key:2},[t.stopLabel?(w(),C("p",u1,M(t.stopLabel),1)):re("",!0),t.phase==="ready"?(w(),C("p",c1,[O(" Collected "+M(t.stepsCollected.toLocaleString())+" snapshots",1),t.elapsedMs!==null?(w(),C("span",d1," in "+M((t.elapsedMs/1e3).toFixed(2))+"s",1)):re("",!0),a[0]||(a[0]=O(". ",-1))])):t.phase==="idle"?(w(),C("p",p1," Your code runs in a sandboxed frame on its own thread. It can draw bars; it cannot reach this page. ")):re("",!0),t.rejected>0?(w(),C("p",f1,M(t.rejected.toLocaleString())+" snapshot"+M(t.rejected===1?"":"s")+" rejected before rendering — "+M(t.firstRejectReason),1)):re("",!0)],64))]),_:1}))}}),m1={class:"grid gap-4 lg:grid-cols-[minmax(0,420px)_1fr]"},g1={class:"flex flex-col gap-4"},v1={class:"flex flex-col gap-4"},b1=Z({__name:"SandboxView",setup(t){const e=Bx(),n=ws();Te([e.size,e.seed],()=>{e.phase.value!=="executing"&&e.regenerate()}),Or(()=>{e.fromSharedLink&&e.execute()});const s=$(()=>{var r;return((r=e.lastRun.value)==null?void 0:r.elapsedMs)??null}),o=$(()=>{var r;return((r=e.lastRun.value)==null?void 0:r.rejected)??0}),a=$(()=>{var r;return((r=e.lastRun.value)==null?void 0:r.firstRejectReason)??null});return(r,i)=>(w(),C("div",m1,[h("div",g1,[f(n)?re("",!0):(w(),W(n1,{key:0})),T(Ux,{modelValue:f(e).source.value,"onUpdate:modelValue":i[0]||(i[0]=l=>f(e).source.value=l),disabled:f(e).phase.value==="executing"},null,8,["modelValue","disabled"]),T(r1,{size:f(e).size.value,"onUpdate:size":i[1]||(i[1]=l=>f(e).size.value=l),speed:f(e).speed.value,"onUpdate:speed":i[2]||(i[2]=l=>f(e).speed.value=l),status:f(e).status.value,executing:f(e).phase.value==="executing","can-edit":f(e).canEdit.value,"is-running":f(e).isRunning.value,"is-paused":f(e).isPaused.value,"has-tape":f(e).stepsCollected.value>0,seed:f(e).seed.value,onExecute:i[3]||(i[3]=l=>f(e).execute()),onCancel:i[4]||(i[4]=l=>f(e).cancel()),onRun:i[5]||(i[5]=l=>f(e).run()),onPause:i[6]||(i[6]=l=>f(e).pause()),onReset:i[7]||(i[7]=l=>f(e).reset()),onRandomize:i[8]||(i[8]=l=>f(e).randomizeSeed()),onResetSource:i[9]||(i[9]=l=>f(e).resetSource()),"onUpdate:seed":i[10]||(i[10]=l=>f(e).seed.value=l)},null,8,["size","speed","status","executing","can-edit","is-running","is-paused","has-tape","seed"]),T(xn,{cursor:f(e).cursor.value,"buffered-count":f(e).bufferedCount.value,"fully-buffered":f(e).fullyBuffered.value,"can-step-back":f(e).canStepBack.value,"can-step-forward":f(e).canStepForward.value,onSeek:i[11]||(i[11]=l=>f(e).seek(l)),onStepBack:i[12]||(i[12]=l=>f(e).stepBack()),onStepForward:i[13]||(i[13]=l=>f(e).stepForward()),onSkipToEnd:i[14]||(i[14]=l=>f(e).skipToEnd())},null,8,["cursor","buffered-count","fully-buffered","can-step-back","can-step-forward"])]),h("div",v1,[T(h1,{phase:f(e).phase.value,error:f(e).error.value,"stop-label":f(e).stopLabel.value,"steps-collected":f(e).stepsCollected.value,rejected:o.value,"first-reject-reason":a.value,"elapsed-ms":s.value,"from-shared-link":f(e).fromSharedLink},null,8,["phase","error","stop-label","steps-collected","rejected","first-reject-reason","elapsed-ms","from-shared-link"]),T(xo,{comparisons:f(e).stats.comparisons,swaps:f(e).stats.swaps,steps:f(e).stepCount.value,"elapsed-ms":f(e).elapsedMs.value,status:f(e).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"]),T(wo,{class:"flex-1",title:"Your algorithm",array:f(e).array.value,comparing:f(e).highlights.comparing,swapping:f(e).highlights.swapping,sorted:f(e).highlights.sorted,"max-value":f(e).maxValue.value},null,8,["array","comparing","swapping","sorted","max-value"])])]))}}),y1=5e3,w1=2e3;function x1(t){let e=t.reduce((s,o)=>s+o,0),n=1;for(const s of t){let o=1;for(let a=1;a<=s;a++)o=o*(e-s+a)/a;if(e-=s,n*=o,!Number.isFinite(n)||n>Number.MAX_SAFE_INTEGER)return 1/0}return Math.round(n)}function k1(t){const e=t.reduce((r,i)=>r+i,0),n=[],s=t.map(()=>0),o=[];function a(){if(o.length===e){n.push([...o]);return}for(let r=0;r<t.length;r++)s[r]>=t[r]||(s[r]+=1,o.push(r),a(),o.pop(),s[r]-=1)}return a(),n}function S1(t,e){const n=[...t],s=t.reduce((a,r)=>a+r,0),o=[];for(let a=0;a<s;a++){const r=[];for(let l=0;l<n.length;l++)for(let u=0;u<n[l];u++)r.push(l);const i=e.pick(r);if(i===void 0)break;n[i]-=1,o.push(i)}return o}function $1(t,e){const n=Hr(t),s=e.threshold??y1,o=e.sampleCount??w1,a=x1(n),r=a<s?k1(n):E1(n,e.seed,o),i=a<s?"exhaustive":"sampled",l=r.map(u=>Pv(t,u));return{mode:i,totalCount:a,checkedCount:l.length,outcomes:l,violatingCount:l.filter(u=>u.violates).length}}function E1(t,e,n){const s=it(e),o=new Set,a=[];for(let r=0;r<n;r++){const i=S1(t,s),l=i.join(",");o.has(l)||(o.add(l),a.push(i))}return a}function C1(){const t=B(fc),e=B(60),n=B(ze()),s=B([]),o=$(()=>Gs[t.value]),a=Er(null);function r(){a.value=$1(o.value,{seed:n.value})}const i=$(()=>{var P;return((P=a.value)==null?void 0:P.outcomes.filter(L=>L.violates))??[]}),l=$(()=>{var P;return((P=a.value)==null?void 0:P.outcomes.filter(L=>!L.violates))??[]}),u=$(()=>{if(!a.value||s.value.length===0)return null;const P=s.value.join(",");return a.value.outcomes.find(L=>L.schedule.join(",")===P)??null}),c=B([]),d=B({}),p=B({}),m=B(null),b=B(!1),g=Pe({executed:0,total:0});function y(){return o.value.createState().threads}function v(){const P=o.value.createState();c.value=P.threads,d.value={...P.shared},p.value={...P.locks},m.value=null,b.value=!1,g.executed=0,g.total=s.value.length}const x=bn({speed:e,createGenerator:()=>s.value.length===0?null:(v(),Rc(o.value,s.value)),applyStep:(P,L)=>{c.value=P.threads,d.value=P.sharedMem,p.value=P.lockOwners,m.value=P.lastAction,b.value=P.violated,g.executed=L+1},clearStep:v});function S(P){var I;if(!cr(o.value,P))return!1;s.value=[...P],x.reset();const L=(I=a.value)==null?void 0:I.outcomes.find(ve=>ve.schedule.join(",")===P.join(","));return L&&L.violates&&(x.stepForward(),x.seek(L.firstViolationIndex)),!0}function E(P=!1){var I;if(r(),g.total=0,P&&s.value.length>0&&cr(o.value,s.value)){S(s.value);return}const L=i.value[0]??((I=a.value)==null?void 0:I.outcomes[0]);L?S(L.schedule):(s.value=[],v())}function R(){n.value=ze()}const{hydrated:j}=jt(Zv({scenarioKey:t,speed:e,seed:n,schedule:s},()=>o.value));E(j.has("sched")),Te(t,()=>{s.value=[],E()}),Te(n,()=>E());const z=$(()=>{const P=a.value;if(!P)return"";const L=P.violatingCount.toLocaleString();if(P.mode==="exhaustive")return`Checked all ${P.checkedCount.toLocaleString()} possible interleavings — ${L} break the invariant.`;const I=Number.isFinite(P.totalCount)?P.totalCount.toLocaleString():"astronomically many";return`Sampled ${P.checkedCount.toLocaleString()} of ${I} possible interleavings — ${L} of those break the invariant.`});return{scenarioKey:t,scenario:o,speed:e,seed:n,schedule:s,search:a,violating:i,clean:l,selected:u,summary:z,threads:c,sharedMem:d,lockOwners:p,lastAction:m,violatedNow:b,stats:g,idleThreads:y,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,canStepBack:x.canStepBack,canStepForward:x.canStepForward,analyse:E,selectSchedule:S,randomizeSeed:R,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}const A1={class:"flex flex-col gap-2"},T1={class:"block"},O1={class:"block font-semibold"},_1={class:"block text-[11px] opacity-80"},M1={class:"mt-3 rounded-lg bg-warn-soft px-3 py-2 text-xs text-warn-ink"},R1={class:"mt-4 grid grid-cols-2 gap-2"},j1={class:"mt-4 flex flex-col gap-3"},I1=Z({__name:"ConcurrencyControls",props:_n({status:{},canEdit:{type:Boolean},isRunning:{type:Boolean},isPaused:{type:Boolean},hasSchedule:{type:Boolean},seed:{}},{scenario:{required:!0},scenarioModifiers:{},speed:{required:!0},speedModifiers:{}}),emits:_n(["run","pause","reset","randomize","update:seed"],["update:scenario","update:speed"]),setup(t,{emit:e}){const n=Mn(t,"scenario"),s=Mn(t,"speed"),o=e,a=Object.entries(Gs);function r(i){const l=Number(i);Number.isInteger(l)&&o("update:seed",l)}return(i,l)=>(w(),W(ye,{title:"Scenario"},{default:D(()=>[h("div",A1,[(w(!0),C(te,null,ce(f(a),([u,c])=>(w(),W(ee,{key:u,variant:"selector",class:"text-left",active:n.value===u,disabled:!t.canEdit,onClick:d=>n.value=u},{default:D(()=>[h("span",T1,[h("span",O1,M(c.name),1),h("span",_1,M(c.description),1)])]),_:2},1032,["active","disabled","onClick"]))),128))]),h("p",M1,M(f(Gs)[n.value].bug),1),h("div",R1,[t.isRunning?(w(),W(ee,{key:0,variant:"warning",onClick:l[0]||(l[0]=u=>o("pause"))},{default:D(()=>[...l[5]||(l[5]=[O("❚❚ Pause",-1)])]),_:1})):(w(),W(ee,{key:1,variant:"primary",disabled:!t.hasSchedule,onClick:l[1]||(l[1]=u=>o("run"))},{default:D(()=>[O(M(t.isPaused?"▶ Resume":"▶ Play"),1)]),_:1},8,["disabled"])),T(ee,{variant:"neutral",disabled:!t.hasSchedule,onClick:l[2]||(l[2]=u=>o("reset"))},{default:D(()=>[...l[6]||(l[6]=[O("Reset",-1)])]),_:1},8,["disabled"])]),h("div",j1,[T(He,{modelValue:s.value,"onUpdate:modelValue":l[3]||(l[3]=u=>s.value=u),label:"Speed",min:1,max:100,suffix:"%"},null,8,["modelValue"]),T(Et,{label:"Seed",monospace:"","model-value":String(t.seed),disabled:!t.canEdit,"onUpdate:modelValue":r},null,8,["model-value","disabled"]),T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:l[4]||(l[4]=u=>o("randomize"))},{default:D(()=>[...l[7]||(l[7]=[O("New seed",-1)])]),_:1},8,["disabled"]),l[8]||(l[8]=h("p",{class:"text-[11px] text-ink-faint"}," The seed only matters once a scenario is too large to check exhaustively — then it picks which interleavings get sampled. ",-1))])]),_:1}))}}),D1=Z({__name:"ConcurrencyGuide",setup(t){return(e,n)=>(w(),W(to,{title:"How to read this",summary:"Same code, different orderings. Some orderings are buggy — this finds which.","start-open":""},{default:D(()=>[...n[0]||(n[0]=[h("p",{class:"mb-3 text-ink-muted"},[O(" Two threads run at the same time, so their instructions can land in many different orders. The code never changes; only the "),h("em",null,"ordering"),O(" does. Most concurrency bugs are orderings that happen to be rare — which is exactly why they survive testing and surface in production. This page enumerates the orderings instead of waiting to get unlucky. ")],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Reading an interleaving ",-1),h("p",{class:"mb-3 text-ink-muted"},[O(" Each chip is one complete ordering, written as letters: "),h("code",{class:"font-mono text-xs"},"A"),O(" means T0 takes its next step, "),h("code",{class:"font-mono text-xs"},"B"),O(" means T1 does. So "),h("code",{class:"font-mono text-xs"},"ABABAB"),O(" is strict alternation, and "),h("code",{class:"font-mono text-xs"},"AAABBB"),O(" is T0 finishing completely before T1 starts. "),h("span",{class:"font-semibold text-danger"},"Chips that break the invariant are marked"),O("; click any chip to load it, and playback jumps straight to the step where it first goes wrong. ")],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," The two scenarios ",-1),h("ul",{class:"mb-4 space-y-2 text-ink-muted"},[h("li",null,[h("b",null,"Racy counter."),O(),h("code",{class:"font-mono text-xs"},"counter = counter + 1"),O(" is three machine steps, not one: read, add, write. If both threads read before either writes, they both compute the same value and one increment vanishes. Only the two orderings where one thread finishes first are safe. ")]),h("li",null,[h("b",null,"Mutex violation."),O(" Checking whether a lock is free and taking it are separate steps, so both threads can see it free and both walk in. Watch for two lanes showing "),h("em",null,"in critical section"),O(" at once — and note the state looks perfectly fine again by the last step, which is why this bug is so hard to catch after the fact. ")])],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," “Checked all” vs “sampled” ",-1),h("p",{class:"mb-2 text-ink-muted"},[O(" The number of orderings explodes as threads and instructions grow — two threads of three steps is 20, but five threads of four is over 300 billion. When the total is small enough, every single ordering is executed and checked, and the panel says "),h("b",null,"checked all N"),O(". When it is not, orderings are sampled instead and the panel says so. Both scenarios here are small enough to check exhaustively, so nothing is being missed. ")],-1),h("p",{class:"text-ink-faint"}," The seed only matters in sampled mode, where it decides which orderings get drawn. Sharing the URL reproduces the exact interleaving you are looking at. ",-1)])]),_:1}))}}),L1={class:"mb-3 text-xs text-ink-muted"},P1={class:"flex max-h-52 flex-wrap gap-1.5 overflow-y-auto",role:"listbox"},N1=["aria-selected","title","onClick"],B1={key:0,class:"nums mt-2 text-xs text-ink-faint"},F1=Z({__name:"ScheduleList",props:{outcomes:{},selected:{},summary:{},limit:{default:240}},emits:["select"],setup(t,{emit:e}){const n=t,s=e,o=$(()=>n.selected.join(",")),a=$(()=>[...n.outcomes].sort((u,c)=>Number(c.violates)-Number(u.violates))),r=$(()=>a.value.slice(0,n.limit)),i=$(()=>Math.max(0,a.value.length-r.value.length));function l(u){return u.map(c=>String.fromCharCode(65+c)).join("")}return(u,c)=>(w(),W(ye,{title:"Interleavings"},{default:D(()=>[h("p",L1,M(t.summary),1),h("div",P1,[(w(!0),C(te,null,ce(r.value,d=>(w(),C("button",{key:d.schedule.join(","),type:"button",role:"option","aria-selected":d.schedule.join(",")===o.value,title:d.violates?"Breaks the invariant":"Invariant holds throughout",class:fe(["rounded-lg border px-2 py-1 font-mono text-[11px] font-semibold transition-colors",[d.violates?"border-danger/40 bg-danger-soft text-danger hover:border-danger":"border-line text-ink-muted hover:border-accent",d.schedule.join(",")===o.value?"outline outline-2 outline-offset-1 outline-accent":""]]),onClick:p=>s("select",d.schedule)},M(l(d.schedule)),11,N1))),128))]),i.value>0?(w(),C("p",B1," + "+M(i.value.toLocaleString())+" more not shown. ",1)):re("",!0),c[0]||(c[0]=h("p",{class:"mt-3 text-[11px] text-ink-faint"}," Each letter is a thread taking one step. A = T0, B = T1. ",-1))]),_:1}))}}),V1={class:"mb-4 text-xs text-ink-faint"},H1={class:"flex flex-col gap-3"},U1={class:"flex items-center gap-2"},z1={class:"font-mono text-xs font-bold text-ink-muted"},q1={class:"flex gap-1.5 overflow-x-auto pb-1"},K1={class:"mt-4 border-t border-line pt-3"},G1={class:"flex flex-wrap gap-2"},W1={key:0,class:"mt-3 font-mono text-xs text-ink-faint"},X1=Z({__name:"ThreadLanes",props:{scenario:{},threads:{},sharedMem:{},lockOwners:{},lastAction:{},violated:{type:Boolean}},setup(t){const e=t,n=$(()=>e.scenario.threads.map((i,l)=>{var c;const u=e.threads[l];return{name:i.name,instructions:i.instructions,pc:(u==null?void 0:u.pc)??0,status:(u==null?void 0:u.status)??"ready",locals:(u==null?void 0:u.locals)??{},activeIndex:((c=e.lastAction)==null?void 0:c.threadId)===l&&u?u.pc-1:-1}})),s=$(()=>Object.entries(e.sharedMem)),o=$(()=>Object.entries(e.lockOwners));function a(i,l){const u=n.value[i];return l===u.activeIndex?u.status==="critical"?`${Ye.blocked} ${xt.blocked} ${Tn.blocked}`:`${Ye.active} ${xt.active} ${Tn.active}`:l<u.pc?`${Ye.settled} ${xt.settled} ${Tn.settled}`:`${Ye.idle} ${Tn.idle}`}const r={ready:"bg-surface-alt text-ink-muted",critical:"bg-danger-soft text-danger-ink",done:"bg-ok-soft text-ok-ink"};return(i,l)=>(w(),W(ye,{class:"flex h-full flex-col",title:"Threads"},{header:D(()=>[h("span",{class:fe(["rounded-full px-2.5 py-0.5 text-xs font-semibold",t.violated?"bg-danger-soft text-danger-ink":"bg-ok-soft text-ok-ink"])},M(t.violated?"✕ invariant broken":"✓ invariant holds"),3)]),default:D(()=>[h("p",V1,M(t.scenario.invariant.label),1),h("div",H1,[(w(!0),C(te,null,ce(n.value,(u,c)=>(w(),C("div",{key:u.name,class:"flex flex-col gap-1.5"},[h("div",U1,[h("span",z1,M(u.name),1),h("span",{class:fe(["rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",r[u.status]])},M(u.status==="critical"?"in critical section":u.status),3),(w(!0),C(te,null,ce(u.locals,(d,p)=>(w(),C("span",{key:p,class:"font-mono text-[11px] text-ink-faint"},M(p)+"="+M(d),1))),128))]),h("div",q1,[(w(!0),C(te,null,ce(u.instructions,(d,p)=>(w(),C("span",{key:p,class:fe(["whitespace-nowrap rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors",a(c,p)])},M(d.label),3))),128))])]))),128))]),h("div",K1,[h("div",G1,[(w(!0),C(te,null,ce(s.value,([u,c])=>(w(),C("span",{key:u,class:"rounded-lg bg-surface-alt px-2.5 py-1.5 font-mono text-xs text-ink-muted"},M(u)+": "+M(c),1))),128)),(w(!0),C(te,null,ce(o.value,([u,c])=>(w(),C("span",{key:u,class:fe(["rounded-lg px-2.5 py-1.5 font-mono text-xs",c===null?"bg-surface-alt text-ink-muted":"bg-warn-soft text-warn-ink"])}," lock "+M(u)+": "+M(c===null?"free":`held by T${c}`),3))),128))]),t.lastAction?(w(),C("p",W1," T"+M(t.lastAction.threadId)+" ran “"+M(t.lastAction.instruction)+"” ",1)):re("",!0)])]),_:1}))}}),Y1={class:"grid gap-4 lg:grid-cols-[minmax(0,360px)_1fr]"},J1={class:"flex flex-col gap-4"},Q1={class:"flex flex-col gap-4"},Z1={class:"mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4"},ek={class:"text-sm text-ink-muted"},tk=Z({__name:"ConcurrencyView",setup(t){const e=C1(),n=ws(),s=$(()=>e.selected.value),o=$(()=>{const l=s.value;return l?l.violates?`This ordering breaks the invariant, first at step ${l.firstViolationIndex+1}.`:"This ordering is safe — the invariant holds at every step.":"No interleaving selected."}),a=$(()=>{var l;return(l=s.value)!=null&&l.violates?"error":"running"}),r=$(()=>{var l;return(l=s.value)!=null&&l.violates?"Buggy ordering":"Safe ordering"}),i=$(()=>{var l,u,c;return[{label:"Step",value:`${e.stats.executed} / ${e.stats.total}`},{label:"Broken",value:(((l=e.search.value)==null?void 0:l.violatingCount)??0).toLocaleString()},{label:"Checked",value:(((u=e.search.value)==null?void 0:u.checkedCount)??0).toLocaleString()},{label:"Coverage",value:((c=e.search.value)==null?void 0:c.mode)==="exhaustive"?"all":"sampled"}]});return(l,u)=>{var c;return w(),C("div",Y1,[h("div",J1,[f(n)?re("",!0):(w(),W(D1,{key:0})),T(I1,{scenario:f(e).scenarioKey.value,"onUpdate:scenario":u[0]||(u[0]=d=>f(e).scenarioKey.value=d),speed:f(e).speed.value,"onUpdate:speed":u[1]||(u[1]=d=>f(e).speed.value=d),status:f(e).status.value,"can-edit":f(e).canEdit.value,"is-running":f(e).isRunning.value,"is-paused":f(e).isPaused.value,"has-schedule":f(e).schedule.value.length>0,seed:f(e).seed.value,onRun:u[2]||(u[2]=d=>f(e).run()),onPause:u[3]||(u[3]=d=>f(e).pause()),onReset:u[4]||(u[4]=d=>f(e).reset()),onRandomize:u[5]||(u[5]=d=>f(e).randomizeSeed()),"onUpdate:seed":u[6]||(u[6]=d=>f(e).seed.value=d)},null,8,["scenario","speed","status","can-edit","is-running","is-paused","has-schedule","seed"]),T(xn,{cursor:f(e).cursor.value,"buffered-count":f(e).bufferedCount.value,"fully-buffered":f(e).fullyBuffered.value,"can-step-back":f(e).canStepBack.value,"can-step-forward":f(e).canStepForward.value,onSeek:u[7]||(u[7]=d=>f(e).seek(d)),onStepBack:u[8]||(u[8]=d=>f(e).stepBack()),onStepForward:u[9]||(u[9]=d=>f(e).stepForward()),onSkipToEnd:u[10]||(u[10]=d=>f(e).skipToEnd())},null,8,["cursor","buffered-count","fully-buffered","can-step-back","can-step-forward"])]),h("div",Q1,[T(ye,{title:"Search"},{header:D(()=>[T(Sn,{status:a.value,label:r.value},null,8,["status","label"])]),default:D(()=>[h("div",Z1,[(w(!0),C(te,null,ce(i.value,d=>(w(),W(Nt,{key:d.label,label:d.label,value:d.value},null,8,["label","value"]))),128))]),h("p",ek,M(o.value),1)]),_:1}),T(F1,{outcomes:((c=f(e).search.value)==null?void 0:c.outcomes)??[],selected:f(e).schedule.value,summary:f(e).summary.value,onSelect:u[11]||(u[11]=d=>f(e).selectSchedule(d))},null,8,["outcomes","selected","summary"]),T(X1,{class:"flex-1",scenario:f(e).scenario.value,threads:f(e).threads.value,"shared-mem":f(e).sharedMem.value,"lock-owners":f(e).lockOwners.value,"last-action":f(e).lastAction.value,violated:f(e).violatedNow.value},null,8,["scenario","threads","shared-mem","lock-owners","last-action","violated"])])])}}}),nk={key:0,class:"text-sm text-ink-muted"},sk={key:1,class:"space-y-3"},ok={key:0,class:"text-sm text-ink-muted"},ak={key:1,class:"break-words rounded-xl bg-surface-alt p-3 font-mono text-sm text-ink sm:text-base"},rk={key:2,class:"space-y-1.5 text-sm"},ik={class:"text-ink-muted"},Kr=Z({__name:"AvStepInspector",props:{title:{default:"Why this step"},headline:{default:null},formula:{default:null},rows:{default:()=>[]},empty:{default:"Run a step to see how it was computed."}},setup(t){const e=t,n={neutral:"text-ink",good:"text-ok-ink",warn:"text-warn-ink",bad:"text-danger-ink"};function s(a){return n[a??"neutral"]}const o=$(()=>!e.headline&&!e.formula&&e.rows.length===0);return(a,r)=>(w(),W(ye,{title:t.title},{default:D(()=>[o.value?(w(),C("p",nk,M(t.empty),1)):(w(),C("div",sk,[t.headline?(w(),C("p",ok,M(t.headline),1)):re("",!0),t.formula?(w(),C("div",ak,M(t.formula),1)):re("",!0),t.rows.length?(w(),C("dl",rk,[(w(!0),C(te,null,ce(t.rows,i=>(w(),C("div",{key:i.label,class:"flex items-center justify-between gap-3"},[h("dt",ik,M(i.label),1),h("dd",{class:fe(["break-words text-right font-mono",s(i.tone)])},M(i.value),3)]))),128))])):re("",!0)]))]),_:1},8,["title"]))}}),lk={class:"mt-5 grid grid-cols-2 gap-2"},uk={class:"mt-3 text-center text-xs text-ink-faint"},ck=Z({__name:"DpControls",props:{speed:{},status:{},canEdit:{type:Boolean},isRunning:{type:Boolean},isPaused:{type:Boolean},canRun:{type:Boolean}},emits:["update:speed","run","pause","reset","step"],setup(t,{emit:e}){const n=t,s=e,o=$(()=>n.canRun?n.canEdit?"Editing the input clears the table and starts over.":"The algorithm and its input lock while the table fills.":"Fix the input before running.");return(a,r)=>(w(),W(ye,{title:"Controls"},{default:D(()=>[T(He,{label:"Speed","model-value":t.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":r[0]||(r[0]=i=>s("update:speed",i))},null,8,["model-value"]),h("div",lk,[t.isRunning?(w(),W(ee,{key:1,variant:"warning",class:"col-span-2",onClick:r[2]||(r[2]=i=>s("pause"))},{default:D(()=>[...r[6]||(r[6]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M6 4h4v16H6zM14 4h4v16h-4z"})],-1),O(" Pause ",-1)])]),_:1})):(w(),W(ee,{key:0,variant:"primary",class:"col-span-2",disabled:!t.canRun,onClick:r[1]||(r[1]=i=>s("run"))},{default:D(()=>[r[5]||(r[5]=h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M8 5v14l11-7z"})],-1)),O(" "+M(t.isPaused?"Resume":"Run"),1)]),_:1},8,["disabled"])),T(ee,{variant:"neutral",onClick:r[3]||(r[3]=i=>s("reset"))},{default:D(()=>[...r[7]||(r[7]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8"}),h("path",{d:"M3 3v5h5"})],-1),O(" Reset ",-1)])]),_:1}),T(ee,{variant:"neutral",disabled:!t.canRun,onClick:r[4]||(r[4]=i=>s("step"))},{default:D(()=>[...r[8]||(r[8]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M6 5v14l9-7z"}),h("path",{d:"M17 5h2v14h-2z"})],-1),O(" Step ",-1)])]),_:1},8,["disabled"])]),h("p",uk,M(o.value),1)]),_:1}))}}),dk=Z({__name:"DpGuide",setup(t){return(e,n)=>(w(),W(to,{title:"How to read this",summary:"Every cell is a smaller version of the same question, answered once and reused.","start-open":""},{default:D(()=>[...n[0]||(n[0]=[h("p",{class:"mb-3 text-ink-muted"},[O(" A dynamic programming table is a list of subproblems with their answers written down. Each cell asks a smaller version of the same question — "),h("em",null,"what is the best I can do with the first 3 items and a capacity of 5?"),O(" — and the recurrence at the top of the table says how to answer it using cells that are already filled in. Nothing is ever computed twice, which is the entire trick: the naive recursion asks the same subproblem over and over, and the table simply refuses to. ")],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Reading the arrows ",-1),h("p",{class:"mb-3 text-ink-muted"},[O(" The "),h("span",{class:"font-semibold text-tone-active-ink"},"cell being computed right now"),O(" is highlighted. The "),h("span",{class:"font-semibold text-tone-trace-ink"},"cells its recurrence read"),O(" are highlighted too, and an arrow runs from each of them into it. Where the recurrence has to "),h("em",null,"choose"),O(" — take the item or skip it, insert or delete or substitute — the "),h("span",{class:"font-semibold text-tone-active-ink"},"chosen branch"),O(" is drawn thicker, and the others stay thin. That thicker arrow is the decision the traceback will later follow back. ")],-1),h("p",{class:"mb-3 text-ink-muted"},[O(" Hover any cell — filled or not, at any point in the run — to see the arrows for "),h("em",null,"that"),O(" cell instead, drawn dashed. They come from the same function the animation uses, so what you see on hover is exactly what the algorithm would read. ")],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," The traceback ",-1),h("p",{class:"mb-3 text-ink-muted"},[O(" Filling the table answers the question with a "),h("em",null,"number"),O(": the length of the longest common subsequence, the cost of the cheapest parenthesisation. It does not, by itself, tell you "),h("em",null,"which"),O(" subsequence or "),h("em",null,"which"),O(" parenthesisation. The "),h("span",{class:"font-semibold text-tone-trace-ink"},"traceback path"),O(" is the second pass that recovers it, walking backwards from the answer cell and, at each step, asking which branch won there. That is why the traceback lights up a thin path through a large table — most of the cells were needed to be sure, but only a few are part of the answer. ")],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Cells versus calls ",-1),h("p",{class:"text-ink-faint"},[O(" The stats panel counts both: the cells this table costs, and the calls the naive recursion would have made on the same input. Fibonacci at n = 40 is 41 cells against 331 million calls. The call counts are exact, not estimated — and where one grows past what a JavaScript number can hold exactly, it is shown as a lower bound ("),h("code",{class:"font-mono text-xs"},"> 9.0e15"),O(") rather than as a wrong-looking round number. ")],-1)])]),_:1}))}}),pk={class:"space-y-4"},fk={class:"text-xs text-ink-faint"},hk={key:0,class:"mt-3 text-xs text-danger"},mk={key:1,class:"mt-3 text-xs text-ink-faint"},gk={class:"mt-4"},vk=Z({__name:"DpInputPanel",props:{algoKey:{},input:{},canEdit:{type:Boolean}},emits:["update:input","shuffle"],setup(t,{emit:e}){const n=t,s=e,o=Pe({n:12,coins:"",amount:11,values:"",weights:"",itemValues:"",capacity:9,a:"",b:"",dims:""});let a="";const r=$(()=>Jt[n.algoKey]),i=$(()=>Ju(r.value,n.input)),l=$(()=>r.value.kind),u=$(()=>{const v=i.value.axes.colTitle||"size";return v.charAt(0).toUpperCase()+v.slice(1)}),c=$(()=>{const{rows:v,cols:x}=i.value.dims;return{rows:v,cols:x,cells:v*x}});function d(){const v=Fn(o.weights,{min:1,max:99,maxLength:30});if(v.error)return{items:null,error:v.error};const S=o.itemValues.trim()===""?{values:v.values.map(()=>0),error:null}:Fn(o.itemValues,{min:0,max:999,maxLength:30});return S.error?{items:null,error:S.error}:S.values.length!==v.values.length?{items:null,error:`Give one value per weight — ${v.values.length} weights, ${S.values.length} values.`}:{items:v.values.map((E,R)=>({weight:E,value:S.values[R]})),error:null}}const p=$(()=>{switch(l.value){case"scalar":return{input:{kind:"scalar",n:o.n},error:null};case"coins":{const v=Fn(o.coins,{min:1,max:99,maxLength:8});return v.error?{input:null,error:v.error}:{input:{kind:"coins",coins:v.values,amount:o.amount},error:null}}case"sequence":{const v=Fn(o.values,{min:1,max:99,maxLength:40});return v.error?{input:null,error:v.error}:{input:{kind:"sequence",values:v.values},error:null}}case"items":{const{items:v,error:x}=d();return v===null?{input:null,error:x}:{input:{kind:"items",items:v,capacity:o.capacity},error:null}}case"strings2":return{input:{kind:"strings2",a:o.a,b:o.b},error:null};case"chain":{const v=Fn(o.dims,{min:1,max:999,maxLength:31});return v.error?{input:null,error:v.error}:{input:{kind:"chain",dims:v.values},error:null}}}return{input:null,error:null}}),m=$(()=>p.value.error!==null?p.value.error:p.value.input===null?null:Do(r.value,p.value.input));function b(){const v=p.value.input;v!==null&&Do(r.value,v)===null&&(a=Ns(v),s("update:input",v))}function g(v,x){o[v]=x,b()}function y(v){switch(v.kind){case"scalar":o.n=v.n;break;case"coins":o.coins=v.coins.join(", "),o.amount=v.amount;break;case"sequence":o.values=v.values.join(", ");break;case"items":o.weights=v.items.map(x=>x.weight).join(", "),o.itemValues=v.items.map(x=>x.value).join(", "),o.capacity=v.capacity;break;case"strings2":o.a=v.a,o.b=v.b;break;case"chain":o.dims=v.dims.join(", ");break}a=Ns(v)}return Te(()=>n.input,v=>{Ns(v)!==a&&y(v)},{immediate:!0,deep:!0}),(v,x)=>(w(),W(ye,{title:"Input"},{default:D(()=>[h("div",pk,[l.value==="scalar"?(w(),W(He,{key:0,label:"n","model-value":o.n,min:0,max:40,disabled:!t.canEdit,"onUpdate:modelValue":x[0]||(x[0]=S=>g("n",S))},null,8,["model-value","disabled"])):l.value==="coins"?(w(),C(te,{key:1},[T(Et,{label:"Coin values",placeholder:"1, 3, 4",monospace:"","model-value":o.coins,disabled:!t.canEdit,"onUpdate:modelValue":x[1]||(x[1]=S=>g("coins",S))},null,8,["model-value","disabled"]),T(He,{label:u.value,"model-value":o.amount,min:0,max:60,disabled:!t.canEdit,"onUpdate:modelValue":x[2]||(x[2]=S=>g("amount",S))},null,8,["label","model-value","disabled"])],64)):l.value==="sequence"?(w(),W(Et,{key:2,label:"Sequence",placeholder:"3, 10, 2, 1, 20",monospace:"","model-value":o.values,disabled:!t.canEdit,"onUpdate:modelValue":x[3]||(x[3]=S=>g("values",S))},null,8,["model-value","disabled"])):l.value==="items"?(w(),C(te,{key:3},[T(Et,{label:"Item weights",placeholder:"2, 3, 4, 5",monospace:"","model-value":o.weights,disabled:!t.canEdit,"onUpdate:modelValue":x[4]||(x[4]=S=>g("weights",S))},null,8,["model-value","disabled"]),T(Et,{label:"Item values (blank = all zero)",placeholder:"3, 4, 5, 8",monospace:"","model-value":o.itemValues,disabled:!t.canEdit,"onUpdate:modelValue":x[5]||(x[5]=S=>g("itemValues",S))},null,8,["model-value","disabled"]),T(He,{label:u.value,"model-value":o.capacity,min:0,max:60,disabled:!t.canEdit,"onUpdate:modelValue":x[6]||(x[6]=S=>g("capacity",S))},null,8,["label","model-value","disabled"])],64)):l.value==="strings2"?(w(),C(te,{key:4},[T(Et,{label:"String a (rows)",placeholder:"kitten",monospace:"","model-value":o.a,disabled:!t.canEdit,"onUpdate:modelValue":x[7]||(x[7]=S=>g("a",S))},null,8,["model-value","disabled"]),T(Et,{label:"String b (columns)",placeholder:"sitting",monospace:"","model-value":o.b,disabled:!t.canEdit,"onUpdate:modelValue":x[8]||(x[8]=S=>g("b",S))},null,8,["model-value","disabled"])],64)):(w(),C(te,{key:5},[T(Et,{label:"Matrix dimensions",placeholder:"40, 20, 30, 10, 30",monospace:"","model-value":o.dims,disabled:!t.canEdit,"onUpdate:modelValue":x[9]||(x[9]=S=>g("dims",S))},null,8,["model-value","disabled"]),h("p",fk,M(c.value.rows)+" matrices — dimension i and i + 1 are the shape of matrix i. ",1)],64))]),m.value?(w(),C("p",hk,M(m.value),1)):(w(),C("p",mk," Table: "+M(c.value.rows)+" × "+M(c.value.cols)+" = "+M(c.value.cells.toLocaleString())+" cells (limit "+M(f(Ja).toLocaleString())+"). ",1)),h("div",gk,[T(ee,{variant:"quiet",class:"w-full",disabled:!t.canEdit,onClick:x[10]||(x[10]=S=>s("shuffle"))},{default:D(()=>[...x[11]||(x[11]=[O(" Shuffle input ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),Gr=Z({__name:"AvStatGrid",props:{cells:{},columns:{default:4}},setup(t){const e={2:"grid grid-cols-2 gap-2",3:"grid grid-cols-2 gap-2 sm:grid-cols-3",4:"grid grid-cols-2 gap-2 sm:grid-cols-4"};return(n,s)=>(w(),C("div",{class:fe(e[t.columns])},[(w(!0),C(te,null,ce(t.cells,o=>(w(),W(Nt,{key:o.label,label:o.label,value:o.value},null,8,["label","value"]))),128))],2))}}),bk={key:0,class:"mb-3 break-words rounded-xl bg-ok-soft p-3 text-center text-sm font-semibold text-ok-ink"},yk={key:1,class:"mb-3 rounded-xl bg-warn-soft p-3 text-center text-xs font-semibold text-warn-ink"},wk=Z({__name:"DpStats",props:{cellsFilled:{},fillable:{},rows:{},cols:{},naiveCalls:{},speedup:{},steps:{},elapsedMs:{},status:{},result:{},truncated:{type:Boolean}},setup(t){const e=t,n=$(()=>e.speedup<=0?"—":`${Zu(e.naiveCalls)?"> ":""}${Ki(Math.round(e.speedup))}×`),s=$(()=>[{label:"Cells filled",value:`${e.cellsFilled.toLocaleString()} / ${e.fillable.toLocaleString()}`},{label:"Naive calls",value:Ki(e.naiveCalls)},{label:"Cheaper by",value:n.value},{label:"Table",value:`${e.rows} × ${e.cols}`},{label:"Steps",value:e.steps.toLocaleString()},{label:"Elapsed",value:`${(e.elapsedMs/1e3).toFixed(2)}s`}]);return(o,a)=>(w(),W(ye,{title:"Stats"},{header:D(()=>[T(Sn,{status:t.status},null,8,["status"])]),default:D(()=>[t.result?(w(),C("div",bk,M(t.result),1)):re("",!0),t.truncated?(w(),C("div",yk," The step cap stopped this run early — the counts below are partial. ")):re("",!0),T(Gr,{cells:s.value,columns:3},null,8,["cells"])]),_:1}))}}),xk=34,kk=4,Sk=40,$k=6;function Cl(t,e,n,s=0){const o=n.x-t.x,a=n.y-t.y,r=Math.hypot(o,a);if(r===0)return{x:t.x,y:t.y};const i=o/r,l=a/r,u=i===0?1/0:e.w/Math.abs(i),c=l===0?1/0:e.h/Math.abs(l),d=Math.min(u,c)+s;return{x:t.x+i*d,y:t.y+l*d}}function Ek(t){const e=Math.max(0,t.rows),n=Math.max(0,t.cols),s=t.cell??xk,o=t.gap??kk,a=t.header??Sk,r=t.pad??$k,i=s+o,l=r+a,u=r+a,c=n===0?l+r:l+n*i-o+r,d=e===0?u+r:u+e*i-o+r,p={w:s/2,h:s/2},m=(g,y)=>({x:l+y*i,y:u+g*i,w:s,h:s}),b=(g,y)=>({x:l+y*i+s/2,y:u+g*i+s/2});return{rows:e,cols:n,cell:s,gap:o,header:a,pad:r,width:c,height:d,viewBox:`0 0 ${c} ${d}`,cellRect:m,center:b,rowHeaderRect:g=>({x:r,y:u+g*i,w:a,h:s}),colHeaderRect:g=>({x:l+g*i,y:r,w:s,h:a}),arrow:(g,y)=>{if(g.row===y.row&&g.col===y.col)return null;const v=b(g.row,g.col),x=b(y.row,y.col),S=Cl(v,p,x,1),E=Cl(x,p,v,3);return{x1:S.x,y1:S.y,x2:E.x,y2:E.y}}}}const Ck={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},Ak={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},Tk={key:0,class:"rounded-lg bg-surface-alt px-2 py-1 font-mono text-xs text-accent"},Ok=["width","height","viewBox"],_k=["x","y"],Mk=["x","y"],Rk=["x","y"],jk=["x","y"],Ik=["aria-label","data-cell","data-tone","onPointerenter"],Dk=["x","y","width","height"],Lk=["x","y","font-size"],Pk={class:"pointer-events-none"},Nk=["x1","y1","x2","y2"],Bk=["x1","y1","x2","y2","stroke-width","marker-end"],Fk=Z({__name:"DpTable",props:{table:{},axes:{},recurrence:{default:""},cursor:{default:null},deps:{default:()=>[]},chosen:{default:null},path:{default:()=>[]},hoverCell:{default:null},hoverDeps:{default:()=>[]},title:{default:"Table"}},emits:["hover-cell"],setup(t,{emit:e}){const n=t,s=e,o={empty:"fill-tone-idle-soft",filled:"fill-tone-settled-soft",path:"fill-tone-trace-soft",dep:"fill-tone-trace-soft",focus:"fill-tone-probe-soft/60",filling:"fill-tone-active-soft"},a=kn([{tone:"idle",label:"Not computed"},{tone:"settled",label:"Computed"},{tone:"active",label:"Filling now"},{tone:"trace",label:"Read by this cell"},{tone:"trace",label:"Traceback"}]);function r(P){return`${P.row},${P.col}`}const i=$(()=>n.table.length),l=$(()=>{var P;return((P=n.table[0])==null?void 0:P.length)??0}),u=$(()=>Ek({rows:i.value,cols:l.value})),c=$(()=>new Set(n.deps.map(r))),d=$(()=>new Set(n.hoverDeps.map(r))),p=$(()=>new Set(n.path.map(r)));function m(P,L){const I=`${P},${L}`;return n.cursor&&n.cursor.row===P&&n.cursor.col===L?"filling":n.hoverCell&&n.hoverCell.row===P&&n.hoverCell.col===L?"focus":c.value.has(I)||d.value.has(I)?"dep":p.value.has(I)?"path":n.table[P][L]===null?"empty":"filled"}function b(P){return Math.round(Math.min(13,50/Math.max(1,P.length))*2)/2}function g(P){return P.length>7?`${P.slice(0,6)}…`:P}const y={empty:"",filled:"",filling:", being computed now",focus:"",dep:", read by the current cell",path:", on the traceback path"},v=$(()=>{const P=[];for(let L=0;L<i.value;L++)for(let I=0;I<l.value;I++){const ve=n.table[L][I],Ae=Wn(ve),q=m(L,I),ae=n.axes.rowHeaders[L]??String(L),N=n.axes.colHeaders[I]??String(I);P.push({key:`${L},${I}`,row:L,col:I,rect:u.value.cellRect(L,I),text:Ae,fontSize:b(Ae),tone:q,label:ve===null?`${ae} by ${N}: not computed yet`:`${ae} by ${N}: ${Ae}${y[q]}`})}return P}),x=$(()=>Array.from({length:l.value},(P,L)=>{const I=n.axes.colHeaders[L]??String(L),ve=u.value.colHeaderRect(L);return{key:L,x:ve.x+u.value.cell/2,y:ve.y+ve.h-8,text:g(I),full:I}})),S=$(()=>Array.from({length:i.value},(P,L)=>{const I=n.axes.rowHeaders[L]??String(L),ve=u.value.rowHeaderRect(L);return{key:L,x:ve.x+ve.w-6,y:ve.y+ve.h/2,text:g(I),full:I}}));function E(P,L,I){if(P===null)return[];const ve=new Set,Ae=[];for(const q of L){const ae=r(q);if(ve.has(ae))continue;ve.add(ae);const N=u.value.arrow(q,P);N!==null&&Ae.push({key:ae,...N,chosen:I!==null&&I.row===q.row&&I.col===q.col,label:q.label})}return Ae.sort((q,ae)=>Number(q.chosen)-Number(ae.chosen))}const R=$(()=>E(n.cursor,n.deps,n.chosen)),j=$(()=>{const P=n.hoverCell;return P===null?[]:n.cursor&&n.cursor.row===P.row&&n.cursor.col===P.col?[]:E(P,n.hoverDeps,null)});function z(P,L){s("hover-cell",{row:P,col:L})}return(P,L)=>(w(),W(ye,{class:"flex h-full flex-col"},{default:D(()=>[h("div",Ck,[h("h2",Ak,M(t.title),1),t.recurrence?(w(),C("code",Tk,M(t.recurrence),1)):re("",!0),T(Dn,{items:f(a)},null,8,["items"])]),h("div",{class:"max-h-[60vh] flex-1 overflow-auto rounded-xl bg-surface-alt p-3",onPointerleave:L[0]||(L[0]=I=>s("hover-cell",null))},[(w(),C("svg",{width:u.value.width,height:u.value.height,viewBox:u.value.viewBox,class:"block select-none"},[L[1]||(L[1]=h("defs",null,[h("marker",{id:"dp-arrowhead",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[h("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-ink-muted"})]),h("marker",{id:"dp-arrowhead-chosen",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[h("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-tone-active"})])],-1)),(w(!0),C(te,null,ce(x.value,I=>(w(),C("text",{key:`col-${I.key}`,x:I.x,y:I.y,"text-anchor":"middle","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[h("title",null,M(I.full),1),O(" "+M(I.text),1)],8,_k))),128)),(w(!0),C(te,null,ce(S.value,I=>(w(),C("text",{key:`row-${I.key}`,x:I.x,y:I.y,"text-anchor":"end","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[h("title",null,M(I.full),1),O(" "+M(I.text),1)],8,Mk))),128)),t.axes.colTitle?(w(),C("text",{key:0,x:u.value.pad+4,y:u.value.pad+u.value.header/2-6,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},M(t.axes.colTitle)+" → ",9,Rk)):re("",!0),t.axes.rowTitle?(w(),C("text",{key:1,x:u.value.pad+4,y:u.value.pad+u.value.header/2+8,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},M(t.axes.rowTitle)+" ↓ ",9,jk)):re("",!0),(w(!0),C(te,null,ce(v.value,I=>(w(),C("g",{key:I.key,role:"img","aria-label":I.label,"data-cell":I.key,"data-tone":I.tone,onPointerenter:ve=>z(I.row,I.col)},[h("title",null,M(I.label),1),h("rect",{x:I.rect.x,y:I.rect.y,width:I.rect.w,height:I.rect.h,rx:"4",class:fe(["transition-colors duration-150 ease-out",o[I.tone]])},null,10,Dk),h("text",{x:I.rect.x+I.rect.w/2,y:I.rect.y+I.rect.h/2,"font-size":I.fontSize,"text-anchor":"middle","dominant-baseline":"central",class:fe(["pointer-events-none font-semibold",I.tone==="empty"?"fill-ink-faint":"fill-ink"])},M(I.text),11,Lk)],40,Ik))),128)),h("g",Pk,[(w(!0),C(te,null,ce(j.value,I=>(w(),C("line",{key:`hover-${I.key}`,x1:I.x1,y1:I.y1,x2:I.x2,y2:I.y2,"stroke-width":"1.5","stroke-dasharray":"3 3","marker-end":"url(#dp-arrowhead)",class:"stroke-ink-muted"},null,8,Nk))),128)),(w(!0),C(te,null,ce(R.value,I=>(w(),C("line",{key:I.key,x1:I.x1,y1:I.y1,x2:I.x2,y2:I.y2,"stroke-width":I.chosen?2.5:1.5,"marker-end":I.chosen?"url(#dp-arrowhead-chosen)":"url(#dp-arrowhead)",class:fe(I.chosen?"stroke-tone-active":"stroke-ink-muted")},[h("title",null,M(I.label),1)],10,Bk))),128))])],8,Ok))],32),L[2]||(L[2]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Hover any cell to see which cells its value was read from. ",-1))]),_:1}))}}),Vk={class:"grid gap-4 lg:grid-cols-[minmax(0,360px)_1fr]"},Hk={class:"flex flex-col gap-4"},Uk={class:"flex flex-col gap-4"},zk=Z({__name:"DpView",setup(t){const e=lv(),n=ws();function s(i){return e.dims.value.rows===1?`dp[${i.col}]`:`dp[${i.row}][${i.col}]`}function o(i){const l=e.view.chosen;return l!==null&&l.row===i.row&&l.col===i.col}const a=$(()=>e.view.deps.map(i=>({label:i.label,value:`${s(i)} = ${Wn(i.value)}`,tone:o(i)?"good":"neutral"}))),r=$(()=>e.current.value===null?null:e.view.cursor!==null?`Computing ${s(e.view.cursor)}`:e.view.result!==null?"Finished — the answer is decoded from the table":e.view.path.length>0?"Tracing back through the branches that won":null);return(i,l)=>(w(),C("div",Vk,[h("div",Hk,[T(Rn,{modelValue:f(e).algoKey.value,"onUpdate:modelValue":l[0]||(l[0]=u=>f(e).algoKey.value=u),algorithms:f(Jt),columns:2,disabled:!f(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),f(n)?re("",!0):(w(),W(dk,{key:0})),T(vk,{"algo-key":f(e).algoKey.value,input:f(e).input.value,"can-edit":f(e).canEdit.value,"onUpdate:input":l[1]||(l[1]=u=>f(e).setInput(u)),onShuffle:l[2]||(l[2]=u=>f(e).randomizeSeed())},null,8,["algo-key","input","can-edit"]),T(ck,{speed:f(e).speed.value,"onUpdate:speed":l[3]||(l[3]=u=>f(e).speed.value=u),status:f(e).status.value,"can-edit":f(e).canEdit.value,"is-running":f(e).isRunning.value,"is-paused":f(e).isPaused.value,"can-run":f(e).canRun.value,onRun:l[4]||(l[4]=u=>f(e).run()),onPause:l[5]||(l[5]=u=>f(e).pause()),onReset:l[6]||(l[6]=u=>f(e).reset()),onStep:l[7]||(l[7]=u=>f(e).stepForward())},null,8,["speed","status","can-edit","is-running","is-paused","can-run"]),T(xn,{cursor:f(e).cursor.value,"buffered-count":f(e).bufferedCount.value,"fully-buffered":f(e).fullyBuffered.value,"can-step-back":f(e).canStepBack.value,"can-step-forward":f(e).canStepForward.value,onSeek:l[8]||(l[8]=u=>f(e).seek(u)),onStepBack:l[9]||(l[9]=u=>f(e).stepBack()),onStepForward:l[10]||(l[10]=u=>f(e).stepForward()),onSkipToEnd:l[11]||(l[11]=u=>f(e).skipToEnd())},null,8,["cursor","buffered-count","fully-buffered","can-step-back","can-step-forward"])]),h("div",Uk,[T(wk,{"cells-filled":f(e).stats.value.cellsFilled,fillable:f(e).stats.value.fillable,rows:f(e).stats.value.rows,cols:f(e).stats.value.cols,"naive-calls":f(e).stats.value.naiveCalls,speedup:f(e).stats.value.speedup,steps:f(e).stepCount.value,"elapsed-ms":f(e).elapsedMs.value,status:f(e).status.value,result:f(e).view.result,truncated:f(e).truncated.value},null,8,["cells-filled","fillable","rows","cols","naive-calls","speedup","steps","elapsed-ms","status","result","truncated"]),T(Fk,{table:f(e).table.value,axes:f(e).axes.value,recurrence:f(e).recurrence.value,cursor:f(e).view.cursor,deps:f(e).view.deps,chosen:f(e).view.chosen,path:f(e).view.path,"hover-cell":f(e).hoverCell.value,"hover-deps":f(e).hoverDeps.value,onHoverCell:l[12]||(l[12]=u=>f(e).setHoverCell(u))},null,8,["table","axes","recurrence","cursor","deps","chosen","path","hover-cell","hover-deps"]),T(Kr,{headline:r.value,formula:f(e).view.explain,rows:a.value,empty:"Run a step to see how a cell was computed."},null,8,["headline","formula","rows"]),T(ca,{lines:f(e).pseudocodeLines.value,source:f(e).sourceCode.value.text,"source-file":f(e).sourceCode.value.file,"active-line":f(e).activeLine.value,"active-source-lines":f(e).activeSourceLines.value},null,8,["lines","source","source-file","active-line","active-source-lines"])])]))}}),qk=Z({__name:"MstGuide",setup(t){return(e,n)=>(w(),W(to,{title:"How to read this",summary:"A disjoint set answers one question fast: are these two nodes already connected?","start-open":""},{default:D(()=>[...n[0]||(n[0]=[h("p",{class:"mb-3 text-ink-muted"},[O(" A "),h("b",null,"disjoint-set forest"),O(" (union-find) partitions a collection of elements into groups — here, nodes into the components they belong to — and supports exactly two operations: "),h("code",{class:"font-mono text-xs"},"find(x)"),O(", which returns the group's representative, and "),h("code",{class:"font-mono text-xs"},"union(a, b)"),O(", which merges two groups into one. Two elements are in the same group precisely when "),h("code",{class:"font-mono text-xs"},"find"),O(" returns the same answer for both. The forest panel on the right draws exactly that: an arrow from each node to its parent, with a self-pointing root marking a group's representative. ")],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Two optimizations, one payoff ",-1),h("ul",{class:"mb-4 space-y-2 text-ink-muted"},[h("li",null,[h("b",null,"Union by rank."),O(" When two trees merge, the shallower one is hung under the deeper one, never the other way round. Do this consistently and a forest built from n elements can never get deeper than log₂(n) — the Stats panel's "),h("b",null,"Max Depth"),O(" is that bound made visible, not just another counter. ")]),h("li",null,[h("b",null,"Path compression."),O(" Every "),h("code",{class:"font-mono text-xs"},"find"),O(" re-hangs every node it walked through directly onto the root it found. The next "),h("code",{class:"font-mono text-xs"},"find"),O(" on any of those nodes is then one hop instead of a walk — watch the forest panel's nodes flip from "),h("span",{class:"font-semibold text-tone-probe-ink"},"on find path"),O(" to "),h("span",{class:"font-semibold text-tone-settled-ink"},"re-hung"),O(" the instant this happens. ")])],-1),h("p",{class:"mb-4 text-ink-muted"},[O(" Neither optimization is required for correctness — a disjoint set built without them still answers "),h("code",{class:"font-mono text-xs"},"find"),O(" and "),h("code",{class:"font-mono text-xs"},"union"),O(" correctly, just slowly, degenerating toward a linked list under an unlucky sequence of unions. Together they bring every operation down to "),h("code",{class:"font-mono text-xs"},"O(α(n))"),O(" amortized — "),h("code",{class:"font-mono text-xs"},"α"),O(' being the inverse Ackermann function, which is under 5 for any n you could ever construct. That is "constant time" in every practical sense. ')],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why Kruskal needs exactly this ",-1),h("p",{class:"mb-2 text-ink-muted"},[O(` Kruskal's rule is trivial to state — sort every edge by weight, then accept it unless its two endpoints are already connected — and completely useless without a fast answer to "already connected?", asked once per edge, on a component structure that is changing under the question as edges get accepted. A disjoint set is the one structure built to answer that question near-instantly: `),h("code",{class:"font-mono text-xs"},"find(u) === find(v)"),O(" is the whole cycle check, and "),h("code",{class:"font-mono text-xs"},"union(u, v)"),O(" is the whole merge. The two obvious alternatives are both dramatically worse — re-running a traversal from scratch per edge to check connectivity is O(E) work E times over, and maintaining an explicit component-id array means relabelling half the graph on every merge. ")],-1),h("p",{class:"text-ink-faint"},` Prim doesn't strictly need one — it could track "in the tree / not in the tree" with a plain boolean array — but this visualization runs a real disjoint set underneath it anyway, purely so both algorithms render through the same forest panel. See prim.ts's own header comment for exactly which of its counters are meaningful as a result and which are just bookkeeping. `,-1)])]),_:1}))}}),Kk={class:"space-y-4"},Gk={class:"mt-5 grid grid-cols-2 gap-2"},Wk={class:"mt-3 grid grid-cols-1 gap-2"},Xk=Z({__name:"MstControls",props:{nodeCount:{},seed:{},speed:{},status:{},canEdit:{type:Boolean},isRunning:{type:Boolean},isPaused:{type:Boolean}},emits:["update:nodeCount","update:speed","update:seed","randomize","generate","run","pause","reset"],setup(t,{emit:e}){const n=e;function s(o){const a=Number(o);Number.isInteger(a)&&n("update:seed",a)}return(o,a)=>(w(),W(ye,{title:"Controls"},{default:D(()=>[h("div",Kk,[T(He,{label:"Node count","model-value":t.nodeCount,min:f($c),max:f(Ec),disabled:!t.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:nodeCount",r))},null,8,["model-value","min","max","disabled"]),T(He,{label:"Speed","model-value":t.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":a[1]||(a[1]=r=>n("update:speed",r))},null,8,["model-value"]),T(Et,{label:"Seed",monospace:"","model-value":String(t.seed),disabled:!t.canEdit,"onUpdate:modelValue":s},null,8,["model-value","disabled"])]),h("div",Gk,[t.isRunning?(w(),W(ee,{key:1,variant:"warning",class:"col-span-2",onClick:a[3]||(a[3]=r=>n("pause"))},{default:D(()=>[...a[8]||(a[8]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M6 4h4v16H6zM14 4h4v16h-4z"})],-1),O(" Pause ",-1)])]),_:1})):(w(),W(ee,{key:0,variant:"primary",class:"col-span-2",onClick:a[2]||(a[2]=r=>n("run"))},{default:D(()=>[a[7]||(a[7]=h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M8 5v14l11-7z"})],-1)),O(" "+M(t.isPaused?"Resume":"Run"),1)]),_:1})),T(ee,{variant:"neutral",onClick:a[4]||(a[4]=r=>n("reset"))},{default:D(()=>[...a[9]||(a[9]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8"}),h("path",{d:"M3 3v5h5"})],-1),O(" Reset ",-1)])]),_:1}),T(ee,{variant:"neutral",disabled:!t.canEdit,onClick:a[5]||(a[5]=r=>n("generate"))},{default:D(()=>[...a[10]||(a[10]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16"})],-1),O(" New Graph ",-1)])]),_:1},8,["disabled"])]),h("div",Wk,[T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:a[6]||(a[6]=r=>n("randomize"))},{default:D(()=>[...a[11]||(a[11]=[O(" New seed ",-1)])]),_:1},8,["disabled"])]),a[12]||(a[12]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Node count, seed & algorithm lock while a run is in progress. ",-1))]),_:1}))}}),Yk={class:"flex flex-wrap items-end gap-2"},Jk={class:"block"},Qk=["disabled"],Zk={class:"block w-16"},e0=["max","disabled"],t0={key:0,class:"block w-16"},n0=["max","disabled"],s0={key:0,class:"mt-1.5 text-xs text-danger"},o0={class:"mt-1.5 text-xs text-ink-faint"},a0={class:"mt-4"},r0={key:0,class:"text-sm text-ink-faint"},i0={key:1,class:"max-h-48 space-y-1 overflow-y-auto pr-1"},l0={class:"font-mono font-semibold text-ink"},u0=["disabled","aria-label","onClick"],c0={class:"mt-4 grid grid-cols-2 gap-2"},d0=Z({__name:"DsuOpBuilder",props:{ops:{},nodeCount:{},canEdit:{type:Boolean}},emits:["update:ops","randomize"],setup(t,{emit:e}){const n=t,s=e,o=B("union"),a=B("0"),r=B("0"),i=B(null),l=$(()=>Math.max(0,n.nodeCount-1));function u(b){const g=Number(b);return!Number.isInteger(g)||g<0||g>l.value?null:g}function c(b){return b.kind==="union"?`union(${b.a}, ${b.b})`:`find(${b.a})`}function d(){if(!n.canEdit)return;const b=u(a.value);if(b===null){i.value=`Node index must be a whole number from 0 to ${l.value}.`;return}if(o.value==="find"){i.value=null,s("update:ops",[...n.ops,{kind:"find",a:b}]);return}const g=u(r.value);if(g===null){i.value=`Node index must be a whole number from 0 to ${l.value}.`;return}i.value=null,s("update:ops",[...n.ops,{kind:"union",a:b,b:g}])}function p(b){n.canEdit&&s("update:ops",n.ops.filter((g,y)=>y!==b))}function m(){n.canEdit&&s("update:ops",[])}return(b,g)=>(w(),W(ye,{title:"Operation Script"},{default:D(()=>[h("div",Yk,[h("label",Jk,[g[5]||(g[5]=h("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," Op ",-1)),js(h("select",{"onUpdate:modelValue":g[0]||(g[0]=y=>o.value=y),disabled:!t.canEdit,class:"rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},[...g[4]||(g[4]=[h("option",{value:"union"},"union",-1),h("option",{value:"find"},"find",-1)])],8,Qk),[[hf,o.value]])]),h("label",Zk,[g[6]||(g[6]=h("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," a ",-1)),js(h("input",{"onUpdate:modelValue":g[1]||(g[1]=y=>a.value=y),type:"number",min:0,max:l.value,disabled:!t.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,e0),[[jo,a.value]])]),o.value==="union"?(w(),C("label",t0,[g[7]||(g[7]=h("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," b ",-1)),js(h("input",{"onUpdate:modelValue":g[2]||(g[2]=y=>r.value=y),type:"number",min:0,max:l.value,disabled:!t.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,n0),[[jo,r.value]])])):re("",!0),T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:d},{default:D(()=>[...g[8]||(g[8]=[O("Add",-1)])]),_:1},8,["disabled"])]),i.value?(w(),C("p",s0,M(i.value),1)):re("",!0),h("p",o0,"Valid nodes for this forest: 0 to "+M(l.value)+".",1),h("div",a0,[t.ops.length===0?(w(),C("p",r0," No operations yet — add one above, or generate a random script. ")):(w(),C("ol",i0,[(w(!0),C(te,null,ce(t.ops,(y,v)=>(w(),C("li",{key:v,class:"flex items-center justify-between gap-2 rounded-lg border border-line bg-surface-alt px-2.5 py-1.5 text-xs"},[h("span",l0,M(v+1)+". "+M(c(y)),1),h("button",{type:"button",disabled:!t.canEdit,class:"rounded px-1.5 py-0.5 text-ink-faint transition-colors hover:bg-danger-soft hover:text-danger disabled:cursor-not-allowed disabled:opacity-50","aria-label":`Remove ${c(y)}`,onClick:x=>p(v)}," ✕ ",8,u0)]))),128))]))]),h("div",c0,[T(ee,{variant:"quiet",disabled:!t.canEdit||t.ops.length===0,onClick:m},{default:D(()=>[...g[9]||(g[9]=[O(" Clear ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:g[3]||(g[3]=y=>s("randomize"))},{default:D(()=>[...g[10]||(g[10]=[O(" Random script ",-1)])]),_:1},8,["disabled"])]),g[11]||(g[11]=h("p",{class:"mt-3 text-xs text-ink-faint"}," Compose the whole script, then press Run — see the guide above for why one continuous history is the point. ",-1))]),_:1}))}}),p0=Z({__name:"MstStats",props:{stats:{},status:{},isDsuMode:{type:Boolean,default:!1}},setup(t){const e=t,n=$(()=>[{label:"Finds",value:e.stats.finds.toLocaleString()},{label:"Unions",value:e.stats.unions.toLocaleString()},{label:"Compressions",value:e.stats.compressions.toLocaleString()},{label:"Max Depth",value:e.stats.maxDepth.toLocaleString()},{label:"MST Weight",value:e.isDsuMode?"—":e.stats.totalWeight.toLocaleString()},{label:"Components",value:e.stats.components.toLocaleString()}]);return(s,o)=>(w(),W(ye,{title:"Stats"},{header:D(()=>[T(Sn,{status:t.status},null,8,["status"])]),default:D(()=>[T(Gr,{cells:n.value,columns:3},null,8,["cells"])]),_:1}))}}),f0={xSpacing:46,ySpacing:54,xMargin:30,yMargin:28,rootGap:1};function h0(t,e={}){const{xSpacing:n,ySpacing:s,xMargin:o,yMargin:a,rootGap:r}={...f0,...e},i=t.length,l=Array.from({length:i},()=>[]),u=[];for(let v=0;v<i;v++){const x=t[v];x===v?u.push(v):x>=0&&x<i&&l[x].push(v)}const c=new Map,d=[],p=new Set;let m=0;function b(v){const x=[{id:v,depth:0,cursor:0}];for(p.add(v);x.length>0;){const S=x[x.length-1],E=l[S.id];if(S.cursor<E.length){const P=E[S.cursor];if(S.cursor+=1,p.has(P))continue;p.add(P),x.push({id:P,depth:S.depth+1,cursor:0});continue}x.pop();const R=E.map(P=>c.get(P)).filter(P=>P!==void 0);let j,z;if(R.length===0){const P=m;m+=1,j=o+P*n,z=[P,P]}else{const P=R.map(L=>L.x);j=(Math.min(...P)+Math.max(...P))/2,z=[Math.min(...R.map(L=>L.span[0])),Math.max(...R.map(L=>L.span[1]))]}c.set(S.id,{id:S.id,x:j,y:a+S.depth*s,depth:S.depth,parent:S.id===t[S.id]?null:t[S.id],span:z})}}for(const v of u)m>0&&(m+=r),b(v);const g=[...c.values()].sort((v,x)=>v.id-x.id);for(const v of g)v.parent!==null&&c.has(v.parent)&&d.push({from:v.parent,to:v.id});const y=g.reduce((v,x)=>Math.max(v,x.depth),0);return{nodes:g,edges:d,slotCount:m,width:Math.max(o*2,o*2+Math.max(0,m-1)*n),height:a*2+y*s}}const m0={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},g0={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},v0={key:0,class:"py-8 text-center text-sm text-ink-faint"},b0={class:"overflow-x-auto rounded-xl bg-surface-alt p-3"},y0=["viewBox","width","height"],w0=["x1","y1","x2","y2"],x0=["cx","cy"],k0=["cx","cy"],S0=["x","y"],$0=["x","y"],E0={class:"flex flex-wrap gap-1.5"},C0={class:"w-full bg-line/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"},A0={class:"py-1 font-mono text-sm font-semibold text-ink"},T0={class:"mt-3 text-center text-xs text-ink-faint"},O0=Z({__name:"DsuForest",props:{parent:{},setSize:{default:()=>[]},rank:{default:()=>[]},findPath:{default:()=>[]},compressed:{default:()=>[]},active:{default:null},labels:{default:()=>[]},title:{default:"Disjoint-Set Forest"},hint:{default:"Each tree is one set. An arrow points from a node to its parent; a node pointing at itself is a root."}},setup(t){const e=t,n={cursor:vt.active,compressed:vt.settled,path:vt.probe,root:"fill-accent",default:vt.idle},s={cursor:`${Ye.active} ${xt.active}`,compressed:`${Ye.settled} ${xt.settled}`,path:`${Ye.probe} ${xt.probe}`,root:"border-accent/60 bg-accent-soft",default:`${Ye.idle} ${xt.idle}`},o=kn([{tone:"probe",label:"On find path"},{tone:"settled",label:"Re-hung"},{tone:"active",label:"Cursor"}]),a=$(()=>new Set(e.findPath)),r=$(()=>new Set(e.compressed)),i=$(()=>h0(e.parent)),l=$(()=>new Map(i.value.nodes.map(b=>[b.id,b])));function u(b){return b===e.active?"cursor":r.value.has(b)?"compressed":a.value.has(b)?"path":e.parent[b]===b?"root":"default"}function c(b){return e.labels[b]??String(b)}const d=$(()=>e.parent.length===0);function p(b){return e.parent[b]!==b?null:e.rank[b]??null}function m(b){return e.parent[b]!==b?null:e.setSize[b]??null}return(b,g)=>(w(),W(ye,{class:"flex flex-col"},{default:D(()=>[h("div",m0,[h("h2",g0,M(t.title),1),g[0]||(g[0]=h("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[h("span",{class:"flex items-center gap-1.5"},[h("i",{class:"h-3 w-3 rounded-mark bg-accent"}),O("Root")])],-1)),T(Dn,{items:f(o)},null,8,["items"])]),d.value?(w(),C("p",v0,"The forest is empty.")):(w(),C(te,{key:1},[h("div",b0,[(w(),C("svg",{viewBox:`0 0 ${i.value.width} ${i.value.height}`,width:i.value.width,height:i.value.height,class:"mx-auto block max-h-[42vh] w-full",preserveAspectRatio:"xMidYMid meet"},[(w(!0),C(te,null,ce(i.value.edges,y=>{var v,x,S,E;return w(),C("line",{key:`${y.from}-${y.to}`,x1:(v=l.value.get(y.to))==null?void 0:v.x,y1:(x=l.value.get(y.to))==null?void 0:x.y,x2:(S=l.value.get(y.from))==null?void 0:S.x,y2:(E=l.value.get(y.from))==null?void 0:E.y,"stroke-width":"2",class:fe(a.value.has(y.to)&&!r.value.has(y.to)?f(wt).probe:r.value.has(y.to)?f(wt).settled:f(wt).idle)},null,10,w0)}),128)),(w(!0),C(te,null,ce(i.value.nodes,y=>(w(),C("g",{key:y.id},[y.parent===null?(w(),C("circle",{key:0,cx:y.x,cy:y.y-15,r:"6",fill:"none","stroke-width":"1.5",class:"stroke-accent/60"},null,8,x0)):re("",!0),h("circle",{cx:y.x,cy:y.y,r:"14",class:fe(["transition-colors duration-150 ease-out",n[u(y.id)]])},null,10,k0),h("text",{x:y.x,y:y.y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-inverse text-[10px] font-semibold"},M(c(y.id)),9,S0),p(y.id)!==null?(w(),C("text",{key:1,x:y.x,y:y.y+25,"text-anchor":"middle",class:"pointer-events-none select-none fill-ink-faint text-[9px] font-medium"}," rank "+M(p(y.id))+" · "+M(m(y.id)),9,$0)):re("",!0)]))),128))],8,y0))]),g[1]||(g[1]=h("h3",{class:"mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," parent[] ",-1)),h("div",E0,[(w(!0),C(te,null,ce(t.parent,(y,v)=>(w(),C("div",{key:v,class:fe(["flex w-11 flex-col items-center overflow-hidden rounded-lg border transition-colors",s[u(v)]])},[h("div",C0,M(v),1),h("div",A0,M(y),1)],2))),128))]),h("p",T0,M(t.hint),1)],64))]),_:1}))}}),_0={class:"mb-3 flex flex-wrap items-center justify-between gap-2"},M0={class:"text-xs text-ink-faint"},R0={key:0,class:"py-6 text-center text-sm text-ink-faint"},j0=["data-active"],I0={class:"flex items-center gap-2"},D0={class:"font-mono font-semibold text-ink"},L0={class:"font-mono text-ink-muted"},P0=Z({__name:"EdgeList",props:{edges:{},nodes:{},consideringEdge:{},acceptedEdges:{},rejectedEdges:{}},setup(t){const e=t,n=kn([{tone:"idle",label:"Pending"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),s={pending:Ye.idle,considering:`${Ye.probe} ${xt.probe}`,accepted:`${Ye.settled} ${xt.settled}`,rejected:`${Ye.rejected} ${xt.rejected}`},o={pending:et.idle,considering:et.probe,accepted:et.settled,rejected:et.rejected},a=$(()=>new Set(e.acceptedEdges)),r=$(()=>new Set(e.rejectedEdges)),i=$(()=>new Map(e.nodes.map(m=>[m.id,m.label])));function l(m){return i.value.get(m)??String(m)}function u(m){return a.value.has(m.id)?"accepted":r.value.has(m.id)?"rejected":m.id===e.consideringEdge?"considering":"pending"}const c=$(()=>e.acceptedEdges.length),d=$(()=>e.rejectedEdges.length),p=B(null);return Te(()=>e.consideringEdge,async()=>{var b,g;if(e.consideringEdge===null)return;await ms();const m=(b=p.value)==null?void 0:b.querySelector('[data-active="true"]');(g=m==null?void 0:m.scrollIntoView)==null||g.call(m,{block:"nearest"})}),(m,b)=>(w(),W(ye,{title:"Edge Queue"},{default:D(()=>[h("div",_0,[T(Dn,{items:f(n)},null,8,["items"]),h("p",M0,M(c.value)+" accepted · "+M(d.value)+" rejected · "+M(t.edges.length)+" total ",1)]),t.edges.length===0?(w(),C("p",R0," No edges yet — generate a graph to build the queue. ")):(w(),C("ol",{key:1,ref_key:"list",ref:p,class:"max-h-72 space-y-1 overflow-y-auto pr-1"},[(w(!0),C(te,null,ce(t.edges,g=>(w(),C("li",{key:g.id,"data-active":g.id===t.consideringEdge,class:fe(["flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors",s[u(g)]])},[h("span",I0,[h("i",{class:fe(["h-2.5 w-2.5 flex-none rounded-full",o[u(g)]])},null,2),h("span",D0,M(l(g.from))+" – "+M(l(g.to)),1)]),h("span",L0,"w="+M(g.weight??1),1)],10,j0))),128))],512)),b[0]||(b[0]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Lightest edges first — the exact order Kruskal considers them in. ",-1))]),_:1}))}}),N0={class:"grid gap-4 lg:grid-cols-[minmax(0,340px)_1fr]"},B0={class:"flex flex-col gap-4"},F0={class:"flex flex-col gap-4"},V0=Z({__name:"MstView",setup(t){const e=kv(),n=ws();Te(e.nodeCount,()=>{e.canEdit.value&&e.generate()}),Te(e.seed,()=>{e.canEdit.value&&e.generate()}),Te(e.algoKey,()=>{e.isDone.value&&e.reset()});const s=kn([{tone:"idle",label:"Idle"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),o=$(()=>e.isDsuMode.value?[]:e.graph.value.nodes.map(u=>u.label)),a=$(()=>e.canEdit.value&&e.algoKey.value==="prim"),r=$(()=>e.algoKey.value==="prim"?"Click a node to set Prim's starting point — the tree grows outward from there.":"Kruskal has no starting point: edges are accepted strictly by weight, regardless of position."),i=$(()=>{if(e.isDsuMode.value){const c=e.activeOp.value;return c?c.kind==="union"?`union(${c.a}, ${c.b})`:`find(${c.a})`:null}const u=e.graph.value.edges.find(c=>c.id===e.highlights.consideringEdge);return u?`considering ${u.from}–${u.to} (weight ${u.weight??1})`:null}),l=$(()=>e.isDsuMode.value?[{label:"Active node",value:e.activeNode.value===null?"—":String(e.activeNode.value)},{label:"Sets remaining",value:String(e.stats.value.components)}]:[{label:"Accepted",value:String(e.highlights.acceptedEdges.length),tone:"good"},{label:"Rejected",value:String(e.highlights.rejectedEdges.length),tone:e.highlights.rejectedEdges.length>0?"warn":"neutral"},{label:"Components left",value:String(e.highlights.components)}]);return(u,c)=>(w(),C("div",N0,[h("div",B0,[T(Rn,{modelValue:f(e).algoKey.value,"onUpdate:modelValue":c[0]||(c[0]=d=>f(e).algoKey.value=d),algorithms:f(ra),title:"Algorithm",columns:3,disabled:!f(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),f(n)?re("",!0):(w(),W(qk,{key:0})),T(Xk,{"node-count":f(e).nodeCount.value,seed:f(e).seed.value,speed:f(e).speed.value,status:f(e).status.value,"can-edit":f(e).canEdit.value,"is-running":f(e).isRunning.value,"is-paused":f(e).isPaused.value,"onUpdate:nodeCount":c[1]||(c[1]=d=>f(e).nodeCount.value=d),"onUpdate:speed":c[2]||(c[2]=d=>f(e).speed.value=d),"onUpdate:seed":c[3]||(c[3]=d=>f(e).seed.value=d),onRandomize:c[4]||(c[4]=d=>f(e).randomizeSeed()),onGenerate:c[5]||(c[5]=d=>f(e).generate()),onRun:c[6]||(c[6]=d=>f(e).run()),onPause:c[7]||(c[7]=d=>f(e).pause()),onReset:c[8]||(c[8]=d=>f(e).reset())},null,8,["node-count","seed","speed","status","can-edit","is-running","is-paused"]),f(e).isDsuMode.value?(w(),W(d0,{key:1,ops:f(e).opScript.value,"node-count":f(e).nodeCount.value,"can-edit":f(e).canEdit.value,"onUpdate:ops":c[9]||(c[9]=d=>f(e).setOpScript(d)),onRandomize:c[10]||(c[10]=d=>f(e).randomizeOpScript())},null,8,["ops","node-count","can-edit"])):re("",!0),T(xn,{cursor:f(e).cursor.value,"buffered-count":f(e).bufferedCount.value,"fully-buffered":f(e).fullyBuffered.value,"can-step-back":f(e).canStepBack.value,"can-step-forward":f(e).canStepForward.value,onSeek:c[11]||(c[11]=d=>f(e).seek(d)),onStepBack:c[12]||(c[12]=d=>f(e).stepBack()),onStepForward:c[13]||(c[13]=d=>f(e).stepForward()),onSkipToEnd:c[14]||(c[14]=d=>f(e).skipToEnd())},null,8,["cursor","buffered-count","fully-buffered","can-step-back","can-step-forward"])]),h("div",F0,[T(p0,{stats:f(e).stats.value,status:f(e).status.value,"is-dsu-mode":f(e).isDsuMode.value},null,8,["stats","status","is-dsu-mode"]),f(e).isDsuMode.value?re("",!0):(w(),W(Uc,{key:0,nodes:f(e).graph.value.nodes,edges:f(e).graph.value.edges,"node-tone":f(e).nodeTone.value,"edge-tone":f(e).edgeTone.value,"node-badge":f(e).nodeBadge.value,"show-weights":!0,legend:f(s),title:"Graph",hint:r.value,"start-id":f(e).startId.value,"can-edit":a.value,onSetStart:c[15]||(c[15]=d=>f(e).setStart(d))},null,8,["nodes","edges","node-tone","edge-tone","node-badge","legend","hint","start-id","can-edit"])),T(O0,{parent:f(e).forest.value.parent,"set-size":f(e).forest.value.setSize,rank:f(e).forest.value.rank,"find-path":f(e).forest.value.findPath,compressed:f(e).forest.value.compressed,active:f(e).activeNode.value,labels:o.value,title:f(e).isDsuMode.value?"Disjoint-Set Forest":"Underlying Disjoint-Set Forest"},null,8,["parent","set-size","rank","find-path","compressed","active","labels","title"]),f(e).isDsuMode.value?re("",!0):(w(),W(P0,{key:1,edges:f(e).sortedEdges.value,nodes:f(e).graph.value.nodes,"considering-edge":f(e).highlights.consideringEdge,"accepted-edges":f(e).highlights.acceptedEdges,"rejected-edges":f(e).highlights.rejectedEdges},null,8,["edges","nodes","considering-edge","accepted-edges","rejected-edges"])),T(Kr,{headline:f(e).explain.value,formula:i.value,rows:l.value},null,8,["headline","formula","rows"]),T(ca,{lines:f(e).pseudocodeLines.value,source:f(e).sourceCode.value.text,"source-file":f(e).sourceCode.value.file,"active-line":f(e).activeLine.value,"active-source-lines":f(e).activeSourceLines.value,title:"Code"},null,8,["lines","source","source-file","active-line","active-source-lines"])])]))}}),H0=Z({__name:"HashGuide",setup(t){return(e,n)=>(w(),W(to,{title:"How to read this",summary:"A hash sends every key to one bucket. The interesting part is what happens when two land on the same one.","start-open":""},{default:D(()=>[...n[0]||(n[0]=[h("p",{class:"mb-3 text-ink-muted"},[O(" A hash table turns a key into a number, folds that number into a slot with "),h("code",{class:"font-mono text-xs"},"h(key) mod capacity"),O(", and stores the key there. That is the entire idea, and it is O(1) — right up until two keys pick the same slot. Everything on this page is about that moment. The inspector spells out the arithmetic for every step, so each probe can be checked by hand. ")],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Chaining vs open addressing ",-1),h("ul",{class:"mb-4 space-y-2 text-ink-muted"},[h("li",null,[h("b",null,"Separate chaining"),O(" hangs a list off each bucket. Colliding keys are appended, so a lookup hashes once and then walks a chain that averages α links long. It degrades gently, never fills up, and deletion is just unlinking — but every entry costs a pointer, and the chain is scattered through memory. ")]),h("li",null,[h("b",null,"Open addressing"),O(" keeps everything in the array: on a collision, the key walks a "),h("em",null,"probe sequence"),O(" until it finds a free slot. No pointers, excellent cache behaviour, and it is what most modern standard libraries do — at the price of everything below. ")])],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Clustering — the reason there are three probe sequences ",-1),h("p",{class:"mb-3 text-ink-muted"},[h("b",null,"Linear probing"),O(" tries the next slot along, so collisions form contiguous runs, and every run is a bigger target for the next key — a cluster grows itself. That is "),h("em",null,"primary clustering"),O(". "),h("b",null,"Quadratic probing"),O(" jumps k(k+1)/2 slots on the k-th probe, which scatters the runs; but two keys with the same home slot still follow the identical jump sequence, which is "),h("em",null,"secondary clustering"),O(". "),h("b",null,"Double hashing"),O(" derives the stride from a second hash of the key, so even keys that collide at home diverge immediately. Load the weak hash function, force a collision, and switch between the three: the badges show the probe order, and the clusters are visible. ")],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why α matters ",-1),h("p",{class:"mb-3 text-ink-muted"},[O(" The load factor α = keys / slots is what the cost actually depends on — not the number of keys. Chaining costs about 1 + α. Open addressing costs about 1/(1 − α), which is 2 probes at half full, 10 at 90%, and unbounded as the table fills. That is why the table grows: once α crosses the threshold, the capacity doubles and "),h("em",null,"every key is rehashed"),O(", because a key's slot is a function of the capacity it was inserted under. Watch the rehash step through key by key — most of them move. Each individual resize is O(n), but it only happens after n more inserts, so the amortized cost per insert stays constant. ")],-1),h("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why deletion needs a tombstone ",-1),h("p",{class:"mb-2 text-ink-muted"},[O(" Under open addressing a search stops at the first "),h("em",null,"empty"),O(" slot — that is what makes a miss cheap. So emptying a slot on delete would cut every probe sequence that ran through it, and any key stored further along its own sequence would become invisible while still sitting in the table. Instead the slot is marked "),h("span",{class:"font-mono text-tone-rejected-ink"},"✕ deleted"),O(": searches walk straight past it, and a later insert may reuse it. Delete a key from the middle of a cluster and search for one after it — the tombstone is what makes the lookup still succeed. ")],-1),h("p",{class:"text-ink-faint"}," Tombstones are not free: they hold no key but still cost a probe, so they count toward the fill that triggers a resize. A rehash is also how they get cleaned up. ",-1)])]),_:1}))}}),U0={class:"space-y-4"},z0={key:0,class:"mt-1 text-[11px] text-ink-faint"},q0={class:"nums font-mono"},K0={key:0,class:"mt-1 text-[11px] text-ink-faint"},G0={class:"nums font-mono"},W0={class:"mt-4"},X0={class:"grid grid-cols-2 gap-2"},Y0={class:"mt-2 text-xs leading-relaxed text-ink-muted"},J0={class:"mt-5 grid grid-cols-2 gap-2"},Q0=Z({__name:"HashControls",props:{capacity:{},effectiveCapacity:{},threshold:{},activeThreshold:{},hashFnKey:{},speed:{},status:{},canEdit:{type:Boolean},isRunning:{type:Boolean},isPaused:{type:Boolean}},emits:["update:capacity","update:threshold","update:hashFnKey","update:speed","run","pause","reset","step"],setup(t,{emit:e}){const n=t,s=e,o=Object.keys(Kn),a=$(()=>Math.round(n.threshold*100)),r=$(()=>n.capacity!==n.effectiveCapacity),i=$(()=>Math.abs(n.threshold-n.activeThreshold)>.001);return(l,u)=>(w(),W(ye,{title:"Controls"},{default:D(()=>[h("div",U0,[h("div",null,[T(He,{label:"Capacity","model-value":t.capacity,min:4,max:64,step:4,suffix:" slots",disabled:!t.canEdit,"onUpdate:modelValue":u[0]||(u[0]=c=>s("update:capacity",c))},null,8,["model-value","disabled"]),r.value?(w(),C("p",z0,[u[7]||(u[7]=O(" Rounded up to ",-1)),h("span",q0,M(t.effectiveCapacity),1),u[8]||(u[8]=O(" — every capacity here is a power of two. ",-1))])):re("",!0)]),h("div",null,[T(He,{label:"Resize threshold","model-value":a.value,min:25,max:150,step:5,suffix:"%",disabled:!t.canEdit,"onUpdate:modelValue":u[1]||(u[1]=c=>s("update:threshold",c/100))},null,8,["model-value","disabled"]),i.value?(w(),C("p",K0,[u[9]||(u[9]=O(" Capped at ",-1)),h("span",G0,M(Math.round(t.activeThreshold*100))+"%",1),u[10]||(u[10]=O(" — open addressing stores one key per slot, so it can never reach α = 1. ",-1))])):re("",!0)]),T(He,{label:"Speed","model-value":t.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":u[2]||(u[2]=c=>s("update:speed",c))},null,8,["model-value"])]),h("div",W0,[u[11]||(u[11]=h("div",{class:"mb-1.5 text-sm font-medium text-ink-muted"},"Hash function",-1)),h("div",X0,[(w(!0),C(te,null,ce(f(o),c=>(w(),W(ee,{key:c,variant:"selector",active:c===t.hashFnKey,disabled:!t.canEdit,onClick:d=>s("update:hashFnKey",c)},{default:D(()=>[O(M(f(Kn)[c].name),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),h("p",Y0,M(f(Kn)[t.hashFnKey].description),1)]),h("div",J0,[t.isRunning?(w(),W(ee,{key:1,variant:"warning",class:"col-span-2",onClick:u[4]||(u[4]=c=>s("pause"))},{default:D(()=>[...u[13]||(u[13]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M6 4h4v16H6zM14 4h4v16h-4z"})],-1),O(" Pause ",-1)])]),_:1})):(w(),W(ee,{key:0,variant:"primary",class:"col-span-2",onClick:u[3]||(u[3]=c=>s("run"))},{default:D(()=>[u[12]||(u[12]=h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",class:"h-4 w-4"},[h("path",{d:"M8 5v14l11-7z"})],-1)),O(" "+M(t.isPaused?"Resume":"Run"),1)]),_:1})),T(ee,{variant:"neutral",onClick:u[5]||(u[5]=c=>s("reset"))},{default:D(()=>[...u[14]||(u[14]=[h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"h-4 w-4"},[h("path",{d:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8"}),h("path",{d:"M3 3v5h5"})],-1),O(" Reset ",-1)])]),_:1}),T(ee,{variant:"neutral",disabled:t.isRunning,onClick:u[6]||(u[6]=c=>s("step"))},{default:D(()=>[...u[15]||(u[15]=[O(" Step ▶ ",-1)])]),_:1},8,["disabled"])]),u[16]||(u[16]=h("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Strategy, capacity, threshold & hash function lock while a script is running. ",-1))]),_:1}))}}),Z0={class:"grid grid-cols-3 gap-2"},eS={class:"mt-3 flex items-end gap-2"},tS={class:"min-w-0 flex-1"},nS={class:"mt-3 grid grid-cols-3 gap-2"},sS={key:0,class:"mt-2 text-xs text-warn-ink"},oS={class:"mt-3 block"},aS={class:"mb-1.5 flex items-center justify-between text-sm"},rS=["disabled"],iS=["value","disabled"],lS={key:1,class:"mt-4 text-sm text-ink-faint"},uS={key:2,class:"mt-4 max-h-56 space-y-1 overflow-y-auto pr-1"},cS={class:"w-6 text-right font-mono tabular-nums text-ink-faint"},dS={class:"min-w-0 flex-1 truncate font-mono text-ink-muted"},pS=["disabled","aria-label","onClick"],fS=Z({__name:"HashOpBuilder",props:{script:{},canEdit:{type:Boolean},seed:{},notice:{}},emits:["add","remove","clear","bulk-load","force-collision","update:seed","randomize-seed"],setup(t,{emit:e}){const n=t,s=e,o=[{kind:"insert",label:"Insert"},{kind:"search",label:"Search"},{kind:"delete",label:"Delete"}],a={insert:"bg-ok-soft text-ok-ink",search:"bg-accent-soft text-accent-ink",delete:"bg-danger-soft text-danger-ink"},r=B("insert"),i=B(""),l=/^[A-Za-z0-9]{1,12}$/,u=$(()=>i.value===""||l.test(i.value)?null:"Letters and digits only, up to 12 characters."),c=$(()=>n.canEdit&&i.value!==""&&u.value===null);function d(){c.value&&(s("add",r.value,i.value),i.value="")}const p=m=>s("update:seed",Number(m.target.value));return(m,b)=>(w(),W(ye,{title:"Operation script"},{default:D(()=>[h("div",Z0,[(w(),C(te,null,ce(o,g=>T(ee,{key:g.kind,variant:"selector",active:r.value===g.kind,disabled:!t.canEdit,onClick:y=>r.value=g.kind},{default:D(()=>[O(M(g.label),1)]),_:2},1032,["active","disabled","onClick"])),64))]),h("div",eS,[h("div",tS,[T(Et,{modelValue:i.value,"onUpdate:modelValue":b[0]||(b[0]=g=>i.value=g),label:"Key",placeholder:"cat",monospace:"",error:u.value,disabled:!t.canEdit,onKeydown:b[1]||(b[1]=It(g=>d(),["enter"]))},null,8,["modelValue","error","disabled"])]),T(ee,{variant:"primary",class:"mb-[1px]",disabled:!c.value,onClick:b[2]||(b[2]=g=>d())},{default:D(()=>[...b[7]||(b[7]=[O(" Add ",-1)])]),_:1},8,["disabled"])]),h("div",nS,[T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:b[3]||(b[3]=g=>s("bulk-load"))},{default:D(()=>[...b[8]||(b[8]=[O(" Bulk load ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"quiet",disabled:!t.canEdit,onClick:b[4]||(b[4]=g=>s("force-collision"))},{default:D(()=>[...b[9]||(b[9]=[O(" Force collision ",-1)])]),_:1},8,["disabled"]),T(ee,{variant:"quiet",disabled:!t.canEdit||t.script.length===0,onClick:b[5]||(b[5]=g=>s("clear"))},{default:D(()=>[...b[10]||(b[10]=[O(" Clear ",-1)])]),_:1},8,["disabled"])]),t.notice?(w(),C("p",sS,M(t.notice),1)):re("",!0),h("label",oS,[h("div",aS,[b[11]||(b[11]=h("span",{class:"font-medium text-ink-muted"},"Seed",-1)),h("button",{type:"button",class:"text-xs font-semibold text-accent hover:underline disabled:opacity-50",disabled:!t.canEdit,onClick:b[6]||(b[6]=g=>s("randomize-seed"))}," Randomize ",8,rS)]),h("input",{type:"number",value:t.seed,disabled:!t.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 font-mono text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50",onInput:p},null,40,iS)]),t.script.length===0?(w(),C("p",lS," No operations yet — add one, or bulk load a handful of keys. ")):(w(),C("ol",uS,[(w(!0),C(te,null,ce(t.script,(g,y)=>(w(),C("li",{key:`${y}-${g.kind}-${g.key}`,class:"flex items-center gap-2 rounded-lg bg-surface-alt px-2 py-1 text-xs"},[h("span",cS,M(y+1),1),h("span",{class:fe(["rounded px-1.5 py-0.5 font-semibold uppercase",a[g.kind]])},M(g.kind),3),h("span",dS,M(g.key),1),h("button",{type:"button",class:"shrink-0 rounded px-1.5 text-ink-faint hover:text-danger disabled:opacity-40",disabled:!t.canEdit,"aria-label":`Remove operation ${y+1}`,onClick:v=>s("remove",y)}," ✕ ",8,pS)]))),128))]))]),_:1}))}}),hS={class:"mb-1.5 flex items-baseline justify-between text-sm"},mS={class:"font-medium text-ink-muted"},gS={class:"nums ml-1 font-mono text-xs text-ink-faint"},vS=["aria-valuenow","aria-valuemax","aria-label"],bS={class:"mt-1 text-[11px] text-ink-faint"},yS={class:"nums font-mono"},wS=Z({__name:"LoadFactorMeter",props:{loadFactor:{},threshold:{},size:{},capacity:{}},setup(t){const e=t,n=$(()=>Math.max(1,e.threshold*1.2));function s(a){return`${Math.min(100,Math.max(0,a/n.value*100))}%`}const o=$(()=>e.loadFactor>e.threshold);return(a,r)=>(w(),C("div",null,[h("div",hS,[h("span",mS,[r[0]||(r[0]=O(" Load factor α ",-1)),h("span",gS,M(t.size)+" / "+M(t.capacity),1)]),h("span",{class:fe(["nums font-mono font-semibold",o.value?"text-warn":"text-accent"])},M(t.loadFactor.toFixed(2)),3)]),h("div",{class:"relative h-2.5 w-full overflow-hidden rounded-full bg-surface-alt",role:"meter","aria-valuenow":Number(t.loadFactor.toFixed(2)),"aria-valuemin":0,"aria-valuemax":Number(n.value.toFixed(2)),"aria-label":`Load factor, resize threshold ${t.threshold.toFixed(2)}`},[h("div",{class:fe(["h-full rounded-full transition-all",o.value?"bg-warn":"bg-accent"]),style:Tt({width:s(t.loadFactor)})},null,6),h("div",{class:"absolute inset-y-0 w-0.5 bg-danger",style:Tt({left:s(t.threshold)}),"aria-hidden":"true"},null,4)],8,vS),h("p",bS,[r[1]||(r[1]=O(" Grows past ",-1)),h("span",yS,M(t.threshold.toFixed(2)),1),r[2]||(r[2]=O("; open addressing also counts tombstones toward the fill. ",-1))])]))}}),xS={class:"mt-4"},kS=Z({__name:"HashStats",props:{size:{},capacity:{},loadFactor:{},threshold:{},probes:{},collisions:{},resizes:{},avgProbes:{}},setup(t){const e=t,n=$(()=>[{label:"Keys",value:`${e.size} / ${e.capacity}`},{label:"Load α",value:e.loadFactor.toFixed(2)},{label:"Probes",value:e.probes.toLocaleString()},{label:"Collisions",value:e.collisions.toLocaleString()},{label:"Probes / op",value:e.avgProbes===0?"—":e.avgProbes.toFixed(2)},{label:"Resizes",value:String(e.resizes)}]);return(s,o)=>(w(),W(ye,{title:"Statistics"},{default:D(()=>[T(Gr,{cells:n.value,columns:3},null,8,["cells"]),h("div",xS,[T(wS,{"load-factor":t.loadFactor,threshold:t.threshold,size:t.size,capacity:t.capacity},null,8,["load-factor","threshold","size","capacity"])])]),_:1}))}}),SS={class:"max-h-[32rem] flex-1 overflow-y-auto pr-1"},$S={class:"space-y-1"},ES=["data-bucket","data-state","data-home","data-probing"],CS=["data-home"],AS=["data-probe-order","title"],TS={key:1},OS={class:"flex min-w-0 flex-wrap items-center gap-1"},_S=["data-key","data-link-state"],MS={key:1,"data-role":"empty",class:"font-mono text-xs text-ink-faint"},RS=Z({__name:"BucketArray",props:{buckets:{},homeIndex:{default:null},probeIndex:{default:null},probeSeq:{default:()=>[]},phase:{default:"idle"},activeKey:{default:null},chaining:{type:Boolean,default:!1}},setup(t){const e=t,n=kn([{tone:"probe",label:"probing now"},{tone:"probe",label:"probed"},{tone:"rejected",label:"tombstone"},{tone:"idle",label:"empty"}]),s=$(()=>new Set(e.probeSeq));function o(u){return s.value.has(u)?e.chaining?e.probeSeq.length:e.probeSeq.indexOf(u)+1:null}const a=$(()=>e.chaining&&e.probeSeq.length>0?e.probeSeq.length-1:-1);function r(u,c){return!e.chaining||e.phase==="idle"?!1:u===e.homeIndex&&c===a.value}function i(u){return u!==e.activeKey?!1:e.phase==="found"||e.phase==="inserted"||e.phase==="updated"}function l(u){return u===e.probeIndex?"bg-tone-probe/20 ring-1 ring-tone-probe":s.value.has(u)?"bg-tone-probe/[0.07]":""}return(u,c)=>(w(),W(ye,{title:"Buckets",class:"flex h-full flex-col"},{header:D(()=>[c[0]||(c[0]=h("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[h("span",{class:"flex items-center gap-1.5"},[h("i",{class:"h-3 w-3 rounded-mark bg-accent"}),O("home slot")])],-1)),T(Dn,{items:f(n)},null,8,["items"])]),default:D(()=>[h("div",SS,[h("ol",$S,[(w(!0),C(te,null,ce(t.buckets,(d,p)=>(w(),C("li",{key:p,"data-bucket":p,"data-state":d.state,"data-home":p===t.homeIndex?"true":void 0,"data-probing":p===t.probeIndex?"true":void 0,class:fe(["grid grid-cols-[2.25rem_1.75rem_minmax(0,1fr)] items-center gap-2 rounded-lg px-1 py-1 transition-colors",l(p)])},[h("span",{"data-home":p===t.homeIndex?"true":void 0,class:fe(["rounded-md py-1 text-center font-mono text-xs tabular-nums",p===t.homeIndex?"bg-accent font-bold text-accent-ink":"text-ink-muted"])},M(p),11,CS),o(p)!==null?(w(),C("span",{key:0,"data-probe-order":o(p),class:"rounded-md bg-tone-probe/80 py-0.5 text-center font-mono text-[10px] font-bold text-tone-probe-ink",title:t.chaining?"links walked":"probe number"},M(t.chaining?"↓":"")+M(o(p)),9,AS)):(w(),C("span",TS)),h("div",OS,[(w(!0),C(te,null,ce(d.entries,(m,b)=>(w(),C("span",{key:m.key,"data-role":"entry","data-key":m.key,"data-link-state":i(m.key)?"resolved":r(p,b)?"cursor":void 0,class:fe(["inline-flex max-w-full items-center gap-1 truncate rounded-full border px-2 py-0.5 font-mono text-xs",i(m.key)?`${f(Ye).settled} bg-tone-settled/20 font-bold ${f(Tn).settled}`:r(p,b)?`${f(Ye).probe} bg-tone-probe/30 font-bold ${f(Tn).probe}`:"border-line bg-surface-raised text-ink-muted"])},M(m.key),11,_S))),128)),d.state==="tombstone"?(w(),C("span",{key:0,"data-role":"tombstone",class:fe(`inline-flex items-center gap-1 rounded-full border border-dashed px-2 py-0.5 font-mono text-xs ${f(Ye).rejected} ${f(Tn).rejected}`)},"✕ deleted",2)):d.entries.length===0?(w(),C("span",MS,"—")):re("",!0)])],10,ES))),128))])])]),_:1}))}}),jS={class:"grid gap-4 lg:grid-cols-[minmax(0,360px)_1fr]"},IS={class:"flex flex-col gap-4"},DS={class:"flex flex-col gap-4"},LS=Z({__name:"HashTableView",setup(t){const e=Iv(),n=ws();Te(e.strategyKey,()=>{e.isDone.value&&e.reset()});const s=B(null);function o(){const p=e.forceCollision();s.value=`Collision forced — 3 keys were queued to land in bucket ${p}.`}function a(){e.clearScript(),s.value=null}const r=$(()=>e.strategyKey.value==="chaining"),i={idle:"Press Run or Step to begin.",hashing:"Hashing the key to find its home slot.",probing:"Collision — walking the probe sequence.",inserted:"Inserted.",updated:"Key already present — value overwritten.",found:"Found.","not-found":"Not found.",deleted:"Deleted.",resizing:"Load factor exceeded the threshold — growing the table.",rehashed:"Rehashing an existing key into the grown table."},l={idle:"neutral",hashing:"neutral",probing:"warn",inserted:"good",updated:"good",found:"good","not-found":"bad",deleted:"good",resizing:"warn",rehashed:"neutral"},u=$(()=>e.view.op!==null),c=$(()=>u.value?i[e.view.phase]:null),d=$(()=>{if(!u.value)return[];const p=e.view,m=[{label:"Operation",value:p.op??"—"},{label:"Key",value:p.key??"—"}];return p.hash!==null&&m.push({label:"Hash",value:String(p.hash)}),p.homeIndex!==null&&m.push({label:"Home index",value:String(p.homeIndex)}),p.probeIndex!==null&&m.push({label:"Probe index",value:String(p.probeIndex)}),m.push({label:"Probes this op",value:String(p.probeSeq.length)}),m.push({label:"Phase",value:p.phase,tone:l[p.phase]}),m});return(p,m)=>(w(),C("div",jS,[h("div",IS,[T(Rn,{modelValue:f(e).strategyKey.value,"onUpdate:modelValue":m[0]||(m[0]=b=>f(e).strategyKey.value=b),algorithms:f(la),columns:2,disabled:!f(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),f(n)?re("",!0):(w(),W(H0,{key:0})),T(Q0,{capacity:f(e).capacity.value,"effective-capacity":f(e).startCapacity.value,threshold:f(e).threshold.value,"active-threshold":f(e).activeThreshold.value,"hash-fn-key":f(e).hashFnKey.value,speed:f(e).speed.value,status:f(e).status.value,"can-edit":f(e).canEdit.value,"is-running":f(e).isRunning.value,"is-paused":f(e).isPaused.value,"onUpdate:capacity":m[1]||(m[1]=b=>f(e).capacity.value=b),"onUpdate:threshold":m[2]||(m[2]=b=>f(e).threshold.value=b),"onUpdate:hashFnKey":m[3]||(m[3]=b=>f(e).hashFnKey.value=b),"onUpdate:speed":m[4]||(m[4]=b=>f(e).speed.value=b),onRun:m[5]||(m[5]=b=>f(e).run()),onPause:m[6]||(m[6]=b=>f(e).pause()),onReset:m[7]||(m[7]=b=>f(e).reset()),onStep:m[8]||(m[8]=b=>f(e).stepForward())},null,8,["capacity","effective-capacity","threshold","active-threshold","hash-fn-key","speed","status","can-edit","is-running","is-paused"]),T(fS,{script:f(e).script.value,"can-edit":f(e).canEdit.value,seed:f(e).seed.value,notice:s.value,onAdd:f(e).addOp,onRemove:f(e).removeOp,onClear:m[9]||(m[9]=b=>a()),onBulkLoad:m[10]||(m[10]=b=>f(e).bulkLoad()),onForceCollision:m[11]||(m[11]=b=>o()),"onUpdate:seed":m[12]||(m[12]=b=>f(e).seed.value=b),onRandomizeSeed:m[13]||(m[13]=b=>f(e).randomizeSeed())},null,8,["script","can-edit","seed","notice","onAdd","onRemove"]),T(xn,{cursor:f(e).cursor.value,"buffered-count":f(e).bufferedCount.value,"fully-buffered":f(e).fullyBuffered.value,"can-step-back":f(e).canStepBack.value,"can-step-forward":f(e).canStepForward.value,onSeek:m[14]||(m[14]=b=>f(e).seek(b)),onStepBack:m[15]||(m[15]=b=>f(e).stepBack()),onStepForward:m[16]||(m[16]=b=>f(e).stepForward()),onSkipToEnd:m[17]||(m[17]=b=>f(e).skipToEnd())},null,8,["cursor","buffered-count","fully-buffered","can-step-back","can-step-forward"])]),h("div",DS,[T(kS,{size:f(e).view.size,capacity:f(e).view.capacity,"load-factor":f(e).view.loadFactor,threshold:f(e).activeThreshold.value,probes:f(e).stats.probes,collisions:f(e).stats.collisions,resizes:f(e).stats.resizes,"avg-probes":f(e).avgProbes.value},null,8,["size","capacity","load-factor","threshold","probes","collisions","resizes","avg-probes"]),T(RS,{class:"flex-1",buckets:f(e).buckets.value,"home-index":f(e).view.homeIndex,"probe-index":f(e).view.probeIndex,"probe-seq":f(e).view.probeSeq,phase:f(e).view.phase,"active-key":f(e).view.key,chaining:r.value},null,8,["buckets","home-index","probe-index","probe-seq","phase","active-key","chaining"]),T(Kr,{title:"Why this step",headline:c.value,formula:f(e).view.explain,rows:d.value},null,8,["headline","formula","rows"]),T(ca,{lines:f(e).pseudocodeLines.value,"active-line":f(e).activeLine.value,source:f(e).sourceCode.value.text,"source-file":f(e).sourceCode.value.file,"active-source-lines":f(e).activeSourceLines.value},null,8,["lines","active-line","source","source-file","active-source-lines"])])]))}}),qc=[{name:"midnight",label:"Midnight",blurb:"Deep blue-black with a single cyan accent.",dark:!0,group:"Core"},{name:"daylight",label:"Daylight",blurb:"Clean and bright, crisp hairlines.",dark:!1,group:"Core"},{name:"neon",label:"Neon",blurb:"Near-black with acid mint and a glow.",dark:!0,group:"Expressive"},{name:"pastel",label:"Pastel",blurb:"Warm paper, soft fills, inked borders.",dark:!1,group:"Expressive"},{name:"mono",label:"Monochrome",blurb:"One hue. State reads as texture and outline.",dark:!0,group:"Expressive"},{name:"terminal",label:"Terminal",blurb:"Amber phosphor, square corners, all mono.",dark:!0,group:"Expressive"},{name:"paper",label:"Paper",blurb:"Risograph spot inks on off-white stock.",dark:!1,group:"Expressive"},{name:"contrast",label:"High Contrast",blurb:"Maximum contrast, colourblind-safe states.",dark:!0,group:"Accessible"}],Kc="midnight",PS=new Set(qc.map(t=>t.name));function Gc(t){return typeof t=="string"&&PS.has(t)}function Wc(t){return t==="dark"?"midnight":t==="light"?"daylight":Gc(t)?t:Kc}const Xc="algoviz-theme";function NS(){try{return Wc(localStorage.getItem(Xc))}catch{return Kc}}const Bo=B(NS());function Al(t=!0){if(document.documentElement.setAttribute("data-theme",Bo.value),!!t)try{localStorage.setItem(Xc,Bo.value)}catch{}}function Wr(){function t(n,s={}){Bo.value=n,Al(s.persist??!0)}function e(){Al()}return{theme:Bo,themes:qc,setTheme:t,initTheme:e}}const BS=["href"],FS=Z({__name:"EmbedBrand",props:{category:{},query:{}},setup(t){const e=t,n=Lr(),s=$(()=>{const{brand:o,...a}=e.query;return n.resolve({name:e.category,query:a}).href});return(o,a)=>(w(),C("a",{href:s.value,target:"_blank",rel:"noopener","data-testid":"embed-brand",class:"pointer-events-auto absolute bottom-2 right-2 rounded-lg border border-line bg-surface/90 px-2 py-1 text-2xs font-medium text-ink-muted shadow-sm transition-colors hover:text-accent"}," Powered by AlgoViz ↗ ",8,BS))}}),VS={key:0,class:"embed-shell relative","data-testid":"embed-shell"},HS=Z({__name:"EmbedView",setup(t){const e=Yu(),n=Lr(),s=$(()=>String(e.params.category??"")),o=$(()=>qS.find(u=>u.name===s.value)),a=$(()=>{var u;return(u=o.value)==null?void 0:u.component});o.value===void 0&&n.replace("/");const r=u=>Gc(u)||u==="light"||u==="dark",i=$(()=>e.query.theme);typeof i.value=="string"&&r(i.value)&&Wr().setTheme(Wc(i.value),{persist:!1});const l=$(()=>e.query.brand!=="0");return(u,c)=>a.value?(w(),C("div",VS,[(w(),W(cu(a.value))),l.value?(w(),W(FS,{key:0,category:s.value,query:f(e).query},null,8,["category","query"])):re("",!0)])):re("",!0)}}),US=(t,e)=>{const n=t.__vccOpts||t;for(const[s,o]of e)n[s]=o;return n},zS=US(HS,[["__scopeId","data-v-d48216da"]]),On=[{path:"/sorting",name:"sorting",component:Ny,meta:{label:"Sorting",pitch:"Watch bars compare and swap their way into order.",count:Object.keys(us).length}},{path:"/searching",name:"searching",component:tw,meta:{label:"Searching",pitch:"Narrow down a target and see how many probes it takes.",count:Object.keys(sa).length}},{path:"/dp",name:"dp",component:zk,meta:{label:"DP",pitch:"Fill a table cell by cell and trace the answer back out of it.",count:Object.keys(Jt).length}},{path:"/pathfinding",name:"pathfinding",component:yw,meta:{label:"Pathfinding",pitch:"Paint walls on a grid and race algorithms to the exit.",count:Object.keys(oa).length}},{path:"/bst",name:"bst",component:Bw,meta:{label:"BST",pitch:"Insert, search and delete nodes in a binary search tree."}},{path:"/heap",name:"heap",component:rx,meta:{label:"Heap",pitch:"Sift values up and down to keep the heap property."}},{path:"/graph",name:"graph",component:Mx,meta:{label:"Graph",pitch:"Traverse nodes and edges breadth- or depth-first.",count:Object.keys(aa).length}},{path:"/mst",name:"mst",component:V0,meta:{label:"Union-Find & MST",pitch:"Merge disjoint sets, then grow a minimum spanning tree from them.",count:Object.keys(ra).length}},{path:"/hashing",name:"hashing",component:LS,meta:{label:"Hashing",pitch:"Watch keys collide, probe, and rehash as the table fills up.",count:Object.keys(la).length}},{path:"/concurrency",name:"concurrency",component:tk,meta:{label:"Concurrency",pitch:"Find the exact thread interleaving that breaks the invariant.",count:Object.keys(Gs).length}},{path:"/sandbox",name:"sandbox",component:b1,meta:{label:"Sandbox",pitch:"Write your own algorithm and watch it run, safely isolated."}}],qS=On,KS=[{path:"/",name:"landing",component:wg,meta:{label:"Home",pitch:""}},...On,{path:"/embed/:category",name:"embed",component:zS,meta:{label:"Embed",pitch:"",embed:!0}},{path:"/:pathMatch(.*)*",redirect:"/"}],Yc=Ah({history:ih("/algoviz/preview/claude-accuracy-fixes/"),routes:KS}),GS={class:"relative"},WS=["aria-expanded","title"],XS={class:"hidden text-sm font-semibold sm:inline"},YS={class:"sr-only"},JS={class:"px-2 pb-1 pt-2 text-[0.65rem] font-semibold uppercase tracking-wider text-ink-faint"},QS=["aria-selected","tabindex","onClick"],ZS=["data-theme"],e$={class:"min-w-0 flex-1"},t$={class:"block text-sm font-semibold text-ink"},n$={class:"block truncate text-xs text-ink-muted"},s$={key:0,"aria-hidden":"true",class:"shrink-0 text-accent"},o$=Z({__name:"ThemePicker",setup(t){const{theme:e,themes:n,setTheme:s}=Wr(),o=B(!1),a=B(null),r=B(null),i=B(0),l=$(()=>n.find(v=>v.name===e.value)??n[0]),u=$(()=>{const v=[];for(const x of n){const S=v.find(E=>E.label===x.group);S?S.items.push(x):v.push({label:x.group,items:[x]})}return v}),c=$(()=>u.value.flatMap(v=>v.items));function d(v){const x=c.value.length;i.value=(v%x+x)%x,ms(()=>{var E,R;const S=(E=a.value)==null?void 0:E.querySelectorAll('[role="option"]');(R=S==null?void 0:S[i.value])==null||R.focus()})}function p(){o.value=!o.value,o.value&&d(c.value.findIndex(v=>v.name===e.value))}function m(v=!0){var x;o.value&&(o.value=!1,v&&((x=r.value)==null||x.focus()))}function b(v){s(v),m()}function g(v){switch(v.key){case"ArrowDown":v.preventDefault(),d(i.value+1);break;case"ArrowUp":v.preventDefault(),d(i.value-1);break;case"Home":v.preventDefault(),d(0);break;case"End":v.preventDefault(),d(c.value.length-1);break;case"Escape":v.preventDefault(),m();break}}function y(v){var S,E;const x=v.target;(S=a.value)!=null&&S.contains(x)||(E=r.value)!=null&&E.contains(x)||m(!1)}return Te(o,v=>{v?document.addEventListener("pointerdown",y):document.removeEventListener("pointerdown",y)}),lu(()=>document.removeEventListener("pointerdown",y)),(v,x)=>(w(),C("div",GS,[h("button",{ref_key:"trigger",ref:r,type:"button",class:"flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-ink-muted transition-colors hover:text-accent","aria-haspopup":"listbox","aria-expanded":o.value,title:`Theme: ${l.value.label}`,onClick:p},[x[0]||(x[0]=h("span",{class:"flex gap-0.5","aria-hidden":"true"},[h("i",{class:"h-4 w-1.5 rounded-sm bg-accent"}),h("i",{class:"h-4 w-1.5 rounded-sm bg-tone-probe"}),h("i",{class:"h-4 w-1.5 rounded-sm bg-tone-settled"})],-1)),h("span",XS,M(l.value.label),1),h("span",YS,"Change theme, currently "+M(l.value.label),1)],8,WS),o.value?(w(),C("div",{key:0,ref_key:"listbox",ref:a,role:"listbox","aria-label":"Theme",class:"absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-surface-raised p-1.5 shadow-xl",onKeydown:g},[(w(!0),C(te,null,ce(u.value,S=>(w(),C(te,{key:S.label},[h("p",JS,M(S.label),1),(w(!0),C(te,null,ce(S.items,E=>{var R;return w(),C("button",{key:E.name,role:"option",type:"button","aria-selected":E.name===f(e),tabindex:((R=c.value[i.value])==null?void 0:R.name)===E.name?0:-1,class:"flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-surface-alt focus:bg-surface-alt focus:outline-none",onClick:j=>b(E.name)},[h("span",{"data-theme":E.name,class:"flex shrink-0 gap-px overflow-hidden rounded-md border border-line bg-canvas p-1","aria-hidden":"true"},[...x[1]||(x[1]=[h("i",{class:"h-5 w-2 rounded-sm bg-surface"},null,-1),h("i",{class:"h-5 w-2 rounded-sm bg-accent"},null,-1),h("i",{class:"h-5 w-2 rounded-sm bg-tone-probe"},null,-1),h("i",{class:"h-5 w-2 rounded-sm bg-tone-settled"},null,-1)])],8,ZS),h("span",e$,[h("span",t$,M(E.label),1),h("span",n$,M(E.blurb),1)]),E.name===f(e)?(w(),C("span",s$,"✓")):re("",!0)],8,QS)}),128))],64))),128))],544)):re("",!0)]))}}),a$={key:0,class:"border-b border-line"},r$={class:"mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4"},i$={key:1,class:"border-b border-line","aria-label":"Categories"},l$={class:"mx-auto max-w-6xl px-4 sm:px-6"},u$={class:"-mb-px flex gap-1 overflow-x-auto"},c$={key:0,class:"mt-10 border-t border-line pt-5 text-xs text-ink-faint"},d$=Z({__name:"App",setup(t){const e=ws();return(n,s)=>(w(),C("div",{class:fe(f(e)?"":"min-h-screen")},[f(e)?re("",!0):(w(),C("header",a$,[h("div",r$,[T(f(Ks),{to:"/",class:"group flex items-baseline gap-2.5"},{default:D(()=>[...s[0]||(s[0]=[h("span",{class:"font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"},"AlgoViz",-1),h("span",{"aria-hidden":"true",class:"h-4 w-px bg-line-strong"},null,-1),h("span",{class:"hidden text-2xs uppercase text-ink-faint sm:inline"}," Algorithm Visualizer ",-1)])]),_:1}),T(o$)])])),f(e)?re("",!0):(w(),C("nav",i$,[h("div",l$,[h("ul",u$,[(w(!0),C(te,null,ce(f(On),o=>(w(),C("li",{key:o.path,class:"shrink-0"},[T(f(Ks),{to:o.path,class:fe(["block whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors",n.$route.path===o.path?"border-accent text-accent":"border-transparent text-ink-muted hover:border-line-strong hover:text-ink"])},{default:D(()=>{var a;return[O(M((a=o.meta)==null?void 0:a.label),1)]}),_:2},1032,["to","class"])]))),128))])])])),h("main",{class:fe(f(e)?"p-3":"mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8")},[T(f(Xu)),f(e)?re("",!0):(w(),C("footer",c$," Every algorithm here is a generator that yields a snapshot after each meaningful step — nothing is pre-rendered. "))],2)],2))}});Wr().initTheme();const p$=new Set(On.map(t=>t.name));mc().trackLastVisited(Yc,t=>p$.has(t));wf(d$).use(Yc).mount("#app");
