window.__ModuleLoader__.load({id:'@deepseek-ai/dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
"use strict";var Hl=Object.create;var na=Object.defineProperty;var ql=Object.getOwnPropertyDescriptor;var Xl=Object.getOwnPropertyNames;var Vl=Object.getPrototypeOf,Kl=Object.prototype.hasOwnProperty;var Ya=(e,t)=>()=>(e&&(t=e(e=0)),t);var ts=(e,t)=>{for(var n in t)na(e,n,{get:t[n],enumerable:!0})},ns=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Xl(t))!Kl.call(e,a)&&a!==n&&na(e,a,{get:()=>t[a],enumerable:!(r=ql(t,a))||r.enumerable});return e};var rs=(e,t,n)=>(n=e!=null?Hl(Vl(e)):{},ns(t||!e||!e.__esModule?na(n,"default",{value:e,enumerable:!0}):n,e)),jl=e=>ns(na({},"__esModule",{value:!0}),e);var us={};ts(us,{announce:()=>tc,prepareAnnouncements:()=>ec,setAnnouncer:()=>Ql});function Ql(e){oa=e}function Za(e,t){let n=ls.get(e);n||ls.set(e,n={});let r=n[t];if(r?.isConnected)return r;let a=e.createElement("div");return a.setAttribute("role",t==="assertive"?"alert":"status"),a.setAttribute("aria-live",t),a.setAttribute("aria-atomic","true"),a.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),a.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(a),n[t]=a,a}function ec(e){oa||!e.body||(Za(e,"polite"),Za(e,"assertive"))}function tc(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(oa)return oa(e,t);if(!n?.body)return;let r=Za(n,t);r.textContent="",clearTimeout(cs[t]),cs[t]=setTimeout(()=>{r.textContent=e},100)}var ls,oa,cs,ds=Ya(()=>{ls=new WeakMap,cs={}});function Ps(e){if(eo.has(e))return eo.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return eo.set(e,n),n}function uc(e,t,n){if(!e.head)return;let r=e.defaultView;Ps(e)===""&&r&&"adoptedStyleSheets"in e?fc(e,r,t,n):dc(e,t,n)}function dc(e,t,n){let r=e.getElementById(t);if(r){if(to.get(r)===n)return;r.textContent!==n&&(r.textContent=n),to.set(r,n);return}let a=e.createElement("style");a.id=t;let o=Ps(e);o&&(a.nonce=o),a.textContent=n,to.set(a,n);let s=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(a):e.head.prepend(a)}function fc(e,t,n,r){let a=As().get(e);a||As().set(e,a=new Map);let o=a.get(n);o||a.set(n,o={sheet:new t.CSSStyleSheet,css:""}),o.css!==r&&(o.sheet.replaceSync(r),o.css=r),e.adoptedStyleSheets.includes(o.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,o.sheet])}function Fs(e){uc(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var As,eo,to,Ns=Ya(()=>{As=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,eo=new WeakMap;to=new WeakMap});function Bs(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function zs(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var Ds=Ya(()=>{});var wf={};ts(wf,{__test:()=>vf,apply:()=>gf,inject:()=>bf});module.exports=jl(wf);var wr=require("react");var ra=e=>e.isTrusted;function Yl(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var as=new WeakMap;function Zl(e,t){let n,r,a=!0,o=()=>{if(r){r.disconnect();for(let l=e.parentElement;l?.closest("fieldset");l=l.parentElement)r.observe(l,{childList:!0,attributeFilter:["disabled"]})}let i=Yl(e);i!==n&&t(n=i)},s=()=>{a&&(typeof MutationObserver<"u"&&(r=new MutationObserver(o)),o(),as.set(e,o))};return e.isConnected?s():queueMicrotask(s),()=>{a=!1,r?.disconnect(),as.delete(e)}}var yr=e=>e.disabled||e.formDisabled,os=(e,t)=>Zl(e,n=>t.set({formDisabled:n}));var jt=!1;function ss(e,t){return e}var is=()=>!1;var Jl=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),rr;function aa(e,t){if(rr==="agent")return rr;if(Jl.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&rr?rr:n}return rr??"programmatic"}function ar(e,t){let n=rr;rr=e;try{return t()}finally{rr=n}}var nc="Loading",rc=1e3,ac=new WeakSet;var oc=e=>!!e&&typeof e.then=="function"&&!ac.has(e),sc=Symbol("canceled action");function fs(e,t,n){let r=s=>{n.failed(s)},a=()=>ar(t,n.done),o;try{o=e({source:t})}catch(s){return r(s)}if(o!==sc){if(!oc(o))return a();n.pending(!0),o.then(()=>{n.pending(!1),a()},s=>{n.pending(!1),r(s)})}}function hs(e,t){let n=()=>{let s=e.options().pendingAnnouncement??nc;Promise.resolve().then(()=>(ds(),us)).then(({announce:i})=>a&&i(s),()=>{})},r,a=!1,o=e.store.subscribe(()=>{let s=t();s!==a&&(a=s,clearTimeout(r),s&&(r=setTimeout(n,rc)))});e.onDestroy(()=>{a=!1,clearTimeout(r),o()})}function sa(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function ms(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function ps(e,t){let n=e==="button",r=e==="unknown",a=n||r,o=t.disabled&&!t.focusable,i=o&&!a?"-1":e==="other"?"0":void 0;return{type:a?t.type:void 0,disabled:a&&o?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&o))?"true":void 0,tabindex:t.tabindex??i}}function gs(e,t){ra(e)?ar("keyboard",()=>t.click()):t.click()}function bs(e,t){e.target!==t||sa(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||gs(e,t)):e.key===" "&&e.preventDefault())}function vs(e,t){e.target===t&&e.key===" "&&sa(t)==="other"&&gs(e,t)}var Br=new WeakMap,or,ia=!1,ws=0;function ys(e){ws++;try{e()}finally{ws--}}function ks(e){let t=or,n={starts:[]};or=n;let r;try{r=e()}finally{or=t}return Br.set(r,n),t?t.starts.push(()=>(Nr(r),()=>zr(r))):!ia&&typeof document<"u"&&Nr(r),r}function Ja(e){let t=ia;ia=!0;try{return e()}finally{ia=t}}function la(e){or?or.starts.push(e):jt&&void 0}function Ss(e,t){let n=or,r={starts:[]};or=r;try{t()}finally{or=n}let a=Br.get(e);if(a){a.starts.push(...r.starts);for(let o of a.stops?r.starts:[]){let s=o();s&&a.stops.push(s)}}}function Nr(e){let t=Br.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let a=r();a&&n.push(a)}}function zr(e){let t=Br.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function Ms(e){zr(e),Br.delete(e)}var ic=Symbol.for("ui-sdk.controller.attach"),lc=Symbol.for("ui-sdk.controller.detach");function Es(e,t){e?.[ic]?.(t)}function Rs(e,t){e?.[lc]?.(t)}function Ts(e,t){let n=e.options().controller,r=!1;la(()=>(r=!0,Es(n,t),()=>{r=!1,Rs(n,t)})),e.onOptions(({controller:a})=>{a!==n&&(Rs(n,t),n=a,r&&Es(a,t))})}var cc=new WeakMap;function Cs(e,t,n,r){let a=cc.get(e);if(!a)return n;let o=n??{};for(let s of a){if(!n&&s.from==="state")continue;let i={...r,...o},l=s.from==="state"?e.view(i,()=>s.derive(i)):s.derive(o,r,t);o={...o};for(let c of s.keys)l&&c in l?o[c]=l[c]:s.from==="state"&&(o[c]=i[c])}return n||Object.keys(o).length?o:void 0}var ca=new Set;function Ls(e){ca.add(e),queueMicrotask(()=>{ca.delete(e)&&e()})}function Qa(){for(let e of ca)ca.delete(e),e()}Ns();Ds();var ua=new WeakSet;function In(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||ua.has(e)||ua.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var Is=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function ro(e,t){return no(e,t,void 0)}function no(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(Is(e)&&Is(t)))return!1;if(n){for(let o=0;o<n.length;o+=2)if(n[o]===e&&n[o+1]===t)return!0}let a=n??[];a.push(e,t);try{if(r){let l=e,c=t;if(l.length!==c.length||ua.has(l)||ua.has(c))return!1;for(let f=0;f<l.length;f++)if(!no(l[f],c[f],a))return!1;return!0}let o=e,s=t,i=Object.keys(o);if(i.length!==Object.keys(s).length)return!1;for(let l of i)if(!(l in s)||!no(o[l],s[l],a))return!1;return!0}finally{a.length-=2}}function _s(e,t){let n=e,r=0,a=0,o,s,i=!1,l,c=new Set,f=new Map,h,v={get(){return l??g()},set(E,N=!1){if(o&&!N&&!i){let k=g();if(k!==n){let x={...k};for(let U in E)delete x[U];v.set(x,!0)}}let w=[];for(let k in E)In(n[k],E[k])||w.push(k);if(!w.length)return;let p=n;n={...n,...E};let b=w.every(k=>t.includes(k));y(w,p,b,N)},subscribe(E){return c.add(E),()=>{c.delete(E)}},setFanout(E){h=E},follow(E){o=E},view(E,N){let w=l;l=E;try{return N()}finally{l=w}}};function g(){if(!o||i)return n;i=!0;let E;try{E=o(n)}finally{i=!1}if(!E)return n;if(s?.state===n&&s.over===E)return s.result;let N=n;for(let w in E)if(!In(n[w],E[w])){N={...n,...E};break}return s={state:n,over:E,result:N},N}function y(E,N,w,p){w||r++,p||a++;let b=k=>k(w,p,E);c.forEach(b);for(let[k,x]of f)(!E.length||E.some(U=>!Object.hasOwn(k,U)))&&x.forEach(b);h?.(E,N,b)}return hr.set(v,{state:()=>n,renders:()=>r,writes:()=>a,touch:()=>y([],n,!1,!1),skipping:f}),v}var hr=new WeakMap;function Os(e,t,n){return hc(hr.get(e).skipping,t,n)}function hc(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var Dr=e=>hr.get(e).state();var da=e=>hr.get(e).renders(),Gs=(e,t)=>{hr.set(e,hr.get(t))},Ws=e=>hr.get(e).touch();var sr=e=>e.owner,zn=e=>sr(e).slots[e.slot],kr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),$s=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function qs(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:a}=e;a.released.length||queueMicrotask(()=>Vs(a)),a.released.push(e)}}function Xs(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>Vs(t)),t.released.push(e)}function Vs(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Ir(e,t=e.props,n=e.store.get()){let r=zn(e),a=kr(e,t),o=r.attrs?.(n,a),s=r.role,i=typeof s=="function"?s(n,a):s;jt&&(e.slot,sr(e).label,e.id,r.live?.read(n,a),void 0);let{name:l}=sr(e),c={"data-slot":e.slot==="root"?l:`${l}-${e.slot}`,...s===void 0?void 0:{role:i},...o};return s!==void 0&&(c.role=i),bc(e,c)}var mc=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function oo(e,t){let n;for(let r in e)e[r]!==void 0&&mc.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function fa(e,t=e.props,n=e.store.get()){return zn(e).state?.(n,kr(e,t))??{}}function _r(e,t=e.props,n=e.store.get()){return zn(e).present?.(n,kr(e,t))??!0}var so=e=>zn(e).direct?.names,io=(e,t=e.props)=>zn(e).selects?.selection(e,t)??"";var pc={};function lo(e,t,n=e.props){let r=zn(e).selects,a=[qs(e),r?r.subscribe(e,t,n):Os(e.store,pc,t)];return()=>a.forEach(o=>o())}function ha(e){let{on:t,press:n}=zn(e),r={};for(let a in t){let o=t[a];r[a]=s=>{s.defaultPrevented||kc(s)||(sr(e).sleeping?.wake(),o(s,$s(e)))}}return typeof n=="function"&&!r.click&&(r.click=a=>{a.defaultPrevented||(sr(e).sleeping?.wake(),n($s(e),a))}),r}function co(e,t){e.props!==t&&(e.props=t,uo(e))}function uo(e){e.propsListeners?.forEach(t=>t())}var Us=new WeakMap;function gc(e){let t=zn(e),n=Us.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),kr(e,e.props)),Us.set(t,n)),n}function Ks(e,t,n={by:"core"}){let r=e,{parts:a}=r.owner,o=`${e.slot}:${e.key}`;if(!e.el&&(a.get(o)??r)===r&&(a.delete(o),a.set(o,r)),jt){js(e,e.el,t);let{focus:v}=zn(e);typeof v=="function"&&v(e.store.get(),kr(e,e.props)),e.slot,sr(e).label,e.id}let s={};e.el=t,r.binding=s;let i=[qs(r)];gc(e)&&Fs(t.ownerDocument);for(let[v,g]of Object.entries(ha(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(v))&&i.push(Bs(t,v,g));let l=zn(e);l.live&&i.push(l.live.attach(e,t)),n.by==="framework"&&l.direct&&i.push(l.direct.attach(e,t));let c=l.asleep?.(t,e);c&&i.push(c);let f=()=>{let v=l.bind?.(t,e);v&&i.push(v)},{sleeping:h}=r.owner;return h&&l.bind?(h.binds.add(f),i.push(()=>h.binds.delete(f))):f(),l.attrs&&typeof MutationObserver<"u"&&i.push(wc(r,t)),()=>{i.forEach(v=>v()),r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&ao(r))}}function js(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:a}=sr(e);for(let o of r.values())if(o.el===t)return;`${e.slot}${e.key}`,e.id})}function ma(e,t){let n=e;if(n.ref)return n.ref;let r=null,a=()=>{};return n.ref=o=>{o!==r&&(jt&&o&&js(e,r,o),a(),r=o,a=o?Ks(e,o,t):()=>{})}}var Hs=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],Ys=e=>zn(e).attrs?.(e.store.get(),kr(e,{...e.props,id:void 0})).id;function bc(e,t){let{owner:n}=e;if(!n.named?.size||!Hs.some(o=>t[o]))return t;let r=vc(n,e.store);if(!r.size)return t;let a={...t};for(let o of Hs){let s=a[o];s&&(a[o]=s.split(" ").map(i=>r.get(i)??i).join(" "))}return a}function vc(e,t){let n=da(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let a of e.named){let o=Ys(a);o!==void 0&&o!==a.own&&r.set(o,a.own)}return e.aliases={version:n,map:r},r}function wc(e,t){(t.hasAttribute("id")||e.own!==void 0)&&ao(e);let n=new MutationObserver(()=>ao(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function ao(e){let{owner:t}=e;t.unread||(t.unread=new Set,Ls(()=>xc(t,e.store))),t.unread.add(e)}function xc(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let a of n)r=Zs(a,a.el&&yc(a.el))||r;r&&Ws(t)}var yc=e=>e.localName==="form"?e.getAttribute("id"):e.id;function fo(e,t){e.el||typeof t!="string"||!zn(e).attrs||Zs(e,t)&&(sr(e).renamed=!0)}function Zs(e,t){let n=Ys(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:a}=e;return e.own=r,a.named??=new Set,r===void 0?a.named.delete(e):a.named.add(e),a.aliases=void 0,n!==void 0}function kc(e){return(e.type==="keydown"||e.type==="keyup")&&zs(e)}var ho={},Or=new Set,Sc=new WeakMap;function Js(e,t,n){let r,a,o=()=>{r?.(),r=void 0,a&&Or.delete(a),a=void 0};la(()=>{if(ho.add)r=ho.add(e,t,n);else if(typeof document<"u"&&(Or.add(a=new WeakRef(e)),Sc.set(e,()=>r=ho.add?.(e,t,n)),Or.size%1e3===0))for(let s of Or)s.deref()||Or.delete(s);return o})}function ei(e){let t=e.slots(s=>s),n=e.name,r=e.label??n;jt&&void 0;let a=s=>{let i=s,l=s.id,c=_s({...e.state(i),...e.sync?.(i)},e.live??[]),f=[],h=[],v={component:r,id:l},g=jt?(e.controlled??["open","value","checked"]).filter(P=>P in c.get()):[];jt&&void 0;let y=Object.create(jt?ss(t,v):t),E=new Set;function N(P){E.has(P)||(E.add(P),Object.assign(y,P.slots),me(),P.extend?.(L))}let w={name:n,label:r,slots:y,parts:new Map,released:[]},{parts:p}=w;function b(P={}){return P.id??(P.value==null?"":String(P.value))}let k;function x(P,z={},K=!1){let j=b(z),Me=`${P}:${j}`,xe=p.get(Me);if(!xe)p.set(Me,xe={slot:P,key:j,id:l,get api(){return L},store:c,props:z,el:void 0,owner:w,leases:0}),K&&Xs(xe);else if(K)return xe;return xe.props=z,uo(xe),xe}function U(P,z){if(z===void 0){for(let j of p.values())if(j.slot===P&&j.el?.isConnected)return j.el;return}let K=p.get(`${P}:${z}`)?.el;return K?.isConnected?K:void 0}let J={id:l,label:r,store:c,options:()=>i,onOptions:P=>h.push(P),onDestroy:P=>f.push(P),parts:()=>p.values(),element:U,props:(P,z="")=>{let K=k?.[P];return K&&b(K)===z?K:p.get(`${P}:${z}`)?.props}},L;function O(){if(L=e.api(J),Ts(J,L),jt)for(let P of e.agent?.actions??[])typeof L[P]!="function"&&(`${P}`,void 0)}function me(){let{sleeping:P}=w;if(P){w.sleeping=void 0,Ss(ee,O);for(let z of[...P.binds])z()}}e.asleep?.(i)?w.sleeping={wake:me,binds:new Set}:O();let ie=!1,H=!1,B=!1,Q=(P,z)=>Cs(c,P,e.sync?.(P),z),ee={types:void 0,name:n,id:l,get:c.get,subscribe:c.subscribe,get api(){return me(),L},part:x,use:N,preview(P){let z=Q({...P,id:l},c.get()),K=c.get();for(let j in z)if(!In(K[j],z[j]))return{...K,...z}},view(P,z,K){let j=k;k=K;try{return c.view(P,z)}finally{k=j}},setOptions(P){let z=Dr(c),K=P.id===l?P:{...P,id:l},j=jt&&H?Q(K,z):void 0;i=K,jt&&void 0,w.sleeping&&!e.asleep(i)&&me();let Me=Q(i,z);if(jt&&j){let W=Ec(j,Me);W.length&&({...v},void 0)}let xe;ie=!0;try{for(let V of h)xe=V(i,Me)??xe;let W=Dr(c)===z?Me:Q(i,Dr(c));W&&ar(xe,()=>c.set(W,!0))}finally{ie=!1}},startState:P=>e.state({...P,id:l}),follow(P){H=!0;let z,K,j=(Me=Dr(c),xe)=>{if(xe)return Q({...xe,id:l},Me);if(B)return K;let W=P();return(z?.options!==W||z.state!==Me)&&(z={options:W,state:Me},K=Q({...W,id:l},Me)),K};return c.follow(j),jt&&c.subscribe((Me,xe,W)=>{ie&&!xe&&!is()&&({...v,keys:[...W]},void 0)}),j},destroy(){B||(B=!0,Ms(ee),ys(()=>f.forEach(P=>P())),jt&&({...v},void 0))}};return Gs(ee,c),Js(ee,p,e),jt&&({...v},void 0),ee},o=s=>ks(()=>a(s));return Object.defineProperty(o,"name",{value:n}),Object.assign(o,{options:e.options,slots:t})}function Ec(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(o=>!In(n[o],r[o]))}var Qs=new WeakMap;function mo(e){let t=Qs.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,o.props??{}]))},Qs.set(e,t)}return t}var Gr=e=>da(e);function Tc(e,t,n,r,a){jt&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${a})`)}function ti(e,t,n,r){let a=r.source??aa(r.reason);jt&&(e.label,e.id,r.reason,void 0),Tc(e,t,n,r.reason,a)}var bo="pointer",po=!1,ni=!1;var vo=!1,Wr="mouse",go=!1,Cc=()=>go=!1,pa=null,Lc=()=>pa=null;function oi(e){e.key!=="Enter"&&e.key!==" "||(pa=e.target,setTimeout(Lc))}function Ac(e){oi(e),vo=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(bo="keyboard")}function ri(e){if(bo="pointer",vo=!1,!("pointerType"in e)){go||(Wr="touch");return}go=!0,setTimeout(Cc);let t=e.pointerType;Wr=li(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function si(){po||typeof document>"u"||(po=!0,document.addEventListener("keydown",Ac,!0),document.addEventListener("keyup",oi,!0),document.addEventListener("pointerdown",ri,!0),document.addEventListener("touchstart",ri,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(vo=!0)}))}function ii(){po||ni||(ni=!0,queueMicrotask(si))}function li(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function Pc(e){return e.detail>0?Wr:!!pa&&pa.contains(e.target)?"keyboard":"virtual"}var ai=()=>bo==="keyboard"?"keyboard":Wr;function ci(e){if(si(),!e)return ai();if(!ra(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return Pc(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?li(e)?"virtual":t:"button"in e?Wr:ai()}var Fc=(e,t)=>aa(e,t&&(()=>ci(t)));function ui(){return ii(),Fc}function Nc(e){let{store:t,options:n}=e,r=ui(),a=(o,s,i)=>{In(t.get()[o],s)||(t.set({[o]:s}),ti(e,o,s,{reason:"action",source:i}))};return hs(e,()=>t.get().pending),{internal:{press(o,s=i=>n().action?.(o,i)){let i=t.get();if(yr(i)||i.pending)return o?.preventDefault();let l=r("action",o);a("error",void 0,l),fs(s,l,{pending:c=>a("pending",c,l),done:()=>{},failed:c=>a("error",c,l)})}}}}var Bc=Nc,zc=ei({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>Bc(e),slots:e=>({root:e({...ms(t=>t.element),focus:"tab-stop",state:t=>({disabled:yr(t),pending:t.pending,error:t.error}),attrs:t=>({...ps(t.element,{type:t.type,disabled:yr(t),focusable:t.focusableWhenDisabled}),...t.pending&&!yr(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":yr(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>bs(t,n),keyup:(t,{el:n})=>vs(t,n)},bind(t,{store:n}){return n.set({element:sa(t)}),os(t,n)}})})}),di=zc;var ht=rs(require("react"),1);var ga=rs(require("react"),1);function Dc(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function xo(...e){let t={};for(let n of e)for(let r in n){let a=n[r];if(a===void 0)continue;let o=t[r];o===void 0?t[r]=a:r==="className"&&o?t.className=`${o} ${a}`:r==="style"&&o?t.style=Ic(o,a):r==="ref"&&o?t.ref=hi(o,a):/^on[A-Z]/.test(r)&&typeof o=="function"&&typeof a=="function"?t[r]=(...s)=>{a(...s),Dc(s[0])||o(...s)}:t[r]=a}return t}function Ic(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,a)=>typeof r=="function"?r(a):r;return r=>({...n(e,r),...n(t,r)})}var fi=new WeakMap;function wo(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function hi(e,t){if(!e||!t)return e??t;let n=fi.get(e);n||fi.set(e,n=new WeakMap);let r=n.get(t);return r||(r=a=>{let o=[wo(e,a),wo(t,a)];return()=>o.forEach((s,i)=>typeof s=="function"?s():wo(i?t:e,null))},n.set(t,r)),r}function yo(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function ba(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let a=yo(n);return a?ga.cloneElement(a,xo(t,a.props)):ga.createElement(e,t)}var bi=require("react/jsx-runtime"),vi=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),wi={class:"className",for:"htmlFor",checked:"defaultChecked",...vi("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},_c=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),va=new Map;function Oc(e){let t=va.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let a=n.slice(0,r).trim();t[a.startsWith("--")?a:a.replace(/-(\w)/g,(o,s)=>s.toUpperCase())]=n.slice(r+1).trim()}return va.size>=500&&va.clear(),va.set(e,t),t}var xi=Object.assign(vi("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),yi={by:"framework",attaches:Object.keys(xi)};function Gc(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[wi[n]??n]=_c.has(n)?!0:n==="style"?Oc(r):r)}return t}function ki(e,t){let n=`ui-sdk-${ht.useId()}`,r=(y={})=>Ja(()=>e({...t,...y,controller:void 0,id:n})),[a,o]=ht.useState(()=>r());ht.useLayoutEffect(()=>Nr(a),[a]);let s={...t,id:n},i=Uc(t),l=a.get(),c=Mo(i,()=>a.preview(s)),f=c&&{options:s,outers:i,base:l,state:c,handed:!1,pending:new Set};ht.useLayoutEffect(()=>{Wc(a,s,f,i)});let h=ht.useRef({mounted:0,destroyed:!1});ht.useEffect(()=>{let y=h.current;return y.mounted++,$r.delete(a),mi?.unregister(y),y.destroyed&&(y.destroyed=!1,o(r(Xc(e,a,t)))),()=>{y.mounted--,queueMicrotask(()=>{if(y.mounted||y.destroyed)return;zr(a);let E=()=>{y.destroyed=!0,a.destroy()};Ro.has(a)?To(a)?qc(a,E):E():mi?.register(y,a,y)})}},[a]),ht.useEffect(()=>Qa());let v=ht.useMemo(()=>({primitive:e,instance:a,get state(){return Eo(this)},get api(){return a.api}}),[a]);if(!f)return v;let g=Hc(v,{});return Ur.set(g,f),g}var Ur=new WeakMap,wa;function Wc(e,t,n,r){n&&(n.handed=!0);let a=wa;wa=n;try{Mo(r,()=>e.setOptions(t))}finally{wa=a}}var $c=new WeakMap;function Uc(e){let t;for(let n in e){let r=$c.get(e[n]);r&&(t??=[]).push(r)}return t}function Mo(e,t){if(!e)return t();let n=t;for(let r of e){let a=n;n=()=>xa(r,a)}return n()}function Hc(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>Eo(n),enumerable:!0}}),r=Ur.get(e);return r&&Ur.set(n,r),n}function Eo(e){let{instance:t}=e,n=t.get(),r=Ur.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=Mo(r.outers,()=>t.preview(r.options))),r.state??n)}function xa(e,t,n){let r=Eo(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var Ro=new WeakMap,To=e=>!!Ro.get(e)?.isConnected,mi=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),$r=new Map,ko;function qc(e,t){$r.set(e,t),ko??=setInterval(()=>{for(let[n,r]of $r)To(n)||($r.delete(n),r());$r.size||(clearInterval(ko),ko=void 0)},1e3)}function Xc(e,t,n){let r=mo(e).options,a=t.get(),o={};for(let s in a){let i=`default${s[0].toUpperCase()}${s.slice(1)}`;i in r&&n[s]===void 0&&(o[i]=a[s])}return o}var pi=new WeakMap;function Vc(e){let t=pi.get(e);if(t)return t;let n=ma(e,yi),r=!1;return t=a=>{if(r=!a,a)return n(a);queueMicrotask(()=>{r&&n(null)})},pi.set(e,t),t}function Kc(e,t,n,r){fo(e,n.id);let a={};for(let[s,i]of Object.entries(ha(e))){let l=xi[s];l&&(a[l]=c=>{i(c.nativeEvent),c.nativeEvent.defaultPrevented&&!c.isDefaultPrevented()&&c.preventDefault()})}let o=oo(Ir(e,t,r),s=>n[wi[s]??s]!=null);return xo(a,n,Gc(o),{id:n.id,ref:Vc(e)})}function jc(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>e[a]===t[a]||n.includes(a))}var So=new WeakMap;function Yc(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!In(e[n],t[n]))return!0;return!1}function Zc(e,t,n,r){let{instance:a}=e,[,o]=ht.useReducer(g=>g+1,0),s=a.part(t,n,!0),i=xa(e,g=>({handle:e,around:r,props:n,snapshot:fa(s,n,g),read:new Set,attrs:Ir(s,n,g),present:_r(s,n,g),version:Gr(a)}),r),l=new Proxy(i.snapshot,{get(g,y){return typeof y=="string"&&i.read.add(y),g[y]}}),c=ht.useRef(i),f=Ur.get(e);f&&!f.handed&&f.pending.add(c);let h=ht.useCallback((g,y=!1)=>{let E=c.current;xa(E.handle,w=>{if(E.read.size){let b=fa(s,E.props,w);for(let k of E.read)if(!ro(b[k],E.snapshot[k]))return E.snapshot=b,!0}let p=_r(s,E.props,w);return p!==E.present?!0:Gr(a)===E.version&&!y?!1:(E.version=Gr(a),p&&!jc(Ir(s,E.props,w),E.attrs,g?void 0:so(s)))},E.around)&&o()},[a,s]);ht.useLayoutEffect(()=>{let g=s.props!==n&&Yc(s.props,n);co(s,n),f?.pending.delete(c),s.el&&!To(a)&&Ro.set(a,s.el),c.current=i,h(!0),g&&So.get(a)?.forEach(y=>y())});let v=io(s,n);return ht.useLayoutEffect(()=>{let g=()=>h(!0,!0),y=So.get(a);y||So.set(a,y=new Set),y.add(g);let E=lo(s,()=>{wa?.pending.has(c)||h(!1)},c.current.props);return()=>{y.delete(g),E()}},[s,v,h]),l}var gi=new WeakMap;function Jc(e){let t=gi.get(e);return t||gi.set(e,t={context:ht.createContext(null),provides:new Set,keyed:new Set}),t}function Si(e,t,n,r={},a="div"){let o=typeof e=="function"?e:e.primitive,{context:s,provides:i,keyed:l}=Jc(o),c=ht.useContext(s),f=typeof e=="function"?c?.handle:e;if(!f)throw new Error(`The ${o.name} ${t} part must be used inside its root.`);let{render:h,...v}=r,g=ht.useMemo(()=>({handle:f,around:{}}),[f]),y=c?.handle===f?c:g,E=l.has(t)?{...n,value:n.id}:n,N=i.has(t)?{handle:f,around:{...y.around,[t]:E},shown:{...y.shown,[t]:n}}:y,w=Zc(f,t,n,N.shown),p=f.instance.part(t,n,!0);ht.useLayoutEffect(()=>()=>ma(p,yi)(null),[p]);let b=xa(f,x=>{if(!_r(p,n,x))return;let U=yo(h),J=ht.isValidElement(U)?U.props.id:void 0,L=J===void 0?v:{...v,id:J};return Kc(p,n,L,x)},N.shown),k=b?ba(a,b,h,w):null;return N===c?k:(0,bi.jsx)(s.Provider,{value:N,children:k})}function Mi({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a,onClick:o,render:s,...i}){let l=ki(di,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a}),c=f=>{l.api.internal.press(f.nativeEvent,h=>o?.(f,h)),f.nativeEvent.defaultPrevented&&!f.isDefaultPrevented()&&f.preventDefault()};return Si(l,"root",{},{...i,render:(f,h)=>ba("button",{...f,onClick:c},s,h)},"button")}var jr=require("react");var Vt=require("react");var Hr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function ir(e,t){let n=[],r=0,a=0;for(let o=0;o<e.length;o++){let s=e[o];s==="("?r++:s===")"?r--:s===t&&r===0&&(n.push(e.slice(a,o)),a=o+1)}return n.push(e.slice(a)),n.map(o=>o.trim()).filter(Boolean)}var qr=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Sr(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?qr(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Ao(e,t,n){let[r,a,o,s]=ir(e," ");return s?[r==="right"?t-Sr(a,t):Sr(a,t),o==="bottom"?n-Sr(s,n):Sr(s,n)]:((r==="top"||r==="bottom"||a==="left"||a==="right")&&([r,a]=[a,r]),[Sr(r,t),Sr(a,n)])}var Ei=new WeakMap;function Mr(e,t=""){let n=Ei.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(e,0,0,1,1),o.getImageData(0,0,1,1),r=!0)}catch{}return Ei.set(e,{key:t,ok:r}),r}var Co=new WeakMap;function Po(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Co.get(e);if(!n){let r=n=new Set;Co.set(e,r),e.addEventListener("load",()=>{Co.delete(e),r.forEach(a=>a())},{once:!0})}return n.add(t),!1}var Qc=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},ya=new Map;function Ni(e){let t=ya.get(e);return t||(ya.size>200&&ya.clear(),t=new Image,Qc(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,ya.set(e,t)),t}function Ri(e,t,n,r,a,o,s){let i=s.objectFit,l=a.w,c=a.h;if(i!=="fill"){let g=Math.min(a.w/n,a.h/r),y=i==="cover"?Math.max(a.w/n,a.h/r):i==="none"?1:i==="scale-down"?Math.min(1,g):g;l=n*y,c=r*y}let[f,h]=Ao(s.objectPosition,a.w-l,a.h-c),v=o>0||l>a.w+.5||c>a.h+.5;v&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+f,a.y+h,l,c),v&&e.restore()}var Ti=new WeakMap,Ci=!1;function eu(e,t,n,r,a,o){if(Ci)return;let s=`${n}|${o}|${Math.round(r.w)}x${Math.round(r.h)}`,i=Ti.get(t);if(!i||i.key!==s){let l=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],f=[l,...l.querySelectorAll("*")];c.forEach((v,g)=>{let y=getComputedStyle(v),E=f[g];E.removeAttribute("class"),E.style.fill=y.fill,E.style.stroke=y.stroke,E.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=n;let h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,i={key:s,image:h},Ti.set(t,i)}Po(i.image,a)&&(Mr(i.image)?e.drawImage(i.image,r.x,r.y,r.w,r.h):Ci=!0)}function Li(e,t){let n=[];for(let r of e){let a=ir(r," "),o=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)o.unshift(a.pop());if(!a.length)continue;let s=a.join(" ").replace(/currentcolor/gi,t);o.length||n.push({color:s,at:null,px:!1});for(let i of o)n.push({color:s,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function tu(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let a=!!r[1],o=ir(r[3],","),s=o[0]??"",i=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=i===""&&s!=="";if(r[2]==="linear"){let y=Math.PI,E="",N=l;if(/^to\s/.test(i)){let p=/top/.test(i)?"t":/bottom/.test(i)?"b":"",b=/left/.test(i)?"l":/right/.test(i)?"r":"";p&&b?E=p+b:y={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[p||b]??Math.PI,N=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let p=parseFloat(i);y=i.endsWith("turn")?p*Math.PI*2:i.endsWith("grad")?p*Math.PI/200:i.endsWith("rad")?p:p*Math.PI/180,N=!0}let w=Li(N?o.slice(1):o,t);return w&&{kind:"linear",repeating:a,stops:w,angle:y,corner:E}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[f="",h="center"]=c?i.split(/\s*\bat\s+/):[],v=f.match(/-?[\d.]+(px|%)/g)??[],g=Li(c?o.slice(1):o,t);return g&&{kind:"radial",repeating:a,stops:g,circle:/circle/.test(f)||v.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:v,at:h}}var ka=new Map;function nu(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=ka.get(n);return r||(ka.size>300&&ka.clear(),r=ir(t,",").map(a=>tu(a,e.color)),ka.set(n,r)),r}function Ai(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Pi(e,t,n,r=1){let a=e.map(f=>f.at===null?null:f.px?f.at/Math.max(t,1e-6):f.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let f=1;f<a.length;f++){if(a[f]===null){let h=f;for(;a[h]===null;)h++;let v=a[f-1],g=Math.max(a[h],v);for(let y=f;y<h;y++)a[y]=v+(g-v)*(y-f+1)/(h-f+1)}a[f]=Math.max(a[f],a[f-1])}let o=[];e.forEach((f,h)=>{let v=a[h],g=e[h-1],y=e[h+1],E=!Hr(f.color),N=E&&!!g&&Hr(g.color),w=E&&!!y&&Hr(y.color);N&&o.push([v,Ai(g.color)]),w&&o.push([v,Ai(y.color)]),!N&&!w&&o.push([v,f.color])});let s=o[0][0],i=o[o.length-1][0],l=i-s;if(n&&l>1e-4){let f=Math.floor(-s/l),h=Math.ceil((r-s)/l)-f;if(h>200)return null;let v=o;o=[];for(let g=f;g<f+h;g++)for(let[y,E]of v)o.push([y+g*l,E]);s+=f*l,i=s+h*l}let c=Math.max(i-s,.02/Math.max(t,1e-6));return{from:s,to:s+c,stops:o.map(([f,h])=>[Math.min(1,Math.max(0,(f-s)/c)),h])}}function ru(e,t,n,r){if(t.kind==="linear"){let y=t.angle;if(t.corner){let U=Math.atan2(r,n);y={tr:U,br:Math.PI-U,bl:Math.PI+U,tl:-U}[t.corner]??U}let E=Math.sin(y),N=Math.cos(y),w=Math.abs(n*E)+Math.abs(r*N),p=Pi(t.stops,w,t.repeating);if(!p)return;let b=U=>n/2+E*w*(U-.5),k=U=>r/2-N*w*(U-.5),x=e.createLinearGradient(b(p.from),k(p.from),b(p.to),k(p.to));for(let[U,J]of p.stops)x.addColorStop(U,J);e.fillStyle=x,e.fillRect(0,0,n,r);return}let[a,o]=Ao(t.at,n,r),s=[Math.abs(a),Math.abs(n-a)],i=[Math.abs(o),Math.abs(r-o)],l=t.extent.startsWith("closest")?Math.min:Math.max,c=l(...s),f=l(...i);if(t.size.length?(c=qr(t.size[0],n),f=t.size[1]?qr(t.size[1],r):c):t.circle?c=f=t.extent.endsWith("corner")?Math.hypot(c,f):l(c,f):t.extent.endsWith("corner")&&(c*=Math.SQRT2,f*=Math.SQRT2),c<.01||f<.01)return;let h=Pi(t.stops,c,t.repeating,Math.hypot(Math.max(...s)/c,Math.max(...i)/f));if(!h)return;let v=Math.max(0,c*h.from),g=e.createRadialGradient(0,0,v,0,0,Math.max(c*h.to,v+.001));for(let[y,E]of h.stops)g.addColorStop(y,E);e.save(),e.translate(a,o),e.scale(1,f/c),e.fillStyle=g,e.fillRect(-a,-o*c/f,n,r*c/f),e.restore()}function au(e,t,n,r,a){let o=nu(t),s=ir(t.backgroundSize,","),i=ir(t.backgroundPosition,","),l=ir(t.backgroundRepeat,",");for(let c=o.length-1;c>=0;c--){let f=o[c];if(!f)continue;let h=null,v=n.w,g=n.h;if(f.kind==="url"){if(h=Ni(f.src),!Po(h,a)||!Mr(h))continue;v=h.naturalWidth,g=h.naturalHeight}let y=s[c%s.length]??"auto";if(y==="cover"||y==="contain"){let H=(y==="cover"?Math.max:Math.min)(n.w/v,n.h/g);v*=H,g*=H}else{let[H="auto",B="auto"]=ir(y," "),Q=v/g;H!=="auto"&&(v=qr(H,n.w)),B!=="auto"&&(g=qr(B,n.h)),h&&H!=="auto"&&B==="auto"&&(g=v/Q),h&&H==="auto"&&B!=="auto"&&(v=g*Q)}if(!(v>=.5&&g>=.5))continue;let[E,N]=Ao(i[c%i.length]??"0% 0%",n.w-v,n.h-g),w=l[c%l.length]??"repeat",[p,b=p]=w.split(" "),k=w!=="repeat-y"&&p!=="no-repeat",x=w!=="repeat-x"&&b!=="no-repeat",U=n.x+E,J=n.y+N,L=k?Math.floor((r.x-U)/v):0,O=k?Math.floor((r.x+r.w-U-.01)/v):0,me=x?Math.floor((r.y-J)/g):0,ie=x?Math.floor((r.y+r.h-J-.01)/g):0;if(!((O-L+1)*(ie-me+1)>400))try{for(let H=me;H<=ie;H++)for(let B=L;B<=O;B++)e.save(),e.translate(U+B*v,J+H*g),h?e.drawImage(h,0,0,v,g):ru(e,f,v,g),e.restore()}catch{e.restore()}}}function ou(e,t,n,r,a,o,s,i){let l=t.textContent??"",c=l.replace(/\s+/g," ").trim();if(!c)return;i.selectNodeContents(t);let f=[...i.getClientRects()].filter(b=>b.width>.5);if(!f.some(s))return;let h=n.textTransform;h==="uppercase"?c=c.toLocaleUpperCase(o):h==="lowercase"?c=c.toLocaleLowerCase(o):h==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(b,k,x)=>k+x.toUpperCase()));let v=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=v?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let g=e.measureText("Hg\u0130\u015F"),y=g.fontBoundingBoxAscent,E=g.fontBoundingBoxDescent,N=e.measureText(" ").width,w=c.split(" "),p=0;f.forEach((b,k)=>{let x="";if(k===f.length-1)x=w.slice(p).join(" ");else for(;p<w.length;){let L=x?`${x} ${w[p]}`:w[p];if(x&&e.measureText(L).width>b.width+1)break;x=L,p++}if(!x||!s(b))return;let U=k===0&&!v&&/^\s/.test(l)&&b.width-e.measureText(x).width>N*.5?N:0,J=b.top-a+(b.height-(y+E))/2+y;e.fillText(x,b.left-r+U,J)})}var Qn;function su(e,t,n,r){let a=e.getTransform(),o=a.a,s=a.d,i=Math.max(0,Math.floor(t.x*o+a.e)),l=Math.max(0,Math.floor(t.y*s+a.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o+a.e))-i,f=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s+a.f))-l;if(c<1||f<1)return;let h=Math.ceil(r*o*3);Qn??=document.createElement("canvas"),Qn.width=c+2*h,Qn.height=f+2*h;let v=Qn.getContext("2d");v&&(v.imageSmoothingEnabled=!1,v.drawImage(e.canvas,i,l,c,f,h,h,c,f),v.drawImage(Qn,h,h,1,f,0,h,h,f),v.drawImage(Qn,h+c-1,h,1,f,h+c,h,h,f),v.drawImage(Qn,0,h,c+2*h,1,0,0,c+2*h,h),v.drawImage(Qn,0,h+f-1,c+2*h,1,0,h+f,c+2*h,h),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(i,l,c,f),e.filter=`blur(${r*o}px)`,e.drawImage(Qn,i-h,l-h),e.restore())}function iu(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function lu(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let E=new Path2D;return E.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),E}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[a,o=""]=r[1].split(/\s+round\s+/),s=(E,N)=>E.endsWith("%")?parseFloat(E)/100*N:parseFloat(E)||0,i=a.trim().split(/\s+/),l=s(i[0],t.h),c=s(i[1]??i[0],t.w),f=s(i[2]??i[0],t.h),h=s(i[3]??i[1]??i[0],t.w),v=Math.max(0,t.w-h-c),g=Math.max(0,t.h-l-f),y=new Path2D;return y.roundRect(t.x+h,t.y+l,v,g,Math.min(o?s(o.trim().split(/\s+/)[0],Math.min(v,g)):0,v/2,g/2)),y}var Fi=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Lo;function cu(e){if(Lo?.of===e)return Lo.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Lo={of:e,is:t},t}function Xn(e,t,n){let{origin:r,region:a,pinnedIn:o,skip:s,onStale:i,cacheKey:l=document.documentElement.className,found:c}=n,f=r.left,h=r.top,v=[],g=p=>!a||p.right>a.left&&p.left<a.right&&p.bottom>a.top&&p.top<a.bottom,y=cu(document.documentElement.lang),E=document.createRange(),N=(p,b,k=!1,x=getComputedStyle(p),U)=>{if(s?.(p)||x.display==="none"||x.visibility==="hidden")return;let J=b*Number(x.opacity);if(J<.01)return;if(!k&&p!==t&&(x.position==="fixed"||x.position==="sticky")){v.push({element:p,opacity:b}),c?.pinned.push(p);return}let L=()=>{let H=/flex|grid/.test(x.display),B=[];for(let Q of p.childNodes){if(!(Q instanceof Element)){B.push({node:Q,childStyle:null,layer:1,z:0});continue}let ee=getComputedStyle(Q),P;if(ee.position!=="fixed"&&ee.position!=="sticky"&&ee.display!=="contents"&&(P=Q.getBoundingClientRect(),Fi(P)||!g(P)))continue;let[z,K]=iu(ee,H);B.push({node:Q,childStyle:ee,layer:z,z:K,rect:P})}B.sort((Q,ee)=>Q.layer-ee.layer||Q.z-ee.z);for(let{node:Q,childStyle:ee,rect:P}of B)ee?N(Q,J,!1,ee,P):Q.nodeType===Node.TEXT_NODE&&(e.globalAlpha=J,ou(e,Q,x,f,h,y,g,E))};if(x.display==="contents"){L();return}let O=U??p.getBoundingClientRect();if(Fi(O)||!g(O))return;if(c){if(k)c.touched=!0;else if(!c.loose){let H=p.style;c.loose=x.animationName!=="none"||x.backgroundImage!=="none"&&x.backgroundAttachment.includes("fixed")||!!H&&!!(H.transform||H.translate||H.rotate||H.scale)}}let me={x:O.left-f,y:O.top-h,w:O.width,h:O.height},ie=lu(x.clipPath,me);ie&&(e.save(),e.clip(ie));try{w(p,x,O,me,J,L)}finally{ie&&e.restore()}},w=(p,b,k,x,U,J)=>{let L=Math.min(parseFloat(b.borderTopLeftRadius)||0,k.width/2,k.height/2),O=/blur\(([\d.]+)px\)/.exec(b.backdropFilter);O&&su(e,x,L,Number(O[1])),e.globalAlpha=U;let me=b.backgroundClip!=="text";if(me&&Hr(b.backgroundColor)&&(e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,L),e.fillStyle=b.backgroundColor,e.fill()),me&&b.backgroundImage!=="none"){let B={...x};a&&(B.x=Math.max(x.x,a.left-f),B.y=Math.max(x.y,a.top-h),B.w=Math.min(x.x+x.w,a.right-f)-B.x,B.h=Math.min(x.y+x.h,a.bottom-h)-B.y);let Q=b.backgroundAttachment.includes("fixed")?{x:-f,y:-h,w:innerWidth,h:innerHeight}:x;e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,L),e.clip(),au(e,b,Q,B,i),e.restore()}let ie=parseFloat(b.borderTopWidth)||0;if(ie>0&&b.borderTopStyle!=="none"&&Hr(b.borderTopColor)&&(e.beginPath(),e.roundRect(x.x+ie/2,x.y+ie/2,x.w-ie,x.h-ie,Math.max(0,L-ie/2)),e.lineWidth=ie,e.strokeStyle=b.borderTopColor,e.setLineDash(b.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),p instanceof SVGSVGElement){eu(e,p,b.color,x,i,l);return}if(p instanceof HTMLCanvasElement){p.width&&p.height&&Mr(p)&&e.drawImage(p,x.x,x.y,x.w,x.h);return}if(p instanceof HTMLImageElement){let B=p.currentSrc||p.src;if(!B)return;let Q=p.complete&&p.naturalWidth&&Mr(p,B)?p:Ni(B);Po(Q,i)&&Mr(Q,B)&&Ri(e,Q,Q.naturalWidth,Q.naturalHeight,x,L,b);return}if(p instanceof HTMLVideoElement){p.readyState>=2&&p.videoWidth&&Mr(p,p.currentSrc)&&Ri(e,p,p.videoWidth,p.videoHeight,x,L,b);return}let H=p!==t&&b.overflow!=="visible"&&p!==document.body&&p!==document.documentElement;H&&(e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,L),e.clip()),J(),H&&e.restore()};N(t,1);for(let p=0;p<v.length;p++){if(o){let b=v[p].element.getBoundingClientRect();if(!(b.right>o.left&&b.left<o.right&&b.bottom>o.top&&b.top<o.bottom))continue}N(v[p].element,v[p].opacity,!0)}e.globalAlpha=1}function Sa(e,t,n,r,a){Xn(e,t,{...a,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function It(e,t,{omega:n,zeta:r},a){let o=e.x-t;if(r>.9995){let l=e.v+n*o,c=Math.exp(-n*a);e.x=t+(o+l*a)*c,e.v=(e.v-n*l*a)*c}else{let l=n*Math.sqrt(1-r*r),c=(e.v+r*n*o)/l,f=Math.exp(-r*n*a),h=Math.cos(l*a),v=Math.sin(l*a),g=(o*h+c*v)*f;e.x=t+g,e.v=f*l*(c*h-o*v)-r*n*g}let s=Math.max(1,Math.abs(t)),i=Math.abs(e.x-t)<5e-4*s&&Math.abs(e.v)<.005*s;return i&&(e.x=t,e.v=0),!i}var Xr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},st={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},No={...Xr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},uu={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Bi={...Xr,stack:3.5,hold:.5},Kh={...No,stack:Bi.stack,hold:Bi.hold},pn={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},cn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},yt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Vn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Bo(e){return Vn.on?Math.min(Math.max(Vn.reach*e,Vn.reachMin),Math.max(Vn.reachMin,Vn.reachMax)):0}var _n={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Fo=new WeakSet;var Ii=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function zi(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var dt=(e,t,n)=>e+(t-e)*n,q=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Pn=(e,t,n)=>{let r=q((n-e)/(t-e));return r*r*(3-2*r)},er=(e,t,n)=>[dt(e[0],t[0],n),dt(e[1],t[1],n),dt(e[2],t[2],n)],_i=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,du=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function lr(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(du(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Er=120,Di=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],fu=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,hu=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function mu(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(u,d)=>{let T=t.createShader(u);return T?(t.shaderSource(T,d),t.compileShader(T),T):null},r=n(t.VERTEX_SHADER,fu),a=n(t.FRAGMENT_SHADER,hu),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){for(let u of[r,a])t.getShaderParameter(u,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(u));return null}t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i=()=>{let u=document.createElement("canvas");return{canvas:u,ctx:u.getContext("2d")}},l=u=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,u?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=u=>{let d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),l(u),u&&t.generateMipmap(t.TEXTURE_2D),d},f=i(),h=(u,d,T,S)=>{let m=d.width,M=d.height;if(!u.tex||u.w!==m||u.h!==M?(u.tex&&t.deleteTexture(u.tex),u.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,u.tex),l(T),t.texStorage2D(t.TEXTURE_2D,T?Math.floor(Math.log2(Math.max(m,M)))+1:1,t.RGBA8,m,M),u.w=m,u.h=M,S=null):t.bindTexture(t.TEXTURE_2D,u.tex),S&&f.ctx){let C=Math.min(m,Math.max(f.canvas.width,S.w)),$=Math.min(M,Math.max(f.canvas.height,S.h));(f.canvas.width!==C||f.canvas.height!==$)&&(f.canvas.width=C,f.canvas.height=$),S={x:Math.min(S.x,m-C),y:Math.min(S.y,M-$),w:C,h:$};let _=f.ctx;_.globalCompositeOperation="copy",_.imageSmoothingEnabled=!1,_.drawImage(d,S.x,S.y,S.w,S.h,0,0,S.w,S.h),t.texSubImage2D(t.TEXTURE_2D,0,S.x,M-S.y-S.h,t.RGBA,t.UNSIGNED_BYTE,f.canvas)}else S=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,d);return T&&t.generateMipmap(t.TEXTURE_2D),S??null},v=i(),g=i();if(!v.ctx||!g.ctx)return null;let y=12,E=new Map,N=0,w=(u,d)=>{let T=i();return T.canvas.width=u,T.canvas.height=d,T},p=(u,d,T,S)=>{let m=`${u}x${d}|${T}x${S}`,M=E.get(m);if(!M){if(E.size>=y){let C="",$=1/0;for(let[Y,A]of E)A.used<$&&([C,$]=[Y,A.used]);let _=E.get(C);for(let Y of _?[_.back,_.front]:[])Y&&(Y.canvas.width=Y.canvas.height=0);E.delete(C)}E.set(m,M={back:w(u,d),front:null,used:0})}return T&&!M.front&&(M.front=w(T,S)),M.used=++N,M},b={most:2},k=(u,d)=>{let T=u.refraction;if(!T||u.blob?.material||q(T.blurMix??1)<1)return 0;let S=Math.max(0,T.blur??0)*Math.min(1,Math.max(.05,u.tune?.frostEdge??1))*d;return S>0?q(Math.floor(Math.log2(S*.8)-.5),0,b.most):0},x=new Map,U=i();if(!U.ctx)return null;let J=[],L=new Map,O=.5,me=400,ie=2e3,H=!1,B=!1,Q={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Q.front),t.activeTexture(t.TEXTURE0);let ee=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2);let P={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3);let z=t.getUniformLocation(o,"uFrostPass"),K=0,j={tex:null,fbo:null,w:0,h:0,broken:!1},Me=(u,d)=>{if(j.broken)return!1;if(j.tex&&j.w>=u&&j.h>=d)return!0;let T=Math.max(j.w,u),S=Math.max(j.h,d);return j.tex&&t.deleteTexture(j.tex),j.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,j.tex),l(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,T,S),j.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,j.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,j.tex,0),j.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),j.w=T,j.h=S,!j.broken},xe=new Map,W=u=>(xe.has(u)||xe.set(u,t.getUniformLocation(o,u)),xe.get(u)??null),V=[],fe=[],ke=[],R=(u,d,T,S,m)=>{fe.push(u),ke.push(T===void 0?1:S===void 0?2:m===void 0?3:4),V.push(d,T??0,S??0,m??0)},Te=new Map,Le=()=>{for(let u=0;u<fe.length;u++){let d=u*4,T=V[d],S=V[d+1],m=V[d+2],M=V[d+3],C=Te.get(fe[u]);if(C&&C[0]===T&&C[1]===S&&C[2]===m&&C[3]===M)continue;C?[C[0],C[1],C[2],C[3]]=[T,S,m,M]:Te.set(fe[u],C=[T,S,m,M]);let $=W(fe[u]);ke[u]===1?t.uniform1f($,T):ke[u]===2?t.uniform2f($,T,S):ke[u]===3?t.uniform3f($,T,S,m):t.uniform4f($,T,S,m,M)}},Ae=new WeakMap,et=new Set,Pe=window.matchMedia("(prefers-reduced-motion: reduce)"),it=!1,bt=document.createElement("canvas");bt.width=bt.height=1;let I=bt.getContext("2d",{willReadFrequently:!0}),G=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,oe=new Map,ft=u=>{if(!I)return[1,1,1,1];let d=G.test(u)&&!/currentcolor/i.test(u),T=d?oe.get(u):void 0;if(T)return[T[0],T[1],T[2],T[3]];let S=document.createElement("span");S.style.color=u,document.body.appendChild(S);let m=getComputedStyle(S).color;S.remove(),I.clearRect(0,0,1,1),I.fillStyle=m,I.fillRect(0,0,1,1);let[M,C,$,_]=I.getImageData(0,0,1,1).data;return d&&(oe.size>400&&oe.clear(),oe.set(u,[M/255,C/255,$/255,_/255])),[M/255,C/255,$/255,_/255]},Fe={x:0,y:0,active:!1,moved:!1,mix:0},We={x:0,y:0,over:null,id:-1},Xe=new Map,je=!1,Tt=u=>u.canvas.parentElement,Yt=u=>!!u.blob&&Math.abs(We.x-(u.sx-u.bodyX+u.blob.x))<=u.blob.hx&&Math.abs(We.y-(u.sy+u.blob.y))<=u.blob.hy,tt=(u,d)=>{if((Math.abs(We.x-d.sx)>d.hx||Math.abs(We.y-d.sy)>d.hy)&&!Yt(d))return!1;if(d.free)return!0;let T=Tt(u);return!!T&&We.over instanceof Node&&T.contains(We.over)&&!T.matches(':disabled, [data-disabled], [aria-disabled="true"]')},_e=u=>{let d=Tt(u);for(let[T,S]of Xe){let m=Tt(T);if(T!==u&&!S.free&&T.visible&&d&&m&&m!==d&&d.contains(m)&&tt(T,S))return!1}return!0},vt=(u,d,T)=>{let S=Xe.get(u);if(!S)return!1;let m=S.press||S.key,M=pn.on&&m?pn.press:0;if(T){let C=S.glow.x!==M;return S.glow.x=M,S.glow.v=0,C}return It(S.glow,M,m?{omega:2*Math.PI/Math.max(pn.rise,.01),zeta:q(1-pn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(pn.fade,.01),zeta:1},d)},nt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",mt=new Map,Wt=(u,d=!1)=>{if(d)return{...Wt(u),...uu};if(u<=0)return Xr;if(u>=1)return No;let T={...Xr};for(let S of Object.keys(T))T[S]=dt(Xr[S],No[S],u);return T},_t=(u,d,T,S,m,M=!1,C=!1)=>{let $=Tt(u);if(!$)return null;let _=mt.get(u);_||mt.set(u,_={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let Y=$.getBoundingClientRect();_.glow.x<.08&&(_.spread.x=_.spread.v=0),_.x=d===void 0?0:q(d-(Y.left+Y.width/2),-Y.width/2,Y.width/2),_.y=T===void 0?0:q(T-(Y.top+Y.height/2),-Y.height/2,Y.height/2),_.choice=!!S,_.halo=M,_.brief=C,_.height=(S??m??$).offsetHeight,_.small=S?0:1-Pn(2,2.4,(m??$).offsetWidth/Math.max(_.height,1));let A=Wt(_.small,_.brief);return _.level=Math.min(Math.max(_.glow.x,0)+(S?A.select:1),A.stack),_.hold=A.hold,Ve(),_},Ce=(u,d,T)=>{let S=mt.get(u);if(!S)return!1;if(T){let Y=S.glow.x!==0;return S.glow.x=S.glow.v=S.spread.x=S.spread.v=S.hold=0,Y}let m=S.by!==-1||S.key||S.hold>0,M=S.hold>0;S.hold=Math.max(0,S.hold-d);let C=Wt(S.small,S.brief),$=It(S.glow,m?S.level:0,{omega:m?C.riseSpeed:C.fadeSpeed,zeta:1},d),_=It(S.spread,m||S.glow.x>.004?1:0,{omega:C.spreadSpeed,zeta:1},d);return M||$||_&&S.glow.x>.004},pt=u=>{let d=mt.get(u);if(!d||d.glow.x<=.004)return;let T=Wt(d.small,d.brief),S=Math.max(.5,u.grow??1),m=q(d.spread.x),M=d.choice?T.selectReach+T.selectSpread*m:T.reach+T.spread*m;return{x:d.x/S,y:d.y/S,r:d.height*M,amount:Math.max(0,d.glow.x)*T.amount,blob:1,halo:d.halo?{around:"body",amount:T.halo}:void 0}},Ct=new Map,xn=u=>{let d=Ct.get(u);return d||Ct.set(u,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},$t=(u,d)=>{let T=u.getBoundingClientRect();return{x:T.left+T.width/2-d.x.x,y:T.top+T.height/2-d.y.x}},Tn=(u,d)=>{d.by=null,u.held=!1},yn=(u,d,T)=>{let S=Ct.get(u);if(!S&&u.grow===void 0)return!1;let m=Tt(u);if(!m)return!1;let M=S??xn(u);M.by&&(u.pull!==!0||!yt.on)&&Tn(u,M);let C=1,$=1,_=!1;if(T)M.x.x=M.x.v=M.y.x=M.y.v=M.driftX=M.driftY=0;else if(M.by||M.x.x!==0||M.y.x!==0||M.x.v!==0||M.y.v!==0||M.driftX!==0||M.driftY!==0){let zt=Math.max(m.offsetWidth,1),Dt=Math.max(m.offsetHeight,1),Mt=Math.max(zt,Dt),Ft=Mt<=yt.smallUntil,qe=0,X=0,D=M.by;if(D){let le=$t(m,M),Ge=Ft?D.nowX-D.x-(le.x-D.cx):D.nowX-q(D.nowX,le.x-zt/2,le.x+zt/2),ge=Ft?D.nowY-D.y-(le.y-D.cy):D.nowY-q(D.nowY,le.y-Dt/2,le.y+Dt/2),Ie=Ft?yt.smallReach+yt.smallReachPerPx*Mt:Math.min(yt.reachMax,yt.reach+yt.reachPerPx*Mt);qe=zi(Ge,Ie,yt.resistance),X=zi(ge,Ie,yt.resistance),d>0&&(M.driftX+=((le.x-D.lastX)/d-M.driftX)*Math.min(1,d*yt.driftIn),M.driftY+=((le.y-D.lastY)/d-M.driftY)*Math.min(1,d*yt.driftIn)),D.lastX=le.x,D.lastY=le.y}else M.driftX=Math.abs(M.driftX)<1?0:M.driftX*Math.exp(-d*yt.driftOut),M.driftY=Math.abs(M.driftY)<1?0:M.driftY*Math.exp(-d*yt.driftOut);let ne=D?{omega:2*Math.PI/(yt.follow+yt.followPerPx*D.size),zeta:1}:{omega:2*Math.PI/yt.release,zeta:1-yt.releaseBounce},we=It(M.x,qe,ne,d),Oe=It(M.y,X,ne,d),Ke=Ft?yt.smallStretchMax:yt.stretchMax,ae=(le,Ge,ge)=>Math.min(Ke,yt.stretch*Math.abs(le.x)/Ge+yt.stretchPerSpeed*Math.abs(le.v)+yt.stretchPerDrift*Math.abs(ge)),rt=ae(M.x,zt,M.driftX),Ne=ae(M.y,Dt,M.driftY);C=(1+rt)/Math.sqrt(1+Ne),$=(1+Ne)/Math.sqrt(1+rt),_=!!D||we||Oe||M.driftX!==0||M.driftY!==0}let Y=Math.abs(M.x.x)>.01||Math.abs(M.y.x)>.01,A=`${M.x.x.toFixed(3)}px`,ye=`${M.y.x.toFixed(3)}px`,he=Y?M.own?`calc(${M.own[0]} + ${A}) calc(${M.own[1]??"0px"} + ${ye})`:`${A} ${ye}`:"",te=u.grow??1,He=Math.abs(C-1)<1e-4&&Math.abs($-1)<1e-4,St=He?te===1?"":te.toFixed(4):`${(te*C).toFixed(5)} ${(te*$).toFixed(5)}`;(he!==M.moved||St!==M.scaled)&&(_=!0),he!==M.moved&&(m.style.translate=M.moved=he),St!==M.scaled&&(m.style.scale=M.scaled=St);let de=u.pulled??(u.pulled={x:0,y:0,sx:1,sy:1});return de.x=Y?M.x.x:0,de.y=Y?M.y.x:0,de.sx=He?1:C,de.sy=He?1:$,_},F=u=>{let d=Fe.x-u.screenX,T=Fe.y-u.screenY,S=Math.hypot(d,T),m=u.cursorLight?Fe.mix:0;return{aim:m>0&&S>.5?Math.round(Math.atan2(T,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:m}},ve=(u,d)=>{let T=pn.on&&d.pointerLight!==!1?q(u.glow.x):0;if(T<=0)return null;let S=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],m=u.onBlob&&u.blob?Math.max(u.blob.hx,u.blob.hy):Math.max(d.hx,d.hy),M=q(pn.size*2*m,pn.sizeMin,Math.max(pn.sizeMin,pn.sizeMax));return[u.x,u.y,M,T*q(dt(pn.strengthDark,pn.strength,Pn(.25,.6,S)))]},se=4,De=Array.from({length:se},(u,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(T=>`${T}[${d}]`)),ze=Array.from({length:se},(u,d)=>`uNearPair[${d}]`),Ye=De[0].length*4+2,ce=u=>u.refraction?u.strength*Math.max(0,u.tune?.mirror??1)*q((1-u.refraction.frost)/.4):0,pe=u=>{let d=u.reflection?q(u.reflection.height*st.reach,st.reachMin,Math.max(st.reachMin,st.reachMax)):0;return{deep:Math.max(.01,st.depth)*Math.max(1,Math.min(u.hx,u.hy,d||1/0)),reach:ce(u)>0&&u.reflection?d:0,soft:Math.max(0,st.soft)*d}},ue=new Map,lt=new Set,Lt=!1,kn=(u,d)=>{let T=Tt(u);if(!T||!d||d.width<2||d.height<2)return null;let S=d.scale&&d.scale>0?d.scale:1,m=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),M=d.refraction?(d.band??0)*d.unit:0;return{v:u,m:d,host:T,g:S,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*S,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*S,hy:Math.max(d.hy,.5*d.unit)*S,r:m*S,fr:Math.min(Math.max(m,M),Math.max(0,Math.min(d.hx,d.hy)-.5))*S,rest:Er*d.unit*S,du:d.unit*S}},on=(u,d,T,S,m)=>{let M=1/u.du,C=d.m,$=C.refraction,_=C.border?Math.max(0,C.borderWidth??1):0,Y=C.border??C.color;m.push((d.x-u.sx)*M,(d.y-u.sy)*M,d.hx*M,d.hy*M),m.push(d.r*M,d.fr*M,Math.max(T*M,.001),Math.max(C.bevel,2)*d.du*M),m.push(C.color[0],C.color[1],C.color[2],$?q($.frost):0),m.push(Y[0],Y[1],Y[2],_>0?q(C.borderAlpha??1):0),m.push(($?.refract??0)*d.du*M,$?1:0,_*d.g*M,F(C).aim),m.push(C.shadow*C.strength,C.shadowSoftness*d.du*M,C.shadowOffset*d.du*M,d.du*M);let A=pe(C),ye=ce(u.m);m.push(A.deep*d.g*M,A.reach*d.g*M,A.soft*d.g*M,ye>0?ce(C)/ye:0);let he=C.glow??pt(d.v);he?m.push((d.sx+he.x*d.g-u.sx)*M,(d.sy+he.y*d.g-u.sy)*M,he.r*d.g*M,Math.max(0,he.amount)):m.push(0,0,1,0);let te=Xe.get(d.v),He=te?ve(te,C):null;He?m.push((d.sx+He[0]*d.g-u.sx)*M,(d.sy+He[1]*d.g-u.sy)*M,He[2]*d.g*M,He[3]):m.push(0,0,1,0),m.push(u.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,S)},Re=u=>{let d=[],T=new Set;for(let C of et){if(C.button!==!0||!C.visible)continue;T.add(C);let $=u.get(C);$===void 0&&u.set(C,$=C.lens(!1));let _=kn(C,$);_&&d.push(_)}lt=T;let S=new Set,m=new Set,M=new Set;for(let C of d){let $=[];for(let he of d){if(he===C||C.host.contains(he.host)||he.host.contains(C.host))continue;let te=Bo(Math.min(C.rest,he.rest));if(te<=0)continue;let He=Math.max(Math.abs(he.x-C.x)-C.hx-he.hx,Math.abs(he.y-C.y)-C.hy-he.hy),St=te*(1-Pn(.5,1,He/te));St>.05&&$.push({b:he,gap:He,k:St,join:(1-Pn(te/4,te/2,He))*q(Vn.light)})}$.sort((he,te)=>he.gap-te.gap);let _=[],Y=[];for(let{b:he,k:te,join:He}of $.slice(0,se))on(C,he,te,He,_),Y.push(he.host);let A=ue.get(C.v);((A?.length??0)!==_.length||_.some((he,te)=>he!==A[te]))&&S.add(C.v),_.length?(ue.set(C.v,_),M.add(C.v)):ue.delete(C.v);let ye=C.v.near??[];(ye.length!==Y.length||Y.some(he=>!ye.includes(he)))&&(C.v.near=Y.length?Y:void 0,m.add(C.v))}for(let C of[...ue.keys()])M.has(C)||(ue.delete(C),S.add(C));return{changed:S,regrouped:m}},Ut={grain:32,most:.85},kt=(u,d,T,S,m,M)=>{let C=d.refraction;if(!C?.part||M||(C.blur??0)>0||(C.radial??0)>0||C.bezel&&C.bezel.depth>0||C.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||u.button===!0&&Vn.on&&ue.get(u)?.length)return null;let $=d.unit,_=C.magnify>=0?1:1/(1+C.magnify),Y=Math.max(d.hx,$/2)+2,A=Math.max(d.hy,$/2)+2,ye=Math.abs(C.refract)*(1+.35*Math.abs(C.dispersion))*$,he=Math.max(C.blurCenter,C.blurEdge)+Math.log2(Math.max($*T/2.27,.001)),te=2**(Math.ceil(Math.max(he,0))+2)+4,He=(Mt,Ft,qe)=>{let X=Math.max(0,Math.floor(q(Mt*T,0,qe)-te)),D=Math.min(qe,Math.ceil(q(Ft*T,0,qe)+te)),ne=Math.min(qe,Math.ceil((D-X)/Ut.grain)*Ut.grain);return[Math.max(0,Math.min(X,qe-ne)),ne]},[St,de]=He(d.cx+Math.min(0,_*(d.bodyX-Y))-ye,d.cx+Math.max(0,_*(d.bodyX+Y))+ye,S),[zt,Dt]=He(d.cy-_*A-ye,d.cy+_*A+ye,m);return de*Dt<Ut.most*S*m?{x:St,y:zt,w:de,h:Dt}:null},wt=(u,d)=>!u||!!d&&u.x<=d.x&&u.y<=d.y&&u.x+u.w>=d.x+d.w&&u.y+u.h>=d.y+d.h,Ot={pad:3,most:.85},At=(u,d,T,S,m,M)=>{if(m||M||u.blob||u.droplet&&u.droplet.r>0||u.droplets?.length)return null;let C=u.unit,$=Math.max(u.hx/C,.5),_=Math.max(u.hy/C,.5),Y=$,A=_,ye=_;if(u.shadow*u.strength>0){let Mt=u.shadowSoftness,Ft=u.shadowOffset;if(!(Mt>0)||!Number.isFinite(Ft))return null;Y=$+1.5*Mt,A=_+Math.max(0,Mt-Ft,1.5*Mt-1.6*Ft),ye=_+Math.max(0,Mt+Ft,1.5*Mt+1.6*Ft)}let he=C*d,te=(u.cx+u.bodyX)/C,He=u.cy/C,St=Math.max(0,Math.floor((te-Y)*he)-Ot.pad),de=Math.min(T,Math.ceil((te+Y)*he)+Ot.pad),zt=Math.max(0,Math.floor((He-A)*he)-Ot.pad),Dt=Math.min(S,Math.ceil((He+ye)*he)+Ot.pad);return de>St&&Dt>zt&&(de-St)*(Dt-zt)<Ot.most*T*S?{x:St,y:zt,w:de-St,h:Dt-zt}:null},Ht=(u,d,T,S)=>{let m=S!==void 0?S:u.lens(d),M=Ae.get(u);if(M||Ae.set(u,M={sent:[],box:""}),!m||m.width<2||m.height<2){u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height),M.sent.length=0;return}let C=`${m.left}|${m.top}|${m.width}|${m.height}`;if(C!==M.box){M.box=C;let Z=u.canvas.style;Z.left=`${m.left}px`,Z.top=`${m.top}px`,Z.width=`${m.width}px`,Z.height=`${m.height}px`}let $=Math.min(window.devicePixelRatio||1,2),_=Math.max(2,Math.round(m.width*$)),Y=Math.max(2,Math.round(m.height*$));(u.canvas.width!==_||u.canvas.height!==Y)&&(u.canvas.width=_,u.canvas.height=Y,M.sent.length=0);let A=m.unit,ye=m.refraction,he=!0,te,He,St=!!ye&&ye.paint.length>1,de=k(m,$),zt=ye?.part?kt(u,m,$,_,Y,de):null;if(ye){te=x.get(u),te||x.set(u,te={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let Z=performance.now(),gt=te.w===_&&te.h===Y&&te.skip===de,ot=wt(te.held,zt);if(he=!T&&gt&&ot&&Z-te.at<ee,!he){let at=de?Math.max(2,Math.ceil(_/2**de)):_,Rn=de?Math.max(2,Math.ceil(Y/2**de)):Y,Xt=p(at,Rn,St?_:0,St?Y:0);Xt.back.ctx.setTransform(1,0,0,1,0,0),Xt.back.ctx.clearRect(0,0,at,Rn),de?Xt.back.ctx.setTransform(at/m.width,0,0,Rn/m.height,0,0):Xt.back.ctx.setTransform($,0,0,$,0,0),St&&Xt.front&&(Xt.front.ctx.setTransform(1,0,0,1,0,0),Xt.front.ctx.clearRect(0,0,_,Y),Xt.front.ctx.setTransform($,0,0,$,0,0)),he=ye.paint(Xt.back.ctx,(Xt.front??g).ctx)===!1&&gt&&ot,he||(He=Xt,te.w=_,te.h=Y,te.skip=de,te.at=Z)}}V.length=fe.length=ke.length=0;let Dt=ye?q((1-ye.frost)/.4):0,Mt=m.strength*Math.max(0,m.tune?.mirror??1)*Dt,Ft=Mt>.001?m.reflection:void 0;if(d&&m.reflection&&!Ft){let Z=L.get(u);Z&&(Z.due=!0)}let qe;if(Ft){let Z=L.get(u);Z||L.set(u,Z={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let gt=Z,ot=q(Ft.height*st.reach,st.reachMin,Math.max(st.reachMin,st.reachMax)),at=Math.max(2,Math.ceil((m.width+2*ot)*O)),Rn=Math.max(2,Math.ceil((m.height+2*ot)*O)),Xt=performance.now();if((d||Ft.live&&T||Z.w!==at||Z.h!==Rn||Z.reach!==ot)&&(Z.due=!0),Z.due&&Z.w&&H&&!Ft.live&&Xt-Z.at<ie)Z.busy=!0;else if(Z.due&&Z.w&&Xt-Z.at<me)Z.timer||(Z.timer=window.setTimeout(()=>{gt.timer=0,L.get(u)===gt&&(u.repaint=!0,Ve())},me-(Xt-Z.at)));else if(Z.due){Z.due=!1,(U.canvas.width!==at||U.canvas.height!==Rn)&&(U.canvas.width=at,U.canvas.height=Rn);let mn=U.ctx;mn.setTransform(1,0,0,1,0,0),mn.clearRect(0,0,at,Rn),mn.setTransform(O,0,0,O,ot*O,ot*O),Ft.paint(mn,ot),qe=Z,Z.w=at,Z.h=Rn,Z.at=Xt,Z.left=m.left,Z.top=m.top,Z.reach=ot,J.push(Z),he=!1}R("uAroundBox",(Z.left-m.left-Z.reach)/A,(Z.top-m.top-Z.reach)/A,Z.w/O/A,Z.h/O/A),R("uAroundScale",O*A),R("uReach",ot/A)}else R("uAroundBox",0,0,1,1),R("uAroundScale",1),R("uReach",0);R("uTextured",ye?1:0),R("uRefract",ye?.refract??0),R("uMag",ye?.magnify??0),R("uDisp",ye?.dispersion??0),R("uBlurCenter",ye?.blurCenter??0),R("uBlurEdge",ye?.blurEdge??0),R("uBlurShift",Math.log2(Math.max(A*$/2.27,.001))),R("uFrost",ye?.frost??0),R("uBackSkip",de),R("uFrostBlur",Math.max(0,ye?.blur??0)/A),R("uFrostMix",q(ye?.blurMix??1));let X=Math.max(0,ye?.radial??0);R("uRadial",X*window.innerWidth/A,X*window.innerHeight/A);let D=ye?.bezel&&ye.bezel.depth>0?ye.bezel:void 0;R("uBezel",D?D.depth/A:0,D?D.bend/A:0,D?q(D.zoom??1,.25,8):1,D?Math.max(0,D.split??0):0),R("uBezelShine",D?q(D.shine??0):0),R("uCssPx",1/A),R("uSize",_,Y),R("uUnit",A*$),R("uDevicePx",1/(A*$)),R("uCenter",m.cx/A,m.cy/A),R("uHalf",Math.max(m.hx/A,.5),Math.max(m.hy/A,.5));let ne=Math.max(0,Math.min(m.radius,m.hx-.5,m.hy-.5)/A);R("uRadius",ne);let we=ye?D?D.depth/A:m.band??0:0;R("uBand",we);let Oe=Z=>Math.min(Math.max(Z,we),Math.max(0,(Math.min(m.hx,m.hy)-.5)/A));R("uFieldRadius",Oe(ne));let[Ke,ae,rt,Ne]=m.corners?m.corners.map(Z=>Math.max(0,Math.min(Z,m.hx-.5,m.hy-.5)/A)):[ne,ne,ne,ne];R("uCorners",Ke,ae,rt,Ne),R("uFieldCorners",Oe(Ke),Oe(ae),Oe(rt),Oe(Ne)),R("uBodyX",m.bodyX/A),R("uDrop",(m.droplet?.x??0)/A,(m.droplet?.r??0)/A,(m.droplet?.k??0)/A);let le=m.droplets,Ge=le?Math.min(Di.length,le.length):0;R("uDropCount",Ge);for(let Z=0;Z<Ge;Z++)R(Di[Z],le[Z].x/A,le[Z].y/A,le[Z].r/A,le[Z].k/A);let ge=m.blob;R("uBlob",(ge?.x??0)/A,(ge?.y??0)/A,(ge?.hx??0)/A,(ge?.hy??0)/A),R("uBlobShape",(ge?.r??0)/A,(ge?.k??0)/A),R("uBlobNeck",(ge?.neck?.x??0)/A,(ge?.neck?.w??0)/A),R("uBlobFade",ge?.fade?.amount??0,ge?.fade?.reach??.5);let Ie=ge?.material;R("uBlobMat",q(Ie?.frost??0),Math.max(0,Ie?.blur??0)/A,Math.max(.05,Ie?.bendCurve??1.6),.35*Math.max(.05,Ie?.bendDepth??1)),R("uBlobLine",Math.max(0,Ie?.borderWidth??0)/A,q(Ie?.borderAlpha??0),Ie?1:0,q(Ie?.borderShade??1));let Je=Ie?.color??m.color;R("uBlobLook",Je[0],Je[1],Je[2],Math.max(0,Ie?.saturation??m.tune?.saturation??1)),R("uBevel",Math.max(m.bevel,2));let $e=m.tune??{};R("uRim",.55*m.strength*($e.rim??1)),R("uCaustic",.08*m.strength*($e.caustic??1)),R("uInner",.1*m.strength*($e.inner??1)),R("uTopRefl",.3*m.strength*($e.reflection??1)),R("uTopBase",.02*m.strength*($e.reflection??1)),R("uRimWidth",Math.max(.05,$e.rimWidth??1)),R("uFresnel",.02*($e.fresnel??1));let Ze=m.reflection?q(m.reflection.height*st.reach,st.reachMin,Math.max(st.reachMin,st.reachMax)):0,fn=Math.max(.01,st.depth)*Math.max(1,Math.min(m.hx,m.hy,Ze||1/0))/A;R("uMirror",q(st.line)*Mt,st.band*Mt,fn,q(st.dim)),R("uSoft",Math.max(0,st.soft)*Ze/A);let hn=Math.max(st.near+st.mid+st.far,.001);R("uSeen",st.near/hn,st.mid/hn,st.far/hn,Math.max(0,st.gain)),R("uBounce",Math.max(0,st.bounce),q(st.tint)*Dt),R("uFall",Math.max(.05,st.fall)),R("uUnder",Math.max(0,st.under),Math.max(st.under+.001,st.underFull)),R("uBendCurve",Math.max(.05,$e.bendCurve??1.6)),R("uEdgeBand",.35*Math.max(.05,$e.bendDepth??1)),R("uSaturation",Math.max(0,$e.saturation??1)),R("uFrostEdge",Math.max(.05,$e.frostEdge??1)),R("uShadow",m.shadow*m.strength),R("uShadowSoft",m.shadowSoftness),R("uShadowOffset",m.shadowOffset),R("uShadowFlush",m.shadowFlush?1:0),R("uSurface",...m.surface),R("uColor",...m.color),R("uEdgeClear",m.edgeClear),R("uBorder",...m.border??m.color);let Sn=m.outline&&m.outline.alpha>0?Math.max(0,m.outline.width):0;R("uBorderWidth",m.border?(Math.max(0,m.borderWidth??1)+Sn)/A:0),R("uOutline",...m.outline?.color??m.color,Sn?q(m.outline.alpha):0),R("uOutlineWidth",Sn/A),R("uBorderAlpha",q(m.borderAlpha??1));let{aim:Bn,mix:Hn}=F(m);R("uLightDir",Math.cos(Bn),Math.sin(Bn)),R("uLightMix",Hn);let Jt=m.glow??pt(u);R("uGlow",(Jt?.x??0)/A,(Jt?.y??0)/A,(Jt?.r??0)/A,Math.max(0,Jt?.amount??0)),R("uGlowHalo",Jt?.halo?Jt.halo.around==="blob"&&ge?2:1:0,q(Jt?.halo?.amount??0)),R("uGlowBlob",q(Jt?.blob??1));let Qe=Xe.get(u),Mn=m.lightOf&&m.lightOf!==u?Xe.get(m.lightOf):void 0;if(Mn)Qe={...Mn,x:Mn.x+Mn.sx-Mn.bodyX-m.screenX,y:Mn.y+Mn.sy-m.screenY};else if(pn.on&&m.pointerLight!==!1){if(!Qe){let gt=Tt(u);Qe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!gt&&getComputedStyle(gt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Xe.set(u,Qe)}Qe.sx=m.screenX+m.bodyX,Qe.sy=m.screenY,Qe.hx=m.hx,Qe.hy=m.hy,Qe.bodyX=m.bodyX,Qe.blob=ge?{x:ge.x,y:ge.y,hx:ge.hx,hy:ge.hy}:null;let Z=Qe.press||We.id!==-1&&tt(u,Qe)&&_e(u);Z!==Qe.press&&(je=!0,Z&&(Qe.x=We.x-m.screenX,Qe.y=We.y-m.screenY,Qe.onBlob=Yt(Qe)&&(Math.abs(We.x-Qe.sx)>Qe.hx||Math.abs(We.y-Qe.sy)>Qe.hy))),Qe.press=Z}let En=Qe?ve(Qe,m):null;En?R("uLight",En[0]/A,En[1]/A,En[2]/A,En[3]):R("uLight",0,0,1,0);let Ln=u.button===!0&&Vn.on?ue.get(u):void 0,ln=Ln?Math.min(se,Ln.length/Ye):0;R("uNearCount",ln),ln&&R("uNearFade",Math.max(.01,Vn.lightFade));for(let Z=0;Z<ln;Z++){let gt=De[Z];for(let ot=0;ot<gt.length;ot++){let at=Z*Ye+ot*4;R(gt[ot],Ln[at],Ln[at+1],Ln[at+2],Ln[at+3])}R(ze[Z],Ln[Z*Ye+Ye-2],Ln[Z*Ye+Ye-1])}if(he&&M.sent.length===V.length&&V.every((Z,gt)=>Z===M.sent[gt]))return;M.sent=V.slice(),(e.width<_||e.height<Y)&&(e.width=Math.max(e.width,_),e.height=Math.max(e.height,Y)),t.viewport(0,0,_,Y),t.activeTexture(t.TEXTURE0),te&&He?te.held=h(te.back,He.back.canvas,!0,zt):t.bindTexture(t.TEXTURE_2D,te?.back.tex??Q.back),t.activeTexture(t.TEXTURE1),te&&He?.front&&St?h(te.front,He.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,St&&te?.front.tex||Q.front),t.activeTexture(t.TEXTURE2),qe?h(qe.pic,U.canvas,!0):t.bindTexture(t.TEXTURE_2D,Ft&&L.get(u)?.pic.tex||Q.back),Le();let qt=ye&&!ge?.material?Math.max(0,ye.blur??0)*Math.min(1,Math.max(.05,$e.frostEdge??1))*$:0,Nt=qt>=P.sigma&&4*m.hx*m.hy*$*$>=P.area?Math.min(P.most,Math.floor(qt/P.texel)):0,ct=Nt>=2?Math.ceil(_/Nt)+1:0,An=Nt>=2?Math.ceil(Y/Nt)+1:0;if(Nt>=2&&Me(ct,An)){let Z=1/(Nt*j.w),gt=1/(Nt*j.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Q.front),t.bindFramebuffer(t.FRAMEBUFFER,j.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,ct,An),t.uniform4f(z,1,Nt,Z,gt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,_,Y),t.bindTexture(t.TEXTURE_2D,j.tex),t.uniform4f(z,2,Nt,Z,gt),K=2}else K&&(t.uniform4f(z,0,1,0,0),K=0);let xt=At(m,$,_,Y,ln,!!Jt?.halo);xt&&(t.enable(t.SCISSOR_TEST),t.scissor(xt.x,Y-xt.y-xt.h,xt.w,xt.h)),t.drawArrays(t.TRIANGLES,0,3),u.ctx.clearRect(0,0,_,Y),xt?(t.disable(t.SCISSOR_TEST),u.ctx.drawImage(e,xt.x,e.height-Y+xt.y,xt.w,xt.h,xt.x,xt.y,xt.w,xt.h)):u.ctx.drawImage(e,0,e.height-Y,_,Y,0,0,_,Y),u.drawn?.()},dn=new Set,sn=u=>{let d=!1;for(let T of[...dn])T(u)?d=!0:dn.delete(T);return d},Zt=!1,Cn=0,en=u=>{let d=Cn?Math.min((u-Cn)/1e3,.03333333333333333):.016666666666666666;Cn=u,Zt=sn(d),Zt?requestAnimationFrame(en):Cn=0},Fn=()=>{Zt||!dn.size||(Zt=!0,requestAnimationFrame(en))},tn=0,nn=0,Wn=u=>{if(tn=0,it)return;let d=nn?Math.min((u-nn)/1e3,1/30):1/60;nn=u;let T=Pe.matches,S=Fe.active&&!T?1:0,m=Fe.mix;Fe.mix+=(S-Fe.mix)*Math.min(1,d*6),Math.abs(Fe.mix-S)<.002&&(Fe.mix=S);let M=Fe.moved||Fe.mix!==m;Fe.moved=!1;let C=Fe.mix!==S;H=B||C,sn(d)&&(C=H=!0);let $=Vn.on;if(!$&&ue.size){for(let A of ue.keys())A.near=void 0,A.dirty=!0;ue.clear()}let _=[],Y=Lt;Lt=!1;for(let A of et){let ye=A.step(d,T),he=yn(A,d,T),te=ye||he,He=vt(A,d,T),St=Ce(A,d,T),de=He||St;(te||de)&&(C=H=!0);let zt=$&&A.button===!0;if(zt&&A.visible!==lt.has(A)&&(Y=!0),!A.visible)continue;let Dt=A.repaint===!0;if(te||de||A.dirty||Dt||M){let Mt=A.dirty;A.dirty=!1,A.repaint=!1,zt?_.push({v:A,refresh:Mt,repaint:te||Mt||Dt}):Ht(A,Mt,te||Mt||Dt)}}if($&&(_.length||Y)){let A=new Map;for(let te of _)A.set(te.v,te.v.lens(te.refresh));let{changed:ye,regrouped:he}=Re(A);for(let te of _)Ht(te.v,te.refresh,te.repaint||he.has(te.v),A.get(te.v));for(let te of ye)te.visible&&!_.some(He=>He.v===te)&&Ht(te,!1,he.has(te),A.get(te))}if(je&&(C=!0),je=!1,C)for(let A of J)A.busy=!0;if(J.length=0,B=C,C)Ve();else{tn||(nn=0);let A=!1;for(let[ye,he]of L)he.busy&&(he.busy=!1,he.due=!0,he.at=0,ye.repaint=!0,A=!0);A&&Ve()}},Ve=()=>{!tn&&!it&&(tn=requestAnimationFrame(Wn))},Pt=()=>{for(let u of et)u.dirty=!0;Ve()};window.addEventListener("pointermove",u=>{u.pointerType==="mouse"&&(Fe.x=u.clientX,Fe.y=u.clientY,Fe.active=!0,Fe.moved=!0,Ve())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Fe.active=!1,Fe.moved=!0,Ve()}),window.addEventListener("pointerdown",u=>{if(!yt.on||u.button!==0||Pe.matches||!(u.target instanceof Node)||Fo.has(u))return;let d=null,T=null;for(let M of et){let C=Tt(M);if(!(M.pull!==!0||!C||!C.contains(u.target)||C.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ct.get(M)?.by)return;(!T||T.contains(C))&&(d=M,T=C)}}if(!d||!T)return;let S=xn(d);if(!S.moved){let M=getComputedStyle(T).translate;S.own=!M||M==="none"?null:M.split(" ")}let m=$t(T,S);S.by={id:u.pointerId,x:u.clientX,y:u.clientY,nowX:u.clientX,nowY:u.clientY,cx:m.x,cy:m.y,lastX:m.x,lastY:m.y,size:Math.max(T.offsetWidth,T.offsetHeight)},S.driftX=S.driftY=0,d.held=!0,Ve()},{passive:!0,capture:!0}),window.addEventListener("pointermove",u=>{for(let d of Ct.values())d.by?.id===u.pointerId&&(d.by.nowX=u.clientX,d.by.nowY=u.clientY,Ve())},{passive:!0,capture:!0});let Yn=u=>{for(let[d,T]of Ct)T.by?.id===u.pointerId&&(Tn(d,T),Ve())};window.addEventListener("pointerup",Yn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Yn,{passive:!0,capture:!0});let Nn=()=>{Fe.moved=!0,Ve()};window.addEventListener("pointermove",u=>{!pn.on||u.pointerId!==We.id||(We.x=u.clientX,We.y=u.clientY,We.over=u.target,Nn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{!pn.on||u.button!==0||Fo.has(u)||(We.x=u.clientX,We.y=u.clientY,We.over=u.target,We.id=u.pointerId,Nn())},{passive:!0,capture:!0});let Zn=u=>{if(u.pointerId===We.id){We.id=-1;for(let d of Xe.values())d.press=!1;Nn()}};window.addEventListener("pointerup",Zn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Zn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{if(u.button!==0||Fo.has(u)||!(u.target instanceof Node))return;let d=u.target instanceof Element?u.target.closest(nt):null,T=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,S=null,m=null;for(let C of et){let $=Tt(C);!$||$.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(C.button===!0?!(C.pressArea??$).contains(u.target):!T||C.choices===!1||!C.visible||!$.contains(T))||(!m||m.contains($))&&(S=C,m=$)}let M=S&&_t(S,u.clientX,u.clientY,S.button===!0?void 0:T??void 0);M&&(M.by=u.pointerId)},{passive:!0,capture:!0});let $n=u=>{for(let d of mt.values())d.by===u.pointerId&&(d.by=-1,Ve())};window.addEventListener("pointerup",$n,{passive:!0,capture:!0}),window.addEventListener("pointercancel",$n,{passive:!0,capture:!0});let Un=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&u.repeat)return;if(!d){for(let $ of mt.values())$.key=!1;return Ve()}let T=document.activeElement;if(!T)return;let S=T.closest(nt),m=S&&!S.matches('[data-disabled], [aria-disabled="true"]')?S:null,M=null,C=null;for(let $ of et){let _=Tt($);if(!(!_||_.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if($.button===!0){if(!T.contains($.canvas))continue;let Y=_t($);Y&&(Y.key=!0)}else m&&$.choices!==!1&&$.visible&&_.contains(m)&&(!C||C.contains(_))&&(M=$,C=_)}if(M&&m){let $=m.getBoundingClientRect(),_=_t(M,$.left+$.width/2,$.top+$.height/2,m);_&&(_.key=!0)}Ve()};window.addEventListener("keydown",Un,!0),window.addEventListener("keyup",Un,!0),window.addEventListener("focusout",()=>{for(let u of mt.values())u.key=!1;Ve()},!0);let Jn=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&(!pn.on||u.repeat))return;let T=document.activeElement;for(let[S,m]of Xe){let M=d&&!m.free&&!!T&&T.contains(S.canvas);M&&!m.key&&!m.press&&(m.x=m.bodyX,m.y=0),m.key=M}Ve()};return window.addEventListener("keydown",Jn,!0),window.addEventListener("keyup",Jn,!0),window.addEventListener("focusout",()=>{for(let u of Xe.values())u.key=!1;Ve()},!0),new MutationObserver(Pt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Pt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Pt),window.addEventListener("resize",Pt,{passive:!0}),e.addEventListener("webglcontextlost",()=>{it=!0;for(let u of et)u.lost(),u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height);for(let[u,d]of Ct){let T=Tt(u);u.held=!1,T&&d.moved&&(T.style.translate=""),T&&d.scaled&&(T.style.scale="")}Ct.clear(),Fn(),Ma=void 0}),{add:u=>{et.add(u),Lt=!0,Ve()},remove:u=>{et.delete(u),Xe.delete(u),mt.delete(u),u.button===!0&&(Lt=!0,Ve()),ue.delete(u),lt.delete(u),u.near=void 0;let d=Ct.get(u);if(d){Ct.delete(u),u.held=!1;let m=Tt(u);m&&d.moved&&(m.style.translate=""),m&&d.scaled&&(m.style.scale="")}let T=L.get(u);T&&(L.delete(u),clearTimeout(T.timer),t.deleteTexture(T.pic.tex));let S=x.get(u);S&&(x.delete(u),t.deleteTexture(S.back.tex),t.deleteTexture(S.front.tex))},wake:Ve,light:(u,d)=>{u.button===!0||d?.press?_t(u,void 0,void 0,void 0,d?.on,d?.press===!0&&u.button!==!0,d?.brief):_t(u,void 0,void 0,d?.on??Tt(u)??void 0,void 0,!1,d?.brief)},lit:u=>(mt.get(u)?.glow.x??0)>.004||(Xe.get(u)?.glow.x??0)>.004,drive:u=>(dn.add(u),it?Fn():Ve(),()=>void dn.delete(u)),resolveColor:ft}}var Ma;function tr(){return typeof window>"u"?null:(Ma===void 0&&(Ma=mu()),Ma)}var rn=require("react/jsx-runtime"),Oi=1.08,pu=1.04,Gi=.08,gu=6,bu=.25,Wi=new WeakMap;var $i=.16,Ui=.15,Ea={x:24,y:20},Vr={amount:.5,in:30,out:5,even:4,back:12},Ra={after:120,apart:50},Hi=0,qi=0;function vu(e,t){let n=()=>{let r=Math.max(Hi,qi+Ra.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));Hi=performance.now()+Ra.apart,e(0),t()};e(window.setTimeout(n,Ra.after))}var zo=24,Do=128,wu=`
${Ii}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function Io(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((a,o)=>Io(a,t[o]));if(!(0,Vt.isValidElement)(e)||!(0,Vt.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let a of new Set([...Object.keys(n),...Object.keys(r)])){let o=n[a],s=r[a];if(a==="children"){if(!Io(o,s))return!1}else if((a==="icon"||(o===null||typeof o!="object")&&typeof o!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(o,s)&&!(typeof o=="function"&&typeof s=="function"))return!1}return!0}function Kr({children:e}){let[t,n]=(0,Vt.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!Io(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,rn.jsx)(rn.Fragment,{children:e.map((a,o)=>(0,rn.jsx)(Kr,{children:a},o))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,rn.jsx)(rn.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let a=String(e);return(0,rn.jsxs)(rn.Fragment,{children:[(0,rn.jsx)("span",{"aria-hidden":!0,children:Array.from(a,(o,s)=>(0,rn.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":s},children:o},s))},t.turn),(0,rn.jsx)("span",{className:"sr-only",children:a})]})}return(0,rn.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function _o(){return(0,rn.jsx)("style",{href:"liquid-glass",precedence:"default",children:wu})}function Ta({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:a,live:o=!1,slack:s=0,except:i,trigger:l,disabled:c=!1,swell:f=!0,pulse:h,pulseHold:v,pull:g=!0,restHeight:y,optics:E}){let N=(0,Vt.useRef)(null),w=(0,Vt.useRef)(t);w.current=t;let p=Math.max(0,typeof s=="number"?s:s.x??0),b=Math.max(0,typeof s=="number"?s:s.y??0),k=typeof s=="object"&&!!s.fixedWidth,x=(0,Vt.useRef)({tint:n,blur:r,optics:E,restHeight:y});x.current={tint:n,blur:r,optics:E,restHeight:y};let U=(0,Vt.useRef)(null);(0,Vt.useEffect)(()=>U.current?.(),[t,n,r,E,y]);let J=(0,Vt.useRef)(null),L=(0,Vt.useRef)(v);L.current=v;let O=(0,Vt.useRef)(null),me=(0,Vt.useRef)(t);(0,Vt.useEffect)(()=>{let H=me.current;me.current=t,H!==t&&H!=="none"&&t!=="none"&&O.current?.()},[t]);let ie=(0,Vt.useRef)(h);return(0,Vt.useEffect)(()=>{Object.is(ie.current,h)||(ie.current=h,J.current?.())},[h]),(0,Vt.useEffect)(()=>{let H=N.current,B=H?.parentElement,Q=H?.getContext("2d"),ee=c?null:tr();if(!H||!B||!Q||!ee)return;let P=e==="clear",z=0,K=0,j=!1,Me=null,xe=null,W=[1,1,1],V=[[1,1,1],[1,1,1]],fe=null,ke=1,R=null,Te=!1,Le=1,Ae=!1,et=!1,Pe=!1,it=!1,bt=!1,I={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},G={x:0,v:0},oe={x:0,v:0},ft={x:0,v:0},Fe={x:1,v:0},We={x:0,v:0},Xe=[],je=[],Tt=(Re,Ut,kt,wt)=>{let Ot=`${Ut.toFixed(1)}|${kt.toFixed(3)}|${wt.toFixed(3)}`;if(je[Re]===Ot)return;je[Re]=Ot;let At=Xe[Re].el.style;At.setProperty("--glass-drop-x",`${Ut.toFixed(1)}px`),At.setProperty("--glass-drop-size",kt.toFixed(3)),At.setProperty("--glass-drop-out",wt.toFixed(3))},Yt=0,tt=0,_e=[],vt=0,nt=0,mt=0,Wt=!1,_t=()=>{Wt=!1,it?(oe.v+=Ea.x,ft.v+=Ea.y):mt=$i},Ce=0,pt=0,Ct="",xn="",$t="",Tn=Re=>{Ct!==Re&&(Ct=Re,Re?B.style.setProperty("--glass-bend",Re):B.style.removeProperty("--glass-bend"))},yn=()=>1+2*gu/Math.max(z,1),F={canvas:H,ctx:Q,dirty:!0,visible:!1,button:f,pull:g&&f,grow:1,step:(Re,Ut)=>{if(Ut){G.x=oe.x=ft.x=G.v=oe.v=ft.v=0,We.x=j&&w.current==="apart"?1:0,We.v=0;for(let Ve of _e)Ve.x=We.x,Ve.v=0;return vt=We.x?0:1,pt=it?1:0,nt=mt=Ce=0,Wt=!1,Tn(""),Fe.x=1,F.grow=1,Le!==1&&(F.dirty=!0),Le=1,!1}let kt=nt>0;nt=Math.max(0,nt-Re);let wt=mt>0;mt=Math.max(0,mt-Re);let Ot=it||kt||wt?1:0,At=Pe||f&&F.held===!0||kt,Ht=At?Math.min(Oi,yn()):Ot?Math.min(pu,yn()):1,dn=It(G,At?1:0,cn.press,Re),sn=It(oe,Ot,cn.hoverX,Re),Zt=It(ft,Ot,cn.hoverY,Re),Cn=It(Fe,Ht,cn.press,Re),en=w.current==="apart"&&F.visible&&!Pe,Fn=Xe.length>0,tn=j?It(We,en?1:0,Fn?en?cn.budBody:cn.budIn:en?cn.dropletOut:cn.dropletIn,Re):!1;tt=Fn&&en?tt+Re:0;for(let Ve=0;Ve<Xe.length;Ve++){let Pt=en&&tt>=_n.wait+(Ve?_n.lead+(Ve-1)*_n.stagger:0);(It(_e[Ve]??={x:0,v:0},Pt?1:0,Pt?cn.budOut:cn.budIn,Re)||en&&!Pt)&&(tn=!0)}vt=q(vt+(en?-1:1)*Re*12),Wt&&(en||We.x<Ui)&&_t(),Ce=q(Ce+((kt?1:0)-Ce)*Math.min(1,Re*(kt?Vr.in:Vr.out))),!kt&&Ce<.004&&(Ce=0),pt=q(pt+(Ot-pt)*Math.min(1,Re*(Ot>pt?Vr.even:Vr.back)));let nn=Ce*Vr.amount*2*Gi;Tn(Ce?`${(1+nn*(oe.x-pt)*K/Math.max(z,1)).toFixed(4)} ${(1+nn*(ft.x-pt)).toFixed(4)}`:""),F.grow=Fe.x;let Wn=1-Le>.004;return Le=Wn?Le+(1-Le)*Math.min(1,Re*14):1,dn||sn||Zt||Cn||tn||kt||wt||Wt||Ce>0||Wn||P&&o&&F.visible},lens:Re=>{if(Re){z=B.offsetWidth,K=B.offsetHeight;let qe=getComputedStyle(B),X=ae=>ae.endsWith("%")?Math.min(z,K)*parseFloat(ae)/100:parseFloat(ae)||0,D=X(qe.borderTopLeftRadius);Me=D>=Math.min(z,K)/2-.5?null:D;let ne=[D,X(qe.borderTopRightRadius),X(qe.borderBottomRightRadius),X(qe.borderBottomLeftRadius)];xe=Me!==null&&ne.some(ae=>Math.abs(ae-D)>.01)?ne:null;let we=j,Oe=w.current==="none"?[]:[...B.children].filter(ae=>ae.hasAttribute("data-glass-drop"));j=Oe.length>0,Xe=Oe.length>1?Oe.map(ae=>({x:ae.offsetLeft+B.clientLeft+ae.offsetWidth/2-z/2,y:ae.offsetTop+B.clientTop+ae.offsetHeight/2-K/2,r:ae.offsetWidth/2,el:ae})).sort((ae,rt)=>ae.x-rt.x).slice(0,4):[],je.length=0,Yt=Xe.length?Math.max(0,z/2-(Xe[0].x-Xe[0].r-Math.max(0,Xe[1].x-Xe[1].r-Xe[0].x-Xe[0].r))):0,j!==we&&ee.wake();let Ke=ee.resolveColor(lr(B.parentElement));if(W=[Ke[0],Ke[1],Ke[2]],P){let ae=x.current.optics,rt=.2126*W[0]+.7152*W[1]+.0722*W[2],Ne=ae?.tintColor||getComputedStyle(B).getPropertyValue("--glass-tint").trim()||(rt>.5?"":ae?.dark?.tintColor??""),le=Ne?ee.resolveColor(Ne):null,Ge=le?[le[0],le[1],le[2]]:rt>.5?[1,1,1]:[0,0,0],ge=.2126*Ge[0]+.7152*Ge[1]+.0722*Ge[2]>.5?"light":"dark";B.dataset.glassTone!==ge&&(B.dataset.glassTone=ge),Te=ge==="dark",V=[Ge,Ge];let Ie=Te?{...ae,...ae?.dark}:ae,Je=Ie?.borderColor&&(Ie.borderAlpha??0)>0?ee.resolveColor(Ie.borderColor):null;fe=Je?[[Je[0],Je[1],Je[2]],[Je[0],Je[1],Je[2]]]:null,ke=Je?q((Ie?.borderAlpha??0)*Je[3]):1;let $e=(Ie?.outlineAlpha??0)>0?ee.resolveColor(Ie?.outlineColor||"#000000"):null;R=$e?{color:[$e[0],$e[1],$e[2]],alpha:q((Ie?.outlineAlpha??0)*$e[3])}:null,Le=1,et=!0}else{let ae="glassReady"in B.dataset,rt=B.style.transition;B.style.transition="none",ae&&delete B.dataset.glassReady;let Ne=getComputedStyle(B),le=ee.resolveColor(Ne.backgroundColor),Ge=Ne.borderTopStyle==="solid"&&parseFloat(Ne.borderTopWidth)||0,ge=ee.resolveColor(Ne.borderTopColor),Ie=Ne.backgroundImage!=="none"||Ne.borderTopStyle!=="solid"&&Ne.borderTopStyle!=="none";ae&&(B.dataset.glassReady="",getComputedStyle(B).backgroundColor),B.style.transition=rt;let Je=er(W,[le[0],le[1],le[2]],le[3]),$e=Ge>0&&ge[3]>.02?er(Je,[ge[0],ge[1],ge[2]],ge[3]):null;Ae=Ie||le[3]<.02&&!$e;let Ze=et?er(V[0],V[1],Le):Je,fn=et&&fe?er(fe[0],fe[1],Le):$e??Je,hn=et&&(Ze.some((Sn,Bn)=>Math.abs(Sn-Je[Bn])>.004)||!!fe!=!!$e);V=[Ze,Je],fe=$e?[fn,$e]:null,Le=hn?0:1,et=!0,hn&&ee.wake()}}if(z<2||K<2)return null;if(Ae)return bt&&(bt=!1,delete B.dataset.glassReady),null;let Ut=q(G.x,-.12,1.15),kt=Math.max(.5,Fe.x),wt=dt(1,Math.min(Oi,yn()),Ut)/kt,Ot=K*Gi/kt,At=Xe.length>0,Ht=j?q(We.x,0,At?1.2:1.06):0,dn=At?Yt*Ht:K*(1+bu)*Ht,sn=Math.max(1,x.current.restHeight??K),Zt=K/2*wt+Ot*ft.x,Cn=(z/2-K/2)*wt+Ot*dt(oe.x-ft.x,oe.x*.5,Pn(0,.15,Ht)),en=At?Math.ceil((Xe[Xe.length-1].x-(z/2-Yt))*_n.overshoot)+2:0,Fn=Math.max(z/2*wt+Ot*oe.x,!At&&Ht>.001?Cn+Zt:0),tn=F.pulled?.sx??1,nn=F.pulled?.sy??1,Wn=tn===1&&nn===1?0:Math.max(z,K)<=yt.smallUntil?yt.smallStretchMax:yt.stretchMax,Ve=f?Math.ceil(Bo(K)/4)+3:0,Pt=x.current.optics,Yn=(Pt?.shadow??1)>0,Nn=(f?34:34*.6)*Math.max(.05,Pt?.shadowSoftness??1)*1.5,Zn=((f?22:22*.5)*Math.max(0,Pt?.shadowOffset??1)*1.6+Nn)/Er,$n=Yn&&(Pt?.shadowSoftness??1)>1?Math.ceil(sn*Nn/Er)+8:0,Un=Pt?.bendMode!=="bezel"?0:Pt.bendDepth===void 0?Math.min(.3*Math.min(z,K),36):q(Pt.bendDepth)*Math.min(z,K)/2,Jn=Un>0?{depth:Un,bend:(Pt?.refraction??2)*.5*Un,zoom:Pt?.zoom,split:.2*Math.max(0,Pt?.dispersion??.6),shine:Pt?.rimShine}:void 0,u=Jn&&Jn.bend<0?Math.ceil(-Jn.bend)+2:0,d=Math.max(8,Math.ceil(Fn*(1+Wn)-z/2+2),Ve,en,$n,u),T=Math.max(10,Math.ceil(Zt*(1+Wn)-K/2+2),Ve,Math.ceil($n/3),u),S=Math.max(Yn?Math.round(sn*Math.max(.8,Zn+.08)+4)+($n?8:0):T,u),m=T+(p>0||b>0?(zo-(Math.ceil(K)+T+S)%zo)%zo:0),M=p>0&&!k?(Do-(Math.ceil(z)+2*d)%Do)%Do:0,C=`${d+z/2}px ${m+K/2}px`,$=tn===1&&nn===1?"":`${(1/tn).toFixed(6)} ${(1/nn).toFixed(6)}`;($!==xn||$&&C!==$t)&&(H.style.transformOrigin=$t=C,H.style.scale=xn=$);let _=B.getBoundingClientRect(),Y=q(G.x),A=sn/Er,ye=dt(Er*.42,62,Y),he=Me===null?999:Me*(Zt/(K/2)),te=xe?xe.map(qe=>qe*(Zt/(K/2))):void 0,{tint:He,blur:St,optics:de}=x.current,zt=Math.max(q(de?.light??1,0,3),1e-4),Dt=K*.34*nn*Pn(0,.15,Ht)*(1-Pn(.8,1,Ht)),Mt=Math.hypot(Zt*nn,dn*wt*tn/2)-Zt*nn,Ft=At?Xe.flatMap((qe,X)=>{let D=Math.min(_e[X]?.x??0,1+_n.overshoot),ne=dt(_n.seed,1,Pn(0,Math.min(1,_n.grown+X*_n.grownStep),D)),we=dt(dt(Xe[0].x,qe.x,q(_n.from)),qe.x,D);if(Tt(X,we-qe.x,ne,q(D)),D<=.001)return[];let Oe=sn*_n.softness*Pn(0,.15,D)*(1-Pn(.8,1,D));return[{x:we,y:qe.y,r:qe.r*ne,k:Oe*(1-.6*vt)}]}):void 0;return{left:-d-B.clientLeft,top:-m-B.clientTop,width:z+2*d+M,height:K+m+S,unit:A,cx:d+z/2,cy:m+K/2,hx:((z/2-dn/2)*wt+Ot*oe.x)*tn,hy:Zt*nn,radius:he,corners:te,bodyX:-dn/2*wt*tn,droplets:Ft,droplet:!At&&Ht>.001?{x:Cn*tn,r:Zt*nn,k:dt(Dt,Math.min(Dt,4*Mt),vt)}:void 0,bevel:(Me===null?ye:Math.min(ye,he/A*1.2))*Math.max(.05,de?.bevel??1),band:Me===null||j?void 0:ye*.35*Math.max(.05,de?.bendDepth??1),shadow:.12*dt(.55,1,Y)*Math.max(0,de?.shadow??1)/zt,shadowSoftness:34*dt(.6,1,Y)*Math.max(.05,de?.shadowSoftness??1),shadowOffset:22*dt(.5,1,Y)*Math.max(0,de?.shadowOffset??1),shadowFlush:de?.shadowFlush,strength:zt,tune:de&&{rim:de.rim,rimWidth:de.rimWidth,fresnel:de.fresnel,inner:de.inner,reflection:de.reflection,caustic:de.caustic,mirror:de.mirror,bendCurve:de.bendCurve,bendDepth:de.bendDepth,saturation:de.saturation,frostEdge:de.frostEdge},color:er(V[0],V[1],Le),border:fe?er(fe[0],fe[1],Le):void 0,borderAlpha:P?ke:void 0,borderWidth:P?de?.borderWidth:void 0,outline:P&&R?{...R,width:Math.max(0,de?.outlineWidth??1)}:void 0,surface:W,edgeClear:.2,cursorLight:de?.cursorLight??!0,pointerLight:!0,reflection:P?{height:sn,live:o,paint:(qe,X)=>{let D=B.getBoundingClientRect(),ne={left:D.left+(D.width-z)/2-d,top:D.top+(D.height-K)/2-m,width:z+2*d+M,height:K+m+S};Sa(qe,(a?B.closest(a):null)??document.body,ne,X,{skip:we=>we===B||we.hasAttribute("data-glass-skip")||!!i&&we.matches(i),onStale:se})}}:void 0,refraction:P?{paint:qe=>{qe.translate(d,m);let X=_i(W),D=X!==I.fill;I.fill=X,qe.fillStyle=X,qe.fillRect(-d,-m,z+2*d+M,K+m+S);let ne=(a?B.closest(a):null)??document.body,we=B.getBoundingClientRect(),Oe=we.left+(we.width-z)/2,Ke=we.top+(we.height-K)/2,ae=qe.canvas,rt=`${ae.width}:${ae.height}:${Math.round(Oe*2)}:${Math.round(Ke*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Ne=performance.now();I.ctx||(I.ctx=I.canvas.getContext("2d"));let le={left:Oe-d,top:Ke-m,right:Oe+z+d,bottom:Ke+K+S},Ge=Oe-I.lx+scrollX-I.sx,ge=Ke-I.ly+scrollY-I.sy,Ie=I.pinned.filter(qt=>{let Nt=qt.getBoundingClientRect();return Nt.width>0&&Nt.height>0&&Nt.right>le.left&&Nt.left<le.right&&Nt.bottom>le.top&&Nt.top<le.bottom}),Je=scrollX===I.sx&&scrollY===I.sy?Ie.every(qt=>I.painted.includes(qt)):I.rigid&&!Ie.length&&!I.pins.some(qt=>qt.right>Ge-d&&qt.left<Ge+z+d&&qt.bottom>ge-m&&qt.top<ge+K+S),$e=!o&&Je&&I.size===`${ae.width}:${ae.height}`&&Math.abs(Ge)<.05&&Math.abs(ge)<.05,Ze=qe.getTransform(),fn=rt!==I.key,hn=!o&&I.ex+I.ey>0&&Je&&Ze.a===I.a&&Ze.d===I.d&&Ge-d>I.box.left-.05&&ge-m>I.box.top-.05&&Ge+z+d<I.box.right+.05&&ge+K+S<I.box.bottom+.05,Sn=I.scrolled;I.scrolled=!1,I.near!==F.near&&(I.near=F.near,I.stale=!0);let Bn=Ne-I.at>(o?12:120),Hn=$e&&Sn,Jt=!!I.ctx&&(I.stale||(hn?D:fn&&!$e||Bn&&!Hn));if(clearTimeout(I.timer),I.timer=0,I.ctx&&Jt){I.stale=!1,I.key=rt,I.at=Ne,I.size=`${ae.width}:${ae.height}`,I.lx=Oe,I.ly=Ke,I.sx=scrollX,I.sy=scrollY;let qt=o?0:p,Nt=o?0:b,ct=Math.round(qt*Ze.a),An=Math.round(Nt*Ze.d);I.ex=ct,I.ey=An,I.a=Ze.a,I.d=Ze.d,I.e=Ze.e,I.f=Ze.f,I.box={left:-d-qt,top:-m-Nt,right:z+d+qt,bottom:K+S+Nt};let xt={left:le.left-qt,top:le.top-Nt,right:le.right+qt,bottom:le.bottom+Nt};(I.canvas.width!==ae.width+2*ct||I.canvas.height!==ae.height+2*An)&&(I.canvas.width=ae.width+2*ct,I.canvas.height=ae.height+2*An);let Z=I.ctx;Z.setTransform(1,0,0,1,0,0),Z.clearRect(0,0,I.canvas.width,I.canvas.height),Z.setTransform(Ze.a,Ze.b,Ze.c,Ze.d,Ze.e+ct,Ze.f+An);let gt={pinned:[],touched:!1,loose:!1};Xn(Z,ne,{origin:{left:Oe,top:Ke},region:xt,pinnedIn:le,skip:ot=>ot===B||ot.hasAttribute("data-glass-skip")||!!F.near?.includes(ot)||!!i&&ot.matches(i),onStale:()=>{I.stale=!0,F.dirty=!0,ee.wake()},found:gt}),I.pinned=gt.pinned,I.rigid=!gt.loose,I.painted=[],I.pins=[];for(let ot of gt.touched?gt.pinned:[]){let at=ot.getBoundingClientRect();at.width>0&&at.height>0&&at.right>le.left&&at.left<le.right&&at.bottom>le.top&&at.top<le.bottom&&(I.painted.push(ot),I.pins.push({left:at.left-Oe,top:at.top-Ke,right:at.right-Oe,bottom:at.bottom-Ke}))}}qe.save(),qe.setTransform(1,0,0,1,0,0);let Qe=hn&&!Jt,Mn=Qe?-Math.round(I.ex+I.a*Ge+I.e-Ze.e):-I.ex,En=Qe?-Math.round(I.ey+I.d*ge+I.f-Ze.f):-I.ey;qe.drawImage(I.canvas,Mn,En),qe.restore(),(Qe?!$e||!Sn&&Ne-I.at>Ra.after:Hn&&Bn&&!Jt)&&vu(qt=>I.timer=qt,()=>{I.stale=!0,F.repaint=!0,ee.wake()});let Ln=`${ae.width}:${ae.height}:${Mn}:${En}`,ln=Ln!==I.read;return I.read=Ln,Qe&&ln&&(qi=Ne),Jt||D||ln},refract:dt(44,37,Y)*Math.max(0,de?.refraction??1),magnify:Math.max(0,de?.magnify??0),dispersion:Math.max(0,de?.dispersion??.12),blurCenter:Math.max(0,de?.clearBlur??.35),blurEdge:Math.max(0,de?.clearBlurEdge??2.2),frost:q(Te?de?.dark?.tint??He:He),blur:St,blurMix:de?.frostMix,radial:de?.bendMode==="radial"?.065*Math.max(0,de?.refraction??1):void 0,bezel:Jn}:void 0,screenX:_.left+_.width/2,screenY:_.top+_.height/2,scale:_.width/Math.max(z*tn,.001)}},drawn:()=>{bt||(bt=!0,B.dataset.glassReady="")},lost:()=>{delete B.dataset.glassReady,F.grow=1}},ve=()=>B.matches(":disabled, [aria-disabled='true']"),se=()=>{F.dirty=!0,ee.wake()};U.current=se,O.current=()=>{!f||B.matches(":disabled")||(j&&w.current==="merged"&&We.x>=Ui?Wt=!0:_t(),se())},J.current=()=>{!f||B.matches(":disabled")||(it&&(oe.v+=Ea.x,ft.v+=Ea.y),nt=Math.max(0,L.current??$i),ee.light(F),se())},Wi.set(B,()=>{ee.light(F),se()});let De=()=>Wi.delete(B),ze=()=>{!f||ve()||(Pe=!0,ee.wake())},Ye=()=>{Pe=!1,ee.wake()},ce=Re=>{!f||Re.pointerType!=="mouse"||ve()||(it=!0,se())},pe=()=>{Pe=!1,it=!1,se()},ue=(l?B.closest(l):null)??B;ue!==B&&(F.pressArea=ue),ue.addEventListener("pointerdown",ze),ue.addEventListener("pointerup",Ye),ue.addEventListener("pointercancel",Ye),ue.addEventListener("pointerenter",ce),ue.addEventListener("pointerleave",pe);let lt=new IntersectionObserver(([Re])=>{F.visible=Re.isIntersecting,se()});lt.observe(B);let Lt=new ResizeObserver(se);Lt.observe(B),B.addEventListener("glass-measure",se);let kn=new MutationObserver(se);kn.observe(B,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let on=Re=>{let Ut=Re.target instanceof Element?Re.target:null;if(!Ut)I.scrolled=!0;else if(Ut.contains(B))I.stale=!0;else{let kt=Ut.getBoundingClientRect(),wt=H.getBoundingClientRect();if(!(kt.right>wt.left&&kt.left<wt.right&&kt.bottom>wt.top&&kt.top<wt.bottom))return}F.repaint=!0,ee.wake()};return P&&addEventListener("scroll",on,{passive:!0,capture:!0}),ee.add(F),()=>{ee.remove(F),clearTimeout(I.timer),Q.clearRect(0,0,H.width,H.height),lt.disconnect(),Lt.disconnect(),B.removeEventListener("glass-measure",se),kn.disconnect(),removeEventListener("scroll",on,{capture:!0}),ue.removeEventListener("pointerdown",ze),ue.removeEventListener("pointerup",Ye),ue.removeEventListener("pointercancel",Ye),ue.removeEventListener("pointerenter",ce),ue.removeEventListener("pointerleave",pe),delete B.dataset.glassReady,delete B.dataset.glassTone,B.style.removeProperty("--glass-bend");for(let Re of Xe)for(let Ut of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Re.el.style.removeProperty(Ut);H.style.scale="",U.current=null,J.current=null,O.current=null,De()}},[e,a,o,p,b,k,i,l,c,f,g]),(0,rn.jsxs)(rn.Fragment,{children:[(0,rn.jsx)(_o,{}),(0,rn.jsx)("canvas",{ref:N,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var Kn=require("react/jsx-runtime"),xu={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},yu={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function mr({children:e,material:t="clear",size:n="md",icon:r,iconPosition:a="end",tint:o,pull:s=!0,asChild:i=!1,tempo:l,className:c="",type:f="button",...h}){let v=i?`${jr.Children.only(e).props.className??""} ${c}`:c,y=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(v)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${xu[n]} ${yu[t]}`,E=N=>(0,Kn.jsxs)(Kn.Fragment,{children:[(0,Kn.jsx)(Ta,{material:t,tint:o,pull:s}),r&&a==="start"&&(0,Kn.jsx)(Kr,{children:r}),(0,Kn.jsx)(Kr,{children:N}),r&&a==="end"&&(0,Kn.jsx)(Kr,{children:r})]});if(i){let N=jr.Children.only(e);return(0,jr.cloneElement)(N,{...h,"data-glass-host":"","data-glass-tempo":l,className:`${y} ${N.props.className??""} ${c}`},E(N.props.children))}return(0,Kn.jsx)(Mi,{"data-glass-host":"","data-glass-tempo":l,type:f,className:`${y} ${c}`,...h,children:E(e)})}var Ca=require("react"),Gt="/plugins/dsh-muse-code",Yr;async function La(e){return Yr?Yr.request(e):(await fetch(e,{credentials:"same-origin",cache:"no-store"})).json()}function ku(e,t,n){let r=(typeof t=="string"&&t!==""?t:"text").split(".");if(r.length>24||["itemId","revision","kind"].includes(r[0])||r.some(s=>["","__proto__","constructor","prototype"].includes(s)||/^\d+$/.test(s)&&Number(s)>=4096))return;let a=e;for(let s=0;s<r.length-1;s+=1){let i=r[s],l=/^\d+$/.test(r[s+1]),c=a[i];a[i]=Array.isArray(c)?c.slice():c!==null&&typeof c=="object"?{...c}:l?[]:{},a=a[i]}let o=r[r.length-1];if(/^\d+$/.test(o)){if(!Array.isArray(a))return;a[Number(o)]=String(a[Number(o)]??"")+n;return}a[o]=String(a[o]??"")+n}var Xi=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),Et={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(Yr||this.source!==void 0)return;let e=new EventSource(Gt+"/events");this.source=e,e.onerror=()=>this.patch({disconnected:!0}),e.onopen=()=>this.patch({disconnected:!1}),e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot},r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,items:[],usage:null,lastTurn:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"||n?.status==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.item.itemId);r>=0?n[r]=e.item:(n.push(e.item),n.length>400&&n.shift()),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.itemId);if(r<0)return;let a={...n[r]};ku(a,e.field,e.delta),n[r]=a,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function Qt(e,t){if(Yr){let a=await Yr.request(e,t??{});if(a?.ok!==!0)throw new Error(String(a?.error??"\u672C\u673A\u8BF7\u6C42\u5931\u8D25"));return a}let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function On(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function cr(){let[e,t]=(0,Ca.useState)(Et.get());return(0,Ca.useEffect)(()=>(t(Et.get()),Et.subscribe(t)),[]),e}var jn=require("react");var bn=require("react"),yl=require("react-dom");var un={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Su=120,Mu=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Eu=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Aa=.19;function Ru(e,t,n,r){let a=i=>i*e*Math.exp(-i/n)+t*Math.exp(-2*i/n);if(e*n/Math.E+t*Math.exp(-96/n)<Aa)return 0;if(a(r)>=Aa)return r;let o=Math.min(n,r);if(a(o)<Aa)return o;let s=r;for(let i=0;i<24;i++){let l=(o+s)/2;a(l)>=Aa?o=l:s=l}return s}var Rr;function Ki(){if(Rr!==void 0)return Rr;Rr=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let a=(f,h)=>{let v=t.createShader(f);return v?(t.shaderSource(v,h),t.compileShader(v),v):null},o=a(t.VERTEX_SHADER,Mu),s=a(t.FRAGMENT_SHADER,Eu),i=t.createProgram();if(!o||!s||!i)return null;if(t.attachShader(i,o),t.attachShader(i,s),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)){for(let f of[o,s])t.getShaderParameter(f,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(f));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(i,"uPage"),0);let c={};for(let f of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])c[f]=t.getUniformLocation(i,f);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{Tr?.end(),Rr=null}),Rr={canvas:e,gl:t,at:c,tex:null,tw:0,th:0,picture:n,ctx:r},Rr}var Tr=null;function Tu(e,t,n,r){if(!Cu())return null;let a=tr(),o=Ki();if(!a||!o)return null;let{canvas:s,gl:i,at:l,picture:c,ctx:f}=o,h=Math.max(120,t.span??un.span),v=h*un.reach,g=Math.max(0,Math.floor(e.x-v)),y=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-v)),E=Math.min(innerWidth,Math.ceil(e.x+v)),N=Math.min(innerHeight,Math.ceil(e.y+v)),w=E-g,p=N-y;if(w<8||p<8)return null;let b=Math.min(2,devicePixelRatio||1),k=Tr?.gather??0;Tr?.end();let x=R=>R.hasAttribute("data-glass-skip")||!!t.skip?.(R),U=!1,J=()=>{U=!1,f.setTransform(b,0,0,b,0,0),f.fillStyle=lr(document.body),f.fillRect(0,0,w,p),Xn(f,document.body,{origin:{left:g,top:y},region:{left:g,top:y,right:E,bottom:N},skip:x,onStale:()=>void(U=!0)}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,c),i.generateMipmap(i.TEXTURE_2D)},L=()=>document.getAnimations().some(R=>{if(R.playState!=="running")return!1;let Te=R.effect?.target;if(!Te)return!1;for(let Ae=Te;Ae;Ae=Ae.parentElement)if(x(Ae))return!1;let Le=Te.getBoundingClientRect();return Le.width>0&&Le.height>0&&Le.right>g&&Le.left<E&&Le.bottom>y&&Le.top<N});c.width=Math.round(w*b),c.height=Math.round(p*b),s.width=c.width,s.height=c.height,s.style.left=`${g}px`,s.style.top=`${y}px`,s.style.width=`${w}px`,s.style.height=`${p}px`,i.viewport(0,0,s.width,s.height),i.activeTexture(i.TEXTURE0),!o.tex||o.tw!==c.width||o.th!==c.height?(o.tex&&i.deleteTexture(o.tex),o.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,o.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,i.RGBA8,c.width,c.height),o.tw=c.width,o.th=c.height):i.bindTexture(i.TEXTURE_2D,o.tex),J();let O=performance.now(),me=q(h/600,.25,1),ie=.5*v/Math.sqrt(un.tight);i.uniform2f(l.uRes,w,p),i.uniform1f(l.uDpr,b),i.uniform2f(l.uO,e.x-g,e.y-y),i.uniform1f(l.uSpan,h),i.uniform1f(l.uReach,v),i.uniform1f(l.uScale,me),i.uniform1f(l.uWidth,ie);let H=un.pull,B=un.falloff*h,Q=(t.haze??un.haze)*me;i.uniform2f(l.uLean,H,un.falloff),i.uniform4f(l.uWave,t.haze??un.haze,un.crest,un.trough,un.wake),i.uniform1f(l.uSplit,un.split);let ee=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,P="",z=()=>{let R=t.keep?.getBoundingClientRect(),Te=R?`${R.left},${R.top},${R.width},${R.height}`:"";!R||Te===P||(P=Te,i.uniform4f(l.uKeep,R.left+R.width/2-g,R.top+R.height/2-y,R.width/2,R.height/2),i.uniform1f(l.uKeepR,Math.min(R.width/2,R.height/2,ee)))};i.uniform4f(l.uKeep,0,0,0,0),i.uniform1f(l.uKeepR,0),z();let K=performance.now(),j=!1,Me=()=>{},xe=()=>{j||(j=!0,Me(),removeEventListener("scroll",W,{capture:!0}),removeEventListener("resize",xe),s.remove(),Tr===V&&(Tr=null))},W=()=>{r?.()||xe()},V={end:xe,gather:k};Tr=V;let fe=!0,ke=()=>{if(j)return!1;let R=performance.now();r?.()||(U?J():R-O>=Su&&(O=R,L()&&J())),t.keep?.isConnected&&!r?.()&&z();let Te=n(R-K,k,v);if(!Te)return xe(),!1;V.gather=Te.gather;let Le=Te.ring>0?v:Ru(Math.abs(Te.gather)*H,Math.abs(Te.haze)*Q,B,v);if(Le<=0)return fe||(fe=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;fe=!1,i.uniform1f(l.uGather,Te.gather),i.uniform1f(l.uHaze,Te.haze),i.uniform1f(l.uFront,Te.front),i.uniform1f(l.uRing,Te.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let Ae=Math.max(0,Math.floor((e.x-g-Le-1)*b)),et=Math.min(s.width,Math.ceil((e.x-g+Le+1)*b)),Pe=Math.max(0,Math.floor((e.y-y-Le-1)*b)),it=Math.min(s.height,Math.ceil((e.y-y+Le+1)*b)),bt=et-Ae<s.width||it-Pe<s.height;return bt&&(i.enable(i.SCISSOR_TEST),i.scissor(Ae,s.height-it,Math.max(0,et-Ae),Math.max(0,it-Pe))),i.drawArrays(i.TRIANGLES,0,3),bt&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",W,{capture:!0,passive:!0}),addEventListener("resize",xe),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s),Me=a.drive(ke),{end:xe,canvas:s}}function Cu(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!tr()&&!!Ki()}var Vi=2;function ji(e,t={}){let n=0,r=0,a=0,o=0,s=!1,i=Tu(e,t,(l,c,f)=>({gather:n,haze:r,front:a*f,ring:o}),()=>s);return i&&{lean:(l,c=l)=>{n=q(l,0,Vi),r=q(c)},ripple:(l,c)=>{a=q(l),o=q(c,0,Vi)},still:()=>void(s=!0),end:i.end,canvas:i.canvas}}var Yi={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function Qi(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Yi.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Yi.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Go(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Wo(e,t,n,r){let a=(o,s,i)=>{let l=1-o;return 3*l*l*o*s+3*l*o*o*i+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let s=0,i=1;for(let l=0;l<24;l++){let c=(s+i)/2;a(c,e,n)<o?s=c:i=c}return a((s+i)/2,t,r)}}var el=Wo(.22,1,.36,1),Zr=[.22,1,.36,1],Zi=el;function Lu(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,a=e.easeY2??1;return t===.22&&n===1&&r===.36&&a===1?el:((t!==Zr[0]||n!==Zr[1]||r!==Zr[2]||a!==Zr[3])&&(Zr=[t,n,r,a],Zi=Wo(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),a)),Zi)}var Ji=Wo(.42,0,.58,1),gn=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function $o(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Cr=60,Au=1.4,Pu=.22,Fu=.5,Nu=100,Bu=.45,zu=.2,Du=.55;function tl(e,t,n,r,a,o,s){let i=Go(a),l=Math.min(Math.max(e,0),1)*i,c=l-a.anticipation,f=gn(0,Math.max(a.anticipation,.001),l),h=Math.min(Math.max(c/a.travel,0),1),v=Lu(a)(h),g=a.type==="center",y=a.type==="horizontal",E=g?1:Au,N=t.x+t.w/2,w=t.y+t.h/2,p=Math.min(t.w,t.h)/2,b=y?t.h:t.w,k=g?0:Math.max(0,b/2-p),x=y?Math.PI/2:0,U=Math.cos(x),J=Math.sin(x),L=0;if(!g&&o){let ke=y?o.y-w:o.x-N;L=Math.min(Math.max(ke/Math.max(b/2,1),-1),1)}let O=L*b/2*a.orientation,me=L*a.orientation*Bu,ie=x+me,H=gn(0,.45,v),B=Math.cos(ie),Q=Math.sin(ie),ee=0;for(let ke=0;ke<4;ke++){let R=(ke&1?n:0)-N-O*U,Te=(ke&2?r:0)-w-O*J;ee=Math.max(ee,Math.hypot((B*R+Q*Te)*E,-Q*R+B*Te))}let P=ee+(a.swell+Cr)*E,z=1-gn(zu,Du,h),K=p+Math.max(a.launchGap,0),j=c<0?K+a.inhale*(1-f):K+(P+Nu-K)*v,Me=Math.min(Fu*Math.max(a.gatherGlow,0),1),xe=p-a.rimSoftness,W=ee+(a.rimSoftness+a.swell)*E,V=s??$o(),fe=gn(0,.1,v);return V.ox=N+O*fe*U,V.oy=w+O*fe*J,V.tilt=x+me*fe,V.spine=k*(1-H),V.radius=j,V.moved=v,V.squash=1+(E-1)*gn(0,.5,v),V.time=l,V.energy=gn(0,.05,h)*z,V.swell=a.swell*gn(0,.3,v),V.width=n,V.height=r,V.gravity=a.pull*f*(1-gn(0,Pu,c)),V.glow=c<0?Me*f:(Me+(1-Me)*gn(0,.07,h))*z,V.clearRadius=xe+(W-xe)*Ji((c-a.linger)/Math.max(a.rimFade,.01)),V.hairClearRadius=xe+(W-xe)*Ji((c-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),V.rim=a.rimStrength*gn(0,.1,h)*(1-gn(.9,1,l/i)),V.sparkle=gn(0,Math.max(a.anticipation,.001)*.35,l),V.flying=Math.max(c,0),V.launched=c>0,V.hasCleared=j>P,V.ring=g,V.sideways=y,V.hold=g?p:0,V}var pr=7,Iu=new Float32Array(pr*3),Oo=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function nl(e,t,n,r,a){let o=Math.max(t/2-r,0),s=Math.max(n/2-r,0),i=4*(o+s+.5*Math.PI*r),l=Iu;for(let c=0;c<pr;c++){let f=Oo(c,12.9898,1.3),h=Oo(c,78.233,4.1),v=Oo(c,39.425,2.7),g=i*(c+.35*f)/pr+e*(-22+44*h)*(1+2*a),y=i/pr*(.2+.25*v),E=(.25+.3*a)*Math.sin(e*(1.1+1.2*f)*(1+a)+c*2.4);l[c*3]=g,l[c*3+1]=y,l[c*3+2]=(.2+2.6*h)*(1+E)}return l}var _u=.22,Ou=.3,Pa=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function rl(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,a=s=>r*s%1,o=a(.5497004779);t.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*a(.6457513111)),size:e.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return t}function al(e,t,n,r,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),s=e.brightness*(.7+.3*o),i=Math.min(Math.max(r.particleSpread,0),1),l=n.x+n.w/2,c=n.y+n.h/2;if(!t.launched){let b=t.time/e.hop+e.hopOffset,k=Math.floor(b),x=b-k,U=gn(0,.25,x)*(1-gn(.55,1,x)),J=1-gn(r.anticipation*.75,r.anticipation,t.time),L=t.sparkle*U*J*s*r.gatherDots;if(t.ring){let V=Pa(e.index,k,1)*2*Math.PI,fe=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,R=fe+Math.max(r.particleReach-fe,0)*Pa(e.index,k,2)-r.particleFlight*x*x;return a.x=l+Math.cos(V)*R,a.y=c+Math.sin(V)*R,a.a=L,a}let O=(t.sideways?n.h:n.w)/2,me=(t.sideways?n.w:n.h)/2,ie=(Pa(e.index,k,1)*2-1)*(O+24),H=r.particleGap+r.particleFlight,B=H+Math.max(r.particleReach-H,0)*Pa(e.index,k,2),Q=Math.min(n.w,n.h)/2,ee=me+B,P=Math.min(Math.max(ie,-O+Q),O-Q),z=t.sideways?l+ee:l+ie,K=t.sideways?c+ie:c-ee,j=(t.sideways?l+me:l+P)-z,Me=(t.sideways?c+P:c-me)-K,xe=Math.max(Math.hypot(j,Me),1),W=r.particleFlight*x*x;return a.x=z+j/xe*W,a.y=K+Me/xe*W,a.a=L,a}let h=(1-gn(e.life*.55,e.life,t.flying))*s,v=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let b=Math.min(n.w,n.h)/2,k=b+((t.radius-b)*e.pace+e.drift*t.flying)*i,x=Math.cos(e.heading),U=Math.sin(e.heading);return a.x=t.ox+x*k-U*v,a.y=t.oy+U*k+x*v,a.a=h,a}let g=Math.min(n.w,n.h)/2,y=1+_u*t.moved*e.pace*i,E=e.column*(t.sideways?n.h:n.w)/2*y+v,N=(g+(t.radius-g)*e.pace*i)*(1-Ou*e.column*e.column)+e.drift*t.flying*i,w=Math.cos(t.tilt),p=Math.sin(t.tilt);return a.x=t.ox+w*E+p*N,a.y=t.oy+p*E-w*N,a.a=h,a}function Fa(e){let t=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[n,r,a]=[t(e[0]),t(e[1]),t(e[2])],o=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),s=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),i=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*i,1.9779984951*o-2.428592205*s+.4505937099*i,.0259040371*o+.7827717662*s-.808675766*i]}var Uo=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Gu=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Wu=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,$u=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${pr}];
out vec4 outColor;

const float coverZone = ${Cr.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${pr}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,Uu=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Hu=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function ol(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Na(e,t,n){let r=e.createProgram();if(e.attachShader(r,ol(e,e.VERTEX_SHADER,t)),e.attachShader(r,ol(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:s=>(a.has(s)||a.set(s,e.getUniformLocation(r,s)),a.get(s))}}var qu=["uC0","uC1","uC2","uR0","uR1","uR2"],gr=7;function sl(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var Ba=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Na(r,Uo,$u),this.blur=Na(r,Uo,Gu),this.copy=Na(r,Uo,Wu),this.dot=Na(r,Uu,Hu),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,a=!1){let o=this.gl,s=o.createTexture();return o.bindTexture(o.TEXTURE_2D,s),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),s}target(t,n){let r=this.gl,a=this.texture(t,n),o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:o,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,a,o){let s=this.gl,i=n/this.sizePt.w,l=a*i,c=Math.max(1,Math.round(l/5)),f=Math.max(1,Math.round(n/c)),h=Math.max(1,Math.round(r/c)),v=o;(!v||v.w!==f||v.h!==h)&&(this.drop(v),v=this.target(f,h));let g=this.scratch(f,h);s.viewport(0,0,f,h),s.bindFramebuffer(s.FRAMEBUFFER,v.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let y=l/c;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(y,.01)),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.bindTexture(s.TEXTURE_2D,v.tex),s.uniform2f(this.blur.loc("uStep"),1/f,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,v.fb),s.bindTexture(s.TEXTURE_2D,g.tex),s.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),v}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,a=this.scratches.get(r);return a||(a=this.target(t,n),this.scratches.set(r,a)),a}setScreen(t,n,r,a,o="content"){if(!this.ok)return;let s=this.gl,{w:i,h:l}=sl(t);this.sizePt.w=n,this.sizePt.h=r;let c=this.screens[o];c&&(c.w!==i||c.h!==l)&&(this.dropScreen(c),c=null),c?(s.bindTexture(s.TEXTURE_2D,c.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)):c={sharp:this.texture(i,l,t,!0),near:null,far:null,w:i,h:l},c.near=this.blurred(c.sharp,c.w,c.h,gr,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(a,gr),c.far),this.screens[o]=c,this.farBlur=a}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,a){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:s,h:i}=sl(n);if(r<0||a<0||r+s>o.w||a+i>o.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,o.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,a,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,gr,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,gr),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,gr),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,a,o={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let i=o.same?s:this.screens.revealed??s,l=this.gl,c=this.canvas.width,f=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,f),l.disable(l.BLEND);let h=this.main;l.useProgram(h.p);let v=s?null:this.blankTexture();for(let k=0;k<6;k++){let x=k<3?s:i,U=x?k%3===0?x.sharp:k%3===1?x.near.tex:x.far.tex:v;l.activeTexture(l.TEXTURE0+k),l.bindTexture(l.TEXTURE_2D,U),l.uniform1i(h.loc(qu[k]),k)}l.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(h.loc("uPx"),c,f);let g=!!t;if(l.uniform1i(h.loc("uLive"),g?1:0),!t){l.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let y=s?Math.min(Math.max(o.gain??1,0),1):0,E=t.energy*y,N=t.gravity*y,w=this.field;w[0]=t.ox,w[1]=t.oy,w[2]=t.spine,w[3]=t.radius,w[4]=t.squash,w[5]=t.time,w[6]=E,w[7]=t.swell,w[8]=t.width,w[9]=t.height,w[10]=N,w[11]=t.glow,w[12]=t.clearRadius,w[13]=t.rim,w[14]=t.tilt,w[15]=t.ring?1:0,w[16]=t.hold,w[17]=t.launched?1:0,w[18]=t.hairClearRadius,l.uniform1fv(h.loc("uF"),w);let p=E>0;l.uniform1i(h.loc("uContent"),t.hasCleared?0:1),l.uniform1i(h.loc("uRevealed"),t.launched?1:0),l.uniform1i(h.loc("uLens"),p||N>0?1:0),l.uniform1i(h.loc("uSame"),o.same||i===s?1:0),l.uniform1i(h.loc("uRound"),o.round?1:0),l.uniform1f(h.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),l.uniform1f(h.loc("uRelease"),Math.max(o.release??0,0)),l.uniform1f(h.loc("uAmplitude"),n.amplitude),l.uniform1f(h.loc("uLensWidth"),n.lensWidth),l.uniform1f(h.loc("uAberration"),n.aberration),l.uniform1f(h.loc("uBlur"),p?Math.max(n.blur,gr):0),l.uniform1f(h.loc("uBlurAhead"),n.blurAhead),l.uniform1f(h.loc("uBlurBehind"),n.blurBehind),l.uniform1f(h.loc("uNear"),gr);let b=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let k=0;k<b;k++)this.pal.set(Fa(n.palette.colors[k]),k*3);this.ahead.set(Fa(n.palette.ahead)),this.behind.set(Fa(n.palette.behind))}if(l.uniform3fv(h.loc("uPal"),this.pal),l.uniform1i(h.loc("uPalCount"),Math.max(b,1)),l.uniform3fv(h.loc("uAhead"),this.ahead),l.uniform3fv(h.loc("uBehind"),this.behind),l.uniform1f(h.loc("uLead"),n.lead),l.uniform1f(h.loc("uTail"),n.tail),l.uniform1f(h.loc("uStrength"),n.strength),l.uniform1f(h.loc("uRimWidth"),n.rimWidth),l.uniform1f(h.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(h.loc("uCorner"),n.cornerRadius),l.uniform1f(h.loc("uUneven"),n.rimUnevenness),l.uniform1f(h.loc("uPulse"),n.rimPulse),l.uniform1f(h.loc("uHairW"),n.hairlineWidth),l.uniform1f(h.loc("uHairO"),n.hairlineOpacity),l.uniform1f(h.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(h.loc("uLumps"),r),this.quadDraw(h),a&&a.count>0){let k=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(k.p),l.uniform2f(k.loc("uSize"),this.sizePt.w,this.sizePt.h);let x=c/this.sizePt.w;l.uniform1f(k.loc("uScale"),x),l.uniform1f(k.loc("uPoint"),Math.ceil((n.particleSize+1)*x)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(l.bufferData(l.ARRAY_BUFFER,a.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=a.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,a.data,0,a.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,a.count),l.disable(l.BLEND)}}prime(t,n,r,a,o={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(t,n,r,a,o),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var Xu=["top","bottom","left","right","center"],ll={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Vu=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,cl=200,Da=["pointerdown","wheel","keydown"],Ku=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,ju=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,Lr;function Yu(){if(Lr!==void 0)return Lr;Lr=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(l,c)=>{let f=t.createShader(l);return f?(t.shaderSource(f,c),t.compileShader(f),f):null},r=n(t.VERTEX_SHADER,Ku),a=n(t.FRAGMENT_SHADER,ju),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(a)),null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[l]=t.getUniformLocation(o,l);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),Lr=void 0}),ul(),Lr={canvas:e,gl:t,at:i,hue:Math.random()*.4,born:performance.now()},Lr}function ul(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=Vu,document.head.appendChild(e)}function Ia(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),o=a.getPropertyValue("view-transition-name");o&&o!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=a.display!=="none"}n=r?t.nextNode():Zu(t)}}function Zu(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function dl(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var Jr,Ju=393*852,Qu=9e6,ed={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function td(){if(Jr!==void 0)return Jr;Jr=null;let e=document.createElement("canvas"),t=new Ba(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let a of r.pictures)a.remove();Jr=void 0}),ul();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-sweep]::view-transition-old(root) {}",0),o.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[o.cssRules[0],o.cssRules[1]])}catch{}return Jr=r,r}var nd=e=>{let[t,n,r]=hl(e);return[t*255,n*255,r*255]},za=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function rd(e,t){if(e){let[r,a,o,s]=[0,1,2,3].map(i=>nd(e[i%e.length]));return{colors:[a,o,r,s,a,za(o,s,.5),za(a,r,.5)],ahead:s,behind:r}}let n=r=>[0,1,2].map(a=>q(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*r+t.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:za(n(.2),[255,255,255],.45),behind:za(n(.7),[0,0,0],.3)}}function ad({point:e,keep:t,under:n,span:r,above:a,work:o,change:s,S:i,from:l,colors:c,taken:f,engine:h,w:v}){br=!0;let g=t instanceof HTMLElement?t:null,y=g?.contains(document.activeElement)?document.activeElement:null;g&&(g.inert=!0);let E=()=>{!g||!g.inert||(g.inert=!1,y?.isConnected&&document.activeElement===document.body&&y.focus({preventScroll:!0}))},{canvas:N,renderer:w,pictures:p}=v,b=document.documentElement,k=innerWidth,x=innerHeight,U=f?.lean.canvas.isConnected?f:null,J=U?U.lean:pl(e,r,t,a),L=U?.gather??0,O=U?.haze??0,me=gl(t,e,i.sink,L),ie=()=>i.beat>0?Ar(i.beat):void 0,H=l==="center",B=H?"center":l==="left"||l==="right"?"horizontal":"vertical",Q=l==="right",ee=l==="top",P=q(Math.sqrt(k*x/Ju),.6,2.2),z=k/P,K=x/P,j=Qi(B),Me=j;for(let[F,ve]of Object.entries({...ed,...i.wave}))typeof ve=="number"&&Number.isFinite(ve)&&(Me[F]=ve);j.palette=rd(c,i.palette),j.cornerRadius=0,j.hairlineWidth/=Math.sqrt(P),j.particleSize/=Math.sqrt(P);let xe=Go(j),W=rl(j),V={data:new Float32Array(W.length*3),count:0},fe=$o(),ke={x:0,y:0,a:0},R=H&&n?.isConnected?n.getBoundingClientRect():null,Te=Q?k-e.x:e.x,Le=ee?x-e.y:e.y,Ae;if(H)Ae=R&&R.width>0?{x:R.left,y:R.top,w:R.width,h:R.height}:{x:Te-29*P,y:Le-29*P,w:58*P,h:58*P};else if(B==="horizontal"){let F=Math.min(x*.5,240*P);Ae={x:-20*P,y:Le-F/2,w:40*P,h:F}}else{let F=Math.min(k-48*P,345*P);Ae={x:Te-F/2,y:x-20*P,w:F,h:40*P}}let et={x:Ae.x/P,y:Ae.y/P,w:Ae.w/P,h:Ae.h/P},Pe=Math.min(2,devicePixelRatio||1,Math.sqrt(Qu/(k*x))),it=Math.max(1,Math.round(k*Pe)),bt=Math.max(1,Math.round(x*Pe)),I=F=>F.hasAttribute("data-glass-skip")||F===t,G=(F,ve)=>{let se=p[F];se.isConnected||document.body.appendChild(se),(se.width!==it||se.height!==bt)&&(se.width=it,se.height=bt);let De=se.getContext("2d");return De?(De.setTransform(Q?-Pe:Pe,0,0,ee?-Pe:Pe,Q?it:0,ee?bt:0),De.globalAlpha=1,De.fillStyle=lr(document.body),De.fillRect(0,0,k,x),Xn(De,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:k,bottom:x},skip:I}),w.setScreen(se,z,K,j.blur,ve),!0):!1};N.width=it,N.height=bt,N.style.width=`${k}px`,N.style.height=`${x}px`,N.style.transform=Q||ee?`scale(${Q?-1:1}, ${ee?-1:1})`:"",w.clear();let oe=(F=0,ve=0)=>{let se=fe.radius-Cr;if(se<=0)return"none";let De=[],ze=(pe,ue)=>De.push(`${(pe-F).toFixed(1)}px ${(ue-ve).toFixed(1)}px`);for(let[pe,ue]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])ze(pe*k,ue*x);let Ye=Math.cos(fe.tilt),ce=Math.sin(fe.tilt);for(let pe=0;pe<=56;pe++){let ue=pe/56*Math.PI*2,lt=((Math.cos(ue)>=0?fe.spine:-fe.spine)+se*Math.cos(ue))/fe.squash,Lt=se*Math.sin(ue),kn=(fe.ox+Ye*lt-ce*Lt)*P,on=(fe.oy+ce*lt+Ye*Lt)*P;ze(Q?k-kn:kn,ee?x-on:on)}return`polygon(evenodd, ${De.join(", ")})`},ft=Cr+j.swell+12,Fe="waiting",We=performance.now(),Xe=0,je=0,Tt=0,Yt=1,tt={gather:L,haze:O},_e=!1,vt=null,nt=null,mt=new Set,Wt=()=>{for(let F of v.cut??[])F.style.clipPath=""},_t=()=>{let F=!!vt&&!fe.hasCleared;vt?.skipTransition(),J?.end(),J=null,E(),F&&_e&&(_e=!1,G(1,"content"))},Ce=F=>{_t(),F instanceof PointerEvent&&F.isPrimary&&F.button===0&&ml(F)},pt=()=>{vt=null,nt?.cancel(),nt=null,Wt();for(let F of Da)removeEventListener(F,Ce,!0);b.removeAttribute("data-sweep"),dl(mt),t?.removeAttribute("data-sweep-kept"),Fe==="run"&&_t()},Ct=()=>{Tt=performance.now(),Yt=tt.gather,Fe="run"},xn=F=>F.catch(()=>{}).then(()=>{_t(),_e=!1,G(0,"content"),requestAnimationFrame(Ct)}),$t=()=>{Fe="turn",J?.still(),G(0,"content"),document.body.appendChild(N),Ia(mt),b.setAttribute("data-sweep",""),R&&t?.setAttribute("data-sweep-kept","");let F=Promise.resolve(),ve=!1,se=document.startViewTransition(async()=>{F=Promise.resolve().then(s),ve=!await Promise.race([F.then(()=>!0,()=>!0),Ar(cl).then(()=>!1)]),ve||(_e=G(1,"revealed"),Ia(mt))});vt=se,se.finished.catch(()=>{}).then(pt),se.ready.then(()=>{if(ve){se.skipTransition(),xn(F);return}if(R)try{nt=b.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),nt.pause()}catch{}for(let De of Da)addEventListener(De,Ce,{capture:!0,passive:!0});Ct()},()=>void xn(F))},Tn=()=>{J?.end(),J=null,me.end(),vt?.skipTransition(),Wt(),w.lost||w.clear(),N.remove(),br=!1,E()};Promise.all([o,Ar(i.gather)]).then(ie).then(()=>{Xe=performance.now(),je=tt.gather,Fe="snap"},Tn);let yn=R?Math.max(...[R.left,R.right].flatMap(F=>[R.top,R.bottom].map(ve=>Math.hypot(F-(R.left+R.width/2),ve-(R.top+R.height/2))))):0;return h.drive(()=>{if(!br)return!1;let F=performance.now(),{gather:ve,haze:se}=tt;if(Fe==="waiting"||Fe==="snap"){let De=q((F-We)/(i.gather+i.beat));if(ve=L+Math.max(0,i.hold-L)*Dn(De)*De,se=O,Fe==="snap"){let ze=Math.max(i.strike,je),Ye=ze>0?i.snap*(1-je/ze):0,ce=Ye>0?q((F-Xe)/Ye):1;if(ve=je+(ze-je)*fl(ce),se=O+(1-O)*Dn(ce),ce>=1)return tt={gather:ve,haze:se},J?.lean(ve,se),me.to(ve),$t(),!0}}else if(Fe==="run"){if(w.lost)return Tn(),!1;let De=F-Tt,ze=q(De/(xe*1e3)),Ye=Math.max(0,1-De/Math.max(1,i.letGo))**2;if(ve=Yt*Ye,se=Math.min(1,Yt)*Ye,ze>=1)return Tn(),!1;if(tl(ze,et,z,K,j,null,fe),vt){if(fe.hasCleared)_t();else if(v.cut){v.cut[0].style.clipPath=oe();let pe=J?.canvas.getBoundingClientRect();v.cut[1].style.clipPath=pe?oe(pe.left,pe.top):""}nt&&(nt.currentTime=Dn(q((fe.radius*P-yn-24)/(.3*x)))*1e3)}let ce=0;for(let pe of W)al(pe,fe,et,j,ke),!(ke.a<=.002)&&(V.data[ce*3]=ke.x,V.data[ce*3+1]=ke.y,V.data[ce*3+2]=Math.floor(pe.size*10)+Math.min(ke.a,.999),ce++);V.count=ce,w.setSize(z,K),w.setBlur(j.blur),w.render(fe,j,nl(ze*xe,z,K,0,j.rimPulse),V,{floor:0,gain:1,round:!0,same:!_e,release:_e?ft:0})}return tt={gather:ve,haze:se},J?.lean(ve,se),me.to(ve),!0}),!0}var Dn=e=>e*e*(3-2*e),fl=e=>1-(1-e)**3,hl=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Ar=e=>new Promise(t=>setTimeout(t,e));function ml(e){let t=a=>{if(r(),a.target!==document.documentElement)return;let o=document.elementFromPoint(e.clientX,e.clientY);!(o instanceof HTMLElement)||o===document.documentElement||(a.stopImmediatePropagation(),o.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),o.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function od({zone:e,along:t,lag:n,center:r,sideways:a,far:o}){let l=n+e,c=Math.ceil((l+e+1.5*t)/4),f=c*4,h=document.createElement("canvas");h.width=a?c:96,h.height=a?96:c;let v=h.getContext("2d");if(!v)return null;let g=v.createImageData(h.width,h.height);for(let N=0;N<96;N++){let w=q(((N+.5)/96-r)/.5,-1,1),p=l-n*w*w;for(let b=0;b<c;b++){let k=q(((b+.5)*4-p+e)/(2*e)),x=o?c-1-b:b;g.data[(a?N*h.width+x:x*h.width+N)*4+3]=Math.round(255*k*k*(3-2*k))}}v.putImageData(g,0,0);let y=h.toDataURL("image/png"),E=new Image;return E.src=y,E.decode?.().catch(()=>{}),{url:y,length:f,crest:l,read:E}}var br=!1,sd=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,pl=(e,t,n,r)=>ji(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function gl(e,t,n,r){let a=n>0&&e instanceof HTMLElement?e:null;if(!a)return{to:i=>{},end:()=>{}};let o=a.getBoundingClientRect(),s={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${t.x-o.left}px ${t.y-o.top}px`,{to:i=>void(a.style.transform=`scale(${(1/(1+n*un.pull*Math.max(0,i-r))).toFixed(4)})`),end:()=>{a.style.transformOrigin=s.origin,a.style.transform=s.transform}}}var il=null;function bl({at:e,keep:t,under:n=t,span:r,above:a,tune:o,work:s,change:i,...l}){let c={...ll,...o},f=l.from??c.from,h=l.colors!==void 0?l.colors:c.colors,v=il;il=null;let g=sd()&&!br?tr():null,y=g&&c.look==="wave"?td():null;if(g&&y)return ad({point:e,keep:t,under:n,span:r,above:a,work:s,change:i,S:c,from:f,colors:h?.length?h:null,taken:v,engine:g,w:y});let E=g&&Yu();if(!g||!E)return v?.lean.end(),!1;br=!0;let N=t instanceof HTMLElement?t:null,w=N?.contains(document.activeElement)?document.activeElement:null;N&&(N.inert=!0);let{canvas:p,gl:b,at:k}=E,x=document.documentElement,U=innerWidth,J=innerHeight,L=Math.min(2,devicePixelRatio||1),O=v?.lean.canvas.isConnected?v:null,me=O?O.lean:pl(e,r,t,a),ie=O?.gather??0,H=O?.haze??0,B=gl(t,e,c.sink,ie),Q=()=>c.beat>0?Ar(c.beat):void 0,ee=h?.length?h:null,P=f==="center",z=f==="left"||f==="right",K=f==="bottom"||f==="right",j=c.wake>0&&!!ee,Me=Math.max(.2,c.linger),xe=j?Me:Math.max(.2,Math.sqrt(4.6/c.tight)),W=Math.hypot(Math.max(e.x,U-e.x),Math.max(e.y,J-e.y))/J,V=P?{start:0,end:W+xe}:{start:-.2,end:1+xe+c.curve},fe=q(z?e.y/J:e.x/U),ke=(F,ve)=>{let se=K?1-ve:ve;return z?[se*U,F*J]:[F*U,se*J]},R=(F,ve=0,se=0)=>{let De=V.start+(V.end-V.start)*F,ze=[],Ye=(ce,pe)=>ze.push(`${(ce-ve).toFixed(1)}px ${(pe-se).toFixed(1)}px`);if(P){let ce=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[pe,ue]of ce)Ye(pe*U,ue*J);for(let pe=0;pe<=48;pe++){let ue=pe/48*Math.PI*2;Ye(e.x+Math.cos(ue)*De*J,e.y+Math.sin(ue)*De*J)}return`polygon(evenodd, ${ze.join(", ")})`}for(let ce=0;ce<=32;ce++){let pe=-.02+1.04*ce/32,ue=q((pe-fe)/.5,-1,1);Ye(...ke(pe,De-c.curve*ue*ue))}return Ye(...ke(1.02,De+3)),Ye(...ke(-.02,De+3)),`polygon(${ze.join(", ")})`},Te=z?U:J,Le=P?0:Math.max(0,c.soft)*.5*Te/Math.sqrt(c.tight),Ae=Le>0?od({zone:Le,along:Te,lag:c.curve*Te,center:fe,sideways:z,far:K}):null,et=((P?W:1+c.curve+Le/Te)-V.start)/(V.end-V.start);p.width=Math.round(U*L),p.height=Math.round(J*L),p.style.width=`${U}px`,p.style.height=`${J}px`,b.viewport(0,0,p.width,p.height),b.uniform2f(k.uRes,p.width,p.height),b.uniform1f(k.uTight,c.tight),b.uniform2f(k.uTravel,V.start,V.end),b.uniform1f(k.uHue,E.hue),b.uniform1f(k.uBrightness,x.getAttribute("data-theme")==="dark"?c.dim:c.brightness),b.uniform1f(k.uSwell,c.swell),b.uniform1f(k.uCurve,c.curve),b.uniform1f(k.uCenter,fe),b.uniform1f(k.uFrom,Xu.indexOf(f)),b.uniform2f(k.uOrigin,e.x*L,e.y*L),b.uniform1f(k.uEdge,c.edge*L),b.uniform1f(k.uTones,c.tones),b.uniform1f(k.uWake,c.wake*L),b.uniform1f(k.uLine,Math.max(.5,c.line)*L),b.uniform1f(k.uDots,c.dots),b.uniform1f(k.uDpr,L),b.uniform1f(k.uLinger,Me);let Pe=P&&n?n.getBoundingClientRect():null,it=()=>{let F=n?.isConnected?n.getBoundingClientRect():null;if(!n||!F||F.width<=0)return;let ve=Math.min(F.width/2,F.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);b.uniform4f(k.uUnder,(F.left+F.width/2)*L,(F.top+F.height/2)*L,F.width/2*L,F.height/2*L),b.uniform1f(k.uUnderR,ve*L)};b.uniform4f(k.uUnder,0,0,0,0),Pe&&it();let bt=Pe?Math.max(Math.hypot(Pe.left-e.x,Pe.top-e.y),Math.hypot(Pe.right-e.x,Pe.top-e.y),Math.hypot(Pe.left-e.x,Pe.bottom-e.y),Math.hypot(Pe.right-e.x,Pe.bottom-e.y)):0,I=[(bt+24)/(V.end*J),(bt+24)/(V.end*J)+.3/V.end].map(F=>q(F,0,.98)),G=F=>1-Dn(q((F-I[0])/Math.max(.001,I[1]-I[0])));if(b.uniform1f(k.uStops,ee?1:0),ee)for(let F=0;F<4;F++)b.uniform3f(k[`uC${F}`],...hl(ee[F%ee.length]));let{a:oe,b:ft,c:Fe,d:We}=c.palette;b.uniform3f(k.uPalA,oe[0],oe[1],oe[2]),b.uniform3f(k.uPalB,ft[0],ft[1],ft[2]),b.uniform3f(k.uPalC,Fe[0],Fe[1],Fe[2]),b.uniform3f(k.uPalD,We[0],We[1],We[2]),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT),document.body.appendChild(p);let Xe=c.hold>=c.strike,je="waiting",Tt=performance.now(),Yt=0,tt=0,_e=0,vt=1,nt=1,mt={gather:ie,haze:H,progress:0,strength:0},Wt=null,_t=[],Ce=new Set,pt=()=>{Wt?.skipTransition(),me?.end(),me=null},Ct=F=>{pt(),F instanceof PointerEvent&&F.isPrimary&&F.button===0&&ml(F)},xn=()=>{Wt=null;for(let F of _t)F.cancel();_t=[];for(let F of Da)removeEventListener(F,Ct,!0);x.removeAttribute("data-sweep"),dl(Ce),t?.removeAttribute("data-sweep-kept"),je==="run"&&pt()},$t=()=>{_e=performance.now(),vt=mt.strength,nt=mt.gather,je="run"},Tn=()=>{je="turn",me?.still(),Ia(Ce),x.setAttribute("data-sweep",""),Pe&&t?.setAttribute("data-sweep-kept","");let F=Promise.resolve(),ve=!1,se=document.startViewTransition(async()=>{F=Promise.resolve().then(i),ve=!await Promise.race([F.then(()=>!0,()=>!0),Ar(cl).then(()=>!1)]),ve||Ia(Ce)});Wt=se,se.finished.catch(()=>{}).then(xn),se.ready.then(()=>{if(ve){se.skipTransition(),F.catch(()=>{}).then(()=>{pt(),requestAnimationFrame($t)});return}let De=(pe,ue=0,lt=0)=>{try{let Lt=x.animate({clipPath:[R(0,ue,lt),R(1,ue,lt)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:pe});Lt.pause(),_t.push(Lt)}catch{}},ze=(pe,ue=0,lt=0)=>{if(!Ae)return!1;try{let Lt=Ut=>{let kt=(V.start+(V.end-V.start)*Ut)*Te-Ae.crest,wt=K?Te-kt-Ae.length:kt;return z?`${(wt-ue).toFixed(1)}px ${-lt}px`:`${-ue}px ${(wt-lt).toFixed(1)}px`},kn=z?`${Ae.length}px ${J}px`:`${U}px ${Ae.length}px`,on=`url("${Ae.url}")`,Re=x.animate({maskImage:[on,on],maskSize:[kn,kn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Lt(0),Lt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:pe});return Re.pause(),_t.push(Re),!0}catch{return!1}},Ye=(pe,ue=0,lt=0)=>void(ze(pe,ue,lt)||De(pe,ue,lt));Ye("::view-transition-old(root)");let ce=me?.canvas.getBoundingClientRect();if(ce&&Ye("::view-transition-new(sweep-lean)",ce.left,ce.top),Pe)try{let pe=x.animate({opacity:[1,1,0,0],offset:[0,I[0],I[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});pe.pause(),_t.push(pe)}catch{}for(let pe of Da)addEventListener(pe,Ct,{capture:!0,passive:!0});$t()},()=>F.catch(()=>{}).then(()=>{pt(),$t()}))},yn=()=>{me?.end(),me=null,B.end(),Wt?.skipTransition(),p.remove(),br=!1,N&&(N.inert=!1,w?.isConnected&&document.activeElement===document.body&&w.focus({preventScroll:!0}))};return Promise.all([s,Ar(c.gather)]).then(Q).then(()=>{Yt=performance.now(),tt=mt.gather,je="snap"},yn),g.drive(()=>{if(!br)return!1;let F=performance.now(),{gather:ve,haze:se,progress:De,strength:ze}=mt,Ye={along:0,ring:0};if(je==="waiting"||je==="snap"){let ce=q((F-Tt)/(c.gather+c.beat));if(ve=ie+Math.max(0,c.hold-ie)*Dn(ce)*ce,se=Xe?Math.max(H,Math.min(1,ve)):H,ze=(Xe?1:.55)*Dn(ce),De=c.peek*Dn(ce),je==="snap"){let pe=Math.max(c.strike,tt),ue=pe>0?c.snap*(1-tt/pe):0,lt=ue>0?q((F-Yt)/ue):1;ve=tt+(pe-tt)*fl(lt),se=H+(1-H)*Dn(lt),ze=Math.max(ze,Dn(lt)),lt>=1&&Tn()}}else if(je==="run"){let ce=F-_e,pe=q(ce/c.run),ue=Math.max(0,1-ce/c.release)**2;ve=nt*ue,se=Math.min(1,nt)*ue;let lt=c.rippleRun>0?q(ce/c.rippleRun):1;Ye={along:un.peek+(1-un.peek)*(1-(1-lt)**2.4),ring:c.ripple*(1-lt)**1.2*Dn(q(ce/c.ramp))},De=c.peek+(1-c.peek)*(1-(1-pe)**2.4),ze=(j?1-Dn(q((pe-.7)/.3)):(1-pe)**1.2)*(vt+(1-vt)*Dn(q(ce/c.ramp)));for(let Lt of _t)Lt.currentTime=q(De)*1e3;if(Wt&&De>=et&&pt(),pe>=1)return yn(),!1}return mt={gather:ve,haze:se,progress:De,strength:ze},me?.lean(ve,se),B.to(ve),me?.ripple(Ye.along,Ye.ring),b.uniform1f(k.uTime,(F-E.born)/1e3),b.uniform1f(k.uProgress,De),b.uniform1f(k.uAlpha,q(ze*c.alpha,0,1.5)),b.uniform1f(k.uUnderA,je==="run"?G(De):1),b.uniform1f(k.uDusk,q(c.dusk)*q(ve)),Pe&&it(),b.clear(b.COLOR_BUFFER_BIT),b.drawArrays(b.TRIANGLE_STRIP,0,4),!0}),!0}function vl(e,t=ll.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},o=0;for(let f of document.querySelectorAll("[data-sweep-above]"))o=Math.max(o,f.getBoundingClientRect().bottom);let s=o<a.y?o:0,i=t==="top"?{x:a.x,y:s}:t==="bottom"?{x:a.x,y:innerHeight}:t==="left"?{x:0,y:a.y}:t==="right"?{x:innerWidth,y:a.y}:a,l=t==="center"&&o<a.y?(a.y-o)/un.reach:1/0,c=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:i,keep:e.closest("[data-sweep-keep]")??e,under:c,span:Math.min(innerWidth,innerHeight,l),above:s,from:t}}var Rt=require("react/jsx-runtime"),id={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},ld=3,cd={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},wl={duration:.25,gap:.01},ud=.25,dd=.54,fd=.6,hd=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,_a=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,md={maskImage:`${_a("to right")},${_a("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${_a("to right")},${_a("to bottom")}`,WebkitMaskComposite:"source-in"},xl={scale:"var(--glass-bend, 1)"},Ho="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",qo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},pd=()=>(0,Rt.jsxs)("svg",{...qo,strokeWidth:"2",children:[(0,Rt.jsx)("path",{d:"M4 12h14"}),(0,Rt.jsx)("path",{d:"m11 5 7 7-7 7"})]}),gd=()=>(0,Rt.jsx)("svg",{...qo,strokeWidth:"2.5","data-glass-spin":"",children:(0,Rt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),bd=()=>(0,Rt.jsx)("svg",{...qo,strokeWidth:"2.5",children:(0,Rt.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function kl({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:a,errorLabel:o,resetAfter:s=0,resetKey:i,icon:l,sweep:c=!1,material:f="clear",size:h="md",tint:v,disabled:g=!1,className:y="",type:E="button",...N}){let w=id[h],[p,b]=(0,bn.useState)("idle"),[k,x]=(0,bn.useState)(!1),[U,J]=(0,bn.useState)(!1),[L,O]=(0,bn.useState)(),[me,ie]=(0,bn.useState)(0),H=(0,bn.useRef)(null),B=(0,bn.useRef)(!0),Q=p==="pending"?r??e:p==="success"?a??e:k?o??e:e;(0,bn.useEffect)(()=>{let W=H.current;if(!W)return;let V=new ResizeObserver(()=>O(W.offsetWidth));return V.observe(W),()=>V.disconnect()},[]),(0,bn.useEffect)(()=>(B.current=!0,()=>{B.current=!1}),[]),(0,bn.useEffect)(()=>{if(p!=="success"||!s)return;let W=setTimeout(()=>b("idle"),s);return()=>clearTimeout(W)},[p,s]);let ee=(0,bn.useRef)(0),P=(0,bn.useRef)(i);(0,bn.useEffect)(()=>{Object.is(P.current,i)||(P.current=i,ee.current++,b("idle"),x(!1))},[i]);let z=W=>{if(p!=="idle"||g)return;let V=++ee.current,fe=()=>B.current&&V===ee.current;J(!0),x(!1),b("pending");let ke=new Promise(Pe=>Pe(t())),R=()=>{fe()&&(b("success"),ie(Pe=>Pe+1))},Te=Pe=>{fe()&&(b("idle"),x(!0)),n?.(Pe)},Le=c===!0?{}:c||null;if(!Le)return void ke.then(R,Te);let Ae=()=>{let Pe;return(0,yl.flushSync)(()=>{R(),Pe=Le.change?.()}),Pe},et=vl(W,Le.from);f==="clear"&&(et.under=null),bl({...et,colors:Le.colors,tune:Le.tune,work:ke,change:Ae})?ke.catch(Te):ke.then(Ae,Te)},K=U?{"data-glass-in":""}:{},j=typeof Q=="string",Me=U?j?wl.duration+wl.gap*Math.max(0,Array.from(Q).length-1):ud:0,xe=Math.max(Me,U?dd:0)+fd;return(0,Rt.jsxs)("button",{type:E,"data-glass-host":"","data-glass-tempo":"quick","data-state":p,"aria-busy":p==="pending","aria-disabled":p!=="idle"||void 0,disabled:g,onClick:W=>z(W.currentTarget),style:{paddingRight:w.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${w.host} ${cd[f]} ${y}`,...N,children:[(0,Rt.jsx)(Ta,{material:f,tint:v,droplet:p==="idle"?"apart":"merged",pulse:me,pulseHold:xe}),(0,Rt.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:hd}),(0,Rt.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Ho}`,style:{width:L,...md,...xl},children:[(0,Rt.jsx)("span",{ref:H,className:"invisible absolute",children:Q}),j?(0,Rt.jsx)("span",{children:Array.from(Q,(W,V)=>(0,Rt.jsx)("span",{...U?{"data-glass-letter":""}:{},style:{"--glass-c":V},children:W},V))},p):(0,Rt.jsx)("span",{...K,children:Q},p)]}),(0,Rt.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${Ho}`,style:{width:p==="idle"?w.apart-w.merged:0}}),p==="idle"&&(0,Rt.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:w.cap}}),(0,Rt.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Ho} ${w.drop}`,style:{...xl,translate:p==="idle"?void 0:`${-ld}px`},children:(0,Rt.jsx)("span",{className:"flex",...K,children:p==="pending"?(0,Rt.jsx)(gd,{}):p==="success"?(0,Rt.jsx)(bd,{}):l??(0,Rt.jsx)(pd,{})},p)}),(0,Rt.jsx)("span",{className:"sr-only",children:e}),(0,Rt.jsx)("span",{role:"status",className:"sr-only",children:p==="pending"?r??"":p==="success"?a??"":k?o??"":""})]})}var vn=require("react");var ut=require("react/jsx-runtime"),jo=80,Oa={speed:.6,from:.5,window:80},Ga=jo*1.35/120,Sl=.12,vd=.2,wd=.12,xd={omega:17,zeta:.8},yd=.2,kd=.74,Sd=.043,Md=1.35,Ed=.8,Rd={omega:24,zeta:.32},Td=.78,Xo=16,Cd=.75,Ld=1.15,Ad=.2,Pd=.6,Fd="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",Nd=.8,Bd=6,Wa="inset(8px 0 round 999px)",zd=.9,Dd=4200,Qr={seconds:2,spread:2,reach:75},Id=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*Qr.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},_d=.6,Od={omega:18,zeta:1},Vo={omega:40,zeta:1},Gd={omega:20,zeta:1},Wd={omega:30,zeta:1},Ml=.25,El=4,$d=.75,Ud=.09,Rl=.12,Hd=29,qd=18.7,Xd=.99,Vd={omega:13.4,zeta:1},Kd={omega:22,zeta:.75},jd={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},Yo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},Yd=[9.5,5.5,16,12,9.5,18.5],Zd=[4.5,12.75,10.5,18.75,19.5,5.25],Ko=e=>{let t=Yd.map((n,r)=>+dt(n,Zd[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},Jd=()=>(0,ut.jsx)("svg",{...Yo,strokeWidth:"2.5","data-glass-spin":"",children:(0,ut.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function $a({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:a,errorLabel:o,threshold:s=.9,resetAfter:i=0,hint:l=!0,shimmer:c=!0,icon:f,size:h="md",fillClassName:v="bg-[#3291FF] text-white",fill:g=!0,mirror:y=!1,disabled:E=!1,className:N=""}){let w=jd[h],[p,b]=(0,vn.useState)("idle"),[k,x]=(0,vn.useState)(!1),[U,J]=(0,vn.useState)(!1),L=(0,vn.useRef)(null),O=(0,vn.useRef)(null),me=(0,vn.useRef)(null),ie=(0,vn.useRef)(!0),H=(0,vn.useRef)(""),B=W=>{b("idle"),x(W),me.current?.unlock()},Q=async()=>{J(!0),x(!1),b("pending");try{await t(),ie.current&&b("success")}catch(W){ie.current&&B(!0),n?.(W)}},ee=k?o??e:e,P=c&&!k&&!E,z=(0,vn.useRef)({run:Q,threshold:s,hint:l,disabled:E,state:p,fill:g,mirror:y,shimmers:P});z.current={run:Q,threshold:s,hint:l,disabled:E,state:p,fill:g,mirror:y,shimmers:P},(0,vn.useEffect)(()=>(ie.current=!0,()=>{ie.current=!1}),[]),(0,vn.useEffect)(()=>me.current?.wake(),[p,P]),(0,vn.useEffect)(()=>{if(p!=="success"||!i)return;let W=setTimeout(()=>B(!1),i);return()=>clearTimeout(W)},[p,i]),(0,vn.useEffect)(()=>{let W=L.current,V=O.current,fe=V?.getContext("2d");if(!W||!V||!fe)return;let ke=X=>W.querySelector(`[data-glass-slide="${X}"]`),R=ke("track"),Te=ke("bed"),Le=ke("label"),Ae=ke("fill"),et=ke("copy"),Pe=ke("status"),it=ke("thumb"),bt=ke("disc"),I=ke("done"),G=ke("mark"),oe=ke("glyph"),ft=ke("spinner"),Fe=ke("check");if(!R||!Te||!Le||!Ae||!et||!Pe||!it||!bt||!I||!G||!ft||!Fe)return;let We=G.querySelector('[data-glass-slide="ink"]'),Xe=Fe.querySelector("path"),je=tr(),Tt=window.matchMedia("(prefers-reduced-motion: reduce)"),Yt=0,tt=0,_e=0,vt=0,nt=1,mt=[1,1,1],Wt=[.2,.57,1],_t=[1,1,1],Ce="none",pt=z.current.state!=="idle",Ct=pt,xn=!1,$t=0,Tn=0,yn=-1,F=[],ve=0,se=0,De=!1,ze=!1,Ye="",ce={x:0,v:0},pe={x:0,v:0},ue=1,lt=1,Lt=0,kn={x:0,v:0},on=8,Re=8,Ut=!1,kt="",wt=!1,Ot=!1,At={x:0,v:0},Ht={x:pt?1:0,v:0},dn={x:0,v:0},sn={x:0,v:0},Zt={x:0,v:0},Cn={x:0,v:0},en={x:0,v:0},Fn={x:0,v:0},tn=z.current.state==="success",nn="",Wn=!1,Ve=!1,Pt=[],Yn=()=>{let X=ke("band"),D=X?.firstElementChild,ne=!!X&&!!D&&z.current.shimmers&&A.visible&&!Wn&&!Tt.matches;if(ne===Ve||(Ve=ne,Pt.forEach(ae=>ae.cancel()),Pt=[],!ne||!X||!D))return;let we=`translateX(${Qr.reach}%)`,Oe=`translateX(${-Qr.reach}%)`,Ke={duration:Qr.seconds*1e3,iterations:1/0};Pt=[X.animate({transform:[Oe,we]},Ke),D.animate({transform:[we,Oe]},Ke)]},Nn=null,Zn=null,$n="",Un=()=>void($n=""),Jn=(X,D)=>{let ne=Ve?ke("band"):null,we=ne?.firstElementChild;if(!ne||!we)return;let Oe=we.getBoundingClientRect(),Ke=ne.getBoundingClientRect(),ae=Math.ceil(Oe.width),rt=Math.ceil(Oe.height),Ne=(Nn??=document.createElement("canvas")).getContext("2d"),le=(Zn??=document.createElement("canvas")).getContext("2d");if(!Ne||!le||!ae||!rt)return;let Ge=Math.min(2,window.devicePixelRatio||1);Nn.width=Math.ceil(ae*Ge),Nn.height=Math.ceil(rt*Ge);let ge=getComputedStyle(we),Ie=`${ae}|${rt}|${Ge}|${we.textContent}|${ge.color}|${ge.font}|${ge.letterSpacing}|${ge.textTransform}|${ge.direction}|${document.documentElement.lang}`;Ie!==$n&&($n=Ie,Zn.width=Nn.width,Zn.height=Nn.height,le.setTransform(Ge,0,0,Ge,0,0),Xn(le,we,{origin:Oe})),Ne.drawImage(Zn,0,0),Ne.setTransform(Ge,0,0,Ge,0,0);let Je=Ke.left+Ke.width/2-Oe.left,$e=Qr.spread*(we.textContent??"").length,Ze=Ne.createLinearGradient(Je-$e,0,Je+$e,0);if(Ze.addColorStop(0,"rgba(0,0,0,0)"),Ze.addColorStop(.5,"#000"),Ze.addColorStop(1,"rgba(0,0,0,0)"),Ne.globalCompositeOperation="destination-in",Ne.fillStyle=Ze,Ne.fillRect(0,0,ae,rt),X.save(),kt!=="hidden"){let fn=Ae.getBoundingClientRect().right-D.left;X.beginPath(),X.rect(fn,-1e4,2e4,2e4),X.clip()}X.globalAlpha=Number(Le.style.opacity||1),X.drawImage(Nn,Oe.left-D.left,Oe.top-D.top,ae,rt),X.restore()},u=()=>{if(Yt=W.offsetWidth,tt=W.offsetHeight,_e=it.offsetWidth,vt=(tt-_e)/2,nt=Math.max(1,Yt-tt),on=Math.max(0,-Te.offsetTop),Re=Math.max(0,vt-Ae.offsetTop),W.style.setProperty("--glass-slide-ink",getComputedStyle(Ae).color),et.style.width=`${Yt-tt}px`,Ct&&Ce==="none"&&(ce.x=pe.x=nt),je){let X=je.resolveColor(getComputedStyle(bt).backgroundColor);mt=[X[0],X[1],X[2]];let D=je.resolveColor(getComputedStyle(I).backgroundColor);Wt=[D[0],D[1],D[2]];let ne=je.resolveColor(lr(W.parentElement));_t=[ne[0],ne[1],ne[2]]}},d=()=>{let X=q(ce.x/nt),D=q(Ht.x),ne=D*nt,we=_e/2,Oe=Ce==="drag"?0:Math.max(0,-ce.x),Ke=Math.min(Ad,Ld*Oe/_e),ae=Math.max(ce.x,-(vt+we*Ke));Lt=ae;let rt=Math.min(0,Lt+we*Ke),Ne=Math.max(0,pe.x-ne-rt),le=Math.max(0,Lt-ne-rt),Ge=le-Ne,ge=12*X,Ie=q(Math.abs(ce.v)/(22*_e)),Je=Math.min(Xo,Cd*Math.min(vt,Math.max(0,-ae))),$e=Math.min(Xo,Td*Math.max(0,ae-nt));ue=(1+vd*Ie)*(1-Ke)*(1+Rl*en.x),lt=(1-wd*Ie)*(1+Pd*Ke)*(1+Rl*Fn.x),bt.style.scale=Math.abs(ue-1)>.004||Math.abs(lt-1)>.004?`${ue.toFixed(3)} ${lt.toFixed(3)}`:"";let Ze=String(+((1-.7*X)*(1-Pn(0,1/3,D))).toFixed(3)),fn=Math.max(0,kn.x)*Sd*tt*(1+Ed*Ie),hn=Md*_e/2;it.style.translate=`${Lt.toFixed(2)}px`,R.style.left=`${(ne-Je).toFixed(2)}px`,R.style.right=`${(-$e).toFixed(2)}px`,Ae.style.translate=`${(ne+rt).toFixed(2)}px`,Ae.style.width=`${(Math.max(Ne,le)+_e).toFixed(2)}px`;let Sn=fn*Nd;if(Ge>.5||Sn>.02){let ct=Ne+we,An=le+we,xt=qn=>Sn*Math.exp(-(((qn-An)/hn)**2)),Z=Math.max(1,Math.round((ct-we)/6)),gt="",ot="";for(let qn=0;qn<=Z;qn++){let nr=we+(ct-we)*qn/Z,Fr=xt(nr);gt+=`L${nr.toFixed(1)} ${(Re-Fr).toFixed(2)}`,ot=`L${nr.toFixed(1)} ${(Re+_e+Fr).toFixed(2)}${ot}`}let at=ct,Rn="",Xt="";if(Ge>.5){let qn=Math.min(yd*Ge,kd*we),nr=(ct+Ge/2).toFixed(1),Fr=(Re+qn).toFixed(2),es=(Re+_e-qn).toFixed(2);Rn=`C${nr} ${Fr} ${nr} ${Fr} ${An.toFixed(1)} ${(Re-xt(An)).toFixed(2)}`,Xt=`C${nr} ${es} ${nr} ${es} ${ct.toFixed(1)} ${(Re+_e+xt(ct)).toFixed(2)}`,at=An}let mn=xt(we),xr=xt(at),Pr=qn=>`A${we} ${(we+qn).toFixed(2)} 0 0 1 `;Ae.style.clipPath=`path('M${we} ${(Re-mn).toFixed(2)}${gt}${Rn}${Pr(xr)}${at.toFixed(1)} ${(Re+_e+xr).toFixed(2)}${Xt}${ot}${Pr(mn)}${we} ${(Re-mn).toFixed(2)}Z')`,Ut=!0}else Ut&&(Ae.style.clipPath=Wa,Ut=!1);let Bn=Math.max(Ne,le)-.5,Hn=z.current.fill?dt(ze?q(At.x):0,1,q(Bn/Bd)):0,Jt=Hn<.01?"hidden":Hn>.99?"":String(+Hn.toFixed(3));Jt!==kt&&(kt=Jt,Ae.style.visibility=Jt==="hidden"?"hidden":"",Ae.style.opacity=Jt==="hidden"?"":Jt);let Qe=Yt-ne+Je+$e;if(fn>.02&&Qe-tt>1){let ct=tt/2,An=vt+Lt+_e/2-ne+Je,xt=mn=>fn*Math.exp(-(((mn-An)/hn)**2)),Z=Math.max(2,Math.round((Qe-tt)/6)),gt="",ot="";for(let mn=0;mn<=Z;mn++){let xr=ct+(Qe-tt)*mn/Z,Pr=xt(xr);gt+=`L${xr.toFixed(1)} ${(on-Pr).toFixed(2)}`,ot=`L${xr.toFixed(1)} ${(on+tt+Pr).toFixed(2)}${ot}`}let at=xt(ct),Rn=xt(Qe-ct),Xt=mn=>`A${ct} ${(ct+mn).toFixed(2)} 0 0 1 `;Te.style.clipPath=`path('M${ct} ${(on-at).toFixed(2)}${gt}${Xt(Rn)}${(Qe-ct).toFixed(1)} ${(on+tt+Rn).toFixed(2)}${ot}${Xt(at)}${ct} ${(on-at).toFixed(2)}Z')`,Ot=!0}else Ot&&(Te.style.clipPath=Wa,Ot=!1);Le.style.translate=`${ge.toFixed(2)}px`,Le.style.opacity=Ze,Wn=+Ze<.01,et.style.translate=`${(ge-ne-rt).toFixed(2)}px`,et.style.opacity=Ze,Pe.style.opacity=String(+Pn(.5,1,D).toFixed(3));let Mn=+q(dn.x).toFixed(3),En=+q(sn.x).toFixed(3),Ln=+q(Zt.x).toFixed(3),ln=+q(Cn.x).toFixed(3),qt=`${Mn} ${En} ${Ln} ${ln} ${ze}`;if(qt!==nn){if(nn=qt,I.style.opacity=ze?"0":String(+Math.sqrt(En).toFixed(3)),Te.style.opacity=En>0?String(+(1-En).toFixed(3)):"",bt.style.opacity=En>0&&!ze?String(+(1-En).toFixed(3)):"",G.style.opacity=String(+((1-Mn)*(1-ln)).toFixed(3)),ft.style.opacity=String(Mn),Fe.style.opacity=String(+((1-Mn)*ln).toFixed(3)),We&&Xe){let ct=Ko(Ln);We.setAttribute("d",ct),Xe.setAttribute("d",ct)}else if(oe){let ct=ln>0&&ln<1;oe.style.scale=ct?String(+dt(1,Ml,ln).toFixed(3)):"",oe.style.filter=ct?`blur(${+(El*ln).toFixed(2)}px)`:"",Fe.style.scale=ct?String(+dt(Ml,1,ln).toFixed(3)):"",Fe.style.filter=ct?`blur(${+(El*(1-ln)).toFixed(2)}px)`:""}}let Nt=String(Math.round(X*100));Nt!==Ye&&W.setAttribute("aria-valuenow",Ye=Nt)},T=()=>{ze&&(ze=!1,At.x=At.v=0,delete W.dataset.glassMoving,delete W.dataset.glassTraveling,A.dirty=!0)},S=()=>{ze||!je||!A.visible||Tt.matches||(u(),ze=!0)},m=()=>{pt=!0,Ce="none",W.style.cursor=""},M=(X,D)=>{let ne=pt?nt:0;Ce==="drag"?ne=$t<0?vt*$t/(_e/2-$t):Math.min($t,nt):Ce==="keys"?ne=se*nt:Ce==="hold"&&(ve=D?1:Math.min(1,ve+X/zd),ne=ve*nt,ve>=1&&m());let we=!1;if(D)ce.x=pe.x=ne,ce.v=pe.v=kn.x=kn.v=0,T();else{let $e=Ce==="drag"||Ce==="hold";Ce!=="none"&&(wt=!1);let Ze=It(ce,ne,$e?cn.drag:wt?Kd:cn.slide,X);Ze||(wt=!1);let fn=ze&&($e||Math.abs(ce.x-ne)>_e*.06),hn=ze&&It(At,fn?1:0,cn.press,X);if(ze){let Hn=pt&&Ce==="none"&&!z.current.fill&&At.x>.5;!fn&&!Hn?delete W.dataset.glassTraveling:"glassMoving"in W.dataset&&(W.dataset.glassTraveling="")}let Sn=It(pe,ce.x,xd,X),Bn=It(kn,$e?1:0,Rd,X);we=Ze||hn||Sn||Bn}pt&&!Ct&&!xn&&Math.abs(ce.x-nt)<=_e*.06&&(Ct=!0,De=!0,z.current.run());let Oe=Ct?1:0,Ke=!1;D?(Ht.x=Oe,Ht.v=0):Ke=It(Ht,Oe,Vd,X);let ae=!1;xn&&Ht.x<=Ud&&(xn=pt=!1,ae=wt=!0);let rt=z.current.state,Ne=rt==="success"&&Ce==="none"&&Ht.x>Xd;Ne&&!tn&&!D&&(en.v+=Hd,Fn.v+=qd,je?.light(A,{on:bt,press:!0,brief:!0})),tn=Ne;let le=rt==="pending"&&Ht.x>_d?1:0,Ge=Ne||rt!=="success"&&sn.x>.5&&Ht.x>$d?1:0,ge=Ne?1:0,Ie=!1;if(D)dn.x=le,sn.x=Cn.x=Ge,Zt.x=ge,en.x=Fn.x=0,dn.v=sn.v=Zt.v=Cn.v=en.v=Fn.v=0;else{let $e=It(dn,le,le?Od:Vo,X),Ze=It(sn,Ge,Vo,X),fn=It(Zt,ge,Gd,X),hn=It(Cn,Ge,We?Vo:Wd,X),Sn=It(en,0,cn.hoverX,X),Bn=It(Fn,0,cn.hoverY,X);Ie=$e||Ze||fn||hn||Sn||Bn}d(),Yn();let Je=Ve&&ze&&At.x>.05;return we||Ke||Ie||ae||Je||Ce==="hold"&&!D},C=0,$=0,_=X=>{C=0;let D=$?Math.min((X-$)/1e3,1/30):1/60;$=X,M(D,Tt.matches)?C=requestAnimationFrame(_):$=0},Y=()=>{je?je.wake():C||(C=requestAnimationFrame(_))},A={canvas:V,ctx:fe,dirty:!1,visible:!1,step:M,lens:X=>{if(!ze||!je)return null;X&&(u(),Un());let D=q(At.x,-.12,1.15),ne=q(At.x),we=1-ne,Oe=z.current.state!=="idle"?72:0,Ke=Math.round(_e*.75+12)+Xo+Oe,ae=Math.round(_e*.3+6)+Oe,rt=Math.round(_e*1.1+8)+Oe,Ne=W.getBoundingClientRect(),le=vt+Lt+_e/2,Ge=je;return{left:-Ke,top:-ae,width:Yt+2*Ke,height:tt+ae+rt,unit:_e/jo,cx:Ke+le,cy:ae+tt/2,hx:_e/2*(1+Sl*D)*ue,hy:_e/2*(1+Sl*D)*lt,radius:999,bodyX:0,bevel:dt(jo*.42,62*Ga,ne),shadow:.12*dt(.55,1,ne),shadowSoftness:34*Ga*dt(.6,1,ne),shadowOffset:22*Ga*dt(.5,1,ne),strength:1,color:er(mt,Wt,q(sn.x)),surface:_t,edgeClear:0,refraction:{paint:ge=>{ge.translate(Ke,ae),Xn(ge,W,{origin:Ne,skip:Ie=>Ie===V||Ie===it||Ie.dataset.glassSlide==="band",onStale:()=>{A.dirty=!0,Ge.wake()}}),Jn(ge,Ne)},refract:dt(6,37,ne)*Ga*dt(.06,1,ne),magnify:.12*ne,dispersion:.12*ne,blurCenter:dt(.35,4,we),blurEdge:dt(2.2,4,we),frost:we,part:!0},cursorLight:!0,pointerLight:!0,reflection:z.current.mirror?{height:_e,paint:(ge,Ie)=>{Sa(ge,document.body,{left:Ne.left-Ke,top:Ne.top-ae,width:Yt+2*Ke,height:tt+ae+rt},Ie,{skip:Je=>Je===V||Je===it||Je.hasAttribute("data-glass-skip"),onStale:()=>{A.dirty=!0,Ge.wake()}})}}:void 0,screenX:Ne.left+le,screenY:Ne.top+tt/2}},drawn:()=>{!ze||"glassMoving"in W.dataset||(W.dataset.glassMoving="",(Ce!=="none"||At.x>.05)&&(W.dataset.glassTraveling=""))},lost:()=>{je=null,T(),Y()}},ye=()=>!pt&&!z.current.disabled&&z.current.state==="idle",he=X=>X.clientX-W.getBoundingClientRect().left,te=X=>{if(Ce!=="drag"||X.pointerId!==yn)return;$t=he(X)-Tn;let D=X.timeStamp;for(F.push({x:$t,t:D});F.length>2&&D-F[0].t>Oa.window;)F.shift();$t>=nt&&m(),Y()},He=X=>{if(Ce!=="drag"||X.pointerId!==yn)return;yn=-1,W.style.cursor="";let D=q($t,0,nt)/nt,ne=F[0],we=ne&&X.timeStamp-ne.t>0&&X.timeStamp-ne.t<=Oa.window*2?($t-ne.x)/(X.timeStamp-ne.t):0;F=[],X.type==="pointerup"&&(D>=z.current.threshold||D>=Oa.from&&we>=Oa.speed)?m():Ce="none",Y()},St=X=>{if(X.button!==0||Ce==="drag"||!ye())return;let D=he(X),ne=vt+ce.x;if(!(D<ne-10||D>ne+_e+10)){De=!0,Ce="drag",yn=X.pointerId,Tn=D-ce.x,$t=ce.x,F=[{x:ce.x,t:X.timeStamp}];try{W.setPointerCapture(X.pointerId)}catch{}W.style.cursor="grabbing",S(),Y()}},de=X=>{if(!ye())return;let D=X.key,ne=D==="ArrowRight"||D==="ArrowUp"?.1:D==="ArrowLeft"||D==="ArrowDown"?-.1:D==="PageUp"?.25:D==="PageDown"?-.25:0,we=D===" "||D==="Enter";!ne&&!we&&D!=="Home"&&D!=="End"||(X.preventDefault(),!(Ce==="drag"||we&&X.repeat)&&(De=!0,we?(Ce="hold",ve=q(ce.x/nt)):(se=D==="Home"?0:D==="End"?1:q((Ce==="keys"?se:0)+ne),Ce="keys",se>=.999?m():se<=.001&&(Ce="none")),S(),Y()))},zt=()=>{Ce!=="hold"&&Ce!=="keys"||(Ce="none",Y())},Dt=X=>{Ce==="hold"&&(X.key===" "||X.key==="Enter")&&zt()};me.current={unlock:()=>{pt&&(Ct=!1,xn=!0,Ce="none",Y())},wake:()=>{Yn(),Y()}},W.addEventListener("pointerdown",St),W.addEventListener("pointermove",te),W.addEventListener("pointerup",He),W.addEventListener("pointercancel",He),W.addEventListener("keydown",de),W.addEventListener("keyup",Dt),W.addEventListener("blur",zt);let Mt=new IntersectionObserver(([X])=>{A.visible=X.isIntersecting,A.visible&&(S(),A.dirty=!0,Y()),Yn()});Mt.observe(W);let Ft=new ResizeObserver(()=>{u(),d(),ze&&(A.dirty=!0),Y()});Ft.observe(W),document.fonts?.addEventListener("loadingdone",Un);let qe=setInterval(()=>{De||!z.current.hint||!ye()||Ce!=="none"||!A.visible||Tt.matches||document.hidden||(ce.v=8*_e,Y())},Dd);return u(),d(),je?.add(A),()=>{je?.remove(A),cancelAnimationFrame(C),clearInterval(qe),Pt.forEach(X=>X.cancel()),fe.clearRect(0,0,V.width,V.height),Mt.disconnect(),Ft.disconnect(),document.fonts?.removeEventListener("loadingdone",Un),W.removeEventListener("pointerdown",St),W.removeEventListener("pointermove",te),W.removeEventListener("pointerup",He),W.removeEventListener("pointercancel",He),W.removeEventListener("keydown",de),W.removeEventListener("keyup",Dt),W.removeEventListener("blur",zt),W.style.cursor="",delete W.dataset.glassMoving,delete W.dataset.glassTraveling,W.style.removeProperty("--glass-slide-ink"),me.current=null}},[]);let K=U?{"data-glass-in":""}:{},j=p==="pending"?r??"":p==="success"?a??"":"";j&&(H.current=j);let Me="absolute flex items-center justify-center overflow-hidden px-2",xe="absolute inset-0 flex items-center justify-center opacity-0";return(0,ut.jsxs)("div",{ref:L,role:"slider",tabIndex:E?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":p==="idle"?0:100,"aria-valuetext":j||void 0,"aria-busy":p==="pending","aria-disabled":E||p!=="idle"||void 0,"data-glass-host":"","data-state":p,"data-disabled":E?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${w.host} ${N}`,children:[(0,ut.jsx)(_o,{}),(0,ut.jsx)("canvas",{ref:O,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,ut.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,ut.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:Wa}}),(0,ut.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${v}`}),(0,ut.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,ut.jsx)("span",{...K,children:H.current},H.current)})]}),(0,ut.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${Me} inset-y-0 right-0 ${w.label} ${k?"text-red-600 dark:text-red-400":""}`,children:P?(0,ut.jsxs)("span",{className:"relative",children:[(0,ut.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:ee}),(0,ut.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:Id(ee.length),children:(0,ut.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:ee})})]}):ee}),(0,ut.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${w.fill} ${v}`,style:{clipPath:Wa},children:(0,ut.jsx)("span",{"data-glass-slide":"copy",className:`${Me} top-1 ${w.copy}`,children:ee})}),(0,ut.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${g?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${w.thumb}`,children:[(0,ut.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,ut.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${y?Fd:""}`,children:(0,ut.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:f??(0,ut.jsx)("svg",{...Yo,strokeWidth:"2.25",children:(0,ut.jsx)("path",{"data-glass-slide":"ink",d:Ko(0)})})})}),(0,ut.jsx)("span",{"data-glass-slide":"spinner",className:xe,children:(0,ut.jsx)(Jd,{})}),(0,ut.jsx)("span",{"data-glass-slide":"check",className:`${xe} text-[color:var(--glass-slide-ink)]`,children:(0,ut.jsx)("svg",{...Yo,strokeWidth:f?2.5:2.25,children:(0,ut.jsx)("path",{d:Ko(1)})})})]}),(0,ut.jsx)("span",{role:"status",className:"sr-only",children:j||(k?o??"":"")})]})}var Se=require("react/jsx-runtime");function Qd(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function Ua({approval:e}){let[t,n]=(0,jn.useState)(""),[r,a]=(0,jn.useState)(""),[o,s]=(0,jn.useState)(""),i=Array.isArray(e.choices)?e.choices:[],l=i.some(f=>f.acceptsFeedback===!0),c=f=>(n(f.choiceId),a(""),Qt(Gt+"/approval",{approvalId:e.approvalId,choiceId:f.choiceId,requirementId:e.requirementId,feedback:f.acceptsFeedback===!0&&o!==""?o:void 0}).catch(h=>a(h instanceof Error?h.message:String(h))).finally(()=>n("")));return(0,Se.jsxs)("div",{className:"mc-card",children:[(0,Se.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,Se.jsx)("div",{className:"mc-card-body",children:Qd(e.subject)}),l?(0,Se.jsx)("input",{className:"mc-input","aria-label":"\u62D2\u7EDD\u8BF4\u660E\uFF08\u53EF\u9009\uFF09",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:o,onChange:f=>s(f.target.value)}):null,(0,Se.jsx)("div",{className:"mc-card-actions",children:i.map(f=>{let h=String(f.decision??"").startsWith("denied");return(0,Se.jsx)(mr,{size:"sm",material:"tinted",className:h?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>c(f),children:t===f.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(f.label??f.decision)},f.choiceId)})}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function Ha({question:e}){let[t,n]=(0,jn.useState)(!1),[r,a]=(0,jn.useState)(""),[o,s]=(0,jn.useState)({}),i=Array.isArray(e.questions)?e.questions:[],l=(w,p)=>s(b=>({...b,[w]:p})),c=w=>w?.selection?.mode==="multiple"&&(w.options??[]).length>0,f=w=>{let p=w?.selection?.minSelections;return typeof p=="number"&&p>=0?p:1},h=w=>{let p=w?.selection?.maxSelections;return typeof p=="number"&&p>0?p:void 0},v=w=>{let p=o[w.id];return p===void 0?!1:p.kind==="multiple"?p.labels.length>=f(w):p.kind==="text"?p.value.trim()!=="":typeof p.label=="string"&&p.label!==""},g=i.length>0&&i.every(v),y=(w,p)=>{if(t)return;if(!c(w)){l(w.id,{kind:"single",label:p.label});return}let b=o[w.id]?.kind==="multiple"?o[w.id].labels:[],k=b.includes(p.label),x=k?b.filter(J=>J!==p.label):[...b,p.label],U=h(w);!k&&U!==void 0&&x.length>U||l(w.id,{kind:"multiple",labels:x})},E=(w,p)=>{let b=o[w.id];return b===void 0?!1:b.kind==="multiple"?b.labels.includes(p.label):b.kind==="single"&&b.label===p.label},N=()=>{if(t||!g)return Promise.resolve();let w=i.map(p=>{let b=o[p.id];return b.kind==="multiple"?{questionId:p.id,selectedLabels:b.labels}:b.kind==="text"?{questionId:p.id,freeText:b.value.trim()}:{questionId:p.id,selectedLabel:b.label}});return n(!0),a(""),Qt(Gt+"/answer",{userInputId:e.userInputId,answers:w}).catch(p=>{throw a(p instanceof Error?p.message:String(p)),p}).finally(()=>n(!1))};return(0,Se.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,Se.jsx)("div",{className:"mc-card-title",children:i.length>1?`Muse \u5728\u95EE\u4F60\uFF08${i.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),i.map(w=>{let p=c(w),b=h(w),k=(w.options??[]).length===0?"":p?`\u53EF\u591A\u9009${b===void 0?"":`\uFF08\u6700\u591A ${b} \u9879\uFF09`}`:"\u5355\u9009";return(0,Se.jsxs)("div",{className:"mc-card",children:[(0,Se.jsx)("div",{className:"mc-card-body",children:`${w.header??""} ${w.question??""}`.trim()}),k===""?null:(0,Se.jsx)("div",{className:"mc-who",children:k}),(w.options??[]).length>0?(0,Se.jsx)("div",{className:"mc-card-actions",children:(w.options??[]).map(x=>(0,Se.jsx)(mr,{size:"sm","aria-pressed":E(w,x),...E(w,x)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>y(w,x),children:String(x.label)},x.label))}):(0,Se.jsx)("input",{className:"mc-input","aria-label":w.question??"\u56DE\u7B54",placeholder:"\u8F93\u5165\u56DE\u7B54",value:o[w.id]?.kind==="text"?o[w.id].value:"",onChange:x=>l(w.id,{kind:"text",value:x.target.value}),onKeyDown:x=>{x.key!=="Enter"||x.nativeEvent?.isComposing||(x.preventDefault(),N().catch(()=>{}))}})]},w.id)}),(0,Se.jsxs)("div",{className:"mc-card-actions",children:[(0,Se.jsx)(kl,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!g,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>N(),onActionError:w=>a(w instanceof Error?w.message:String(w)),children:"\u63D0\u4EA4\u56DE\u7B54"}),g||i.length===0?null:(0,Se.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function ef({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,Se.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,Se.jsxs)("div",{className:"mc-warn-body",children:[(0,Se.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,Se.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,Se.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,Se.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}function qa(){let e=cr(),[t,n]=(0,jn.useState)(!1),[r,a]=(0,jn.useState)(""),[o,s]=(0,jn.useState)(null),i=e.host,l=async g=>{n(!0),a("");try{return await Qt(Gt+"/options",{disableSandbox:g}),{ok:!0}}catch(y){return a(y instanceof Error?y.message:String(y)),{ok:!1,error:y}}finally{n(!1)}},c=()=>{o!==null&&o.phase==="running"||(s({phase:"running"}),Qt(Gt+"/sandbox-check",{}).then(g=>s({phase:"done",stdout:String(g?.stdout??""),stderr:String(g?.stderr??""),exitCode:typeof g?.exitCode=="number"?g.exitCode:null,durationMs:typeof g?.durationMs=="number"?g.durationMs:void 0,passed:g?.passed===!0})).catch(g=>s({phase:"error",message:g instanceof Error?g.message:String(g)})))};if(i==null)return null;if(e.disableSandbox===!0)return(0,Se.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,Se.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,Se.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,Se.jsx)("div",{className:"mc-warn-actions",children:(0,Se.jsx)(mr,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>l(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]});if(i.sandbox==="available")return null;let f=i.sandboxReason===null||i.sandboxReason===void 0?"":` (${i.sandboxReason})`,h=o!==null&&o.phase==="running",v=String(i.platformFamily??"").includes("win");return(0,Se.jsxs)("div",{className:"mc-warn",children:[(0,Se.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,Se.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(i.sandbox??"unavailable")}${f}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),(0,Se.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,Se.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",v?(0,Se.jsxs)(Se.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,Se.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,Se.jsx)(Se.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,Se.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,Se.jsx)(ef,{probe:o}),(0,Se.jsx)("div",{className:"mc-warn-actions",children:(0,Se.jsx)(mr,{size:"sm",disabled:h,onClick:()=>c(),children:h?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,Se.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,Se.jsx)($a,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>l(!0).then(g=>{if(!g.ok)throw g.error}),onConfirmError:g=>a(g instanceof Error?g.message:String(g)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}var ur=require("react");var Tl=require("react"),an=require("react/jsx-runtime"),tf={settings:"M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",folder:"M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",model:"m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10M7.5 4.5l9 5",mode:"M12 2 3.5 5.5V11c0 5 4.7 9 8.5 11 3.8-2 8.5-6 8.5-11V5.5ZM8.5 12l2.5 2.5 5-5",effort:"m14 2-11 12h8l-1 8 11-12h-8Z",key:"M15.5 15a6.5 6.5 0 1 0-6.2-4.5L2 18v4h4v-3h3v-3l1.9-1.9A6.5 6.5 0 0 0 15.5 15ZM17 7.5h.1",budget:"M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3m4 4h-5a2 2 0 0 0 0 5h5",down:"m6 9 6 6 6-6",up:"M12 20V4m-7 7 7-7 7 7",back:"M20 12H4m7-7-7 7 7 7",insert:"M18 18 6 6m0 10V6h10",copy:"M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1",check:"m4 12 5 5L20 6",close:"M6 6l12 12M6 18 18 6",diff:"M4 4h16v16H4zM8 9h8m-4-2v4m-4 4h8",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",test:"M8 3h8m-6 0v7L4 19q-1 2 1 2h14q2 0 1-2l-6-9V3M8 14h8",stop:"M5 5h14v14H5z",jump:"M12 4v16m-6-6 6 6 6-6",terminal:"m4 5 7 7-7 7m9-1h7"};function Bt({name:e,size:t=16}){return(0,an.jsx)("svg",{"aria-hidden":!0,width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:(0,an.jsx)("path",{d:tf[e]})})}function Xa(){return(0,an.jsx)("span",{"aria-hidden":!0,className:"mc-mark",children:(0,an.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",width:"100%",height:"100%",children:[(0,an.jsx)("path",{d:"M5 18V6l7 7 7-7v12",stroke:"white",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round"}),(0,an.jsx)("circle",{cx:"19",cy:"18",r:"1.7",fill:"white"})]})})}function Cl(){let e=(0,Tl.useId)();return(0,an.jsxs)("svg",{"aria-hidden":!0,className:"mc-wave",viewBox:"0 0 320 96",fill:"none",children:[(0,an.jsx)("defs",{children:(0,an.jsxs)("linearGradient",{id:e,children:[(0,an.jsx)("stop",{stopColor:"#5266ff",stopOpacity:"0"}),(0,an.jsx)("stop",{offset:".32",stopColor:"#756aff"}),(0,an.jsx)("stop",{offset:".55",stopColor:"#3489ff"}),(0,an.jsx)("stop",{offset:".73",stopColor:"#0ebacb"}),(0,an.jsx)("stop",{offset:"1",stopColor:"#0ebacb",stopOpacity:"0"})]})}),(0,an.jsx)("g",{stroke:"url(#"+e+")",strokeWidth:".9",children:Array.from({length:26},(t,n)=>{let r=n/25;return(0,an.jsx)("path",{opacity:.38+.42*r,d:["M 0 49 C 50 49",58+r*19,69-12*r,98+r*14,28+42*r,"S",142+r*16,53-94*r,173+r*15,58-20*r,"S",230+r*10,23+65*r,254+r*12,40+11*r,"Q 288 46 320 47"].join(" ")},n)})})]})}var Ue=require("react/jsx-runtime"),nf=[5,10,25,50,100];function rf(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function Va({budget:e,desktop:t=!1}){let[n,r]=(0,ur.useState)(t),[a,o]=(0,ur.useState)(t),[s,i]=(0,ur.useState)(""),[l,c]=(0,ur.useState)(""),[f,h]=(0,ur.useState)(""),v=Number(e?.capUsd??0);if((0,ur.useEffect)(()=>{i(String(v))},[v]),e==null)return null;let g=e.locked===!0,y=Number(e.capUsd??0),E=Number(e.spentUsd??0),N=Number(e.remainingUsd??0),w=Number(e.reservedUsd??0),p=y>0?Math.max(0,Math.min(1,E/y)):0,b=g?"danger":e.status==="near"?"warn":"ok",k=n||g,x=a||g,U=async(H,B)=>{if(l!=="")return{ok:!0,skipped:!0};c(H),h("");try{let Q=await Qt(Gt+"/budget",B);return Q?.budget!==void 0&&Et.patch({budget:Q.budget}),{ok:!0}}catch(Q){return h(Q instanceof Error?Q.message:String(Q)),{ok:!1,error:Q}}finally{c("")}},J=H=>U("set-cap",{action:"set-cap",capUsd:H}),L=()=>{let H=Number(s);return!Number.isFinite(H)||H<=0||H>1e5?(h("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):J(H)},O=Math.max(100,Math.ceil(y)||100),me=Math.max(1,Math.min(O,Math.round(Number(s)||y||10))),ie=(0,Ue.jsxs)(Ue.Fragment,{children:[(0,Ue.jsx)(Bt,{name:"budget",size:16}),(0,Ue.jsx)("span",{className:"mc-budget-title",children:"\u82B1\u8D39 "+On(E)+" / "+(e.capUsd===null?"\u65E0\u4E0A\u9650":On(y))}),(0,Ue.jsx)("span",{className:"mc-budget-track","aria-hidden":!0,children:(0,Ue.jsx)("span",{className:"mc-budget-fill",style:{width:p*100+"%"}})}),(0,Ue.jsx)("span",{className:"mc-budget-remain",children:"\u5269\u4F59 "+(e.capUsd===null?"\u221E":On(N))}),!g&&(0,Ue.jsx)(Bt,{name:"down",size:14})]});return(0,Ue.jsxs)("section",{"aria-label":"\u82B1\u8D39\u62A4\u680F",className:"mc-budget","data-tone":b,"data-open":x,children:[g?(0,Ue.jsx)("div",{className:"mc-budget-head",children:ie}):(0,Ue.jsx)("button",{type:"button",className:"mc-btn mc-budget-head","data-fold":"\u82B1\u8D39","aria-expanded":x,"aria-controls":x?"mc-fold-budget":void 0,onClick:()=>o(!a),children:ie}),x?(0,Ue.jsxs)("div",{id:"mc-fold-budget",className:"mc-fold-body",children:[(0,Ue.jsxs)("div",{className:"mc-budget-sub",children:[(0,Ue.jsxs)("span",{children:["\u5B89\u5168\u9884\u7559 ",(0,Ue.jsx)("strong",{children:On(w)})]}),(0,Ue.jsxs)("span",{children:[e.calls??0," \u6B21\u8C03\u7528"]}),(0,Ue.jsxs)("span",{children:["\u4E0A\u9650\u6765\u81EA",rf(e.capSource)]})]}),g&&(0,Ue.jsxs)("div",{className:"mc-warn-body",role:"alert",children:[e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650\u3002",e.lockedCode!=="ledger-corrupt"&&" \u8BF7\u5C06\u4E0A\u9650\u8C03\u81F3\u8DB3\u4EE5\u8986\u76D6\u5DF2\u82B1\u8D39\u548C\u5B89\u5168\u9884\u7559\u7684\u91D1\u989D\uFF0C\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002"]}),k?(0,Ue.jsxs)(Ue.Fragment,{children:[e.capSource==="config"?(0,Ue.jsx)("div",{className:"mc-hint",children:"\u91CD\u542F\u65F6\u4F1A\u6062\u590D\u914D\u7F6E\u4E2D\u7684 capUsd\u3002\u8981\u6C38\u4E45\u8C03\u6574\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\u3002"}):null,(0,Ue.jsxs)("div",{className:"mc-presets",children:[(0,Ue.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),nf.map(H=>(0,Ue.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":y===H,disabled:l!=="",onClick:()=>J(H),children:`$${H}`},H))]}),(0,Ue.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,Ue.jsxs)("div",{className:"mc-cap-row",children:[(0,Ue.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:O,step:1,value:me,disabled:l!=="",onChange:H=>i(H.target.value)}),(0,Ue.jsx)("div",{className:"mc-cap-input",children:(0,Ue.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:s,disabled:l!=="",onChange:H=>i(H.target.value)})})]}),(0,Ue.jsxs)("div",{className:"mc-budget-actions",children:[(0,Ue.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:l!=="",onClick:()=>L(),children:l==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,Ue.jsx)($a,{size:"sm",disabled:l!=="",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>U("reset",{action:"reset",confirm:!0}).then(H=>{if(!H.ok)throw H.error}),onConfirmError:H=>h(H instanceof Error?H.message:String(H)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,Ue.jsxs)("div",{className:"mc-budget-hint",children:[(0,Ue.jsx)("span",{children:`\u4E0A\u9650 ${e.capUsd===null?"\u672A\u542F\u7528":On(y)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,Ue.jsx)("button",{type:"button",className:"mc-btn",disabled:l!=="",onClick:()=>r(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,Ue.jsx)("div",{className:"mc-hint",children:t?"\u82B1\u8D39\u5728\u6B64\u684C\u9762\u5E94\u7528\u5185\u7D2F\u8BA1\u3002\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u5F53\u524D\u4F1A\u8BDD\uFF0C\u4E0D\u5F71\u54CD\u5355\u72EC\u542F\u52A8\u7684\u5176\u4ED6 Muse \u8FDB\u7A0B\u3002":e.shared?"\u4E0E\u4E3B\u5BF9\u8BDD\u3001\u5B50\u4EFB\u52A1\u548C\u540E\u53F0\u8BF7\u6C42\u5171\u4EAB\u4E0A\u9650\u3002\u7EC8\u7AEF\u91CC\u5355\u72EC\u542F\u52A8\u7684 Muse \u4E0D\u53D7\u5F71\u54CD\u3002":"\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u6B64\u63D2\u4EF6\u7684 Muse \u4F1A\u8BDD\u3002\u7EC8\u7AEF\u91CC\u5355\u72EC\u542F\u52A8\u7684 Muse \u4E0D\u53D7\u5F71\u54CD\u3002"})]}):null,f===""?null:(0,Ue.jsx)("div",{className:"mc-error",role:"alert",children:f})]})}var wn=require("react");var be=require("react/jsx-runtime"),Ll=[{value:"none",short:"\u65E0"},{value:"minimal",short:"\u6781\u7B80"},{value:"low",short:"\u4F4E"},{value:"medium",short:"\u4E2D"},{value:"high",short:"\u9AD8"},{value:"xhigh",short:"\u8D85\u9AD8"},{value:"max",short:"\u6700\u5927"},{value:"ultra",short:"\u62C9\u6EE1"}],Ka=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}];function ea({id:e,title:t,summary:n,open:r,onToggle:a,children:o}){let s=e.slice(8);return(0,be.jsxs)("section",{className:"mc-fold","data-open":r,children:[(0,be.jsxs)("button",{type:"button",className:"mc-btn mc-fold-head","data-fold":t,"aria-expanded":r,"aria-controls":r?e:void 0,onClick:a,children:[(0,be.jsx)(Bt,{name:s==="workspace"?"folder":s,size:18}),(0,be.jsx)("span",{className:"mc-fold-title",children:t}),(0,be.jsx)("span",{className:"mc-fold-summary",title:n,children:n||"\u9ED8\u8BA4"}),(0,be.jsx)(Bt,{name:"down",size:15})]}),r&&(0,be.jsx)("div",{className:"mc-fold-body",id:e,children:o})]})}function ja({sessionId:e,initial:t,desktop:n}){let r=cr(),[a,o]=(0,wn.useState)(""),[s,i]=(0,wn.useState)(""),[l,c]=(0,wn.useState)(null),[f,h]=(0,wn.useState)(""),[v,g]=(0,wn.useState)(!1),[y,E]=(0,wn.useState)(t),[N,w]=(0,wn.useState)(r.session?.workspaceRoot??r.workspacePref??""),[p,b]=(0,wn.useState)(!1),k=G=>{E(y===G?"":G),o(""),G==="workspace"&&w(P??""),(G!=="key"||y==="key")&&h("")},[x,U]=(0,wn.useState)(!1),[J,L]=(0,wn.useState)(""),O=(0,wn.useRef)(null);(0,wn.useEffect)(()=>{document.activeElement===document.body&&O.current&&O.current.querySelector('[aria-expanded="true"]')?.focus({preventScroll:!0})},[p,x,v]),(0,wn.useEffect)(()=>{let G=!0;return La(Gt+"/auth").then(oe=>{G&&oe?.ok===!0&&c({envKeyPresent:oe.status?.envKeyPresent===!0,stored:oe.status?.stored===!0})}).catch(()=>{}),()=>{G=!1}},[]);let me=r.budget,ie=Array.isArray(me?.models)?me.models:[],H=r.session?.modelId??null,B=r.modelIdPref??null,Q=r.session?.approvalMode,ee=r.status==="running",P=r.session?.workspaceRoot??r.workspacePref??null,z=r.workspacePinned??null,K=ee||r.status==="starting"||r.approvals.length>0||r.questions.length>0,j=Q!=null,Me=H??B??ie.find(G=>G.isDefault)?.modelId??ie[0]?.modelId??"",xe=ie.map(G=>({value:G.modelId,label:String(G.modelId)}));Me!==""&&!xe.some(G=>G.value===Me)&&xe.push({value:Me,label:`${Me}\uFF08\u5F53\u524D\uFF09`});let W=ie.find(G=>G.modelId===Me),V=async G=>{if(!(x||K)){U(!0),L("");try{let oe=await Qt(Gt+"/workspace",{path:G,sessionId:e});oe.snapshot!==void 0&&(Et.patch(oe.snapshot),w(oe.snapshot.workspacePref??""))}catch(oe){L(oe instanceof Error?oe.message:String(oe))}finally{U(!1)}}},fe=r.effort??r.session?.reasoningEffort??r.effortPref??"",ke=async(G,oe)=>{if(!p){b(!0),o("");try{let ft=await Qt(Gt+"/"+G,oe);ft?.snapshot&&Et.patch(ft.snapshot),G==="model"&&i("")}catch(ft){o(ft instanceof Error?ft.message:String(ft))}finally{b(!1)}}},R=G=>{G&&G!==Me&&!ee&&ke("model",{modelId:G})},Te=G=>{G!==Q&&ke("mode",{mode:G})},Le=G=>{G!==fe&&ke("effort",{effort:G})},Ae=()=>R(s.trim()),et=()=>{let G=f.trim();G===""||v||(g(!0),o(""),Qt(Gt+"/auth",{action:"set",apiKey:G}).then(oe=>{h(""),oe?.status!==void 0&&c({envKeyPresent:oe.status.envKeyPresent===!0,stored:oe.status.stored===!0})}).catch(oe=>o(oe instanceof Error?oe.message:String(oe))).finally(()=>g(!1)))},Pe=()=>{v||(g(!0),o(""),Qt(Gt+"/auth",{action:"clear"}).then(G=>{G?.status!==void 0&&c({envKeyPresent:G.status.envKeyPresent===!0,stored:G.status.stored===!0})}).catch(G=>o(G instanceof Error?G.message:String(G))).finally(()=>g(!1)))},it=Ka.find(G=>G.value===Q)?.short??"",bt=Ll.find(G=>G.value===fe)?.short??fe,I=l===null?"\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF\u5DF2\u8BBE\u7F6E":l.stored?"\u5DF2\u4FDD\u5B58":"\u672A\u4FDD\u5B58";return(0,be.jsxs)("div",{className:"mc-mode",ref:O,children:[(0,be.jsx)("div",{className:"mc-section-title",children:"\u5DE5\u4F5C\u73AF\u5883"}),(0,be.jsxs)("div",{className:"mc-mode-inner",children:[(0,be.jsx)(ea,{id:"mc-fold-workspace",title:"\u5DE5\u4F5C\u533A",summary:n?n.workspace||"\u5C1A\u672A\u9009\u62E9":z===null?"\u8DDF\u968F DSH":P,open:y==="workspace",onToggle:()=>k("workspace"),children:n?(0,be.jsxs)(be.Fragment,{children:[n.workspace&&(0,be.jsx)("div",{className:"mc-mode-hint",children:n.workspace}),(0,be.jsx)("div",{className:"mc-opt-row",children:(0,be.jsxs)("button",{type:"button",className:"mc-btn","data-desktop":"settings-folder",disabled:!n.canChoose,onClick:n.chooseFolder,children:[(0,be.jsx)(Bt,{name:"folder"}),n.workspace?"\u5207\u6362\u9879\u76EE":"\u9009\u62E9\u9879\u76EE\u6587\u4EF6\u5939"]})}),(0,be.jsx)("div",{className:"mc-mode-hint",children:K?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u53EA\u9009\u62E9\u4F60\u4FE1\u4EFB\u7684\u672C\u5730\u76EE\u5F55\u3002\u5207\u6362\u9879\u76EE\u4F1A\u6E05\u7A7A\u5F53\u524D\u4F1A\u8BDD\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"})]}):(0,be.jsxs)("form",{className:"mc-fold-body",onSubmit:G=>{G.preventDefault();let oe=N.trim();oe!==""&&oe!==z&&V(oe)},children:[(0,be.jsx)("input",{className:"mc-input","aria-label":"\u5DE5\u4F5C\u533A\u8DEF\u5F84",placeholder:"\u8F93\u5165\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84",spellCheck:!1,value:N,disabled:x||K,onChange:G=>w(G.target.value)}),(0,be.jsxs)("div",{className:"mc-opt-row",children:[(0,be.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:x||K||N.trim()===""||N.trim()===z,children:x?"\u5E94\u7528\u4E2D\u2026":"\u4F7F\u7528\u6B64\u76EE\u5F55"}),z===null?null:(0,be.jsx)("button",{type:"button",className:"mc-btn",disabled:x||K,onClick:()=>V(null),children:"\u6062\u590D\u8DDF\u968F DSH"})]}),(0,be.jsx)("div",{className:"mc-mode-hint",children:K?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u66F4\u6362\u76EE\u5F55\u4F1A\u65B0\u5EFA Muse \u4F1A\u8BDD\uFF0C\u9762\u677F\u5386\u53F2\u4F1A\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"}),J===""?null:(0,be.jsx)("div",{className:"mc-error",role:"alert",children:J})]})}),(0,be.jsxs)(ea,{id:"mc-fold-model",title:"\u6A21\u578B",summary:Me,open:y==="model",onToggle:()=>k("model"),children:[(0,be.jsx)("div",{className:"mc-mode-hint",children:ee?"\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u53EF\u4EE5\u5207\u6362\u6A21\u578B\u3002":"\u6BCF\u6B21\u8C03\u7528\u7684\u6700\u9AD8\u9884\u7559\u91D1\u989D"}),(0,be.jsx)("div",{className:"mc-opt-row mc-models",children:xe.map(G=>{let oe=ie.find(Fe=>Fe.modelId===G.value),ft=G.value===Me;return(0,be.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":ft,"aria-description":oe?"\u6700\u574F\u5355\u6B21\u9884\u7559 "+On(oe.worstUsd):void 0,title:oe===void 0?G.label:`${G.label} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${On(oe.worstUsd)}${oe.priced===!1?" \xB7 \u65E0\u76EE\u5F55\u4EF7\u683C\uFF08\u6309\u6700\u8D35\u9884\u7559\uFF09":""}`,disabled:ee||p,onClick:()=>R(G.value),children:[(0,be.jsx)("span",{children:G.label}),oe&&(0,be.jsxs)("span",{className:"mc-price","aria-hidden":!0,children:[oe.priced===!1?"\u4F30\u7B97 ":"",On(oe.worstUsd)]}),ft&&(0,be.jsx)(Bt,{name:"check",size:16})]},G.value)})}),(0,be.jsxs)("div",{className:"mc-custom-row",children:[(0,be.jsx)("input",{className:"mc-input",placeholder:"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D\uFF0C\u5982 muse-ember-1.1","aria-label":"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D",value:s,disabled:ee||p,onChange:G=>i(G.target.value),onKeyDown:G=>{G.key!=="Enter"||G.nativeEvent?.isComposing||(G.preventDefault(),Ae())}}),(0,be.jsx)("button",{type:"button",className:"mc-btn",disabled:ee||p||s.trim()==="",onClick:()=>Ae(),children:"\u4F7F\u7528\u81EA\u5B9A\u4E49"})]}),(0,be.jsx)("div",{className:"mc-mode-hint",children:"\u4E0B\u4E00\u8F6E\u4F7F\u7528\u65B0\u6A21\u578B\u3002\u65E7\u7248 Muse \u53EF\u80FD\u4F1A\u91CD\u542F\u4F1A\u8BDD\u3002\u672A\u6807\u4EF7\u7684\u6A21\u578B\u6309\u76EE\u5F55\u6700\u9AD8\u4EF7\u4F30\u7B97\u3002"})]}),j?(0,be.jsx)(ea,{id:"mc-fold-mode",title:"\u5BA1\u6279\u6A21\u5F0F",summary:it,open:y==="mode",onToggle:()=>k("mode"),children:(0,be.jsx)("div",{className:"mc-opt-row",children:Ka.map(G=>{let oe=G.value===Q;return(0,be.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":oe,title:G.label,disabled:p,onClick:()=>Te(G.value),children:G.short},G.value)})})}):null,(0,be.jsx)(ea,{id:"mc-fold-effort",title:"\u63A8\u7406\u6863\u4F4D",summary:bt,open:y==="effort",onToggle:()=>k("effort"),children:(0,be.jsx)("div",{className:"mc-opt-row",children:Ll.map(G=>{let oe=G.value===fe;return(0,be.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":oe,title:G.value,disabled:p,onClick:()=>Le(G.value),children:G.short},G.value)})})})]}),W&&(0,be.jsx)("div",{className:"mc-mode-hint mc-reserve",children:"\u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 "+On(W.worstUsd)}),(0,be.jsx)("div",{className:"mc-section-title",children:"\u8D26\u6237"}),(0,be.jsx)("div",{className:"mc-mode-inner",children:(0,be.jsxs)(ea,{id:"mc-fold-key",title:"Meta API \u5BC6\u94A5",summary:I,open:y==="key",onToggle:()=>k("key"),children:[(0,be.jsx)("div",{className:"mc-mode-hint",children:l===null?"\u5BC6\u94A5\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF META_API_KEY \u5DF2\u8BBE\u7F6E\uFF08\u4F18\u5148\u4E8E\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF09\u3002":l.stored?"\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF08muse auth\uFF09\u3002":"\u4F7F\u7528\u5DF2\u767B\u5F55\u7684 Muse \u8D26\u53F7\uFF0C\u6216\u5728\u8FD9\u91CC\u7C98\u8D34 API \u5BC6\u94A5\u3002"}),(0,be.jsxs)("div",{className:"mc-custom-row",children:[(0,be.jsx)("input",{className:"mc-input",type:"password",placeholder:"\u7C98\u8D34 Meta API \u5BC6\u94A5","aria-label":"Meta API \u5BC6\u94A5",autoComplete:"off",value:f,disabled:v,onChange:G=>h(G.target.value),onKeyDown:G=>{G.key!=="Enter"||G.nativeEvent?.isComposing||(G.preventDefault(),et())}}),(0,be.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:v||f.trim()==="",onClick:()=>et(),children:v?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BC6\u94A5"}),l!==null&&l.stored===!0?(0,be.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:v,onClick:()=>Pe(),children:"\u6E05\u9664"}):null]}),(0,be.jsx)("div",{className:"mc-mode-hint",children:"\u5BC6\u94A5\u901A\u8FC7\u672C\u673A\u6807\u51C6\u8F93\u5165\u4EA4\u7ED9 muse auth\u3002\u4FDD\u5B58\u540E\uFF0C\u4E0B\u6B21\u542F\u52A8\u4F1A\u8BDD\u65F6\u751F\u6548\u3002"})]})}),r.session?.sessionId&&(0,be.jsxs)("div",{className:"mc-mode-hint mc-reserve",title:r.session.sessionId,children:["\u4F1A\u8BDD ",String(r.session.sessionId).slice(0,8)]}),a&&(0,be.jsx)("div",{className:"mc-error",role:"alert",children:a})]})}var Kt=require("react");var dr=require("react");var Be=require("react/jsx-runtime"),af=[{icon:"search",label:"\u4E86\u89E3\u9879\u76EE\u7ED3\u6784",prompt:"\u8BF7\u9605\u8BFB\u9879\u76EE\u76EE\u5F55\u548C README\uFF0C\u8BF4\u660E\u4E3B\u8981\u6A21\u5757\u3001\u7A0B\u5E8F\u5165\u53E3\u548C\u672C\u5730\u542F\u52A8\u6B65\u9AA4\u3002"},{icon:"diff",label:"\u5BA1\u67E5\u5F53\u524D\u6539\u52A8",prompt:"\u8BF7\u5BA1\u67E5\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u4EE3\u7801\u6539\u52A8\uFF0C\u4F18\u5148\u6307\u51FA\u53EF\u80FD\u5F15\u5165\u7684\u9519\u8BEF\uFF0C\u6807\u660E\u6587\u4EF6\u548C\u884C\u53F7\u3002"},{icon:"test",label:"\u8865\u5145\u5355\u5143\u6D4B\u8BD5",prompt:"\u8BF7\u68C0\u67E5\u73B0\u6709\u6D4B\u8BD5\uFF0C\u627E\u51FA\u8FD8\u6CA1\u8986\u76D6\u7684\u8FB9\u754C\u60C5\u51B5\uFF0C\u5E76\u4E3A\u5B83\u4EEC\u8865\u5145\u5355\u5143\u6D4B\u8BD5\u3002"}];function Al({onChoose:e}){return(0,Be.jsxs)("div",{className:"mc-empty",children:[(0,Be.jsx)(Cl,{}),(0,Be.jsx)("h2",{children:"\u60F3\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F"}),(0,Be.jsx)("p",{children:"\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\uFF0C\u6216\u5728\u4E0B\u65B9\u8F93\u5165\u4F60\u7684\u60F3\u6CD5\u3002"}),(0,Be.jsx)("div",{className:"mc-suggestions",children:af.map(({icon:t,label:n,prompt:r})=>(0,Be.jsxs)("button",{type:"button",className:"mc-btn",onClick:()=>e(r),title:r,children:[(0,Be.jsx)(Bt,{name:t,size:17}),n,(0,Be.jsx)(Bt,{name:"insert",size:15})]},t))})]})}function Pl({text:e,label:t}){let[n,r]=(0,dr.useState)(""),a=(0,dr.useRef)(void 0);(0,dr.useEffect)(()=>()=>clearTimeout(a.current),[]);async function o(){try{await navigator.clipboard.writeText(e),r("\u5DF2\u590D\u5236")}catch{r("\u8BF7\u624B\u52A8\u590D\u5236")}clearTimeout(a.current),a.current=setTimeout(()=>r(""),2100)}return(0,Be.jsxs)("button",{type:"button",className:"mc-btn mc-copy",title:t,"aria-label":t,onClick:o,children:[(0,Be.jsx)(Bt,{name:n==="\u5DF2\u590D\u5236"?"check":"copy",size:14}),(0,Be.jsx)("span",{role:"status",children:n})]})}function of({text:e}){return(0,Be.jsx)("div",{className:"mc-bubble",children:e.split("```").map((t,n)=>{if(n%2===0){let o=(n?t.replace(/^(?:\r?\n){1,2}/,""):t).replace(/(?:\r?\n){1,2}$/,"");return(0,Be.jsx)("span",{children:o.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g).map((s,i)=>i%2===0?s:s.startsWith("`")?(0,Be.jsx)("code",{children:s.slice(1,-1)},i):(0,Be.jsx)("strong",{children:s.slice(2,-2)},i))},n)}let r=t.match(/^([\w+#.-]*)[ \t]*\r?\n/),a=t.slice(r?.[0].length??0).replace(/\r?\n$/,"");return(0,Be.jsxs)("div",{className:"mc-code",children:[(0,Be.jsxs)("div",{children:[(0,Be.jsx)("span",{children:r?.[1]||"\u4EE3\u7801"}),(0,Be.jsx)(Pl,{text:a,label:"\u590D\u5236\u4EE3\u7801"})]}),(0,Be.jsx)("pre",{tabIndex:0,children:(0,Be.jsx)("code",{children:a})})]},n)})})}var Fl=(0,dr.memo)(function({item:t}){let n=String(t.text??""),r=t.status==="inProgress";switch(t.kind){case"userMessage":return(0,Be.jsx)("div",{className:"mc-item mc-user",children:(0,Be.jsx)("div",{className:"mc-bubble",children:n})});case"agentMessage":return(0,Be.jsxs)("article",{className:"mc-item",children:[(0,Be.jsxs)("div",{className:"mc-who",children:[(0,Be.jsx)(Xa,{}),"Muse",r?null:(0,Be.jsx)(Pl,{text:n,label:"\u590D\u5236\u56DE\u590D"})]}),(0,Be.jsx)(of,{text:n})]});case"reasoning":{let a=n||(Array.isArray(t.summary)?t.summary.join(`
`):"");return a?(0,Be.jsxs)("details",{className:"mc-tool",children:[(0,Be.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,Be.jsx)("div",{className:"mc-bubble",children:a})]}):null}case"toolCall":{let a=r?"\u8FD0\u884C\u4E2D":t.status==="completed"?"\u5DF2\u5B8C\u6210":String(t.status??"");return(0,Be.jsxs)("details",{className:"mc-tool",children:[(0,Be.jsxs)("summary",{children:[String(t.displayLabel??t.tool??"\u5DE5\u5177")," \xB7 ",a," ",String(t.statusLine??"")]}),t.visibleOutput?(0,Be.jsx)("pre",{children:String(t.visibleOutput)}):null]})}case"userShell":return(0,Be.jsxs)("div",{className:"mc-tool",children:[(0,Be.jsxs)("div",{children:[(0,Be.jsx)(Bt,{name:"terminal"})," ",String(t.commandText??"")]}),t.exitCode===void 0?null:(0,Be.jsxs)("div",{children:["exit ",String(t.exitCode)]}),t.visibleOutput?(0,Be.jsx)("pre",{children:String(t.visibleOutput)}):null]});case"compaction":return(0,Be.jsx)("div",{className:"mc-hint",children:"\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29"});default:{let a=String(t.fallbackText??n);return a?(0,Be.jsxs)("div",{className:"mc-item",children:[(0,Be.jsx)("div",{className:"mc-who",children:String(t.kind)}),(0,Be.jsx)("div",{className:"mc-bubble",children:a})]}):null}}});var re=require("react/jsx-runtime"),sf={idle:"\u7A7A\u95F2",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",error:"\u51FA\u9519",off:"\u5DF2\u5173\u95ED"};function Zo(e){return e instanceof Error?e.message:String(e)}function lf({snapshot:e,sessionId:t,onOpen:n,onSent:r,input:a,draft:o,setDraft:s,desktop:i}){let[l,c]=(0,Kt.useState)(""),[f,h]=(0,Kt.useState)(!1),[v,g]=(0,Kt.useState)(!1),y=(0,Kt.useRef)(!1),E=e.status==="running",N=e.budget?.locked,w=N||e.disconnected||e.status==="starting",p=e.session?.modelId??e.modelIdPref??"\u9ED8\u8BA4\u6A21\u578B",b=Ka.find(L=>L.value===e.session?.approvalMode),k=e.session?.workspaceRoot??e.workspacePref??"",x=k.split(/[\\/]/).filter(Boolean).pop()??"\u8DDF\u968F DSH",U=b&&(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-mode-button","data-shortcut":"mode",onClick:()=>n("mode"),title:b.label,children:[(0,re.jsx)(Bt,{name:"mode",size:15}),b.short]});async function J(){if(!(y.current||w||!o.trim())){y.current=!0,h(!0),c("");try{await Qt(Gt+"/prompt",{text:o.trim(),steer:E,sessionId:t}),s(L=>L===o?"":L),Et.patch({lastError:null}),r()}catch(L){c(Zo(L))}finally{y.current=!1,h(!1)}}}return(0,re.jsxs)("div",{className:"mc-compose",children:[l||e.lastError?(0,re.jsx)("div",{className:"mc-error",role:"alert",children:l||String(e.lastError)}):null,!i&&(0,re.jsxs)("div",{className:"mc-context",children:[(0,re.jsxs)("button",{type:"button",className:"mc-btn","data-shortcut":"workspace",title:k||"\u8DDF\u968F DSH","aria-label":"\u5207\u6362\u5DE5\u4F5C\u533A\uFF0C\u5F53\u524D\u4E3A "+x,onClick:()=>n("workspace"),children:[(0,re.jsx)(Bt,{name:"folder",size:15}),(0,re.jsx)("span",{children:x})]}),U]}),(0,re.jsxs)("div",{className:"mc-editor",children:[(0,re.jsx)("textarea",{ref:a,rows:2,value:o,"aria-label":"\u7ED9 Muse \u7684\u4EFB\u52A1",disabled:w,placeholder:N?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0C\u8BF7\u5148\u89E3\u9501\u3002":E?"\u8865\u5145\u8FD9\u4E00\u8F6E\u7684\u8981\u6C42\u2026":"\u63CF\u8FF0\u4EFB\u52A1\uFF0C\u6216\u7C98\u8D34\u4EE3\u7801\u2026",onChange:L=>s(L.target.value),onKeyDown:L=>{L.key!=="Enter"||L.shiftKey||L.nativeEvent.isComposing||L.keyCode===229||(L.preventDefault(),L.repeat||J())}}),(0,re.jsxs)("div",{className:"mc-toolbar",children:[(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-model","data-shortcut":"model",title:p,"aria-label":"\u5207\u6362\u6A21\u578B\uFF0C\u5F53\u524D\u4E3A "+p,onClick:()=>n("model"),children:[(0,re.jsx)(Bt,{name:"model"}),(0,re.jsx)("span",{children:p}),(0,re.jsx)(Bt,{name:"down",size:13})]}),i&&U,(0,re.jsxs)("div",{className:"mc-actions",children:[E&&(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-stop",disabled:v,onClick:async()=>{g(!0);try{await Qt(Gt+"/interrupt")}catch(L){c(Zo(L))}finally{g(!1)}},children:[(0,re.jsx)(Bt,{name:"stop",size:13}),"\u505C\u6B62"]}),(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-primary mc-send",disabled:w||f||!o.trim(),onClick:J,title:E?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u56DE\u8F66\u53D1\u9001",children:[f?"\u53D1\u9001\u4E2D":E?"\u8865\u5145":"\u53D1\u9001",(0,re.jsx)(Bt,{name:"up",size:16})]})]})]})]}),(0,re.jsxs)("div",{className:"mc-foot",children:[e.usage?.usedTokens!=null&&(0,re.jsxs)("span",{title:"\u4E0A\u4E0B\u6587\u7528\u91CF",children:[Math.round(e.usage.usedTokens/100)/10,"k / ",e.usage.windowTokens?Math.round(e.usage.windowTokens/1e3)+"k":"?"]}),(0,re.jsx)("span",{children:"\u56DE\u8F66\u53D1\u9001\u3000Shift + \u56DE\u8F66\u6362\u884C"})]})]})}function cf({sessionId:e,snapshot:t}){let[n,r]=(0,Kt.useState)(!1),[a,o]=(0,Kt.useState)("");async function s(){r(!0),o("");try{let i=await Qt(Gt+"/enable",{enabled:!0,sessionId:e});i.snapshot&&Et.patch(i.snapshot)}catch(i){o(Zo(i))}finally{r(!1)}}return(0,re.jsxs)("div",{className:"mc-off",children:[(0,re.jsx)("h2",{children:t.needsRestart?"\u4F1A\u8BDD\u5DF2\u7ED3\u675F":"Muse Code \u5DF2\u5173\u95ED"}),a||t.lastError?(0,re.jsx)("div",{className:"mc-error",role:"alert",children:a||String(t.lastError)}):null,(0,re.jsx)("button",{type:"button",className:"mc-btn mc-primary",onClick:s,disabled:n||t.disconnected,children:n?"\u6B63\u5728\u542F\u52A8\u2026":t.needsRestart?"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD":"\u5F00\u542F Muse \u4F1A\u8BDD"})]})}function Jo(e){let t=e.desktop,n=cr(),[r,a]=(0,Kt.useState)(""),[o,s]=(0,Kt.useState)(""),[i,l]=(0,Kt.useState)(!1),c=(0,Kt.useRef)(null),f=(0,Kt.useRef)(null),h=(0,Kt.useRef)(null),v=(0,Kt.useRef)(null),g=(0,Kt.useRef)(""),E=(e.useTabInfo??(()=>{}))(),N=n.budget?.locked===!0,w=n.approvals.length+n.questions.length,p=n.status==="running",b=n.items.filter(L=>!Xi.has(L.kind)),k=N?"\u5DF2\u9501\u5B9A":n.disconnected?"\u91CD\u8FDE\u4E2D":sf[n.status]??"\u5DF2\u5173\u95ED";(0,Kt.useEffect)(()=>{Et.tabId=E?.tab?.id},[E?.tab?.id]),(0,Kt.useEffect)(()=>{o?h.current?.focus():g.current&&(v.current?.querySelector('[data-shortcut="'+g.current+'"]')??v.current?.querySelector('[data-shortcut="all"]'))?.focus()},[o]),(0,Kt.useEffect)(()=>{(N||w>0)&&s("")},[N,w]);let x=L=>{g.current=L,s(L)},U=()=>{c.current&&(c.current.scrollTop=c.current.scrollHeight),l(!1)};(0,Kt.useEffect)(()=>{!i&&!o&&n.items.length&&U()},[n.items,w,o,i]),(0,Kt.useEffect)(()=>{let L=c.current;if(!L||i||o||!b.length||typeof ResizeObserver>"u")return;let O=new ResizeObserver(()=>{L.scrollTop=L.scrollHeight});return O.observe(L),()=>O.disconnect()},[i,o,b.length,n.enabled]);let J=L=>{a(O=>O.trim()?O+`
`+L:L),f.current?.focus()};return(0,re.jsxs)("div",{className:"mc-root",onKeyDown:L=>{L.key==="Escape"&&o&&!L.nativeEvent.isComposing&&(L.stopPropagation(),s(""))},children:[o&&(0,re.jsxs)("div",{className:"mc-settings",children:[(0,re.jsxs)("div",{className:"mc-head",children:[(0,re.jsx)("button",{className:"mc-btn mc-back",type:"button",ref:h,"aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:()=>s(""),children:(0,re.jsx)(Bt,{name:"back",size:19})}),(0,re.jsx)("strong",{children:"\u4F1A\u8BDD\u8BBE\u7F6E"}),(0,re.jsx)("button",{className:"mc-btn mc-settings-btn",type:"button",onClick:()=>s(""),children:"\u5B8C\u6210"})]}),(0,re.jsx)(ja,{sessionId:e.sessionId,initial:o,desktop:t})]}),(0,re.jsxs)("div",{className:"mc-chat",ref:v,hidden:!!o,children:[(0,re.jsxs)("div",{className:"mc-head",children:[t?(0,re.jsx)("strong",{className:"desktop-title",children:"\u9879\u76EE\u4F1A\u8BDD"}):(0,re.jsxs)(re.Fragment,{children:[(0,re.jsx)(Xa,{}),(0,re.jsx)("strong",{children:"Muse Code"})]}),(0,re.jsx)("span",{role:"status",className:"mc-status","data-status":N||n.disconnected?"error":n.status,children:k}),w>0&&(0,re.jsx)("span",{className:"dsw-mc-badge",children:w}),(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-settings-btn","data-shortcut":"all","aria-label":"\u4F1A\u8BDD\u8BBE\u7F6E",title:"\u4F1A\u8BDD\u8BBE\u7F6E",onClick:()=>x("all"),children:[(0,re.jsx)(Bt,{name:"settings",size:18}),(0,re.jsx)("span",{children:"\u8BBE\u7F6E"})]})]}),!t&&(0,re.jsx)(Va,{budget:n.budget}),n.enabled?(0,re.jsxs)(re.Fragment,{children:[(0,re.jsx)(qa,{}),w>0&&(0,re.jsxs)("div",{className:"mc-attention",children:[n.approvals.map(L=>(0,re.jsx)(Ua,{approval:L},L.approvalId)),n.questions.map(L=>(0,re.jsx)(Ha,{question:L},L.userInputId))]}),(0,re.jsxs)("div",{className:"mc-history",children:[(0,re.jsxs)("div",{className:"mc-scroll",ref:c,role:"log","aria-label":"Muse \u4F1A\u8BDD",onScroll:({currentTarget:L})=>{l(L.scrollHeight-L.scrollTop-L.clientHeight>60)},children:[b.length===0&&!p&&!N&&!w&&(0,re.jsx)(Al,{onChoose:J}),b.map(L=>(0,re.jsx)(Fl,{item:L},L.itemId)),p&&(0,re.jsxs)("div",{className:"mc-live",role:"status",children:[(0,re.jsx)("span",{className:"dsw-mc-spinner"}),w?"\u7B49\u5F85\u4F60\u7684\u56DE\u590D":"Muse \u6B63\u5728\u5904\u7406\u2026"]})]}),i&&(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-jump",onClick:U,children:[(0,re.jsx)(Bt,{name:"jump",size:14}),"\u56DE\u5230\u6700\u65B0"]})]}),(0,re.jsx)(lf,{snapshot:n,draft:r,setDraft:a,input:f,desktop:t,sessionId:e.sessionId,onOpen:x,onSent:U})]}):t?t.startPage:!N&&(0,re.jsx)(cf,{sessionId:e.sessionId,snapshot:n})]})]})}var Nl=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties;
:root, :host {
  --color-red-400: oklch(70.4% 0.191 22.216);
  --color-red-600: oklch(57.7% 0.245 27.325);
  --color-sky-500: oklch(68.5% 0.169 237.323);
  --color-blue-500: oklch(62.3% 0.214 259.815);
  --color-blue-600: oklch(54.6% 0.245 262.881);
  --color-rose-600: oklch(58.6% 0.253 17.585);
  --color-neutral-300: oklch(87% 0 none);
  --color-neutral-400: oklch(70.8% 0 none);
  --color-neutral-500: oklch(55.6% 0 none);
  --color-neutral-600: oklch(43.9% 0 none);
  --color-neutral-900: oklch(20.5% 0 none);
  --color-black: #000;
  --color-white: #fff;
  --spacing: 0.25rem;
  --container-md: 28rem;
  --text-xs: 0.75rem;
  --text-xs--line-height: calc(1 / 0.75);
  --text-sm: 0.875rem;
  --text-sm--line-height: calc(1.25 / 0.875);
  --text-lg: 1.125rem;
  --text-lg--line-height: calc(1.75 / 1.125);
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --radius-lg: 0.5rem;
  --radius-2xl: 1rem;
  --radius-3xl: 1.5rem;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --blur-md: 12px;
  --default-transition-duration: 150ms;
  --default-transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
.\\@container {
  container-type: inline-size;
}
.pointer-events-none {
  pointer-events: none;
}
.collapse {
  visibility: collapse;
}
.invisible {
  visibility: hidden;
}
.visible {
  visibility: visible;
}
.visible\\! {
  visibility: visible !important;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border-width: 0;
}
.absolute {
  position: absolute;
}
.fixed {
  position: fixed;
}
.relative {
  position: relative;
}
.static {
  position: static;
}
.sticky {
  position: sticky;
}
.inset-0 {
  inset: 0px;
}
.inset-x-0 {
  inset-inline: 0px;
}
.-inset-y-2 {
  inset-block: calc(var(--spacing) * -2);
}
.inset-y-0 {
  inset-block: 0px;
}
.inset-y-2 {
  inset-block: calc(var(--spacing) * 2);
}
.-top-1 {
  top: calc(var(--spacing) * -1);
}
.-top-2 {
  top: calc(var(--spacing) * -2);
}
.top-0 {
  top: 0px;
}
.top-1 {
  top: var(--spacing);
}
.top-1\\/2 {
  top: calc(1 / 2 * 100%);
}
.-right-2 {
  right: calc(var(--spacing) * -2);
}
.-right-px {
  right: -1px;
}
.right-0 {
  right: 0px;
}
.right-full {
  right: 100%;
}
.left-0 {
  left: 0px;
}
.left-1 {
  left: var(--spacing);
}
.left-9 {
  left: calc(var(--spacing) * 9);
}
.left-10 {
  left: calc(var(--spacing) * 10);
}
.left-11 {
  left: calc(var(--spacing) * 11);
}
.left-12 {
  left: calc(var(--spacing) * 12);
}
.left-14 {
  left: calc(var(--spacing) * 14);
}
.left-24 {
  left: calc(var(--spacing) * 24);
}
.left-\\[52px\\] {
  left: 52px;
}
.left-\\[92px\\] {
  left: 92px;
}
.isolate {
  isolation: isolate;
}
.z-10 {
  z-index: 10;
}
.z-40 {
  z-index: 40;
}
.col-start-1 {
  grid-column-start: 1;
}
.row-start-1 {
  grid-row-start: 1;
}
.container {
  width: 100%;
  @media (width >= 40rem) {
    max-width: 40rem;
  }
  @media (width >= 48rem) {
    max-width: 48rem;
  }
  @media (width >= 64rem) {
    max-width: 64rem;
  }
  @media (width >= 80rem) {
    max-width: 80rem;
  }
  @media (width >= 96rem) {
    max-width: 96rem;
  }
}
.-m-4 {
  margin: calc(var(--spacing) * -4);
}
.-ml-2 {
  margin-left: calc(var(--spacing) * -2);
}
.box-content {
  box-sizing: content-box;
}
.block {
  display: block;
}
.contents {
  display: contents;
}
.flex {
  display: flex;
}
.grid {
  display: grid;
}
.hidden {
  display: none;
}
.inline {
  display: inline;
}
.inline-flex {
  display: inline-flex;
}
.table {
  display: table;
}
.size-1 {
  width: var(--spacing);
  height: var(--spacing);
}
.size-4 {
  width: calc(var(--spacing) * 4);
  height: calc(var(--spacing) * 4);
}
.size-8 {
  width: calc(var(--spacing) * 8);
  height: calc(var(--spacing) * 8);
}
.size-10 {
  width: calc(var(--spacing) * 10);
  height: calc(var(--spacing) * 10);
}
.size-12 {
  width: calc(var(--spacing) * 12);
  height: calc(var(--spacing) * 12);
}
.size-44 {
  width: calc(var(--spacing) * 44);
  height: calc(var(--spacing) * 44);
}
.size-\\[88px\\] {
  width: 88px;
  height: 88px;
}
.size-px {
  width: 1px;
  height: 1px;
}
.h-0 {
  height: 0px;
}
.h-8 {
  height: calc(var(--spacing) * 8);
}
.h-10 {
  height: calc(var(--spacing) * 10);
}
.h-12 {
  height: calc(var(--spacing) * 12);
}
.h-14 {
  height: calc(var(--spacing) * 14);
}
.h-16 {
  height: calc(var(--spacing) * 16);
}
.h-24 {
  height: calc(var(--spacing) * 24);
}
.h-\\[22px\\] {
  height: 22px;
}
.h-\\[104px\\] {
  height: 104px;
}
.h-full {
  height: 100%;
}
.max-h-72 {
  max-height: calc(var(--spacing) * 72);
}
.w-0 {
  width: 0px;
}
.w-8 {
  width: calc(var(--spacing) * 8);
}
.w-10 {
  width: calc(var(--spacing) * 10);
}
.w-12 {
  width: calc(var(--spacing) * 12);
}
.w-16 {
  width: calc(var(--spacing) * 16);
}
.w-64 {
  width: calc(var(--spacing) * 64);
}
.w-72 {
  width: calc(var(--spacing) * 72);
}
.w-80 {
  width: calc(var(--spacing) * 80);
}
.w-\\[88px\\] {
  width: 88px;
}
.w-full {
  width: 100%;
}
.w-max {
  width: max-content;
}
.w-px {
  width: 1px;
}
.max-w-full {
  max-width: 100%;
}
.max-w-md {
  max-width: var(--container-md);
}
.min-w-0 {
  min-width: 0px;
}
.flex-1 {
  flex: 1;
}
.flex-shrink {
  flex-shrink: 1;
}
.shrink {
  flex-shrink: 1;
}
.shrink-0 {
  flex-shrink: 0;
}
.flex-grow {
  flex-grow: 1;
}
.grow {
  flex-grow: 1;
}
.-translate-y-1 {
  --tw-translate-y: calc(var(--spacing) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.-translate-y-1\\/2 {
  --tw-translate-y: calc(calc(1 / 2 * 100%) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.scale-100 {
  --tw-scale-x: 100%;
  --tw-scale-y: 100%;
  --tw-scale-z: 100%;
  scale: var(--tw-scale-x) var(--tw-scale-y);
}
.scale-\\[\\.4\\] {
  scale: .4;
}
.\\[transform\\:translateX\\(-75\\%\\)\\] {
  transform: translateX(-75%);
}
.\\[transform\\:translateX\\(75\\%\\)\\] {
  transform: translateX(75%);
}
.transform {
  transform: var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, );
}
.transform\\! {
  transform: var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, ) !important;
}
.cursor-grab {
  cursor: grab;
}
.cursor-pointer {
  cursor: pointer;
}
.cursor-text {
  cursor: text;
}
.touch-pan-y {
  --tw-pan-y: pan-y;
  touch-action: var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, );
}
.touch-none {
  touch-action: none;
}
.resize {
  resize: both;
}
.flex-col {
  flex-direction: column;
}
.flex-row-reverse {
  flex-direction: row-reverse;
}
.flex-wrap {
  flex-wrap: wrap;
}
.place-items-center {
  place-items: center;
}
.items-center {
  align-items: center;
}
.justify-between {
  justify-content: space-between;
}
.justify-center {
  justify-content: center;
}
.justify-items-center {
  justify-items: center;
}
.gap-1 {
  gap: var(--spacing);
}
.gap-1\\.5 {
  gap: calc(var(--spacing) * 1.5);
}
.gap-2 {
  gap: calc(var(--spacing) * 2);
}
.gap-2\\.5 {
  gap: calc(var(--spacing) * 2.5);
}
.gap-3 {
  gap: calc(var(--spacing) * 3);
}
.gap-4 {
  gap: calc(var(--spacing) * 4);
}
.justify-self-start {
  justify-self: flex-start;
}
.overflow-hidden {
  overflow: hidden;
}
.overflow-visible {
  overflow: visible;
}
.overflow-y-auto {
  overflow-y: auto;
}
.rounded {
  border-radius: 0.25rem;
}
.rounded-2xl {
  border-radius: var(--radius-2xl);
}
.rounded-3xl {
  border-radius: var(--radius-3xl);
}
.rounded-\\[18px\\] {
  border-radius: 18px;
}
.rounded-\\[28px\\] {
  border-radius: 28px;
}
.rounded-\\[inherit\\] {
  border-radius: inherit;
}
.rounded-full {
  border-radius: calc(infinity * 1px);
}
.rounded-lg {
  border-radius: var(--radius-lg);
}
.rounded-t-2xl {
  border-top-left-radius: var(--radius-2xl);
  border-top-right-radius: var(--radius-2xl);
}
.border {
  border-style: var(--tw-border-style);
  border-width: 1px;
}
.border-black {
  border-color: var(--color-black);
}
.border-black\\/10 {
  border-color: color-mix(in srgb, #000 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-black) 10%, transparent);
  }
}
.border-transparent {
  border-color: transparent;
}
.bg-\\[\\#3291FF\\] {
  background-color: #3291FF;
}
.bg-\\[\\#CE2C3C1F\\] {
  background-color: #CE2C3C1F;
}
.bg-black {
  background-color: var(--color-black);
}
.bg-black\\/\\[0\\.06\\] {
  background-color: color-mix(in srgb, #000 6%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 6%, transparent);
  }
}
.bg-blue-500 {
  background-color: var(--color-blue-500);
}
.bg-blue-600 {
  background-color: var(--color-blue-600);
}
.bg-current {
  background-color: currentcolor;
}
.bg-neutral-900 {
  background-color: var(--color-neutral-900);
}
.bg-rose-600 {
  background-color: var(--color-rose-600);
}
.bg-sky-500 {
  background-color: var(--color-sky-500);
}
.bg-transparent {
  background-color: transparent;
}
.bg-white {
  background-color: var(--color-white);
}
.bg-white\\/\\(--glass-card-tint\\) {
  background-color: #fff;
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) var(--glass-card-tint), transparent);
  }
}
.bg-white\\/60 {
  background-color: color-mix(in srgb, #fff 60%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 60%, transparent);
  }
}
.bg-white\\/70 {
  background-color: color-mix(in srgb, #fff 70%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 70%, transparent);
  }
}
.\\[mask-image\\:linear-gradient\\(to_right\\,transparent\\,\\#000_18\\%\\,\\#000_82\\%\\,transparent\\)\\] {
  mask-image: linear-gradient(to right,transparent,#000 18%,#000 82%,transparent);
}
.p-1 {
  padding: var(--spacing);
}
.p-1\\.5 {
  padding: calc(var(--spacing) * 1.5);
}
.p-4 {
  padding: calc(var(--spacing) * 4);
}
.p-5 {
  padding: calc(var(--spacing) * 5);
}
.px-1 {
  padding-inline: var(--spacing);
}
.px-2 {
  padding-inline: calc(var(--spacing) * 2);
}
.px-3 {
  padding-inline: calc(var(--spacing) * 3);
}
.px-3\\.5 {
  padding-inline: calc(var(--spacing) * 3.5);
}
.px-4 {
  padding-inline: calc(var(--spacing) * 4);
}
.px-5 {
  padding-inline: calc(var(--spacing) * 5);
}
.px-6 {
  padding-inline: calc(var(--spacing) * 6);
}
.px-8 {
  padding-inline: calc(var(--spacing) * 8);
}
.py-1 {
  padding-block: var(--spacing);
}
.py-1\\.5 {
  padding-block: calc(var(--spacing) * 1.5);
}
.ps-\\[var\\(--glass-gap\\,0\\.5em\\)\\] {
  padding-inline-start: var(--glass-gap,0.5em);
}
.pr-3 {
  padding-right: calc(var(--spacing) * 3);
}
.pr-4 {
  padding-right: calc(var(--spacing) * 4);
}
.pl-4 {
  padding-left: calc(var(--spacing) * 4);
}
.pl-5 {
  padding-left: calc(var(--spacing) * 5);
}
.pl-6 {
  padding-left: calc(var(--spacing) * 6);
}
.text-center {
  text-align: center;
}
.text-lg {
  font-size: var(--text-lg);
  line-height: var(--tw-leading, var(--text-lg--line-height));
}
.text-sm {
  font-size: var(--text-sm);
  line-height: var(--tw-leading, var(--text-sm--line-height));
}
.text-xs {
  font-size: var(--text-xs);
  line-height: var(--tw-leading, var(--text-xs--line-height));
}
.text-\\[12px\\] {
  font-size: 12px;
}
.text-\\[13px\\] {
  font-size: 13px;
}
.text-\\[15px\\] {
  font-size: 15px;
}
.text-\\[16px\\] {
  font-size: 16px;
}
.text-\\[20px\\] {
  font-size: 20px;
}
.leading-5 {
  --tw-leading: calc(var(--spacing) * 5);
  line-height: calc(var(--spacing) * 5);
}
.leading-none {
  --tw-leading: 1;
  line-height: 1;
}
.font-medium {
  --tw-font-weight: var(--font-weight-medium);
  font-weight: var(--font-weight-medium);
}
.font-semibold {
  --tw-font-weight: var(--font-weight-semibold);
  font-weight: var(--font-weight-semibold);
}
.tracking-\\[-0\\.01em\\] {
  --tw-tracking: -0.01em;
  letter-spacing: -0.01em;
}
.tracking-\\[0\\.02em\\] {
  --tw-tracking: 0.02em;
  letter-spacing: 0.02em;
}
.whitespace-nowrap {
  white-space: nowrap;
}
.tab-9 {
  tab-size: 9;
}
.text-\\[\\#A12D39\\] {
  color: #A12D39;
}
.text-\\[color\\:var\\(--glass-slide-ink\\)\\] {
  color: var(--glass-slide-ink);
}
.text-black {
  color: var(--color-black);
}
.text-neutral-500 {
  color: var(--color-neutral-500);
}
.text-neutral-600 {
  color: var(--color-neutral-600);
}
.text-neutral-900 {
  color: var(--color-neutral-900);
}
.text-red-600 {
  color: var(--color-red-600);
}
.text-white {
  color: var(--color-white);
}
.capitalize {
  text-transform: capitalize;
}
.lowercase {
  text-transform: lowercase;
}
.uppercase {
  text-transform: uppercase;
}
.tabular-nums {
  --tw-numeric-spacing: tabular-nums;
  font-variant-numeric: var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );
}
.opacity-0 {
  opacity: 0%;
}
.opacity-20 {
  opacity: 20%;
}
.opacity-60 {
  opacity: 60%;
}
.opacity-70 {
  opacity: 70%;
}
.shadow {
  --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 1px 2px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.shadow-\\[0_1px_2px_rgb\\(0_0_0\\/0\\.14\\)\\,0_3px_8px_rgb\\(0_0_0\\/0\\.12\\)\\] {
  --tw-shadow: 0 1px 2px var(--tw-shadow-color, rgb(0 0 0/0.14)), 0 3px 8px var(--tw-shadow-color, rgb(0 0 0/0.12));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.shadow-sm {
  --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 1px 2px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.ring {
  --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.outline {
  outline-style: var(--tw-outline-style);
  outline-width: 1px;
}
.blur {
  --tw-blur: blur(8px);
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.blur-\\[6px\\] {
  --tw-blur: blur(6px);
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.blur-none {
  --tw-blur:  ;
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.filter {
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.filter\\! {
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, ) !important;
}
.backdrop-blur-\\(--glass-card-blur\\) {
  --tw-backdrop-blur: blur(var(--glass-card-blur));
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-blur-\\[3px\\] {
  --tw-backdrop-blur: blur(3px);
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-blur-md {
  --tw-backdrop-blur: blur(var(--blur-md));
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-saturate-150 {
  --tw-backdrop-saturate: saturate(150%);
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-filter {
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.transition {
  transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter, display, content-visibility, overlay, pointer-events;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[filter\\] {
  transition-property: filter;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[opacity\\,scale\\,filter\\] {
  transition-property: opacity,scale,filter;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[translate\\] {
  transition-property: translate;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[width\\,opacity\\] {
  transition-property: width,opacity;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[width\\] {
  transition-property: width;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-colors {
  transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-opacity {
  transition-property: opacity;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.delay-150 {
  transition-delay: 150ms;
}
.duration-150 {
  --tw-duration: 150ms;
  transition-duration: 150ms;
}
.duration-200 {
  --tw-duration: 200ms;
  transition-duration: 200ms;
}
.duration-300 {
  --tw-duration: 300ms;
  transition-duration: 300ms;
}
.duration-\\[320ms\\] {
  --tw-duration: 320ms;
  transition-duration: 320ms;
}
.ease-\\[cubic-bezier\\(\\.2\\,\\.8\\,\\.2\\,1\\)\\] {
  --tw-ease: cubic-bezier(.2,.8,.2,1);
  transition-timing-function: cubic-bezier(.2,.8,.2,1);
}
.ease-\\[cubic-bezier\\(0\\.4\\,0\\,0\\.6\\,1\\)\\] {
  --tw-ease: cubic-bezier(0.4,0,0.6,1);
  transition-timing-function: cubic-bezier(0.4,0,0.6,1);
}
.ease-in-out {
  --tw-ease: var(--ease-in-out);
  transition-timing-function: var(--ease-in-out);
}
.ease-out {
  --tw-ease: var(--ease-out);
  transition-timing-function: var(--ease-out);
}
.outline-none {
  --tw-outline-style: none;
  outline-style: none;
}
.select-none {
  -webkit-user-select: none;
  user-select: none;
}
.\\[-webkit-tap-highlight-color\\:transparent\\] {
  -webkit-tap-highlight-color: transparent;
}
.\\[grid-area\\:1\\/1\\] {
  grid-area: 1/1;
}
.\\[position-try-fallbacks\\:none\\]\\! {
  position-try-fallbacks: none !important;
}
.placeholder\\:font-normal::placeholder {
  --tw-font-weight: var(--font-weight-normal);
  font-weight: var(--font-weight-normal);
}
.placeholder\\:text-current\\/50::placeholder {
  color: currentcolor;
  @supports (color: color-mix(in lab, red, red)) {
    color: color-mix(in oklab, currentcolor 50%, transparent);
  }
}
.focus-visible\\:ring-2:focus-visible {
  --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.focus-visible\\:ring-\\[\\#3291FF\\]:focus-visible {
  --tw-ring-color: #3291FF;
}
.focus-visible\\:ring-offset-2:focus-visible {
  --tw-ring-offset-width: 2px;
  --tw-ring-offset-shadow: var(--tw-ring-inset, ) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
}
.focus-visible\\:outline-2:focus-visible {
  outline-style: var(--tw-outline-style);
  outline-width: 2px;
}
.focus-visible\\:outline-offset-2:focus-visible {
  outline-offset: 2px;
}
.focus-visible\\:outline-\\[\\#3291FF\\]:focus-visible {
  outline-color: #3291FF;
}
.active\\:cursor-grabbing:active {
  cursor: grabbing;
}
.disabled\\:cursor-not-allowed:disabled {
  cursor: not-allowed;
}
.disabled\\:opacity-40:disabled {
  opacity: 40%;
}
.has-\\[\\:focus-visible\\]\\:outline-2:has(:is(:focus-visible)) {
  outline-style: var(--tw-outline-style);
  outline-width: 2px;
}
.has-\\[\\:focus-visible\\]\\:outline-offset-4:has(:is(:focus-visible)) {
  outline-offset: 4px;
}
.has-\\[\\:focus-visible\\]\\:outline-\\[\\#3291FF\\]:has(:is(:focus-visible)) {
  outline-color: #3291FF;
}
.has-\\[input\\:disabled\\]\\:cursor-not-allowed:has(:is(input:disabled)) {
  cursor: not-allowed;
}
.has-\\[input\\:disabled\\]\\:opacity-40:has(:is(input:disabled)) {
  opacity: 40%;
}
.aria-disabled\\:cursor-default[aria-disabled="true"] {
  cursor: default;
}
.aria-disabled\\:opacity-40[aria-disabled="true"] {
  opacity: 40%;
}
.data-\\[disabled\\]\\:cursor-not-allowed[data-disabled] {
  cursor: not-allowed;
}
.data-\\[disabled\\]\\:opacity-40[data-disabled] {
  opacity: 40%;
}
.data-\\[glass-tone\\=dark\\]\\:text-white[data-glass-tone="dark"] {
  color: var(--color-white);
}
.data-\\[glass-tone\\=light\\]\\:text-neutral-900[data-glass-tone="light"] {
  color: var(--color-neutral-900);
}
.data-\\[highlighted\\]\\:bg-black\\/8[data-highlighted] {
  background-color: color-mix(in srgb, #000 8%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 8%, transparent);
  }
}
.data-\\[selected\\]\\:font-semibold[data-selected] {
  --tw-font-weight: var(--font-weight-semibold);
  font-weight: var(--font-weight-semibold);
}
.data-\\[side\\=bottom\\]\\:-translate-y-1\\/2[data-side="bottom"] {
  --tw-translate-y: calc(calc(1 / 2 * 100%) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.data-\\[side\\=bottom\\]\\:\\[transform\\:translateY\\(calc\\(var\\(--anchor-height\\)\\*-0\\.5\\)\\)\\][data-side="bottom"] {
  transform: translateY(calc(var(--anchor-height) * -0.5));
}
.data-\\[side\\=bottom\\]\\:\\[transform\\:translateY\\(calc\\(var\\(--anchor-height\\)\\*-1\\)\\)\\][data-side="bottom"] {
  transform: translateY(calc(var(--anchor-height) * -1));
}
.data-\\[side\\=top\\]\\:translate-y-1\\/2[data-side="top"] {
  --tw-translate-y: calc(1 / 2 * 100%);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.data-\\[side\\=top\\]\\:\\[transform\\:translateY\\(calc\\(var\\(--anchor-height\\)\\*0\\.5\\)\\)\\][data-side="top"] {
  transform: translateY(calc(var(--anchor-height) * 0.5));
}
.data-\\[side\\=top\\]\\:\\[transform\\:translateY\\(var\\(--anchor-height\\)\\)\\][data-side="top"] {
  transform: translateY(var(--anchor-height));
}
@media (prefers-reduced-motion: no-preference) {
  .motion-safe\\:text-neutral-400 {
    color: var(--color-neutral-400);
  }
}
@media (prefers-reduced-motion: reduce) {
  .motion-reduce\\:block {
    display: block;
  }
  .motion-reduce\\:hidden {
    display: none;
  }
  .motion-reduce\\:scale-100 {
    --tw-scale-x: 100%;
    --tw-scale-y: 100%;
    --tw-scale-z: 100%;
    scale: var(--tw-scale-x) var(--tw-scale-y);
  }
  .motion-reduce\\:blur-none {
    --tw-blur:  ;
    filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
  }
  .motion-reduce\\:transition-none {
    transition-property: none;
  }
}
@media (width >= 40rem) {
  .sm\\:text-sm {
    font-size: var(--text-sm);
    line-height: var(--tw-leading, var(--text-sm--line-height));
  }
  .sm\\:text-\\[13px\\] {
    font-size: 13px;
  }
}
@media (prefers-color-scheme: dark) {
  .dark\\:border-white\\/15 {
    border-color: color-mix(in srgb, #fff 15%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:border-white\\/15 {
      border-color: color-mix(in oklab, var(--color-white) 15%, transparent);
    }
  }
  .dark\\:border-white\\/45 {
    border-color: color-mix(in srgb, #fff 45%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:border-white\\/45 {
      border-color: color-mix(in oklab, var(--color-white) 45%, transparent);
    }
  }
  .dark\\:bg-\\[\\#282828\\]\\/\\(--glass-card-tint-dark\\) {
    background-color: #282828;
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-\\[\\#282828\\]\\/\\(--glass-card-tint-dark\\) {
      background-color: color-mix(in oklab, #282828 var(--glass-card-tint-dark), transparent);
    }
  }
  .dark\\:bg-\\[\\#FF5C6C29\\] {
    background-color: #FF5C6C29;
  }
  .dark\\:bg-neutral-900\\/70 {
    background-color: color-mix(in srgb, oklch(20.5% 0 none) 70%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-neutral-900\\/70 {
      background-color: color-mix(in oklab, var(--color-neutral-900) 70%, transparent);
    }
  }
  .dark\\:bg-white\\/10 {
    background-color: color-mix(in srgb, #fff 10%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-white\\/10 {
      background-color: color-mix(in oklab, var(--color-white) 10%, transparent);
    }
  }
  .dark\\:bg-white\\/\\[0\\.1\\] {
    background-color: color-mix(in srgb, #fff 10%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-white\\/\\[0\\.1\\] {
      background-color: color-mix(in oklab, var(--color-white) 10%, transparent);
    }
  }
  .dark\\:text-\\[\\#FFA3AC\\] {
    color: #FFA3AC;
  }
  .dark\\:text-neutral-300 {
    color: var(--color-neutral-300);
  }
  .dark\\:text-red-400 {
    color: var(--color-red-400);
  }
  .dark\\:text-white {
    color: var(--color-white);
  }
  .dark\\:data-\\[highlighted\\]\\:bg-white\\/12[data-highlighted] {
    background-color: color-mix(in srgb, #fff 12%, transparent);
    @supports (color: color-mix(in lab, red, red)) {
      background-color: color-mix(in oklab, var(--color-white) 12%, transparent);
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    .dark\\:motion-safe\\:text-neutral-500 {
      color: var(--color-neutral-500);
    }
  }
}
.\\[\\&_svg\\]\\:size-3\\.5 svg {
  width: calc(var(--spacing) * 3.5);
  height: calc(var(--spacing) * 3.5);
}
.\\[\\&_svg\\]\\:size-4 svg {
  width: calc(var(--spacing) * 4);
  height: calc(var(--spacing) * 4);
}
.\\[\\&_svg\\]\\:size-5 svg {
  width: calc(var(--spacing) * 5);
  height: calc(var(--spacing) * 5);
}
.\\[\\&_svg\\]\\:size-8 svg {
  width: calc(var(--spacing) * 8);
  height: calc(var(--spacing) * 8);
}
.\\[\\&_svg\\]\\:size-\\[18px\\] svg {
  width: 18px;
  height: 18px;
}
.\\[\\&_svg\\]\\:shrink-0 svg {
  flex-shrink: 0;
}
:where(.\\[\\:where\\(\\&\\)\\]\\:text-white) {
  color: var(--color-white);
}
[data-glass-moving] .\\[\\[data-glass-moving\\]_\\&\\]\\:opacity-0 {
  opacity: 0%;
}
[data-glass-traveling] .\\[\\[data-glass-traveling\\]_\\&\\]\\:text-\\[color\\:var\\(--glass-slide-ink\\)\\] {
  color: var(--glass-slide-ink);
}
[data-glass-traveling] .\\[\\[data-glass-traveling\\]_\\&\\]\\:\\[filter\\:drop-shadow\\(0_0_5px_rgb\\(255_255_255\\/0\\.35\\)\\)\\] {
  filter: drop-shadow(0 0 5px rgb(255 255 255/0.35));
}
@media (prefers-color-scheme: dark) {
  [data-glass-traveling] .dark\\:\\[\\[data-glass-traveling\\]_\\&\\]\\:text-white {
    color: var(--color-white);
  }
}
@property --tw-translate-x {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-translate-y {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-translate-z {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-scale-x {
  syntax: "*";
  inherits: false;
  initial-value: 1;
}
@property --tw-scale-y {
  syntax: "*";
  inherits: false;
  initial-value: 1;
}
@property --tw-scale-z {
  syntax: "*";
  inherits: false;
  initial-value: 1;
}
@property --tw-rotate-x {
  syntax: "*";
  inherits: false;
}
@property --tw-rotate-y {
  syntax: "*";
  inherits: false;
}
@property --tw-rotate-z {
  syntax: "*";
  inherits: false;
}
@property --tw-skew-x {
  syntax: "*";
  inherits: false;
}
@property --tw-skew-y {
  syntax: "*";
  inherits: false;
}
@property --tw-pan-x {
  syntax: "*";
  inherits: false;
}
@property --tw-pan-y {
  syntax: "*";
  inherits: false;
}
@property --tw-pinch-zoom {
  syntax: "*";
  inherits: false;
}
@property --tw-border-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@property --tw-leading {
  syntax: "*";
  inherits: false;
}
@property --tw-font-weight {
  syntax: "*";
  inherits: false;
}
@property --tw-tracking {
  syntax: "*";
  inherits: false;
}
@property --tw-ordinal {
  syntax: "*";
  inherits: false;
}
@property --tw-slashed-zero {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-figure {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-spacing {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-fraction {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-inset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-ring-inset {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-offset-width {
  syntax: "<length>";
  inherits: false;
  initial-value: 0px;
}
@property --tw-ring-offset-color {
  syntax: "*";
  inherits: false;
  initial-value: #fff;
}
@property --tw-ring-offset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-outline-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@property --tw-blur {
  syntax: "*";
  inherits: false;
}
@property --tw-brightness {
  syntax: "*";
  inherits: false;
}
@property --tw-contrast {
  syntax: "*";
  inherits: false;
}
@property --tw-grayscale {
  syntax: "*";
  inherits: false;
}
@property --tw-hue-rotate {
  syntax: "*";
  inherits: false;
}
@property --tw-invert {
  syntax: "*";
  inherits: false;
}
@property --tw-opacity {
  syntax: "*";
  inherits: false;
}
@property --tw-saturate {
  syntax: "*";
  inherits: false;
}
@property --tw-sepia {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-drop-shadow-size {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-blur {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-brightness {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-contrast {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-grayscale {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-hue-rotate {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-invert {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-opacity {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-saturate {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-sepia {
  syntax: "*";
  inherits: false;
}
@property --tw-duration {
  syntax: "*";
  inherits: false;
}
@property --tw-ease {
  syntax: "*";
  inherits: false;
}
@layer properties {
  @supports ((-webkit-hyphens: none) and (not (margin-trim: block))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b)))) {
    *, ::before, ::after, ::backdrop {
      --tw-translate-x: 0;
      --tw-translate-y: 0;
      --tw-translate-z: 0;
      --tw-scale-x: 1;
      --tw-scale-y: 1;
      --tw-scale-z: 1;
      --tw-rotate-x: initial;
      --tw-rotate-y: initial;
      --tw-rotate-z: initial;
      --tw-skew-x: initial;
      --tw-skew-y: initial;
      --tw-pan-x: initial;
      --tw-pan-y: initial;
      --tw-pinch-zoom: initial;
      --tw-border-style: solid;
      --tw-leading: initial;
      --tw-font-weight: initial;
      --tw-tracking: initial;
      --tw-ordinal: initial;
      --tw-slashed-zero: initial;
      --tw-numeric-figure: initial;
      --tw-numeric-spacing: initial;
      --tw-numeric-fraction: initial;
      --tw-shadow: 0 0 #0000;
      --tw-shadow-color: initial;
      --tw-shadow-alpha: 100%;
      --tw-inset-shadow: 0 0 #0000;
      --tw-inset-shadow-color: initial;
      --tw-inset-shadow-alpha: 100%;
      --tw-ring-color: initial;
      --tw-ring-shadow: 0 0 #0000;
      --tw-inset-ring-color: initial;
      --tw-inset-ring-shadow: 0 0 #0000;
      --tw-ring-inset: initial;
      --tw-ring-offset-width: 0px;
      --tw-ring-offset-color: #fff;
      --tw-ring-offset-shadow: 0 0 #0000;
      --tw-outline-style: solid;
      --tw-blur: initial;
      --tw-brightness: initial;
      --tw-contrast: initial;
      --tw-grayscale: initial;
      --tw-hue-rotate: initial;
      --tw-invert: initial;
      --tw-opacity: initial;
      --tw-saturate: initial;
      --tw-sepia: initial;
      --tw-drop-shadow: initial;
      --tw-drop-shadow-color: initial;
      --tw-drop-shadow-alpha: 100%;
      --tw-drop-shadow-size: initial;
      --tw-backdrop-blur: initial;
      --tw-backdrop-brightness: initial;
      --tw-backdrop-contrast: initial;
      --tw-backdrop-grayscale: initial;
      --tw-backdrop-hue-rotate: initial;
      --tw-backdrop-invert: initial;
      --tw-backdrop-opacity: initial;
      --tw-backdrop-saturate: initial;
      --tw-backdrop-sepia: initial;
      --tw-duration: initial;
      --tw-ease: initial;
    }
  }
}
`;var Bl=`.dsw-mc-toggle-wrap { display: inline-flex; align-items: center; }
.dsw-mc-badge {
	min-width: 15px; height: 15px; padding: 0 4px; border-radius: 8px; background: #d9a441; color: #1b1300;
	font-size: 10px; line-height: 15px; text-align: center; font-weight: 700;
}
.dsw-mc-spinner { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid color-mix(in srgb, currentColor 30%, transparent); border-top-color: currentColor; animation: dsw-mc-spin 720ms linear infinite; flex: none; }
@keyframes dsw-mc-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .dsw-mc-spinner { animation-duration: 2s; } }

/* Let DSH supply the text and surface colours. Secondary shades mix with
   the host foreground so a custom DSH theme still has legible controls. */
.mc-root, .mc-root *, .mc-root *::before, .mc-root *::after,
.dsw-mc-toggle-wrap, .dsw-mc-toggle-wrap * { box-sizing: border-box; }
.mc-root {
	--ink: var(--dsw-alias-label-primary, #192334);
	--muted: color-mix(in srgb, var(--ink) 66%, transparent);
	--line: color-mix(in srgb, var(--ink) 11%, transparent);
	--edge: color-mix(in srgb, var(--ink) 18%, transparent);
	--tint: color-mix(in srgb, var(--ink) 3.6%, transparent);
	--hover: color-mix(in srgb, var(--ink) 6%, transparent);
	--paper: var(--dsw-alias-bg-l1, #fff);
	--accent: #255bd6;
	--primary: #255de8;
	--success: #117756;
	--danger: #bf3648;
	--warn: #966000;
	--wash: color-mix(in srgb, var(--accent) 8%, transparent);
	--mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
	--pad: clamp(12px, 4cqi, 22px);
	color: var(--ink); font-size: 13px; line-height: 1.55; container: muse / inline-size;
	min-width: 0; height: 100%; overflow: hidden; overflow-wrap: anywhere; isolation: isolate;
}
/* DSH sets color-scheme on the document, including manual overrides. */
@supports (color: light-dark(black, white)) {
	.mc-root {
		--accent: light-dark(#255bd6, #8ab8ff);
		--success: light-dark(#117756, #6bd8b2);
		--danger: light-dark(#ba3245, #ff939c);
		--warn: light-dark(#926000, #f5c16e);
		--paper: light-dark(#fff, #22252a);
	}

}
.mc-root [hidden] { display: none !important; }
.mc-root svg { flex: none; display: block; }
.mc-root h2, .mc-root p, .mc-root pre { margin: 0; }
.mc-root h2 { font-size: 19px; font-weight: 640; letter-spacing: -.02em; color: var(--ink); }
.mc-root .mc-btn {
	font: inherit; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
	min-height: 32px; padding: 5px 9px; max-width: 100%; min-width: 0;
	background: none; border: 1px solid transparent; color: inherit; border-radius: 8px; cursor: pointer;
	line-height: 1.4; transition: background-color .14s, color .14s, border-color .14s;
}
.mc-root .mc-btn:enabled:hover { background-color: var(--hover); color: var(--ink); }
.mc-root .mc-btn:disabled, .mc-root .mc-input:disabled { opacity: .55; cursor: not-allowed; }
.mc-root .mc-btn:focus-visible, .mc-root summary:focus-visible, .mc-input:focus-visible {
	outline: 2px solid var(--accent); outline-offset: 1px;
}
.mc-root .mc-primary, .mc-root .mc-primary:enabled:hover { color: #fff; background: var(--primary); font-weight: 550; }
.mc-root .mc-primary:enabled:hover { background: #184cca; }
.mc-root .mc-stop, .mc-root .mc-stop:enabled:hover { color: var(--danger); background: color-mix(in srgb, var(--danger) 9%, transparent); }
.mc-chat, .mc-settings {
	display: flex; flex-direction: column; height: 100%; min-height: 0;
	overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain;
}
.mc-head, .mc-context, .mc-foot, .mc-toolbar, .mc-who, .mc-actions, .mc-live { display: flex; align-items: center; gap: 8px; }
.mc-head { padding: 12px var(--pad) 8px; flex: none; }
.mc-mark {
	display: inline-flex; flex: none; width: 26px; height: 26px; padding: 1px; border-radius: 8px;
	background: linear-gradient(130deg, #6b58ed 2%, #3968ed 42%, #10b5bf 100%);
}
.mc-head strong { font-size: 15px; font-weight: 670; letter-spacing: -.025em; white-space: nowrap; }
.mc-root .mc-settings-btn { margin-left: auto; margin-right: -7px; font-size: 12px; color: var(--muted); }
.mc-status { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; white-space: nowrap; color: var(--muted); }
.mc-status::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.mc-status[data-status="idle"] { color: var(--success); }
.mc-status[data-status="running"], .mc-status[data-status="starting"] { color: var(--accent); }
.mc-status[data-status="error"] { color: var(--danger); }

/* One disclosure takes the whole budget row, including the progress track. */
.mc-budget {
	--meter: var(--accent); flex: none; margin: 0 var(--pad); font-size: 12px; font-variant-numeric: tabular-nums;
	border-bottom: 1px solid var(--line); padding-bottom: 8px;
}
.mc-budget[data-tone="danger"] { --meter: var(--danger); }
.mc-budget[data-tone="warn"] { --meter: var(--warn); }
.mc-root .mc-budget-head {
	display: flex; align-items: center; gap: 8px; text-align: left; font-weight: 500;
	width: 100%; padding: 4px 0; color: var(--muted); min-height: 30px;
}
.mc-root .mc-budget-head:enabled:hover { background: none; color: var(--accent); }
.mc-budget-head > svg:first-child { color: var(--meter); }
.mc-budget-title { color: var(--ink); }
.mc-budget:not([data-tone="ok"]) .mc-budget-title, .mc-budget .mc-warn-body { color: var(--meter); }
.mc-budget-track { flex: 1; height: 4px; background: var(--line); border-radius: 4px; overflow: hidden; }
.mc-budget-fill { display: block; height: 100%; background: var(--meter); border-radius: inherit; transition: width .25s; }
.mc-budget-remain { margin-left: auto; }
.mc-budget[data-open="true"] .mc-budget-head > svg:last-child,
.mc-fold[data-open="true"] .mc-fold-head > svg:last-child { transform: rotate(180deg); }
.mc-budget .mc-fold-body { padding: 8px 0; }
.mc-budget-sub, .mc-budget-hint, .mc-budget-actions, .mc-presets, .mc-cap-row {
	display: flex; align-items: center; flex-wrap: wrap; gap: 8px; color: var(--muted);
}
.mc-budget-sub { justify-content: space-between; }
.mc-budget-sub strong { color: var(--ink); }
.mc-budget-hint { justify-content: space-between; }
.mc-budget-hint .mc-btn { color: var(--accent); background: var(--wash); }
.mc-presets .mc-btn { flex: 1 0 auto; padding-inline: 8px; }
.mc-budget-actions > [role="slider"] { flex: 1 1 200px; min-width: 0; }
.mc-range { flex: 1; min-width: 72px; accent-color: var(--primary); cursor: pointer; }
.mc-cap-input { flex: 0 1 108px; }

/* The transcript scrolls independently. Tool output stays bounded. */
.mc-history { flex: 1 1 0; position: relative; container: history / size; min-height: 100px; min-width: 0; }
.mc-scroll {
	display: flex; flex-direction: column; gap: 20px; height: 100%; min-height: 0;
	overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 20px var(--pad);
}
.mc-scroll > * { flex: none; min-width: 0; }
.mc-empty, .mc-off { margin: auto; text-align: center; width: min(100%, 336px); }
.mc-root .mc-wave { width: 100%; height: auto; margin: 0 auto 8px; }
.mc-empty p { margin-top: 6px; color: var(--muted); font-size: 12.5px; }
.mc-suggestions { display: grid; gap: 8px; margin: 22px auto 12px; max-width: 280px; }
.mc-suggestions .mc-btn { gap: 12px; min-height: 42px; padding: 10px 14px; border: 1px solid var(--line); border-radius: 10px; }
.mc-suggestions .mc-btn:enabled:hover { border-color: color-mix(in srgb, var(--accent) 38%, transparent); background: var(--wash); }
.mc-suggestions svg:first-child { color: var(--accent); }
.mc-suggestions svg:last-child { margin-left: auto; color: var(--muted); }
.mc-off { display: grid; justify-items: center; gap: 14px; padding: 20px; }
.mc-item { font-size: 14px; line-height: 1.75; }
.mc-user { align-self: flex-end; max-width: 91%; }
.mc-bubble { white-space: pre-wrap; overflow-wrap: anywhere; }
.mc-user .mc-bubble { background: var(--wash); border-radius: 14px 14px 4px 14px; padding: 9px 14px; }
.mc-who { font-size: 13px; font-weight: 620; margin-bottom: 7px; }
.mc-who .mc-mark { width: 20px; height: 20px; border-radius: 6px; }
.mc-root .mc-copy { margin-left: auto; font-size: 11.5px; padding: 4px; min-height: 26px; color: var(--muted); }
.mc-copy span:empty { display: none; }
.mc-bubble code, .mc-tool pre, .mc-probe-out, .mc-probe-err { font-family: var(--mono); font-size: .91em; }
.mc-bubble span code { padding: .12em .3em; border-radius: 4px; background: var(--hover); }
.mc-code, .mc-tool { background: var(--tint); border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }
.mc-code { white-space: normal; margin-block: 12px; }
.mc-code > div { display: flex; align-items: center; padding: 3px 10px 3px 14px; font: 12px var(--mono); color: var(--muted); border-bottom: 1px solid var(--line); }
.mc-code pre { tab-size: 4; padding: 12px 14px; overflow: auto; white-space: pre; font: inherit; max-height: 360px; }
.mc-tool { padding: 10px 12px; font-size: 12px; color: var(--muted); }
.mc-tool summary { cursor: pointer; }
.mc-tool pre, .mc-probe-out, .mc-probe-err { margin-top: 8px; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 220px; overflow: auto; }
.mc-tool > div { display: flex; align-items: center; gap: 6px; }
.mc-live { color: var(--accent); font-size: 12px; }
.mc-root .mc-jump {
	position: absolute; left: 50%; transform: translateX(-50%); bottom: 8px;
	font-size: 12px; color: var(--accent); background: var(--paper); border-color: var(--line);
	border-radius: 24px; box-shadow: 0 3px 10px #14264c12;
}

/* Composer and context shortcuts */
.mc-compose { flex: none; padding: 0 var(--pad) 10px; }
.mc-context, .mc-foot { flex-wrap: wrap; color: var(--muted); font-size: 12px; }
.mc-context { justify-content: space-between; margin: 0 -6px 4px; }
.mc-context .mc-btn { padding: 4px 6px; }
.mc-context > :first-child { flex: 0 1 auto; max-width: 60%; }
.mc-context span, .mc-model span, .mc-fold-summary { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.mc-editor {
	border: 1px solid var(--edge); padding: 12px 10px 10px; border-radius: 15px;
	box-shadow: 0 2px 8px rgba(20,38,76,.045);
}
.mc-editor:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--wash); }
.mc-editor textarea {
	display: block; resize: none; font: inherit; font-size: 14px; line-height: 1.6;
	min-height: 54px; max-height: 160px; field-sizing: content; width: 100%;
	padding: 0 4px; margin: 0; color: var(--ink); background: none; border: 0; outline: none;
}
.mc-editor textarea::placeholder, .mc-input::placeholder { color: var(--muted); }
.mc-toolbar { justify-content: space-between; margin-top: 6px; }
.mc-toolbar .mc-btn { font-size: 12px; }
.mc-root .mc-model { padding: 4px; color: var(--muted); text-align: left; }
.mc-actions { flex: none; gap: 4px; margin-left: auto; }
.mc-toolbar .mc-send { flex: none; border-radius: 9px; min-height: 32px; white-space: nowrap; padding: 6px 10px; }
.mc-foot { margin: 8px 2px 0; font-size: 11px; }
.mc-foot > :last-child { margin-left: auto; }

/* Settings and pending requests */
.mc-settings .mc-head { padding-block: 12px; border-bottom: 1px solid var(--line); }
.mc-settings .mc-back { margin-left: -8px; }
.mc-settings .mc-settings-btn { color: var(--accent); font-size: 13px; }
.mc-mode { padding: 0 var(--pad) 24px; overflow-y: auto; min-height: 0; }
.mc-section-title { margin: 20px 0 8px; color: var(--muted); font-size: 12px; font-weight: 560; }
.mc-mode-inner { border: 1px solid var(--line); border-radius: 12px; }
.mc-fold + .mc-fold { border-top: 1px solid var(--line); }
.mc-fold .mc-fold-head { width: 100%; gap: 10px; padding: 14px 12px; border: 0; text-align: left; }
.mc-fold-head > svg { color: var(--muted); }
.mc-fold-title { flex: none; font-size: 13px; font-weight: 550; }
.mc-fold-summary { color: var(--muted); font-size: 12px; margin-left: auto; }
.mc-fold[data-open="true"] .mc-fold-head > svg, .mc-fold[data-open="true"] .mc-fold-title { color: var(--accent); }
.mc-fold-body { display: flex; flex-direction: column; gap: 10px; }
.mc-fold > .mc-fold-body { padding: 0 12px 14px; }
.mc-opt-row, .mc-custom-row, .mc-card-actions, .mc-warn-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.mc-fold-body .mc-btn:not(.mc-primary, .mc-stop) { border-color: var(--line); }
.mc-opt-row .mc-btn, .mc-custom-row .mc-btn { font-size: 12px; }
.mc-fold-body .mc-btn[aria-pressed="true"] {
	background: var(--wash); border-color: color-mix(in srgb, var(--accent) 36%, transparent);
	color: var(--accent); font-weight: 550;
}
.mc-models { display: grid; grid-template-columns: minmax(0, 1fr); }
.mc-models .mc-btn { text-align: left; justify-content: flex-start; flex-wrap: wrap; min-height: 36px; }
.mc-price { margin-left: auto; font-variant-numeric: tabular-nums; font-size: 11.5px; color: var(--muted); }
.mc-models .mc-btn[aria-pressed="true"] .mc-price { color: inherit; }
.mc-custom-row .mc-input { flex: 1 1 120px; }
.mc-input {
	min-height: 34px; width: 100%; min-width: 0; border: 1px solid var(--edge); border-radius: 8px;
	background: var(--tint); color: inherit; font: inherit; padding: 6px 10px;
}
.mc-hint, .mc-mode-hint { color: var(--muted); font-size: 12px; }
.mc-reserve { margin-top: 10px; }
.mc-error, .mc-probe-err { color: var(--danger); white-space: pre-wrap; max-height: 140px; overflow: auto; margin: 6px 0; }
.mc-attention, .mc-warn { margin: 12px var(--pad) 0; max-height: 44%; flex: none; overflow: auto; }
.mc-card, .mc-warn { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--edge); padding: 12px; border-radius: 10px; }
.mc-card + .mc-card { margin-top: 8px; }
.mc-card .mc-card { border: 0; padding: 4px 0; margin: 0; }
.mc-card-title, .mc-warn-title { font-weight: 600; }
.mc-card-body, .mc-warn-body { white-space: pre-wrap; }
.mc-warn { color: var(--warn); background: color-mix(in srgb, var(--warn) 6%, transparent); font-size: 12px; }
.mc-warn[data-tone="danger"] { color: var(--danger); }
.mc-warn > *, .mc-warn [role="slider"] { flex-shrink: 0; }
.mc-card, .mc-warn, .mc-budget { min-width: 0; }
.mc-card .box-content { box-sizing: content-box; }
@container history (max-height: 345px) {
	.mc-root .mc-wave { display: none; }
	.mc-suggestions { margin: 12px auto 0; }
}
@container history (max-height: 255px) {
	.mc-empty h2, .mc-empty p { display: none; }
	.mc-suggestions .mc-btn { min-height: 34px; padding: 6px 12px; }
	.mc-suggestions { margin: 0 auto; }
}
@container muse (max-width: 350px) {
	.mc-head { gap: 6px; }
	.mc-head .mc-settings-btn > span, .mc-budget-track { display: none; }
	.mc-root .mc-budget-head { flex-wrap: wrap; font-size: 11.5px; gap: 5px; }
	.mc-toolbar:has(.mc-stop) { flex-wrap: wrap; }
	.mc-context > :first-child { max-width: 50%; }
	.mc-fold .mc-fold-head { gap: 6px; padding-inline: 9px; }
	.mc-fold > .mc-fold-body { padding-inline: 9px; }
}
@container muse (max-width: 270px) {
	.mc-head { flex-wrap: wrap; padding-block: 8px; }
	.mc-head strong { font-size: 14px; }
	.mc-budget-head > svg:first-child, .mc-context .mc-btn:nth-child(2) svg { display: none; }
	.mc-root .mc-budget-head { font-size: 11px; }
	.mc-fold .mc-fold-title { font-size: 12px; }
	.mc-fold-head > svg:first-child { display: none; }
	.mc-status { font-size: 11px; }

	.mc-foot { font-size: 10.5px; }
	.mc-code pre { font-size: 12px; white-space: pre-wrap; overflow-wrap: anywhere; }
}
@media (prefers-reduced-motion: reduce) {
	.mc-root *, .dsw-mc-spinner { animation: none !important; transition: none !important; }
}
`;var zl=`.mh-money,
.mh-budget {
  --mh-ink: light-dark(#122a3c, #edf7ff);
  --mh-paper: light-dark(#fff, #142332);
  --mh-muted: light-dark(#516669, #b6c9c8);
  --mh-edge: color-mix(in srgb, var(--mh-ink) 14%, transparent);
  --mh-accent: light-dark(#0369a1, #7dd3fc);
  --mh-soft: color-mix(in srgb, var(--mh-accent) 9%, transparent);
  --mh-alert: light-dark(#aa3032, #ffac99);
  color: var(--mh-ink);
  font: inherit;
  font-variant-numeric: tabular-nums;
}
.dsw-mc-toggle-wrap .mh-money {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 5px;
  white-space: nowrap;
  margin-inline-start: 6px;
  min-height: 30px;
  padding: 3px 10px;
  border: 1px solid color-mix(in srgb, var(--mh-accent) 18%, transparent);
  background: var(--mh-soft);
  border-radius: 20px;
  font-weight: 550;
  color: var(--mh-accent);
  cursor: pointer;
  font-size: 12px;
}
.mh-money[data-locked='true'] {
  --mh-accent: var(--mh-alert);
}
.mh-money:hover,
.mh-budget button:hover {
  filter: brightness(0.94);
}
.mh-budget:not([open]) {
  display: none;
}
.mh-budget[open] {
  position: fixed;
  inset: 0;
  margin: auto;
  padding: 0;
  border: 1px solid var(--mh-edge);
  border-radius: 22px;
  width: min(442px, calc(100vw - 24px));
  height: fit-content;
  max-height: calc(100dvh - 32px);
  overflow: auto;
  background: var(--mh-paper);
  box-shadow: 0 20px 80px #0a2e3226;
  white-space: normal;
  font:
    400 13px/1.55 -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
  text-align: start;
  cursor: default;
}
.mh-budget::backdrop {
  background: rgb(7 21 31 / 0.32);
  backdrop-filter: blur(6px);
}
.mh-budget .mh-inner {
  padding: 20px 24px;
  display: grid;
  gap: 15px;
  min-width: 0;
}
.mh-budget header,
.mh-budget .mh-actions,
.mh-budget .mh-split,
.mh-budget .mh-row,
.mh-budget .mh-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.mh-budget h2,
.mh-budget p {
  padding: 0;
  margin: 0;
}
.mh-budget h2 {
  line-height: 1.4;
  font-size: 19px;
  font-weight: 650;
}
.mh-budget p,
.mh-budget summary {
  color: var(--mh-muted);
  font-size: 12px;
  line-height: 1.6;
}
.mh-budget p.mh-note,
.mh-budget .mh-danger {
  color: var(--mh-alert);
}
.mh-budget button {
  background: transparent;
  padding: 5px 9px;
  min-height: 32px;
  color: inherit;
  border: 1px solid transparent;
  border-radius: 8px;
  font-size: 13px;
  font-family: inherit;
  white-space: nowrap;
  cursor: pointer;
}
.mh-budget button:focus-visible,
.mh-money:focus-visible,
.mh-budget input:focus-visible {
  outline: 2px solid var(--mh-accent);
  outline-offset: 2px;
}
.mh-budget button:disabled {
  cursor: default;
  opacity: 0.55;
}
.mh-budget header button {
  padding: 0;
  width: 32px;
  background: var(--mh-soft);
  font-size: 21px;
  line-height: 1;
  color: var(--mh-muted);
  border-radius: 50%;
}
.mh-budget .mh-balance {
  padding: 14px 16px;
  background: var(--mh-soft);
  border-radius: 14px;
  color: var(--mh-muted);
  font-size: 12px;
}
.mh-budget .mh-total {
  justify-content: flex-start;
  align-items: baseline;
  flex-wrap: wrap;
  overflow-wrap: anywhere;
}
.mh-budget .mh-total strong {
  font-size: 26px;
  font-weight: 600;
  color: var(--mh-ink);
  letter-spacing: -0.035em;
}
.mh-budget .mh-track {
  height: 5px;
  overflow: hidden;
  background: var(--mh-edge);
  border-radius: 6px;
  display: flex;
  margin: 10px 0;
}
.mh-budget .mh-track i {
  background: var(--mh-accent);
}
.mh-budget .mh-track b {
  background: #d69c4d;
}
.mh-budget label {
  display: block;
  font-weight: 550;
}
.mh-budget .mh-row {
  position: relative;
  margin-top: 7px;
}
.mh-budget .mh-dollar {
  position: absolute;
  left: 12px;
  color: var(--mh-muted);
}
.mh-budget input {
  flex: 1;
  width: 0;
  border: 1px solid var(--mh-edge);
  background: var(--mh-paper);
  color: inherit;
  border-radius: 9px;
  height: 38px;
  padding: 5px 10px 5px 26px;
  font: inherit;
  font-variant-numeric: tabular-nums;
  font-size: 16px;
}
.mh-budget .mh-primary {
  background: var(--mh-accent);
  color: var(--mh-paper);
  height: 38px;
  padding: 6px 15px;
  border-radius: 9px;
}
.mh-budget .mh-presets {
  margin-top: 9px;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 6px;
}
.mh-budget .mh-presets button {
  border-color: var(--mh-edge);
  padding-inline: 2px;
}
.mh-budget .mh-presets button[aria-pressed='true'] {
  background: var(--mh-soft);
  border-color: var(--mh-accent);
  color: var(--mh-accent);
}
.mh-budget button:not(.mh-primary):hover {
  background: var(--mh-soft);
}
.mh-budget .mh-actions {
  border-top: 1px solid var(--mh-edge);
  padding-top: 10px;
  color: var(--mh-muted);
}
.mh-budget details {
  min-width: 0;
  max-height: 140px;
  overflow: auto;
}
.mh-budget summary {
  cursor: pointer;
  color: var(--mh-accent);
}
.mh-budget .mh-split {
  font-size: 12px;
  flex-wrap: wrap;
  overflow-wrap: anywhere;
}
.mh-budget details .mh-split {
  padding: 5px 0;
}
@media (max-width: 640px) {
  .dsw-mc-toggle-wrap .mh-money {
    padding: 4px 6px;
    min-width: 30px;
  }
  .mh-money span {
    display: none;
  }
}
@media (max-width: 420px) {
  .mh-budget .mh-inner {
    padding: 16px;
    gap: 12px;
  }
  .mh-budget .mh-presets {
    grid-template-columns: repeat(3, 1fr);
  }
}
`;var fr=require("react");var Ee=require("react/jsx-runtime"),Dl={zh:{title:"\u82B1\u8D39\u4E0A\u9650",label:"\u7BA1\u7406\u82B1\u8D39\u4E0A\u9650",used:"\u7D2F\u8BA1\u4F30\u7B97",held:"\u5DF2\u9884\u7559",left:"\u53EF\u7528\u4F59\u989D",limit:"\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",save:"\u4FDD\u5B58\u4E0A\u9650",done:"\u5DF2\u4FDD\u5B58",saving:"\u4FDD\u5B58\u4E2D\u2026",close:"\u5173\u95ED",scope:"\u4E3B\u5BF9\u8BDD\u3001\u5B50\u4EFB\u52A1\u3001\u540E\u53F0\u8BF7\u6C42\u548C Muse Code \u4FA7\u680F\u5171\u7528\u6B64\u8BBE\u5907\u4E0A\u7684\u9884\u7B97\u30020 \u7F8E\u5143\u53EF\u6682\u505C\u65B0\u8C03\u7528\u3002",detail:"\u6309\u6A21\u578B\u67E5\u770B",count:"\u6B21",reset:"\u91CD\u7F6E\u8BB0\u5F55",uncap:"\u5173\u95ED\u4E0A\u9650",noCap:"\u65E0\u4E0A\u9650",paused:"\u5DF2\u6682\u505C",disabled:"\u5173\u95ED\u4E0A\u9650\u540E\uFF0C\u8C03\u7528\u53EF\u80FD\u4EA7\u751F\u4E0D\u53D7\u9650\u5236\u7684\u8D39\u7528\u3002\u786E\u5B9A\u7EE7\u7EED\u5417\uFF1F",remove:"\u6E05\u7A7A\u672C\u673A\u4F30\u7B97\u548C\u5F85\u6838\u5B9E\u91D1\u989D\uFF1F\u5DF2\u4EA7\u751F\u7684\u670D\u52A1\u5546\u8D26\u5355\u4E0D\u4F1A\u6539\u53D8\u3002",cancel:"\u53D6\u6D88",confirm:"\u786E\u8BA4",invalid:"\u8BF7\u8F93\u5165 0 \u81F3 1,000,000 \u4E4B\u95F4\u7684\u91D1\u989D\uFF0C\u6700\u591A\u4E24\u4F4D\u5C0F\u6570\u3002",read:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8D26\u672C\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",uncertain:"\u6709\u8BF7\u6C42\u672A\u6536\u5230\u7528\u91CF\uFF0C\u6682\u6309\u9884\u7559\u989D\u8BA1\u5165",unknown:"\u6B21\u8BF7\u6C42\u7F3A\u5C11\u8BA1\u4EF7\u4FE1\u606F",fine:"\u5DF2\u53D1\u51FA\u7684\u8BF7\u6C42\u4ECD\u53EF\u80FD\u8BA1\u8D39\uFF0C\u4EE5\u670D\u52A1\u5546\u8D26\u5355\u4E3A\u51C6\u3002",guard:"\u8BF7\u6C42\u524D\u5148\u9884\u7559\u6700\u9AD8\u4F30\u7B97\u8D39\u7528\uFF0C\u4F59\u989D\u4E0D\u8DB3\u65F6\u6682\u505C\u65B0\u8BF7\u6C42\u3002"},en:{title:"Spending limit",label:"Manage spending limit",used:"Estimated spend",held:"Reserved",left:"Available",limit:"Limit in USD",save:"Save limit",done:"Saved",saving:"Saving\u2026",close:"Close",scope:"Chats, subagents, background requests and the Muse Code panel share this local budget. Set $0 to pause new calls.",detail:"By model",count:"calls",reset:"Reset totals",uncap:"Remove limit",noCap:"No limit",paused:"Paused",disabled:"Removing the limit allows unrestricted charges. Continue?",remove:"Clear local estimates and uncertain charges? This will not change your provider bill.",cancel:"Cancel",confirm:"Confirm",invalid:"Use a number between 0 and 1,000,000 with up to two decimal places.",read:"Could not read the ledger. Try again.",uncertain:"Usage missing. Reserved amount included",unknown:"unpriced requests",fine:"In-flight requests may still incur charges. Your provider determines the final bill.",guard:"Each request reserves its maximum estimated cost. Calls pause when the remaining balance cannot cover this amount."}};function vr(e,t=!1){let n=t?6:2;return e>0&&e<10**-n?"<$"+(10**-n).toFixed(n):"$"+e.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:n})}function Il({value:e}){let t=(0,fr.useRef)(null),[n,r]=(0,fr.useState)(""),[a,o]=(0,fr.useState)(""),[s,i]=(0,fr.useState)(null),[l,c]=(0,fr.useState)(!1),[f,h]=(0,fr.useState)(!1),g=(document.documentElement.lang||navigator.language||"en").toLowerCase().startsWith("zh")?Dl.zh:Dl.en,{capUsd:y,spentUsd:E,heldUsd:N,remainingUsd:w}=e,p=O=>String(O.capUsd??10),b=y===null?g.noCap:y===0?g.paused:vr(y),k=O=>{r(O),o(""),h(!1),i(null)},x=async()=>{k(p(e)),t.current?.showModal();try{let O=await La(Gt+"/budget");if(!O?.budget)throw new Error;Et.patch({budget:O.budget})}catch{o(g.read)}},U=async O=>{if(l)return;let me=Number(n);if(O==="set-cap"&&(!/^\d+(?:\.\d{1,2})?$/.test(n.trim())||me>1e6)){o(g.invalid);return}c(!0),o("");try{let ie=await Qt(Gt+"/budget",O==="set-cap"?{action:O,capUsd:me}:{action:O,confirm:!0});Et.patch({budget:ie.budget}),k(p(ie.budget)),h(!0)}catch(ie){o(ie instanceof Error?ie.message:g.read)}finally{c(!1)}},J=y===null||y===0?0:Math.min(100,E*100/y),L=y===null||y===0?0:Math.min(100-J,N*100/y);return(0,Ee.jsxs)(Ee.Fragment,{children:[(0,Ee.jsxs)("button",{className:"mh-money",type:"button","data-muse-budget":!0,"data-locked":e.locked,"aria-label":g.label,title:g.label+" \xB7 "+vr(E,!0)+" / "+b,onClick:()=>void x(),children:[(0,Ee.jsx)(Bt,{name:"budget",size:15}),(0,Ee.jsx)("span",{children:b})]}),(0,Ee.jsx)("dialog",{ref:t,className:"mh-budget","aria-label":g.title,onCancel:()=>i(null),onClick:O=>{O.target===t.current&&t.current.close()},children:(0,Ee.jsxs)("section",{className:"mh-inner",children:[(0,Ee.jsxs)("header",{children:[(0,Ee.jsx)("h2",{children:g.title}),(0,Ee.jsx)("button",{type:"button","aria-label":g.close,onClick:()=>t.current?.close(),children:"\xD7"})]}),(0,Ee.jsxs)("div",{className:"mh-balance",children:[(0,Ee.jsx)("div",{children:g.used}),(0,Ee.jsxs)("div",{className:"mh-total",children:[(0,Ee.jsx)("strong",{children:vr(E,!0)}),(0,Ee.jsxs)("span",{children:["/ ",b]})]}),(0,Ee.jsxs)("div",{className:"mh-track",children:[(0,Ee.jsx)("i",{style:{width:J+"%"}}),(0,Ee.jsx)("b",{style:{width:L+"%"}})]}),(0,Ee.jsxs)("div",{className:"mh-split",children:[(0,Ee.jsxs)("span",{children:[g.held," ",vr(N,!0)]}),(0,Ee.jsxs)("span",{children:[g.left," ",w===null?"\u221E":vr(w,!0)]})]})]}),e.uncertainUsd>0?(0,Ee.jsxs)("p",{className:"mh-note",children:[g.uncertain," ",vr(e.uncertainUsd,!0)]}):null,e.unpriced>0?(0,Ee.jsxs)("p",{className:"mh-note",children:[e.unpriced," ",g.unknown]}):null,(0,Ee.jsxs)("form",{onSubmit:O=>{O.preventDefault(),U("set-cap")},children:[(0,Ee.jsxs)("label",{children:[g.limit,(0,Ee.jsxs)("div",{className:"mh-row",children:[(0,Ee.jsx)("span",{className:"mh-dollar",children:"$"}),(0,Ee.jsx)("input",{value:n,onChange:O=>k(O.target.value),inputMode:"decimal","aria-label":g.limit,disabled:l,onFocus:O=>O.currentTarget.select()}),(0,Ee.jsx)("button",{type:"submit",className:"mh-primary",disabled:l,children:l?g.saving:f?g.done:g.save})]})]}),(0,Ee.jsx)("div",{className:"mh-presets",children:[1,5,10,25,50,100].map(O=>(0,Ee.jsx)("button",{type:"button","aria-pressed":n===String(O),onClick:()=>k(String(O)),children:"$"+O},O))})]}),a&&(0,Ee.jsx)("p",{className:"mh-note",role:"alert",children:a}),(0,Ee.jsx)("p",{children:g.scope}),e.calls>0&&(0,Ee.jsxs)("details",{children:[(0,Ee.jsxs)("summary",{children:[g.detail," \xB7 ",e.calls," ",g.count]}),e.breakdown.map(O=>(0,Ee.jsxs)("div",{className:"mh-split",children:[(0,Ee.jsxs)("span",{children:[O.label," \xD7 ",O.calls]}),(0,Ee.jsx)("span",{children:vr(O.spentUsd,!0)})]},O.label))]}),(0,Ee.jsxs)("p",{children:[g.guard," ",g.fine]}),s?(0,Ee.jsxs)("div",{role:"alert",children:[(0,Ee.jsx)("p",{children:s==="reset"?g.remove:g.disabled}),(0,Ee.jsxs)("div",{className:"mh-actions",children:[(0,Ee.jsx)("button",{type:"button",onClick:()=>i(null),children:g.cancel}),(0,Ee.jsx)("button",{type:"button",className:"mh-danger",disabled:l,onClick:()=>void U(s),children:g.confirm})]})]}):(0,Ee.jsxs)("footer",{className:"mh-actions",children:[(0,Ee.jsx)("button",{type:"button",disabled:l||e.active>0,onClick:()=>i("reset"),children:g.reset}),y!==null&&(0,Ee.jsx)("button",{type:"button",disabled:l,onClick:()=>i("uncapped"),children:g.uncap})]})]})})]})}var Gn=require("react/jsx-runtime"),_l="conversation.input.left",hf="dsh-muse-code-toggle",Ol="muse-code",$l="muse-code",Gl="dsh-muse-code/panel.css";function mf(){return(0,Gn.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,Gn.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,Gn.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function Ul(e){let t=cr(),[n,r]=(0,wr.useState)(!1),[a,o]=(0,wr.useState)(""),s=t.enabled===!0,i=t.approvals.length+t.questions.length,l=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,c=e?.sessionId;(0,wr.useEffect)(()=>{Et.openPanel=()=>ta(),Et.closePanel=()=>Wl(),t.enabled&&ta()},[]);let f=(0,wr.useCallback)(()=>{if(n)return Promise.resolve();if(l&&!s)return ta(),Promise.resolve();let v=!s;return r(!0),o(""),Qt(Gt+"/enable",{enabled:v,sessionId:c}).then(g=>{let y=g?.snapshot;y!==void 0&&Et.set({...Et.get(),...y}),v?ta():Wl()}).catch(g=>{let y=g instanceof Error?g.message:String(g);o(y),Et.patch({lastError:y}),ta()}).finally(()=>r(!1))},[n,s,c,l]),h=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":a!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${a}`:l?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":s?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,Gn.jsxs)("span",{className:"dsw-mc-toggle-wrap",children:[(0,Gn.jsxs)(mr,{size:"sm","aria-pressed":s,title:h,disabled:n,icon:n?(0,Gn.jsx)("span",{className:"dsw-mc-spinner"}):(0,Gn.jsx)(mf,{}),iconPosition:"start",...l?{material:"tinted",className:"bg-rose-600 text-white"}:s?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>f(),children:["Muse",i>0?(0,Gn.jsx)("span",{className:"dsw-mc-badge",children:String(i)}):null]}),t.budget?.shared&&(0,Gn.jsx)(Il,{value:t.budget})]})}function ta(){try{Qo.get("sidebarRight")?.openTab?.($l,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function Wl(){try{let e=Qo.get("sidebarRight");Et.tabId!==void 0&&e?.close?.(Et.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var Qo;function pf(){if(document.getElementById(Gl)!==null)return()=>{};let e=document.createElement("style");return e.id=Gl,e.textContent=Nl+`
`+Bl+`
`+zl,document.head.appendChild(e),()=>{e.remove()}}function gf(e){Qo=e,e.effect(pf,"muse-code styles"),e.effect(()=>()=>{Et.source?.close(),Et.source=void 0},"muse-code sse"),e.slots.inject(_l,()=>e.slots.register({name:_l,id:hf,order:-100},Ul)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:Ol,kind:$l,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:Ol,inject:t=>({sessionId:t})},Jo))}var bf=["slots"],vf={store:Et,Toggle:Ul,Panel:Jo,ApprovalCard:Ua,QuestionCard:Ha,BudgetBar:Va,SandboxNotice:qa,SettingsStrip:ja};

return module.exports;}})
