import{a as ce,e as pe,b as G,f as me,u as fe,g as ge,r as Z,_ as q}from"./tones-pSeRja-J.js";import{c as M,k as S,l as K,B as be,d as I,o as b,a as N,w,e as i,n as he,h as R,r as ee,F as W,t as v,f as x,i as o,u as ye,b as $,g as T,m as J,p as ve,j as xe,s as we,q as ke}from"./index-C4Qjs5Ug.js";import{_ as Se}from"./AvExplainer.vue_vue_type_script_setup_true_lang-BNociApz.js";import{_ as U}from"./AvButton.vue_vue_type_script_setup_true_lang-D9pmJFiM.js";import{_ as Ae,b as Ee,c as Me}from"./AvStatCell.vue_vue_type_script_setup_true_lang-e3TaRTND.js";import{_ as Re}from"./AvTextField.vue_vue_type_script_setup_true_lang-e-bLCKUy.js";import{d as $e}from"./index-BL_Jhdyg.js";import{_ as je}from"./SortStage.vue_vue_type_script_setup_true_lang-D_jZhXj_.js";import{_ as Ce}from"./StatsDisplay.vue_vue_type_script_setup_true_lang-ClUT2bwO.js";import"./AvLegend.vue_vue_type_script_setup_true_lang-CU0v-mFi.js";import"./AvStatusPill.vue_vue_type_script_setup_true_lang-DVoVYlou.js";const te=6e3;function Te(t){let e="";for(const l of t)e+=String.fromCharCode(l);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Ne(t){const e=t.replace(/-/g,"+").replace(/_/g,"/");try{const l=atob(e),n=new Uint8Array(l.length);for(let r=0;r<l.length;r++)n[r]=l.charCodeAt(r);return n}catch{return}}function ze(t){return t.length>te?null:Te(new TextEncoder().encode(t))}function Le(t){const e=Ne(t);if(e!==void 0)try{const l=new TextDecoder("utf-8",{fatal:!0}).decode(e);return l.length>te?void 0:l}catch{return}}const P=2e4,Be=3e3,De=5e3,Fe=250,F=500,ne=5,Y=60,ae=22,se=60,X=`// Write any sorting algorithm you like.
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
`,Q={size:ae,speed:se};function Ie(t){return{src:{ref:t.source,encode:e=>e===X?null:ze(e),decode:Le,debounceMs:400},size:{ref:t.size,encode:e=>e===Q.size?null:String(e),decode:e=>G(e,ne,Y),debounceMs:250},speed:{ref:t.speed,encode:e=>e===Q.speed?null:String(e),decode:e=>G(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:pe,decode:ce}}}const Ue=`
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
`,Oe="<\/script>",_e=`<!doctype html>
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
${Oe}
</body>
</html>`;function D(t){return typeof t=="number"&&Number.isFinite(t)}function V(t,e,l){if(t===void 0)return[];if(!Array.isArray(t))return`${l} must be an array of indices`;if(t.length>F)return`${l} has too many entries`;const n=[];for(const r of t){if(!D(r)||!Number.isInteger(r))return`${l} must contain whole numbers`;if(r<0||r>=e)return`${l} contains index ${r}, outside the array (0..${e-1})`;n.push(r)}return n}function Ve(t){if(t===null||typeof t!="object")return{ok:!1,reason:"step is not an object"};const e=t;if(!Array.isArray(e.array))return{ok:!1,reason:"step.array must be an array"};if(e.array.length>F)return{ok:!1,reason:`step.array has ${e.array.length} entries, over the ${F} limit`};const l=[];for(const m of e.array){if(!D(m))return{ok:!1,reason:"step.array must contain finite numbers"};l.push(m)}const n=V(e.comparing,l.length,"step.comparing");if(typeof n=="string")return{ok:!1,reason:n};const r=V(e.swapping,l.length,"step.swapping");if(typeof r=="string")return{ok:!1,reason:r};const f=V(e.sorted,l.length,"step.sorted");if(typeof f=="string")return{ok:!1,reason:f};if(e.comparisons!==void 0&&!D(e.comparisons))return{ok:!1,reason:"step.comparisons must be a number"};if(e.swaps!==void 0&&!D(e.swaps))return{ok:!1,reason:"step.swaps must be a number"};const s={array:l,comparing:n,swapping:r,sorted:f,comparisons:Math.max(0,Math.floor(e.comparisons??0)),swaps:Math.max(0,Math.floor(e.swaps??0)),done:e.done===!0};return D(e.line)&&e.line>=0&&(s.line=Math.floor(e.line)),{ok:!0,step:s}}class re extends Error{constructor(e){super(e),this.name="SandboxError"}}function*Xe(t){for(const e of t)yield e}function qe(t){const e=t.maxSteps??P,l=t.maxMs??Be,n=t.silenceMs??De,r=[];let f=0,s=null;const m=Date.now();let a=null,u=null,p=!1,g,h;const A=new Promise((y,k)=>{g=y,h=k});function C(){var y;if(u!==null&&(clearTimeout(u),u=null),window.removeEventListener("message",d),a){try{(y=a.contentWindow)==null||y.postMessage({type:"sandbox:kill"},"*")}catch{}a.remove(),a=null}}function j(y){p||(p=!0,C(),g({steps:r,reason:y,rejected:f,firstRejectReason:s,elapsedMs:Date.now()-m}))}function z(y){p||(p=!0,C(),h(new re(y)))}function L(){u!==null&&clearTimeout(u),u=setTimeout(()=>j("watchdog"),n)}function d(y){if(!a||y.source!==a.contentWindow)return;const k=y.data;if(!(!k||typeof k!="object"||typeof k.type!="string"))switch(L(),k.type){case"sandbox:steps":{if(!Array.isArray(k.steps))return;for(const O of k.steps){const B=Ve(O);if(!B.ok){f+=1,s===null&&(s=B.reason);continue}r.push(B.step)}return}case"sandbox:done":j(k.reason);return;case"sandbox:error":z(k.message||"The sandbox reported an unknown error.");return;default:return}}return window.addEventListener("message",d),a=document.createElement("iframe"),a.setAttribute("sandbox","allow-scripts"),a.setAttribute("aria-hidden","true"),a.setAttribute("title","Algorithm sandbox runner"),a.style.cssText="position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none;left:-9999px;",a.srcdoc=_e,a.addEventListener("load",()=>{var y;p||!a||(y=a.contentWindow)==null||y.postMessage({type:"sandbox:run",workerSource:Ue,code:t.code,input:Array.from(t.input,Number),maxSteps:e,maxMs:l,batchSize:Fe,arrayCap:F},"*")}),document.body.appendChild(a),L(),{result:A,cancel:()=>j("cancelled")}}function We(t){switch(t.reason){case"watchdog":return"Force-stopped: the snippet stopped responding without yielding anything — that is what a loop with no yield inside it looks like. The worker was terminated; this page was never blocked.";case"step-budget":case"time-budget":return"Stopped at the budget before the snippet yielded a single snapshot.";case"cancelled":return"Cancelled before the snippet yielded anything.";default:return t.rejected>0?`Every snapshot was rejected. First problem: ${t.firstRejectReason}`:"The snippet ran but never yielded a snapshot. Use `yield` to draw a frame."}}function Pe(){const t=S(X),e=S(ae),l=S(se),n=S(Z()),r=S("idle"),f=S(null),s=S(null),m=be([]);let a=null;const u=S([]),p=S([]),g=K({comparing:[],swapping:[],sorted:[]}),h=K({comparisons:0,swaps:0}),A=S(1);function C(){g.comparing=[],g.swapping=[],g.sorted=[]}function j(){h.comparisons=0,h.swaps=0}function z(){const c=ge(n.value);u.value=Array.from({length:e.value},()=>c.int(1,99)),p.value=[...u.value],L()}function L(){let c=1;for(const E of u.value)E>c&&(c=E);for(const E of m.value)for(const H of E.array)H>c&&(c=H);A.value=c}const d=me({speed:l,createGenerator:()=>m.value.length===0?null:(p.value=[...u.value],C(),j(),Xe(m.value)),applyStep:c=>{p.value=c.array,g.comparing=c.comparing,g.swapping=c.swapping,g.sorted=c.sorted,h.comparisons=c.comparisons,h.swaps=c.swaps},clearStep:()=>{p.value=[...u.value],C(),j()}});function y(){m.value=[],d.reset(),L()}function k(){_(),z(),y(),r.value="idle",f.value=null,s.value=null}function O(){n.value=Z(),k()}async function B(){_(),f.value=null,s.value=null,r.value="executing",m.value=[],d.reset();const c=qe({code:t.value,input:u.value});a=c;try{const E=await c.result;if(a!==c)return;if(m.value=E.steps,s.value=E,L(),E.steps.length===0){r.value="error",f.value=We(E);return}r.value="ready",d.run()}catch(E){if(a!==c)return;r.value="error",f.value=E instanceof re?E.message:"The sandbox failed to start."}finally{a===c&&(a=null)}}function _(){a&&(a.cancel(),a=null)}function oe(){t.value=X}const{hydrated:ie}=fe(Ie({source:t,size:e,speed:l,seed:n})),le=ie.has("src");z();const ue=M(()=>s.value!==null&&s.value.reason!=="complete"&&m.value.length>0),de=M(()=>{const c=s.value;if(!c)return null;switch(c.reason){case"complete":return null;case"step-budget":return`Stopped at the ${P.toLocaleString()}-step budget — the snippet never finished.`;case"time-budget":return"Stopped at the time budget — the snippet was still running.";case"watchdog":return"Force-stopped: the sandbox went silent, which is what a loop that never yields looks like.";case"cancelled":return"Cancelled.";default:return null}});return{source:t,size:e,speed:l,seed:n,phase:r,error:f,lastRun:s,truncated:ue,stopLabel:de,stepsCollected:M(()=>m.value.length),fromSharedLink:le,array:p,baseArray:u,highlights:g,stats:h,maxValue:A,status:d.status,isRunning:d.isRunning,isPaused:d.isPaused,isDone:d.isDone,canEdit:d.canEdit,elapsedMs:d.elapsedMs,stepCount:d.stepCount,cursor:d.cursor,bufferedCount:d.bufferedCount,fullyBuffered:d.fullyBuffered,current:d.current,canStepBack:d.canStepBack,canStepForward:d.canStepForward,activeLine:M(()=>{var c;return((c=d.current.value)==null?void 0:c.line)??null}),execute:B,cancel:_,regenerate:k,randomizeSeed:O,resetSource:oe,run:d.run,pause:d.pause,reset:d.reset,stepForward:d.stepForward,stepBack:d.stepBack,seek:d.seek,skipToEnd:d.skipToEnd}}const Ye={class:"relative flex max-h-[420px] min-h-[260px] overflow-hidden rounded-xl bg-surface-alt font-mono text-xs"},He={"aria-hidden":"true",class:"select-none overflow-hidden border-r border-line bg-surface-alt py-3 text-right",style:{minWidth:"2.75rem"}},Ge=["value","disabled"],Ze=I({__name:"CodeEditor",props:{modelValue:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(t,{emit:e}){const l=t,n=e,r=S(null),f=M(()=>{const g=l.modelValue.split(`
`).length;return Array.from({length:g},(h,A)=>A+1)}),s=S(0);function m(g){s.value=g.target.scrollTop}const a=S(!1);function u(g){if(g.key==="Escape"){a.value=!0;return}if(g.key!=="Tab"||a.value)return;g.preventDefault();const h=r.value;if(!h)return;const{selectionStart:A,selectionEnd:C,value:j}=h,z=`${j.slice(0,A)}  ${j.slice(C)}`;n("update:modelValue",z),requestAnimationFrame(()=>{h.selectionStart=h.selectionEnd=A+2})}function p(g){a.value=!1,n("update:modelValue",g.target.value)}return(g,h)=>(b(),N(q,{title:"Your algorithm"},{header:w(()=>[...h[0]||(h[0]=[i("span",{class:"text-[11px] text-ink-faint"}," Tab indents · Esc then Tab to leave ",-1)])]),default:w(()=>[i("div",Ye,[i("div",He,[i("div",{style:he({transform:`translateY(${-s.value}px)`})},[(b(!0),R(W,null,ee(f.value,A=>(b(),R("div",{key:A,class:"px-2 leading-5 text-ink-faint"},v(A),1))),128))],4)]),i("textarea",{ref_key:"textarea",ref:r,value:t.modelValue,disabled:t.disabled,wrap:"off",spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off","aria-label":"Algorithm source code",class:"flex-1 resize-none bg-transparent p-3 leading-5 text-ink outline-none disabled:opacity-60",onInput:p,onKeydown:u,onScroll:m},null,40,Ge)])]),_:1}))}}),Ke={class:"mb-4 overflow-x-auto"},Je={class:"w-full border-collapse text-left text-xs"},Qe={class:"py-1.5 pr-3 font-mono font-semibold text-ink"},et={class:"py-1.5 pr-3 font-mono text-ink-faint"},tt={class:"py-1.5 text-ink-muted"},nt={class:"mb-4 list-disc space-y-1.5 pl-5 text-ink-muted"},at=I({__name:"SandboxGuide",setup(t){const e=[{name:"array",type:"number[]",note:"Required. The values as they stand right now."},{name:"comparing",type:"number[]",note:"Indices to mark as being compared. Defaults to none."},{name:"swapping",type:"number[]",note:"Indices to mark as swapping."},{name:"sorted",type:"number[]",note:"Indices to mark as sorted — settled for good."},{name:"comparisons",type:"number",note:"Shown in Stats. Your own running count."},{name:"swaps",type:"number",note:"Shown in Stats."},{name:"done",type:"boolean",note:"true on the final snapshot only. Ends the run."}];return(l,n)=>(b(),N(Se,{"remember-as":"sandbox",title:"How this works",summary:"Write a generator, yield a snapshot per frame. Read this first — the shape is strict.","start-open":""},{default:w(()=>[n[4]||(n[4]=i("p",{class:"mb-3 text-ink-muted"},[x(" Your code runs in a sandboxed frame on its own thread, and everything it "),i("code",{class:"font-mono text-xs"},"yield"),x("s is drawn on the chart to the right. It is the same contract every built-in algorithm here uses, so anything you write plays back with the same scrubber, speed control and step history. ")],-1)),n[5]||(n[5]=i("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Required shape ",-1)),n[6]||(n[6]=i("pre",{class:"mb-4 overflow-x-auto rounded-xl bg-surface-alt p-3 font-mono text-[11px] leading-5 text-ink"},[i("code",null,`// name and function* are both required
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
}`)],-1)),n[7]||(n[7]=i("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Snapshot fields ",-1)),i("div",Ke,[i("table",Je,[i("tbody",null,[(b(),R(W,null,ee(e,r=>i("tr",{key:r.name,class:"border-b border-line last:border-0"},[i("td",Qe,v(r.name),1),i("td",et,v(r.type),1),i("td",tt,v(r.note),1)])),64))])])]),n[8]||(n[8]=i("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Rules worth knowing ",-1)),i("ul",nt,[n[0]||(n[0]=i("li",null,[i("b",null,"JavaScript only."),x(" The runner evaluates JS — other languages and WebAssembly are not supported. ")],-1)),n[1]||(n[1]=i("li",null,[x(" Highlight indices must be whole numbers "),i("b",null,"inside"),x(" the array. An out-of-range index is rejected rather than clamped, because a clamped index quietly highlights the wrong bar. ")],-1)),n[2]||(n[2]=i("li",null," A rejected snapshot is skipped and reported in the Sandbox panel with the reason — the run keeps going. ",-1)),n[3]||(n[3]=i("li",null,[x(" Helper functions are fine. Only "),i("code",{class:"font-mono text-xs"},"run"),x(" is special. ")],-1)),i("li",null," Limits: "+v(o(P).toLocaleString())+" snapshots per run, arrays up to "+v(o(F))+" entries (the size slider stops at "+v(o(Y))+"). ",1)]),n[9]||(n[9]=i("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why it is safe to run a link someone sent you ",-1)),n[10]||(n[10]=i("p",{class:"mb-2 text-ink-muted"}," Code executes inside an isolated frame with no access to this page — not its DOM, its storage, or its cookies — and on a separate thread, so even an infinite loop cannot freeze the tab. A run that stops responding is terminated automatically. ",-1)),n[11]||(n[11]=i("p",{class:"text-ink-faint"},[x(" One honest limitation: isolation stops shared code touching "),i("em",null,"this app"),x(", but it can still make network requests, the same as any script on any page you open. Treat a shared snippet the way you would treat any link. ")],-1))]),_:1}))}}),st={class:"flex flex-col gap-3"},rt={class:"grid grid-cols-2 gap-2"},ot={class:"grid grid-cols-2 gap-2"},it=I({__name:"SandboxControls",props:J({executing:{type:Boolean},canEdit:{type:Boolean},seed:{}},{size:{required:!0},sizeModifiers:{}}),emits:J(["execute","cancel","randomize","reset-source","update:seed"],["update:size"]),setup(t,{emit:e}){const l=ye(t,"size"),n=e;function r(f){const s=Number(f);Number.isInteger(s)&&n("update:seed",s)}return(f,s)=>(b(),N(q,{title:"Run"},{default:w(()=>[i("div",st,[i("div",rt,[$(U,{variant:"primary",class:"col-span-2",disabled:t.executing,onClick:s[0]||(s[0]=m=>n("execute"))},{default:w(()=>[x(v(t.executing?"Running in sandbox…":"▶ Run in sandbox"),1)]),_:1},8,["disabled"]),t.executing?(b(),N(U,{key:0,variant:"danger",class:"col-span-2",onClick:s[1]||(s[1]=m=>n("cancel"))},{default:w(()=>[...s[5]||(s[5]=[x(" Stop ",-1)])]),_:1})):T("",!0)]),$(Ae,{modelValue:l.value,"onUpdate:modelValue":s[2]||(s[2]=m=>l.value=m),label:"Input size",min:o(ne),max:o(Y),disabled:!t.canEdit||t.executing},null,8,["modelValue","min","max","disabled"]),$(Re,{label:"Seed",monospace:"","model-value":String(t.seed),disabled:!t.canEdit||t.executing,"onUpdate:modelValue":r},null,8,["model-value","disabled"]),i("div",ot,[$(U,{variant:"quiet",disabled:!t.canEdit||t.executing,onClick:s[3]||(s[3]=m=>n("randomize"))},{default:w(()=>[...s[6]||(s[6]=[x(" New seed ",-1)])]),_:1},8,["disabled"]),$(U,{variant:"quiet",disabled:t.executing,onClick:s[4]||(s[4]=m=>n("reset-source"))},{default:w(()=>[...s[7]||(s[7]=[x(" Starter code ",-1)])]),_:1},8,["disabled"])])])]),_:1}))}}),lt={key:0,class:"mb-3 rounded-lg bg-accent-soft px-3 py-2 text-xs text-accent"},ut={key:1,class:"text-sm text-danger"},dt={key:0,class:"mb-2 text-sm text-warn"},ct={key:1,class:"nums text-sm text-ink-muted"},pt={key:0},mt={key:2,class:"text-sm text-ink-muted"},ft={key:3,class:"nums mt-2 text-xs text-warn"},gt=I({__name:"SandboxStatus",props:{phase:{},error:{},stopLabel:{},stepsCollected:{},rejected:{},firstRejectReason:{},elapsedMs:{},fromSharedLink:{type:Boolean}},setup(t){const e=t,l=M(()=>e.phase==="error"?"error":e.stopLabel||e.rejected>0?"warn":e.phase==="ready"?"ok":"idle"),n=M(()=>({idle:"bg-surface-alt text-ink-muted",ok:"bg-ok-soft text-ok-ink",warn:"bg-warn-soft text-warn-ink",error:"bg-danger-soft text-danger-ink"})[l.value]);return(r,f)=>(b(),N(q,{title:"Sandbox"},{header:w(()=>[i("span",{class:ve(["rounded-full px-2.5 py-0.5 text-xs font-semibold",n.value])},v(t.phase==="executing"?"Executing":t.phase==="ready"?"Isolated · OK":t.phase==="error"?"Failed":"Idle"),3)]),default:w(()=>[t.fromSharedLink?(b(),R("p",lt," This code came from a shared link. It runs in an isolated frame with no access to this page, but it is not code you wrote. ")):T("",!0),t.error?(b(),R("p",ut,v(t.error),1)):(b(),R(W,{key:2},[t.stopLabel?(b(),R("p",dt,v(t.stopLabel),1)):T("",!0),t.phase==="ready"?(b(),R("p",ct,[x(" Collected "+v(t.stepsCollected.toLocaleString())+" snapshots",1),t.elapsedMs!==null?(b(),R("span",pt," in "+v((t.elapsedMs/1e3).toFixed(2))+"s",1)):T("",!0),f[0]||(f[0]=x(". ",-1))])):t.phase==="idle"?(b(),R("p",mt," Your code runs in a sandboxed frame on its own thread. It can draw bars; it cannot reach this page. ")):T("",!0),t.rejected>0?(b(),R("p",ft,v(t.rejected.toLocaleString())+" snapshot"+v(t.rejected===1?"":"s")+" rejected before rendering — "+v(t.firstRejectReason),1)):T("",!0)],64))]),_:1}))}}),bt={class:"flex flex-col gap-4"},$t=I({__name:"SandboxView",setup(t){const e=Pe(),l=ke();xe([e.size,e.seed],()=>{e.phase.value!=="executing"&&e.regenerate()}),we(()=>{e.fromSharedLink&&e.execute()});const n={...e,canStepForward:M(()=>e.stepsCollected.value>0&&e.canStepForward.value),run:()=>{e.stepsCollected.value>0?e.run():e.execute()}},r=M(()=>{var a;return((a=e.lastRun.value)==null?void 0:a.elapsedMs)??null}),f=M(()=>{var a;return((a=e.lastRun.value)==null?void 0:a.rejected)??0}),s=M(()=>{var a;return((a=e.lastRun.value)==null?void 0:a.firstRejectReason)??null}),m=M(()=>{const a=e.current.value;return a&&$e(a,null)});return(a,u)=>(b(),N(Ee,{"wide-setup":""},{stage:w(()=>[$(je,{title:"Your algorithm",array:o(e).array.value,comparing:o(e).highlights.comparing,swapping:o(e).highlights.swapping,sorted:o(e).highlights.sorted,"max-value":o(e).maxValue.value},null,8,["array","comparing","swapping","sorted","max-value"])]),transport:w(()=>[$(Me,{speed:o(e).speed.value,"onUpdate:speed":u[0]||(u[0]=p=>o(e).speed.value=p),player:n,caption:m.value,blocked:o(e).phase.value==="executing"},null,8,["speed","caption","blocked"])]),readout:w(()=>[i("div",bt,[$(gt,{phase:o(e).phase.value,error:o(e).error.value,"stop-label":o(e).stopLabel.value,"steps-collected":o(e).stepsCollected.value,rejected:f.value,"first-reject-reason":s.value,"elapsed-ms":r.value,"from-shared-link":o(e).fromSharedLink},null,8,["phase","error","stop-label","steps-collected","rejected","first-reject-reason","elapsed-ms","from-shared-link"]),$(Ce,{comparisons:o(e).stats.comparisons,swaps:o(e).stats.swaps,steps:o(e).stepCount.value,"elapsed-ms":o(e).elapsedMs.value,status:o(e).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"])])]),setup:w(()=>[$(Ze,{modelValue:o(e).source.value,"onUpdate:modelValue":u[1]||(u[1]=p=>o(e).source.value=p),disabled:o(e).phase.value==="executing"},null,8,["modelValue","disabled"]),$(it,{size:o(e).size.value,"onUpdate:size":u[2]||(u[2]=p=>o(e).size.value=p),executing:o(e).phase.value==="executing","can-edit":o(e).canEdit.value,seed:o(e).seed.value,onExecute:u[3]||(u[3]=p=>o(e).execute()),onCancel:u[4]||(u[4]=p=>o(e).cancel()),onRandomize:u[5]||(u[5]=p=>o(e).randomizeSeed()),onResetSource:u[6]||(u[6]=p=>o(e).resetSource()),"onUpdate:seed":u[7]||(u[7]=p=>o(e).seed.value=p)},null,8,["size","executing","can-edit","seed"]),o(l)?T("",!0):(b(),N(at,{key:0}))]),_:1}))}});export{$t as default};
