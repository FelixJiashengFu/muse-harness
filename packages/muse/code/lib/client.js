window.__ModuleLoader__.load({id:'@deepseek-ai/dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
"use strict";var Zl=Object.create;var na=Object.defineProperty;var Jl=Object.getOwnPropertyDescriptor;var Ql=Object.getOwnPropertyNames;var ec=Object.getPrototypeOf,tc=Object.prototype.hasOwnProperty;var Za=(e,t)=>()=>(e&&(t=e(e=0)),t);var os=(e,t)=>{for(var n in t)na(e,n,{get:t[n],enumerable:!0})},ss=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Ql(t))!tc.call(e,a)&&a!==n&&na(e,a,{get:()=>t[a],enumerable:!(r=Jl(t,a))||r.enumerable});return e};var is=(e,t,n)=>(n=e!=null?Zl(ec(e)):{},ss(t||!e||!e.__esModule?na(n,"default",{value:e,enumerable:!0}):n,e)),nc=e=>ss(na({},"__esModule",{value:!0}),e);var ms={};os(ms,{announce:()=>lc,prepareAnnouncements:()=>ic,setAnnouncer:()=>sc});function sc(e){oa=e}function Ja(e,t){let n=fs.get(e);n||fs.set(e,n={});let r=n[t];if(r?.isConnected)return r;let a=e.createElement("div");return a.setAttribute("role",t==="assertive"?"alert":"status"),a.setAttribute("aria-live",t),a.setAttribute("aria-atomic","true"),a.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),a.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(a),n[t]=a,a}function ic(e){oa||!e.body||(Ja(e,"polite"),Ja(e,"assertive"))}function lc(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(oa)return oa(e,t);if(!n?.body)return;let r=Ja(n,t);r.textContent="",clearTimeout(hs[t]),hs[t]=setTimeout(()=>{r.textContent=e},100)}var fs,oa,hs,ps=Za(()=>{fs=new WeakMap,hs={}});function zs(e){if(to.has(e))return to.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return to.set(e,n),n}function bc(e,t,n){if(!e.head)return;let r=e.defaultView;zs(e)===""&&r&&"adoptedStyleSheets"in e?wc(e,r,t,n):vc(e,t,n)}function vc(e,t,n){let r=e.getElementById(t);if(r){if(no.get(r)===n)return;r.textContent!==n&&(r.textContent=n),no.set(r,n);return}let a=e.createElement("style");a.id=t;let o=zs(e);o&&(a.nonce=o),a.textContent=n,no.set(a,n);let s=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(a):e.head.prepend(a)}function wc(e,t,n,r){let a=Bs().get(e);a||Bs().set(e,a=new Map);let o=a.get(n);o||a.set(n,o={sheet:new t.CSSStyleSheet,css:""}),o.css!==r&&(o.sheet.replaceSync(r),o.css=r),e.adoptedStyleSheets.includes(o.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,o.sheet])}function Ds(e){bc(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var Bs,to,no,Is=Za(()=>{Bs=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,to=new WeakMap;no=new WeakMap});function _s(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function Os(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var Us=Za(()=>{});var Af={};os(Af,{__test:()=>Lf,apply:()=>Cf,inject:()=>Tf});module.exports=nc(Af);var wr=require("react");var ra=e=>e.isTrusted;function rc(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var ls=new WeakMap;function ac(e,t){let n,r,a=!0,o=()=>{if(r){r.disconnect();for(let l=e.parentElement;l?.closest("fieldset");l=l.parentElement)r.observe(l,{childList:!0,attributeFilter:["disabled"]})}let i=rc(e);i!==n&&t(n=i)},s=()=>{a&&(typeof MutationObserver<"u"&&(r=new MutationObserver(o)),o(),ls.set(e,o))};return e.isConnected?s():queueMicrotask(s),()=>{a=!1,r?.disconnect(),ls.delete(e)}}var yr=e=>e.disabled||e.formDisabled,cs=(e,t)=>ac(e,n=>t.set({formDisabled:n}));var jt=!1;function us(e,t){return e}var ds=()=>!1;var oc=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),sr;function aa(e,t){if(sr==="agent")return sr;if(oc.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&sr?sr:n}return sr??"programmatic"}function ir(e,t){let n=sr;sr=e;try{return t()}finally{sr=n}}var cc="Loading",uc=1e3,dc=new WeakSet;var fc=e=>!!e&&typeof e.then=="function"&&!dc.has(e),hc=Symbol("canceled action");function gs(e,t,n){let r=s=>{n.failed(s)},a=()=>ir(t,n.done),o;try{o=e({source:t})}catch(s){return r(s)}if(o!==hc){if(!fc(o))return a();n.pending(!0),o.then(()=>{n.pending(!1),a()},s=>{n.pending(!1),r(s)})}}function bs(e,t){let n=()=>{let s=e.options().pendingAnnouncement??cc;Promise.resolve().then(()=>(ps(),ms)).then(({announce:i})=>a&&i(s),()=>{})},r,a=!1,o=e.store.subscribe(()=>{let s=t();s!==a&&(a=s,clearTimeout(r),s&&(r=setTimeout(n,uc)))});e.onDestroy(()=>{a=!1,clearTimeout(r),o()})}function sa(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function vs(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function ws(e,t){let n=e==="button",r=e==="unknown",a=n||r,o=t.disabled&&!t.focusable,i=o&&!a?"-1":e==="other"?"0":void 0;return{type:a?t.type:void 0,disabled:a&&o?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&o))?"true":void 0,tabindex:t.tabindex??i}}function xs(e,t){ra(e)?ir("keyboard",()=>t.click()):t.click()}function ys(e,t){e.target!==t||sa(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||xs(e,t)):e.key===" "&&e.preventDefault())}function ks(e,t){e.target===t&&e.key===" "&&sa(t)==="other"&&xs(e,t)}var Br=new WeakMap,lr,ia=!1,Ss=0;function Es(e){Ss++;try{e()}finally{Ss--}}function Rs(e){let t=lr,n={starts:[]};lr=n;let r;try{r=e()}finally{lr=t}return Br.set(r,n),t?t.starts.push(()=>(Nr(r),()=>zr(r))):!ia&&typeof document<"u"&&Nr(r),r}function Qa(e){let t=ia;ia=!0;try{return e()}finally{ia=t}}function la(e){lr?lr.starts.push(e):jt&&void 0}function Cs(e,t){let n=lr,r={starts:[]};lr=r;try{t()}finally{lr=n}let a=Br.get(e);if(a){a.starts.push(...r.starts);for(let o of a.stops?r.starts:[]){let s=o();s&&a.stops.push(s)}}}function Nr(e){let t=Br.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let a=r();a&&n.push(a)}}function zr(e){let t=Br.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function Ts(e){zr(e),Br.delete(e)}var mc=Symbol.for("ui-sdk.controller.attach"),pc=Symbol.for("ui-sdk.controller.detach");function Ls(e,t){e?.[mc]?.(t)}function As(e,t){e?.[pc]?.(t)}function Ps(e,t){let n=e.options().controller,r=!1;la(()=>(r=!0,Ls(n,t),()=>{r=!1,As(n,t)})),e.onOptions(({controller:a})=>{a!==n&&(As(n,t),n=a,r&&Ls(a,t))})}var gc=new WeakMap;function Fs(e,t,n,r){let a=gc.get(e);if(!a)return n;let o=n??{};for(let s of a){if(!n&&s.from==="state")continue;let i={...r,...o},l=s.from==="state"?e.view(i,()=>s.derive(i)):s.derive(o,r,t);o={...o};for(let c of s.keys)l&&c in l?o[c]=l[c]:s.from==="state"&&(o[c]=i[c])}return n||Object.keys(o).length?o:void 0}var ca=new Set;function Ns(e){ca.add(e),queueMicrotask(()=>{ca.delete(e)&&e()})}function eo(){for(let e of ca)ca.delete(e),e()}Is();Us();var ua=new WeakSet;function _n(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||ua.has(e)||ua.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var Gs=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function ao(e,t){return ro(e,t,void 0)}function ro(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(Gs(e)&&Gs(t)))return!1;if(n){for(let o=0;o<n.length;o+=2)if(n[o]===e&&n[o+1]===t)return!0}let a=n??[];a.push(e,t);try{if(r){let l=e,c=t;if(l.length!==c.length||ua.has(l)||ua.has(c))return!1;for(let f=0;f<l.length;f++)if(!ro(l[f],c[f],a))return!1;return!0}let o=e,s=t,i=Object.keys(o);if(i.length!==Object.keys(s).length)return!1;for(let l of i)if(!(l in s)||!ro(o[l],s[l],a))return!1;return!0}finally{a.length-=2}}function $s(e,t){let n=e,r=0,a=0,o,s,i=!1,l,c=new Set,f=new Map,h,v={get(){return l??g()},set(C,z=!1){if(o&&!z&&!i){let M=g();if(M!==n){let x={...M};for(let X in C)delete x[X];v.set(x,!0)}}let w=[];for(let M in C)_n(n[M],C[M])||w.push(M);if(!w.length)return;let p=n;n={...n,...C};let b=w.every(M=>t.includes(M));y(w,p,b,z)},subscribe(C){return c.add(C),()=>{c.delete(C)}},setFanout(C){h=C},follow(C){o=C},view(C,z){let w=l;l=C;try{return z()}finally{l=w}}};function g(){if(!o||i)return n;i=!0;let C;try{C=o(n)}finally{i=!1}if(!C)return n;if(s?.state===n&&s.over===C)return s.result;let z=n;for(let w in C)if(!_n(n[w],C[w])){z={...n,...C};break}return s={state:n,over:C,result:z},z}function y(C,z,w,p){w||r++,p||a++;let b=M=>M(w,p,C);c.forEach(b);for(let[M,x]of f)(!C.length||C.some(X=>!Object.hasOwn(M,X)))&&x.forEach(b);h?.(C,z,b)}return mr.set(v,{state:()=>n,renders:()=>r,writes:()=>a,touch:()=>y([],n,!1,!1),skipping:f}),v}var mr=new WeakMap;function Ws(e,t,n){return xc(mr.get(e).skipping,t,n)}function xc(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var Dr=e=>mr.get(e).state();var da=e=>mr.get(e).renders(),Hs=(e,t)=>{mr.set(e,mr.get(t))},qs=e=>mr.get(e).touch();var cr=e=>e.owner,Dn=e=>cr(e).slots[e.slot],kr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),Xs=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function js(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:a}=e;a.released.length||queueMicrotask(()=>Zs(a)),a.released.push(e)}}function Ys(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>Zs(t)),t.released.push(e)}function Zs(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Ir(e,t=e.props,n=e.store.get()){let r=Dn(e),a=kr(e,t),o=r.attrs?.(n,a),s=r.role,i=typeof s=="function"?s(n,a):s;jt&&(e.slot,cr(e).label,e.id,r.live?.read(n,a),void 0);let{name:l}=cr(e),c={"data-slot":e.slot==="root"?l:`${l}-${e.slot}`,...s===void 0?void 0:{role:i},...o};return s!==void 0&&(c.role=i),Mc(e,c)}var yc=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function so(e,t){let n;for(let r in e)e[r]!==void 0&&yc.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function fa(e,t=e.props,n=e.store.get()){return Dn(e).state?.(n,kr(e,t))??{}}function _r(e,t=e.props,n=e.store.get()){return Dn(e).present?.(n,kr(e,t))??!0}var io=e=>Dn(e).direct?.names,lo=(e,t=e.props)=>Dn(e).selects?.selection(e,t)??"";var kc={};function co(e,t,n=e.props){let r=Dn(e).selects,a=[js(e),r?r.subscribe(e,t,n):Ws(e.store,kc,t)];return()=>a.forEach(o=>o())}function ha(e){let{on:t,press:n}=Dn(e),r={};for(let a in t){let o=t[a];r[a]=s=>{s.defaultPrevented||Lc(s)||(cr(e).sleeping?.wake(),o(s,Xs(e)))}}return typeof n=="function"&&!r.click&&(r.click=a=>{a.defaultPrevented||(cr(e).sleeping?.wake(),n(Xs(e),a))}),r}function uo(e,t){e.props!==t&&(e.props=t,fo(e))}function fo(e){e.propsListeners?.forEach(t=>t())}var Vs=new WeakMap;function Sc(e){let t=Dn(e),n=Vs.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),kr(e,e.props)),Vs.set(t,n)),n}function Js(e,t,n={by:"core"}){let r=e,{parts:a}=r.owner,o=`${e.slot}:${e.key}`;if(!e.el&&(a.get(o)??r)===r&&(a.delete(o),a.set(o,r)),jt){Qs(e,e.el,t);let{focus:v}=Dn(e);typeof v=="function"&&v(e.store.get(),kr(e,e.props)),e.slot,cr(e).label,e.id}let s={};e.el=t,r.binding=s;let i=[js(r)];Sc(e)&&Ds(t.ownerDocument);for(let[v,g]of Object.entries(ha(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(v))&&i.push(_s(t,v,g));let l=Dn(e);l.live&&i.push(l.live.attach(e,t)),n.by==="framework"&&l.direct&&i.push(l.direct.attach(e,t));let c=l.asleep?.(t,e);c&&i.push(c);let f=()=>{let v=l.bind?.(t,e);v&&i.push(v)},{sleeping:h}=r.owner;return h&&l.bind?(h.binds.add(f),i.push(()=>h.binds.delete(f))):f(),l.attrs&&typeof MutationObserver<"u"&&i.push(Rc(r,t)),()=>{i.forEach(v=>v()),r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&oo(r))}}function Qs(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:a}=cr(e);for(let o of r.values())if(o.el===t)return;`${e.slot}${e.key}`,e.id})}function ma(e,t){let n=e;if(n.ref)return n.ref;let r=null,a=()=>{};return n.ref=o=>{o!==r&&(jt&&o&&Qs(e,r,o),a(),r=o,a=o?Js(e,o,t):()=>{})}}var Ks=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],ei=e=>Dn(e).attrs?.(e.store.get(),kr(e,{...e.props,id:void 0})).id;function Mc(e,t){let{owner:n}=e;if(!n.named?.size||!Ks.some(o=>t[o]))return t;let r=Ec(n,e.store);if(!r.size)return t;let a={...t};for(let o of Ks){let s=a[o];s&&(a[o]=s.split(" ").map(i=>r.get(i)??i).join(" "))}return a}function Ec(e,t){let n=da(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let a of e.named){let o=ei(a);o!==void 0&&o!==a.own&&r.set(o,a.own)}return e.aliases={version:n,map:r},r}function Rc(e,t){(t.hasAttribute("id")||e.own!==void 0)&&oo(e);let n=new MutationObserver(()=>oo(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function oo(e){let{owner:t}=e;t.unread||(t.unread=new Set,Ns(()=>Cc(t,e.store))),t.unread.add(e)}function Cc(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let a of n)r=ti(a,a.el&&Tc(a.el))||r;r&&qs(t)}var Tc=e=>e.localName==="form"?e.getAttribute("id"):e.id;function ho(e,t){e.el||typeof t!="string"||!Dn(e).attrs||ti(e,t)&&(cr(e).renamed=!0)}function ti(e,t){let n=ei(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:a}=e;return e.own=r,a.named??=new Set,r===void 0?a.named.delete(e):a.named.add(e),a.aliases=void 0,n!==void 0}function Lc(e){return(e.type==="keydown"||e.type==="keyup")&&Os(e)}var mo={},Or=new Set,Ac=new WeakMap;function ni(e,t,n){let r,a,o=()=>{r?.(),r=void 0,a&&Or.delete(a),a=void 0};la(()=>{if(mo.add)r=mo.add(e,t,n);else if(typeof document<"u"&&(Or.add(a=new WeakRef(e)),Ac.set(e,()=>r=mo.add?.(e,t,n)),Or.size%1e3===0))for(let s of Or)s.deref()||Or.delete(s);return o})}function ai(e){let t=e.slots(s=>s),n=e.name,r=e.label??n;jt&&void 0;let a=s=>{let i=s,l=s.id,c=$s({...e.state(i),...e.sync?.(i)},e.live??[]),f=[],h=[],v={component:r,id:l},g=jt?(e.controlled??["open","value","checked"]).filter(N=>N in c.get()):[];jt&&void 0;let y=Object.create(jt?us(t,v):t),C=new Set;function z(N){C.has(N)||(C.add(N),Object.assign(y,N.slots),be(),N.extend?.(A))}let w={name:n,label:r,slots:y,parts:new Map,released:[]},{parts:p}=w;function b(N={}){return N.id??(N.value==null?"":String(N.value))}let M;function x(N,I={},V=!1){let Z=b(I),Re=`${N}:${Z}`,fe=p.get(Re);if(!fe)p.set(Re,fe={slot:N,key:Z,id:l,get api(){return A},store:c,props:I,el:void 0,owner:w,leases:0}),V&&Ys(fe);else if(V)return fe;return fe.props=I,fo(fe),fe}function X(N,I){if(I===void 0){for(let Z of p.values())if(Z.slot===N&&Z.el?.isConnected)return Z.el;return}let V=p.get(`${N}:${I}`)?.el;return V?.isConnected?V:void 0}let te={id:l,label:r,store:c,options:()=>i,onOptions:N=>h.push(N),onDestroy:N=>f.push(N),parts:()=>p.values(),element:X,props:(N,I="")=>{let V=M?.[N];return V&&b(V)===I?V:p.get(`${N}:${I}`)?.props}},A;function ne(){if(A=e.api(te),Ps(te,A),jt)for(let N of e.agent?.actions??[])typeof A[N]!="function"&&(`${N}`,void 0)}function be(){let{sleeping:N}=w;if(N){w.sleeping=void 0,Cs(ee,ne);for(let I of[...N.binds])I()}}e.asleep?.(i)?w.sleeping={wake:be,binds:new Set}:ne();let ve=!1,H=!1,D=!1,k=(N,I)=>Fs(c,N,e.sync?.(N),I),ee={types:void 0,name:n,id:l,get:c.get,subscribe:c.subscribe,get api(){return be(),A},part:x,use:z,preview(N){let I=k({...N,id:l},c.get()),V=c.get();for(let Z in I)if(!_n(V[Z],I[Z]))return{...V,...I}},view(N,I,V){let Z=M;M=V;try{return c.view(N,I)}finally{M=Z}},setOptions(N){let I=Dr(c),V=N.id===l?N:{...N,id:l},Z=jt&&H?k(V,I):void 0;i=V,jt&&void 0,w.sleeping&&!e.asleep(i)&&be();let Re=k(i,I);if(jt&&Z){let _=Fc(Z,Re);_.length&&({...v},void 0)}let fe;ve=!0;try{for(let j of h)fe=j(i,Re)??fe;let _=Dr(c)===I?Re:k(i,Dr(c));_&&ir(fe,()=>c.set(_,!0))}finally{ve=!1}},startState:N=>e.state({...N,id:l}),follow(N){H=!0;let I,V,Z=(Re=Dr(c),fe)=>{if(fe)return k({...fe,id:l},Re);if(D)return V;let _=N();return(I?.options!==_||I.state!==Re)&&(I={options:_,state:Re},V=k({..._,id:l},Re)),V};return c.follow(Z),jt&&c.subscribe((Re,fe,_)=>{ve&&!fe&&!ds()&&({...v,keys:[..._]},void 0)}),Z},destroy(){D||(D=!0,Ts(ee),Es(()=>f.forEach(N=>N())),jt&&({...v},void 0))}};return Hs(ee,c),ni(ee,p,e),jt&&({...v},void 0),ee},o=s=>Rs(()=>a(s));return Object.defineProperty(o,"name",{value:n}),Object.assign(o,{options:e.options,slots:t})}function Fc(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(o=>!_n(n[o],r[o]))}var ri=new WeakMap;function po(e){let t=ri.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,o.props??{}]))},ri.set(e,t)}return t}var Ur=e=>da(e);function Bc(e,t,n,r,a){jt&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${a})`)}function oi(e,t,n,r){let a=r.source??aa(r.reason);jt&&(e.label,e.id,r.reason,void 0),Bc(e,t,n,r.reason,a)}var vo="pointer",go=!1,si=!1;var wo=!1,Gr="mouse",bo=!1,zc=()=>bo=!1,pa=null,Dc=()=>pa=null;function ci(e){e.key!=="Enter"&&e.key!==" "||(pa=e.target,setTimeout(Dc))}function Ic(e){ci(e),wo=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(vo="keyboard")}function ii(e){if(vo="pointer",wo=!1,!("pointerType"in e)){bo||(Gr="touch");return}bo=!0,setTimeout(zc);let t=e.pointerType;Gr=fi(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function ui(){go||typeof document>"u"||(go=!0,document.addEventListener("keydown",Ic,!0),document.addEventListener("keyup",ci,!0),document.addEventListener("pointerdown",ii,!0),document.addEventListener("touchstart",ii,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(wo=!0)}))}function di(){go||si||(si=!0,queueMicrotask(ui))}function fi(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function _c(e){return e.detail>0?Gr:!!pa&&pa.contains(e.target)?"keyboard":"virtual"}var li=()=>vo==="keyboard"?"keyboard":Gr;function hi(e){if(ui(),!e)return li();if(!ra(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return _c(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?fi(e)?"virtual":t:"button"in e?Gr:li()}var Oc=(e,t)=>aa(e,t&&(()=>hi(t)));function mi(){return di(),Oc}function Uc(e){let{store:t,options:n}=e,r=mi(),a=(o,s,i)=>{_n(t.get()[o],s)||(t.set({[o]:s}),oi(e,o,s,{reason:"action",source:i}))};return bs(e,()=>t.get().pending),{internal:{press(o,s=i=>n().action?.(o,i)){let i=t.get();if(yr(i)||i.pending)return o?.preventDefault();let l=r("action",o);a("error",void 0,l),gs(s,l,{pending:c=>a("pending",c,l),done:()=>{},failed:c=>a("error",c,l)})}}}}var Gc=Uc,$c=ai({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>Gc(e),slots:e=>({root:e({...vs(t=>t.element),focus:"tab-stop",state:t=>({disabled:yr(t),pending:t.pending,error:t.error}),attrs:t=>({...ws(t.element,{type:t.type,disabled:yr(t),focusable:t.focusableWhenDisabled}),...t.pending&&!yr(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":yr(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>ys(t,n),keyup:(t,{el:n})=>ks(t,n)},bind(t,{store:n}){return n.set({element:sa(t)}),cs(t,n)}})})}),pi=$c;var mt=is(require("react"),1);var ga=is(require("react"),1);function Wc(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function yo(...e){let t={};for(let n of e)for(let r in n){let a=n[r];if(a===void 0)continue;let o=t[r];o===void 0?t[r]=a:r==="className"&&o?t.className=`${o} ${a}`:r==="style"&&o?t.style=Hc(o,a):r==="ref"&&o?t.ref=bi(o,a):/^on[A-Z]/.test(r)&&typeof o=="function"&&typeof a=="function"?t[r]=(...s)=>{a(...s),Wc(s[0])||o(...s)}:t[r]=a}return t}function Hc(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,a)=>typeof r=="function"?r(a):r;return r=>({...n(e,r),...n(t,r)})}var gi=new WeakMap;function xo(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function bi(e,t){if(!e||!t)return e??t;let n=gi.get(e);n||gi.set(e,n=new WeakMap);let r=n.get(t);return r||(r=a=>{let o=[xo(e,a),xo(t,a)];return()=>o.forEach((s,i)=>typeof s=="function"?s():xo(i?t:e,null))},n.set(t,r)),r}function ko(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function ba(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let a=ko(n);return a?ga.cloneElement(a,yo(t,a.props)):ga.createElement(e,t)}var yi=require("react/jsx-runtime"),ki=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),Si={class:"className",for:"htmlFor",checked:"defaultChecked",...ki("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},qc=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),va=new Map;function Xc(e){let t=va.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let a=n.slice(0,r).trim();t[a.startsWith("--")?a:a.replace(/-(\w)/g,(o,s)=>s.toUpperCase())]=n.slice(r+1).trim()}return va.size>=500&&va.clear(),va.set(e,t),t}var Mi=Object.assign(ki("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Ei={by:"framework",attaches:Object.keys(Mi)};function Vc(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[Si[n]??n]=qc.has(n)?!0:n==="style"?Xc(r):r)}return t}function Ri(e,t){let n=`ui-sdk-${mt.useId()}`,r=(y={})=>Qa(()=>e({...t,...y,controller:void 0,id:n})),[a,o]=mt.useState(()=>r());mt.useLayoutEffect(()=>Nr(a),[a]);let s={...t,id:n},i=Yc(t),l=a.get(),c=Eo(i,()=>a.preview(s)),f=c&&{options:s,outers:i,base:l,state:c,handed:!1,pending:new Set};mt.useLayoutEffect(()=>{Kc(a,s,f,i)});let h=mt.useRef({mounted:0,destroyed:!1});mt.useEffect(()=>{let y=h.current;return y.mounted++,$r.delete(a),vi?.unregister(y),y.destroyed&&(y.destroyed=!1,o(r(Qc(e,a,t)))),()=>{y.mounted--,queueMicrotask(()=>{if(y.mounted||y.destroyed)return;zr(a);let C=()=>{y.destroyed=!0,a.destroy()};Co.has(a)?To(a)?Jc(a,C):C():vi?.register(y,a,y)})}},[a]),mt.useEffect(()=>eo());let v=mt.useMemo(()=>({primitive:e,instance:a,get state(){return Ro(this)},get api(){return a.api}}),[a]);if(!f)return v;let g=Zc(v,{});return Wr.set(g,f),g}var Wr=new WeakMap,wa;function Kc(e,t,n,r){n&&(n.handed=!0);let a=wa;wa=n;try{Eo(r,()=>e.setOptions(t))}finally{wa=a}}var jc=new WeakMap;function Yc(e){let t;for(let n in e){let r=jc.get(e[n]);r&&(t??=[]).push(r)}return t}function Eo(e,t){if(!e)return t();let n=t;for(let r of e){let a=n;n=()=>xa(r,a)}return n()}function Zc(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>Ro(n),enumerable:!0}}),r=Wr.get(e);return r&&Wr.set(n,r),n}function Ro(e){let{instance:t}=e,n=t.get(),r=Wr.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=Eo(r.outers,()=>t.preview(r.options))),r.state??n)}function xa(e,t,n){let r=Ro(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var Co=new WeakMap,To=e=>!!Co.get(e)?.isConnected,vi=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),$r=new Map,So;function Jc(e,t){$r.set(e,t),So??=setInterval(()=>{for(let[n,r]of $r)To(n)||($r.delete(n),r());$r.size||(clearInterval(So),So=void 0)},1e3)}function Qc(e,t,n){let r=po(e).options,a=t.get(),o={};for(let s in a){let i=`default${s[0].toUpperCase()}${s.slice(1)}`;i in r&&n[s]===void 0&&(o[i]=a[s])}return o}var wi=new WeakMap;function eu(e){let t=wi.get(e);if(t)return t;let n=ma(e,Ei),r=!1;return t=a=>{if(r=!a,a)return n(a);queueMicrotask(()=>{r&&n(null)})},wi.set(e,t),t}function tu(e,t,n,r){ho(e,n.id);let a={};for(let[s,i]of Object.entries(ha(e))){let l=Mi[s];l&&(a[l]=c=>{i(c.nativeEvent),c.nativeEvent.defaultPrevented&&!c.isDefaultPrevented()&&c.preventDefault()})}let o=so(Ir(e,t,r),s=>n[Si[s]??s]!=null);return yo(a,n,Vc(o),{id:n.id,ref:eu(e)})}function nu(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>e[a]===t[a]||n.includes(a))}var Mo=new WeakMap;function ru(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!_n(e[n],t[n]))return!0;return!1}function au(e,t,n,r){let{instance:a}=e,[,o]=mt.useReducer(g=>g+1,0),s=a.part(t,n,!0),i=xa(e,g=>({handle:e,around:r,props:n,snapshot:fa(s,n,g),read:new Set,attrs:Ir(s,n,g),present:_r(s,n,g),version:Ur(a)}),r),l=new Proxy(i.snapshot,{get(g,y){return typeof y=="string"&&i.read.add(y),g[y]}}),c=mt.useRef(i),f=Wr.get(e);f&&!f.handed&&f.pending.add(c);let h=mt.useCallback((g,y=!1)=>{let C=c.current;xa(C.handle,w=>{if(C.read.size){let b=fa(s,C.props,w);for(let M of C.read)if(!ao(b[M],C.snapshot[M]))return C.snapshot=b,!0}let p=_r(s,C.props,w);return p!==C.present?!0:Ur(a)===C.version&&!y?!1:(C.version=Ur(a),p&&!nu(Ir(s,C.props,w),C.attrs,g?void 0:io(s)))},C.around)&&o()},[a,s]);mt.useLayoutEffect(()=>{let g=s.props!==n&&ru(s.props,n);uo(s,n),f?.pending.delete(c),s.el&&!To(a)&&Co.set(a,s.el),c.current=i,h(!0),g&&Mo.get(a)?.forEach(y=>y())});let v=lo(s,n);return mt.useLayoutEffect(()=>{let g=()=>h(!0,!0),y=Mo.get(a);y||Mo.set(a,y=new Set),y.add(g);let C=co(s,()=>{wa?.pending.has(c)||h(!1)},c.current.props);return()=>{y.delete(g),C()}},[s,v,h]),l}var xi=new WeakMap;function ou(e){let t=xi.get(e);return t||xi.set(e,t={context:mt.createContext(null),provides:new Set,keyed:new Set}),t}function Ci(e,t,n,r={},a="div"){let o=typeof e=="function"?e:e.primitive,{context:s,provides:i,keyed:l}=ou(o),c=mt.useContext(s),f=typeof e=="function"?c?.handle:e;if(!f)throw new Error(`The ${o.name} ${t} part must be used inside its root.`);let{render:h,...v}=r,g=mt.useMemo(()=>({handle:f,around:{}}),[f]),y=c?.handle===f?c:g,C=l.has(t)?{...n,value:n.id}:n,z=i.has(t)?{handle:f,around:{...y.around,[t]:C},shown:{...y.shown,[t]:n}}:y,w=au(f,t,n,z.shown),p=f.instance.part(t,n,!0);mt.useLayoutEffect(()=>()=>ma(p,Ei)(null),[p]);let b=xa(f,x=>{if(!_r(p,n,x))return;let X=ko(h),te=mt.isValidElement(X)?X.props.id:void 0,A=te===void 0?v:{...v,id:te};return tu(p,n,A,x)},z.shown),M=b?ba(a,b,h,w):null;return z===c?M:(0,yi.jsx)(s.Provider,{value:z,children:M})}function Ti({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a,onClick:o,render:s,...i}){let l=Ri(pi,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a}),c=f=>{l.api.internal.press(f.nativeEvent,h=>o?.(f,h)),f.nativeEvent.defaultPrevented&&!f.isDefaultPrevented()&&f.preventDefault()};return Ci(l,"root",{},{...i,render:(f,h)=>ba("button",{...f,onClick:c},s,h)},"button")}var jr=require("react");var Vt=require("react");var Hr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function ur(e,t){let n=[],r=0,a=0;for(let o=0;o<e.length;o++){let s=e[o];s==="("?r++:s===")"?r--:s===t&&r===0&&(n.push(e.slice(a,o)),a=o+1)}return n.push(e.slice(a)),n.map(o=>o.trim()).filter(Boolean)}var qr=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Sr(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?qr(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Po(e,t,n){let[r,a,o,s]=ur(e," ");return s?[r==="right"?t-Sr(a,t):Sr(a,t),o==="bottom"?n-Sr(s,n):Sr(s,n)]:((r==="top"||r==="bottom"||a==="left"||a==="right")&&([r,a]=[a,r]),[Sr(r,t),Sr(a,n)])}var Li=new WeakMap;function Mr(e,t=""){let n=Li.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(e,0,0,1,1),o.getImageData(0,0,1,1),r=!0)}catch{}return Li.set(e,{key:t,ok:r}),r}var Lo=new WeakMap;function Fo(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Lo.get(e);if(!n){let r=n=new Set;Lo.set(e,r),e.addEventListener("load",()=>{Lo.delete(e),r.forEach(a=>a())},{once:!0})}return n.add(t),!1}var su=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},ya=new Map;function Ii(e){let t=ya.get(e);return t||(ya.size>200&&ya.clear(),t=new Image,su(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,ya.set(e,t)),t}function Ai(e,t,n,r,a,o,s){let i=s.objectFit,l=a.w,c=a.h;if(i!=="fill"){let g=Math.min(a.w/n,a.h/r),y=i==="cover"?Math.max(a.w/n,a.h/r):i==="none"?1:i==="scale-down"?Math.min(1,g):g;l=n*y,c=r*y}let[f,h]=Po(s.objectPosition,a.w-l,a.h-c),v=o>0||l>a.w+.5||c>a.h+.5;v&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+f,a.y+h,l,c),v&&e.restore()}var Pi=new WeakMap,Fi=!1;function iu(e,t,n,r,a,o){if(Fi)return;let s=`${n}|${o}|${Math.round(r.w)}x${Math.round(r.h)}`,i=Pi.get(t);if(!i||i.key!==s){let l=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],f=[l,...l.querySelectorAll("*")];c.forEach((v,g)=>{let y=getComputedStyle(v),C=f[g];C.removeAttribute("class"),C.style.fill=y.fill,C.style.stroke=y.stroke,C.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=n;let h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,i={key:s,image:h},Pi.set(t,i)}Fo(i.image,a)&&(Mr(i.image)?e.drawImage(i.image,r.x,r.y,r.w,r.h):Fi=!0)}function Ni(e,t){let n=[];for(let r of e){let a=ur(r," "),o=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)o.unshift(a.pop());if(!a.length)continue;let s=a.join(" ").replace(/currentcolor/gi,t);o.length||n.push({color:s,at:null,px:!1});for(let i of o)n.push({color:s,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function lu(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let a=!!r[1],o=ur(r[3],","),s=o[0]??"",i=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=i===""&&s!=="";if(r[2]==="linear"){let y=Math.PI,C="",z=l;if(/^to\s/.test(i)){let p=/top/.test(i)?"t":/bottom/.test(i)?"b":"",b=/left/.test(i)?"l":/right/.test(i)?"r":"";p&&b?C=p+b:y={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[p||b]??Math.PI,z=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let p=parseFloat(i);y=i.endsWith("turn")?p*Math.PI*2:i.endsWith("grad")?p*Math.PI/200:i.endsWith("rad")?p:p*Math.PI/180,z=!0}let w=Ni(z?o.slice(1):o,t);return w&&{kind:"linear",repeating:a,stops:w,angle:y,corner:C}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[f="",h="center"]=c?i.split(/\s*\bat\s+/):[],v=f.match(/-?[\d.]+(px|%)/g)??[],g=Ni(c?o.slice(1):o,t);return g&&{kind:"radial",repeating:a,stops:g,circle:/circle/.test(f)||v.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:v,at:h}}var ka=new Map;function cu(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=ka.get(n);return r||(ka.size>300&&ka.clear(),r=ur(t,",").map(a=>lu(a,e.color)),ka.set(n,r)),r}function Bi(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function zi(e,t,n,r=1){let a=e.map(f=>f.at===null?null:f.px?f.at/Math.max(t,1e-6):f.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let f=1;f<a.length;f++){if(a[f]===null){let h=f;for(;a[h]===null;)h++;let v=a[f-1],g=Math.max(a[h],v);for(let y=f;y<h;y++)a[y]=v+(g-v)*(y-f+1)/(h-f+1)}a[f]=Math.max(a[f],a[f-1])}let o=[];e.forEach((f,h)=>{let v=a[h],g=e[h-1],y=e[h+1],C=!Hr(f.color),z=C&&!!g&&Hr(g.color),w=C&&!!y&&Hr(y.color);z&&o.push([v,Bi(g.color)]),w&&o.push([v,Bi(y.color)]),!z&&!w&&o.push([v,f.color])});let s=o[0][0],i=o[o.length-1][0],l=i-s;if(n&&l>1e-4){let f=Math.floor(-s/l),h=Math.ceil((r-s)/l)-f;if(h>200)return null;let v=o;o=[];for(let g=f;g<f+h;g++)for(let[y,C]of v)o.push([y+g*l,C]);s+=f*l,i=s+h*l}let c=Math.max(i-s,.02/Math.max(t,1e-6));return{from:s,to:s+c,stops:o.map(([f,h])=>[Math.min(1,Math.max(0,(f-s)/c)),h])}}function uu(e,t,n,r){if(t.kind==="linear"){let y=t.angle;if(t.corner){let X=Math.atan2(r,n);y={tr:X,br:Math.PI-X,bl:Math.PI+X,tl:-X}[t.corner]??X}let C=Math.sin(y),z=Math.cos(y),w=Math.abs(n*C)+Math.abs(r*z),p=zi(t.stops,w,t.repeating);if(!p)return;let b=X=>n/2+C*w*(X-.5),M=X=>r/2-z*w*(X-.5),x=e.createLinearGradient(b(p.from),M(p.from),b(p.to),M(p.to));for(let[X,te]of p.stops)x.addColorStop(X,te);e.fillStyle=x,e.fillRect(0,0,n,r);return}let[a,o]=Po(t.at,n,r),s=[Math.abs(a),Math.abs(n-a)],i=[Math.abs(o),Math.abs(r-o)],l=t.extent.startsWith("closest")?Math.min:Math.max,c=l(...s),f=l(...i);if(t.size.length?(c=qr(t.size[0],n),f=t.size[1]?qr(t.size[1],r):c):t.circle?c=f=t.extent.endsWith("corner")?Math.hypot(c,f):l(c,f):t.extent.endsWith("corner")&&(c*=Math.SQRT2,f*=Math.SQRT2),c<.01||f<.01)return;let h=zi(t.stops,c,t.repeating,Math.hypot(Math.max(...s)/c,Math.max(...i)/f));if(!h)return;let v=Math.max(0,c*h.from),g=e.createRadialGradient(0,0,v,0,0,Math.max(c*h.to,v+.001));for(let[y,C]of h.stops)g.addColorStop(y,C);e.save(),e.translate(a,o),e.scale(1,f/c),e.fillStyle=g,e.fillRect(-a,-o*c/f,n,r*c/f),e.restore()}function du(e,t,n,r,a){let o=cu(t),s=ur(t.backgroundSize,","),i=ur(t.backgroundPosition,","),l=ur(t.backgroundRepeat,",");for(let c=o.length-1;c>=0;c--){let f=o[c];if(!f)continue;let h=null,v=n.w,g=n.h;if(f.kind==="url"){if(h=Ii(f.src),!Fo(h,a)||!Mr(h))continue;v=h.naturalWidth,g=h.naturalHeight}let y=s[c%s.length]??"auto";if(y==="cover"||y==="contain"){let H=(y==="cover"?Math.max:Math.min)(n.w/v,n.h/g);v*=H,g*=H}else{let[H="auto",D="auto"]=ur(y," "),k=v/g;H!=="auto"&&(v=qr(H,n.w)),D!=="auto"&&(g=qr(D,n.h)),h&&H!=="auto"&&D==="auto"&&(g=v/k),h&&H==="auto"&&D!=="auto"&&(v=g*k)}if(!(v>=.5&&g>=.5))continue;let[C,z]=Po(i[c%i.length]??"0% 0%",n.w-v,n.h-g),w=l[c%l.length]??"repeat",[p,b=p]=w.split(" "),M=w!=="repeat-y"&&p!=="no-repeat",x=w!=="repeat-x"&&b!=="no-repeat",X=n.x+C,te=n.y+z,A=M?Math.floor((r.x-X)/v):0,ne=M?Math.floor((r.x+r.w-X-.01)/v):0,be=x?Math.floor((r.y-te)/g):0,ve=x?Math.floor((r.y+r.h-te-.01)/g):0;if(!((ne-A+1)*(ve-be+1)>400))try{for(let H=be;H<=ve;H++)for(let D=A;D<=ne;D++)e.save(),e.translate(X+D*v,te+H*g),h?e.drawImage(h,0,0,v,g):uu(e,f,v,g),e.restore()}catch{e.restore()}}}function fu(e,t,n,r,a,o,s,i){let l=t.textContent??"",c=l.replace(/\s+/g," ").trim();if(!c)return;i.selectNodeContents(t);let f=[...i.getClientRects()].filter(b=>b.width>.5);if(!f.some(s))return;let h=n.textTransform;h==="uppercase"?c=c.toLocaleUpperCase(o):h==="lowercase"?c=c.toLocaleLowerCase(o):h==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(b,M,x)=>M+x.toUpperCase()));let v=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=v?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let g=e.measureText("Hg\u0130\u015F"),y=g.fontBoundingBoxAscent,C=g.fontBoundingBoxDescent,z=e.measureText(" ").width,w=c.split(" "),p=0;f.forEach((b,M)=>{let x="";if(M===f.length-1)x=w.slice(p).join(" ");else for(;p<w.length;){let A=x?`${x} ${w[p]}`:w[p];if(x&&e.measureText(A).width>b.width+1)break;x=A,p++}if(!x||!s(b))return;let X=M===0&&!v&&/^\s/.test(l)&&b.width-e.measureText(x).width>z*.5?z:0,te=b.top-a+(b.height-(y+C))/2+y;e.fillText(x,b.left-r+X,te)})}var nr;function hu(e,t,n,r){let a=e.getTransform(),o=a.a,s=a.d,i=Math.max(0,Math.floor(t.x*o+a.e)),l=Math.max(0,Math.floor(t.y*s+a.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o+a.e))-i,f=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s+a.f))-l;if(c<1||f<1)return;let h=Math.ceil(r*o*3);nr??=document.createElement("canvas"),nr.width=c+2*h,nr.height=f+2*h;let v=nr.getContext("2d");v&&(v.imageSmoothingEnabled=!1,v.drawImage(e.canvas,i,l,c,f,h,h,c,f),v.drawImage(nr,h,h,1,f,0,h,h,f),v.drawImage(nr,h+c-1,h,1,f,h+c,h,h,f),v.drawImage(nr,0,h,c+2*h,1,0,0,c+2*h,h),v.drawImage(nr,0,h+f-1,c+2*h,1,0,h+f,c+2*h,h),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(i,l,c,f),e.filter=`blur(${r*o}px)`,e.drawImage(nr,i-h,l-h),e.restore())}function mu(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function pu(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let C=new Path2D;return C.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),C}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[a,o=""]=r[1].split(/\s+round\s+/),s=(C,z)=>C.endsWith("%")?parseFloat(C)/100*z:parseFloat(C)||0,i=a.trim().split(/\s+/),l=s(i[0],t.h),c=s(i[1]??i[0],t.w),f=s(i[2]??i[0],t.h),h=s(i[3]??i[1]??i[0],t.w),v=Math.max(0,t.w-h-c),g=Math.max(0,t.h-l-f),y=new Path2D;return y.roundRect(t.x+h,t.y+l,v,g,Math.min(o?s(o.trim().split(/\s+/)[0],Math.min(v,g)):0,v/2,g/2)),y}var Di=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Ao;function gu(e){if(Ao?.of===e)return Ao.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Ao={of:e,is:t},t}function Kn(e,t,n){let{origin:r,region:a,pinnedIn:o,skip:s,onStale:i,cacheKey:l=document.documentElement.className,found:c}=n,f=r.left,h=r.top,v=[],g=p=>!a||p.right>a.left&&p.left<a.right&&p.bottom>a.top&&p.top<a.bottom,y=gu(document.documentElement.lang),C=document.createRange(),z=(p,b,M=!1,x=getComputedStyle(p),X)=>{if(s?.(p)||x.display==="none"||x.visibility==="hidden")return;let te=b*Number(x.opacity);if(te<.01)return;if(!M&&p!==t&&(x.position==="fixed"||x.position==="sticky")){v.push({element:p,opacity:b}),c?.pinned.push(p);return}let A=()=>{let H=/flex|grid/.test(x.display),D=[];for(let k of p.childNodes){if(!(k instanceof Element)){D.push({node:k,childStyle:null,layer:1,z:0});continue}let ee=getComputedStyle(k),N;if(ee.position!=="fixed"&&ee.position!=="sticky"&&ee.display!=="contents"&&(N=k.getBoundingClientRect(),Di(N)||!g(N)))continue;let[I,V]=mu(ee,H);D.push({node:k,childStyle:ee,layer:I,z:V,rect:N})}D.sort((k,ee)=>k.layer-ee.layer||k.z-ee.z);for(let{node:k,childStyle:ee,rect:N}of D)ee?z(k,te,!1,ee,N):k.nodeType===Node.TEXT_NODE&&(e.globalAlpha=te,fu(e,k,x,f,h,y,g,C))};if(x.display==="contents"){A();return}let ne=X??p.getBoundingClientRect();if(Di(ne)||!g(ne))return;if(c){if(M)c.touched=!0;else if(!c.loose){let H=p.style;c.loose=x.animationName!=="none"||x.backgroundImage!=="none"&&x.backgroundAttachment.includes("fixed")||!!H&&!!(H.transform||H.translate||H.rotate||H.scale)}}let be={x:ne.left-f,y:ne.top-h,w:ne.width,h:ne.height},ve=pu(x.clipPath,be);ve&&(e.save(),e.clip(ve));try{w(p,x,ne,be,te,A)}finally{ve&&e.restore()}},w=(p,b,M,x,X,te)=>{let A=Math.min(parseFloat(b.borderTopLeftRadius)||0,M.width/2,M.height/2),ne=/blur\(([\d.]+)px\)/.exec(b.backdropFilter);ne&&hu(e,x,A,Number(ne[1])),e.globalAlpha=X;let be=b.backgroundClip!=="text";if(be&&Hr(b.backgroundColor)&&(e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,A),e.fillStyle=b.backgroundColor,e.fill()),be&&b.backgroundImage!=="none"){let D={...x};a&&(D.x=Math.max(x.x,a.left-f),D.y=Math.max(x.y,a.top-h),D.w=Math.min(x.x+x.w,a.right-f)-D.x,D.h=Math.min(x.y+x.h,a.bottom-h)-D.y);let k=b.backgroundAttachment.includes("fixed")?{x:-f,y:-h,w:innerWidth,h:innerHeight}:x;e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,A),e.clip(),du(e,b,k,D,i),e.restore()}let ve=parseFloat(b.borderTopWidth)||0;if(ve>0&&b.borderTopStyle!=="none"&&Hr(b.borderTopColor)&&(e.beginPath(),e.roundRect(x.x+ve/2,x.y+ve/2,x.w-ve,x.h-ve,Math.max(0,A-ve/2)),e.lineWidth=ve,e.strokeStyle=b.borderTopColor,e.setLineDash(b.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),p instanceof SVGSVGElement){iu(e,p,b.color,x,i,l);return}if(p instanceof HTMLCanvasElement){p.width&&p.height&&Mr(p)&&e.drawImage(p,x.x,x.y,x.w,x.h);return}if(p instanceof HTMLImageElement){let D=p.currentSrc||p.src;if(!D)return;let k=p.complete&&p.naturalWidth&&Mr(p,D)?p:Ii(D);Fo(k,i)&&Mr(k,D)&&Ai(e,k,k.naturalWidth,k.naturalHeight,x,A,b);return}if(p instanceof HTMLVideoElement){p.readyState>=2&&p.videoWidth&&Mr(p,p.currentSrc)&&Ai(e,p,p.videoWidth,p.videoHeight,x,A,b);return}let H=p!==t&&b.overflow!=="visible"&&p!==document.body&&p!==document.documentElement;H&&(e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,A),e.clip()),te(),H&&e.restore()};z(t,1);for(let p=0;p<v.length;p++){if(o){let b=v[p].element.getBoundingClientRect();if(!(b.right>o.left&&b.left<o.right&&b.bottom>o.top&&b.top<o.bottom))continue}z(v[p].element,v[p].opacity,!0)}e.globalAlpha=1}function Sa(e,t,n,r,a){Kn(e,t,{...a,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function It(e,t,{omega:n,zeta:r},a){let o=e.x-t;if(r>.9995){let l=e.v+n*o,c=Math.exp(-n*a);e.x=t+(o+l*a)*c,e.v=(e.v-n*l*a)*c}else{let l=n*Math.sqrt(1-r*r),c=(e.v+r*n*o)/l,f=Math.exp(-r*n*a),h=Math.cos(l*a),v=Math.sin(l*a),g=(o*h+c*v)*f;e.x=t+g,e.v=f*l*(c*h-o*v)-r*n*g}let s=Math.max(1,Math.abs(t)),i=Math.abs(e.x-t)<5e-4*s&&Math.abs(e.v)<.005*s;return i&&(e.x=t,e.v=0),!i}var Xr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ct={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Bo={...Xr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},bu={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},_i={...Xr,stack:3.5,hold:.5},om={...Bo,stack:_i.stack,hold:_i.hold},gn={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},un={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},yt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},jn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function zo(e){return jn.on?Math.min(Math.max(jn.reach*e,jn.reachMin),Math.max(jn.reachMin,jn.reachMax)):0}var On={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},No=new WeakSet;var Gi=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Oi(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var ht=(e,t,n)=>e+(t-e)*n,K=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Fn=(e,t,n)=>{let r=K((n-e)/(t-e));return r*r*(3-2*r)},rr=(e,t,n)=>[ht(e[0],t[0],n),ht(e[1],t[1],n),ht(e[2],t[2],n)],$i=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,vu=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function dr(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(vu(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Er=120,Ui=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],wu=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,xu=`#version 300 es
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
`;function yu(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(u,d)=>{let T=t.createShader(u);return T?(t.shaderSource(T,d),t.compileShader(T),T):null},r=n(t.VERTEX_SHADER,wu),a=n(t.FRAGMENT_SHADER,xu),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){for(let u of[r,a])t.getShaderParameter(u,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(u));return null}t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i=()=>{let u=document.createElement("canvas");return{canvas:u,ctx:u.getContext("2d")}},l=u=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,u?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=u=>{let d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),l(u),u&&t.generateMipmap(t.TEXTURE_2D),d},f=i(),h=(u,d,T,S)=>{let m=d.width,E=d.height;if(!u.tex||u.w!==m||u.h!==E?(u.tex&&t.deleteTexture(u.tex),u.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,u.tex),l(T),t.texStorage2D(t.TEXTURE_2D,T?Math.floor(Math.log2(Math.max(m,E)))+1:1,t.RGBA8,m,E),u.w=m,u.h=E,S=null):t.bindTexture(t.TEXTURE_2D,u.tex),S&&f.ctx){let L=Math.min(m,Math.max(f.canvas.width,S.w)),q=Math.min(E,Math.max(f.canvas.height,S.h));(f.canvas.width!==L||f.canvas.height!==q)&&(f.canvas.width=L,f.canvas.height=q),S={x:Math.min(S.x,m-L),y:Math.min(S.y,E-q),w:L,h:q};let $=f.ctx;$.globalCompositeOperation="copy",$.imageSmoothingEnabled=!1,$.drawImage(d,S.x,S.y,S.w,S.h,0,0,S.w,S.h),t.texSubImage2D(t.TEXTURE_2D,0,S.x,E-S.y-S.h,t.RGBA,t.UNSIGNED_BYTE,f.canvas)}else S=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,d);return T&&t.generateMipmap(t.TEXTURE_2D),S??null},v=i(),g=i();if(!v.ctx||!g.ctx)return null;let y=12,C=new Map,z=0,w=(u,d)=>{let T=i();return T.canvas.width=u,T.canvas.height=d,T},p=(u,d,T,S)=>{let m=`${u}x${d}|${T}x${S}`,E=C.get(m);if(!E){if(C.size>=y){let L="",q=1/0;for(let[J,F]of C)F.used<q&&([L,q]=[J,F.used]);let $=C.get(L);for(let J of $?[$.back,$.front]:[])J&&(J.canvas.width=J.canvas.height=0);C.delete(L)}C.set(m,E={back:w(u,d),front:null,used:0})}return T&&!E.front&&(E.front=w(T,S)),E.used=++z,E},b={most:2},M=(u,d)=>{let T=u.refraction;if(!T||u.blob?.material||K(T.blurMix??1)<1)return 0;let S=Math.max(0,T.blur??0)*Math.min(1,Math.max(.05,u.tune?.frostEdge??1))*d;return S>0?K(Math.floor(Math.log2(S*.8)-.5),0,b.most):0},x=new Map,X=i();if(!X.ctx)return null;let te=[],A=new Map,ne=.5,be=400,ve=2e3,H=!1,D=!1,k={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,k.front),t.activeTexture(t.TEXTURE0);let ee=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2);let N={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3);let I=t.getUniformLocation(o,"uFrostPass"),V=0,Z={tex:null,fbo:null,w:0,h:0,broken:!1},Re=(u,d)=>{if(Z.broken)return!1;if(Z.tex&&Z.w>=u&&Z.h>=d)return!0;let T=Math.max(Z.w,u),S=Math.max(Z.h,d);return Z.tex&&t.deleteTexture(Z.tex),Z.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z.tex),l(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,T,S),Z.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,Z.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Z.tex,0),Z.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),Z.w=T,Z.h=S,!Z.broken},fe=new Map,_=u=>(fe.has(u)||fe.set(u,t.getUniformLocation(o,u)),fe.get(u)??null),j=[],ce=[],ke=[],R=(u,d,T,S,m)=>{ce.push(u),ke.push(T===void 0?1:S===void 0?2:m===void 0?3:4),j.push(d,T??0,S??0,m??0)},Le=new Map,Ae=()=>{for(let u=0;u<ce.length;u++){let d=u*4,T=j[d],S=j[d+1],m=j[d+2],E=j[d+3],L=Le.get(ce[u]);if(L&&L[0]===T&&L[1]===S&&L[2]===m&&L[3]===E)continue;L?[L[0],L[1],L[2],L[3]]=[T,S,m,E]:Le.set(ce[u],L=[T,S,m,E]);let q=_(ce[u]);ke[u]===1?t.uniform1f(q,T):ke[u]===2?t.uniform2f(q,T,S):ke[u]===3?t.uniform3f(q,T,S,m):t.uniform4f(q,T,S,m,E)}},Fe=new WeakMap,Ye=new Set,Ne=window.matchMedia("(prefers-reduced-motion: reduce)"),rt=!1,st=document.createElement("canvas");st.width=st.height=1;let O=st.getContext("2d",{willReadFrequently:!0}),G=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,oe=new Map,it=u=>{if(!O)return[1,1,1,1];let d=G.test(u)&&!/currentcolor/i.test(u),T=d?oe.get(u):void 0;if(T)return[T[0],T[1],T[2],T[3]];let S=document.createElement("span");S.style.color=u,document.body.appendChild(S);let m=getComputedStyle(S).color;S.remove(),O.clearRect(0,0,1,1),O.fillStyle=m,O.fillRect(0,0,1,1);let[E,L,q,$]=O.getImageData(0,0,1,1).data;return d&&(oe.size>400&&oe.clear(),oe.set(u,[E/255,L/255,q/255,$/255])),[E/255,L/255,q/255,$/255]},P={x:0,y:0,active:!1,moved:!1,mix:0},ue={x:0,y:0,over:null,id:-1},Se=new Map,ze=!1,Rt=u=>u.canvas.parentElement,Yt=u=>!!u.blob&&Math.abs(ue.x-(u.sx-u.bodyX+u.blob.x))<=u.blob.hx&&Math.abs(ue.y-(u.sy+u.blob.y))<=u.blob.hy,tt=(u,d)=>{if((Math.abs(ue.x-d.sx)>d.hx||Math.abs(ue.y-d.sy)>d.hy)&&!Yt(d))return!1;if(d.free)return!0;let T=Rt(u);return!!T&&ue.over instanceof Node&&T.contains(ue.over)&&!T.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ge=u=>{let d=Rt(u);for(let[T,S]of Se){let m=Rt(T);if(T!==u&&!S.free&&T.visible&&d&&m&&m!==d&&d.contains(m)&&tt(T,S))return!1}return!0},vt=(u,d,T)=>{let S=Se.get(u);if(!S)return!1;let m=S.press||S.key,E=gn.on&&m?gn.press:0;if(T){let L=S.glow.x!==E;return S.glow.x=E,S.glow.v=0,L}return It(S.glow,E,m?{omega:2*Math.PI/Math.max(gn.rise,.01),zeta:K(1-gn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(gn.fade,.01),zeta:1},d)},nt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",pt=new Map,Gt=(u,d=!1)=>{if(d)return{...Gt(u),...bu};if(u<=0)return Xr;if(u>=1)return Bo;let T={...Xr};for(let S of Object.keys(T))T[S]=ht(Xr[S],Bo[S],u);return T},Ot=(u,d,T,S,m,E=!1,L=!1)=>{let q=Rt(u);if(!q)return null;let $=pt.get(u);$||pt.set(u,$={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let J=q.getBoundingClientRect();$.glow.x<.08&&($.spread.x=$.spread.v=0),$.x=d===void 0?0:K(d-(J.left+J.width/2),-J.width/2,J.width/2),$.y=T===void 0?0:K(T-(J.top+J.height/2),-J.height/2,J.height/2),$.choice=!!S,$.halo=E,$.brief=L,$.height=(S??m??q).offsetHeight,$.small=S?0:1-Fn(2,2.4,(m??q).offsetWidth/Math.max($.height,1));let F=Gt($.small,$.brief);return $.level=Math.min(Math.max($.glow.x,0)+(S?F.select:1),F.stack),$.hold=F.hold,Ke(),$},Be=(u,d,T)=>{let S=pt.get(u);if(!S)return!1;if(T){let J=S.glow.x!==0;return S.glow.x=S.glow.v=S.spread.x=S.spread.v=S.hold=0,J}let m=S.by!==-1||S.key||S.hold>0,E=S.hold>0;S.hold=Math.max(0,S.hold-d);let L=Gt(S.small,S.brief),q=It(S.glow,m?S.level:0,{omega:m?L.riseSpeed:L.fadeSpeed,zeta:1},d),$=It(S.spread,m||S.glow.x>.004?1:0,{omega:L.spreadSpeed,zeta:1},d);return E||q||$&&S.glow.x>.004},gt=u=>{let d=pt.get(u);if(!d||d.glow.x<=.004)return;let T=Gt(d.small,d.brief),S=Math.max(.5,u.grow??1),m=K(d.spread.x),E=d.choice?T.selectReach+T.selectSpread*m:T.reach+T.spread*m;return{x:d.x/S,y:d.y/S,r:d.height*E,amount:Math.max(0,d.glow.x)*T.amount,blob:1,halo:d.halo?{around:"body",amount:T.halo}:void 0}},Ct=new Map,yn=u=>{let d=Ct.get(u);return d||Ct.set(u,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},$t=(u,d)=>{let T=u.getBoundingClientRect();return{x:T.left+T.width/2-d.x.x,y:T.top+T.height/2-d.y.x}},Tn=(u,d)=>{d.by=null,u.held=!1},kn=(u,d,T)=>{let S=Ct.get(u);if(!S&&u.grow===void 0)return!1;let m=Rt(u);if(!m)return!1;let E=S??yn(u);E.by&&(u.pull!==!0||!yt.on)&&Tn(u,E);let L=1,q=1,$=!1;if(T)E.x.x=E.x.v=E.y.x=E.y.v=E.driftX=E.driftY=0;else if(E.by||E.x.x!==0||E.y.x!==0||E.x.v!==0||E.y.v!==0||E.driftX!==0||E.driftY!==0){let zt=Math.max(m.offsetWidth,1),Dt=Math.max(m.offsetHeight,1),Mt=Math.max(zt,Dt),Pt=Mt<=yt.smallUntil,Ve=0,Y=0,U=E.by;if(U){let de=$t(m,E),We=Pt?U.nowX-U.x-(de.x-U.cx):U.nowX-K(U.nowX,de.x-zt/2,de.x+zt/2),xe=Pt?U.nowY-U.y-(de.y-U.cy):U.nowY-K(U.nowY,de.y-Dt/2,de.y+Dt/2),Ue=Pt?yt.smallReach+yt.smallReachPerPx*Mt:Math.min(yt.reachMax,yt.reach+yt.reachPerPx*Mt);Ve=Oi(We,Ue,yt.resistance),Y=Oi(xe,Ue,yt.resistance),d>0&&(E.driftX+=((de.x-U.lastX)/d-E.driftX)*Math.min(1,d*yt.driftIn),E.driftY+=((de.y-U.lastY)/d-E.driftY)*Math.min(1,d*yt.driftIn)),U.lastX=de.x,U.lastY=de.y}else E.driftX=Math.abs(E.driftX)<1?0:E.driftX*Math.exp(-d*yt.driftOut),E.driftY=Math.abs(E.driftY)<1?0:E.driftY*Math.exp(-d*yt.driftOut);let ae=U?{omega:2*Math.PI/(yt.follow+yt.followPerPx*U.size),zeta:1}:{omega:2*Math.PI/yt.release,zeta:1-yt.releaseBounce},Ee=It(E.x,Ve,ae,d),$e=It(E.y,Y,ae,d),je=Pt?yt.smallStretchMax:yt.stretchMax,ie=(de,We,xe)=>Math.min(je,yt.stretch*Math.abs(de.x)/We+yt.stretchPerSpeed*Math.abs(de.v)+yt.stretchPerDrift*Math.abs(xe)),at=ie(E.x,zt,E.driftX),De=ie(E.y,Dt,E.driftY);L=(1+at)/Math.sqrt(1+De),q=(1+De)/Math.sqrt(1+at),$=!!U||Ee||$e||E.driftX!==0||E.driftY!==0}let J=Math.abs(E.x.x)>.01||Math.abs(E.y.x)>.01,F=`${E.x.x.toFixed(3)}px`,Ce=`${E.y.x.toFixed(3)}px`,ge=J?E.own?`calc(${E.own[0]} + ${F}) calc(${E.own[1]??"0px"} + ${Ce})`:`${F} ${Ce}`:"",re=u.grow??1,Xe=Math.abs(L-1)<1e-4&&Math.abs(q-1)<1e-4,St=Xe?re===1?"":re.toFixed(4):`${(re*L).toFixed(5)} ${(re*q).toFixed(5)}`;(ge!==E.moved||St!==E.scaled)&&($=!0),ge!==E.moved&&(m.style.translate=E.moved=ge),St!==E.scaled&&(m.style.scale=E.scaled=St);let pe=u.pulled??(u.pulled={x:0,y:0,sx:1,sy:1});return pe.x=J?E.x.x:0,pe.y=J?E.y.x:0,pe.sx=Xe?1:L,pe.sy=Xe?1:q,$},B=u=>{let d=P.x-u.screenX,T=P.y-u.screenY,S=Math.hypot(d,T),m=u.cursorLight?P.mix:0;return{aim:m>0&&S>.5?Math.round(Math.atan2(T,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:m}},Me=(u,d)=>{let T=gn.on&&d.pointerLight!==!1?K(u.glow.x):0;if(T<=0)return null;let S=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],m=u.onBlob&&u.blob?Math.max(u.blob.hx,u.blob.hy):Math.max(d.hx,d.hy),E=K(gn.size*2*m,gn.sizeMin,Math.max(gn.sizeMin,gn.sizeMax));return[u.x,u.y,E,T*K(ht(gn.strengthDark,gn.strength,Fn(.25,.6,S)))]},le=4,Oe=Array.from({length:le},(u,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(T=>`${T}[${d}]`)),_e=Array.from({length:le},(u,d)=>`uNearPair[${d}]`),Ze=Oe[0].length*4+2,he=u=>u.refraction?u.strength*Math.max(0,u.tune?.mirror??1)*K((1-u.refraction.frost)/.4):0,we=u=>{let d=u.reflection?K(u.reflection.height*ct.reach,ct.reachMin,Math.max(ct.reachMin,ct.reachMax)):0;return{deep:Math.max(.01,ct.depth)*Math.max(1,Math.min(u.hx,u.hy,d||1/0)),reach:he(u)>0&&u.reflection?d:0,soft:Math.max(0,ct.soft)*d}},me=new Map,ut=new Set,Tt=!1,Sn=(u,d)=>{let T=Rt(u);if(!T||!d||d.width<2||d.height<2)return null;let S=d.scale&&d.scale>0?d.scale:1,m=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),E=d.refraction?(d.band??0)*d.unit:0;return{v:u,m:d,host:T,g:S,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*S,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*S,hy:Math.max(d.hy,.5*d.unit)*S,r:m*S,fr:Math.min(Math.max(m,E),Math.max(0,Math.min(d.hx,d.hy)-.5))*S,rest:Er*d.unit*S,du:d.unit*S}},sn=(u,d,T,S,m)=>{let E=1/u.du,L=d.m,q=L.refraction,$=L.border?Math.max(0,L.borderWidth??1):0,J=L.border??L.color;m.push((d.x-u.sx)*E,(d.y-u.sy)*E,d.hx*E,d.hy*E),m.push(d.r*E,d.fr*E,Math.max(T*E,.001),Math.max(L.bevel,2)*d.du*E),m.push(L.color[0],L.color[1],L.color[2],q?K(q.frost):0),m.push(J[0],J[1],J[2],$>0?K(L.borderAlpha??1):0),m.push((q?.refract??0)*d.du*E,q?1:0,$*d.g*E,B(L).aim),m.push(L.shadow*L.strength,L.shadowSoftness*d.du*E,L.shadowOffset*d.du*E,d.du*E);let F=we(L),Ce=he(u.m);m.push(F.deep*d.g*E,F.reach*d.g*E,F.soft*d.g*E,Ce>0?he(L)/Ce:0);let ge=L.glow??gt(d.v);ge?m.push((d.sx+ge.x*d.g-u.sx)*E,(d.sy+ge.y*d.g-u.sy)*E,ge.r*d.g*E,Math.max(0,ge.amount)):m.push(0,0,1,0);let re=Se.get(d.v),Xe=re?Me(re,L):null;Xe?m.push((d.sx+Xe[0]*d.g-u.sx)*E,(d.sy+Xe[1]*d.g-u.sy)*E,Xe[2]*d.g*E,Xe[3]):m.push(0,0,1,0),m.push(u.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,S)},Pe=u=>{let d=[],T=new Set;for(let L of Ye){if(L.button!==!0||!L.visible)continue;T.add(L);let q=u.get(L);q===void 0&&u.set(L,q=L.lens(!1));let $=Sn(L,q);$&&d.push($)}ut=T;let S=new Set,m=new Set,E=new Set;for(let L of d){let q=[];for(let ge of d){if(ge===L||L.host.contains(ge.host)||ge.host.contains(L.host))continue;let re=zo(Math.min(L.rest,ge.rest));if(re<=0)continue;let Xe=Math.max(Math.abs(ge.x-L.x)-L.hx-ge.hx,Math.abs(ge.y-L.y)-L.hy-ge.hy),St=re*(1-Fn(.5,1,Xe/re));St>.05&&q.push({b:ge,gap:Xe,k:St,join:(1-Fn(re/4,re/2,Xe))*K(jn.light)})}q.sort((ge,re)=>ge.gap-re.gap);let $=[],J=[];for(let{b:ge,k:re,join:Xe}of q.slice(0,le))sn(L,ge,re,Xe,$),J.push(ge.host);let F=me.get(L.v);((F?.length??0)!==$.length||$.some((ge,re)=>ge!==F[re]))&&S.add(L.v),$.length?(me.set(L.v,$),E.add(L.v)):me.delete(L.v);let Ce=L.v.near??[];(Ce.length!==J.length||J.some(ge=>!Ce.includes(ge)))&&(L.v.near=J.length?J:void 0,m.add(L.v))}for(let L of[...me.keys()])E.has(L)||(me.delete(L),S.add(L));return{changed:S,regrouped:m}},Wt={grain:32,most:.85},kt=(u,d,T,S,m,E)=>{let L=d.refraction;if(!L?.part||E||(L.blur??0)>0||(L.radial??0)>0||L.bezel&&L.bezel.depth>0||L.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||u.button===!0&&jn.on&&me.get(u)?.length)return null;let q=d.unit,$=L.magnify>=0?1:1/(1+L.magnify),J=Math.max(d.hx,q/2)+2,F=Math.max(d.hy,q/2)+2,Ce=Math.abs(L.refract)*(1+.35*Math.abs(L.dispersion))*q,ge=Math.max(L.blurCenter,L.blurEdge)+Math.log2(Math.max(q*T/2.27,.001)),re=2**(Math.ceil(Math.max(ge,0))+2)+4,Xe=(Mt,Pt,Ve)=>{let Y=Math.max(0,Math.floor(K(Mt*T,0,Ve)-re)),U=Math.min(Ve,Math.ceil(K(Pt*T,0,Ve)+re)),ae=Math.min(Ve,Math.ceil((U-Y)/Wt.grain)*Wt.grain);return[Math.max(0,Math.min(Y,Ve-ae)),ae]},[St,pe]=Xe(d.cx+Math.min(0,$*(d.bodyX-J))-Ce,d.cx+Math.max(0,$*(d.bodyX+J))+Ce,S),[zt,Dt]=Xe(d.cy-$*F-Ce,d.cy+$*F+Ce,m);return pe*Dt<Wt.most*S*m?{x:St,y:zt,w:pe,h:Dt}:null},wt=(u,d)=>!u||!!d&&u.x<=d.x&&u.y<=d.y&&u.x+u.w>=d.x+d.w&&u.y+u.h>=d.y+d.h,Ut={pad:3,most:.85},Lt=(u,d,T,S,m,E)=>{if(m||E||u.blob||u.droplet&&u.droplet.r>0||u.droplets?.length)return null;let L=u.unit,q=Math.max(u.hx/L,.5),$=Math.max(u.hy/L,.5),J=q,F=$,Ce=$;if(u.shadow*u.strength>0){let Mt=u.shadowSoftness,Pt=u.shadowOffset;if(!(Mt>0)||!Number.isFinite(Pt))return null;J=q+1.5*Mt,F=$+Math.max(0,Mt-Pt,1.5*Mt-1.6*Pt),Ce=$+Math.max(0,Mt+Pt,1.5*Mt+1.6*Pt)}let ge=L*d,re=(u.cx+u.bodyX)/L,Xe=u.cy/L,St=Math.max(0,Math.floor((re-J)*ge)-Ut.pad),pe=Math.min(T,Math.ceil((re+J)*ge)+Ut.pad),zt=Math.max(0,Math.floor((Xe-F)*ge)-Ut.pad),Dt=Math.min(S,Math.ceil((Xe+Ce)*ge)+Ut.pad);return pe>St&&Dt>zt&&(pe-St)*(Dt-zt)<Ut.most*T*S?{x:St,y:zt,w:pe-St,h:Dt-zt}:null},Ht=(u,d,T,S)=>{let m=S!==void 0?S:u.lens(d),E=Fe.get(u);if(E||Fe.set(u,E={sent:[],box:""}),!m||m.width<2||m.height<2){u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height),E.sent.length=0;return}let L=`${m.left}|${m.top}|${m.width}|${m.height}`;if(L!==E.box){E.box=L;let Q=u.canvas.style;Q.left=`${m.left}px`,Q.top=`${m.top}px`,Q.width=`${m.width}px`,Q.height=`${m.height}px`}let q=Math.min(window.devicePixelRatio||1,2),$=Math.max(2,Math.round(m.width*q)),J=Math.max(2,Math.round(m.height*q));(u.canvas.width!==$||u.canvas.height!==J)&&(u.canvas.width=$,u.canvas.height=J,E.sent.length=0);let F=m.unit,Ce=m.refraction,ge=!0,re,Xe,St=!!Ce&&Ce.paint.length>1,pe=M(m,q),zt=Ce?.part?kt(u,m,q,$,J,pe):null;if(Ce){re=x.get(u),re||x.set(u,re={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let Q=performance.now(),bt=re.w===$&&re.h===J&&re.skip===pe,lt=wt(re.held,zt);if(ge=!T&&bt&&lt&&Q-re.at<ee,!ge){let ot=pe?Math.max(2,Math.ceil($/2**pe)):$,Cn=pe?Math.max(2,Math.ceil(J/2**pe)):J,Xt=p(ot,Cn,St?$:0,St?J:0);Xt.back.ctx.setTransform(1,0,0,1,0,0),Xt.back.ctx.clearRect(0,0,ot,Cn),pe?Xt.back.ctx.setTransform(ot/m.width,0,0,Cn/m.height,0,0):Xt.back.ctx.setTransform(q,0,0,q,0,0),St&&Xt.front&&(Xt.front.ctx.setTransform(1,0,0,1,0,0),Xt.front.ctx.clearRect(0,0,$,J),Xt.front.ctx.setTransform(q,0,0,q,0,0)),ge=Ce.paint(Xt.back.ctx,(Xt.front??g).ctx)===!1&&bt&&lt,ge||(Xe=Xt,re.w=$,re.h=J,re.skip=pe,re.at=Q)}}j.length=ce.length=ke.length=0;let Dt=Ce?K((1-Ce.frost)/.4):0,Mt=m.strength*Math.max(0,m.tune?.mirror??1)*Dt,Pt=Mt>.001?m.reflection:void 0;if(d&&m.reflection&&!Pt){let Q=A.get(u);Q&&(Q.due=!0)}let Ve;if(Pt){let Q=A.get(u);Q||A.set(u,Q={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let bt=Q,lt=K(Pt.height*ct.reach,ct.reachMin,Math.max(ct.reachMin,ct.reachMax)),ot=Math.max(2,Math.ceil((m.width+2*lt)*ne)),Cn=Math.max(2,Math.ceil((m.height+2*lt)*ne)),Xt=performance.now();if((d||Pt.live&&T||Q.w!==ot||Q.h!==Cn||Q.reach!==lt)&&(Q.due=!0),Q.due&&Q.w&&H&&!Pt.live&&Xt-Q.at<ve)Q.busy=!0;else if(Q.due&&Q.w&&Xt-Q.at<be)Q.timer||(Q.timer=window.setTimeout(()=>{bt.timer=0,A.get(u)===bt&&(u.repaint=!0,Ke())},be-(Xt-Q.at)));else if(Q.due){Q.due=!1,(X.canvas.width!==ot||X.canvas.height!==Cn)&&(X.canvas.width=ot,X.canvas.height=Cn);let pn=X.ctx;pn.setTransform(1,0,0,1,0,0),pn.clearRect(0,0,ot,Cn),pn.setTransform(ne,0,0,ne,lt*ne,lt*ne),Pt.paint(pn,lt),Ve=Q,Q.w=ot,Q.h=Cn,Q.at=Xt,Q.left=m.left,Q.top=m.top,Q.reach=lt,te.push(Q),ge=!1}R("uAroundBox",(Q.left-m.left-Q.reach)/F,(Q.top-m.top-Q.reach)/F,Q.w/ne/F,Q.h/ne/F),R("uAroundScale",ne*F),R("uReach",lt/F)}else R("uAroundBox",0,0,1,1),R("uAroundScale",1),R("uReach",0);R("uTextured",Ce?1:0),R("uRefract",Ce?.refract??0),R("uMag",Ce?.magnify??0),R("uDisp",Ce?.dispersion??0),R("uBlurCenter",Ce?.blurCenter??0),R("uBlurEdge",Ce?.blurEdge??0),R("uBlurShift",Math.log2(Math.max(F*q/2.27,.001))),R("uFrost",Ce?.frost??0),R("uBackSkip",pe),R("uFrostBlur",Math.max(0,Ce?.blur??0)/F),R("uFrostMix",K(Ce?.blurMix??1));let Y=Math.max(0,Ce?.radial??0);R("uRadial",Y*window.innerWidth/F,Y*window.innerHeight/F);let U=Ce?.bezel&&Ce.bezel.depth>0?Ce.bezel:void 0;R("uBezel",U?U.depth/F:0,U?U.bend/F:0,U?K(U.zoom??1,.25,8):1,U?Math.max(0,U.split??0):0),R("uBezelShine",U?K(U.shine??0):0),R("uCssPx",1/F),R("uSize",$,J),R("uUnit",F*q),R("uDevicePx",1/(F*q)),R("uCenter",m.cx/F,m.cy/F),R("uHalf",Math.max(m.hx/F,.5),Math.max(m.hy/F,.5));let ae=Math.max(0,Math.min(m.radius,m.hx-.5,m.hy-.5)/F);R("uRadius",ae);let Ee=Ce?U?U.depth/F:m.band??0:0;R("uBand",Ee);let $e=Q=>Math.min(Math.max(Q,Ee),Math.max(0,(Math.min(m.hx,m.hy)-.5)/F));R("uFieldRadius",$e(ae));let[je,ie,at,De]=m.corners?m.corners.map(Q=>Math.max(0,Math.min(Q,m.hx-.5,m.hy-.5)/F)):[ae,ae,ae,ae];R("uCorners",je,ie,at,De),R("uFieldCorners",$e(je),$e(ie),$e(at),$e(De)),R("uBodyX",m.bodyX/F),R("uDrop",(m.droplet?.x??0)/F,(m.droplet?.r??0)/F,(m.droplet?.k??0)/F);let de=m.droplets,We=de?Math.min(Ui.length,de.length):0;R("uDropCount",We);for(let Q=0;Q<We;Q++)R(Ui[Q],de[Q].x/F,de[Q].y/F,de[Q].r/F,de[Q].k/F);let xe=m.blob;R("uBlob",(xe?.x??0)/F,(xe?.y??0)/F,(xe?.hx??0)/F,(xe?.hy??0)/F),R("uBlobShape",(xe?.r??0)/F,(xe?.k??0)/F),R("uBlobNeck",(xe?.neck?.x??0)/F,(xe?.neck?.w??0)/F),R("uBlobFade",xe?.fade?.amount??0,xe?.fade?.reach??.5);let Ue=xe?.material;R("uBlobMat",K(Ue?.frost??0),Math.max(0,Ue?.blur??0)/F,Math.max(.05,Ue?.bendCurve??1.6),.35*Math.max(.05,Ue?.bendDepth??1)),R("uBlobLine",Math.max(0,Ue?.borderWidth??0)/F,K(Ue?.borderAlpha??0),Ue?1:0,K(Ue?.borderShade??1));let Qe=Ue?.color??m.color;R("uBlobLook",Qe[0],Qe[1],Qe[2],Math.max(0,Ue?.saturation??m.tune?.saturation??1)),R("uBevel",Math.max(m.bevel,2));let He=m.tune??{};R("uRim",.55*m.strength*(He.rim??1)),R("uCaustic",.08*m.strength*(He.caustic??1)),R("uInner",.1*m.strength*(He.inner??1)),R("uTopRefl",.3*m.strength*(He.reflection??1)),R("uTopBase",.02*m.strength*(He.reflection??1)),R("uRimWidth",Math.max(.05,He.rimWidth??1)),R("uFresnel",.02*(He.fresnel??1));let Je=m.reflection?K(m.reflection.height*ct.reach,ct.reachMin,Math.max(ct.reachMin,ct.reachMax)):0,hn=Math.max(.01,ct.depth)*Math.max(1,Math.min(m.hx,m.hy,Je||1/0))/F;R("uMirror",K(ct.line)*Mt,ct.band*Mt,hn,K(ct.dim)),R("uSoft",Math.max(0,ct.soft)*Je/F);let mn=Math.max(ct.near+ct.mid+ct.far,.001);R("uSeen",ct.near/mn,ct.mid/mn,ct.far/mn,Math.max(0,ct.gain)),R("uBounce",Math.max(0,ct.bounce),K(ct.tint)*Dt),R("uFall",Math.max(.05,ct.fall)),R("uUnder",Math.max(0,ct.under),Math.max(ct.under+.001,ct.underFull)),R("uBendCurve",Math.max(.05,He.bendCurve??1.6)),R("uEdgeBand",.35*Math.max(.05,He.bendDepth??1)),R("uSaturation",Math.max(0,He.saturation??1)),R("uFrostEdge",Math.max(.05,He.frostEdge??1)),R("uShadow",m.shadow*m.strength),R("uShadowSoft",m.shadowSoftness),R("uShadowOffset",m.shadowOffset),R("uShadowFlush",m.shadowFlush?1:0),R("uSurface",...m.surface),R("uColor",...m.color),R("uEdgeClear",m.edgeClear),R("uBorder",...m.border??m.color);let Mn=m.outline&&m.outline.alpha>0?Math.max(0,m.outline.width):0;R("uBorderWidth",m.border?(Math.max(0,m.borderWidth??1)+Mn)/F:0),R("uOutline",...m.outline?.color??m.color,Mn?K(m.outline.alpha):0),R("uOutlineWidth",Mn/F),R("uBorderAlpha",K(m.borderAlpha??1));let{aim:zn,mix:Xn}=B(m);R("uLightDir",Math.cos(zn),Math.sin(zn)),R("uLightMix",Xn);let Jt=m.glow??gt(u);R("uGlow",(Jt?.x??0)/F,(Jt?.y??0)/F,(Jt?.r??0)/F,Math.max(0,Jt?.amount??0)),R("uGlowHalo",Jt?.halo?Jt.halo.around==="blob"&&xe?2:1:0,K(Jt?.halo?.amount??0)),R("uGlowBlob",K(Jt?.blob??1));let et=Se.get(u),En=m.lightOf&&m.lightOf!==u?Se.get(m.lightOf):void 0;if(En)et={...En,x:En.x+En.sx-En.bodyX-m.screenX,y:En.y+En.sy-m.screenY};else if(gn.on&&m.pointerLight!==!1){if(!et){let bt=Rt(u);et={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!bt&&getComputedStyle(bt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Se.set(u,et)}et.sx=m.screenX+m.bodyX,et.sy=m.screenY,et.hx=m.hx,et.hy=m.hy,et.bodyX=m.bodyX,et.blob=xe?{x:xe.x,y:xe.y,hx:xe.hx,hy:xe.hy}:null;let Q=et.press||ue.id!==-1&&tt(u,et)&&Ge(u);Q!==et.press&&(ze=!0,Q&&(et.x=ue.x-m.screenX,et.y=ue.y-m.screenY,et.onBlob=Yt(et)&&(Math.abs(ue.x-et.sx)>et.hx||Math.abs(ue.y-et.sy)>et.hy))),et.press=Q}let Rn=et?Me(et,m):null;Rn?R("uLight",Rn[0]/F,Rn[1]/F,Rn[2]/F,Rn[3]):R("uLight",0,0,1,0);let An=u.button===!0&&jn.on?me.get(u):void 0,cn=An?Math.min(le,An.length/Ze):0;R("uNearCount",cn),cn&&R("uNearFade",Math.max(.01,jn.lightFade));for(let Q=0;Q<cn;Q++){let bt=Oe[Q];for(let lt=0;lt<bt.length;lt++){let ot=Q*Ze+lt*4;R(bt[lt],An[ot],An[ot+1],An[ot+2],An[ot+3])}R(_e[Q],An[Q*Ze+Ze-2],An[Q*Ze+Ze-1])}if(ge&&E.sent.length===j.length&&j.every((Q,bt)=>Q===E.sent[bt]))return;E.sent=j.slice(),(e.width<$||e.height<J)&&(e.width=Math.max(e.width,$),e.height=Math.max(e.height,J)),t.viewport(0,0,$,J),t.activeTexture(t.TEXTURE0),re&&Xe?re.held=h(re.back,Xe.back.canvas,!0,zt):t.bindTexture(t.TEXTURE_2D,re?.back.tex??k.back),t.activeTexture(t.TEXTURE1),re&&Xe?.front&&St?h(re.front,Xe.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,St&&re?.front.tex||k.front),t.activeTexture(t.TEXTURE2),Ve?h(Ve.pic,X.canvas,!0):t.bindTexture(t.TEXTURE_2D,Pt&&A.get(u)?.pic.tex||k.back),Ae();let qt=Ce&&!xe?.material?Math.max(0,Ce.blur??0)*Math.min(1,Math.max(.05,He.frostEdge??1))*q:0,Ft=qt>=N.sigma&&4*m.hx*m.hy*q*q>=N.area?Math.min(N.most,Math.floor(qt/N.texel)):0,dt=Ft>=2?Math.ceil($/Ft)+1:0,Pn=Ft>=2?Math.ceil(J/Ft)+1:0;if(Ft>=2&&Re(dt,Pn)){let Q=1/(Ft*Z.w),bt=1/(Ft*Z.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,k.front),t.bindFramebuffer(t.FRAMEBUFFER,Z.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,dt,Pn),t.uniform4f(I,1,Ft,Q,bt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,$,J),t.bindTexture(t.TEXTURE_2D,Z.tex),t.uniform4f(I,2,Ft,Q,bt),V=2}else V&&(t.uniform4f(I,0,1,0,0),V=0);let xt=Lt(m,q,$,J,cn,!!Jt?.halo);xt&&(t.enable(t.SCISSOR_TEST),t.scissor(xt.x,J-xt.y-xt.h,xt.w,xt.h)),t.drawArrays(t.TRIANGLES,0,3),u.ctx.clearRect(0,0,$,J),xt?(t.disable(t.SCISSOR_TEST),u.ctx.drawImage(e,xt.x,e.height-J+xt.y,xt.w,xt.h,xt.x,xt.y,xt.w,xt.h)):u.ctx.drawImage(e,0,e.height-J,$,J,0,0,$,J),u.drawn?.()},fn=new Set,ln=u=>{let d=!1;for(let T of[...fn])T(u)?d=!0:fn.delete(T);return d},Zt=!1,Ln=0,tn=u=>{let d=Ln?Math.min((u-Ln)/1e3,.03333333333333333):.016666666666666666;Ln=u,Zt=ln(d),Zt?requestAnimationFrame(tn):Ln=0},Nn=()=>{Zt||!fn.size||(Zt=!0,requestAnimationFrame(tn))},nn=0,rn=0,Wn=u=>{if(nn=0,rt)return;let d=rn?Math.min((u-rn)/1e3,1/30):1/60;rn=u;let T=Ne.matches,S=P.active&&!T?1:0,m=P.mix;P.mix+=(S-P.mix)*Math.min(1,d*6),Math.abs(P.mix-S)<.002&&(P.mix=S);let E=P.moved||P.mix!==m;P.moved=!1;let L=P.mix!==S;H=D||L,ln(d)&&(L=H=!0);let q=jn.on;if(!q&&me.size){for(let F of me.keys())F.near=void 0,F.dirty=!0;me.clear()}let $=[],J=Tt;Tt=!1;for(let F of Ye){let Ce=F.step(d,T),ge=kn(F,d,T),re=Ce||ge,Xe=vt(F,d,T),St=Be(F,d,T),pe=Xe||St;(re||pe)&&(L=H=!0);let zt=q&&F.button===!0;if(zt&&F.visible!==ut.has(F)&&(J=!0),!F.visible)continue;let Dt=F.repaint===!0;if(re||pe||F.dirty||Dt||E){let Mt=F.dirty;F.dirty=!1,F.repaint=!1,zt?$.push({v:F,refresh:Mt,repaint:re||Mt||Dt}):Ht(F,Mt,re||Mt||Dt)}}if(q&&($.length||J)){let F=new Map;for(let re of $)F.set(re.v,re.v.lens(re.refresh));let{changed:Ce,regrouped:ge}=Pe(F);for(let re of $)Ht(re.v,re.refresh,re.repaint||ge.has(re.v),F.get(re.v));for(let re of Ce)re.visible&&!$.some(Xe=>Xe.v===re)&&Ht(re,!1,ge.has(re),F.get(re))}if(ze&&(L=!0),ze=!1,L)for(let F of te)F.busy=!0;if(te.length=0,D=L,L)Ke();else{nn||(rn=0);let F=!1;for(let[Ce,ge]of A)ge.busy&&(ge.busy=!1,ge.due=!0,ge.at=0,Ce.repaint=!0,F=!0);F&&Ke()}},Ke=()=>{!nn&&!rt&&(nn=requestAnimationFrame(Wn))},At=()=>{for(let u of Ye)u.dirty=!0;Ke()};window.addEventListener("pointermove",u=>{u.pointerType==="mouse"&&(P.x=u.clientX,P.y=u.clientY,P.active=!0,P.moved=!0,Ke())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{P.active=!1,P.moved=!0,Ke()}),window.addEventListener("pointerdown",u=>{if(!yt.on||u.button!==0||Ne.matches||!(u.target instanceof Node)||No.has(u))return;let d=null,T=null;for(let E of Ye){let L=Rt(E);if(!(E.pull!==!0||!L||!L.contains(u.target)||L.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ct.get(E)?.by)return;(!T||T.contains(L))&&(d=E,T=L)}}if(!d||!T)return;let S=yn(d);if(!S.moved){let E=getComputedStyle(T).translate;S.own=!E||E==="none"?null:E.split(" ")}let m=$t(T,S);S.by={id:u.pointerId,x:u.clientX,y:u.clientY,nowX:u.clientX,nowY:u.clientY,cx:m.x,cy:m.y,lastX:m.x,lastY:m.y,size:Math.max(T.offsetWidth,T.offsetHeight)},S.driftX=S.driftY=0,d.held=!0,Ke()},{passive:!0,capture:!0}),window.addEventListener("pointermove",u=>{for(let d of Ct.values())d.by?.id===u.pointerId&&(d.by.nowX=u.clientX,d.by.nowY=u.clientY,Ke())},{passive:!0,capture:!0});let Qn=u=>{for(let[d,T]of Ct)T.by?.id===u.pointerId&&(Tn(d,T),Ke())};window.addEventListener("pointerup",Qn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Qn,{passive:!0,capture:!0});let Bn=()=>{P.moved=!0,Ke()};window.addEventListener("pointermove",u=>{!gn.on||u.pointerId!==ue.id||(ue.x=u.clientX,ue.y=u.clientY,ue.over=u.target,Bn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{!gn.on||u.button!==0||No.has(u)||(ue.x=u.clientX,ue.y=u.clientY,ue.over=u.target,ue.id=u.pointerId,Bn())},{passive:!0,capture:!0});let er=u=>{if(u.pointerId===ue.id){ue.id=-1;for(let d of Se.values())d.press=!1;Bn()}};window.addEventListener("pointerup",er,{passive:!0,capture:!0}),window.addEventListener("pointercancel",er,{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{if(u.button!==0||No.has(u)||!(u.target instanceof Node))return;let d=u.target instanceof Element?u.target.closest(nt):null,T=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,S=null,m=null;for(let L of Ye){let q=Rt(L);!q||q.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(L.button===!0?!(L.pressArea??q).contains(u.target):!T||L.choices===!1||!L.visible||!q.contains(T))||(!m||m.contains(q))&&(S=L,m=q)}let E=S&&Ot(S,u.clientX,u.clientY,S.button===!0?void 0:T??void 0);E&&(E.by=u.pointerId)},{passive:!0,capture:!0});let Hn=u=>{for(let d of pt.values())d.by===u.pointerId&&(d.by=-1,Ke())};window.addEventListener("pointerup",Hn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Hn,{passive:!0,capture:!0});let qn=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&u.repeat)return;if(!d){for(let q of pt.values())q.key=!1;return Ke()}let T=document.activeElement;if(!T)return;let S=T.closest(nt),m=S&&!S.matches('[data-disabled], [aria-disabled="true"]')?S:null,E=null,L=null;for(let q of Ye){let $=Rt(q);if(!(!$||$.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(q.button===!0){if(!T.contains(q.canvas))continue;let J=Ot(q);J&&(J.key=!0)}else m&&q.choices!==!1&&q.visible&&$.contains(m)&&(!L||L.contains($))&&(E=q,L=$)}if(E&&m){let q=m.getBoundingClientRect(),$=Ot(E,q.left+q.width/2,q.top+q.height/2,m);$&&($.key=!0)}Ke()};window.addEventListener("keydown",qn,!0),window.addEventListener("keyup",qn,!0),window.addEventListener("focusout",()=>{for(let u of pt.values())u.key=!1;Ke()},!0);let tr=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&(!gn.on||u.repeat))return;let T=document.activeElement;for(let[S,m]of Se){let E=d&&!m.free&&!!T&&T.contains(S.canvas);E&&!m.key&&!m.press&&(m.x=m.bodyX,m.y=0),m.key=E}Ke()};return window.addEventListener("keydown",tr,!0),window.addEventListener("keyup",tr,!0),window.addEventListener("focusout",()=>{for(let u of Se.values())u.key=!1;Ke()},!0),new MutationObserver(At).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(At).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",At),window.addEventListener("resize",At,{passive:!0}),e.addEventListener("webglcontextlost",()=>{rt=!0;for(let u of Ye)u.lost(),u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height);for(let[u,d]of Ct){let T=Rt(u);u.held=!1,T&&d.moved&&(T.style.translate=""),T&&d.scaled&&(T.style.scale="")}Ct.clear(),Nn(),Ma=void 0}),{add:u=>{Ye.add(u),Tt=!0,Ke()},remove:u=>{Ye.delete(u),Se.delete(u),pt.delete(u),u.button===!0&&(Tt=!0,Ke()),me.delete(u),ut.delete(u),u.near=void 0;let d=Ct.get(u);if(d){Ct.delete(u),u.held=!1;let m=Rt(u);m&&d.moved&&(m.style.translate=""),m&&d.scaled&&(m.style.scale="")}let T=A.get(u);T&&(A.delete(u),clearTimeout(T.timer),t.deleteTexture(T.pic.tex));let S=x.get(u);S&&(x.delete(u),t.deleteTexture(S.back.tex),t.deleteTexture(S.front.tex))},wake:Ke,light:(u,d)=>{u.button===!0||d?.press?Ot(u,void 0,void 0,void 0,d?.on,d?.press===!0&&u.button!==!0,d?.brief):Ot(u,void 0,void 0,d?.on??Rt(u)??void 0,void 0,!1,d?.brief)},lit:u=>(pt.get(u)?.glow.x??0)>.004||(Se.get(u)?.glow.x??0)>.004,drive:u=>(fn.add(u),rt?Nn():Ke(),()=>void fn.delete(u)),resolveColor:it}}var Ma;function ar(){return typeof window>"u"?null:(Ma===void 0&&(Ma=yu()),Ma)}var an=require("react/jsx-runtime"),Wi=1.08,ku=1.04,Hi=.08,Su=6,Mu=.25,qi=new WeakMap;var Xi=.16,Vi=.15,Ea={x:24,y:20},Vr={amount:.5,in:30,out:5,even:4,back:12},Ra={after:120,apart:50},Ki=0,ji=0;function Eu(e,t){let n=()=>{let r=Math.max(Ki,ji+Ra.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));Ki=performance.now()+Ra.apart,e(0),t()};e(window.setTimeout(n,Ra.after))}var Do=24,Io=128,Ru=`
${Gi}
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
`;function _o(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((a,o)=>_o(a,t[o]));if(!(0,Vt.isValidElement)(e)||!(0,Vt.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let a of new Set([...Object.keys(n),...Object.keys(r)])){let o=n[a],s=r[a];if(a==="children"){if(!_o(o,s))return!1}else if((a==="icon"||(o===null||typeof o!="object")&&typeof o!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(o,s)&&!(typeof o=="function"&&typeof s=="function"))return!1}return!0}function Kr({children:e}){let[t,n]=(0,Vt.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!_o(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,an.jsx)(an.Fragment,{children:e.map((a,o)=>(0,an.jsx)(Kr,{children:a},o))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,an.jsx)(an.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let a=String(e);return(0,an.jsxs)(an.Fragment,{children:[(0,an.jsx)("span",{"aria-hidden":!0,children:Array.from(a,(o,s)=>(0,an.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":s},children:o},s))},t.turn),(0,an.jsx)("span",{className:"sr-only",children:a})]})}return(0,an.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function Oo(){return(0,an.jsx)("style",{href:"liquid-glass",precedence:"default",children:Ru})}function Ca({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:a,live:o=!1,slack:s=0,except:i,trigger:l,disabled:c=!1,swell:f=!0,pulse:h,pulseHold:v,pull:g=!0,restHeight:y,optics:C}){let z=(0,Vt.useRef)(null),w=(0,Vt.useRef)(t);w.current=t;let p=Math.max(0,typeof s=="number"?s:s.x??0),b=Math.max(0,typeof s=="number"?s:s.y??0),M=typeof s=="object"&&!!s.fixedWidth,x=(0,Vt.useRef)({tint:n,blur:r,optics:C,restHeight:y});x.current={tint:n,blur:r,optics:C,restHeight:y};let X=(0,Vt.useRef)(null);(0,Vt.useEffect)(()=>X.current?.(),[t,n,r,C,y]);let te=(0,Vt.useRef)(null),A=(0,Vt.useRef)(v);A.current=v;let ne=(0,Vt.useRef)(null),be=(0,Vt.useRef)(t);(0,Vt.useEffect)(()=>{let H=be.current;be.current=t,H!==t&&H!=="none"&&t!=="none"&&ne.current?.()},[t]);let ve=(0,Vt.useRef)(h);return(0,Vt.useEffect)(()=>{Object.is(ve.current,h)||(ve.current=h,te.current?.())},[h]),(0,Vt.useEffect)(()=>{let H=z.current,D=H?.parentElement,k=H?.getContext("2d"),ee=c?null:ar();if(!H||!D||!k||!ee)return;let N=e==="clear",I=0,V=0,Z=!1,Re=null,fe=null,_=[1,1,1],j=[[1,1,1],[1,1,1]],ce=null,ke=1,R=null,Le=!1,Ae=1,Fe=!1,Ye=!1,Ne=!1,rt=!1,st=!1,O={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},G={x:0,v:0},oe={x:0,v:0},it={x:0,v:0},P={x:1,v:0},ue={x:0,v:0},Se=[],ze=[],Rt=(Pe,Wt,kt,wt)=>{let Ut=`${Wt.toFixed(1)}|${kt.toFixed(3)}|${wt.toFixed(3)}`;if(ze[Pe]===Ut)return;ze[Pe]=Ut;let Lt=Se[Pe].el.style;Lt.setProperty("--glass-drop-x",`${Wt.toFixed(1)}px`),Lt.setProperty("--glass-drop-size",kt.toFixed(3)),Lt.setProperty("--glass-drop-out",wt.toFixed(3))},Yt=0,tt=0,Ge=[],vt=0,nt=0,pt=0,Gt=!1,Ot=()=>{Gt=!1,rt?(oe.v+=Ea.x,it.v+=Ea.y):pt=Xi},Be=0,gt=0,Ct="",yn="",$t="",Tn=Pe=>{Ct!==Pe&&(Ct=Pe,Pe?D.style.setProperty("--glass-bend",Pe):D.style.removeProperty("--glass-bend"))},kn=()=>1+2*Su/Math.max(I,1),B={canvas:H,ctx:k,dirty:!0,visible:!1,button:f,pull:g&&f,grow:1,step:(Pe,Wt)=>{if(Wt){G.x=oe.x=it.x=G.v=oe.v=it.v=0,ue.x=Z&&w.current==="apart"?1:0,ue.v=0;for(let Ke of Ge)Ke.x=ue.x,Ke.v=0;return vt=ue.x?0:1,gt=rt?1:0,nt=pt=Be=0,Gt=!1,Tn(""),P.x=1,B.grow=1,Ae!==1&&(B.dirty=!0),Ae=1,!1}let kt=nt>0;nt=Math.max(0,nt-Pe);let wt=pt>0;pt=Math.max(0,pt-Pe);let Ut=rt||kt||wt?1:0,Lt=Ne||f&&B.held===!0||kt,Ht=Lt?Math.min(Wi,kn()):Ut?Math.min(ku,kn()):1,fn=It(G,Lt?1:0,un.press,Pe),ln=It(oe,Ut,un.hoverX,Pe),Zt=It(it,Ut,un.hoverY,Pe),Ln=It(P,Ht,un.press,Pe),tn=w.current==="apart"&&B.visible&&!Ne,Nn=Se.length>0,nn=Z?It(ue,tn?1:0,Nn?tn?un.budBody:un.budIn:tn?un.dropletOut:un.dropletIn,Pe):!1;tt=Nn&&tn?tt+Pe:0;for(let Ke=0;Ke<Se.length;Ke++){let At=tn&&tt>=On.wait+(Ke?On.lead+(Ke-1)*On.stagger:0);(It(Ge[Ke]??={x:0,v:0},At?1:0,At?un.budOut:un.budIn,Pe)||tn&&!At)&&(nn=!0)}vt=K(vt+(tn?-1:1)*Pe*12),Gt&&(tn||ue.x<Vi)&&Ot(),Be=K(Be+((kt?1:0)-Be)*Math.min(1,Pe*(kt?Vr.in:Vr.out))),!kt&&Be<.004&&(Be=0),gt=K(gt+(Ut-gt)*Math.min(1,Pe*(Ut>gt?Vr.even:Vr.back)));let rn=Be*Vr.amount*2*Hi;Tn(Be?`${(1+rn*(oe.x-gt)*V/Math.max(I,1)).toFixed(4)} ${(1+rn*(it.x-gt)).toFixed(4)}`:""),B.grow=P.x;let Wn=1-Ae>.004;return Ae=Wn?Ae+(1-Ae)*Math.min(1,Pe*14):1,fn||ln||Zt||Ln||nn||kt||wt||Gt||Be>0||Wn||N&&o&&B.visible},lens:Pe=>{if(Pe){I=D.offsetWidth,V=D.offsetHeight;let Ve=getComputedStyle(D),Y=ie=>ie.endsWith("%")?Math.min(I,V)*parseFloat(ie)/100:parseFloat(ie)||0,U=Y(Ve.borderTopLeftRadius);Re=U>=Math.min(I,V)/2-.5?null:U;let ae=[U,Y(Ve.borderTopRightRadius),Y(Ve.borderBottomRightRadius),Y(Ve.borderBottomLeftRadius)];fe=Re!==null&&ae.some(ie=>Math.abs(ie-U)>.01)?ae:null;let Ee=Z,$e=w.current==="none"?[]:[...D.children].filter(ie=>ie.hasAttribute("data-glass-drop"));Z=$e.length>0,Se=$e.length>1?$e.map(ie=>({x:ie.offsetLeft+D.clientLeft+ie.offsetWidth/2-I/2,y:ie.offsetTop+D.clientTop+ie.offsetHeight/2-V/2,r:ie.offsetWidth/2,el:ie})).sort((ie,at)=>ie.x-at.x).slice(0,4):[],ze.length=0,Yt=Se.length?Math.max(0,I/2-(Se[0].x-Se[0].r-Math.max(0,Se[1].x-Se[1].r-Se[0].x-Se[0].r))):0,Z!==Ee&&ee.wake();let je=ee.resolveColor(dr(D.parentElement));if(_=[je[0],je[1],je[2]],N){let ie=x.current.optics,at=.2126*_[0]+.7152*_[1]+.0722*_[2],De=ie?.tintColor||getComputedStyle(D).getPropertyValue("--glass-tint").trim()||(at>.5?"":ie?.dark?.tintColor??""),de=De?ee.resolveColor(De):null,We=de?[de[0],de[1],de[2]]:at>.5?[1,1,1]:[0,0,0],xe=.2126*We[0]+.7152*We[1]+.0722*We[2]>.5?"light":"dark";D.dataset.glassTone!==xe&&(D.dataset.glassTone=xe),Le=xe==="dark",j=[We,We];let Ue=Le?{...ie,...ie?.dark}:ie,Qe=Ue?.borderColor&&(Ue.borderAlpha??0)>0?ee.resolveColor(Ue.borderColor):null;ce=Qe?[[Qe[0],Qe[1],Qe[2]],[Qe[0],Qe[1],Qe[2]]]:null,ke=Qe?K((Ue?.borderAlpha??0)*Qe[3]):1;let He=(Ue?.outlineAlpha??0)>0?ee.resolveColor(Ue?.outlineColor||"#000000"):null;R=He?{color:[He[0],He[1],He[2]],alpha:K((Ue?.outlineAlpha??0)*He[3])}:null,Ae=1,Ye=!0}else{let ie="glassReady"in D.dataset,at=D.style.transition;D.style.transition="none",ie&&delete D.dataset.glassReady;let De=getComputedStyle(D),de=ee.resolveColor(De.backgroundColor),We=De.borderTopStyle==="solid"&&parseFloat(De.borderTopWidth)||0,xe=ee.resolveColor(De.borderTopColor),Ue=De.backgroundImage!=="none"||De.borderTopStyle!=="solid"&&De.borderTopStyle!=="none";ie&&(D.dataset.glassReady="",getComputedStyle(D).backgroundColor),D.style.transition=at;let Qe=rr(_,[de[0],de[1],de[2]],de[3]),He=We>0&&xe[3]>.02?rr(Qe,[xe[0],xe[1],xe[2]],xe[3]):null;Fe=Ue||de[3]<.02&&!He;let Je=Ye?rr(j[0],j[1],Ae):Qe,hn=Ye&&ce?rr(ce[0],ce[1],Ae):He??Qe,mn=Ye&&(Je.some((Mn,zn)=>Math.abs(Mn-Qe[zn])>.004)||!!ce!=!!He);j=[Je,Qe],ce=He?[hn,He]:null,Ae=mn?0:1,Ye=!0,mn&&ee.wake()}}if(I<2||V<2)return null;if(Fe)return st&&(st=!1,delete D.dataset.glassReady),null;let Wt=K(G.x,-.12,1.15),kt=Math.max(.5,P.x),wt=ht(1,Math.min(Wi,kn()),Wt)/kt,Ut=V*Hi/kt,Lt=Se.length>0,Ht=Z?K(ue.x,0,Lt?1.2:1.06):0,fn=Lt?Yt*Ht:V*(1+Mu)*Ht,ln=Math.max(1,x.current.restHeight??V),Zt=V/2*wt+Ut*it.x,Ln=(I/2-V/2)*wt+Ut*ht(oe.x-it.x,oe.x*.5,Fn(0,.15,Ht)),tn=Lt?Math.ceil((Se[Se.length-1].x-(I/2-Yt))*On.overshoot)+2:0,Nn=Math.max(I/2*wt+Ut*oe.x,!Lt&&Ht>.001?Ln+Zt:0),nn=B.pulled?.sx??1,rn=B.pulled?.sy??1,Wn=nn===1&&rn===1?0:Math.max(I,V)<=yt.smallUntil?yt.smallStretchMax:yt.stretchMax,Ke=f?Math.ceil(zo(V)/4)+3:0,At=x.current.optics,Qn=(At?.shadow??1)>0,Bn=(f?34:34*.6)*Math.max(.05,At?.shadowSoftness??1)*1.5,er=((f?22:22*.5)*Math.max(0,At?.shadowOffset??1)*1.6+Bn)/Er,Hn=Qn&&(At?.shadowSoftness??1)>1?Math.ceil(ln*Bn/Er)+8:0,qn=At?.bendMode!=="bezel"?0:At.bendDepth===void 0?Math.min(.3*Math.min(I,V),36):K(At.bendDepth)*Math.min(I,V)/2,tr=qn>0?{depth:qn,bend:(At?.refraction??2)*.5*qn,zoom:At?.zoom,split:.2*Math.max(0,At?.dispersion??.6),shine:At?.rimShine}:void 0,u=tr&&tr.bend<0?Math.ceil(-tr.bend)+2:0,d=Math.max(8,Math.ceil(Nn*(1+Wn)-I/2+2),Ke,tn,Hn,u),T=Math.max(10,Math.ceil(Zt*(1+Wn)-V/2+2),Ke,Math.ceil(Hn/3),u),S=Math.max(Qn?Math.round(ln*Math.max(.8,er+.08)+4)+(Hn?8:0):T,u),m=T+(p>0||b>0?(Do-(Math.ceil(V)+T+S)%Do)%Do:0),E=p>0&&!M?(Io-(Math.ceil(I)+2*d)%Io)%Io:0,L=`${d+I/2}px ${m+V/2}px`,q=nn===1&&rn===1?"":`${(1/nn).toFixed(6)} ${(1/rn).toFixed(6)}`;(q!==yn||q&&L!==$t)&&(H.style.transformOrigin=$t=L,H.style.scale=yn=q);let $=D.getBoundingClientRect(),J=K(G.x),F=ln/Er,Ce=ht(Er*.42,62,J),ge=Re===null?999:Re*(Zt/(V/2)),re=fe?fe.map(Ve=>Ve*(Zt/(V/2))):void 0,{tint:Xe,blur:St,optics:pe}=x.current,zt=Math.max(K(pe?.light??1,0,3),1e-4),Dt=V*.34*rn*Fn(0,.15,Ht)*(1-Fn(.8,1,Ht)),Mt=Math.hypot(Zt*rn,fn*wt*nn/2)-Zt*rn,Pt=Lt?Se.flatMap((Ve,Y)=>{let U=Math.min(Ge[Y]?.x??0,1+On.overshoot),ae=ht(On.seed,1,Fn(0,Math.min(1,On.grown+Y*On.grownStep),U)),Ee=ht(ht(Se[0].x,Ve.x,K(On.from)),Ve.x,U);if(Rt(Y,Ee-Ve.x,ae,K(U)),U<=.001)return[];let $e=ln*On.softness*Fn(0,.15,U)*(1-Fn(.8,1,U));return[{x:Ee,y:Ve.y,r:Ve.r*ae,k:$e*(1-.6*vt)}]}):void 0;return{left:-d-D.clientLeft,top:-m-D.clientTop,width:I+2*d+E,height:V+m+S,unit:F,cx:d+I/2,cy:m+V/2,hx:((I/2-fn/2)*wt+Ut*oe.x)*nn,hy:Zt*rn,radius:ge,corners:re,bodyX:-fn/2*wt*nn,droplets:Pt,droplet:!Lt&&Ht>.001?{x:Ln*nn,r:Zt*rn,k:ht(Dt,Math.min(Dt,4*Mt),vt)}:void 0,bevel:(Re===null?Ce:Math.min(Ce,ge/F*1.2))*Math.max(.05,pe?.bevel??1),band:Re===null||Z?void 0:Ce*.35*Math.max(.05,pe?.bendDepth??1),shadow:.12*ht(.55,1,J)*Math.max(0,pe?.shadow??1)/zt,shadowSoftness:34*ht(.6,1,J)*Math.max(.05,pe?.shadowSoftness??1),shadowOffset:22*ht(.5,1,J)*Math.max(0,pe?.shadowOffset??1),shadowFlush:pe?.shadowFlush,strength:zt,tune:pe&&{rim:pe.rim,rimWidth:pe.rimWidth,fresnel:pe.fresnel,inner:pe.inner,reflection:pe.reflection,caustic:pe.caustic,mirror:pe.mirror,bendCurve:pe.bendCurve,bendDepth:pe.bendDepth,saturation:pe.saturation,frostEdge:pe.frostEdge},color:rr(j[0],j[1],Ae),border:ce?rr(ce[0],ce[1],Ae):void 0,borderAlpha:N?ke:void 0,borderWidth:N?pe?.borderWidth:void 0,outline:N&&R?{...R,width:Math.max(0,pe?.outlineWidth??1)}:void 0,surface:_,edgeClear:.2,cursorLight:pe?.cursorLight??!0,pointerLight:!0,reflection:N?{height:ln,live:o,paint:(Ve,Y)=>{let U=D.getBoundingClientRect(),ae={left:U.left+(U.width-I)/2-d,top:U.top+(U.height-V)/2-m,width:I+2*d+E,height:V+m+S};Sa(Ve,(a?D.closest(a):null)??document.body,ae,Y,{skip:Ee=>Ee===D||Ee.hasAttribute("data-glass-skip")||!!i&&Ee.matches(i),onStale:le})}}:void 0,refraction:N?{paint:Ve=>{Ve.translate(d,m);let Y=$i(_),U=Y!==O.fill;O.fill=Y,Ve.fillStyle=Y,Ve.fillRect(-d,-m,I+2*d+E,V+m+S);let ae=(a?D.closest(a):null)??document.body,Ee=D.getBoundingClientRect(),$e=Ee.left+(Ee.width-I)/2,je=Ee.top+(Ee.height-V)/2,ie=Ve.canvas,at=`${ie.width}:${ie.height}:${Math.round($e*2)}:${Math.round(je*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,De=performance.now();O.ctx||(O.ctx=O.canvas.getContext("2d"));let de={left:$e-d,top:je-m,right:$e+I+d,bottom:je+V+S},We=$e-O.lx+scrollX-O.sx,xe=je-O.ly+scrollY-O.sy,Ue=O.pinned.filter(qt=>{let Ft=qt.getBoundingClientRect();return Ft.width>0&&Ft.height>0&&Ft.right>de.left&&Ft.left<de.right&&Ft.bottom>de.top&&Ft.top<de.bottom}),Qe=scrollX===O.sx&&scrollY===O.sy?Ue.every(qt=>O.painted.includes(qt)):O.rigid&&!Ue.length&&!O.pins.some(qt=>qt.right>We-d&&qt.left<We+I+d&&qt.bottom>xe-m&&qt.top<xe+V+S),He=!o&&Qe&&O.size===`${ie.width}:${ie.height}`&&Math.abs(We)<.05&&Math.abs(xe)<.05,Je=Ve.getTransform(),hn=at!==O.key,mn=!o&&O.ex+O.ey>0&&Qe&&Je.a===O.a&&Je.d===O.d&&We-d>O.box.left-.05&&xe-m>O.box.top-.05&&We+I+d<O.box.right+.05&&xe+V+S<O.box.bottom+.05,Mn=O.scrolled;O.scrolled=!1,O.near!==B.near&&(O.near=B.near,O.stale=!0);let zn=De-O.at>(o?12:120),Xn=He&&Mn,Jt=!!O.ctx&&(O.stale||(mn?U:hn&&!He||zn&&!Xn));if(clearTimeout(O.timer),O.timer=0,O.ctx&&Jt){O.stale=!1,O.key=at,O.at=De,O.size=`${ie.width}:${ie.height}`,O.lx=$e,O.ly=je,O.sx=scrollX,O.sy=scrollY;let qt=o?0:p,Ft=o?0:b,dt=Math.round(qt*Je.a),Pn=Math.round(Ft*Je.d);O.ex=dt,O.ey=Pn,O.a=Je.a,O.d=Je.d,O.e=Je.e,O.f=Je.f,O.box={left:-d-qt,top:-m-Ft,right:I+d+qt,bottom:V+S+Ft};let xt={left:de.left-qt,top:de.top-Ft,right:de.right+qt,bottom:de.bottom+Ft};(O.canvas.width!==ie.width+2*dt||O.canvas.height!==ie.height+2*Pn)&&(O.canvas.width=ie.width+2*dt,O.canvas.height=ie.height+2*Pn);let Q=O.ctx;Q.setTransform(1,0,0,1,0,0),Q.clearRect(0,0,O.canvas.width,O.canvas.height),Q.setTransform(Je.a,Je.b,Je.c,Je.d,Je.e+dt,Je.f+Pn);let bt={pinned:[],touched:!1,loose:!1};Kn(Q,ae,{origin:{left:$e,top:je},region:xt,pinnedIn:de,skip:lt=>lt===D||lt.hasAttribute("data-glass-skip")||!!B.near?.includes(lt)||!!i&&lt.matches(i),onStale:()=>{O.stale=!0,B.dirty=!0,ee.wake()},found:bt}),O.pinned=bt.pinned,O.rigid=!bt.loose,O.painted=[],O.pins=[];for(let lt of bt.touched?bt.pinned:[]){let ot=lt.getBoundingClientRect();ot.width>0&&ot.height>0&&ot.right>de.left&&ot.left<de.right&&ot.bottom>de.top&&ot.top<de.bottom&&(O.painted.push(lt),O.pins.push({left:ot.left-$e,top:ot.top-je,right:ot.right-$e,bottom:ot.bottom-je}))}}Ve.save(),Ve.setTransform(1,0,0,1,0,0);let et=mn&&!Jt,En=et?-Math.round(O.ex+O.a*We+O.e-Je.e):-O.ex,Rn=et?-Math.round(O.ey+O.d*xe+O.f-Je.f):-O.ey;Ve.drawImage(O.canvas,En,Rn),Ve.restore(),(et?!He||!Mn&&De-O.at>Ra.after:Xn&&zn&&!Jt)&&Eu(qt=>O.timer=qt,()=>{O.stale=!0,B.repaint=!0,ee.wake()});let An=`${ie.width}:${ie.height}:${En}:${Rn}`,cn=An!==O.read;return O.read=An,et&&cn&&(ji=De),Jt||U||cn},refract:ht(44,37,J)*Math.max(0,pe?.refraction??1),magnify:Math.max(0,pe?.magnify??0),dispersion:Math.max(0,pe?.dispersion??.12),blurCenter:Math.max(0,pe?.clearBlur??.35),blurEdge:Math.max(0,pe?.clearBlurEdge??2.2),frost:K(Le?pe?.dark?.tint??Xe:Xe),blur:St,blurMix:pe?.frostMix,radial:pe?.bendMode==="radial"?.065*Math.max(0,pe?.refraction??1):void 0,bezel:tr}:void 0,screenX:$.left+$.width/2,screenY:$.top+$.height/2,scale:$.width/Math.max(I*nn,.001)}},drawn:()=>{st||(st=!0,D.dataset.glassReady="")},lost:()=>{delete D.dataset.glassReady,B.grow=1}},Me=()=>D.matches(":disabled, [aria-disabled='true']"),le=()=>{B.dirty=!0,ee.wake()};X.current=le,ne.current=()=>{!f||D.matches(":disabled")||(Z&&w.current==="merged"&&ue.x>=Vi?Gt=!0:Ot(),le())},te.current=()=>{!f||D.matches(":disabled")||(rt&&(oe.v+=Ea.x,it.v+=Ea.y),nt=Math.max(0,A.current??Xi),ee.light(B),le())},qi.set(D,()=>{ee.light(B),le()});let Oe=()=>qi.delete(D),_e=()=>{!f||Me()||(Ne=!0,ee.wake())},Ze=()=>{Ne=!1,ee.wake()},he=Pe=>{!f||Pe.pointerType!=="mouse"||Me()||(rt=!0,le())},we=()=>{Ne=!1,rt=!1,le()},me=(l?D.closest(l):null)??D;me!==D&&(B.pressArea=me),me.addEventListener("pointerdown",_e),me.addEventListener("pointerup",Ze),me.addEventListener("pointercancel",Ze),me.addEventListener("pointerenter",he),me.addEventListener("pointerleave",we);let ut=new IntersectionObserver(([Pe])=>{B.visible=Pe.isIntersecting,le()});ut.observe(D);let Tt=new ResizeObserver(le);Tt.observe(D),D.addEventListener("glass-measure",le);let Sn=new MutationObserver(le);Sn.observe(D,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let sn=Pe=>{let Wt=Pe.target instanceof Element?Pe.target:null;if(!Wt)O.scrolled=!0;else if(Wt.contains(D))O.stale=!0;else{let kt=Wt.getBoundingClientRect(),wt=H.getBoundingClientRect();if(!(kt.right>wt.left&&kt.left<wt.right&&kt.bottom>wt.top&&kt.top<wt.bottom))return}B.repaint=!0,ee.wake()};return N&&addEventListener("scroll",sn,{passive:!0,capture:!0}),ee.add(B),()=>{ee.remove(B),clearTimeout(O.timer),k.clearRect(0,0,H.width,H.height),ut.disconnect(),Tt.disconnect(),D.removeEventListener("glass-measure",le),Sn.disconnect(),removeEventListener("scroll",sn,{capture:!0}),me.removeEventListener("pointerdown",_e),me.removeEventListener("pointerup",Ze),me.removeEventListener("pointercancel",Ze),me.removeEventListener("pointerenter",he),me.removeEventListener("pointerleave",we),delete D.dataset.glassReady,delete D.dataset.glassTone,D.style.removeProperty("--glass-bend");for(let Pe of Se)for(let Wt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Pe.el.style.removeProperty(Wt);H.style.scale="",X.current=null,te.current=null,ne.current=null,Oe()}},[e,a,o,p,b,M,i,l,c,f,g]),(0,an.jsxs)(an.Fragment,{children:[(0,an.jsx)(Oo,{}),(0,an.jsx)("canvas",{ref:z,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var Yn=require("react/jsx-runtime"),Cu={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},Tu={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function pr({children:e,material:t="clear",size:n="md",icon:r,iconPosition:a="end",tint:o,pull:s=!0,asChild:i=!1,tempo:l,className:c="",type:f="button",...h}){let v=i?`${jr.Children.only(e).props.className??""} ${c}`:c,y=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(v)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Cu[n]} ${Tu[t]}`,C=z=>(0,Yn.jsxs)(Yn.Fragment,{children:[(0,Yn.jsx)(Ca,{material:t,tint:o,pull:s}),r&&a==="start"&&(0,Yn.jsx)(Kr,{children:r}),(0,Yn.jsx)(Kr,{children:z}),r&&a==="end"&&(0,Yn.jsx)(Kr,{children:r})]});if(i){let z=jr.Children.only(e);return(0,jr.cloneElement)(z,{...h,"data-glass-host":"","data-glass-tempo":l,className:`${y} ${z.props.className??""} ${c}`},C(z.props.children))}return(0,Yn.jsx)(Ti,{"data-glass-host":"","data-glass-tempo":l,type:f,className:`${y} ${c}`,...h,children:C(e)})}var Ta=require("react"),_t="/plugins/dsh-muse-code",Yr;async function La(e){return Yr?Yr.request(e):(await fetch(e,{credentials:"same-origin",cache:"no-store"})).json()}function Lu(e,t,n){let r=(typeof t=="string"&&t!==""?t:"text").split(".");if(r.length>24||["itemId","revision","kind"].includes(r[0])||r.some(s=>["","__proto__","constructor","prototype"].includes(s)||/^\d+$/.test(s)&&Number(s)>=4096))return;let a=e;for(let s=0;s<r.length-1;s+=1){let i=r[s],l=/^\d+$/.test(r[s+1]),c=a[i];a[i]=Array.isArray(c)?c.slice():c!==null&&typeof c=="object"?{...c}:l?[]:{},a=a[i]}let o=r[r.length-1];if(/^\d+$/.test(o)){if(!Array.isArray(a))return;a[Number(o)]=String(a[Number(o)]??"")+n;return}a[o]=String(a[o]??"")+n}var Yi=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),Nt={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(Yr||this.source!==void 0)return;let e=new EventSource(_t+"/events");this.source=e,e.onerror=()=>this.patch({disconnected:!0}),e.onopen=()=>this.patch({disconnected:!1}),e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot},r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,items:[],usage:null,lastTurn:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"||n?.status==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.item.itemId);r>=0?n[r]=e.item:(n.push(e.item),n.length>400&&n.shift()),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.itemId);if(r<0)return;let a={...n[r]};Lu(a,e.field,e.delta),n[r]=a,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function Qt(e,t){if(Yr){let a=await Yr.request(e,t??{});if(a?.ok!==!0)throw new Error(String(a?.error??"\u672C\u673A\u8BF7\u6C42\u5931\u8D25"));return a}let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function Un(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function Zn(){let[e,t]=(0,Ta.useState)(Nt.get());return(0,Ta.useEffect)(()=>(t(Nt.get()),Nt.subscribe(t)),[]),e}var Jn=require("react");var vn=require("react"),El=require("react-dom");var dn={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Au=120,Pu=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Fu=`#version 300 es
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
}`,Aa=.19;function Nu(e,t,n,r){let a=i=>i*e*Math.exp(-i/n)+t*Math.exp(-2*i/n);if(e*n/Math.E+t*Math.exp(-96/n)<Aa)return 0;if(a(r)>=Aa)return r;let o=Math.min(n,r);if(a(o)<Aa)return o;let s=r;for(let i=0;i<24;i++){let l=(o+s)/2;a(l)>=Aa?o=l:s=l}return s}var Rr;function Ji(){if(Rr!==void 0)return Rr;Rr=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let a=(f,h)=>{let v=t.createShader(f);return v?(t.shaderSource(v,h),t.compileShader(v),v):null},o=a(t.VERTEX_SHADER,Pu),s=a(t.FRAGMENT_SHADER,Fu),i=t.createProgram();if(!o||!s||!i)return null;if(t.attachShader(i,o),t.attachShader(i,s),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)){for(let f of[o,s])t.getShaderParameter(f,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(f));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(i,"uPage"),0);let c={};for(let f of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])c[f]=t.getUniformLocation(i,f);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{Cr?.end(),Rr=null}),Rr={canvas:e,gl:t,at:c,tex:null,tw:0,th:0,picture:n,ctx:r},Rr}var Cr=null;function Bu(e,t,n,r){if(!zu())return null;let a=ar(),o=Ji();if(!a||!o)return null;let{canvas:s,gl:i,at:l,picture:c,ctx:f}=o,h=Math.max(120,t.span??dn.span),v=h*dn.reach,g=Math.max(0,Math.floor(e.x-v)),y=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-v)),C=Math.min(innerWidth,Math.ceil(e.x+v)),z=Math.min(innerHeight,Math.ceil(e.y+v)),w=C-g,p=z-y;if(w<8||p<8)return null;let b=Math.min(2,devicePixelRatio||1),M=Cr?.gather??0;Cr?.end();let x=R=>R.hasAttribute("data-glass-skip")||!!t.skip?.(R),X=!1,te=()=>{X=!1,f.setTransform(b,0,0,b,0,0),f.fillStyle=dr(document.body),f.fillRect(0,0,w,p),Kn(f,document.body,{origin:{left:g,top:y},region:{left:g,top:y,right:C,bottom:z},skip:x,onStale:()=>void(X=!0)}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,c),i.generateMipmap(i.TEXTURE_2D)},A=()=>document.getAnimations().some(R=>{if(R.playState!=="running")return!1;let Le=R.effect?.target;if(!Le)return!1;for(let Fe=Le;Fe;Fe=Fe.parentElement)if(x(Fe))return!1;let Ae=Le.getBoundingClientRect();return Ae.width>0&&Ae.height>0&&Ae.right>g&&Ae.left<C&&Ae.bottom>y&&Ae.top<z});c.width=Math.round(w*b),c.height=Math.round(p*b),s.width=c.width,s.height=c.height,s.style.left=`${g}px`,s.style.top=`${y}px`,s.style.width=`${w}px`,s.style.height=`${p}px`,i.viewport(0,0,s.width,s.height),i.activeTexture(i.TEXTURE0),!o.tex||o.tw!==c.width||o.th!==c.height?(o.tex&&i.deleteTexture(o.tex),o.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,o.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,i.RGBA8,c.width,c.height),o.tw=c.width,o.th=c.height):i.bindTexture(i.TEXTURE_2D,o.tex),te();let ne=performance.now(),be=K(h/600,.25,1),ve=.5*v/Math.sqrt(dn.tight);i.uniform2f(l.uRes,w,p),i.uniform1f(l.uDpr,b),i.uniform2f(l.uO,e.x-g,e.y-y),i.uniform1f(l.uSpan,h),i.uniform1f(l.uReach,v),i.uniform1f(l.uScale,be),i.uniform1f(l.uWidth,ve);let H=dn.pull,D=dn.falloff*h,k=(t.haze??dn.haze)*be;i.uniform2f(l.uLean,H,dn.falloff),i.uniform4f(l.uWave,t.haze??dn.haze,dn.crest,dn.trough,dn.wake),i.uniform1f(l.uSplit,dn.split);let ee=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,N="",I=()=>{let R=t.keep?.getBoundingClientRect(),Le=R?`${R.left},${R.top},${R.width},${R.height}`:"";!R||Le===N||(N=Le,i.uniform4f(l.uKeep,R.left+R.width/2-g,R.top+R.height/2-y,R.width/2,R.height/2),i.uniform1f(l.uKeepR,Math.min(R.width/2,R.height/2,ee)))};i.uniform4f(l.uKeep,0,0,0,0),i.uniform1f(l.uKeepR,0),I();let V=performance.now(),Z=!1,Re=()=>{},fe=()=>{Z||(Z=!0,Re(),removeEventListener("scroll",_,{capture:!0}),removeEventListener("resize",fe),s.remove(),Cr===j&&(Cr=null))},_=()=>{r?.()||fe()},j={end:fe,gather:M};Cr=j;let ce=!0,ke=()=>{if(Z)return!1;let R=performance.now();r?.()||(X?te():R-ne>=Au&&(ne=R,A()&&te())),t.keep?.isConnected&&!r?.()&&I();let Le=n(R-V,M,v);if(!Le)return fe(),!1;j.gather=Le.gather;let Ae=Le.ring>0?v:Nu(Math.abs(Le.gather)*H,Math.abs(Le.haze)*k,D,v);if(Ae<=0)return ce||(ce=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;ce=!1,i.uniform1f(l.uGather,Le.gather),i.uniform1f(l.uHaze,Le.haze),i.uniform1f(l.uFront,Le.front),i.uniform1f(l.uRing,Le.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let Fe=Math.max(0,Math.floor((e.x-g-Ae-1)*b)),Ye=Math.min(s.width,Math.ceil((e.x-g+Ae+1)*b)),Ne=Math.max(0,Math.floor((e.y-y-Ae-1)*b)),rt=Math.min(s.height,Math.ceil((e.y-y+Ae+1)*b)),st=Ye-Fe<s.width||rt-Ne<s.height;return st&&(i.enable(i.SCISSOR_TEST),i.scissor(Fe,s.height-rt,Math.max(0,Ye-Fe),Math.max(0,rt-Ne))),i.drawArrays(i.TRIANGLES,0,3),st&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",_,{capture:!0,passive:!0}),addEventListener("resize",fe),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s),Re=a.drive(ke),{end:fe,canvas:s}}function zu(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!ar()&&!!Ji()}var Zi=2;function Qi(e,t={}){let n=0,r=0,a=0,o=0,s=!1,i=Bu(e,t,(l,c,f)=>({gather:n,haze:r,front:a*f,ring:o}),()=>s);return i&&{lean:(l,c=l)=>{n=K(l,0,Zi),r=K(c)},ripple:(l,c)=>{a=K(l),o=K(c,0,Zi)},still:()=>void(s=!0),end:i.end,canvas:i.canvas}}var el={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function rl(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:el.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:el.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Go(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function $o(e,t,n,r){let a=(o,s,i)=>{let l=1-o;return 3*l*l*o*s+3*l*o*o*i+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let s=0,i=1;for(let l=0;l<24;l++){let c=(s+i)/2;a(c,e,n)<o?s=c:i=c}return a((s+i)/2,t,r)}}var al=$o(.22,1,.36,1),Zr=[.22,1,.36,1],tl=al;function Du(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,a=e.easeY2??1;return t===.22&&n===1&&r===.36&&a===1?al:((t!==Zr[0]||n!==Zr[1]||r!==Zr[2]||a!==Zr[3])&&(Zr=[t,n,r,a],tl=$o(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),a)),tl)}var nl=$o(.42,0,.58,1),bn=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Wo(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Tr=60,Iu=1.4,_u=.22,Ou=.5,Uu=100,Gu=.45,$u=.2,Wu=.55;function ol(e,t,n,r,a,o,s){let i=Go(a),l=Math.min(Math.max(e,0),1)*i,c=l-a.anticipation,f=bn(0,Math.max(a.anticipation,.001),l),h=Math.min(Math.max(c/a.travel,0),1),v=Du(a)(h),g=a.type==="center",y=a.type==="horizontal",C=g?1:Iu,z=t.x+t.w/2,w=t.y+t.h/2,p=Math.min(t.w,t.h)/2,b=y?t.h:t.w,M=g?0:Math.max(0,b/2-p),x=y?Math.PI/2:0,X=Math.cos(x),te=Math.sin(x),A=0;if(!g&&o){let ke=y?o.y-w:o.x-z;A=Math.min(Math.max(ke/Math.max(b/2,1),-1),1)}let ne=A*b/2*a.orientation,be=A*a.orientation*Gu,ve=x+be,H=bn(0,.45,v),D=Math.cos(ve),k=Math.sin(ve),ee=0;for(let ke=0;ke<4;ke++){let R=(ke&1?n:0)-z-ne*X,Le=(ke&2?r:0)-w-ne*te;ee=Math.max(ee,Math.hypot((D*R+k*Le)*C,-k*R+D*Le))}let N=ee+(a.swell+Tr)*C,I=1-bn($u,Wu,h),V=p+Math.max(a.launchGap,0),Z=c<0?V+a.inhale*(1-f):V+(N+Uu-V)*v,Re=Math.min(Ou*Math.max(a.gatherGlow,0),1),fe=p-a.rimSoftness,_=ee+(a.rimSoftness+a.swell)*C,j=s??Wo(),ce=bn(0,.1,v);return j.ox=z+ne*ce*X,j.oy=w+ne*ce*te,j.tilt=x+be*ce,j.spine=M*(1-H),j.radius=Z,j.moved=v,j.squash=1+(C-1)*bn(0,.5,v),j.time=l,j.energy=bn(0,.05,h)*I,j.swell=a.swell*bn(0,.3,v),j.width=n,j.height=r,j.gravity=a.pull*f*(1-bn(0,_u,c)),j.glow=c<0?Re*f:(Re+(1-Re)*bn(0,.07,h))*I,j.clearRadius=fe+(_-fe)*nl((c-a.linger)/Math.max(a.rimFade,.01)),j.hairClearRadius=fe+(_-fe)*nl((c-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),j.rim=a.rimStrength*bn(0,.1,h)*(1-bn(.9,1,l/i)),j.sparkle=bn(0,Math.max(a.anticipation,.001)*.35,l),j.flying=Math.max(c,0),j.launched=c>0,j.hasCleared=Z>N,j.ring=g,j.sideways=y,j.hold=g?p:0,j}var gr=7,Hu=new Float32Array(gr*3),Uo=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function sl(e,t,n,r,a){let o=Math.max(t/2-r,0),s=Math.max(n/2-r,0),i=4*(o+s+.5*Math.PI*r),l=Hu;for(let c=0;c<gr;c++){let f=Uo(c,12.9898,1.3),h=Uo(c,78.233,4.1),v=Uo(c,39.425,2.7),g=i*(c+.35*f)/gr+e*(-22+44*h)*(1+2*a),y=i/gr*(.2+.25*v),C=(.25+.3*a)*Math.sin(e*(1.1+1.2*f)*(1+a)+c*2.4);l[c*3]=g,l[c*3+1]=y,l[c*3+2]=(.2+2.6*h)*(1+C)}return l}var qu=.22,Xu=.3,Pa=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function il(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,a=s=>r*s%1,o=a(.5497004779);t.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*a(.6457513111)),size:e.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return t}function ll(e,t,n,r,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),s=e.brightness*(.7+.3*o),i=Math.min(Math.max(r.particleSpread,0),1),l=n.x+n.w/2,c=n.y+n.h/2;if(!t.launched){let b=t.time/e.hop+e.hopOffset,M=Math.floor(b),x=b-M,X=bn(0,.25,x)*(1-bn(.55,1,x)),te=1-bn(r.anticipation*.75,r.anticipation,t.time),A=t.sparkle*X*te*s*r.gatherDots;if(t.ring){let j=Pa(e.index,M,1)*2*Math.PI,ce=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,R=ce+Math.max(r.particleReach-ce,0)*Pa(e.index,M,2)-r.particleFlight*x*x;return a.x=l+Math.cos(j)*R,a.y=c+Math.sin(j)*R,a.a=A,a}let ne=(t.sideways?n.h:n.w)/2,be=(t.sideways?n.w:n.h)/2,ve=(Pa(e.index,M,1)*2-1)*(ne+24),H=r.particleGap+r.particleFlight,D=H+Math.max(r.particleReach-H,0)*Pa(e.index,M,2),k=Math.min(n.w,n.h)/2,ee=be+D,N=Math.min(Math.max(ve,-ne+k),ne-k),I=t.sideways?l+ee:l+ve,V=t.sideways?c+ve:c-ee,Z=(t.sideways?l+be:l+N)-I,Re=(t.sideways?c+N:c-be)-V,fe=Math.max(Math.hypot(Z,Re),1),_=r.particleFlight*x*x;return a.x=I+Z/fe*_,a.y=V+Re/fe*_,a.a=A,a}let h=(1-bn(e.life*.55,e.life,t.flying))*s,v=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let b=Math.min(n.w,n.h)/2,M=b+((t.radius-b)*e.pace+e.drift*t.flying)*i,x=Math.cos(e.heading),X=Math.sin(e.heading);return a.x=t.ox+x*M-X*v,a.y=t.oy+X*M+x*v,a.a=h,a}let g=Math.min(n.w,n.h)/2,y=1+qu*t.moved*e.pace*i,C=e.column*(t.sideways?n.h:n.w)/2*y+v,z=(g+(t.radius-g)*e.pace*i)*(1-Xu*e.column*e.column)+e.drift*t.flying*i,w=Math.cos(t.tilt),p=Math.sin(t.tilt);return a.x=t.ox+w*C+p*z,a.y=t.oy+p*C-w*z,a.a=h,a}function Fa(e){let t=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[n,r,a]=[t(e[0]),t(e[1]),t(e[2])],o=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),s=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),i=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*i,1.9779984951*o-2.428592205*s+.4505937099*i,.0259040371*o+.7827717662*s-.808675766*i]}var Ho=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Vu=`#version 300 es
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
}`,Ku=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,ju=`#version 300 es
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
uniform vec3 uLumps[${gr}];
out vec4 outColor;

const float coverZone = ${Tr.toFixed(1)};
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
  for (int i = 0; i < ${gr}; i++) {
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
}`,Yu=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Zu=`#version 300 es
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
}`;function cl(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Na(e,t,n){let r=e.createProgram();if(e.attachShader(r,cl(e,e.VERTEX_SHADER,t)),e.attachShader(r,cl(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:s=>(a.has(s)||a.set(s,e.getUniformLocation(r,s)),a.get(s))}}var Ju=["uC0","uC1","uC2","uR0","uR1","uR2"],br=7;function ul(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var Ba=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Na(r,Ho,ju),this.blur=Na(r,Ho,Vu),this.copy=Na(r,Ho,Ku),this.dot=Na(r,Yu,Zu),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,a=!1){let o=this.gl,s=o.createTexture();return o.bindTexture(o.TEXTURE_2D,s),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),s}target(t,n){let r=this.gl,a=this.texture(t,n),o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:o,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,a,o){let s=this.gl,i=n/this.sizePt.w,l=a*i,c=Math.max(1,Math.round(l/5)),f=Math.max(1,Math.round(n/c)),h=Math.max(1,Math.round(r/c)),v=o;(!v||v.w!==f||v.h!==h)&&(this.drop(v),v=this.target(f,h));let g=this.scratch(f,h);s.viewport(0,0,f,h),s.bindFramebuffer(s.FRAMEBUFFER,v.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let y=l/c;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(y,.01)),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.bindTexture(s.TEXTURE_2D,v.tex),s.uniform2f(this.blur.loc("uStep"),1/f,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,v.fb),s.bindTexture(s.TEXTURE_2D,g.tex),s.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),v}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,a=this.scratches.get(r);return a||(a=this.target(t,n),this.scratches.set(r,a)),a}setScreen(t,n,r,a,o="content"){if(!this.ok)return;let s=this.gl,{w:i,h:l}=ul(t);this.sizePt.w=n,this.sizePt.h=r;let c=this.screens[o];c&&(c.w!==i||c.h!==l)&&(this.dropScreen(c),c=null),c?(s.bindTexture(s.TEXTURE_2D,c.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)):c={sharp:this.texture(i,l,t,!0),near:null,far:null,w:i,h:l},c.near=this.blurred(c.sharp,c.w,c.h,br,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(a,br),c.far),this.screens[o]=c,this.farBlur=a}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,a){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:s,h:i}=ul(n);if(r<0||a<0||r+s>o.w||a+i>o.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,o.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,a,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,br,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,br),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,br),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,a,o={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let i=o.same?s:this.screens.revealed??s,l=this.gl,c=this.canvas.width,f=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,f),l.disable(l.BLEND);let h=this.main;l.useProgram(h.p);let v=s?null:this.blankTexture();for(let M=0;M<6;M++){let x=M<3?s:i,X=x?M%3===0?x.sharp:M%3===1?x.near.tex:x.far.tex:v;l.activeTexture(l.TEXTURE0+M),l.bindTexture(l.TEXTURE_2D,X),l.uniform1i(h.loc(Ju[M]),M)}l.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(h.loc("uPx"),c,f);let g=!!t;if(l.uniform1i(h.loc("uLive"),g?1:0),!t){l.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let y=s?Math.min(Math.max(o.gain??1,0),1):0,C=t.energy*y,z=t.gravity*y,w=this.field;w[0]=t.ox,w[1]=t.oy,w[2]=t.spine,w[3]=t.radius,w[4]=t.squash,w[5]=t.time,w[6]=C,w[7]=t.swell,w[8]=t.width,w[9]=t.height,w[10]=z,w[11]=t.glow,w[12]=t.clearRadius,w[13]=t.rim,w[14]=t.tilt,w[15]=t.ring?1:0,w[16]=t.hold,w[17]=t.launched?1:0,w[18]=t.hairClearRadius,l.uniform1fv(h.loc("uF"),w);let p=C>0;l.uniform1i(h.loc("uContent"),t.hasCleared?0:1),l.uniform1i(h.loc("uRevealed"),t.launched?1:0),l.uniform1i(h.loc("uLens"),p||z>0?1:0),l.uniform1i(h.loc("uSame"),o.same||i===s?1:0),l.uniform1i(h.loc("uRound"),o.round?1:0),l.uniform1f(h.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),l.uniform1f(h.loc("uRelease"),Math.max(o.release??0,0)),l.uniform1f(h.loc("uAmplitude"),n.amplitude),l.uniform1f(h.loc("uLensWidth"),n.lensWidth),l.uniform1f(h.loc("uAberration"),n.aberration),l.uniform1f(h.loc("uBlur"),p?Math.max(n.blur,br):0),l.uniform1f(h.loc("uBlurAhead"),n.blurAhead),l.uniform1f(h.loc("uBlurBehind"),n.blurBehind),l.uniform1f(h.loc("uNear"),br);let b=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let M=0;M<b;M++)this.pal.set(Fa(n.palette.colors[M]),M*3);this.ahead.set(Fa(n.palette.ahead)),this.behind.set(Fa(n.palette.behind))}if(l.uniform3fv(h.loc("uPal"),this.pal),l.uniform1i(h.loc("uPalCount"),Math.max(b,1)),l.uniform3fv(h.loc("uAhead"),this.ahead),l.uniform3fv(h.loc("uBehind"),this.behind),l.uniform1f(h.loc("uLead"),n.lead),l.uniform1f(h.loc("uTail"),n.tail),l.uniform1f(h.loc("uStrength"),n.strength),l.uniform1f(h.loc("uRimWidth"),n.rimWidth),l.uniform1f(h.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(h.loc("uCorner"),n.cornerRadius),l.uniform1f(h.loc("uUneven"),n.rimUnevenness),l.uniform1f(h.loc("uPulse"),n.rimPulse),l.uniform1f(h.loc("uHairW"),n.hairlineWidth),l.uniform1f(h.loc("uHairO"),n.hairlineOpacity),l.uniform1f(h.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(h.loc("uLumps"),r),this.quadDraw(h),a&&a.count>0){let M=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(M.p),l.uniform2f(M.loc("uSize"),this.sizePt.w,this.sizePt.h);let x=c/this.sizePt.w;l.uniform1f(M.loc("uScale"),x),l.uniform1f(M.loc("uPoint"),Math.ceil((n.particleSize+1)*x)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(l.bufferData(l.ARRAY_BUFFER,a.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=a.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,a.data,0,a.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,a.count),l.disable(l.BLEND)}}prime(t,n,r,a,o={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(t,n,r,a,o),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var Qu=["top","bottom","left","right","center"],fl={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},ed=`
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
`,hl=200,Da=["pointerdown","wheel","keydown"],td=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,nd=`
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
}`,Lr;function rd(){if(Lr!==void 0)return Lr;Lr=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(l,c)=>{let f=t.createShader(l);return f?(t.shaderSource(f,c),t.compileShader(f),f):null},r=n(t.VERTEX_SHADER,td),a=n(t.FRAGMENT_SHADER,nd),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(a)),null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[l]=t.getUniformLocation(o,l);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),Lr=void 0}),ml(),Lr={canvas:e,gl:t,at:i,hue:Math.random()*.4,born:performance.now()},Lr}function ml(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=ed,document.head.appendChild(e)}function Ia(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),o=a.getPropertyValue("view-transition-name");o&&o!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=a.display!=="none"}n=r?t.nextNode():ad(t)}}function ad(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function pl(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var Jr,od=393*852,sd=9e6,id={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function ld(){if(Jr!==void 0)return Jr;Jr=null;let e=document.createElement("canvas"),t=new Ba(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let a of r.pictures)a.remove();Jr=void 0}),ml();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-sweep]::view-transition-old(root) {}",0),o.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[o.cssRules[0],o.cssRules[1]])}catch{}return Jr=r,r}var cd=e=>{let[t,n,r]=bl(e);return[t*255,n*255,r*255]},za=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function ud(e,t){if(e){let[r,a,o,s]=[0,1,2,3].map(i=>cd(e[i%e.length]));return{colors:[a,o,r,s,a,za(o,s,.5),za(a,r,.5)],ahead:s,behind:r}}let n=r=>[0,1,2].map(a=>K(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*r+t.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:za(n(.2),[255,255,255],.45),behind:za(n(.7),[0,0,0],.3)}}function dd({point:e,keep:t,under:n,span:r,above:a,work:o,change:s,S:i,from:l,colors:c,taken:f,engine:h,w:v}){vr=!0;let g=t instanceof HTMLElement?t:null,y=g?.contains(document.activeElement)?document.activeElement:null;g&&(g.inert=!0);let C=()=>{!g||!g.inert||(g.inert=!1,y?.isConnected&&document.activeElement===document.body&&y.focus({preventScroll:!0}))},{canvas:z,renderer:w,pictures:p}=v,b=document.documentElement,M=innerWidth,x=innerHeight,X=f?.lean.canvas.isConnected?f:null,te=X?X.lean:wl(e,r,t,a),A=X?.gather??0,ne=X?.haze??0,be=xl(t,e,i.sink,A),ve=()=>i.beat>0?Ar(i.beat):void 0,H=l==="center",D=H?"center":l==="left"||l==="right"?"horizontal":"vertical",k=l==="right",ee=l==="top",N=K(Math.sqrt(M*x/od),.6,2.2),I=M/N,V=x/N,Z=rl(D),Re=Z;for(let[B,Me]of Object.entries({...id,...i.wave}))typeof Me=="number"&&Number.isFinite(Me)&&(Re[B]=Me);Z.palette=ud(c,i.palette),Z.cornerRadius=0,Z.hairlineWidth/=Math.sqrt(N),Z.particleSize/=Math.sqrt(N);let fe=Go(Z),_=il(Z),j={data:new Float32Array(_.length*3),count:0},ce=Wo(),ke={x:0,y:0,a:0},R=H&&n?.isConnected?n.getBoundingClientRect():null,Le=k?M-e.x:e.x,Ae=ee?x-e.y:e.y,Fe;if(H)Fe=R&&R.width>0?{x:R.left,y:R.top,w:R.width,h:R.height}:{x:Le-29*N,y:Ae-29*N,w:58*N,h:58*N};else if(D==="horizontal"){let B=Math.min(x*.5,240*N);Fe={x:-20*N,y:Ae-B/2,w:40*N,h:B}}else{let B=Math.min(M-48*N,345*N);Fe={x:Le-B/2,y:x-20*N,w:B,h:40*N}}let Ye={x:Fe.x/N,y:Fe.y/N,w:Fe.w/N,h:Fe.h/N},Ne=Math.min(2,devicePixelRatio||1,Math.sqrt(sd/(M*x))),rt=Math.max(1,Math.round(M*Ne)),st=Math.max(1,Math.round(x*Ne)),O=B=>B.hasAttribute("data-glass-skip")||B===t,G=(B,Me)=>{let le=p[B];le.isConnected||document.body.appendChild(le),(le.width!==rt||le.height!==st)&&(le.width=rt,le.height=st);let Oe=le.getContext("2d");return Oe?(Oe.setTransform(k?-Ne:Ne,0,0,ee?-Ne:Ne,k?rt:0,ee?st:0),Oe.globalAlpha=1,Oe.fillStyle=dr(document.body),Oe.fillRect(0,0,M,x),Kn(Oe,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:M,bottom:x},skip:O}),w.setScreen(le,I,V,Z.blur,Me),!0):!1};z.width=rt,z.height=st,z.style.width=`${M}px`,z.style.height=`${x}px`,z.style.transform=k||ee?`scale(${k?-1:1}, ${ee?-1:1})`:"",w.clear();let oe=(B=0,Me=0)=>{let le=ce.radius-Tr;if(le<=0)return"none";let Oe=[],_e=(we,me)=>Oe.push(`${(we-B).toFixed(1)}px ${(me-Me).toFixed(1)}px`);for(let[we,me]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])_e(we*M,me*x);let Ze=Math.cos(ce.tilt),he=Math.sin(ce.tilt);for(let we=0;we<=56;we++){let me=we/56*Math.PI*2,ut=((Math.cos(me)>=0?ce.spine:-ce.spine)+le*Math.cos(me))/ce.squash,Tt=le*Math.sin(me),Sn=(ce.ox+Ze*ut-he*Tt)*N,sn=(ce.oy+he*ut+Ze*Tt)*N;_e(k?M-Sn:Sn,ee?x-sn:sn)}return`polygon(evenodd, ${Oe.join(", ")})`},it=Tr+Z.swell+12,P="waiting",ue=performance.now(),Se=0,ze=0,Rt=0,Yt=1,tt={gather:A,haze:ne},Ge=!1,vt=null,nt=null,pt=new Set,Gt=()=>{for(let B of v.cut??[])B.style.clipPath=""},Ot=()=>{let B=!!vt&&!ce.hasCleared;vt?.skipTransition(),te?.end(),te=null,C(),B&&Ge&&(Ge=!1,G(1,"content"))},Be=B=>{Ot(),B instanceof PointerEvent&&B.isPrimary&&B.button===0&&vl(B)},gt=()=>{vt=null,nt?.cancel(),nt=null,Gt();for(let B of Da)removeEventListener(B,Be,!0);b.removeAttribute("data-sweep"),pl(pt),t?.removeAttribute("data-sweep-kept"),P==="run"&&Ot()},Ct=()=>{Rt=performance.now(),Yt=tt.gather,P="run"},yn=B=>B.catch(()=>{}).then(()=>{Ot(),Ge=!1,G(0,"content"),requestAnimationFrame(Ct)}),$t=()=>{P="turn",te?.still(),G(0,"content"),document.body.appendChild(z),Ia(pt),b.setAttribute("data-sweep",""),R&&t?.setAttribute("data-sweep-kept","");let B=Promise.resolve(),Me=!1,le=document.startViewTransition(async()=>{B=Promise.resolve().then(s),Me=!await Promise.race([B.then(()=>!0,()=>!0),Ar(hl).then(()=>!1)]),Me||(Ge=G(1,"revealed"),Ia(pt))});vt=le,le.finished.catch(()=>{}).then(gt),le.ready.then(()=>{if(Me){le.skipTransition(),yn(B);return}if(R)try{nt=b.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),nt.pause()}catch{}for(let Oe of Da)addEventListener(Oe,Be,{capture:!0,passive:!0});Ct()},()=>void yn(B))},Tn=()=>{te?.end(),te=null,be.end(),vt?.skipTransition(),Gt(),w.lost||w.clear(),z.remove(),vr=!1,C()};Promise.all([o,Ar(i.gather)]).then(ve).then(()=>{Se=performance.now(),ze=tt.gather,P="snap"},Tn);let kn=R?Math.max(...[R.left,R.right].flatMap(B=>[R.top,R.bottom].map(Me=>Math.hypot(B-(R.left+R.width/2),Me-(R.top+R.height/2))))):0;return h.drive(()=>{if(!vr)return!1;let B=performance.now(),{gather:Me,haze:le}=tt;if(P==="waiting"||P==="snap"){let Oe=K((B-ue)/(i.gather+i.beat));if(Me=A+Math.max(0,i.hold-A)*In(Oe)*Oe,le=ne,P==="snap"){let _e=Math.max(i.strike,ze),Ze=_e>0?i.snap*(1-ze/_e):0,he=Ze>0?K((B-Se)/Ze):1;if(Me=ze+(_e-ze)*gl(he),le=ne+(1-ne)*In(he),he>=1)return tt={gather:Me,haze:le},te?.lean(Me,le),be.to(Me),$t(),!0}}else if(P==="run"){if(w.lost)return Tn(),!1;let Oe=B-Rt,_e=K(Oe/(fe*1e3)),Ze=Math.max(0,1-Oe/Math.max(1,i.letGo))**2;if(Me=Yt*Ze,le=Math.min(1,Yt)*Ze,_e>=1)return Tn(),!1;if(ol(_e,Ye,I,V,Z,null,ce),vt){if(ce.hasCleared)Ot();else if(v.cut){v.cut[0].style.clipPath=oe();let we=te?.canvas.getBoundingClientRect();v.cut[1].style.clipPath=we?oe(we.left,we.top):""}nt&&(nt.currentTime=In(K((ce.radius*N-kn-24)/(.3*x)))*1e3)}let he=0;for(let we of _)ll(we,ce,Ye,Z,ke),!(ke.a<=.002)&&(j.data[he*3]=ke.x,j.data[he*3+1]=ke.y,j.data[he*3+2]=Math.floor(we.size*10)+Math.min(ke.a,.999),he++);j.count=he,w.setSize(I,V),w.setBlur(Z.blur),w.render(ce,Z,sl(_e*fe,I,V,0,Z.rimPulse),j,{floor:0,gain:1,round:!0,same:!Ge,release:Ge?it:0})}return tt={gather:Me,haze:le},te?.lean(Me,le),be.to(Me),!0}),!0}var In=e=>e*e*(3-2*e),gl=e=>1-(1-e)**3,bl=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Ar=e=>new Promise(t=>setTimeout(t,e));function vl(e){let t=a=>{if(r(),a.target!==document.documentElement)return;let o=document.elementFromPoint(e.clientX,e.clientY);!(o instanceof HTMLElement)||o===document.documentElement||(a.stopImmediatePropagation(),o.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),o.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function fd({zone:e,along:t,lag:n,center:r,sideways:a,far:o}){let l=n+e,c=Math.ceil((l+e+1.5*t)/4),f=c*4,h=document.createElement("canvas");h.width=a?c:96,h.height=a?96:c;let v=h.getContext("2d");if(!v)return null;let g=v.createImageData(h.width,h.height);for(let z=0;z<96;z++){let w=K(((z+.5)/96-r)/.5,-1,1),p=l-n*w*w;for(let b=0;b<c;b++){let M=K(((b+.5)*4-p+e)/(2*e)),x=o?c-1-b:b;g.data[(a?z*h.width+x:x*h.width+z)*4+3]=Math.round(255*M*M*(3-2*M))}}v.putImageData(g,0,0);let y=h.toDataURL("image/png"),C=new Image;return C.src=y,C.decode?.().catch(()=>{}),{url:y,length:f,crest:l,read:C}}var vr=!1,hd=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,wl=(e,t,n,r)=>Qi(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function xl(e,t,n,r){let a=n>0&&e instanceof HTMLElement?e:null;if(!a)return{to:i=>{},end:()=>{}};let o=a.getBoundingClientRect(),s={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${t.x-o.left}px ${t.y-o.top}px`,{to:i=>void(a.style.transform=`scale(${(1/(1+n*dn.pull*Math.max(0,i-r))).toFixed(4)})`),end:()=>{a.style.transformOrigin=s.origin,a.style.transform=s.transform}}}var dl=null;function yl({at:e,keep:t,under:n=t,span:r,above:a,tune:o,work:s,change:i,...l}){let c={...fl,...o},f=l.from??c.from,h=l.colors!==void 0?l.colors:c.colors,v=dl;dl=null;let g=hd()&&!vr?ar():null,y=g&&c.look==="wave"?ld():null;if(g&&y)return dd({point:e,keep:t,under:n,span:r,above:a,work:s,change:i,S:c,from:f,colors:h?.length?h:null,taken:v,engine:g,w:y});let C=g&&rd();if(!g||!C)return v?.lean.end(),!1;vr=!0;let z=t instanceof HTMLElement?t:null,w=z?.contains(document.activeElement)?document.activeElement:null;z&&(z.inert=!0);let{canvas:p,gl:b,at:M}=C,x=document.documentElement,X=innerWidth,te=innerHeight,A=Math.min(2,devicePixelRatio||1),ne=v?.lean.canvas.isConnected?v:null,be=ne?ne.lean:wl(e,r,t,a),ve=ne?.gather??0,H=ne?.haze??0,D=xl(t,e,c.sink,ve),k=()=>c.beat>0?Ar(c.beat):void 0,ee=h?.length?h:null,N=f==="center",I=f==="left"||f==="right",V=f==="bottom"||f==="right",Z=c.wake>0&&!!ee,Re=Math.max(.2,c.linger),fe=Z?Re:Math.max(.2,Math.sqrt(4.6/c.tight)),_=Math.hypot(Math.max(e.x,X-e.x),Math.max(e.y,te-e.y))/te,j=N?{start:0,end:_+fe}:{start:-.2,end:1+fe+c.curve},ce=K(I?e.y/te:e.x/X),ke=(B,Me)=>{let le=V?1-Me:Me;return I?[le*X,B*te]:[B*X,le*te]},R=(B,Me=0,le=0)=>{let Oe=j.start+(j.end-j.start)*B,_e=[],Ze=(he,we)=>_e.push(`${(he-Me).toFixed(1)}px ${(we-le).toFixed(1)}px`);if(N){let he=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[we,me]of he)Ze(we*X,me*te);for(let we=0;we<=48;we++){let me=we/48*Math.PI*2;Ze(e.x+Math.cos(me)*Oe*te,e.y+Math.sin(me)*Oe*te)}return`polygon(evenodd, ${_e.join(", ")})`}for(let he=0;he<=32;he++){let we=-.02+1.04*he/32,me=K((we-ce)/.5,-1,1);Ze(...ke(we,Oe-c.curve*me*me))}return Ze(...ke(1.02,Oe+3)),Ze(...ke(-.02,Oe+3)),`polygon(${_e.join(", ")})`},Le=I?X:te,Ae=N?0:Math.max(0,c.soft)*.5*Le/Math.sqrt(c.tight),Fe=Ae>0?fd({zone:Ae,along:Le,lag:c.curve*Le,center:ce,sideways:I,far:V}):null,Ye=((N?_:1+c.curve+Ae/Le)-j.start)/(j.end-j.start);p.width=Math.round(X*A),p.height=Math.round(te*A),p.style.width=`${X}px`,p.style.height=`${te}px`,b.viewport(0,0,p.width,p.height),b.uniform2f(M.uRes,p.width,p.height),b.uniform1f(M.uTight,c.tight),b.uniform2f(M.uTravel,j.start,j.end),b.uniform1f(M.uHue,C.hue),b.uniform1f(M.uBrightness,x.getAttribute("data-theme")==="dark"?c.dim:c.brightness),b.uniform1f(M.uSwell,c.swell),b.uniform1f(M.uCurve,c.curve),b.uniform1f(M.uCenter,ce),b.uniform1f(M.uFrom,Qu.indexOf(f)),b.uniform2f(M.uOrigin,e.x*A,e.y*A),b.uniform1f(M.uEdge,c.edge*A),b.uniform1f(M.uTones,c.tones),b.uniform1f(M.uWake,c.wake*A),b.uniform1f(M.uLine,Math.max(.5,c.line)*A),b.uniform1f(M.uDots,c.dots),b.uniform1f(M.uDpr,A),b.uniform1f(M.uLinger,Re);let Ne=N&&n?n.getBoundingClientRect():null,rt=()=>{let B=n?.isConnected?n.getBoundingClientRect():null;if(!n||!B||B.width<=0)return;let Me=Math.min(B.width/2,B.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);b.uniform4f(M.uUnder,(B.left+B.width/2)*A,(B.top+B.height/2)*A,B.width/2*A,B.height/2*A),b.uniform1f(M.uUnderR,Me*A)};b.uniform4f(M.uUnder,0,0,0,0),Ne&&rt();let st=Ne?Math.max(Math.hypot(Ne.left-e.x,Ne.top-e.y),Math.hypot(Ne.right-e.x,Ne.top-e.y),Math.hypot(Ne.left-e.x,Ne.bottom-e.y),Math.hypot(Ne.right-e.x,Ne.bottom-e.y)):0,O=[(st+24)/(j.end*te),(st+24)/(j.end*te)+.3/j.end].map(B=>K(B,0,.98)),G=B=>1-In(K((B-O[0])/Math.max(.001,O[1]-O[0])));if(b.uniform1f(M.uStops,ee?1:0),ee)for(let B=0;B<4;B++)b.uniform3f(M[`uC${B}`],...bl(ee[B%ee.length]));let{a:oe,b:it,c:P,d:ue}=c.palette;b.uniform3f(M.uPalA,oe[0],oe[1],oe[2]),b.uniform3f(M.uPalB,it[0],it[1],it[2]),b.uniform3f(M.uPalC,P[0],P[1],P[2]),b.uniform3f(M.uPalD,ue[0],ue[1],ue[2]),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT),document.body.appendChild(p);let Se=c.hold>=c.strike,ze="waiting",Rt=performance.now(),Yt=0,tt=0,Ge=0,vt=1,nt=1,pt={gather:ve,haze:H,progress:0,strength:0},Gt=null,Ot=[],Be=new Set,gt=()=>{Gt?.skipTransition(),be?.end(),be=null},Ct=B=>{gt(),B instanceof PointerEvent&&B.isPrimary&&B.button===0&&vl(B)},yn=()=>{Gt=null;for(let B of Ot)B.cancel();Ot=[];for(let B of Da)removeEventListener(B,Ct,!0);x.removeAttribute("data-sweep"),pl(Be),t?.removeAttribute("data-sweep-kept"),ze==="run"&&gt()},$t=()=>{Ge=performance.now(),vt=pt.strength,nt=pt.gather,ze="run"},Tn=()=>{ze="turn",be?.still(),Ia(Be),x.setAttribute("data-sweep",""),Ne&&t?.setAttribute("data-sweep-kept","");let B=Promise.resolve(),Me=!1,le=document.startViewTransition(async()=>{B=Promise.resolve().then(i),Me=!await Promise.race([B.then(()=>!0,()=>!0),Ar(hl).then(()=>!1)]),Me||Ia(Be)});Gt=le,le.finished.catch(()=>{}).then(yn),le.ready.then(()=>{if(Me){le.skipTransition(),B.catch(()=>{}).then(()=>{gt(),requestAnimationFrame($t)});return}let Oe=(we,me=0,ut=0)=>{try{let Tt=x.animate({clipPath:[R(0,me,ut),R(1,me,ut)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:we});Tt.pause(),Ot.push(Tt)}catch{}},_e=(we,me=0,ut=0)=>{if(!Fe)return!1;try{let Tt=Wt=>{let kt=(j.start+(j.end-j.start)*Wt)*Le-Fe.crest,wt=V?Le-kt-Fe.length:kt;return I?`${(wt-me).toFixed(1)}px ${-ut}px`:`${-me}px ${(wt-ut).toFixed(1)}px`},Sn=I?`${Fe.length}px ${te}px`:`${X}px ${Fe.length}px`,sn=`url("${Fe.url}")`,Pe=x.animate({maskImage:[sn,sn],maskSize:[Sn,Sn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Tt(0),Tt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:we});return Pe.pause(),Ot.push(Pe),!0}catch{return!1}},Ze=(we,me=0,ut=0)=>void(_e(we,me,ut)||Oe(we,me,ut));Ze("::view-transition-old(root)");let he=be?.canvas.getBoundingClientRect();if(he&&Ze("::view-transition-new(sweep-lean)",he.left,he.top),Ne)try{let we=x.animate({opacity:[1,1,0,0],offset:[0,O[0],O[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});we.pause(),Ot.push(we)}catch{}for(let we of Da)addEventListener(we,Ct,{capture:!0,passive:!0});$t()},()=>B.catch(()=>{}).then(()=>{gt(),$t()}))},kn=()=>{be?.end(),be=null,D.end(),Gt?.skipTransition(),p.remove(),vr=!1,z&&(z.inert=!1,w?.isConnected&&document.activeElement===document.body&&w.focus({preventScroll:!0}))};return Promise.all([s,Ar(c.gather)]).then(k).then(()=>{Yt=performance.now(),tt=pt.gather,ze="snap"},kn),g.drive(()=>{if(!vr)return!1;let B=performance.now(),{gather:Me,haze:le,progress:Oe,strength:_e}=pt,Ze={along:0,ring:0};if(ze==="waiting"||ze==="snap"){let he=K((B-Rt)/(c.gather+c.beat));if(Me=ve+Math.max(0,c.hold-ve)*In(he)*he,le=Se?Math.max(H,Math.min(1,Me)):H,_e=(Se?1:.55)*In(he),Oe=c.peek*In(he),ze==="snap"){let we=Math.max(c.strike,tt),me=we>0?c.snap*(1-tt/we):0,ut=me>0?K((B-Yt)/me):1;Me=tt+(we-tt)*gl(ut),le=H+(1-H)*In(ut),_e=Math.max(_e,In(ut)),ut>=1&&Tn()}}else if(ze==="run"){let he=B-Ge,we=K(he/c.run),me=Math.max(0,1-he/c.release)**2;Me=nt*me,le=Math.min(1,nt)*me;let ut=c.rippleRun>0?K(he/c.rippleRun):1;Ze={along:dn.peek+(1-dn.peek)*(1-(1-ut)**2.4),ring:c.ripple*(1-ut)**1.2*In(K(he/c.ramp))},Oe=c.peek+(1-c.peek)*(1-(1-we)**2.4),_e=(Z?1-In(K((we-.7)/.3)):(1-we)**1.2)*(vt+(1-vt)*In(K(he/c.ramp)));for(let Tt of Ot)Tt.currentTime=K(Oe)*1e3;if(Gt&&Oe>=Ye&&gt(),we>=1)return kn(),!1}return pt={gather:Me,haze:le,progress:Oe,strength:_e},be?.lean(Me,le),D.to(Me),be?.ripple(Ze.along,Ze.ring),b.uniform1f(M.uTime,(B-C.born)/1e3),b.uniform1f(M.uProgress,Oe),b.uniform1f(M.uAlpha,K(_e*c.alpha,0,1.5)),b.uniform1f(M.uUnderA,ze==="run"?G(Oe):1),b.uniform1f(M.uDusk,K(c.dusk)*K(Me)),Ne&&rt(),b.clear(b.COLOR_BUFFER_BIT),b.drawArrays(b.TRIANGLE_STRIP,0,4),!0}),!0}function kl(e,t=fl.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},o=0;for(let f of document.querySelectorAll("[data-sweep-above]"))o=Math.max(o,f.getBoundingClientRect().bottom);let s=o<a.y?o:0,i=t==="top"?{x:a.x,y:s}:t==="bottom"?{x:a.x,y:innerHeight}:t==="left"?{x:0,y:a.y}:t==="right"?{x:innerWidth,y:a.y}:a,l=t==="center"&&o<a.y?(a.y-o)/dn.reach:1/0,c=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:i,keep:e.closest("[data-sweep-keep]")??e,under:c,span:Math.min(innerWidth,innerHeight,l),above:s,from:t}}var Et=require("react/jsx-runtime"),md={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},pd=3,gd={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},Sl={duration:.25,gap:.01},bd=.25,vd=.54,wd=.6,xd=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,_a=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,yd={maskImage:`${_a("to right")},${_a("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${_a("to right")},${_a("to bottom")}`,WebkitMaskComposite:"source-in"},Ml={scale:"var(--glass-bend, 1)"},qo="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",Xo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},kd=()=>(0,Et.jsxs)("svg",{...Xo,strokeWidth:"2",children:[(0,Et.jsx)("path",{d:"M4 12h14"}),(0,Et.jsx)("path",{d:"m11 5 7 7-7 7"})]}),Sd=()=>(0,Et.jsx)("svg",{...Xo,strokeWidth:"2.5","data-glass-spin":"",children:(0,Et.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),Md=()=>(0,Et.jsx)("svg",{...Xo,strokeWidth:"2.5",children:(0,Et.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function Rl({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:a,errorLabel:o,resetAfter:s=0,resetKey:i,icon:l,sweep:c=!1,material:f="clear",size:h="md",tint:v,disabled:g=!1,className:y="",type:C="button",...z}){let w=md[h],[p,b]=(0,vn.useState)("idle"),[M,x]=(0,vn.useState)(!1),[X,te]=(0,vn.useState)(!1),[A,ne]=(0,vn.useState)(),[be,ve]=(0,vn.useState)(0),H=(0,vn.useRef)(null),D=(0,vn.useRef)(!0),k=p==="pending"?r??e:p==="success"?a??e:M?o??e:e;(0,vn.useEffect)(()=>{let _=H.current;if(!_)return;let j=new ResizeObserver(()=>ne(_.offsetWidth));return j.observe(_),()=>j.disconnect()},[]),(0,vn.useEffect)(()=>(D.current=!0,()=>{D.current=!1}),[]),(0,vn.useEffect)(()=>{if(p!=="success"||!s)return;let _=setTimeout(()=>b("idle"),s);return()=>clearTimeout(_)},[p,s]);let ee=(0,vn.useRef)(0),N=(0,vn.useRef)(i);(0,vn.useEffect)(()=>{Object.is(N.current,i)||(N.current=i,ee.current++,b("idle"),x(!1))},[i]);let I=_=>{if(p!=="idle"||g)return;let j=++ee.current,ce=()=>D.current&&j===ee.current;te(!0),x(!1),b("pending");let ke=new Promise(Ne=>Ne(t())),R=()=>{ce()&&(b("success"),ve(Ne=>Ne+1))},Le=Ne=>{ce()&&(b("idle"),x(!0)),n?.(Ne)},Ae=c===!0?{}:c||null;if(!Ae)return void ke.then(R,Le);let Fe=()=>{let Ne;return(0,El.flushSync)(()=>{R(),Ne=Ae.change?.()}),Ne},Ye=kl(_,Ae.from);f==="clear"&&(Ye.under=null),yl({...Ye,colors:Ae.colors,tune:Ae.tune,work:ke,change:Fe})?ke.catch(Le):ke.then(Fe,Le)},V=X?{"data-glass-in":""}:{},Z=typeof k=="string",Re=X?Z?Sl.duration+Sl.gap*Math.max(0,Array.from(k).length-1):bd:0,fe=Math.max(Re,X?vd:0)+wd;return(0,Et.jsxs)("button",{type:C,"data-glass-host":"","data-glass-tempo":"quick","data-state":p,"aria-busy":p==="pending","aria-disabled":p!=="idle"||void 0,disabled:g,onClick:_=>I(_.currentTarget),style:{paddingRight:w.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${w.host} ${gd[f]} ${y}`,...z,children:[(0,Et.jsx)(Ca,{material:f,tint:v,droplet:p==="idle"?"apart":"merged",pulse:be,pulseHold:fe}),(0,Et.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:xd}),(0,Et.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${qo}`,style:{width:A,...yd,...Ml},children:[(0,Et.jsx)("span",{ref:H,className:"invisible absolute",children:k}),Z?(0,Et.jsx)("span",{children:Array.from(k,(_,j)=>(0,Et.jsx)("span",{...X?{"data-glass-letter":""}:{},style:{"--glass-c":j},children:_},j))},p):(0,Et.jsx)("span",{...V,children:k},p)]}),(0,Et.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${qo}`,style:{width:p==="idle"?w.apart-w.merged:0}}),p==="idle"&&(0,Et.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:w.cap}}),(0,Et.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${qo} ${w.drop}`,style:{...Ml,translate:p==="idle"?void 0:`${-pd}px`},children:(0,Et.jsx)("span",{className:"flex",...V,children:p==="pending"?(0,Et.jsx)(Sd,{}):p==="success"?(0,Et.jsx)(Md,{}):l??(0,Et.jsx)(kd,{})},p)}),(0,Et.jsx)("span",{className:"sr-only",children:e}),(0,Et.jsx)("span",{role:"status",className:"sr-only",children:p==="pending"?r??"":p==="success"?a??"":M?o??"":""})]})}var wn=require("react");var ft=require("react/jsx-runtime"),Yo=80,Oa={speed:.6,from:.5,window:80},Ua=Yo*1.35/120,Cl=.12,Ed=.2,Rd=.12,Cd={omega:17,zeta:.8},Td=.2,Ld=.74,Ad=.043,Pd=1.35,Fd=.8,Nd={omega:24,zeta:.32},Bd=.78,Vo=16,zd=.75,Dd=1.15,Id=.2,_d=.6,Od="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",Ud=.8,Gd=6,Ga="inset(8px 0 round 999px)",$d=.9,Wd=4200,Qr={seconds:2,spread:2,reach:75},Hd=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*Qr.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},qd=.6,Xd={omega:18,zeta:1},Ko={omega:40,zeta:1},Vd={omega:20,zeta:1},Kd={omega:30,zeta:1},Tl=.25,Ll=4,jd=.75,Yd=.09,Al=.12,Zd=29,Jd=18.7,Qd=.99,ef={omega:13.4,zeta:1},tf={omega:22,zeta:.75},nf={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},Zo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},rf=[9.5,5.5,16,12,9.5,18.5],af=[4.5,12.75,10.5,18.75,19.5,5.25],jo=e=>{let t=rf.map((n,r)=>+ht(n,af[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},of=()=>(0,ft.jsx)("svg",{...Zo,strokeWidth:"2.5","data-glass-spin":"",children:(0,ft.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function $a({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:a,errorLabel:o,threshold:s=.9,resetAfter:i=0,hint:l=!0,shimmer:c=!0,icon:f,size:h="md",fillClassName:v="bg-[#3291FF] text-white",fill:g=!0,mirror:y=!1,disabled:C=!1,className:z=""}){let w=nf[h],[p,b]=(0,wn.useState)("idle"),[M,x]=(0,wn.useState)(!1),[X,te]=(0,wn.useState)(!1),A=(0,wn.useRef)(null),ne=(0,wn.useRef)(null),be=(0,wn.useRef)(null),ve=(0,wn.useRef)(!0),H=(0,wn.useRef)(""),D=_=>{b("idle"),x(_),be.current?.unlock()},k=async()=>{te(!0),x(!1),b("pending");try{await t(),ve.current&&b("success")}catch(_){ve.current&&D(!0),n?.(_)}},ee=M?o??e:e,N=c&&!M&&!C,I=(0,wn.useRef)({run:k,threshold:s,hint:l,disabled:C,state:p,fill:g,mirror:y,shimmers:N});I.current={run:k,threshold:s,hint:l,disabled:C,state:p,fill:g,mirror:y,shimmers:N},(0,wn.useEffect)(()=>(ve.current=!0,()=>{ve.current=!1}),[]),(0,wn.useEffect)(()=>be.current?.wake(),[p,N]),(0,wn.useEffect)(()=>{if(p!=="success"||!i)return;let _=setTimeout(()=>D(!1),i);return()=>clearTimeout(_)},[p,i]),(0,wn.useEffect)(()=>{let _=A.current,j=ne.current,ce=j?.getContext("2d");if(!_||!j||!ce)return;let ke=Y=>_.querySelector(`[data-glass-slide="${Y}"]`),R=ke("track"),Le=ke("bed"),Ae=ke("label"),Fe=ke("fill"),Ye=ke("copy"),Ne=ke("status"),rt=ke("thumb"),st=ke("disc"),O=ke("done"),G=ke("mark"),oe=ke("glyph"),it=ke("spinner"),P=ke("check");if(!R||!Le||!Ae||!Fe||!Ye||!Ne||!rt||!st||!O||!G||!it||!P)return;let ue=G.querySelector('[data-glass-slide="ink"]'),Se=P.querySelector("path"),ze=ar(),Rt=window.matchMedia("(prefers-reduced-motion: reduce)"),Yt=0,tt=0,Ge=0,vt=0,nt=1,pt=[1,1,1],Gt=[.2,.57,1],Ot=[1,1,1],Be="none",gt=I.current.state!=="idle",Ct=gt,yn=!1,$t=0,Tn=0,kn=-1,B=[],Me=0,le=0,Oe=!1,_e=!1,Ze="",he={x:0,v:0},we={x:0,v:0},me=1,ut=1,Tt=0,Sn={x:0,v:0},sn=8,Pe=8,Wt=!1,kt="",wt=!1,Ut=!1,Lt={x:0,v:0},Ht={x:gt?1:0,v:0},fn={x:0,v:0},ln={x:0,v:0},Zt={x:0,v:0},Ln={x:0,v:0},tn={x:0,v:0},Nn={x:0,v:0},nn=I.current.state==="success",rn="",Wn=!1,Ke=!1,At=[],Qn=()=>{let Y=ke("band"),U=Y?.firstElementChild,ae=!!Y&&!!U&&I.current.shimmers&&F.visible&&!Wn&&!Rt.matches;if(ae===Ke||(Ke=ae,At.forEach(ie=>ie.cancel()),At=[],!ae||!Y||!U))return;let Ee=`translateX(${Qr.reach}%)`,$e=`translateX(${-Qr.reach}%)`,je={duration:Qr.seconds*1e3,iterations:1/0};At=[Y.animate({transform:[$e,Ee]},je),U.animate({transform:[Ee,$e]},je)]},Bn=null,er=null,Hn="",qn=()=>void(Hn=""),tr=(Y,U)=>{let ae=Ke?ke("band"):null,Ee=ae?.firstElementChild;if(!ae||!Ee)return;let $e=Ee.getBoundingClientRect(),je=ae.getBoundingClientRect(),ie=Math.ceil($e.width),at=Math.ceil($e.height),De=(Bn??=document.createElement("canvas")).getContext("2d"),de=(er??=document.createElement("canvas")).getContext("2d");if(!De||!de||!ie||!at)return;let We=Math.min(2,window.devicePixelRatio||1);Bn.width=Math.ceil(ie*We),Bn.height=Math.ceil(at*We);let xe=getComputedStyle(Ee),Ue=`${ie}|${at}|${We}|${Ee.textContent}|${xe.color}|${xe.font}|${xe.letterSpacing}|${xe.textTransform}|${xe.direction}|${document.documentElement.lang}`;Ue!==Hn&&(Hn=Ue,er.width=Bn.width,er.height=Bn.height,de.setTransform(We,0,0,We,0,0),Kn(de,Ee,{origin:$e})),De.drawImage(er,0,0),De.setTransform(We,0,0,We,0,0);let Qe=je.left+je.width/2-$e.left,He=Qr.spread*(Ee.textContent??"").length,Je=De.createLinearGradient(Qe-He,0,Qe+He,0);if(Je.addColorStop(0,"rgba(0,0,0,0)"),Je.addColorStop(.5,"#000"),Je.addColorStop(1,"rgba(0,0,0,0)"),De.globalCompositeOperation="destination-in",De.fillStyle=Je,De.fillRect(0,0,ie,at),Y.save(),kt!=="hidden"){let hn=Fe.getBoundingClientRect().right-U.left;Y.beginPath(),Y.rect(hn,-1e4,2e4,2e4),Y.clip()}Y.globalAlpha=Number(Ae.style.opacity||1),Y.drawImage(Bn,$e.left-U.left,$e.top-U.top,ie,at),Y.restore()},u=()=>{if(Yt=_.offsetWidth,tt=_.offsetHeight,Ge=rt.offsetWidth,vt=(tt-Ge)/2,nt=Math.max(1,Yt-tt),sn=Math.max(0,-Le.offsetTop),Pe=Math.max(0,vt-Fe.offsetTop),_.style.setProperty("--glass-slide-ink",getComputedStyle(Fe).color),Ye.style.width=`${Yt-tt}px`,Ct&&Be==="none"&&(he.x=we.x=nt),ze){let Y=ze.resolveColor(getComputedStyle(st).backgroundColor);pt=[Y[0],Y[1],Y[2]];let U=ze.resolveColor(getComputedStyle(O).backgroundColor);Gt=[U[0],U[1],U[2]];let ae=ze.resolveColor(dr(_.parentElement));Ot=[ae[0],ae[1],ae[2]]}},d=()=>{let Y=K(he.x/nt),U=K(Ht.x),ae=U*nt,Ee=Ge/2,$e=Be==="drag"?0:Math.max(0,-he.x),je=Math.min(Id,Dd*$e/Ge),ie=Math.max(he.x,-(vt+Ee*je));Tt=ie;let at=Math.min(0,Tt+Ee*je),De=Math.max(0,we.x-ae-at),de=Math.max(0,Tt-ae-at),We=de-De,xe=12*Y,Ue=K(Math.abs(he.v)/(22*Ge)),Qe=Math.min(Vo,zd*Math.min(vt,Math.max(0,-ie))),He=Math.min(Vo,Bd*Math.max(0,ie-nt));me=(1+Ed*Ue)*(1-je)*(1+Al*tn.x),ut=(1-Rd*Ue)*(1+_d*je)*(1+Al*Nn.x),st.style.scale=Math.abs(me-1)>.004||Math.abs(ut-1)>.004?`${me.toFixed(3)} ${ut.toFixed(3)}`:"";let Je=String(+((1-.7*Y)*(1-Fn(0,1/3,U))).toFixed(3)),hn=Math.max(0,Sn.x)*Ad*tt*(1+Fd*Ue),mn=Pd*Ge/2;rt.style.translate=`${Tt.toFixed(2)}px`,R.style.left=`${(ae-Qe).toFixed(2)}px`,R.style.right=`${(-He).toFixed(2)}px`,Fe.style.translate=`${(ae+at).toFixed(2)}px`,Fe.style.width=`${(Math.max(De,de)+Ge).toFixed(2)}px`;let Mn=hn*Ud;if(We>.5||Mn>.02){let dt=De+Ee,Pn=de+Ee,xt=Vn=>Mn*Math.exp(-(((Vn-Pn)/mn)**2)),Q=Math.max(1,Math.round((dt-Ee)/6)),bt="",lt="";for(let Vn=0;Vn<=Q;Vn++){let or=Ee+(dt-Ee)*Vn/Q,Fr=xt(or);bt+=`L${or.toFixed(1)} ${(Pe-Fr).toFixed(2)}`,lt=`L${or.toFixed(1)} ${(Pe+Ge+Fr).toFixed(2)}${lt}`}let ot=dt,Cn="",Xt="";if(We>.5){let Vn=Math.min(Td*We,Ld*Ee),or=(dt+We/2).toFixed(1),Fr=(Pe+Vn).toFixed(2),as=(Pe+Ge-Vn).toFixed(2);Cn=`C${or} ${Fr} ${or} ${Fr} ${Pn.toFixed(1)} ${(Pe-xt(Pn)).toFixed(2)}`,Xt=`C${or} ${as} ${or} ${as} ${dt.toFixed(1)} ${(Pe+Ge+xt(dt)).toFixed(2)}`,ot=Pn}let pn=xt(Ee),xr=xt(ot),Pr=Vn=>`A${Ee} ${(Ee+Vn).toFixed(2)} 0 0 1 `;Fe.style.clipPath=`path('M${Ee} ${(Pe-pn).toFixed(2)}${bt}${Cn}${Pr(xr)}${ot.toFixed(1)} ${(Pe+Ge+xr).toFixed(2)}${Xt}${lt}${Pr(pn)}${Ee} ${(Pe-pn).toFixed(2)}Z')`,Wt=!0}else Wt&&(Fe.style.clipPath=Ga,Wt=!1);let zn=Math.max(De,de)-.5,Xn=I.current.fill?ht(_e?K(Lt.x):0,1,K(zn/Gd)):0,Jt=Xn<.01?"hidden":Xn>.99?"":String(+Xn.toFixed(3));Jt!==kt&&(kt=Jt,Fe.style.visibility=Jt==="hidden"?"hidden":"",Fe.style.opacity=Jt==="hidden"?"":Jt);let et=Yt-ae+Qe+He;if(hn>.02&&et-tt>1){let dt=tt/2,Pn=vt+Tt+Ge/2-ae+Qe,xt=pn=>hn*Math.exp(-(((pn-Pn)/mn)**2)),Q=Math.max(2,Math.round((et-tt)/6)),bt="",lt="";for(let pn=0;pn<=Q;pn++){let xr=dt+(et-tt)*pn/Q,Pr=xt(xr);bt+=`L${xr.toFixed(1)} ${(sn-Pr).toFixed(2)}`,lt=`L${xr.toFixed(1)} ${(sn+tt+Pr).toFixed(2)}${lt}`}let ot=xt(dt),Cn=xt(et-dt),Xt=pn=>`A${dt} ${(dt+pn).toFixed(2)} 0 0 1 `;Le.style.clipPath=`path('M${dt} ${(sn-ot).toFixed(2)}${bt}${Xt(Cn)}${(et-dt).toFixed(1)} ${(sn+tt+Cn).toFixed(2)}${lt}${Xt(ot)}${dt} ${(sn-ot).toFixed(2)}Z')`,Ut=!0}else Ut&&(Le.style.clipPath=Ga,Ut=!1);Ae.style.translate=`${xe.toFixed(2)}px`,Ae.style.opacity=Je,Wn=+Je<.01,Ye.style.translate=`${(xe-ae-at).toFixed(2)}px`,Ye.style.opacity=Je,Ne.style.opacity=String(+Fn(.5,1,U).toFixed(3));let En=+K(fn.x).toFixed(3),Rn=+K(ln.x).toFixed(3),An=+K(Zt.x).toFixed(3),cn=+K(Ln.x).toFixed(3),qt=`${En} ${Rn} ${An} ${cn} ${_e}`;if(qt!==rn){if(rn=qt,O.style.opacity=_e?"0":String(+Math.sqrt(Rn).toFixed(3)),Le.style.opacity=Rn>0?String(+(1-Rn).toFixed(3)):"",st.style.opacity=Rn>0&&!_e?String(+(1-Rn).toFixed(3)):"",G.style.opacity=String(+((1-En)*(1-cn)).toFixed(3)),it.style.opacity=String(En),P.style.opacity=String(+((1-En)*cn).toFixed(3)),ue&&Se){let dt=jo(An);ue.setAttribute("d",dt),Se.setAttribute("d",dt)}else if(oe){let dt=cn>0&&cn<1;oe.style.scale=dt?String(+ht(1,Tl,cn).toFixed(3)):"",oe.style.filter=dt?`blur(${+(Ll*cn).toFixed(2)}px)`:"",P.style.scale=dt?String(+ht(Tl,1,cn).toFixed(3)):"",P.style.filter=dt?`blur(${+(Ll*(1-cn)).toFixed(2)}px)`:""}}let Ft=String(Math.round(Y*100));Ft!==Ze&&_.setAttribute("aria-valuenow",Ze=Ft)},T=()=>{_e&&(_e=!1,Lt.x=Lt.v=0,delete _.dataset.glassMoving,delete _.dataset.glassTraveling,F.dirty=!0)},S=()=>{_e||!ze||!F.visible||Rt.matches||(u(),_e=!0)},m=()=>{gt=!0,Be="none",_.style.cursor=""},E=(Y,U)=>{let ae=gt?nt:0;Be==="drag"?ae=$t<0?vt*$t/(Ge/2-$t):Math.min($t,nt):Be==="keys"?ae=le*nt:Be==="hold"&&(Me=U?1:Math.min(1,Me+Y/$d),ae=Me*nt,Me>=1&&m());let Ee=!1;if(U)he.x=we.x=ae,he.v=we.v=Sn.x=Sn.v=0,T();else{let He=Be==="drag"||Be==="hold";Be!=="none"&&(wt=!1);let Je=It(he,ae,He?un.drag:wt?tf:un.slide,Y);Je||(wt=!1);let hn=_e&&(He||Math.abs(he.x-ae)>Ge*.06),mn=_e&&It(Lt,hn?1:0,un.press,Y);if(_e){let Xn=gt&&Be==="none"&&!I.current.fill&&Lt.x>.5;!hn&&!Xn?delete _.dataset.glassTraveling:"glassMoving"in _.dataset&&(_.dataset.glassTraveling="")}let Mn=It(we,he.x,Cd,Y),zn=It(Sn,He?1:0,Nd,Y);Ee=Je||mn||Mn||zn}gt&&!Ct&&!yn&&Math.abs(he.x-nt)<=Ge*.06&&(Ct=!0,Oe=!0,I.current.run());let $e=Ct?1:0,je=!1;U?(Ht.x=$e,Ht.v=0):je=It(Ht,$e,ef,Y);let ie=!1;yn&&Ht.x<=Yd&&(yn=gt=!1,ie=wt=!0);let at=I.current.state,De=at==="success"&&Be==="none"&&Ht.x>Qd;De&&!nn&&!U&&(tn.v+=Zd,Nn.v+=Jd,ze?.light(F,{on:st,press:!0,brief:!0})),nn=De;let de=at==="pending"&&Ht.x>qd?1:0,We=De||at!=="success"&&ln.x>.5&&Ht.x>jd?1:0,xe=De?1:0,Ue=!1;if(U)fn.x=de,ln.x=Ln.x=We,Zt.x=xe,tn.x=Nn.x=0,fn.v=ln.v=Zt.v=Ln.v=tn.v=Nn.v=0;else{let He=It(fn,de,de?Xd:Ko,Y),Je=It(ln,We,Ko,Y),hn=It(Zt,xe,Vd,Y),mn=It(Ln,We,ue?Ko:Kd,Y),Mn=It(tn,0,un.hoverX,Y),zn=It(Nn,0,un.hoverY,Y);Ue=He||Je||hn||mn||Mn||zn}d(),Qn();let Qe=Ke&&_e&&Lt.x>.05;return Ee||je||Ue||ie||Qe||Be==="hold"&&!U},L=0,q=0,$=Y=>{L=0;let U=q?Math.min((Y-q)/1e3,1/30):1/60;q=Y,E(U,Rt.matches)?L=requestAnimationFrame($):q=0},J=()=>{ze?ze.wake():L||(L=requestAnimationFrame($))},F={canvas:j,ctx:ce,dirty:!1,visible:!1,step:E,lens:Y=>{if(!_e||!ze)return null;Y&&(u(),qn());let U=K(Lt.x,-.12,1.15),ae=K(Lt.x),Ee=1-ae,$e=I.current.state!=="idle"?72:0,je=Math.round(Ge*.75+12)+Vo+$e,ie=Math.round(Ge*.3+6)+$e,at=Math.round(Ge*1.1+8)+$e,De=_.getBoundingClientRect(),de=vt+Tt+Ge/2,We=ze;return{left:-je,top:-ie,width:Yt+2*je,height:tt+ie+at,unit:Ge/Yo,cx:je+de,cy:ie+tt/2,hx:Ge/2*(1+Cl*U)*me,hy:Ge/2*(1+Cl*U)*ut,radius:999,bodyX:0,bevel:ht(Yo*.42,62*Ua,ae),shadow:.12*ht(.55,1,ae),shadowSoftness:34*Ua*ht(.6,1,ae),shadowOffset:22*Ua*ht(.5,1,ae),strength:1,color:rr(pt,Gt,K(ln.x)),surface:Ot,edgeClear:0,refraction:{paint:xe=>{xe.translate(je,ie),Kn(xe,_,{origin:De,skip:Ue=>Ue===j||Ue===rt||Ue.dataset.glassSlide==="band",onStale:()=>{F.dirty=!0,We.wake()}}),tr(xe,De)},refract:ht(6,37,ae)*Ua*ht(.06,1,ae),magnify:.12*ae,dispersion:.12*ae,blurCenter:ht(.35,4,Ee),blurEdge:ht(2.2,4,Ee),frost:Ee,part:!0},cursorLight:!0,pointerLight:!0,reflection:I.current.mirror?{height:Ge,paint:(xe,Ue)=>{Sa(xe,document.body,{left:De.left-je,top:De.top-ie,width:Yt+2*je,height:tt+ie+at},Ue,{skip:Qe=>Qe===j||Qe===rt||Qe.hasAttribute("data-glass-skip"),onStale:()=>{F.dirty=!0,We.wake()}})}}:void 0,screenX:De.left+de,screenY:De.top+tt/2}},drawn:()=>{!_e||"glassMoving"in _.dataset||(_.dataset.glassMoving="",(Be!=="none"||Lt.x>.05)&&(_.dataset.glassTraveling=""))},lost:()=>{ze=null,T(),J()}},Ce=()=>!gt&&!I.current.disabled&&I.current.state==="idle",ge=Y=>Y.clientX-_.getBoundingClientRect().left,re=Y=>{if(Be!=="drag"||Y.pointerId!==kn)return;$t=ge(Y)-Tn;let U=Y.timeStamp;for(B.push({x:$t,t:U});B.length>2&&U-B[0].t>Oa.window;)B.shift();$t>=nt&&m(),J()},Xe=Y=>{if(Be!=="drag"||Y.pointerId!==kn)return;kn=-1,_.style.cursor="";let U=K($t,0,nt)/nt,ae=B[0],Ee=ae&&Y.timeStamp-ae.t>0&&Y.timeStamp-ae.t<=Oa.window*2?($t-ae.x)/(Y.timeStamp-ae.t):0;B=[],Y.type==="pointerup"&&(U>=I.current.threshold||U>=Oa.from&&Ee>=Oa.speed)?m():Be="none",J()},St=Y=>{if(Y.button!==0||Be==="drag"||!Ce())return;let U=ge(Y),ae=vt+he.x;if(!(U<ae-10||U>ae+Ge+10)){Oe=!0,Be="drag",kn=Y.pointerId,Tn=U-he.x,$t=he.x,B=[{x:he.x,t:Y.timeStamp}];try{_.setPointerCapture(Y.pointerId)}catch{}_.style.cursor="grabbing",S(),J()}},pe=Y=>{if(!Ce())return;let U=Y.key,ae=U==="ArrowRight"||U==="ArrowUp"?.1:U==="ArrowLeft"||U==="ArrowDown"?-.1:U==="PageUp"?.25:U==="PageDown"?-.25:0,Ee=U===" "||U==="Enter";!ae&&!Ee&&U!=="Home"&&U!=="End"||(Y.preventDefault(),!(Be==="drag"||Ee&&Y.repeat)&&(Oe=!0,Ee?(Be="hold",Me=K(he.x/nt)):(le=U==="Home"?0:U==="End"?1:K((Be==="keys"?le:0)+ae),Be="keys",le>=.999?m():le<=.001&&(Be="none")),S(),J()))},zt=()=>{Be!=="hold"&&Be!=="keys"||(Be="none",J())},Dt=Y=>{Be==="hold"&&(Y.key===" "||Y.key==="Enter")&&zt()};be.current={unlock:()=>{gt&&(Ct=!1,yn=!0,Be="none",J())},wake:()=>{Qn(),J()}},_.addEventListener("pointerdown",St),_.addEventListener("pointermove",re),_.addEventListener("pointerup",Xe),_.addEventListener("pointercancel",Xe),_.addEventListener("keydown",pe),_.addEventListener("keyup",Dt),_.addEventListener("blur",zt);let Mt=new IntersectionObserver(([Y])=>{F.visible=Y.isIntersecting,F.visible&&(S(),F.dirty=!0,J()),Qn()});Mt.observe(_);let Pt=new ResizeObserver(()=>{u(),d(),_e&&(F.dirty=!0),J()});Pt.observe(_),document.fonts?.addEventListener("loadingdone",qn);let Ve=setInterval(()=>{Oe||!I.current.hint||!Ce()||Be!=="none"||!F.visible||Rt.matches||document.hidden||(he.v=8*Ge,J())},Wd);return u(),d(),ze?.add(F),()=>{ze?.remove(F),cancelAnimationFrame(L),clearInterval(Ve),At.forEach(Y=>Y.cancel()),ce.clearRect(0,0,j.width,j.height),Mt.disconnect(),Pt.disconnect(),document.fonts?.removeEventListener("loadingdone",qn),_.removeEventListener("pointerdown",St),_.removeEventListener("pointermove",re),_.removeEventListener("pointerup",Xe),_.removeEventListener("pointercancel",Xe),_.removeEventListener("keydown",pe),_.removeEventListener("keyup",Dt),_.removeEventListener("blur",zt),_.style.cursor="",delete _.dataset.glassMoving,delete _.dataset.glassTraveling,_.style.removeProperty("--glass-slide-ink"),be.current=null}},[]);let V=X?{"data-glass-in":""}:{},Z=p==="pending"?r??"":p==="success"?a??"":"";Z&&(H.current=Z);let Re="absolute flex items-center justify-center overflow-hidden px-2",fe="absolute inset-0 flex items-center justify-center opacity-0";return(0,ft.jsxs)("div",{ref:A,role:"slider",tabIndex:C?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":p==="idle"?0:100,"aria-valuetext":Z||void 0,"aria-busy":p==="pending","aria-disabled":C||p!=="idle"||void 0,"data-glass-host":"","data-state":p,"data-disabled":C?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${w.host} ${z}`,children:[(0,ft.jsx)(Oo,{}),(0,ft.jsx)("canvas",{ref:ne,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,ft.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,ft.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:Ga}}),(0,ft.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${v}`}),(0,ft.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,ft.jsx)("span",{...V,children:H.current},H.current)})]}),(0,ft.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${Re} inset-y-0 right-0 ${w.label} ${M?"text-red-600 dark:text-red-400":""}`,children:N?(0,ft.jsxs)("span",{className:"relative",children:[(0,ft.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:ee}),(0,ft.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:Hd(ee.length),children:(0,ft.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:ee})})]}):ee}),(0,ft.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${w.fill} ${v}`,style:{clipPath:Ga},children:(0,ft.jsx)("span",{"data-glass-slide":"copy",className:`${Re} top-1 ${w.copy}`,children:ee})}),(0,ft.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${g?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${w.thumb}`,children:[(0,ft.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,ft.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${y?Od:""}`,children:(0,ft.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:f??(0,ft.jsx)("svg",{...Zo,strokeWidth:"2.25",children:(0,ft.jsx)("path",{"data-glass-slide":"ink",d:jo(0)})})})}),(0,ft.jsx)("span",{"data-glass-slide":"spinner",className:fe,children:(0,ft.jsx)(of,{})}),(0,ft.jsx)("span",{"data-glass-slide":"check",className:`${fe} text-[color:var(--glass-slide-ink)]`,children:(0,ft.jsx)("svg",{...Zo,strokeWidth:f?2.5:2.25,children:(0,ft.jsx)("path",{d:jo(1)})})})]}),(0,ft.jsx)("span",{role:"status",className:"sr-only",children:Z||(M?o??"":"")})]})}var Te=require("react/jsx-runtime");function sf(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function Wa({approval:e}){let[t,n]=(0,Jn.useState)(""),[r,a]=(0,Jn.useState)(""),[o,s]=(0,Jn.useState)(""),i=Array.isArray(e.choices)?e.choices:[],l=i.some(f=>f.acceptsFeedback===!0),c=f=>(n(f.choiceId),a(""),Qt(_t+"/approval",{approvalId:e.approvalId,choiceId:f.choiceId,requirementId:e.requirementId,feedback:f.acceptsFeedback===!0&&o!==""?o:void 0}).catch(h=>a(h instanceof Error?h.message:String(h))).finally(()=>n("")));return(0,Te.jsxs)("div",{className:"mc-card",children:[(0,Te.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,Te.jsx)("div",{className:"mc-card-body",children:sf(e.subject)}),l?(0,Te.jsx)("input",{className:"mc-input","aria-label":"\u62D2\u7EDD\u8BF4\u660E\uFF08\u53EF\u9009\uFF09",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:o,onChange:f=>s(f.target.value)}):null,(0,Te.jsx)("div",{className:"mc-card-actions",children:i.map(f=>{let h=String(f.decision??"").startsWith("denied");return(0,Te.jsx)(pr,{size:"sm",material:"tinted",className:h?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>c(f),children:t===f.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(f.label??f.decision)},f.choiceId)})}),r===""?null:(0,Te.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function Ha({question:e}){let[t,n]=(0,Jn.useState)(!1),[r,a]=(0,Jn.useState)(""),[o,s]=(0,Jn.useState)({}),i=Array.isArray(e.questions)?e.questions:[],l=(w,p)=>s(b=>({...b,[w]:p})),c=w=>w?.selection?.mode==="multiple"&&(w.options??[]).length>0,f=w=>{let p=w?.selection?.minSelections;return typeof p=="number"&&p>=0?p:1},h=w=>{let p=w?.selection?.maxSelections;return typeof p=="number"&&p>0?p:void 0},v=w=>{let p=o[w.id];return p===void 0?!1:p.kind==="multiple"?p.labels.length>=f(w):p.kind==="text"?p.value.trim()!=="":typeof p.label=="string"&&p.label!==""},g=i.length>0&&i.every(v),y=(w,p)=>{if(t)return;if(!c(w)){l(w.id,{kind:"single",label:p.label});return}let b=o[w.id]?.kind==="multiple"?o[w.id].labels:[],M=b.includes(p.label),x=M?b.filter(te=>te!==p.label):[...b,p.label],X=h(w);!M&&X!==void 0&&x.length>X||l(w.id,{kind:"multiple",labels:x})},C=(w,p)=>{let b=o[w.id];return b===void 0?!1:b.kind==="multiple"?b.labels.includes(p.label):b.kind==="single"&&b.label===p.label},z=()=>{if(t||!g)return Promise.resolve();let w=i.map(p=>{let b=o[p.id];return b.kind==="multiple"?{questionId:p.id,selectedLabels:b.labels}:b.kind==="text"?{questionId:p.id,freeText:b.value.trim()}:{questionId:p.id,selectedLabel:b.label}});return n(!0),a(""),Qt(_t+"/answer",{userInputId:e.userInputId,answers:w}).catch(p=>{throw a(p instanceof Error?p.message:String(p)),p}).finally(()=>n(!1))};return(0,Te.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,Te.jsx)("div",{className:"mc-card-title",children:i.length>1?`Muse \u5728\u95EE\u4F60\uFF08${i.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),i.map(w=>{let p=c(w),b=h(w),M=(w.options??[]).length===0?"":p?`\u53EF\u591A\u9009${b===void 0?"":`\uFF08\u6700\u591A ${b} \u9879\uFF09`}`:"\u5355\u9009";return(0,Te.jsxs)("div",{className:"mc-card",children:[(0,Te.jsx)("div",{className:"mc-card-body",children:`${w.header??""} ${w.question??""}`.trim()}),M===""?null:(0,Te.jsx)("div",{className:"mc-who",children:M}),(w.options??[]).length>0?(0,Te.jsx)("div",{className:"mc-card-actions",children:(w.options??[]).map(x=>(0,Te.jsx)(pr,{size:"sm","aria-pressed":C(w,x),...C(w,x)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>y(w,x),children:String(x.label)},x.label))}):(0,Te.jsx)("input",{className:"mc-input","aria-label":w.question??"\u56DE\u7B54",placeholder:"\u8F93\u5165\u56DE\u7B54",value:o[w.id]?.kind==="text"?o[w.id].value:"",onChange:x=>l(w.id,{kind:"text",value:x.target.value}),onKeyDown:x=>{x.key!=="Enter"||x.nativeEvent?.isComposing||(x.preventDefault(),z().catch(()=>{}))}})]},w.id)}),(0,Te.jsxs)("div",{className:"mc-card-actions",children:[(0,Te.jsx)(Rl,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!g,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>z(),onActionError:w=>a(w instanceof Error?w.message:String(w)),children:"\u63D0\u4EA4\u56DE\u7B54"}),g||i.length===0?null:(0,Te.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,Te.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function lf({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,Te.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,Te.jsx)("div",{className:"mc-error",role:"alert",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,Te.jsxs)("div",{className:"mc-warn-body",children:[(0,Te.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,Te.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,Te.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,Te.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}function qa(){let e=Zn(),[t,n]=(0,Jn.useState)(!1),[r,a]=(0,Jn.useState)(""),[o,s]=(0,Jn.useState)(null),i=e.host,l=async g=>{n(!0),a("");try{return await Qt(_t+"/options",{disableSandbox:g}),{ok:!0}}catch(y){return a(y instanceof Error?y.message:String(y)),{ok:!1,error:y}}finally{n(!1)}},c=()=>{o!==null&&o.phase==="running"||(s({phase:"running"}),Qt(_t+"/sandbox-check",{}).then(g=>s({phase:"done",stdout:String(g?.stdout??""),stderr:String(g?.stderr??""),exitCode:typeof g?.exitCode=="number"?g.exitCode:null,durationMs:typeof g?.durationMs=="number"?g.durationMs:void 0,passed:g?.passed===!0})).catch(g=>s({phase:"error",message:g instanceof Error?g.message:String(g)})))};if(i==null)return null;if(e.disableSandbox===!0)return(0,Te.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,Te.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,Te.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,Te.jsx)("div",{className:"mc-warn-actions",children:(0,Te.jsx)(pr,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>l(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,Te.jsx)("div",{className:"mc-error",role:"alert",children:r})]});if(i.sandbox==="available")return null;let f=i.sandboxReason===null||i.sandboxReason===void 0?"":` (${i.sandboxReason})`,h=o!==null&&o.phase==="running",v=String(i.platformFamily??"").includes("win");return(0,Te.jsxs)("div",{className:"mc-warn",children:[(0,Te.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,Te.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(i.sandbox??"unavailable")}${f}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),(0,Te.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,Te.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",v?(0,Te.jsxs)(Te.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,Te.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,Te.jsx)(Te.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,Te.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,Te.jsx)(lf,{probe:o}),(0,Te.jsx)("div",{className:"mc-warn-actions",children:(0,Te.jsx)(pr,{size:"sm",disabled:h,onClick:()=>c(),children:h?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,Te.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,Te.jsx)($a,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>l(!0).then(g=>{if(!g.ok)throw g.error}),onConfirmError:g=>a(g instanceof Error?g.message:String(g)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,Te.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}var fr=require("react");var Pl=require("react"),on=require("react/jsx-runtime"),cf={settings:"M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",folder:"M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",model:"m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10M7.5 4.5l9 5",mode:"M12 2 3.5 5.5V11c0 5 4.7 9 8.5 11 3.8-2 8.5-6 8.5-11V5.5ZM8.5 12l2.5 2.5 5-5",effort:"m14 2-11 12h8l-1 8 11-12h-8Z",key:"M15.5 15a6.5 6.5 0 1 0-6.2-4.5L2 18v4h4v-3h3v-3l1.9-1.9A6.5 6.5 0 0 0 15.5 15ZM17 7.5h.1",budget:"M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3m4 4h-5a2 2 0 0 0 0 5h5",down:"m6 9 6 6 6-6",up:"M12 20V4m-7 7 7-7 7 7",back:"M20 12H4m7-7-7 7 7 7",insert:"M18 18 6 6m0 10V6h10",copy:"M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1",check:"m4 12 5 5L20 6",close:"M6 6l12 12M6 18 18 6",diff:"M4 4h16v16H4zM8 9h8m-4-2v4m-4 4h8",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",test:"M8 3h8m-6 0v7L4 19q-1 2 1 2h14q2 0 1-2l-6-9V3M8 14h8",stop:"M5 5h14v14H5z",jump:"M12 4v16m-6-6 6 6 6-6",terminal:"m4 5 7 7-7 7m9-1h7"};function Bt({name:e,size:t=16}){return(0,on.jsx)("svg",{"aria-hidden":!0,width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:(0,on.jsx)("path",{d:cf[e]})})}function Xa(){return(0,on.jsx)("span",{"aria-hidden":!0,className:"mc-mark",children:(0,on.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",width:"100%",height:"100%",children:[(0,on.jsx)("path",{d:"M4.5 17.5 6.5 6 12 13 17.5 6 19.5 17.5",stroke:"white",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round"}),(0,on.jsx)("circle",{cx:"12",cy:"17.5",r:"1.4",fill:"white"})]})})}function Fl(){let e=(0,Pl.useId)();return(0,on.jsxs)("svg",{"aria-hidden":!0,className:"mc-wave",viewBox:"0 0 320 96",fill:"none",children:[(0,on.jsx)("defs",{children:(0,on.jsxs)("linearGradient",{id:e,children:[(0,on.jsx)("stop",{stopColor:"#2B8AE8",stopOpacity:"0"}),(0,on.jsx)("stop",{offset:".32",stopColor:"#228FE9"}),(0,on.jsx)("stop",{offset:".55",stopColor:"#38BDF8"}),(0,on.jsx)("stop",{offset:".73",stopColor:"#57CDEB"}),(0,on.jsx)("stop",{offset:"1",stopColor:"#57CDEB",stopOpacity:"0"})]})}),(0,on.jsx)("g",{stroke:"url(#"+e+")",strokeWidth:".9",children:Array.from({length:26},(t,n)=>{let r=n/25;return(0,on.jsx)("path",{opacity:.38+.42*r,d:["M 0 49 C 50 49",58+r*19,69-12*r,98+r*14,28+42*r,"S",142+r*16,53-94*r,173+r*15,58-20*r,"S",230+r*10,23+65*r,254+r*12,40+11*r,"Q 288 46 320 47"].join(" ")},n)})})]})}var qe=require("react/jsx-runtime"),uf=[5,10,25,50,100];function df(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function Va({budget:e,desktop:t=!1}){let[n,r]=(0,fr.useState)(t),[a,o]=(0,fr.useState)(t),[s,i]=(0,fr.useState)(""),[l,c]=(0,fr.useState)(""),[f,h]=(0,fr.useState)(""),v=Number(e?.capUsd??0);if((0,fr.useEffect)(()=>{i(String(v))},[v]),e==null)return null;let g=e.locked===!0,y=Number(e.capUsd??0),C=Number(e.spentUsd??0),z=Number(e.remainingUsd??0),w=Number(e.reservedUsd??0),p=y>0?Math.max(0,Math.min(1,C/y)):0,b=g?"danger":e.status==="near"?"warn":"ok",M=n||g,x=a||g,X=async(H,D)=>{if(l!=="")return{ok:!0,skipped:!0};c(H),h("");try{let k=await Qt(_t+"/budget",D);return k?.budget!==void 0&&Nt.patch({budget:k.budget}),{ok:!0}}catch(k){return h(k instanceof Error?k.message:String(k)),{ok:!1,error:k}}finally{c("")}},te=H=>X("set-cap",{action:"set-cap",capUsd:H}),A=()=>{let H=Number(s);return!Number.isFinite(H)||H<=0||H>1e5?(h("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):te(H)},ne=Math.max(100,Math.ceil(y)||100),be=Math.max(1,Math.min(ne,Math.round(Number(s)||y||10))),ve=(0,qe.jsxs)(qe.Fragment,{children:[(0,qe.jsx)(Bt,{name:"budget",size:16}),(0,qe.jsx)("span",{className:"mc-budget-title",children:"\u82B1\u8D39 "+Un(C)+" / "+(e.capUsd===null?"\u65E0\u4E0A\u9650":Un(y))}),(0,qe.jsx)("span",{className:"mc-budget-track","aria-hidden":!0,children:(0,qe.jsx)("span",{className:"mc-budget-fill",style:{width:p*100+"%"}})}),(0,qe.jsx)("span",{className:"mc-budget-remain",children:"\u5269\u4F59 "+(e.capUsd===null?"\u221E":Un(z))}),!g&&(0,qe.jsx)(Bt,{name:"down",size:14})]});return(0,qe.jsxs)("section",{"aria-label":"\u82B1\u8D39\u62A4\u680F",className:"mc-budget","data-tone":b,"data-open":x,children:[g?(0,qe.jsx)("div",{className:"mc-budget-head",children:ve}):(0,qe.jsx)("button",{type:"button",className:"mc-btn mc-budget-head","data-fold":"\u82B1\u8D39","aria-expanded":x,"aria-controls":x?"mc-fold-budget":void 0,onClick:()=>o(!a),children:ve}),x?(0,qe.jsxs)("div",{id:"mc-fold-budget",className:"mc-fold-body",children:[(0,qe.jsxs)("div",{className:"mc-budget-sub",children:[(0,qe.jsxs)("span",{children:["\u5B89\u5168\u9884\u7559 ",(0,qe.jsx)("strong",{children:Un(w)})]}),(0,qe.jsxs)("span",{children:[e.calls??0," \u6B21\u8C03\u7528"]}),(0,qe.jsxs)("span",{children:["\u4E0A\u9650\u6765\u81EA",df(e.capSource)]})]}),g&&(0,qe.jsxs)("div",{className:"mc-warn-body",role:"alert",children:[e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650\u3002",e.lockedCode!=="ledger-corrupt"&&" \u8BF7\u5C06\u4E0A\u9650\u8C03\u81F3\u8DB3\u4EE5\u8986\u76D6\u5DF2\u82B1\u8D39\u548C\u5B89\u5168\u9884\u7559\u7684\u91D1\u989D\uFF0C\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002"]}),M?(0,qe.jsxs)(qe.Fragment,{children:[e.capSource==="config"?(0,qe.jsx)("div",{className:"mc-hint",children:"\u91CD\u542F\u65F6\u4F1A\u6062\u590D\u914D\u7F6E\u4E2D\u7684 capUsd\u3002\u8981\u6C38\u4E45\u8C03\u6574\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\u3002"}):null,(0,qe.jsxs)("div",{className:"mc-presets",children:[(0,qe.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),uf.map(H=>(0,qe.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":y===H,disabled:l!=="",onClick:()=>te(H),children:`$${H}`},H))]}),(0,qe.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,qe.jsxs)("div",{className:"mc-cap-row",children:[(0,qe.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:ne,step:1,value:be,disabled:l!=="",onChange:H=>i(H.target.value)}),(0,qe.jsx)("div",{className:"mc-cap-input",children:(0,qe.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:s,disabled:l!=="",onChange:H=>i(H.target.value)})})]}),(0,qe.jsxs)("div",{className:"mc-budget-actions",children:[(0,qe.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:l!=="",onClick:()=>A(),children:l==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,qe.jsx)($a,{size:"sm",disabled:l!=="",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>X("reset",{action:"reset",confirm:!0}).then(H=>{if(!H.ok)throw H.error}),onConfirmError:H=>h(H instanceof Error?H.message:String(H)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,qe.jsxs)("div",{className:"mc-budget-hint",children:[(0,qe.jsx)("span",{children:`\u4E0A\u9650 ${e.capUsd===null?"\u672A\u542F\u7528":Un(y)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,qe.jsx)("button",{type:"button",className:"mc-btn",disabled:l!=="",onClick:()=>r(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,qe.jsx)("div",{className:"mc-hint",children:t?"\u82B1\u8D39\u5728\u6B64\u684C\u9762\u5E94\u7528\u5185\u7D2F\u8BA1\u3002\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u5F53\u524D\u4F1A\u8BDD\uFF0C\u4E0D\u5F71\u54CD\u5355\u72EC\u542F\u52A8\u7684\u5176\u4ED6 Muse \u8FDB\u7A0B\u3002":e.shared?"\u4E0E\u4E3B\u5BF9\u8BDD\u3001\u5B50\u4EFB\u52A1\u548C\u540E\u53F0\u8BF7\u6C42\u5171\u4EAB\u4E0A\u9650\u3002\u7EC8\u7AEF\u91CC\u5355\u72EC\u542F\u52A8\u7684 Muse \u4E0D\u53D7\u5F71\u54CD\u3002":"\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u6B64\u63D2\u4EF6\u7684 Muse \u4F1A\u8BDD\u3002\u7EC8\u7AEF\u91CC\u5355\u72EC\u542F\u52A8\u7684 Muse \u4E0D\u53D7\u5F71\u54CD\u3002"})]}):null,f===""?null:(0,qe.jsx)("div",{className:"mc-error",role:"alert",children:f})]})}var xn=require("react");var ye=require("react/jsx-runtime"),Nl=[{value:"none",short:"\u65E0"},{value:"minimal",short:"\u6781\u7B80"},{value:"low",short:"\u4F4E"},{value:"medium",short:"\u4E2D"},{value:"high",short:"\u9AD8"},{value:"xhigh",short:"\u8D85\u9AD8"},{value:"max",short:"\u6700\u5927"},{value:"ultra",short:"\u62C9\u6EE1"}],Ka=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}];function ea({id:e,title:t,summary:n,open:r,onToggle:a,children:o}){let s=e.slice(8);return(0,ye.jsxs)("section",{className:"mc-fold","data-open":r,children:[(0,ye.jsxs)("button",{type:"button",className:"mc-btn mc-fold-head","data-fold":t,"aria-expanded":r,"aria-controls":r?e:void 0,onClick:a,children:[(0,ye.jsx)(Bt,{name:s==="workspace"?"folder":s,size:18}),(0,ye.jsx)("span",{className:"mc-fold-title",children:t}),(0,ye.jsx)("span",{className:"mc-fold-summary",title:n,children:n||"\u9ED8\u8BA4"}),(0,ye.jsx)(Bt,{name:"down",size:15})]}),r&&(0,ye.jsx)("div",{className:"mc-fold-body",id:e,children:o})]})}function ja({sessionId:e,initial:t,desktop:n}){let r=Zn(),[a,o]=(0,xn.useState)(""),[s,i]=(0,xn.useState)(""),[l,c]=(0,xn.useState)(null),[f,h]=(0,xn.useState)(""),[v,g]=(0,xn.useState)(!1),[y,C]=(0,xn.useState)(t),[z,w]=(0,xn.useState)(r.session?.workspaceRoot??r.workspacePref??""),[p,b]=(0,xn.useState)(!1),M=G=>{C(y===G?"":G),o(""),G==="workspace"&&w(N??""),(G!=="key"||y==="key")&&h("")},[x,X]=(0,xn.useState)(!1),[te,A]=(0,xn.useState)(""),ne=(0,xn.useRef)(null);(0,xn.useEffect)(()=>{document.activeElement===document.body&&ne.current&&ne.current.querySelector('[aria-expanded="true"]')?.focus({preventScroll:!0})},[p,x,v]),(0,xn.useEffect)(()=>{let G=!0;return La(_t+"/auth").then(oe=>{G&&oe?.ok===!0&&c({envKeyPresent:oe.status?.envKeyPresent===!0,stored:oe.status?.stored===!0})}).catch(()=>{}),()=>{G=!1}},[]);let be=r.budget,ve=Array.isArray(be?.models)?be.models:[],H=r.session?.modelId??null,D=r.modelIdPref??null,k=r.session?.approvalMode,ee=r.status==="running",N=r.session?.workspaceRoot??r.workspacePref??null,I=r.workspacePinned??null,V=ee||r.status==="starting"||r.approvals.length>0||r.questions.length>0,Z=k!=null,Re=H??D??ve.find(G=>G.isDefault)?.modelId??ve[0]?.modelId??"",fe=ve.map(G=>({value:G.modelId,label:String(G.modelId)}));Re!==""&&!fe.some(G=>G.value===Re)&&fe.push({value:Re,label:`${Re}\uFF08\u5F53\u524D\uFF09`});let _=ve.find(G=>G.modelId===Re),j=async G=>{if(!(x||V)){X(!0),A("");try{let oe=await Qt(_t+"/workspace",{path:G,sessionId:e});oe.snapshot!==void 0&&(Nt.patch(oe.snapshot),w(oe.snapshot.workspacePref??""))}catch(oe){A(oe instanceof Error?oe.message:String(oe))}finally{X(!1)}}},ce=r.effort??r.session?.reasoningEffort??r.effortPref??"",ke=async(G,oe)=>{if(!p){b(!0),o("");try{let it=await Qt(_t+"/"+G,oe);it?.snapshot&&Nt.patch(it.snapshot),G==="model"&&i("")}catch(it){o(it instanceof Error?it.message:String(it))}finally{b(!1)}}},R=G=>{G&&G!==Re&&!ee&&ke("model",{modelId:G})},Le=G=>{G!==k&&ke("mode",{mode:G})},Ae=G=>{G!==ce&&ke("effort",{effort:G})},Fe=()=>R(s.trim()),Ye=()=>{let G=f.trim();G===""||v||(g(!0),o(""),Qt(_t+"/auth",{action:"set",apiKey:G}).then(oe=>{h(""),oe?.status!==void 0&&c({envKeyPresent:oe.status.envKeyPresent===!0,stored:oe.status.stored===!0})}).catch(oe=>o(oe instanceof Error?oe.message:String(oe))).finally(()=>g(!1)))},Ne=()=>{v||(g(!0),o(""),Qt(_t+"/auth",{action:"clear"}).then(G=>{G?.status!==void 0&&c({envKeyPresent:G.status.envKeyPresent===!0,stored:G.status.stored===!0})}).catch(G=>o(G instanceof Error?G.message:String(G))).finally(()=>g(!1)))},rt=Ka.find(G=>G.value===k)?.short??"",st=Nl.find(G=>G.value===ce)?.short??ce,O=l===null?"\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF\u5DF2\u8BBE\u7F6E":l.stored?"\u5DF2\u4FDD\u5B58":"\u672A\u4FDD\u5B58";return(0,ye.jsxs)("div",{className:"mc-mode",ref:ne,children:[(0,ye.jsx)("div",{className:"mc-section-title",children:"\u5DE5\u4F5C\u73AF\u5883"}),(0,ye.jsxs)("div",{className:"mc-mode-inner",children:[(0,ye.jsx)(ea,{id:"mc-fold-workspace",title:"\u5DE5\u4F5C\u533A",summary:n?n.workspace||"\u5C1A\u672A\u9009\u62E9":I===null?"\u8DDF\u968F DSH":N,open:y==="workspace",onToggle:()=>M("workspace"),children:n?(0,ye.jsxs)(ye.Fragment,{children:[n.workspace&&(0,ye.jsx)("div",{className:"mc-mode-hint",children:n.workspace}),(0,ye.jsx)("div",{className:"mc-opt-row",children:(0,ye.jsxs)("button",{type:"button",className:"mc-btn","data-desktop":"settings-folder",disabled:!n.canChoose,onClick:n.chooseFolder,children:[(0,ye.jsx)(Bt,{name:"folder"}),n.workspace?"\u5207\u6362\u9879\u76EE":"\u9009\u62E9\u9879\u76EE\u6587\u4EF6\u5939"]})}),(0,ye.jsx)("div",{className:"mc-mode-hint",children:V?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u53EA\u9009\u62E9\u4F60\u4FE1\u4EFB\u7684\u672C\u5730\u76EE\u5F55\u3002\u5207\u6362\u9879\u76EE\u4F1A\u6E05\u7A7A\u5F53\u524D\u4F1A\u8BDD\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"})]}):(0,ye.jsxs)("form",{className:"mc-fold-body",onSubmit:G=>{G.preventDefault();let oe=z.trim();oe!==""&&oe!==I&&j(oe)},children:[(0,ye.jsx)("input",{className:"mc-input","aria-label":"\u5DE5\u4F5C\u533A\u8DEF\u5F84",placeholder:"\u8F93\u5165\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84",spellCheck:!1,value:z,disabled:x||V,onChange:G=>w(G.target.value)}),(0,ye.jsxs)("div",{className:"mc-opt-row",children:[(0,ye.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:x||V||z.trim()===""||z.trim()===I,children:x?"\u5E94\u7528\u4E2D\u2026":"\u4F7F\u7528\u6B64\u76EE\u5F55"}),I===null?null:(0,ye.jsx)("button",{type:"button",className:"mc-btn",disabled:x||V,onClick:()=>j(null),children:"\u6062\u590D\u8DDF\u968F DSH"})]}),(0,ye.jsx)("div",{className:"mc-mode-hint",children:V?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u66F4\u6362\u76EE\u5F55\u4F1A\u65B0\u5EFA Muse \u4F1A\u8BDD\uFF0C\u9762\u677F\u5386\u53F2\u4F1A\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"}),te===""?null:(0,ye.jsx)("div",{className:"mc-error",role:"alert",children:te})]})}),(0,ye.jsxs)(ea,{id:"mc-fold-model",title:"\u6A21\u578B",summary:Re,open:y==="model",onToggle:()=>M("model"),children:[(0,ye.jsx)("div",{className:"mc-mode-hint",children:ee?"\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u53EF\u4EE5\u5207\u6362\u6A21\u578B\u3002":"\u6BCF\u6B21\u8C03\u7528\u7684\u6700\u9AD8\u9884\u7559\u91D1\u989D"}),(0,ye.jsx)("div",{className:"mc-opt-row mc-models",children:fe.map(G=>{let oe=ve.find(P=>P.modelId===G.value),it=G.value===Re;return(0,ye.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":it,"aria-description":oe?"\u6700\u574F\u5355\u6B21\u9884\u7559 "+Un(oe.worstUsd):void 0,title:oe===void 0?G.label:`${G.label} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${Un(oe.worstUsd)}${oe.priced===!1?" \xB7 \u65E0\u76EE\u5F55\u4EF7\u683C\uFF08\u6309\u6700\u8D35\u9884\u7559\uFF09":""}`,disabled:ee||p,onClick:()=>R(G.value),children:[(0,ye.jsx)("span",{children:G.label}),oe&&(0,ye.jsxs)("span",{className:"mc-price","aria-hidden":!0,children:[oe.priced===!1?"\u4F30\u7B97 ":"",Un(oe.worstUsd)]}),it&&(0,ye.jsx)(Bt,{name:"check",size:16})]},G.value)})}),(0,ye.jsxs)("div",{className:"mc-custom-row",children:[(0,ye.jsx)("input",{className:"mc-input",placeholder:"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D\uFF0C\u5982 muse-ember-1.1","aria-label":"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D",value:s,disabled:ee||p,onChange:G=>i(G.target.value),onKeyDown:G=>{G.key!=="Enter"||G.nativeEvent?.isComposing||(G.preventDefault(),Fe())}}),(0,ye.jsx)("button",{type:"button",className:"mc-btn",disabled:ee||p||s.trim()==="",onClick:()=>Fe(),children:"\u4F7F\u7528\u81EA\u5B9A\u4E49"})]}),(0,ye.jsx)("div",{className:"mc-mode-hint",children:"\u4E0B\u4E00\u8F6E\u4F7F\u7528\u65B0\u6A21\u578B\u3002\u65E7\u7248 Muse \u53EF\u80FD\u4F1A\u91CD\u542F\u4F1A\u8BDD\u3002\u672A\u6807\u4EF7\u7684\u6A21\u578B\u6309\u76EE\u5F55\u6700\u9AD8\u4EF7\u4F30\u7B97\u3002"})]}),Z?(0,ye.jsx)(ea,{id:"mc-fold-mode",title:"\u5BA1\u6279\u6A21\u5F0F",summary:rt,open:y==="mode",onToggle:()=>M("mode"),children:(0,ye.jsx)("div",{className:"mc-opt-row",children:Ka.map(G=>{let oe=G.value===k;return(0,ye.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":oe,title:G.label,disabled:p,onClick:()=>Le(G.value),children:G.short},G.value)})})}):null,(0,ye.jsx)(ea,{id:"mc-fold-effort",title:"\u63A8\u7406\u6863\u4F4D",summary:st,open:y==="effort",onToggle:()=>M("effort"),children:(0,ye.jsx)("div",{className:"mc-opt-row",children:Nl.map(G=>{let oe=G.value===ce;return(0,ye.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":oe,title:G.value,disabled:p,onClick:()=>Ae(G.value),children:G.short},G.value)})})})]}),_&&(0,ye.jsx)("div",{className:"mc-mode-hint mc-reserve",children:"\u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 "+Un(_.worstUsd)}),(0,ye.jsx)("div",{className:"mc-section-title",children:"\u8D26\u6237"}),(0,ye.jsx)("div",{className:"mc-mode-inner",children:(0,ye.jsxs)(ea,{id:"mc-fold-key",title:"Meta API \u5BC6\u94A5",summary:O,open:y==="key",onToggle:()=>M("key"),children:[(0,ye.jsx)("div",{className:"mc-mode-hint",children:l===null?"\u5BC6\u94A5\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF META_API_KEY \u5DF2\u8BBE\u7F6E\uFF08\u4F18\u5148\u4E8E\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF09\u3002":l.stored?"\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF08muse auth\uFF09\u3002":"\u4F7F\u7528\u5DF2\u767B\u5F55\u7684 Muse \u8D26\u53F7\uFF0C\u6216\u5728\u8FD9\u91CC\u7C98\u8D34 API \u5BC6\u94A5\u3002"}),(0,ye.jsxs)("div",{className:"mc-custom-row",children:[(0,ye.jsx)("input",{className:"mc-input",type:"password",placeholder:"\u7C98\u8D34 Meta API \u5BC6\u94A5","aria-label":"Meta API \u5BC6\u94A5",autoComplete:"off",value:f,disabled:v,onChange:G=>h(G.target.value),onKeyDown:G=>{G.key!=="Enter"||G.nativeEvent?.isComposing||(G.preventDefault(),Ye())}}),(0,ye.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:v||f.trim()==="",onClick:()=>Ye(),children:v?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BC6\u94A5"}),l!==null&&l.stored===!0?(0,ye.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:v,onClick:()=>Ne(),children:"\u6E05\u9664"}):null]}),(0,ye.jsx)("div",{className:"mc-mode-hint",children:"\u5BC6\u94A5\u901A\u8FC7\u672C\u673A\u6807\u51C6\u8F93\u5165\u4EA4\u7ED9 muse auth\u3002\u4FDD\u5B58\u540E\uFF0C\u4E0B\u6B21\u542F\u52A8\u4F1A\u8BDD\u65F6\u751F\u6548\u3002"})]})}),r.session?.sessionId&&(0,ye.jsxs)("div",{className:"mc-mode-hint mc-reserve",title:r.session.sessionId,children:["\u4F1A\u8BDD ",String(r.session.sessionId).slice(0,8)]}),a&&(0,ye.jsx)("div",{className:"mc-error",role:"alert",children:a})]})}var Kt=require("react");var hr=require("react");var Ie=require("react/jsx-runtime"),ff=[{icon:"search",label:"\u4E86\u89E3\u9879\u76EE\u7ED3\u6784",prompt:"\u8BF7\u9605\u8BFB\u9879\u76EE\u76EE\u5F55\u548C README\uFF0C\u8BF4\u660E\u4E3B\u8981\u6A21\u5757\u3001\u7A0B\u5E8F\u5165\u53E3\u548C\u672C\u5730\u542F\u52A8\u6B65\u9AA4\u3002"},{icon:"diff",label:"\u5BA1\u67E5\u5F53\u524D\u6539\u52A8",prompt:"\u8BF7\u5BA1\u67E5\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u4EE3\u7801\u6539\u52A8\uFF0C\u4F18\u5148\u6307\u51FA\u53EF\u80FD\u5F15\u5165\u7684\u9519\u8BEF\uFF0C\u6807\u660E\u6587\u4EF6\u548C\u884C\u53F7\u3002"},{icon:"test",label:"\u8865\u5145\u5355\u5143\u6D4B\u8BD5",prompt:"\u8BF7\u68C0\u67E5\u73B0\u6709\u6D4B\u8BD5\uFF0C\u627E\u51FA\u8FD8\u6CA1\u8986\u76D6\u7684\u8FB9\u754C\u60C5\u51B5\uFF0C\u5E76\u4E3A\u5B83\u4EEC\u8865\u5145\u5355\u5143\u6D4B\u8BD5\u3002"}];function Bl({onChoose:e}){return(0,Ie.jsxs)("div",{className:"mc-empty",children:[(0,Ie.jsx)(Fl,{}),(0,Ie.jsx)("h2",{children:"\u60F3\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F"}),(0,Ie.jsx)("p",{children:"\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\uFF0C\u6216\u5728\u4E0B\u65B9\u8F93\u5165\u4F60\u7684\u60F3\u6CD5\u3002"}),(0,Ie.jsx)("div",{className:"mc-suggestions",children:ff.map(({icon:t,label:n,prompt:r})=>(0,Ie.jsxs)("button",{type:"button",className:"mc-btn",onClick:()=>e(r),title:r,children:[(0,Ie.jsx)(Bt,{name:t,size:17}),n,(0,Ie.jsx)(Bt,{name:"insert",size:15})]},t))})]})}function zl({text:e,label:t}){let[n,r]=(0,hr.useState)(""),a=(0,hr.useRef)(void 0);(0,hr.useEffect)(()=>()=>clearTimeout(a.current),[]);async function o(){try{await navigator.clipboard.writeText(e),r("\u5DF2\u590D\u5236")}catch{r("\u8BF7\u624B\u52A8\u590D\u5236")}clearTimeout(a.current),a.current=setTimeout(()=>r(""),2100)}return(0,Ie.jsxs)("button",{type:"button",className:"mc-btn mc-copy",title:t,"aria-label":t,onClick:o,children:[(0,Ie.jsx)(Bt,{name:n==="\u5DF2\u590D\u5236"?"check":"copy",size:14}),(0,Ie.jsx)("span",{role:"status",children:n})]})}function hf({text:e}){return(0,Ie.jsx)("div",{className:"mc-bubble",children:e.split("```").map((t,n)=>{if(n%2===0){let o=(n?t.replace(/^(?:\r?\n){1,2}/,""):t).replace(/(?:\r?\n){1,2}$/,"");return(0,Ie.jsx)("span",{children:o.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g).map((s,i)=>i%2===0?s:s.startsWith("`")?(0,Ie.jsx)("code",{children:s.slice(1,-1)},i):(0,Ie.jsx)("strong",{children:s.slice(2,-2)},i))},n)}let r=t.match(/^([\w+#.-]*)[ \t]*\r?\n/),a=t.slice(r?.[0].length??0).replace(/\r?\n$/,"");return(0,Ie.jsxs)("div",{className:"mc-code",children:[(0,Ie.jsxs)("div",{children:[(0,Ie.jsx)("span",{children:r?.[1]||"\u4EE3\u7801"}),(0,Ie.jsx)(zl,{text:a,label:"\u590D\u5236\u4EE3\u7801"})]}),(0,Ie.jsx)("pre",{tabIndex:0,children:(0,Ie.jsx)("code",{children:a})})]},n)})})}var Dl=(0,hr.memo)(function({item:t}){let n=String(t.text??""),r=t.status==="inProgress";switch(t.kind){case"userMessage":return(0,Ie.jsx)("div",{className:"mc-item mc-user",children:(0,Ie.jsx)("div",{className:"mc-bubble",children:n})});case"agentMessage":return(0,Ie.jsxs)("article",{className:"mc-item",children:[(0,Ie.jsxs)("div",{className:"mc-who",children:[(0,Ie.jsx)(Xa,{}),"Muse",r?null:(0,Ie.jsx)(zl,{text:n,label:"\u590D\u5236\u56DE\u590D"})]}),(0,Ie.jsx)(hf,{text:n})]});case"reasoning":{let a=n||(Array.isArray(t.summary)?t.summary.join(`
`):"");return a?(0,Ie.jsxs)("details",{className:"mc-tool",children:[(0,Ie.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,Ie.jsx)("div",{className:"mc-bubble",children:a})]}):null}case"toolCall":{let a=r?"\u8FD0\u884C\u4E2D":t.status==="completed"?"\u5DF2\u5B8C\u6210":String(t.status??"");return(0,Ie.jsxs)("details",{className:"mc-tool",children:[(0,Ie.jsxs)("summary",{children:[String(t.displayLabel??t.tool??"\u5DE5\u5177")," \xB7 ",a," ",String(t.statusLine??"")]}),t.visibleOutput?(0,Ie.jsx)("pre",{children:String(t.visibleOutput)}):null]})}case"userShell":return(0,Ie.jsxs)("div",{className:"mc-tool",children:[(0,Ie.jsxs)("div",{children:[(0,Ie.jsx)(Bt,{name:"terminal"})," ",String(t.commandText??"")]}),t.exitCode===void 0?null:(0,Ie.jsxs)("div",{children:["exit ",String(t.exitCode)]}),t.visibleOutput?(0,Ie.jsx)("pre",{children:String(t.visibleOutput)}):null]});case"compaction":return(0,Ie.jsx)("div",{className:"mc-hint",children:"\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29"});default:{let a=String(t.fallbackText??n);return a?(0,Ie.jsxs)("div",{className:"mc-item",children:[(0,Ie.jsx)("div",{className:"mc-who",children:String(t.kind)}),(0,Ie.jsx)("div",{className:"mc-bubble",children:a})]}):null}}});var se=require("react/jsx-runtime"),mf={idle:"\u7A7A\u95F2",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",error:"\u51FA\u9519",off:"\u5DF2\u5173\u95ED"};function Jo(e){return e instanceof Error?e.message:String(e)}function pf({snapshot:e,sessionId:t,onOpen:n,onSent:r,input:a,draft:o,setDraft:s,desktop:i}){let[l,c]=(0,Kt.useState)(""),[f,h]=(0,Kt.useState)(!1),[v,g]=(0,Kt.useState)(!1),y=(0,Kt.useRef)(!1),C=e.status==="running",z=e.budget?.locked,w=z||e.disconnected||e.status==="starting",p=e.session?.modelId??e.modelIdPref??"\u9ED8\u8BA4\u6A21\u578B",b=Ka.find(A=>A.value===e.session?.approvalMode),M=e.session?.workspaceRoot??e.workspacePref??"",x=M.split(/[\\/]/).filter(Boolean).pop()??"\u8DDF\u968F DSH",X=b&&(0,se.jsxs)("button",{type:"button",className:"mc-btn mc-mode-button","data-shortcut":"mode",onClick:()=>n("mode"),title:b.label,children:[(0,se.jsx)(Bt,{name:"mode",size:15}),b.short]});async function te(){if(!(y.current||w||!o.trim())){y.current=!0,h(!0),c("");try{await Qt(_t+"/prompt",{text:o.trim(),steer:C,sessionId:t}),s(A=>A===o?"":A),Nt.patch({lastError:null}),r()}catch(A){c(Jo(A))}finally{y.current=!1,h(!1)}}}return(0,se.jsxs)("div",{className:"mc-compose",children:[l||e.lastError?(0,se.jsx)("div",{className:"mc-error",role:"alert",children:l||String(e.lastError)}):null,!i&&(0,se.jsxs)("div",{className:"mc-context",children:[(0,se.jsxs)("button",{type:"button",className:"mc-btn","data-shortcut":"workspace",title:M||"\u8DDF\u968F DSH","aria-label":"\u5207\u6362\u5DE5\u4F5C\u533A\uFF0C\u5F53\u524D\u4E3A "+x,onClick:()=>n("workspace"),children:[(0,se.jsx)(Bt,{name:"folder",size:15}),(0,se.jsx)("span",{children:x})]}),X]}),(0,se.jsxs)("div",{className:"mc-editor",children:[(0,se.jsx)("textarea",{ref:a,rows:2,value:o,"aria-label":"\u7ED9 Muse \u7684\u4EFB\u52A1",disabled:w,placeholder:z?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0C\u8BF7\u5148\u89E3\u9501\u3002":C?"\u8865\u5145\u8FD9\u4E00\u8F6E\u7684\u8981\u6C42\u2026":"\u63CF\u8FF0\u4EFB\u52A1\uFF0C\u6216\u7C98\u8D34\u4EE3\u7801\u2026",onChange:A=>s(A.target.value),onKeyDown:A=>{A.key!=="Enter"||A.shiftKey||A.nativeEvent.isComposing||A.keyCode===229||(A.preventDefault(),A.repeat||te())}}),(0,se.jsxs)("div",{className:"mc-toolbar",children:[(0,se.jsxs)("button",{type:"button",className:"mc-btn mc-model","data-shortcut":"model",title:p,"aria-label":"\u5207\u6362\u6A21\u578B\uFF0C\u5F53\u524D\u4E3A "+p,onClick:()=>n("model"),children:[(0,se.jsx)(Bt,{name:"model"}),(0,se.jsx)("span",{children:p}),(0,se.jsx)(Bt,{name:"down",size:13})]}),i&&X,(0,se.jsxs)("div",{className:"mc-actions",children:[C&&(0,se.jsxs)("button",{type:"button",className:"mc-btn mc-stop",disabled:v,onClick:async()=>{g(!0);try{await Qt(_t+"/interrupt")}catch(A){c(Jo(A))}finally{g(!1)}},children:[(0,se.jsx)(Bt,{name:"stop",size:13}),"\u505C\u6B62"]}),(0,se.jsxs)("button",{type:"button",className:"mc-btn mc-primary mc-send",disabled:w||f||!o.trim(),onClick:te,title:C?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u56DE\u8F66\u53D1\u9001",children:[f?"\u53D1\u9001\u4E2D":C?"\u8865\u5145":"\u53D1\u9001",(0,se.jsx)(Bt,{name:"up",size:16})]})]})]})]}),(0,se.jsxs)("div",{className:"mc-foot",children:[e.usage?.usedTokens!=null&&(0,se.jsxs)("span",{title:"\u4E0A\u4E0B\u6587\u7528\u91CF",children:[Math.round(e.usage.usedTokens/100)/10,"k / ",e.usage.windowTokens?Math.round(e.usage.windowTokens/1e3)+"k":"?"]}),(0,se.jsx)("span",{children:"\u56DE\u8F66\u53D1\u9001\u3000Shift + \u56DE\u8F66\u6362\u884C"})]})]})}function gf({sessionId:e,snapshot:t}){let[n,r]=(0,Kt.useState)(!1),[a,o]=(0,Kt.useState)("");async function s(){r(!0),o("");try{let i=await Qt(_t+"/enable",{enabled:!0,sessionId:e});i.snapshot&&Nt.patch(i.snapshot)}catch(i){o(Jo(i))}finally{r(!1)}}return(0,se.jsxs)("div",{className:"mc-off",children:[(0,se.jsx)("h2",{children:t.needsRestart?"\u4F1A\u8BDD\u5DF2\u7ED3\u675F":"Muse Code \u5DF2\u5173\u95ED"}),a||t.lastError?(0,se.jsx)("div",{className:"mc-error",role:"alert",children:a||String(t.lastError)}):null,(0,se.jsx)("button",{type:"button",className:"mc-btn mc-primary",onClick:s,disabled:n||t.disconnected,children:n?"\u6B63\u5728\u542F\u52A8\u2026":t.needsRestart?"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD":"\u5F00\u542F Muse \u4F1A\u8BDD"})]})}function Qo(e){let t=e.desktop,n=Zn(),[r,a]=(0,Kt.useState)(""),[o,s]=(0,Kt.useState)(""),[i,l]=(0,Kt.useState)(!1),c=(0,Kt.useRef)(null),f=(0,Kt.useRef)(null),h=(0,Kt.useRef)(null),v=(0,Kt.useRef)(null),g=(0,Kt.useRef)(""),C=(e.useTabInfo??(()=>{}))(),z=n.budget?.locked===!0,w=n.approvals.length+n.questions.length,p=n.status==="running",b=n.items.filter(A=>!Yi.has(A.kind)),M=z?"\u5DF2\u9501\u5B9A":n.disconnected?"\u91CD\u8FDE\u4E2D":mf[n.status]??"\u5DF2\u5173\u95ED";(0,Kt.useEffect)(()=>{Nt.tabId=C?.tab?.id},[C?.tab?.id]),(0,Kt.useEffect)(()=>{o?h.current?.focus():g.current&&(v.current?.querySelector('[data-shortcut="'+g.current+'"]')??v.current?.querySelector('[data-shortcut="all"]'))?.focus()},[o]),(0,Kt.useEffect)(()=>{(z||w>0)&&s("")},[z,w]);let x=A=>{g.current=A,s(A)},X=()=>{c.current&&(c.current.scrollTop=c.current.scrollHeight),l(!1)};(0,Kt.useEffect)(()=>{!i&&!o&&n.items.length&&X()},[n.items,w,o,i]),(0,Kt.useEffect)(()=>{let A=c.current;if(!A||i||o||!b.length||typeof ResizeObserver>"u")return;let ne=new ResizeObserver(()=>{A.scrollTop=A.scrollHeight});return ne.observe(A),()=>ne.disconnect()},[i,o,b.length,n.enabled]);let te=A=>{a(ne=>ne.trim()?ne+`
`+A:A),f.current?.focus()};return(0,se.jsxs)("div",{className:"mc-root",onKeyDown:A=>{A.key==="Escape"&&o&&!A.nativeEvent.isComposing&&(A.stopPropagation(),s(""))},children:[o&&(0,se.jsxs)("div",{className:"mc-settings",children:[(0,se.jsxs)("div",{className:"mc-head",children:[(0,se.jsx)("button",{className:"mc-btn mc-back",type:"button",ref:h,"aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:()=>s(""),children:(0,se.jsx)(Bt,{name:"back",size:19})}),(0,se.jsx)("strong",{children:"\u4F1A\u8BDD\u8BBE\u7F6E"}),(0,se.jsx)("button",{className:"mc-btn mc-settings-btn",type:"button",onClick:()=>s(""),children:"\u5B8C\u6210"})]}),(0,se.jsx)(ja,{sessionId:e.sessionId,initial:o,desktop:t})]}),(0,se.jsxs)("div",{className:"mc-chat",ref:v,hidden:!!o,children:[(0,se.jsxs)("div",{className:"mc-head",children:[t?(0,se.jsx)("strong",{className:"desktop-title",children:"\u9879\u76EE\u4F1A\u8BDD"}):(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)(Xa,{}),(0,se.jsx)("strong",{children:"Muse Code"})]}),(0,se.jsx)("span",{role:"status",className:"mc-status","data-status":z||n.disconnected?"error":n.status,children:M}),w>0&&(0,se.jsx)("span",{className:"dsw-mc-badge",children:w}),(0,se.jsxs)("button",{type:"button",className:"mc-btn mc-settings-btn","data-shortcut":"all","aria-label":"\u4F1A\u8BDD\u8BBE\u7F6E",title:"\u4F1A\u8BDD\u8BBE\u7F6E",onClick:()=>x("all"),children:[(0,se.jsx)(Bt,{name:"settings",size:18}),(0,se.jsx)("span",{children:"\u8BBE\u7F6E"})]})]}),!t&&(0,se.jsx)(Va,{budget:n.budget}),n.enabled?(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)(qa,{}),w>0&&(0,se.jsxs)("div",{className:"mc-attention",children:[n.approvals.map(A=>(0,se.jsx)(Wa,{approval:A},A.approvalId)),n.questions.map(A=>(0,se.jsx)(Ha,{question:A},A.userInputId))]}),(0,se.jsxs)("div",{className:"mc-history",children:[(0,se.jsxs)("div",{className:"mc-scroll",ref:c,role:"log","aria-label":"Muse \u4F1A\u8BDD",onScroll:({currentTarget:A})=>{l(A.scrollHeight-A.scrollTop-A.clientHeight>60)},children:[b.length===0&&!p&&!z&&!w&&(0,se.jsx)(Bl,{onChoose:te}),b.map(A=>(0,se.jsx)(Dl,{item:A},A.itemId)),p&&(0,se.jsxs)("div",{className:"mc-live",role:"status",children:[(0,se.jsx)("span",{className:"dsw-mc-spinner"}),w?"\u7B49\u5F85\u4F60\u7684\u56DE\u590D":"Muse \u6B63\u5728\u5904\u7406\u2026"]})]}),i&&(0,se.jsxs)("button",{type:"button",className:"mc-btn mc-jump",onClick:X,children:[(0,se.jsx)(Bt,{name:"jump",size:14}),"\u56DE\u5230\u6700\u65B0"]})]}),(0,se.jsx)(pf,{snapshot:n,draft:r,setDraft:a,input:f,desktop:t,sessionId:e.sessionId,onOpen:x,onSent:X})]}):t?t.startPage:!z&&(0,se.jsx)(gf,{sessionId:e.sessionId,snapshot:n})]})]})}var Il=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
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
`;var _l=`.dsw-mc-toggle-wrap { display: inline-flex; align-items: center; }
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
	background: linear-gradient(130deg, #71D7FF 2%, #38BDF8 44%, #148BE5 100%);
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
`;var Ol=`.mh-money,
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
dialog.mh-budget:not([open]) {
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

.mh-settings {
  width: min(620px, 100%);
  margin-inline: auto;
  white-space: normal;
  font-size: 13px;
  line-height: 1.55;
}
.mh-settings .mh-inner {
  padding: 16px 8px;
}
.mh-settings .mh-split {
  gap: 12px;
}
.mh-budget .mh-periods {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px 12px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--mh-edge);
  font-size: 11px;
}
.mh-budget .mh-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.mh-budget .mh-tools button {
  border-color: var(--mh-edge);
  font-size: 12px;
  min-height: 28px;
  padding: 3px 8px;
}
.mh-budget .mh-tools button[aria-pressed='true'] {
  background: var(--mh-soft);
  border-color: var(--mh-accent);
  color: var(--mh-accent);
}
.mh-budget .mh-subpanel {
  display: grid;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid var(--mh-edge);
  border-radius: 12px;
  background: var(--mh-soft);
}
.mh-budget .mh-period-row {
  display: grid;
  grid-template-columns: 1fr minmax(72px, 96px) auto auto;
  align-items: center;
  gap: 6px;
}
.mh-budget .mh-period-name {
  font-size: 12px;
  font-weight: 500;
}
.mh-budget .mh-subpanel input:not([type='checkbox']) {
  width: auto;
  min-width: 0;
  height: 32px;
  padding: 4px 8px;
  font-size: 13px;
}
.mh-budget .mh-rate-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.mh-budget .mh-rate-list {
  display: grid;
  gap: 4px;
}
.mh-budget .mh-check {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 400;
}
.mh-budget .mh-check input[type='checkbox'] {
  width: 15px;
  height: 15px;
  flex: none;
  padding: 0;
}
.mh-budget .mh-subhead {
  font-size: 11px;
  font-weight: 600;
  color: var(--mh-ink);
  margin-top: 6px;
}
@media (max-width: 420px) {
  .mh-budget .mh-period-row,
  .mh-budget .mh-rate-grid {
    grid-template-columns: 1fr;
  }
}
`;var en=require("react");var W=require("react/jsx-runtime");function $l(){return La(`${_t}/budget`)}function xf(e){return Qt(`${_t}/budget`,e)}function ts(e){Nt.patch({budget:e})}function yf(){return Zn()}var Ul={zh:{title:"\u82B1\u8D39\u4E0A\u9650",ember:"Ember 1.1 \u7684\u5355\u6B21\u6700\u5927\u9884\u7559",low:"\u53EF\u7528\u4F59\u989D\u4F4E\u4E8E\u8FD9\u7B14\u9884\u7559\uFF0C\u65B0\u7684\u5B8C\u6574\u8BF7\u6C42\u53EF\u80FD\u4F1A\u88AB\u6682\u505C\u3002",label:"\u7BA1\u7406\u82B1\u8D39\u4E0A\u9650",used:"\u7D2F\u8BA1\u4F30\u7B97",held:"\u5DF2\u9884\u7559",left:"\u53EF\u7528\u4F59\u989D",limit:"\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",save:"\u4FDD\u5B58\u4E0A\u9650",done:"\u5DF2\u4FDD\u5B58",saving:"\u4FDD\u5B58\u4E2D\u2026",close:"\u5173\u95ED",scope:"\u4E3B\u5BF9\u8BDD\u3001\u5B50\u4EFB\u52A1\u3001\u540E\u53F0\u8BF7\u6C42\u548C Muse Code \u4FA7\u680F\u5171\u7528\u6B64\u8BBE\u5907\u4E0A\u7684\u9884\u7B97\u30020 \u7F8E\u5143\u53EF\u6682\u505C\u65B0\u8C03\u7528\u3002",detail:"\u6309\u6A21\u578B\u4E0E\u6309\u65E5\u67E5\u770B",count:"\u6B21",reset:"\u91CD\u7F6E\u8BB0\u5F55",uncap:"\u5173\u95ED\u4E0A\u9650",noCap:"\u65E0\u4E0A\u9650",paused:"\u5DF2\u6682\u505C",disabled:"\u5173\u95ED\u4E0A\u9650\u540E\uFF0C\u8C03\u7528\u53EF\u80FD\u4EA7\u751F\u4E0D\u53D7\u9650\u5236\u7684\u8D39\u7528\u3002\u786E\u5B9A\u7EE7\u7EED\u5417\uFF1F",remove:"\u6E05\u7A7A\u672C\u673A\u4F30\u7B97\u548C\u5F85\u6838\u5B9E\u91D1\u989D\uFF1F\u5DF2\u4EA7\u751F\u7684\u670D\u52A1\u5546\u8D26\u5355\u4E0D\u4F1A\u6539\u53D8\u3002",cancel:"\u53D6\u6D88",confirm:"\u786E\u8BA4",invalid:"\u8BF7\u8F93\u5165 0 \u81F3 1,000,000 \u4E4B\u95F4\u7684\u91D1\u989D\uFF0C\u6700\u591A\u4E24\u4F4D\u5C0F\u6570\u3002",read:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8D26\u672C\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",uncertain:"\u6709\u8BF7\u6C42\u672A\u6536\u5230\u7528\u91CF\uFF0C\u6682\u6309\u9884\u7559\u989D\u8BA1\u5165",unknown:"\u6B21\u8BF7\u6C42\u7F3A\u5C11\u8BA1\u4EF7\u4FE1\u606F",fine:"\u5DF2\u53D1\u51FA\u7684\u8BF7\u6C42\u4ECD\u53EF\u80FD\u8BA1\u8D39\uFF0C\u4EE5\u670D\u52A1\u5546\u8D26\u5355\u4E3A\u51C6\u3002",guard:"\u8BF7\u6C42\u524D\u5148\u9884\u7559\u6700\u9AD8\u4F30\u7B97\u8D39\u7528\uFF0C\u4F59\u989D\u4E0D\u8DB3\u65F6\u6682\u505C\u65B0\u8BF7\u6C42\u3002",periodBtn:"\u5468\u671F\u9650\u989D",ratesBtn:"\u81EA\u5B9A\u4E49\u8D39\u7387",exportCsv:"\u5BFC\u51FA CSV",exportJson:"\u5BFC\u51FA JSON",dailyLabel:"\u4ECA\u65E5\u82B1\u8D39",monthlyLabel:"\u672C\u6708\u82B1\u8D39",dailyCapLabel:"\u6BCF\u65E5\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",monthlyCapLabel:"\u6BCF\u6708\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",applyPeriod:"\u5E94\u7528",clearCap:"\u6E05\u9664",freeBadge:"\u514D\u8D39",rateProvider:"\u63D0\u4F9B\u5546\uFF08\u5982 ollama\uFF09",rateModel:"\u6A21\u578B\u540D\u6216 *",rateFree:"\u672C\u5730/\u514D\u8D39\u6A21\u578B\uFF08\u5F00\u542F\u4E0A\u9650\u65F6\u653E\u884C\uFF0C\u8BA1 $0\uFF09",rateInput:"\u8F93\u5165 $/1M tokens",rateOutput:"\u8F93\u51FA $/1M tokens",addRate:"\u4FDD\u5B58\u8D39\u7387",deleteRate:"\u5220\u9664",noRates:"\u6682\u65E0\u81EA\u5B9A\u4E49\u6216\u672C\u5730\u514D\u8D39\u6A21\u578B\u8D39\u7387\u3002",dailyLock:"\u5DF2\u8FBE\u5230\u4ECA\u65E5\u82B1\u8D39\u4E0A\u9650\uFF0C\u53EF\u5728\u4E0B\u65B9\u8C03\u6574\u65E5\u4E0A\u9650\u3002",monthlyLock:"\u5DF2\u8FBE\u5230\u672C\u6708\u82B1\u8D39\u4E0A\u9650\uFF0C\u53EF\u5728\u4E0B\u65B9\u8C03\u6574\u6708\u4E0A\u9650\u3002",dailySection:"\u6700\u8FD1\u6BCF\u65E5\u6C47\u603B",modelSection:"\u6309\u6A21\u578B\u7D2F\u8BA1",invalidRate:"\u8BF7\u586B\u5199\u6709\u6548\u7684\u63D0\u4F9B\u5546\u3001\u6A21\u578B\u540D\u548C\u975E\u8D1F\u8D39\u7387\u3002",exportFailed:"\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"},en:{title:"Spending limit",ember:"Maximum reserve for Ember 1.1",low:"Your available balance may be too low for another full request.",label:"Manage spending limit",used:"Estimated spend",held:"Reserved",left:"Available",limit:"Limit in USD",save:"Save limit",done:"Saved",saving:"Saving\u2026",close:"Close",scope:"Chats, subagents, background requests and the Muse Code panel share this local budget. Set $0 to pause new calls.",detail:"By model & day",count:"calls",reset:"Reset totals",uncap:"Remove limit",noCap:"No limit",paused:"Paused",disabled:"Removing the limit allows unrestricted charges. Continue?",remove:"Clear local estimates and uncertain charges? This will not change your provider bill.",cancel:"Cancel",confirm:"Confirm",invalid:"Use a number between 0 and 1,000,000 with up to two decimal places.",read:"Could not read the ledger. Try again.",uncertain:"Usage missing. Reserved amount included",unknown:"unpriced requests",fine:"In-flight requests may still incur charges. Your provider determines the final bill.",guard:"Each request reserves its maximum estimated cost. Calls pause when the remaining balance cannot cover this amount.",periodBtn:"Daily / Monthly",ratesBtn:"Custom rates",exportCsv:"Export CSV",exportJson:"Export JSON",dailyLabel:"Today",monthlyLabel:"This month",dailyCapLabel:"Daily limit (USD)",monthlyCapLabel:"Monthly limit (USD)",applyPeriod:"Apply",clearCap:"Clear",freeBadge:"Free",rateProvider:"Provider (e.g. ollama)",rateModel:"Model or *",rateFree:"Free/local model (allowed under active caps, $0 cost)",rateInput:"Input $/1M tokens",rateOutput:"Output $/1M tokens",addRate:"Save rate",deleteRate:"Remove",noRates:"No custom or free local model rates configured.",dailyLock:"Daily limit reached. Raise or clear the daily cap below.",monthlyLock:"Monthly limit reached. Raise or clear the monthly cap below.",dailySection:"Recent days",modelSection:"By model",invalidRate:"Enter a valid provider, model name, and non-negative rates.",exportFailed:"Export failed. Try again."}};function Gn(e,t=!1){let n=t?6:2;return e>0&&e<10**-n?`<$${(10**-n).toFixed(n)}`:`$${e.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:n})}`}function es(e,t){return e===null?t.noCap:e===0?t.paused:Gn(e)}function kf(e){let t=[];if(e.capUsd!==null&&e.capUsd>0&&t.push(Math.min(100,e.spentUsd*100/e.capUsd)),e.dailyCapUsd!==null&&e.dailyCapUsd!==void 0&&e.dailyCapUsd>0&&t.push(Math.min(100,(e.dailySpentUsd??0)*100/e.dailyCapUsd)),e.monthlyCapUsd!==null&&e.monthlyCapUsd!==void 0&&e.monthlyCapUsd>0&&t.push(Math.min(100,(e.monthlySpentUsd??0)*100/e.monthlyCapUsd)),t.length===0)return{ratio:0,reserve:0};let n=Math.max(...t),r=[e.capUsd,e.dailyCapUsd,e.monthlyCapUsd].filter(s=>s!=null&&s>0),a=Math.min(...r),o=Math.min(100-n,e.heldUsd*100/a);return{ratio:n,reserve:o}}function Gl(e){let t=e.trim();if(!/^\d+(?:\.\d{1,2})?$/.test(t))return null;let n=Number(t);return!Number.isFinite(n)||n>1e6?null:n}function ns(){return(document.documentElement.lang||navigator.language||"en").toLowerCase().startsWith("zh")?Ul.zh:Ul.en}function Wl(){return ns().title}function Hl(){let e=yf(),[t,n]=(0,en.useState)(!1);return(0,en.useEffect)(()=>{let r=!0;return $l().then(a=>{if(r){if(!a.budget){n(!0);return}ts(a.budget)}}).catch(()=>{r&&n(!0)}),()=>{r=!1}},[]),t?(0,W.jsx)("p",{role:"alert",children:ns().read}):e.budget?.shared?(0,W.jsx)(Ya,{value:e.budget,inline:!0},e.budget.since):null}function Sf(e,t,n){let r=new Blob([t],{type:n}),a=URL.createObjectURL(r),o=document.createElement("a");o.href=a,o.download=e,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>{URL.revokeObjectURL(a)},1e3)}function Ya({value:e,inline:t=!1}){let n=(0,en.useRef)(null),[r,a]=(0,en.useState)(String(e.capUsd??10)),o=(0,en.useRef)(0),[s,i]=(0,en.useState)(""),[l,c]=(0,en.useState)(null),[f,h]=(0,en.useState)(!1),[v,g]=(0,en.useState)(!1),[y,C]=(0,en.useState)(null),[z,w]=(0,en.useState)(e.dailyCapUsd===null||e.dailyCapUsd===void 0?"":String(e.dailyCapUsd)),[p,b]=(0,en.useState)(e.monthlyCapUsd===null||e.monthlyCapUsd===void 0?"":String(e.monthlyCapUsd)),[M,x]=(0,en.useState)("ollama"),[X,te]=(0,en.useState)("*"),[A,ne]=(0,en.useState)(!0),[be,ve]=(0,en.useState)("0"),[H,D]=(0,en.useState)("0"),k=ns(),{capUsd:ee,spentUsd:N,heldUsd:I,remainingUsd:V}=e,Z=P=>String(P.capUsd??10),Re=es(ee,k),fe=P=>{w(P.dailyCapUsd===null||P.dailyCapUsd===void 0?"":String(P.dailyCapUsd)),b(P.monthlyCapUsd===null||P.monthlyCapUsd===void 0?"":String(P.monthlyCapUsd))},_=P=>{o.current++,a(P),i(""),g(!1),c(null)},j=async()=>{_(Z(e)),fe(e);let P=o.current;n.current?.showModal();try{let ue=await $l();if(!ue.budget)throw new Error("missing budget");P===o.current&&(_(Z(ue.budget)),fe(ue.budget)),ts(ue.budget)}catch{i(k.read)}},ce=async(P,ue)=>{if(!f){h(!0),i("");try{let Se=await xf(P);if(!Se.budget)throw new Error(k.read);ts(Se.budget),ue?.(Se.budget)}catch(Se){i(Se instanceof Error?Se.message:k.read)}finally{h(!1)}}},ke=async P=>{let ue=Gl(r);if(P==="set-cap"&&ue===null){i(k.invalid);return}await ce(P==="set-cap"?{action:P,capUsd:ue}:{action:P,confirm:!0},ze=>{_(Z(ze)),fe(ze),g(!0)})},R=async(P,ue)=>{if(ue===null){await ce({action:P,capUsd:null},fe);return}let Se=Gl(ue);if(Se===null){i(k.invalid);return}await ce({action:P,capUsd:Se},fe)},Le=async()=>{let P=M.trim(),ue=X.trim(),Se=A?0:Number(be),ze=A?0:Number(H);if(P===""||ue===""||!Number.isFinite(Se)||!Number.isFinite(ze)||Se<0||ze<0||!A&&Se+ze<=0){i(k.invalidRate);return}await ce({action:"set-rate",provider:P,model:ue,free:A,inputUsd:Se,outputUsd:ze})},Ae=async P=>{i("");try{let ue=await fetch(`${_t}/budget/export?format=${P}`,{credentials:"same-origin",cache:"no-store"});if(!ue.ok)throw new Error(k.exportFailed);let Se=await ue.text(),ze=P==="csv"?"text/csv;charset=utf-8":"application/json;charset=utf-8";Sf(`muse-spend.${P}`,Se,ze)}catch(ue){i(ue instanceof Error?ue.message:k.exportFailed)}},{ratio:Fe,reserve:Ye}=kf(e),Ne=e.dailyCapUsd!==null&&e.dailyCapUsd!==void 0||(e.dailySpentUsd??0)>0,rt=e.monthlyCapUsd!==null&&e.monthlyCapUsd!==void 0||(e.monthlySpentUsd??0)>0,st=e.customRates??[],O=e.dailyHistory??[],G=ee!==null||e.dailyCapUsd!==null&&e.dailyCapUsd!==void 0||e.monthlyCapUsd!==null&&e.monthlyCapUsd!==void 0,oe=k.save;f?oe=k.saving:v&&(oe=k.done);let it=e.fault?(0,W.jsxs)("section",{className:"mh-inner",children:[(0,W.jsxs)("header",{children:[(0,W.jsx)("h2",{children:k.title}),!t&&(0,W.jsx)("button",{type:"button","aria-label":k.close,onClick:()=>{n.current?.close()},children:"\xD7"})]}),(0,W.jsx)("p",{className:"mh-note",role:"alert",children:e.lockedReason??k.read})]}):(0,W.jsxs)("section",{className:"mh-inner",children:[(0,W.jsxs)("header",{children:[(0,W.jsx)("h2",{children:k.title}),!t&&(0,W.jsx)("button",{type:"button","aria-label":k.close,onClick:()=>{n.current?.close()},children:"\xD7"})]}),(0,W.jsxs)("div",{className:"mh-balance",children:[(0,W.jsx)("div",{children:k.used}),(0,W.jsxs)("div",{className:"mh-total",children:[(0,W.jsx)("strong",{children:Gn(N,!0)}),(0,W.jsxs)("span",{children:["/ ",Re]})]}),(0,W.jsxs)("div",{className:"mh-track",children:[(0,W.jsx)("i",{style:{width:`${String(Fe)}%`}}),(0,W.jsx)("b",{style:{width:`${String(Ye)}%`}})]}),(0,W.jsxs)("div",{className:"mh-split",children:[(0,W.jsxs)("span",{children:[k.held," ",Gn(I,!0)]}),(0,W.jsxs)("span",{children:[k.left," ",V===null?"\u221E":Gn(V,!0)]})]}),(Ne||rt)&&(0,W.jsxs)("div",{className:"mh-periods",children:[(0,W.jsxs)("span",{children:[k.dailyLabel,": ",Gn(e.dailySpentUsd??0),e.dailyCapUsd!==null&&e.dailyCapUsd!==void 0?` / ${es(e.dailyCapUsd,k)}`:""]}),(0,W.jsxs)("span",{children:[k.monthlyLabel,": ",Gn(e.monthlySpentUsd??0),e.monthlyCapUsd!==null&&e.monthlyCapUsd!==void 0?` / ${es(e.monthlyCapUsd,k)}`:""]})]})]}),e.lockedScope==="daily"&&(0,W.jsx)("p",{className:"mh-note",role:"alert",children:k.dailyLock}),e.lockedScope==="monthly"&&(0,W.jsx)("p",{className:"mh-note",role:"alert",children:k.monthlyLock}),e.uncertainUsd>0?(0,W.jsxs)("p",{className:"mh-note",children:[k.uncertain," ",Gn(e.uncertainUsd,!0)]}):null,e.unpriced>0?(0,W.jsxs)("p",{className:"mh-note",children:[e.unpriced," ",k.unknown]}):null,(0,W.jsxs)("form",{onSubmit:P=>{P.preventDefault(),ke("set-cap")},children:[(0,W.jsxs)("label",{children:[k.limit,(0,W.jsxs)("div",{className:"mh-row",children:[(0,W.jsx)("span",{className:"mh-dollar",children:"$"}),(0,W.jsx)("input",{value:r,onChange:P=>{_(P.target.value)},inputMode:"decimal","aria-label":k.limit,disabled:f,onFocus:P=>{P.currentTarget.select()}}),(0,W.jsx)("button",{type:"submit",className:"mh-primary",disabled:f,children:oe})]})]}),(0,W.jsx)("div",{className:"mh-presets",children:[1,5,10,25,50,100].map(P=>(0,W.jsx)("button",{type:"button","aria-pressed":r===String(P),onClick:()=>{_(String(P))},children:`$${String(P)}`},P))})]}),(0,W.jsxs)("div",{className:"mh-tools",children:[(0,W.jsx)("button",{type:"button","aria-pressed":y==="limits",onClick:()=>{C(y==="limits"?null:"limits")},children:k.periodBtn}),(0,W.jsxs)("button",{type:"button","aria-pressed":y==="rates",onClick:()=>{C(y==="rates"?null:"rates")},children:[k.ratesBtn,st.length>0?` (${String(st.length)})`:""]}),(0,W.jsx)("button",{type:"button",onClick:()=>{Ae("csv")},children:k.exportCsv}),(0,W.jsx)("button",{type:"button",onClick:()=>{Ae("json")},children:k.exportJson})]}),y==="limits"&&(0,W.jsxs)("div",{className:"mh-subpanel",children:[(0,W.jsxs)("div",{className:"mh-period-row",children:[(0,W.jsx)("span",{className:"mh-period-name",children:k.dailyCapLabel}),(0,W.jsx)("input",{value:z,onChange:P=>{w(P.target.value)},inputMode:"decimal",placeholder:k.noCap,"aria-label":k.dailyCapLabel,disabled:f}),(0,W.jsx)("button",{type:"button",disabled:f,onClick:()=>{R("set-daily-cap",z)},children:k.applyPeriod}),(0,W.jsx)("button",{type:"button",disabled:f,onClick:()=>{R("set-daily-cap",null)},children:k.clearCap})]}),(0,W.jsxs)("div",{className:"mh-period-row",children:[(0,W.jsx)("span",{className:"mh-period-name",children:k.monthlyCapLabel}),(0,W.jsx)("input",{value:p,onChange:P=>{b(P.target.value)},inputMode:"decimal",placeholder:k.noCap,"aria-label":k.monthlyCapLabel,disabled:f}),(0,W.jsx)("button",{type:"button",disabled:f,onClick:()=>{R("set-monthly-cap",p)},children:k.applyPeriod}),(0,W.jsx)("button",{type:"button",disabled:f,onClick:()=>{R("set-monthly-cap",null)},children:k.clearCap})]})]}),y==="rates"&&(0,W.jsxs)("div",{className:"mh-subpanel",children:[st.length===0?(0,W.jsx)("p",{children:k.noRates}):(0,W.jsx)("div",{className:"mh-rate-list",children:st.map(P=>(0,W.jsxs)("div",{className:"mh-split",children:[(0,W.jsxs)("span",{children:[P.provider,"/",P.model," ",P.free?`[${k.freeBadge}]`:`($${String(P.inputUsd)} / $${String(P.outputUsd)})`]}),(0,W.jsx)("button",{type:"button",disabled:f,onClick:()=>{ce({action:"remove-rate",provider:P.provider,model:P.model})},children:k.deleteRate})]},`${P.provider}/${P.model}`))}),(0,W.jsxs)("div",{className:"mh-rate-grid",children:[(0,W.jsx)("input",{value:M,onChange:P=>{x(P.target.value)},placeholder:k.rateProvider,"aria-label":k.rateProvider,disabled:f}),(0,W.jsx)("input",{value:X,onChange:P=>{te(P.target.value)},placeholder:k.rateModel,"aria-label":k.rateModel,disabled:f})]}),(0,W.jsxs)("label",{className:"mh-check",children:[(0,W.jsx)("input",{type:"checkbox",checked:A,onChange:P=>{ne(P.target.checked)},disabled:f}),(0,W.jsx)("span",{children:k.rateFree})]}),!A&&(0,W.jsxs)("div",{className:"mh-rate-grid",children:[(0,W.jsx)("input",{value:be,onChange:P=>{ve(P.target.value)},inputMode:"decimal",placeholder:k.rateInput,"aria-label":k.rateInput,disabled:f}),(0,W.jsx)("input",{value:H,onChange:P=>{D(P.target.value)},inputMode:"decimal",placeholder:k.rateOutput,"aria-label":k.rateOutput,disabled:f})]}),(0,W.jsx)("button",{type:"button",className:"mh-primary",disabled:f,onClick:()=>{Le()},children:k.addRate})]}),s&&(0,W.jsx)("p",{className:"mh-note",role:"alert",children:s}),(0,W.jsx)("p",{children:k.scope}),e.emberReserveUsd>0&&G&&(0,W.jsxs)("p",{className:V!==null&&V<e.emberReserveUsd?"mh-note":"",children:[k.ember," ",Gn(e.emberReserveUsd,!0),V!==null&&V<e.emberReserveUsd?" \xB7 "+k.low:""]}),(e.calls>0||O.length>0)&&(0,W.jsxs)("details",{children:[(0,W.jsxs)("summary",{children:[k.detail," \xB7 ",e.calls," ",k.count]}),e.breakdown.length>0&&(0,W.jsx)("div",{className:"mh-subhead",children:k.modelSection}),e.breakdown.map(P=>(0,W.jsxs)("div",{className:"mh-split",children:[(0,W.jsxs)("span",{children:[P.label," \xD7 ",P.calls]}),(0,W.jsx)("span",{children:Gn(P.spentUsd,!0)})]},P.label)),O.length>0&&(0,W.jsx)("div",{className:"mh-subhead",children:k.dailySection}),O.map(P=>(0,W.jsxs)("div",{className:"mh-split",children:[(0,W.jsxs)("span",{children:[P.day," \xD7 ",P.calls]}),(0,W.jsx)("span",{children:Gn(P.spentUsd,!0)})]},P.day))]}),(0,W.jsxs)("p",{children:[k.guard," ",k.fine]}),l?(0,W.jsxs)("div",{role:"alert",children:[(0,W.jsx)("p",{children:l==="reset"?k.remove:k.disabled}),(0,W.jsxs)("div",{className:"mh-actions",children:[(0,W.jsx)("button",{type:"button",onClick:()=>{c(null)},children:k.cancel}),(0,W.jsx)("button",{type:"button",className:"mh-danger",disabled:f,onClick:()=>{ke(l)},children:k.confirm})]})]}):(0,W.jsxs)("footer",{className:"mh-actions",children:[(0,W.jsx)("button",{type:"button",disabled:f||e.active>0,onClick:()=>{c("reset")},children:k.reset}),ee!==null&&(0,W.jsx)("button",{type:"button",disabled:f,onClick:()=>{c("uncapped")},children:k.uncap})]})]});return t?(0,W.jsx)("div",{className:"mh-budget mh-settings","aria-label":k.title,children:it}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)("button",{className:"mh-money",type:"button","data-muse-budget":!0,"data-locked":e.locked,"aria-label":k.label,title:k.label+" \xB7 "+Gn(N,!0)+" / "+Re,onClick:()=>{j()},children:[(0,W.jsx)(Bt,{name:"budget",size:15}),(0,W.jsx)("span",{children:Re})]}),(0,W.jsx)("dialog",{ref:n,className:"mh-budget","aria-label":k.title,onCancel:()=>{c(null)},onClick:P=>{P.target===n.current&&n.current.close()},children:it})]})}var $n=require("react/jsx-runtime"),ql="conversation.input.left",Mf="dsh-muse-code-toggle",Xl="muse-code",jl="muse-code",Vl="dsh-muse-code/panel.css";function Ef(){return(0,$n.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,$n.jsx)("path",{d:"M2 13 3.6 3 8 9.3 12.4 3 14 13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,$n.jsx)("circle",{cx:8,cy:12.9,r:1.2,fill:"currentColor"})]})}function Yl(e){let t=Zn(),[n,r]=(0,wr.useState)(!1),[a,o]=(0,wr.useState)(""),s=t.enabled===!0,i=t.approvals.length+t.questions.length,l=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,c=e?.sessionId;(0,wr.useEffect)(()=>{Nt.openPanel=()=>ta(),Nt.closePanel=()=>Kl(),t.enabled&&ta()},[]);let f=(0,wr.useCallback)(()=>{if(n)return Promise.resolve();if(l&&!s)return ta(),Promise.resolve();let v=!s;return r(!0),o(""),Qt(_t+"/enable",{enabled:v,sessionId:c}).then(g=>{let y=g?.snapshot;y!==void 0&&Nt.set({...Nt.get(),...y}),v?ta():Kl()}).catch(g=>{let y=g instanceof Error?g.message:String(g);o(y),Nt.patch({lastError:y}),ta()}).finally(()=>r(!1))},[n,s,c,l]),h=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":a!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${a}`:l?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":s?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,$n.jsxs)("span",{className:"dsw-mc-toggle-wrap",children:[(0,$n.jsxs)(pr,{size:"sm","aria-pressed":s,title:h,disabled:n,icon:n?(0,$n.jsx)("span",{className:"dsw-mc-spinner"}):(0,$n.jsx)(Ef,{}),iconPosition:"start",...l?{material:"tinted",className:"bg-rose-600 text-white"}:s?{material:"tinted",className:"bg-blue-600 text-white"}:{},onClick:()=>f(),children:["Muse",i>0?(0,$n.jsx)("span",{className:"dsw-mc-badge",children:String(i)}):null]}),t.budget?.shared&&(0,$n.jsx)(Ya,{value:t.budget})]})}function ta(){try{rs.get("sidebarRight")?.openTab?.(jl,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function Kl(){try{let e=rs.get("sidebarRight");Nt.tabId!==void 0&&e?.close?.(Nt.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var rs;function Rf(){if(document.getElementById(Vl)!==null)return()=>{};let e=document.createElement("style");return e.id=Vl,e.textContent=Il+`
`+_l+`
`+Ol,document.head.appendChild(e),()=>{e.remove()}}function Cf(e){rs=e,e.effect(Rf,"muse-code styles"),e.effect(()=>()=>{Nt.source?.close(),Nt.source=void 0},"muse-code sse"),e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"muse-budget",order:12,label:Wl},Hl)),e.slots.inject(ql,()=>e.slots.register({name:ql,id:Mf,order:-100},Yl)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:Xl,kind:jl,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:Xl,inject:t=>({sessionId:t})},Qo))}var Tf=["slots"],Lf={store:Nt,Toggle:Yl,Panel:Qo,ApprovalCard:Wa,QuestionCard:Ha,BudgetBar:Va,SandboxNotice:qa,SettingsStrip:ja,HarnessBudget:Ya};

return module.exports;}})
