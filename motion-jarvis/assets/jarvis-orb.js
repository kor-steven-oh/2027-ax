const jarvisOrbBundle = (() => {
'use strict';
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=n(a);fetch(a.href,r)}})();var r0={exports:{}},Ec={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mM=Symbol.for("react.transitional.element"),vM=Symbol.for("react.fragment");function s0(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:mM,type:e,key:i,ref:t!==void 0?t:null,props:n}}Ec.Fragment=vM;Ec.jsx=s0;Ec.jsxs=s0;r0.exports=Ec;var Ae=r0.exports,o0={exports:{}},Be={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ip=Symbol.for("react.transitional.element"),gM=Symbol.for("react.portal"),_M=Symbol.for("react.fragment"),SM=Symbol.for("react.strict_mode"),yM=Symbol.for("react.profiler"),MM=Symbol.for("react.consumer"),xM=Symbol.for("react.context"),EM=Symbol.for("react.forward_ref"),TM=Symbol.for("react.suspense"),bM=Symbol.for("react.memo"),l0=Symbol.for("react.lazy"),AM=Symbol.for("react.activity"),Tm=Symbol.iterator;function RM(e){return e===null||typeof e!="object"?null:(e=Tm&&e[Tm]||e["@@iterator"],typeof e=="function"?e:null)}var u0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},c0=Object.assign,f0={};function Ys(e,t,n){this.props=e,this.context=t,this.refs=f0,this.updater=n||u0}Ys.prototype.isReactComponent={};Ys.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ys.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function h0(){}h0.prototype=Ys.prototype;function ap(e,t,n){this.props=e,this.context=t,this.refs=f0,this.updater=n||u0}var rp=ap.prototype=new h0;rp.constructor=ap;c0(rp,Ys.prototype);rp.isPureReactComponent=!0;var bm=Array.isArray;function dh(){}var bt={H:null,A:null,T:null,S:null},d0=Object.prototype.hasOwnProperty;function sp(e,t,n){var i=n.ref;return{$$typeof:ip,type:e,key:t,ref:i!==void 0?i:null,props:n}}function CM(e,t){return sp(e.type,t,e.props)}function op(e){return typeof e=="object"&&e!==null&&e.$$typeof===ip}function wM(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Am=/\/+/g;function Yc(e,t){return typeof e=="object"&&e!==null&&e.key!=null?wM(""+e.key):t.toString(36)}function DM(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(dh,dh):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function rs(e,t,n,i,a){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(r){case"bigint":case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case ip:case gM:s=!0;break;case l0:return s=e._init,rs(s(e._payload),t,n,i,a)}}if(s)return a=a(e),s=i===""?"."+Yc(e,0):i,bm(a)?(n="",s!=null&&(n=s.replace(Am,"$&/")+"/"),rs(a,t,n,"",function(u){return u})):a!=null&&(op(a)&&(a=CM(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(Am,"$&/")+"/")+s)),t.push(a)),1;s=0;var o=i===""?".":i+":";if(bm(e))for(var l=0;l<e.length;l++)i=e[l],r=o+Yc(i,l),s+=rs(i,t,n,r,a);else if(l=RM(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,r=o+Yc(i,l++),s+=rs(i,t,n,r,a);else if(r==="object"){if(typeof e.then=="function")return rs(DM(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return s}function yl(e,t,n){if(e==null)return e;var i=[],a=0;return rs(e,i,"","",function(r){return t.call(n,r,a++)}),i}function UM(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Rm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},NM={map:yl,forEach:function(e,t,n){yl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return yl(e,function(){t++}),t},toArray:function(e){return yl(e,function(t){return t})||[]},only:function(e){if(!op(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Be.Activity=AM;Be.Children=NM;Be.Component=Ys;Be.Fragment=_M;Be.Profiler=yM;Be.PureComponent=ap;Be.StrictMode=SM;Be.Suspense=TM;Be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=bt;Be.__COMPILER_RUNTIME={__proto__:null,c:function(e){return bt.H.useMemoCache(e)}};Be.cache=function(e){return function(){return e.apply(null,arguments)}};Be.cacheSignal=function(){return null};Be.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=c0({},e.props),a=e.key;if(t!=null)for(r in t.key!==void 0&&(a=""+t.key),t)!d0.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var s=Array(r),o=0;o<r;o++)s[o]=arguments[o+2];i.children=s}return sp(e.type,a,i)};Be.createContext=function(e){return e={$$typeof:xM,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:MM,_context:e},e};Be.createElement=function(e,t,n){var i,a={},r=null;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)d0.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var s=arguments.length-2;if(s===1)a.children=n;else if(1<s){for(var o=Array(s),l=0;l<s;l++)o[l]=arguments[l+2];a.children=o}if(e&&e.defaultProps)for(i in s=e.defaultProps,s)a[i]===void 0&&(a[i]=s[i]);return sp(e,r,a)};Be.createRef=function(){return{current:null}};Be.forwardRef=function(e){return{$$typeof:EM,render:e}};Be.isValidElement=op;Be.lazy=function(e){return{$$typeof:l0,_payload:{_status:-1,_result:e},_init:UM}};Be.memo=function(e,t){return{$$typeof:bM,type:e,compare:t===void 0?null:t}};Be.startTransition=function(e){var t=bt.T,n={};bt.T=n;try{var i=e(),a=bt.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(dh,Rm)}catch(r){Rm(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),bt.T=t}};Be.unstable_useCacheRefresh=function(){return bt.H.useCacheRefresh()};Be.use=function(e){return bt.H.use(e)};Be.useActionState=function(e,t,n){return bt.H.useActionState(e,t,n)};Be.useCallback=function(e,t){return bt.H.useCallback(e,t)};Be.useContext=function(e){return bt.H.useContext(e)};Be.useDebugValue=function(){};Be.useDeferredValue=function(e,t){return bt.H.useDeferredValue(e,t)};Be.useEffect=function(e,t){return bt.H.useEffect(e,t)};Be.useEffectEvent=function(e){return bt.H.useEffectEvent(e)};Be.useId=function(){return bt.H.useId()};Be.useImperativeHandle=function(e,t,n){return bt.H.useImperativeHandle(e,t,n)};Be.useInsertionEffect=function(e,t){return bt.H.useInsertionEffect(e,t)};Be.useLayoutEffect=function(e,t){return bt.H.useLayoutEffect(e,t)};Be.useMemo=function(e,t){return bt.H.useMemo(e,t)};Be.useOptimistic=function(e,t){return bt.H.useOptimistic(e,t)};Be.useReducer=function(e,t,n){return bt.H.useReducer(e,t,n)};Be.useRef=function(e){return bt.H.useRef(e)};Be.useState=function(e){return bt.H.useState(e)};Be.useSyncExternalStore=function(e,t,n){return bt.H.useSyncExternalStore(e,t,n)};Be.useTransition=function(){return bt.H.useTransition()};Be.version="19.2.5";o0.exports=Be;var Dt=o0.exports,p0={exports:{}},Tc={},m0={exports:{}},v0={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(D,L){var k=D.length;D.push(L);e:for(;0<k;){var Y=k-1>>>1,ee=D[Y];if(0<a(ee,L))D[Y]=L,D[k]=ee,k=Y;else break e}}function n(D){return D.length===0?null:D[0]}function i(D){if(D.length===0)return null;var L=D[0],k=D.pop();if(k!==L){D[0]=k;e:for(var Y=0,ee=D.length,me=ee>>>1;Y<me;){var le=2*(Y+1)-1,ge=D[le],Ue=le+1,q=D[Ue];if(0>a(ge,k))Ue<ee&&0>a(q,ge)?(D[Y]=q,D[Ue]=k,Y=Ue):(D[Y]=ge,D[le]=k,Y=le);else if(Ue<ee&&0>a(q,k))D[Y]=q,D[Ue]=k,Y=Ue;else break e}}return L}function a(D,L){var k=D.sortIndex-L.sortIndex;return k!==0?k:D.id-L.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var r=performance;e.unstable_now=function(){return r.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var l=[],u=[],h=1,d=null,c=3,m=!1,y=!1,M=!1,v=!1,f=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;function S(D){for(var L=n(u);L!==null;){if(L.callback===null)i(u);else if(L.startTime<=D)i(u),L.sortIndex=L.expirationTime,t(l,L);else break;L=n(u)}}function R(D){if(M=!1,S(D),!y)if(n(l)!==null)y=!0,A||(A=!0,V());else{var L=n(u);L!==null&&F(R,L.startTime-D)}}var A=!1,C=-1,_=5,b=-1;function z(){return v?!0:!(e.unstable_now()-b<_)}function w(){if(v=!1,A){var D=e.unstable_now();b=D;var L=!0;try{e:{y=!1,M&&(M=!1,p(C),C=-1),m=!0;var k=c;try{t:{for(S(D),d=n(l);d!==null&&!(d.expirationTime>D&&z());){var Y=d.callback;if(typeof Y=="function"){d.callback=null,c=d.priorityLevel;var ee=Y(d.expirationTime<=D);if(D=e.unstable_now(),typeof ee=="function"){d.callback=ee,S(D),L=!0;break t}d===n(l)&&i(l),S(D)}else i(l);d=n(l)}if(d!==null)L=!0;else{var me=n(u);me!==null&&F(R,me.startTime-D),L=!1}}break e}finally{d=null,c=k,m=!1}L=void 0}}finally{L?V():A=!1}}}var V;if(typeof g=="function")V=function(){g(w)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,N=W.port2;W.port1.onmessage=w,V=function(){N.postMessage(null)}}else V=function(){f(w,0)};function F(D,L){C=f(function(){D(e.unstable_now())},L)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(D){D.callback=null},e.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_=0<D?Math.floor(1e3/D):5},e.unstable_getCurrentPriorityLevel=function(){return c},e.unstable_next=function(D){switch(c){case 1:case 2:case 3:var L=3;break;default:L=c}var k=c;c=L;try{return D()}finally{c=k}},e.unstable_requestPaint=function(){v=!0},e.unstable_runWithPriority=function(D,L){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var k=c;c=D;try{return L()}finally{c=k}},e.unstable_scheduleCallback=function(D,L,k){var Y=e.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?Y+k:Y):k=Y,D){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=k+ee,D={id:h++,callback:L,priorityLevel:D,startTime:k,expirationTime:ee,sortIndex:-1},k>Y?(D.sortIndex=k,t(u,D),n(l)===null&&D===n(u)&&(M?(p(C),C=-1):M=!0,F(R,k-Y))):(D.sortIndex=ee,t(l,D),y||m||(y=!0,A||(A=!0,V()))),D},e.unstable_shouldYield=z,e.unstable_wrapCallback=function(D){var L=c;return function(){var k=c;c=L;try{return D.apply(this,arguments)}finally{c=k}}}})(v0);m0.exports=v0;var LM=m0.exports,g0={exports:{}},xn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var OM=Dt;function _0(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ma(){}var yn={d:{f:ma,r:function(){throw Error(_0(522))},D:ma,C:ma,L:ma,m:ma,X:ma,S:ma,M:ma},p:0,findDOMNode:null},PM=Symbol.for("react.portal");function zM(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:PM,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var Ro=OM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function bc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}xn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=yn;xn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(_0(299));return zM(e,t,null,n)};xn.flushSync=function(e){var t=Ro.T,n=yn.p;try{if(Ro.T=null,yn.p=2,e)return e()}finally{Ro.T=t,yn.p=n,yn.d.f()}};xn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,yn.d.C(e,t))};xn.prefetchDNS=function(e){typeof e=="string"&&yn.d.D(e)};xn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=bc(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?yn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:r}):n==="script"&&yn.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};xn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=bc(t.as,t.crossOrigin);yn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&yn.d.M(e)};xn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=bc(n,t.crossOrigin);yn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};xn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=bc(t.as,t.crossOrigin);yn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else yn.d.m(e)};xn.requestFormReset=function(e){yn.d.r(e)};xn.unstable_batchedUpdates=function(e,t){return e(t)};xn.useFormState=function(e,t,n){return Ro.H.useFormState(e,t,n)};xn.useFormStatus=function(){return Ro.H.useHostTransitionStatus()};xn.version="19.2.5";function S0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(S0)}catch(e){console.error(e)}}S0(),g0.exports=xn;var IM=g0.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zt=LM,y0=Dt,BM=IM;function J(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function M0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function al(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function x0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function E0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Cm(e){if(al(e)!==e)throw Error(J(188))}function FM(e){var t=e.alternate;if(!t){if(t=al(e),t===null)throw Error(J(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var r=a.alternate;if(r===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===r.child){for(r=a.child;r;){if(r===n)return Cm(a),e;if(r===i)return Cm(a),t;r=r.sibling}throw Error(J(188))}if(n.return!==i.return)n=a,i=r;else{for(var s=!1,o=a.child;o;){if(o===n){s=!0,n=a,i=r;break}if(o===i){s=!0,i=a,n=r;break}o=o.sibling}if(!s){for(o=r.child;o;){if(o===n){s=!0,n=r,i=a;break}if(o===i){s=!0,i=r,n=a;break}o=o.sibling}if(!s)throw Error(J(189))}}if(n.alternate!==i)throw Error(J(190))}if(n.tag!==3)throw Error(J(188));return n.stateNode.current===n?e:t}function T0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=T0(e),t!==null)return t;e=e.sibling}return null}var At=Object.assign,HM=Symbol.for("react.element"),Ml=Symbol.for("react.transitional.element"),yo=Symbol.for("react.portal"),cs=Symbol.for("react.fragment"),b0=Symbol.for("react.strict_mode"),ph=Symbol.for("react.profiler"),A0=Symbol.for("react.consumer"),Zi=Symbol.for("react.context"),lp=Symbol.for("react.forward_ref"),mh=Symbol.for("react.suspense"),vh=Symbol.for("react.suspense_list"),up=Symbol.for("react.memo"),Ta=Symbol.for("react.lazy"),gh=Symbol.for("react.activity"),GM=Symbol.for("react.memo_cache_sentinel"),wm=Symbol.iterator;function no(e){return e===null||typeof e!="object"?null:(e=wm&&e[wm]||e["@@iterator"],typeof e=="function"?e:null)}var VM=Symbol.for("react.client.reference");function _h(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===VM?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case cs:return"Fragment";case ph:return"Profiler";case b0:return"StrictMode";case mh:return"Suspense";case vh:return"SuspenseList";case gh:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case yo:return"Portal";case Zi:return e.displayName||"Context";case A0:return(e._context.displayName||"Context")+".Consumer";case lp:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case up:return t=e.displayName||null,t!==null?t:_h(e.type)||"Memo";case Ta:t=e._payload,e=e._init;try{return _h(e(t))}catch{}}return null}var Mo=Array.isArray,Le=y0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ut=BM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,vr={pending:!1,data:null,method:null,action:null},Sh=[],fs=-1;function Pi(e){return{current:e}}function rn(e){0>fs||(e.current=Sh[fs],Sh[fs]=null,fs--)}function xt(e,t){fs++,Sh[fs]=e.current,e.current=t}var Ui=Pi(null),Go=Pi(null),Ba=Pi(null),Iu=Pi(null);function Bu(e,t){switch(xt(Ba,t),xt(Go,e),xt(Ui,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Pv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Pv(t),e=YS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}rn(Ui),xt(Ui,e)}function Us(){rn(Ui),rn(Go),rn(Ba)}function yh(e){e.memoizedState!==null&&xt(Iu,e);var t=Ui.current,n=YS(t,e.type);t!==n&&(xt(Go,e),xt(Ui,n))}function Fu(e){Go.current===e&&(rn(Ui),rn(Go)),Iu.current===e&&(rn(Iu),Jo._currentValue=vr)}var qc,Dm;function or(e){if(qc===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);qc=t&&t[1]||"",Dm=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qc+e+Dm}var jc=!1;function Zc(e,t){if(!e||jc)return"";jc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(m){var c=m}Reflect.construct(e,[],d)}else{try{d.call()}catch(m){c=m}e.call(d.prototype)}}else{try{throw Error()}catch(m){c=m}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(m){if(m&&c&&typeof m.stack=="string")return[m.stack,c.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=i.DetermineComponentFrameRoot(),s=r[0],o=r[1];if(s&&o){var l=s.split(`
`),u=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===u.length)for(i=l.length-1,a=u.length-1;1<=i&&0<=a&&l[i]!==u[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==u[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==u[a]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=a);break}}}finally{jc=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?or(n):""}function XM(e,t){switch(e.tag){case 26:case 27:case 5:return or(e.type);case 16:return or("Lazy");case 13:return e.child!==t&&t!==null?or("Suspense Fallback"):or("Suspense");case 19:return or("SuspenseList");case 0:case 15:return Zc(e.type,!1);case 11:return Zc(e.type.render,!1);case 1:return Zc(e.type,!0);case 31:return or("Activity");default:return""}}function Um(e){try{var t="",n=null;do t+=XM(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Mh=Object.prototype.hasOwnProperty,cp=Zt.unstable_scheduleCallback,Kc=Zt.unstable_cancelCallback,kM=Zt.unstable_shouldYield,WM=Zt.unstable_requestPaint,Hn=Zt.unstable_now,YM=Zt.unstable_getCurrentPriorityLevel,R0=Zt.unstable_ImmediatePriority,C0=Zt.unstable_UserBlockingPriority,Hu=Zt.unstable_NormalPriority,qM=Zt.unstable_LowPriority,w0=Zt.unstable_IdlePriority,jM=Zt.log,ZM=Zt.unstable_setDisableYieldValue,rl=null,Gn=null;function Ua(e){if(typeof jM=="function"&&ZM(e),Gn&&typeof Gn.setStrictMode=="function")try{Gn.setStrictMode(rl,e)}catch{}}var Vn=Math.clz32?Math.clz32:JM,KM=Math.log,QM=Math.LN2;function JM(e){return e>>>=0,e===0?32:31-(KM(e)/QM|0)|0}var xl=256,El=262144,Tl=4194304;function lr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ac(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,r=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~r,i!==0?a=lr(i):(s&=o,s!==0?a=lr(s):n||(n=o&~e,n!==0&&(a=lr(n))))):(o=i&~r,o!==0?a=lr(o):s!==0?a=lr(s):n||(n=i&~e,n!==0&&(a=lr(n)))),a===0?0:t!==0&&t!==a&&!(t&r)&&(r=a&-a,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:a}function sl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function $M(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function D0(){var e=Tl;return Tl<<=1,!(Tl&62914560)&&(Tl=4194304),e}function Qc(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ol(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function e1(e,t,n,i,a,r){var s=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,u=e.hiddenUpdates;for(n=s&~n;0<n;){var h=31-Vn(n),d=1<<h;o[h]=0,l[h]=-1;var c=u[h];if(c!==null)for(u[h]=null,h=0;h<c.length;h++){var m=c[h];m!==null&&(m.lane&=-536870913)}n&=~d}i!==0&&U0(e,i,0),r!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=r&~(s&~t))}function U0(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Vn(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function N0(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Vn(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function L0(e,t){var n=t&-t;return n=n&42?1:fp(n),n&(e.suspendedLanes|t)?0:n}function fp(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function hp(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function O0(){var e=ut.p;return e!==0?e:(e=window.event,e===void 0?32:iy(e.type))}function Nm(e,t){var n=ut.p;try{return ut.p=e,t()}finally{ut.p=n}}var $a=Math.random().toString(36).slice(2),on="__reactFiber$"+$a,Dn="__reactProps$"+$a,qs="__reactContainer$"+$a,xh="__reactEvents$"+$a,t1="__reactListeners$"+$a,n1="__reactHandles$"+$a,Lm="__reactResources$"+$a,ll="__reactMarker$"+$a;function dp(e){delete e[on],delete e[Dn],delete e[xh],delete e[t1],delete e[n1]}function hs(e){var t=e[on];if(t)return t;for(var n=e.parentNode;n;){if(t=n[qs]||n[on]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Hv(e);e!==null;){if(n=e[on])return n;e=Hv(e)}return t}e=n,n=e.parentNode}return null}function js(e){if(e=e[on]||e[qs]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function xo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(J(33))}function xs(e){var t=e[Lm];return t||(t=e[Lm]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function nn(e){e[ll]=!0}var P0=new Set,z0={};function Dr(e,t){Ns(e,t),Ns(e+"Capture",t)}function Ns(e,t){for(z0[e]=t,e=0;e<t.length;e++)P0.add(t[e])}var i1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Om={},Pm={};function a1(e){return Mh.call(Pm,e)?!0:Mh.call(Om,e)?!1:i1.test(e)?Pm[e]=!0:(Om[e]=!0,!1)}function fu(e,t,n){if(a1(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function bl(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Ii(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}function Kn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function I0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function r1(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,r=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(s){n=""+s,r.call(this,s)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Eh(e){if(!e._valueTracker){var t=I0(e)?"checked":"value";e._valueTracker=r1(e,t,""+e[t])}}function B0(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=I0(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function Gu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var s1=/[\n"\\]/g;function ti(e){return e.replace(s1,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Th(e,t,n,i,a,r,s,o){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Kn(t)):e.value!==""+Kn(t)&&(e.value=""+Kn(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?bh(e,s,Kn(t)):n!=null?bh(e,s,Kn(n)):i!=null&&e.removeAttribute("value"),a==null&&r!=null&&(e.defaultChecked=!!r),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Kn(o):e.removeAttribute("name")}function F0(e,t,n,i,a,r,s,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Eh(e);return}n=n!=null?""+Kn(n):"",t=t!=null?""+Kn(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Eh(e)}function bh(e,t,n){t==="number"&&Gu(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Es(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+Kn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function H0(e,t,n){if(t!=null&&(t=""+Kn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Kn(n):""}function G0(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(J(92));if(Mo(i)){if(1<i.length)throw Error(J(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=Kn(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Eh(e)}function Ls(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var o1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zm(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||o1.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function V0(e,t,n){if(t!=null&&typeof t!="object")throw Error(J(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&zm(e,a,i)}else for(var r in t)t.hasOwnProperty(r)&&zm(e,r,t[r])}function pp(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var l1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),u1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function hu(e){return u1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ki(){}var Ah=null;function mp(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ds=null,Ts=null;function Im(e){var t=js(e);if(t&&(e=t.stateNode)){var n=e[Dn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Th(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ti(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[Dn]||null;if(!a)throw Error(J(90));Th(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&B0(i)}break e;case"textarea":H0(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Es(e,!!n.multiple,t,!1)}}}var Jc=!1;function X0(e,t,n){if(Jc)return e(t,n);Jc=!0;try{var i=e(t);return i}finally{if(Jc=!1,(ds!==null||Ts!==null)&&(Bc(),ds&&(t=ds,e=Ts,Ts=ds=null,Im(t),e)))for(t=0;t<e.length;t++)Im(e[t])}}function Vo(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Dn]||null;if(i===null)return null;n=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(J(231,t,typeof n));return n}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Rh=!1;if(aa)try{var io={};Object.defineProperty(io,"passive",{get:function(){Rh=!0}}),window.addEventListener("test",io,io),window.removeEventListener("test",io,io)}catch{Rh=!1}var Na=null,vp=null,du=null;function k0(){if(du)return du;var e,t=vp,n=t.length,i,a="value"in Na?Na.value:Na.textContent,r=a.length;for(e=0;e<n&&t[e]===a[e];e++);var s=n-e;for(i=1;i<=s&&t[n-i]===a[r-i];i++);return du=a.slice(e,1<i?1-i:void 0)}function pu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Al(){return!0}function Bm(){return!1}function Un(e){function t(n,i,a,r,s){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Al:Bm,this.isPropagationStopped=Bm,this}return At(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),t}var Ur={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rc=Un(Ur),ul=At({},Ur,{view:0,detail:0}),c1=Un(ul),$c,ef,ao,Cc=At({},ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ao&&(ao&&e.type==="mousemove"?($c=e.screenX-ao.screenX,ef=e.screenY-ao.screenY):ef=$c=0,ao=e),$c)},movementY:function(e){return"movementY"in e?e.movementY:ef}}),Fm=Un(Cc),f1=At({},Cc,{dataTransfer:0}),h1=Un(f1),d1=At({},ul,{relatedTarget:0}),tf=Un(d1),p1=At({},Ur,{animationName:0,elapsedTime:0,pseudoElement:0}),m1=Un(p1),v1=At({},Ur,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),g1=Un(v1),_1=At({},Ur,{data:0}),Hm=Un(_1),S1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},y1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},M1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function x1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=M1[e])?!!t[e]:!1}function gp(){return x1}var E1=At({},ul,{key:function(e){if(e.key){var t=S1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=pu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?y1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gp,charCode:function(e){return e.type==="keypress"?pu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?pu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),T1=Un(E1),b1=At({},Cc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gm=Un(b1),A1=At({},ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gp}),R1=Un(A1),C1=At({},Ur,{propertyName:0,elapsedTime:0,pseudoElement:0}),w1=Un(C1),D1=At({},Cc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),U1=Un(D1),N1=At({},Ur,{newState:0,oldState:0}),L1=Un(N1),O1=[9,13,27,32],_p=aa&&"CompositionEvent"in window,Co=null;aa&&"documentMode"in document&&(Co=document.documentMode);var P1=aa&&"TextEvent"in window&&!Co,W0=aa&&(!_p||Co&&8<Co&&11>=Co),Vm=" ",Xm=!1;function Y0(e,t){switch(e){case"keyup":return O1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function q0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ps=!1;function z1(e,t){switch(e){case"compositionend":return q0(t);case"keypress":return t.which!==32?null:(Xm=!0,Vm);case"textInput":return e=t.data,e===Vm&&Xm?null:e;default:return null}}function I1(e,t){if(ps)return e==="compositionend"||!_p&&Y0(e,t)?(e=k0(),du=vp=Na=null,ps=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return W0&&t.locale!=="ko"?null:t.data;default:return null}}var B1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function km(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!B1[e.type]:t==="textarea"}function j0(e,t,n,i){ds?Ts?Ts.push(i):Ts=[i]:ds=i,t=rc(t,"onChange"),0<t.length&&(n=new Rc("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var wo=null,Xo=null;function F1(e){XS(e,0)}function wc(e){var t=xo(e);if(B0(t))return e}function Wm(e,t){if(e==="change")return t}var Z0=!1;if(aa){var nf;if(aa){var af="oninput"in document;if(!af){var Ym=document.createElement("div");Ym.setAttribute("oninput","return;"),af=typeof Ym.oninput=="function"}nf=af}else nf=!1;Z0=nf&&(!document.documentMode||9<document.documentMode)}function qm(){wo&&(wo.detachEvent("onpropertychange",K0),Xo=wo=null)}function K0(e){if(e.propertyName==="value"&&wc(Xo)){var t=[];j0(t,Xo,e,mp(e)),X0(F1,t)}}function H1(e,t,n){e==="focusin"?(qm(),wo=t,Xo=n,wo.attachEvent("onpropertychange",K0)):e==="focusout"&&qm()}function G1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wc(Xo)}function V1(e,t){if(e==="click")return wc(t)}function X1(e,t){if(e==="input"||e==="change")return wc(t)}function k1(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var kn=typeof Object.is=="function"?Object.is:k1;function ko(e,t){if(kn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!Mh.call(t,a)||!kn(e[a],t[a]))return!1}return!0}function jm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zm(e,t){var n=jm(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=jm(n)}}function Q0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Q0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function J0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Gu(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gu(e.document)}return t}function Sp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var W1=aa&&"documentMode"in document&&11>=document.documentMode,ms=null,Ch=null,Do=null,wh=!1;function Km(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;wh||ms==null||ms!==Gu(i)||(i=ms,"selectionStart"in i&&Sp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Do&&ko(Do,i)||(Do=i,i=rc(Ch,"onSelect"),0<i.length&&(t=new Rc("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=ms)))}function nr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var vs={animationend:nr("Animation","AnimationEnd"),animationiteration:nr("Animation","AnimationIteration"),animationstart:nr("Animation","AnimationStart"),transitionrun:nr("Transition","TransitionRun"),transitionstart:nr("Transition","TransitionStart"),transitioncancel:nr("Transition","TransitionCancel"),transitionend:nr("Transition","TransitionEnd")},rf={},$0={};aa&&($0=document.createElement("div").style,"AnimationEvent"in window||(delete vs.animationend.animation,delete vs.animationiteration.animation,delete vs.animationstart.animation),"TransitionEvent"in window||delete vs.transitionend.transition);function Nr(e){if(rf[e])return rf[e];if(!vs[e])return e;var t=vs[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in $0)return rf[e]=t[n];return e}var e_=Nr("animationend"),t_=Nr("animationiteration"),n_=Nr("animationstart"),Y1=Nr("transitionrun"),q1=Nr("transitionstart"),j1=Nr("transitioncancel"),i_=Nr("transitionend"),a_=new Map,Dh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Dh.push("scrollEnd");function _i(e,t){a_.set(e,t),Dr(t,[e])}var Vu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Zn=[],gs=0,yp=0;function Dc(){for(var e=gs,t=yp=gs=0;t<e;){var n=Zn[t];Zn[t++]=null;var i=Zn[t];Zn[t++]=null;var a=Zn[t];Zn[t++]=null;var r=Zn[t];if(Zn[t++]=null,i!==null&&a!==null){var s=i.pending;s===null?a.next=a:(a.next=s.next,s.next=a),i.pending=a}r!==0&&r_(n,a,r)}}function Uc(e,t,n,i){Zn[gs++]=e,Zn[gs++]=t,Zn[gs++]=n,Zn[gs++]=i,yp|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Mp(e,t,n,i){return Uc(e,t,n,i),Xu(e)}function Lr(e,t){return Uc(e,null,null,t),Xu(e)}function r_(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,r=e.return;r!==null;)r.childLanes|=n,i=r.alternate,i!==null&&(i.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(a=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,a&&t!==null&&(a=31-Vn(n),e=r.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),r):null}function Xu(e){if(50<Fo)throw Fo=0,Qh=null,Error(J(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var _s={};function Z1(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function In(e,t,n,i){return new Z1(e,t,n,i)}function xp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function $i(e,t){var n=e.alternate;return n===null?(n=In(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function s_(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function mu(e,t,n,i,a,r){var s=0;if(i=e,typeof e=="function")xp(e)&&(s=1);else if(typeof e=="string")s=eE(e,n,Ui.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case gh:return e=In(31,n,t,a),e.elementType=gh,e.lanes=r,e;case cs:return gr(n.children,a,r,t);case b0:s=8,a|=24;break;case ph:return e=In(12,n,t,a|2),e.elementType=ph,e.lanes=r,e;case mh:return e=In(13,n,t,a),e.elementType=mh,e.lanes=r,e;case vh:return e=In(19,n,t,a),e.elementType=vh,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Zi:s=10;break e;case A0:s=9;break e;case lp:s=11;break e;case up:s=14;break e;case Ta:s=16,i=null;break e}s=29,n=Error(J(130,e===null?"null":typeof e,"")),i=null}return t=In(s,n,t,a),t.elementType=e,t.type=i,t.lanes=r,t}function gr(e,t,n,i){return e=In(7,e,i,t),e.lanes=n,e}function sf(e,t,n){return e=In(6,e,null,t),e.lanes=n,e}function o_(e){var t=In(18,null,null,0);return t.stateNode=e,t}function of(e,t,n){return t=In(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qm=new WeakMap;function ni(e,t){if(typeof e=="object"&&e!==null){var n=Qm.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Um(t)},Qm.set(e,t),t)}return{value:e,source:t,stack:Um(t)}}var Ss=[],ys=0,ku=null,Wo=0,Qn=[],Jn=0,ja=null,Ai=1,Ri="";function qi(e,t){Ss[ys++]=Wo,Ss[ys++]=ku,ku=e,Wo=t}function l_(e,t,n){Qn[Jn++]=Ai,Qn[Jn++]=Ri,Qn[Jn++]=ja,ja=e;var i=Ai;e=Ri;var a=32-Vn(i)-1;i&=~(1<<a),n+=1;var r=32-Vn(t)+a;if(30<r){var s=a-a%5;r=(i&(1<<s)-1).toString(32),i>>=s,a-=s,Ai=1<<32-Vn(t)+a|n<<a|i,Ri=r+e}else Ai=1<<r|n<<a|i,Ri=e}function Ep(e){e.return!==null&&(qi(e,1),l_(e,1,0))}function Tp(e){for(;e===ku;)ku=Ss[--ys],Ss[ys]=null,Wo=Ss[--ys],Ss[ys]=null;for(;e===ja;)ja=Qn[--Jn],Qn[Jn]=null,Ri=Qn[--Jn],Qn[Jn]=null,Ai=Qn[--Jn],Qn[Jn]=null}function u_(e,t){Qn[Jn++]=Ai,Qn[Jn++]=Ri,Qn[Jn++]=ja,Ai=t.id,Ri=t.overflow,ja=e}var ln=null,Tt=null,it=!1,Fa=null,ii=!1,Uh=Error(J(519));function Za(e){var t=Error(J(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yo(ni(t,e)),Uh}function Jm(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[on]=e,t[Dn]=i,n){case"dialog":Ke("cancel",t),Ke("close",t);break;case"iframe":case"object":case"embed":Ke("load",t);break;case"video":case"audio":for(n=0;n<Ko.length;n++)Ke(Ko[n],t);break;case"source":Ke("error",t);break;case"img":case"image":case"link":Ke("error",t),Ke("load",t);break;case"details":Ke("toggle",t);break;case"input":Ke("invalid",t),F0(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Ke("invalid",t);break;case"textarea":Ke("invalid",t),G0(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||WS(t.textContent,n)?(i.popover!=null&&(Ke("beforetoggle",t),Ke("toggle",t)),i.onScroll!=null&&Ke("scroll",t),i.onScrollEnd!=null&&Ke("scrollend",t),i.onClick!=null&&(t.onclick=Ki),t=!0):t=!1,t||Za(e,!0)}function $m(e){for(ln=e.return;ln;)switch(ln.tag){case 5:case 31:case 13:ii=!1;return;case 27:case 3:ii=!0;return;default:ln=ln.return}}function Fr(e){if(e!==ln)return!1;if(!it)return $m(e),it=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||nd(e.type,e.memoizedProps)),n=!n),n&&Tt&&Za(e),$m(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(J(317));Tt=Fv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(J(317));Tt=Fv(e)}else t===27?(t=Tt,er(e.type)?(e=sd,sd=null,Tt=e):Tt=t):Tt=ln?si(e.stateNode.nextSibling):null;return!0}function Mr(){Tt=ln=null,it=!1}function lf(){var e=Fa;return e!==null&&(An===null?An=e:An.push.apply(An,e),Fa=null),e}function Yo(e){Fa===null?Fa=[e]:Fa.push(e)}var Nh=Pi(null),Or=null,Qi=null;function Aa(e,t,n){xt(Nh,t._currentValue),t._currentValue=n}function ea(e){e._currentValue=Nh.current,rn(Nh)}function Lh(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Oh(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var r=a.dependencies;if(r!==null){var s=a.child;r=r.firstContext;e:for(;r!==null;){var o=r;r=a;for(var l=0;l<t.length;l++)if(o.context===t[l]){r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),Lh(r.return,n,e),i||(s=null);break e}r=o.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(J(341));s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),Lh(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Zs(e,t,n,i){e=null;for(var a=t,r=!1;a!==null;){if(!r){if(a.flags&524288)r=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(J(387));if(s=s.memoizedProps,s!==null){var o=a.type;kn(a.pendingProps.value,s.value)||(e!==null?e.push(o):e=[o])}}else if(a===Iu.current){if(s=a.alternate,s===null)throw Error(J(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Jo):e=[Jo])}a=a.return}e!==null&&Oh(t,e,n,i),t.flags|=262144}function Wu(e){for(e=e.firstContext;e!==null;){if(!kn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function xr(e){Or=e,Qi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function un(e){return c_(Or,e)}function Rl(e,t){return Or===null&&xr(e),c_(e,t)}function c_(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Qi===null){if(e===null)throw Error(J(308));Qi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Qi=Qi.next=t;return n}var K1=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Q1=Zt.unstable_scheduleCallback,J1=Zt.unstable_NormalPriority,Xt={$$typeof:Zi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bp(){return{controller:new K1,data:new Map,refCount:0}}function cl(e){e.refCount--,e.refCount===0&&Q1(J1,function(){e.controller.abort()})}var Uo=null,Ph=0,Os=0,bs=null;function $1(e,t){if(Uo===null){var n=Uo=[];Ph=0,Os=Kp(),bs={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Ph++,t.then(ev,ev),t}function ev(){if(--Ph===0&&Uo!==null){bs!==null&&(bs.status="fulfilled");var e=Uo;Uo=null,Os=0,bs=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ex(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var tv=Le.S;Le.S=function(e,t){TS=Hn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&$1(e,t),tv!==null&&tv(e,t)};var _r=Pi(null);function Ap(){var e=_r.current;return e!==null?e:yt.pooledCache}function vu(e,t){t===null?xt(_r,_r.current):xt(_r,t.pool)}function f_(){var e=Ap();return e===null?null:{parent:Xt._currentValue,pool:e}}var Ks=Error(J(460)),Rp=Error(J(474)),Nc=Error(J(542)),Yu={then:function(){}};function nv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function h_(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ki,Ki),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,av(e),e;default:if(typeof t.status=="string")t.then(Ki,Ki);else{if(e=yt,e!==null&&100<e.shellSuspendCounter)throw Error(J(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,av(e),e}throw Sr=t,Ks}}function ur(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Sr=n,Ks):n}}var Sr=null;function iv(){if(Sr===null)throw Error(J(459));var e=Sr;return Sr=null,e}function av(e){if(e===Ks||e===Nc)throw Error(J(483))}var As=null,qo=0;function Cl(e){var t=qo;return qo+=1,As===null&&(As=[]),h_(As,e,t)}function ro(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function wl(e,t){throw t.$$typeof===HM?Error(J(525)):(e=Object.prototype.toString.call(t),Error(J(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function d_(e){function t(f,p){if(e){var g=f.deletions;g===null?(f.deletions=[p],f.flags|=16):g.push(p)}}function n(f,p){if(!e)return null;for(;p!==null;)t(f,p),p=p.sibling;return null}function i(f){for(var p=new Map;f!==null;)f.key!==null?p.set(f.key,f):p.set(f.index,f),f=f.sibling;return p}function a(f,p){return f=$i(f,p),f.index=0,f.sibling=null,f}function r(f,p,g){return f.index=g,e?(g=f.alternate,g!==null?(g=g.index,g<p?(f.flags|=67108866,p):g):(f.flags|=67108866,p)):(f.flags|=1048576,p)}function s(f){return e&&f.alternate===null&&(f.flags|=67108866),f}function o(f,p,g,S){return p===null||p.tag!==6?(p=sf(g,f.mode,S),p.return=f,p):(p=a(p,g),p.return=f,p)}function l(f,p,g,S){var R=g.type;return R===cs?h(f,p,g.props.children,S,g.key):p!==null&&(p.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Ta&&ur(R)===p.type)?(p=a(p,g.props),ro(p,g),p.return=f,p):(p=mu(g.type,g.key,g.props,null,f.mode,S),ro(p,g),p.return=f,p)}function u(f,p,g,S){return p===null||p.tag!==4||p.stateNode.containerInfo!==g.containerInfo||p.stateNode.implementation!==g.implementation?(p=of(g,f.mode,S),p.return=f,p):(p=a(p,g.children||[]),p.return=f,p)}function h(f,p,g,S,R){return p===null||p.tag!==7?(p=gr(g,f.mode,S,R),p.return=f,p):(p=a(p,g),p.return=f,p)}function d(f,p,g){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=sf(""+p,f.mode,g),p.return=f,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ml:return g=mu(p.type,p.key,p.props,null,f.mode,g),ro(g,p),g.return=f,g;case yo:return p=of(p,f.mode,g),p.return=f,p;case Ta:return p=ur(p),d(f,p,g)}if(Mo(p)||no(p))return p=gr(p,f.mode,g,null),p.return=f,p;if(typeof p.then=="function")return d(f,Cl(p),g);if(p.$$typeof===Zi)return d(f,Rl(f,p),g);wl(f,p)}return null}function c(f,p,g,S){var R=p!==null?p.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return R!==null?null:o(f,p,""+g,S);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ml:return g.key===R?l(f,p,g,S):null;case yo:return g.key===R?u(f,p,g,S):null;case Ta:return g=ur(g),c(f,p,g,S)}if(Mo(g)||no(g))return R!==null?null:h(f,p,g,S,null);if(typeof g.then=="function")return c(f,p,Cl(g),S);if(g.$$typeof===Zi)return c(f,p,Rl(f,g),S);wl(f,g)}return null}function m(f,p,g,S,R){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return f=f.get(g)||null,o(p,f,""+S,R);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Ml:return f=f.get(S.key===null?g:S.key)||null,l(p,f,S,R);case yo:return f=f.get(S.key===null?g:S.key)||null,u(p,f,S,R);case Ta:return S=ur(S),m(f,p,g,S,R)}if(Mo(S)||no(S))return f=f.get(g)||null,h(p,f,S,R,null);if(typeof S.then=="function")return m(f,p,g,Cl(S),R);if(S.$$typeof===Zi)return m(f,p,g,Rl(p,S),R);wl(p,S)}return null}function y(f,p,g,S){for(var R=null,A=null,C=p,_=p=0,b=null;C!==null&&_<g.length;_++){C.index>_?(b=C,C=null):b=C.sibling;var z=c(f,C,g[_],S);if(z===null){C===null&&(C=b);break}e&&C&&z.alternate===null&&t(f,C),p=r(z,p,_),A===null?R=z:A.sibling=z,A=z,C=b}if(_===g.length)return n(f,C),it&&qi(f,_),R;if(C===null){for(;_<g.length;_++)C=d(f,g[_],S),C!==null&&(p=r(C,p,_),A===null?R=C:A.sibling=C,A=C);return it&&qi(f,_),R}for(C=i(C);_<g.length;_++)b=m(C,f,_,g[_],S),b!==null&&(e&&b.alternate!==null&&C.delete(b.key===null?_:b.key),p=r(b,p,_),A===null?R=b:A.sibling=b,A=b);return e&&C.forEach(function(w){return t(f,w)}),it&&qi(f,_),R}function M(f,p,g,S){if(g==null)throw Error(J(151));for(var R=null,A=null,C=p,_=p=0,b=null,z=g.next();C!==null&&!z.done;_++,z=g.next()){C.index>_?(b=C,C=null):b=C.sibling;var w=c(f,C,z.value,S);if(w===null){C===null&&(C=b);break}e&&C&&w.alternate===null&&t(f,C),p=r(w,p,_),A===null?R=w:A.sibling=w,A=w,C=b}if(z.done)return n(f,C),it&&qi(f,_),R;if(C===null){for(;!z.done;_++,z=g.next())z=d(f,z.value,S),z!==null&&(p=r(z,p,_),A===null?R=z:A.sibling=z,A=z);return it&&qi(f,_),R}for(C=i(C);!z.done;_++,z=g.next())z=m(C,f,_,z.value,S),z!==null&&(e&&z.alternate!==null&&C.delete(z.key===null?_:z.key),p=r(z,p,_),A===null?R=z:A.sibling=z,A=z);return e&&C.forEach(function(V){return t(f,V)}),it&&qi(f,_),R}function v(f,p,g,S){if(typeof g=="object"&&g!==null&&g.type===cs&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Ml:e:{for(var R=g.key;p!==null;){if(p.key===R){if(R=g.type,R===cs){if(p.tag===7){n(f,p.sibling),S=a(p,g.props.children),S.return=f,f=S;break e}}else if(p.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Ta&&ur(R)===p.type){n(f,p.sibling),S=a(p,g.props),ro(S,g),S.return=f,f=S;break e}n(f,p);break}else t(f,p);p=p.sibling}g.type===cs?(S=gr(g.props.children,f.mode,S,g.key),S.return=f,f=S):(S=mu(g.type,g.key,g.props,null,f.mode,S),ro(S,g),S.return=f,f=S)}return s(f);case yo:e:{for(R=g.key;p!==null;){if(p.key===R)if(p.tag===4&&p.stateNode.containerInfo===g.containerInfo&&p.stateNode.implementation===g.implementation){n(f,p.sibling),S=a(p,g.children||[]),S.return=f,f=S;break e}else{n(f,p);break}else t(f,p);p=p.sibling}S=of(g,f.mode,S),S.return=f,f=S}return s(f);case Ta:return g=ur(g),v(f,p,g,S)}if(Mo(g))return y(f,p,g,S);if(no(g)){if(R=no(g),typeof R!="function")throw Error(J(150));return g=R.call(g),M(f,p,g,S)}if(typeof g.then=="function")return v(f,p,Cl(g),S);if(g.$$typeof===Zi)return v(f,p,Rl(f,g),S);wl(f,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,p!==null&&p.tag===6?(n(f,p.sibling),S=a(p,g),S.return=f,f=S):(n(f,p),S=sf(g,f.mode,S),S.return=f,f=S),s(f)):n(f,p)}return function(f,p,g,S){try{qo=0;var R=v(f,p,g,S);return As=null,R}catch(C){if(C===Ks||C===Nc)throw C;var A=In(29,C,null,f.mode);return A.lanes=S,A.return=f,A}finally{}}}var Er=d_(!0),p_=d_(!1),ba=!1;function Cp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zh(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ha(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ga(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,lt&2){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=Xu(e),r_(e,null,n),t}return Uc(e,i,t,n),Xu(e)}function No(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,N0(e,n)}}function uf(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var s={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?a=r=s:r=r.next=s,n=n.next}while(n!==null);r===null?a=r=t:r=r.next=t}else a=r=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:r,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ih=!1;function Lo(){if(Ih){var e=bs;if(e!==null)throw e}}function Oo(e,t,n,i){Ih=!1;var a=e.updateQueue;ba=!1;var r=a.firstBaseUpdate,s=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,u=l.next;l.next=null,s===null?r=u:s.next=u,s=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==s&&(o===null?h.firstBaseUpdate=u:o.next=u,h.lastBaseUpdate=l))}if(r!==null){var d=a.baseState;s=0,h=u=l=null,o=r;do{var c=o.lane&-536870913,m=c!==o.lane;if(m?(Je&c)===c:(i&c)===c){c!==0&&c===Os&&(Ih=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var y=e,M=o;c=t;var v=n;switch(M.tag){case 1:if(y=M.payload,typeof y=="function"){d=y.call(v,d,c);break e}d=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=M.payload,c=typeof y=="function"?y.call(v,d,c):y,c==null)break e;d=At({},d,c);break e;case 2:ba=!0}}c=o.callback,c!==null&&(e.flags|=64,m&&(e.flags|=8192),m=a.callbacks,m===null?a.callbacks=[c]:m.push(c))}else m={lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(u=h=m,l=d):h=h.next=m,s|=c;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;m=o,o=m.next,m.next=null,a.lastBaseUpdate=m,a.shared.pending=null}}while(!0);h===null&&(l=d),a.baseState=l,a.firstBaseUpdate=u,a.lastBaseUpdate=h,r===null&&(a.shared.lanes=0),Qa|=s,e.lanes=s,e.memoizedState=d}}function m_(e,t){if(typeof e!="function")throw Error(J(191,e));e.call(t)}function v_(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)m_(n[e],t)}var Ps=Pi(null),qu=Pi(0);function rv(e,t){e=la,xt(qu,e),xt(Ps,t),la=e|t.baseLanes}function Bh(){xt(qu,la),xt(Ps,Ps.current)}function wp(){la=qu.current,rn(Ps),rn(qu)}var Wn=Pi(null),ri=null;function Ra(e){var t=e.alternate;xt(It,It.current&1),xt(Wn,e),ri===null&&(t===null||Ps.current!==null||t.memoizedState!==null)&&(ri=e)}function Fh(e){xt(It,It.current),xt(Wn,e),ri===null&&(ri=e)}function g_(e){e.tag===22?(xt(It,It.current),xt(Wn,e),ri===null&&(ri=e)):Ca()}function Ca(){xt(It,It.current),xt(Wn,Wn.current)}function zn(e){rn(Wn),ri===e&&(ri=null),rn(It)}var It=Pi(0);function ju(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ad(n)||rd(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ra=0,Ge=null,gt=null,Gt=null,Zu=!1,Rs=!1,Tr=!1,Ku=0,jo=0,Cs=null,tx=0;function Lt(){throw Error(J(321))}function Dp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!kn(e[n],t[n]))return!1;return!0}function Up(e,t,n,i,a,r){return ra=r,Ge=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Le.H=e===null||e.memoizedState===null?j_:Vp,Tr=!1,r=n(i,a),Tr=!1,Rs&&(r=S_(t,n,i,a)),__(e),r}function __(e){Le.H=Zo;var t=gt!==null&&gt.next!==null;if(ra=0,Gt=gt=Ge=null,Zu=!1,jo=0,Cs=null,t)throw Error(J(300));e===null||kt||(e=e.dependencies,e!==null&&Wu(e)&&(kt=!0))}function S_(e,t,n,i){Ge=e;var a=0;do{if(Rs&&(Cs=null),jo=0,Rs=!1,25<=a)throw Error(J(301));if(a+=1,Gt=gt=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}Le.H=Z_,r=t(n,i)}while(Rs);return r}function nx(){var e=Le.H,t=e.useState()[0];return t=typeof t.then=="function"?fl(t):t,e=e.useState()[0],(gt!==null?gt.memoizedState:null)!==e&&(Ge.flags|=1024),t}function Np(){var e=Ku!==0;return Ku=0,e}function Lp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Op(e){if(Zu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Zu=!1}ra=0,Gt=gt=Ge=null,Rs=!1,jo=Ku=0,Cs=null}function Sn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?Ge.memoizedState=Gt=e:Gt=Gt.next=e,Gt}function Bt(){if(gt===null){var e=Ge.alternate;e=e!==null?e.memoizedState:null}else e=gt.next;var t=Gt===null?Ge.memoizedState:Gt.next;if(t!==null)Gt=t,gt=e;else{if(e===null)throw Ge.alternate===null?Error(J(467)):Error(J(310));gt=e,e={memoizedState:gt.memoizedState,baseState:gt.baseState,baseQueue:gt.baseQueue,queue:gt.queue,next:null},Gt===null?Ge.memoizedState=Gt=e:Gt=Gt.next=e}return Gt}function Lc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fl(e){var t=jo;return jo+=1,Cs===null&&(Cs=[]),e=h_(Cs,e,t),t=Ge,(Gt===null?t.memoizedState:Gt.next)===null&&(t=t.alternate,Le.H=t===null||t.memoizedState===null?j_:Vp),e}function Oc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return fl(e);if(e.$$typeof===Zi)return un(e)}throw Error(J(438,String(e)))}function Pp(e){var t=null,n=Ge.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Ge.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Lc(),Ge.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=GM;return t.index++,n}function sa(e,t){return typeof t=="function"?t(e):t}function gu(e){var t=Bt();return zp(t,gt,e)}function zp(e,t,n){var i=e.queue;if(i===null)throw Error(J(311));i.lastRenderedReducer=n;var a=e.baseQueue,r=i.pending;if(r!==null){if(a!==null){var s=a.next;a.next=r.next,r.next=s}t.baseQueue=a=r,i.pending=null}if(r=e.baseState,a===null)e.memoizedState=r;else{t=a.next;var o=s=null,l=null,u=t,h=!1;do{var d=u.lane&-536870913;if(d!==u.lane?(Je&d)===d:(ra&d)===d){var c=u.revertLane;if(c===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),d===Os&&(h=!0);else if((ra&c)===c){u=u.next,c===Os&&(h=!0);continue}else d={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,s=r):l=l.next=d,Ge.lanes|=c,Qa|=c;d=u.action,Tr&&n(r,d),r=u.hasEagerState?u.eagerState:n(r,d)}else c={lane:d,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=c,s=r):l=l.next=c,Ge.lanes|=d,Qa|=d;u=u.next}while(u!==null&&u!==t);if(l===null?s=r:l.next=o,!kn(r,e.memoizedState)&&(kt=!0,h&&(n=bs,n!==null)))throw n;e.memoizedState=r,e.baseState=s,e.baseQueue=l,i.lastRenderedState=r}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function cf(e){var t=Bt(),n=t.queue;if(n===null)throw Error(J(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,r=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do r=e(r,s.action),s=s.next;while(s!==a);kn(r,t.memoizedState)||(kt=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,i]}function y_(e,t,n){var i=Ge,a=Bt(),r=it;if(r){if(n===void 0)throw Error(J(407));n=n()}else n=t();var s=!kn((gt||a).memoizedState,n);if(s&&(a.memoizedState=n,kt=!0),a=a.queue,Ip(E_.bind(null,i,a,e),[e]),a.getSnapshot!==t||s||Gt!==null&&Gt.memoizedState.tag&1){if(i.flags|=2048,zs(9,{destroy:void 0},x_.bind(null,i,a,n,t),null),yt===null)throw Error(J(349));r||ra&127||M_(i,t,n)}return n}function M_(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ge.updateQueue,t===null?(t=Lc(),Ge.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function x_(e,t,n,i){t.value=n,t.getSnapshot=i,T_(t)&&b_(e)}function E_(e,t,n){return n(function(){T_(t)&&b_(e)})}function T_(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!kn(e,n)}catch{return!0}}function b_(e){var t=Lr(e,2);t!==null&&Cn(t,e,2)}function Hh(e){var t=Sn();if(typeof e=="function"){var n=e;if(e=n(),Tr){Ua(!0);try{n()}finally{Ua(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:e},t}function A_(e,t,n,i){return e.baseState=n,zp(e,gt,typeof i=="function"?i:sa)}function ix(e,t,n,i,a){if(zc(e))throw Error(J(485));if(e=t.action,e!==null){var r={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};Le.T!==null?n(!0):r.isTransition=!1,i(r),n=t.pending,n===null?(r.next=t.pending=r,R_(t,r)):(r.next=n.next,t.pending=n.next=r)}}function R_(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var r=Le.T,s={};Le.T=s;try{var o=n(a,i),l=Le.S;l!==null&&l(s,o),sv(e,t,o)}catch(u){Gh(e,t,u)}finally{r!==null&&s.types!==null&&(r.types=s.types),Le.T=r}}else try{r=n(a,i),sv(e,t,r)}catch(u){Gh(e,t,u)}}function sv(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){ov(e,t,i)},function(i){return Gh(e,t,i)}):ov(e,t,n)}function ov(e,t,n){t.status="fulfilled",t.value=n,C_(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,R_(e,n)))}function Gh(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,C_(t),t=t.next;while(t!==i)}e.action=null}function C_(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function w_(e,t){return t}function lv(e,t){if(it){var n=yt.formState;if(n!==null){e:{var i=Ge;if(it){if(Tt){t:{for(var a=Tt,r=ii;a.nodeType!==8;){if(!r){a=null;break t}if(a=si(a.nextSibling),a===null){a=null;break t}}r=a.data,a=r==="F!"||r==="F"?a:null}if(a){Tt=si(a.nextSibling),i=a.data==="F!";break e}}Za(i)}i=!1}i&&(t=n[0])}}return n=Sn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:w_,lastRenderedState:t},n.queue=i,n=W_.bind(null,Ge,i),i.dispatch=n,i=Hh(!1),r=Gp.bind(null,Ge,!1,i.queue),i=Sn(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=ix.bind(null,Ge,a,r,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function uv(e){var t=Bt();return D_(t,gt,e)}function D_(e,t,n){if(t=zp(e,t,w_)[0],e=gu(sa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=fl(t)}catch(s){throw s===Ks?Nc:s}else i=t;t=Bt();var a=t.queue,r=a.dispatch;return n!==t.memoizedState&&(Ge.flags|=2048,zs(9,{destroy:void 0},ax.bind(null,a,n),null)),[i,r,e]}function ax(e,t){e.action=t}function cv(e){var t=Bt(),n=gt;if(n!==null)return D_(t,n,e);Bt(),t=t.memoizedState,n=Bt();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function zs(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Ge.updateQueue,t===null&&(t=Lc(),Ge.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function U_(){return Bt().memoizedState}function _u(e,t,n,i){var a=Sn();Ge.flags|=e,a.memoizedState=zs(1|t,{destroy:void 0},n,i===void 0?null:i)}function Pc(e,t,n,i){var a=Bt();i=i===void 0?null:i;var r=a.memoizedState.inst;gt!==null&&i!==null&&Dp(i,gt.memoizedState.deps)?a.memoizedState=zs(t,r,n,i):(Ge.flags|=e,a.memoizedState=zs(1|t,r,n,i))}function fv(e,t){_u(8390656,8,e,t)}function Ip(e,t){Pc(2048,8,e,t)}function rx(e){Ge.flags|=4;var t=Ge.updateQueue;if(t===null)t=Lc(),Ge.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function N_(e){var t=Bt().memoizedState;return rx({ref:t,nextImpl:e}),function(){if(lt&2)throw Error(J(440));return t.impl.apply(void 0,arguments)}}function L_(e,t){return Pc(4,2,e,t)}function O_(e,t){return Pc(4,4,e,t)}function P_(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function z_(e,t,n){n=n!=null?n.concat([e]):null,Pc(4,4,P_.bind(null,t,e),n)}function Bp(){}function I_(e,t){var n=Bt();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Dp(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function B_(e,t){var n=Bt();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Dp(t,i[1]))return i[0];if(i=e(),Tr){Ua(!0);try{e()}finally{Ua(!1)}}return n.memoizedState=[i,t],i}function Fp(e,t,n){return n===void 0||ra&1073741824&&!(Je&261930)?e.memoizedState=t:(e.memoizedState=n,e=AS(),Ge.lanes|=e,Qa|=e,n)}function F_(e,t,n,i){return kn(n,t)?n:Ps.current!==null?(e=Fp(e,n,i),kn(e,t)||(kt=!0),e):!(ra&42)||ra&1073741824&&!(Je&261930)?(kt=!0,e.memoizedState=n):(e=AS(),Ge.lanes|=e,Qa|=e,t)}function H_(e,t,n,i,a){var r=ut.p;ut.p=r!==0&&8>r?r:8;var s=Le.T,o={};Le.T=o,Gp(e,!1,t,n);try{var l=a(),u=Le.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=ex(l,i);Po(e,t,h,Xn(e))}else Po(e,t,i,Xn(e))}catch(d){Po(e,t,{then:function(){},status:"rejected",reason:d},Xn())}finally{ut.p=r,s!==null&&o.types!==null&&(s.types=o.types),Le.T=s}}function sx(){}function Vh(e,t,n,i){if(e.tag!==5)throw Error(J(476));var a=G_(e).queue;H_(e,a,t,vr,n===null?sx:function(){return V_(e),n(i)})}function G_(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:vr,baseState:vr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:vr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function V_(e){var t=G_(e);t.next===null&&(t=e.alternate.memoizedState),Po(e,t.next.queue,{},Xn())}function Hp(){return un(Jo)}function X_(){return Bt().memoizedState}function k_(){return Bt().memoizedState}function ox(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Xn();e=Ha(n);var i=Ga(t,e,n);i!==null&&(Cn(i,t,n),No(i,t,n)),t={cache:bp()},e.payload=t;return}t=t.return}}function lx(e,t,n){var i=Xn();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},zc(e)?Y_(t,n):(n=Mp(e,t,n,i),n!==null&&(Cn(n,e,i),q_(n,t,i)))}function W_(e,t,n){var i=Xn();Po(e,t,n,i)}function Po(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(zc(e))Y_(t,a);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var s=t.lastRenderedState,o=r(s,n);if(a.hasEagerState=!0,a.eagerState=o,kn(o,s))return Uc(e,t,a,0),yt===null&&Dc(),!1}catch{}finally{}if(n=Mp(e,t,a,i),n!==null)return Cn(n,e,i),q_(n,t,i),!0}return!1}function Gp(e,t,n,i){if(i={lane:2,revertLane:Kp(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},zc(e)){if(t)throw Error(J(479))}else t=Mp(e,n,i,2),t!==null&&Cn(t,e,2)}function zc(e){var t=e.alternate;return e===Ge||t!==null&&t===Ge}function Y_(e,t){Rs=Zu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function q_(e,t,n){if(n&4194048){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,N0(e,n)}}var Zo={readContext:un,use:Oc,useCallback:Lt,useContext:Lt,useEffect:Lt,useImperativeHandle:Lt,useLayoutEffect:Lt,useInsertionEffect:Lt,useMemo:Lt,useReducer:Lt,useRef:Lt,useState:Lt,useDebugValue:Lt,useDeferredValue:Lt,useTransition:Lt,useSyncExternalStore:Lt,useId:Lt,useHostTransitionStatus:Lt,useFormState:Lt,useActionState:Lt,useOptimistic:Lt,useMemoCache:Lt,useCacheRefresh:Lt};Zo.useEffectEvent=Lt;var j_={readContext:un,use:Oc,useCallback:function(e,t){return Sn().memoizedState=[e,t===void 0?null:t],e},useContext:un,useEffect:fv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,_u(4194308,4,P_.bind(null,t,e),n)},useLayoutEffect:function(e,t){return _u(4194308,4,e,t)},useInsertionEffect:function(e,t){_u(4,2,e,t)},useMemo:function(e,t){var n=Sn();t=t===void 0?null:t;var i=e();if(Tr){Ua(!0);try{e()}finally{Ua(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Sn();if(n!==void 0){var a=n(t);if(Tr){Ua(!0);try{n(t)}finally{Ua(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=lx.bind(null,Ge,e),[i.memoizedState,e]},useRef:function(e){var t=Sn();return e={current:e},t.memoizedState=e},useState:function(e){e=Hh(e);var t=e.queue,n=W_.bind(null,Ge,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Bp,useDeferredValue:function(e,t){var n=Sn();return Fp(n,e,t)},useTransition:function(){var e=Hh(!1);return e=H_.bind(null,Ge,e.queue,!0,!1),Sn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Ge,a=Sn();if(it){if(n===void 0)throw Error(J(407));n=n()}else{if(n=t(),yt===null)throw Error(J(349));Je&127||M_(i,t,n)}a.memoizedState=n;var r={value:n,getSnapshot:t};return a.queue=r,fv(E_.bind(null,i,r,e),[e]),i.flags|=2048,zs(9,{destroy:void 0},x_.bind(null,i,r,n,t),null),n},useId:function(){var e=Sn(),t=yt.identifierPrefix;if(it){var n=Ri,i=Ai;n=(i&~(1<<32-Vn(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Ku++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=tx++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Hp,useFormState:lv,useActionState:lv,useOptimistic:function(e){var t=Sn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Gp.bind(null,Ge,!0,n),n.dispatch=t,[e,t]},useMemoCache:Pp,useCacheRefresh:function(){return Sn().memoizedState=ox.bind(null,Ge)},useEffectEvent:function(e){var t=Sn(),n={impl:e};return t.memoizedState=n,function(){if(lt&2)throw Error(J(440));return n.impl.apply(void 0,arguments)}}},Vp={readContext:un,use:Oc,useCallback:I_,useContext:un,useEffect:Ip,useImperativeHandle:z_,useInsertionEffect:L_,useLayoutEffect:O_,useMemo:B_,useReducer:gu,useRef:U_,useState:function(){return gu(sa)},useDebugValue:Bp,useDeferredValue:function(e,t){var n=Bt();return F_(n,gt.memoizedState,e,t)},useTransition:function(){var e=gu(sa)[0],t=Bt().memoizedState;return[typeof e=="boolean"?e:fl(e),t]},useSyncExternalStore:y_,useId:X_,useHostTransitionStatus:Hp,useFormState:uv,useActionState:uv,useOptimistic:function(e,t){var n=Bt();return A_(n,gt,e,t)},useMemoCache:Pp,useCacheRefresh:k_};Vp.useEffectEvent=N_;var Z_={readContext:un,use:Oc,useCallback:I_,useContext:un,useEffect:Ip,useImperativeHandle:z_,useInsertionEffect:L_,useLayoutEffect:O_,useMemo:B_,useReducer:cf,useRef:U_,useState:function(){return cf(sa)},useDebugValue:Bp,useDeferredValue:function(e,t){var n=Bt();return gt===null?Fp(n,e,t):F_(n,gt.memoizedState,e,t)},useTransition:function(){var e=cf(sa)[0],t=Bt().memoizedState;return[typeof e=="boolean"?e:fl(e),t]},useSyncExternalStore:y_,useId:X_,useHostTransitionStatus:Hp,useFormState:cv,useActionState:cv,useOptimistic:function(e,t){var n=Bt();return gt!==null?A_(n,gt,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Pp,useCacheRefresh:k_};Z_.useEffectEvent=N_;function ff(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:At({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Xh={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Xn(),a=Ha(i);a.payload=t,n!=null&&(a.callback=n),t=Ga(e,a,i),t!==null&&(Cn(t,e,i),No(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Xn(),a=Ha(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Ga(e,a,i),t!==null&&(Cn(t,e,i),No(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xn(),i=Ha(n);i.tag=2,t!=null&&(i.callback=t),t=Ga(e,i,n),t!==null&&(Cn(t,e,n),No(t,e,n))}};function hv(e,t,n,i,a,r,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,r,s):t.prototype&&t.prototype.isPureReactComponent?!ko(n,i)||!ko(a,r):!0}function dv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Xh.enqueueReplaceState(t,t.state,null)}function br(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=At({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function K_(e){Vu(e)}function Q_(e){console.error(e)}function J_(e){Vu(e)}function Qu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function pv(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function kh(e,t,n){return n=Ha(n),n.tag=3,n.payload={element:null},n.callback=function(){Qu(e,t)},n}function $_(e){return e=Ha(e),e.tag=3,e}function eS(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var r=i.value;e.payload=function(){return a(r)},e.callback=function(){pv(t,n,i)}}var s=n.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){pv(t,n,i),typeof a!="function"&&(Va===null?Va=new Set([this]):Va.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function ux(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Zs(t,n,a,!0),n=Wn.current,n!==null){switch(n.tag){case 31:case 13:return ri===null?nc():n.alternate===null&&Ot===0&&(Ot=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Yu?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),xf(e,i,a)),!1;case 22:return n.flags|=65536,i===Yu?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),xf(e,i,a)),!1}throw Error(J(435,n.tag))}return xf(e,i,a),nc(),!1}if(it)return t=Wn.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==Uh&&(e=Error(J(422),{cause:i}),Yo(ni(e,n)))):(i!==Uh&&(t=Error(J(423),{cause:i}),Yo(ni(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=ni(i,n),a=kh(e.stateNode,i,a),uf(e,a),Ot!==4&&(Ot=2)),!1;var r=Error(J(520),{cause:i});if(r=ni(r,n),Bo===null?Bo=[r]:Bo.push(r),Ot!==4&&(Ot=2),t===null)return!0;i=ni(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=kh(n.stateNode,i,e),uf(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Va===null||!Va.has(r))))return n.flags|=65536,a&=-a,n.lanes|=a,a=$_(a),eS(a,e,n,i),uf(n,a),!1}n=n.return}while(n!==null);return!1}var Xp=Error(J(461)),kt=!1;function sn(e,t,n,i){t.child=e===null?p_(t,null,n,i):Er(t,e.child,n,i)}function mv(e,t,n,i,a){n=n.render;var r=t.ref;if("ref"in i){var s={};for(var o in i)o!=="ref"&&(s[o]=i[o])}else s=i;return xr(t),i=Up(e,t,n,s,r,a),o=Np(),e!==null&&!kt?(Lp(e,t,a),oa(e,t,a)):(it&&o&&Ep(t),t.flags|=1,sn(e,t,i,a),t.child)}function vv(e,t,n,i,a){if(e===null){var r=n.type;return typeof r=="function"&&!xp(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,tS(e,t,r,i,a)):(e=mu(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!kp(e,a)){var s=r.memoizedProps;if(n=n.compare,n=n!==null?n:ko,n(s,i)&&e.ref===t.ref)return oa(e,t,a)}return t.flags|=1,e=$i(r,i),e.ref=t.ref,e.return=t,t.child=e}function tS(e,t,n,i,a){if(e!==null){var r=e.memoizedProps;if(ko(r,i)&&e.ref===t.ref)if(kt=!1,t.pendingProps=i=r,kp(e,a))e.flags&131072&&(kt=!0);else return t.lanes=e.lanes,oa(e,t,a)}return Wh(e,t,n,i,a)}function nS(e,t,n,i){var a=i.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(t.flags&128){if(r=r!==null?r.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~r}else i=0,t.child=null;return gv(e,t,r,n,i)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&vu(t,r!==null?r.cachePool:null),r!==null?rv(t,r):Bh(),g_(t);else return i=t.lanes=536870912,gv(e,t,r!==null?r.baseLanes|n:n,n,i)}else r!==null?(vu(t,r.cachePool),rv(t,r),Ca(),t.memoizedState=null):(e!==null&&vu(t,null),Bh(),Ca());return sn(e,t,a,n),t.child}function Eo(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function gv(e,t,n,i,a){var r=Ap();return r=r===null?null:{parent:Xt._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&vu(t,null),Bh(),g_(t),e!==null&&Zs(e,t,i,!0),t.childLanes=a,null}function Su(e,t){return t=Ju({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function _v(e,t,n){return Er(t,e.child,null,n),e=Su(t,t.pendingProps),e.flags|=2,zn(t),t.memoizedState=null,e}function cx(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(it){if(i.mode==="hidden")return e=Su(t,i),t.lanes=536870912,Eo(null,e);if(Fh(t),(e=Tt)?(e=jS(e,ii),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ja!==null?{id:Ai,overflow:Ri}:null,retryLane:536870912,hydrationErrors:null},n=o_(e),n.return=t,t.child=n,ln=t,Tt=null)):e=null,e===null)throw Za(t);return t.lanes=536870912,null}return Su(t,i)}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(Fh(t),a)if(t.flags&256)t.flags&=-257,t=_v(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(J(558));else if(kt||Zs(e,t,n,!1),a=(n&e.childLanes)!==0,kt||a){if(i=yt,i!==null&&(s=L0(i,n),s!==0&&s!==r.retryLane))throw r.retryLane=s,Lr(e,s),Cn(i,e,s),Xp;nc(),t=_v(e,t,n)}else e=r.treeContext,Tt=si(s.nextSibling),ln=t,it=!0,Fa=null,ii=!1,e!==null&&u_(t,e),t=Su(t,i),t.flags|=4096;return t}return e=$i(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function yu(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(J(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Wh(e,t,n,i,a){return xr(t),n=Up(e,t,n,i,void 0,a),i=Np(),e!==null&&!kt?(Lp(e,t,a),oa(e,t,a)):(it&&i&&Ep(t),t.flags|=1,sn(e,t,n,a),t.child)}function Sv(e,t,n,i,a,r){return xr(t),t.updateQueue=null,n=S_(t,i,n,a),__(e),i=Np(),e!==null&&!kt?(Lp(e,t,r),oa(e,t,r)):(it&&i&&Ep(t),t.flags|=1,sn(e,t,n,r),t.child)}function yv(e,t,n,i,a){if(xr(t),t.stateNode===null){var r=_s,s=n.contextType;typeof s=="object"&&s!==null&&(r=un(s)),r=new n(i,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Xh,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=i,r.state=t.memoizedState,r.refs={},Cp(t),s=n.contextType,r.context=typeof s=="object"&&s!==null?un(s):_s,r.state=t.memoizedState,s=n.getDerivedStateFromProps,typeof s=="function"&&(ff(t,n,s,i),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&Xh.enqueueReplaceState(r,r.state,null),Oo(t,i,r,a),Lo(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){r=t.stateNode;var o=t.memoizedProps,l=br(n,o);r.props=l;var u=r.context,h=n.contextType;s=_s,typeof h=="object"&&h!==null&&(s=un(h));var d=n.getDerivedStateFromProps;h=typeof d=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||u!==s)&&dv(t,r,i,s),ba=!1;var c=t.memoizedState;r.state=c,Oo(t,i,r,a),Lo(),u=t.memoizedState,o||c!==u||ba?(typeof d=="function"&&(ff(t,n,d,i),u=t.memoizedState),(l=ba||hv(t,n,l,i,c,u,s))?(h||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=u),r.props=i,r.state=u,r.context=s,i=l):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{r=t.stateNode,zh(e,t),s=t.memoizedProps,h=br(n,s),r.props=h,d=t.pendingProps,c=r.context,u=n.contextType,l=_s,typeof u=="object"&&u!==null&&(l=un(u)),o=n.getDerivedStateFromProps,(u=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==d||c!==l)&&dv(t,r,i,l),ba=!1,c=t.memoizedState,r.state=c,Oo(t,i,r,a),Lo();var m=t.memoizedState;s!==d||c!==m||ba||e!==null&&e.dependencies!==null&&Wu(e.dependencies)?(typeof o=="function"&&(ff(t,n,o,i),m=t.memoizedState),(h=ba||hv(t,n,h,i,c,m,l)||e!==null&&e.dependencies!==null&&Wu(e.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,m,l),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,m,l)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&c===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&c===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=m),r.props=i,r.state=m,r.context=l,i=h):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&c===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&c===e.memoizedState||(t.flags|=1024),i=!1)}return r=i,yu(e,t),i=(t.flags&128)!==0,r||i?(r=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&i?(t.child=Er(t,e.child,null,a),t.child=Er(t,null,n,a)):sn(e,t,n,a),t.memoizedState=r.state,e=t.child):e=oa(e,t,a),e}function Mv(e,t,n,i){return Mr(),t.flags|=256,sn(e,t,n,i),t.child}var hf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function df(e){return{baseLanes:e,cachePool:f_()}}function pf(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Bn),e}function iS(e,t,n){var i=t.pendingProps,a=!1,r=(t.flags&128)!==0,s;if((s=r)||(s=e!==null&&e.memoizedState===null?!1:(It.current&2)!==0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(it){if(a?Ra(t):Ca(),(e=Tt)?(e=jS(e,ii),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ja!==null?{id:Ai,overflow:Ri}:null,retryLane:536870912,hydrationErrors:null},n=o_(e),n.return=t,t.child=n,ln=t,Tt=null)):e=null,e===null)throw Za(t);return rd(e)?t.lanes=32:t.lanes=536870912,null}var o=i.children;return i=i.fallback,a?(Ca(),a=t.mode,o=Ju({mode:"hidden",children:o},a),i=gr(i,a,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,i=t.child,i.memoizedState=df(n),i.childLanes=pf(e,s,n),t.memoizedState=hf,Eo(null,i)):(Ra(t),Yh(t,o))}var l=e.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(r)t.flags&256?(Ra(t),t.flags&=-257,t=mf(e,t,n)):t.memoizedState!==null?(Ca(),t.child=e.child,t.flags|=128,t=null):(Ca(),o=i.fallback,a=t.mode,i=Ju({mode:"visible",children:i.children},a),o=gr(o,a,n,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,Er(t,e.child,null,n),i=t.child,i.memoizedState=df(n),i.childLanes=pf(e,s,n),t.memoizedState=hf,t=Eo(null,i));else if(Ra(t),rd(o)){if(s=o.nextSibling&&o.nextSibling.dataset,s)var u=s.dgst;s=u,i=Error(J(419)),i.stack="",i.digest=s,Yo({value:i,source:null,stack:null}),t=mf(e,t,n)}else if(kt||Zs(e,t,n,!1),s=(n&e.childLanes)!==0,kt||s){if(s=yt,s!==null&&(i=L0(s,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,Lr(e,i),Cn(s,e,i),Xp;ad(o)||nc(),t=mf(e,t,n)}else ad(o)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Tt=si(o.nextSibling),ln=t,it=!0,Fa=null,ii=!1,e!==null&&u_(t,e),t=Yh(t,i.children),t.flags|=4096);return t}return a?(Ca(),o=i.fallback,a=t.mode,l=e.child,u=l.sibling,i=$i(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,u!==null?o=$i(u,o):(o=gr(o,a,n,null),o.flags|=2),o.return=t,i.return=t,i.sibling=o,t.child=i,Eo(null,i),i=t.child,o=e.child.memoizedState,o===null?o=df(n):(a=o.cachePool,a!==null?(l=Xt._currentValue,a=a.parent!==l?{parent:l,pool:l}:a):a=f_(),o={baseLanes:o.baseLanes|n,cachePool:a}),i.memoizedState=o,i.childLanes=pf(e,s,n),t.memoizedState=hf,Eo(e.child,i)):(Ra(t),n=e.child,e=n.sibling,n=$i(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Yh(e,t){return t=Ju({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ju(e,t){return e=In(22,e,null,t),e.lanes=0,e}function mf(e,t,n){return Er(t,e.child,null,n),e=Yh(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function xv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Lh(e.return,t,n)}function vf(e,t,n,i,a,r){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:r}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=a,s.treeForkCount=r)}function aS(e,t,n){var i=t.pendingProps,a=i.revealOrder,r=i.tail;i=i.children;var s=It.current,o=(s&2)!==0;if(o?(s=s&1|2,t.flags|=128):s&=1,xt(It,s),sn(e,t,i,n),i=it?Wo:0,!o&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&xv(e,n,t);else if(e.tag===19)xv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&ju(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),vf(t,!1,a,n,r,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&ju(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}vf(t,!0,n,null,r,i);break;case"together":vf(t,!1,null,null,void 0,i);break;default:t.memoizedState=null}return t.child}function oa(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Qa|=t.lanes,!(n&t.childLanes))if(e!==null){if(Zs(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(J(153));if(t.child!==null){for(e=t.child,n=$i(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=$i(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function kp(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&Wu(e)))}function fx(e,t,n){switch(t.tag){case 3:Bu(t,t.stateNode.containerInfo),Aa(t,Xt,e.memoizedState.cache),Mr();break;case 27:case 5:yh(t);break;case 4:Bu(t,t.stateNode.containerInfo);break;case 10:Aa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Fh(t),null;break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(Ra(t),t.flags|=128,null):n&t.child.childLanes?iS(e,t,n):(Ra(t),e=oa(e,t,n),e!==null?e.sibling:null);Ra(t);break;case 19:var a=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(Zs(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return aS(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),xt(It,It.current),i)break;return null;case 22:return t.lanes=0,nS(e,t,n,t.pendingProps);case 24:Aa(t,Xt,e.memoizedState.cache)}return oa(e,t,n)}function rS(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)kt=!0;else{if(!kp(e,n)&&!(t.flags&128))return kt=!1,fx(e,t,n);kt=!!(e.flags&131072)}else kt=!1,it&&t.flags&1048576&&l_(t,Wo,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=ur(t.elementType),t.type=e,typeof e=="function")xp(e)?(i=br(e,i),t.tag=1,t=yv(null,t,e,i,n)):(t.tag=0,t=Wh(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===lp){t.tag=11,t=mv(null,t,e,i,n);break e}else if(a===up){t.tag=14,t=vv(null,t,e,i,n);break e}}throw t=_h(e)||e,Error(J(306,t,""))}}return t;case 0:return Wh(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=br(i,t.pendingProps),yv(e,t,i,a,n);case 3:e:{if(Bu(t,t.stateNode.containerInfo),e===null)throw Error(J(387));i=t.pendingProps;var r=t.memoizedState;a=r.element,zh(e,t),Oo(t,i,null,n);var s=t.memoizedState;if(i=s.cache,Aa(t,Xt,i),i!==r.cache&&Oh(t,[Xt],n,!0),Lo(),i=s.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Mv(e,t,i,n);break e}else if(i!==a){a=ni(Error(J(424)),t),Yo(a),t=Mv(e,t,i,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Tt=si(e.firstChild),ln=t,it=!0,Fa=null,ii=!0,n=p_(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Mr(),i===a){t=oa(e,t,n);break e}sn(e,t,i,n)}t=t.child}return t;case 26:return yu(e,t),e===null?(n=Vv(t.type,null,t.pendingProps,null))?t.memoizedState=n:it||(n=t.type,e=t.pendingProps,i=sc(Ba.current).createElement(n),i[on]=t,i[Dn]=e,fn(i,n,e),nn(i),t.stateNode=i):t.memoizedState=Vv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return yh(t),e===null&&it&&(i=t.stateNode=ZS(t.type,t.pendingProps,Ba.current),ln=t,ii=!0,a=Tt,er(t.type)?(sd=a,Tt=si(i.firstChild)):Tt=a),sn(e,t,t.pendingProps.children,n),yu(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&it&&((a=i=Tt)&&(i=Gx(i,t.type,t.pendingProps,ii),i!==null?(t.stateNode=i,ln=t,Tt=si(i.firstChild),ii=!1,a=!0):a=!1),a||Za(t)),yh(t),a=t.type,r=t.pendingProps,s=e!==null?e.memoizedProps:null,i=r.children,nd(a,r)?i=null:s!==null&&nd(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Up(e,t,nx,null,null,n),Jo._currentValue=a),yu(e,t),sn(e,t,i,n),t.child;case 6:return e===null&&it&&((e=n=Tt)&&(n=Vx(n,t.pendingProps,ii),n!==null?(t.stateNode=n,ln=t,Tt=null,e=!0):e=!1),e||Za(t)),null;case 13:return iS(e,t,n);case 4:return Bu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Er(t,null,i,n):sn(e,t,i,n),t.child;case 11:return mv(e,t,t.type,t.pendingProps,n);case 7:return sn(e,t,t.pendingProps,n),t.child;case 8:return sn(e,t,t.pendingProps.children,n),t.child;case 12:return sn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Aa(t,t.type,i.value),sn(e,t,i.children,n),t.child;case 9:return a=t.type._context,i=t.pendingProps.children,xr(t),a=un(a),i=i(a),t.flags|=1,sn(e,t,i,n),t.child;case 14:return vv(e,t,t.type,t.pendingProps,n);case 15:return tS(e,t,t.type,t.pendingProps,n);case 19:return aS(e,t,n);case 31:return cx(e,t,n);case 22:return nS(e,t,n,t.pendingProps);case 24:return xr(t),i=un(Xt),e===null?(a=Ap(),a===null&&(a=yt,r=bp(),a.pooledCache=r,r.refCount++,r!==null&&(a.pooledCacheLanes|=n),a=r),t.memoizedState={parent:i,cache:a},Cp(t),Aa(t,Xt,a)):(e.lanes&n&&(zh(e,t),Oo(t,null,null,n),Lo()),a=e.memoizedState,r=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Aa(t,Xt,i)):(i=r.cache,Aa(t,Xt,i),i!==a.cache&&Oh(t,[Xt],n,!0))),sn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(J(156,t.tag))}function Bi(e){e.flags|=4}function gf(e,t,n,i,a){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(wS())e.flags|=8192;else throw Sr=Yu,Rp}else e.flags&=-16777217}function Ev(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!JS(t))if(wS())e.flags|=8192;else throw Sr=Yu,Rp}function Dl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?D0():536870912,e.lanes|=t,Is|=t)}function so(e,t){if(!it)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Et(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function hx(e,t,n){var i=t.pendingProps;switch(Tp(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Et(t),null;case 1:return Et(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ea(Xt),Us(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Fr(t)?Bi(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,lf())),Et(t),null;case 26:var a=t.type,r=t.memoizedState;return e===null?(Bi(t),r!==null?(Et(t),Ev(t,r)):(Et(t),gf(t,a,null,i,n))):r?r!==e.memoizedState?(Bi(t),Et(t),Ev(t,r)):(Et(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Bi(t),Et(t),gf(t,a,e,i,n)),null;case 27:if(Fu(t),n=Ba.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Bi(t);else{if(!i){if(t.stateNode===null)throw Error(J(166));return Et(t),null}e=Ui.current,Fr(t)?Jm(t):(e=ZS(a,i,n),t.stateNode=e,Bi(t))}return Et(t),null;case 5:if(Fu(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Bi(t);else{if(!i){if(t.stateNode===null)throw Error(J(166));return Et(t),null}if(r=Ui.current,Fr(t))Jm(t);else{var s=sc(Ba.current);switch(r){case 1:r=s.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:r=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":r=s.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":r=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":r=s.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?r.multiple=!0:i.size&&(r.size=i.size);break;default:r=typeof i.is=="string"?s.createElement(a,{is:i.is}):s.createElement(a)}}r[on]=t,r[Dn]=i;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)r.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=r;e:switch(fn(r,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Bi(t)}}return Et(t),gf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Bi(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(J(166));if(e=Ba.current,Fr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=ln,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[on]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||WS(e.nodeValue,n)),e||Za(t,!0)}else e=sc(e).createTextNode(i),e[on]=t,t.stateNode=e}return Et(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Fr(t),n!==null){if(e===null){if(!i)throw Error(J(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(J(557));e[on]=t}else Mr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Et(t),e=!1}else n=lf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(zn(t),t):(zn(t),null);if(t.flags&128)throw Error(J(558))}return Et(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Fr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(J(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(J(317));a[on]=t}else Mr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Et(t),a=!1}else a=lf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(zn(t),t):(zn(t),null)}return zn(t),t.flags&128?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Dl(t,t.updateQueue),Et(t),null);case 4:return Us(),e===null&&Qp(t.stateNode.containerInfo),Et(t),null;case 10:return ea(t.type),Et(t),null;case 19:if(rn(It),i=t.memoizedState,i===null)return Et(t),null;if(a=(t.flags&128)!==0,r=i.rendering,r===null)if(a)so(i,!1);else{if(Ot!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(r=ju(e),r!==null){for(t.flags|=128,so(i,!1),e=r.updateQueue,t.updateQueue=e,Dl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)s_(n,e),n=n.sibling;return xt(It,It.current&1|2),it&&qi(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&Hn()>ec&&(t.flags|=128,a=!0,so(i,!1),t.lanes=4194304)}else{if(!a)if(e=ju(r),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Dl(t,e),so(i,!0),i.tail===null&&i.tailMode==="hidden"&&!r.alternate&&!it)return Et(t),null}else 2*Hn()-i.renderingStartTime>ec&&n!==536870912&&(t.flags|=128,a=!0,so(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Hn(),e.sibling=null,n=It.current,xt(It,a?n&1|2:n&1),it&&qi(t,i.treeForkCount),e):(Et(t),null);case 22:case 23:return zn(t),wp(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?n&536870912&&!(t.flags&128)&&(Et(t),t.subtreeFlags&6&&(t.flags|=8192)):Et(t),n=t.updateQueue,n!==null&&Dl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&rn(_r),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ea(Xt),Et(t),null;case 25:return null;case 30:return null}throw Error(J(156,t.tag))}function dx(e,t){switch(Tp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ea(Xt),Us(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Fu(t),null;case 31:if(t.memoizedState!==null){if(zn(t),t.alternate===null)throw Error(J(340));Mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(zn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(J(340));Mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return rn(It),null;case 4:return Us(),null;case 10:return ea(t.type),null;case 22:case 23:return zn(t),wp(),e!==null&&rn(_r),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ea(Xt),null;case 25:return null;default:return null}}function sS(e,t){switch(Tp(t),t.tag){case 3:ea(Xt),Us();break;case 26:case 27:case 5:Fu(t);break;case 4:Us();break;case 31:t.memoizedState!==null&&zn(t);break;case 13:zn(t);break;case 19:rn(It);break;case 10:ea(t.type);break;case 22:case 23:zn(t),wp(),e!==null&&rn(_r);break;case 24:ea(Xt)}}function hl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var r=n.create,s=n.inst;i=r(),s.destroy=i}n=n.next}while(n!==a)}}catch(o){ht(t,t.return,o)}}function Ka(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var r=a.next;i=r;do{if((i.tag&e)===e){var s=i.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,a=t;var l=n,u=o;try{u()}catch(h){ht(a,l,h)}}}i=i.next}while(i!==r)}}catch(h){ht(t,t.return,h)}}function oS(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{v_(t,n)}catch(i){ht(e,e.return,i)}}}function lS(e,t,n){n.props=br(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){ht(e,t,i)}}function zo(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(a){ht(e,t,a)}}function Ci(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){ht(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){ht(e,t,a)}else n.current=null}function uS(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){ht(e,e.return,a)}}function _f(e,t,n){try{var i=e.stateNode;Px(i,e.type,n,t),i[Dn]=t}catch(a){ht(e,e.return,a)}}function cS(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&er(e.type)||e.tag===4}function Sf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||cS(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&er(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qh(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ki));else if(i!==4&&(i===27&&er(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(qh(e,t,n),e=e.sibling;e!==null;)qh(e,t,n),e=e.sibling}function $u(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&er(e.type)&&(n=e.stateNode),e=e.child,e!==null))for($u(e,t,n),e=e.sibling;e!==null;)$u(e,t,n),e=e.sibling}function fS(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);fn(t,i,n),t[on]=e,t[Dn]=n}catch(r){ht(e,e.return,r)}}var ji=!1,Vt=!1,yf=!1,Tv=typeof WeakSet=="function"?WeakSet:Set,tn=null;function px(e,t){if(e=e.containerInfo,ed=cc,e=J0(e),Sp(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var s=0,o=-1,l=-1,u=0,h=0,d=e,c=null;t:for(;;){for(var m;d!==n||a!==0&&d.nodeType!==3||(o=s+a),d!==r||i!==0&&d.nodeType!==3||(l=s+i),d.nodeType===3&&(s+=d.nodeValue.length),(m=d.firstChild)!==null;)c=d,d=m;for(;;){if(d===e)break t;if(c===n&&++u===a&&(o=s),c===r&&++h===i&&(l=s),(m=d.nextSibling)!==null)break;d=c,c=d.parentNode}d=m}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(td={focusedElem:e,selectionRange:n},cc=!1,tn=t;tn!==null;)if(t=tn,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,tn=e;else for(;tn!==null;){switch(t=tn,r=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&r!==null){e=void 0,n=t,a=r.memoizedProps,r=r.memoizedState,i=n.stateNode;try{var y=br(n.type,a);e=i.getSnapshotBeforeUpdate(y,r),i.__reactInternalSnapshotBeforeUpdate=e}catch(M){ht(n,n.return,M)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)id(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":id(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(J(163))}if(e=t.sibling,e!==null){e.return=t.return,tn=e;break}tn=t.return}}function hS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Hi(e,n),i&4&&hl(5,n);break;case 1:if(Hi(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(s){ht(n,n.return,s)}else{var a=br(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){ht(n,n.return,s)}}i&64&&oS(n),i&512&&zo(n,n.return);break;case 3:if(Hi(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{v_(e,t)}catch(s){ht(n,n.return,s)}}break;case 27:t===null&&i&4&&fS(n);case 26:case 5:Hi(e,n),t===null&&i&4&&uS(n),i&512&&zo(n,n.return);break;case 12:Hi(e,n);break;case 31:Hi(e,n),i&4&&mS(e,n);break;case 13:Hi(e,n),i&4&&vS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ex.bind(null,n),Xx(e,n))));break;case 22:if(i=n.memoizedState!==null||ji,!i){t=t!==null&&t.memoizedState!==null||Vt,a=ji;var r=Vt;ji=i,(Vt=t)&&!r?Yi(e,n,(n.subtreeFlags&8772)!==0):Hi(e,n),ji=a,Vt=r}break;case 30:break;default:Hi(e,n)}}function dS(e){var t=e.alternate;t!==null&&(e.alternate=null,dS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&dp(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Rt=null,bn=!1;function Fi(e,t,n){for(n=n.child;n!==null;)pS(e,t,n),n=n.sibling}function pS(e,t,n){if(Gn&&typeof Gn.onCommitFiberUnmount=="function")try{Gn.onCommitFiberUnmount(rl,n)}catch{}switch(n.tag){case 26:Vt||Ci(n,t),Fi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Vt||Ci(n,t);var i=Rt,a=bn;er(n.type)&&(Rt=n.stateNode,bn=!1),Fi(e,t,n),Ho(n.stateNode),Rt=i,bn=a;break;case 5:Vt||Ci(n,t);case 6:if(i=Rt,a=bn,Rt=null,Fi(e,t,n),Rt=i,bn=a,Rt!==null)if(bn)try{(Rt.nodeType===9?Rt.body:Rt.nodeName==="HTML"?Rt.ownerDocument.body:Rt).removeChild(n.stateNode)}catch(r){ht(n,t,r)}else try{Rt.removeChild(n.stateNode)}catch(r){ht(n,t,r)}break;case 18:Rt!==null&&(bn?(e=Rt,Iv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Gs(e)):Iv(Rt,n.stateNode));break;case 4:i=Rt,a=bn,Rt=n.stateNode.containerInfo,bn=!0,Fi(e,t,n),Rt=i,bn=a;break;case 0:case 11:case 14:case 15:Ka(2,n,t),Vt||Ka(4,n,t),Fi(e,t,n);break;case 1:Vt||(Ci(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&lS(n,t,i)),Fi(e,t,n);break;case 21:Fi(e,t,n);break;case 22:Vt=(i=Vt)||n.memoizedState!==null,Fi(e,t,n),Vt=i;break;default:Fi(e,t,n)}}function mS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Gs(e)}catch(n){ht(t,t.return,n)}}}function vS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Gs(e)}catch(n){ht(t,t.return,n)}}function mx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Tv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Tv),t;default:throw Error(J(435,e.tag))}}function Ul(e,t){var n=mx(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=Tx.bind(null,e,i);i.then(a,a)}})}function En(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],r=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 27:if(er(o.type)){Rt=o.stateNode,bn=!1;break e}break;case 5:Rt=o.stateNode,bn=!1;break e;case 3:case 4:Rt=o.stateNode.containerInfo,bn=!0;break e}o=o.return}if(Rt===null)throw Error(J(160));pS(r,s,a),Rt=null,bn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)gS(t,e),t=t.sibling}var vi=null;function gS(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:En(t,e),Tn(e),i&4&&(Ka(3,e,e.return),hl(3,e),Ka(5,e,e.return));break;case 1:En(t,e),Tn(e),i&512&&(Vt||n===null||Ci(n,n.return)),i&64&&ji&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=vi;if(En(t,e),Tn(e),i&512&&(Vt||n===null||Ci(n,n.return)),i&4){var r=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){e:{i=e.type,n=e.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":r=a.getElementsByTagName("title")[0],(!r||r[ll]||r[on]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=a.createElement(i),a.head.insertBefore(r,a.querySelector("head > title"))),fn(r,i,n),r[on]=e,nn(r),i=r;break e;case"link":var s=kv("link","href",a).get(i+(n.href||""));if(s){for(var o=0;o<s.length;o++)if(r=s[o],r.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&r.getAttribute("rel")===(n.rel==null?null:n.rel)&&r.getAttribute("title")===(n.title==null?null:n.title)&&r.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(o,1);break t}}r=a.createElement(i),fn(r,i,n),a.head.appendChild(r);break;case"meta":if(s=kv("meta","content",a).get(i+(n.content||""))){for(o=0;o<s.length;o++)if(r=s[o],r.getAttribute("content")===(n.content==null?null:""+n.content)&&r.getAttribute("name")===(n.name==null?null:n.name)&&r.getAttribute("property")===(n.property==null?null:n.property)&&r.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(o,1);break t}}r=a.createElement(i),fn(r,i,n),a.head.appendChild(r);break;default:throw Error(J(468,i))}r[on]=e,nn(r),i=r}e.stateNode=i}else Wv(a,e.type,e.stateNode);else e.stateNode=Xv(a,i,e.memoizedProps);else r!==i?(r===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):r.count--,i===null?Wv(a,e.type,e.stateNode):Xv(a,i,e.memoizedProps)):i===null&&e.stateNode!==null&&_f(e,e.memoizedProps,n.memoizedProps)}break;case 27:En(t,e),Tn(e),i&512&&(Vt||n===null||Ci(n,n.return)),n!==null&&i&4&&_f(e,e.memoizedProps,n.memoizedProps);break;case 5:if(En(t,e),Tn(e),i&512&&(Vt||n===null||Ci(n,n.return)),e.flags&32){a=e.stateNode;try{Ls(a,"")}catch(y){ht(e,e.return,y)}}i&4&&e.stateNode!=null&&(a=e.memoizedProps,_f(e,a,n!==null?n.memoizedProps:a)),i&1024&&(yf=!0);break;case 6:if(En(t,e),Tn(e),i&4){if(e.stateNode===null)throw Error(J(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(y){ht(e,e.return,y)}}break;case 3:if(Eu=null,a=vi,vi=oc(t.containerInfo),En(t,e),vi=a,Tn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Gs(t.containerInfo)}catch(y){ht(e,e.return,y)}yf&&(yf=!1,_S(e));break;case 4:i=vi,vi=oc(e.stateNode.containerInfo),En(t,e),Tn(e),vi=i;break;case 12:En(t,e),Tn(e);break;case 31:En(t,e),Tn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Ul(e,i)));break;case 13:En(t,e),Tn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Ic=Hn()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Ul(e,i)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=ji,h=Vt;if(ji=u||a,Vt=h||l,En(t,e),Vt=h,ji=u,Tn(e),i&8192)e:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||ji||Vt||cr(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(r=l.stateNode,a)s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,c=d!=null&&d.hasOwnProperty("display")?d.display:null;o.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(y){ht(l,l.return,y)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?"":l.memoizedProps}catch(y){ht(l,l.return,y)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?Bv(m,!0):Bv(l.stateNode,!1)}catch(y){ht(l,l.return,y)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Ul(e,n))));break;case 19:En(t,e),Tn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Ul(e,i)));break;case 30:break;case 21:break;default:En(t,e),Tn(e)}}function Tn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(cS(i)){n=i;break}i=i.return}if(n==null)throw Error(J(160));switch(n.tag){case 27:var a=n.stateNode,r=Sf(e);$u(e,r,a);break;case 5:var s=n.stateNode;n.flags&32&&(Ls(s,""),n.flags&=-33);var o=Sf(e);$u(e,o,s);break;case 3:case 4:var l=n.stateNode.containerInfo,u=Sf(e);qh(e,u,l);break;default:throw Error(J(161))}}catch(h){ht(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function _S(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;_S(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Hi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hS(e,t.alternate,t),t=t.sibling}function cr(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Ka(4,t,t.return),cr(t);break;case 1:Ci(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&lS(t,t.return,n),cr(t);break;case 27:Ho(t.stateNode);case 26:case 5:Ci(t,t.return),cr(t);break;case 22:t.memoizedState===null&&cr(t);break;case 30:cr(t);break;default:cr(t)}e=e.sibling}}function Yi(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,a=e,r=t,s=r.flags;switch(r.tag){case 0:case 11:case 15:Yi(a,r,n),hl(4,r);break;case 1:if(Yi(a,r,n),i=r,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(u){ht(i,i.return,u)}if(i=r,a=i.updateQueue,a!==null){var o=i.stateNode;try{var l=a.shared.hiddenCallbacks;if(l!==null)for(a.shared.hiddenCallbacks=null,a=0;a<l.length;a++)m_(l[a],o)}catch(u){ht(i,i.return,u)}}n&&s&64&&oS(r),zo(r,r.return);break;case 27:fS(r);case 26:case 5:Yi(a,r,n),n&&i===null&&s&4&&uS(r),zo(r,r.return);break;case 12:Yi(a,r,n);break;case 31:Yi(a,r,n),n&&s&4&&mS(a,r);break;case 13:Yi(a,r,n),n&&s&4&&vS(a,r);break;case 22:r.memoizedState===null&&Yi(a,r,n),zo(r,r.return);break;case 30:break;default:Yi(a,r,n)}t=t.sibling}}function Wp(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&cl(n))}function Yp(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&cl(e))}function fi(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)SS(e,t,n,i),t=t.sibling}function SS(e,t,n,i){var a=t.flags;switch(t.tag){case 0:case 11:case 15:fi(e,t,n,i),a&2048&&hl(9,t);break;case 1:fi(e,t,n,i);break;case 3:fi(e,t,n,i),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&cl(e)));break;case 12:if(a&2048){fi(e,t,n,i),e=t.stateNode;try{var r=t.memoizedProps,s=r.id,o=r.onPostCommit;typeof o=="function"&&o(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){ht(t,t.return,l)}}else fi(e,t,n,i);break;case 31:fi(e,t,n,i);break;case 13:fi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,s=t.alternate,t.memoizedState!==null?r._visibility&2?fi(e,t,n,i):Io(e,t):r._visibility&2?fi(e,t,n,i):(r._visibility|=2,ss(e,t,n,i,(t.subtreeFlags&10256)!==0||!1)),a&2048&&Wp(s,t);break;case 24:fi(e,t,n,i),a&2048&&Yp(t.alternate,t);break;default:fi(e,t,n,i)}}function ss(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,s=t,o=n,l=i,u=s.flags;switch(s.tag){case 0:case 11:case 15:ss(r,s,o,l,a),hl(8,s);break;case 23:break;case 22:var h=s.stateNode;s.memoizedState!==null?h._visibility&2?ss(r,s,o,l,a):Io(r,s):(h._visibility|=2,ss(r,s,o,l,a)),a&&u&2048&&Wp(s.alternate,s);break;case 24:ss(r,s,o,l,a),a&&u&2048&&Yp(s.alternate,s);break;default:ss(r,s,o,l,a)}t=t.sibling}}function Io(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:Io(n,i),a&2048&&Wp(i.alternate,i);break;case 24:Io(n,i),a&2048&&Yp(i.alternate,i);break;default:Io(n,i)}t=t.sibling}}var To=8192;function Hr(e,t,n){if(e.subtreeFlags&To)for(e=e.child;e!==null;)yS(e,t,n),e=e.sibling}function yS(e,t,n){switch(e.tag){case 26:Hr(e,t,n),e.flags&To&&e.memoizedState!==null&&tE(n,vi,e.memoizedState,e.memoizedProps);break;case 5:Hr(e,t,n);break;case 3:case 4:var i=vi;vi=oc(e.stateNode.containerInfo),Hr(e,t,n),vi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=To,To=16777216,Hr(e,t,n),To=i):Hr(e,t,n));break;default:Hr(e,t,n)}}function MS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function oo(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];tn=i,ES(i,e)}MS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xS(e),e=e.sibling}function xS(e){switch(e.tag){case 0:case 11:case 15:oo(e),e.flags&2048&&Ka(9,e,e.return);break;case 3:oo(e);break;case 12:oo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Mu(e)):oo(e);break;default:oo(e)}}function Mu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];tn=i,ES(i,e)}MS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ka(8,t,t.return),Mu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Mu(t));break;default:Mu(t)}e=e.sibling}}function ES(e,t){for(;tn!==null;){var n=tn;switch(n.tag){case 0:case 11:case 15:Ka(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:cl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,tn=i;else e:for(n=e;tn!==null;){i=tn;var a=i.sibling,r=i.return;if(dS(i),i===n){tn=null;break e}if(a!==null){a.return=r,tn=a;break e}tn=r}}}var vx={getCacheForType:function(e){var t=un(Xt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return un(Xt).controller.signal}},gx=typeof WeakMap=="function"?WeakMap:Map,lt=0,yt=null,Qe=null,Je=0,ft=0,Pn=null,La=!1,Qs=!1,qp=!1,la=0,Ot=0,Qa=0,yr=0,jp=0,Bn=0,Is=0,Bo=null,An=null,jh=!1,Ic=0,TS=0,ec=1/0,tc=null,Va=null,qt=0,Xa=null,Bs=null,ta=0,Zh=0,Kh=null,bS=null,Fo=0,Qh=null;function Xn(){return lt&2&&Je!==0?Je&-Je:Le.T!==null?Kp():O0()}function AS(){if(Bn===0)if(!(Je&536870912)||it){var e=El;El<<=1,!(El&3932160)&&(El=262144),Bn=e}else Bn=536870912;return e=Wn.current,e!==null&&(e.flags|=32),Bn}function Cn(e,t,n){(e===yt&&(ft===2||ft===9)||e.cancelPendingCommit!==null)&&(Fs(e,0),Oa(e,Je,Bn,!1)),ol(e,n),(!(lt&2)||e!==yt)&&(e===yt&&(!(lt&2)&&(yr|=n),Ot===4&&Oa(e,Je,Bn,!1)),zi(e))}function RS(e,t,n){if(lt&6)throw Error(J(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||sl(e,t),a=i?yx(e,t):Mf(e,t,!0),r=i;do{if(a===0){Qs&&!i&&Oa(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!_x(n)){a=Mf(e,t,!1),r=!1;continue}if(a===2){if(r=t,e.errorRecoveryDisabledLanes&r)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var o=e;a=Bo;var l=o.current.memoizedState.isDehydrated;if(l&&(Fs(o,s).flags|=256),s=Mf(o,s,!1),s!==2){if(qp&&!l){o.errorRecoveryDisabledLanes|=r,yr|=r,a=4;break e}r=An,An=a,r!==null&&(An===null?An=r:An.push.apply(An,r))}a=s}if(r=!1,a!==2)continue}}if(a===1){Fs(e,0),Oa(e,t,0,!0);break}e:{switch(i=e,r=a,r){case 0:case 1:throw Error(J(345));case 4:if((t&4194048)!==t)break;case 6:Oa(i,t,Bn,!La);break e;case 2:An=null;break;case 3:case 5:break;default:throw Error(J(329))}if((t&62914560)===t&&(a=Ic+300-Hn(),10<a)){if(Oa(i,t,Bn,!La),Ac(i,0,!0)!==0)break e;ta=t,i.timeoutHandle=qS(bv.bind(null,i,n,An,tc,jh,t,Bn,yr,Is,La,r,"Throttled",-0,0),a);break e}bv(i,n,An,tc,jh,t,Bn,yr,Is,La,r,null,-0,0)}}break}while(!0);zi(e)}function bv(e,t,n,i,a,r,s,o,l,u,h,d,c,m){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ki},yS(t,r,d);var y=(r&62914560)===r?Ic-Hn():(r&4194048)===r?TS-Hn():0;if(y=nE(d,y),y!==null){ta=r,e.cancelPendingCommit=y(Rv.bind(null,e,t,r,n,i,a,s,o,l,h,d,null,c,m)),Oa(e,r,s,!u);return}}Rv(e,t,r,n,i,a,s,o,l)}function _x(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],r=a.getSnapshot;a=a.value;try{if(!kn(r(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Oa(e,t,n,i){t&=~jp,t&=~yr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var r=31-Vn(a),s=1<<r;i[r]=-1,a&=~s}n!==0&&U0(e,n,t)}function Bc(){return lt&6?!0:(dl(0),!1)}function Zp(){if(Qe!==null){if(ft===0)var e=Qe.return;else e=Qe,Qi=Or=null,Op(e),As=null,qo=0,e=Qe;for(;e!==null;)sS(e.alternate,e),e=e.return;Qe=null}}function Fs(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Bx(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ta=0,Zp(),yt=e,Qe=n=$i(e.current,null),Je=t,ft=0,Pn=null,La=!1,Qs=sl(e,t),qp=!1,Is=Bn=jp=yr=Qa=Ot=0,An=Bo=null,jh=!1,t&8&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var a=31-Vn(i),r=1<<a;t|=e[a],i&=~r}return la=t,Dc(),n}function CS(e,t){Ge=null,Le.H=Zo,t===Ks||t===Nc?(t=iv(),ft=3):t===Rp?(t=iv(),ft=4):ft=t===Xp?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Pn=t,Qe===null&&(Ot=1,Qu(e,ni(t,e.current)))}function wS(){var e=Wn.current;return e===null?!0:(Je&4194048)===Je?ri===null:(Je&62914560)===Je||Je&536870912?e===ri:!1}function DS(){var e=Le.H;return Le.H=Zo,e===null?Zo:e}function US(){var e=Le.A;return Le.A=vx,e}function nc(){Ot=4,La||(Je&4194048)!==Je&&Wn.current!==null||(Qs=!0),!(Qa&134217727)&&!(yr&134217727)||yt===null||Oa(yt,Je,Bn,!1)}function Mf(e,t,n){var i=lt;lt|=2;var a=DS(),r=US();(yt!==e||Je!==t)&&(tc=null,Fs(e,t)),t=!1;var s=Ot;e:do try{if(ft!==0&&Qe!==null){var o=Qe,l=Pn;switch(ft){case 8:Zp(),s=6;break e;case 3:case 2:case 9:case 6:Wn.current===null&&(t=!0);var u=ft;if(ft=0,Pn=null,Ms(e,o,l,u),n&&Qs){s=0;break e}break;default:u=ft,ft=0,Pn=null,Ms(e,o,l,u)}}Sx(),s=Ot;break}catch(h){CS(e,h)}while(!0);return t&&e.shellSuspendCounter++,Qi=Or=null,lt=i,Le.H=a,Le.A=r,Qe===null&&(yt=null,Je=0,Dc()),s}function Sx(){for(;Qe!==null;)NS(Qe)}function yx(e,t){var n=lt;lt|=2;var i=DS(),a=US();yt!==e||Je!==t?(tc=null,ec=Hn()+500,Fs(e,t)):Qs=sl(e,t);e:do try{if(ft!==0&&Qe!==null){t=Qe;var r=Pn;t:switch(ft){case 1:ft=0,Pn=null,Ms(e,t,r,1);break;case 2:case 9:if(nv(r)){ft=0,Pn=null,Av(t);break}t=function(){ft!==2&&ft!==9||yt!==e||(ft=7),zi(e)},r.then(t,t);break e;case 3:ft=7;break e;case 4:ft=5;break e;case 7:nv(r)?(ft=0,Pn=null,Av(t)):(ft=0,Pn=null,Ms(e,t,r,7));break;case 5:var s=null;switch(Qe.tag){case 26:s=Qe.memoizedState;case 5:case 27:var o=Qe;if(s?JS(s):o.stateNode.complete){ft=0,Pn=null;var l=o.sibling;if(l!==null)Qe=l;else{var u=o.return;u!==null?(Qe=u,Fc(u)):Qe=null}break t}}ft=0,Pn=null,Ms(e,t,r,5);break;case 6:ft=0,Pn=null,Ms(e,t,r,6);break;case 8:Zp(),Ot=6;break e;default:throw Error(J(462))}}Mx();break}catch(h){CS(e,h)}while(!0);return Qi=Or=null,Le.H=i,Le.A=a,lt=n,Qe!==null?0:(yt=null,Je=0,Dc(),Ot)}function Mx(){for(;Qe!==null&&!kM();)NS(Qe)}function NS(e){var t=rS(e.alternate,e,la);e.memoizedProps=e.pendingProps,t===null?Fc(e):Qe=t}function Av(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Sv(n,t,t.pendingProps,t.type,void 0,Je);break;case 11:t=Sv(n,t,t.pendingProps,t.type.render,t.ref,Je);break;case 5:Op(t);default:sS(n,t),t=Qe=s_(t,la),t=rS(n,t,la)}e.memoizedProps=e.pendingProps,t===null?Fc(e):Qe=t}function Ms(e,t,n,i){Qi=Or=null,Op(t),As=null,qo=0;var a=t.return;try{if(ux(e,a,t,n,Je)){Ot=1,Qu(e,ni(n,e.current)),Qe=null;return}}catch(r){if(a!==null)throw Qe=a,r;Ot=1,Qu(e,ni(n,e.current)),Qe=null;return}t.flags&32768?(it||i===1?e=!0:Qs||Je&536870912?e=!1:(La=e=!0,(i===2||i===9||i===3||i===6)&&(i=Wn.current,i!==null&&i.tag===13&&(i.flags|=16384))),LS(t,e)):Fc(t)}function Fc(e){var t=e;do{if(t.flags&32768){LS(t,La);return}e=t.return;var n=hx(t.alternate,t,la);if(n!==null){Qe=n;return}if(t=t.sibling,t!==null){Qe=t;return}Qe=t=e}while(t!==null);Ot===0&&(Ot=5)}function LS(e,t){do{var n=dx(e.alternate,e);if(n!==null){n.flags&=32767,Qe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Qe=e;return}Qe=e=n}while(e!==null);Ot=6,Qe=null}function Rv(e,t,n,i,a,r,s,o,l){e.cancelPendingCommit=null;do Hc();while(qt!==0);if(lt&6)throw Error(J(327));if(t!==null){if(t===e.current)throw Error(J(177));if(r=t.lanes|t.childLanes,r|=yp,e1(e,n,r,s,o,l),e===yt&&(Qe=yt=null,Je=0),Bs=t,Xa=e,ta=n,Zh=r,Kh=a,bS=i,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,bx(Hu,function(){return BS(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,t.subtreeFlags&13878||i){i=Le.T,Le.T=null,a=ut.p,ut.p=2,s=lt,lt|=4;try{px(e,t,n)}finally{lt=s,ut.p=a,Le.T=i}}qt=1,OS(),PS(),zS()}}function OS(){if(qt===1){qt=0;var e=Xa,t=Bs,n=(t.flags&13878)!==0;if(t.subtreeFlags&13878||n){n=Le.T,Le.T=null;var i=ut.p;ut.p=2;var a=lt;lt|=4;try{gS(t,e);var r=td,s=J0(e.containerInfo),o=r.focusedElem,l=r.selectionRange;if(s!==o&&o&&o.ownerDocument&&Q0(o.ownerDocument.documentElement,o)){if(l!==null&&Sp(o)){var u=l.start,h=l.end;if(h===void 0&&(h=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(h,o.value.length);else{var d=o.ownerDocument||document,c=d&&d.defaultView||window;if(c.getSelection){var m=c.getSelection(),y=o.textContent.length,M=Math.min(l.start,y),v=l.end===void 0?M:Math.min(l.end,y);!m.extend&&M>v&&(s=v,v=M,M=s);var f=Zm(o,M),p=Zm(o,v);if(f&&p&&(m.rangeCount!==1||m.anchorNode!==f.node||m.anchorOffset!==f.offset||m.focusNode!==p.node||m.focusOffset!==p.offset)){var g=d.createRange();g.setStart(f.node,f.offset),m.removeAllRanges(),M>v?(m.addRange(g),m.extend(p.node,p.offset)):(g.setEnd(p.node,p.offset),m.addRange(g))}}}}for(d=[],m=o;m=m.parentNode;)m.nodeType===1&&d.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var S=d[o];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}cc=!!ed,td=ed=null}finally{lt=a,ut.p=i,Le.T=n}}e.current=t,qt=2}}function PS(){if(qt===2){qt=0;var e=Xa,t=Bs,n=(t.flags&8772)!==0;if(t.subtreeFlags&8772||n){n=Le.T,Le.T=null;var i=ut.p;ut.p=2;var a=lt;lt|=4;try{hS(e,t.alternate,t)}finally{lt=a,ut.p=i,Le.T=n}}qt=3}}function zS(){if(qt===4||qt===3){qt=0,WM();var e=Xa,t=Bs,n=ta,i=bS;t.subtreeFlags&10256||t.flags&10256?qt=5:(qt=0,Bs=Xa=null,IS(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(Va=null),hp(n),t=t.stateNode,Gn&&typeof Gn.onCommitFiberRoot=="function")try{Gn.onCommitFiberRoot(rl,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=Le.T,a=ut.p,ut.p=2,Le.T=null;try{for(var r=e.onRecoverableError,s=0;s<i.length;s++){var o=i[s];r(o.value,{componentStack:o.stack})}}finally{Le.T=t,ut.p=a}}ta&3&&Hc(),zi(e),a=e.pendingLanes,n&261930&&a&42?e===Qh?Fo++:(Fo=0,Qh=e):Fo=0,dl(0)}}function IS(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,cl(t)))}function Hc(){return OS(),PS(),zS(),BS()}function BS(){if(qt!==5)return!1;var e=Xa,t=Zh;Zh=0;var n=hp(ta),i=Le.T,a=ut.p;try{ut.p=32>n?32:n,Le.T=null,n=Kh,Kh=null;var r=Xa,s=ta;if(qt=0,Bs=Xa=null,ta=0,lt&6)throw Error(J(331));var o=lt;if(lt|=4,xS(r.current),SS(r,r.current,s,n),lt=o,dl(0,!1),Gn&&typeof Gn.onPostCommitFiberRoot=="function")try{Gn.onPostCommitFiberRoot(rl,r)}catch{}return!0}finally{ut.p=a,Le.T=i,IS(e,t)}}function Cv(e,t,n){t=ni(n,t),t=kh(e.stateNode,t,2),e=Ga(e,t,2),e!==null&&(ol(e,2),zi(e))}function ht(e,t,n){if(e.tag===3)Cv(e,e,n);else for(;t!==null;){if(t.tag===3){Cv(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Va===null||!Va.has(i))){e=ni(n,e),n=$_(2),i=Ga(t,n,2),i!==null&&(eS(n,i,t,e),ol(i,2),zi(i));break}}t=t.return}}function xf(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new gx;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(qp=!0,a.add(n),e=xx.bind(null,e,t,n),t.then(e,e))}function xx(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,yt===e&&(Je&n)===n&&(Ot===4||Ot===3&&(Je&62914560)===Je&&300>Hn()-Ic?!(lt&2)&&Fs(e,0):jp|=n,Is===Je&&(Is=0)),zi(e)}function FS(e,t){t===0&&(t=D0()),e=Lr(e,t),e!==null&&(ol(e,t),zi(e))}function Ex(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),FS(e,n)}function Tx(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(J(314))}i!==null&&i.delete(t),FS(e,n)}function bx(e,t){return cp(e,t)}var ic=null,os=null,Jh=!1,ac=!1,Ef=!1,Pa=0;function zi(e){e!==os&&e.next===null&&(os===null?ic=os=e:os=os.next=e),ac=!0,Jh||(Jh=!0,Rx())}function dl(e,t){if(!Ef&&ac){Ef=!0;do for(var n=!1,i=ic;i!==null;){if(e!==0){var a=i.pendingLanes;if(a===0)var r=0;else{var s=i.suspendedLanes,o=i.pingedLanes;r=(1<<31-Vn(42|e)+1)-1,r&=a&~(s&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,wv(i,r))}else r=Je,r=Ac(i,i===yt?r:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(r&3)||sl(i,r)||(n=!0,wv(i,r));i=i.next}while(n);Ef=!1}}function Ax(){HS()}function HS(){ac=Jh=!1;var e=0;Pa!==0&&Ix()&&(e=Pa);for(var t=Hn(),n=null,i=ic;i!==null;){var a=i.next,r=GS(i,t);r===0?(i.next=null,n===null?ic=a:n.next=a,a===null&&(os=n)):(n=i,(e!==0||r&3)&&(ac=!0)),i=a}qt!==0&&qt!==5||dl(e),Pa!==0&&(Pa=0)}function GS(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var s=31-Vn(r),o=1<<s,l=a[s];l===-1?(!(o&n)||o&i)&&(a[s]=$M(o,t)):l<=t&&(e.expiredLanes|=o),r&=~o}if(t=yt,n=Je,n=Ac(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ft===2||ft===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Kc(i),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||sl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Kc(i),hp(n)){case 2:case 8:n=C0;break;case 32:n=Hu;break;case 268435456:n=w0;break;default:n=Hu}return i=VS.bind(null,e),n=cp(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Kc(i),e.callbackPriority=2,e.callbackNode=null,2}function VS(e,t){if(qt!==0&&qt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hc()&&e.callbackNode!==n)return null;var i=Je;return i=Ac(e,e===yt?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(RS(e,i,t),GS(e,Hn()),e.callbackNode!=null&&e.callbackNode===n?VS.bind(null,e):null)}function wv(e,t){if(Hc())return null;RS(e,t,!0)}function Rx(){Fx(function(){lt&6?cp(R0,Ax):HS()})}function Kp(){if(Pa===0){var e=Os;e===0&&(e=xl,xl<<=1,!(xl&261888)&&(xl=256)),Pa=e}return Pa}function Dv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:hu(""+e)}function Uv(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Cx(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var r=Dv((a[Dn]||null).action),s=i.submitter;s&&(t=(t=s[Dn]||null)?Dv(t.formAction):s.getAttribute("formAction"),t!==null&&(r=t,s=null));var o=new Rc("action","action",null,i,a);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Pa!==0){var l=s?Uv(a,s):new FormData(a);Vh(n,{pending:!0,data:l,method:a.method,action:r},null,l)}}else typeof r=="function"&&(o.preventDefault(),l=s?Uv(a,s):new FormData(a),Vh(n,{pending:!0,data:l,method:a.method,action:r},r,l))},currentTarget:a}]})}}for(var Tf=0;Tf<Dh.length;Tf++){var bf=Dh[Tf],wx=bf.toLowerCase(),Dx=bf[0].toUpperCase()+bf.slice(1);_i(wx,"on"+Dx)}_i(e_,"onAnimationEnd");_i(t_,"onAnimationIteration");_i(n_,"onAnimationStart");_i("dblclick","onDoubleClick");_i("focusin","onFocus");_i("focusout","onBlur");_i(Y1,"onTransitionRun");_i(q1,"onTransitionStart");_i(j1,"onTransitionCancel");_i(i_,"onTransitionEnd");Ns("onMouseEnter",["mouseout","mouseover"]);Ns("onMouseLeave",["mouseout","mouseover"]);Ns("onPointerEnter",["pointerout","pointerover"]);Ns("onPointerLeave",["pointerout","pointerover"]);Dr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Dr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Dr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Dr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Dr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Dr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ux=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ko));function XS(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;e:{var r=void 0;if(t)for(var s=i.length-1;0<=s;s--){var o=i[s],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==r&&a.isPropagationStopped())break e;r=o,a.currentTarget=u;try{r(a)}catch(h){Vu(h)}a.currentTarget=null,r=l}else for(s=0;s<i.length;s++){if(o=i[s],l=o.instance,u=o.currentTarget,o=o.listener,l!==r&&a.isPropagationStopped())break e;r=o,a.currentTarget=u;try{r(a)}catch(h){Vu(h)}a.currentTarget=null,r=l}}}}function Ke(e,t){var n=t[xh];n===void 0&&(n=t[xh]=new Set);var i=e+"__bubble";n.has(i)||(kS(t,e,2,!1),n.add(i))}function Af(e,t,n){var i=0;t&&(i|=4),kS(n,e,i,t)}var Nl="_reactListening"+Math.random().toString(36).slice(2);function Qp(e){if(!e[Nl]){e[Nl]=!0,P0.forEach(function(n){n!=="selectionchange"&&(Ux.has(n)||Af(n,!1,e),Af(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Nl]||(t[Nl]=!0,Af("selectionchange",!1,t))}}function kS(e,t,n,i){switch(iy(t)){case 2:var a=rE;break;case 8:a=sE;break;default:a=tm}n=a.bind(null,t,n,e),a=void 0,!Rh||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Rf(e,t,n,i,a){var r=i;if(!(t&1)&&!(t&2)&&i!==null)e:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var o=i.stateNode.containerInfo;if(o===a)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===a)return;s=s.return}for(;o!==null;){if(s=hs(o),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){i=r=s;continue e}o=o.parentNode}}i=i.return}X0(function(){var u=r,h=mp(n),d=[];e:{var c=a_.get(e);if(c!==void 0){var m=Rc,y=e;switch(e){case"keypress":if(pu(n)===0)break e;case"keydown":case"keyup":m=T1;break;case"focusin":y="focus",m=tf;break;case"focusout":y="blur",m=tf;break;case"beforeblur":case"afterblur":m=tf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Fm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=h1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=R1;break;case e_:case t_:case n_:m=m1;break;case i_:m=w1;break;case"scroll":case"scrollend":m=c1;break;case"wheel":m=U1;break;case"copy":case"cut":case"paste":m=g1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Gm;break;case"toggle":case"beforetoggle":m=L1}var M=(t&4)!==0,v=!M&&(e==="scroll"||e==="scrollend"),f=M?c!==null?c+"Capture":null:c;M=[];for(var p=u,g;p!==null;){var S=p;if(g=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||g===null||f===null||(S=Vo(p,f),S!=null&&M.push(Qo(p,S,g))),v)break;p=p.return}0<M.length&&(c=new m(c,y,null,n,h),d.push({event:c,listeners:M}))}}if(!(t&7)){e:{if(c=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",c&&n!==Ah&&(y=n.relatedTarget||n.fromElement)&&(hs(y)||y[qs]))break e;if((m||c)&&(c=h.window===h?h:(c=h.ownerDocument)?c.defaultView||c.parentWindow:window,m?(y=n.relatedTarget||n.toElement,m=u,y=y?hs(y):null,y!==null&&(v=al(y),M=y.tag,y!==v||M!==5&&M!==27&&M!==6)&&(y=null)):(m=null,y=u),m!==y)){if(M=Fm,S="onMouseLeave",f="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(M=Gm,S="onPointerLeave",f="onPointerEnter",p="pointer"),v=m==null?c:xo(m),g=y==null?c:xo(y),c=new M(S,p+"leave",m,n,h),c.target=v,c.relatedTarget=g,S=null,hs(h)===u&&(M=new M(f,p+"enter",y,n,h),M.target=g,M.relatedTarget=v,S=M),v=S,m&&y)t:{for(M=Nx,f=m,p=y,g=0,S=f;S;S=M(S))g++;S=0;for(var R=p;R;R=M(R))S++;for(;0<g-S;)f=M(f),g--;for(;0<S-g;)p=M(p),S--;for(;g--;){if(f===p||p!==null&&f===p.alternate){M=f;break t}f=M(f),p=M(p)}M=null}else M=null;m!==null&&Nv(d,c,m,M,!1),y!==null&&v!==null&&Nv(d,v,y,M,!0)}}e:{if(c=u?xo(u):window,m=c.nodeName&&c.nodeName.toLowerCase(),m==="select"||m==="input"&&c.type==="file")var A=Wm;else if(km(c))if(Z0)A=X1;else{A=G1;var C=H1}else m=c.nodeName,!m||m.toLowerCase()!=="input"||c.type!=="checkbox"&&c.type!=="radio"?u&&pp(u.elementType)&&(A=Wm):A=V1;if(A&&(A=A(e,u))){j0(d,A,n,h);break e}C&&C(e,c,u),e==="focusout"&&u&&c.type==="number"&&u.memoizedProps.value!=null&&bh(c,"number",c.value)}switch(C=u?xo(u):window,e){case"focusin":(km(C)||C.contentEditable==="true")&&(ms=C,Ch=u,Do=null);break;case"focusout":Do=Ch=ms=null;break;case"mousedown":wh=!0;break;case"contextmenu":case"mouseup":case"dragend":wh=!1,Km(d,n,h);break;case"selectionchange":if(W1)break;case"keydown":case"keyup":Km(d,n,h)}var _;if(_p)e:{switch(e){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else ps?Y0(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(W0&&n.locale!=="ko"&&(ps||b!=="onCompositionStart"?b==="onCompositionEnd"&&ps&&(_=k0()):(Na=h,vp="value"in Na?Na.value:Na.textContent,ps=!0)),C=rc(u,b),0<C.length&&(b=new Hm(b,e,null,n,h),d.push({event:b,listeners:C}),_?b.data=_:(_=q0(n),_!==null&&(b.data=_)))),(_=P1?z1(e,n):I1(e,n))&&(b=rc(u,"onBeforeInput"),0<b.length&&(C=new Hm("onBeforeInput","beforeinput",null,n,h),d.push({event:C,listeners:b}),C.data=_)),Cx(d,e,u,n,h)}XS(d,t)})}function Qo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function rc(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,r=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||r===null||(a=Vo(e,n),a!=null&&i.unshift(Qo(e,a,r)),a=Vo(e,t),a!=null&&i.push(Qo(e,a,r))),e.tag===3)return i;e=e.return}return[]}function Nx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Nv(e,t,n,i,a){for(var r=t._reactName,s=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||u===null||(l=u,a?(u=Vo(n,r),u!=null&&s.unshift(Qo(n,u,l))):a||(u=Vo(n,r),u!=null&&s.push(Qo(n,u,l)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var Lx=/\r\n?/g,Ox=/\u0000|\uFFFD/g;function Lv(e){return(typeof e=="string"?e:""+e).replace(Lx,`
`).replace(Ox,"")}function WS(e,t){return t=Lv(t),Lv(e)===t}function vt(e,t,n,i,a,r){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Ls(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Ls(e,""+i);break;case"className":bl(e,"class",i);break;case"tabIndex":bl(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":bl(e,n,i);break;case"style":V0(e,i,r);break;case"data":if(t!=="object"){bl(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=hu(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&vt(e,t,"name",a.name,a,null),vt(e,t,"formEncType",a.formEncType,a,null),vt(e,t,"formMethod",a.formMethod,a,null),vt(e,t,"formTarget",a.formTarget,a,null)):(vt(e,t,"encType",a.encType,a,null),vt(e,t,"method",a.method,a,null),vt(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=hu(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Ki);break;case"onScroll":i!=null&&Ke("scroll",e);break;case"onScrollEnd":i!=null&&Ke("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(J(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(J(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=hu(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Ke("beforetoggle",e),Ke("toggle",e),fu(e,"popover",i);break;case"xlinkActuate":Ii(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ii(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ii(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ii(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ii(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ii(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ii(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ii(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ii(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":fu(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=l1.get(n)||n,fu(e,n,i))}}function $h(e,t,n,i,a,r){switch(n){case"style":V0(e,i,r);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(J(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(J(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Ls(e,i):(typeof i=="number"||typeof i=="bigint")&&Ls(e,""+i);break;case"onScroll":i!=null&&Ke("scroll",e);break;case"onScrollEnd":i!=null&&Ke("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Ki);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!z0.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),t=n.slice(2,a?n.length-7:void 0),r=e[Dn]||null,r=r!=null?r[n]:null,typeof r=="function"&&e.removeEventListener(t,r,a),typeof i=="function")){typeof r!="function"&&r!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,a);break e}n in e?e[n]=i:i===!0?e.setAttribute(n,""):fu(e,n,i)}}}function fn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ke("error",e),Ke("load",e);var i=!1,a=!1,r;for(r in n)if(n.hasOwnProperty(r)){var s=n[r];if(s!=null)switch(r){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(J(137,t));default:vt(e,t,r,s,n,null)}}a&&vt(e,t,"srcSet",n.srcSet,n,null),i&&vt(e,t,"src",n.src,n,null);return;case"input":Ke("invalid",e);var o=r=s=a=null,l=null,u=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":a=h;break;case"type":s=h;break;case"checked":l=h;break;case"defaultChecked":u=h;break;case"value":r=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(J(137,t));break;default:vt(e,t,i,h,n,null)}}F0(e,r,o,l,u,s,a,!1);return;case"select":Ke("invalid",e),i=s=r=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":r=o;break;case"defaultValue":s=o;break;case"multiple":i=o;default:vt(e,t,a,o,n,null)}t=r,n=s,e.multiple=!!i,t!=null?Es(e,!!i,t,!1):n!=null&&Es(e,!!i,n,!0);return;case"textarea":Ke("invalid",e),r=a=i=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":i=o;break;case"defaultValue":a=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(J(91));break;default:vt(e,t,s,o,n,null)}G0(e,i,a,r);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:vt(e,t,l,i,n,null)}return;case"dialog":Ke("beforetoggle",e),Ke("toggle",e),Ke("cancel",e),Ke("close",e);break;case"iframe":case"object":Ke("load",e);break;case"video":case"audio":for(i=0;i<Ko.length;i++)Ke(Ko[i],e);break;case"image":Ke("error",e),Ke("load",e);break;case"details":Ke("toggle",e);break;case"embed":case"source":case"link":Ke("error",e),Ke("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(i=n[u],i!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(J(137,t));default:vt(e,t,u,i,n,null)}return;default:if(pp(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&$h(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&vt(e,t,o,i,n,null))}function Px(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,r=null,s=null,o=null,l=null,u=null,h=null;for(m in n){var d=n[m];if(n.hasOwnProperty(m)&&d!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(m)||vt(e,t,m,null,i,d)}}for(var c in i){var m=i[c];if(d=n[c],i.hasOwnProperty(c)&&(m!=null||d!=null))switch(c){case"type":r=m;break;case"name":a=m;break;case"checked":u=m;break;case"defaultChecked":h=m;break;case"value":s=m;break;case"defaultValue":o=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(J(137,t));break;default:m!==d&&vt(e,t,c,m,i,d)}}Th(e,s,o,l,u,h,r,a);return;case"select":m=s=o=c=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null)switch(r){case"value":break;case"multiple":m=l;default:i.hasOwnProperty(r)||vt(e,t,r,null,i,l)}for(a in i)if(r=i[a],l=n[a],i.hasOwnProperty(a)&&(r!=null||l!=null))switch(a){case"value":c=r;break;case"defaultValue":o=r;break;case"multiple":s=r;default:r!==l&&vt(e,t,a,r,i,l)}t=o,n=s,i=m,c!=null?Es(e,!!n,c,!1):!!i!=!!n&&(t!=null?Es(e,!!n,t,!0):Es(e,!!n,n?[]:"",!1));return;case"textarea":m=c=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:vt(e,t,o,null,i,a)}for(s in i)if(a=i[s],r=n[s],i.hasOwnProperty(s)&&(a!=null||r!=null))switch(s){case"value":c=a;break;case"defaultValue":m=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(J(91));break;default:a!==r&&vt(e,t,s,a,i,r)}H0(e,c,m);return;case"option":for(var y in n)if(c=n[y],n.hasOwnProperty(y)&&c!=null&&!i.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:vt(e,t,y,null,i,c)}for(l in i)if(c=i[l],m=n[l],i.hasOwnProperty(l)&&c!==m&&(c!=null||m!=null))switch(l){case"selected":e.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:vt(e,t,l,c,i,m)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)c=n[M],n.hasOwnProperty(M)&&c!=null&&!i.hasOwnProperty(M)&&vt(e,t,M,null,i,c);for(u in i)if(c=i[u],m=n[u],i.hasOwnProperty(u)&&c!==m&&(c!=null||m!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(J(137,t));break;default:vt(e,t,u,c,i,m)}return;default:if(pp(t)){for(var v in n)c=n[v],n.hasOwnProperty(v)&&c!==void 0&&!i.hasOwnProperty(v)&&$h(e,t,v,void 0,i,c);for(h in i)c=i[h],m=n[h],!i.hasOwnProperty(h)||c===m||c===void 0&&m===void 0||$h(e,t,h,c,i,m);return}}for(var f in n)c=n[f],n.hasOwnProperty(f)&&c!=null&&!i.hasOwnProperty(f)&&vt(e,t,f,null,i,c);for(d in i)c=i[d],m=n[d],!i.hasOwnProperty(d)||c===m||c==null&&m==null||vt(e,t,d,c,i,m)}function Ov(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],r=a.transferSize,s=a.initiatorType,o=a.duration;if(r&&o&&Ov(s)){for(s=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],u=l.startTime;if(u>o)break;var h=l.transferSize,d=l.initiatorType;h&&Ov(d)&&(l=l.responseEnd,s+=h*(l<o?1:(o-u)/(l-u)))}if(--i,t+=8*(r+s)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ed=null,td=null;function sc(e){return e.nodeType===9?e:e.ownerDocument}function Pv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function YS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function nd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Cf=null;function Ix(){var e=window.event;return e&&e.type==="popstate"?e===Cf?!1:(Cf=e,!0):(Cf=null,!1)}var qS=typeof setTimeout=="function"?setTimeout:void 0,Bx=typeof clearTimeout=="function"?clearTimeout:void 0,zv=typeof Promise=="function"?Promise:void 0,Fx=typeof queueMicrotask=="function"?queueMicrotask:typeof zv<"u"?function(e){return zv.resolve(null).then(e).catch(Hx)}:qS;function Hx(e){setTimeout(function(){throw e})}function er(e){return e==="head"}function Iv(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),Gs(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Ho(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Ho(n);for(var r=n.firstChild;r;){var s=r.nextSibling,o=r.nodeName;r[ll]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=s}}else n==="body"&&Ho(e.ownerDocument.body);n=a}while(n);Gs(t)}function Bv(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function id(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":id(n),dp(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Gx(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[ll])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=si(e.nextSibling),e===null)break}return null}function Vx(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=si(e.nextSibling),e===null))return null;return e}function jS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=si(e.nextSibling),e===null))return null;return e}function ad(e){return e.data==="$?"||e.data==="$~"}function rd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Xx(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function si(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var sd=null;function Fv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return si(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Hv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function ZS(e,t,n){switch(t=sc(n),e){case"html":if(e=t.documentElement,!e)throw Error(J(452));return e;case"head":if(e=t.head,!e)throw Error(J(453));return e;case"body":if(e=t.body,!e)throw Error(J(454));return e;default:throw Error(J(451))}}function Ho(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);dp(e)}var oi=new Map,Gv=new Set;function oc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var fa=ut.d;ut.d={f:kx,r:Wx,D:Yx,C:qx,L:jx,m:Zx,X:Qx,S:Kx,M:Jx};function kx(){var e=fa.f(),t=Bc();return e||t}function Wx(e){var t=js(e);t!==null&&t.tag===5&&t.type==="form"?V_(t):fa.r(e)}var Js=typeof document>"u"?null:document;function KS(e,t,n){var i=Js;if(i&&typeof t=="string"&&t){var a=ti(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Gv.has(a)||(Gv.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),fn(t,"link",e),nn(t),i.head.appendChild(t)))}}function Yx(e){fa.D(e),KS("dns-prefetch",e,null)}function qx(e,t){fa.C(e,t),KS("preconnect",e,t)}function jx(e,t,n){fa.L(e,t,n);var i=Js;if(i&&e&&t){var a='link[rel="preload"][as="'+ti(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+ti(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+ti(n.imageSizes)+'"]')):a+='[href="'+ti(e)+'"]';var r=a;switch(t){case"style":r=Hs(e);break;case"script":r=$s(e)}oi.has(r)||(e=At({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),oi.set(r,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(pl(r))||t==="script"&&i.querySelector(ml(r))||(t=i.createElement("link"),fn(t,"link",e),nn(t),i.head.appendChild(t)))}}function Zx(e,t){fa.m(e,t);var n=Js;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+ti(i)+'"][href="'+ti(e)+'"]',r=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=$s(e)}if(!oi.has(r)&&(e=At({rel:"modulepreload",href:e},t),oi.set(r,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ml(r)))return}i=n.createElement("link"),fn(i,"link",e),nn(i),n.head.appendChild(i)}}}function Kx(e,t,n){fa.S(e,t,n);var i=Js;if(i&&e){var a=xs(i).hoistableStyles,r=Hs(e);t=t||"default";var s=a.get(r);if(!s){var o={loading:0,preload:null};if(s=i.querySelector(pl(r)))o.loading=5;else{e=At({rel:"stylesheet",href:e,"data-precedence":t},n),(n=oi.get(r))&&Jp(e,n);var l=s=i.createElement("link");nn(l),fn(l,"link",e),l._p=new Promise(function(u,h){l.onload=u,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,xu(s,t,i)}s={type:"stylesheet",instance:s,count:1,state:o},a.set(r,s)}}}function Qx(e,t){fa.X(e,t);var n=Js;if(n&&e){var i=xs(n).hoistableScripts,a=$s(e),r=i.get(a);r||(r=n.querySelector(ml(a)),r||(e=At({src:e,async:!0},t),(t=oi.get(a))&&$p(e,t),r=n.createElement("script"),nn(r),fn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(a,r))}}function Jx(e,t){fa.M(e,t);var n=Js;if(n&&e){var i=xs(n).hoistableScripts,a=$s(e),r=i.get(a);r||(r=n.querySelector(ml(a)),r||(e=At({src:e,async:!0,type:"module"},t),(t=oi.get(a))&&$p(e,t),r=n.createElement("script"),nn(r),fn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(a,r))}}function Vv(e,t,n,i){var a=(a=Ba.current)?oc(a):null;if(!a)throw Error(J(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Hs(n.href),n=xs(a).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Hs(n.href);var r=xs(a).hoistableStyles,s=r.get(e);if(s||(a=a.ownerDocument||a,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,s),(r=a.querySelector(pl(e)))&&!r._p&&(s.instance=r,s.state.loading=5),oi.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},oi.set(e,n),r||$x(a,e,n,s.state))),t&&i===null)throw Error(J(528,""));return s}if(t&&i!==null)throw Error(J(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=$s(n),n=xs(a).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(J(444,e))}}function Hs(e){return'href="'+ti(e)+'"'}function pl(e){return'link[rel="stylesheet"]['+e+"]"}function QS(e){return At({},e,{"data-precedence":e.precedence,precedence:null})}function $x(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),fn(t,"link",n),nn(t),e.head.appendChild(t))}function $s(e){return'[src="'+ti(e)+'"]'}function ml(e){return"script[async]"+e}function Xv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ti(n.href)+'"]');if(i)return t.instance=i,nn(i),i;var a=At({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),nn(i),fn(i,"style",a),xu(i,n.precedence,e),t.instance=i;case"stylesheet":a=Hs(n.href);var r=e.querySelector(pl(a));if(r)return t.state.loading|=4,t.instance=r,nn(r),r;i=QS(n),(a=oi.get(a))&&Jp(i,a),r=(e.ownerDocument||e).createElement("link"),nn(r);var s=r;return s._p=new Promise(function(o,l){s.onload=o,s.onerror=l}),fn(r,"link",i),t.state.loading|=4,xu(r,n.precedence,e),t.instance=r;case"script":return r=$s(n.src),(a=e.querySelector(ml(r)))?(t.instance=a,nn(a),a):(i=n,(a=oi.get(r))&&(i=At({},n),$p(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),nn(a),fn(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(J(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(i=t.instance,t.state.loading|=4,xu(i,n.precedence,e));return t.instance}function xu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,r=a,s=0;s<i.length;s++){var o=i[s];if(o.dataset.precedence===t)r=o;else if(r!==a)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Jp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function $p(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Eu=null;function kv(e,t,n){if(Eu===null){var i=new Map,a=Eu=new Map;a.set(n,i)}else a=Eu,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var r=n[a];if(!(r[ll]||r[on]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(t)||"";s=e+s;var o=i.get(s);o?o.push(r):i.set(s,[r])}}return i}function Wv(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function eE(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function JS(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function tE(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=Hs(i.href),r=t.querySelector(pl(a));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=lc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,nn(r);return}r=t.ownerDocument||t,i=QS(i),(a=oi.get(a))&&Jp(i,a),r=r.createElement("link"),nn(r);var s=r;s._p=new Promise(function(o,l){s.onload=o,s.onerror=l}),fn(r,"link",i),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=lc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var wf=0;function nE(e,t){return e.stylesheets&&e.count===0&&Tu(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Tu(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&wf===0&&(wf=62500*zx());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Tu(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>wf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function lc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Tu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var uc=null;function Tu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,uc=new Map,t.forEach(iE,e),uc=null,lc.call(e))}function iE(e,t){if(!(t.state.loading&4)){var n=uc.get(e);if(n)var i=n.get(null);else{n=new Map,uc.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<a.length;r++){var s=a[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(n.set(s.dataset.precedence,s),i=s)}i&&n.set(null,i)}a=t.instance,s=a.getAttribute("data-precedence"),r=n.get(s)||i,r===i&&n.set(null,a),n.set(s,a),this.count++,i=lc.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),r?r.parentNode.insertBefore(a,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Jo={$$typeof:Zi,Provider:null,Consumer:null,_currentValue:vr,_currentValue2:vr,_threadCount:0};function aE(e,t,n,i,a,r,s,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Qc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qc(0),this.hiddenUpdates=Qc(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function $S(e,t,n,i,a,r,s,o,l,u,h,d){return e=new aE(e,t,n,s,l,u,h,d,o),t=1,r===!0&&(t|=24),r=In(3,null,null,t),e.current=r,r.stateNode=e,t=bp(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:i,isDehydrated:n,cache:t},Cp(r),e}function ey(e){return e?(e=_s,e):_s}function ty(e,t,n,i,a,r){a=ey(a),i.context===null?i.context=a:i.pendingContext=a,i=Ha(t),i.payload={element:n},r=r===void 0?null:r,r!==null&&(i.callback=r),n=Ga(e,i,t),n!==null&&(Cn(n,e,t),No(n,e,t))}function Yv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function em(e,t){Yv(e,t),(e=e.alternate)&&Yv(e,t)}function ny(e){if(e.tag===13||e.tag===31){var t=Lr(e,67108864);t!==null&&Cn(t,e,67108864),em(e,67108864)}}function qv(e){if(e.tag===13||e.tag===31){var t=Xn();t=fp(t);var n=Lr(e,t);n!==null&&Cn(n,e,t),em(e,t)}}var cc=!0;function rE(e,t,n,i){var a=Le.T;Le.T=null;var r=ut.p;try{ut.p=2,tm(e,t,n,i)}finally{ut.p=r,Le.T=a}}function sE(e,t,n,i){var a=Le.T;Le.T=null;var r=ut.p;try{ut.p=8,tm(e,t,n,i)}finally{ut.p=r,Le.T=a}}function tm(e,t,n,i){if(cc){var a=od(i);if(a===null)Rf(e,t,i,fc,n),jv(e,i);else if(lE(a,e,t,n,i))i.stopPropagation();else if(jv(e,i),t&4&&-1<oE.indexOf(e)){for(;a!==null;){var r=js(a);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=lr(r.pendingLanes);if(s!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;s;){var l=1<<31-Vn(s);o.entanglements[1]|=l,s&=~l}zi(r),!(lt&6)&&(ec=Hn()+500,dl(0))}}break;case 31:case 13:o=Lr(r,2),o!==null&&Cn(o,r,2),Bc(),em(r,2)}if(r=od(i),r===null&&Rf(e,t,i,fc,n),r===a)break;a=r}a!==null&&i.stopPropagation()}else Rf(e,t,i,null,n)}}function od(e){return e=mp(e),nm(e)}var fc=null;function nm(e){if(fc=null,e=hs(e),e!==null){var t=al(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=x0(t),e!==null)return e;e=null}else if(n===31){if(e=E0(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fc=e,null}function iy(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(YM()){case R0:return 2;case C0:return 8;case Hu:case qM:return 32;case w0:return 268435456;default:return 32}default:return 32}}var ld=!1,ka=null,Wa=null,Ya=null,$o=new Map,el=new Map,wa=[],oE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function jv(e,t){switch(e){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":Wa=null;break;case"mouseover":case"mouseout":Ya=null;break;case"pointerover":case"pointerout":$o.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":el.delete(t.pointerId)}}function lo(e,t,n,i,a,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[a]},t!==null&&(t=js(t),t!==null&&ny(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function lE(e,t,n,i,a){switch(t){case"focusin":return ka=lo(ka,e,t,n,i,a),!0;case"dragenter":return Wa=lo(Wa,e,t,n,i,a),!0;case"mouseover":return Ya=lo(Ya,e,t,n,i,a),!0;case"pointerover":var r=a.pointerId;return $o.set(r,lo($o.get(r)||null,e,t,n,i,a)),!0;case"gotpointercapture":return r=a.pointerId,el.set(r,lo(el.get(r)||null,e,t,n,i,a)),!0}return!1}function ay(e){var t=hs(e.target);if(t!==null){var n=al(t);if(n!==null){if(t=n.tag,t===13){if(t=x0(n),t!==null){e.blockedOn=t,Nm(e.priority,function(){qv(n)});return}}else if(t===31){if(t=E0(n),t!==null){e.blockedOn=t,Nm(e.priority,function(){qv(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function bu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=od(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Ah=i,n.target.dispatchEvent(i),Ah=null}else return t=js(n),t!==null&&ny(t),e.blockedOn=n,!1;t.shift()}return!0}function Zv(e,t,n){bu(e)&&n.delete(t)}function uE(){ld=!1,ka!==null&&bu(ka)&&(ka=null),Wa!==null&&bu(Wa)&&(Wa=null),Ya!==null&&bu(Ya)&&(Ya=null),$o.forEach(Zv),el.forEach(Zv)}function Ll(e,t){e.blockedOn===t&&(e.blockedOn=null,ld||(ld=!0,Zt.unstable_scheduleCallback(Zt.unstable_NormalPriority,uE)))}var Ol=null;function Kv(e){Ol!==e&&(Ol=e,Zt.unstable_scheduleCallback(Zt.unstable_NormalPriority,function(){Ol===e&&(Ol=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(nm(i||n)===null)continue;break}var r=js(n);r!==null&&(e.splice(t,3),t-=3,Vh(r,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function Gs(e){function t(l){return Ll(l,e)}ka!==null&&Ll(ka,e),Wa!==null&&Ll(Wa,e),Ya!==null&&Ll(Ya,e),$o.forEach(t),el.forEach(t);for(var n=0;n<wa.length;n++){var i=wa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<wa.length&&(n=wa[0],n.blockedOn===null);)ay(n),n.blockedOn===null&&wa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],r=n[i+1],s=a[Dn]||null;if(typeof r=="function")s||Kv(n);else if(s){var o=null;if(r&&r.hasAttribute("formAction")){if(a=r,s=r[Dn]||null)o=s.formAction;else if(nm(a)!==null)continue}else o=s.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Kv(n)}}}function ry(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(s){return a=s})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function im(e){this._internalRoot=e}Gc.prototype.render=im.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(J(409));var n=t.current,i=Xn();ty(n,i,e,t,null,null)};Gc.prototype.unmount=im.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ty(e.current,2,null,e,null,null),Bc(),t[qs]=null}};function Gc(e){this._internalRoot=e}Gc.prototype.unstable_scheduleHydration=function(e){if(e){var t=O0();e={blockedOn:null,target:e,priority:t};for(var n=0;n<wa.length&&t!==0&&t<wa[n].priority;n++);wa.splice(n,0,e),n===0&&ay(e)}};var Qv=y0.version;if(Qv!=="19.2.5")throw Error(J(527,Qv,"19.2.5"));ut.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(J(188)):(e=Object.keys(e).join(","),Error(J(268,e)));return e=FM(t),e=e!==null?T0(e):null,e=e===null?null:e.stateNode,e};var cE={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:Le,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pl.isDisabled&&Pl.supportsFiber)try{rl=Pl.inject(cE),Gn=Pl}catch{}}Tc.createRoot=function(e,t){if(!M0(e))throw Error(J(299));var n=!1,i="",a=K_,r=Q_,s=J_;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=$S(e,1,!1,null,null,n,i,null,a,r,s,ry),e[qs]=t.current,Qp(e),new im(t)};Tc.hydrateRoot=function(e,t,n){if(!M0(e))throw Error(J(299));var i=!1,a="",r=K_,s=Q_,o=J_,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(s=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=$S(e,1,!0,t,n??null,i,a,l,r,s,o,ry),t.context=ey(null),n=t.current,i=Xn(),i=fp(i),a=Ha(i),a.callback=null,Ga(n,a,i),n=i,t.current.lanes=n,ol(t,n),zi(t),e[qs]=t.current,Qp(e),new Gc(t)};Tc.version="19.2.5";function sy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sy)}catch(e){console.error(e)}}sy(),p0.exports=Tc;var fE=p0.exports,am="184",hE=0,Jv=1,dE=2,Au=1,pE=2,bo=3,Ja=0,wn=1,Ti=2,na=0,ws=1,$n=2,$v=3,eg=4,mE=5,hr=100,vE=101,gE=102,_E=103,SE=104,yE=200,ME=201,xE=202,EE=203,ud=204,cd=205,TE=206,bE=207,AE=208,RE=209,CE=210,wE=211,DE=212,UE=213,NE=214,fd=0,hd=1,dd=2,Vs=3,pd=4,md=5,vd=6,gd=7,oy=0,LE=1,OE=2,Ni=0,ly=1,uy=2,cy=3,fy=4,hy=5,dy=6,py=7,my=300,Ar=301,Xs=302,Df=303,Uf=304,Vc=306,_d=1e3,Ji=1001,Sd=1002,cn=1003,PE=1004,zl=1005,vn=1006,Nf=1007,pr=1008,ai=1009,vy=1010,gy=1011,tl=1012,rm=1013,Oi=1014,wi=1015,ua=1016,sm=1017,om=1018,nl=1020,_y=35902,Sy=35899,yy=1021,My=1022,gi=1023,ca=1026,mr=1027,xy=1028,lm=1029,Rr=1030,um=1031,cm=1033,Ru=33776,Cu=33777,wu=33778,Du=33779,yd=35840,Md=35841,xd=35842,Ed=35843,Td=36196,bd=37492,Ad=37496,Rd=37488,Cd=37489,hc=37490,wd=37491,Dd=37808,Ud=37809,Nd=37810,Ld=37811,Od=37812,Pd=37813,zd=37814,Id=37815,Bd=37816,Fd=37817,Hd=37818,Gd=37819,Vd=37820,Xd=37821,kd=36492,Wd=36494,Yd=36495,qd=36283,jd=36284,dc=36285,Zd=36286,zE=3200,tg=0,IE=1,Da="",Rn="srgb",pc="srgb-linear",mc="linear",ct="srgb",Gr=7680,ng=519,BE=512,FE=513,HE=514,fm=515,GE=516,VE=517,hm=518,XE=519,Kd=35044,ig="300 es",Di=2e3,vc=2001;function kE(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function gc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function WE(){const e=gc("canvas");return e.style.display="block",e}var ag={};function _c(...e){const t="THREE."+e.shift();console.log(t,...e)}function Ey(e){const t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ne(...e){e=Ey(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function rt(...e){e=Ey(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qd(...e){const t=e.join(" ");t in ag||(ag[t]=!0,Ne(...e))}function YE(e,t,n){return new Promise(function(i,a){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var qE={[fd]:hd,[dd]:vd,[pd]:gd,[Vs]:md,[hd]:fd,[vd]:dd,[gd]:pd,[md]:Vs},Pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lf=Math.PI/180,Jd=180/Math.PI;function qa(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[e&255]+pn[e>>8&255]+pn[e>>16&255]+pn[e>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function nt(e,t,n){return Math.max(t,Math.min(n,e))}function jE(e,t){return(e%t+t)%t}function Of(e,t,n){return(1-n)*e+n*t}function bi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function mt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Ty=class{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=nt(this.x,t.x,n.x),this.y=nt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=nt(this.x,t,n),this.y=nt(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(nt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),a=Math.sin(n),r=this.x-t.x,s=this.y-t.y;return this.x=r*i-s*a+t.x,this.y=r*a+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ty.prototype.isVector2=!0;var $e=Ty,eo=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,s){let o=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=a[r+0],c=a[r+1],m=a[r+2],y=a[r+3];if(h!==y||o!==d||l!==c||u!==m){let M=o*d+l*c+u*m+h*y;M<0&&(d=-d,c=-c,m=-m,y=-y,M=-M);let v=1-s;if(M<.9995){const f=Math.acos(M),p=Math.sin(f);v=Math.sin(v*f)/p,s=Math.sin(s*f)/p,o=o*v+d*s,l=l*v+c*s,u=u*v+m*s,h=h*v+y*s}else{o=o*v+d*s,l=l*v+c*s,u=u*v+m*s,h=h*v+y*s;const f=1/Math.sqrt(o*o+l*l+u*u+h*h);o*=f,l*=f,u*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,a,r){const s=n[i],o=n[i+1],l=n[i+2],u=n[i+3],h=a[r],d=a[r+1],c=a[r+2],m=a[r+3];return e[t]=s*m+u*h+o*c-l*d,e[t+1]=o*m+u*d+l*h-s*c,e[t+2]=l*m+u*c+s*d-o*h,e[t+3]=u*m-s*h-o*d-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,s=Math.cos,o=Math.sin,l=s(n/2),u=s(i/2),h=s(a/2),d=o(n/2),c=o(i/2),m=o(a/2);switch(r){case"XYZ":this._x=d*u*h+l*c*m,this._y=l*c*h-d*u*m,this._z=l*u*m+d*c*h,this._w=l*u*h-d*c*m;break;case"YXZ":this._x=d*u*h+l*c*m,this._y=l*c*h-d*u*m,this._z=l*u*m-d*c*h,this._w=l*u*h+d*c*m;break;case"ZXY":this._x=d*u*h-l*c*m,this._y=l*c*h+d*u*m,this._z=l*u*m+d*c*h,this._w=l*u*h-d*c*m;break;case"ZYX":this._x=d*u*h-l*c*m,this._y=l*c*h+d*u*m,this._z=l*u*m-d*c*h,this._w=l*u*h+d*c*m;break;case"YZX":this._x=d*u*h+l*c*m,this._y=l*c*h+d*u*m,this._z=l*u*m-d*c*h,this._w=l*u*h-d*c*m;break;case"XZY":this._x=d*u*h-l*c*m,this._y=l*c*h-d*u*m,this._z=l*u*m+d*c*h,this._w=l*u*h+d*c*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],s=t[5],o=t[9],l=t[2],u=t[6],h=t[10],d=n+s+h;if(d>0){const c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(u-o)*c,this._y=(a-l)*c,this._z=(r-i)*c}else if(n>s&&n>h){const c=2*Math.sqrt(1+n-s-h);this._w=(u-o)/c,this._x=.25*c,this._y=(i+r)/c,this._z=(a+l)/c}else if(s>h){const c=2*Math.sqrt(1+s-n-h);this._w=(a-l)/c,this._x=(i+r)/c,this._y=.25*c,this._z=(o+u)/c}else{const c=2*Math.sqrt(1+h-n-s);this._w=(r-i)/c,this._x=(a+l)/c,this._y=(o+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,s=t._x,o=t._y,l=t._z,u=t._w;return this._x=n*u+r*s+i*l-a*o,this._y=i*u+r*o+a*s-n*l,this._z=a*u+r*l+n*o-i*s,this._w=r*u-n*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,a=e._z,r=e._w,s=this.dot(e);s<0&&(n=-n,i=-i,a=-a,r=-r,s=-s);let o=1-t;if(s<.9995){const l=Math.acos(s),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},by=class{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(rg.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(rg.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,a=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*a,this.y=r[1]*n+r[4]*i+r[7]*a,this.z=r[2]*n+r[5]*i+r[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,r=t.elements,s=1/(r[3]*n+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*n+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*n+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(t){const n=this.x,i=this.y,a=this.z,r=t.x,s=t.y,o=t.z,l=t.w,u=2*(s*a-o*i),h=2*(o*n-r*a),d=2*(r*i-s*n);return this.x=n+l*u+s*d-o*h,this.y=i+l*h+o*u-r*d,this.z=a+l*d+r*h-s*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,a=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*a,this.y=r[1]*n+r[5]*i+r[9]*a,this.z=r[2]*n+r[6]*i+r[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=nt(this.x,t.x,n.x),this.y=nt(this.y,t.y,n.y),this.z=nt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=nt(this.x,t,n),this.y=nt(this.y,t,n),this.z=nt(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,a=t.y,r=t.z,s=n.x,o=n.y,l=n.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pf.copy(this).projectOnVector(t),this.sub(Pf)}reflect(t){return this.sub(Pf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(nt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return n*n+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const a=Math.sin(n)*t;return this.x=a*Math.sin(i),this.y=Math.cos(n)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};by.prototype.isVector3=!0;var B=by,Pf=new B,rg=new eo,Ay=class{constructor(t,n,i,a,r,s,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,a,r,s,o,l,u)}set(t,n,i,a,r,s,o,l,u){const h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=s,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,r=this.elements,s=i[0],o=i[3],l=i[6],u=i[1],h=i[4],d=i[7],c=i[2],m=i[5],y=i[8],M=a[0],v=a[3],f=a[6],p=a[1],g=a[4],S=a[7],R=a[2],A=a[5],C=a[8];return r[0]=s*M+o*p+l*R,r[3]=s*v+o*g+l*A,r[6]=s*f+o*S+l*C,r[1]=u*M+h*p+d*R,r[4]=u*v+h*g+d*A,r[7]=u*f+h*S+d*C,r[2]=c*M+m*p+y*R,r[5]=c*v+m*g+y*A,r[8]=c*f+m*S+y*C,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],u=t[7],h=t[8];return n*s*h-n*o*u-i*r*h+i*o*l+a*r*u-a*s*l}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],u=t[7],h=t[8],d=h*s-o*u,c=o*l-h*r,m=u*r-s*l,y=n*d+i*c+a*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/y;return t[0]=d*M,t[1]=(a*u-h*i)*M,t[2]=(o*i-a*s)*M,t[3]=c*M,t[4]=(h*n-a*l)*M,t[5]=(a*r-o*n)*M,t[6]=m*M,t[7]=(i*l-u*n)*M,t[8]=(s*n-i*r)*M,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,a,r,s,o){const l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*s+u*o)+s+t,-a*u,a*l,-a*(-u*s+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(zf.makeScale(t,n)),this}rotate(t){return this.premultiply(zf.makeRotation(-t)),this}translate(t,n){return this.premultiply(zf.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ay.prototype.isMatrix3=!0;var Xe=Ay,zf=new Xe,sg=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),og=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ZE(){const e={enabled:!0,workingColorSpace:pc,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===ct&&(a.r=ia(a.r),a.g=ia(a.g),a.b=ia(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ct&&(a.r=Ds(a.r),a.g=Ds(a.g),a.b=Ds(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Da?mc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return Qd("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return Qd("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[pc]:{primaries:t,whitePoint:i,transfer:mc,toXYZ:sg,fromXYZ:og,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:i,transfer:ct,toXYZ:sg,fromXYZ:og,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),e}var tt=ZE();function ia(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ds(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Vr,KE=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vr===void 0&&(Vr=gc("canvas")),Vr.width=e.width,Vr.height=e.height;const i=Vr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=ia(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ia(t[n]/255)*255):t[n]=ia(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},QE=0,dm=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=qa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,s=i.length;r<s;r++)i[r].isDataTexture?a.push(If(i[r].image)):a.push(If(i[r]))}else a=If(i);n.url=a}return t||(e.images[this.uuid]=n),n}};function If(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?KE.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var JE=0,Bf=new B,li=class Uu extends Pr{constructor(t=Uu.DEFAULT_IMAGE,n=Uu.DEFAULT_MAPPING,i=Ji,a=Ji,r=vn,s=pr,o=gi,l=ai,u=Uu.DEFAULT_ANISOTROPY,h=Da){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:JE++}),this.uuid=qa(),this.name="",this.source=new dm(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Bf).x}get height(){return this.source.getSize(Bf).y}get depth(){return this.source.getSize(Bf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){Ne(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Ne(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==my)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _d:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case Sd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _d:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case Sd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=my;li.DEFAULT_ANISOTROPY=1;var Ry=class{constructor(t=0,n=0,i=0,a=1){this.x=t,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,a){return this.x=t,this.y=n,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,r=this.w,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*n+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*n+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*n+s[7]*i+s[11]*a+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,a,r;const l=t.elements,u=l[0],h=l[4],d=l[8],c=l[1],m=l[5],y=l[9],M=l[2],v=l[6],f=l[10];if(Math.abs(h-c)<.01&&Math.abs(d-M)<.01&&Math.abs(y-v)<.01){if(Math.abs(h+c)<.1&&Math.abs(d+M)<.1&&Math.abs(y+v)<.1&&Math.abs(u+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const g=(u+1)/2,S=(m+1)/2,R=(f+1)/2,A=(h+c)/4,C=(d+M)/4,_=(y+v)/4;return g>S&&g>R?g<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(g),a=A/i,r=C/i):S>R?S<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(S),i=A/a,r=_/a):R<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(R),i=C/r,a=_/r),this.set(i,a,r,n),this}let p=Math.sqrt((v-y)*(v-y)+(d-M)*(d-M)+(c-h)*(c-h));return Math.abs(p)<.001&&(p=1),this.x=(v-y)/p,this.y=(d-M)/p,this.z=(c-h)/p,this.w=Math.acos((u+m+f-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=nt(this.x,t.x,n.x),this.y=nt(this.y,t.y,n.y),this.z=nt(this.z,t.z,n.z),this.w=nt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=nt(this.x,t,n),this.y=nt(this.y,t,n),this.z=nt(this.z,t,n),this.w=nt(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ry.prototype.isVector4=!0;var jt=Ry,$E=class extends Pr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];const i={width:e,height:t,depth:n.depth},a=new li(i),r=n.count;for(let s=0;s<r;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new dm(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends $E{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cy=class extends li{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},eT=class extends li{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wy=class Dy{constructor(t,n,i,a,r,s,o,l,u,h,d,c,m,y,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,a,r,s,o,l,u,h,d,c,m,y,M,v)}set(t,n,i,a,r,s,o,l,u,h,d,c,m,y,M,v){const f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=a,f[1]=r,f[5]=s,f[9]=o,f[13]=l,f[2]=u,f[6]=h,f[10]=d,f[14]=c,f[3]=m,f[7]=y,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dy().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const n=this.elements,i=t.elements,a=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),s=1/Xr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,a=t.y,r=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),u=Math.sin(a),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const c=s*h,m=s*d,y=o*h,M=o*d;n[0]=l*h,n[4]=-l*d,n[8]=u,n[1]=m+y*u,n[5]=c-M*u,n[9]=-o*l,n[2]=M-c*u,n[6]=y+m*u,n[10]=s*l}else if(t.order==="YXZ"){const c=l*h,m=l*d,y=u*h,M=u*d;n[0]=c+M*o,n[4]=y*o-m,n[8]=s*u,n[1]=s*d,n[5]=s*h,n[9]=-o,n[2]=m*o-y,n[6]=M+c*o,n[10]=s*l}else if(t.order==="ZXY"){const c=l*h,m=l*d,y=u*h,M=u*d;n[0]=c-M*o,n[4]=-s*d,n[8]=y+m*o,n[1]=m+y*o,n[5]=s*h,n[9]=M-c*o,n[2]=-s*u,n[6]=o,n[10]=s*l}else if(t.order==="ZYX"){const c=s*h,m=s*d,y=o*h,M=o*d;n[0]=l*h,n[4]=y*u-m,n[8]=c*u+M,n[1]=l*d,n[5]=M*u+c,n[9]=m*u-y,n[2]=-u,n[6]=o*l,n[10]=s*l}else if(t.order==="YZX"){const c=s*l,m=s*u,y=o*l,M=o*u;n[0]=l*h,n[4]=M-c*d,n[8]=y*d+m,n[1]=d,n[5]=s*h,n[9]=-o*h,n[2]=-u*h,n[6]=m*d+y,n[10]=c-M*d}else if(t.order==="XZY"){const c=s*l,m=s*u,y=o*l,M=o*u;n[0]=l*h,n[4]=-d,n[8]=u*h,n[1]=c*d+M,n[5]=s*h,n[9]=m*d-y,n[2]=y*d-m,n[6]=o*h,n[10]=M*d+c}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tT,t,nT)}lookAt(t,n,i){const a=this.elements;return Ln.subVectors(t,n),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),va.crossVectors(i,Ln),va.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),va.crossVectors(i,Ln)),va.normalize(),Il.crossVectors(Ln,va),a[0]=va.x,a[4]=Il.x,a[8]=Ln.x,a[1]=va.y,a[5]=Il.y,a[9]=Ln.y,a[2]=va.z,a[6]=Il.z,a[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,r=this.elements,s=i[0],o=i[4],l=i[8],u=i[12],h=i[1],d=i[5],c=i[9],m=i[13],y=i[2],M=i[6],v=i[10],f=i[14],p=i[3],g=i[7],S=i[11],R=i[15],A=a[0],C=a[4],_=a[8],b=a[12],z=a[1],w=a[5],V=a[9],W=a[13],N=a[2],F=a[6],D=a[10],L=a[14],k=a[3],Y=a[7],ee=a[11],me=a[15];return r[0]=s*A+o*z+l*N+u*k,r[4]=s*C+o*w+l*F+u*Y,r[8]=s*_+o*V+l*D+u*ee,r[12]=s*b+o*W+l*L+u*me,r[1]=h*A+d*z+c*N+m*k,r[5]=h*C+d*w+c*F+m*Y,r[9]=h*_+d*V+c*D+m*ee,r[13]=h*b+d*W+c*L+m*me,r[2]=y*A+M*z+v*N+f*k,r[6]=y*C+M*w+v*F+f*Y,r[10]=y*_+M*V+v*D+f*ee,r[14]=y*b+M*W+v*L+f*me,r[3]=p*A+g*z+S*N+R*k,r[7]=p*C+g*w+S*F+R*Y,r[11]=p*_+g*V+S*D+R*ee,r[15]=p*b+g*W+S*L+R*me,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],a=t[8],r=t[12],s=t[1],o=t[5],l=t[9],u=t[13],h=t[2],d=t[6],c=t[10],m=t[14],y=t[3],M=t[7],v=t[11],f=t[15],p=l*m-u*c,g=o*m-u*d,S=o*c-l*d,R=s*m-u*h,A=s*c-l*h,C=s*d-o*h;return n*(M*p-v*g+f*S)-i*(y*p-v*R+f*A)+a*(y*g-M*R+f*C)-r*(y*S-M*A+v*C)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=n,a[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],u=t[7],h=t[8],d=t[9],c=t[10],m=t[11],y=t[12],M=t[13],v=t[14],f=t[15],p=n*o-i*s,g=n*l-a*s,S=n*u-r*s,R=i*l-a*o,A=i*u-r*o,C=a*u-r*l,_=h*M-d*y,b=h*v-c*y,z=h*f-m*y,w=d*v-c*M,V=d*f-m*M,W=c*f-m*v,N=p*W-g*V+S*w+R*z-A*b+C*_;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/N;return t[0]=(o*W-l*V+u*w)*F,t[1]=(a*V-i*W-r*w)*F,t[2]=(M*C-v*A+f*R)*F,t[3]=(c*A-d*C-m*R)*F,t[4]=(l*z-s*W-u*b)*F,t[5]=(n*W-a*z+r*b)*F,t[6]=(v*S-y*C-f*g)*F,t[7]=(h*C-c*S+m*g)*F,t[8]=(s*V-o*z+u*_)*F,t[9]=(i*z-n*V-r*_)*F,t[10]=(y*A-M*S+f*p)*F,t[11]=(d*S-h*A-m*p)*F,t[12]=(o*b-s*w-l*_)*F,t[13]=(n*w-i*b+a*_)*F,t[14]=(M*g-y*R-v*p)*F,t[15]=(h*R-d*g+c*p)*F,this}scale(t){const n=this.elements,i=t.x,a=t.y,r=t.z;return n[0]*=i,n[4]*=a,n[8]*=r,n[1]*=i,n[5]*=a,n[9]*=r,n[2]*=i,n[6]*=a,n[10]*=r,n[3]*=i,n[7]*=a,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),a=Math.sin(n),r=1-i,s=t.x,o=t.y,l=t.z,u=r*s,h=r*o;return this.set(u*s+i,u*o-a*l,u*l+a*o,0,u*o+a*l,h*o+i,h*l-a*s,0,u*l-a*o,h*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,a,r,s){return this.set(1,i,r,0,t,1,s,0,n,a,1,0,0,0,0,1),this}compose(t,n,i){const a=this.elements,r=n._x,s=n._y,o=n._z,l=n._w,u=r+r,h=s+s,d=o+o,c=r*u,m=r*h,y=r*d,M=s*h,v=s*d,f=o*d,p=l*u,g=l*h,S=l*d,R=i.x,A=i.y,C=i.z;return a[0]=(1-(M+f))*R,a[1]=(m+S)*R,a[2]=(y-g)*R,a[3]=0,a[4]=(m-S)*A,a[5]=(1-(c+f))*A,a[6]=(v+p)*A,a[7]=0,a[8]=(y+g)*C,a[9]=(v-p)*C,a[10]=(1-(c+M))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,n,i){const a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];const r=this.determinant();if(r===0)return i.set(1,1,1),n.identity(),this;let s=Xr.set(a[0],a[1],a[2]).length();const o=Xr.set(a[4],a[5],a[6]).length(),l=Xr.set(a[8],a[9],a[10]).length();r<0&&(s=-s),hi.copy(this);const u=1/s,h=1/o,d=1/l;return hi.elements[0]*=u,hi.elements[1]*=u,hi.elements[2]*=u,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,n.setFromRotationMatrix(hi),i.x=s,i.y=o,i.z=l,this}makePerspective(t,n,i,a,r,s,o=Di,l=!1){const u=this.elements,h=2*r/(n-t),d=2*r/(i-a),c=(n+t)/(n-t),m=(i+a)/(i-a);let y,M;if(l)y=r/(s-r),M=s*r/(s-r);else if(o===Di)y=-(s+r)/(s-r),M=-2*s*r/(s-r);else if(o===vc)y=-s/(s-r),M=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=d,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,n,i,a,r,s,o=Di,l=!1){const u=this.elements,h=2/(n-t),d=2/(i-a),c=-(n+t)/(n-t),m=-(i+a)/(i-a);let y,M;if(l)y=1/(s-r),M=s/(s-r);else if(o===Di)y=-2/(s-r),M=-(s+r)/(s-r);else if(o===vc)y=-1/(s-r),M=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=d,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=y,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};wy.prototype.isMatrix4=!0;var Wt=wy,Xr=new B,hi=new Wt,tT=new B(0,0,0),nT=new B(1,1,1),va=new B,Il=new B,Ln=new B,lg=new Wt,ug=new eo,il=class Uy{constructor(t=0,n=0,i=0,a=Uy.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,a=this._order){return this._x=t,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const a=t.elements,r=a[0],s=a[4],o=a[8],l=a[1],u=a[5],h=a[9],d=a[2],c=a[6],m=a[10];switch(n){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-nt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return lg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lg,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return ug.setFromEuler(this),this.setFromQuaternion(ug,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};il.DEFAULT_ORDER="XYZ";var Ny=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},iT=0,cg=new B,kr=new eo,Gi=new Wt,Bl=new B,uo=new B,aT=new B,rT=new eo,fg=new B(1,0,0),hg=new B(0,1,0),dg=new B(0,0,1),pg={type:"added"},sT={type:"removed"},Wr={type:"childadded",child:null},Ff={type:"childremoved",child:null},ui=class Nu extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nu.DEFAULT_UP.clone();const t=new B,n=new il,i=new eo,a=new B(1,1,1);function r(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Xe}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Nu.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nu.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ny,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return kr.setFromAxisAngle(t,n),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,n){return kr.setFromAxisAngle(t,n),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(fg,t)}rotateY(t){return this.rotateOnAxis(hg,t)}rotateZ(t){return this.rotateOnAxis(dg,t)}translateOnAxis(t,n){return cg.copy(t).applyQuaternion(this.quaternion),this.position.add(cg.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(fg,t)}translateY(t){return this.translateOnAxis(hg,t)}translateZ(t){return this.translateOnAxis(dg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Bl.copy(t):Bl.set(t,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(uo,Bl,this.up):Gi.lookAt(Bl,uo,this.up),this.quaternion.setFromRotationMatrix(Gi),a&&(Gi.extractRotation(a.matrixWorld),kr.setFromRotationMatrix(Gi),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pg),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(sT),Ff.child=t,this.dispatchEvent(Ff),Ff.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pg),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const s=this.children[i].getObjectByProperty(t,n);if(s!==void 0)return s}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,aT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,rT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,i=t.y,a=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*a,r[13]+=i-r[1]*n-r[5]*i-r[9]*a,r[14]+=a-r[2]*n-r[6]*i-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const d=l[u];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(t.materials,this.material[l]));a.material=o}else a.material=r(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(r(t.animations,l))}}if(n){const o=s(t.geometries),l=s(t.materials),u=s(t.textures),h=s(t.images),d=s(t.shapes),c=s(t.skeletons),m=s(t.animations),y=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=a,i;function s(o){const l=[];for(const u in o){const h=o[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}};ui.DEFAULT_UP=new B(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var za=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},oT={type:"move"},Hf=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new za,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new za,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new za,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const y of e.hand.values()){const M=t.getJointPose(y,n),v=this._getHandJoint(l,y);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),c=.02,m=.005;l.inputState.pinching&&d>c+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=c-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(oT)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new za;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ly={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ga={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Gf(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=jE(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Gf(r,a,e+1/3),this.g=Gf(r,a,e),this.b=Gf(r,a,e-1/3)}return tt.colorSpaceToWorking(this,i),this}setStyle(e,t=Rn){function n(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],s=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const n=Ly[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return tt.workingToColorSpace(mn.copy(this),e),Math.round(nt(mn.r*255,0,255))*65536+Math.round(nt(mn.g*255,0,255))*256+Math.round(nt(mn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(mn.copy(this),t);const n=mn.r,i=mn.g,a=mn.b,r=Math.max(n,i,a),s=Math.min(n,i,a);let o,l;const u=(s+r)/2;if(s===r)o=0,l=0;else{const h=r-s;switch(l=u<=.5?h/(r+s):h/(2-r-s),r){case n:o=(i-a)/h+(i<a?6:0);break;case i:o=(a-n)/h+2;break;case a:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Rn){tt.workingToColorSpace(mn.copy(this),e);const t=mn.r,n=mn.g,i=mn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ga),this.setHSL(ga.h+e,ga.s+t,ga.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ga),e.getHSL(Fl);const n=Of(ga.h,Fl.h,t),i=Of(ga.s,Fl.s,t),a=Of(ga.l,Fl.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new st;st.NAMES=Ly;var lT=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new il,this.environmentIntensity=1,this.environmentRotation=new il,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new B,Vi=new B,Vf=new B,Xi=new B,Yr=new B,qr=new B,mg=new B,Xf=new B,kf=new B,Wf=new B,Yf=new jt,qf=new jt,jf=new jt,ls=class us{constructor(t=new B,n=new B,i=new B){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,a){a.subVectors(i,n),di.subVectors(t,n),a.cross(di);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(t,n,i,a,r){di.subVectors(a,n),Vi.subVectors(i,n),Vf.subVectors(t,n);const s=di.dot(di),o=di.dot(Vi),l=di.dot(Vf),u=Vi.dot(Vi),h=Vi.dot(Vf),d=s*u-o*o;if(d===0)return r.set(0,0,0),null;const c=1/d,m=(u*l-o*h)*c,y=(s*h-o*l)*c;return r.set(1-m-y,y,m)}static containsPoint(t,n,i,a){return this.getBarycoord(t,n,i,a,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,n,i,a,r,s,o,l){return this.getBarycoord(t,n,i,a,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(s,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,n,i,a,r,s){return Yf.setScalar(0),qf.setScalar(0),jf.setScalar(0),Yf.fromBufferAttribute(t,n),qf.fromBufferAttribute(t,i),jf.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Yf,r.x),s.addScaledVector(qf,r.y),s.addScaledVector(jf,r.z),s}static isFrontFacing(t,n,i,a){return di.subVectors(i,n),Vi.subVectors(t,n),di.cross(Vi).dot(a)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,a){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,n,i,a){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),di.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return us.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return us.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,a,r){return us.getInterpolation(t,this.a,this.b,this.c,n,i,a,r)}containsPoint(t){return us.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return us.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,a=this.b,r=this.c;let s,o;Yr.subVectors(a,i),qr.subVectors(r,i),Xf.subVectors(t,i);const l=Yr.dot(Xf),u=qr.dot(Xf);if(l<=0&&u<=0)return n.copy(i);kf.subVectors(t,a);const h=Yr.dot(kf),d=qr.dot(kf);if(h>=0&&d<=h)return n.copy(a);const c=l*d-h*u;if(c<=0&&l>=0&&h<=0)return s=l/(l-h),n.copy(i).addScaledVector(Yr,s);Wf.subVectors(t,r);const m=Yr.dot(Wf),y=qr.dot(Wf);if(y>=0&&m<=y)return n.copy(r);const M=m*u-l*y;if(M<=0&&u>=0&&y<=0)return o=u/(u-y),n.copy(i).addScaledVector(qr,o);const v=h*y-m*d;if(v<=0&&d-h>=0&&m-y>=0)return mg.subVectors(r,a),o=(d-h)/(d-h+(m-y)),n.copy(a).addScaledVector(mg,o);const f=1/(v+M+c);return s=M*f,o=c*f,n.copy(i).addScaledVector(Yr,s).addScaledVector(qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vl=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,s=a.count;r<s;r++)e.isMesh===!0?e.getVertexPosition(r,pi):pi.fromBufferAttribute(a,r),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hl.copy(n.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),Gl.subVectors(this.max,co),jr.subVectors(e.a,co),Zr.subVectors(e.b,co),Kr.subVectors(e.c,co),_a.subVectors(Zr,jr),Sa.subVectors(Kr,Zr),ir.subVectors(jr,Kr);let t=[0,-_a.z,_a.y,0,-Sa.z,Sa.y,0,-ir.z,ir.y,_a.z,0,-_a.x,Sa.z,0,-Sa.x,ir.z,0,-ir.x,-_a.y,_a.x,0,-Sa.y,Sa.x,0,-ir.y,ir.x,0];return!Zf(t,jr,Zr,Kr,Gl)||(t=[1,0,0,0,1,0,0,0,1],!Zf(t,jr,Zr,Kr,Gl))?!1:(Vl.crossVectors(_a,Sa),t=[Vl.x,Vl.y,Vl.z],Zf(t,jr,Zr,Kr,Gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new B,new B,new B,new B,new B,new B,new B,new B],pi=new B,Hl=new vl,jr=new B,Zr=new B,Kr=new B,_a=new B,Sa=new B,ir=new B,co=new B,Gl=new B,Vl=new B,ar=new B;function Zf(e,t,n,i,a){for(let r=0,s=e.length-3;r<=s;r+=3){ar.fromArray(e,r);const o=a.x*Math.abs(ar.x)+a.y*Math.abs(ar.y)+a.z*Math.abs(ar.z),l=t.dot(ar),u=n.dot(ar),h=i.dot(ar);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Ht=new B,Xl=new $e,uT=0,hn=class extends Pr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kd,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXY(t,Xl.x,Xl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),a=mt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kd&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}},Oy=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Py=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ut=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},cT=new vl,fo=new B,Kf=new B,gl=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):cT.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);const t=fo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(Kf)),this.expandByPoint(fo.copy(e.center).sub(Kf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fT=0,qn=new Wt,Qf=new ui,Qr=new B,On=new vl,ho=new vl,en=new B,Jt=class zy extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fT++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kE(t)?Py:Oy)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,n,i){return qn.makeTranslation(t,n,i),this.applyMatrix4(qn),this}scale(t,n,i){return qn.makeScale(t,n,i),this.applyMatrix4(qn),this}lookAt(t){return Qf.lookAt(t),Qf.updateMatrix(),this.applyMatrix4(Qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,r=t.length;a<r;a++){const s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ut(i,3))}else{const i=Math.min(t.length,n.count);for(let a=0;a<i;a++){const r=t[a];n.setXYZ(a,r.x,r.y,r.z||0)}t.length>n.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,a=n.length;i<a;i++){const r=n[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(t),n)for(let r=0,s=n.length;r<s;r++){const o=n[r];ho.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(On.min,ho.min),On.expandByPoint(en),en.addVectors(On.max,ho.max),On.expandByPoint(en)):(On.expandByPoint(ho.min),On.expandByPoint(ho.max))}On.getCenter(i);let a=0;for(let r=0,s=t.count;r<s;r++)en.fromBufferAttribute(t,r),a=Math.max(a,i.distanceToSquared(en));if(n)for(let r=0,s=n.length;r<s;r++){const o=n[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)en.fromBufferAttribute(o,u),l&&(Qr.fromBufferAttribute(t,u),en.add(Qr)),a=Math.max(a,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new B,l[_]=new B;const u=new B,h=new B,d=new B,c=new $e,m=new $e,y=new $e,M=new B,v=new B;function f(_,b,z){u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,z),c.fromBufferAttribute(r,_),m.fromBufferAttribute(r,b),y.fromBufferAttribute(r,z),h.sub(u),d.sub(u),m.sub(c),y.sub(c);const w=1/(m.x*y.y-y.x*m.y);isFinite(w)&&(M.copy(h).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(w),v.copy(d).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(w),o[_].add(M),o[b].add(M),o[z].add(M),l[_].add(v),l[b].add(v),l[z].add(v))}let p=this.groups;p.length===0&&(p=[{start:0,count:t.count}]);for(let _=0,b=p.length;_<b;++_){const z=p[_],w=z.start,V=z.count;for(let W=w,N=w+V;W<N;W+=3)f(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const g=new B,S=new B,R=new B,A=new B;function C(_){R.fromBufferAttribute(a,_),A.copy(R);const b=o[_];g.copy(b),g.sub(R.multiplyScalar(R.dot(b))).normalize(),S.crossVectors(A,b);const w=S.dot(l[_])<0?-1:1;s.setXYZW(_,g.x,g.y,g.z,w)}for(let _=0,b=p.length;_<b;++_){const z=p[_],w=z.start,V=z.count;for(let W=w,N=w+V;W<N;W+=3)C(t.getX(W+0)),C(t.getX(W+1)),C(t.getX(W+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let c=0,m=i.count;c<m;c++)i.setXYZ(c,0,0,0);const a=new B,r=new B,s=new B,o=new B,l=new B,u=new B,h=new B,d=new B;if(t)for(let c=0,m=t.count;c<m;c+=3){const y=t.getX(c+0),M=t.getX(c+1),v=t.getX(c+2);a.fromBufferAttribute(n,y),r.fromBufferAttribute(n,M),s.fromBufferAttribute(n,v),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),o.add(h),l.add(h),u.add(h),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let c=0,m=n.count;c<m;c+=3)a.fromBufferAttribute(n,c+0),r.fromBufferAttribute(n,c+1),s.fromBufferAttribute(n,c+2),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)en.fromBufferAttribute(t,n),en.normalize(),t.setXYZ(n,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){const u=o.array,h=o.itemSize,d=o.normalized,c=new u.constructor(l.length*h);let m=0,y=0;for(let M=0,v=l.length;M<v;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*h;for(let f=0;f<h;f++)c[y++]=u[m++]}return new hn(c,h,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new zy,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],u=t(l,i);n.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const l=[],u=r[o];for(let h=0,d=u.length;h<d;h++){const c=u[h],m=t(c,i);l.push(m)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const u=s[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const a={};let r=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let d=0,c=u.length;d<c;d++){const m=u[d];h.push(m.toJSON(t.data))}h.length>0&&(a[l]=h,r=!0)}r&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const a=t.attributes;for(const u in a){const h=a[u];this.setAttribute(u,h.clone(n))}const r=t.morphAttributes;for(const u in r){const h=[],d=r[u];for(let c=0,m=d.length;c<m;c++)h.push(d[c].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let u=0,h=s.length;u<h;u++){const d=s[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hT=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kd,this.updateRanges=[],this.version=0,this.uuid=qa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new B,vg=class Iy{constructor(t,n,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyMatrix4(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyNormalMatrix(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.transformDirection(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=bi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=bi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=bi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=bi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=bi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array),a=mt(a,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,n,i,a,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array),a=mt(a,this.array),r=mt(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_c("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[a+r])}return new hn(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Iy(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_c("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dT=0,zr=class extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dT++}),this.uuid=qa(),this.name="",this.type="Material",this.blending=ws,this.side=Ja,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=cd,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ng,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Ja&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ud&&(n.blendSrc=this.blendSrc),this.blendDst!==cd&&(n.blendDst=this.blendDst),this.blendEquation!==hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ng&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const s in a){const o=a[s];delete o.metadata,r.push(o)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},By=class extends zr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,po=new B,$r=new B,es=new B,ts=new $e,mo=new $e,Fy=new Wt,kl=new B,vo=new B,Wl=new B,gg=new $e,Jf=new $e,_g=new $e,pT=class extends ui{constructor(e=new By){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new Jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hT(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new vg(n,3,0,!1)),Jr.setAttribute("uv",new vg(n,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new $e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),Fy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-es.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;Yl(kl.set(-.5,-.5,0),es,r,$r,i,a),Yl(vo.set(.5,-.5,0),es,r,$r,i,a),Yl(Wl.set(.5,.5,0),es,r,$r,i,a),gg.set(0,0),Jf.set(1,0),_g.set(1,1);let s=e.ray.intersectTriangle(kl,vo,Wl,!1,po);if(s===null&&(Yl(vo.set(-.5,.5,0),es,r,$r,i,a),Jf.set(0,1),s=e.ray.intersectTriangle(kl,Wl,vo,!1,po),s===null))return;const o=e.ray.origin.distanceTo(po);o<e.near||o>e.far||t.push({distance:o,point:po.clone(),uv:ls.getInterpolation(po,kl,vo,Wl,gg,Jf,_g,new $e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Yl(e,t,n,i,a,r){ts.subVectors(e,n).addScalar(.5).multiply(i),a!==void 0?(mo.x=r*ts.x-a*ts.y,mo.y=a*ts.x+r*ts.y):mo.copy(ts),e.copy(t),e.x+=mo.x,e.y+=mo.y,e.applyMatrix4(Fy)}var Wi=new B,$f=new B,ql=new B,ya=new B,eh=new B,jl=new B,th=new B,pm=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$f.copy(e).add(t).multiplyScalar(.5),ql.copy(t).sub(e).normalize(),ya.copy(this.origin).sub($f);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ql),s=ya.dot(this.direction),o=-ya.dot(ql),l=ya.lengthSq(),u=Math.abs(1-r*r);let h,d,c,m;if(u>0)if(h=r*o-s,d=r*s-o,m=a*u,h>=0)if(d>=-m)if(d<=m){const y=1/u;h*=y,d*=y,c=h*(h+r*d+2*s)+d*(r*h+d+2*o)+l}else d=a,h=Math.max(0,-(r*d+s)),c=-h*h+d*(d+2*o)+l;else d=-a,h=Math.max(0,-(r*d+s)),c=-h*h+d*(d+2*o)+l;else d<=-m?(h=Math.max(0,-(-r*a+s)),d=h>0?-a:Math.min(Math.max(-a,-o),a),c=-h*h+d*(d+2*o)+l):d<=m?(h=0,d=Math.min(Math.max(-a,-o),a),c=d*(d+2*o)+l):(h=Math.max(0,-(r*a+s)),d=h>0?a:Math.min(Math.max(-a,-o),a),c=-h*h+d*(d+2*o)+l);else d=r>0?-a:a,h=Math.max(0,-(r*d+s)),c=-h*h+d*(d+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy($f).addScaledVector(ql,d),c}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);const n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),s=n-r,o=n+r;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,s,o;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(a=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),n>o||s>i)||((s>n||n!==n)&&(n=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,i,a){eh.subVectors(t,e),jl.subVectors(n,e),th.crossVectors(eh,jl);let r=this.direction.dot(th),s;if(r>0){if(i)return null;s=1}else if(r<0)s=-1,r=-r;else return null;ya.subVectors(this.origin,e);const o=s*this.direction.dot(jl.crossVectors(ya,jl));if(o<0)return null;const l=s*this.direction.dot(eh.cross(ya));if(l<0||o+l>r)return null;const u=-s*ya.dot(th);return u<0?null:this.at(u/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sc=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new il,this.combine=oy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sg=new Wt,rr=new pm,Zl=new gl,yg=new B,Kl=new B,Ql=new B,Jl=new B,nh=new B,$l=new B,Mg=new B,eu=new B,Fn=class extends ui{constructor(e=new Jt,t=new Sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const s=this.morphTargetInfluences;if(a&&s){$l.set(0,0,0);for(let o=0,l=a.length;o<l;o++){const u=s[o],h=a[o];u!==0&&(nh.fromBufferAttribute(h,e),r?$l.addScaledVector(nh,u):$l.addScaledVector(nh.sub(t),u))}t.add($l)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zl.copy(n.boundingSphere),Zl.applyMatrix4(a),rr.copy(e.ray).recast(e.near),!(Zl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Zl,yg)===null||rr.origin.distanceToSquared(yg)>(e.far-e.near)**2))&&(Sg.copy(a).invert(),rr.copy(e.ray).applyMatrix4(Sg),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,c=a.drawRange;if(s!==null)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){const M=d[m],v=r[M.materialIndex],f=Math.max(M.start,c.start),p=Math.min(s.count,Math.min(M.start+M.count,c.start+c.count));for(let g=f,S=p;g<S;g+=3){const R=s.getX(g),A=s.getX(g+1),C=s.getX(g+2);i=tu(this,v,e,n,l,u,h,R,A,C),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=M.materialIndex,t.push(i))}}else{const m=Math.max(0,c.start),y=Math.min(s.count,c.start+c.count);for(let M=m,v=y;M<v;M+=3){const f=s.getX(M),p=s.getX(M+1),g=s.getX(M+2);i=tu(this,r,e,n,l,u,h,f,p,g),i&&(i.faceIndex=Math.floor(M/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,y=d.length;m<y;m++){const M=d[m],v=r[M.materialIndex],f=Math.max(M.start,c.start),p=Math.min(o.count,Math.min(M.start+M.count,c.start+c.count));for(let g=f,S=p;g<S;g+=3){const R=g,A=g+1,C=g+2;i=tu(this,v,e,n,l,u,h,R,A,C),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=M.materialIndex,t.push(i))}}else{const m=Math.max(0,c.start),y=Math.min(o.count,c.start+c.count);for(let M=m,v=y;M<v;M+=3){const f=M,p=M+1,g=M+2;i=tu(this,r,e,n,l,u,h,f,p,g),i&&(i.faceIndex=Math.floor(M/3),t.push(i))}}}};function mT(e,t,n,i,a,r,s,o){let l;if(t.side===wn?l=i.intersectTriangle(s,r,a,!0,o):l=i.intersectTriangle(a,r,s,t.side===Ja,o),l===null)return null;eu.copy(o),eu.applyMatrix4(e.matrixWorld);const u=n.ray.origin.distanceTo(eu);return u<n.near||u>n.far?null:{distance:u,point:eu.clone(),object:e}}function tu(e,t,n,i,a,r,s,o,l,u){e.getVertexPosition(o,Kl),e.getVertexPosition(l,Ql),e.getVertexPosition(u,Jl);const h=mT(e,t,n,i,Kl,Ql,Jl,Mg);if(h){const d=new B;ls.getBarycoord(Mg,Kl,Ql,Jl,d),a&&(h.uv=ls.getInterpolatedAttribute(a,o,l,u,d,new $e)),r&&(h.uv1=ls.getInterpolatedAttribute(r,o,l,u,d,new $e)),s&&(h.normal=ls.getInterpolatedAttribute(s,o,l,u,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const c={a:o,b:l,c:u,normal:new B,materialIndex:0};ls.getNormal(Kl,Ql,Jl,c.normal),h.face=c,h.barycoord=d}return h}var vT=class extends li{constructor(e=null,t=1,n=1,i,a,r,s,o,l=cn,u=cn,h,d){super(null,r,s,o,l,u,i,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ih=new B,gT=new B,_T=new Xe,fr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ih.subVectors(n,t).cross(gT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(ih),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_T.getNormalMatrix(e),i=this.coplanarPoint(ih).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new gl,ST=new $e(.5,.5),nu=new B,Hy=class{constructor(e=new fr,t=new fr,n=new fr,i=new fr,a=new fr,r=new fr){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(i),s[4].copy(a),s[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di,n=!1){const i=this.planes,a=e.elements,r=a[0],s=a[1],o=a[2],l=a[3],u=a[4],h=a[5],d=a[6],c=a[7],m=a[8],y=a[9],M=a[10],v=a[11],f=a[12],p=a[13],g=a[14],S=a[15];if(i[0].setComponents(l-r,c-u,v-m,S-f).normalize(),i[1].setComponents(l+r,c+u,v+m,S+f).normalize(),i[2].setComponents(l+s,c+h,v+y,S+p).normalize(),i[3].setComponents(l-s,c-h,v-y,S-p).normalize(),n)i[4].setComponents(o,d,M,g).normalize(),i[5].setComponents(l-o,c-d,v-M,S-g).normalize();else if(i[4].setComponents(l-o,c-d,v-M,S-g).normalize(),t===Di)i[5].setComponents(l+o,c+d,v+M,S+g).normalize();else if(t===vc)i[5].setComponents(o,d,M,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);const t=ST.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(nu.x=i.normal.x>0?e.max.x:e.min.x,nu.y=i.normal.y>0?e.max.y:e.min.y,nu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=class extends zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yc=new B,Mc=new B,xg=new Wt,go=new pm,iu=new gl,ah=new B,Eg=new B,yT=class extends ui{constructor(e=new Jt,t=new Lu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)yc.fromBufferAttribute(t,i-1),Mc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=yc.distanceTo(Mc);e.setAttribute("lineDistance",new Ut(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(i),iu.radius+=a,e.ray.intersectsSphere(iu)===!1)return;xg.copy(i).invert(),go.copy(e.ray).applyMatrix4(xg);const s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const c=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let y=c,M=m-1;y<M;y+=l){const v=u.getX(y),f=u.getX(y+1),p=au(this,e,go,o,v,f,y);p&&t.push(p)}if(this.isLineLoop){const y=u.getX(m-1),M=u.getX(c),v=au(this,e,go,o,y,M,m-1);v&&t.push(v)}}else{const c=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let y=c,M=m-1;y<M;y+=l){const v=au(this,e,go,o,y,y+1,y);v&&t.push(v)}if(this.isLineLoop){const y=au(this,e,go,o,m-1,c,m-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function au(e,t,n,i,a,r,s){const o=e.geometry.attributes.position;if(yc.fromBufferAttribute(o,a),Mc.fromBufferAttribute(o,r),n.distanceSqToSegment(yc,Mc,ah,Eg)>i)return;ah.applyMatrix4(e.matrixWorld);const u=t.ray.origin.distanceTo(ah);if(!(u<t.near||u>t.far))return{distance:u,point:Eg.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Tg=new B,bg=new B,rh=class extends yT{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)Tg.fromBufferAttribute(t,i),bg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Tg.distanceTo(bg);e.setAttribute("lineDistance",new Ut(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},MT=class extends zr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ag=new Wt,$d=new pm,ru=new gl,su=new B,Rg=class extends ui{constructor(e=new Jt,t=new MT){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ru.copy(n.boundingSphere),ru.applyMatrix4(i),ru.radius+=a,e.ray.intersectsSphere(ru)===!1)return;Ag.copy(i).invert(),$d.copy(e.ray).applyMatrix4(Ag);const s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),c=Math.min(l.count,r.start+r.count);for(let m=d,y=c;m<y;m++){const M=l.getX(m);su.fromBufferAttribute(h,M),Cg(su,M,o,i,e,t,this)}}else{const d=Math.max(0,r.start),c=Math.min(h.count,r.start+r.count);for(let m=d,y=c;m<y;m++)su.fromBufferAttribute(h,m),Cg(su,m,o,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function Cg(e,t,n,i,a,r,s){const o=$d.distanceSqToPoint(e);if(o<n){const l=new B;$d.closestPointToPoint(e,l),l.applyMatrix4(i);const u=a.ray.origin.distanceTo(l);if(u<a.near||u>a.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Gy=class extends li{constructor(e=[],t=Ar,n,i,a,r,s,o,l,u){super(e,t,n,i,a,r,s,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xT=class extends li{constructor(e,t,n,i,a,r,s,o,l){super(e,t,n,i,a,r,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ks=class extends li{constructor(e,t,n=Oi,i,a,r,s=cn,o=cn,l,u=ca,h=1){if(u!==ca&&u!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,i,a,r,s,o,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ET=class extends ks{constructor(e,t=Oi,n=Ar,i,a,r=cn,s=cn,o,l=ca){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,a,r,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vy=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mm=class Xy extends Jt{constructor(t=1,n=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};const o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);const l=[],u=[],h=[],d=[];let c=0,m=0;y("z","y","x",-1,-1,i,n,t,s,r,0),y("z","y","x",1,-1,i,n,-t,s,r,1),y("x","z","y",1,1,t,i,n,a,s,2),y("x","z","y",1,-1,t,i,-n,a,s,3),y("x","y","z",1,-1,t,n,i,a,r,4),y("x","y","z",-1,-1,t,n,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(d,2));function y(M,v,f,p,g,S,R,A,C,_,b){const z=S/C,w=R/_,V=S/2,W=R/2,N=A/2,F=C+1,D=_+1;let L=0,k=0;const Y=new B;for(let ee=0;ee<D;ee++){const me=ee*w-W;for(let le=0;le<F;le++){const ge=le*z-V;Y[M]=ge*p,Y[v]=me*g,Y[f]=N,u.push(Y.x,Y.y,Y.z),Y[M]=0,Y[v]=0,Y[f]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(le/C),d.push(1-ee/_),L+=1}}for(let ee=0;ee<_;ee++)for(let me=0;me<C;me++){const le=c+me+F*ee,ge=c+me+F*(ee+1),Ue=c+(me+1)+F*(ee+1),q=c+(me+1)+F*ee;l.push(le,ge,q),l.push(ge,Ue,q),k+=6}o.addGroup(m,k,b),m+=k,c+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xy(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},TT=class ky extends Jt{constructor(t=[],n=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:a};const r=[],s=[];o(a),u(i),h(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(p){const g=new B,S=new B,R=new B;for(let A=0;A<n.length;A+=3)m(n[A+0],g),m(n[A+1],S),m(n[A+2],R),l(g,S,R,p)}function l(p,g,S,R){const A=R+1,C=[];for(let _=0;_<=A;_++){C[_]=[];const b=p.clone().lerp(S,_/A),z=g.clone().lerp(S,_/A),w=A-_;for(let V=0;V<=w;V++)V===0&&_===A?C[_][V]=b:C[_][V]=b.clone().lerp(z,V/w)}for(let _=0;_<A;_++)for(let b=0;b<2*(A-_)-1;b++){const z=Math.floor(b/2);b%2===0?(c(C[_][z+1]),c(C[_+1][z]),c(C[_][z])):(c(C[_][z+1]),c(C[_+1][z+1]),c(C[_+1][z]))}}function u(p){const g=new B;for(let S=0;S<r.length;S+=3)g.x=r[S+0],g.y=r[S+1],g.z=r[S+2],g.normalize().multiplyScalar(p),r[S+0]=g.x,r[S+1]=g.y,r[S+2]=g.z}function h(){const p=new B;for(let g=0;g<r.length;g+=3){p.x=r[g+0],p.y=r[g+1],p.z=r[g+2];const S=v(p)/2/Math.PI+.5,R=f(p)/Math.PI+.5;s.push(S,1-R)}y(),d()}function d(){for(let p=0;p<s.length;p+=6){const g=s[p+0],S=s[p+2],R=s[p+4],A=Math.max(g,S,R),C=Math.min(g,S,R);A>.9&&C<.1&&(g<.2&&(s[p+0]+=1),S<.2&&(s[p+2]+=1),R<.2&&(s[p+4]+=1))}}function c(p){r.push(p.x,p.y,p.z)}function m(p,g){const S=p*3;g.x=t[S+0],g.y=t[S+1],g.z=t[S+2]}function y(){const p=new B,g=new B,S=new B,R=new B,A=new $e,C=new $e,_=new $e;for(let b=0,z=0;b<r.length;b+=9,z+=6){p.set(r[b+0],r[b+1],r[b+2]),g.set(r[b+3],r[b+4],r[b+5]),S.set(r[b+6],r[b+7],r[b+8]),A.set(s[z+0],s[z+1]),C.set(s[z+2],s[z+3]),_.set(s[z+4],s[z+5]),R.copy(p).add(g).add(S).divideScalar(3);const w=v(R);M(A,z+0,p,w),M(C,z+2,g,w),M(_,z+4,S,w)}}function M(p,g,S,R){R<0&&p.x===1&&(s[g]=p.x-1),S.x===0&&S.z===0&&(s[g]=R/2/Math.PI+.5)}function v(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ky(t.vertices,t.indices,t.radius,t.detail)}},bT=class Wy extends TT{constructor(t=1,n=0){const i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,r,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new Wy(t.radius,t.detail)}},Yy=class qy extends Jt{constructor(t=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:a};const r=t/2,s=n/2,o=Math.floor(i),l=Math.floor(a),u=o+1,h=l+1,d=t/o,c=n/l,m=[],y=[],M=[],v=[];for(let f=0;f<h;f++){const p=f*c-s;for(let g=0;g<u;g++){const S=g*d-r;y.push(S,-p,0),M.push(0,0,1),v.push(g/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let p=0;p<o;p++){const g=p+u*f,S=p+u*(f+1),R=p+1+u*(f+1),A=p+1+u*f;m.push(g,S,A),m.push(S,R,A)}this.setIndex(m),this.setAttribute("position",new Ut(y,3)),this.setAttribute("normal",new Ut(M,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qy(t.width,t.height,t.widthSegments,t.heightSegments)}},AT=class jy extends Jt{constructor(t=1,n=32,i=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(s+o,Math.PI);let u=0;const h=[],d=new B,c=new B,m=[],y=[],M=[],v=[];for(let f=0;f<=i;f++){const p=[],g=f/i;let S=0;f===0&&s===0?S=.5/n:f===i&&l===Math.PI&&(S=-.5/n);for(let R=0;R<=n;R++){const A=R/n;d.x=-t*Math.cos(a+A*r)*Math.sin(s+g*o),d.y=t*Math.cos(s+g*o),d.z=t*Math.sin(a+A*r)*Math.sin(s+g*o),y.push(d.x,d.y,d.z),c.copy(d).normalize(),M.push(c.x,c.y,c.z),v.push(A+S,1-g),p.push(u++)}h.push(p)}for(let f=0;f<i;f++)for(let p=0;p<n;p++){const g=h[f][p+1],S=h[f][p],R=h[f+1][p],A=h[f+1][p+1];(f!==0||s>0)&&m.push(g,S,A),(f!==i-1||l<Math.PI)&&m.push(S,R,A)}this.setIndex(m),this.setAttribute("position",new Ut(y,3)),this.setAttribute("normal",new Ut(M,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jy(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},RT=class Zy extends Jt{constructor(t=1,n=.4,i=12,a=48,r=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:a,arc:r,thetaStart:s,thetaLength:o},i=Math.floor(i),a=Math.floor(a);const l=[],u=[],h=[],d=[],c=new B,m=new B,y=new B;for(let M=0;M<=i;M++){const v=s+M/i*o;for(let f=0;f<=a;f++){const p=f/a*r;m.x=(t+n*Math.cos(v))*Math.cos(p),m.y=(t+n*Math.cos(v))*Math.sin(p),m.z=n*Math.sin(v),u.push(m.x,m.y,m.z),c.x=t*Math.cos(p),c.y=t*Math.sin(p),y.subVectors(m,c).normalize(),h.push(y.x,y.y,y.z),d.push(f/a),d.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=a;v++){const f=(a+1)*M+v-1,p=(a+1)*(M-1)+v-1,g=(a+1)*(M-1)+v,S=(a+1)*M+v;l.push(f,p,S),l.push(p,g,S)}this.setIndex(l),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zy(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function Ws(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const a=e[n][i];if(wg(a))a.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=a.clone();else if(Array.isArray(a))if(wg(a[0])){const r=[];for(let s=0,o=a.length;s<o;s++)r[s]=a[s].clone();t[n][i]=r}else t[n][i]=a.slice();else t[n][i]=a}}return t}function _n(e){const t={};for(let n=0;n<e.length;n++){const i=Ws(e[n]);for(const a in i)t[a]=i[a]}return t}function wg(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function CT(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ky(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tt.workingColorSpace}var wT={clone:Ws,merge:_n},DT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DT,this.fragmentShader=UT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=CT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},NT=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},LT=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},OT=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ou=new B,lu=new eo,Mi=new B,Qy=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ou,lu,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,lu,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ou,lu,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,lu,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ma=new B,Dg=new $e,Ug=new $e,ei=class extends Qy{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Lf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jd*2*Math.atan(Math.tan(Lf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ma.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ma.x,Ma.y).multiplyScalar(-e/Ma.z),Ma.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ma.x,Ma.y).multiplyScalar(-e/Ma.z)}getViewSize(e,t){return this.getViewBounds(e,Dg,Ug),t.subVectors(Ug,Dg)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Lf*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const o=r.fullWidth,l=r.fullHeight;a+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}const s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jy=class extends Qy{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,s-=u*this.view.offsetY,o=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ns=-90,is=1,PT=class extends ui{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ei(ns,is,e,t);i.layers=this.layers,this.add(i);const a=new ei(ns,is,e,t);a.layers=this.layers,this.add(a);const r=new ei(ns,is,e,t);r.layers=this.layers,this.add(r);const s=new ei(ns,is,e,t);s.layers=this.layers,this.add(s);const o=new ei(ns,is,e,t);o.layers=this.layers,this.add(o);const l=new ei(ns,is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,s,o]=t;for(const l of t)this.remove(l);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===vc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,s,o,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,i),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,3,i),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,i),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,c),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zT=class extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};function Ng(e,t,n,i){const a=IT(i);switch(n){case yy:return e*t;case xy:return e*t/a.components*a.byteLength;case lm:return e*t/a.components*a.byteLength;case Rr:return e*t*2/a.components*a.byteLength;case um:return e*t*2/a.components*a.byteLength;case My:return e*t*3/a.components*a.byteLength;case gi:return e*t*4/a.components*a.byteLength;case cm:return e*t*4/a.components*a.byteLength;case Ru:case Cu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wu:case Du:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Md:case Ed:return Math.max(e,16)*Math.max(t,8)/4;case yd:case xd:return Math.max(e,8)*Math.max(t,8)/2;case Td:case bd:case Rd:case Cd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ad:case hc:case wd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Dd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ud:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Nd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ld:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Od:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Pd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case zd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Id:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Bd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Fd:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Hd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Gd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Vd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Xd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case kd:case Wd:case Yd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case qd:case jd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dc:case Zd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function IT(e){switch(e){case ai:case vy:return{byteLength:1,components:1};case tl:case gy:case ua:return{byteLength:2,components:1};case sm:case om:return{byteLength:2,components:4};case Oi:case rm:case wi:return{byteLength:4,components:1};case _y:case Sy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:am}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=am);function $y(){let e=null,t=!1,n=null,i=null;function a(r,s){n(r,s),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function BT(e){const t=new WeakMap;function n(o,l){const u=o.array,h=o.usage,d=u.byteLength,c=e.createBuffer();e.bindBuffer(l,c),e.bufferData(l,u,h),o.onUploadCallback();let m;if(u instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=e.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=e.SHORT;else if(u instanceof Uint32Array)m=e.UNSIGNED_INT;else if(u instanceof Int32Array)m=e.INT;else if(u instanceof Int8Array)m=e.BYTE;else if(u instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,u){const h=l.array,d=l.updateRanges;if(e.bindBuffer(u,o),d.length===0)e.bufferSubData(u,0,h);else{d.sort((m,y)=>m.start-y.start);let c=0;for(let m=1;m<d.length;m++){const y=d[c],M=d[m];M.start<=y.start+y.count+1?y.count=Math.max(y.count,M.start+M.count-y.start):(++c,d[c]=M)}d.length=c+1;for(let m=0,y=d.length;m<y;m++){const M=d[m];e.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=t.get(o);if(u===void 0)t.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:a,remove:r,update:s}}var FT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,HT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,GT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,YT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,KT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,JT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$T=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ab=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ub=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,db=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mb="gl_FragColor = linearToOutputTexel( gl_FragColor );",vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_b=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ab=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Db=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ub=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ib=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$b=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tA=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,nA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,aA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,uA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_A=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,MA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,EA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,TA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,AA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,RA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,CA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,UA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,LA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,OA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,PA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,IA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,BA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,FA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,YA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,JA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$A=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,e2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,a2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,s2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,o2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,c2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,p2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:FT,alphahash_pars_fragment:HT,alphamap_fragment:GT,alphamap_pars_fragment:VT,alphatest_fragment:XT,alphatest_pars_fragment:kT,aomap_fragment:WT,aomap_pars_fragment:YT,batching_pars_vertex:qT,batching_vertex:jT,begin_vertex:ZT,beginnormal_vertex:KT,bsdfs:QT,iridescence_fragment:JT,bumpmap_pars_fragment:$T,clipping_planes_fragment:eb,clipping_planes_pars_fragment:tb,clipping_planes_pars_vertex:nb,clipping_planes_vertex:ib,color_fragment:ab,color_pars_fragment:rb,color_pars_vertex:sb,color_vertex:ob,common:lb,cube_uv_reflection_fragment:ub,defaultnormal_vertex:cb,displacementmap_pars_vertex:fb,displacementmap_vertex:hb,emissivemap_fragment:db,emissivemap_pars_fragment:pb,colorspace_fragment:mb,colorspace_pars_fragment:vb,envmap_fragment:gb,envmap_common_pars_fragment:_b,envmap_pars_fragment:Sb,envmap_pars_vertex:yb,envmap_physical_pars_fragment:Ub,envmap_vertex:Mb,fog_vertex:xb,fog_pars_vertex:Eb,fog_fragment:Tb,fog_pars_fragment:bb,gradientmap_pars_fragment:Ab,lightmap_pars_fragment:Rb,lights_lambert_fragment:Cb,lights_lambert_pars_fragment:wb,lights_pars_begin:Db,lights_toon_fragment:Nb,lights_toon_pars_fragment:Lb,lights_phong_fragment:Ob,lights_phong_pars_fragment:Pb,lights_physical_fragment:zb,lights_physical_pars_fragment:Ib,lights_fragment_begin:Bb,lights_fragment_maps:Fb,lights_fragment_end:Hb,lightprobes_pars_fragment:Gb,logdepthbuf_fragment:Vb,logdepthbuf_pars_fragment:Xb,logdepthbuf_pars_vertex:kb,logdepthbuf_vertex:Wb,map_fragment:Yb,map_pars_fragment:qb,map_particle_fragment:jb,map_particle_pars_fragment:Zb,metalnessmap_fragment:Kb,metalnessmap_pars_fragment:Qb,morphinstance_vertex:Jb,morphcolor_vertex:$b,morphnormal_vertex:eA,morphtarget_pars_vertex:tA,morphtarget_vertex:nA,normal_fragment_begin:iA,normal_fragment_maps:aA,normal_pars_fragment:rA,normal_pars_vertex:sA,normal_vertex:oA,normalmap_pars_fragment:lA,clearcoat_normal_fragment_begin:uA,clearcoat_normal_fragment_maps:cA,clearcoat_pars_fragment:fA,iridescence_pars_fragment:hA,opaque_fragment:dA,packing:pA,premultiplied_alpha_fragment:mA,project_vertex:vA,dithering_fragment:gA,dithering_pars_fragment:_A,roughnessmap_fragment:SA,roughnessmap_pars_fragment:yA,shadowmap_pars_fragment:MA,shadowmap_pars_vertex:xA,shadowmap_vertex:EA,shadowmask_pars_fragment:TA,skinbase_vertex:bA,skinning_pars_vertex:AA,skinning_vertex:RA,skinnormal_vertex:CA,specularmap_fragment:wA,specularmap_pars_fragment:DA,tonemapping_fragment:UA,tonemapping_pars_fragment:NA,transmission_fragment:LA,transmission_pars_fragment:OA,uv_pars_fragment:PA,uv_pars_vertex:zA,uv_vertex:IA,worldpos_vertex:BA,background_vert:FA,background_frag:HA,backgroundCube_vert:GA,backgroundCube_frag:VA,cube_vert:XA,cube_frag:kA,depth_vert:WA,depth_frag:YA,distance_vert:qA,distance_frag:jA,equirect_vert:ZA,equirect_frag:KA,linedashed_vert:QA,linedashed_frag:JA,meshbasic_vert:$A,meshbasic_frag:e2,meshlambert_vert:t2,meshlambert_frag:n2,meshmatcap_vert:i2,meshmatcap_frag:a2,meshnormal_vert:r2,meshnormal_frag:s2,meshphong_vert:o2,meshphong_frag:l2,meshphysical_vert:u2,meshphysical_frag:c2,meshtoon_vert:f2,meshtoon_frag:h2,points_vert:d2,points_frag:p2,shadow_vert:m2,shadow_frag:v2,sprite_vert:g2,sprite_frag:_2},ve={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ei={basic:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:_n([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:_n([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new st(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:_n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:_n([ve.points,ve.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:_n([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:_n([ve.common,ve.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:_n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:_n([ve.sprite,ve.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:_n([ve.common,ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:_n([ve.lights,ve.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Ei.physical={uniforms:_n([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var uu={r:0,b:0,g:0},S2=new Wt,eM=new Xe;eM.set(-1,0,0,0,1,0,0,0,1);function y2(e,t,n,i,a,r){const s=new st(0);let o=a===!0?0:1,l,u,h=null,d=0,c=null;function m(p){let g=p.isScene===!0?p.background:null;if(g&&g.isTexture){const S=p.backgroundBlurriness>0;g=t.get(g,S)}return g}function y(p){let g=!1;const S=m(p);S===null?v(s,o):S&&S.isColor&&(v(S,1),g=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(p,g){const S=m(g);S&&(S.isCubeTexture||S.mapping===Vc)?(u===void 0&&(u=new Fn(new mm(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Ws(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(S2.makeRotationFromEuler(g.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(eM),u.material.toneMapped=tt.getTransfer(S.colorSpace)!==ct,(h!==S||d!==S.version||c!==e.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,c=e.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Fn(new Yy(2,2),new Mn({name:"BackgroundMaterial",uniforms:Ws(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Ja,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=tt.getTransfer(S.colorSpace)!==ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||c!==e.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,c=e.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function v(p,g){p.getRGB(uu,Ky(e)),n.buffers.color.setClear(uu.r,uu.g,uu.b,g,r)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(p,g=1){s.set(p),o=g,v(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,v(s,o)},render:y,addToRenderList:M,dispose:f}}function M2(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=c(null);let r=a,s=!1;function o(w,V,W,N,F){let D=!1;const L=d(w,N,W,V);r!==L&&(r=L,u(r.object)),D=m(w,N,W,F),D&&y(w,N,W,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(D||s)&&(s=!1,S(w,V,W,N),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return e.createVertexArray()}function u(w){return e.bindVertexArray(w)}function h(w){return e.deleteVertexArray(w)}function d(w,V,W,N){const F=N.wireframe===!0;let D=i[V.id];D===void 0&&(D={},i[V.id]=D);const L=w.isInstancedMesh===!0?w.id:0;let k=D[L];k===void 0&&(k={},D[L]=k);let Y=k[W.id];Y===void 0&&(Y={},k[W.id]=Y);let ee=Y[F];return ee===void 0&&(ee=c(l()),Y[F]=ee),ee}function c(w){const V=[],W=[],N=[];for(let F=0;F<n;F++)V[F]=0,W[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:W,attributeDivisors:N,object:w,attributes:{},index:null}}function m(w,V,W,N){const F=r.attributes,D=V.attributes;let L=0;const k=W.getAttributes();for(const Y in k)if(k[Y].location>=0){const me=F[Y];let le=D[Y];if(le===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(le=w.instanceColor)),me===void 0||me.attribute!==le||le&&me.data!==le.data)return!0;L++}return r.attributesNum!==L||r.index!==N}function y(w,V,W,N){const F={},D=V.attributes;let L=0;const k=W.getAttributes();for(const Y in k)if(k[Y].location>=0){let me=D[Y];me===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(me=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(me=w.instanceColor));const le={};le.attribute=me,me&&me.data&&(le.data=me.data),F[Y]=le,L++}r.attributes=F,r.attributesNum=L,r.index=N}function M(){const w=r.newAttributes;for(let V=0,W=w.length;V<W;V++)w[V]=0}function v(w){f(w,0)}function f(w,V){const W=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;W[w]=1,N[w]===0&&(e.enableVertexAttribArray(w),N[w]=1),F[w]!==V&&(e.vertexAttribDivisor(w,V),F[w]=V)}function p(){const w=r.newAttributes,V=r.enabledAttributes;for(let W=0,N=V.length;W<N;W++)V[W]!==w[W]&&(e.disableVertexAttribArray(W),V[W]=0)}function g(w,V,W,N,F,D,L){L===!0?e.vertexAttribIPointer(w,V,W,F,D):e.vertexAttribPointer(w,V,W,N,F,D)}function S(w,V,W,N){M();const F=N.attributes,D=W.getAttributes(),L=V.defaultAttributeValues;for(const k in D){const Y=D[k];if(Y.location>=0){let ee=F[k];if(ee===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor)),ee!==void 0){const me=ee.normalized,le=ee.itemSize,ge=t.get(ee);if(ge===void 0)continue;const Ue=ge.buffer,q=ge.type,ae=ge.bytesPerElement,pe=q===e.INT||q===e.UNSIGNED_INT||ee.gpuType===rm;if(ee.isInterleavedBufferAttribute){const _e=ee.data,De=_e.stride,Ve=ee.offset;if(_e.isInstancedInterleavedBuffer){for(let Pe=0;Pe<Y.locationSize;Pe++)f(Y.location+Pe,_e.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Pe=0;Pe<Y.locationSize;Pe++)v(Y.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,Ue);for(let Pe=0;Pe<Y.locationSize;Pe++)g(Y.location+Pe,le/Y.locationSize,q,me,De*ae,(Ve+le/Y.locationSize*Pe)*ae,pe)}else{if(ee.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)f(Y.location+_e,ee.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<Y.locationSize;_e++)v(Y.location+_e);e.bindBuffer(e.ARRAY_BUFFER,Ue);for(let _e=0;_e<Y.locationSize;_e++)g(Y.location+_e,le/Y.locationSize,q,me,le*ae,le/Y.locationSize*_e*ae,pe)}}else if(L!==void 0){const me=L[k];if(me!==void 0)switch(me.length){case 2:e.vertexAttrib2fv(Y.location,me);break;case 3:e.vertexAttrib3fv(Y.location,me);break;case 4:e.vertexAttrib4fv(Y.location,me);break;default:e.vertexAttrib1fv(Y.location,me)}}}}p()}function R(){b();for(const w in i){const V=i[w];for(const W in V){const N=V[W];for(const F in N){const D=N[F];for(const L in D)h(D[L].object),delete D[L];delete N[F]}}delete i[w]}}function A(w){if(i[w.id]===void 0)return;const V=i[w.id];for(const W in V){const N=V[W];for(const F in N){const D=N[F];for(const L in D)h(D[L].object),delete D[L];delete N[F]}}delete i[w.id]}function C(w){for(const V in i){const W=i[V];for(const N in W){const F=W[N];if(F[w.id]===void 0)continue;const D=F[w.id];for(const L in D)h(D[L].object),delete D[L];delete F[w.id]}}}function _(w){for(const V in i){const W=i[V],N=w.isInstancedMesh===!0?w.id:0,F=W[N];if(F!==void 0){for(const D in F){const L=F[D];for(const k in L)h(L[k].object),delete L[k];delete F[D]}delete W[N],Object.keys(W).length===0&&delete i[V]}}}function b(){z(),s=!0,r!==a&&(r=a,u(r.object))}function z(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:b,resetDefaultState:z,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:v,disableUnusedAttributes:p}}function x2(e,t,n){let i;function a(l){i=l}function r(l,u){e.drawArrays(i,l,u),n.update(u,i,1)}function s(l,u,h){h!==0&&(e.drawArraysInstanced(i,l,u,h),n.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let c=0;for(let m=0;m<h;m++)c+=u[m];n.update(c,i,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function E2(e,t,n,i){let a;function r(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(C){return!(C!==gi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const _=C===ua&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ai&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wi&&!_)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=l(u);h!==u&&(Ne("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const d=n.logarithmicDepthBuffer===!0,c=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control");n.reversedDepthBuffer===!0&&c===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),p=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:m,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:p,maxVaryings:g,maxFragmentUniforms:S,maxSamples:R,samples:A}}function T2(e){const t=this;let n=null,i=0,a=!1,r=!1;const s=new fr,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){const m=d.length!==0||c||i!==0||a;return a=c,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,c){n=h(d,c,0)},this.setState=function(d,c,m){const y=d.clippingPlanes,M=d.clipIntersection,v=d.clipShadows,f=e.get(d);if(!a||y===null||y.length===0||r&&!v)r?h(null):u();else{const p=r?0:i,g=p*4;let S=f.clippingState||null;l.value=S,S=h(y,c,g,m);for(let R=0;R!==g;++R)S[R]=n[R];f.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=p}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,c,m,y){const M=d!==null?d.length:0;let v=null;if(M!==0){if(v=l.value,y!==!0||v===null){const f=m+M*4,p=c.matrixWorldInverse;o.getNormalMatrix(p),(v===null||v.length<f)&&(v=new Float32Array(f));for(let g=0,S=m;g!==M;++g,S+=4)s.copy(d[g]).applyMatrix4(p,o),s.normal.toArray(v,S),v[S+3]=s.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,v}}var Ia=4,Lg=[.125,.215,.35,.446,.526,.582],dr=20,b2=256,_o=new Jy,Og=new st,sh=null,oh=0,lh=0,uh=!1,A2=new B,Pg=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:s=A2}=a;sh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(sh,oh,lh),this._renderer.xr.enabled=uh,e.scissorTest=!1,as(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:ua,format:gi,colorSpace:pc,depthBuffer:!1},i=zg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zg(e,t,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=R2(a)),this._blurMaterial=w2(a,e,t),this._ggxMaterial=C2(a,e,t)}return i}_compileMaterial(e){const t=new Fn(new Jt,e);this._renderer.compile(t,_o)}_sceneToCubeUV(e,t,n,i,a){const o=new ei(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,c=h.toneMapping;h.getClearColor(Og),h.toneMapping=Ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Fn(new mm,new Sc({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,M=y.material;let v=!1;const f=e.background;f?f.isColor&&(M.color.copy(f),e.background=null,v=!0):(M.color.copy(Og),v=!0);for(let p=0;p<6;p++){const g=p%3;g===0?(o.up.set(0,l[p],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x+u[p],a.y,a.z)):g===1?(o.up.set(0,0,l[p]),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y+u[p],a.z)):(o.up.set(0,l[p],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y,a.z+u[p]));const S=this._cubeSize;as(i,g*S,p>2?S:0,S,S),h.setRenderTarget(i),v&&h.render(y,o),h.render(e,o)}h.toneMapping=c,h.autoClear=d,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ar||e.mapping===Xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ig());const a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const s=a.uniforms;s.envMap.value=e;const o=this._cubeSize;as(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,_o)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,s=this._lodMeshes[n];s.material=r;const o=r.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=0+l*1.25,c=h*d,{_lodMax:m}=this,y=this._sizeLods[n],M=3*y*(n>m-Ia?n-m+Ia:0),v=4*(this._cubeSize-y);o.envMap.value=e.texture,o.roughness.value=c,o.mipInt.value=m-t,as(a,M,v,3*y,2*y),i.setRenderTarget(a),i.render(s,_o),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=m-n,as(e,M,v,3*y,2*y),i.setRenderTarget(e),i.render(s,_o)}_blur(e,t,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",a),this._halfBlur(r,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,r,s){const o=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&rt("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[i];h.material=l;const d=l.uniforms,c=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*c):2*Math.PI/(2*dr-1),y=a/m,M=isFinite(a)?1+Math.floor(u*y):dr;M>dr&&Ne(`sigmaRadians, ${a}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${dr}`);const v=[];let f=0;for(let A=0;A<dr;++A){const C=A/y,_=Math.exp(-C*C/2);v.push(_),A===0?f+=_:A<M&&(f+=2*_)}for(let A=0;A<v.length;A++)v[A]=v[A]/f;d.envMap.value=e.texture,d.samples.value=M,d.weights.value=v,d.latitudinal.value=r==="latitudinal",s&&(d.poleAxis.value=s);const{_lodMax:p}=this;d.dTheta.value=m,d.mipInt.value=p-n;const g=this._sizeLods[i],S=3*g*(i>p-Ia?i-p+Ia:0),R=4*(this._cubeSize-g);as(t,S,R,3*g,2*g),o.setRenderTarget(t),o.render(h,_o)}};function R2(e){const t=[],n=[],i=[];let a=e;const r=e-Ia+1+Lg.length;for(let s=0;s<r;s++){const o=Math.pow(2,a);t.push(o);let l=1/o;s>e-Ia?l=Lg[s-e+Ia-1]:s===0&&(l=0),n.push(l);const u=1/(o-2),h=-u,d=1+u,c=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,y=6,M=3,v=2,f=1,p=new Float32Array(M*y*m),g=new Float32Array(v*y*m),S=new Float32Array(f*y*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,_=A>2?0:-1,b=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];p.set(b,M*y*A),g.set(c,v*y*A);const z=[A,A,A,A,A,A];S.set(z,f*y*A)}const R=new Jt;R.setAttribute("position",new hn(p,M)),R.setAttribute("uv",new hn(g,v)),R.setAttribute("faceIndex",new hn(S,f)),i.push(new Fn(R,null)),a>Ia&&a--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function zg(e,t,n){const i=new Li(e,t,n);return i.texture.mapping=Vc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function as(e,t,n,i,a){e.viewport.set(t,n,i,a),e.scissor.set(t,n,i,a)}function C2(e,t,n){return new Mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:b2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:na,depthTest:!1,depthWrite:!1})}function w2(e,t,n){const i=new Float32Array(dr),a=new B(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:na,depthTest:!1,depthWrite:!1})}function Ig(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:na,depthTest:!1,depthWrite:!1})}function Bg(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:na,depthTest:!1,depthWrite:!1})}function Xc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var tM=class extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gy(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new mm(5,5,5),a=new Mn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:na});a.uniforms.tEquirect.value=t;const r=new Fn(i,a),s=t.minFilter;return t.minFilter===pr&&(t.minFilter=vn),new PT(1,10,this).update(e,r),t.minFilter=s,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}};function D2(e){let t=new WeakMap,n=new WeakMap,i=null;function a(c,m=!1){return c==null?null:m?s(c):r(c)}function r(c){if(c&&c.isTexture){const m=c.mapping;if(m===Df||m===Uf)if(t.has(c)){const y=t.get(c).texture;return o(y,c.mapping)}else{const y=c.image;if(y&&y.height>0){const M=new tM(y.height);return M.fromEquirectangularTexture(e,c),t.set(c,M),c.addEventListener("dispose",u),o(M.texture,c.mapping)}else return null}}return c}function s(c){if(c&&c.isTexture){const m=c.mapping,y=m===Df||m===Uf,M=m===Ar||m===Xs;if(y||M){let v=n.get(c);const f=v!==void 0?v.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return i===null&&(i=new Pg(e)),v=y?i.fromEquirectangular(c,v):i.fromCubemap(c,v),v.texture.pmremVersion=c.pmremVersion,n.set(c,v),v.texture;if(v!==void 0)return v.texture;{const p=c.image;return y&&p&&p.height>0||M&&p&&l(p)?(i===null&&(i=new Pg(e)),v=y?i.fromEquirectangular(c):i.fromCubemap(c),v.texture.pmremVersion=c.pmremVersion,n.set(c,v),c.addEventListener("dispose",h),v.texture):null}}}return c}function o(c,m){return m===Df?c.mapping=Ar:m===Uf&&(c.mapping=Xs),c}function l(c){let m=0;const y=6;for(let M=0;M<y;M++)c[M]!==void 0&&m++;return m===y}function u(c){const m=c.target;m.removeEventListener("dispose",u);const y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function h(c){const m=c.target;m.removeEventListener("dispose",h);const y=n.get(m);y!==void 0&&(n.delete(m),y.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function U2(e){const t={};function n(i){if(t[i]!==void 0)return t[i];const a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&Qd("WebGLRenderer: "+i+" extension not supported."),a}}}function N2(e,t,n,i){const a={},r=new WeakMap;function s(d){const c=d.target;c.index!==null&&t.remove(c.index);for(const y in c.attributes)t.remove(c.attributes[y]);c.removeEventListener("dispose",s),delete a[c.id];const m=r.get(c);m&&(t.remove(m),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(d,c){return a[c.id]===!0||(c.addEventListener("dispose",s),a[c.id]=!0,n.memory.geometries++),c}function l(d){const c=d.attributes;for(const m in c)t.update(c[m],e.ARRAY_BUFFER)}function u(d){const c=[],m=d.index,y=d.attributes.position;let M=0;if(y===void 0)return;if(m!==null){const p=m.array;M=m.version;for(let g=0,S=p.length;g<S;g+=3){const R=p[g+0],A=p[g+1],C=p[g+2];c.push(R,A,A,C,C,R)}}else{const p=y.array;M=y.version;for(let g=0,S=p.length/3-1;g<S;g+=3){const R=g+0,A=g+1,C=g+2;c.push(R,A,A,C,C,R)}}const v=new(y.count>=65535?Py:Oy)(c,1);v.version=M;const f=r.get(d);f&&t.remove(f),r.set(d,v)}function h(d){const c=r.get(d);if(c){const m=d.index;m!==null&&c.version<m.version&&u(d)}else u(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function L2(e,t,n){let i;function a(d){i=d}let r,s;function o(d){r=d.type,s=d.bytesPerElement}function l(d,c){e.drawElements(i,c,r,d*s),n.update(c,i,1)}function u(d,c,m){m!==0&&(e.drawElementsInstanced(i,c,r,d*s,m),n.update(c,i,m))}function h(d,c,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,d,0,m);let M=0;for(let v=0;v<m;v++)M+=c[v];n.update(M,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function O2(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,o){switch(n.calls++,s){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",s);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function P2(e,t,n){const i=new WeakMap,a=new jt;function r(s,o,l){const u=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let c=i.get(o);if(c===void 0||c.count!==d){let m=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",m)};c!==void 0&&c.texture.dispose();const y=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],g=o.morphAttributes.color||[];let S=0;y===!0&&(S=1),M===!0&&(S=2),v===!0&&(S=3);let R=o.attributes.position.count*S,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const C=new Float32Array(R*A*4*d),_=new Cy(C,R,A,d);_.type=wi,_.needsUpdate=!0;const b=S*4;for(let z=0;z<d;z++){const w=f[z],V=p[z],W=g[z],N=R*A*4*z;for(let F=0;F<w.count;F++){const D=F*b;y===!0&&(a.fromBufferAttribute(w,F),C[N+D+0]=a.x,C[N+D+1]=a.y,C[N+D+2]=a.z,C[N+D+3]=0),M===!0&&(a.fromBufferAttribute(V,F),C[N+D+4]=a.x,C[N+D+5]=a.y,C[N+D+6]=a.z,C[N+D+7]=0),v===!0&&(a.fromBufferAttribute(W,F),C[N+D+8]=a.x,C[N+D+9]=a.y,C[N+D+10]=a.z,C[N+D+11]=W.itemSize===4?a.w:1)}}c={count:d,texture:_,size:new $e(R,A)},i.set(o,c),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,n);else{let m=0;for(let M=0;M<u.length;M++)m+=u[M];const y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:r}}function z2(e,t,n,i,a){let r=new WeakMap;function s(u){const h=a.render.frame,d=u.geometry,c=t.get(u,d);if(r.get(c)!==h&&(t.update(c),r.set(c,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==h&&(n.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,e.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){const m=u.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return c}function o(){r=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:s,dispose:o}}var I2={[ly]:"LINEAR_TONE_MAPPING",[uy]:"REINHARD_TONE_MAPPING",[cy]:"CINEON_TONE_MAPPING",[fy]:"ACES_FILMIC_TONE_MAPPING",[dy]:"AGX_TONE_MAPPING",[py]:"NEUTRAL_TONE_MAPPING",[hy]:"CUSTOM_TONE_MAPPING"};function B2(e,t,n,i,a){const r=new Li(t,n,{type:e,depthBuffer:i,stencilBuffer:a,depthTexture:i?new ks(t,n):void 0}),s=new Li(t,n,{type:ua,depthBuffer:!1,stencilBuffer:!1}),o=new Jt;o.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ut([0,2,0,0,2,0],2));const l=new NT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Fn(o,l),h=new Jy(-1,1,1,-1,0,1);let d=null,c=null,m=!1,y,M=null,v=[],f=!1;this.setSize=function(p,g){r.setSize(p,g),s.setSize(p,g);for(let S=0;S<v.length;S++){const R=v[S];R.setSize&&R.setSize(p,g)}},this.setEffects=function(p){v=p,f=v.length>0&&v[0].isRenderPass===!0;const g=r.width,S=r.height;for(let R=0;R<v.length;R++){const A=v[R];A.setSize&&A.setSize(g,S)}},this.begin=function(p,g){if(m||p.toneMapping===Ni&&v.length===0)return!1;if(M=g,g!==null){const S=g.width,R=g.height;(r.width!==S||r.height!==R)&&this.setSize(S,R)}return f===!1&&p.setRenderTarget(r),y=p.toneMapping,p.toneMapping=Ni,!0},this.hasRenderPass=function(){return f},this.end=function(p,g){p.toneMapping=y,m=!0;let S=r,R=s;for(let A=0;A<v.length;A++){const C=v[A];if(C.enabled!==!1&&(C.render(p,R,S,g),C.needsSwap!==!1)){const _=S;S=R,R=_}}if(d!==p.outputColorSpace||c!==p.toneMapping){d=p.outputColorSpace,c=p.toneMapping,l.defines={},tt.getTransfer(d)===ct&&(l.defines.SRGB_TRANSFER="");const A=I2[c];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,p.setRenderTarget(M),p.render(u,h),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),s.dispose(),o.dispose(),l.dispose()}}var nM=new li,ep=new ks(1,1),iM=new Cy,aM=new eT,rM=new Gy,Fg=[],Hg=[],Gg=new Float32Array(16),Vg=new Float32Array(9),Xg=new Float32Array(4);function to(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let r=Fg[a];if(r===void 0&&(r=new Float32Array(a),Fg[a]=r),t!==0){i.toArray(r,0);for(let s=1,o=0;s!==t;++s)o+=n,e[s].toArray(r,o)}return r}function Kt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Qt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function kc(e,t){let n=Hg[t];n===void 0&&(n=new Int32Array(t),Hg[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function F2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function H2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Kt(n,t))return;e.uniform2fv(this.addr,t),Qt(n,t)}}function G2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Kt(n,t))return;e.uniform3fv(this.addr,t),Qt(n,t)}}function V2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Kt(n,t))return;e.uniform4fv(this.addr,t),Qt(n,t)}}function X2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Kt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Qt(n,t)}else{if(Kt(n,i))return;Xg.set(i),e.uniformMatrix2fv(this.addr,!1,Xg),Qt(n,i)}}function k2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Kt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Qt(n,t)}else{if(Kt(n,i))return;Vg.set(i),e.uniformMatrix3fv(this.addr,!1,Vg),Qt(n,i)}}function W2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Kt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Qt(n,t)}else{if(Kt(n,i))return;Gg.set(i),e.uniformMatrix4fv(this.addr,!1,Gg),Qt(n,i)}}function Y2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function q2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Kt(n,t))return;e.uniform2iv(this.addr,t),Qt(n,t)}}function j2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Kt(n,t))return;e.uniform3iv(this.addr,t),Qt(n,t)}}function Z2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Kt(n,t))return;e.uniform4iv(this.addr,t),Qt(n,t)}}function K2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Q2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Kt(n,t))return;e.uniform2uiv(this.addr,t),Qt(n,t)}}function J2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Kt(n,t))return;e.uniform3uiv(this.addr,t),Qt(n,t)}}function $2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Kt(n,t))return;e.uniform4uiv(this.addr,t),Qt(n,t)}}function e3(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(ep.compareFunction=n.isReversedDepthBuffer()?hm:fm,r=ep):r=nM,n.setTexture2D(t||r,a)}function t3(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||aM,a)}function n3(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(t||rM,a)}function i3(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||iM,a)}function a3(e){switch(e){case 5126:return F2;case 35664:return H2;case 35665:return G2;case 35666:return V2;case 35674:return X2;case 35675:return k2;case 35676:return W2;case 5124:case 35670:return Y2;case 35667:case 35671:return q2;case 35668:case 35672:return j2;case 35669:case 35673:return Z2;case 5125:return K2;case 36294:return Q2;case 36295:return J2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return t3;case 35680:case 36300:case 36308:case 36293:return n3;case 36289:case 36303:case 36311:case 36292:return i3}}function r3(e,t){e.uniform1fv(this.addr,t)}function s3(e,t){const n=to(t,this.size,2);e.uniform2fv(this.addr,n)}function o3(e,t){const n=to(t,this.size,3);e.uniform3fv(this.addr,n)}function l3(e,t){const n=to(t,this.size,4);e.uniform4fv(this.addr,n)}function u3(e,t){const n=to(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c3(e,t){const n=to(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f3(e,t){const n=to(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h3(e,t){e.uniform1iv(this.addr,t)}function d3(e,t){e.uniform2iv(this.addr,t)}function p3(e,t){e.uniform3iv(this.addr,t)}function m3(e,t){e.uniform4iv(this.addr,t)}function v3(e,t){e.uniform1uiv(this.addr,t)}function g3(e,t){e.uniform2uiv(this.addr,t)}function _3(e,t){e.uniform3uiv(this.addr,t)}function S3(e,t){e.uniform4uiv(this.addr,t)}function y3(e,t,n){const i=this.cache,a=t.length,r=kc(n,a);Kt(i,r)||(e.uniform1iv(this.addr,r),Qt(i,r));let s;this.type===e.SAMPLER_2D_SHADOW?s=ep:s=nM;for(let o=0;o!==a;++o)n.setTexture2D(t[o]||s,r[o])}function M3(e,t,n){const i=this.cache,a=t.length,r=kc(n,a);Kt(i,r)||(e.uniform1iv(this.addr,r),Qt(i,r));for(let s=0;s!==a;++s)n.setTexture3D(t[s]||aM,r[s])}function x3(e,t,n){const i=this.cache,a=t.length,r=kc(n,a);Kt(i,r)||(e.uniform1iv(this.addr,r),Qt(i,r));for(let s=0;s!==a;++s)n.setTextureCube(t[s]||rM,r[s])}function E3(e,t,n){const i=this.cache,a=t.length,r=kc(n,a);Kt(i,r)||(e.uniform1iv(this.addr,r),Qt(i,r));for(let s=0;s!==a;++s)n.setTexture2DArray(t[s]||iM,r[s])}function T3(e){switch(e){case 5126:return r3;case 35664:return s3;case 35665:return o3;case 35666:return l3;case 35674:return u3;case 35675:return c3;case 35676:return f3;case 5124:case 35670:return h3;case 35667:case 35671:return d3;case 35668:case 35672:return p3;case 35669:case 35673:return m3;case 5125:return v3;case 36294:return g3;case 36295:return _3;case 36296:return S3;case 35678:case 36198:case 36298:case 36306:case 35682:return y3;case 35679:case 36299:case 36307:return M3;case 35680:case 36300:case 36308:case 36293:return x3;case 36289:case 36303:case 36311:case 36292:return E3}}var b3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a3(t.type)}},A3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T3(t.type)}},R3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const s=i[a];s.setValue(e,t[s.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function kg(e,t){e.seq.push(t),e.map[t.id]=t}function C3(e,t,n){const i=e.name,a=i.length;for(ch.lastIndex=0;;){const r=ch.exec(i),s=ch.lastIndex;let o=r[1];const l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===a){kg(n,u===void 0?new b3(o,e,t):new A3(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new R3(o),kg(n,d)),n=d}}}var Ou=class{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);C3(s,o,this)}const i=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const s=t[a],o=n[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}};function Wg(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var w3=37297,D3=0;function U3(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let s=a;s<r;s++){const o=s+1;i.push(`${o===t?">":" "} ${o}: ${n[s]}`)}return i.join(`
`)}var Yg=new Xe;function N3(e){tt._getMatrix(Yg,tt.workingColorSpace,e);const t=`mat3( ${Yg.elements.map(n=>n.toFixed(4))} )`;switch(tt.getTransfer(e)){case mc:return[t,"LinearTransferOETF"];case ct:return[t,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function qg(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+U3(e.getShaderSource(t),o)}else return r}function L3(e,t){const n=N3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}var O3={[ly]:"Linear",[uy]:"Reinhard",[cy]:"Cineon",[fy]:"ACESFilmic",[dy]:"AgX",[py]:"Neutral",[hy]:"Custom"};function P3(e,t){const n=O3[t];return n===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var cu=new B;function z3(){tt.getLuminanceCoefficients(cu);const e=cu.x.toFixed(4),t=cu.y.toFixed(4),n=cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function B3(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function F3(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(t,a),s=r.name;let o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[s]={type:r.type,location:e.getAttribLocation(t,s),locationSize:o}}return n}function Ao(e){return e!==""}function jg(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H3=/^[ \t]*#include +<([\w\d./]+)>/gm;function tp(e){return e.replace(H3,V3)}var G3=new Map;function V3(e,t){let n=ke[t];if(n===void 0){const i=G3.get(t);if(i!==void 0)n=ke[i],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tp(n)}var X3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(e){return e.replace(X3,k3)}function k3(e,t,n,i){let a="";for(let r=parseInt(t);r<parseInt(n);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Qg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var W3={[Au]:"SHADOWMAP_TYPE_PCF",[bo]:"SHADOWMAP_TYPE_VSM"};function Y3(e){return W3[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q3={[Ar]:"ENVMAP_TYPE_CUBE",[Xs]:"ENVMAP_TYPE_CUBE",[Vc]:"ENVMAP_TYPE_CUBE_UV"};function j3(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":q3[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var Z3={[Xs]:"ENVMAP_MODE_REFRACTION"};function K3(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Z3[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q3={[oy]:"ENVMAP_BLENDING_MULTIPLY",[LE]:"ENVMAP_BLENDING_MIX",[OE]:"ENVMAP_BLENDING_ADD"};function J3(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Q3[e.combine]||"ENVMAP_BLENDING_NONE"}function $3(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function eR(e,t,n,i){const a=e.getContext(),r=n.defines;let s=n.vertexShader,o=n.fragmentShader;const l=Y3(n),u=j3(n),h=K3(n),d=J3(n),c=$3(n),m=I3(n),y=B3(r),M=a.createProgram();let v,f,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ao).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ao).join(`
`),f.length>0&&(f+=`
`)):(v=[Qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),f=[Qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ni?"#define TONE_MAPPING":"",n.toneMapping!==Ni?ke.tonemapping_pars_fragment:"",n.toneMapping!==Ni?P3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,L3("linearToOutputTexel",n.outputColorSpace),z3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ao).join(`
`)),s=tp(s),s=jg(s,n),s=Zg(s,n),o=tp(o),o=jg(o,n),o=Zg(o,n),s=Kg(s),o=Kg(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",n.glslVersion===ig?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ig?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const g=p+v+s,S=p+f+o,R=Wg(a,a.VERTEX_SHADER,g),A=Wg(a,a.FRAGMENT_SHADER,S);a.attachShader(M,R),a.attachShader(M,A),n.index0AttributeName!==void 0?a.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function C(w){if(e.debug.checkShaderErrors){const V=a.getProgramInfoLog(M)||"",W=a.getShaderInfoLog(R)||"",N=a.getShaderInfoLog(A)||"",F=V.trim(),D=W.trim(),L=N.trim();let k=!0,Y=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,M,R,A);else{const ee=qg(a,R,"vertex"),me=qg(a,A,"fragment");rt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+ee+`
`+me)}else F!==""?Ne("WebGLProgram: Program Info Log:",F):(D===""||L==="")&&(Y=!1);Y&&(w.diagnostics={runnable:k,programLog:F,vertexShader:{log:D,prefix:v},fragmentShader:{log:L,prefix:f}})}a.deleteShader(R),a.deleteShader(A),_=new Ou(a,M),b=F3(a,M)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let z=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=a.getProgramParameter(M,w3)),z},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=D3++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=A,this}var tR=0,nR=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new iR(e),t.set(e,n)),n}},iR=class{constructor(e){this.id=tR++,this.code=e,this.usedTimes=0}};function aR(e){return e===Rr||e===hc||e===dc}function rR(e,t,n,i,a,r){const s=new Ny,o=new nR,l=new Set,u=[],h=new Map,d=i.logarithmicDepthBuffer;let c=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(_){return l.add(_),_===0?"uv":`uv${_}`}function M(_,b,z,w,V,W){const N=w.fog,F=V.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||D,L),Y=k&&k.mapping===Vc?k.image.height:null,ee=m[_.type];_.precision!==null&&(c=i.getMaxPrecision(_.precision),c!==_.precision&&Ne("WebGLProgram.getParameters:",_.precision,"not supported, using",c,"instead."));const me=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,le=me!==void 0?me.length:0;let ge=0;F.morphAttributes.position!==void 0&&(ge=1),F.morphAttributes.normal!==void 0&&(ge=2),F.morphAttributes.color!==void 0&&(ge=3);let Ue,q,ae,pe;if(ee){const Fe=Ei[ee];Ue=Fe.vertexShader,q=Fe.fragmentShader}else Ue=_.vertexShader,q=_.fragmentShader,o.update(_),ae=o.getVertexShaderID(_),pe=o.getFragmentShaderID(_);const _e=e.getRenderTarget(),De=e.state.buffers.depth.getReversed(),Ve=V.isInstancedMesh===!0,Pe=V.isBatchedMesh===!0,We=!!_.map,Ye=!!_.matcap,at=!!k,ze=!!_.aoMap,Yt=!!_.lightMap,Ct=!!_.bumpMap,wt=!!_.normalMap,O=!!_.displacementMap,$t=!!_.emissiveMap,Ze=!!_.metalnessMap,et=!!_.roughnessMap,de=_.anisotropy>0,se=_.clearcoat>0,ie=_.dispersion>0,T=_.iridescence>0,x=_.sheen>0,I=_.transmission>0,Z=de&&!!_.anisotropyMap,$=se&&!!_.clearcoatMap,ne=se&&!!_.clearcoatNormalMap,he=se&&!!_.clearcoatRoughnessMap,j=T&&!!_.iridescenceMap,Q=T&&!!_.iridescenceThicknessMap,ue=x&&!!_.sheenColorMap,Me=x&&!!_.sheenRoughnessMap,re=!!_.specularMap,ce=!!_.specularColorMap,Oe=!!_.specularIntensityMap,Ie=I&&!!_.transmissionMap,qe=I&&!!_.thicknessMap,U=!!_.gradientMap,fe=!!_.alphaMap,K=_.alphaTest>0,oe=!!_.alphaHash,Te=!!_.extensions;let te=Ni;_.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(te=e.toneMapping);const Re={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Ue,fragmentShader:q,defines:_.defines,customVertexShaderID:ae,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:c,batching:Pe,batchingColor:Pe&&V._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&V.instanceColor!==null,instancingMorph:Ve&&V.morphTexture!==null,outputColorSpace:_e===null?e.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:We,matcap:Ye,envMap:at,envMapMode:at&&k.mapping,envMapCubeUVHeight:Y,aoMap:ze,lightMap:Yt,bumpMap:Ct,normalMap:wt,displacementMap:O,emissiveMap:$t,normalMapObjectSpace:wt&&_.normalMapType===IE,normalMapTangentSpace:wt&&_.normalMapType===tg,packedNormalMap:wt&&_.normalMapType===tg&&aR(_.normalMap.format),metalnessMap:Ze,roughnessMap:et,anisotropy:de,anisotropyMap:Z,clearcoat:se,clearcoatMap:$,clearcoatNormalMap:ne,clearcoatRoughnessMap:he,dispersion:ie,iridescence:T,iridescenceMap:j,iridescenceThicknessMap:Q,sheen:x,sheenColorMap:ue,sheenRoughnessMap:Me,specularMap:re,specularColorMap:ce,specularIntensityMap:Oe,transmission:I,transmissionMap:Ie,thicknessMap:qe,gradientMap:U,opaque:_.transparent===!1&&_.blending===ws&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:K,alphaHash:oe,combine:_.combine,mapUv:We&&y(_.map.channel),aoMapUv:ze&&y(_.aoMap.channel),lightMapUv:Yt&&y(_.lightMap.channel),bumpMapUv:Ct&&y(_.bumpMap.channel),normalMapUv:wt&&y(_.normalMap.channel),displacementMapUv:O&&y(_.displacementMap.channel),emissiveMapUv:$t&&y(_.emissiveMap.channel),metalnessMapUv:Ze&&y(_.metalnessMap.channel),roughnessMapUv:et&&y(_.roughnessMap.channel),anisotropyMapUv:Z&&y(_.anisotropyMap.channel),clearcoatMapUv:$&&y(_.clearcoatMap.channel),clearcoatNormalMapUv:ne&&y(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&y(_.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&y(_.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&y(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&y(_.sheenColorMap.channel),sheenRoughnessMapUv:Me&&y(_.sheenRoughnessMap.channel),specularMapUv:re&&y(_.specularMap.channel),specularColorMapUv:ce&&y(_.specularColorMap.channel),specularIntensityMapUv:Oe&&y(_.specularIntensityMap.channel),transmissionMapUv:Ie&&y(_.transmissionMap.channel),thicknessMapUv:qe&&y(_.thicknessMap.channel),alphaMapUv:fe&&y(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(wt||de),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!F.attributes.uv&&(We||fe),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:De,skinning:V.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ge,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&z.length>0,shadowMapType:e.shadowMap.type,toneMapping:te,decodeVideoTexture:We&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===ct,decodeVideoTextureEmissive:$t&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ti,flipSided:_.side===wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Te&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&_.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function v(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const z in _.defines)b.push(z),b.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(f(b,_),p(b,_),b.push(e.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),_.push(s.mask)}function g(_){const b=m[_.type];let z;if(b){const w=Ei[b];z=wT.clone(w.uniforms)}else z=_.uniforms;return z}function S(_,b){let z=h.get(b);return z!==void 0?++z.usedTimes:(z=new eR(e,b,_,a),u.push(z),h.set(b,z)),z}function R(_){if(--_.usedTimes===0){const b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function C(){o.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:g,acquireProgram:S,releaseProgram:R,releaseShaderCache:A,programs:u,dispose:C}}function sR(){let e=new WeakMap;function t(s){return e.has(s)}function n(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:r}}function oR(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Jg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function $g(){const e=[];let t=0;const n=[],i=[],a=[];function r(){t=0,n.length=0,i.length=0,a.length=0}function s(c){let m=0;return c.isInstancedMesh&&(m+=2),c.isSkinnedMesh&&(m+=1),m}function o(c,m,y,M,v,f){let p=e[t];return p===void 0?(p={id:c.id,object:c,geometry:m,material:y,materialVariant:s(c),groupOrder:M,renderOrder:c.renderOrder,z:v,group:f},e[t]=p):(p.id=c.id,p.object=c,p.geometry=m,p.material=y,p.materialVariant=s(c),p.groupOrder=M,p.renderOrder=c.renderOrder,p.z=v,p.group=f),t++,p}function l(c,m,y,M,v,f){const p=o(c,m,y,M,v,f);y.transmission>0?i.push(p):y.transparent===!0?a.push(p):n.push(p)}function u(c,m,y,M,v,f){const p=o(c,m,y,M,v,f);y.transmission>0?i.unshift(p):y.transparent===!0?a.unshift(p):n.unshift(p)}function h(c,m){n.length>1&&n.sort(c||oR),i.length>1&&i.sort(m||Jg),a.length>1&&a.sort(m||Jg)}function d(){for(let c=t,m=e.length;c<m;c++){const y=e[c];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:a,init:r,push:l,unshift:u,finish:d,sort:h}}function lR(){let e=new WeakMap;function t(i,a){const r=e.get(i);let s;return r===void 0?(s=new $g,e.set(i,[s])):a>=r.length?(s=new $g,r.push(s)):s=r[a],s}function n(){e=new WeakMap}return{get:t,dispose:n}}function uR(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new B,color:new st};break;case"SpotLight":n={position:new B,direction:new B,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new st,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new st,groundColor:new st};break;case"RectAreaLight":n={color:new st,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function cR(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var fR=0;function hR(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function dR(e){const t=new uR,n=cR(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new B);const a=new B,r=new Wt,s=new Wt;function o(u){let h=0,d=0,c=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,y=0,M=0,v=0,f=0,p=0,g=0,S=0,R=0,A=0,C=0;u.sort(hR);for(let b=0,z=u.length;b<z;b++){const w=u[b],V=w.color,W=w.intensity,N=w.distance;let F=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Rr?F=w.shadow.map.texture:F=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=V.r*W,d+=V.g*W,c+=V.b*W;else if(w.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(w.sh.coefficients[D],W);C++}else if(w.isDirectionalLight){const D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const L=w.shadow,k=n.get(w);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=w.shadow.matrix,p++}i.directional[m]=D,m++}else if(w.isSpotLight){const D=t.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(V).multiplyScalar(W),D.distance=N,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,i.spot[M]=D;const L=w.shadow;if(w.map&&(i.spotLightMap[R]=w.map,R++,L.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[M]=L.matrix,w.castShadow){const k=n.get(w);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,i.spotShadow[M]=k,i.spotShadowMap[M]=F,S++}M++}else if(w.isRectAreaLight){const D=t.get(w);D.color.copy(V).multiplyScalar(W),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),i.rectArea[v]=D,v++}else if(w.isPointLight){const D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){const L=w.shadow,k=n.get(w);k.shadowIntensity=L.intensity,k.shadowBias=L.bias,k.shadowNormalBias=L.normalBias,k.shadowRadius=L.radius,k.shadowMapSize=L.mapSize,k.shadowCameraNear=L.camera.near,k.shadowCameraFar=L.camera.far,i.pointShadow[y]=k,i.pointShadowMap[y]=F,i.pointShadowMatrix[y]=w.shadow.matrix,g++}i.point[y]=D,y++}else if(w.isHemisphereLight){const D=t.get(w);D.skyColor.copy(w.color).multiplyScalar(W),D.groundColor.copy(w.groundColor).multiplyScalar(W),i.hemi[f]=D,f++}}v>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=c;const _=i.hash;(_.directionalLength!==m||_.pointLength!==y||_.spotLength!==M||_.rectAreaLength!==v||_.hemiLength!==f||_.numDirectionalShadows!==p||_.numPointShadows!==g||_.numSpotShadows!==S||_.numSpotMaps!==R||_.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=M,i.rectArea.length=v,i.point.length=y,i.hemi.length=f,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=S+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,_.directionalLength=m,_.pointLength=y,_.spotLength=M,_.rectAreaLength=v,_.hemiLength=f,_.numDirectionalShadows=p,_.numPointShadows=g,_.numSpotShadows=S,_.numSpotMaps=R,_.numLightProbes=C,i.version=fR++)}function l(u,h){let d=0,c=0,m=0,y=0,M=0;const v=h.matrixWorldInverse;for(let f=0,p=u.length;f<p;f++){const g=u[f];if(g.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(g.matrixWorld),a.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(v),d++}else if(g.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(g.matrixWorld),a.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(v),m++}else if(g.isRectAreaLight){const S=i.rectArea[y];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(v),s.identity(),r.copy(g.matrixWorld),r.premultiply(v),s.extractRotation(r),S.halfWidth.set(g.width*.5,0,0),S.halfHeight.set(0,g.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),y++}else if(g.isPointLight){const S=i.point[c];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(v),c++}else if(g.isHemisphereLight){const S=i.hemi[M];S.direction.setFromMatrixPosition(g.matrixWorld),S.direction.transformDirection(v),M++}}}return{setup:o,setupView:l,state:i}}function e0(e){const t=new dR(e),n=[],i=[],a=[];function r(c){d.camera=c,n.length=0,i.length=0,a.length=0}function s(c){n.push(c)}function o(c){i.push(c)}function l(c){a.push(c)}function u(){t.setup(n)}function h(c){t.setupView(n,c)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:u,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function pR(e){let t=new WeakMap;function n(a,r=0){const s=t.get(a);let o;return s===void 0?(o=new e0(e),t.set(a,[o])):r>=s.length?(o=new e0(e),s.push(o)):o=s[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var mR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gR=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],_R=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],t0=new Wt,So=new B,fh=new B;function SR(e,t,n){let i=new Hy;const a=new $e,r=new $e,s=new jt,o=new LT,l=new OT,u={},h=n.maxTextureSize,d={[Ja]:wn,[wn]:Ja,[Ti]:Ti},c=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:mR,fragmentShader:vR}),m=c.clone();m.defines.HORIZONTAL_PASS=1;const y=new Jt;y.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Fn(y,c),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let f=this.type;this.render=function(A,C,_){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===pE&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Au);const b=e.getRenderTarget(),z=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),V=e.state;V.setBlending(na),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const W=f!==this.type;W&&C.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=A.length;N<F;N++){const D=A[N],L=D.shadow;if(L===void 0){Ne("WebGLShadowMap:",D,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;a.copy(L.mapSize);const k=L.getFrameExtents();a.multiply(k),r.copy(L.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/k.x),a.x=r.x*k.x,L.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/k.y),a.y=r.y*k.y,L.mapSize.y=r.y));const Y=e.state.buffers.depth.getReversed();if(L.camera._reversedDepth=Y,L.map===null||W===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===bo){if(D.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Li(a.x,a.y,{format:Rr,type:ua,minFilter:vn,magFilter:vn,generateMipmaps:!1}),L.map.texture.name=D.name+".shadowMap",L.map.depthTexture=new ks(a.x,a.y,wi),L.map.depthTexture.name=D.name+".shadowMapDepth",L.map.depthTexture.format=ca,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=cn,L.map.depthTexture.magFilter=cn}else D.isPointLight?(L.map=new tM(a.x),L.map.depthTexture=new ET(a.x,Oi)):(L.map=new Li(a.x,a.y),L.map.depthTexture=new ks(a.x,a.y,Oi)),L.map.depthTexture.name=D.name+".shadowMap",L.map.depthTexture.format=ca,this.type===Au?(L.map.depthTexture.compareFunction=Y?hm:fm,L.map.depthTexture.minFilter=vn,L.map.depthTexture.magFilter=vn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=cn,L.map.depthTexture.magFilter=cn);L.camera.updateProjectionMatrix()}const ee=L.map.isWebGLCubeRenderTarget?6:1;for(let me=0;me<ee;me++){if(L.map.isWebGLCubeRenderTarget)e.setRenderTarget(L.map,me),e.clear();else{me===0&&(e.setRenderTarget(L.map),e.clear());const le=L.getViewport(me);s.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),V.viewport(s)}if(D.isPointLight){const le=L.camera,ge=L.matrix,Ue=D.distance||le.far;Ue!==le.far&&(le.far=Ue,le.updateProjectionMatrix()),So.setFromMatrixPosition(D.matrixWorld),le.position.copy(So),fh.copy(le.position),fh.add(gR[me]),le.up.copy(_R[me]),le.lookAt(fh),le.updateMatrixWorld(),ge.makeTranslation(-So.x,-So.y,-So.z),t0.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),L._frustum.setFromProjectionMatrix(t0,le.coordinateSystem,le.reversedDepth)}else L.updateMatrices(D);i=L.getFrustum(),S(C,_,L.camera,D,this.type)}L.isPointLightShadow!==!0&&this.type===bo&&p(L,_),L.needsUpdate=!1}f=this.type,v.needsUpdate=!1,e.setRenderTarget(b,z,w)};function p(A,C){const _=t.update(M);c.defines.VSM_SAMPLES!==A.blurSamples&&(c.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,c.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Li(a.x,a.y,{format:Rr,type:ua})),c.uniforms.shadow_pass.value=A.map.depthTexture,c.uniforms.resolution.value=A.mapSize,c.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(C,null,_,c,M,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(C,null,_,m,M,null)}function g(A,C,_,b){let z=null;const w=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)z=w;else if(z=_.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const V=z.uuid,W=C.uuid;let N=u[V];N===void 0&&(N={},u[V]=N);let F=N[W];F===void 0&&(F=z.clone(),N[W]=F,C.addEventListener("dispose",R)),z=F}if(z.visible=C.visible,z.wireframe=C.wireframe,b===bo?z.side=C.shadowSide!==null?C.shadowSide:C.side:z.side=C.shadowSide!==null?C.shadowSide:d[C.side],z.alphaMap=C.alphaMap,z.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,z.map=C.map,z.clipShadows=C.clipShadows,z.clippingPlanes=C.clippingPlanes,z.clipIntersection=C.clipIntersection,z.displacementMap=C.displacementMap,z.displacementScale=C.displacementScale,z.displacementBias=C.displacementBias,z.wireframeLinewidth=C.wireframeLinewidth,z.linewidth=C.linewidth,_.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const V=e.properties.get(z);V.light=_}return z}function S(A,C,_,b,z){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===bo)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);const W=t.update(A),N=A.material;if(Array.isArray(N)){const F=W.groups;for(let D=0,L=F.length;D<L;D++){const k=F[D],Y=N[k.materialIndex];if(Y&&Y.visible){const ee=g(A,Y,b,z);A.onBeforeShadow(e,A,C,_,W,ee,k),e.renderBufferDirect(_,null,W,ee,A,k),A.onAfterShadow(e,A,C,_,W,ee,k)}}}else if(N.visible){const F=g(A,N,b,z);A.onBeforeShadow(e,A,C,_,W,F,null),e.renderBufferDirect(_,null,W,F,A,null),A.onAfterShadow(e,A,C,_,W,F,null)}}const V=A.children;for(let W=0,N=V.length;W<N;W++)S(V[W],C,_,b,z)}function R(A){A.target.removeEventListener("dispose",R);for(const _ in u){const b=u[_],z=A.target.uuid;z in b&&(b[z].dispose(),delete b[z])}}}function yR(e,t){function n(){let U=!1;const fe=new jt;let K=null;const oe=new jt(0,0,0,0);return{setMask:function(Te){K!==Te&&!U&&(e.colorMask(Te,Te,Te,Te),K=Te)},setLocked:function(Te){U=Te},setClear:function(Te,te,Re,Fe,Ft){Ft===!0&&(Te*=Fe,te*=Fe,Re*=Fe),fe.set(Te,te,Re,Fe),oe.equals(fe)===!1&&(e.clearColor(Te,te,Re,Fe),oe.copy(fe))},reset:function(){U=!1,K=null,oe.set(-1,0,0,0)}}}function i(){let U=!1,fe=!1,K=null,oe=null,Te=null;return{setReversed:function(te){if(fe!==te){const Re=t.get("EXT_clip_control");te?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),fe=te;const Fe=Te;Te=null,this.setClear(Fe)}},getReversed:function(){return fe},setTest:function(te){te?_e(e.DEPTH_TEST):De(e.DEPTH_TEST)},setMask:function(te){K!==te&&!U&&(e.depthMask(te),K=te)},setFunc:function(te){if(fe&&(te=qE[te]),oe!==te){switch(te){case fd:e.depthFunc(e.NEVER);break;case hd:e.depthFunc(e.ALWAYS);break;case dd:e.depthFunc(e.LESS);break;case Vs:e.depthFunc(e.LEQUAL);break;case pd:e.depthFunc(e.EQUAL);break;case md:e.depthFunc(e.GEQUAL);break;case vd:e.depthFunc(e.GREATER);break;case gd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=te}},setLocked:function(te){U=te},setClear:function(te){Te!==te&&(Te=te,fe&&(te=1-te),e.clearDepth(te))},reset:function(){U=!1,K=null,oe=null,Te=null,fe=!1}}}function a(){let U=!1,fe=null,K=null,oe=null,Te=null,te=null,Re=null,Fe=null,Ft=null;return{setTest:function(dt){U||(dt?_e(e.STENCIL_TEST):De(e.STENCIL_TEST))},setMask:function(dt){fe!==dt&&!U&&(e.stencilMask(dt),fe=dt)},setFunc:function(dt,Si,ci){(K!==dt||oe!==Si||Te!==ci)&&(e.stencilFunc(dt,Si,ci),K=dt,oe=Si,Te=ci)},setOp:function(dt,Si,ci){(te!==dt||Re!==Si||Fe!==ci)&&(e.stencilOp(dt,Si,ci),te=dt,Re=Si,Fe=ci)},setLocked:function(dt){U=dt},setClear:function(dt){Ft!==dt&&(e.clearStencil(dt),Ft=dt)},reset:function(){U=!1,fe=null,K=null,oe=null,Te=null,te=null,Re=null,Fe=null,Ft=null}}}const r=new n,s=new i,o=new a,l=new WeakMap,u=new WeakMap;let h={},d={},c={},m=new WeakMap,y=[],M=null,v=!1,f=null,p=null,g=null,S=null,R=null,A=null,C=null,_=new st(0,0,0),b=0,z=!1,w=null,V=null,W=null,N=null,F=null;const D=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,k=0;const Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(Y)[1]),L=k>=1):Y.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),L=k>=2);let ee=null,me={};const le=e.getParameter(e.SCISSOR_BOX),ge=e.getParameter(e.VIEWPORT),Ue=new jt().fromArray(le),q=new jt().fromArray(ge);function ae(U,fe,K,oe){const Te=new Uint8Array(4),te=e.createTexture();e.bindTexture(U,te),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<K;Re++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(fe,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,Te):e.texImage2D(fe+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Te);return te}const pe={};pe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),pe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),pe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),_e(e.DEPTH_TEST),s.setFunc(Vs),Ct(!1),wt(Jv),_e(e.CULL_FACE),ze(na);function _e(U){h[U]!==!0&&(e.enable(U),h[U]=!0)}function De(U){h[U]!==!1&&(e.disable(U),h[U]=!1)}function Ve(U,fe){return c[U]!==fe?(e.bindFramebuffer(U,fe),c[U]=fe,U===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=fe),U===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=fe),!0):!1}function Pe(U,fe){let K=y,oe=!1;if(U){K=m.get(fe),K===void 0&&(K=[],m.set(fe,K));const Te=U.textures;if(K.length!==Te.length||K[0]!==e.COLOR_ATTACHMENT0){for(let te=0,Re=Te.length;te<Re;te++)K[te]=e.COLOR_ATTACHMENT0+te;K.length=Te.length,oe=!0}}else K[0]!==e.BACK&&(K[0]=e.BACK,oe=!0);oe&&e.drawBuffers(K)}function We(U){return M!==U?(e.useProgram(U),M=U,!0):!1}const Ye={[hr]:e.FUNC_ADD,[vE]:e.FUNC_SUBTRACT,[gE]:e.FUNC_REVERSE_SUBTRACT};Ye[_E]=e.MIN,Ye[SE]=e.MAX;const at={[yE]:e.ZERO,[ME]:e.ONE,[xE]:e.SRC_COLOR,[ud]:e.SRC_ALPHA,[CE]:e.SRC_ALPHA_SATURATE,[AE]:e.DST_COLOR,[TE]:e.DST_ALPHA,[EE]:e.ONE_MINUS_SRC_COLOR,[cd]:e.ONE_MINUS_SRC_ALPHA,[RE]:e.ONE_MINUS_DST_COLOR,[bE]:e.ONE_MINUS_DST_ALPHA,[wE]:e.CONSTANT_COLOR,[DE]:e.ONE_MINUS_CONSTANT_COLOR,[UE]:e.CONSTANT_ALPHA,[NE]:e.ONE_MINUS_CONSTANT_ALPHA};function ze(U,fe,K,oe,Te,te,Re,Fe,Ft,dt){if(U===na){v===!0&&(De(e.BLEND),v=!1);return}if(v===!1&&(_e(e.BLEND),v=!0),U!==mE){if(U!==f||dt!==z){if((p!==hr||R!==hr)&&(e.blendEquation(e.FUNC_ADD),p=hr,R=hr),dt)switch(U){case ws:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $n:e.blendFunc(e.ONE,e.ONE);break;case $v:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case eg:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:rt("WebGLState: Invalid blending: ",U);break}else switch(U){case ws:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $n:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $v:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eg:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",U);break}g=null,S=null,A=null,C=null,_.set(0,0,0),b=0,f=U,z=dt}return}Te=Te||fe,te=te||K,Re=Re||oe,(fe!==p||Te!==R)&&(e.blendEquationSeparate(Ye[fe],Ye[Te]),p=fe,R=Te),(K!==g||oe!==S||te!==A||Re!==C)&&(e.blendFuncSeparate(at[K],at[oe],at[te],at[Re]),g=K,S=oe,A=te,C=Re),(Fe.equals(_)===!1||Ft!==b)&&(e.blendColor(Fe.r,Fe.g,Fe.b,Ft),_.copy(Fe),b=Ft),f=U,z=!1}function Yt(U,fe){U.side===Ti?De(e.CULL_FACE):_e(e.CULL_FACE);let K=U.side===wn;fe&&(K=!K),Ct(K),U.blending===ws&&U.transparent===!1?ze(na):ze(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);const oe=U.stencilWrite;o.setTest(oe),oe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$t(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):De(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(U){w!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),w=U)}function wt(U){U!==hE?(_e(e.CULL_FACE),U!==V&&(U===Jv?e.cullFace(e.BACK):U===dE?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):De(e.CULL_FACE),V=U}function O(U){U!==W&&(L&&e.lineWidth(U),W=U)}function $t(U,fe,K){U?(_e(e.POLYGON_OFFSET_FILL),(N!==fe||F!==K)&&(N=fe,F=K,s.getReversed()&&(fe=-fe),e.polygonOffset(fe,K))):De(e.POLYGON_OFFSET_FILL)}function Ze(U){U?_e(e.SCISSOR_TEST):De(e.SCISSOR_TEST)}function et(U){U===void 0&&(U=e.TEXTURE0+D-1),ee!==U&&(e.activeTexture(U),ee=U)}function de(U,fe,K){K===void 0&&(ee===null?K=e.TEXTURE0+D-1:K=ee);let oe=me[K];oe===void 0&&(oe={type:void 0,texture:void 0},me[K]=oe),(oe.type!==U||oe.texture!==fe)&&(ee!==K&&(e.activeTexture(K),ee=K),e.bindTexture(U,fe||pe[U]),oe.type=U,oe.texture=fe)}function se(){const U=me[ee];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ie(){try{e.compressedTexImage2D(...arguments)}catch(U){rt("WebGLState:",U)}}function T(){try{e.compressedTexImage3D(...arguments)}catch(U){rt("WebGLState:",U)}}function x(){try{e.texSubImage2D(...arguments)}catch(U){rt("WebGLState:",U)}}function I(){try{e.texSubImage3D(...arguments)}catch(U){rt("WebGLState:",U)}}function Z(){try{e.compressedTexSubImage2D(...arguments)}catch(U){rt("WebGLState:",U)}}function $(){try{e.compressedTexSubImage3D(...arguments)}catch(U){rt("WebGLState:",U)}}function ne(){try{e.texStorage2D(...arguments)}catch(U){rt("WebGLState:",U)}}function he(){try{e.texStorage3D(...arguments)}catch(U){rt("WebGLState:",U)}}function j(){try{e.texImage2D(...arguments)}catch(U){rt("WebGLState:",U)}}function Q(){try{e.texImage3D(...arguments)}catch(U){rt("WebGLState:",U)}}function ue(U){return d[U]!==void 0?d[U]:e.getParameter(U)}function Me(U,fe){d[U]!==fe&&(e.pixelStorei(U,fe),d[U]=fe)}function re(U){Ue.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),Ue.copy(U))}function ce(U){q.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function Oe(U,fe){let K=u.get(fe);K===void 0&&(K=new WeakMap,u.set(fe,K));let oe=K.get(U);oe===void 0&&(oe=e.getUniformBlockIndex(fe,U.name),K.set(U,oe))}function Ie(U,fe){const oe=u.get(fe).get(U);l.get(fe)!==oe&&(e.uniformBlockBinding(fe,oe,U.__bindingPointIndex),l.set(fe,oe))}function qe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},ee=null,me={},c={},m=new WeakMap,y=[],M=null,v=!1,f=null,p=null,g=null,S=null,R=null,A=null,C=null,_=new st(0,0,0),b=0,z=!1,w=null,V=null,W=null,N=null,F=null,Ue.set(0,0,e.canvas.width,e.canvas.height),q.set(0,0,e.canvas.width,e.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:_e,disable:De,bindFramebuffer:Ve,drawBuffers:Pe,useProgram:We,setBlending:ze,setMaterial:Yt,setFlipSided:Ct,setCullFace:wt,setLineWidth:O,setPolygonOffset:$t,setScissorTest:Ze,activeTexture:et,bindTexture:de,unbindTexture:se,compressedTexImage2D:ie,compressedTexImage3D:T,texImage2D:j,texImage3D:Q,pixelStorei:Me,getParameter:ue,updateUBOMapping:Oe,uniformBlockBinding:Ie,texStorage2D:ne,texStorage3D:he,texSubImage2D:x,texSubImage3D:I,compressedTexSubImage2D:Z,compressedTexSubImage3D:$,scissor:re,viewport:ce,reset:qe}}function MR(e,t,n,i,a,r,s){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $e,h=new WeakMap,d=new Set;let c;const m=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(T,x){return y?new OffscreenCanvas(T,x):gc("canvas")}function v(T,x,I){let Z=1;const $=ie(T);if(($.width>I||$.height>I)&&(Z=I/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const ne=Math.floor(Z*$.width),he=Math.floor(Z*$.height);c===void 0&&(c=M(ne,he));const j=x?M(ne,he):c;return j.width=ne,j.height=he,j.getContext("2d").drawImage(T,0,0,ne,he),Ne("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ne+"x"+he+")."),j}else return"data"in T&&Ne("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function f(T){return T.generateMipmaps}function p(T){e.generateMipmap(T)}function g(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(T,x,I,Z,$,ne=!1){if(T!==null){if(e[T]!==void 0)return e[T];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he;Z&&(he=t.get("EXT_texture_norm16"),he||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=x;if(x===e.RED&&(I===e.FLOAT&&(j=e.R32F),I===e.HALF_FLOAT&&(j=e.R16F),I===e.UNSIGNED_BYTE&&(j=e.R8),I===e.UNSIGNED_SHORT&&he&&(j=he.R16_EXT),I===e.SHORT&&he&&(j=he.R16_SNORM_EXT)),x===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(j=e.R8UI),I===e.UNSIGNED_SHORT&&(j=e.R16UI),I===e.UNSIGNED_INT&&(j=e.R32UI),I===e.BYTE&&(j=e.R8I),I===e.SHORT&&(j=e.R16I),I===e.INT&&(j=e.R32I)),x===e.RG&&(I===e.FLOAT&&(j=e.RG32F),I===e.HALF_FLOAT&&(j=e.RG16F),I===e.UNSIGNED_BYTE&&(j=e.RG8),I===e.UNSIGNED_SHORT&&he&&(j=he.RG16_EXT),I===e.SHORT&&he&&(j=he.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(j=e.RG8UI),I===e.UNSIGNED_SHORT&&(j=e.RG16UI),I===e.UNSIGNED_INT&&(j=e.RG32UI),I===e.BYTE&&(j=e.RG8I),I===e.SHORT&&(j=e.RG16I),I===e.INT&&(j=e.RG32I)),x===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(j=e.RGB8UI),I===e.UNSIGNED_SHORT&&(j=e.RGB16UI),I===e.UNSIGNED_INT&&(j=e.RGB32UI),I===e.BYTE&&(j=e.RGB8I),I===e.SHORT&&(j=e.RGB16I),I===e.INT&&(j=e.RGB32I)),x===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),I===e.UNSIGNED_INT&&(j=e.RGBA32UI),I===e.BYTE&&(j=e.RGBA8I),I===e.SHORT&&(j=e.RGBA16I),I===e.INT&&(j=e.RGBA32I)),x===e.RGB&&(I===e.UNSIGNED_SHORT&&he&&(j=he.RGB16_EXT),I===e.SHORT&&he&&(j=he.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),x===e.RGBA){const Q=ne?mc:tt.getTransfer($);I===e.FLOAT&&(j=e.RGBA32F),I===e.HALF_FLOAT&&(j=e.RGBA16F),I===e.UNSIGNED_BYTE&&(j=Q===ct?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&he&&(j=he.RGBA16_EXT),I===e.SHORT&&he&&(j=he.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function R(T,x){let I;return T?x===null||x===Oi||x===nl?I=e.DEPTH24_STENCIL8:x===wi?I=e.DEPTH32F_STENCIL8:x===tl&&(I=e.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Oi||x===nl?I=e.DEPTH_COMPONENT24:x===wi?I=e.DEPTH_COMPONENT32F:x===tl&&(I=e.DEPTH_COMPONENT16),I}function A(T,x){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==vn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function C(T){const x=T.target;x.removeEventListener("dispose",C),b(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&d.delete(x)}function _(T){const x=T.target;x.removeEventListener("dispose",_),w(x)}function b(T){const x=i.get(T);if(x.__webglInit===void 0)return;const I=T.source,Z=m.get(I);if(Z){const $=Z[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&z(T),Object.keys(Z).length===0&&m.delete(I)}i.remove(T)}function z(T){const x=i.get(T);e.deleteTexture(x.__webglTexture);const I=T.source,Z=m.get(I);delete Z[x.__cacheKey],s.memory.textures--}function w(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let $=0;$<x.__webglFramebuffer[Z].length;$++)e.deleteFramebuffer(x.__webglFramebuffer[Z][$]);else e.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)e.deleteFramebuffer(x.__webglFramebuffer[Z]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const I=T.textures;for(let Z=0,$=I.length;Z<$;Z++){const ne=i.get(I[Z]);ne.__webglTexture&&(e.deleteTexture(ne.__webglTexture),s.memory.textures--),i.remove(I[Z])}i.remove(T)}let V=0;function W(){V=0}function N(){return V}function F(T){V=T}function D(){const T=V;return T>=a.maxTextures&&Ne("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),V+=1,T}function L(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function k(T,x){const I=i.get(T);if(T.isVideoTexture&&de(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&I.__version!==T.version){const Z=T.image;if(Z===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{De(I,T,x);return}}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+x)}function Y(T,x){const I=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version){De(I,T,x);return}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+x)}function ee(T,x){const I=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version){De(I,T,x);return}n.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+x)}function me(T,x){const I=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&I.__version!==T.version){Ve(I,T,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+x)}const le={[_d]:e.REPEAT,[Ji]:e.CLAMP_TO_EDGE,[Sd]:e.MIRRORED_REPEAT},ge={[cn]:e.NEAREST,[PE]:e.NEAREST_MIPMAP_NEAREST,[zl]:e.NEAREST_MIPMAP_LINEAR,[vn]:e.LINEAR,[Nf]:e.LINEAR_MIPMAP_NEAREST,[pr]:e.LINEAR_MIPMAP_LINEAR},Ue={[BE]:e.NEVER,[XE]:e.ALWAYS,[FE]:e.LESS,[fm]:e.LEQUAL,[HE]:e.EQUAL,[hm]:e.GEQUAL,[GE]:e.GREATER,[VE]:e.NOTEQUAL};function q(T,x){if(x.type===wi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===vn||x.magFilter===Nf||x.magFilter===zl||x.magFilter===pr||x.minFilter===vn||x.minFilter===Nf||x.minFilter===zl||x.minFilter===pr)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,le[x.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,le[x.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,le[x.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,ge[x.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,ge[x.minFilter]),x.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,Ue[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===cn||x.minFilter!==zl&&x.minFilter!==pr||x.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const I=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ae(T,x){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",C));const Z=x.source;let $=m.get(Z);$===void 0&&($={},m.set(Z,$));const ne=L(x);if(ne!==T.__cacheKey){$[ne]===void 0&&($[ne]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,I=!0),$[ne].usedTimes++;const he=$[T.__cacheKey];he!==void 0&&($[T.__cacheKey].usedTimes--,he.usedTimes===0&&z(x)),T.__cacheKey=ne,T.__webglTexture=$[ne].texture}return I}function pe(T,x,I){return Math.floor(Math.floor(T/I)/x)}function _e(T,x,I,Z){const ne=T.updateRanges;if(ne.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,I,Z,x.data);else{ne.sort((Me,re)=>Me.start-re.start);let he=0;for(let Me=1;Me<ne.length;Me++){const re=ne[he],ce=ne[Me],Oe=re.start+re.count,Ie=pe(ce.start,x.width,4),qe=pe(re.start,x.width,4);ce.start<=Oe+1&&Ie===qe&&pe(ce.start+ce.count-1,x.width,4)===Ie?re.count=Math.max(re.count,ce.start+ce.count-re.start):(++he,ne[he]=ce)}ne.length=he+1;const j=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),ue=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let Me=0,re=ne.length;Me<re;Me++){const ce=ne[Me],Oe=Math.floor(ce.start/4),Ie=Math.ceil(ce.count/4),qe=Oe%x.width,U=Math.floor(Oe/x.width),fe=Ie,K=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(e.UNPACK_SKIP_ROWS,U),n.texSubImage2D(e.TEXTURE_2D,0,qe,U,fe,K,I,Z,x.data)}T.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,j),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,ue)}}function De(T,x,I){let Z=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=e.TEXTURE_3D);const $=ae(T,x),ne=x.source;n.bindTexture(Z,T.__webglTexture,e.TEXTURE0+I);const he=i.get(ne);if(ne.version!==he.__version||$===!0){if(n.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const K=tt.getPrimaries(tt.workingColorSpace),oe=x.colorSpace===Da?null:tt.getPrimaries(x.colorSpace),Te=x.colorSpace===Da||K===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=v(x.image,!1,a.maxTextureSize);Q=se(x,Q);const ue=r.convert(x.format,x.colorSpace),Me=r.convert(x.type);let re=S(x.internalFormat,ue,Me,x.normalized,x.colorSpace,x.isVideoTexture);q(Z,x);let ce;const Oe=x.mipmaps,Ie=x.isVideoTexture!==!0,qe=he.__version===void 0||$===!0,U=ne.dataReady,fe=A(x,Q);if(x.isDepthTexture)re=R(x.format===mr,x.type),qe&&(Ie?n.texStorage2D(e.TEXTURE_2D,1,re,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,re,Q.width,Q.height,0,ue,Me,null));else if(x.isDataTexture)if(Oe.length>0){Ie&&qe&&n.texStorage2D(e.TEXTURE_2D,fe,re,Oe[0].width,Oe[0].height);for(let K=0,oe=Oe.length;K<oe;K++)ce=Oe[K],Ie?U&&n.texSubImage2D(e.TEXTURE_2D,K,0,0,ce.width,ce.height,ue,Me,ce.data):n.texImage2D(e.TEXTURE_2D,K,re,ce.width,ce.height,0,ue,Me,ce.data);x.generateMipmaps=!1}else Ie?(qe&&n.texStorage2D(e.TEXTURE_2D,fe,re,Q.width,Q.height),U&&_e(x,Q,ue,Me)):n.texImage2D(e.TEXTURE_2D,0,re,Q.width,Q.height,0,ue,Me,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ie&&qe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,re,Oe[0].width,Oe[0].height,Q.depth);for(let K=0,oe=Oe.length;K<oe;K++)if(ce=Oe[K],x.format!==gi)if(ue!==null)if(Ie){if(U)if(x.layerUpdates.size>0){const Te=Ng(ce.width,ce.height,x.format,x.type);for(const te of x.layerUpdates){const Re=ce.data.subarray(te*Te/ce.data.BYTES_PER_ELEMENT,(te+1)*Te/ce.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,te,ce.width,ce.height,1,ue,Re)}x.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,ce.width,ce.height,Q.depth,ue,ce.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,K,re,ce.width,ce.height,Q.depth,0,ce.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?U&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,ce.width,ce.height,Q.depth,ue,Me,ce.data):n.texImage3D(e.TEXTURE_2D_ARRAY,K,re,ce.width,ce.height,Q.depth,0,ue,Me,ce.data)}else{Ie&&qe&&n.texStorage2D(e.TEXTURE_2D,fe,re,Oe[0].width,Oe[0].height);for(let K=0,oe=Oe.length;K<oe;K++)ce=Oe[K],x.format!==gi?ue!==null?Ie?U&&n.compressedTexSubImage2D(e.TEXTURE_2D,K,0,0,ce.width,ce.height,ue,ce.data):n.compressedTexImage2D(e.TEXTURE_2D,K,re,ce.width,ce.height,0,ce.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?U&&n.texSubImage2D(e.TEXTURE_2D,K,0,0,ce.width,ce.height,ue,Me,ce.data):n.texImage2D(e.TEXTURE_2D,K,re,ce.width,ce.height,0,ue,Me,ce.data)}else if(x.isDataArrayTexture)if(Ie){if(qe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,re,Q.width,Q.height,Q.depth),U)if(x.layerUpdates.size>0){const K=Ng(Q.width,Q.height,x.format,x.type);for(const oe of x.layerUpdates){const Te=Q.data.subarray(oe*K/Q.data.BYTES_PER_ELEMENT,(oe+1)*K/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,oe,Q.width,Q.height,1,ue,Me,Te)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ue,Me,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,re,Q.width,Q.height,Q.depth,0,ue,Me,Q.data);else if(x.isData3DTexture)Ie?(qe&&n.texStorage3D(e.TEXTURE_3D,fe,re,Q.width,Q.height,Q.depth),U&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ue,Me,Q.data)):n.texImage3D(e.TEXTURE_3D,0,re,Q.width,Q.height,Q.depth,0,ue,Me,Q.data);else if(x.isFramebufferTexture){if(qe)if(Ie)n.texStorage2D(e.TEXTURE_2D,fe,re,Q.width,Q.height);else{let K=Q.width,oe=Q.height;for(let Te=0;Te<fe;Te++)n.texImage2D(e.TEXTURE_2D,Te,re,K,oe,0,ue,Me,null),K>>=1,oe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){const K=e.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),Q.parentNode!==K){K.appendChild(Q),d.add(x),K.onpaint=Fe=>{const Ft=Fe.changedElements;for(const dt of d)Ft.includes(dt.image)&&(dt.needsUpdate=!0)},K.requestPaint();return}const oe=0,Te=e.RGBA,te=e.RGBA,Re=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,oe,Te,te,Re,Q),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Ie&&qe){const K=ie(Oe[0]);n.texStorage2D(e.TEXTURE_2D,fe,re,K.width,K.height)}for(let K=0,oe=Oe.length;K<oe;K++)ce=Oe[K],Ie?U&&n.texSubImage2D(e.TEXTURE_2D,K,0,0,ue,Me,ce):n.texImage2D(e.TEXTURE_2D,K,re,ue,Me,ce);x.generateMipmaps=!1}else if(Ie){if(qe){const K=ie(Q);n.texStorage2D(e.TEXTURE_2D,fe,re,K.width,K.height)}U&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Me,Q)}else n.texImage2D(e.TEXTURE_2D,0,re,ue,Me,Q);f(x)&&p(Z),he.__version=ne.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ve(T,x,I){if(x.image.length!==6)return;const Z=ae(T,x),$=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+I);const ne=i.get($);if($.version!==ne.__version||Z===!0){n.activeTexture(e.TEXTURE0+I);const he=tt.getPrimaries(tt.workingColorSpace),j=x.colorSpace===Da?null:tt.getPrimaries(x.colorSpace),Q=x.colorSpace===Da||he===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ue=x.isCompressedTexture||x.image[0].isCompressedTexture,Me=x.image[0]&&x.image[0].isDataTexture,re=[];for(let te=0;te<6;te++)!ue&&!Me?re[te]=v(x.image[te],!0,a.maxCubemapSize):re[te]=Me?x.image[te].image:x.image[te],re[te]=se(x,re[te]);const ce=re[0],Oe=r.convert(x.format,x.colorSpace),Ie=r.convert(x.type),qe=S(x.internalFormat,Oe,Ie,x.normalized,x.colorSpace),U=x.isVideoTexture!==!0,fe=ne.__version===void 0||Z===!0,K=$.dataReady;let oe=A(x,ce);q(e.TEXTURE_CUBE_MAP,x);let Te;if(ue){U&&fe&&n.texStorage2D(e.TEXTURE_CUBE_MAP,oe,qe,ce.width,ce.height);for(let te=0;te<6;te++){Te=re[te].mipmaps;for(let Re=0;Re<Te.length;Re++){const Fe=Te[Re];x.format!==gi?Oe!==null?U?K&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,Fe.width,Fe.height,Oe,Fe.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,qe,Fe.width,Fe.height,0,Fe.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?K&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,Fe.width,Fe.height,Oe,Ie,Fe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,qe,Fe.width,Fe.height,0,Oe,Ie,Fe.data)}}}else{if(Te=x.mipmaps,U&&fe){Te.length>0&&oe++;const te=ie(re[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,oe,qe,te.width,te.height)}for(let te=0;te<6;te++)if(Me){U?K&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,re[te].width,re[te].height,Oe,Ie,re[te].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,qe,re[te].width,re[te].height,0,Oe,Ie,re[te].data);for(let Re=0;Re<Te.length;Re++){const Ft=Te[Re].image[te].image;U?K&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,Ft.width,Ft.height,Oe,Ie,Ft.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,qe,Ft.width,Ft.height,0,Oe,Ie,Ft.data)}}else{U?K&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Oe,Ie,re[te]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,qe,Oe,Ie,re[te]);for(let Re=0;Re<Te.length;Re++){const Fe=Te[Re];U?K&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,Oe,Ie,Fe.image[te]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,qe,Oe,Ie,Fe.image[te])}}}f(x)&&p(e.TEXTURE_CUBE_MAP),ne.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Pe(T,x,I,Z,$,ne){const he=r.convert(I.format,I.colorSpace),j=r.convert(I.type),Q=S(I.internalFormat,he,j,I.normalized,I.colorSpace),ue=i.get(x),Me=i.get(I);if(Me.__renderTarget=x,!ue.__hasExternalTextures){const re=Math.max(1,x.width>>ne),ce=Math.max(1,x.height>>ne);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,ne,Q,re,ce,x.depth,0,he,j,null):n.texImage2D($,ne,Q,re,ce,0,he,j,null)}n.bindFramebuffer(e.FRAMEBUFFER,T),et(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,$,Me.__webglTexture,0,Ze(x)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,$,Me.__webglTexture,ne),n.bindFramebuffer(e.FRAMEBUFFER,null)}function We(T,x,I){if(e.bindRenderbuffer(e.RENDERBUFFER,T),x.depthBuffer){const Z=x.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,ne=R(x.stencilBuffer,$),he=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(x),ne,x.width,x.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(x),ne,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,ne,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,T)}else{const Z=x.textures;for(let $=0;$<Z.length;$++){const ne=Z[$],he=r.convert(ne.format,ne.colorSpace),j=r.convert(ne.type),Q=S(ne.internalFormat,he,j,ne.normalized,ne.colorSpace);et(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(x),Q,x.width,x.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(x),Q,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,Q,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ye(T,x,I){const Z=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(x.depthTexture);if($.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z){if($.__webglInit===void 0&&($.__webglInit=!0,x.depthTexture.addEventListener("dispose",C)),$.__webglTexture===void 0){$.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),q(e.TEXTURE_CUBE_MAP,x.depthTexture);const ue=r.convert(x.depthTexture.format),Me=r.convert(x.depthTexture.type);let re;x.depthTexture.format===ca?re=e.DEPTH_COMPONENT24:x.depthTexture.format===mr&&(re=e.DEPTH24_STENCIL8);for(let ce=0;ce<6;ce++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,re,x.width,x.height,0,ue,Me,null)}}else k(x.depthTexture,0);const ne=$.__webglTexture,he=Ze(x),j=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,Q=x.depthTexture.format===mr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===ca)et(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,j,ne,0,he):e.framebufferTexture2D(e.FRAMEBUFFER,Q,j,ne,0);else if(x.depthTexture.format===mr)et(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,j,ne,0,he):e.framebufferTexture2D(e.FRAMEBUFFER,Q,j,ne,0);else throw new Error("Unknown depthTexture format")}function at(T){const x=i.get(T),I=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=Z}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(I)for(let Z=0;Z<6;Z++)Ye(x.__webglFramebuffer[Z],T,Z);else{const Z=T.texture.mipmaps;Z&&Z.length>0?Ye(x.__webglFramebuffer[0],T,0):Ye(x.__webglFramebuffer,T,0)}else if(I){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=e.createRenderbuffer(),We(x.__webglDepthbuffer[Z],T,!1);else{const $=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=x.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ne)}}else{const Z=T.texture.mipmaps;if(Z&&Z.length>0?n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),We(x.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ne)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ze(T,x,I){const Z=i.get(T);x!==void 0&&Pe(Z.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&at(T)}function Yt(T){const x=T.texture,I=i.get(T),Z=i.get(x);T.addEventListener("dispose",_);const $=T.textures,ne=T.isWebGLCubeRenderTarget===!0,he=$.length>1;if(he||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=x.version,s.memory.textures++),ne){I.__webglFramebuffer=[];for(let j=0;j<6;j++)if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer[j]=[];for(let Q=0;Q<x.mipmaps.length;Q++)I.__webglFramebuffer[j][Q]=e.createFramebuffer()}else I.__webglFramebuffer[j]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer=[];for(let j=0;j<x.mipmaps.length;j++)I.__webglFramebuffer[j]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(he)for(let j=0,Q=$.length;j<Q;j++){const ue=i.get($[j]);ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture(),s.memory.textures++)}if(T.samples>0&&et(T)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let j=0;j<$.length;j++){const Q=$[j];I.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[j]);const ue=r.convert(Q.format,Q.colorSpace),Me=r.convert(Q.type),re=S(Q.internalFormat,ue,Me,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),ce=Ze(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,re,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,I.__webglColorRenderbuffer[j])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),We(I.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),q(e.TEXTURE_CUBE_MAP,x);for(let j=0;j<6;j++)if(x.mipmaps&&x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Pe(I.__webglFramebuffer[j][Q],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Pe(I.__webglFramebuffer[j],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);f(x)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(he){for(let j=0,Q=$.length;j<Q;j++){const ue=$[j],Me=i.get(ue);let re=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(re=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(re,Me.__webglTexture),q(re,ue),Pe(I.__webglFramebuffer,T,ue,e.COLOR_ATTACHMENT0+j,re,0),f(ue)&&p(re)}n.unbindTexture()}else{let j=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(j,Z.__webglTexture),q(j,x),x.mipmaps&&x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Pe(I.__webglFramebuffer[Q],T,x,e.COLOR_ATTACHMENT0,j,Q);else Pe(I.__webglFramebuffer,T,x,e.COLOR_ATTACHMENT0,j,0);f(x)&&p(j),n.unbindTexture()}T.depthBuffer&&at(T)}function Ct(T){const x=T.textures;for(let I=0,Z=x.length;I<Z;I++){const $=x[I];if(f($)){const ne=g(T),he=i.get($).__webglTexture;n.bindTexture(ne,he),p(ne),n.unbindTexture()}}}const wt=[],O=[];function $t(T){if(T.samples>0){if(et(T)===!1){const x=T.textures,I=T.width,Z=T.height;let $=e.COLOR_BUFFER_BIT;const ne=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=i.get(T),j=x.length>1;if(j)for(let ue=0;ue<x.length;ue++)n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);const Q=T.texture.mipmaps;Q&&Q.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ue=0;ue<x.length;ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);const Me=i.get(x[ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Me,0)}e.blitFramebuffer(0,0,I,Z,0,0,I,Z,$,e.NEAREST),l===!0&&(wt.length=0,O.length=0,wt.push(e.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.resolveDepthBuffer===!1&&(wt.push(ne),O.push(ne),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,O)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,wt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let ue=0;ue<x.length;ue++){n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);const Me=i.get(x[ue]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,Me,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function Ze(T){return Math.min(a.maxSamples,T.samples)}function et(T){const x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function de(T){const x=s.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function se(T,x){const I=T.colorSpace,Z=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==pc&&I!==Da&&(tt.getTransfer(I)===ct?(Z!==gi||$!==ai)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",I)),x}function ie(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=D,this.resetTextureUnits=W,this.getTextureUnits=N,this.setTextureUnits=F,this.setTexture2D=k,this.setTexture2DArray=Y,this.setTexture3D=ee,this.setTextureCube=me,this.rebindTextures=ze,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=et,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function xR(e,t){function n(i,a=Da){let r;const s=tt.getTransfer(a);if(i===ai)return e.UNSIGNED_BYTE;if(i===sm)return e.UNSIGNED_SHORT_4_4_4_4;if(i===om)return e.UNSIGNED_SHORT_5_5_5_1;if(i===_y)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Sy)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===vy)return e.BYTE;if(i===gy)return e.SHORT;if(i===tl)return e.UNSIGNED_SHORT;if(i===rm)return e.INT;if(i===Oi)return e.UNSIGNED_INT;if(i===wi)return e.FLOAT;if(i===ua)return e.HALF_FLOAT;if(i===yy)return e.ALPHA;if(i===My)return e.RGB;if(i===gi)return e.RGBA;if(i===ca)return e.DEPTH_COMPONENT;if(i===mr)return e.DEPTH_STENCIL;if(i===xy)return e.RED;if(i===lm)return e.RED_INTEGER;if(i===Rr)return e.RG;if(i===um)return e.RG_INTEGER;if(i===cm)return e.RGBA_INTEGER;if(i===Ru||i===Cu||i===wu||i===Du)if(s===ct)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ru)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Du)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ru)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Du)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yd||i===Md||i===xd||i===Ed)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Md)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ed)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Td||i===bd||i===Ad||i===Rd||i===Cd||i===hc||i===wd)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Td||i===bd)return s===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ad)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rd)return r.COMPRESSED_R11_EAC;if(i===Cd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hc)return r.COMPRESSED_RG11_EAC;if(i===wd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dd||i===Ud||i===Nd||i===Ld||i===Od||i===Pd||i===zd||i===Id||i===Bd||i===Fd||i===Hd||i===Gd||i===Vd||i===Xd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ud)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ld)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Od)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Id)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xd)return s===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kd||i===Wd||i===Yd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===kd)return s===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qd||i===jd||i===dc||i===Zd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nl?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var ER=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bR=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Vy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Mn({vertexShader:ER,fragmentShader:TR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fn(new Yy(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},AR=class extends Pr{constructor(e,t){super();const n=this;let i=null,a=1,r=null,s="local-floor",o=1,l=null,u=null,h=null,d=null,c=null,m=null;const y=typeof XRWebGLBinding<"u",M=new bR,v={},f=t.getContextAttributes();let p=null,g=null;const S=[],R=[],A=new $e;let C=null;const _=new ei;_.viewport=new jt;const b=new ei;b.viewport=new jt;const z=[_,b],w=new zT;let V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ae=S[q];return ae===void 0&&(ae=new Hf,S[q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(q){let ae=S[q];return ae===void 0&&(ae=new Hf,S[q]=ae),ae.getGripSpace()},this.getHand=function(q){let ae=S[q];return ae===void 0&&(ae=new Hf,S[q]=ae),ae.getHandSpace()};function N(q){const ae=R.indexOf(q.inputSource);if(ae===-1)return;const pe=S[ae];pe!==void 0&&(pe.update(q.inputSource,q.frame,l||r),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",D);for(let q=0;q<S.length;q++){const ae=R[q];ae!==null&&(R[q]=null,S[q].disconnect(ae))}V=null,W=null,M.reset();for(const q in v)delete v[q];e.setRenderTarget(p),c=null,d=null,h=null,i=null,g=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",F),i.addEventListener("inputsourceschange",D),f.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,_e=null,De=null;f.depth&&(De=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=f.stencil?mr:ca,_e=f.stencil?nl:Oi);const Ve={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Ve),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new Li(d.textureWidth,d.textureHeight,{format:gi,type:ai,depthTexture:new ks(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};c=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),g=new Li(c.framebufferWidth,c.framebufferHeight,{format:gi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(s),Ue.setContext(i),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function D(q){for(let ae=0;ae<q.removed.length;ae++){const pe=q.removed[ae],_e=R.indexOf(pe);_e>=0&&(R[_e]=null,S[_e].disconnect(pe))}for(let ae=0;ae<q.added.length;ae++){const pe=q.added[ae];let _e=R.indexOf(pe);if(_e===-1){for(let Ve=0;Ve<S.length;Ve++)if(Ve>=R.length){R.push(pe),_e=Ve;break}else if(R[Ve]===null){R[Ve]=pe,_e=Ve;break}if(_e===-1)break}const De=S[_e];De&&De.connect(pe)}}const L=new B,k=new B;function Y(q,ae,pe){L.setFromMatrixPosition(ae.matrixWorld),k.setFromMatrixPosition(pe.matrixWorld);const _e=L.distanceTo(k),De=ae.projectionMatrix.elements,Ve=pe.projectionMatrix.elements,Pe=De[14]/(De[10]-1),We=De[14]/(De[10]+1),Ye=(De[9]+1)/De[5],at=(De[9]-1)/De[5],ze=(De[8]-1)/De[0],Yt=(Ve[8]+1)/Ve[0],Ct=Pe*ze,wt=Pe*Yt,O=_e/(-ze+Yt),$t=O*-ze;if(ae.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX($t),q.translateZ(O),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),De[10]===-1)q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const Ze=Pe+O,et=We+O,de=Ct-$t,se=wt+(_e-$t),ie=Ye*We/et*Ze,T=at*We/et*Ze;q.projectionMatrix.makePerspective(de,se,ie,T,Ze,et),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ee(q,ae){ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ae=q.near,pe=q.far;M.texture!==null&&(M.depthNear>0&&(ae=M.depthNear),M.depthFar>0&&(pe=M.depthFar)),w.near=b.near=_.near=ae,w.far=b.far=_.far=pe,(V!==w.near||W!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),V=w.near,W=w.far),w.layers.mask=q.layers.mask|6,_.layers.mask=w.layers.mask&-5,b.layers.mask=w.layers.mask&-3;const _e=q.parent,De=w.cameras;ee(w,_e);for(let Ve=0;Ve<De.length;Ve++)ee(De[Ve],_e);De.length===2?Y(w,_,b):w.projectionMatrix.copy(_.projectionMatrix),me(q,w,_e)};function me(q,ae,pe){pe===null?q.matrix.copy(ae.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ae.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Jd*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&c===null))return o},this.setFoveation=function(q){o=q,d!==null&&(d.fixedFoveation=q),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=q)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(w)},this.getCameraTexture=function(q){return v[q]};let le=null;function ge(q,ae){if(u=ae.getViewerPose(l||r),m=ae,u!==null){const pe=u.views;c!==null&&(e.setRenderTargetFramebuffer(g,c.framebuffer),e.setRenderTarget(g));let _e=!1;pe.length!==w.cameras.length&&(w.cameras.length=0,_e=!0);for(let We=0;We<pe.length;We++){const Ye=pe[We];let at=null;if(c!==null)at=c.getViewport(Ye);else{const Yt=h.getViewSubImage(d,Ye);at=Yt.viewport,We===0&&(e.setRenderTargetTextures(g,Yt.colorTexture,Yt.depthStencilTexture),e.setRenderTarget(g))}let ze=z[We];ze===void 0&&(ze=new ei,ze.layers.enable(We),ze.viewport=new jt,z[We]=ze),ze.matrix.fromArray(Ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(at.x,at.y,at.width,at.height),We===0&&(w.matrix.copy(ze.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),_e===!0&&w.cameras.push(ze)}const De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=n.getBinding();const We=h.getDepthInformation(pe[0]);We&&We.isValid&&We.texture&&M.init(We,i.renderState)}if(De&&De.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let We=0;We<pe.length;We++){const Ye=pe[We].camera;if(Ye){let at=v[Ye];at||(at=new Vy,v[Ye]=at);const ze=h.getCameraImage(Ye);at.sourceTexture=ze}}}}for(let pe=0;pe<S.length;pe++){const _e=R[pe],De=S[pe];_e!==null&&De!==void 0&&De.update(_e,ae,l||r)}le&&le(q,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}const Ue=new $y;Ue.setAnimationLoop(ge),this.setAnimationLoop=function(q){le=q},this.dispose=function(){}}},RR=new Wt,sM=new Xe;sM.set(-1,0,0,0,1,0,0,0,1);function CR(e,t){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,Ky(e)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function a(v,f,p,g,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(v,f):f.isMeshLambertMaterial?(r(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(v,f),d(v,f)):f.isMeshPhongMaterial?(r(v,f),h(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(v,f),c(v,f),f.isMeshPhysicalMaterial&&m(v,f,S)):f.isMeshMatcapMaterial?(r(v,f),y(v,f)):f.isMeshDepthMaterial?r(v,f):f.isMeshDistanceMaterial?(r(v,f),M(v,f)):f.isMeshNormalMaterial?r(v,f):f.isLineBasicMaterial?(s(v,f),f.isLineDashedMaterial&&o(v,f)):f.isPointsMaterial?l(v,f,p,g):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===wn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===wn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const p=t.get(f),g=p.envMap,S=p.envMapRotation;g&&(v.envMap.value=g,v.envMapRotation.value.setFromMatrix4(RR.makeRotationFromEuler(S)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(sM),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function s(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function o(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,p,g){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*p,v.scale.value=g*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function h(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function d(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function c(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function m(v,f,p){v.ior.value=f.ior,f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=p.texture,v.transmissionSamplerSize.value.set(p.width,p.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const p=t.get(f).light;v.referencePosition.value.setFromMatrixPosition(p.matrixWorld),v.nearDistance.value=p.shadow.camera.near,v.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function wR(e,t,n,i){let a={},r={},s=[];const o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(p,g){const S=g.program;i.uniformBlockBinding(p,S)}function u(p,g){let S=a[p.id];S===void 0&&(y(p),S=h(p),a[p.id]=S,p.addEventListener("dispose",v));const R=g.program;i.updateUBOMapping(p,R);const A=t.render.frame;r[p.id]!==A&&(c(p),r[p.id]=A)}function h(p){const g=d();p.__bindingPointIndex=g;const S=e.createBuffer(),R=p.__size,A=p.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,R,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,g,S),S}function d(){for(let p=0;p<o;p++)if(s.indexOf(p)===-1)return s.push(p),p;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(p){const g=a[p.id],S=p.uniforms,R=p.__cache;e.bindBuffer(e.UNIFORM_BUFFER,g);for(let A=0,C=S.length;A<C;A++){const _=Array.isArray(S[A])?S[A]:[S[A]];for(let b=0,z=_.length;b<z;b++){const w=_[b];if(m(w,A,b,R)===!0){const V=w.__offset,W=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let F=0;F<W.length;F++){const D=W[F],L=M(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,e.bufferSubData(e.UNIFORM_BUFFER,V+N,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):ArrayBuffer.isView(D)?w.__data.set(new D.constructor(D.buffer,D.byteOffset,w.__data.length)):(D.toArray(w.__data,N),N+=L.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(p,g,S,R){const A=p.value,C=g+"_"+S;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:ArrayBuffer.isView(A)?R[C]=A.slice():R[C]=A.clone(),!0;{const _=R[C];if(typeof A=="number"||typeof A=="boolean"){if(_!==A)return R[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(_.equals(A)===!1)return _.copy(A),!0}}return!1}function y(p){const g=p.uniforms;let S=0;const R=16;for(let C=0,_=g.length;C<_;C++){const b=Array.isArray(g[C])?g[C]:[g[C]];for(let z=0,w=b.length;z<w;z++){const V=b[z],W=Array.isArray(V.value)?V.value:[V.value];for(let N=0,F=W.length;N<F;N++){const D=W[N],L=M(D),k=S%R,Y=k%L.boundary,ee=k+Y;S+=Y,ee!==0&&R-ee<L.storage&&(S+=R-ee),V.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=S,S+=L.storage}}}const A=S%R;return A>0&&(S+=R-A),p.__size=S,p.__cache={},this}function M(p){const g={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(g.boundary=4,g.storage=4):p.isVector2?(g.boundary=8,g.storage=8):p.isVector3||p.isColor?(g.boundary=16,g.storage=12):p.isVector4?(g.boundary=16,g.storage=16):p.isMatrix3?(g.boundary=48,g.storage=48):p.isMatrix4?(g.boundary=64,g.storage=64):p.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(g.boundary=16,g.storage=p.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",p),g}function v(p){const g=p.target;g.removeEventListener("dispose",v);const S=s.indexOf(g.__bindingPointIndex);s.splice(S,1),e.deleteBuffer(a[g.id]),delete a[g.id],delete r[g.id]}function f(){for(const p in a)e.deleteBuffer(a[p]);s=[],a={},r={}}return{bind:l,update:u,dispose:f}}var DR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function UR(){return xi===null&&(xi=new vT(DR,16,16,Rr,ua),xi.name="DFG_LUT",xi.minFilter=vn,xi.magFilter=vn,xi.wrapS=Ji,xi.wrapT=Ji,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var NR=class{constructor(e={}){const{canvas:t=WE(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:c=ai}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const y=c,M=new Set([cm,um,lm]),v=new Set([ai,Oi,tl,nl,sm,om]),f=new Uint32Array(4),p=new Int32Array(4),g=new B;let S=null,R=null;const A=[],C=[];let _=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let z=!1,w=null;this._outputColorSpace=Rn;let V=0,W=0,N=null,F=-1,D=null;const L=new jt,k=new jt;let Y=null;const ee=new st(0);let me=0,le=t.width,ge=t.height,Ue=1,q=null,ae=null;const pe=new jt(0,0,le,ge),_e=new jt(0,0,le,ge);let De=!1;const Ve=new Hy;let Pe=!1,We=!1;const Ye=new Wt,at=new B,ze=new jt,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function wt(){return N===null?Ue:1}let O=n;function $t(E,P){return t.getContext(E,P)}try{const E={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${am}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",te,!1),t.addEventListener("webglcontextcreationerror",Re,!1),O===null){const P="webgl2";if(O=$t(P,E),O===null)throw $t(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw rt("WebGLRenderer: "+E.message),E}let Ze,et,de,se,ie,T,x,I,Z,$,ne,he,j,Q,ue,Me,re,ce,Oe,Ie,qe,U,fe;function K(){Ze=new U2(O),Ze.init(),qe=new xR(O,Ze),et=new E2(O,Ze,e,qe),de=new yR(O,Ze),et.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),se=new O2(O),ie=new sR,T=new MR(O,Ze,de,ie,et,qe,se),x=new D2(b),I=new BT(O),U=new M2(O,I),Z=new N2(O,I,se,U),$=new z2(O,Z,I,U,se),ce=new P2(O,et,T),ue=new T2(ie),ne=new rR(b,x,Ze,et,U,ue),he=new CR(b,ie),j=new lR,Q=new pR(Ze),re=new y2(b,x,de,$,m,o),Me=new SR(b,$,et),fe=new wR(O,se,et,de),Oe=new x2(O,Ze,se),Ie=new L2(O,Ze,se),se.programs=ne.programs,b.capabilities=et,b.extensions=Ze,b.properties=ie,b.renderLists=j,b.shadowMap=Me,b.state=de,b.info=se}K(),y!==ai&&(_=new B2(y,t.width,t.height,i,a));const oe=new AR(b,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=Ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(E){E!==void 0&&(Ue=E,this.setSize(le,ge,!1))},this.getSize=function(E){return E.set(le,ge)},this.setSize=function(E,P,X=!0){if(oe.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}le=E,ge=P,t.width=Math.floor(E*Ue),t.height=Math.floor(P*Ue),X===!0&&(t.style.width=E+"px",t.style.height=P+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,E,P)},this.getDrawingBufferSize=function(E){return E.set(le*Ue,ge*Ue).floor()},this.setDrawingBufferSize=function(E,P,X){le=E,ge=P,Ue=X,t.width=Math.floor(E*X),t.height=Math.floor(P*X),this.setViewport(0,0,E,P)},this.setEffects=function(E){if(y===ai){rt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let P=0;P<E.length;P++)if(E[P].isOutputPass===!0){Ne("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(pe)},this.setViewport=function(E,P,X,H){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,P,X,H),de.viewport(L.copy(pe).multiplyScalar(Ue).round())},this.getScissor=function(E){return E.copy(_e)},this.setScissor=function(E,P,X,H){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,P,X,H),de.scissor(k.copy(_e).multiplyScalar(Ue).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(E){de.setScissorTest(De=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(E=!0,P=!0,X=!0){let H=0;if(E){let G=!1;if(N!==null){const ye=N.texture.format;G=M.has(ye)}if(G){const ye=N.texture.type,Ee=v.has(ye),Se=re.getClearColor(),be=re.getClearAlpha(),Ce=Se.r,He=Se.g,je=Se.b;Ee?(f[0]=Ce,f[1]=He,f[2]=je,f[3]=be,O.clearBufferuiv(O.COLOR,0,f)):(p[0]=Ce,p[1]=He,p[2]=je,p[3]=be,O.clearBufferiv(O.COLOR,0,p))}else H|=O.COLOR_BUFFER_BIT}P&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),w=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),re.dispose(),j.dispose(),Q.dispose(),ie.dispose(),x.dispose(),$.dispose(),U.dispose(),fe.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",vm),oe.removeEventListener("sessionend",gm),tr.stop()};function Te(E){E.preventDefault(),_c("WebGLRenderer: Context Lost."),z=!0}function te(){_c("WebGLRenderer: Context Restored."),z=!1;const E=se.autoReset,P=Me.enabled,X=Me.autoUpdate,H=Me.needsUpdate,G=Me.type;K(),se.autoReset=E,Me.enabled=P,Me.autoUpdate=X,Me.needsUpdate=H,Me.type=G}function Re(E){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fe(E){const P=E.target;P.removeEventListener("dispose",Fe),Ft(P)}function Ft(E){dt(E),ie.remove(E)}function dt(E){const P=ie.get(E).programs;P!==void 0&&(P.forEach(function(X){ne.releaseProgram(X)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,P,X,H,G,ye){P===null&&(P=Yt);const Ee=G.isMesh&&G.matrixWorld.determinant()<0,Se=uM(E,P,X,H,G);de.setMaterial(H,Ee);let be=X.index,Ce=1;if(H.wireframe===!0){if(be=Z.getWireframeAttribute(X),be===void 0)return;Ce=2}const He=X.drawRange,je=X.attributes.position;let we=He.start*Ce,pt=(He.start+He.count)*Ce;ye!==null&&(we=Math.max(we,ye.start*Ce),pt=Math.min(pt,(ye.start+ye.count)*Ce)),be!==null?(we=Math.max(we,0),pt=Math.min(pt,be.count)):je!=null&&(we=Math.max(we,0),pt=Math.min(pt,je.count));const Pt=pt-we;if(Pt<0||Pt===1/0)return;U.setup(G,H,Se,X,be);let Nt,_t=Oe;if(be!==null&&(Nt=I.get(be),_t=Ie,_t.setIndex(Nt)),G.isMesh)H.wireframe===!0?(de.setLineWidth(H.wireframeLinewidth*wt()),_t.setMode(O.LINES)):_t.setMode(O.TRIANGLES);else if(G.isLine){let dn=H.linewidth;dn===void 0&&(dn=1),de.setLineWidth(dn*wt()),G.isLineSegments?_t.setMode(O.LINES):G.isLineLoop?_t.setMode(O.LINE_LOOP):_t.setMode(O.LINE_STRIP)}else G.isPoints?_t.setMode(O.POINTS):G.isSprite&&_t.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))_t.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const dn=G._multiDrawStarts,xe=G._multiDrawCounts,Nn=G._multiDrawCount,ot=be?I.get(be).bytesPerElement:1,Yn=ie.get(H).currentProgram.getUniforms();for(let yi=0;yi<Nn;yi++)Yn.setValue(O,"_gl_DrawID",yi),_t.render(dn[yi]/ot,xe[yi])}else if(G.isInstancedMesh)_t.renderInstances(we,Pt,G.count);else if(X.isInstancedBufferGeometry){const dn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,xe=Math.min(X.instanceCount,dn);_t.renderInstances(we,Pt,xe)}else _t.render(we,Pt)};function Si(E,P,X){E.transparent===!0&&E.side===Ti&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,Sl(E,P,X),E.side=Ja,E.needsUpdate=!0,Sl(E,P,X),E.side=Ti):Sl(E,P,X)}this.compile=function(E,P,X=null){X===null&&(X=E),R=Q.get(X),R.init(P),C.push(R),X.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(R.pushLight(G),G.castShadow&&R.pushShadow(G))}),E!==X&&E.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(R.pushLight(G),G.castShadow&&R.pushShadow(G))}),R.setupLights();const H=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ye=G.material;if(ye)if(Array.isArray(ye))for(let Ee=0;Ee<ye.length;Ee++){const Se=ye[Ee];Si(Se,X,G),H.add(Se)}else Si(ye,X,G),H.add(ye)}),R=C.pop(),H},this.compileAsync=function(E,P,X=null){const H=this.compile(E,P,X);return new Promise(G=>{function ye(){if(H.forEach(function(Ee){ie.get(Ee).currentProgram.isReady()&&H.delete(Ee)}),H.size===0){G(E);return}setTimeout(ye,10)}Ze.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ci=null;function oM(E){ci&&ci(E)}function vm(){tr.stop()}function gm(){tr.start()}const tr=new $y;tr.setAnimationLoop(oM),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(E){ci=E,oe.setAnimationLoop(E),E===null?tr.stop():tr.start()},oe.addEventListener("sessionstart",vm),oe.addEventListener("sessionend",gm),this.render=function(E,P){if(P!==void 0&&P.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;w!==null&&w.renderStart(E,P);const X=oe.enabled===!0&&oe.isPresenting===!0,H=_!==null&&(N===null||X)&&_.begin(b,N);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(P),P=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,P,N),R=Q.get(E,C.length),R.init(P),R.state.textureUnits=T.getTextureUnits(),C.push(R),Ye.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Ve.setFromProjectionMatrix(Ye,Di,P.reversedDepth),We=this.localClippingEnabled,Pe=ue.init(this.clippingPlanes,We),S=j.get(E,A.length),S.init(),A.push(S),oe.enabled===!0&&oe.isPresenting===!0){const Ee=b.xr.getDepthSensingMesh();Ee!==null&&Wc(Ee,P,-1/0,b.sortObjects)}Wc(E,P,0,b.sortObjects),S.finish(),b.sortObjects===!0&&S.sort(q,ae),Ct=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ct&&re.addToRenderList(S,E),this.info.render.frame++,Pe===!0&&ue.beginShadows();const G=R.state.shadowsArray;if(Me.render(G,E,P),Pe===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&_.hasRenderPass())===!1){const Ee=S.opaque,Se=S.transmissive;if(R.setupLights(),P.isArrayCamera){const be=P.cameras;if(Se.length>0)for(let Ce=0,He=be.length;Ce<He;Ce++){const je=be[Ce];Sm(Ee,Se,E,je)}Ct&&re.render(E);for(let Ce=0,He=be.length;Ce<He;Ce++){const je=be[Ce];_m(S,E,je,je.viewport)}}else Se.length>0&&Sm(Ee,Se,E,P),Ct&&re.render(E),_m(S,E,P)}N!==null&&W===0&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),H&&_.end(b),E.isScene===!0&&E.onAfterRender(b,E,P),U.resetDefaultState(),F=-1,D=null,C.pop(),C.length>0?(R=C[C.length-1],T.setTextureUnits(R.state.textureUnits),Pe===!0&&ue.setGlobalState(b.clippingPlanes,R.state.camera)):R=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,w!==null&&w.renderEnd()};function Wc(E,P,X,H){if(E.visible===!1)return;if(E.layers.test(P.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(P);else if(E.isLightProbeGrid)R.pushLightProbeGrid(E);else if(E.isLight)R.pushLight(E),E.castShadow&&R.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ve.intersectsSprite(E)){H&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ye);const Ee=$.update(E),Se=E.material;Se.visible&&S.push(E,Ee,Se,X,ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ve.intersectsObject(E))){const Ee=$.update(E),Se=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ze.copy(Ee.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(Ye)),Array.isArray(Se)){const be=Ee.groups;for(let Ce=0,He=be.length;Ce<He;Ce++){const je=be[Ce],we=Se[je.materialIndex];we&&we.visible&&S.push(E,Ee,we,X,ze.z,je)}}else Se.visible&&S.push(E,Ee,Se,X,ze.z,null)}}const ye=E.children;for(let Ee=0,Se=ye.length;Ee<Se;Ee++)Wc(ye[Ee],P,X,H)}function _m(E,P,X,H){const{opaque:G,transmissive:ye,transparent:Ee}=E;R.setupLightsView(X),Pe===!0&&ue.setGlobalState(b.clippingPlanes,X),H&&de.viewport(L.copy(H)),G.length>0&&_l(G,P,X),ye.length>0&&_l(ye,P,X),Ee.length>0&&_l(Ee,P,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Sm(E,P,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[H.id]===void 0){const we=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[H.id]=new Li(1,1,{generateMipmaps:!0,type:we?ua:ai,minFilter:pr,samples:Math.max(4,et.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const ye=R.state.transmissionRenderTarget[H.id],Ee=H.viewport||L;ye.setSize(Ee.z*b.transmissionResolutionScale,Ee.w*b.transmissionResolutionScale);const Se=b.getRenderTarget(),be=b.getActiveCubeFace(),Ce=b.getActiveMipmapLevel();b.setRenderTarget(ye),b.getClearColor(ee),me=b.getClearAlpha(),me<1&&b.setClearColor(16777215,.5),b.clear(),Ct&&re.render(X);const He=b.toneMapping;b.toneMapping=Ni;const je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),R.setupLightsView(H),Pe===!0&&ue.setGlobalState(b.clippingPlanes,H),_l(E,X,H),T.updateMultisampleRenderTarget(ye),T.updateRenderTargetMipmap(ye),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let pt=0,Pt=P.length;pt<Pt;pt++){const Nt=P[pt],{object:_t,geometry:dn,material:xe,group:Nn}=Nt;if(xe.side===Ti&&_t.layers.test(H.layers)){const ot=xe.side;xe.side=wn,xe.needsUpdate=!0,ym(_t,X,H,dn,xe,Nn),xe.side=ot,xe.needsUpdate=!0,we=!0}}we===!0&&(T.updateMultisampleRenderTarget(ye),T.updateRenderTargetMipmap(ye))}b.setRenderTarget(Se,be,Ce),b.setClearColor(ee,me),je!==void 0&&(H.viewport=je),b.toneMapping=He}function _l(E,P,X){const H=P.isScene===!0?P.overrideMaterial:null;for(let G=0,ye=E.length;G<ye;G++){const Ee=E[G],{object:Se,geometry:be,group:Ce}=Ee;let He=Ee.material;He.allowOverride===!0&&H!==null&&(He=H),Se.layers.test(X.layers)&&ym(Se,P,X,be,He,Ce)}}function ym(E,P,X,H,G,ye){E.onBeforeRender(b,P,X,H,G,ye),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(b,P,X,H,E,ye),G.transparent===!0&&G.side===Ti&&G.forceSinglePass===!1?(G.side=wn,G.needsUpdate=!0,b.renderBufferDirect(X,P,H,G,E,ye),G.side=Ja,G.needsUpdate=!0,b.renderBufferDirect(X,P,H,G,E,ye),G.side=Ti):b.renderBufferDirect(X,P,H,G,E,ye),E.onAfterRender(b,P,X,H,G,ye)}function Sl(E,P,X){P.isScene!==!0&&(P=Yt);const H=ie.get(E),G=R.state.lights,ye=R.state.shadowsArray,Ee=G.state.version,Se=ne.getParameters(E,G.state,ye,P,X,R.state.lightProbeGridArray),be=ne.getProgramCacheKey(Se);let Ce=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?P.environment:null,H.fog=P.fog;const He=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=x.get(E.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&E.envMap===null?P.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",Fe),Ce=new Map,H.programs=Ce);let je=Ce.get(be);if(je!==void 0){if(H.currentProgram===je&&H.lightsStateVersion===Ee)return xm(E,Se),je}else Se.uniforms=ne.getUniforms(E),w!==null&&E.isNodeMaterial&&w.build(E,X,Se),E.onBeforeCompile(Se,b),je=ne.acquireProgram(Se,be),Ce.set(be,je),H.uniforms=Se.uniforms;const we=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=ue.uniform),xm(E,Se),H.needsLights=fM(E),H.lightsStateVersion=Ee,H.needsLights&&(we.ambientLightColor.value=G.state.ambient,we.lightProbe.value=G.state.probe,we.directionalLights.value=G.state.directional,we.directionalLightShadows.value=G.state.directionalShadow,we.spotLights.value=G.state.spot,we.spotLightShadows.value=G.state.spotShadow,we.rectAreaLights.value=G.state.rectArea,we.ltc_1.value=G.state.rectAreaLTC1,we.ltc_2.value=G.state.rectAreaLTC2,we.pointLights.value=G.state.point,we.pointLightShadows.value=G.state.pointShadow,we.hemisphereLights.value=G.state.hemi,we.directionalShadowMatrix.value=G.state.directionalShadowMatrix,we.spotLightMatrix.value=G.state.spotLightMatrix,we.spotLightMap.value=G.state.spotLightMap,we.pointShadowMatrix.value=G.state.pointShadowMatrix),H.lightProbeGrid=R.state.lightProbeGridArray.length>0,H.currentProgram=je,H.uniformsList=null,je}function Mm(E){if(E.uniformsList===null){const P=E.currentProgram.getUniforms();E.uniformsList=Ou.seqWithValue(P.seq,E.uniforms)}return E.uniformsList}function xm(E,P){const X=ie.get(E);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function lM(E,P){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;g.setFromMatrixPosition(P.matrixWorld);for(let X=0,H=E.length;X<H;X++){const G=E[X];if(G.texture!==null&&G.boundingBox.containsPoint(g))return G}return null}function uM(E,P,X,H,G){P.isScene!==!0&&(P=Yt),T.resetTextureUnits();const ye=P.fog,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?P.environment:null,Se=N===null?b.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:tt.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ce=x.get(H.envMap||Ee,be),He=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!X.morphAttributes.position,pt=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color;let Nt=Ni;H.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Nt=b.toneMapping);const _t=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dn=_t!==void 0?_t.length:0,xe=ie.get(H),Nn=R.state.lights;if(Pe===!0&&(We===!0||E!==D)){const Mt=E===D&&H.id===F;ue.setState(H,E,Mt)}let ot=!1;H.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==Nn.state.version||xe.outputColorSpace!==Se||G.isBatchedMesh&&xe.batching===!1||!G.isBatchedMesh&&xe.batching===!0||G.isBatchedMesh&&xe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&xe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&xe.instancing===!1||!G.isInstancedMesh&&xe.instancing===!0||G.isSkinnedMesh&&xe.skinning===!1||!G.isSkinnedMesh&&xe.skinning===!0||G.isInstancedMesh&&xe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&xe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&xe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&xe.instancingMorph===!1&&G.morphTexture!==null||xe.envMap!==Ce||H.fog===!0&&xe.fog!==ye||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ue.numPlanes||xe.numIntersection!==ue.numIntersection)||xe.vertexAlphas!==He||xe.vertexTangents!==je||xe.morphTargets!==we||xe.morphNormals!==pt||xe.morphColors!==Pt||xe.toneMapping!==Nt||xe.morphTargetsCount!==dn||!!xe.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(ot=!0):(ot=!0,xe.__version=H.version);let Yn=xe.currentProgram;ot===!0&&(Yn=Sl(H,P,G),w&&H.isNodeMaterial&&w.onUpdateProgram(H,Yn,xe));let yi=!1,ha=!1,Ir=!1;const St=Yn.getUniforms(),zt=xe.uniforms;if(de.useProgram(Yn.program)&&(yi=!0,ha=!0,Ir=!0),H.id!==F&&(F=H.id,ha=!0),xe.needsLights){const Mt=lM(R.state.lightProbeGridArray,G);xe.lightProbeGrid!==Mt&&(xe.lightProbeGrid=Mt,ha=!0)}if(yi||D!==E){de.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),St.setValue(O,"projectionMatrix",E.projectionMatrix),St.setValue(O,"viewMatrix",E.matrixWorldInverse);const pa=St.map.cameraPosition;pa!==void 0&&pa.setValue(O,at.setFromMatrixPosition(E.matrixWorld)),et.logarithmicDepthBuffer&&St.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&St.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),D!==E&&(D=E,ha=!0,Ir=!0)}if(xe.needsLights&&(Nn.state.directionalShadowMap.length>0&&St.setValue(O,"directionalShadowMap",Nn.state.directionalShadowMap,T),Nn.state.spotShadowMap.length>0&&St.setValue(O,"spotShadowMap",Nn.state.spotShadowMap,T),Nn.state.pointShadowMap.length>0&&St.setValue(O,"pointShadowMap",Nn.state.pointShadowMap,T)),G.isSkinnedMesh){St.setOptional(O,G,"bindMatrix"),St.setOptional(O,G,"bindMatrixInverse");const Mt=G.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),St.setValue(O,"boneTexture",Mt.boneTexture,T))}G.isBatchedMesh&&(St.setOptional(O,G,"batchingTexture"),St.setValue(O,"batchingTexture",G._matricesTexture,T),St.setOptional(O,G,"batchingIdTexture"),St.setValue(O,"batchingIdTexture",G._indirectTexture,T),St.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&St.setValue(O,"batchingColorTexture",G._colorsTexture,T));const da=X.morphAttributes;if((da.position!==void 0||da.normal!==void 0||da.color!==void 0)&&ce.update(G,X,Yn),(ha||xe.receiveShadow!==G.receiveShadow)&&(xe.receiveShadow=G.receiveShadow,St.setValue(O,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&P.environment!==null&&(zt.envMapIntensity.value=P.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=UR()),ha){if(St.setValue(O,"toneMappingExposure",b.toneMappingExposure),xe.needsLights&&cM(zt,Ir),ye&&H.fog===!0&&he.refreshFogUniforms(zt,ye),he.refreshMaterialUniforms(zt,H,Ue,ge,R.state.transmissionRenderTarget[E.id]),xe.needsLights&&xe.lightProbeGrid){const Mt=xe.lightProbeGrid;zt.probesSH.value=Mt.texture,zt.probesMin.value.copy(Mt.boundingBox.min),zt.probesMax.value.copy(Mt.boundingBox.max),zt.probesResolution.value.copy(Mt.resolution)}Ou.upload(O,Mm(xe),zt,T)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ou.upload(O,Mm(xe),zt,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&St.setValue(O,"center",G.center),St.setValue(O,"modelViewMatrix",G.modelViewMatrix),St.setValue(O,"normalMatrix",G.normalMatrix),St.setValue(O,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){const Mt=H.uniformsGroups;for(let pa=0,Br=Mt.length;pa<Br;pa++){const Em=Mt[pa];fe.update(Em,Yn),fe.bind(Em,Yn)}}return Yn}function cM(E,P){E.ambientLightColor.needsUpdate=P,E.lightProbe.needsUpdate=P,E.directionalLights.needsUpdate=P,E.directionalLightShadows.needsUpdate=P,E.pointLights.needsUpdate=P,E.pointLightShadows.needsUpdate=P,E.spotLights.needsUpdate=P,E.spotLightShadows.needsUpdate=P,E.rectAreaLights.needsUpdate=P,E.hemisphereLights.needsUpdate=P}function fM(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,P,X){const H=ie.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ie.get(E.texture).__webglTexture=P,ie.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,P){const X=ie.get(E);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0};const hM=O.createFramebuffer();this.setRenderTarget=function(E,P=0,X=0){N=E,V=P,W=X;let H=null,G=!1,ye=!1;if(E){const Se=ie.get(E);if(Se.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,Se.__webglFramebuffer),L.copy(E.viewport),k.copy(E.scissor),Y=E.scissorTest,de.viewport(L),de.scissor(k),de.setScissorTest(Y),F=-1;return}else if(Se.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Se.__hasExternalTextures)T.rebindTextures(E,ie.get(E.texture).__webglTexture,ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const He=E.depthTexture;if(Se.__boundDepthTexture!==He){if(He!==null&&ie.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const be=E.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ye=!0);const Ce=ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ce[P])?H=Ce[P][X]:H=Ce[P],G=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?H=ie.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?H=Ce[X]:H=Ce,L.copy(E.viewport),k.copy(E.scissor),Y=E.scissorTest}else L.copy(pe).multiplyScalar(Ue).floor(),k.copy(_e).multiplyScalar(Ue).floor(),Y=De;if(X!==0&&(H=hM),de.bindFramebuffer(O.FRAMEBUFFER,H)&&de.drawBuffers(E,H),de.viewport(L),de.scissor(k),de.setScissorTest(Y),G){const Se=ie.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+P,Se.__webglTexture,X)}else if(ye){const Se=P;for(let be=0;be<E.textures.length;be++){const Ce=ie.get(E.textures[be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+be,Ce.__webglTexture,X,Se)}}else if(E!==null&&X!==0){const Se=ie.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,X)}F=-1},this.readRenderTargetPixels=function(E,P,X,H,G,ye,Ee,Se=0){if(!(E&&E.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),be){de.bindFramebuffer(O.FRAMEBUFFER,be);try{const Ce=E.textures[Se],He=Ce.format,je=Ce.type;if(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se),!et.textureFormatReadable(He)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(je)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=E.width-H&&X>=0&&X<=E.height-G&&O.readPixels(P,X,H,G,qe.convert(He),qe.convert(je),ye)}finally{const Ce=N!==null?ie.get(N).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,P,X,H,G,ye,Ee,Se=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),be)if(P>=0&&P<=E.width-H&&X>=0&&X<=E.height-G){de.bindFramebuffer(O.FRAMEBUFFER,be);const Ce=E.textures[Se],He=Ce.format,je=Ce.type;if(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se),!et.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(P,X,H,G,qe.convert(He),qe.convert(je),0);const pt=N!==null?ie.get(N).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,pt);const Pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await YE(O,Pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.deleteBuffer(we),O.deleteSync(Pt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,P=null,X=0){const H=Math.pow(2,-X),G=Math.floor(E.image.width*H),ye=Math.floor(E.image.height*H),Ee=P!==null?P.x:0,Se=P!==null?P.y:0;T.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Ee,Se,G,ye),de.unbindTexture()};const dM=O.createFramebuffer(),pM=O.createFramebuffer();this.copyTextureToTexture=function(E,P,X=null,H=null,G=0,ye=0){let Ee,Se,be,Ce,He,je,we,pt,Pt;const Nt=E.isCompressedTexture?E.mipmaps[ye]:E.image;if(X!==null)Ee=X.max.x-X.min.x,Se=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,He=X.min.y,je=X.isBox3?X.min.z:0;else{const zt=Math.pow(2,-G);Ee=Math.floor(Nt.width*zt),Se=Math.floor(Nt.height*zt),E.isDataArrayTexture?be=Nt.depth:E.isData3DTexture?be=Math.floor(Nt.depth*zt):be=1,Ce=0,He=0,je=0}H!==null?(we=H.x,pt=H.y,Pt=H.z):(we=0,pt=0,Pt=0);const _t=qe.convert(P.format),dn=qe.convert(P.type);let xe;P.isData3DTexture?(T.setTexture3D(P,0),xe=O.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(T.setTexture2DArray(P,0),xe=O.TEXTURE_2D_ARRAY):(T.setTexture2D(P,0),xe=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,P.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,P.unpackAlignment);const Nn=de.getParameter(O.UNPACK_ROW_LENGTH),ot=de.getParameter(O.UNPACK_IMAGE_HEIGHT),Yn=de.getParameter(O.UNPACK_SKIP_PIXELS),yi=de.getParameter(O.UNPACK_SKIP_ROWS),ha=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,Nt.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),de.pixelStorei(O.UNPACK_SKIP_ROWS,He),de.pixelStorei(O.UNPACK_SKIP_IMAGES,je);const Ir=E.isDataArrayTexture||E.isData3DTexture,St=P.isDataArrayTexture||P.isData3DTexture;if(E.isDepthTexture){const zt=ie.get(E),da=ie.get(P),Mt=ie.get(zt.__renderTarget),pa=ie.get(da.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,Mt.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,pa.__webglFramebuffer);for(let Br=0;Br<be;Br++)Ir&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.get(E).__webglTexture,G,je+Br),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.get(P).__webglTexture,ye,Pt+Br)),O.blitFramebuffer(Ce,He,Ee,Se,we,pt,Ee,Se,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||ie.has(E)){const zt=ie.get(E),da=ie.get(P);de.bindFramebuffer(O.READ_FRAMEBUFFER,dM),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,pM);for(let Mt=0;Mt<be;Mt++)Ir?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.__webglTexture,G,je+Mt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,zt.__webglTexture,G),St?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,da.__webglTexture,ye,Pt+Mt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,da.__webglTexture,ye),G!==0?O.blitFramebuffer(Ce,He,Ee,Se,we,pt,Ee,Se,O.COLOR_BUFFER_BIT,O.NEAREST):St?O.copyTexSubImage3D(xe,ye,we,pt,Pt+Mt,Ce,He,Ee,Se):O.copyTexSubImage2D(xe,ye,we,pt,Ce,He,Ee,Se);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else St?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(xe,ye,we,pt,Pt,Ee,Se,be,_t,dn,Nt.data):P.isCompressedArrayTexture?O.compressedTexSubImage3D(xe,ye,we,pt,Pt,Ee,Se,be,_t,Nt.data):O.texSubImage3D(xe,ye,we,pt,Pt,Ee,Se,be,_t,dn,Nt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,we,pt,Ee,Se,_t,dn,Nt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,we,pt,Nt.width,Nt.height,_t,Nt.data):O.texSubImage2D(O.TEXTURE_2D,ye,we,pt,Ee,Se,_t,dn,Nt);de.pixelStorei(O.UNPACK_ROW_LENGTH,Nn),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ot),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Yn),de.pixelStorei(O.UNPACK_SKIP_ROWS,yi),de.pixelStorei(O.UNPACK_SKIP_IMAGES,ha),ye===0&&P.generateMipmaps&&O.generateMipmap(xe),de.unbindTexture()},this.initRenderTarget=function(E){ie.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){V=0,W=0,N=null,de.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}},Pu={idle:{energy:.72,rotationSpeed:.48,particleSpeed:.55,shellRadius:1,ringSpread:.88,filamentOpacity:.34,coreScale:.92,bloom:.55},thinking:{energy:1.08,rotationSpeed:1.35,particleSpeed:1.24,shellRadius:1.06,ringSpread:1.06,filamentOpacity:.5,coreScale:1.05,bloom:.82},success:{energy:1.24,rotationSpeed:.82,particleSpeed:1.08,shellRadius:1.12,ringSpread:1.16,filamentOpacity:.64,coreScale:1.18,bloom:1},alert:{energy:.94,rotationSpeed:.92,particleSpeed:.92,shellRadius:1.04,ringSpread:.98,filamentOpacity:.46,coreScale:1,bloom:.74}},LR={hero:{px:640,particleCount:1320,filamentCount:140,ringSegments:184,sceneScale:.82,dpr:2,minDpr:1.25},panel:{px:320,particleCount:460,filamentCount:50,ringSegments:144,sceneScale:.88,dpr:2.25,minDpr:1.75},avatar:{px:112,particleCount:165,filamentCount:18,ringSegments:128,sceneScale:.82,dpr:3.5,minDpr:2.75}},hh="radial-gradient(circle at 50% 50%, rgba(238,255,255,0.96) 0%, rgba(71,245,255,0.82) 16%, rgba(20,184,255,0.48) 42%, rgba(6,92,148,0.22) 70%, rgba(0,0,0,0) 82%)",zu={cyan:{core:15400959,primary:3732735,secondary:1681663,tertiary:8388590,deep:407890,fallback:hh},aurora:{core:15925247,primary:5830655,secondary:2934783,tertiary:10158068,deep:473702,fallback:hh},ember:{core:16777215,primary:5109503,secondary:959977,tertiary:10092528,deep:339786,fallback:hh}};function np(e){return e?typeof e=="string"?zu[e]??zu.cyan:e:zu.cyan}function n0(e){return e?typeof e=="string"?Pu[e]??Pu.idle:e:Pu.idle}var Cr=Math.PI*2;function OR(e){return Math.max(0,Math.min(1,e))}function mi(e,t,n){return e+(t-e)*n}function an(e){const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)}function xc(e,t,n=1){const i=2/t,a=Math.PI*(3-Math.sqrt(5)),r=e*i-1+i/2,s=Math.sqrt(Math.max(0,1-r*r)),o=e*a;return new B(Math.cos(o)*s*n,r*n,Math.sin(o)*s*n)}function wr(e){return{value:new st(e)}}function i0(e){const n=document.createElement("canvas");n.width=192,n.height=192;const i=n.getContext("2d");if(i){const r=i.createRadialGradient(96,96,0,96,96,96),s=`rgb(${Math.round(e.r*255)}, ${Math.round(e.g*255)}, ${Math.round(e.b*255)})`;r.addColorStop(0,"rgba(255,255,255,0.92)"),r.addColorStop(.18,s.replace("rgb","rgba").replace(")",",0.62)")),r.addColorStop(.48,s.replace("rgb","rgba").replace(")",",0.18)")),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,192,192)}const a=new xT(n);return a.colorSpace=Rn,a}function PR(e){return new Mn({transparent:!0,depthWrite:!1,blending:$n,uniforms:{uCore:wr(e.core),uPrimary:wr(e.primary),uEnergy:{value:.8},uPulse:{value:0},uTime:{value:0}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vView;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform vec3 uCore;
      uniform vec3 uPrimary;
      uniform float uEnergy;
      uniform float uPulse;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vView;

      void main() {
        float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 2.35);
        float shimmer = 0.72 + 0.28 * sin(uTime * 3.2 + vNormal.y * 18.0 + vNormal.x * 9.0);
        float alpha = 0.17 + fresnel * (0.72 + uEnergy * 0.16) + uPulse * 0.16;
        vec3 color = mix(uPrimary, uCore, 0.58 + fresnel * 0.38) * shimmer * (0.8 + uEnergy * 0.34 + uPulse * 0.4);
        gl_FragColor = vec4(color, alpha);
      }
    `})}function zR(e,t){return new Mn({transparent:!0,depthWrite:!1,depthTest:!0,blending:$n,side:Ti,uniforms:{uColor:wr(e.primary),uIdleGlow:{value:0},uGlintAngle:{value:0},uOpacity:{value:t},uPulse:{value:0},uTime:{value:0}},vertexShader:`
      varying vec2 vRingPosition;
      varying vec3 vObjectNormal;
      varying vec3 vViewNormal;
      varying vec3 vView;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vRingPosition = position.xy;
        vObjectNormal = normalize(normal);
        vViewNormal = normalize(normalMatrix * normal);
        vView = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity, uIdleGlow, uGlintAngle;
      uniform float uPulse;
      uniform float uTime;
      varying vec2 vRingPosition;
      varying vec3 vObjectNormal;
      varying vec3 vViewNormal;
      varying vec3 vView;

      void main() {
        float cap = smoothstep(0.58, 0.96, abs(vObjectNormal.z));
        float side = 1.0 - cap;
        float fresnel = pow(1.0 - max(dot(normalize(vViewNormal), normalize(vView)), 0.0), 2.2);
        float shimmer = 0.86 + 0.14 * sin(uTime * 2.0 + vObjectNormal.x * 18.0 + vObjectNormal.y * 9.0);
        vec3 sideColor = uColor * vec3(0.38, 0.72, 0.86);
        vec3 capColor = uColor * 1.34;
        vec3 color = mix(sideColor, capColor, cap) * shimmer;
        float alpha = uOpacity * (0.54 + cap * 0.48 + side * 0.18 + fresnel * 0.34 + uPulse * 0.22);
        vec2 direction = vec2(cos(uGlintAngle), sin(uGlintAngle));
        float glint = uIdleGlow * smoothstep(.963, .996, dot(normalize(vRingPosition), direction));
        gl_FragColor = vec4(mix(color, vec3(1., .72, .35), glint), alpha + .75 * glint);
      }
    `})}const shellParticlePosition = `vec3 p = position;
        float wobble = sin(uTime * (0.22 + aSeed * 0.24) + aSeed * 31.0) * 0.025;
        p *= 1.0 + wobble * uEnergy + uPulse * 0.035;`;
function IR(e,t,n){return new Mn({transparent:!0,depthWrite:!1,blending:$n,uniforms:{uPrimary:wr(e.primary),uAccent:wr(e.tertiary),uTime:{value:0},uEnergy:{value:.8},uPulse:{value:0},uPointScale:{value:t},uPixelRatio:{value:n}},vertexShader:`
      attribute float aSeed;
      varying float vAlpha;
      varying float vMix;
      uniform float uTime;
      uniform float uEnergy;
      uniform float uPulse;
      uniform float uPointScale;
      uniform float uPixelRatio;

      void main() {
        ${shellParticlePosition}

        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.5 + 0.5 * sin(uTime * (1.3 + aSeed * 2.2) + aSeed * 64.0);
        vAlpha = (0.24 + twinkle * 0.82) * (0.58 + uEnergy * 0.34 + uPulse * 0.32);
        vMix = twinkle;
        gl_PointSize = uPixelRatio * uPointScale * (1.08 + twinkle * 1.38 + uPulse * 0.48) * (3.0 / max(0.7, -mvPosition.z));
      }
    `,fragmentShader:`
      varying float vAlpha;
      varying float vMix;
      uniform vec3 uPrimary;
      uniform vec3 uAccent;

      void main() {
        vec2 p = gl_PointCoord.xy - 0.5;
        float d = length(p);
        float alpha = smoothstep(0.5, 0.0, d) * vAlpha;
        vec3 color = mix(uPrimary, uAccent, vMix * 0.5);
        gl_FragColor = vec4(color, alpha);
      }
    `})}function BR(e,t,n){return new Mn({transparent:!0,depthWrite:!1,blending:$n,uniforms:{uCore:wr(e.core),uPrimary:wr(e.primary),uTime:{value:0},uEnergy:{value:.8},uPulse:{value:0},uPointScale:{value:t},uPixelRatio:{value:n}},vertexShader:`
      attribute float aSeed;
      attribute float aDirection;
      varying float vAlpha;
      varying float vMix;
      uniform float uTime;
      uniform float uEnergy;
      uniform float uPulse;
      uniform float uPointScale;
      uniform float uPixelRatio;

      mat2 rot(float a) {
        float c = cos(a);
        float s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        vec3 dir = normalize(position);
        float speed = 0.17 + aSeed * 0.15;
        float phase = fract(uTime * speed + aSeed * 1.73);
        float travel = aDirection > 0.0 ? phase : 1.0 - phase;
        float radius = mix(0.14, 1.2 + uPulse * 0.04, travel);

        dir.xz = rot(uTime * (0.07 + aSeed * 0.08) + travel * 0.34) * dir.xz;
        dir.xy = rot(sin(uTime * 0.22 + aSeed * 8.0) * 0.06) * dir.xy;

        vec3 p = dir * radius;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float head = smoothstep(0.0, 0.14, phase) * (1.0 - smoothstep(0.84, 1.0, phase));
        float coreBoost = 1.0 - smoothstep(0.0, 0.42, abs(travel - 0.5));
        vAlpha = head * (0.46 + coreBoost * 0.24) * (0.74 + uEnergy * 0.28 + uPulse * 0.34);
        vMix = travel;
        gl_PointSize = uPixelRatio * uPointScale * (1.0 + coreBoost * 0.7 + uPulse * 0.36) * (3.0 / max(0.72, -mvPosition.z));
      }
    `,fragmentShader:`
      varying float vAlpha;
      varying float vMix;
      uniform vec3 uCore;
      uniform vec3 uPrimary;

      void main() {
        vec2 p = gl_PointCoord.xy - 0.5;
        float d = length(p);
        float alpha = smoothstep(0.5, 0.0, d) * vAlpha;
        vec3 color = mix(uCore, uPrimary, 0.42 + vMix * 0.4);
        gl_FragColor = vec4(color, alpha);
      }
    `})}function FR(count, radius) {
  const capacity = count * 5;
  const positions = new Float32Array(capacity * 3), seeds = new Float32Array(capacity);
  for (let i = 0; i < capacity; i++) {
    // Keep the original shell, then distribute each newly revealed prefix across the sphere.
    const index = i < count ? i : Math.floor(an(i + 83.4) * 65536);
    const point = xc(index, i < count ? count : 65536, radius * (.88 + an(i + 2.1) * .26));
    point.multiplyScalar(.965 + an(i + 11.4) * .075).toArray(positions, i * 3);
    seeds[i] = an(i + 41.2);
  }
  const geometry = new Jt();
  geometry.setAttribute('position', new hn(positions, 3));
  geometry.setAttribute('aSeed', new hn(seeds, 1));
  geometry.setDrawRange(0, count);
  return {geometry, seeds};
}
function HR(e){const t=new Float32Array(e*3),n=new Float32Array(e),i=new Float32Array(e);for(let r=0;r<e;r+=1){const s=xc(Math.floor(an(r+71.2)*1200),1200,1);t[r*3]=s.x,t[r*3+1]=s.y,t[r*3+2]=s.z,n[r]=an(r+95.4),i[r]=an(r+18.1)>.48?1:-1}const a=new Jt;return a.setAttribute("position",new hn(t,3)),a.setAttribute("aSeed",new hn(n,1)),a.setAttribute("aDirection",new hn(i,1)),a}function makeCoreFilaments(count, particles, particleMaterial, color) {
  const points = particles.geometry.getAttribute('position');
  const baseCount = particles.geometry.drawRange.count;
  const vertices = [], seeds = [], weights = [];
  function addParticle(index, weight) {
    vertices.push(points.getX(index), points.getY(index), points.getZ(index));
    seeds.push(particles.seeds[index]);
    weights.push(weight);
  }
  for (let branch = 0; branch < count; branch++) {
    const anchor = Math.floor((branch + .5) * baseCount / count);
    const x = points.getX(anchor), y = points.getY(anchor), z = points.getZ(anchor);
    let nearest = anchor, bestDistance = Infinity;
    for (let next = 0; next < baseCount; next++) {
      if (next === anchor) continue;
      const distance = (points.getX(next)-x)**2 + (points.getY(next)-y)**2 + (points.getZ(next)-z)**2;
      if (distance < bestDistance) { nearest = next; bestDistance = distance; }
    }
    // Keep the centre leg faint and the short outer link legible.
    vertices.push(0, 0, 0); seeds.push(0); weights.push(.22);
    addParticle(anchor, .87);
    addParticle(anchor, .87);
    addParticle(nearest, .75);
  }
  const geometry = new Jt();
  geometry.setAttribute('position', new Ut(vertices, 3));
  geometry.setAttribute('aSeed', new Ut(seeds, 1));
  geometry.setAttribute('aWeight', new Ut(weights, 1));
  const { uTime, uEnergy, uPulse } = particleMaterial.uniforms;
  const material = new Mn({
    transparent:true, depthWrite:false, blending:$n,
    uniforms:{ uTime, uEnergy, uPulse, uColor:wr(color), uOpacity:{value:.2} },
    vertexShader:`
      attribute float aSeed;
      attribute float aWeight;
      uniform float uTime, uEnergy, uPulse;
      varying float vWeight;
      void main() {
        ${shellParticlePosition}
        vWeight = aWeight;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vWeight;
      void main() { gl_FragColor = vec4(uColor, uOpacity * vWeight); }`
  });
  return new rh(geometry, material);
}
function VR(e,t,n){const i=[];for(let r=0;r<t;r+=1){if(!(an(r*2.17+n)>.34))continue;const o=r/t*Cr,l=(r+.64+an(r+n)*.18)/t*Cr;i.push(Math.cos(o)*e,Math.sin(o)*e,0),i.push(Math.cos(l)*e,Math.sin(l)*e,0)}const a=new Jt;return a.setAttribute("position",new Ut(i,3)),a}function XR(e,t,n,i,a=0,r=0,s=0){const o=[],l=e+t/2,u=e-t/2,h=n/2,d=-n/2,c=(M,v,f,p)=>{o.push(...M,...v,...f,...M,...f,...p)},m=M=>a<=0||r<=0?!0:(M/i*r+s)%1>a;for(let M=0;M<i;M+=1){if(!m(M))continue;const v=M/i*Cr,f=(M+1)/i*Cr,p=Math.cos(v),g=Math.sin(v),S=Math.cos(f),R=Math.sin(f),A=[p*l,g*l,h],C=[S*l,R*l,h],_=[p*u,g*u,h],b=[S*u,R*u,h],z=[p*l,g*l,d],w=[S*l,R*l,d],V=[p*u,g*u,d],W=[S*u,R*u,d];c(A,C,b,_),c(z,V,W,w),c(A,z,w,C),c(_,b,W,V),m((M-1+i)%i)||c(A,_,V,z),m((M+1)%i)||c(C,w,W,b)}const y=new Jt;return y.setAttribute("position",new Ut(o,3)),y.computeVertexNormals(),y}function kR(e){const t=[];for(let i=0;i<e;i+=1){const a=i/e*Cr+an(i+81)*.04,r=.18+an(i+22)*.12,s=.7+an(i+41)*.48;an(i+9.2)<.22||(t.push(Math.cos(a)*r,Math.sin(a)*r*.72,0),t.push(Math.cos(a)*s,Math.sin(a)*s*.72,0))}const n=new Jt;return n.setAttribute("position",new Ut(t,3)),n}function WR(e){e.traverse(t=>{var a;const n=t;(a=n.geometry)==null||a.dispose();const i=Array.isArray(n.material)?n.material:n.material?[n.material]:[];for(const r of i)r.dispose()})}function YR(e){const{canvas:t,preset:n,initialState:i,initialPalette:a}=e,r=Math.max(1,Math.min(e.dpr||1,n.dpr)),s=n.px<=120,o=e.targetFps&&e.targetFps<60?1e3/e.targetFps:0,u=new NR({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!1});u.setPixelRatio(r),u.setClearColor(0,0),u.outputColorSpace=Rn;const h=new lT,d=new ei(35,1,.1,100);d.position.set(0,0,4.1);const c=new za,m=new za,y=new za,M=new za;m.scale.setScalar(n.sceneScale),h.add(c),c.add(m),m.add(M,y);let v=np(a),f=i0(new st(v.primary));const p=new By({map:f,color:v.primary,transparent:!0,opacity:s?.28:.62,blending:$n,depthWrite:!1}),g=new pT(p);g.scale.setScalar(s?2.2:3),m.add(g);const S=PR(v),R=new Fn(new bT(.3,s?3:4),S);M.add(R);const A=new Sc({color:v.core,transparent:!0,opacity:s?.58:.74,blending:$n,depthWrite:!1}),C=new Fn(new AT(.095,24,12),A);M.add(C);const _=IR(v,s?1.55:3.95,r),b=FR(n.particleCount,1.05),z=new Rg(b.geometry,_);m.add(z);const w=BR(v,s?1.9:4.65,r),V=new Rg(HR(Math.max(34,Math.round(n.particleCount*.11))),w);m.add(V);const filaments=makeCoreFilaments(n.filamentCount,b,_,v.primary);z.add(filaments);const D=[],L=[{radius:.5,tiltX:.96,tiltY:-.18,speed:.36,opacity:s?.82:.64,seed:2.4},{radius:.72,tiltX:-.58,tiltY:.32,speed:-.54,opacity:s?.9:.78,seed:8.8},{radius:.81,tiltX:.75,tiltY:.41,speed:-.29,opacity:s?.5:.46,seed:19.2},{radius:.91,tiltX:.25,tiltY:1,speed:.44,opacity:s?.82:.7,seed:15.5},{radius:1.12,tiltX:-.14,tiltY:-.7,speed:-.22,opacity:s?.68:.58,seed:24.1}];for(const se of L){const ie=new Lu({color:v.secondary,transparent:!0,opacity:se.opacity,blending:$n,depthWrite:!1}),T=new rh(VR(se.radius,n.ringSegments,se.seed),ie);T.rotation.x=se.tiltX,T.rotation.y=se.tiltY,T.userData.speed=se.speed,T.userData.baseOpacity=se.opacity,D.push(ie),y.add(T);const x=new Sc({color:v.primary,transparent:!0,opacity:se.opacity*.16,blending:$n,depthWrite:!1}),I=new Fn(new RT(se.radius,.0045+se.radius*.0025,6,n.ringSegments),x);I.rotation.x=se.tiltX,I.rotation.y=se.tiltY,I.userData.speed=se.speed*.72,I.userData.baseOpacity=se.opacity*.16,D.push(x),y.add(I)}const k=[],Y=[{radius:.4,radial:.024,depth:.018,gap:.42,dash:12,seed:.2,tiltX:-.52,tiltY:.35,speed:.29,opacity:s?.08:.13},{radius:.56,radial:.038,depth:.048,gap:0,dash:0,seed:0,tiltX:.72,tiltY:-.34,speed:-.34,opacity:s?.12:.18},{radius:.69,radial:.088,depth:.032,gap:.32,dash:1,seed:.11,tiltX:.2,tiltY:.72,speed:.34,opacity:s?.11:.17},{radius:.84,radial:.054,depth:.076,gap:.36,dash:4,seed:.43,tiltX:-.34,tiltY:.92,speed:.26,opacity:s?.1:.16},{radius:.95,radial:.018,depth:.016,gap:.16,dash:8,seed:.33,tiltX:-.87,tiltY:-.13,speed:-.23,opacity:s?.07:.12},{radius:1.02,radial:.112,depth:.028,gap:.20,dash:1,seed:.27,tiltX:-.92,tiltY:-.18,speed:-.2,opacity:s?.09:.14},{radius:1.17,radial:.03,depth:.09,gap:.22,dash:3,seed:.62,tiltX:-.2,tiltY:-.86,speed:-.28,opacity:s?.08:.13}];
const baseBandCount = Y.length;
Y.push(
  {radius:.62,radial:.034,depth:.034,gap:.20,dash:2,seed:.32,tiltX:1.02,tiltY:-.6,speed:.24,opacity:.16},
  {radius:.89,radial:.048,depth:.036,gap:.27,dash:3,seed:.64,tiltX:-.72,tiltY:.6,speed:-.28,opacity:.15},
  {radius:.47,radial:.026,depth:.024,gap:.18,dash:5,seed:.41,tiltX:.45,tiltY:.96,speed:.32,opacity:.14},
  {radius:1.08,radial:.038,depth:.042,gap:.25,dash:2,seed:.12,tiltX:-.44,tiltY:-1.1,speed:-.21,opacity:.14}
);
for(const se of Y){const ie=zR(v,se.opacity),T=new Fn(XR(se.radius,se.radial,se.depth,n.ringSegments,se.gap,se.dash,se.seed),ie);T.rotation.x=se.tiltX,T.rotation.y=se.tiltY,T.userData.speed=se.speed,T.userData.baseOpacity=se.opacity,k.push(T),y.add(T)}const ee=new Lu({color:v.tertiary,transparent:!0,opacity:s?.11:.16,blending:$n,depthWrite:!1}),me=new rh(kR(Math.max(26,Math.round(n.ringSegments*.48))),ee);me.rotation.x=1.16,me.rotation.z=.2,me.userData.speed=-.18,me.userData.baseOpacity=.12,D.push(ee),y.add(me);let idle = i === "idle", lastGlint;
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
function updateRingGlint(seconds) {
  const beat = Math.floor(seconds / 3.4);
  if (beat !== lastGlint) {
    const band = k[beat % baseBandCount];
    const vertices = band.geometry.getAttribute('position');
    const pick = Math.floor(an(beat + 17) * vertices.count);
    band.material.uniforms.uGlintAngle.value = Math.atan2(vertices.getY(pick), vertices.getX(pick));
    lastGlint = beat;
  }
  const age = seconds % 3.4 - .7;
  const glow = idle && !motionPreference.matches && age > 0 && age < .85 ? Math.sin(Math.PI * age / .85)**2 : 0;
  for (let ring = 0; ring < k.length; ring++)
    k[ring].material.uniforms.uIdleGlow.value = ring === beat % baseBandCount ? glow : 0;
}
let displayScale = 1;
function updateDetail(shellScale) {
  const size = Math.round(displayScale * shellScale * 1000) / 1000;
  const detail = Math.min(4, Math.max(0, size ** 2.5 - 1));
  b.geometry.setDrawRange(0, Math.round(n.particleCount * (1 + detail)));
  for (let i = baseBandCount; i < k.length; i++) {
    const opacity = OR(detail * 2 - (i - baseBandCount));
    k[i].visible = opacity > 0;
    k[i].userData.baseOpacity = Y[i].opacity * opacity;
  }
}
let le={...n0(i)};const ge={...le};let Ue=null;const q={x:0,y:0,active:0},ae={x:0,y:0,active:0},pe={x:0,y:0,velocityX:0,velocityY:0,active:0};let _e=!1,De=1,Ve=.15,Pe=!1,We=!1,Ye=0,at=performance.now(),ze=at;const Yt=at;let wt=0,O=0;function Ze(se){const ie=np(se);v=ie,S.uniforms.uCore.value.setHex(ie.core),S.uniforms.uPrimary.value.setHex(ie.primary),_.uniforms.uPrimary.value.setHex(ie.primary),_.uniforms.uAccent.value.setHex(ie.tertiary),w.uniforms.uCore.value.setHex(ie.core),w.uniforms.uPrimary.value.setHex(ie.primary);for(const T of k)T.material.uniforms.uColor.value.setHex(ie.primary);A.color.setHex(ie.core),p.color.setHex(ie.primary),filaments.material.uniforms.uColor.value.setHex(ie.primary);for(let T=0;T<D.length-1;T+=1)D[T].color.setHex(ie.secondary);ee.color.setHex(ie.tertiary),f.dispose(),f=i0(new st(ie.primary)),p.map=f,p.needsUpdate=!0}function et(){const se=t.parentElement,ie=Math.max(2,t.clientWidth||t.offsetWidth||(se==null?void 0:se.clientWidth)||n.px),T=Math.max(2,t.clientHeight||t.offsetHeight||(se==null?void 0:se.clientHeight)||n.px);Math.abs(ie-wt)<.5&&Math.abs(T-O)<.5||(wt=ie,O=T,u.setSize(ie,T,!1),d.aspect=ie/T,d.updateProjectionMatrix())}function de(se){if(Ye=0,Pe||We)return;if(o>0&&se-ze<o-1){Ye=requestAnimationFrame(de);return}ze=se;const ie=Math.max(0,(se-Yt)/1e3),T=Math.max(0,Math.min(.05,(se-at)/1e3));at=se;const x=.08;ge.energy=mi(ge.energy,le.energy,x),ge.rotationSpeed=mi(ge.rotationSpeed,le.rotationSpeed,x),ge.particleSpeed=mi(ge.particleSpeed,le.particleSpeed,x),ge.shellRadius=mi(ge.shellRadius,le.shellRadius,x),ge.ringSpread=mi(ge.ringSpread,le.ringSpread,x),ge.filamentOpacity=mi(ge.filamentOpacity,le.filamentOpacity,x),ge.coreScale=mi(ge.coreScale,le.coreScale,x),ge.bloom=mi(ge.bloom,le.bloom,x),ae.x=mi(ae.x,q.x,.14),ae.y=mi(ae.y,q.y,.14),ae.active=mi(ae.active,q.active,.12),pe.x+=pe.velocityX,pe.y+=pe.velocityY,pe.velocityX*=pe.active?.72:.94,pe.velocityY*=pe.active?.72:.94,pe.x=Math.max(-Cr*1.25,Math.min(Cr*1.25,pe.x)),Ve*=.925;const I=ae.active,Z=Math.min(1.7,Ve),$=Ue??ge.energy,ne=_e?De:0,he=Math.sin(ie*1.55),j=_e?.5+he*.5:0,Q=1+he*ne*(s?.024:.034),Me=ie*ge.particleSpeed;c.rotation.x=pe.x,c.rotation.y=pe.y,m.scale.setScalar(n.sceneScale*Q),m.rotation.y+=T*ge.rotationSpeed*.72,m.rotation.x=Math.sin(ie*.32)*.055+ae.y*.18,m.rotation.z=ae.x*.09,z.scale.setScalar(ge.shellRadius),z.rotation.y-=T*(.13+ge.rotationSpeed*.08),V.rotation.y+=T*(.16+ge.rotationSpeed*.1),V.rotation.x=Math.sin(ie*.26)*.07+ae.y*.08,M.position.set(ae.x*.035,ae.y*.035,0),M.scale.setScalar(ge.coreScale+Z*.08+I*.03+he*ne*(s?.014:.028)),y.scale.setScalar(ge.ringSpread+Z*.035+he*ne*(s?.008:.016)),g.scale.setScalar((s?1.75:2.6)+ge.bloom*(s?.32:.72)+Z*(s?.16:.42)+I*(s?.08:.18)+j*ne*(s?.12:.3)),p.opacity=(s?.12:.28)+ge.bloom*(s?.08:.22)+Z*(s?.04:.12)+I*(s?.03:.08)+j*ne*(s?.028:.065),S.uniforms.uTime.value=ie,S.uniforms.uEnergy.value=$,S.uniforms.uPulse.value=Z,_.uniforms.uTime.value=Me,_.uniforms.uEnergy.value=$,_.uniforms.uPulse.value=Z,w.uniforms.uTime.value=Me,w.uniforms.uEnergy.value=$,w.uniforms.uPulse.value=Z,filaments.material.uniforms.uOpacity.value=((s?.08:.15)+ge.filamentOpacity*.42+Z*.05)*OR($),A.opacity=(s?.34:.46)+ge.bloom*(s?.08:.2)+Z*(s?.06:.18);updateDetail(ge.shellRadius);updateRingGlint(ie);for(const re of y.children){re.rotation.z+=T*(re.userData.speed??.25)*ge.rotationSpeed;const ce=re.material,Ie=(re.userData.baseOpacity??.25)*(.92+ge.bloom*.48+Z*.42+I*.18);ce instanceof Mn&&ce.uniforms.uOpacity?(ce.uniforms.uOpacity.value=Ie,ce.uniforms.uPulse.value=Z,ce.uniforms.uTime.value=ie):ce.opacity=Ie}me.rotation.z-=T*(.12+ge.rotationSpeed*.18),R.rotation.x+=T*(.18+ge.rotationSpeed*.12),R.rotation.y-=T*(.22+ge.rotationSpeed*.18),u.render(h,d),Ye=requestAnimationFrame(de)}return et(),Ye=requestAnimationFrame(de),{setDisplayScale(scale){displayScale=scale},setState(se){idle=se==="idle";le={...n0(se)};const T=typeof se=="string"?se:null;Ve=Math.max(Ve,T==="idle"?.2:T==="thinking"?.62:T==="alert"?.88:T==="success"?1.25:.62)},setPalette(se){Ze(se)},setPointer(se,ie,T){q.x=Math.max(-1,Math.min(1,se)),q.y=Math.max(-1,Math.min(1,ie)),q.active=T?1:0},setSpinActive(se){pe.active=se?1:0},spinBy(se,ie){pe.y+=se*.0065,pe.x+=ie*.0052,pe.velocityY=se*.0012,pe.velocityX=ie*95e-5,Ve=Math.max(Ve,.36)},setBreathing(se,ie=1){_e=se,De=Math.max(.2,Math.min(2.4,ie))},pulse(se=1){Ve=Math.max(Ve,se)},setIntensityOverride(se){Ue=se},setPaused(se){if(se!==Pe){if(Pe=se,Pe){Ye&&cancelAnimationFrame(Ye),Ye=0;return}at=performance.now(),ze=at,Ye||(Ye=requestAnimationFrame(de))}},resize:et,dispose(){We=!0,Ye&&cancelAnimationFrame(Ye),f.dispose(),WR(h),u.dispose()}}}function qR(){var e;return typeof window>"u"?!1:((e=window.matchMedia)==null?void 0:e.call(window,"(prefers-reduced-motion: reduce)").matches)??!1}function jR(e,t){var l;const n=typeof window>"u"?1:window.devicePixelRatio||1,i=typeof navigator>"u"?4:navigator.hardwareConcurrency||4,a=typeof navigator>"u"?4:navigator.deviceMemory??4,r=typeof navigator<"u"&&!!((l=navigator.connection)!=null&&l.saveData),s=typeof window<"u"&&window.innerWidth<768;let o=t==="auto"?"high":t;return t==="auto"&&(r||i<=2||a<=2?o="performance":(s||n>=2.75||i<=4||a<=4)&&(o="balanced")),o==="ultra"?{particleScale:1.18,filamentScale:1.16,ringScale:1.12,maxDpr:e==="avatar"?4:e==="panel"?3.4:3.25,targetFps:60}:o==="performance"?{particleScale:e==="avatar"?.72:.62,filamentScale:.58,ringScale:.7,maxDpr:e==="avatar"?2.1:1.3,targetFps:38}:o==="balanced"?{particleScale:e==="avatar"?.86:.8,filamentScale:.78,ringScale:.84,maxDpr:e==="avatar"?2.5:1.65,targetFps:48}:{particleScale:1,filamentScale:1,ringScale:1,maxDpr:e==="avatar"?4:e==="panel"?3:2.25,targetFps:60}}function ZR(e,t){return{...e,particleCount:Math.max(96,Math.round(e.particleCount*t.particleScale)),filamentCount:Math.max(14,Math.round(e.filamentCount*t.filamentScale)),ringSegments:Math.max(80,Math.round(e.ringSegments*t.ringScale)),dpr:Math.min(e.dpr,t.maxDpr),minDpr:1}}function jn({size:e="panel",displayScale=1,state:t="idle",palette:n="cyan",quality:i="auto",intensity:a,paused:r,interactive:s,draggableSpin:o=!1,breathing:l=!1,breathingIntensity:u=1,onPointerPulse:h,className:d,style:c,ariaLabel:m="Jarvis AI"}){const y=Dt.useRef(null),M=Dt.useRef(null),v=Dt.useRef(null),f=Dt.useRef({active:!1,x:0,y:0}),p=Dt.useRef(h),[g,S]=Dt.useState(!1),R=LR[e],A=s??e==="hero";Dt.useEffect(()=>{p.current=h},[h]),Dt.useEffect(()=>{const N=qR();if(S(N),N)return;const F=M.current;if(!F)return;const D=jR(e,i),L=ZR(R,D),k=Math.max(1,Math.min(window.devicePixelRatio||1,L.dpr));let Y=null;try{Y=YR({canvas:F,preset:L,dpr:k,targetFps:D.targetFps,initialState:t,initialPalette:n})}catch{S(!0);return}S(!1),v.current=Y;let ee=0;const me=()=>{ee||(ee=window.requestAnimationFrame(()=>{ee=0,Y==null||Y.resize()}))},le=new ResizeObserver(me);y.current&&le.observe(y.current);const ge=new IntersectionObserver(q=>{for(const ae of q)Y==null||Y.setPaused(!ae.isIntersecting)},{threshold:.01});y.current&&ge.observe(y.current);const Ue=()=>Y==null?void 0:Y.setPaused(document.hidden);return document.addEventListener("visibilitychange",Ue),()=>{le.disconnect(),ge.disconnect(),document.removeEventListener("visibilitychange",Ue),ee&&window.cancelAnimationFrame(ee),Y==null||Y.dispose(),v.current=null}},[R,i,e]),Dt.useEffect(()=>{v.current?.setDisplayScale(displayScale)},[displayScale,R,i,e]),Dt.useEffect(()=>{var N;(N=v.current)==null||N.setState(t)},[t]),Dt.useEffect(()=>{var N;(N=v.current)==null||N.setPalette(n)},[n]),Dt.useEffect(()=>{var N;(N=v.current)==null||N.setIntensityOverride(a??null)},[a]),Dt.useEffect(()=>{var N;r!==void 0&&((N=v.current)==null||N.setPaused(r))},[r]),Dt.useEffect(()=>{var N;(N=v.current)==null||N.setBreathing(l,u)},[l,u]);const C=Dt.useCallback((N,F)=>{var Y;const D=N.currentTarget.getBoundingClientRect(),L=(N.clientX-D.left)/D.width*2-1,k=-((N.clientY-D.top)/D.height*2-1);(Y=v.current)==null||Y.setPointer(L,k,F)},[]),_=Dt.useCallback(()=>{var N;f.current.active=!1,(N=v.current)==null||N.setSpinActive(!1)},[]),b=Dt.useCallback(N=>{var F,D,L,k,Y;C(N,!0),(F=v.current)==null||F.pulse(1.18),(D=p.current)==null||D.call(p),o&&(f.current={active:!0,x:N.clientX,y:N.clientY},(L=v.current)==null||L.setSpinActive(!0),(Y=(k=N.currentTarget).setPointerCapture)==null||Y.call(k,N.pointerId))},[o,C]),z=Dt.useCallback(N=>{var L;if(C(N,!0),!o||!f.current.active)return;const F=N.clientX-f.current.x,D=N.clientY-f.current.y;f.current={active:!0,x:N.clientX,y:N.clientY},(L=v.current)==null||L.spinBy(F,D)},[o,C]),w=Dt.useCallback(()=>{var N;f.current.active||(N=v.current)==null||N.setPointer(0,0,!1)},[]),V=np(n),W=typeof t=="string"?t:"custom";return Ae.jsx("div",{ref:y,className:d,"data-jarvis-orb-state":W,onPointerEnter:A?N=>C(N,!0):void 0,onPointerMove:A?z:void 0,onPointerLeave:A?w:void 0,onPointerDown:A?b:void 0,onPointerUp:A&&o?_:void 0,onPointerCancel:A&&o?_:void 0,style:{position:"relative",width:"100%",height:"100%",aspectRatio:"1 / 1",cursor:o?"grab":A?"pointer":void 0,touchAction:A?"none":void 0,...c},role:"img","aria-label":m,children:g?Ae.jsxs("div",{"aria-hidden":!0,style:{position:"absolute",inset:0,borderRadius:"50%",background:V.fallback??zu.cyan.fallback,boxShadow:"0 0 42px rgba(56,244,255,0.38), inset 0 0 38px rgba(255,255,255,0.18)"},children:[Ae.jsx("div",{"aria-hidden":!0,style:{position:"absolute",inset:"18%",borderRadius:"50%",border:"1px solid rgba(165,255,255,0.56)",boxShadow:"0 0 18px rgba(56,244,255,0.38)"}}),Ae.jsx("div",{"aria-hidden":!0,style:{position:"absolute",inset:"34%",borderRadius:"50%",border:"1px solid rgba(255,255,255,0.62)",background:"rgba(220,255,255,0.28)"}})]}):Ae.jsx("canvas",{ref:M,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}})})}/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
// Reuse the original demo component without mounting its example gallery.
return { JarvisOrb: jn, jsxRuntime: Ae, ReactDOM: fE };
})();
