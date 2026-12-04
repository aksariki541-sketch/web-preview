var Lanyard3D=function(oo){"use strict";var Da,Ia,Ua,Oa,In,Fa;function Fd(e,t){for(var r=0;r<t.length;r++){const i=t[r];if(typeof i!="string"&&!Array.isArray(i)){for(const n in i)if(n!=="default"&&!(n in e)){const a=Object.getOwnPropertyDescriptor(i,n);a&&Object.defineProperty(e,n,a.get?a:{enumerable:!0,get:()=>i[n]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}function zd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var kd={exports:{}},lo={},Bd={exports:{}},tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wa=Symbol.for("react.element"),m0=Symbol.for("react.portal"),g0=Symbol.for("react.fragment"),v0=Symbol.for("react.strict_mode"),_0=Symbol.for("react.profiler"),y0=Symbol.for("react.provider"),x0=Symbol.for("react.context"),S0=Symbol.for("react.forward_ref"),M0=Symbol.for("react.suspense"),E0=Symbol.for("react.memo"),T0=Symbol.for("react.lazy"),Vd=Symbol.iterator;function w0(e){return e===null||typeof e!="object"?null:(e=Vd&&e[Vd]||e["@@iterator"],typeof e=="function"?e:null)}var Hd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Gd=Object.assign,Wd={};function On(e,t,r){this.props=e,this.context=t,this.refs=Wd,this.updater=r||Hd}On.prototype.isReactComponent={},On.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")},On.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Xd(){}Xd.prototype=On.prototype;function pu(e,t,r){this.props=e,this.context=t,this.refs=Wd,this.updater=r||Hd}var mu=pu.prototype=new Xd;mu.constructor=pu,Gd(mu,On.prototype),mu.isPureReactComponent=!0;var jd=Array.isArray,$d=Object.prototype.hasOwnProperty,gu={current:null},Yd={key:!0,ref:!0,__self:!0,__source:!0};function qd(e,t,r){var i,n={},a=null,s=null;if(t!=null)for(i in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)$d.call(t,i)&&!Yd.hasOwnProperty(i)&&(n[i]=t[i]);var o=arguments.length-2;if(o===1)n.children=r;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];n.children=l}if(e&&e.defaultProps)for(i in o=e.defaultProps,o)n[i]===void 0&&(n[i]=o[i]);return{$$typeof:Wa,type:e,key:a,ref:s,props:n,_owner:gu.current}}function A0(e,t){return{$$typeof:Wa,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function vu(e){return typeof e=="object"&&e!==null&&e.$$typeof===Wa}function R0(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var Kd=/\/+/g;function _u(e,t){return typeof e=="object"&&e!==null&&e.key!=null?R0(""+e.key):t.toString(36)}function uo(e,t,r,i,n){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Wa:case m0:s=!0}}if(s)return s=e,n=n(s),e=i===""?"."+_u(s,0):i,jd(n)?(r="",e!=null&&(r=e.replace(Kd,"$&/")+"/"),uo(n,t,r,"",function(u){return u})):n!=null&&(vu(n)&&(n=A0(n,r+(!n.key||s&&s.key===n.key?"":(""+n.key).replace(Kd,"$&/")+"/")+e)),t.push(n)),1;if(s=0,i=i===""?".":i+":",jd(e))for(var o=0;o<e.length;o++){a=e[o];var l=i+_u(a,o);s+=uo(a,t,r,l,n)}else if(l=w0(e),typeof l=="function")for(e=l.call(e),o=0;!(a=e.next()).done;)a=a.value,l=i+_u(a,o++),s+=uo(a,t,r,l,n);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function co(e,t,r){if(e==null)return e;var i=[],n=0;return uo(e,i,"","",function(a){return t.call(r,a,n++)}),i}function C0(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var rr={current:null},ho={transition:null},b0={ReactCurrentDispatcher:rr,ReactCurrentBatchConfig:ho,ReactCurrentOwner:gu};function Zd(){throw Error("act(...) is not supported in production builds of React.")}tt.Children={map:co,forEach:function(e,t,r){co(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return co(e,function(){t++}),t},toArray:function(e){return co(e,function(t){return t})||[]},only:function(e){if(!vu(e))throw Error("React.Children.only expected to receive a single React element child.");return e}},tt.Component=On,tt.Fragment=g0,tt.Profiler=_0,tt.PureComponent=pu,tt.StrictMode=v0,tt.Suspense=M0,tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=b0,tt.act=Zd,tt.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var i=Gd({},e.props),n=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=gu.current),t.key!==void 0&&(n=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(l in t)$d.call(t,l)&&!Yd.hasOwnProperty(l)&&(i[l]=t[l]===void 0&&o!==void 0?o[l]:t[l])}var l=arguments.length-2;if(l===1)i.children=r;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:Wa,type:e.type,key:n,ref:a,props:i,_owner:s}},tt.createContext=function(e){return e={$$typeof:x0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:y0,_context:e},e.Consumer=e},tt.createElement=qd,tt.createFactory=function(e){var t=qd.bind(null,e);return t.type=e,t},tt.createRef=function(){return{current:null}},tt.forwardRef=function(e){return{$$typeof:S0,render:e}},tt.isValidElement=vu,tt.lazy=function(e){return{$$typeof:T0,_payload:{_status:-1,_result:e},_init:C0}},tt.memo=function(e,t){return{$$typeof:E0,type:e,compare:t===void 0?null:t}},tt.startTransition=function(e){var t=ho.transition;ho.transition={};try{e()}finally{ho.transition=t}},tt.unstable_act=Zd,tt.useCallback=function(e,t){return rr.current.useCallback(e,t)},tt.useContext=function(e){return rr.current.useContext(e)},tt.useDebugValue=function(){},tt.useDeferredValue=function(e){return rr.current.useDeferredValue(e)},tt.useEffect=function(e,t){return rr.current.useEffect(e,t)},tt.useId=function(){return rr.current.useId()},tt.useImperativeHandle=function(e,t,r){return rr.current.useImperativeHandle(e,t,r)},tt.useInsertionEffect=function(e,t){return rr.current.useInsertionEffect(e,t)},tt.useLayoutEffect=function(e,t){return rr.current.useLayoutEffect(e,t)},tt.useMemo=function(e,t){return rr.current.useMemo(e,t)},tt.useReducer=function(e,t,r){return rr.current.useReducer(e,t,r)},tt.useRef=function(e){return rr.current.useRef(e)},tt.useState=function(e){return rr.current.useState(e)},tt.useSyncExternalStore=function(e,t,r){return rr.current.useSyncExternalStore(e,t,r)},tt.useTransition=function(){return rr.current.useTransition()},tt.version="18.3.1",Bd.exports=tt;var fo=Bd.exports;const P0=Fd({__proto__:null,default:zd(fo)},[fo]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var L0=fo,N0=Symbol.for("react.element"),D0=Symbol.for("react.fragment"),I0=Object.prototype.hasOwnProperty,U0=L0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,O0={key:!0,ref:!0,__self:!0,__source:!0};function Jd(e,t,r){var i,n={},a=null,s=null;r!==void 0&&(a=""+r),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(i in t)I0.call(t,i)&&!O0.hasOwnProperty(i)&&(n[i]=t[i]);if(e&&e.defaultProps)for(i in t=e.defaultProps,t)n[i]===void 0&&(n[i]=t[i]);return{$$typeof:N0,type:e,key:a,ref:s,props:n,_owner:U0.current}}lo.Fragment=D0,lo.jsx=Jd,lo.jsxs=Jd,kd.exports=lo;var po=kd.exports;const F0=Fd({__proto__:null,default:zd(po)},[po]);var Qd={exports:{}},vr={},ef={exports:{}},tf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(j,k){var G=j.length;j.push(k);e:for(;0<G;){var Z=G-1>>>1,we=j[Z];if(0<n(we,k))j[Z]=k,j[G]=we,G=Z;else break e}}function r(j){return j.length===0?null:j[0]}function i(j){if(j.length===0)return null;var k=j[0],G=j.pop();if(G!==k){j[0]=G;e:for(var Z=0,we=j.length,Ae=we>>>1;Z<Ae;){var $e=2*(Z+1)-1,He=j[$e],K=$e+1,ne=j[K];if(0>n(He,G))K<we&&0>n(ne,He)?(j[Z]=ne,j[K]=G,Z=K):(j[Z]=He,j[$e]=G,Z=$e);else if(K<we&&0>n(ne,G))j[Z]=ne,j[K]=G,Z=K;else break e}}return k}function n(j,k){var G=j.sortIndex-k.sortIndex;return G!==0?G:j.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var l=[],u=[],h=1,f=null,c=3,p=!1,v=!1,x=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(j){for(var k=r(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=j)i(u),k.sortIndex=k.expirationTime,t(l,k);else break;k=r(u)}}function _(j){if(x=!1,S(j),!v)if(r(l)!==null)v=!0,J(T);else{var k=r(u);k!==null&&W(_,k.startTime-j)}}function T(j,k){v=!1,x&&(x=!1,d(y),y=-1),p=!0;var G=c;try{for(S(k),f=r(l);f!==null&&(!(f.expirationTime>k)||j&&!P());){var Z=f.callback;if(typeof Z=="function"){f.callback=null,c=f.priorityLevel;var we=Z(f.expirationTime<=k);k=e.unstable_now(),typeof we=="function"?f.callback=we:f===r(l)&&i(l),S(k)}else i(l);f=r(l)}if(f!==null)var Ae=!0;else{var $e=r(u);$e!==null&&W(_,$e.startTime-k),Ae=!1}return Ae}finally{f=null,c=G,p=!1}}var R=!1,C=null,y=-1,A=5,L=-1;function P(){return!(e.unstable_now()-L<A)}function z(){if(C!==null){var j=e.unstable_now();L=j;var k=!0;try{k=C(!0,j)}finally{k?$():(R=!1,C=null)}}else R=!1}var $;if(typeof m=="function")$=function(){m(z)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,H=F.port2;F.port1.onmessage=z,$=function(){H.postMessage(null)}}else $=function(){g(z,0)};function J(j){C=j,R||(R=!0,$())}function W(j,k){y=g(function(){j(e.unstable_now())},k)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(j){j.callback=null},e.unstable_continueExecution=function(){v||p||(v=!0,J(T))},e.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<j?Math.floor(1e3/j):5},e.unstable_getCurrentPriorityLevel=function(){return c},e.unstable_getFirstCallbackNode=function(){return r(l)},e.unstable_next=function(j){switch(c){case 1:case 2:case 3:var k=3;break;default:k=c}var G=c;c=k;try{return j()}finally{c=G}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(j,k){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var G=c;c=j;try{return k()}finally{c=G}},e.unstable_scheduleCallback=function(j,k,G){var Z=e.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?Z+G:Z):G=Z,j){case 1:var we=-1;break;case 2:we=250;break;case 5:we=1073741823;break;case 4:we=1e4;break;default:we=5e3}return we=G+we,j={id:h++,callback:k,priorityLevel:j,startTime:G,expirationTime:we,sortIndex:-1},G>Z?(j.sortIndex=G,t(u,j),r(l)===null&&j===r(u)&&(x?(d(y),y=-1):x=!0,W(_,G-Z))):(j.sortIndex=we,t(l,j),v||p||(v=!0,J(T))),j},e.unstable_shouldYield=P,e.unstable_wrapCallback=function(j){var k=c;return function(){var G=c;c=k;try{return j.apply(this,arguments)}finally{c=G}}}})(tf),ef.exports=tf;var z0=ef.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k0=fo,_r=z0;function de(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var rf=new Set,Xa={};function cn(e,t){Fn(e,t),Fn(e+"Capture",t)}function Fn(e,t){for(Xa[e]=t,e=0;e<t.length;e++)rf.add(t[e])}var pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yu=Object.prototype.hasOwnProperty,B0=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,nf={},af={};function V0(e){return yu.call(af,e)?!0:yu.call(nf,e)?!1:B0.test(e)?af[e]=!0:(nf[e]=!0,!1)}function H0(e,t,r,i){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return i?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function G0(e,t,r,i){if(t===null||typeof t>"u"||H0(e,t,r,i))return!0;if(i)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ir(e,t,r,i,n,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=i,this.attributeNamespace=n,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var Gt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Gt[e]=new ir(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Gt[t]=new ir(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){Gt[e]=new ir(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Gt[e]=new ir(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Gt[e]=new ir(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){Gt[e]=new ir(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){Gt[e]=new ir(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){Gt[e]=new ir(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){Gt[e]=new ir(e,5,!1,e.toLowerCase(),null,!1,!1)});var xu=/[\-:]([a-z])/g;function Su(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(xu,Su);Gt[t]=new ir(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(xu,Su);Gt[t]=new ir(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(xu,Su);Gt[t]=new ir(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){Gt[e]=new ir(e,1,!1,e.toLowerCase(),null,!1,!1)}),Gt.xlinkHref=new ir("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){Gt[e]=new ir(e,1,!1,e.toLowerCase(),null,!0,!0)});function Mu(e,t,r,i){var n=Gt.hasOwnProperty(t)?Gt[t]:null;(n!==null?n.type!==0:i||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(G0(t,r,n,i)&&(r=null),i||n===null?V0(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):n.mustUseProperty?e[n.propertyName]=r===null?n.type===3?!1:"":r:(t=n.attributeName,i=n.attributeNamespace,r===null?e.removeAttribute(t):(n=n.type,r=n===3||n===4&&r===!0?"":""+r,i?e.setAttributeNS(i,t,r):e.setAttribute(t,r))))}var mi=k0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,mo=Symbol.for("react.element"),zn=Symbol.for("react.portal"),kn=Symbol.for("react.fragment"),Eu=Symbol.for("react.strict_mode"),Tu=Symbol.for("react.profiler"),sf=Symbol.for("react.provider"),of=Symbol.for("react.context"),wu=Symbol.for("react.forward_ref"),Au=Symbol.for("react.suspense"),Ru=Symbol.for("react.suspense_list"),Cu=Symbol.for("react.memo"),Ii=Symbol.for("react.lazy"),lf=Symbol.for("react.offscreen"),uf=Symbol.iterator;function ja(e){return e===null||typeof e!="object"?null:(e=uf&&e[uf]||e["@@iterator"],typeof e=="function"?e:null)}var Mt=Object.assign,bu;function $a(e){if(bu===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);bu=t&&t[1]||""}return`
`+bu+e}var Pu=!1;function Lu(e,t){if(!e||Pu)return"";Pu=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var i=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){i=u}e.call(t.prototype)}else{try{throw Error()}catch(u){i=u}e()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var n=u.stack.split(`
`),a=i.stack.split(`
`),s=n.length-1,o=a.length-1;1<=s&&0<=o&&n[s]!==a[o];)o--;for(;1<=s&&0<=o;s--,o--)if(n[s]!==a[o]){if(s!==1||o!==1)do if(s--,o--,0>o||n[s]!==a[o]){var l=`
`+n[s].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=s&&0<=o);break}}}finally{Pu=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?$a(e):""}function W0(e){switch(e.tag){case 5:return $a(e.type);case 16:return $a("Lazy");case 13:return $a("Suspense");case 19:return $a("SuspenseList");case 0:case 2:case 15:return e=Lu(e.type,!1),e;case 11:return e=Lu(e.type.render,!1),e;case 1:return e=Lu(e.type,!0),e;default:return""}}function Nu(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case kn:return"Fragment";case zn:return"Portal";case Tu:return"Profiler";case Eu:return"StrictMode";case Au:return"Suspense";case Ru:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case of:return(e.displayName||"Context")+".Consumer";case sf:return(e._context.displayName||"Context")+".Provider";case wu:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Cu:return t=e.displayName||null,t!==null?t:Nu(e.type)||"Memo";case Ii:t=e._payload,e=e._init;try{return Nu(e(t))}catch{}}return null}function X0(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Nu(t);case 8:return t===Eu?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Ui(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function j0(e){var t=cf(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var n=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){i=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function go(e){e._valueTracker||(e._valueTracker=j0(e))}function hf(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),i="";return e&&(i=cf(e)?e.checked?"true":"false":e.value),e=i,e!==r?(t.setValue(e),!0):!1}function vo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Du(e,t){var r=t.checked;return Mt({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function df(e,t){var r=t.defaultValue==null?"":t.defaultValue,i=t.checked!=null?t.checked:t.defaultChecked;r=Ui(t.value!=null?t.value:r),e._wrapperState={initialChecked:i,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ff(e,t){t=t.checked,t!=null&&Mu(e,"checked",t,!1)}function Iu(e,t){ff(e,t);var r=Ui(t.value),i=t.type;if(r!=null)i==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Uu(e,t.type,r):t.hasOwnProperty("defaultValue")&&Uu(e,t.type,Ui(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function pf(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var i=t.type;if(!(i!=="submit"&&i!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Uu(e,t,r){(t!=="number"||vo(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Ya=Array.isArray;function Bn(e,t,r,i){if(e=e.options,t){t={};for(var n=0;n<r.length;n++)t["$"+r[n]]=!0;for(r=0;r<e.length;r++)n=t.hasOwnProperty("$"+e[r].value),e[r].selected!==n&&(e[r].selected=n),n&&i&&(e[r].defaultSelected=!0)}else{for(r=""+Ui(r),t=null,n=0;n<e.length;n++){if(e[n].value===r){e[n].selected=!0,i&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function Ou(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(de(91));return Mt({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function mf(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(de(92));if(Ya(r)){if(1<r.length)throw Error(de(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:Ui(r)}}function gf(e,t){var r=Ui(t.value),i=Ui(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),i!=null&&(e.defaultValue=""+i)}function vf(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function _f(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Fu(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?_f(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var _o,yf=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,i,n){MSApp.execUnsafeLocalFunction(function(){return e(t,r,i,n)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(_o=_o||document.createElement("div"),_o.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=_o.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function qa(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var Ka={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$0=["Webkit","ms","Moz","O"];Object.keys(Ka).forEach(function(e){$0.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ka[t]=Ka[e]})});function xf(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||Ka.hasOwnProperty(e)&&Ka[e]?(""+t).trim():t+"px"}function Sf(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var i=r.indexOf("--")===0,n=xf(r,t[r],i);r==="float"&&(r="cssFloat"),i?e.setProperty(r,n):e[r]=n}}var Y0=Mt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zu(e,t){if(t){if(Y0[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(de(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(de(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(de(61))}if(t.style!=null&&typeof t.style!="object")throw Error(de(62))}}function ku(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Bu=null;function Vu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Hu=null,Vn=null,Hn=null;function Mf(e){if(e=_s(e)){if(typeof Hu!="function")throw Error(de(280));var t=e.stateNode;t&&(t=Vo(t),Hu(e.stateNode,e.type,t))}}function Ef(e){Vn?Hn?Hn.push(e):Hn=[e]:Vn=e}function Tf(){if(Vn){var e=Vn,t=Hn;if(Hn=Vn=null,Mf(e),t)for(e=0;e<t.length;e++)Mf(t[e])}}function wf(e,t){return e(t)}function Af(){}var Gu=!1;function Rf(e,t,r){if(Gu)return e(t,r);Gu=!0;try{return wf(e,t,r)}finally{Gu=!1,(Vn!==null||Hn!==null)&&(Af(),Tf())}}function Za(e,t){var r=e.stateNode;if(r===null)return null;var i=Vo(r);if(i===null)return null;r=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(de(231,t,typeof r));return r}var Wu=!1;if(pi)try{var Ja={};Object.defineProperty(Ja,"passive",{get:function(){Wu=!0}}),window.addEventListener("test",Ja,Ja),window.removeEventListener("test",Ja,Ja)}catch{Wu=!1}function q0(e,t,r,i,n,a,s,o,l){var u=Array.prototype.slice.call(arguments,3);try{t.apply(r,u)}catch(h){this.onError(h)}}var Qa=!1,yo=null,xo=!1,Xu=null,K0={onError:function(e){Qa=!0,yo=e}};function Z0(e,t,r,i,n,a,s,o,l){Qa=!1,yo=null,q0.apply(K0,arguments)}function J0(e,t,r,i,n,a,s,o,l){if(Z0.apply(this,arguments),Qa){if(Qa){var u=yo;Qa=!1,yo=null}else throw Error(de(198));xo||(xo=!0,Xu=u)}}function hn(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function Cf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function bf(e){if(hn(e)!==e)throw Error(de(188))}function Q0(e){var t=e.alternate;if(!t){if(t=hn(e),t===null)throw Error(de(188));return t!==e?null:e}for(var r=e,i=t;;){var n=r.return;if(n===null)break;var a=n.alternate;if(a===null){if(i=n.return,i!==null){r=i;continue}break}if(n.child===a.child){for(a=n.child;a;){if(a===r)return bf(n),e;if(a===i)return bf(n),t;a=a.sibling}throw Error(de(188))}if(r.return!==i.return)r=n,i=a;else{for(var s=!1,o=n.child;o;){if(o===r){s=!0,r=n,i=a;break}if(o===i){s=!0,i=n,r=a;break}o=o.sibling}if(!s){for(o=a.child;o;){if(o===r){s=!0,r=a,i=n;break}if(o===i){s=!0,i=a,r=n;break}o=o.sibling}if(!s)throw Error(de(189))}}if(r.alternate!==i)throw Error(de(190))}if(r.tag!==3)throw Error(de(188));return r.stateNode.current===r?e:t}function Pf(e){return e=Q0(e),e!==null?Lf(e):null}function Lf(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Lf(e);if(t!==null)return t;e=e.sibling}return null}var Nf=_r.unstable_scheduleCallback,Df=_r.unstable_cancelCallback,e_=_r.unstable_shouldYield,t_=_r.unstable_requestPaint,bt=_r.unstable_now,r_=_r.unstable_getCurrentPriorityLevel,ju=_r.unstable_ImmediatePriority,If=_r.unstable_UserBlockingPriority,So=_r.unstable_NormalPriority,i_=_r.unstable_LowPriority,Uf=_r.unstable_IdlePriority,Mo=null,Jr=null;function n_(e){if(Jr&&typeof Jr.onCommitFiberRoot=="function")try{Jr.onCommitFiberRoot(Mo,e,void 0,(e.current.flags&128)===128)}catch{}}var Br=Math.clz32?Math.clz32:o_,a_=Math.log,s_=Math.LN2;function o_(e){return e>>>=0,e===0?32:31-(a_(e)/s_|0)|0}var Eo=64,To=4194304;function es(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function wo(e,t){var r=e.pendingLanes;if(r===0)return 0;var i=0,n=e.suspendedLanes,a=e.pingedLanes,s=r&268435455;if(s!==0){var o=s&~n;o!==0?i=es(o):(a&=s,a!==0&&(i=es(a)))}else s=r&~n,s!==0?i=es(s):a!==0&&(i=es(a));if(i===0)return 0;if(t!==0&&t!==i&&!(t&n)&&(n=i&-i,a=t&-t,n>=a||n===16&&(a&4194240)!==0))return t;if(i&4&&(i|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=i;0<t;)r=31-Br(t),n=1<<r,i|=e[r],t&=~n;return i}function l_(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function u_(e,t){for(var r=e.suspendedLanes,i=e.pingedLanes,n=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-Br(a),o=1<<s,l=n[s];l===-1?(!(o&r)||o&i)&&(n[s]=l_(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}}function $u(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Of(){var e=Eo;return Eo<<=1,!(Eo&4194240)&&(Eo=64),e}function Yu(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function ts(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Br(t),e[t]=r}function c_(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<r;){var n=31-Br(r),a=1<<n;t[n]=0,i[n]=-1,e[n]=-1,r&=~a}}function qu(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var i=31-Br(r),n=1<<i;n&t|e[i]&t&&(e[i]|=t),r&=~n}}var ft=0;function Ff(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var zf,Ku,kf,Bf,Vf,Zu=!1,Ao=[],Oi=null,Fi=null,zi=null,rs=new Map,is=new Map,ki=[],h_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hf(e,t){switch(e){case"focusin":case"focusout":Oi=null;break;case"dragenter":case"dragleave":Fi=null;break;case"mouseover":case"mouseout":zi=null;break;case"pointerover":case"pointerout":rs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":is.delete(t.pointerId)}}function ns(e,t,r,i,n,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:i,nativeEvent:a,targetContainers:[n]},t!==null&&(t=_s(t),t!==null&&Ku(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function d_(e,t,r,i,n){switch(t){case"focusin":return Oi=ns(Oi,e,t,r,i,n),!0;case"dragenter":return Fi=ns(Fi,e,t,r,i,n),!0;case"mouseover":return zi=ns(zi,e,t,r,i,n),!0;case"pointerover":var a=n.pointerId;return rs.set(a,ns(rs.get(a)||null,e,t,r,i,n)),!0;case"gotpointercapture":return a=n.pointerId,is.set(a,ns(is.get(a)||null,e,t,r,i,n)),!0}return!1}function Gf(e){var t=dn(e.target);if(t!==null){var r=hn(t);if(r!==null){if(t=r.tag,t===13){if(t=Cf(r),t!==null){e.blockedOn=t,Vf(e.priority,function(){kf(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ro(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=Qu(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var i=new r.constructor(r.type,r);Bu=i,r.target.dispatchEvent(i),Bu=null}else return t=_s(r),t!==null&&Ku(t),e.blockedOn=r,!1;t.shift()}return!0}function Wf(e,t,r){Ro(e)&&r.delete(t)}function f_(){Zu=!1,Oi!==null&&Ro(Oi)&&(Oi=null),Fi!==null&&Ro(Fi)&&(Fi=null),zi!==null&&Ro(zi)&&(zi=null),rs.forEach(Wf),is.forEach(Wf)}function as(e,t){e.blockedOn===t&&(e.blockedOn=null,Zu||(Zu=!0,_r.unstable_scheduleCallback(_r.unstable_NormalPriority,f_)))}function ss(e){function t(n){return as(n,e)}if(0<Ao.length){as(Ao[0],e);for(var r=1;r<Ao.length;r++){var i=Ao[r];i.blockedOn===e&&(i.blockedOn=null)}}for(Oi!==null&&as(Oi,e),Fi!==null&&as(Fi,e),zi!==null&&as(zi,e),rs.forEach(t),is.forEach(t),r=0;r<ki.length;r++)i=ki[r],i.blockedOn===e&&(i.blockedOn=null);for(;0<ki.length&&(r=ki[0],r.blockedOn===null);)Gf(r),r.blockedOn===null&&ki.shift()}var Gn=mi.ReactCurrentBatchConfig,Co=!0;function p_(e,t,r,i){var n=ft,a=Gn.transition;Gn.transition=null;try{ft=1,Ju(e,t,r,i)}finally{ft=n,Gn.transition=a}}function m_(e,t,r,i){var n=ft,a=Gn.transition;Gn.transition=null;try{ft=4,Ju(e,t,r,i)}finally{ft=n,Gn.transition=a}}function Ju(e,t,r,i){if(Co){var n=Qu(e,t,r,i);if(n===null)gc(e,t,i,bo,r),Hf(e,i);else if(d_(n,e,t,r,i))i.stopPropagation();else if(Hf(e,i),t&4&&-1<h_.indexOf(e)){for(;n!==null;){var a=_s(n);if(a!==null&&zf(a),a=Qu(e,t,r,i),a===null&&gc(e,t,i,bo,r),a===n)break;n=a}n!==null&&i.stopPropagation()}else gc(e,t,i,null,r)}}var bo=null;function Qu(e,t,r,i){if(bo=null,e=Vu(i),e=dn(e),e!==null)if(t=hn(e),t===null)e=null;else if(r=t.tag,r===13){if(e=Cf(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return bo=e,null}function Xf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(r_()){case ju:return 1;case If:return 4;case So:case i_:return 16;case Uf:return 536870912;default:return 16}default:return 16}}var Bi=null,ec=null,Po=null;function jf(){if(Po)return Po;var e,t=ec,r=t.length,i,n="value"in Bi?Bi.value:Bi.textContent,a=n.length;for(e=0;e<r&&t[e]===n[e];e++);var s=r-e;for(i=1;i<=s&&t[r-i]===n[a-i];i++);return Po=n.slice(e,1<i?1-i:void 0)}function Lo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function No(){return!0}function $f(){return!1}function yr(e){function t(r,i,n,a,s){this._reactName=r,this._targetInst=n,this.type=i,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(r=e[o],this[o]=r?r(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?No:$f,this.isPropagationStopped=$f,this}return Mt(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=No)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=No)},persist:function(){},isPersistent:No}),t}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tc=yr(Wn),os=Mt({},Wn,{view:0,detail:0}),g_=yr(os),rc,ic,ls,Do=Mt({},os,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ac,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ls&&(ls&&e.type==="mousemove"?(rc=e.screenX-ls.screenX,ic=e.screenY-ls.screenY):ic=rc=0,ls=e),rc)},movementY:function(e){return"movementY"in e?e.movementY:ic}}),Yf=yr(Do),v_=Mt({},Do,{dataTransfer:0}),__=yr(v_),y_=Mt({},os,{relatedTarget:0}),nc=yr(y_),x_=Mt({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0}),S_=yr(x_),M_=Mt({},Wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),E_=yr(M_),T_=Mt({},Wn,{data:0}),qf=yr(T_),w_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},A_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},R_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function C_(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=R_[e])?!!t[e]:!1}function ac(){return C_}var b_=Mt({},os,{key:function(e){if(e.key){var t=w_[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Lo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?A_[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ac,charCode:function(e){return e.type==="keypress"?Lo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Lo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),P_=yr(b_),L_=Mt({},Do,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Kf=yr(L_),N_=Mt({},os,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ac}),D_=yr(N_),I_=Mt({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),U_=yr(I_),O_=Mt({},Do,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),F_=yr(O_),z_=[9,13,27,32],sc=pi&&"CompositionEvent"in window,us=null;pi&&"documentMode"in document&&(us=document.documentMode);var k_=pi&&"TextEvent"in window&&!us,Zf=pi&&(!sc||us&&8<us&&11>=us),Jf=" ",Qf=!1;function ep(e,t){switch(e){case"keyup":return z_.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function tp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Xn=!1;function B_(e,t){switch(e){case"compositionend":return tp(t);case"keypress":return t.which!==32?null:(Qf=!0,Jf);case"textInput":return e=t.data,e===Jf&&Qf?null:e;default:return null}}function V_(e,t){if(Xn)return e==="compositionend"||!sc&&ep(e,t)?(e=jf(),Po=ec=Bi=null,Xn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Zf&&t.locale!=="ko"?null:t.data;default:return null}}var H_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!H_[e.type]:t==="textarea"}function ip(e,t,r,i){Ef(i),t=zo(t,"onChange"),0<t.length&&(r=new tc("onChange","change",null,r,i),e.push({event:r,listeners:t}))}var cs=null,hs=null;function G_(e){Sp(e,0)}function Io(e){var t=Kn(e);if(hf(t))return e}function W_(e,t){if(e==="change")return t}var np=!1;if(pi){var oc;if(pi){var lc="oninput"in document;if(!lc){var ap=document.createElement("div");ap.setAttribute("oninput","return;"),lc=typeof ap.oninput=="function"}oc=lc}else oc=!1;np=oc&&(!document.documentMode||9<document.documentMode)}function sp(){cs&&(cs.detachEvent("onpropertychange",op),hs=cs=null)}function op(e){if(e.propertyName==="value"&&Io(hs)){var t=[];ip(t,hs,e,Vu(e)),Rf(G_,t)}}function X_(e,t,r){e==="focusin"?(sp(),cs=t,hs=r,cs.attachEvent("onpropertychange",op)):e==="focusout"&&sp()}function j_(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Io(hs)}function $_(e,t){if(e==="click")return Io(t)}function Y_(e,t){if(e==="input"||e==="change")return Io(t)}function q_(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Vr=typeof Object.is=="function"?Object.is:q_;function ds(e,t){if(Vr(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++){var n=r[i];if(!yu.call(t,n)||!Vr(e[n],t[n]))return!1}return!0}function lp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function up(e,t){var r=lp(e);e=0;for(var i;r;){if(r.nodeType===3){if(i=e+r.textContent.length,e<=t&&i>=t)return{node:r,offset:t-e};e=i}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=lp(r)}}function cp(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?cp(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function hp(){for(var e=window,t=vo();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=vo(e.document)}return t}function uc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function K_(e){var t=hp(),r=e.focusedElem,i=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&cp(r.ownerDocument.documentElement,r)){if(i!==null&&uc(r)){if(t=i.start,e=i.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var n=r.textContent.length,a=Math.min(i.start,n);i=i.end===void 0?a:Math.min(i.end,n),!e.extend&&a>i&&(n=i,i=a,a=n),n=up(r,a);var s=up(r,i);n&&s&&(e.rangeCount!==1||e.anchorNode!==n.node||e.anchorOffset!==n.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(n.node,n.offset),e.removeAllRanges(),a>i?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Z_=pi&&"documentMode"in document&&11>=document.documentMode,jn=null,cc=null,fs=null,hc=!1;function dp(e,t,r){var i=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;hc||jn==null||jn!==vo(i)||(i=jn,"selectionStart"in i&&uc(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),fs&&ds(fs,i)||(fs=i,i=zo(cc,"onSelect"),0<i.length&&(t=new tc("onSelect","select",null,t,r),e.push({event:t,listeners:i}),t.target=jn)))}function Uo(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var $n={animationend:Uo("Animation","AnimationEnd"),animationiteration:Uo("Animation","AnimationIteration"),animationstart:Uo("Animation","AnimationStart"),transitionend:Uo("Transition","TransitionEnd")},dc={},fp={};pi&&(fp=document.createElement("div").style,"AnimationEvent"in window||(delete $n.animationend.animation,delete $n.animationiteration.animation,delete $n.animationstart.animation),"TransitionEvent"in window||delete $n.transitionend.transition);function Oo(e){if(dc[e])return dc[e];if(!$n[e])return e;var t=$n[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in fp)return dc[e]=t[r];return e}var pp=Oo("animationend"),mp=Oo("animationiteration"),gp=Oo("animationstart"),vp=Oo("transitionend"),_p=new Map,yp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vi(e,t){_p.set(e,t),cn(t,[e])}for(var fc=0;fc<yp.length;fc++){var pc=yp[fc],J_=pc.toLowerCase(),Q_=pc[0].toUpperCase()+pc.slice(1);Vi(J_,"on"+Q_)}Vi(pp,"onAnimationEnd"),Vi(mp,"onAnimationIteration"),Vi(gp,"onAnimationStart"),Vi("dblclick","onDoubleClick"),Vi("focusin","onFocus"),Vi("focusout","onBlur"),Vi(vp,"onTransitionEnd"),Fn("onMouseEnter",["mouseout","mouseover"]),Fn("onMouseLeave",["mouseout","mouseover"]),Fn("onPointerEnter",["pointerout","pointerover"]),Fn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ps="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ey=new Set("cancel close invalid load scroll toggle".split(" ").concat(ps));function xp(e,t,r){var i=e.type||"unknown-event";e.currentTarget=r,J0(i,t,void 0,e),e.currentTarget=null}function Sp(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var i=e[r],n=i.event;i=i.listeners;e:{var a=void 0;if(t)for(var s=i.length-1;0<=s;s--){var o=i[s],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==a&&n.isPropagationStopped())break e;xp(n,o,u),a=l}else for(s=0;s<i.length;s++){if(o=i[s],l=o.instance,u=o.currentTarget,o=o.listener,l!==a&&n.isPropagationStopped())break e;xp(n,o,u),a=l}}}if(xo)throw e=Xu,xo=!1,Xu=null,e}function vt(e,t){var r=t[Mc];r===void 0&&(r=t[Mc]=new Set);var i=e+"__bubble";r.has(i)||(Mp(t,e,2,!1),r.add(i))}function mc(e,t,r){var i=0;t&&(i|=4),Mp(r,e,i,t)}var Fo="_reactListening"+Math.random().toString(36).slice(2);function ms(e){if(!e[Fo]){e[Fo]=!0,rf.forEach(function(r){r!=="selectionchange"&&(ey.has(r)||mc(r,!1,e),mc(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Fo]||(t[Fo]=!0,mc("selectionchange",!1,t))}}function Mp(e,t,r,i){switch(Xf(t)){case 1:var n=p_;break;case 4:n=m_;break;default:n=Ju}r=n.bind(null,t,r,e),n=void 0,!Wu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),i?n!==void 0?e.addEventListener(t,r,{capture:!0,passive:n}):e.addEventListener(t,r,!0):n!==void 0?e.addEventListener(t,r,{passive:n}):e.addEventListener(t,r,!1)}function gc(e,t,r,i,n){var a=i;if(!(t&1)&&!(t&2)&&i!==null)e:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var o=i.stateNode.containerInfo;if(o===n||o.nodeType===8&&o.parentNode===n)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===n||l.nodeType===8&&l.parentNode===n))return;s=s.return}for(;o!==null;){if(s=dn(o),s===null)return;if(l=s.tag,l===5||l===6){i=a=s;continue e}o=o.parentNode}}i=i.return}Rf(function(){var u=a,h=Vu(r),f=[];e:{var c=_p.get(e);if(c!==void 0){var p=tc,v=e;switch(e){case"keypress":if(Lo(r)===0)break e;case"keydown":case"keyup":p=P_;break;case"focusin":v="focus",p=nc;break;case"focusout":v="blur",p=nc;break;case"beforeblur":case"afterblur":p=nc;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Yf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=__;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=D_;break;case pp:case mp:case gp:p=S_;break;case vp:p=U_;break;case"scroll":p=g_;break;case"wheel":p=F_;break;case"copy":case"cut":case"paste":p=E_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Kf}var x=(t&4)!==0,g=!x&&e==="scroll",d=x?c!==null?c+"Capture":null:c;x=[];for(var m=u,S;m!==null;){S=m;var _=S.stateNode;if(S.tag===5&&_!==null&&(S=_,d!==null&&(_=Za(m,d),_!=null&&x.push(gs(m,_,S)))),g)break;m=m.return}0<x.length&&(c=new p(c,v,null,r,h),f.push({event:c,listeners:x}))}}if(!(t&7)){e:{if(c=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",c&&r!==Bu&&(v=r.relatedTarget||r.fromElement)&&(dn(v)||v[gi]))break e;if((p||c)&&(c=h.window===h?h:(c=h.ownerDocument)?c.defaultView||c.parentWindow:window,p?(v=r.relatedTarget||r.toElement,p=u,v=v?dn(v):null,v!==null&&(g=hn(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=u),p!==v)){if(x=Yf,_="onMouseLeave",d="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(x=Kf,_="onPointerLeave",d="onPointerEnter",m="pointer"),g=p==null?c:Kn(p),S=v==null?c:Kn(v),c=new x(_,m+"leave",p,r,h),c.target=g,c.relatedTarget=S,_=null,dn(h)===u&&(x=new x(d,m+"enter",v,r,h),x.target=S,x.relatedTarget=g,_=x),g=_,p&&v)t:{for(x=p,d=v,m=0,S=x;S;S=Yn(S))m++;for(S=0,_=d;_;_=Yn(_))S++;for(;0<m-S;)x=Yn(x),m--;for(;0<S-m;)d=Yn(d),S--;for(;m--;){if(x===d||d!==null&&x===d.alternate)break t;x=Yn(x),d=Yn(d)}x=null}else x=null;p!==null&&Ep(f,c,p,x,!1),v!==null&&g!==null&&Ep(f,g,v,x,!0)}}e:{if(c=u?Kn(u):window,p=c.nodeName&&c.nodeName.toLowerCase(),p==="select"||p==="input"&&c.type==="file")var T=W_;else if(rp(c))if(np)T=Y_;else{T=j_;var R=X_}else(p=c.nodeName)&&p.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(T=$_);if(T&&(T=T(e,u))){ip(f,T,r,h);break e}R&&R(e,c,u),e==="focusout"&&(R=c._wrapperState)&&R.controlled&&c.type==="number"&&Uu(c,"number",c.value)}switch(R=u?Kn(u):window,e){case"focusin":(rp(R)||R.contentEditable==="true")&&(jn=R,cc=u,fs=null);break;case"focusout":fs=cc=jn=null;break;case"mousedown":hc=!0;break;case"contextmenu":case"mouseup":case"dragend":hc=!1,dp(f,r,h);break;case"selectionchange":if(Z_)break;case"keydown":case"keyup":dp(f,r,h)}var C;if(sc)e:{switch(e){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Xn?ep(e,r)&&(y="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(y="onCompositionStart");y&&(Zf&&r.locale!=="ko"&&(Xn||y!=="onCompositionStart"?y==="onCompositionEnd"&&Xn&&(C=jf()):(Bi=h,ec="value"in Bi?Bi.value:Bi.textContent,Xn=!0)),R=zo(u,y),0<R.length&&(y=new qf(y,e,null,r,h),f.push({event:y,listeners:R}),C?y.data=C:(C=tp(r),C!==null&&(y.data=C)))),(C=k_?B_(e,r):V_(e,r))&&(u=zo(u,"onBeforeInput"),0<u.length&&(h=new qf("onBeforeInput","beforeinput",null,r,h),f.push({event:h,listeners:u}),h.data=C))}Sp(f,t)})}function gs(e,t,r){return{instance:e,listener:t,currentTarget:r}}function zo(e,t){for(var r=t+"Capture",i=[];e!==null;){var n=e,a=n.stateNode;n.tag===5&&a!==null&&(n=a,a=Za(e,r),a!=null&&i.unshift(gs(e,a,n)),a=Za(e,t),a!=null&&i.push(gs(e,a,n))),e=e.return}return i}function Yn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ep(e,t,r,i,n){for(var a=t._reactName,s=[];r!==null&&r!==i;){var o=r,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,n?(l=Za(r,a),l!=null&&s.unshift(gs(r,l,o))):n||(l=Za(r,a),l!=null&&s.push(gs(r,l,o)))),r=r.return}s.length!==0&&e.push({event:t,listeners:s})}var ty=/\r\n?/g,ry=/\u0000|\uFFFD/g;function Tp(e){return(typeof e=="string"?e:""+e).replace(ty,`
`).replace(ry,"")}function ko(e,t,r){if(t=Tp(t),Tp(e)!==t&&r)throw Error(de(425))}function Bo(){}var vc=null,_c=null;function yc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var xc=typeof setTimeout=="function"?setTimeout:void 0,iy=typeof clearTimeout=="function"?clearTimeout:void 0,wp=typeof Promise=="function"?Promise:void 0,ny=typeof queueMicrotask=="function"?queueMicrotask:typeof wp<"u"?function(e){return wp.resolve(null).then(e).catch(ay)}:xc;function ay(e){setTimeout(function(){throw e})}function Sc(e,t){var r=t,i=0;do{var n=r.nextSibling;if(e.removeChild(r),n&&n.nodeType===8)if(r=n.data,r==="/$"){if(i===0){e.removeChild(n),ss(t);return}i--}else r!=="$"&&r!=="$?"&&r!=="$!"||i++;r=n}while(r);ss(t)}function Hi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ap(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var qn=Math.random().toString(36).slice(2),Qr="__reactFiber$"+qn,vs="__reactProps$"+qn,gi="__reactContainer$"+qn,Mc="__reactEvents$"+qn,sy="__reactListeners$"+qn,oy="__reactHandles$"+qn;function dn(e){var t=e[Qr];if(t)return t;for(var r=e.parentNode;r;){if(t=r[gi]||r[Qr]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=Ap(e);e!==null;){if(r=e[Qr])return r;e=Ap(e)}return t}e=r,r=e.parentNode}return null}function _s(e){return e=e[Qr]||e[gi],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Kn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(de(33))}function Vo(e){return e[vs]||null}var Ec=[],Zn=-1;function Gi(e){return{current:e}}function _t(e){0>Zn||(e.current=Ec[Zn],Ec[Zn]=null,Zn--)}function gt(e,t){Zn++,Ec[Zn]=e.current,e.current=t}var Wi={},qt=Gi(Wi),lr=Gi(!1),fn=Wi;function Jn(e,t){var r=e.type.contextTypes;if(!r)return Wi;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===t)return i.__reactInternalMemoizedMaskedChildContext;var n={},a;for(a in r)n[a]=t[a];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=n),n}function ur(e){return e=e.childContextTypes,e!=null}function Ho(){_t(lr),_t(qt)}function Rp(e,t,r){if(qt.current!==Wi)throw Error(de(168));gt(qt,t),gt(lr,r)}function Cp(e,t,r){var i=e.stateNode;if(t=t.childContextTypes,typeof i.getChildContext!="function")return r;i=i.getChildContext();for(var n in i)if(!(n in t))throw Error(de(108,X0(e)||"Unknown",n));return Mt({},r,i)}function Go(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Wi,fn=qt.current,gt(qt,e),gt(lr,lr.current),!0}function bp(e,t,r){var i=e.stateNode;if(!i)throw Error(de(169));r?(e=Cp(e,t,fn),i.__reactInternalMemoizedMergedChildContext=e,_t(lr),_t(qt),gt(qt,e)):_t(lr),gt(lr,r)}var vi=null,Wo=!1,Tc=!1;function Pp(e){vi===null?vi=[e]:vi.push(e)}function ly(e){Wo=!0,Pp(e)}function Xi(){if(!Tc&&vi!==null){Tc=!0;var e=0,t=ft;try{var r=vi;for(ft=1;e<r.length;e++){var i=r[e];do i=i(!0);while(i!==null)}vi=null,Wo=!1}catch(n){throw vi!==null&&(vi=vi.slice(e+1)),Nf(ju,Xi),n}finally{ft=t,Tc=!1}}return null}var Qn=[],ea=0,Xo=null,jo=0,Rr=[],Cr=0,pn=null,_i=1,yi="";function mn(e,t){Qn[ea++]=jo,Qn[ea++]=Xo,Xo=e,jo=t}function Lp(e,t,r){Rr[Cr++]=_i,Rr[Cr++]=yi,Rr[Cr++]=pn,pn=e;var i=_i;e=yi;var n=32-Br(i)-1;i&=~(1<<n),r+=1;var a=32-Br(t)+n;if(30<a){var s=n-n%5;a=(i&(1<<s)-1).toString(32),i>>=s,n-=s,_i=1<<32-Br(t)+n|r<<n|i,yi=a+e}else _i=1<<a|r<<n|i,yi=e}function wc(e){e.return!==null&&(mn(e,1),Lp(e,1,0))}function Ac(e){for(;e===Xo;)Xo=Qn[--ea],Qn[ea]=null,jo=Qn[--ea],Qn[ea]=null;for(;e===pn;)pn=Rr[--Cr],Rr[Cr]=null,yi=Rr[--Cr],Rr[Cr]=null,_i=Rr[--Cr],Rr[Cr]=null}var xr=null,Sr=null,St=!1,Hr=null;function Np(e,t){var r=Nr(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function Dp(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,xr=e,Sr=Hi(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,xr=e,Sr=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=pn!==null?{id:_i,overflow:yi}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=Nr(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,xr=e,Sr=null,!0):!1;default:return!1}}function Rc(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Cc(e){if(St){var t=Sr;if(t){var r=t;if(!Dp(e,t)){if(Rc(e))throw Error(de(418));t=Hi(r.nextSibling);var i=xr;t&&Dp(e,t)?Np(i,r):(e.flags=e.flags&-4097|2,St=!1,xr=e)}}else{if(Rc(e))throw Error(de(418));e.flags=e.flags&-4097|2,St=!1,xr=e}}}function Ip(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;xr=e}function $o(e){if(e!==xr)return!1;if(!St)return Ip(e),St=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!yc(e.type,e.memoizedProps)),t&&(t=Sr)){if(Rc(e))throw Up(),Error(de(418));for(;t;)Np(e,t),t=Hi(t.nextSibling)}if(Ip(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(de(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){Sr=Hi(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}Sr=null}}else Sr=xr?Hi(e.stateNode.nextSibling):null;return!0}function Up(){for(var e=Sr;e;)e=Hi(e.nextSibling)}function ta(){Sr=xr=null,St=!1}function bc(e){Hr===null?Hr=[e]:Hr.push(e)}var uy=mi.ReactCurrentBatchConfig;function ys(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(de(309));var i=r.stateNode}if(!i)throw Error(de(147,e));var n=i,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var o=n.refs;s===null?delete o[a]:o[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(de(284));if(!r._owner)throw Error(de(290,e))}return e}function Yo(e,t){throw e=Object.prototype.toString.call(t),Error(de(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Op(e){var t=e._init;return t(e._payload)}function Fp(e){function t(d,m){if(e){var S=d.deletions;S===null?(d.deletions=[m],d.flags|=16):S.push(m)}}function r(d,m){if(!e)return null;for(;m!==null;)t(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function n(d,m){return d=Qi(d,m),d.index=0,d.sibling=null,d}function a(d,m,S){return d.index=S,e?(S=d.alternate,S!==null?(S=S.index,S<m?(d.flags|=2,m):S):(d.flags|=2,m)):(d.flags|=1048576,m)}function s(d){return e&&d.alternate===null&&(d.flags|=2),d}function o(d,m,S,_){return m===null||m.tag!==6?(m=xh(S,d.mode,_),m.return=d,m):(m=n(m,S),m.return=d,m)}function l(d,m,S,_){var T=S.type;return T===kn?h(d,m,S.props.children,_,S.key):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ii&&Op(T)===m.type)?(_=n(m,S.props),_.ref=ys(d,m,S),_.return=d,_):(_=_l(S.type,S.key,S.props,null,d.mode,_),_.ref=ys(d,m,S),_.return=d,_)}function u(d,m,S,_){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=Sh(S,d.mode,_),m.return=d,m):(m=n(m,S.children||[]),m.return=d,m)}function h(d,m,S,_,T){return m===null||m.tag!==7?(m=En(S,d.mode,_,T),m.return=d,m):(m=n(m,S),m.return=d,m)}function f(d,m,S){if(typeof m=="string"&&m!==""||typeof m=="number")return m=xh(""+m,d.mode,S),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case mo:return S=_l(m.type,m.key,m.props,null,d.mode,S),S.ref=ys(d,null,m),S.return=d,S;case zn:return m=Sh(m,d.mode,S),m.return=d,m;case Ii:var _=m._init;return f(d,_(m._payload),S)}if(Ya(m)||ja(m))return m=En(m,d.mode,S,null),m.return=d,m;Yo(d,m)}return null}function c(d,m,S,_){var T=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return T!==null?null:o(d,m,""+S,_);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case mo:return S.key===T?l(d,m,S,_):null;case zn:return S.key===T?u(d,m,S,_):null;case Ii:return T=S._init,c(d,m,T(S._payload),_)}if(Ya(S)||ja(S))return T!==null?null:h(d,m,S,_,null);Yo(d,S)}return null}function p(d,m,S,_,T){if(typeof _=="string"&&_!==""||typeof _=="number")return d=d.get(S)||null,o(m,d,""+_,T);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case mo:return d=d.get(_.key===null?S:_.key)||null,l(m,d,_,T);case zn:return d=d.get(_.key===null?S:_.key)||null,u(m,d,_,T);case Ii:var R=_._init;return p(d,m,S,R(_._payload),T)}if(Ya(_)||ja(_))return d=d.get(S)||null,h(m,d,_,T,null);Yo(m,_)}return null}function v(d,m,S,_){for(var T=null,R=null,C=m,y=m=0,A=null;C!==null&&y<S.length;y++){C.index>y?(A=C,C=null):A=C.sibling;var L=c(d,C,S[y],_);if(L===null){C===null&&(C=A);break}e&&C&&L.alternate===null&&t(d,C),m=a(L,m,y),R===null?T=L:R.sibling=L,R=L,C=A}if(y===S.length)return r(d,C),St&&mn(d,y),T;if(C===null){for(;y<S.length;y++)C=f(d,S[y],_),C!==null&&(m=a(C,m,y),R===null?T=C:R.sibling=C,R=C);return St&&mn(d,y),T}for(C=i(d,C);y<S.length;y++)A=p(C,d,y,S[y],_),A!==null&&(e&&A.alternate!==null&&C.delete(A.key===null?y:A.key),m=a(A,m,y),R===null?T=A:R.sibling=A,R=A);return e&&C.forEach(function(P){return t(d,P)}),St&&mn(d,y),T}function x(d,m,S,_){var T=ja(S);if(typeof T!="function")throw Error(de(150));if(S=T.call(S),S==null)throw Error(de(151));for(var R=T=null,C=m,y=m=0,A=null,L=S.next();C!==null&&!L.done;y++,L=S.next()){C.index>y?(A=C,C=null):A=C.sibling;var P=c(d,C,L.value,_);if(P===null){C===null&&(C=A);break}e&&C&&P.alternate===null&&t(d,C),m=a(P,m,y),R===null?T=P:R.sibling=P,R=P,C=A}if(L.done)return r(d,C),St&&mn(d,y),T;if(C===null){for(;!L.done;y++,L=S.next())L=f(d,L.value,_),L!==null&&(m=a(L,m,y),R===null?T=L:R.sibling=L,R=L);return St&&mn(d,y),T}for(C=i(d,C);!L.done;y++,L=S.next())L=p(C,d,y,L.value,_),L!==null&&(e&&L.alternate!==null&&C.delete(L.key===null?y:L.key),m=a(L,m,y),R===null?T=L:R.sibling=L,R=L);return e&&C.forEach(function(z){return t(d,z)}),St&&mn(d,y),T}function g(d,m,S,_){if(typeof S=="object"&&S!==null&&S.type===kn&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case mo:e:{for(var T=S.key,R=m;R!==null;){if(R.key===T){if(T=S.type,T===kn){if(R.tag===7){r(d,R.sibling),m=n(R,S.props.children),m.return=d,d=m;break e}}else if(R.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ii&&Op(T)===R.type){r(d,R.sibling),m=n(R,S.props),m.ref=ys(d,R,S),m.return=d,d=m;break e}r(d,R);break}else t(d,R);R=R.sibling}S.type===kn?(m=En(S.props.children,d.mode,_,S.key),m.return=d,d=m):(_=_l(S.type,S.key,S.props,null,d.mode,_),_.ref=ys(d,m,S),_.return=d,d=_)}return s(d);case zn:e:{for(R=S.key;m!==null;){if(m.key===R)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){r(d,m.sibling),m=n(m,S.children||[]),m.return=d,d=m;break e}else{r(d,m);break}else t(d,m);m=m.sibling}m=Sh(S,d.mode,_),m.return=d,d=m}return s(d);case Ii:return R=S._init,g(d,m,R(S._payload),_)}if(Ya(S))return v(d,m,S,_);if(ja(S))return x(d,m,S,_);Yo(d,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,m!==null&&m.tag===6?(r(d,m.sibling),m=n(m,S),m.return=d,d=m):(r(d,m),m=xh(S,d.mode,_),m.return=d,d=m),s(d)):r(d,m)}return g}var ra=Fp(!0),zp=Fp(!1),qo=Gi(null),Ko=null,ia=null,Pc=null;function Lc(){Pc=ia=Ko=null}function Nc(e){var t=qo.current;_t(qo),e._currentValue=t}function Dc(e,t,r){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===r)break;e=e.return}}function na(e,t){Ko=e,Pc=ia=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(cr=!0),e.firstContext=null)}function br(e){var t=e._currentValue;if(Pc!==e)if(e={context:e,memoizedValue:t,next:null},ia===null){if(Ko===null)throw Error(de(308));ia=e,Ko.dependencies={lanes:0,firstContext:e}}else ia=ia.next=e;return t}var gn=null;function Ic(e){gn===null?gn=[e]:gn.push(e)}function kp(e,t,r,i){var n=t.interleaved;return n===null?(r.next=r,Ic(t)):(r.next=n.next,n.next=r),t.interleaved=r,xi(e,i)}function xi(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var ji=!1;function Uc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Bp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Si(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function $i(e,t,r){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,ut&2){var n=i.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),i.pending=t,xi(e,r)}return n=i.interleaved,n===null?(t.next=t,Ic(i)):(t.next=n.next,n.next=t),i.interleaved=t,xi(e,r)}function Zo(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var i=t.lanes;i&=e.pendingLanes,r|=i,t.lanes=r,qu(e,r)}}function Vp(e,t){var r=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,r===i)){var n=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var s={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?n=a=s:a=a.next=s,r=r.next}while(r!==null);a===null?n=a=t:a=a.next=t}else n=a=t;r={baseState:i.baseState,firstBaseUpdate:n,lastBaseUpdate:a,shared:i.shared,effects:i.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function Jo(e,t,r,i){var n=e.updateQueue;ji=!1;var a=n.firstBaseUpdate,s=n.lastBaseUpdate,o=n.shared.pending;if(o!==null){n.shared.pending=null;var l=o,u=l.next;l.next=null,s===null?a=u:s.next=u,s=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==s&&(o===null?h.firstBaseUpdate=u:o.next=u,h.lastBaseUpdate=l))}if(a!==null){var f=n.baseState;s=0,h=u=l=null,o=a;do{var c=o.lane,p=o.eventTime;if((i&c)===c){h!==null&&(h=h.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=e,x=o;switch(c=t,p=r,x.tag){case 1:if(v=x.payload,typeof v=="function"){f=v.call(p,f,c);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,c=typeof v=="function"?v.call(p,f,c):v,c==null)break e;f=Mt({},f,c);break e;case 2:ji=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,c=n.effects,c===null?n.effects=[o]:c.push(o))}else p={eventTime:p,lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(u=h=p,l=f):h=h.next=p,s|=c;if(o=o.next,o===null){if(o=n.shared.pending,o===null)break;c=o,o=c.next,c.next=null,n.lastBaseUpdate=c,n.shared.pending=null}}while(!0);if(h===null&&(l=f),n.baseState=l,n.firstBaseUpdate=u,n.lastBaseUpdate=h,t=n.shared.interleaved,t!==null){n=t;do s|=n.lane,n=n.next;while(n!==t)}else a===null&&(n.shared.lanes=0);yn|=s,e.lanes=s,e.memoizedState=f}}function Hp(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var i=e[t],n=i.callback;if(n!==null){if(i.callback=null,i=r,typeof n!="function")throw Error(de(191,n));n.call(i)}}}var xs={},ei=Gi(xs),Ss=Gi(xs),Ms=Gi(xs);function vn(e){if(e===xs)throw Error(de(174));return e}function Oc(e,t){switch(gt(Ms,t),gt(Ss,e),gt(ei,xs),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Fu(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Fu(t,e)}_t(ei),gt(ei,t)}function aa(){_t(ei),_t(Ss),_t(Ms)}function Gp(e){vn(Ms.current);var t=vn(ei.current),r=Fu(t,e.type);t!==r&&(gt(Ss,e),gt(ei,r))}function Fc(e){Ss.current===e&&(_t(ei),_t(Ss))}var Et=Gi(0);function Qo(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var zc=[];function kc(){for(var e=0;e<zc.length;e++)zc[e]._workInProgressVersionPrimary=null;zc.length=0}var el=mi.ReactCurrentDispatcher,Bc=mi.ReactCurrentBatchConfig,_n=0,Tt=null,Ut=null,Bt=null,tl=!1,Es=!1,Ts=0,cy=0;function Kt(){throw Error(de(321))}function Vc(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!Vr(e[r],t[r]))return!1;return!0}function Hc(e,t,r,i,n,a){if(_n=a,Tt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,el.current=e===null||e.memoizedState===null?py:my,e=r(i,n),Es){a=0;do{if(Es=!1,Ts=0,25<=a)throw Error(de(301));a+=1,Bt=Ut=null,t.updateQueue=null,el.current=gy,e=r(i,n)}while(Es)}if(el.current=nl,t=Ut!==null&&Ut.next!==null,_n=0,Bt=Ut=Tt=null,tl=!1,t)throw Error(de(300));return e}function Gc(){var e=Ts!==0;return Ts=0,e}function ti(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bt===null?Tt.memoizedState=Bt=e:Bt=Bt.next=e,Bt}function Pr(){if(Ut===null){var e=Tt.alternate;e=e!==null?e.memoizedState:null}else e=Ut.next;var t=Bt===null?Tt.memoizedState:Bt.next;if(t!==null)Bt=t,Ut=e;else{if(e===null)throw Error(de(310));Ut=e,e={memoizedState:Ut.memoizedState,baseState:Ut.baseState,baseQueue:Ut.baseQueue,queue:Ut.queue,next:null},Bt===null?Tt.memoizedState=Bt=e:Bt=Bt.next=e}return Bt}function ws(e,t){return typeof t=="function"?t(e):t}function Wc(e){var t=Pr(),r=t.queue;if(r===null)throw Error(de(311));r.lastRenderedReducer=e;var i=Ut,n=i.baseQueue,a=r.pending;if(a!==null){if(n!==null){var s=n.next;n.next=a.next,a.next=s}i.baseQueue=n=a,r.pending=null}if(n!==null){a=n.next,i=i.baseState;var o=s=null,l=null,u=a;do{var h=u.lane;if((_n&h)===h)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:e(i,u.action);else{var f={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=f,s=i):l=l.next=f,Tt.lanes|=h,yn|=h}u=u.next}while(u!==null&&u!==a);l===null?s=i:l.next=o,Vr(i,t.memoizedState)||(cr=!0),t.memoizedState=i,t.baseState=s,t.baseQueue=l,r.lastRenderedState=i}if(e=r.interleaved,e!==null){n=e;do a=n.lane,Tt.lanes|=a,yn|=a,n=n.next;while(n!==e)}else n===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function Xc(e){var t=Pr(),r=t.queue;if(r===null)throw Error(de(311));r.lastRenderedReducer=e;var i=r.dispatch,n=r.pending,a=t.memoizedState;if(n!==null){r.pending=null;var s=n=n.next;do a=e(a,s.action),s=s.next;while(s!==n);Vr(a,t.memoizedState)||(cr=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,i]}function Wp(){}function Xp(e,t){var r=Tt,i=Pr(),n=t(),a=!Vr(i.memoizedState,n);if(a&&(i.memoizedState=n,cr=!0),i=i.queue,jc(Yp.bind(null,r,i,e),[e]),i.getSnapshot!==t||a||Bt!==null&&Bt.memoizedState.tag&1){if(r.flags|=2048,As(9,$p.bind(null,r,i,n,t),void 0,null),Vt===null)throw Error(de(349));_n&30||jp(r,t,n)}return n}function jp(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=Tt.updateQueue,t===null?(t={lastEffect:null,stores:null},Tt.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function $p(e,t,r,i){t.value=r,t.getSnapshot=i,qp(t)&&Kp(e)}function Yp(e,t,r){return r(function(){qp(t)&&Kp(e)})}function qp(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!Vr(e,r)}catch{return!0}}function Kp(e){var t=xi(e,1);t!==null&&jr(t,e,1,-1)}function Zp(e){var t=ti();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ws,lastRenderedState:e},t.queue=e,e=e.dispatch=fy.bind(null,Tt,e),[t.memoizedState,e]}function As(e,t,r,i){return e={tag:e,create:t,destroy:r,deps:i,next:null},t=Tt.updateQueue,t===null?(t={lastEffect:null,stores:null},Tt.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,t.lastEffect=e)),e}function Jp(){return Pr().memoizedState}function rl(e,t,r,i){var n=ti();Tt.flags|=e,n.memoizedState=As(1|t,r,void 0,i===void 0?null:i)}function il(e,t,r,i){var n=Pr();i=i===void 0?null:i;var a=void 0;if(Ut!==null){var s=Ut.memoizedState;if(a=s.destroy,i!==null&&Vc(i,s.deps)){n.memoizedState=As(t,r,a,i);return}}Tt.flags|=e,n.memoizedState=As(1|t,r,a,i)}function Qp(e,t){return rl(8390656,8,e,t)}function jc(e,t){return il(2048,8,e,t)}function em(e,t){return il(4,2,e,t)}function tm(e,t){return il(4,4,e,t)}function rm(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function im(e,t,r){return r=r!=null?r.concat([e]):null,il(4,4,rm.bind(null,t,e),r)}function $c(){}function nm(e,t){var r=Pr();t=t===void 0?null:t;var i=r.memoizedState;return i!==null&&t!==null&&Vc(t,i[1])?i[0]:(r.memoizedState=[e,t],e)}function am(e,t){var r=Pr();t=t===void 0?null:t;var i=r.memoizedState;return i!==null&&t!==null&&Vc(t,i[1])?i[0]:(e=e(),r.memoizedState=[e,t],e)}function sm(e,t,r){return _n&21?(Vr(r,t)||(r=Of(),Tt.lanes|=r,yn|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,cr=!0),e.memoizedState=r)}function hy(e,t){var r=ft;ft=r!==0&&4>r?r:4,e(!0);var i=Bc.transition;Bc.transition={};try{e(!1),t()}finally{ft=r,Bc.transition=i}}function om(){return Pr().memoizedState}function dy(e,t,r){var i=Zi(e);if(r={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null},lm(e))um(t,r);else if(r=kp(e,t,r,i),r!==null){var n=ar();jr(r,e,i,n),cm(r,t,i)}}function fy(e,t,r){var i=Zi(e),n={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null};if(lm(e))um(t,n);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,o=a(s,r);if(n.hasEagerState=!0,n.eagerState=o,Vr(o,s)){var l=t.interleaved;l===null?(n.next=n,Ic(t)):(n.next=l.next,l.next=n),t.interleaved=n;return}}catch{}finally{}r=kp(e,t,n,i),r!==null&&(n=ar(),jr(r,e,i,n),cm(r,t,i))}}function lm(e){var t=e.alternate;return e===Tt||t!==null&&t===Tt}function um(e,t){Es=tl=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function cm(e,t,r){if(r&4194240){var i=t.lanes;i&=e.pendingLanes,r|=i,t.lanes=r,qu(e,r)}}var nl={readContext:br,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useInsertionEffect:Kt,useLayoutEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useMutableSource:Kt,useSyncExternalStore:Kt,useId:Kt,unstable_isNewReconciler:!1},py={readContext:br,useCallback:function(e,t){return ti().memoizedState=[e,t===void 0?null:t],e},useContext:br,useEffect:Qp,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,rl(4194308,4,rm.bind(null,t,e),r)},useLayoutEffect:function(e,t){return rl(4194308,4,e,t)},useInsertionEffect:function(e,t){return rl(4,2,e,t)},useMemo:function(e,t){var r=ti();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var i=ti();return t=r!==void 0?r(t):t,i.memoizedState=i.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},i.queue=e,e=e.dispatch=dy.bind(null,Tt,e),[i.memoizedState,e]},useRef:function(e){var t=ti();return e={current:e},t.memoizedState=e},useState:Zp,useDebugValue:$c,useDeferredValue:function(e){return ti().memoizedState=e},useTransition:function(){var e=Zp(!1),t=e[0];return e=hy.bind(null,e[1]),ti().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var i=Tt,n=ti();if(St){if(r===void 0)throw Error(de(407));r=r()}else{if(r=t(),Vt===null)throw Error(de(349));_n&30||jp(i,t,r)}n.memoizedState=r;var a={value:r,getSnapshot:t};return n.queue=a,Qp(Yp.bind(null,i,a,e),[e]),i.flags|=2048,As(9,$p.bind(null,i,a,r,t),void 0,null),r},useId:function(){var e=ti(),t=Vt.identifierPrefix;if(St){var r=yi,i=_i;r=(i&~(1<<32-Br(i)-1)).toString(32)+r,t=":"+t+"R"+r,r=Ts++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=cy++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},my={readContext:br,useCallback:nm,useContext:br,useEffect:jc,useImperativeHandle:im,useInsertionEffect:em,useLayoutEffect:tm,useMemo:am,useReducer:Wc,useRef:Jp,useState:function(){return Wc(ws)},useDebugValue:$c,useDeferredValue:function(e){var t=Pr();return sm(t,Ut.memoizedState,e)},useTransition:function(){var e=Wc(ws)[0],t=Pr().memoizedState;return[e,t]},useMutableSource:Wp,useSyncExternalStore:Xp,useId:om,unstable_isNewReconciler:!1},gy={readContext:br,useCallback:nm,useContext:br,useEffect:jc,useImperativeHandle:im,useInsertionEffect:em,useLayoutEffect:tm,useMemo:am,useReducer:Xc,useRef:Jp,useState:function(){return Xc(ws)},useDebugValue:$c,useDeferredValue:function(e){var t=Pr();return Ut===null?t.memoizedState=e:sm(t,Ut.memoizedState,e)},useTransition:function(){var e=Xc(ws)[0],t=Pr().memoizedState;return[e,t]},useMutableSource:Wp,useSyncExternalStore:Xp,useId:om,unstable_isNewReconciler:!1};function Gr(e,t){if(e&&e.defaultProps){t=Mt({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function Yc(e,t,r,i){t=e.memoizedState,r=r(i,t),r=r==null?t:Mt({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var al={isMounted:function(e){return(e=e._reactInternals)?hn(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var i=ar(),n=Zi(e),a=Si(i,n);a.payload=t,r!=null&&(a.callback=r),t=$i(e,a,n),t!==null&&(jr(t,e,n,i),Zo(t,e,n))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var i=ar(),n=Zi(e),a=Si(i,n);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=$i(e,a,n),t!==null&&(jr(t,e,n,i),Zo(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=ar(),i=Zi(e),n=Si(r,i);n.tag=2,t!=null&&(n.callback=t),t=$i(e,n,i),t!==null&&(jr(t,e,i,r),Zo(t,e,i))}};function hm(e,t,r,i,n,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,s):t.prototype&&t.prototype.isPureReactComponent?!ds(r,i)||!ds(n,a):!0}function dm(e,t,r){var i=!1,n=Wi,a=t.contextType;return typeof a=="object"&&a!==null?a=br(a):(n=ur(t)?fn:qt.current,i=t.contextTypes,a=(i=i!=null)?Jn(e,n):Wi),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=al,e.stateNode=t,t._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=a),t}function fm(e,t,r,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,i),t.state!==e&&al.enqueueReplaceState(t,t.state,null)}function qc(e,t,r,i){var n=e.stateNode;n.props=r,n.state=e.memoizedState,n.refs={},Uc(e);var a=t.contextType;typeof a=="object"&&a!==null?n.context=br(a):(a=ur(t)?fn:qt.current,n.context=Jn(e,a)),n.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Yc(e,t,a,r),n.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(t=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),t!==n.state&&al.enqueueReplaceState(n,n.state,null),Jo(e,r,n,i),n.state=e.memoizedState),typeof n.componentDidMount=="function"&&(e.flags|=4194308)}function sa(e,t){try{var r="",i=t;do r+=W0(i),i=i.return;while(i);var n=r}catch(a){n=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:n,digest:null}}function Kc(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function Zc(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var vy=typeof WeakMap=="function"?WeakMap:Map;function pm(e,t,r){r=Si(-1,r),r.tag=3,r.payload={element:null};var i=t.value;return r.callback=function(){dl||(dl=!0,dh=i),Zc(e,t)},r}function mm(e,t,r){r=Si(-1,r),r.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var n=t.value;r.payload=function(){return i(n)},r.callback=function(){Zc(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){Zc(e,t),typeof i!="function"&&(qi===null?qi=new Set([this]):qi.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),r}function gm(e,t,r){var i=e.pingCache;if(i===null){i=e.pingCache=new vy;var n=new Set;i.set(t,n)}else n=i.get(t),n===void 0&&(n=new Set,i.set(t,n));n.has(r)||(n.add(r),e=Ly.bind(null,e,t,r),t.then(e,e))}function vm(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function _m(e,t,r,i,n){return e.mode&1?(e.flags|=65536,e.lanes=n,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=Si(-1,1),t.tag=2,$i(r,t,1))),r.lanes|=1),e)}var _y=mi.ReactCurrentOwner,cr=!1;function nr(e,t,r,i){t.child=e===null?zp(t,null,r,i):ra(t,e.child,r,i)}function ym(e,t,r,i,n){r=r.render;var a=t.ref;return na(t,n),i=Hc(e,t,r,i,a,n),r=Gc(),e!==null&&!cr?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n,Mi(e,t,n)):(St&&r&&wc(t),t.flags|=1,nr(e,t,i,n),t.child)}function xm(e,t,r,i,n){if(e===null){var a=r.type;return typeof a=="function"&&!yh(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,Sm(e,t,a,i,n)):(e=_l(r.type,null,i,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&n)){var s=a.memoizedProps;if(r=r.compare,r=r!==null?r:ds,r(s,i)&&e.ref===t.ref)return Mi(e,t,n)}return t.flags|=1,e=Qi(a,i),e.ref=t.ref,e.return=t,t.child=e}function Sm(e,t,r,i,n){if(e!==null){var a=e.memoizedProps;if(ds(a,i)&&e.ref===t.ref)if(cr=!1,t.pendingProps=i=a,(e.lanes&n)!==0)e.flags&131072&&(cr=!0);else return t.lanes=e.lanes,Mi(e,t,n)}return Jc(e,t,r,i,n)}function Mm(e,t,r){var i=t.pendingProps,n=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},gt(la,Mr),Mr|=r;else{if(!(r&1073741824))return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,gt(la,Mr),Mr|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=a!==null?a.baseLanes:r,gt(la,Mr),Mr|=i}else a!==null?(i=a.baseLanes|r,t.memoizedState=null):i=r,gt(la,Mr),Mr|=i;return nr(e,t,n,r),t.child}function Em(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function Jc(e,t,r,i,n){var a=ur(r)?fn:qt.current;return a=Jn(t,a),na(t,n),r=Hc(e,t,r,i,a,n),i=Gc(),e!==null&&!cr?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n,Mi(e,t,n)):(St&&i&&wc(t),t.flags|=1,nr(e,t,r,n),t.child)}function Tm(e,t,r,i,n){if(ur(r)){var a=!0;Go(t)}else a=!1;if(na(t,n),t.stateNode===null)ol(e,t),dm(t,r,i),qc(t,r,i,n),i=!0;else if(e===null){var s=t.stateNode,o=t.memoizedProps;s.props=o;var l=s.context,u=r.contextType;typeof u=="object"&&u!==null?u=br(u):(u=ur(r)?fn:qt.current,u=Jn(t,u));var h=r.getDerivedStateFromProps,f=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function";f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==i||l!==u)&&fm(t,s,i,u),ji=!1;var c=t.memoizedState;s.state=c,Jo(t,i,s,n),l=t.memoizedState,o!==i||c!==l||lr.current||ji?(typeof h=="function"&&(Yc(t,r,h,i),l=t.memoizedState),(o=ji||hm(t,r,o,i,c,l,u))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=l),s.props=i,s.state=l,s.context=u,i=o):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{s=t.stateNode,Bp(e,t),o=t.memoizedProps,u=t.type===t.elementType?o:Gr(t.type,o),s.props=u,f=t.pendingProps,c=s.context,l=r.contextType,typeof l=="object"&&l!==null?l=br(l):(l=ur(r)?fn:qt.current,l=Jn(t,l));var p=r.getDerivedStateFromProps;(h=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==f||c!==l)&&fm(t,s,i,l),ji=!1,c=t.memoizedState,s.state=c,Jo(t,i,s,n);var v=t.memoizedState;o!==f||c!==v||lr.current||ji?(typeof p=="function"&&(Yc(t,r,p,i),v=t.memoizedState),(u=ji||hm(t,r,u,i,c,v,l)||!1)?(h||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,v,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,v,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&c===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&c===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=v),s.props=i,s.state=v,s.context=l,i=u):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&c===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&c===e.memoizedState||(t.flags|=1024),i=!1)}return Qc(e,t,r,i,a,n)}function Qc(e,t,r,i,n,a){Em(e,t);var s=(t.flags&128)!==0;if(!i&&!s)return n&&bp(t,r,!1),Mi(e,t,a);i=t.stateNode,_y.current=t;var o=s&&typeof r.getDerivedStateFromError!="function"?null:i.render();return t.flags|=1,e!==null&&s?(t.child=ra(t,e.child,null,a),t.child=ra(t,null,o,a)):nr(e,t,o,a),t.memoizedState=i.state,n&&bp(t,r,!0),t.child}function wm(e){var t=e.stateNode;t.pendingContext?Rp(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Rp(e,t.context,!1),Oc(e,t.containerInfo)}function Am(e,t,r,i,n){return ta(),bc(n),t.flags|=256,nr(e,t,r,i),t.child}var eh={dehydrated:null,treeContext:null,retryLane:0};function th(e){return{baseLanes:e,cachePool:null,transitions:null}}function Rm(e,t,r){var i=t.pendingProps,n=Et.current,a=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(n&2)!==0),o?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(n|=1),gt(Et,n&1),e===null)return Cc(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=i.children,e=i.fallback,a?(i=t.mode,a=t.child,s={mode:"hidden",children:s},!(i&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=yl(s,i,0,null),e=En(e,i,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=th(r),t.memoizedState=eh,e):rh(t,s));if(n=e.memoizedState,n!==null&&(o=n.dehydrated,o!==null))return yy(e,t,s,i,o,n,r);if(a){a=i.fallback,s=t.mode,n=e.child,o=n.sibling;var l={mode:"hidden",children:i.children};return!(s&1)&&t.child!==n?(i=t.child,i.childLanes=0,i.pendingProps=l,t.deletions=null):(i=Qi(n,l),i.subtreeFlags=n.subtreeFlags&14680064),o!==null?a=Qi(o,a):(a=En(a,s,r,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,i=a,a=t.child,s=e.child.memoizedState,s=s===null?th(r):{baseLanes:s.baseLanes|r,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~r,t.memoizedState=eh,i}return a=e.child,e=a.sibling,i=Qi(a,{mode:"visible",children:i.children}),!(t.mode&1)&&(i.lanes=r),i.return=t,i.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=i,t.memoizedState=null,i}function rh(e,t){return t=yl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function sl(e,t,r,i){return i!==null&&bc(i),ra(t,e.child,null,r),e=rh(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function yy(e,t,r,i,n,a,s){if(r)return t.flags&256?(t.flags&=-257,i=Kc(Error(de(422))),sl(e,t,s,i)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=i.fallback,n=t.mode,i=yl({mode:"visible",children:i.children},n,0,null),a=En(a,n,s,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,t.mode&1&&ra(t,e.child,null,s),t.child.memoizedState=th(s),t.memoizedState=eh,a);if(!(t.mode&1))return sl(e,t,s,null);if(n.data==="$!"){if(i=n.nextSibling&&n.nextSibling.dataset,i)var o=i.dgst;return i=o,a=Error(de(419)),i=Kc(a,i,void 0),sl(e,t,s,i)}if(o=(s&e.childLanes)!==0,cr||o){if(i=Vt,i!==null){switch(s&-s){case 4:n=2;break;case 16:n=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:n=32;break;case 536870912:n=268435456;break;default:n=0}n=n&(i.suspendedLanes|s)?0:n,n!==0&&n!==a.retryLane&&(a.retryLane=n,xi(e,n),jr(i,e,n,-1))}return _h(),i=Kc(Error(de(421))),sl(e,t,s,i)}return n.data==="$?"?(t.flags|=128,t.child=e.child,t=Ny.bind(null,e),n._reactRetry=t,null):(e=a.treeContext,Sr=Hi(n.nextSibling),xr=t,St=!0,Hr=null,e!==null&&(Rr[Cr++]=_i,Rr[Cr++]=yi,Rr[Cr++]=pn,_i=e.id,yi=e.overflow,pn=t),t=rh(t,i.children),t.flags|=4096,t)}function Cm(e,t,r){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Dc(e.return,t,r)}function ih(e,t,r,i,n){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:n}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=r,a.tailMode=n)}function bm(e,t,r){var i=t.pendingProps,n=i.revealOrder,a=i.tail;if(nr(e,t,i.children,r),i=Et.current,i&2)i=i&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cm(e,r,t);else if(e.tag===19)Cm(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(gt(Et,i),!(t.mode&1))t.memoizedState=null;else switch(n){case"forwards":for(r=t.child,n=null;r!==null;)e=r.alternate,e!==null&&Qo(e)===null&&(n=r),r=r.sibling;r=n,r===null?(n=t.child,t.child=null):(n=r.sibling,r.sibling=null),ih(t,!1,n,r,a);break;case"backwards":for(r=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Qo(e)===null){t.child=n;break}e=n.sibling,n.sibling=r,r=n,n=e}ih(t,!0,r,null,a);break;case"together":ih(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ol(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Mi(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),yn|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(de(153));if(t.child!==null){for(e=t.child,r=Qi(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=Qi(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function xy(e,t,r){switch(t.tag){case 3:wm(t),ta();break;case 5:Gp(t);break;case 1:ur(t.type)&&Go(t);break;case 4:Oc(t,t.stateNode.containerInfo);break;case 10:var i=t.type._context,n=t.memoizedProps.value;gt(qo,i._currentValue),i._currentValue=n;break;case 13:if(i=t.memoizedState,i!==null)return i.dehydrated!==null?(gt(Et,Et.current&1),t.flags|=128,null):r&t.child.childLanes?Rm(e,t,r):(gt(Et,Et.current&1),e=Mi(e,t,r),e!==null?e.sibling:null);gt(Et,Et.current&1);break;case 19:if(i=(r&t.childLanes)!==0,e.flags&128){if(i)return bm(e,t,r);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),gt(Et,Et.current),i)break;return null;case 22:case 23:return t.lanes=0,Mm(e,t,r)}return Mi(e,t,r)}var Pm,nh,Lm,Nm;Pm=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},nh=function(){},Lm=function(e,t,r,i){var n=e.memoizedProps;if(n!==i){e=t.stateNode,vn(ei.current);var a=null;switch(r){case"input":n=Du(e,n),i=Du(e,i),a=[];break;case"select":n=Mt({},n,{value:void 0}),i=Mt({},i,{value:void 0}),a=[];break;case"textarea":n=Ou(e,n),i=Ou(e,i),a=[];break;default:typeof n.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=Bo)}zu(r,i);var s;r=null;for(u in n)if(!i.hasOwnProperty(u)&&n.hasOwnProperty(u)&&n[u]!=null)if(u==="style"){var o=n[u];for(s in o)o.hasOwnProperty(s)&&(r||(r={}),r[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Xa.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in i){var l=i[u];if(o=n!=null?n[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(s in o)!o.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(r||(r={}),r[s]="");for(s in l)l.hasOwnProperty(s)&&o[s]!==l[s]&&(r||(r={}),r[s]=l[s])}else r||(a||(a=[]),a.push(u,r)),r=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(a=a||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Xa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&vt("scroll",e),a||o===l||(a=[])):(a=a||[]).push(u,l))}r&&(a=a||[]).push("style",r);var u=a;(t.updateQueue=u)&&(t.flags|=4)}},Nm=function(e,t,r,i){r!==i&&(t.flags|=4)};function Rs(e,t){if(!St)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;r!==null;)r.alternate!==null&&(i=r),r=r.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Zt(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,i=0;if(t)for(var n=e.child;n!==null;)r|=n.lanes|n.childLanes,i|=n.subtreeFlags&14680064,i|=n.flags&14680064,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)r|=n.lanes|n.childLanes,i|=n.subtreeFlags,i|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=i,e.childLanes=r,t}function Sy(e,t,r){var i=t.pendingProps;switch(Ac(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Zt(t),null;case 1:return ur(t.type)&&Ho(),Zt(t),null;case 3:return i=t.stateNode,aa(),_t(lr),_t(qt),kc(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&($o(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Hr!==null&&(mh(Hr),Hr=null))),nh(e,t),Zt(t),null;case 5:Fc(t);var n=vn(Ms.current);if(r=t.type,e!==null&&t.stateNode!=null)Lm(e,t,r,i,n),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!i){if(t.stateNode===null)throw Error(de(166));return Zt(t),null}if(e=vn(ei.current),$o(t)){i=t.stateNode,r=t.type;var a=t.memoizedProps;switch(i[Qr]=t,i[vs]=a,e=(t.mode&1)!==0,r){case"dialog":vt("cancel",i),vt("close",i);break;case"iframe":case"object":case"embed":vt("load",i);break;case"video":case"audio":for(n=0;n<ps.length;n++)vt(ps[n],i);break;case"source":vt("error",i);break;case"img":case"image":case"link":vt("error",i),vt("load",i);break;case"details":vt("toggle",i);break;case"input":df(i,a),vt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!a.multiple},vt("invalid",i);break;case"textarea":mf(i,a),vt("invalid",i)}zu(r,a),n=null;for(var s in a)if(a.hasOwnProperty(s)){var o=a[s];s==="children"?typeof o=="string"?i.textContent!==o&&(a.suppressHydrationWarning!==!0&&ko(i.textContent,o,e),n=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&ko(i.textContent,o,e),n=["children",""+o]):Xa.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&vt("scroll",i)}switch(r){case"input":go(i),pf(i,a,!0);break;case"textarea":go(i),vf(i);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(i.onclick=Bo)}i=n,t.updateQueue=i,i!==null&&(t.flags|=4)}else{s=n.nodeType===9?n:n.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=_f(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=s.createElement(r,{is:i.is}):(e=s.createElement(r),r==="select"&&(s=e,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):e=s.createElementNS(e,r),e[Qr]=t,e[vs]=i,Pm(e,t,!1,!1),t.stateNode=e;e:{switch(s=ku(r,i),r){case"dialog":vt("cancel",e),vt("close",e),n=i;break;case"iframe":case"object":case"embed":vt("load",e),n=i;break;case"video":case"audio":for(n=0;n<ps.length;n++)vt(ps[n],e);n=i;break;case"source":vt("error",e),n=i;break;case"img":case"image":case"link":vt("error",e),vt("load",e),n=i;break;case"details":vt("toggle",e),n=i;break;case"input":df(e,i),n=Du(e,i),vt("invalid",e);break;case"option":n=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},n=Mt({},i,{value:void 0}),vt("invalid",e);break;case"textarea":mf(e,i),n=Ou(e,i),vt("invalid",e);break;default:n=i}zu(r,n),o=n;for(a in o)if(o.hasOwnProperty(a)){var l=o[a];a==="style"?Sf(e,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&yf(e,l)):a==="children"?typeof l=="string"?(r!=="textarea"||l!=="")&&qa(e,l):typeof l=="number"&&qa(e,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Xa.hasOwnProperty(a)?l!=null&&a==="onScroll"&&vt("scroll",e):l!=null&&Mu(e,a,l,s))}switch(r){case"input":go(e),pf(e,i,!1);break;case"textarea":go(e),vf(e);break;case"option":i.value!=null&&e.setAttribute("value",""+Ui(i.value));break;case"select":e.multiple=!!i.multiple,a=i.value,a!=null?Bn(e,!!i.multiple,a,!1):i.defaultValue!=null&&Bn(e,!!i.multiple,i.defaultValue,!0);break;default:typeof n.onClick=="function"&&(e.onclick=Bo)}switch(r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Zt(t),null;case 6:if(e&&t.stateNode!=null)Nm(e,t,e.memoizedProps,i);else{if(typeof i!="string"&&t.stateNode===null)throw Error(de(166));if(r=vn(Ms.current),vn(ei.current),$o(t)){if(i=t.stateNode,r=t.memoizedProps,i[Qr]=t,(a=i.nodeValue!==r)&&(e=xr,e!==null))switch(e.tag){case 3:ko(i.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ko(i.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else i=(r.nodeType===9?r:r.ownerDocument).createTextNode(i),i[Qr]=t,t.stateNode=i}return Zt(t),null;case 13:if(_t(Et),i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(St&&Sr!==null&&t.mode&1&&!(t.flags&128))Up(),ta(),t.flags|=98560,a=!1;else if(a=$o(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(de(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(de(317));a[Qr]=t}else ta(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Zt(t),a=!1}else Hr!==null&&(mh(Hr),Hr=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(t.child.flags|=8192,t.mode&1&&(e===null||Et.current&1?Ot===0&&(Ot=3):_h())),t.updateQueue!==null&&(t.flags|=4),Zt(t),null);case 4:return aa(),nh(e,t),e===null&&ms(t.stateNode.containerInfo),Zt(t),null;case 10:return Nc(t.type._context),Zt(t),null;case 17:return ur(t.type)&&Ho(),Zt(t),null;case 19:if(_t(Et),a=t.memoizedState,a===null)return Zt(t),null;if(i=(t.flags&128)!==0,s=a.rendering,s===null)if(i)Rs(a,!1);else{if(Ot!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Qo(e),s!==null){for(t.flags|=128,Rs(a,!1),i=s.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),t.subtreeFlags=0,i=r,r=t.child;r!==null;)a=r,e=i,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return gt(Et,Et.current&1|2),t.child}e=e.sibling}a.tail!==null&&bt()>ua&&(t.flags|=128,i=!0,Rs(a,!1),t.lanes=4194304)}else{if(!i)if(e=Qo(s),e!==null){if(t.flags|=128,i=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),Rs(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!St)return Zt(t),null}else 2*bt()-a.renderingStartTime>ua&&r!==1073741824&&(t.flags|=128,i=!0,Rs(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(r=a.last,r!==null?r.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=bt(),t.sibling=null,r=Et.current,gt(Et,i?r&1|2:r&1),t):(Zt(t),null);case 22:case 23:return vh(),i=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(t.flags|=8192),i&&t.mode&1?Mr&1073741824&&(Zt(t),t.subtreeFlags&6&&(t.flags|=8192)):Zt(t),null;case 24:return null;case 25:return null}throw Error(de(156,t.tag))}function My(e,t){switch(Ac(t),t.tag){case 1:return ur(t.type)&&Ho(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return aa(),_t(lr),_t(qt),kc(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Fc(t),null;case 13:if(_t(Et),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(de(340));ta()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return _t(Et),null;case 4:return aa(),null;case 10:return Nc(t.type._context),null;case 22:case 23:return vh(),null;case 24:return null;default:return null}}var ll=!1,Jt=!1,Ey=typeof WeakSet=="function"?WeakSet:Set,be=null;function oa(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(i){Rt(e,t,i)}else r.current=null}function ah(e,t,r){try{r()}catch(i){Rt(e,t,i)}}var Dm=!1;function Ty(e,t){if(vc=Co,e=hp(),uc(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var n=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var s=0,o=-1,l=-1,u=0,h=0,f=e,c=null;t:for(;;){for(var p;f!==r||n!==0&&f.nodeType!==3||(o=s+n),f!==a||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(p=f.firstChild)!==null;)c=f,f=p;for(;;){if(f===e)break t;if(c===r&&++u===n&&(o=s),c===a&&++h===i&&(l=s),(p=f.nextSibling)!==null)break;f=c,c=f.parentNode}f=p}r=o===-1||l===-1?null:{start:o,end:l}}else r=null}r=r||{start:0,end:0}}else r=null;for(_c={focusedElem:e,selectionRange:r},Co=!1,be=t;be!==null;)if(t=be,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,be=e;else for(;be!==null;){t=be;try{var v=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var x=v.memoizedProps,g=v.memoizedState,d=t.stateNode,m=d.getSnapshotBeforeUpdate(t.elementType===t.type?x:Gr(t.type,x),g);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var S=t.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(de(163))}}catch(_){Rt(t,t.return,_)}if(e=t.sibling,e!==null){e.return=t.return,be=e;break}be=t.return}return v=Dm,Dm=!1,v}function Cs(e,t,r){var i=t.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var n=i=i.next;do{if((n.tag&e)===e){var a=n.destroy;n.destroy=void 0,a!==void 0&&ah(t,r,a)}n=n.next}while(n!==i)}}function ul(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var i=r.create;r.destroy=i()}r=r.next}while(r!==t)}}function sh(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function Im(e){var t=e.alternate;t!==null&&(e.alternate=null,Im(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Qr],delete t[vs],delete t[Mc],delete t[sy],delete t[oy])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Um(e){return e.tag===5||e.tag===3||e.tag===4}function Om(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Um(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function oh(e,t,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Bo));else if(i!==4&&(e=e.child,e!==null))for(oh(e,t,r),e=e.sibling;e!==null;)oh(e,t,r),e=e.sibling}function lh(e,t,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(lh(e,t,r),e=e.sibling;e!==null;)lh(e,t,r),e=e.sibling}var Wt=null,Wr=!1;function Yi(e,t,r){for(r=r.child;r!==null;)Fm(e,t,r),r=r.sibling}function Fm(e,t,r){if(Jr&&typeof Jr.onCommitFiberUnmount=="function")try{Jr.onCommitFiberUnmount(Mo,r)}catch{}switch(r.tag){case 5:Jt||oa(r,t);case 6:var i=Wt,n=Wr;Wt=null,Yi(e,t,r),Wt=i,Wr=n,Wt!==null&&(Wr?(e=Wt,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Wt.removeChild(r.stateNode));break;case 18:Wt!==null&&(Wr?(e=Wt,r=r.stateNode,e.nodeType===8?Sc(e.parentNode,r):e.nodeType===1&&Sc(e,r),ss(e)):Sc(Wt,r.stateNode));break;case 4:i=Wt,n=Wr,Wt=r.stateNode.containerInfo,Wr=!0,Yi(e,t,r),Wt=i,Wr=n;break;case 0:case 11:case 14:case 15:if(!Jt&&(i=r.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){n=i=i.next;do{var a=n,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&ah(r,t,s),n=n.next}while(n!==i)}Yi(e,t,r);break;case 1:if(!Jt&&(oa(r,t),i=r.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=r.memoizedProps,i.state=r.memoizedState,i.componentWillUnmount()}catch(o){Rt(r,t,o)}Yi(e,t,r);break;case 21:Yi(e,t,r);break;case 22:r.mode&1?(Jt=(i=Jt)||r.memoizedState!==null,Yi(e,t,r),Jt=i):Yi(e,t,r);break;default:Yi(e,t,r)}}function zm(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Ey),t.forEach(function(i){var n=Dy.bind(null,e,i);r.has(i)||(r.add(i),i.then(n,n))})}}function Xr(e,t){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var n=r[i];try{var a=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 5:Wt=o.stateNode,Wr=!1;break e;case 3:Wt=o.stateNode.containerInfo,Wr=!0;break e;case 4:Wt=o.stateNode.containerInfo,Wr=!0;break e}o=o.return}if(Wt===null)throw Error(de(160));Fm(a,s,n),Wt=null,Wr=!1;var l=n.alternate;l!==null&&(l.return=null),n.return=null}catch(u){Rt(n,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)km(t,e),t=t.sibling}function km(e,t){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Xr(t,e),ri(e),i&4){try{Cs(3,e,e.return),ul(3,e)}catch(x){Rt(e,e.return,x)}try{Cs(5,e,e.return)}catch(x){Rt(e,e.return,x)}}break;case 1:Xr(t,e),ri(e),i&512&&r!==null&&oa(r,r.return);break;case 5:if(Xr(t,e),ri(e),i&512&&r!==null&&oa(r,r.return),e.flags&32){var n=e.stateNode;try{qa(n,"")}catch(x){Rt(e,e.return,x)}}if(i&4&&(n=e.stateNode,n!=null)){var a=e.memoizedProps,s=r!==null?r.memoizedProps:a,o=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&ff(n,a),ku(o,s);var u=ku(o,a);for(s=0;s<l.length;s+=2){var h=l[s],f=l[s+1];h==="style"?Sf(n,f):h==="dangerouslySetInnerHTML"?yf(n,f):h==="children"?qa(n,f):Mu(n,h,f,u)}switch(o){case"input":Iu(n,a);break;case"textarea":gf(n,a);break;case"select":var c=n._wrapperState.wasMultiple;n._wrapperState.wasMultiple=!!a.multiple;var p=a.value;p!=null?Bn(n,!!a.multiple,p,!1):c!==!!a.multiple&&(a.defaultValue!=null?Bn(n,!!a.multiple,a.defaultValue,!0):Bn(n,!!a.multiple,a.multiple?[]:"",!1))}n[vs]=a}catch(x){Rt(e,e.return,x)}}break;case 6:if(Xr(t,e),ri(e),i&4){if(e.stateNode===null)throw Error(de(162));n=e.stateNode,a=e.memoizedProps;try{n.nodeValue=a}catch(x){Rt(e,e.return,x)}}break;case 3:if(Xr(t,e),ri(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{ss(t.containerInfo)}catch(x){Rt(e,e.return,x)}break;case 4:Xr(t,e),ri(e);break;case 13:Xr(t,e),ri(e),n=e.child,n.flags&8192&&(a=n.memoizedState!==null,n.stateNode.isHidden=a,!a||n.alternate!==null&&n.alternate.memoizedState!==null||(hh=bt())),i&4&&zm(e);break;case 22:if(h=r!==null&&r.memoizedState!==null,e.mode&1?(Jt=(u=Jt)||h,Xr(t,e),Jt=u):Xr(t,e),ri(e),i&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!h&&e.mode&1)for(be=e,h=e.child;h!==null;){for(f=be=h;be!==null;){switch(c=be,p=c.child,c.tag){case 0:case 11:case 14:case 15:Cs(4,c,c.return);break;case 1:oa(c,c.return);var v=c.stateNode;if(typeof v.componentWillUnmount=="function"){i=c,r=c.return;try{t=i,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(x){Rt(i,r,x)}}break;case 5:oa(c,c.return);break;case 22:if(c.memoizedState!==null){Hm(f);continue}}p!==null?(p.return=c,be=p):Hm(f)}h=h.sibling}e:for(h=null,f=e;;){if(f.tag===5){if(h===null){h=f;try{n=f.stateNode,u?(a=n.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=f.stateNode,l=f.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=xf("display",s))}catch(x){Rt(e,e.return,x)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(x){Rt(e,e.return,x)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Xr(t,e),ri(e),i&4&&zm(e);break;case 21:break;default:Xr(t,e),ri(e)}}function ri(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(Um(r)){var i=r;break e}r=r.return}throw Error(de(160))}switch(i.tag){case 5:var n=i.stateNode;i.flags&32&&(qa(n,""),i.flags&=-33);var a=Om(e);lh(e,a,n);break;case 3:case 4:var s=i.stateNode.containerInfo,o=Om(e);oh(e,o,s);break;default:throw Error(de(161))}}catch(l){Rt(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function wy(e,t,r){be=e,Bm(e)}function Bm(e,t,r){for(var i=(e.mode&1)!==0;be!==null;){var n=be,a=n.child;if(n.tag===22&&i){var s=n.memoizedState!==null||ll;if(!s){var o=n.alternate,l=o!==null&&o.memoizedState!==null||Jt;o=ll;var u=Jt;if(ll=s,(Jt=l)&&!u)for(be=n;be!==null;)s=be,l=s.child,s.tag===22&&s.memoizedState!==null?Gm(n):l!==null?(l.return=s,be=l):Gm(n);for(;a!==null;)be=a,Bm(a),a=a.sibling;be=n,ll=o,Jt=u}Vm(e)}else n.subtreeFlags&8772&&a!==null?(a.return=n,be=a):Vm(e)}}function Vm(e){for(;be!==null;){var t=be;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Jt||ul(5,t);break;case 1:var i=t.stateNode;if(t.flags&4&&!Jt)if(r===null)i.componentDidMount();else{var n=t.elementType===t.type?r.memoizedProps:Gr(t.type,r.memoizedProps);i.componentDidUpdate(n,r.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Hp(t,a,i);break;case 3:var s=t.updateQueue;if(s!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}Hp(t,s,r)}break;case 5:var o=t.stateNode;if(r===null&&t.flags&4){r=o;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&r.focus();break;case"img":l.src&&(r.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&ss(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(de(163))}Jt||t.flags&512&&sh(t)}catch(c){Rt(t,t.return,c)}}if(t===e){be=null;break}if(r=t.sibling,r!==null){r.return=t.return,be=r;break}be=t.return}}function Hm(e){for(;be!==null;){var t=be;if(t===e){be=null;break}var r=t.sibling;if(r!==null){r.return=t.return,be=r;break}be=t.return}}function Gm(e){for(;be!==null;){var t=be;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{ul(4,t)}catch(l){Rt(t,r,l)}break;case 1:var i=t.stateNode;if(typeof i.componentDidMount=="function"){var n=t.return;try{i.componentDidMount()}catch(l){Rt(t,n,l)}}var a=t.return;try{sh(t)}catch(l){Rt(t,a,l)}break;case 5:var s=t.return;try{sh(t)}catch(l){Rt(t,s,l)}}}catch(l){Rt(t,t.return,l)}if(t===e){be=null;break}var o=t.sibling;if(o!==null){o.return=t.return,be=o;break}be=t.return}}var Ay=Math.ceil,cl=mi.ReactCurrentDispatcher,uh=mi.ReactCurrentOwner,Lr=mi.ReactCurrentBatchConfig,ut=0,Vt=null,Nt=null,Xt=0,Mr=0,la=Gi(0),Ot=0,bs=null,yn=0,hl=0,ch=0,Ps=null,hr=null,hh=0,ua=1/0,Ei=null,dl=!1,dh=null,qi=null,fl=!1,Ki=null,pl=0,Ls=0,fh=null,ml=-1,gl=0;function ar(){return ut&6?bt():ml!==-1?ml:ml=bt()}function Zi(e){return e.mode&1?ut&2&&Xt!==0?Xt&-Xt:uy.transition!==null?(gl===0&&(gl=Of()),gl):(e=ft,e!==0||(e=window.event,e=e===void 0?16:Xf(e.type)),e):1}function jr(e,t,r,i){if(50<Ls)throw Ls=0,fh=null,Error(de(185));ts(e,r,i),(!(ut&2)||e!==Vt)&&(e===Vt&&(!(ut&2)&&(hl|=r),Ot===4&&Ji(e,Xt)),dr(e,i),r===1&&ut===0&&!(t.mode&1)&&(ua=bt()+500,Wo&&Xi()))}function dr(e,t){var r=e.callbackNode;u_(e,t);var i=wo(e,e===Vt?Xt:0);if(i===0)r!==null&&Df(r),e.callbackNode=null,e.callbackPriority=0;else if(t=i&-i,e.callbackPriority!==t){if(r!=null&&Df(r),t===1)e.tag===0?ly(Xm.bind(null,e)):Pp(Xm.bind(null,e)),ny(function(){!(ut&6)&&Xi()}),r=null;else{switch(Ff(i)){case 1:r=ju;break;case 4:r=If;break;case 16:r=So;break;case 536870912:r=Uf;break;default:r=So}r=Qm(r,Wm.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function Wm(e,t){if(ml=-1,gl=0,ut&6)throw Error(de(327));var r=e.callbackNode;if(ca()&&e.callbackNode!==r)return null;var i=wo(e,e===Vt?Xt:0);if(i===0)return null;if(i&30||i&e.expiredLanes||t)t=vl(e,i);else{t=i;var n=ut;ut|=2;var a=$m();(Vt!==e||Xt!==t)&&(Ei=null,ua=bt()+500,Sn(e,t));do try{by();break}catch(o){jm(e,o)}while(!0);Lc(),cl.current=a,ut=n,Nt!==null?t=0:(Vt=null,Xt=0,t=Ot)}if(t!==0){if(t===2&&(n=$u(e),n!==0&&(i=n,t=ph(e,n))),t===1)throw r=bs,Sn(e,0),Ji(e,i),dr(e,bt()),r;if(t===6)Ji(e,i);else{if(n=e.current.alternate,!(i&30)&&!Ry(n)&&(t=vl(e,i),t===2&&(a=$u(e),a!==0&&(i=a,t=ph(e,a))),t===1))throw r=bs,Sn(e,0),Ji(e,i),dr(e,bt()),r;switch(e.finishedWork=n,e.finishedLanes=i,t){case 0:case 1:throw Error(de(345));case 2:Mn(e,hr,Ei);break;case 3:if(Ji(e,i),(i&130023424)===i&&(t=hh+500-bt(),10<t)){if(wo(e,0)!==0)break;if(n=e.suspendedLanes,(n&i)!==i){ar(),e.pingedLanes|=e.suspendedLanes&n;break}e.timeoutHandle=xc(Mn.bind(null,e,hr,Ei),t);break}Mn(e,hr,Ei);break;case 4:if(Ji(e,i),(i&4194240)===i)break;for(t=e.eventTimes,n=-1;0<i;){var s=31-Br(i);a=1<<s,s=t[s],s>n&&(n=s),i&=~a}if(i=n,i=bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Ay(i/1960))-i,10<i){e.timeoutHandle=xc(Mn.bind(null,e,hr,Ei),i);break}Mn(e,hr,Ei);break;case 5:Mn(e,hr,Ei);break;default:throw Error(de(329))}}}return dr(e,bt()),e.callbackNode===r?Wm.bind(null,e):null}function ph(e,t){var r=Ps;return e.current.memoizedState.isDehydrated&&(Sn(e,t).flags|=256),e=vl(e,t),e!==2&&(t=hr,hr=r,t!==null&&mh(t)),e}function mh(e){hr===null?hr=e:hr.push.apply(hr,e)}function Ry(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var i=0;i<r.length;i++){var n=r[i],a=n.getSnapshot;n=n.value;try{if(!Vr(a(),n))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ji(e,t){for(t&=~ch,t&=~hl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-Br(t),i=1<<r;e[r]=-1,t&=~i}}function Xm(e){if(ut&6)throw Error(de(327));ca();var t=wo(e,0);if(!(t&1))return dr(e,bt()),null;var r=vl(e,t);if(e.tag!==0&&r===2){var i=$u(e);i!==0&&(t=i,r=ph(e,i))}if(r===1)throw r=bs,Sn(e,0),Ji(e,t),dr(e,bt()),r;if(r===6)throw Error(de(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Mn(e,hr,Ei),dr(e,bt()),null}function gh(e,t){var r=ut;ut|=1;try{return e(t)}finally{ut=r,ut===0&&(ua=bt()+500,Wo&&Xi())}}function xn(e){Ki!==null&&Ki.tag===0&&!(ut&6)&&ca();var t=ut;ut|=1;var r=Lr.transition,i=ft;try{if(Lr.transition=null,ft=1,e)return e()}finally{ft=i,Lr.transition=r,ut=t,!(ut&6)&&Xi()}}function vh(){Mr=la.current,_t(la)}function Sn(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,iy(r)),Nt!==null)for(r=Nt.return;r!==null;){var i=r;switch(Ac(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ho();break;case 3:aa(),_t(lr),_t(qt),kc();break;case 5:Fc(i);break;case 4:aa();break;case 13:_t(Et);break;case 19:_t(Et);break;case 10:Nc(i.type._context);break;case 22:case 23:vh()}r=r.return}if(Vt=e,Nt=e=Qi(e.current,null),Xt=Mr=t,Ot=0,bs=null,ch=hl=yn=0,hr=Ps=null,gn!==null){for(t=0;t<gn.length;t++)if(r=gn[t],i=r.interleaved,i!==null){r.interleaved=null;var n=i.next,a=r.pending;if(a!==null){var s=a.next;a.next=n,i.next=s}r.pending=i}gn=null}return e}function jm(e,t){do{var r=Nt;try{if(Lc(),el.current=nl,tl){for(var i=Tt.memoizedState;i!==null;){var n=i.queue;n!==null&&(n.pending=null),i=i.next}tl=!1}if(_n=0,Bt=Ut=Tt=null,Es=!1,Ts=0,uh.current=null,r===null||r.return===null){Ot=1,bs=t,Nt=null;break}e:{var a=e,s=r.return,o=r,l=t;if(t=Xt,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,h=o,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var c=h.alternate;c?(h.updateQueue=c.updateQueue,h.memoizedState=c.memoizedState,h.lanes=c.lanes):(h.updateQueue=null,h.memoizedState=null)}var p=vm(s);if(p!==null){p.flags&=-257,_m(p,s,o,a,t),p.mode&1&&gm(a,u,t),t=p,l=u;var v=t.updateQueue;if(v===null){var x=new Set;x.add(l),t.updateQueue=x}else v.add(l);break e}else{if(!(t&1)){gm(a,u,t),_h();break e}l=Error(de(426))}}else if(St&&o.mode&1){var g=vm(s);if(g!==null){!(g.flags&65536)&&(g.flags|=256),_m(g,s,o,a,t),bc(sa(l,o));break e}}a=l=sa(l,o),Ot!==4&&(Ot=2),Ps===null?Ps=[a]:Ps.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var d=pm(a,l,t);Vp(a,d);break e;case 1:o=l;var m=a.type,S=a.stateNode;if(!(a.flags&128)&&(typeof m.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(qi===null||!qi.has(S)))){a.flags|=65536,t&=-t,a.lanes|=t;var _=mm(a,o,t);Vp(a,_);break e}}a=a.return}while(a!==null)}qm(r)}catch(T){t=T,Nt===r&&r!==null&&(Nt=r=r.return);continue}break}while(!0)}function $m(){var e=cl.current;return cl.current=nl,e===null?nl:e}function _h(){(Ot===0||Ot===3||Ot===2)&&(Ot=4),Vt===null||!(yn&268435455)&&!(hl&268435455)||Ji(Vt,Xt)}function vl(e,t){var r=ut;ut|=2;var i=$m();(Vt!==e||Xt!==t)&&(Ei=null,Sn(e,t));do try{Cy();break}catch(n){jm(e,n)}while(!0);if(Lc(),ut=r,cl.current=i,Nt!==null)throw Error(de(261));return Vt=null,Xt=0,Ot}function Cy(){for(;Nt!==null;)Ym(Nt)}function by(){for(;Nt!==null&&!e_();)Ym(Nt)}function Ym(e){var t=Jm(e.alternate,e,Mr);e.memoizedProps=e.pendingProps,t===null?qm(e):Nt=t,uh.current=null}function qm(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=My(r,t),r!==null){r.flags&=32767,Nt=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ot=6,Nt=null;return}}else if(r=Sy(r,t,Mr),r!==null){Nt=r;return}if(t=t.sibling,t!==null){Nt=t;return}Nt=t=e}while(t!==null);Ot===0&&(Ot=5)}function Mn(e,t,r){var i=ft,n=Lr.transition;try{Lr.transition=null,ft=1,Py(e,t,r,i)}finally{Lr.transition=n,ft=i}return null}function Py(e,t,r,i){do ca();while(Ki!==null);if(ut&6)throw Error(de(327));r=e.finishedWork;var n=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(de(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(c_(e,a),e===Vt&&(Nt=Vt=null,Xt=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||fl||(fl=!0,Qm(So,function(){return ca(),null})),a=(r.flags&15990)!==0,r.subtreeFlags&15990||a){a=Lr.transition,Lr.transition=null;var s=ft;ft=1;var o=ut;ut|=4,uh.current=null,Ty(e,r),km(r,e),K_(_c),Co=!!vc,_c=vc=null,e.current=r,wy(r),t_(),ut=o,ft=s,Lr.transition=a}else e.current=r;if(fl&&(fl=!1,Ki=e,pl=n),a=e.pendingLanes,a===0&&(qi=null),n_(r.stateNode),dr(e,bt()),t!==null)for(i=e.onRecoverableError,r=0;r<t.length;r++)n=t[r],i(n.value,{componentStack:n.stack,digest:n.digest});if(dl)throw dl=!1,e=dh,dh=null,e;return pl&1&&e.tag!==0&&ca(),a=e.pendingLanes,a&1?e===fh?Ls++:(Ls=0,fh=e):Ls=0,Xi(),null}function ca(){if(Ki!==null){var e=Ff(pl),t=Lr.transition,r=ft;try{if(Lr.transition=null,ft=16>e?16:e,Ki===null)var i=!1;else{if(e=Ki,Ki=null,pl=0,ut&6)throw Error(de(331));var n=ut;for(ut|=4,be=e.current;be!==null;){var a=be,s=a.child;if(be.flags&16){var o=a.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(be=u;be!==null;){var h=be;switch(h.tag){case 0:case 11:case 15:Cs(8,h,a)}var f=h.child;if(f!==null)f.return=h,be=f;else for(;be!==null;){h=be;var c=h.sibling,p=h.return;if(Im(h),h===u){be=null;break}if(c!==null){c.return=p,be=c;break}be=p}}}var v=a.alternate;if(v!==null){var x=v.child;if(x!==null){v.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(x!==null)}}be=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,be=s;else e:for(;be!==null;){if(a=be,a.flags&2048)switch(a.tag){case 0:case 11:case 15:Cs(9,a,a.return)}var d=a.sibling;if(d!==null){d.return=a.return,be=d;break e}be=a.return}}var m=e.current;for(be=m;be!==null;){s=be;var S=s.child;if(s.subtreeFlags&2064&&S!==null)S.return=s,be=S;else e:for(s=m;be!==null;){if(o=be,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:ul(9,o)}}catch(T){Rt(o,o.return,T)}if(o===s){be=null;break e}var _=o.sibling;if(_!==null){_.return=o.return,be=_;break e}be=o.return}}if(ut=n,Xi(),Jr&&typeof Jr.onPostCommitFiberRoot=="function")try{Jr.onPostCommitFiberRoot(Mo,e)}catch{}i=!0}return i}finally{ft=r,Lr.transition=t}}return!1}function Km(e,t,r){t=sa(r,t),t=pm(e,t,1),e=$i(e,t,1),t=ar(),e!==null&&(ts(e,1,t),dr(e,t))}function Rt(e,t,r){if(e.tag===3)Km(e,e,r);else for(;t!==null;){if(t.tag===3){Km(t,e,r);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(qi===null||!qi.has(i))){e=sa(r,e),e=mm(t,e,1),t=$i(t,e,1),e=ar(),t!==null&&(ts(t,1,e),dr(t,e));break}}t=t.return}}function Ly(e,t,r){var i=e.pingCache;i!==null&&i.delete(t),t=ar(),e.pingedLanes|=e.suspendedLanes&r,Vt===e&&(Xt&r)===r&&(Ot===4||Ot===3&&(Xt&130023424)===Xt&&500>bt()-hh?Sn(e,0):ch|=r),dr(e,t)}function Zm(e,t){t===0&&(e.mode&1?(t=To,To<<=1,!(To&130023424)&&(To=4194304)):t=1);var r=ar();e=xi(e,t),e!==null&&(ts(e,t,r),dr(e,r))}function Ny(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Zm(e,r)}function Dy(e,t){var r=0;switch(e.tag){case 13:var i=e.stateNode,n=e.memoizedState;n!==null&&(r=n.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(de(314))}i!==null&&i.delete(t),Zm(e,r)}var Jm;Jm=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||lr.current)cr=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return cr=!1,xy(e,t,r);cr=!!(e.flags&131072)}else cr=!1,St&&t.flags&1048576&&Lp(t,jo,t.index);switch(t.lanes=0,t.tag){case 2:var i=t.type;ol(e,t),e=t.pendingProps;var n=Jn(t,qt.current);na(t,r),n=Hc(null,t,i,e,n,r);var a=Gc();return t.flags|=1,typeof n=="object"&&n!==null&&typeof n.render=="function"&&n.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ur(i)?(a=!0,Go(t)):a=!1,t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,Uc(t),n.updater=al,t.stateNode=n,n._reactInternals=t,qc(t,i,e,r),t=Qc(null,t,i,!0,a,r)):(t.tag=0,St&&a&&wc(t),nr(null,t,n,r),t=t.child),t;case 16:i=t.elementType;e:{switch(ol(e,t),e=t.pendingProps,n=i._init,i=n(i._payload),t.type=i,n=t.tag=Uy(i),e=Gr(i,e),n){case 0:t=Jc(null,t,i,e,r);break e;case 1:t=Tm(null,t,i,e,r);break e;case 11:t=ym(null,t,i,e,r);break e;case 14:t=xm(null,t,i,Gr(i.type,e),r);break e}throw Error(de(306,i,""))}return t;case 0:return i=t.type,n=t.pendingProps,n=t.elementType===i?n:Gr(i,n),Jc(e,t,i,n,r);case 1:return i=t.type,n=t.pendingProps,n=t.elementType===i?n:Gr(i,n),Tm(e,t,i,n,r);case 3:e:{if(wm(t),e===null)throw Error(de(387));i=t.pendingProps,a=t.memoizedState,n=a.element,Bp(e,t),Jo(t,i,null,r);var s=t.memoizedState;if(i=s.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){n=sa(Error(de(423)),t),t=Am(e,t,i,r,n);break e}else if(i!==n){n=sa(Error(de(424)),t),t=Am(e,t,i,r,n);break e}else for(Sr=Hi(t.stateNode.containerInfo.firstChild),xr=t,St=!0,Hr=null,r=zp(t,null,i,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(ta(),i===n){t=Mi(e,t,r);break e}nr(e,t,i,r)}t=t.child}return t;case 5:return Gp(t),e===null&&Cc(t),i=t.type,n=t.pendingProps,a=e!==null?e.memoizedProps:null,s=n.children,yc(i,n)?s=null:a!==null&&yc(i,a)&&(t.flags|=32),Em(e,t),nr(e,t,s,r),t.child;case 6:return e===null&&Cc(t),null;case 13:return Rm(e,t,r);case 4:return Oc(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=ra(t,null,i,r):nr(e,t,i,r),t.child;case 11:return i=t.type,n=t.pendingProps,n=t.elementType===i?n:Gr(i,n),ym(e,t,i,n,r);case 7:return nr(e,t,t.pendingProps,r),t.child;case 8:return nr(e,t,t.pendingProps.children,r),t.child;case 12:return nr(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(i=t.type._context,n=t.pendingProps,a=t.memoizedProps,s=n.value,gt(qo,i._currentValue),i._currentValue=s,a!==null)if(Vr(a.value,s)){if(a.children===n.children&&!lr.current){t=Mi(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var o=a.dependencies;if(o!==null){s=a.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(a.tag===1){l=Si(-1,r&-r),l.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?l.next=l:(l.next=h.next,h.next=l),u.pending=l}}a.lanes|=r,l=a.alternate,l!==null&&(l.lanes|=r),Dc(a.return,r,t),o.lanes|=r;break}l=l.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(de(341));s.lanes|=r,o=s.alternate,o!==null&&(o.lanes|=r),Dc(s,r,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}nr(e,t,n.children,r),t=t.child}return t;case 9:return n=t.type,i=t.pendingProps.children,na(t,r),n=br(n),i=i(n),t.flags|=1,nr(e,t,i,r),t.child;case 14:return i=t.type,n=Gr(i,t.pendingProps),n=Gr(i.type,n),xm(e,t,i,n,r);case 15:return Sm(e,t,t.type,t.pendingProps,r);case 17:return i=t.type,n=t.pendingProps,n=t.elementType===i?n:Gr(i,n),ol(e,t),t.tag=1,ur(i)?(e=!0,Go(t)):e=!1,na(t,r),dm(t,i,n),qc(t,i,n,r),Qc(null,t,i,!0,e,r);case 19:return bm(e,t,r);case 22:return Mm(e,t,r)}throw Error(de(156,t.tag))};function Qm(e,t){return Nf(e,t)}function Iy(e,t,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Nr(e,t,r,i){return new Iy(e,t,r,i)}function yh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Uy(e){if(typeof e=="function")return yh(e)?1:0;if(e!=null){if(e=e.$$typeof,e===wu)return 11;if(e===Cu)return 14}return 2}function Qi(e,t){var r=e.alternate;return r===null?(r=Nr(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function _l(e,t,r,i,n,a){var s=2;if(i=e,typeof e=="function")yh(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case kn:return En(r.children,n,a,t);case Eu:s=8,n|=8;break;case Tu:return e=Nr(12,r,t,n|2),e.elementType=Tu,e.lanes=a,e;case Au:return e=Nr(13,r,t,n),e.elementType=Au,e.lanes=a,e;case Ru:return e=Nr(19,r,t,n),e.elementType=Ru,e.lanes=a,e;case lf:return yl(r,n,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case sf:s=10;break e;case of:s=9;break e;case wu:s=11;break e;case Cu:s=14;break e;case Ii:s=16,i=null;break e}throw Error(de(130,e==null?e:typeof e,""))}return t=Nr(s,r,t,n),t.elementType=e,t.type=i,t.lanes=a,t}function En(e,t,r,i){return e=Nr(7,e,i,t),e.lanes=r,e}function yl(e,t,r,i){return e=Nr(22,e,i,t),e.elementType=lf,e.lanes=r,e.stateNode={isHidden:!1},e}function xh(e,t,r){return e=Nr(6,e,null,t),e.lanes=r,e}function Sh(e,t,r){return t=Nr(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Oy(e,t,r,i,n){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Yu(0),this.expirationTimes=Yu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yu(0),this.identifierPrefix=i,this.onRecoverableError=n,this.mutableSourceEagerHydrationData=null}function Mh(e,t,r,i,n,a,s,o,l){return e=new Oy(e,t,r,o,l),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Nr(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:i,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Uc(a),e}function Fy(e,t,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zn,key:i==null?null:""+i,children:e,containerInfo:t,implementation:r}}function eg(e){if(!e)return Wi;e=e._reactInternals;e:{if(hn(e)!==e||e.tag!==1)throw Error(de(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ur(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(de(171))}if(e.tag===1){var r=e.type;if(ur(r))return Cp(e,r,t)}return t}function tg(e,t,r,i,n,a,s,o,l){return e=Mh(r,i,!0,e,n,a,s,o,l),e.context=eg(null),r=e.current,i=ar(),n=Zi(r),a=Si(i,n),a.callback=t??null,$i(r,a,n),e.current.lanes=n,ts(e,n,i),dr(e,i),e}function xl(e,t,r,i){var n=t.current,a=ar(),s=Zi(n);return r=eg(r),t.context===null?t.context=r:t.pendingContext=r,t=Si(a,s),t.payload={element:e},i=i===void 0?null:i,i!==null&&(t.callback=i),e=$i(n,t,s),e!==null&&(jr(e,n,s,a),Zo(e,n,s)),s}function Sl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function rg(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Eh(e,t){rg(e,t),(e=e.alternate)&&rg(e,t)}function zy(){return null}var ig=typeof reportError=="function"?reportError:function(e){console.error(e)};function Th(e){this._internalRoot=e}Ml.prototype.render=Th.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(de(409));xl(e,t,null,null)},Ml.prototype.unmount=Th.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;xn(function(){xl(null,e,null,null)}),t[gi]=null}};function Ml(e){this._internalRoot=e}Ml.prototype.unstable_scheduleHydration=function(e){if(e){var t=Bf();e={blockedOn:null,target:e,priority:t};for(var r=0;r<ki.length&&t!==0&&t<ki[r].priority;r++);ki.splice(r,0,e),r===0&&Gf(e)}};function wh(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function El(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ng(){}function ky(e,t,r,i,n){if(n){if(typeof i=="function"){var a=i;i=function(){var u=Sl(s);a.call(u)}}var s=tg(t,i,e,0,null,!1,!1,"",ng);return e._reactRootContainer=s,e[gi]=s.current,ms(e.nodeType===8?e.parentNode:e),xn(),s}for(;n=e.lastChild;)e.removeChild(n);if(typeof i=="function"){var o=i;i=function(){var u=Sl(l);o.call(u)}}var l=Mh(e,0,!1,null,null,!1,!1,"",ng);return e._reactRootContainer=l,e[gi]=l.current,ms(e.nodeType===8?e.parentNode:e),xn(function(){xl(t,l,r,i)}),l}function Tl(e,t,r,i,n){var a=r._reactRootContainer;if(a){var s=a;if(typeof n=="function"){var o=n;n=function(){var l=Sl(s);o.call(l)}}xl(t,s,e,n)}else s=ky(r,t,e,n,i);return Sl(s)}zf=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=es(t.pendingLanes);r!==0&&(qu(t,r|1),dr(t,bt()),!(ut&6)&&(ua=bt()+500,Xi()))}break;case 13:xn(function(){var i=xi(e,1);if(i!==null){var n=ar();jr(i,e,1,n)}}),Eh(e,1)}},Ku=function(e){if(e.tag===13){var t=xi(e,134217728);if(t!==null){var r=ar();jr(t,e,134217728,r)}Eh(e,134217728)}},kf=function(e){if(e.tag===13){var t=Zi(e),r=xi(e,t);if(r!==null){var i=ar();jr(r,e,t,i)}Eh(e,t)}},Bf=function(){return ft},Vf=function(e,t){var r=ft;try{return ft=e,t()}finally{ft=r}},Hu=function(e,t,r){switch(t){case"input":if(Iu(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var i=r[t];if(i!==e&&i.form===e.form){var n=Vo(i);if(!n)throw Error(de(90));hf(i),Iu(i,n)}}}break;case"textarea":gf(e,r);break;case"select":t=r.value,t!=null&&Bn(e,!!r.multiple,t,!1)}},wf=gh,Af=xn;var By={usingClientEntryPoint:!1,Events:[_s,Kn,Vo,Ef,Tf,gh]},Ns={findFiberByHostInstance:dn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Vy={bundleType:Ns.bundleType,version:Ns.version,rendererPackageName:Ns.rendererPackageName,rendererConfig:Ns.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:mi.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Pf(e),e===null?null:e.stateNode},findFiberByHostInstance:Ns.findFiberByHostInstance||zy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wl.isDisabled&&wl.supportsFiber)try{Mo=wl.inject(Vy),Jr=wl}catch{}}vr.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=By,vr.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!wh(t))throw Error(de(200));return Fy(e,t,null,r)},vr.createRoot=function(e,t){if(!wh(e))throw Error(de(299));var r=!1,i="",n=ig;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(n=t.onRecoverableError)),t=Mh(e,1,!1,null,null,r,!1,i,n),e[gi]=t.current,ms(e.nodeType===8?e.parentNode:e),new Th(t)},vr.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(de(188)):(e=Object.keys(e).join(","),Error(de(268,e)));return e=Pf(t),e=e===null?null:e.stateNode,e},vr.flushSync=function(e){return xn(e)},vr.hydrate=function(e,t,r){if(!El(t))throw Error(de(200));return Tl(null,e,t,!0,r)},vr.hydrateRoot=function(e,t,r){if(!wh(e))throw Error(de(405));var i=r!=null&&r.hydratedSources||null,n=!1,a="",s=ig;if(r!=null&&(r.unstable_strictMode===!0&&(n=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(s=r.onRecoverableError)),t=tg(t,null,e,1,r??null,n,!1,a,s),e[gi]=t.current,ms(e),i)for(e=0;e<i.length;e++)r=i[e],n=r._getVersion,n=n(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,n]:t.mutableSourceEagerHydrationData.push(r,n);return new Ml(t)},vr.render=function(e,t,r){if(!El(t))throw Error(de(200));return Tl(null,e,t,!1,r)},vr.unmountComponentAtNode=function(e){if(!El(e))throw Error(de(40));return e._reactRootContainer?(xn(function(){Tl(null,null,e,!1,function(){e._reactRootContainer=null,e[gi]=null})}),!0):!1},vr.unstable_batchedUpdates=gh,vr.unstable_renderSubtreeIntoContainer=function(e,t,r,i){if(!El(r))throw Error(de(200));if(e==null||e._reactInternals===void 0)throw Error(de(38));return Tl(e,t,r,!1,i)},vr.version="18.3.1-next-f1338f8080-20240426";function ag(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ag)}catch(e){console.error(e)}}ag(),Qd.exports=vr;var Hy=Qd.exports,sg,og=Hy;sg=og.createRoot,og.hydrateRoot;function Gy(e,t){if(!t||typeof t!="object"&&typeof t!="function")return e;for(const r of Object.getOwnPropertyNames(t))r==="default"||r in e||Object.defineProperty(e,r,{get:()=>t[r],enumerable:!0});return e}function Wy(e,t){const r=e==null?null:Object.getPrototypeOf(e),i=Object.create(r);return Object.defineProperty(i,"default",{value:e,enumerable:!0}),Gy(i,e)}function Xy(){return F0}function jy(){return P0}var Ds=Wy(jy()),en=1e3,ii=1001,Ah=1002,sr=1003,$y=1004,Yy=1005,fr=1006,qy=1007,Al=1008,tn=1009,Ky=1010,Zy=1011,lg=1012,Jy=1013,Tn=1014,Rl=1015,rn=1016,ug=1017,cg=1018,hg=1020,Qy=35902,ex=35899,tx=1021,rx=1022,Is=1023,Us=1026,dg=1027,ix=1028,fg=1029,Cl=1030,pg=1031,mg=1033,nx=33776,ax=33777,sx=33778,ox=33779,lx=35840,ux=35841,cx=35842,hx=35843,dx=36196,fx=37492,px=37496,mx=37488,gx=37489,vx=37490,_x=37491,yx=37808,xx=37809,Sx=37810,Mx=37811,Ex=37812,Tx=37813,wx=37814,Ax=37815,Rx=37816,Cx=37817,bx=37818,Px=37819,Lx=37820,Nx=37821,Dx=36492,Ix=36494,Ux=36495,Ox=36283,Fx=36284,zx=36285,kx=36286,Bx=3200,pr="srgb",Rh="srgb-linear",bl="linear",Pl="srgb",Ch=7680,Vx=35044,ha=2e3;function Hx(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ll(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Gx(){let e=Ll("canvas");return e.style.display="block",e}var gg={};function vg(...e){let t="THREE."+e.shift();console.log(t,...e)}function _g(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Xe(...e){e=_g(e);let t="THREE."+e.shift();{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function lt(...e){e=_g(e);let t="THREE."+e.shift();{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function da(...e){let t=e.join(" ");t in gg||(gg[t]=!0,Xe(...e))}function Wx(e,t,r){return new Promise(function(i,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,r);break;default:i()}}setTimeout(a,r)})}var Xx={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r!==void 0&&r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let n=0,a=i.length;n<a;n++)i[n].call(this,e);e.target=null}}},Qt="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),bh=Math.PI/180,Ph=180/Math.PI;function fa(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[e&255]+Qt[e>>8&255]+Qt[e>>16&255]+Qt[e>>24&255]+"-"+Qt[t&255]+Qt[t>>8&255]+"-"+Qt[t>>16&15|64]+Qt[t>>24&255]+"-"+Qt[r&63|128]+Qt[r>>8&255]+"-"+Qt[r>>16&255]+Qt[r>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Je(e,t,r){return Math.max(t,Math.min(r,e))}function jx(e,t){return(e%t+t)%t}function Lh(e,t,r){return(1-r)*e+r*t}function Os(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("THREE.MathUtils: Invalid component type.")}}function mr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("THREE.MathUtils: Invalid component type.")}}var _e=(Da=class{constructor(t=0,r=0){this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6],this.y=n[1]*r+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=Je(this.x,t.x,r.x),this.y=Je(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=Je(this.x,t,r),this.y=Je(this.y,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),n=Math.sin(r),a=this.x-t.x,s=this.y-t.y;return this.x=a*i-s*n+t.x,this.y=a*n+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Da.prototype.isVector2=!0,Da),ni=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,n,a,s){let o=r[i+0],l=r[i+1],u=r[i+2],h=r[i+3],f=n[a+0],c=n[a+1],p=n[a+2],v=n[a+3];if(h!==v||o!==f||l!==c||u!==p){let x=o*f+l*c+u*p+h*v;x<0&&(f=-f,c=-c,p=-p,v=-v,x=-x);let g=1-s;if(x<.9995){let d=Math.acos(x),m=Math.sin(d);g=Math.sin(g*d)/m,s=Math.sin(s*d)/m,o=o*g+f*s,l=l*g+c*s,u=u*g+p*s,h=h*g+v*s}else{o=o*g+f*s,l=l*g+c*s,u=u*g+p*s,h=h*g+v*s;let d=1/Math.sqrt(o*o+l*l+u*u+h*h);o*=d,l*=d,u*=d,h*=d}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,r,i,n,a){let s=r[i],o=r[i+1],l=r[i+2],u=r[i+3],h=n[a],f=n[a+1],c=n[a+2],p=n[a+3];return e[t]=s*p+u*h+o*c-l*f,e[t+1]=o*p+u*f+l*h-s*c,e[t+2]=l*p+u*c+s*f-o*h,e[t+3]=u*p-s*h-o*f-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(r/2),u=s(i/2),h=s(n/2),f=o(r/2),c=o(i/2),p=o(n/2);switch(a){case"XYZ":this._x=f*u*h+l*c*p,this._y=l*c*h-f*u*p,this._z=l*u*p+f*c*h,this._w=l*u*h-f*c*p;break;case"YXZ":this._x=f*u*h+l*c*p,this._y=l*c*h-f*u*p,this._z=l*u*p-f*c*h,this._w=l*u*h+f*c*p;break;case"ZXY":this._x=f*u*h-l*c*p,this._y=l*c*h+f*u*p,this._z=l*u*p+f*c*h,this._w=l*u*h-f*c*p;break;case"ZYX":this._x=f*u*h-l*c*p,this._y=l*c*h+f*u*p,this._z=l*u*p-f*c*h,this._w=l*u*h+f*c*p;break;case"YZX":this._x=f*u*h+l*c*p,this._y=l*c*h+f*u*p,this._z=l*u*p-f*c*h,this._w=l*u*h-f*c*p;break;case"XZY":this._x=f*u*h-l*c*p,this._y=l*c*h-f*u*p,this._z=l*u*p+f*c*h,this._w=l*u*h+f*c*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],u=t[6],h=t[10],f=r+s+h;if(f>0){let c=.5/Math.sqrt(f+1);this._w=.25/c,this._x=(u-o)*c,this._y=(n-l)*c,this._z=(a-i)*c}else if(r>s&&r>h){let c=2*Math.sqrt(1+r-s-h);this._w=(u-o)/c,this._x=.25*c,this._y=(i+a)/c,this._z=(n+l)/c}else if(s>h){let c=2*Math.sqrt(1+s-r-h);this._w=(n-l)/c,this._x=(i+a)/c,this._y=.25*c,this._z=(o+u)/c}else{let c=2*Math.sqrt(1+h-r-s);this._w=(a-i)/c,this._x=(n+l)/c,this._y=(o+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,u=t._w;return this._x=r*u+a*s+i*l-n*o,this._y=i*u+a*o+n*s-r*l,this._z=n*u+a*l+r*o-i*s,this._w=a*u-r*s-i*o-n*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,i=e._y,n=e._z,a=e._w,s=this.dot(e);s<0&&(r=-r,i=-i,n=-n,a=-a,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+n*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+n*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),n=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=(Ia=class{constructor(t=0,r=0,i=0){this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(yg.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(yg.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6]*n,this.y=a[1]*r+a[4]*i+a[7]*n,this.z=a[2]*r+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=t.elements,s=1/(a[3]*r+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*r+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*r+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*r+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,u=2*(s*n-o*i),h=2*(o*r-a*n),f=2*(a*i-s*r);return this.x=r+l*u+s*f-o*h,this.y=i+l*h+o*u-a*f,this.z=n+l*f+a*h-s*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[4]*i+a[8]*n,this.y=a[1]*r+a[5]*i+a[9]*n,this.z=a[2]*r+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=Je(this.x,t.x,r.x),this.y=Je(this.y,t.y,r.y),this.z=Je(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=Je(this.x,t,r),this.y=Je(this.y,t,r),this.z=Je(this.z,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,n=t.y,a=t.z,s=r.x,o=r.y,l=r.z;return this.x=n*l-a*o,this.y=a*s-i*l,this.z=i*o-n*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nh.copy(this).projectOnVector(t),this.sub(Nh)}reflect(t){return this.sub(Nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return r*r+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let n=Math.sin(r)*t;return this.x=n*Math.sin(i),this.y=Math.cos(r)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=n,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ia.prototype.isVector3=!0,Ia),Nh=new D,yg=new ni,je=(Ua=class{constructor(t,r,i,n,a,s,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,u)}set(t,r,i,n,a,s,o,l,u){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=r,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[3],l=i[6],u=i[1],h=i[4],f=i[7],c=i[2],p=i[5],v=i[8],x=n[0],g=n[3],d=n[6],m=n[1],S=n[4],_=n[7],T=n[2],R=n[5],C=n[8];return a[0]=s*x+o*m+l*T,a[3]=s*g+o*S+l*R,a[6]=s*d+o*_+l*C,a[1]=u*x+h*m+f*T,a[4]=u*g+h*S+f*R,a[7]=u*d+h*_+f*C,a[2]=c*x+p*m+v*T,a[5]=c*g+p*S+v*R,a[8]=c*d+p*_+v*C,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],u=t[7],h=t[8];return r*s*h-r*o*u-i*a*h+i*o*l+n*a*u-n*s*l}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],u=t[7],h=t[8],f=h*s-o*u,c=o*l-h*a,p=u*a-s*l,v=r*f+i*c+n*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=f*x,t[1]=(n*u-h*i)*x,t[2]=(o*i-n*s)*x,t[3]=c*x,t[4]=(h*r-n*l)*x,t[5]=(n*a-o*r)*x,t[6]=p*x,t[7]=(i*l-u*r)*x,t[8]=(s*r-i*a)*x,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,n,a,s,o){let l=Math.cos(a),u=Math.sin(a);return this.set(i*l,i*u,-i*(l*s+u*o)+s+t,-n*u,n*l,-n*(-u*s+l*o)+o+r,0,0,1),this}scale(t,r){return da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(t,r)),this}rotate(t){return da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-t)),this}translate(t,r){return da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<9;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ua.prototype.isMatrix3=!0,Ua),Dh=new je,xg=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sg=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $x(){let e={enabled:!0,workingColorSpace:Rh,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer==="srgb"&&(n.r=Ti(n.r),n.g=Ti(n.g),n.b=Ti(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(n.r=pa(n.r),n.g=pa(n.g),n.b=pa(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?bl:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return da("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return da("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Rh]:{primaries:t,whitePoint:i,transfer:bl,toXYZ:xg,fromXYZ:Sg,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:pr},outputColorSpaceConfig:{drawingBufferColorSpace:pr}},[pr]:{primaries:t,whitePoint:i,transfer:Pl,toXYZ:xg,fromXYZ:Sg,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:pr}}}),e}var at=$x();function Ti(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pa(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ma,Yx=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ma===void 0&&(ma=Ll("canvas")),ma.width=e.width,ma.height=e.height;let i=ma.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=ma}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ll("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),n=i.data;for(let a=0;a<n.length;a++)n[a]=Ti(n[a]/255)*255;return r.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Ti(t[r]/255)*255):t[r]=Ti(t[r]);return{data:t,width:e.width,height:e.height}}return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qx=0,Ih=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=fa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let a=0,s=i.length;a<s;a++)i[a].isDataTexture?n.push(Uh(i[a].image)):n.push(Uh(i[a]))}else n=Uh(i);r.url=n}return t||(e.images[this.uuid]=r),r}};function Uh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Yx.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Kx=0,Oh=new D,Dr=class du extends wn{constructor(t=du.DEFAULT_IMAGE,r=du.DEFAULT_MAPPING,i=ii,n=ii,a=fr,s=Al,o=Is,l=tn,u=du.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=fa(),this.name="",this.source=new Ih(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){Xe(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let n=this[r];n===void 0?Xe(`Texture.setValues(): property '${r}' does not exist.`):n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case en:t.x-=Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Ah:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case en:t.y-=Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Ah:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dr.DEFAULT_IMAGE=null,Dr.DEFAULT_MAPPING=300,Dr.DEFAULT_ANISOTROPY=1;var Pt=(Oa=class{constructor(t=0,r=0,i=0,n=1){this.x=t,this.y=r,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,n){return this.x=t,this.y=r,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w===void 0?1:t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*r+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*r+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*r+s[7]*i+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,n,a,s=.01,o=.1,l=t.elements,u=l[0],h=l[4],f=l[8],c=l[1],p=l[5],v=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(h-c)<s&&Math.abs(f-x)<s&&Math.abs(v-g)<s){if(Math.abs(h+c)<o&&Math.abs(f+x)<o&&Math.abs(v+g)<o&&Math.abs(u+p+d-3)<o)return this.set(1,0,0,0),this;r=Math.PI;let S=(u+1)/2,_=(p+1)/2,T=(d+1)/2,R=(h+c)/4,C=(f+x)/4,y=(v+g)/4;return S>_&&S>T?S<s?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(S),n=R/i,a=C/i):_>T?_<s?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(_),i=R/n,a=y/n):T<s?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(T),i=C/a,n=y/a),this.set(i,n,a,r),this}let m=Math.sqrt((g-v)*(g-v)+(f-x)*(f-x)+(c-h)*(c-h));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(f-x)/m,this.z=(c-h)/m,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=Je(this.x,t.x,r.x),this.y=Je(this.y,t.y,r.y),this.z=Je(this.z,t.z,r.z),this.w=Je(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=Je(this.x,t,r),this.y=Je(this.y,t,r),this.z=Je(this.z,t,r),this.w=Je(this.w,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa.prototype.isVector4=!0,Oa),Zx=class extends wn{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let i=new Dr({width:e,height:t,depth:r.depth}),n=r.count;for(let a=0;a<n;a++)this.textures[a]=i.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,n=this.textures.length;i<n;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ih(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class extends Zx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},Mg=class extends Dr{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=sr,this.minFilter=sr,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Jx=class extends Dr{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=sr,this.minFilter=sr,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wt=(In=class{constructor(t,r,i,n,a,s,o,l,u,h,f,c,p,v,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,u,h,f,c,p,v,x,g)}set(t,r,i,n,a,s,o,l,u,h,f,c,p,v,x,g){let d=this.elements;return d[0]=t,d[4]=r,d[8]=i,d[12]=n,d[1]=a,d[5]=s,d[9]=o,d[13]=l,d[2]=u,d[6]=h,d[10]=f,d[14]=c,d[3]=p,d[7]=v,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new In().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,i=t.elements,n=1/ga.setFromMatrixColumn(t,0).length(),a=1/ga.setFromMatrixColumn(t,1).length(),s=1/ga.setFromMatrixColumn(t,2).length();return r[0]=i[0]*n,r[1]=i[1]*n,r[2]=i[2]*n,r[3]=0,r[4]=i[4]*a,r[5]=i[5]*a,r[6]=i[6]*a,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,n=t.y,a=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(n),u=Math.sin(n),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let c=s*h,p=s*f,v=o*h,x=o*f;r[0]=l*h,r[4]=-l*f,r[8]=u,r[1]=p+v*u,r[5]=c-x*u,r[9]=-o*l,r[2]=x-c*u,r[6]=v+p*u,r[10]=s*l}else if(t.order==="YXZ"){let c=l*h,p=l*f,v=u*h,x=u*f;r[0]=c+x*o,r[4]=v*o-p,r[8]=s*u,r[1]=s*f,r[5]=s*h,r[9]=-o,r[2]=p*o-v,r[6]=x+c*o,r[10]=s*l}else if(t.order==="ZXY"){let c=l*h,p=l*f,v=u*h,x=u*f;r[0]=c-x*o,r[4]=-s*f,r[8]=v+p*o,r[1]=p+v*o,r[5]=s*h,r[9]=x-c*o,r[2]=-s*u,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let c=s*h,p=s*f,v=o*h,x=o*f;r[0]=l*h,r[4]=v*u-p,r[8]=c*u+x,r[1]=l*f,r[5]=x*u+c,r[9]=p*u-v,r[2]=-u,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let c=s*l,p=s*u,v=o*l,x=o*u;r[0]=l*h,r[4]=x-c*f,r[8]=v*f+p,r[1]=f,r[5]=s*h,r[9]=-o*h,r[2]=-u*h,r[6]=p*f+v,r[10]=c-x*f}else if(t.order==="XZY"){let c=s*l,p=s*u,v=o*l,x=o*u;r[0]=l*h,r[4]=-f,r[8]=u*h,r[1]=c*f+x,r[5]=s*h,r[9]=p*f-v,r[2]=v*f-p,r[6]=o*h,r[10]=x*f+c}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qx,t,e1)}lookAt(t,r,i){let n=this.elements;return Er.subVectors(t,r),Er.lengthSq()===0&&(Er.z=1),Er.normalize(),nn.crossVectors(i,Er),nn.lengthSq()===0&&(Math.abs(i.z)===1?Er.x+=1e-4:Er.z+=1e-4,Er.normalize(),nn.crossVectors(i,Er)),nn.normalize(),Nl.crossVectors(Er,nn),n[0]=nn.x,n[4]=Nl.x,n[8]=Er.x,n[1]=nn.y,n[5]=Nl.y,n[9]=Er.y,n[2]=nn.z,n[6]=Nl.z,n[10]=Er.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[4],l=i[8],u=i[12],h=i[1],f=i[5],c=i[9],p=i[13],v=i[2],x=i[6],g=i[10],d=i[14],m=i[3],S=i[7],_=i[11],T=i[15],R=n[0],C=n[4],y=n[8],A=n[12],L=n[1],P=n[5],z=n[9],$=n[13],F=n[2],H=n[6],J=n[10],W=n[14],j=n[3],k=n[7],G=n[11],Z=n[15];return a[0]=s*R+o*L+l*F+u*j,a[4]=s*C+o*P+l*H+u*k,a[8]=s*y+o*z+l*J+u*G,a[12]=s*A+o*$+l*W+u*Z,a[1]=h*R+f*L+c*F+p*j,a[5]=h*C+f*P+c*H+p*k,a[9]=h*y+f*z+c*J+p*G,a[13]=h*A+f*$+c*W+p*Z,a[2]=v*R+x*L+g*F+d*j,a[6]=v*C+x*P+g*H+d*k,a[10]=v*y+x*z+g*J+d*G,a[14]=v*A+x*$+g*W+d*Z,a[3]=m*R+S*L+_*F+T*j,a[7]=m*C+S*P+_*H+T*k,a[11]=m*y+S*z+_*J+T*G,a[15]=m*A+S*$+_*W+T*Z,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],u=t[13],h=t[2],f=t[6],c=t[10],p=t[14],v=t[3],x=t[7],g=t[11],d=t[15],m=l*p-u*c,S=o*p-u*f,_=o*c-l*f,T=s*p-u*h,R=s*c-l*h,C=s*f-o*h;return r*(x*m-g*S+d*_)-i*(v*m-g*T+d*R)+n*(v*S-x*T+d*C)-a*(v*_-x*R+g*C)}determinantAffine(){let t=this.elements,r=t[0],i=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],u=t[6],h=t[10];return r*(s*h-o*u)-i*(a*h-o*l)+n*(a*u-s*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=r,n[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],u=t[7],h=t[8],f=t[9],c=t[10],p=t[11],v=t[12],x=t[13],g=t[14],d=t[15],m=r*o-i*s,S=r*l-n*s,_=r*u-a*s,T=i*l-n*o,R=i*u-a*o,C=n*u-a*l,y=h*x-f*v,A=h*g-c*v,L=h*d-p*v,P=f*g-c*x,z=f*d-p*x,$=c*d-p*g,F=m*$-S*z+_*P+T*L-R*A+C*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return t[0]=(o*$-l*z+u*P)*H,t[1]=(n*z-i*$-a*P)*H,t[2]=(x*C-g*R+d*T)*H,t[3]=(c*R-f*C-p*T)*H,t[4]=(l*L-s*$-u*A)*H,t[5]=(r*$-n*L+a*A)*H,t[6]=(g*_-v*C-d*S)*H,t[7]=(h*C-c*_+p*S)*H,t[8]=(s*z-o*L+u*y)*H,t[9]=(i*L-r*z-a*y)*H,t[10]=(v*R-x*_+d*m)*H,t[11]=(f*_-h*R-p*m)*H,t[12]=(o*A-s*P-l*y)*H,t[13]=(r*P-i*A+n*y)*H,t[14]=(x*S-v*T-g*m)*H,t[15]=(h*T-f*S+c*m)*H,this}scale(t){let r=this.elements,i=t.x,n=t.y,a=t.z;return r[0]*=i,r[4]*=n,r[8]*=a,r[1]*=i,r[5]*=n,r[9]*=a,r[2]*=i,r[6]*=n,r[10]*=a,r[3]*=i,r[7]*=n,r[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,n))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),n=Math.sin(r),a=1-i,s=t.x,o=t.y,l=t.z,u=a*s,h=a*o;return this.set(u*s+i,u*o-n*l,u*l+n*o,0,u*o+n*l,h*o+i,h*l-n*s,0,u*l-n*o,h*l+n*s,a*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,n,a,s){return this.set(1,i,a,0,t,1,s,0,r,n,1,0,0,0,0,1),this}compose(t,r,i){let n=this.elements,a=r._x,s=r._y,o=r._z,l=r._w,u=a+a,h=s+s,f=o+o,c=a*u,p=a*h,v=a*f,x=s*h,g=s*f,d=o*f,m=l*u,S=l*h,_=l*f,T=i.x,R=i.y,C=i.z;return n[0]=(1-(x+d))*T,n[1]=(p+_)*T,n[2]=(v-S)*T,n[3]=0,n[4]=(p-_)*R,n[5]=(1-(c+d))*R,n[6]=(g+m)*R,n[7]=0,n[8]=(v+S)*C,n[9]=(g-m)*C,n[10]=(1-(c+x))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,r,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),r.identity(),this;let s=ga.set(n[0],n[1],n[2]).length(),o=ga.set(n[4],n[5],n[6]).length(),l=ga.set(n[8],n[9],n[10]).length();a<0&&(s=-s),Yr.copy(this);let u=1/s,h=1/o,f=1/l;return Yr.elements[0]*=u,Yr.elements[1]*=u,Yr.elements[2]*=u,Yr.elements[4]*=h,Yr.elements[5]*=h,Yr.elements[6]*=h,Yr.elements[8]*=f,Yr.elements[9]*=f,Yr.elements[10]*=f,r.setFromRotationMatrix(Yr),i.x=s,i.y=o,i.z=l,this}makePerspective(t,r,i,n,a,s,o=ha,l=!1){let u=this.elements,h=2*a/(r-t),f=2*a/(i-n),c=(r+t)/(r-t),p=(i+n)/(i-n),v,x;if(l)v=a/(s-a),x=s*a/(s-a);else if(o===2e3)v=-(s+a)/(s-a),x=-2*s*a/(s-a);else if(o===2001)v=-s/(s-a),x=-s*a/(s-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=f,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,r,i,n,a,s,o=ha,l=!1){let u=this.elements,h=2/(r-t),f=2/(i-n),c=-(r+t)/(r-t),p=-(i+n)/(i-n),v,x;if(l)v=1/(s-a),x=s/(s-a);else if(o===2e3)v=-2/(s-a),x=-(s+a)/(s-a);else if(o===2001)v=-1/(s-a),x=-a/(s-a);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=f,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=v,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<16;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},In.prototype.isMatrix4=!0,In),ga=new D,Yr=new wt,Qx=new D(0,0,0),e1=new D(1,1,1),nn=new D,Nl=new D,Er=new D,Eg=new wt,Tg=new ni,va=class o0{constructor(t=0,r=0,i=0,n=o0.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,n=this._order){return this._x=t,this._y=r,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],u=n[5],h=n[9],f=n[2],c=n[6],p=n[10];switch(r){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return Eg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eg,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return Tg.setFromEuler(this),this.setFromQuaternion(Tg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};va.DEFAULT_ORDER="XYZ";var Fh=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},t1=0,wg=new D,_a=new ni,wi=new wt,Dl=new D,Fs=new D,r1=new D,i1=new ni,Ag=new D(1,0,0),Rg=new D(0,1,0),Cg=new D(0,0,1),bg={type:"added"},n1={type:"removed"},ya={type:"childadded",child:null},zh={type:"childremoved",child:null},Ir=class fu extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fu.DEFAULT_UP.clone();let t=new D,r=new va,i=new ni,n=new D(1,1,1);function a(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new wt},normalMatrix:{value:new je}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=fu.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fu.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return _a.setFromAxisAngle(t,r),this.quaternion.multiply(_a),this}rotateOnWorldAxis(t,r){return _a.setFromAxisAngle(t,r),this.quaternion.premultiply(_a),this}rotateX(t){return this.rotateOnAxis(Ag,t)}rotateY(t){return this.rotateOnAxis(Rg,t)}rotateZ(t){return this.rotateOnAxis(Cg,t)}translateOnAxis(t,r){return wg.copy(t).applyQuaternion(this.quaternion),this.position.add(wg.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(Ag,t)}translateY(t){return this.translateOnAxis(Rg,t)}translateZ(t){return this.translateOnAxis(Cg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?Dl.copy(t):Dl.set(t,r,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Fs,Dl,this.up):wi.lookAt(Dl,Fs,this.up),this.quaternion.setFromRotationMatrix(wi),n&&(wi.extractRotation(n.matrixWorld),_a.setFromRotationMatrix(wi),this.quaternion.premultiply(_a.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bg),ya.child=t,this.dispatchEvent(ya),ya.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(n1),zh.child=t,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bg),ya.child=t,this.dispatchEvent(ya),ya.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,r);if(a!==void 0)return a}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,r1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,i1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,i=t.y,n=t.z,a=this.matrix.elements;a[12]+=r-a[0]*r-a[4]*i-a[8]*n,a[13]+=i-a[1]*r-a[5]*i-a[9]*n,a[14]+=n-a[2]*r-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),r===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let f=l[u];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),u=s(t.textures),h=s(t.images),f=s(t.shapes),c=s(t.skeletons),p=s(t.animations),v=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=n,i;function s(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ir.DEFAULT_UP=new D(0,1,0),Ir.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ir.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends Ir{constructor(){super(),this.isGroup=!0,this.type="Group"}},a1={type:"move"},kh=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let c of e.hand.values()){let p=t.getJointPose(c,r),v=this._getHandJoint(l,c);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position);l.inputState.pinching&&f>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&n!==null&&(i=n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(a1)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new An;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},Pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},Il={h:0,s:0,l:0};function Bh(e,t,r){return r<0&&(r+=1),r>1&&--r,r<.16666666666666666?e+(t-e)*6*r:r<.5?t:r<.6666666666666666?e+(t-e)*6*(.6666666666666666-r):e}var Ze=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=r,at.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=at.workingColorSpace){if(e=jx(e,1),t=Je(t,0,1),r=Je(r,0,1),t===0)this.r=this.g=this.b=r;else{let n=r<=.5?r*(1+t):r+t-r*t,a=2*r-n;this.r=Bh(a,n,e+1/3),this.g=Bh(a,n,e),this.b=Bh(a,n,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=pr){function r(n){n!==void 0&&parseFloat(n)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=i[1],s=i[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=i[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pr){let r=Pg[e.toLowerCase()];return r===void 0?Xe("Color: Unknown color "+e):this.setHex(r,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pr){return at.workingToColorSpace(er.copy(this),e),Math.round(Je(er.r*255,0,255))*65536+Math.round(Je(er.g*255,0,255))*256+Math.round(Je(er.b*255,0,255))}getHexString(e=pr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(er.copy(this),t);let r=er.r,i=er.g,n=er.b,a=Math.max(r,i,n),s=Math.min(r,i,n),o,l,u=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=u<=.5?h/(a+s):h/(2-a-s),a){case r:o=(i-n)/h+(i<n?6:0);break;case i:o=(n-r)/h+2;break;case n:o=(r-i)/h+4}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(er.copy(this),t),e.r=er.r,e.g=er.g,e.b=er.b,e}getStyle(e=pr){at.workingToColorSpace(er.copy(this),e);let t=er.r,r=er.g,i=er.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`:`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`}offsetHSL(e,t,r){return this.getHSL(an),this.setHSL(an.h+e,an.s+t,an.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(an),e.getHSL(Il);let r=Lh(an.h,Il.h,t),i=Lh(an.s,Il.s,t),n=Lh(an.l,Il.l,t);return this.setHSL(r,i,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,n=e.elements;return this.r=n[0]*t+n[3]*r+n[6]*i,this.g=n[1]*t+n[4]*r+n[7]*i,this.b=n[2]*t+n[5]*r+n[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},er=new Ze;Ze.NAMES=Pg;var Lg=class extends Ir{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new va,this.environmentIntensity=1,this.environmentRotation=new va,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qr=new D,Ai=new D,Vh=new D,Ri=new D,xa=new D,Sa=new D,Ng=new D,Hh=new D,Gh=new D,Wh=new D,Xh=new Pt,jh=new Pt,$h=new Pt,zs=class Ga{constructor(t=new D,r=new D,i=new D){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,n){n.subVectors(i,r),qr.subVectors(t,r),n.cross(qr);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,r,i,n,a){qr.subVectors(n,r),Ai.subVectors(i,r),Vh.subVectors(t,r);let s=qr.dot(qr),o=qr.dot(Ai),l=qr.dot(Vh),u=Ai.dot(Ai),h=Ai.dot(Vh),f=s*u-o*o;if(f===0)return a.set(0,0,0),null;let c=1/f,p=(u*l-o*h)*c,v=(s*h-o*l)*c;return a.set(1-p-v,v,p)}static containsPoint(t,r,i,n){return this.getBarycoord(t,r,i,n,Ri)!==null&&Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,r,i,n,a,s,o,l){return this.getBarycoord(t,r,i,n,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ri.x),l.addScaledVector(s,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,r,i,n,a,s){return Xh.setScalar(0),jh.setScalar(0),$h.setScalar(0),Xh.fromBufferAttribute(t,r),jh.fromBufferAttribute(t,i),$h.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Xh,a.x),s.addScaledVector(jh,a.y),s.addScaledVector($h,a.z),s}static isFrontFacing(t,r,i,n){return qr.subVectors(i,r),Ai.subVectors(t,r),qr.cross(Ai).dot(n)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,n){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,r,i,n){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qr.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),qr.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ga.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Ga.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,n,a){return Ga.getInterpolation(t,this.a,this.b,this.c,r,i,n,a)}containsPoint(t){return Ga.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ga.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,n=this.b,a=this.c,s,o;xa.subVectors(n,i),Sa.subVectors(a,i),Hh.subVectors(t,i);let l=xa.dot(Hh),u=Sa.dot(Hh);if(l<=0&&u<=0)return r.copy(i);Gh.subVectors(t,n);let h=xa.dot(Gh),f=Sa.dot(Gh);if(h>=0&&f<=h)return r.copy(n);let c=l*f-h*u;if(c<=0&&l>=0&&h<=0)return s=l/(l-h),r.copy(i).addScaledVector(xa,s);Wh.subVectors(t,a);let p=xa.dot(Wh),v=Sa.dot(Wh);if(v>=0&&p<=v)return r.copy(a);let x=p*u-l*v;if(x<=0&&u>=0&&v<=0)return o=u/(u-v),r.copy(i).addScaledVector(Sa,o);let g=h*v-p*f;if(g<=0&&f-h>=0&&p-v>=0)return Ng.subVectors(a,n),o=(f-h)/(f-h+(p-v)),r.copy(n).addScaledVector(Ng,o);let d=1/(g+x+c);return s=x*d,o=c*d,r.copy(i).addScaledVector(xa,s).addScaledVector(Sa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ks=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Kr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Kr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Kr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let n=r.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Kr):Kr.fromBufferAttribute(n,a),Kr.applyMatrix4(e.matrixWorld),this.expandByPoint(Kr);else e.boundingBox===void 0?(r.boundingBox===null&&r.computeBoundingBox(),Ul.copy(r.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}let i=e.children;for(let n=0,a=i.length;n<a;n++)this.expandByObject(i[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kr),Kr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),Ol.subVectors(this.max,Bs),Ma.subVectors(e.a,Bs),Ea.subVectors(e.b,Bs),Ta.subVectors(e.c,Bs),sn.subVectors(Ea,Ma),on.subVectors(Ta,Ea),Rn.subVectors(Ma,Ta);let t=[0,-sn.z,sn.y,0,-on.z,on.y,0,-Rn.z,Rn.y,sn.z,0,-sn.x,on.z,0,-on.x,Rn.z,0,-Rn.x,-sn.y,sn.x,0,-on.y,on.x,0,-Rn.y,Rn.x,0];return!Yh(t,Ma,Ea,Ta,Ol)||(t=[1,0,0,0,1,0,0,0,1],!Yh(t,Ma,Ea,Ta,Ol))?!1:(Fl.crossVectors(sn,on),t=[Fl.x,Fl.y,Fl.z],Yh(t,Ma,Ea,Ta,Ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new D,new D,new D,new D,new D,new D,new D,new D],Kr=new D,Ul=new ks,Ma=new D,Ea=new D,Ta=new D,sn=new D,on=new D,Rn=new D,Bs=new D,Ol=new D,Fl=new D,Cn=new D;function Yh(e,t,r,i,n){for(let a=0,s=e.length-3;a<=s;a+=3){Cn.fromArray(e,a);let o=n.x*Math.abs(Cn.x)+n.y*Math.abs(Cn.y)+n.z*Math.abs(Cn.z),l=t.dot(Cn),u=r.dot(Cn),h=i.dot(Cn);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Dt=new D,zl=new _e,s1=0,Ur=class extends wn{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s1++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=r,this.usage=Vx,this.updateRanges=[],this.gpuType=Rl,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Os(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=mr(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Os(t,this.array)),t}setX(e,t){return this.normalized&&(t=mr(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Os(t,this.array)),t}setY(e,t){return this.normalized&&(t=mr(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mr(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Os(t,this.array)),t}setW(e,t){return this.normalized&&(t=mr(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=mr(t,this.array),r=mr(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=mr(t,this.array),r=mr(r,this.array),i=mr(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,n){return e*=this.itemSize,this.normalized&&(t=mr(t,this.array),r=mr(r,this.array),i=mr(i,this.array),n=mr(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}},Dg=class extends Ur{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Ig=class extends Ur{constructor(e,t,r){super(new Uint32Array(e),t,r)}},jt=class extends Ur{constructor(e,t,r){super(new Float32Array(e),t,r)}},o1=new ks,Vs=new D,qh=new D,Kh=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t===void 0?o1.setFromPoints(e).getCenter(r):r.copy(t);let i=0;for(let n=0,a=e.length;n<a;n++)i=Math.max(i,r.distanceToSquared(e[n]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(Vs,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(qh)),this.expandByPoint(Vs.copy(e.center).sub(qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},l1=0,Or=new wt,Zh=new Ir,wa=new D,Tr=new ks,Hs=new ks,Ht=new D,Zr=class l0 extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new(Hx(t)?Ig:Dg)(t,1):t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new je().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Or.makeRotationFromQuaternion(t),this.applyMatrix4(Or),this}rotateX(t){return Or.makeRotationX(t),this.applyMatrix4(Or),this}rotateY(t){return Or.makeRotationY(t),this.applyMatrix4(Or),this}rotateZ(t){return Or.makeRotationZ(t),this.applyMatrix4(Or),this}translate(t,r,i){return Or.makeTranslation(t,r,i),this.applyMatrix4(Or),this}scale(t,r,i){return Or.makeScale(t,r,i),this.applyMatrix4(Or),this}lookAt(t){return Zh.lookAt(t),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,r.count);for(let n=0;n<i;n++){let a=t[n];r.setXYZ(n,a.x,a.y,a.z||0)}t.length>r.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,n=r.length;i<n;i++){let a=r[i];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Tr.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Tr.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Tr.min),this.boundingBox.expandByPoint(Tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kh);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);else if(t){let i=this.boundingSphere.center;if(Tr.setFromBufferAttribute(t),r)for(let a=0,s=r.length;a<s;a++){let o=r[a];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(Tr.min,Hs.min),Tr.expandByPoint(Ht),Ht.addVectors(Tr.max,Hs.max),Tr.expandByPoint(Ht)):(Tr.expandByPoint(Hs.min),Tr.expandByPoint(Hs.max))}Tr.getCenter(i);let n=0;for(let a=0,s=t.count;a<s;a++)Ht.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(Ht));if(r)for(let a=0,s=r.length;a<s;a++){let o=r[a],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Ht.fromBufferAttribute(o,u),l&&(wa.fromBufferAttribute(t,u),Ht.add(wa)),n=Math.max(n,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,n=r.normal,a=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Ur(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new D,l[y]=new D;let u=new D,h=new D,f=new D,c=new _e,p=new _e,v=new _e,x=new D,g=new D;function d(y,A,L){u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,L),c.fromBufferAttribute(a,y),p.fromBufferAttribute(a,A),v.fromBufferAttribute(a,L),h.sub(u),f.sub(u),p.sub(c),v.sub(c);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(P),o[y].add(x),o[A].add(x),o[L].add(x),l[y].add(g),l[A].add(g),l[L].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let y=0,A=m.length;y<A;++y){let L=m[y],P=L.start,z=L.count;for(let $=P,F=P+z;$<F;$+=3)d(t.getX($+0),t.getX($+1),t.getX($+2))}let S=new D,_=new D,T=new D,R=new D;function C(y){T.fromBufferAttribute(n,y),R.copy(T);let A=o[y];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),_.crossVectors(R,A);let L=_.dot(l[y])<0?-1:1;s.setXYZW(y,S.x,S.y,S.z,L)}for(let y=0,A=m.length;y<A;++y){let L=m[y],P=L.start,z=L.count;for(let $=P,F=P+z;$<F;$+=3)C(t.getX($+0)),C(t.getX($+1)),C(t.getX($+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==r.count)i=new Ur(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);let n=new D,a=new D,s=new D,o=new D,l=new D,u=new D,h=new D,f=new D;if(t)for(let c=0,p=t.count;c<p;c+=3){let v=t.getX(c+0),x=t.getX(c+1),g=t.getX(c+2);n.fromBufferAttribute(r,v),a.fromBufferAttribute(r,x),s.fromBufferAttribute(r,g),h.subVectors(s,a),f.subVectors(n,a),h.cross(f),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),o.add(h),l.add(h),u.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let c=0,p=r.count;c<p;c+=3)n.fromBufferAttribute(r,c+0),a.fromBufferAttribute(r,c+1),s.fromBufferAttribute(r,c+2),h.subVectors(s,a),f.subVectors(n,a),h.cross(f),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)Ht.fromBufferAttribute(t,r),Ht.normalize(),t.setXYZ(r,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function t(o,l){let u=o.array,h=o.itemSize,f=o.normalized,c=new u.constructor(l.length*h),p=0,v=0;for(let x=0,g=l.length;x<g;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let d=0;d<h;d++)c[v++]=u[p++]}return new Ur(c,h,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new l0,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],u=t(l,i);r.setAttribute(o,u)}let a=this.morphAttributes;for(let o in a){let l=[],u=a[o];for(let h=0,f=u.length;h<f;h++){let c=u[h],p=t(c,i);l.push(p)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let u=s[o];r.addGroup(u.start,u.count,u.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let f=0,c=u.length;f<c;f++){let p=u[f];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let u in n){let h=n[u];this.setAttribute(u,h.clone(r))}let a=t.morphAttributes;for(let u in a){let h=[],f=a[u];for(let c=0,p=f.length;c<p;c++)h.push(f[c].clone(r));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let u=0,h=s.length;u<h;u++){let f=s[u];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new D,u1=new D,c1=new je,ln=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=Jh.subVectors(r,t).cross(u1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let i=e.delta(Jh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/n;return r===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||c1.getNormalMatrix(e),i=this.coplanarPoint(Jh).applyMatrix4(e),n=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},h1=0,Gs=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=fa(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ch,this.stencilZFail=Ch,this.stencilZPass=Ch,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i===void 0?Xe(`Material: '${t}' is not a property of THREE.${this.type}.`):i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(n=>n.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=i(e.textures),a=i(e.images);n.length>0&&(r.textures=n),a.length>0&&(r.images=a)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new ln().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new _e().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=Array(i);for(let n=0;n!==i;++n)r[n]=t[n].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bi=new D,Qh=new D,kl=new D,Bl=new D,Ug=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Qh.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Bl.copy(this.origin).sub(Qh);let n=e.distanceTo(t)*.5,a=-this.direction.dot(kl),s=Bl.dot(this.direction),o=-Bl.dot(kl),l=Bl.lengthSq(),u=Math.abs(1-a*a),h,f,c,p;if(u>0)if(h=a*o-s,f=a*s-o,p=n*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,c=h*(h+a*f+2*s)+f*(a*h+f+2*o)+l}else f=n,h=Math.max(0,-(a*f+s)),c=-h*h+f*(f+2*o)+l;else f=-n,h=Math.max(0,-(a*f+s)),c=-h*h+f*(f+2*o)+l;else f<=-p?(h=Math.max(0,-(-a*n+s)),f=h>0?-n:Math.min(Math.max(-n,-o),n),c=-h*h+f*(f+2*o)+l):f<=p?(h=0,f=Math.min(Math.max(-n,-o),n),c=f*(f+2*o)+l):(h=Math.max(0,-(a*n+s)),f=h>0?n:Math.min(Math.max(-n,-o),n),c=-h*h+f*(f+2*o)+l);else f=a>0?-n:n,h=Math.max(0,-(a*f+s)),c=-h*h+f*(f+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Qh).addScaledVector(kl,f),c}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let r=bi.dot(this.direction),i=bi.dot(bi)-r*r,n=e.radius*e.radius;if(i>n)return null;let a=Math.sqrt(n-i),s=r-a,o=r+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,n,a,s,o,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(r=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(r=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(n=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(n=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),r>a||n>i||((n>r||isNaN(r))&&(r=n),(a<i||isNaN(i))&&(i=a),h>=0?(s=(e.min.z-f.z)*h,o=(e.max.z-f.z)*h):(s=(e.max.z-f.z)*h,o=(e.min.z-f.z)*h),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,r,i,n){let a=this.origin,s=this.direction,o=s.x,l=s.y,u=s.z,h=e.x-a.x,f=e.y-a.y,c=e.z-a.z,p=t.x-a.x,v=t.y-a.y,x=t.z-a.z,g=r.x-a.x,d=r.y-a.y,m=r.z-a.z,S=Math.abs(o),_=Math.abs(l),T=Math.abs(u),R,C,y,A,L,P,z,$,F,H,J,W;if(S>=_&&S>=T?(y=o,P=h,F=p,W=g,o>=0?(R=l,C=u,A=f,L=c,z=v,$=x,H=d,J=m):(R=u,C=l,A=c,L=f,z=x,$=v,H=m,J=d)):_>=T?(y=l,P=f,F=v,W=d,l>=0?(R=u,C=o,A=c,L=h,z=x,$=p,H=m,J=g):(R=o,C=u,A=h,L=c,z=p,$=x,H=g,J=m)):(y=u,P=c,F=x,W=m,u>=0?(R=o,C=l,A=h,L=f,z=p,$=v,H=g,J=d):(R=l,C=o,A=f,L=h,z=v,$=p,H=d,J=g)),y===0)return null;let j=R/y,k=C/y,G=1/y,Z=A-j*P,we=L-k*P,Ae=z-j*F,$e=$-k*F,He=H-j*W,K=J-k*W,ne=He*$e-K*Ae,oe=Z*K-we*He,Ie=Ae*we-$e*Z;if(i){if(ne<0||oe<0||Ie<0)return null}else if((ne<0||oe<0||Ie<0)&&(ne>0||oe>0||Ie>0))return null;let ke=ne+oe+Ie;if(ke===0)return null;let me=G*(ne*P+oe*F+Ie*W);return(ke>0?me<0:me>0)?null:this.at(me/ke,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ed=class extends Gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Og=new wt,bn=new Ug,Vl=new Kh,Fg=new D,Hl=new D,Gl=new D,Wl=new D,td=new D,Xl=new D,zg=new D,jl=new D,$t=class extends Ir{constructor(e=new Zr,t=new ed){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,n=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(n&&s){Xl.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let u=s[o],h=n[o];u!==0&&(td.fromBufferAttribute(h,e),a?Xl.addScaledVector(td,u):Xl.addScaledVector(td.sub(t),u))}t.add(Xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Vl.copy(r.boundingSphere),Vl.applyMatrix4(n),bn.copy(e.ray).recast(e.near),!(Vl.containsPoint(bn.origin)===!1&&(bn.intersectSphere(Vl,Fg)===null||bn.origin.distanceToSquared(Fg)>(e.far-e.near)**2))&&(Og.copy(n).invert(),bn.copy(e.ray).applyMatrix4(Og),(r.boundingBox===null||bn.intersectsBox(r.boundingBox)!==!1)&&this._computeIntersections(e,t,bn)))}_computeIntersections(e,t,r){let i,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,u=n.attributes.uv1,h=n.attributes.normal,f=n.groups,c=n.drawRange;if(s!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let x=f[p],g=a[x.materialIndex],d=Math.max(x.start,c.start),m=Math.min(s.count,Math.min(x.start+x.count,c.start+c.count));for(let S=d,_=m;S<_;S+=3){let T=s.getX(S),R=s.getX(S+1),C=s.getX(S+2);i=$l(this,g,e,r,l,u,h,T,R,C),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,c.start),v=Math.min(s.count,c.start+c.count);for(let x=p,g=v;x<g;x+=3){let d=s.getX(x),m=s.getX(x+1),S=s.getX(x+2);i=$l(this,a,e,r,l,u,h,d,m,S),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let x=f[p],g=a[x.materialIndex],d=Math.max(x.start,c.start),m=Math.min(o.count,Math.min(x.start+x.count,c.start+c.count));for(let S=d,_=m;S<_;S+=3){let T=S,R=S+1,C=S+2;i=$l(this,g,e,r,l,u,h,T,R,C),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,c.start),v=Math.min(o.count,c.start+c.count);for(let x=p,g=v;x<g;x+=3){let d=x,m=x+1,S=x+2;i=$l(this,a,e,r,l,u,h,d,m,S),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function d1(e,t,r,i,n,a,s,o){let l;if(l=t.side===1?i.intersectTriangle(s,a,n,!0,o):i.intersectTriangle(n,a,s,t.side===0,o),l===null)return null;jl.copy(o),jl.applyMatrix4(e.matrixWorld);let u=r.ray.origin.distanceTo(jl);return u<r.near||u>r.far?null:{distance:u,point:jl.clone(),object:e}}function $l(e,t,r,i,n,a,s,o,l,u){e.getVertexPosition(o,Hl),e.getVertexPosition(l,Gl),e.getVertexPosition(u,Wl);let h=d1(e,t,r,i,Hl,Gl,Wl,zg);if(h){let f=new D;zs.getBarycoord(zg,Hl,Gl,Wl,f),n&&(h.uv=zs.getInterpolatedAttribute(n,o,l,u,f,new _e)),a&&(h.uv1=zs.getInterpolatedAttribute(a,o,l,u,f,new _e)),s&&(h.normal=zs.getInterpolatedAttribute(s,o,l,u,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let c={a:o,b:l,c:u,normal:new D,materialIndex:0};zs.getNormal(Hl,Gl,Wl,c.normal),h.face=c,h.barycoord=f}return h}var kg=class extends Dr{constructor(e=null,t=1,r=1,i,n,a,s,o,l=sr,u=sr,h,f){super(null,a,s,o,l,u,i,n,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pn=new Kh,f1=new _e(.5,.5),Yl=new D,rd=class{constructor(e=new ln,t=new ln,r=new ln,i=new ln,n=new ln,a=new ln){this.planes=[e,t,r,i,n,a]}set(e,t,r,i,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=ha,r=!1){let i=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],u=n[4],h=n[5],f=n[6],c=n[7],p=n[8],v=n[9],x=n[10],g=n[11],d=n[12],m=n[13],S=n[14],_=n[15];if(i[0].setComponents(l-a,c-u,g-p,_-d).normalize(),i[1].setComponents(l+a,c+u,g+p,_+d).normalize(),i[2].setComponents(l+s,c+h,g+v,_+m).normalize(),i[3].setComponents(l-s,c-h,g-v,_-m).normalize(),r)i[4].setComponents(o,f,x,S).normalize(),i[5].setComponents(l-o,c-f,g-x,_-S).normalize();else if(i[4].setComponents(l-o,c-f,g-x,_-S).normalize(),t===2e3)i[5].setComponents(l+o,c+f,g+x,_+S).normalize();else if(t===2001)i[5].setComponents(o,f,x,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pn)}intersectsSprite(e){return Pn.center.set(0,0,0),Pn.radius=.7071067811865476+f1.distanceTo(e.center),Pn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pn)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(Yl.x=i.normal.x>0?e.max.x:e.min.x,Yl.y=i.normal.y>0?e.max.y:e.min.y,Yl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bg=class extends Dr{constructor(e=[],t=301,r,i,n,a,s,o,l,u){super(e,t,r,i,n,a,s,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},id=class extends Dr{constructor(e,t,r,i,n,a,s,o,l){super(e,t,r,i,n,a,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends Dr{constructor(e,t,r=Tn,i,n,a,s=sr,o=sr,l,u=Us,h=1){if(u!==1026&&u!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},i,n,a,s,o,u,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ih(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},p1=class extends Ws{constructor(e,t=Tn,r=301,i,n,a=sr,s=sr,o,l=Us){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,r,i,n,a,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vg=class extends Dr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nd=class u0 extends Zr{constructor(t=1,r=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],u=[],h=[],f=[],c=0,p=0;v("z","y","x",-1,-1,i,r,t,s,a,0),v("z","y","x",1,-1,i,r,-t,s,a,1),v("x","z","y",1,1,t,i,r,n,s,2),v("x","z","y",1,-1,t,i,-r,n,s,3),v("x","y","z",1,-1,t,r,i,n,a,4),v("x","y","z",-1,-1,t,r,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function v(x,g,d,m,S,_,T,R,C,y,A){let L=_/C,P=T/y,z=_/2,$=T/2,F=R/2,H=C+1,J=y+1,W=0,j=0,k=new D;for(let G=0;G<J;G++){let Z=G*P-$;for(let we=0;we<H;we++)k[x]=(we*L-z)*m,k[g]=Z*S,k[d]=F,u.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[d]=R>0?1:-1,h.push(k.x,k.y,k.z),f.push(we/C),f.push(1-G/y),W+=1}for(let G=0;G<y;G++)for(let Z=0;Z<C;Z++){let we=c+Z+H*G,Ae=c+Z+H*(G+1),$e=c+(Z+1)+H*(G+1),He=c+(Z+1)+H*G;l.push(we,Ae,He),l.push(Ae,$e,He),j+=6}o.addGroup(p,j,A),p+=j,c+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u0(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),n=0;t.push(0);for(let a=1;a<=e;a++)r=this.getPoint(a/e),n+=r.distanceTo(i),t.push(n),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),i=0,n=r.length,a;a=t||e*r[n-1];let s=0,o=n-1,l;for(;s<=o;)if(i=Math.floor(s+(o-s)/2),l=r[i]-a,l<0)s=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,r[i]===a)return i/(n-1);let u=r[i],h=r[i+1]-u,f=(a-u)/h;return(i+f)/(n-1)}getTangent(e,t){let r=1e-4,i=e-r,n=e+r;i<0&&(i=0),n>1&&(n=1);let a=this.getPoint(i),s=this.getPoint(n),o=t||(a.isVector2?new _e:new D);return o.copy(s).sub(a).normalize(),o}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new D,i=[],n=[],a=[],s=new D,o=new wt;for(let c=0;c<=e;c++){let p=c/e;i[c]=this.getTangentAt(p,new D)}n[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,r.set(1,0,0)),h<=l&&(l=h,r.set(0,1,0)),f<=l&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),n[0].crossVectors(i[0],s),a[0].crossVectors(i[0],n[0]);for(let c=1;c<=e;c++){if(n[c]=n[c-1].clone(),a[c]=a[c-1].clone(),s.crossVectors(i[c-1],i[c]),s.length()>2**-52){s.normalize();let p=Math.acos(Je(i[c-1].dot(i[c]),-1,1));n[c].applyMatrix4(o.makeRotationAxis(s,p))}a[c].crossVectors(i[c],n[c])}if(t===!0){let c=Math.acos(Je(n[0].dot(n[e]),-1,1));c/=e,i[0].dot(s.crossVectors(n[0],n[e]))>0&&(c=-c);for(let p=1;p<=e;p++)n[p].applyMatrix4(o.makeRotationAxis(i[p],c*p)),a[p].crossVectors(i[p],n[p])}return{tangents:i,normals:n,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ad=class extends ai{constructor(e=0,t=0,r=1,i=1,n=0,a=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=n,this.aEndAngle=a,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new _e){let r=t,i=Math.PI*2,n=this.aEndAngle-this.aStartAngle,a=Math.abs(n)<2**-52;for(;n<0;)n+=i;for(;n>i;)n-=i;n<2**-52&&(n=a?0:i),this.aClockwise===!0&&!a&&(n===i?n=-i:n-=i);let s=this.aStartAngle+e*n,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=o-this.aX,c=l-this.aY;o=f*u-c*h+this.aX,l=f*h+c*u+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},m1=class extends ad{constructor(e,t,r,i,n,a){super(e,t,r,r,i,n,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sd(){let e=0,t=0,r=0,i=0;function n(a,s,o,l){e=a,t=o,r=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,u){n(s,o,u*(o-a),u*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,u,h,f){let c=(s-a)/u-(o-a)/(u+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+f)+(l-o)/f;c*=h,p*=h,n(s,o,c,p)},calc:function(a){let s=a*a,o=s*a;return e+t*a+r*s+i*o}}}var Hg=new D,Gg=new D,od=new sd,ld=new sd,ud=new sd,Wg=class extends ai{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new D){let r=t,i=this.points,n=i.length,a=(n-+!this.closed)*e,s=Math.floor(a),o=a-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/n)+1)*n:o===0&&s===n-1&&(s=n-2,o=1);let l,u;this.closed||s>0?l=i[(s-1)%n]:(Gg.subVectors(i[0],i[1]).add(i[0]),l=Gg);let h=i[s%n],f=i[(s+1)%n];if(this.closed||s+2<n?u=i[(s+2)%n]:(Hg.subVectors(i[n-1],i[n-2]).add(i[n-1]),u=Hg),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,p=l.distanceToSquared(h)**+c,v=h.distanceToSquared(f)**+c,x=f.distanceToSquared(u)**+c;v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),od.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,v,x),ld.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,v,x),ud.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,v,x)}else this.curveType==="catmullrom"&&(od.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ld.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),ud.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return r.set(od.calc(o),ld.calc(o),ud.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xg(e,t,r,i,n){let a=(i-t)*.5,s=(n-r)*.5,o=e*e,l=e*o;return(2*r-2*i+a+s)*l+(-3*r+3*i-2*a-s)*o+a*e+r}function g1(e,t){let r=1-e;return r*r*t}function v1(e,t){return 2*(1-e)*e*t}function _1(e,t){return e*e*t}function Xs(e,t,r,i){return g1(e,t)+v1(e,r)+_1(e,i)}function y1(e,t){let r=1-e;return r*r*r*t}function x1(e,t){let r=1-e;return 3*r*r*e*t}function S1(e,t){return 3*(1-e)*e*e*t}function M1(e,t){return e*e*e*t}function js(e,t,r,i,n){return y1(e,t)+x1(e,r)+S1(e,i)+M1(e,n)}var jg=class extends ai{constructor(e=new _e,t=new _e,r=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new _e){let r=t,i=this.v0,n=this.v1,a=this.v2,s=this.v3;return r.set(js(e,i.x,n.x,a.x,s.x),js(e,i.y,n.y,a.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},E1=class extends ai{constructor(e=new D,t=new D,r=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new D){let r=t,i=this.v0,n=this.v1,a=this.v2,s=this.v3;return r.set(js(e,i.x,n.x,a.x,s.x),js(e,i.y,n.y,a.y,s.y),js(e,i.z,n.z,a.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$g=class extends ai{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},T1=class extends ai{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yg=class extends ai{constructor(e=new _e,t=new _e,r=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new _e){let r=t,i=this.v0,n=this.v1,a=this.v2;return r.set(Xs(e,i.x,n.x,a.x),Xs(e,i.y,n.y,a.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},w1=class extends ai{constructor(e=new D,t=new D,r=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new D){let r=t,i=this.v0,n=this.v1,a=this.v2;return r.set(Xs(e,i.x,n.x,a.x),Xs(e,i.y,n.y,a.y),Xs(e,i.z,n.z,a.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qg=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let r=t,i=this.points,n=(i.length-1)*e,a=Math.floor(n),s=n-a,o=i[a===0?a:a-1],l=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return r.set(Xg(s,o.x,l.x,u.x,h.x),Xg(s,o.y,l.y,u.y,h.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new _e().fromArray(i))}return this}},cd=Object.freeze({__proto__:null,ArcCurve:m1,CatmullRomCurve3:Wg,CubicBezierCurve:jg,CubicBezierCurve3:E1,EllipseCurve:ad,LineCurve:$g,LineCurve3:T1,QuadraticBezierCurve:Yg,QuadraticBezierCurve3:w1,SplineCurve:qg}),A1=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cd[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),n=0;for(;n<i.length;){if(i[n]>=r){let a=i[n]-r,s=this.curves[n],o=s.getLength(),l=o===0?0:1-a/o;return s.getPointAt(l,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,n=this.curves;i<n.length;i++){let a=n[i],s=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(s);for(let l=0;l<o.length;l++){let u=o[l];r&&r.equals(u)||(t.push(u),r=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new cd[i.type]().fromJSON(i))}return this}},hd=class extends A1{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new $g(this.currentPoint.clone(),new _e(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let n=new Yg(this.currentPoint.clone(),new _e(e,t),new _e(r,i));return this.curves.push(n),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,n,a){let s=new jg(this.currentPoint.clone(),new _e(e,t),new _e(r,i),new _e(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}splineThru(e){let t=new qg([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,n,a){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,r,i,n,a),this}absarc(e,t,r,i,n,a){return this.absellipse(e,t,r,r,i,n,a),this}ellipse(e,t,r,i,n,a,s,o){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,r,i,n,a,s,o),this}absellipse(e,t,r,i,n,a,s,o){let l=new ad(e,t,r,i,n,a,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ql=class extends hd{constructor(e){super(e),this.uuid=fa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new hd().fromJSON(i))}return this}};function R1(e,t,r=2){let i=t&&t.length,n=i?t[0]*r:e.length,a=Kg(e,0,n,r,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,u;if(i&&(a=N1(e,t,a,r)),e.length>80*r){o=e[0],l=e[1];let h=o,f=l;for(let c=r;c<n;c+=r){let p=e[c],v=e[c+1];p<o&&(o=p),v<l&&(l=v),p>h&&(h=p),v>f&&(f=v)}u=Math.max(h-o,f-l),u=u===0?0:32767/u}return $s(a,s,r,o,l,u,0),s}function Kg(e,t,r,i,n){let a;if(n===G1(e,t,r,i)>0)for(let s=t;s<r;s+=i)a=ev(s/i|0,e[s],e[s+1],a);else for(let s=r-i;s>=t;s-=i)a=ev(s/i|0,e[s],e[s+1],a);return a&&Aa(a,a.next)&&(Ks(a),a=a.next),a}function Ln(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(Aa(r,r.next)||At(r.prev,r,r.next)===0)){if(Ks(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function $s(e,t,r,i,n,a,s){if(!e)return;!s&&a&&F1(e,i,n,a);let o=e;for(;e.prev!==e.next;){let l=e.prev,u=e.next;if(a?b1(e,i,n,a):C1(e))t.push(l.i,e.i,u.i),Ks(e),e=u.next,o=u.next;else if(e=u,e===o){s?s===1?(e=P1(Ln(e),t),$s(e,t,r,i,n,a,2)):s===2&&L1(e,t,r,i,n,a):$s(Ln(e),t,r,i,n,a,1);break}}}function C1(e){let t=e.prev,r=e,i=e.next;if(At(t,r,i)>=0)return!1;let n=t.x,a=r.x,s=i.x,o=t.y,l=r.y,u=i.y,h=Math.min(n,a,s),f=Math.min(o,l,u),c=Math.max(n,a,s),p=Math.max(o,l,u),v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=c&&v.y>=f&&v.y<=p&&Ys(n,o,a,l,s,u,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function b1(e,t,r,i){let n=e.prev,a=e,s=e.next;if(At(n,a,s)>=0)return!1;let o=n.x,l=a.x,u=s.x,h=n.y,f=a.y,c=s.y,p=Math.min(o,l,u),v=Math.min(h,f,c),x=Math.max(o,l,u),g=Math.max(h,f,c),d=dd(p,v,t,r,i),m=dd(x,g,t,r,i),S=e.prevZ,_=e.nextZ;for(;S&&S.z>=d&&_&&_.z<=m;){if(S.x>=p&&S.x<=x&&S.y>=v&&S.y<=g&&S!==n&&S!==s&&Ys(o,h,l,f,u,c,S.x,S.y)&&At(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=p&&_.x<=x&&_.y>=v&&_.y<=g&&_!==n&&_!==s&&Ys(o,h,l,f,u,c,_.x,_.y)&&At(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=d;){if(S.x>=p&&S.x<=x&&S.y>=v&&S.y<=g&&S!==n&&S!==s&&Ys(o,h,l,f,u,c,S.x,S.y)&&At(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=m;){if(_.x>=p&&_.x<=x&&_.y>=v&&_.y<=g&&_!==n&&_!==s&&Ys(o,h,l,f,u,c,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function P1(e,t){let r=e;do{let i=r.prev,n=r.next.next;!Aa(i,n)&&Jg(i,r,r.next,n)&&qs(i,n)&&qs(n,i)&&(t.push(i.i,r.i,n.i),Ks(r),Ks(r.next),r=e=n),r=r.next}while(r!==e);return Ln(r)}function L1(e,t,r,i,n,a){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&B1(s,o)){let l=Qg(s,o);s=Ln(s,s.next),l=Ln(l,l.next),$s(s,t,r,i,n,a,0),$s(l,t,r,i,n,a,0);return}o=o.next}s=s.next}while(s!==e)}function N1(e,t,r,i){let n=[];for(let a=0,s=t.length;a<s;a++){let o=Kg(e,t[a]*i,a<s-1?t[a+1]*i:e.length,i,!1);o===o.next&&(o.steiner=!0),n.push(k1(o))}n.sort(D1);for(let a=0;a<n.length;a++)r=I1(n[a],r);return r}function D1(e,t){let r=e.x-t.x;return r===0&&(r=e.y-t.y,r===0&&(r=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),r}function I1(e,t){let r=U1(e,t);if(!r)return t;let i=Qg(r,e);return Ln(i,i.next),Ln(r,r.next)}function U1(e,t){let r=t,i=e.x,n=e.y,a=-1/0,s;if(Aa(e,r))return r;do{if(Aa(e,r.next))return r.next;if(n<=r.y&&n>=r.next.y&&r.next.y!==r.y){let f=r.x+(n-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(f<=i&&f>a&&(a=f,s=r.x<r.next.x?r:r.next,f===i))return s}r=r.next}while(r!==t);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0;r=s;do{if(i>=r.x&&r.x>=l&&i!==r.x&&Zg(n<u?i:a,n,l,u,n<u?a:i,n,r.x,r.y)){let f=Math.abs(n-r.y)/(i-r.x);qs(r,e)&&(f<h||f===h&&(r.x>s.x||r.x===s.x&&O1(s,r)))&&(s=r,h=f)}r=r.next}while(r!==o);return s}function O1(e,t){return At(e.prev,e,t.prev)<0&&At(t.next,e,e.next)<0}function F1(e,t,r,i){let n=e;do n.z===0&&(n.z=dd(n.x,n.y,t,r,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==e);n.prevZ.nextZ=null,n.prevZ=null,z1(n)}function z1(e){let t,r=1;do{let i=e,n;e=null;let a=null;for(t=0;i;){t++;let s=i,o=0;for(let u=0;u<r&&(o++,s=s.nextZ,s);u++);let l=r;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(n=i,i=i.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:e=n,n.prevZ=a,a=n;i=s}a.nextZ=null,r*=2}while(t>1);return e}function dd(e,t,r,i,n){return e=(e-r)*n|0,t=(t-i)*n|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function k1(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function Zg(e,t,r,i,n,a,s,o){return(n-s)*(t-o)>=(e-s)*(a-o)&&(e-s)*(i-o)>=(r-s)*(t-o)&&(r-s)*(a-o)>=(n-s)*(i-o)}function Ys(e,t,r,i,n,a,s,o){return(e!==s||t!==o)&&Zg(e,t,r,i,n,a,s,o)}function B1(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!V1(e,t)&&(qs(e,t)&&qs(t,e)&&H1(e,t)&&(At(e.prev,e,t.prev)||At(e,t.prev,t))||Aa(e,t)&&At(e.prev,e,e.next)>0&&At(t.prev,t,t.next)>0)}function At(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function Aa(e,t){return e.x===t.x&&e.y===t.y}function Jg(e,t,r,i){let n=Zl(At(e,t,r)),a=Zl(At(e,t,i)),s=Zl(At(r,i,e)),o=Zl(At(r,i,t));return!!(n!==a&&s!==o||n===0&&Kl(e,r,t)||a===0&&Kl(e,i,t)||s===0&&Kl(r,e,i)||o===0&&Kl(r,t,i))}function Kl(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function Zl(e){return e>0?1:e<0?-1:0}function V1(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&Jg(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function qs(e,t){return At(e.prev,e,e.next)<0?At(e,t,e.next)>=0&&At(e,e.prev,t)>=0:At(e,t,e.prev)<0||At(e,e.next,t)<0}function H1(e,t){let r=e,i=!1,n=(e.x+t.x)/2,a=(e.y+t.y)/2;do r.y>a!=r.next.y>a&&r.next.y!==r.y&&n<(r.next.x-r.x)*(a-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function Qg(e,t){let r=fd(e.i,e.x,e.y),i=fd(t.i,t.x,t.y),n=e.next,a=t.prev;return e.next=t,t.prev=e,r.next=n,n.prev=r,i.next=r,r.prev=i,a.next=i,i.prev=a,i}function ev(e,t,r,i){let n=fd(e,t,r);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ks(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function fd(e,t,r){return{i:e,x:t,y:r,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G1(e,t,r,i){let n=0;for(let a=t,s=r-i;a<r;a+=i)n+=(e[s]-e[a])*(e[a+1]+e[s+1]),s=a;return n}var W1=class{static triangulate(e,t,r=2){return R1(e,t,r)}},Nn=class c0{static area(t){let r=t.length,i=0;for(let n=r-1,a=0;a<r;n=a++)i+=t[n].x*t[a].y-t[a].x*t[n].y;return i*.5}static isClockWise(t){return c0.area(t)<0}static triangulateShape(t,r){let i=[],n=[],a=[];tv(t),rv(i,t);let s=t.length;r.forEach(tv);for(let l=0;l<r.length;l++)n.push(s),s+=r[l].length,rv(i,r[l]);let o=W1.triangulate(i,n);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function tv(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rv(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var iv=class h0 extends Zr{constructor(t=new ql([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,n=[],a=[];for(let o=0,l=t.length;o<l;o++){let u=t[o];s(u)}this.setAttribute("position",new jt(n,3)),this.setAttribute("uv",new jt(a,2)),this.computeVertexNormals();function s(o){let l=[],u=r.curveSegments===void 0?12:r.curveSegments,h=r.steps===void 0?1:r.steps,f=r.depth===void 0?1:r.depth,c=r.bevelEnabled===void 0||r.bevelEnabled,p=r.bevelThickness===void 0?.2:r.bevelThickness,v=r.bevelSize===void 0?p-.1:r.bevelSize,x=r.bevelOffset===void 0?0:r.bevelOffset,g=r.bevelSegments===void 0?3:r.bevelSegments,d=r.extrudePath,m=r.UVGenerator===void 0?X1:r.UVGenerator,S,_=!1,T,R,C,y;if(d){S=d.getSpacedPoints(h),_=!0,c=!1;let re=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(h,re),R=new D,C=new D,y=new D}c||(g=0,p=0,v=0,x=0);let A=o.extractPoints(u),L=A.shape,P=A.holes;if(!Nn.isClockWise(L)){L=L.reverse();for(let re=0,Q=P.length;re<Q;re++){let ce=P[re];Nn.isClockWise(ce)&&(P[re]=ce.reverse())}}function z(re){let Q=re[0];for(let ce=1;ce<=re.length;ce++){let Se=ce%re.length,Me=re[Se],Le=Me.x-Q.x,Oe=Me.y-Q.y,Ge=Le*Le+Oe*Oe,Be=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(Q.x),Math.abs(Q.y));Ge<=10000000000000001e-36*Be*Be?(re.splice(Se,1),ce--):Q=Me}}z(L),P.forEach(z);let $=P.length,F=L;for(let re=0;re<$;re++){let Q=P[re];L=L.concat(Q)}function H(re,Q,ce){return Q||lt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Q,ce)}let J=L.length;function W(re,Q,ce){let Se,Me,Le,Oe=re.x-Q.x,Ge=re.y-Q.y,Be=ce.x-re.x,N=ce.y-re.y,mt=Oe*Oe+Ge*Ge,Qe=Oe*N-Ge*Be;if(Math.abs(Qe)>2**-52){let Ke=Math.sqrt(mt),w=Math.sqrt(Be*Be+N*N),M=Q.x-Ge/Ke,b=Q.y+Oe/Ke,Y=ce.x-N/w,ee=ce.y+Be/w,fe=((Y-M)*N-(ee-b)*Be)/(Oe*N-Ge*Be);Se=M+Oe*fe-re.x,Me=b+Ge*fe-re.y;let ye=Se*Se+Me*Me;if(ye<=2)return new _e(Se,Me);Le=Math.sqrt(ye/2)}else{let Ke=!1;Oe>2**-52?Be>2**-52&&(Ke=!0):Oe<-2220446049250313e-31?Be<-2220446049250313e-31&&(Ke=!0):Math.sign(Ge)===Math.sign(N)&&(Ke=!0),Ke?(Se=-Ge,Me=Oe,Le=Math.sqrt(mt)):(Se=Oe,Me=Ge,Le=Math.sqrt(mt/2))}return new _e(Se/Le,Me/Le)}let j=[];for(let re=0,Q=F.length,ce=Q-1,Se=re+1;re<Q;re++,ce++,Se++)ce===Q&&(ce=0),Se===Q&&(Se=0),j[re]=W(F[re],F[ce],F[Se]);let k=[],G,Z=j.concat();for(let re=0,Q=$;re<Q;re++){let ce=P[re];G=[];for(let Se=0,Me=ce.length,Le=Me-1,Oe=Se+1;Se<Me;Se++,Le++,Oe++)Le===Me&&(Le=0),Oe===Me&&(Oe=0),G[Se]=W(ce[Se],ce[Le],ce[Oe]);k.push(G),Z=Z.concat(G)}let we;if(g===0)we=Nn.triangulateShape(F,P);else{let re=[],Q=[];for(let ce=0;ce<g;ce++){let Se=ce/g,Me=p*Math.cos(Se*Math.PI/2),Le=v*Math.sin(Se*Math.PI/2)+x;for(let Oe=0,Ge=F.length;Oe<Ge;Oe++){let Be=H(F[Oe],j[Oe],Le);oe(Be.x,Be.y,-Me),Se===0&&re.push(Be)}for(let Oe=0,Ge=$;Oe<Ge;Oe++){let Be=P[Oe];G=k[Oe];let N=[];for(let mt=0,Qe=Be.length;mt<Qe;mt++){let Ke=H(Be[mt],G[mt],Le);oe(Ke.x,Ke.y,-Me),Se===0&&N.push(Ke)}Se===0&&Q.push(N)}}we=Nn.triangulateShape(re,Q)}let Ae=we.length,$e=v+x;for(let re=0;re<J;re++){let Q=c?H(L[re],Z[re],$e):L[re];_?(C.copy(T.normals[0]).multiplyScalar(Q.x),R.copy(T.binormals[0]).multiplyScalar(Q.y),y.copy(S[0]).add(C).add(R),oe(y.x,y.y,y.z)):oe(Q.x,Q.y,0)}for(let re=1;re<=h;re++)for(let Q=0;Q<J;Q++){let ce=c?H(L[Q],Z[Q],$e):L[Q];_?(C.copy(T.normals[re]).multiplyScalar(ce.x),R.copy(T.binormals[re]).multiplyScalar(ce.y),y.copy(S[re]).add(C).add(R),oe(y.x,y.y,y.z)):oe(ce.x,ce.y,f/h*re)}for(let re=g-1;re>=0;re--){let Q=re/g,ce=p*Math.cos(Q*Math.PI/2),Se=v*Math.sin(Q*Math.PI/2)+x;for(let Me=0,Le=F.length;Me<Le;Me++){let Oe=H(F[Me],j[Me],Se);oe(Oe.x,Oe.y,f+ce)}for(let Me=0,Le=P.length;Me<Le;Me++){let Oe=P[Me];G=k[Me];for(let Ge=0,Be=Oe.length;Ge<Be;Ge++){let N=H(Oe[Ge],G[Ge],Se);_?oe(N.x,N.y+S[h-1].y,S[h-1].x+ce):oe(N.x,N.y,f+ce)}}}He(),K();function He(){let re=n.length/3;if(c){let Q=0,ce=J*Q;for(let Se=0;Se<Ae;Se++){let Me=we[Se];Ie(Me[2]+ce,Me[1]+ce,Me[0]+ce)}Q=h+g*2,ce=J*Q;for(let Se=0;Se<Ae;Se++){let Me=we[Se];Ie(Me[0]+ce,Me[1]+ce,Me[2]+ce)}}else{for(let Q=0;Q<Ae;Q++){let ce=we[Q];Ie(ce[2],ce[1],ce[0])}for(let Q=0;Q<Ae;Q++){let ce=we[Q];Ie(ce[0]+J*h,ce[1]+J*h,ce[2]+J*h)}}i.addGroup(re,n.length/3-re,0)}function K(){let re=n.length/3,Q=0;ne(F,Q),Q+=F.length;for(let ce=0,Se=P.length;ce<Se;ce++){let Me=P[ce];ne(Me,Q),Q+=Me.length}i.addGroup(re,n.length/3-re,1)}function ne(re,Q){let ce=re.length;for(;--ce>=0;){let Se=ce,Me=ce-1;Me<0&&(Me=re.length-1);for(let Le=0,Oe=h+g*2;Le<Oe;Le++){let Ge=J*Le,Be=J*(Le+1);ke(Q+Se+Ge,Q+Me+Ge,Q+Me+Be,Q+Se+Be)}}}function oe(re,Q,ce){l.push(re),l.push(Q),l.push(ce)}function Ie(re,Q,ce){me(re),me(Q),me(ce);let Se=n.length/3,Me=m.generateTopUV(i,n,Se-3,Se-2,Se-1);Ye(Me[0]),Ye(Me[1]),Ye(Me[2])}function ke(re,Q,ce,Se){me(re),me(Q),me(Se),me(Q),me(ce),me(Se);let Me=n.length/3,Le=m.generateSideWallUV(i,n,Me-6,Me-3,Me-2,Me-1);Ye(Le[0]),Ye(Le[1]),Ye(Le[3]),Ye(Le[1]),Ye(Le[2]),Ye(Le[3])}function me(re){n.push(l[re*3+0]),n.push(l[re*3+1]),n.push(l[re*3+2])}function Ye(re){a.push(re.x),a.push(re.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return j1(r,i,t)}static fromJSON(t,r){let i=[];for(let a=0,s=t.shapes.length;a<s;a++){let o=r[t.shapes[a]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new cd[n.type]().fromJSON(n)),new h0(i,t.options)}},X1={generateTopUV:function(e,t,r,i,n){let a=t[r*3],s=t[r*3+1],o=t[i*3],l=t[i*3+1],u=t[n*3],h=t[n*3+1];return[new _e(a,s),new _e(o,l),new _e(u,h)]},generateSideWallUV:function(e,t,r,i,n,a){let s=t[r*3],o=t[r*3+1],l=t[r*3+2],u=t[i*3],h=t[i*3+1],f=t[i*3+2],c=t[n*3],p=t[n*3+1],v=t[n*3+2],x=t[a*3],g=t[a*3+1],d=t[a*3+2];return Math.abs(o-h)<Math.abs(s-u)?[new _e(s,1-l),new _e(u,1-f),new _e(c,1-v),new _e(x,1-d)]:[new _e(o,1-l),new _e(h,1-f),new _e(p,1-v),new _e(g,1-d)]}};function j1(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,n=e.length;i<n;i++){let a=e[i];r.shapes.push(a.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var pd=class d0 extends Zr{constructor(t=1,r=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:n};let a=t/2,s=r/2,o=Math.floor(i),l=Math.floor(n),u=o+1,h=l+1,f=t/o,c=r/l,p=[],v=[],x=[],g=[];for(let d=0;d<h;d++){let m=d*c-s;for(let S=0;S<u;S++){let _=S*f-a;v.push(_,-m,0),x.push(0,0,1),g.push(S/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<o;m++){let S=m+u*d,_=m+u*(d+1),T=m+1+u*(d+1),R=m+1+u*d;p.push(S,_,R),p.push(_,T,R)}this.setIndex(p),this.setAttribute("position",new jt(v,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new d0(t.width,t.height,t.widthSegments,t.heightSegments)}},$1=class f0 extends Zr{constructor(t=new ql([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),r=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:r};let i=[],n=[],a=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)u(t);else for(let h=0;h<t.length;h++)u(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new jt(n,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(s,2));function u(h){let f=n.length/3,c=h.extractPoints(r),p=c.shape,v=c.holes;Nn.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=v.length;g<d;g++){let m=v[g];Nn.isClockWise(m)===!0&&(v[g]=m.reverse())}let x=Nn.triangulateShape(p,v);for(let g=0,d=v.length;g<d;g++){let m=v[g];p=p.concat(m)}for(let g=0,d=p.length;g<d;g++){let m=p[g];n.push(m.x,m.y,0),a.push(0,0,1),s.push(m.x,m.y)}for(let g=0,d=x.length;g<d;g++){let m=x[g],S=m[0]+f,_=m[1]+f,T=m[2]+f;i.push(S,_,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes;return Y1(r,t)}static fromJSON(t,r){let i=[];for(let n=0,a=t.shapes.length;n<a;n++){let s=r[t.shapes[n]];i.push(s)}return new f0(i,t.curveSegments)}};function Y1(e,t){if(t.shapes=[],Array.isArray(e))for(let r=0,i=e.length;r<i;r++){let n=e[r];t.shapes.push(n.uuid)}else t.shapes.push(e.uuid);return t}var nv=class p0 extends Zr{constructor(t=1,r=.4,i=12,n=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:i,tubularSegments:n,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],u=[],h=[],f=[],c=new D,p=new D,v=new D;for(let x=0;x<=i;x++){let g=s+x/i*o;for(let d=0;d<=n;d++){let m=d/n*a;p.x=(t+r*Math.cos(g))*Math.cos(m),p.y=(t+r*Math.cos(g))*Math.sin(m),p.z=r*Math.sin(g),u.push(p.x,p.y,p.z),c.x=t*Math.cos(m),c.y=t*Math.sin(m),v.subVectors(p,c).normalize(),h.push(v.x,v.y,v.z),f.push(d/n),f.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let d=(n+1)*x+g-1,m=(n+1)*(x-1)+g-1,S=(n+1)*(x-1)+g,_=(n+1)*x+g;l.push(d,m,_),l.push(m,S,_)}this.setIndex(l),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new p0(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ra(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let n=e[r][i];if(av(n))n.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=n.clone();else if(Array.isArray(n))if(av(n[0])){let a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();t[r][i]=a}else t[r][i]=n.slice();else t[r][i]=n}}return t}function or(e){let t={};for(let r=0;r<e.length;r++){let i=Ra(e[r]);for(let n in i)t[n]=i[n]}return t}function av(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function q1(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function sv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:at.workingColorSpace}var K1={clone:Ra,merge:or},Z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=q1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let n=this.uniforms[i].value;n&&n.isTexture?t.uniforms[i]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[i]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[i]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[i]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[i]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[i]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[i]={type:"m4",value:n.toArray()}:t.uniforms[i]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let i=e.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=t[i.value]||null;break;case"c":this.uniforms[r].value=new Ze().setHex(i.value);break;case"v2":this.uniforms[r].value=new _e().fromArray(i.value);break;case"v3":this.uniforms[r].value=new D().fromArray(i.value);break;case"v4":this.uniforms[r].value=new Pt().fromArray(i.value);break;case"m3":this.uniforms[r].value=new je().fromArray(i.value);break;case"m4":this.uniforms[r].value=new wt().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Q1=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ov=class extends Gs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jl=class extends ov{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},eS=class extends Gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tS=class extends Gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rS=class extends Ir{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},md=new wt,lv=new D,uv=new D,iS=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rd,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lv.setFromMatrixPosition(e.matrixWorld),t.position.copy(lv),uv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,i){md.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(md,e.coordinateSystem,e.reversedDepth);let n=this._frameExtents,a=i?i.z/n.x:1,s=i?i.w/n.y:1,o=i?i.x/n.x:0,l=i?i.y/n.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(md)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ql=new D,eu=new ni,oi=new D,cv=class extends Ir{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ha,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ql,eu,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,eu,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Ql,eu,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,eu,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},un=new D,hv=new _e,dv=new _e,Fr=class extends cv{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ph*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ph*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(un.x,un.y).multiplyScalar(-e/un.z),un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(un.x,un.y).multiplyScalar(-e/un.z)}getViewSize(e,t){return this.getViewBounds(e,hv,dv),t.subVectors(dv,hv)}setViewOffset(e,t,r,i,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bh*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,n=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*i/o,t-=a.offsetY*r/l,i*=a.width/o,r*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gd=class extends cv{constructor(e=-1,t=1,r=1,i=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,n=r-e,a=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=u*this.view.offsetY,o=s-u*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nS=class extends iS{constructor(){super(new gd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fv=class extends rS{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ir.DEFAULT_UP),this.updateMatrix(),this.target=new Ir,this.shadow=new nS}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ca=-90,ba=1,aS=class extends Ir{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fr(Ca,ba,e,t);i.layers=this.layers,this.add(i);let n=new Fr(Ca,ba,e,t);n.layers=this.layers,this.add(n);let a=new Fr(Ca,ba,e,t);a.layers=this.layers,this.add(a);let s=new Fr(Ca,ba,e,t);s.layers=this.layers,this.add(s);let o=new Fr(Ca,ba,e,t);o.layers=this.layers,this.add(o);let l=new Fr(Ca,ba,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===2e3)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let x=!1;x=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(r,0,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,1,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,2,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,4,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),r.texture.generateMipmaps=v,e.setRenderTarget(r,5,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,c),e.xr.enabled=p,r.texture.needsPMREMUpdate=!0}},sS=class extends Fr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},oS="\\[\\]\\.:\\/",lS="[^"+oS.replace("\\.","")+"]";"(WCOD+)?".replace("WCOD",lS);var pv=new wt,uS=class{constructor(e,t,r=0,i=1/0){this.ray=new Ug(e,t),this.near=r,this.far=i,this.camera=null,this.layers=new Fh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pv),this}intersectObject(e,t=!0,r=[]){return vd(e,this,r,t),r.sort(mv),r}intersectObjects(e,t=!0,r=[]){for(let i=0,n=e.length;i<n;i++)vd(e[i],this,r,t);return r.sort(mv),r}};function mv(e,t){return e.distance-t.distance}function vd(e,t,r,i){let n=!0;if(e.layers.test(t.layers)&&e.raycast(t,r)===!1&&(n=!1),n===!0&&i===!0){let a=e.children;for(let s=0,o=a.length;s<o;s++)vd(a[s],t,r,!0)}}Fa=class{constructor(t,r,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,r,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,r=0){for(let i=0;i<4;i++)this.elements[i]=t[i+r];return this}set(t,r,i,n){let a=this.elements;return a[0]=t,a[2]=r,a[1]=i,a[3]=n,this}},Fa.prototype.isMatrix2=!0;function gv(e,t,r,i){let n=cS(i);switch(r){case tx:return e*t;case ix:return e*t/n.components*n.byteLength;case fg:return e*t/n.components*n.byteLength;case Cl:return e*t*2/n.components*n.byteLength;case pg:return e*t*2/n.components*n.byteLength;case rx:return e*t*3/n.components*n.byteLength;case Is:return e*t*4/n.components*n.byteLength;case mg:return e*t*4/n.components*n.byteLength;case nx:case ax:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sx:case ox:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ux:case hx:return Math.max(e,16)*Math.max(t,8)/4;case lx:case cx:return Math.max(e,8)*Math.max(t,8)/2;case dx:case fx:case mx:case gx:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case px:case vx:case _x:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yx:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xx:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Sx:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Mx:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ex:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Tx:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wx:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ax:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Rx:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Cx:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case bx:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Px:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Lx:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Nx:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Dx:case Ix:case Ux:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ox:case Fx:return Math.ceil(e/4)*Math.ceil(t/4)*8;case zx:case kx:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${r} format.`)}function cS(e){switch(e){case tn:case Ky:return{byteLength:1,components:1};case lg:case Zy:case rn:return{byteLength:2,components:1};case ug:case cg:return{byteLength:2,components:4};case Tn:case Jy:case Rl:return{byteLength:4,components:1};case Qy:case ex:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}})),typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function vv(){let e=null,t=!1,r=null,i=null;function n(a,s){i=e.requestAnimationFrame(n),r(a,s)}return{start:function(){t!==!0&&r!==null&&e!==null&&(i=e.requestAnimationFrame(n),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){r=a},setContext:function(a){e=a}}}function hS(e){let t=new WeakMap;function r(o,l){let u=o.array,h=o.usage,f=u.byteLength,c=e.createBuffer();e.bindBuffer(l,c),e.bufferData(l,u,h),o.onUploadCallback();let p;if(u instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=e.HALF_FLOAT;else if(u instanceof Uint16Array)p=o.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=e.SHORT;else if(u instanceof Uint32Array)p=e.UNSIGNED_INT;else if(u instanceof Int32Array)p=e.INT;else if(u instanceof Int8Array)p=e.BYTE;else if(u instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,u){let h=l.array,f=l.updateRanges;if(e.bindBuffer(u,o),f.length===0)e.bufferSubData(u,0,h);else{f.sort((p,v)=>p.start-v.start);let c=0;for(let p=1;p<f.length;p++){let v=f[c],x=f[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++c,f[c]=x)}f.length=c+1;for(let p=0,v=f.length;p<v;p++){let x=f[p];e.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=t.get(o);if(u===void 0)t.set(o,r(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:n,remove:a,update:s}}var qe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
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
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},xe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},li={basic:{uniforms:or([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:or([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:or([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:or([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:or([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:or([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:or([xe.points,xe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:or([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:or([xe.common,xe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:or([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:or([xe.sprite,xe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:or([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:or([xe.lights,xe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};li.physical={uniforms:or([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var tu={r:0,b:0,g:0},dS=new wt,_v=new je;_v.set(-1,0,0,0,1,0,0,0,1);function fS(e,t,r,i,n,a){let s=new Ze(0),o=n===!0?0:1,l,u,h=null,f=0,c=null;function p(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){let _=m.backgroundBlurriness>0;S=t.get(S,_)}return S}function v(m){let S=!1,_=p(m);_===null?g(s,o):_&&_.isColor&&(g(_,1),S=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?r.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,a),(e.autoClear||S)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(m,S){let _=p(S);_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new $t(new nd(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Ra(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dS.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(_v),u.material.toneMapped=at.getTransfer(_.colorSpace)!==Pl,(h!==_||f!==_.version||c!==e.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,c=e.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $t(new pd(2,2),new si({name:"BackgroundMaterial",uniforms:Ra(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==Pl,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||c!==e.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,c=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,S){m.getRGB(tu,sv(e)),r.buffers.color.setClear(tu.r,tu.g,tu.b,S,a)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(m,S=1){s.set(m),o=S,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(s,o)},render:v,addToRenderList:x,dispose:d}}function pS(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},n=c(null),a=n,s=!1;function o(P,z,$,F,H){let J=!1,W=f(P,F,$,z);a!==W&&(a=W,u(a.object)),J=p(P,F,$,H),J&&v(P,F,$,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,_(P,z,$,F),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function u(P){return e.bindVertexArray(P)}function h(P){return e.deleteVertexArray(P)}function f(P,z,$,F){let H=F.wireframe===!0,J=i[z.id];J===void 0&&(J={},i[z.id]=J);let W=P.isInstancedMesh===!0?P.id:0,j=J[W];j===void 0&&(j={},J[W]=j);let k=j[$.id];k===void 0&&(k={},j[$.id]=k);let G=k[H];return G===void 0&&(G=c(l()),k[H]=G),G}function c(P){let z=[],$=[],F=[];for(let H=0;H<r;H++)z[H]=0,$[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:F,object:P,attributes:{},index:null}}function p(P,z,$,F){let H=a.attributes,J=z.attributes,W=0,j=$.getAttributes();for(let k in j)if(j[k].location>=0){let G=H[k],Z=J[k];if(Z===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),G===void 0||G.attribute!==Z||Z&&G.data!==Z.data)return!0;W++}return a.attributesNum!==W||a.index!==F}function v(P,z,$,F){let H={},J=z.attributes,W=0,j=$.getAttributes();for(let k in j)if(j[k].location>=0){let G=J[k];G===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(G=P.instanceColor));let Z={};Z.attribute=G,G&&G.data&&(Z.data=G.data),H[k]=Z,W++}a.attributes=H,a.attributesNum=W,a.index=F}function x(){let P=a.newAttributes;for(let z=0,$=P.length;z<$;z++)P[z]=0}function g(P){d(P,0)}function d(P,z){let $=a.newAttributes,F=a.enabledAttributes,H=a.attributeDivisors;$[P]=1,F[P]===0&&(e.enableVertexAttribArray(P),F[P]=1),H[P]!==z&&(e.vertexAttribDivisor(P,z),H[P]=z)}function m(){let P=a.newAttributes,z=a.enabledAttributes;for(let $=0,F=z.length;$<F;$++)z[$]!==P[$]&&(e.disableVertexAttribArray($),z[$]=0)}function S(P,z,$,F,H,J,W){W===!0?e.vertexAttribIPointer(P,z,$,H,J):e.vertexAttribPointer(P,z,$,F,H,J)}function _(P,z,$,F){x();let H=F.attributes,J=$.getAttributes(),W=z.defaultAttributeValues;for(let j in J){let k=J[j];if(k.location>=0){let G=H[j];if(G===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let Z=G.normalized,we=G.itemSize,Ae=t.get(G);if(Ae===void 0)continue;let $e=Ae.buffer,He=Ae.type,K=Ae.bytesPerElement,ne=He===e.INT||He===e.UNSIGNED_INT||G.gpuType===1013;if(G.isInterleavedBufferAttribute){let oe=G.data,Ie=oe.stride,ke=G.offset;if(oe.isInstancedInterleavedBuffer){for(let me=0;me<k.locationSize;me++)d(k.location+me,oe.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let me=0;me<k.locationSize;me++)g(k.location+me);e.bindBuffer(e.ARRAY_BUFFER,$e);for(let me=0;me<k.locationSize;me++)S(k.location+me,we/k.locationSize,He,Z,Ie*K,(ke+we/k.locationSize*me)*K,ne)}else{if(G.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)d(k.location+oe,G.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let oe=0;oe<k.locationSize;oe++)g(k.location+oe);e.bindBuffer(e.ARRAY_BUFFER,$e);for(let oe=0;oe<k.locationSize;oe++)S(k.location+oe,we/k.locationSize,He,Z,we*K,we/k.locationSize*oe*K,ne)}}else if(W!==void 0){let Z=W[j];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(k.location,Z);break;case 3:e.vertexAttrib3fv(k.location,Z);break;case 4:e.vertexAttrib4fv(k.location,Z);break;default:e.vertexAttrib1fv(k.location,Z)}}}}m()}function T(){A();for(let P in i){let z=i[P];for(let $ in z){let F=z[$];for(let H in F){let J=F[H];for(let W in J)h(J[W].object),delete J[W];delete F[H]}}delete i[P]}}function R(P){if(i[P.id]===void 0)return;let z=i[P.id];for(let $ in z){let F=z[$];for(let H in F){let J=F[H];for(let W in J)h(J[W].object),delete J[W];delete F[H]}}delete i[P.id]}function C(P){for(let z in i){let $=i[z];for(let F in $){let H=$[F];if(H[P.id]===void 0)continue;let J=H[P.id];for(let W in J)h(J[W].object),delete J[W];delete H[P.id]}}}function y(P){for(let z in i){let $=i[z],F=P.isInstancedMesh===!0?P.id:0,H=$[F];if(H!==void 0){for(let J in H){let W=H[J];for(let j in W)h(W[j].object),delete W[j];delete H[J]}delete $[F],Object.keys($).length===0&&delete i[z]}}}function A(){L(),s=!0,a!==n&&(a=n,u(a.object))}function L(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:y,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:m}}function mS(e,t,r){let i;function n(l){i=l}function a(l,u){e.drawArrays(i,l,u),r.update(u,i,1)}function s(l,u,h){h!==0&&(e.drawArraysInstanced(i,l,u,h),r.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let c=0;c<h;c++)f+=u[c];r.update(f,i,1)}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function gS(e,t,r,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(C){return C===1023||i.convert(C)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function o(C){let y=C===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==1009&&C!==1015&&!y&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=r.precision===void 0?"highp":r.precision,h=l(u);h!==u&&(Xe("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let f=r.logarithmicDepthBuffer===!0,c=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control");r.reversedDepthBuffer===!0&&c===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:c,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:R}}function vS(e){let t=this,r=null,i=0,n=!1,a=!1,s=new ln,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let p=f.length!==0||c||i!==0||n;return n=c,i=f.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,c){r=h(f,c,0)},this.setState=function(f,c,p){let v=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,d=e.get(f);if(!n||v===null||v.length===0||a&&!g)a?h(null):u();else{let m=a?0:i,S=m*4,_=d.clippingState||null;l.value=_,_=h(v,c,S,p);for(let T=0;T!==S;++T)_[T]=r[T];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,c,p,v){let x=f===null?0:f.length,g=null;if(x!==0){if(g=l.value,v!==!0||g===null){let d=p+x*4,m=c.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,_=p;S!==x;++S,_+=4)s.copy(f[S]).applyMatrix4(m,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Pa=4,_S=6,yS=20,xS=256,Zs=new gd,yv=new Ze,_d=null,yd=0,xd=0,Sd=!1,SS=new D,Dn=new D,Md=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,i=100,n={}){let{size:a=256,position:s=SS}=n;_d=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,r,i,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(_d,yd,xd),this._renderer.xr.enabled=Sd,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_d=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:fr,minFilter:fr,generateMipmaps:!1,type:rn,format:Is,colorSpace:Rh,depthBuffer:!1},i=xv(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xv(e,t,r);let{_lodMax:n}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=MS(n)),this._blurMaterial=TS(n,e,t),this._ggxMaterial=ES(n,e,t)}return i}_compileMaterial(e){let t=new $t(new Zr,e);this._renderer.compile(t,Zs)}_sceneToCubeUV(e,t,r,i,n){let a=new Fr(90,1,t,r),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,h=l.toneMapping;l.getClearColor(yv),l.toneMapping=0,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $t(new nd,new ed({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));let f=this._backgroundBox,c=f.material,p=!1,v=e.background;v?v.isColor&&(c.color.copy(v),e.background=null,p=!0):(c.color.copy(yv),p=!0);for(let x=0;x<6;x++){let g=x%3;g===0?(a.up.set(0,s[x],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[x],n.y,n.z)):g===1?(a.up.set(0,0,s[x]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[x],n.z)):(a.up.set(0,s[x],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[x]));let d=this._cubeSize;La(i,g*d,x>2?d:0,d,d),l.setRenderTarget(i),p&&l.render(f,a),l.render(e,a)}l.toneMapping=h,l.autoClear=u,e.background=v}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sv());let n=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=n;let s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;La(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(a,Zs)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let n=1;n<i;n++)this._applyGGXFilter(e,n-1,n);t.autoClear=r}_applyGGXFilter(e,t,r){let i=this._renderer,n=this._pingPongRenderTarget,a=this._ggxMaterial,s=this._lodMeshes[r];s.material=a;let o=a.uniforms,l=r/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u)*(l*1.25),{_lodMax:f}=this,c=this._sizeLods[r],p=3*c*(r>f-Pa?r-f+Pa:0),v=4*(this._cubeSize-c);o.envMap.value=e.texture,o.roughness.value=h,o.mipInt.value=f-t,La(n,p,v,3*c,2*c),i.setRenderTarget(n),i.render(s,Zs),o.envMap.value=n.texture,o.roughness.value=0,o.mipInt.value=f-r,La(e,p,v,3*c,2*c),i.setRenderTarget(e),i.render(s,Zs)}_blur(e,t,r,i){let n=this._pingPongRenderTarget,a=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(e,n,t,r,a),this._blurPass(n,e,r,r,a)}_blurPass(e,t,r,i,n){let a=this._renderer,s=this._blurMaterial,o=this._lodMeshes[i];o.material=s;let l=s.uniforms;l.envMap.value=e.texture,l.sigma.value=n,l.mipInt.value=this._lodMax-r;let u=this._sizeLods[i];La(t,3*u*(i>this._lodMax-Pa?i-this._lodMax+Pa:0),4*(this._cubeSize-u),3*u,2*u),a.setRenderTarget(t),a.render(o,Zs)}};function MS(e){let t=[],r=[],i=e,n=e-Pa+1+_S;for(let a=0;a<n;a++){let s=2**i;t.push(s);let o=1/(s-2),l=-o,u=1+o,h=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),c=new Float32Array(108);for(let v=0;v<6;v++){let x=v%3*2/3-1,g=v>2?0:-1,d=[x,g,0,x+2/3,g,0,x+2/3,g+1,0,x,g,0,x+2/3,g+1,0,x,g+1,0];f.set(d,18*v);for(let m=0;m<6;m++){let S=h[m*2]*2-1,_=h[m*2+1]*2-1;v===0?Dn.set(1,_,S):v===1?Dn.set(-S,1,-_):v===2?Dn.set(-S,_,1):v===3?Dn.set(-1,_,-S):v===4?Dn.set(-S,-1,_):Dn.set(S,_,-1),Dn.toArray(c,(v*6+m)*3)}}let p=new Zr;p.setAttribute("position",new Ur(f,3)),p.setAttribute("outputDirection",new Ur(c,3)),r.push(new $t(p,null)),i>Pa&&i--}return{lodMeshes:r,sizeLods:t}}function xv(e,t,r){let i=new $r(e,t,r);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function La(e,t,r,i,n){e.viewport.set(t,r,i,n),e.scissor.set(t,r,i,n)}function ES(e,t,r){return new si({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:xS,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ru(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function TS(e,t,r){return new si({name:"SphericalGaussianBlur",defines:{SAMPLES:yS,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ru(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sv(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Mv(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ru(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ev=class extends $r{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Bg(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nd(5,5,5),n=new si({name:"CubemapFromEquirect",uniforms:Ra(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});n.uniforms.tEquirect.value=t;let a=new $t(i,n),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=fr),new aS(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,i);e.setRenderTarget(n)}};function wS(e){let t=new WeakMap,r=new WeakMap,i=null;function n(c,p=!1){return c==null?null:p?s(c):a(c)}function a(c){if(c&&c.isTexture){let p=c.mapping;if(p===303||p===304){if(t.has(c)){let v=t.get(c).texture;return o(v,c.mapping)}{let v=c.image;if(v&&v.height>0){let x=new Ev(v.height);return x.fromEquirectangularTexture(e,c),t.set(c,x),c.addEventListener("dispose",u),o(x.texture,c.mapping)}return null}}}return c}function s(c){if(c&&c.isTexture){let p=c.mapping,v=p===303||p===304,x=p===301||p===302;if(v||x){let g=r.get(c),d=g===void 0?0:g.texture.pmremVersion;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return i===null&&(i=new Md(e)),g=v?i.fromEquirectangular(c,g):i.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,r.set(c,g),g.texture;if(g!==void 0)return g.texture;{let m=c.image;return v&&m&&m.height>0||x&&m&&l(m)?(i===null&&(i=new Md(e)),g=v?i.fromEquirectangular(c):i.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,r.set(c,g),c.addEventListener("dispose",h),g.texture):null}}}return c}function o(c,p){return p===303?c.mapping=301:p===304&&(c.mapping=302),c}function l(c){let p=0;for(let v=0;v<6;v++)c[v]!==void 0&&p++;return p===6}function u(c){let p=c.target;p.removeEventListener("dispose",u);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(c){let p=c.target;p.removeEventListener("dispose",h);let v=r.get(p);v!==void 0&&(r.delete(p),v.dispose())}function f(){t=new WeakMap,r=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function AS(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let n=e.getExtension(i);return t[i]=n,n}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let n=r(i);return n===null&&da("WebGLRenderer: "+i+" extension not supported."),n}}}function RS(e,t,r,i){let n={},a=new WeakMap;function s(f){let c=f.target;c.index!==null&&t.remove(c.index);for(let v in c.attributes)t.remove(c.attributes[v]);c.removeEventListener("dispose",s),delete n[c.id];let p=a.get(c);p&&(t.remove(p),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,r.memory.geometries--}function o(f,c){return n[c.id]===!0||(c.addEventListener("dispose",s),n[c.id]=!0,r.memory.geometries++),c}function l(f){let c=f.attributes;for(let p in c)t.update(c[p],e.ARRAY_BUFFER)}function u(f){let c=[],p=f.index,v=f.attributes.position,x=0;if(v===void 0)return;if(p!==null){let m=p.array;x=p.version;for(let S=0,_=m.length;S<_;S+=3){let T=m[S+0],R=m[S+1],C=m[S+2];c.push(T,R,R,C,C,T)}}else{let m=v.array;x=v.version;for(let S=0,_=m.length/3-1;S<_;S+=3){let T=S+0,R=S+1,C=S+2;c.push(T,R,R,C,C,T)}}let g=new(v.count>=65535?Ig:Dg)(c,1);g.version=x;let d=a.get(f);d&&t.remove(d),a.set(f,g)}function h(f){let c=a.get(f);if(c){let p=f.index;p!==null&&c.version<p.version&&u(f)}else u(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function CS(e,t,r){let i;function n(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,c){e.drawElements(i,c,a,f*s),r.update(c,i,1)}function u(f,c,p){p!==0&&(e.drawElementsInstanced(i,c,a,f*s,p),r.update(c,i,p))}function h(f,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,a,f,0,p);let v=0;for(let x=0;x<p;x++)v+=c[x];r.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function bS(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=a/3*o;break;case e.LINES:r.lines+=a/2*o;break;case e.LINE_STRIP:r.lines+=o*(a-1);break;case e.LINE_LOOP:r.lines+=o*a;break;case e.POINTS:r.points+=o*a;break;default:lt("WebGLInfo: Unknown draw mode:",s)}}function n(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:n,update:i}}function PS(e,t,r){let i=new WeakMap,n=new Pt;function a(s,o,l){let u=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h===void 0?0:h.length,c=i.get(o);if(c===void 0||c.count!==f){let A=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",A)};c!==void 0&&c.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],S=0;p===!0&&(S=1),v===!0&&(S=2),x===!0&&(S=3);let _=o.attributes.position.count*S,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*T*4*f),C=new Mg(R,_,T,f);C.type=Rl,C.needsUpdate=!0;let y=S*4;for(let L=0;L<f;L++){let P=g[L],z=d[L],$=m[L],F=_*T*4*L;for(let H=0;H<P.count;H++){let J=H*y;p===!0&&(n.fromBufferAttribute(P,H),R[F+J+0]=n.x,R[F+J+1]=n.y,R[F+J+2]=n.z,R[F+J+3]=0),v===!0&&(n.fromBufferAttribute(z,H),R[F+J+4]=n.x,R[F+J+5]=n.y,R[F+J+6]=n.z,R[F+J+7]=0),x===!0&&(n.fromBufferAttribute($,H),R[F+J+8]=n.x,R[F+J+9]=n.y,R[F+J+10]=n.z,R[F+J+11]=$.itemSize===4?n.w:1)}}c={count:f,texture:C,size:new _e(_,T)},i.set(o,c),o.addEventListener("dispose",A)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let p=0;for(let x=0;x<u.length;x++)p+=u[x];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",c.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:a}}function LS(e,t,r,i,n){let a=new WeakMap;function s(u){let h=n.render.frame,f=u.geometry,c=t.get(u,f);if(a.get(c)!==h&&(t.update(c),a.set(c,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),a.get(u)!==h&&(r.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&r.update(u.instanceColor,e.ARRAY_BUFFER),a.set(u,h))),u.isSkinnedMesh){let p=u.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return c}function o(){a=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),r.remove(h.instanceMatrix),h.instanceColor!==null&&r.remove(h.instanceColor)}return{update:s,dispose:o}}var NS={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function DS(e,t,r,i,n,a){let s=new $r(t,r,{type:e,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=new Zr;u.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new jt([0,2,0,0,2,0],2));let h=new Q1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new $t(u,h),c=new gd(-1,1,1,-1,0,1),p=null,v=null,x=!1,g,d=null,m=[],S=!1;this.setSize=function(_,T){s.setSize(_,T),o!==null&&o.setSize(_,T),l!==null&&l.setSize(_,T);for(let R=0;R<m.length;R++){let C=m[R];C.setSize&&C.setSize(_,T)}},this.setEffects=function(_){m=_,S=m.length>0&&m[0].isRenderPass===!0;let T=s.width,R=s.height;m.length>0&&o===null&&(o=new $r(T,R,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new $r(T,R,{type:rn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<m.length;C++){let y=m[C];y.setSize&&y.setSize(T,R)}},this.begin=function(_,T){if(x||_.toneMapping===0&&m.length===0)return!1;if(d=T,T!==null){let R=T.width,C=T.height;(s.width!==R||s.height!==C)&&this.setSize(R,C)}return S===!1&&_.setRenderTarget(s),g=_.toneMapping,_.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(_,T){_.toneMapping=g,x=!0;let R=s,C=o;for(let y=0;y<m.length;y++){let A=m[y];A.enabled!==!1&&(A.render(_,C,R,T),A.needsSwap!==!1&&(R=C,C=C===o?l:o))}if(p!==_.outputColorSpace||v!==_.toneMapping){p=_.outputColorSpace,v=_.toneMapping,h.defines={},at.getTransfer(p)==="srgb"&&(h.defines.SRGB_TRANSFER="");let y=NS[v];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,_.setRenderTarget(d),_.render(f,c),d=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Tv=new Dr,Ed=new Ws(1,1),wv=new Mg,Av=new Jx,Rv=new Bg,Cv=[],bv=[],Pv=new Float32Array(16),Lv=new Float32Array(9),Nv=new Float32Array(4);function Na(e,t,r){let i=e[0];if(i<=0||i>0)return e;let n=t*r,a=Cv[n];if(a===void 0&&(a=new Float32Array(n),Cv[n]=a),t!==0){i.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(a,o)}return a}function Ft(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function zt(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function iu(e,t){let r=bv[t];r===void 0&&(r=new Int32Array(t),bv[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function IS(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function US(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ft(r,t))return;e.uniform2fv(this.addr,t),zt(r,t)}}function OS(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(Ft(r,t))return;e.uniform3fv(this.addr,t),zt(r,t)}}function FS(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ft(r,t))return;e.uniform4fv(this.addr,t),zt(r,t)}}function zS(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Ft(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),zt(r,t)}else{if(Ft(r,i))return;Nv.set(i),e.uniformMatrix2fv(this.addr,!1,Nv),zt(r,i)}}function kS(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Ft(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),zt(r,t)}else{if(Ft(r,i))return;Lv.set(i),e.uniformMatrix3fv(this.addr,!1,Lv),zt(r,i)}}function BS(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Ft(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),zt(r,t)}else{if(Ft(r,i))return;Pv.set(i),e.uniformMatrix4fv(this.addr,!1,Pv),zt(r,i)}}function VS(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function HS(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ft(r,t))return;e.uniform2iv(this.addr,t),zt(r,t)}}function GS(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Ft(r,t))return;e.uniform3iv(this.addr,t),zt(r,t)}}function WS(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ft(r,t))return;e.uniform4iv(this.addr,t),zt(r,t)}}function XS(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function jS(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Ft(r,t))return;e.uniform2uiv(this.addr,t),zt(r,t)}}function $S(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Ft(r,t))return;e.uniform3uiv(this.addr,t),zt(r,t)}}function YS(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Ft(r,t))return;e.uniform4uiv(this.addr,t),zt(r,t)}}function qS(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?(Ed.compareFunction=r.isReversedDepthBuffer()?518:515,a=Ed):a=Tv,r.setTexture2D(t||a,n)}function KS(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture3D(t||Av,n)}function ZS(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTextureCube(t||Rv,n)}function JS(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture2DArray(t||wv,n)}function QS(e){switch(e){case 5126:return IS;case 35664:return US;case 35665:return OS;case 35666:return FS;case 35674:return zS;case 35675:return kS;case 35676:return BS;case 5124:case 35670:return VS;case 35667:case 35671:return HS;case 35668:case 35672:return GS;case 35669:case 35673:return WS;case 5125:return XS;case 36294:return jS;case 36295:return $S;case 36296:return YS;case 35678:case 36198:case 36298:case 36306:case 35682:return qS;case 35679:case 36299:case 36307:return KS;case 35680:case 36300:case 36308:case 36293:return ZS;case 36289:case 36303:case 36311:case 36292:return JS}}function eM(e,t){e.uniform1fv(this.addr,t)}function tM(e,t){let r=Na(t,this.size,2);e.uniform2fv(this.addr,r)}function rM(e,t){let r=Na(t,this.size,3);e.uniform3fv(this.addr,r)}function iM(e,t){let r=Na(t,this.size,4);e.uniform4fv(this.addr,r)}function nM(e,t){let r=Na(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function aM(e,t){let r=Na(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function sM(e,t){let r=Na(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function oM(e,t){e.uniform1iv(this.addr,t)}function lM(e,t){e.uniform2iv(this.addr,t)}function uM(e,t){e.uniform3iv(this.addr,t)}function cM(e,t){e.uniform4iv(this.addr,t)}function hM(e,t){e.uniform1uiv(this.addr,t)}function dM(e,t){e.uniform2uiv(this.addr,t)}function fM(e,t){e.uniform3uiv(this.addr,t)}function pM(e,t){e.uniform4uiv(this.addr,t)}function mM(e,t,r){let i=this.cache,n=t.length,a=iu(r,n);Ft(i,a)||(e.uniform1iv(this.addr,a),zt(i,a));let s;s=this.type===e.SAMPLER_2D_SHADOW?Ed:Tv;for(let o=0;o!==n;++o)r.setTexture2D(t[o]||s,a[o])}function gM(e,t,r){let i=this.cache,n=t.length,a=iu(r,n);Ft(i,a)||(e.uniform1iv(this.addr,a),zt(i,a));for(let s=0;s!==n;++s)r.setTexture3D(t[s]||Av,a[s])}function vM(e,t,r){let i=this.cache,n=t.length,a=iu(r,n);Ft(i,a)||(e.uniform1iv(this.addr,a),zt(i,a));for(let s=0;s!==n;++s)r.setTextureCube(t[s]||Rv,a[s])}function _M(e,t,r){let i=this.cache,n=t.length,a=iu(r,n);Ft(i,a)||(e.uniform1iv(this.addr,a),zt(i,a));for(let s=0;s!==n;++s)r.setTexture2DArray(t[s]||wv,a[s])}function yM(e){switch(e){case 5126:return eM;case 35664:return tM;case 35665:return rM;case 35666:return iM;case 35674:return nM;case 35675:return aM;case 35676:return sM;case 5124:case 35670:return oM;case 35667:case 35671:return lM;case 35668:case 35672:return uM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return dM;case 36295:return fM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return _M}}var xM=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=QS(t.type)}},SM=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yM(t.type)}},MM=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let n=0,a=i.length;n!==a;++n){let s=i[n];s.setValue(e,t[s.id],r)}}},Td=/(\w+)(\])?(\[|\.)?/g;function Dv(e,t){e.seq.push(t),e.map[t.id]=t}function EM(e,t,r){let i=e.name,n=i.length;for(Td.lastIndex=0;;){let a=Td.exec(i),s=Td.lastIndex,o=a[1],l=a[2]==="]",u=a[3];if(l&&(o|=0),u===void 0||u==="["&&s+2===n){Dv(r,u===void 0?new xM(o,e,t):new SM(o,e,t));break}{let h=r.map[o];h===void 0&&(h=new MM(o),Dv(r,h)),r=h}}}var nu=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){let s=e.getActiveUniform(t,a);EM(s,e.getUniformLocation(t,s.name),this)}let i=[],n=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):n.push(a);i.length>0&&(this.seq=i.concat(n))}setValue(e,t,r,i){let n=this.map[t];n!==void 0&&n.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,n=e.length;i!==n;++i){let a=e[i];a.id in t&&r.push(a)}return r}};function Iv(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var TM=37297,wM=0;function AM(e,t){let r=e.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,r.length);for(let s=n;s<a;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var Uv=new je;function RM(e){at._getMatrix(Uv,at.workingColorSpace,e);let t=`mat3( ${Uv.elements.map(r=>r.toFixed(4))} )`;switch(at.getTransfer(e)){case bl:return[t,"LinearTransferOETF"];case Pl:return[t,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ov(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return r.toUpperCase()+`

`+n+`

`+AM(e.getShaderSource(t),s)}return n}function CM(e,t){let r=RM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}var bM={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function PM(e,t){let r=bM[t];return r===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var au=new D;function LM(){return at.getLuminanceCoefficients(au),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${au.x.toFixed(4)}, ${au.y.toFixed(4)}, ${au.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function DM(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function IM(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),r[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function Js(e){return e!==""}function Fv(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var UM=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(e){return e.replace(UM,FM)}var OM=new Map;function FM(e,t){let r=qe[t];if(r===void 0){let i=OM.get(t);if(i!==void 0)r=qe[i],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return wd(r)}var zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kv(e){return e.replace(zM,kM)}function kM(e,t,r,i){let n="";for(let a=parseInt(t);a<parseInt(r);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Bv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var BM={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function VM(e){return BM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HM={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function GM(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":HM[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var WM={302:"ENVMAP_MODE_REFRACTION"};function XM(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":WM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jM={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function $M(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":jM[e.combine]||"ENVMAP_BLENDING_NONE"}function YM(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(2**r,112)),texelHeight:i,maxMip:r}}function qM(e,t,r,i){let n=e.getContext(),a=r.defines,s=r.vertexShader,o=r.fragmentShader,l=VM(r),u=GM(r),h=XM(r),f=$M(r),c=YM(r),p=NM(r),v=DM(a),x=n.createProgram(),g,d,m=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(Js).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(Js).join(`
`),d.length>0&&(d+=`
`)):(g=[Bv(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),d=[Bv(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+u:"",r.envMap?"#define "+h:"",r.envMap?"#define "+f:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping===0?"":"#define TONE_MAPPING",r.toneMapping===0?"":qe.tonemapping_pars_fragment,r.toneMapping===0?"":PM("toneMapping",r.toneMapping),r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,CM("linearToOutputTexel",r.outputColorSpace),LM(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Js).join(`
`)),s=wd(s),s=Fv(s,r),s=zv(s,r),o=wd(o),o=Fv(o,r),o=zv(o,r),s=kv(s),o=kv(o),r.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",r.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=m+g+s,_=m+d+o,T=Iv(n,n.VERTEX_SHADER,S),R=Iv(n,n.FRAGMENT_SHADER,_);n.attachShader(x,T),n.attachShader(x,R),r.index0AttributeName===void 0?r.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"):n.bindAttribLocation(x,0,r.index0AttributeName),n.linkProgram(x);function C(P){if(e.debug.checkShaderErrors){let z=n.getProgramInfoLog(x)||"",$=n.getShaderInfoLog(T)||"",F=n.getShaderInfoLog(R)||"",H=z.trim(),J=$.trim(),W=F.trim(),j=!0,k=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(j=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,x,T,R);else{let G=Ov(n,T,"vertex"),Z=Ov(n,R,"fragment");lt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+G+`
`+Z)}else H===""?(J===""||W==="")&&(k=!1):Xe("WebGLProgram: Program Info Log:",H);k&&(P.diagnostics={runnable:j,programLog:H,vertexShader:{log:J,prefix:g},fragmentShader:{log:W,prefix:d}})}n.deleteShader(T),n.deleteShader(R),y=new nu(n,x),A=IM(n,x)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let L=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(x,TM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=wM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=R,this}var KM=0,ZM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new JM(e),t.set(e,r)),r}},JM=class{constructor(e){this.id=KM++,this.code=e,this.usedTimes=0}};function QM(e){return e===1030||e===37490||e===36285}function eE(e,t,r,i,n,a){let s=new Fh,o=new ZM,l=new Set,u=[],h=new Map,f=i.logarithmicDepthBuffer,c=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,A,L,P,z,$){let F=P.fog,H=z.geometry,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=t.get(y.envMap||J,W),k=j&&j.mapping===306?j.image.height:null,G=p[y.type];y.precision!==null&&(c=i.getMaxPrecision(y.precision),c!==y.precision&&Xe("WebGLProgram.getParameters:",y.precision,"not supported, using",c,"instead."));let Z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,we=Z===void 0?0:Z.length,Ae=0;H.morphAttributes.position!==void 0&&(Ae=1),H.morphAttributes.normal!==void 0&&(Ae=2),H.morphAttributes.color!==void 0&&(Ae=3);let $e,He,K,ne;if(G){let Ct=li[G];$e=Ct.vertexShader,He=Ct.fragmentShader}else{$e=y.vertexShader,He=y.fragmentShader;let Ct=o.getVertexShaderStage(y),rt=o.getFragmentShaderStage(y);o.update(y,Ct,rt),K=Ct.id,ne=rt.id}let oe=e.getRenderTarget(),Ie=e.state.buffers.depth.getReversed(),ke=z.isInstancedMesh===!0,me=z.isBatchedMesh===!0,Ye=!!y.map,re=!!y.matcap,Q=!!j,ce=!!y.aoMap,Se=!!y.lightMap,Me=!!y.bumpMap&&y.wireframe===!1,Le=!!y.normalMap,Oe=!!y.displacementMap,Ge=!!y.emissiveMap,Be=!!y.metalnessMap,N=!!y.roughnessMap,mt=y.anisotropy>0,Qe=y.clearcoat>0,Ke=y.dispersion>0,w=y.retroreflectivity>0,M=y.iridescence>0,b=y.sheen>0,Y=y.transmission>0,ee=mt&&!!y.anisotropyMap,fe=Qe&&!!y.clearcoatMap,ye=Qe&&!!y.clearcoatNormalMap,O=Qe&&!!y.clearcoatRoughnessMap,se=M&&!!y.iridescenceMap,ge=M&&!!y.iridescenceThicknessMap,Ce=b&&!!y.sheenColorMap,ue=b&&!!y.sheenRoughnessMap,De=!!y.specularMap,Fe=!!y.specularColorMap,We=!!y.specularIntensityMap,st=Y&&!!y.transmissionMap,U=Y&&!!y.thicknessMap,te=!!y.gradientMap,ae=!!y.alphaMap,Te=y.alphaTest>0,Pe=!!y.alphaHash,le=!!y.extensions,Ee=0;y.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ee=e.toneMapping);let Ue={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:$e,fragmentShader:He,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:c,batching:me,batchingColor:me&&z._colorsTexture!==null,instancing:ke,instancingColor:ke&&z.instanceColor!==null,instancingMorph:ke&&z.morphTexture!==null,outputColorSpace:oe===null?e.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ye,matcap:re,envMap:Q,envMapMode:Q&&j.mapping,envMapCubeUVHeight:k,aoMap:ce,lightMap:Se,bumpMap:Me,normalMap:Le,displacementMap:Oe,emissiveMap:Ge,normalMapObjectSpace:Le&&y.normalMapType===1,normalMapTangentSpace:Le&&y.normalMapType===0,packedNormalMap:Le&&y.normalMapType===0&&QM(y.normalMap.format),metalnessMap:Be,roughnessMap:N,anisotropy:mt,anisotropyMap:ee,clearcoat:Qe,clearcoatMap:fe,clearcoatNormalMap:ye,clearcoatRoughnessMap:O,dispersion:Ke,retroreflection:w,iridescence:M,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:b,sheenColorMap:Ce,sheenRoughnessMap:ue,specularMap:De,specularColorMap:Fe,specularIntensityMap:We,transmission:Y,transmissionMap:st,thicknessMap:U,gradientMap:te,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:Te,alphaHash:Pe,combine:y.combine,mapUv:Ye&&v(y.map.channel),aoMapUv:ce&&v(y.aoMap.channel),lightMapUv:Se&&v(y.lightMap.channel),bumpMapUv:Me&&v(y.bumpMap.channel),normalMapUv:Le&&v(y.normalMap.channel),displacementMapUv:Oe&&v(y.displacementMap.channel),emissiveMapUv:Ge&&v(y.emissiveMap.channel),metalnessMapUv:Be&&v(y.metalnessMap.channel),roughnessMapUv:N&&v(y.roughnessMap.channel),anisotropyMapUv:ee&&v(y.anisotropyMap.channel),clearcoatMapUv:fe&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ye&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:ue&&v(y.sheenRoughnessMap.channel),specularMapUv:De&&v(y.specularMap.channel),specularColorMapUv:Fe&&v(y.specularColorMap.channel),specularIntensityMapUv:We&&v(y.specularIntensityMap.channel),transmissionMapUv:st&&v(y.transmissionMap.channel),thicknessMapUv:U&&v(y.thicknessMap.channel),alphaMapUv:ae&&v(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Le||mt),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(Ye||ae),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&Le===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ie,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ae,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:$.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Ye&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Ge&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:le&&y.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&y.extensions.multiDraw===!0||me)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function g(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)A.push(L),A.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(d(A,y),m(A,y),A.push(e.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function d(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function m(y,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),y.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),y.push(s.mask)}function S(y){let A=p[y.type],L;if(A){let P=li[A];L=K1.clone(P.uniforms)}else L=y.uniforms;return L}function _(y,A){let L=h.get(A);return L===void 0?(L=new qM(e,A,y,n),u.push(L),h.set(A,L)):++L.usedTimes,L}function T(y){if(--y.usedTimes===0){let A=u.indexOf(y);u[A]=u[u.length-1],u.pop(),h.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function C(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:S,acquireProgram:_,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:C}}function tE(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:r,remove:i,update:n,dispose:a}}function rE(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Vv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Hv(){let e=[],t=0,r=[],i=[],n=[];function a(){t=0,r.length=0,i.length=0,n.length=0}function s(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function o(c,p,v,x,g,d){let m=e[t];return m===void 0?(m={id:c.id,object:c,geometry:p,material:v,materialVariant:s(c),groupOrder:x,renderOrder:c.renderOrder,z:g,group:d},e[t]=m):(m.id=c.id,m.object=c,m.geometry=p,m.material=v,m.materialVariant=s(c),m.groupOrder=x,m.renderOrder=c.renderOrder,m.z=g,m.group=d),t++,m}function l(c,p,v,x,g,d,m){m.reversedDepth===!0&&(g=-g);let S=o(c,p,v,x,g,d);v.transmission>0?i.push(S):v.transparent===!0?n.push(S):r.push(S)}function u(c,p,v,x,g,d){let m=o(c,p,v,x,g,d);v.transmission>0?i.unshift(m):v.transparent===!0?n.unshift(m):r.unshift(m)}function h(c,p){r.length>1&&r.sort(c||rE),i.length>1&&i.sort(p||Vv),n.length>1&&n.sort(p||Vv)}function f(){for(let c=t,p=e.length;c<p;c++){let v=e[c];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:r,transmissive:i,transparent:n,init:a,push:l,unshift:u,finish:f,sort:h}}function iE(){let e=new WeakMap;function t(i,n){let a=e.get(i),s;return a===void 0?(s=new Hv,e.set(i,[s])):n>=a.length?(s=new Hv,a.push(s)):s=a[n],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function nE(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new D,color:new Ze};break;case"SpotLight":r={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":r={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":r={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D}}return e[t.id]=r,r}}}function aE(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=r,r}}}var sE=0;function oE(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function lE(e){let t=new nE,r=aE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new D);let n=new D,a=new wt,s=new wt;function o(u){let h=0,f=0,c=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,v=0,x=0,g=0,d=0,m=0,S=0,_=0,T=0,R=0,C=0,y=0,A=0,L=0;u.sort(oE);for(let z=0,$=u.length;z<$;z++){let F=u[z],H=F.color,J=F.intensity,W=F.distance,j=null;if(F.shadow&&F.shadow.map&&(j=F.shadow.map.texture.format===1030?F.shadow.map.texture:F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=H.r*J,f+=H.g*J,c+=H.b*J;else if(F.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(F.sh.coefficients[k],J);L++}else if(F.isSunLight){let k=t.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,Z=r.get(F);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[v]=Z,i.sunShadowMap[v]=j;let we=G.getViewportCount();for(let Ae=0;Ae<we;Ae++)i.sunShadowMatrix[x+Ae]=G.getMatrix(Ae),i.sunShadowCascade[x+Ae]=G._cascadeData[Ae];x+=we,v++}i.sun[p]=k,p++}else if(F.isDirectionalLight){let k=t.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,Z=r.get(F);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=j,i.directionalShadowMatrix[g]=F.shadow.matrix,T++}i.directional[g]=k,g++}else if(F.isSpotLight){let k=t.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(H).multiplyScalar(J),k.distance=W,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,i.spot[m]=k;let G=F.shadow;if(F.map&&(i.spotLightMap[y]=F.map,y++,G.updateMatrices(F),F.castShadow&&A++),i.spotLightMatrix[m]=G.matrix,F.castShadow){let Z=r.get(F);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[m]=Z,i.spotShadowMap[m]=j,C++}m++}else if(F.isRectAreaLight){let k=t.get(F);k.color.copy(H).multiplyScalar(J),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),i.rectArea[S]=k,S++}else if(F.isPointLight){let k=t.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){let G=F.shadow,Z=r.get(F);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[d]=Z,i.pointShadowMap[d]=j,i.pointShadowMatrix[d]=F.shadow.matrix,R++}i.point[d]=k,d++}else if(F.isHemisphereLight){let k=t.get(F);k.skyColor.copy(F.color).multiplyScalar(J),k.groundColor.copy(F.groundColor).multiplyScalar(J),i.hemi[_]=k,_++}}S>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=c;let P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==d||P.spotLength!==m||P.rectAreaLength!==S||P.hemiLength!==_||P.numSunShadows!==v||P.numDirectionalShadows!==T||P.numPointShadows!==R||P.numSpotShadows!==C||P.numSpotMaps!==y||P.numLightProbes!==L)&&(i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=S,i.point.length=d,i.hemi.length=_,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=L,P.sunLength=p,P.directionalLength=g,P.pointLength=d,P.spotLength=m,P.rectAreaLength=S,P.hemiLength=_,P.numSunShadows=v,P.numDirectionalShadows=T,P.numPointShadows=R,P.numSpotShadows=C,P.numSpotMaps=y,P.numLightProbes=L,i.version=sE++)}function l(u,h){let f=0,c=0,p=0,v=0,x=0,g=0,d=h.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){let _=u[m];if(_.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(d),f++}else if(_.isDirectionalLight){let T=i.directional[c];T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(d),c++}else if(_.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(d),v++}else if(_.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),s.identity(),a.copy(_.matrixWorld),a.premultiply(d),s.extractRotation(a),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),x++}else if(_.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:i}}function Gv(e){let t=new lE(e),r=[],i=[],n=[];function a(c){f.camera=c,r.length=0,i.length=0,n.length=0}function s(c){r.push(c)}function o(c){i.push(c)}function l(c){n.push(c)}function u(){t.setup(r)}function h(c){t.setupView(r,c)}let f={lightsArray:r,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:u,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function uE(e){let t=new WeakMap;function r(n,a=0){let s=t.get(n),o;return s===void 0?(o=new Gv(e),t.set(n,[o])):a>=s.length?(o=new Gv(e),s.push(o)):o=s[a],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var cE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hE=`uniform sampler2D shadow_pass;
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
}`,dE=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],fE=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Wv=new wt,Qs=new D,Ad=new D;function pE(e,t,r){let i=new rd,n=new _e,a=new _e,s=new Pt,o=new eS,l=new tS,u={},h=r.maxTextureSize,f={0:1,1:0,2:2},c=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:cE,fragmentShader:hE}),p=c.clone();p.defines.HORIZONTAL_PASS=1;let v=new Zr;v.setAttribute("position",new Ur(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(v,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let d=this.type;this.render=function(R,C,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===2&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let A=e.getRenderTarget(),L=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),z=e.state;z.setBlending(0),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let $=d!==this.type;$&&C.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=R.length;F<H;F++){let J=R[F],W=J.shadow;if(W===void 0){Xe("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);let j=W.getFrameExtents();n.multiply(j),a.copy(W.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/j.x),n.x=a.x*j.x,W.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/j.y),n.y=a.y*j.y,W.mapSize.y=a.y));let k=e.state.buffers.depth.getReversed();if(W.camera._reversedDepth=k,W.map===null||$===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===3){if(J.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new $r(n.x,n.y,{format:Cl,type:rn,minFilter:fr,magFilter:fr,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new Ws(n.x,n.y,Rl),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=Us,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=sr,W.map.depthTexture.magFilter=sr}else J.isPointLight?(W.map=new Ev(n.x),W.map.depthTexture=new p1(n.x,Tn)):(W.map=new $r(n.x,n.y),W.map.depthTexture=new Ws(n.x,n.y,Tn)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=Us,this.type===1?(W.map.depthTexture.compareFunction=k?518:515,W.map.depthTexture.minFilter=fr,W.map.depthTexture.magFilter=fr):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=sr,W.map.depthTexture.magFilter=sr);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==n.x||W.map.height!==n.y)&&W.map.setSize(n.x,n.y);let G=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,y);for(let Z=0;Z<G;Z++){let we=W.getCamera(Z);if(J.isPointLight){let Ae=W.camera,$e=W.matrix,He=J.distance||Ae.far;He!==Ae.far&&(Ae.far=He,Ae.updateProjectionMatrix()),Qs.setFromMatrixPosition(J.matrixWorld),Ae.position.copy(Qs),Ad.copy(Ae.position),Ad.add(dE[Z]),Ae.up.copy(fE[Z]),Ae.lookAt(Ad),Ae.updateMatrixWorld(),$e.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Wv.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Wv,Ae.coordinateSystem,Ae.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)e.setRenderTarget(W.map,Z),e.clear();else{Z===0&&(e.setRenderTarget(W.map),e.clear());let Ae=W.getViewport(Z);s.set(a.x*Ae.x,a.y*Ae.y,a.x*Ae.z,a.y*Ae.w),z.viewport(s)}i=W.getFrustum(Z),_(C,y,we,J,this.type)}W.isPointLightShadow!==!0&&this.type===3&&m(W,y),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,e.setRenderTarget(A,L,P)};function m(R,C){let y=t.update(x);c.defines.VSM_SAMPLES!==R.blurSamples&&(c.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new $r(n.x,n.y,{format:Cl,type:rn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),c.uniforms.shadow_pass.value=R.map.depthTexture,c.uniforms.resolution.value.set(R.map.width,R.map.height),c.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(C,null,y,c,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(C,null,y,p,x,null)}function S(R,C,y,A){let L=null,P=y.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)L=P;else if(L=y.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let z=L.uuid,$=C.uuid,F=u[z];F===void 0&&(F={},u[z]=F);let H=F[$];H===void 0&&(H=L.clone(),F[$]=H,C.addEventListener("dispose",T)),L=H}if(L.visible=C.visible,L.wireframe=C.wireframe,A===3?L.side=C.shadowSide===null?C.side:C.shadowSide:L.side=C.shadowSide===null?f[C.side]:C.shadowSide,L.alphaMap=C.alphaMap,L.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,L.map=C.map,L.clipShadows=C.clipShadows,L.clippingPlanes=C.clippingPlanes,L.clipIntersection=C.clipIntersection,L.displacementMap=C.displacementMap,L.displacementScale=C.displacementScale,L.displacementBias=C.displacementBias,L.wireframeLinewidth=C.wireframeLinewidth,L.linewidth=C.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=e.properties.get(L);z.light=y}return L}function _(R,C,y,A,L){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&L===3)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,R.matrixWorld);let z=t.update(R),$=R.material;if(Array.isArray($)){let F=z.groups;for(let H=0,J=F.length;H<J;H++){let W=F[H],j=$[W.materialIndex];if(j&&j.visible){let k=S(R,j,A,L);R.onBeforeShadow(e,R,C,y,z,k,W),e.renderBufferDirect(y,null,z,k,R,W),R.onAfterShadow(e,R,C,y,z,k,W)}}}else if($.visible){let F=S(R,$,A,L);R.onBeforeShadow(e,R,C,y,z,F,null),e.renderBufferDirect(y,null,z,F,R,null),R.onAfterShadow(e,R,C,y,z,F,null)}}let P=R.children;for(let z=0,$=P.length;z<$;z++)_(P[z],C,y,A,L)}function T(R){R.target.removeEventListener("dispose",T);for(let C in u){let y=u[C],A=R.target.uuid;A in y&&(y[A].dispose(),delete y[A])}}}function mE(e,t){function r(){let U=!1,te=new Pt,ae=null,Te=new Pt(0,0,0,0);return{setMask:function(Pe){ae!==Pe&&!U&&(e.colorMask(Pe,Pe,Pe,Pe),ae=Pe)},setLocked:function(Pe){U=Pe},setClear:function(Pe,le,Ee,Ue,Ct){Ct===!0&&(Pe*=Ue,le*=Ue,Ee*=Ue),te.set(Pe,le,Ee,Ue),Te.equals(te)===!1&&(e.clearColor(Pe,le,Ee,Ue),Te.copy(te))},reset:function(){U=!1,ae=null,Te.set(-1,0,0,0)}}}function i(){let U=!1,te=!1,ae=null,Te=null,Pe=null;return{setReversed:function(le){if(te!==le){let Ee=t.get("EXT_clip_control");le?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),te=le;let Ue=Pe;Pe=null,this.setClear(Ue)}},getReversed:function(){return te},setTest:function(le){le?oe(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(le){ae!==le&&!U&&(e.depthMask(le),ae=le)},setFunc:function(le){if(te&&(le=Xx[le]),Te!==le){switch(le){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Te=le}},setLocked:function(le){U=le},setClear:function(le){Pe!==le&&(Pe=le,te&&(le=1-le),e.clearDepth(le))},reset:function(){U=!1,ae=null,Te=null,Pe=null,te=!1}}}function n(){let U=!1,te=null,ae=null,Te=null,Pe=null,le=null,Ee=null,Ue=null,Ct=null;return{setTest:function(rt){U||(rt?oe(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(rt){te!==rt&&!U&&(e.stencilMask(rt),te=rt)},setFunc:function(rt,wr,kr){(ae!==rt||Te!==wr||Pe!==kr)&&(e.stencilFunc(rt,wr,kr),ae=rt,Te=wr,Pe=kr)},setOp:function(rt,wr,kr){(le!==rt||Ee!==wr||Ue!==kr)&&(e.stencilOp(rt,wr,kr),le=rt,Ee=wr,Ue=kr)},setLocked:function(rt){U=rt},setClear:function(rt){Ct!==rt&&(e.clearStencil(rt),Ct=rt)},reset:function(){U=!1,te=null,ae=null,Te=null,Pe=null,le=null,Ee=null,Ue=null,Ct=null}}}let a=new r,s=new i,o=new n,l=new WeakMap,u=new WeakMap,h={},f={},c={},p=new WeakMap,v=[],x=null,g=!1,d=null,m=null,S=null,_=null,T=null,R=null,C=null,y=new Ze(0,0,0),A=0,L=!1,P=null,z=null,$=null,F=null,H=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,k=e.getParameter(e.VERSION);k.indexOf("WebGL")===-1?k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=j>=1);let G=null,Z={},we=e.getParameter(e.SCISSOR_BOX),Ae=e.getParameter(e.VIEWPORT),$e=new Pt().fromArray(we),He=new Pt().fromArray(Ae);function K(U,te,ae,Te){let Pe=new Uint8Array(4),le=e.createTexture();e.bindTexture(U,le),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ee=0;Ee<ae;Ee++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,Te,0,e.RGBA,e.UNSIGNED_BYTE,Pe):e.texImage2D(te+Ee,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Pe);return le}let ne={};ne[e.TEXTURE_2D]=K(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=K(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=K(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=K(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),oe(e.DEPTH_TEST),s.setFunc(3),Me(!1),Le(1),oe(e.CULL_FACE),ce(0);function oe(U){h[U]!==!0&&(e.enable(U),h[U]=!0)}function Ie(U){h[U]!==!1&&(e.disable(U),h[U]=!1)}function ke(U,te){return c[U]!==te&&(e.bindFramebuffer(U,te),c[U]=te,U===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=te),U===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=te),!0)}function me(U,te){let ae=v,Te=!1;if(U){ae=p.get(te),ae===void 0&&(ae=[],p.set(te,ae));let Pe=U.textures;if(ae.length!==Pe.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let le=0,Ee=Pe.length;le<Ee;le++)ae[le]=e.COLOR_ATTACHMENT0+le;ae.length=Pe.length,Te=!0}}else ae[0]!==e.BACK&&(ae[0]=e.BACK,Te=!0);Te&&e.drawBuffers(ae)}function Ye(U){return x!==U&&(e.useProgram(U),x=U,!0)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let Q={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(U,te,ae,Te,Pe,le,Ee,Ue,Ct,rt){if(U===0)g===!0&&(Ie(e.BLEND),g=!1);else if(g===!1&&(oe(e.BLEND),g=!0),U!==5){if(U!==d||rt!==L){if((m!==100||T!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,T=100),rt)switch(U){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",U)}else switch(U){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",U)}S=null,_=null,R=null,C=null,y.set(0,0,0),A=0,d=U,L=rt}}else Pe||(Pe=te),le||(le=ae),Ee||(Ee=Te),(te!==m||Pe!==T)&&(e.blendEquationSeparate(re[te],re[Pe]),m=te,T=Pe),(ae!==S||Te!==_||le!==R||Ee!==C)&&(e.blendFuncSeparate(Q[ae],Q[Te],Q[le],Q[Ee]),S=ae,_=Te,R=le,C=Ee),(Ue.equals(y)===!1||Ct!==A)&&(e.blendColor(Ue.r,Ue.g,Ue.b,Ct),y.copy(Ue),A=Ct),d=U,L=!1}function Se(U,te){U.side===2?Ie(e.CULL_FACE):oe(e.CULL_FACE);let ae=U.side===1;te&&(ae=!ae),Me(ae),U.blending===1&&U.transparent===!1?ce(0):ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),a.setMask(U.colorWrite);let Te=U.stencilWrite;o.setTest(Te),Te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function Me(U){P!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),P=U)}function Le(U){U===0?Ie(e.CULL_FACE):(oe(e.CULL_FACE),U!==z&&(U===1?e.cullFace(e.BACK):U===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),z=U}function Oe(U){U!==$&&(W&&e.lineWidth(U),$=U)}function Ge(U,te,ae){U?(oe(e.POLYGON_OFFSET_FILL),(F!==te||H!==ae)&&(F=te,H=ae,s.getReversed()&&(te=-te),e.polygonOffset(te,ae))):Ie(e.POLYGON_OFFSET_FILL)}function Be(U){U?oe(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function N(U){U===void 0&&(U=e.TEXTURE0+J-1),G!==U&&(e.activeTexture(U),G=U)}function mt(U,te,ae){ae===void 0&&(ae=G===null?e.TEXTURE0+J-1:G);let Te=Z[ae];Te===void 0&&(Te={type:void 0,texture:void 0},Z[ae]=Te),(Te.type!==U||Te.texture!==te)&&(G!==ae&&(e.activeTexture(ae),G=ae),e.bindTexture(U,te||ne[U]),Te.type=U,Te.texture=te)}function Qe(){let U=Z[G];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ke(){try{e.compressedTexImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function w(){try{e.compressedTexImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function M(){try{e.texSubImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function b(){try{e.texSubImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function ee(){try{e.compressedTexSubImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function fe(){try{e.texStorage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function ye(){try{e.texStorage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function O(){try{e.texImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function se(){try{e.texImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function ge(U){return f[U]===void 0?e.getParameter(U):f[U]}function Ce(U,te){f[U]!==te&&(e.pixelStorei(U,te),f[U]=te)}function ue(U){$e.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),$e.copy(U))}function De(U){He.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),He.copy(U))}function Fe(U,te){let ae=u.get(te);ae===void 0&&(ae=new WeakMap,u.set(te,ae));let Te=ae.get(U);Te===void 0&&(Te=e.getUniformBlockIndex(te,U.name),ae.set(U,Te))}function We(U,te){let ae=u.get(te).get(U);l.get(te)!==ae&&(e.uniformBlockBinding(te,ae,U.__bindingPointIndex),l.set(te,ae))}function st(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,Z={},c={},p=new WeakMap,v=[],x=null,g=!1,d=null,m=null,S=null,_=null,T=null,R=null,C=null,y=new Ze(0,0,0),A=0,L=!1,P=null,z=null,$=null,F=null,H=null,$e.set(0,0,e.canvas.width,e.canvas.height),He.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:oe,disable:Ie,bindFramebuffer:ke,drawBuffers:me,useProgram:Ye,setBlending:ce,setMaterial:Se,setFlipSided:Me,setCullFace:Le,setLineWidth:Oe,setPolygonOffset:Ge,setScissorTest:Be,activeTexture:N,bindTexture:mt,unbindTexture:Qe,compressedTexImage2D:Ke,compressedTexImage3D:w,texImage2D:O,texImage3D:se,pixelStorei:Ce,getParameter:ge,updateUBOMapping:Fe,uniformBlockBinding:We,texStorage2D:fe,texStorage3D:ye,texSubImage2D:M,texSubImage3D:b,compressedTexSubImage2D:Y,compressedTexSubImage3D:ee,scissor:ue,viewport:De,reset:st}}function gE(e,t,r,i,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new _e,h=new WeakMap,f=new Set,c,p=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,M){return v?new OffscreenCanvas(w,M):Ll("canvas")}function g(w,M,b){let Y=1,ee=Ke(w);if((ee.width>b||ee.height>b)&&(Y=b/Math.max(ee.width,ee.height)),Y<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let fe=Math.floor(Y*ee.width),ye=Math.floor(Y*ee.height);c===void 0&&(c=x(fe,ye));let O=M?x(fe,ye):c;return O.width=fe,O.height=ye,O.getContext("2d").drawImage(w,0,0,fe,ye),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+fe+"x"+ye+")."),O}return"data"in w&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w}return w}function d(w){return w.generateMipmaps}function m(w){e.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(w,M,b,Y,ee,fe=!1){if(w!==null){if(e[w]!==void 0)return e[w];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ye;Y&&(ye=t.get("EXT_texture_norm16"),ye||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=M;if(M===e.RED&&(b===e.FLOAT&&(O=e.R32F),b===e.HALF_FLOAT&&(O=e.R16F),b===e.UNSIGNED_BYTE&&(O=e.R8),b===e.UNSIGNED_SHORT&&ye&&(O=ye.R16_EXT),b===e.SHORT&&ye&&(O=ye.R16_SNORM_EXT)),M===e.RED_INTEGER&&(b===e.UNSIGNED_BYTE&&(O=e.R8UI),b===e.UNSIGNED_SHORT&&(O=e.R16UI),b===e.UNSIGNED_INT&&(O=e.R32UI),b===e.BYTE&&(O=e.R8I),b===e.SHORT&&(O=e.R16I),b===e.INT&&(O=e.R32I)),M===e.RG&&(b===e.FLOAT&&(O=e.RG32F),b===e.HALF_FLOAT&&(O=e.RG16F),b===e.UNSIGNED_BYTE&&(O=e.RG8),b===e.UNSIGNED_SHORT&&ye&&(O=ye.RG16_EXT),b===e.SHORT&&ye&&(O=ye.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(b===e.UNSIGNED_BYTE&&(O=e.RG8UI),b===e.UNSIGNED_SHORT&&(O=e.RG16UI),b===e.UNSIGNED_INT&&(O=e.RG32UI),b===e.BYTE&&(O=e.RG8I),b===e.SHORT&&(O=e.RG16I),b===e.INT&&(O=e.RG32I)),M===e.RGB_INTEGER&&(b===e.UNSIGNED_BYTE&&(O=e.RGB8UI),b===e.UNSIGNED_SHORT&&(O=e.RGB16UI),b===e.UNSIGNED_INT&&(O=e.RGB32UI),b===e.BYTE&&(O=e.RGB8I),b===e.SHORT&&(O=e.RGB16I),b===e.INT&&(O=e.RGB32I)),M===e.RGBA_INTEGER&&(b===e.UNSIGNED_BYTE&&(O=e.RGBA8UI),b===e.UNSIGNED_SHORT&&(O=e.RGBA16UI),b===e.UNSIGNED_INT&&(O=e.RGBA32UI),b===e.BYTE&&(O=e.RGBA8I),b===e.SHORT&&(O=e.RGBA16I),b===e.INT&&(O=e.RGBA32I)),M===e.RGB&&(b===e.UNSIGNED_SHORT&&ye&&(O=ye.RGB16_EXT),b===e.SHORT&&ye&&(O=ye.RGB16_SNORM_EXT),b===e.UNSIGNED_INT_5_9_9_9_REV&&(O=e.RGB9_E5),b===e.UNSIGNED_INT_10F_11F_11F_REV&&(O=e.R11F_G11F_B10F)),M===e.RGBA){let se=fe?bl:at.getTransfer(ee);b===e.FLOAT&&(O=e.RGBA32F),b===e.HALF_FLOAT&&(O=e.RGBA16F),b===e.UNSIGNED_BYTE&&(O=se==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),b===e.UNSIGNED_SHORT&&ye&&(O=ye.RGBA16_EXT),b===e.SHORT&&ye&&(O=ye.RGBA16_SNORM_EXT),b===e.UNSIGNED_SHORT_4_4_4_4&&(O=e.RGBA4),b===e.UNSIGNED_SHORT_5_5_5_1&&(O=e.RGB5_A1)}return(O===e.R16F||O===e.R32F||O===e.RG16F||O===e.RG32F||O===e.RGBA16F||O===e.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function T(w,M){let b;return w?M===null||M===1014||M===1020?b=e.DEPTH24_STENCIL8:M===1015?b=e.DEPTH32F_STENCIL8:M===1012&&(b=e.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===1014||M===1020?b=e.DEPTH_COMPONENT24:M===1015?b=e.DEPTH_COMPONENT32F:M===1012&&(b=e.DEPTH_COMPONENT16),b}function R(w,M){return d(w)===!0||w.isFramebufferTexture&&w.minFilter!==1003&&w.minFilter!==1006?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function C(w){let M=w.target;M.removeEventListener("dispose",C),A(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&f.delete(M)}function y(w){let M=w.target;M.removeEventListener("dispose",y),P(M)}function A(w){let M=i.get(w);if(M.__webglInit===void 0)return;let b=w.source,Y=p.get(b);if(Y){let ee=Y[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&L(w),Object.keys(Y).length===0&&p.delete(b)}i.remove(w)}function L(w){let M=i.get(w);e.deleteTexture(M.__webglTexture);let b=w.source,Y=p.get(b);delete Y[M.__cacheKey],s.memory.textures--}function P(w){let M=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ee=0;ee<M.__webglFramebuffer[Y].length;ee++)e.deleteFramebuffer(M.__webglFramebuffer[Y][ee]);else e.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)e.deleteFramebuffer(M.__webglFramebuffer[Y]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let b=w.textures;for(let Y=0,ee=b.length;Y<ee;Y++){let fe=i.get(b[Y]);fe.__webglTexture&&(e.deleteTexture(fe.__webglTexture),s.memory.textures--),i.remove(b[Y])}i.remove(w)}let z=0;function $(){z=0}function F(){return z}function H(w){z=w}function J(){let w=z;return w>=n.maxTextures&&Xe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+n.maxTextures),z+=1,w}function W(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function j(w,M){let b=i.get(w);if(w.isVideoTexture&&mt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&b.__version!==w.version){let Y=w.image;if(Y===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(b,w,M);return}}else w.isExternalTexture&&(b.__webglTexture=w.sourceTexture?w.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,b.__webglTexture,e.TEXTURE0+M)}function k(w,M){let b=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&b.__version!==w.version?Ie(b,w,M):(w.isExternalTexture&&(b.__webglTexture=w.sourceTexture?w.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,b.__webglTexture,e.TEXTURE0+M))}function G(w,M){let b=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&b.__version!==w.version?Ie(b,w,M):r.bindTexture(e.TEXTURE_3D,b.__webglTexture,e.TEXTURE0+M)}function Z(w,M){let b=i.get(w);w.isCubeDepthTexture!==!0&&w.version>0&&b.__version!==w.version?ke(b,w,M):r.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+M)}let we={[en]:e.REPEAT,[ii]:e.CLAMP_TO_EDGE,[Ah]:e.MIRRORED_REPEAT},Ae={[sr]:e.NEAREST,[$y]:e.NEAREST_MIPMAP_NEAREST,[Yy]:e.NEAREST_MIPMAP_LINEAR,[fr]:e.LINEAR,[qy]:e.LINEAR_MIPMAP_NEAREST,[Al]:e.LINEAR_MIPMAP_LINEAR},$e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function He(w,M){if(M.type===1015&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,we[M.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,we[M.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,we[M.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,Ae[M.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,Ae[M.minFilter]),M.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,$e[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003||M.minFilter!==1005&&M.minFilter!==1008||M.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let b=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function K(w,M){let b=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",C));let Y=M.source,ee=p.get(Y);ee===void 0&&(ee={},p.set(Y,ee));let fe=W(M);if(fe!==w.__cacheKey){ee[fe]===void 0&&(ee[fe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,b=!0),ee[fe].usedTimes++;let ye=ee[w.__cacheKey];ye!==void 0&&(ee[w.__cacheKey].usedTimes--,ye.usedTimes===0&&L(M)),w.__cacheKey=fe,w.__webglTexture=ee[fe].texture}return b}function ne(w,M,b){return Math.floor(Math.floor(w/b)/M)}function oe(w,M,b,Y){let ee=w.updateRanges;if(ee.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,b,Y,M.data);else{ee.sort((ge,Ce)=>ge.start-Ce.start);let fe=0;for(let ge=1;ge<ee.length;ge++){let Ce=ee[fe],ue=ee[ge],De=Ce.start+Ce.count,Fe=ne(ue.start,M.width,4),We=ne(Ce.start,M.width,4);ue.start<=De+1&&Fe===We&&ne(ue.start+ue.count-1,M.width,4)===Fe?Ce.count=Math.max(Ce.count,ue.start+ue.count-Ce.start):(++fe,ee[fe]=ue)}ee.length=fe+1;let ye=r.getParameter(e.UNPACK_ROW_LENGTH),O=r.getParameter(e.UNPACK_SKIP_PIXELS),se=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let ge=0,Ce=ee.length;ge<Ce;ge++){let ue=ee[ge],De=Math.floor(ue.start/4),Fe=Math.ceil(ue.count/4),We=De%M.width,st=Math.floor(De/M.width),U=Fe;r.pixelStorei(e.UNPACK_SKIP_PIXELS,We),r.pixelStorei(e.UNPACK_SKIP_ROWS,st),r.texSubImage2D(e.TEXTURE_2D,0,We,st,U,1,b,Y,M.data)}w.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,ye),r.pixelStorei(e.UNPACK_SKIP_PIXELS,O),r.pixelStorei(e.UNPACK_SKIP_ROWS,se)}}function Ie(w,M,b){let Y=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=e.TEXTURE_3D);let ee=K(w,M),fe=M.source;r.bindTexture(Y,w.__webglTexture,e.TEXTURE0+b);let ye=i.get(fe);if(fe.version!==ye.__version||ee===!0){if(r.activeTexture(e.TEXTURE0+b),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let te=at.getPrimaries(at.workingColorSpace),ae=M.colorSpace===""?null:at.getPrimaries(M.colorSpace),Te=M.colorSpace===""||te===ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}r.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let O=g(M.image,!1,n.maxTextureSize);O=Qe(M,O);let se=a.convert(M.format,M.colorSpace),ge=a.convert(M.type),Ce=_(M.internalFormat,se,ge,M.normalized,M.colorSpace,M.isVideoTexture);He(Y,M);let ue,De=M.mipmaps,Fe=M.isVideoTexture!==!0,We=ye.__version===void 0||ee===!0,st=fe.dataReady,U=R(M,O);if(M.isDepthTexture)Ce=T(M.format===dg,M.type),We&&(Fe?r.texStorage2D(e.TEXTURE_2D,1,Ce,O.width,O.height):r.texImage2D(e.TEXTURE_2D,0,Ce,O.width,O.height,0,se,ge,null));else if(M.isDataTexture)if(De.length>0){Fe&&We&&r.texStorage2D(e.TEXTURE_2D,U,Ce,De[0].width,De[0].height);for(let te=0,ae=De.length;te<ae;te++)ue=De[te],Fe?st&&r.texSubImage2D(e.TEXTURE_2D,te,0,0,ue.width,ue.height,se,ge,ue.data):r.texImage2D(e.TEXTURE_2D,te,Ce,ue.width,ue.height,0,se,ge,ue.data);M.generateMipmaps=!1}else Fe?(We&&r.texStorage2D(e.TEXTURE_2D,U,Ce,O.width,O.height),st&&oe(M,O,se,ge)):r.texImage2D(e.TEXTURE_2D,0,Ce,O.width,O.height,0,se,ge,O.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Fe&&We&&r.texStorage3D(e.TEXTURE_2D_ARRAY,U,Ce,De[0].width,De[0].height,O.depth);for(let te=0,ae=De.length;te<ae;te++)if(ue=De[te],M.format!==1023)if(se!==null)if(Fe){if(st)if(M.layerUpdates.size>0){let Te=gv(ue.width,ue.height,M.format,M.type);for(let Pe of M.layerUpdates){let le=ue.data.subarray(Pe*Te/ue.data.BYTES_PER_ELEMENT,(Pe+1)*Te/ue.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,Pe,ue.width,ue.height,1,se,le)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,O.depth,se,ue.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,te,Ce,ue.width,ue.height,O.depth,0,ue.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?st&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,O.depth,se,ge,ue.data):r.texImage3D(e.TEXTURE_2D_ARRAY,te,Ce,ue.width,ue.height,O.depth,0,se,ge,ue.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Fe&&We&&r.texStorage2D(e.TEXTURE_2D,U,Ce,De[0].width,De[0].height);for(let te=0,ae=De.length;te<ae;te++)ue=De[te],M.format===1023?Fe?st&&r.texSubImage2D(e.TEXTURE_2D,te,0,0,ue.width,ue.height,se,ge,ue.data):r.texImage2D(e.TEXTURE_2D,te,Ce,ue.width,ue.height,0,se,ge,ue.data):se===null?Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?st&&r.compressedTexSubImage2D(e.TEXTURE_2D,te,0,0,ue.width,ue.height,se,ue.data):r.compressedTexImage2D(e.TEXTURE_2D,te,Ce,ue.width,ue.height,0,ue.data)}else if(M.isDataArrayTexture)if(Fe){if(We&&r.texStorage3D(e.TEXTURE_2D_ARRAY,U,Ce,O.width,O.height,O.depth),st)if(M.layerUpdates.size>0){let te=gv(O.width,O.height,M.format,M.type);for(let ae of M.layerUpdates){let Te=O.data.subarray(ae*te/O.data.BYTES_PER_ELEMENT,(ae+1)*te/O.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ae,O.width,O.height,1,se,ge,Te)}M.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,se,ge,O.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ce,O.width,O.height,O.depth,0,se,ge,O.data);else if(M.isData3DTexture)Fe?(We&&r.texStorage3D(e.TEXTURE_3D,U,Ce,O.width,O.height,O.depth),st&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,se,ge,O.data)):r.texImage3D(e.TEXTURE_3D,0,Ce,O.width,O.height,O.depth,0,se,ge,O.data);else if(M.isFramebufferTexture){if(We)if(Fe)r.texStorage2D(e.TEXTURE_2D,U,Ce,O.width,O.height);else{let te=O.width,ae=O.height;for(let Te=0;Te<U;Te++)r.texImage2D(e.TEXTURE_2D,Te,Ce,te,ae,0,se,ge,null),te>>=1,ae>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let te=e.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),O.parentNode!==te){te.appendChild(O),f.add(M),te.onpaint=ae=>{let Te=ae.changedElements;for(let Pe of f)Te.includes(Pe.image)&&(Pe.needsUpdate=!0)},te.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,O);else{let ae=e.RGBA,Te=e.RGBA,Pe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,ae,Te,Pe,O)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(De.length>0){if(Fe&&We){let te=Ke(De[0]);r.texStorage2D(e.TEXTURE_2D,U,Ce,te.width,te.height)}for(let te=0,ae=De.length;te<ae;te++)ue=De[te],Fe?st&&r.texSubImage2D(e.TEXTURE_2D,te,0,0,se,ge,ue):r.texImage2D(e.TEXTURE_2D,te,Ce,se,ge,ue);M.generateMipmaps=!1}else if(Fe){if(We){let te=Ke(O);r.texStorage2D(e.TEXTURE_2D,U,Ce,te.width,te.height)}st&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,se,ge,O)}else r.texImage2D(e.TEXTURE_2D,0,Ce,se,ge,O);d(M)&&m(Y),ye.__version=fe.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ke(w,M,b){if(M.image.length!==6)return;let Y=K(w,M),ee=M.source;r.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+b);let fe=i.get(ee);if(ee.version!==fe.__version||Y===!0){r.activeTexture(e.TEXTURE0+b);let ye=at.getPrimaries(at.workingColorSpace),O=M.colorSpace===""?null:at.getPrimaries(M.colorSpace),se=M.colorSpace===""||ye===O?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ge=M.isCompressedTexture||M.image[0].isCompressedTexture,Ce=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let le=0;le<6;le++)!ge&&!Ce?ue[le]=g(M.image[le],!0,n.maxCubemapSize):ue[le]=Ce?M.image[le].image:M.image[le],ue[le]=Qe(M,ue[le]);let De=ue[0],Fe=a.convert(M.format,M.colorSpace),We=a.convert(M.type),st=_(M.internalFormat,Fe,We,M.normalized,M.colorSpace),U=M.isVideoTexture!==!0,te=fe.__version===void 0||Y===!0,ae=ee.dataReady,Te=R(M,De);He(e.TEXTURE_CUBE_MAP,M);let Pe;if(ge){U&&te&&r.texStorage2D(e.TEXTURE_CUBE_MAP,Te,st,De.width,De.height);for(let le=0;le<6;le++){Pe=ue[le].mipmaps;for(let Ee=0;Ee<Pe.length;Ee++){let Ue=Pe[Ee];M.format===1023?U?ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee,0,0,Ue.width,Ue.height,Fe,We,Ue.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee,st,Ue.width,Ue.height,0,Fe,We,Ue.data):Fe===null?Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ae&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee,0,0,Ue.width,Ue.height,Fe,Ue.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee,st,Ue.width,Ue.height,0,Ue.data)}}}else{if(Pe=M.mipmaps,U&&te){Pe.length>0&&Te++;let le=Ke(ue[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Te,st,le.width,le.height)}for(let le=0;le<6;le++)if(Ce){U?ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ue[le].width,ue[le].height,Fe,We,ue[le].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,st,ue[le].width,ue[le].height,0,Fe,We,ue[le].data);for(let Ee=0;Ee<Pe.length;Ee++){let Ue=Pe[Ee].image[le].image;U?ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee+1,0,0,Ue.width,Ue.height,Fe,We,Ue.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee+1,st,Ue.width,Ue.height,0,Fe,We,Ue.data)}}else{U?ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Fe,We,ue[le]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,st,Fe,We,ue[le]);for(let Ee=0;Ee<Pe.length;Ee++){let Ue=Pe[Ee];U?ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee+1,0,0,Fe,We,Ue.image[le]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee+1,st,Fe,We,Ue.image[le])}}}d(M)&&m(e.TEXTURE_CUBE_MAP),fe.__version=ee.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function me(w,M,b,Y,ee,fe){let ye=a.convert(b.format,b.colorSpace),O=a.convert(b.type),se=_(b.internalFormat,ye,O,b.normalized,b.colorSpace),ge=i.get(M),Ce=i.get(b);if(Ce.__renderTarget=M,!ge.__hasExternalTextures){let ue=Math.max(1,M.width>>fe),De=Math.max(1,M.height>>fe);ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?r.texImage3D(ee,fe,se,ue,De,M.depth,0,ye,O,null):r.texImage2D(ee,fe,se,ue,De,0,ye,O,null)}r.bindFramebuffer(e.FRAMEBUFFER,w),N(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,ee,Ce.__webglTexture,0,Be(M)):(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,ee,Ce.__webglTexture,fe),r.bindFramebuffer(e.FRAMEBUFFER,null)}function Ye(w,M,b){if(e.bindRenderbuffer(e.RENDERBUFFER,w),M.depthBuffer){let Y=M.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,fe=T(M.stencilBuffer,ee),ye=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;N(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Be(M),fe,M.width,M.height):b?e.renderbufferStorageMultisample(e.RENDERBUFFER,Be(M),fe,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,fe,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,w)}else{let Y=M.textures;for(let ee=0;ee<Y.length;ee++){let fe=Y[ee],ye=a.convert(fe.format,fe.colorSpace),O=a.convert(fe.type),se=_(fe.internalFormat,ye,O,fe.normalized,fe.colorSpace);N(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Be(M),se,M.width,M.height):b?e.renderbufferStorageMultisample(e.RENDERBUFFER,Be(M),se,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,se,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function re(w,M,b){let Y=M.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(M.depthTexture);if(ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,M.depthTexture.addEventListener("dispose",C)),ee.__webglTexture===void 0){ee.__webglTexture=e.createTexture(),r.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),He(e.TEXTURE_CUBE_MAP,M.depthTexture);let ge=a.convert(M.depthTexture.format),Ce=a.convert(M.depthTexture.type),ue;M.depthTexture.format===1026?ue=e.DEPTH_COMPONENT24:M.depthTexture.format===1027&&(ue=e.DEPTH24_STENCIL8);for(let De=0;De<6;De++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ue,M.width,M.height,0,ge,Ce,null)}}else j(M.depthTexture,0);let fe=ee.__webglTexture,ye=Be(M),O=Y?e.TEXTURE_CUBE_MAP_POSITIVE_X+b:e.TEXTURE_2D,se=M.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===1026)N(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,O,fe,0,ye):e.framebufferTexture2D(e.FRAMEBUFFER,se,O,fe,0);else if(M.depthTexture.format===1027)N(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,O,fe,0,ye):e.framebufferTexture2D(e.FRAMEBUFFER,se,O,fe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q(w){let M=i.get(w),b=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Y}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(b)for(let Y=0;Y<6;Y++)re(M.__webglFramebuffer[Y],w,Y);else{let Y=w.texture.mipmaps;Y&&Y.length>0?re(M.__webglFramebuffer[0],w,0):re(M.__webglFramebuffer,w,0)}else if(b){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(r.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=e.createRenderbuffer(),Ye(M.__webglDepthbuffer[Y],w,!1);else{let ee=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,fe)}}else{let Y=w.texture.mipmaps;if(Y&&Y.length>0?r.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Ye(M.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,fe)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(w,M,b){let Y=i.get(w);M!==void 0&&me(Y.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),b!==void 0&&Q(w)}function Se(w){let M=w.texture,b=i.get(w),Y=i.get(M);w.addEventListener("dispose",y);let ee=w.textures,fe=w.isWebGLCubeRenderTarget===!0,ye=ee.length>1;if(ye||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=M.version,s.memory.textures++),fe){b.__webglFramebuffer=[];for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0){b.__webglFramebuffer[O]=[];for(let se=0;se<M.mipmaps.length;se++)b.__webglFramebuffer[O][se]=e.createFramebuffer()}else b.__webglFramebuffer[O]=e.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){b.__webglFramebuffer=[];for(let O=0;O<M.mipmaps.length;O++)b.__webglFramebuffer[O]=e.createFramebuffer()}else b.__webglFramebuffer=e.createFramebuffer();if(ye)for(let O=0,se=ee.length;O<se;O++){let ge=i.get(ee[O]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),s.memory.textures++)}if(w.samples>0&&N(w)===!1){b.__webglMultisampledFramebuffer=e.createFramebuffer(),b.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let O=0;O<ee.length;O++){let se=ee[O];b.__webglColorRenderbuffer[O]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,b.__webglColorRenderbuffer[O]);let ge=a.convert(se.format,se.colorSpace),Ce=a.convert(se.type),ue=_(se.internalFormat,ge,Ce,se.normalized,se.colorSpace,w.isXRRenderTarget===!0),De=Be(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,De,ue,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+O,e.RENDERBUFFER,b.__webglColorRenderbuffer[O])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(b.__webglDepthRenderbuffer=e.createRenderbuffer(),Ye(b.__webglDepthRenderbuffer,w,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(fe){r.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),He(e.TEXTURE_CUBE_MAP,M);for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)me(b.__webglFramebuffer[O][se],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,se);else me(b.__webglFramebuffer[O],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);d(M)&&m(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(ye){for(let O=0,se=ee.length;O<se;O++){let ge=ee[O],Ce=i.get(ge),ue=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ue=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(ue,Ce.__webglTexture),He(ue,ge),me(b.__webglFramebuffer,w,ge,e.COLOR_ATTACHMENT0+O,ue,0),d(ge)&&m(ue)}r.unbindTexture()}else{let O=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(O=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(O,Y.__webglTexture),He(O,M),M.mipmaps&&M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)me(b.__webglFramebuffer[se],w,M,e.COLOR_ATTACHMENT0,O,se);else me(b.__webglFramebuffer,w,M,e.COLOR_ATTACHMENT0,O,0);d(M)&&m(O),r.unbindTexture()}w.depthBuffer&&Q(w)}function Me(w){let M=w.textures;for(let b=0,Y=M.length;b<Y;b++){let ee=M[b];if(d(ee)){let fe=S(w),ye=i.get(ee).__webglTexture;r.bindTexture(fe,ye),m(fe),r.unbindTexture()}}}let Le=[],Oe=[];function Ge(w){if(w.samples>0){if(N(w)===!1){let M=w.textures,b=w.width,Y=w.height,ee=e.COLOR_BUFFER_BIT,fe=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=i.get(w),O=M.length>1;if(O)for(let ge=0;ge<M.length;ge++)r.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let se=w.texture.mipmaps;se&&se.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=e.STENCIL_BUFFER_BIT)),O){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let Ce=i.get(M[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ce,0)}e.blitFramebuffer(0,0,b,Y,0,0,b,Y,ee,e.NEAREST),l===!0&&(Le.length=0,Oe.length=0,Le.push(e.COLOR_ATTACHMENT0+ge),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(Le.push(fe),Oe.push(fe),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Oe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),O)for(let ge=0;ge<M.length;ge++){r.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let Ce=i.get(M[ge]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,Ce,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Be(w){return Math.min(n.maxSamples,w.samples)}function N(w){let M=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function mt(w){let M=s.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Qe(w,M){let b=w.colorSpace,Y=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||b!=="srgb-linear"&&b!==""&&(at.getTransfer(b)==="srgb"?(Y!==1023||ee!==1009)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",b)),M}function Ke(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(u.width=w.naturalWidth||w.width,u.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(u.width=w.displayWidth,u.height=w.displayHeight):(u.width=w.width,u.height=w.height),u}this.allocateTextureUnit=J,this.resetTextureUnits=$,this.getTextureUnits=F,this.setTextureUnits=H,this.setTexture2D=j,this.setTexture2DArray=k,this.setTexture3D=G,this.setTextureCube=Z,this.rebindTextures=ce,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=me,this.useMultisampledRTT=N,this.isReversedDepthBuffer=function(){return r.buffers.depth.getReversed()}}function vE(e,t){function r(i,n=""){let a,s=at.getTransfer(n);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(s==="srgb")if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===36196||i===37492)return s==="srgb"?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===37808)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===36492)return s==="srgb"?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?e.UNSIGNED_INT_24_8:e[i]===void 0?null:e[i]}return{convert:r}}var _E=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yE=`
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

}`,xE=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Vg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new si({vertexShader:_E,fragmentShader:yE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new pd(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},SE=class extends wn{constructor(e,t){super();let r=this,i=null,n=1,a=null,s="local-floor",o=1,l=null,u=null,h=null,f=null,c=null,p=null,v=typeof XRWebGLBinding<"u",x=new xE,g={},d=t.getContextAttributes(),m=null,S=null,_=[],T=[],R=new _e,C=null,y=null,A=new Fr;A.viewport=new Pt;let L=new Fr;L.viewport=new Pt;let P=[A,L],z=new sS,$=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=_[K];return ne===void 0&&(ne=new kh,_[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=_[K];return ne===void 0&&(ne=new kh,_[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=_[K];return ne===void 0&&(ne=new kh,_[K]=ne),ne.getHandSpace()};function H(K){let ne=T.indexOf(K.inputSource);if(ne===-1)return;let oe=_[ne];oe!==void 0&&(oe.update(K.inputSource,K.frame,l||a),oe.dispatchEvent({type:K.type,data:K.inputSource}))}function J(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",W);for(let K=0;K<_.length;K++){let ne=T[K];ne!==null&&(T[K]=null,_[K].disconnect(ne))}$=null,F=null,x.reset();for(let K in g)delete g[K];if(e.setRenderTarget(m),c=null,f=null,h=null,i=null,S=null,He.stop(),r.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),y!==null){let K=y.camera;K.fov=y.fov,K.zoom=y.zoom,K.updateProjectionMatrix(),y=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){n=K,r.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,r.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f===null?c:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",J),i.addEventListener("inputsourceschange",W),d.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,oe=null,Ie=null;d.depth&&(Ie=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=d.stencil?dg:Us,oe=d.stencil?hg:Tn);let ke={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:n};h=this.getBinding(),f=h.createProjectionLayer(ke),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new $r(f.textureWidth,f.textureHeight,{format:Is,type:tn,depthTexture:new Ws(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:n};c=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),S=new $r(c.framebufferWidth,c.framebufferHeight,{format:Is,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(s),He.setContext(i),He.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(K){for(let ne=0;ne<K.removed.length;ne++){let oe=K.removed[ne],Ie=T.indexOf(oe);Ie>=0&&(T[Ie]=null,_[Ie].disconnect(oe))}for(let ne=0;ne<K.added.length;ne++){let oe=K.added[ne],Ie=T.indexOf(oe);if(Ie===-1){for(let me=0;me<_.length;me++)if(me>=T.length){T.push(oe),Ie=me;break}else if(T[me]===null){T[me]=oe,Ie=me;break}if(Ie===-1)break}let ke=_[Ie];ke&&ke.connect(oe)}}let j=new D,k=new D;function G(K,ne,oe){j.setFromMatrixPosition(ne.matrixWorld),k.setFromMatrixPosition(oe.matrixWorld);let Ie=j.distanceTo(k),ke=ne.projectionMatrix.elements,me=oe.projectionMatrix.elements,Ye=ke[14]/(ke[10]-1),re=ke[14]/(ke[10]+1),Q=(ke[9]+1)/ke[5],ce=(ke[9]-1)/ke[5],Se=(ke[8]-1)/ke[0],Me=(me[8]+1)/me[0],Le=Ye*Se,Oe=Ye*Me,Ge=Ie/(-Se+Me),Be=Ge*-Se;if(ne.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Be),K.translateZ(Ge),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ke[10]===-1)K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let N=Ye+Ge,mt=re+Ge,Qe=Le-Be,Ke=Oe+(Ie-Be),w=Q*re/mt*N,M=ce*re/mt*N;K.projectionMatrix.makePerspective(Qe,Ke,w,M,N,mt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Z(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ne=K.near,oe=K.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),z.near=L.near=A.near=ne,z.far=L.far=A.far=oe,($!==z.near||F!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),$=z.near,F=z.far),z.layers.mask=K.layers.mask|6,A.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let Ie=K.parent,ke=z.cameras;Z(z,Ie);for(let me=0;me<ke.length;me++)Z(ke[me],Ie);ke.length===2?G(z,A,L):z.projectionMatrix.copy(A.projectionMatrix),y===null&&K.isPerspectiveCamera&&(y={camera:K,fov:K.fov,zoom:K.zoom}),we(K,z,Ie)};function we(K,ne,oe){oe===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(oe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ph*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(f!==null||c!==null)return o},this.setFoveation=function(K){o=K,f!==null&&(f.fixedFoveation=K),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(K){return g[K]};let Ae=null;function $e(K,ne){if(u=ne.getViewerPose(l||a),p=ne,u!==null){let oe=u.views;c!==null&&(e.setRenderTargetFramebuffer(S,c.framebuffer),e.setRenderTarget(S));let Ie=!1;oe.length!==z.cameras.length&&(z.cameras.length=0,Ie=!0);for(let me=0;me<oe.length;me++){let Ye=oe[me],re=null;if(c!==null)re=c.getViewport(Ye);else{let ce=h.getViewSubImage(f,Ye);re=ce.viewport,me===0&&(e.setRenderTargetTextures(S,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(S))}let Q=P[me];Q===void 0&&(Q=new Fr,Q.layers.enable(me),Q.viewport=new Pt,P[me]=Q),Q.matrix.fromArray(Ye.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ye.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(re.x,re.y,re.width,re.height),me===0&&(z.matrix.copy(Q.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ie===!0&&z.cameras.push(Q)}let ke=i.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=r.getBinding();let me=h.getDepthInformation(oe[0]);me&&me.isValid&&me.texture&&x.init(me,i.renderState)}if(ke&&ke.includes("camera-access")&&v){e.state.unbindTexture(),h=r.getBinding();for(let me=0;me<oe.length;me++){let Ye=oe[me].camera;if(Ye){let re=g[Ye];re||(re=new Vg,g[Ye]=re);let Q=h.getCameraImage(Ye);re.sourceTexture=Q}}}}for(let oe=0;oe<_.length;oe++){let Ie=T[oe],ke=_[oe];Ie!==null&&ke!==void 0&&ke.update(Ie,ne,l||a)}Ae&&Ae(K,ne),ne.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ne}),p=null}let He=new vv;He.setAnimationLoop($e),this.setAnimationLoop=function(K){Ae=K},this.dispose=function(){}}},ME=new wt,Xv=new je;Xv.set(-1,0,0,0,1,0,0,0,1);function EE(e,t){function r(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,sv(e)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function n(g,d,m,S,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(g,d):d.isMeshLambertMaterial?(a(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(g,d),f(g,d)):d.isMeshPhongMaterial?(a(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(g,d),c(g,d),d.isMeshPhysicalMaterial&&p(g,d,_)):d.isMeshMatcapMaterial?(a(g,d),v(g,d)):d.isMeshDepthMaterial?a(g,d):d.isMeshDistanceMaterial?(a(g,d),x(g,d)):d.isMeshNormalMaterial?a(g,d):d.isLineBasicMaterial?(s(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,m,S):d.isSpriteMaterial?u(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,r(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,r(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,r(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===1&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,r(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===1&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,r(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,r(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,r(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let m=t.get(d),S=m.envMap,_=m.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(ME.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xv),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,r(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,r(d.aoMap,g.aoMapTransform))}function s(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,r(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,m,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*m,g.scale.value=S*.5,d.map&&(g.map.value=d.map,r(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,r(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,r(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,r(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function c(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,r(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,r(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,m){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,r(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,r(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,r(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,r(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,r(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===1&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,r(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,r(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,r(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,r(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,r(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,r(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,r(d.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let m=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function TE(e,t,r,i){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){let R=T.program;i.uniformBlockBinding(_,R)}function u(_,T){let R=n[_.id];R===void 0&&(g(_),R=h(_),n[_.id]=R,_.addEventListener("dispose",m));let C=T.program;i.updateUBOMapping(_,C);let y=t.render.frame;a[_.id]!==y&&(c(_),a[_.id]=y)}function h(_){let T=f();_.__bindingPointIndex=T;let R=e.createBuffer(),C=_.__size,y=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,C,y),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,R),R}function f(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(_){let T=n[_.id],R=_.uniforms,C=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let y=0,A=R.length;y<A;y++){let L=R[y];if(Array.isArray(L))for(let P=0,z=L.length;P<z;P++)p(L[P],y,P,C);else p(L,y,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(_,T,R,C){if(x(_,T,R,C)===!0){let y=_.__offset,A=_.value;if(Array.isArray(A)){let L=0;for(let P=0;P<A.length;P++){let z=A[P],$=d(z);v(z,_.__data,L),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(A,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,y,_.__data)}}function v(_,T,R){typeof _=="number"||typeof _=="boolean"?T[0]=_:_.isMatrix3?(T[0]=_.elements[0],T[1]=_.elements[1],T[2]=_.elements[2],T[3]=0,T[4]=_.elements[3],T[5]=_.elements[4],T[6]=_.elements[5],T[7]=0,T[8]=_.elements[6],T[9]=_.elements[7],T[10]=_.elements[8],T[11]=0):ArrayBuffer.isView(_)?T.set(new _.constructor(_.buffer,_.byteOffset,T.length)):_.toArray(T,R)}function x(_,T,R,C){let y=_.value,A=T+"_"+R;if(C[A]===void 0)return C[A]=typeof y=="number"||typeof y=="boolean"?y:ArrayBuffer.isView(y)?y.slice():y.clone(),!0;{let L=C[A];if(typeof y=="number"||typeof y=="boolean"){if(L!==y)return C[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(L.equals(y)===!1)return L.copy(y),!0}}return!1}function g(_){let T=_.uniforms,R=0;for(let y=0,A=T.length;y<A;y++){let L=Array.isArray(T[y])?T[y]:[T[y]];for(let P=0,z=L.length;P<z;P++){let $=L[P],F=Array.isArray($.value)?$.value:[$.value];for(let H=0,J=F.length;H<J;H++){let W=F[H],j=d(W),k=R%16,G=k%j.boundary,Z=k+G;R+=G,Z!==0&&16-Z<j.storage&&(R+=16-Z),$.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=R,R+=j.storage}}}let C=R%16;return C>0&&(R+=16-C),_.__size=R,_.__cache={},this}function d(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),T}function m(_){let T=_.target;T.removeEventListener("dispose",m);let R=s.indexOf(T.__bindingPointIndex);s.splice(R,1),e.deleteBuffer(n[T.id]),delete n[T.id],delete a[T.id]}function S(){for(let _ in n)e.deleteBuffer(n[_]);s=[],n={},a={}}return{bind:l,update:u,dispose:S}}var wE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function AE(){return ui===null&&(ui=new kg(wE,16,16,Cl,rn),ui.name="DFG_LUT",ui.minFilter=fr,ui.magFilter=fr,ui.wrapS=ii,ui.wrapT=ii,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var RE=class{constructor(e={}){let{canvas:t=Gx(),context:r=null,depth:i=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:c=tn}=e;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=a;let v=c,x=new Set([mg,pg,fg]),g=new Set([tn,Tn,lg,hg,ug,cg]),d=new Uint32Array(4),m=new Int32Array(4),S=new D,_=null,T=null,R=[],C=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,P=null,z=null,$=null,F=null;this._outputColorSpace=pr;let H=0,J=0,W=null,j=-1,k=null,G=new Pt,Z=new Pt,we=null,Ae=new Ze(0),$e=0,He=t.width,K=t.height,ne=1,oe=null,Ie=null,ke=new Pt(0,0,He,K),me=new Pt(0,0,He,K),Ye=!1,re=new rd,Q=!1,ce=!1,Se=new wt,Me=new D,Le=new Pt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Be(){return W===null?ne:1}let N=r;function mt(E,I){return t.getContext(E,I)}let Qe,Ke,w,M,b,Y,ee,fe,ye,O,se,ge,Ce,ue,De,Fe,We,st,U,te,ae,Te,Pe;try{let E={alpha:!0,depth:i,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r186"),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ct,!1),t.addEventListener("webglcontextcreationerror",rt,!1),N===null){let I="webgl2";if(N=mt(I,E),N===null)throw mt(I)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(E){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",rt,!1),lt("WebGLRenderer: "+E.message),E}function le(){Qe=new AS(N),Qe.init(),ae=new vE(N,Qe),Ke=new gS(N,Qe,e,ae),w=new mE(N,Qe),Ke.reversedDepthBuffer&&f&&w.buffers.depth.setReversed(!0),z=N.createFramebuffer(),$=N.createFramebuffer(),F=N.createFramebuffer(),M=new bS(N),b=new tE,Y=new gE(N,Qe,w,b,Ke,ae,M),ee=new wS(A),fe=new hS(N),Te=new pS(N,fe),ye=new RS(N,fe,M,Te),O=new LS(N,ye,fe,Te,M),st=new PS(N,Ke,Y),De=new vS(b),se=new eE(A,ee,Qe,Ke,Te,De),ge=new EE(A,b),Ce=new iE,ue=new uE(Qe),We=new fS(A,ee,w,O,p,o),Fe=new pE(A,O,Ke),Pe=new TE(N,M,Ke,w),U=new mS(N,Qe,M),te=new CS(N,Qe,M),M.programs=se.programs,A.capabilities=Ke,A.extensions=Qe,A.properties=b,A.renderLists=Ce,A.shadowMap=Fe,A.state=w,A.info=M}v!==1009&&(y=new DS(v,t.width,t.height,s,i,n));let Ee=new SE(A,N);this.xr=Ee,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Qe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Qe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E!==void 0&&(ne=E,this.setSize(He,K,!1))},this.getSize=function(E){return E.set(He,K)},this.setSize=function(E,I,q=!0){Ee.isPresenting?Xe("WebGLRenderer: Can't change size while VR device is presenting."):(He=E,K=I,t.width=Math.floor(E*ne),t.height=Math.floor(I*ne),q===!0&&(t.style.width=E+"px",t.style.height=I+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,E,I))},this.getDrawingBufferSize=function(E){return E.set(He*ne,K*ne).floor()},this.setDrawingBufferSize=function(E,I,q){He=E,K=I,ne=q,t.width=Math.floor(E*q),t.height=Math.floor(I*q),this.setViewport(0,0,E,I)},this.setEffects=function(E){if(v===1009)lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");else{if(E){for(let I=0;I<E.length;I++)if(E[I].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(E||[])}},this.getCurrentViewport=function(E){return E.copy(G)},this.getViewport=function(E){return E.copy(ke)},this.setViewport=function(E,I,q,X){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,I,q,X),w.viewport(G.copy(ke).multiplyScalar(ne).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,I,q,X){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,I,q,X),w.scissor(Z.copy(me).multiplyScalar(ne).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(E){w.setScissorTest(Ye=E)},this.setOpaqueSort=function(E){oe=E},this.setTransparentSort=function(E){Ie=E},this.getClearColor=function(E){return E.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(E=!0,I=!0,q=!0){let X=0;if(E){let V=!1;if(W!==null){let pe=W.texture.format;V=x.has(pe)}if(V){let pe=W.texture.type,B=g.has(pe),ie=We.getClearColor(),he=We.getClearAlpha(),ve=ie.r,ze=ie.g,Ve=ie.b;B?(d[0]=ve,d[1]=ze,d[2]=Ve,d[3]=he,N.clearBufferuiv(N.COLOR,0,d)):(m[0]=ve,m[1]=ze,m[2]=Ve,m[3]=he,N.clearBufferiv(N.COLOR,0,m))}else X|=N.COLOR_BUFFER_BIT}I&&(X|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",rt,!1),We.dispose(),Ce.dispose(),ue.dispose(),b.dispose(),ee.dispose(),O.dispose(),Te.dispose(),Pe.dispose(),se.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",lu),Ee.removeEventListener("sessionend",hi),Li.stop()};function Ue(E){E.preventDefault(),vg("WebGLRenderer: Context Lost."),L=!0}function Ct(){vg("WebGLRenderer: Context Restored."),L=!1;let E=M.autoReset,I=Fe.enabled,q=Fe.autoUpdate,X=Fe.needsUpdate,V=Fe.type;le(),M.autoReset=E,Fe.enabled=I,Fe.autoUpdate=q,Fe.needsUpdate=X,Fe.type=V}function rt(E){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function wr(E){let I=E.target;I.removeEventListener("dispose",wr),kr(I)}function kr(E){Ud(E),b.remove(E)}function Ud(E){let I=b.get(E).programs;I!==void 0&&(I.forEach(function(q){se.releaseProgram(q)}),E.isShaderMaterial&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,q,X,V,pe){I===null&&(I=Oe);let B=V.isMesh&&V.matrixWorld.determinantAffine()<0,ie=so(E,I,q,X,V);w.setMaterial(X,B);let he=q.index,ve=1;if(X.wireframe===!0){if(he=ye.getWireframeAttribute(q),he===void 0)return;ve=2}let ze=q.drawRange,Ve=q.attributes.position,Re=ze.start*ve,et=(ze.start+ze.count)*ve;pe!==null&&(Re=Math.max(Re,pe.start*ve),et=Math.min(et,(pe.start+pe.count)*ve)),he===null?Ve!=null&&(Re=Math.max(Re,0),et=Math.min(et,Ve.count)):(Re=Math.max(Re,0),et=Math.min(et,he.count));let nt=et-Re;if(nt<0||nt===1/0)return;Te.setup(V,X,ie,q,he);let dt,it=U;if(he!==null&&(dt=fe.get(he),it=te,it.setIndex(dt)),V.isMesh)X.wireframe===!0?(w.setLineWidth(X.wireframeLinewidth*Be()),it.setMode(N.LINES)):it.setMode(N.TRIANGLES);else if(V.isLine){let It=X.linewidth;It===void 0&&(It=1),w.setLineWidth(It*Be()),V.isLineSegments?it.setMode(N.LINES):V.isLineLoop?it.setMode(N.LINE_LOOP):it.setMode(N.LINE_STRIP)}else V.isPoints?it.setMode(N.POINTS):V.isSprite&&it.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))it.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let It=V._multiDrawStarts,Ne=V._multiDrawCounts,Lt=V._multiDrawCount,tr=he?fe.get(he).bytesPerElement:1,yt=b.get(X).currentProgram.getUniforms();for(let kt=0;kt<Lt;kt++)yt.setValue(N,"_gl_DrawID",kt),it.render(It[kt]/tr,Ne[kt])}else if(V.isInstancedMesh)it.renderInstances(Re,nt,V.count);else if(q.isInstancedBufferGeometry){let It=q._maxInstanceCount===void 0?1/0:q._maxInstanceCount,Ne=Math.min(q.instanceCount,It);it.renderInstances(Re,nt,Ne)}else it.render(Re,nt)};function ro(E,I,q,X){P!==null&&E.isNodeMaterial&&P.setObject(X,E),Q===!0&&De.setState(E,q,!1),E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,Un(E,I,X),E.side=0,E.needsUpdate=!0,Un(E,I,X),E.side=2):Un(E,I,X)}this.compile=function(E,I,q=null){q===null&&(q=E),P!==null&&P.renderStart(E,I,q),T=ue.get(q),T.init(I),C.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),ce=this.localClippingEnabled,Q=De.init(this.clippingPlanes,ce),Q===!0&&De.setGlobalState(this.clippingPlanes,I),P!==null&&Fe.render(T.state.shadowsArray,q,I);let X=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pe=V.material;if(pe)if(Array.isArray(pe))for(let B=0;B<pe.length;B++){let ie=pe[B];ro(ie,q,I,V),X.add(ie)}else ro(pe,q,I,V),X.add(pe)}),T=C.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(E,I,q=null){let X=this.compile(E,I,q);return new Promise(V=>{function pe(){X.forEach(function(B){let ie=b.get(B).currentProgram;(ie===void 0||ie.isReady())&&X.delete(B)}),X.size===0?V(E):setTimeout(pe,10)}Qe.get("KHR_parallel_shader_compile")===null?setTimeout(pe,10):pe()})};let Pi=null;function io(E){Pi&&Pi(E)}function lu(){Li.stop()}function hi(){Li.start()}let Li=new vv;Li.setAnimationLoop(io),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(E){Pi=E,Ee.setAnimationLoop(E),E===null?Li.stop():Li.start()},Ee.addEventListener("sessionstart",lu),Ee.addEventListener("sessionend",hi),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(E,I);let q=Ee.enabled===!0&&Ee.isPresenting===!0,X=y!==null&&(W===null||q)&&y.begin(A,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(I),I=Ee.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,I,W),T=ue.get(E,C.length),T.init(I),T.state.textureUnits=Y.getTextureUnits(),C.push(T),Se.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),re.setFromProjectionMatrix(Se,ha,I.reversedDepth),ce=this.localClippingEnabled,Q=De.init(this.clippingPlanes,ce),_=Ce.get(E,R.length),_.init(),R.push(_),Ee.enabled===!0&&Ee.isPresenting===!0){let pe=A.xr.getDepthSensingMesh();pe!==null&&za(pe,I,-1/0,A.sortObjects)}za(E,I,0,A.sortObjects),_.finish(),P!==null&&P.updateLights(T.state.lightsArray),A.sortObjects===!0&&_.sort(oe,Ie),Ge=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Ge&&We.addToRenderList(_,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Q===!0&&De.beginShadows();let V=T.state.shadowsArray;if(Fe.render(V,E,I),Q===!0&&De.endShadows(),(X&&y.hasRenderPass())===!1){let pe=_.opaque,B=_.transmissive;if(T.setupLights(),I.isArrayCamera){let ie=I.cameras;if(B.length>0)for(let he=0,ve=ie.length;he<ve;he++){let ze=ie[he];no(pe,B,E,ze)}Ge&&We.render(E);for(let he=0,ve=ie.length;he<ve;he++){let ze=ie[he];uu(_,E,ze,ze.viewport)}}else B.length>0&&no(pe,B,E,I),Ge&&We.render(E),uu(_,E,I)}W!==null&&J===0&&(Y.updateMultisampleRenderTarget(W),Y.updateRenderTargetMipmap(W)),X&&y.end(A),E.isScene===!0&&E.onAfterRender(A,E,I),Te.resetDefaultState(),j=-1,k=null,C.pop(),C.length>0?(T=C[C.length-1],Y.setTextureUnits(T.state.textureUnits),Q===!0&&De.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,R.pop(),_=R.length>0?R[R.length-1]:null,P!==null&&P.renderEnd()};function za(E,I,q,X){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLightProbeGrid)T.pushLightProbeGrid(E);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(re)){X&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);let pe=O.update(E),B=E.material;B.visible&&_.push(E,pe,B,q,Le.z,null,I)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(re))){let pe=O.update(E),B=E.material;if(X&&(E.boundingSphere===void 0?(pe.boundingSphere===null&&pe.computeBoundingSphere(),Le.copy(pe.boundingSphere.center)):(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(B)){let ie=pe.groups;for(let he=0,ve=ie.length;he<ve;he++){let ze=ie[he],Ve=B[ze.materialIndex];Ve&&Ve.visible&&_.push(E,pe,Ve,q,Le.z,ze,I)}}else B.visible&&_.push(E,pe,B,q,Le.z,null,I)}}let V=E.children;for(let pe=0,B=V.length;pe<B;pe++)za(V[pe],I,q,X)}function uu(E,I,q,X){let{opaque:V,transmissive:pe,transparent:B}=E;T.setupLightsView(q),Q===!0&&De.setGlobalState(A.clippingPlanes,q),X&&w.viewport(G.copy(X)),V.length>0&&Ar(V,I,q),pe.length>0&&Ar(pe,I,q),B.length>0&&Ar(B,I,q),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function no(E,I,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let Ve=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new $r(1,1,{generateMipmaps:!0,type:Ve?rn:tn,minFilter:Al,samples:Math.max(4,Ke.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let V=T.state.transmissionRenderTarget[X.id],pe=X.viewport||G;V.setSize(pe.z*A.transmissionResolutionScale,pe.w*A.transmissionResolutionScale);let B=A.getRenderTarget(),ie=A.getActiveCubeFace(),he=A.getActiveMipmapLevel();A.setRenderTarget(V),A.getClearColor(Ae),$e=A.getClearAlpha(),$e<1&&A.setClearColor(16777215,.5),A.clear(),Ge&&We.render(q);let ve=A.toneMapping;A.toneMapping=0;let ze=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),Q===!0&&De.setGlobalState(A.clippingPlanes,X),Ar(E,q,X),Y.updateMultisampleRenderTarget(V),Y.updateRenderTargetMipmap(V),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Re=0,et=I.length;Re<et;Re++){let{object:nt,geometry:dt,material:it,group:It}=I[Re];if(it.side===2&&nt.layers.test(X.layers)){let Ne=it.side;it.side=1,it.needsUpdate=!0,ka(nt,q,X,dt,it,It),it.side=Ne,it.needsUpdate=!0,Ve=!0}}Ve===!0&&(Y.updateMultisampleRenderTarget(V),Y.updateRenderTargetMipmap(V))}A.setRenderTarget(B,ie,he),A.setClearColor(Ae,$e),ze!==void 0&&(X.viewport=ze),A.toneMapping=ve}function Ar(E,I,q){let X=I.isScene===!0?I.overrideMaterial:null;for(let V=0,pe=E.length;V<pe;V++){let B=E[V],{object:ie,geometry:he,group:ve}=B,ze=B.material;ze.allowOverride===!0&&X!==null&&(ze=X),ie.layers.test(q.layers)&&ka(ie,I,q,he,ze,ve)}}function ka(E,I,q,X,V,pe){P!==null&&V.isNodeMaterial&&P.setObject(E,V),E.onBeforeRender(A,I,q,X,V,pe),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,I,q,X,E,pe),V.transparent===!0&&V.side===2&&V.forceSinglePass===!1?(V.side=1,V.needsUpdate=!0,A.renderBufferDirect(q,I,X,V,E,pe),V.side=0,V.needsUpdate=!0,A.renderBufferDirect(q,I,X,V,E,pe),V.side=2):A.renderBufferDirect(q,I,X,V,E,pe),E.onAfterRender(A,I,q,X,V,pe)}function Un(E,I,q){I.isScene!==!0&&(I=Oe);let X=b.get(E),V=T.state.lights,pe=T.state.shadowsArray,B=V.state.version,ie=se.getParameters(E,V.state,pe,I,q,T.state.lightProbeGridArray),he=se.getProgramCacheKey(ie),ve=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?I.environment:null,X.fog=I.fog;let ze=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=ee.get(E.envMap||X.environment,ze),X.envMapRotation=X.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,ve===void 0&&(E.addEventListener("dispose",wr),ve=new Map,X.programs=ve);let Ve=ve.get(he);if(Ve!==void 0){if(X.currentProgram===Ve&&X.lightsStateVersion===B)return Va(E,ie),Ve}else ie.uniforms=se.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,q,ie),E.onBeforeCompile(ie,A),Ve=se.acquireProgram(ie,he),ve.set(he,Ve),X.uniforms=ie.uniforms;let Re=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=De.uniform),Va(E,ie),X.needsLights=hu(E),X.lightsStateVersion=B,X.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.lightProbe.value=V.state.probe,Re.sunLights.value=V.state.sun,Re.sunLightShadows.value=V.state.sunShadow,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.sunShadowMatrix.value=V.state.sunShadowMatrix,Re.sunShadowCascade.value=V.state.sunShadowCascade,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),X.lightProbeGrid=T.state.lightProbeGridArray.length>0,X.currentProgram=Ve,X.uniformsList=null,Ve}function Ba(E){if(E.uniformsList===null){let I=E.currentProgram.getUniforms();E.uniformsList=nu.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function Va(E,I){let q=b.get(E);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function ao(E,I){if(E.length===0)return null;if(E.length===1)return E[0].texture===null?null:E[0];S.setFromMatrixPosition(I.matrixWorld);for(let q=0,X=E.length;q<X;q++){let V=E[q];if(V.texture!==null&&V.boundingBox.containsPoint(S))return V}return null}function so(E,I,q,X,V){I.isScene!==!0&&(I=Oe),Y.resetTextureUnits();let pe=I.fog,B=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?I.environment:null,ie=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:at.workingColorSpace,he=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ve=ee.get(X.envMap||B,he),ze=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ve=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!q.morphAttributes.position,et=!!q.morphAttributes.normal,nt=!!q.morphAttributes.color,dt=0;X.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(dt=A.toneMapping);let it=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,It=it===void 0?0:it.length,Ne=b.get(X),Lt=T.state.lights;if(Q===!0&&(ce===!0||E!==k)){let ot=E===k&&X.id===j;De.setState(X,E,ot)}let tr=!1;X.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Lt.state.version?tr=!0:Ne.outputColorSpace===ie?V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null?tr=!0:Ne.envMap===ve?X.fog===!0&&Ne.fog!==pe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==De.numPlanes||Ne.numIntersection!==De.numIntersection)?tr=!0:Ne.vertexAlphas===ze&&Ne.vertexTangents===Ve&&Ne.morphTargets===Re&&Ne.morphNormals===et&&Ne.morphColors===nt&&Ne.toneMapping===dt&&Ne.morphTargetsCount===It?!!Ne.lightProbeGrid!=T.state.lightProbeGridArray.length>0&&(tr=!0):tr=!0:tr=!0:tr=!0:(tr=!0,Ne.__version=X.version);let yt=Ne.currentProgram;tr===!0&&(yt=Un(X,I,V),P&&X.isNodeMaterial&&P.onUpdateProgram(X,yt,Ne));let kt=!1,ct=!1,gr=!1,ht=yt.getUniforms(),xt=Ne.uniforms;if(w.useProgram(yt.program)&&(kt=!0,ct=!0,gr=!0),X.id!==j&&(j=X.id,ct=!0),Ne.needsLights){let ot=ao(T.state.lightProbeGridArray,V);Ne.lightProbeGrid!==ot&&(Ne.lightProbeGrid=ot,ct=!0)}if(kt||k!==E){w.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(N,"projectionMatrix",E.projectionMatrix),ht.setValue(N,"viewMatrix",E.matrixWorldInverse);let ot=ht.map.cameraPosition;ot!==void 0&&ot.setValue(N,Me.setFromMatrixPosition(E.matrixWorld)),Ke.logarithmicDepthBuffer&&ht.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ht.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),k!==E&&(k=E,ct=!0,gr=!0)}if(Ne.needsLights&&(Lt.state.sunShadowMap.length>0&&ht.setValue(N,"sunShadowMap",Lt.state.sunShadowMap,Y),Lt.state.directionalShadowMap.length>0&&ht.setValue(N,"directionalShadowMap",Lt.state.directionalShadowMap,Y),Lt.state.spotShadowMap.length>0&&ht.setValue(N,"spotShadowMap",Lt.state.spotShadowMap,Y),Lt.state.pointShadowMap.length>0&&ht.setValue(N,"pointShadowMap",Lt.state.pointShadowMap,Y)),V.isSkinnedMesh){ht.setOptional(N,V,"bindMatrix"),ht.setOptional(N,V,"bindMatrixInverse");let ot=V.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),ht.setValue(N,"boneTexture",ot.boneTexture,Y))}V.isBatchedMesh&&(ht.setOptional(N,V,"batchingTexture"),ht.setValue(N,"batchingTexture",V._matricesTexture,Y),ht.setOptional(N,V,"batchingIdTexture"),ht.setValue(N,"batchingIdTexture",V._indirectTexture,Y),ht.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&ht.setValue(N,"batchingColorTexture",V._colorsTexture,Y));let di=q.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&st.update(V,q,yt),(ct||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,ht.setValue(N,"receiveShadow",V.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&I.environment!==null&&(xt.envMapIntensity.value=I.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=AE()),ct){if(ht.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&cu(xt,gr),pe&&X.fog===!0&&ge.refreshFogUniforms(xt,pe),ge.refreshMaterialUniforms(xt,X,ne,K,T.state.transmissionRenderTarget[E.id]),Ne.needsLights&&Ne.lightProbeGrid){let ot=Ne.lightProbeGrid;xt.probesSH.value=ot.texture,xt.probesMin.value.copy(ot.boundingBox.min),xt.probesMax.value.copy(ot.boundingBox.max),xt.probesResolution.value.copy(ot.resolution)}nu.upload(N,Ba(Ne),xt,Y)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(nu.upload(N,Ba(Ne),xt,Y),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ht.setValue(N,"center",V.center),ht.setValue(N,"modelViewMatrix",V.modelViewMatrix),ht.setValue(N,"normalMatrix",V.normalMatrix),ht.setValue(N,"modelMatrix",V.matrixWorld),X.uniformsGroups!==void 0){let ot=X.uniformsGroups;for(let Di=0,fi=ot.length;Di<fi;Di++){let Ha=ot[Di];Pe.update(Ha,yt),Pe.bind(Ha,yt)}}return yt}function cu(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.sunLights.needsUpdate=I,E.sunLightShadows.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function hu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,I,q){let X=b.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),b.get(E.texture).__webglTexture=I,b.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,I){let q=b.get(E);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(E,I=0,q=0){W=E,H=I,J=q;let X=null,V=!1,pe=!1;if(E){let B=b.get(E);if(B.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(N.FRAMEBUFFER,B.__webglFramebuffer),G.copy(E.viewport),Z.copy(E.scissor),we=E.scissorTest,w.viewport(G),w.scissor(Z),w.setScissorTest(we),j=-1;return}if(B.__webglFramebuffer===void 0)Y.setupRenderTarget(E);else if(B.__hasExternalTextures)Y.rebindTextures(E,b.get(E.texture).__webglTexture,b.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ve=E.depthTexture;if(B.__boundDepthTexture!==ve){if(ve!==null&&b.has(ve)&&(E.width!==ve.image.width||E.height!==ve.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(E)}}let ie=E.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(pe=!0);let he=b.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(X=Array.isArray(he[I])?he[I][q]:he[I],V=!0):X=E.samples>0&&Y.useMultisampledRTT(E)===!1?b.get(E).__webglMultisampledFramebuffer:Array.isArray(he)?he[q]:he,G.copy(E.viewport),Z.copy(E.scissor),we=E.scissorTest}else G.copy(ke).multiplyScalar(ne).floor(),Z.copy(me).multiplyScalar(ne).floor(),we=Ye;if(q!==0&&(X=z),w.bindFramebuffer(N.FRAMEBUFFER,X)&&w.drawBuffers(E,X),w.viewport(G),w.scissor(Z),w.setScissorTest(we),V){let B=b.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,B.__webglTexture,q)}else if(pe){let B=I;for(let ie=0;ie<E.textures.length;ie++){let he=b.get(E.textures[ie]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ie,he.__webglTexture,q,B)}}else if(E!==null&&q!==0){let B=b.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,B.__webglTexture,q)}j=-1};function Ni(E){let I=b.get(E);return(I.__readFormat!==E.format||I.__readType!==E.type)&&(I.__readFormat=E.format,I.__readType=E.type,I.__formatReadable=Ke.textureFormatReadable(E.format),I.__typeReadable=Ke.textureTypeReadable(E.type)),I}this.readRenderTargetPixels=function(E,I,q,X,V,pe,B,ie=0){if(!(E&&E.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&B!==void 0&&(he=he[B]),he){w.bindFramebuffer(N.FRAMEBUFFER,he);try{let ve=E.textures[ie],ze=ve.format,Ve=ve.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ie);let Re=Ni(ve);if(Re.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-X&&q>=0&&q<=E.height-V&&N.readPixels(I,q,X,V,ae.convert(ze),ae.convert(Ve),pe)}finally{let ve=W===null?null:b.get(W).__webglFramebuffer;w.bindFramebuffer(N.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(E,I,q,X,V,pe,B,ie=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&B!==void 0&&(he=he[B]),he){if(I>=0&&I<=E.width-X&&q>=0&&q<=E.height-V){w.bindFramebuffer(N.FRAMEBUFFER,he);let ve=E.textures[ie],ze=ve.format,Ve=ve.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ie);let Re=Ni(ve);if(Re.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.bufferData(N.PIXEL_PACK_BUFFER,pe.byteLength,N.STREAM_READ),N.readPixels(I,q,X,V,ae.convert(ze),ae.convert(Ve),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let nt=W===null?null:b.get(W).__webglFramebuffer;w.bindFramebuffer(N.FRAMEBUFFER,nt);let dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wx(N,dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(et),N.deleteSync(dt),pe}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,I=null,q=0){let X=2**-q,V=Math.floor(E.image.width*X),pe=Math.floor(E.image.height*X),B=I===null?0:I.x,ie=I===null?0:I.y;Y.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,B,ie,V,pe),w.unbindTexture()},this.copyTextureToTexture=function(E,I,q=null,X=null,V=0,pe=0){let B,ie,he,ve,ze,Ve,Re,et,nt,dt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(q!==null)B=q.max.x-q.min.x,ie=q.max.y-q.min.y,he=q.isBox3?q.max.z-q.min.z:1,ve=q.min.x,ze=q.min.y,Ve=q.isBox3?q.min.z:0;else{let xt=2**-V;B=Math.floor(dt.width*xt),ie=Math.floor(dt.height*xt),he=E.isDataArrayTexture?dt.depth:E.isData3DTexture?Math.floor(dt.depth*xt):1,ve=0,ze=0,Ve=0}X===null?(Re=0,et=0,nt=0):(Re=X.x,et=X.y,nt=X.z);let it=ae.convert(I.format),It=ae.convert(I.type),Ne;I.isData3DTexture?(Y.setTexture3D(I,0),Ne=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Y.setTexture2DArray(I,0),Ne=N.TEXTURE_2D_ARRAY):(Y.setTexture2D(I,0),Ne=N.TEXTURE_2D),w.activeTexture(N.TEXTURE0),w.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),w.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),w.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let Lt=w.getParameter(N.UNPACK_ROW_LENGTH),tr=w.getParameter(N.UNPACK_IMAGE_HEIGHT),yt=w.getParameter(N.UNPACK_SKIP_PIXELS),kt=w.getParameter(N.UNPACK_SKIP_ROWS),ct=w.getParameter(N.UNPACK_SKIP_IMAGES);w.pixelStorei(N.UNPACK_ROW_LENGTH,dt.width),w.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt.height),w.pixelStorei(N.UNPACK_SKIP_PIXELS,ve),w.pixelStorei(N.UNPACK_SKIP_ROWS,ze),w.pixelStorei(N.UNPACK_SKIP_IMAGES,Ve);let gr=E.isDataArrayTexture||E.isData3DTexture,ht=I.isDataArrayTexture||I.isData3DTexture;if(E.isDepthTexture){let xt=b.get(E),di=b.get(I),ot=b.get(xt.__renderTarget),Di=b.get(di.__renderTarget);w.bindFramebuffer(N.READ_FRAMEBUFFER,ot.__webglFramebuffer),w.bindFramebuffer(N.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let fi=0;fi<he;fi++)gr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,b.get(E).__webglTexture,V,Ve+fi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,b.get(I).__webglTexture,pe,nt+fi)),N.blitFramebuffer(ve,ze,B,ie,Re,et,B,ie,N.DEPTH_BUFFER_BIT,N.NEAREST);w.bindFramebuffer(N.READ_FRAMEBUFFER,null),w.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||b.has(E)){let xt=b.get(E),di=b.get(I);w.bindFramebuffer(N.READ_FRAMEBUFFER,$),w.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let ot=0;ot<he;ot++)gr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,V,Ve+ot):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xt.__webglTexture,V),ht?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,di.__webglTexture,pe,nt+ot):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,di.__webglTexture,pe),V===0?ht?N.copyTexSubImage3D(Ne,pe,Re,et,nt+ot,ve,ze,B,ie):N.copyTexSubImage2D(Ne,pe,Re,et,ve,ze,B,ie):N.blitFramebuffer(ve,ze,B,ie,Re,et,B,ie,N.COLOR_BUFFER_BIT,N.NEAREST);w.bindFramebuffer(N.READ_FRAMEBUFFER,null),w.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ht?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Ne,pe,Re,et,nt,B,ie,he,it,It,dt.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,pe,Re,et,nt,B,ie,he,it,dt.data):N.texSubImage3D(Ne,pe,Re,et,nt,B,ie,he,it,It,dt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pe,Re,et,B,ie,it,It,dt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pe,Re,et,dt.width,dt.height,it,dt.data):N.texSubImage2D(N.TEXTURE_2D,pe,Re,et,B,ie,it,It,dt);w.pixelStorei(N.UNPACK_ROW_LENGTH,Lt),w.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tr),w.pixelStorei(N.UNPACK_SKIP_PIXELS,yt),w.pixelStorei(N.UNPACK_SKIP_ROWS,kt),w.pixelStorei(N.UNPACK_SKIP_IMAGES,ct),pe===0&&I.generateMipmaps&&N.generateMipmap(Ne),w.unbindTexture()},this.initRenderTarget=function(E){b.get(E).__webglFramebuffer===void 0&&Y.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Y.setTextureCube(E,0):E.isData3DTexture?Y.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Y.setTexture2DArray(E,0):Y.setTexture2D(E,0),w.unbindTexture()},this.resetState=function(){H=0,J=0,W=null,w.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}},CE=Xy(),jv={portrait:[1.6,2.4],landscape:[2.25,1.6]},bE={left:.27,center:.5,right:.73},PE=.018,zr=.007,Yt=4,$v=20,LE=1/960,NE=2,eo=72,Yv=24,Rd=.36,qv=.095,DE=.0135,IE=.036,Kv=1024,Zv={glossy:{roughness:.42,metalness:0,clearcoat:1,clearcoatRoughness:.06,foil:0,anisotropy:0},matte:{roughness:.85,metalness:0,clearcoat:0,clearcoatRoughness:.6,foil:0,anisotropy:0},holographic:{roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.04,foil:1,anisotropy:0},metallic:{roughness:.36,metalness:.75,clearcoat:.5,clearcoatRoughness:.18,foil:0,anisotropy:.7}},su=[0,.07,.93,1],UE=[-.95,-.28,.28,.95],OE=9,FE=`
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;
`,zE=`
vFoilUv = uv;
vFoilX = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
vFoilY = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
`,kE=`
uniform float foilStrength;
uniform float foilAspect;
uniform vec3 foilKey;
uniform vec3 foilFill;
uniform vec3 foilTop;
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;

float foilHash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float foilBump(float t, float center, float width) {
  float x = (t - center) / width;
  return max(0.0, 1.0 - x * x);
}

vec3 foilSpectrum(float t) {
  return vec3(
    foilBump(t, 0.82, 0.32) + 0.4 * foilBump(t, 0.02, 0.12),
    foilBump(t, 0.5, 0.26),
    foilBump(t, 0.18, 0.24)
  );
}

vec3 foilGrating(float u, float spacing) {
  vec3 color = vec3(0.0);
  for (int m = 1; m <= 2; m++) {
    float order = float(m);
    float t = (spacing * abs(u) / order - 0.38) / 0.32;
    color += foilSpectrum(t) / order;
  }
  return color;
}

vec3 foilShard(vec2 p) {
  vec2 base = floor(p);
  float best = 9.0;
  float edge = 9.0;
  vec2 id = base;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = base + vec2(float(i), float(j));
      vec2 site = cell + vec2(foilHash(cell), foilHash(cell + 7.31)) * 0.9 + 0.05;
      float d = length(site - p);
      if (d < best) {
        edge = best;
        best = d;
        id = cell;
      } else if (d < edge) {
        edge = d;
      }
    }
  }
  return vec3(foilHash(id + 3.17), foilHash(id + 11.73), edge - best);
}
`,BE=`
if (foilStrength > 0.0) {
  vec3 foilView = normalize(vViewPosition);
  vec3 foilNormal = normalize(normal);
  vec2 foilP = vec2(vFoilUv.x, vFoilUv.y * foilAspect);
  vec3 shard = foilShard(foilP * 26.0);
  vec2 ray = foilP - vec2(-1.6, 2.6 * foilAspect);
  float angle = atan(ray.y, ray.x) + (shard.x - 0.5) * 0.16;
  vec3 grating = normalize(vFoilX * cos(angle) + vFoilY * sin(angle));
  float spacing = 1.7 * (0.95 + shard.y * 0.1);
  vec3 rainbow = foilGrating(dot(foilKey + foilView, grating), spacing);
  rainbow += 0.6 * foilGrating(dot(foilTop + foilView, grating), spacing);
  rainbow *= 0.8 + 0.2 * smoothstep(0.0, 0.04, shard.z);
  rainbow = max(rainbow - 0.35 * min(rainbow.r, min(rainbow.g, rainbow.b)), 0.0);
  vec2 grid = foilP * 64.0;
  vec2 cell = floor(grid);
  vec2 jitter = vec2(foilHash(cell + 1.7), foilHash(cell + 9.2));
  float flake = smoothstep(0.32, 0.06, length(fract(grid) - jitter * 0.6 - 0.2)) * step(0.45, foilHash(cell + 4.4));
  vec3 facet = normalize(foilNormal + (vFoilX * (jitter.x - 0.5) + vFoilY * (jitter.y - 0.5)) * 0.8);
  float glint = pow(max(dot(reflect(-foilKey, facet), foilView), 0.0), 28.0);
  glint += 0.7 * pow(max(dot(reflect(-foilTop, facet), foilView), 0.0), 28.0);
  float fine = 1.0 - smoothstep(0.35, 0.9, max(fwidth(grid.x), fwidth(grid.y)));
  vec3 sparkle = flake * glint * fine * (vec3(0.7) + foilGrating(dot(foilKey + foilView, grating) + jitter.x * 0.4, spacing));
  float ink = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  float foil = foilStrength * (0.08 + 0.92 * smoothstep(0.04, 0.7, ink));
  float facing = clamp(dot(foilNormal, foilView), 0.0, 1.0);
  float tint = clamp(dot(rainbow, vec3(0.4)), 0.0, 1.0);
  outgoingLight = outgoingLight * (1.0 - foil * (0.3 + 0.32 * tint)) + (rainbow * 0.62 * (0.4 + 0.6 * facing) + sparkle * 1.6) * foil;
}
`,Jv={silver:{color:"#d9dce2",roughness:.16},gold:{color:"#e4b965",roughness:.2},graphite:{color:"#4d4f55",roughness:.28}},ci=(e,t,r)=>Math.min(r,Math.max(t,e)),to=(e,t,r)=>e+(t-e)*r,Cd=(e,t)=>{try{let r=document.createElement("canvas").getContext("2d");if(!r)return t;r.fillStyle="#000000",r.fillStyle=e;let i=r.fillStyle;if(i.startsWith("#")){let a=parseInt(i.slice(1),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}let n=i.match(/[\d.]+/g);return!n||n.length<3?t:[Number(n[0])/255,Number(n[1])/255,Number(n[2])/255]}catch{return t}},VE=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],ou=(e,t=1)=>`rgba(${Math.round(e[0]*255)}, ${Math.round(e[1]*255)}, ${Math.round(e[2]*255)}, ${t})`,Qv=e=>{let t=e>>>0;return()=>{t=t+1831565813>>>0;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}},bd=(e,t,r,i,n,a)=>{let s=Math.max(0,Math.min(a,i/2,n/2)),o=s*.4477;e.moveTo(t+s,r),e.lineTo(t+i-s,r),e.bezierCurveTo(t+i-o,r,t+i,r+o,t+i,r+s),e.lineTo(t+i,r+n-s),e.bezierCurveTo(t+i,r+n-o,t+i-o,r+n,t+i-s,r+n),e.lineTo(t+s,r+n),e.bezierCurveTo(t+o,r+n,t,r+n-o,t,r+n-s),e.lineTo(t,r+s),e.bezierCurveTo(t,r+o,t+o,r,t+s,r)},Pd=(e,t)=>{if(!t)return Promise.resolve(null);let r=e.get(t);if(r)return r;let i=new Promise(n=>{let a=new Image;a.crossOrigin="anonymous",a.decoding="async",a.onload=()=>n(a),a.onerror=()=>n(null),a.src=t});return e.set(t,i),i},e0=(e,t)=>{let[r,i]=jv[e]||jv.portrait,n=to(.03,Math.min(r,i)*.2,ci(t,0,1)),a={width:.34,height:.07,y:i/2-.13},s=i/2-.055;return{width:r,height:i,radius:n,slot:a,ringY:s,hangY:s+qv}},HE=e=>{let{width:t,height:r,radius:i,slot:n}=e,a=new ql;bd(a,-t/2+zr,-r/2+zr,t-zr*2,r-zr*2,Math.max(i-zr,.005));let s=new hd;bd(s,-n.width/2-zr,n.y-n.height/2-zr,n.width+zr*2,n.height+zr*2,n.height/2+zr),a.holes.push(s);let o=new iv(a,{depth:PE,bevelEnabled:!0,bevelThickness:zr,bevelSize:zr,bevelSegments:5,curveSegments:24});o.translate(0,0,-.018/2);let l=new $1(a,24),u=l.getAttribute("position"),h=l.getAttribute("uv");for(let f=0;f<u.count;f++)h.setXY(f,(u.getX(f)+t/2)/t,(u.getY(f)+r/2)/r);return h.needsUpdate=!0,{body:o,face:l}},t0=e=>{let t=new ql,r=e*1.16;bd(t,-r/2+.014,-.061,r-.028,.122,.024);let i=new iv(t,{depth:.02,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:6,curveSegments:10});return i.translate(0,0,-.01),i},GE=e=>{let t=su.length,r=new Zr;r.setAttribute("position",new Ur(new Float32Array(e*t*3),3)),r.setAttribute("normal",new Ur(new Float32Array(e*t*3),3)),r.setAttribute("uv",new Ur(new Float32Array(e*t*2),2));let i=[];for(let n=0;n<e-1;n++)for(let a=0;a<t-1;a++){let s=n*t+a;i.push(s,s+t,s+1,s+1,s+t,s+t+1)}return r.setIndex(i),r},WE=e=>{let t=new Lg;t.background=new Ze(.035,.035,.04);let r=new pd(1,1),i=[],n=(o,l,u,h=0)=>{let f=new ed({color:new Ze(o,o,o),side:2});i.push(f);let c=new $t(r,f);c.position.set(...l),c.scale.set(u[0],u[1],1),c.lookAt(0,0,0),c.rotateZ(h),t.add(c)};n(2.6,[0,4.5,8],[9,4]),n(6,[-5.5,.5,7],[.9,14]),n(4,[5,-.5,8],[.6,14]),n(3.5,[0,-1,9],[24,.35],Math.PI/3),n(2.5,[1,2.5,9],[24,.2],Math.PI/3),n(1.4,[0,6,-6],[12,4]),n(.5,[0,-7,1],[16,6]),n(.9,[8,0,-2],[4,10]);let a=new Md(e),s=a.fromScene(t,.035);return a.dispose(),r.dispose(),i.forEach(o=>o.dispose()),s},Ld=(e,t)=>{let r=new id(e);return r.colorSpace=pr,r.anisotropy=t,r},XE=()=>{let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");if(!t)return new id(e);let r=Qv(7),i=Float32Array.from({length:16384},()=>r()),n=(o,l)=>{let u=0;for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++)u+=i[(l+h+128)%128*128+(o+f+128)%128];return u/9*1.6},a=t.createImageData(128,128);for(let o=0;o<128;o++)for(let l=0;l<128;l++){let u=n((l-1+128)%128,o)-n((l+1)%128,o),h=n(l,(o-1+128)%128)-n(l,(o+1)%128),f=Math.hypot(u,h,1),c=(o*128+l)*4;a.data[c]=(u/f*.5+.5)*255,a.data[c+1]=(h/f*.5+.5)*255,a.data[c+2]=(1/f*.5+.5)*255,a.data[c+3]=255}t.putImageData(a,0,0);let s=new id(e);return s.wrapS=en,s.wrapT=en,s.repeat.set(5,7),s},jE=()=>{let e=Qv(19),t=Float32Array.from({length:16384},()=>e()),r=s=>Math.sqrt(Math.max(0,1-4*s*s)),i=(s,o)=>{let l=(s%128+128)%128,u=(o%128+128)%128,h=l/128*8,f=u/128*8,c=Math.floor(h),p=Math.floor(f),v=h-c-.5,x=f-p-.5,g=(c+p)%2==0,d=r(v)*(.55+.45*Math.cos(x*Math.PI*(g?1:.6))),m=r(x)*(.55+.45*Math.cos(v*Math.PI*(g?.6:1)));return(g?Math.max(d,m*.7):Math.max(m,d*.7))+t[u*128+l]*.08},n=new Uint8Array(65536);for(let s=0;s<128;s++)for(let o=0;o<128;o++){let l=(i(o-1,s)-i(o+1,s))*1.6,u=(i(o,s-1)-i(o,s+1))*1.6,h=Math.hypot(l,u,1),f=(s*128+o)*4;n[f]=(l/h*.5+.5)*255,n[f+1]=(u/h*.5+.5)*255,n[f+2]=(1/h*.5+.5)*255,n[f+3]=255}let a=new kg(n,128,128);return a.wrapS=en,a.wrapT=en,a.magFilter=fr,a.minFilter=Al,a.generateMipmaps=!0,a.needsUpdate=!0,a},$E=(e,t,r,i,n)=>{let a=(n==="contain"?Math.min:Math.max)(r/t.width,i/t.height),s=t.width*a,o=t.height*a;e.drawImage(t,(r-s)/2,(i-o)/2,s,o)},r0=(e,t,r,i,n)=>{let a=e.getContext("2d");if(a&&(a.fillStyle=ou(r),a.fillRect(0,0,e.width,e.height),t)){let s=e.width*n,o=e.height*n;a.save(),a.beginPath(),a.rect(s,o,e.width-s*2,e.height-o*2),a.clip(),a.translate(s,o),$E(a,t,e.width-s*2,e.height-o*2,i),a.restore()}},YE=(e,t,r)=>{let i=t?Math.max(64,Math.round(t.width/t.height*192)):384;e.width=192,e.height=i;let n=e.getContext("2d");if(!n)return i/192;if(n.fillStyle=ou(r),n.fillRect(0,0,192,i),t)return n.save(),n.translate(192,0),n.rotate(Math.PI/2),n.drawImage(t,0,0,i,192),n.restore(),i/192;let a=VE(r)>.5?[0,0,0]:[1,1,1];n.fillStyle=ou(a,.05);for(let s=0;s<i;s+=4)n.fillRect(0,s,192,1);n.fillStyle=ou(a,.2);for(let s=0;s<i;s+=14)n.fillRect(192*.075,s,2,8),n.fillRect(192*.925-2,s,2,8);return i/192},qE=()=>{let e=()=>Array.from({length:5},()=>new D);return{nodes:e(),previous:e(),velocities:e(),lengths:new Float64Array(Yt),impulses:new Float64Array(Yt),rest:1,anchor:new D,body:{position:new D,previous:new D,velocity:new D,quaternion:new ni,previousQuaternion:new ni,angular:new D,mass:1,inverseInertia:new D(1,1,1),hang:new D},grab:null,turn:0,twist:0,twistRaw:0,calm:0}},pt={a:new D,b:new D,c:new D,d:new D,e:new D,f:new D,g:new D,pin:new D,q:new ni,r:new ni},Nd=(e,t,r)=>(pt.r.copy(e.quaternion).invert(),r.copy(t).applyQuaternion(pt.r),r.set(r.x*e.inverseInertia.x,r.y*e.inverseInertia.y,r.z*e.inverseInertia.z),r.applyQuaternion(e.quaternion)),i0=(e,t)=>{let{x:r,y:i,z:n,w:a}=e;e.x+=.5*(t.x*a+t.y*n-t.z*i),e.y+=.5*(t.y*a+t.z*r-t.x*n),e.z+=.5*(t.z*a+t.x*i-t.y*r),e.w+=.5*(-t.x*r-t.y*i-t.z*n),e.normalize()},n0=(e,t,r)=>{let i=pt.c.crossVectors(t,r);return 1/e.mass+i.dot(Nd(e,i,pt.d))},a0=(e,t,r)=>{e.position.addScaledVector(r,1/e.mass),i0(e.quaternion,Nd(e,pt.e.crossVectors(t,r),pt.f))},KE=(e,t,r,i)=>{let{nodes:n,body:a}=e,s=n[t],o=t===0?0:$v,l=t===3,u=pt.g,h=n[t+1];l&&(u.copy(a.hang).applyQuaternion(a.quaternion),h=pt.b.copy(a.position).add(u));let f=pt.a.subVectors(h,s),c=f.length(),p=c-e.rest;if(p<=0||c<1e-9)return;let v=f.divideScalar(c),x=l?n0(a,u,v):$v,g=(c-e.lengths[t])/r,d=(i.hold*Math.tanh(i.stiffness*p/i.hold)+i.spring*p+i.bandDamping*Math.max(0,g))*r*r-e.impulses[t];if(d<=0)return;let m=Math.min(p/(o+x),d);e.impulses[t]+=m,o&&s.addScaledVector(v,m*o),l?a0(a,u,v.multiplyScalar(-m)):h.addScaledVector(v,-m*x)},ZE=(e,t,r)=>{let i=pt.g.copy(t.local).applyQuaternion(e.quaternion),n=pt.a.copy(r).sub(e.position).sub(i),a=n.length();if(a<1e-9)return;let s=n.divideScalar(a),o=a/n0(e,i,s);a0(e,i,s.multiplyScalar(o))},Dd=(e,t,r)=>{let{nodes:i,previous:n,velocities:a,body:s,anchor:o}=e;i[0].copy(o);for(let u=1;u<=Yt;u++)i[u].copy(i[u-1]),r?i[u].x+=e.rest:i[u].y-=e.rest;s.quaternion.identity(),r&&s.quaternion.setFromAxisAngle(new D(0,0,1),Math.PI/2),s.hang.set(0,t.hangY,0);let l=pt.a.copy(s.hang).applyQuaternion(s.quaternion);s.position.copy(i[Yt]).sub(l),s.previous.copy(s.position),s.previousQuaternion.copy(s.quaternion),s.velocity.set(0,0,0),s.angular.set(0,0,0),r&&(s.velocity.set(-4.5,-1.5,0),s.angular.z=-5.5);for(let u=0;u<=Yt;u++)n[u].copy(i[u]),a[u].set(0,0,0);e.lengths.fill(e.rest),e.turn=0,e.twist=0,e.twistRaw=0,e.calm=0},JE=(e,t,r)=>{e.rest=r/Yt;let{width:i,height:n}=t,a=e.body,s=.032;a.mass=1,a.inverseInertia.set(12/(n*n+s*s),12/(i*i+s*s),12/(i*i+n*n)),a.hang.set(0,t.hangY,0)},QE=(e,t,r,i)=>{let n=Math.max(1,Math.ceil(t/LE-1e-6)),a=t/n,{nodes:s,previous:o,velocities:l,body:u}=e,h=r.breeze*(Math.sin(i*.53)*.7+Math.sin(i*1.31+1.7)*.3)*3,f=r.breeze*Math.sin(i*.37+.6)*2,c=e.grab,p=pt.pin,v=Math.exp(-2*a),x=Math.exp(-r.linearDrag*a),g=Math.exp(-r.angularDrag*a);for(let m=0;m<n;m++){for(let L=1;L<Yt;L++){let P=l[L];P.y-=r.gravity*a,P.x+=h*a,P.z+=f*a,o[L].copy(s[L]),s[L].addScaledVector(P,a)}u.previous.copy(u.position),u.previousQuaternion.copy(u.quaternion);let S=u.quaternion;if(c){let L=pt.q.copy(c.rotation).multiply(pt.r.copy(S).invert());L.w<0&&L.set(-L.x,-L.y,-L.z,-L.w);let P=pt.a.set(L.x,L.y,L.z).multiplyScalar(2*r.grip);P.addScaledVector(u.angular,-6),u.angular.addScaledVector(Nd(u,P,pt.b),a)}let _=pt.a.set(0,1,0).applyQuaternion(S),T=pt.b.set(-_.x*_.z,-_.y*_.z,1-_.z*_.z);if(T.lengthSq()>.001){let L=pt.d.set(0,0,1).applyQuaternion(S),P=Math.atan2(pt.e.crossVectors(T,L).dot(_),T.dot(L)),z=P-e.twistRaw;z>Math.PI?z-=Math.PI*2:z<-Math.PI&&(z+=Math.PI*2),e.twist+=z,e.twistRaw=P}if(!c){let L=u.angular.dot(_);u.angular.addScaledVector(_,(r.twist*(e.turn-e.twist)-r.twistDamping*L)*a)}u.velocity.y-=r.gravity*a,u.velocity.x+=h*.35*a,u.velocity.z+=f*.35*a,u.position.addScaledVector(u.velocity,a),i0(u.quaternion,pt.f.copy(u.angular).multiplyScalar(a)),e.impulses.fill(0),c&&p.lerpVectors(c.from,c.target,(m+1)/n);for(let L=0;L<NE;L++){for(let P=0;P<Yt;P++)KE(e,P,a,r);c&&ZE(u,c,p)}for(let L=1;L<Yt;L++){let P=l[L].subVectors(s[L],o[L]).divideScalar(a).multiplyScalar(v);P.multiplyScalar(1/(1+r.nodeAir*P.length()*a))}u.velocity.subVectors(u.position,u.previous).divideScalar(a);let R=pt.q.copy(u.previousQuaternion).invert().premultiply(u.quaternion);u.angular.set(R.x,R.y,R.z).multiplyScalar(2/a*(R.w<0?-1:1));let C=pt.a.set(0,0,1).applyQuaternion(u.quaternion),y=u.velocity.dot(C),A=pt.b.copy(u.velocity).addScaledVector(C,-y);A.multiplyScalar(1/(1+r.air*A.length()*a)),u.velocity.copy(A).addScaledVector(C,y/(1+r.broadside*Math.abs(y)*a)).multiplyScalar(x),u.angular.multiplyScalar(g/(1+r.spinAir*u.angular.length()*a)),u.velocity.lengthSq()>3600&&u.velocity.setLength(60),u.angular.lengthSq()>1600&&u.angular.setLength(40),s[Yt].copy(u.hang).applyQuaternion(u.quaternion).add(u.position);for(let L=0;L<Yt;L++)e.lengths[L]=s[L].distanceTo(s[L+1])}c&&c.from.copy(c.target);let d=u.velocity.lengthSq()+u.angular.lengthSq()*.3;for(let m=1;m<Yt;m++)d+=l[m].lengthSq()*.05;e.calm=d<2e-4?e.calm+t:0},eT=({frontImage:e,backImage:t,imageFit:r="cover",imagePadding:i=0,cardColor:n="#ffffff",orientation:a="portrait",finish:s="glossy",cornerRadius:o=.3,size:l=.6,anchor:u="center",strapLength:h=.5,strapImage:f,strapColor:c="#111111",strapWidth:p=.65,metal:v="silver",gravity:x=1,damping:g=.5,elasticity:d=.5,breeze:m=.5,interactive:S=!0,autoFlip:_=!1,intro:T=!0,className:R="",style:C})=>{let y=(0,Ds.useRef)(null),A=(0,Ds.useRef)(null),L=(0,Ds.useRef)(null);return A.current={frontImage:e,backImage:t,imageFit:r==="contain"?"contain":"cover",imagePadding:ci(i,0,.45),cardColor:n,orientation:a==="landscape"?"landscape":"portrait",finish:s,cornerRadius:o,size:l,anchor:u,strapLength:h,strapImage:f,strapColor:c,strapWidth:p,metal:v,gravity:x,damping:g,elasticity:d,breeze:m,interactive:S,autoFlip:_,intro:T},(0,Ds.useEffect)(()=>{var P;(P=L.current)==null||P.call(L)}),(0,Ds.useEffect)(()=>{var pe;let P=y.current;if(!P)return;let z;try{z=new RE({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}z.setClearColor(0,0),z.outputColorSpace=pr,z.toneMapping=7,z.toneMappingExposure=1;let $=z.domElement;$.className="lanyard-canvas",$.setAttribute("aria-hidden","true"),P.appendChild($);let F=Math.min(8,z.capabilities.getMaxAnisotropy()),H=new Lg,J=WE(z);H.environment=J.texture;let W=new Fr(Yv,1,.1,200),j=new An;H.add(j);let k=new fv(16777215,1.6);k.position.set(-2.5,4,6);let G=new fv(16777215,.35);G.position.set(3,-1,4),H.add(k,G);let Z=new Map,we={front:null,back:null,strap:null},Ae=document.createElement("canvas"),$e=document.createElement("canvas"),He=document.createElement("canvas"),K=Ld(Ae,F),ne=Ld($e,F),oe=Ld(He,F);oe.wrapS=ii,oe.wrapT=en;let Ie=XE(),ke=jE(),me={foilStrength:{value:0},foilAspect:{value:1.4},foilKey:{value:new D},foilFill:{value:new D},foilTop:{value:new D}},Ye=B=>{Object.assign(B.uniforms,me),B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
${FE}`).replace("#include <project_vertex>",`#include <project_vertex>
${zE}`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
${kE}`).replace("#include <opaque_fragment>",`${BE}
#include <opaque_fragment>`)},re=new Jl({map:K,normalMap:Ie,normalScale:new _e(.06,.06)}),Q=new Jl({map:ne,normalMap:Ie,normalScale:new _e(.06,.06)});re.onBeforeCompile=Ye,Q.onBeforeCompile=Ye;let ce=new Jl,Se=new ov({metalness:1}),Me=new Jl({map:oe,normalMap:ke,normalScale:new _e(.7,.7),roughness:.68,sheen:1,sheenRoughness:.42,sheenColor:new Ze(.32,.32,.34),side:2}),Le=new An,Oe=new $t(void 0,ce),Ge=new $t(void 0,re),Be=new $t(void 0,Q),N=new $t(new nv(qv,DE,18,72),Se);N.rotation.y=Math.PI/2-.7,Le.add(Oe,Ge,Be,N),j.add(Le);let mt=GE(eo),Qe=new $t(mt,Me);Qe.frustumCulled=!1,j.add(Qe);let Ke=new An,w=new $t(t0(Rd),Se);w.position.y=.10699999999999998;let M=new $t(new nv(IE,.0105,14,40),Se);Ke.add(w,M),j.add(Ke);let b=qE(),Y=[],ee=new D,fe=new D,ye=new Wg(Y,!1,"centripetal"),O={width:1,height:1},se=e0("portrait",.3),ge={},Ce=Rd,ue=2,De=0,Fe=performance.now(),We=0,st=null,U=0,te=6+Math.random()*6,ae=!1,Te=!0,Pe=!0,le=!1,Ee=!1,Ue=null,Ct=0,rt=((pe=window.matchMedia)==null?void 0:pe.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,wr=()=>{let B=A.current,ie=Cd(B.cardColor,[1,1,1]),he=Kv,ve=Math.round(Kv*se.height/se.width);(Ae.width!==he||Ae.height!==ve)&&(Ae.width=he,Ae.height=ve,$e.width=he,$e.height=ve,K.dispose(),ne.dispose()),r0(Ae,we.front,ie,B.imageFit,B.imagePadding),r0($e,we.back||we.front,ie,B.imageFit,B.imagePadding),K.needsUpdate=!0,ne.needsUpdate=!0,Ar()},kr=()=>{let B=A.current;ue=YE(He,we.strap,Cd(B.strapColor,[.07,.07,.07])),ke.repeat.set(2,2*ue),oe.dispose(),oe.needsUpdate=!0,Ar()},Ud=()=>{let B=A.current,ie=O.width/O.height,he=se.height/ci(B.size,.15,.9),ve=se.width/.72;he*ie<ve&&(he=ve/ie);let ze=he*ie;W.aspect=ie,W.position.set(0,0,he/2/Math.tan(Yv*Math.PI/360)),W.lookAt(0,0,0),W.updateProjectionMatrix(),W.updateMatrixWorld(),me.foilKey.value.set(-2.5,4,6).normalize().transformDirection(W.matrixWorldInverse),me.foilFill.value.set(3,-1,4).normalize().transformDirection(W.matrixWorldInverse),me.foilTop.value.set(.5,4.5,8).normalize().transformDirection(W.matrixWorldInverse);let Ve=((bE[B.anchor]??.5)-.5)*ze;!le&&B.intro&&!rt&&(U=ze*1.15,j.position.x=U);let Re=he/2+.05,et=he/2-he*to(.12,.42,ci(B.strapLength,0,1))+(se.hangY-se.height/2);b.anchor.set(Ve,Re,0),JE(b,se,Re-et),b.nodes[0].copy(b.anchor),b.previous[0].copy(b.anchor)},ro=()=>{let B=A.current;B.intro&&!ge.intro&&!rt&&(le=!1,st=null);let ie=`${B.orientation}|${B.cornerRadius}`;if(ie!==ge.layoutKey){se=e0(B.orientation,B.cornerRadius);let nt=HE(se);Oe.geometry.dispose(),Ge.geometry.dispose(),Be.geometry.dispose(),Oe.geometry=nt.body,Ge.geometry=nt.face,Be.geometry=nt.face.clone(),Ge.position.z=.0166,Be.rotation.y=Math.PI,Be.position.z=-.0166,N.position.set(0,se.ringY,0),ge.framingKey=""}let he=`${ie}|${B.size}|${B.anchor}|${B.strapLength}|${B.intro}|${O.width}|${O.height}`;he!==ge.framingKey&&(Ud(),le?ie!==ge.layoutKey&&Dd(b,se,!1):(Dd(b,se,B.intro&&!rt),le=!0));let ve=`${B.frontImage}|${B.backImage}|${B.strapImage}`;if(ve!==ge.imageKey){let nt=++Ct;Promise.all([Pd(Z,B.frontImage),Pd(Z,B.backImage),Pd(Z,B.strapImage)]).then(([dt,it,It])=>{Pe&&nt===Ct&&(we.front=dt,we.back=it,we.strap=It,wr(),kr())})}let ze=`${ie}|${B.cardColor}|${B.imageFit}|${B.imagePadding}`;ze!==ge.faceKey&&wr(),B.strapColor!==ge.strapColor&&kr();let Ve=Zv[B.finish]||Zv.glossy,Re=Cd(B.cardColor,[1,1,1]);[re,Q].forEach(nt=>{nt.roughness=Ve.roughness,nt.metalness=Ve.metalness,nt.clearcoat=Ve.clearcoat,nt.clearcoatRoughness=Ve.clearcoatRoughness,nt.anisotropy=Ve.anisotropy}),me.foilStrength.value=Ve.foil,me.foilAspect.value=se.height/se.width,ce.color.setRGB(Re[0]*.92,Re[1]*.92,Re[2]*.92,pr),ce.roughness=Math.min(Ve.roughness,.35),ce.metalness=Ve.metalness,ce.clearcoat=1,ce.clearcoatRoughness=.08;let et=Jv[B.metal]||Jv.silver;Se.color.set(et.color),Se.roughness=et.roughness,Ce=Rd*ci(B.strapWidth,.4,2),Ce!==ge.strapScale&&(w.geometry.dispose(),w.geometry=t0(Ce)),$.style.touchAction=B.interactive?"pan-y":"auto",ge={layoutKey:ie,framingKey:he,imageKey:ve,faceKey:ze,strapColor:B.strapColor,strapScale:Ce,intro:B.intro},Ar()},Pi=Array.from({length:eo},()=>new D),io=Array.from({length:eo},()=>new D),lu=UE.map(B=>[Math.cos(B),Math.sin(B)]),hi={tangent:new D,toCamera:new D,basis:new wt,up:new D,across:new D,facing:new D,end:new D},Li=()=>{let B=b.nodes[Yt],ie=.236,he=3;for(;he>0&&b.nodes[he].distanceTo(B)<ie*1.1;)he--;let ve=hi.up.subVectors(b.nodes[he],B);ve.lengthSq()<1e-8&&ve.set(0,1,0).applyQuaternion(b.body.quaternion),ve.normalize(),ee.copy(B).addScaledVector(ve,ie),fe.copy(B).addScaledVector(ve,.0885),Y.length=0;for(let ct=0;ct<=he;ct++)Y.push(b.nodes[ct]);Y.push(ee,fe),ye.updateArcLengths();for(let ct=0;ct<eo;ct++)ye.getPointAt(ct/71,Pi[ct]);let ze=ye.getLength(),Ve=1-ee.distanceTo(fe)/Math.max(ze,.001),Re=mt.getAttribute("position"),et=mt.getAttribute("normal"),nt=mt.getAttribute("uv"),dt=su.length,it=b.rest*Yt,It=it/(Ce*ue),Ne=Ce/Math.max(1,ze/Math.max(it,.001))**.35,{tangent:Lt,toCamera:tr,across:yt,facing:kt}=hi;for(let ct=0;ct<eo;ct++){Lt.subVectors(Pi[Math.min(71,ct+1)],Pi[Math.max(0,ct-1)]),Lt.lengthSq()<1e-12&&Lt.set(0,-1,0),Lt.normalize(),tr.subVectors(W.position,Pi[ct]).normalize();let gr=io[ct].crossVectors(tr,Lt);gr.lengthSq()<1e-10&&gr.copy(ct>0?io[ct-1]:pt.a.set(1,0,0)),gr.normalize(),ct>0&&gr.dot(io[ct-1])<0&&gr.negate();let ht=-b.twist*Math.min(1,ct/71/Ve)**1.3;kt.crossVectors(Lt,gr),yt.copy(gr).multiplyScalar(Math.cos(ht)).addScaledVector(kt,Math.sin(ht)),kt.crossVectors(Lt,yt);let xt=Pi[ct],di=(1-ct/71)*It;for(let ot=0;ot<dt;ot++){let Di=ct*dt+ot,fi=(su[ot]-.5)*Ne,[Ha,Od]=lu[ot];Re.setXYZ(Di,xt.x+yt.x*fi,xt.y+yt.y*fi,xt.z+yt.z*fi),et.setXYZ(Di,kt.x*Ha+yt.x*Od,kt.y*Ha+yt.y*Od,kt.z*Ha+yt.z*Od),nt.setXY(Di,su[ot],di)}}hi.end.copy(yt),Re.needsUpdate=!0,et.needsUpdate=!0,nt.needsUpdate=!0,yt.copy(hi.end).addScaledVector(ve,-hi.end.dot(ve)).normalize(),kt.crossVectors(yt,ve).normalize(),hi.basis.makeBasis(yt,ve,kt),Ke.quaternion.setFromRotationMatrix(hi.basis),Ke.position.copy(B)},za=()=>{Le.position.copy(b.body.position),Le.quaternion.copy(b.body.quaternion),Li(),z.render(H,W)},uu=()=>{let B=A.current,ie=40*ci(B.gravity,0,3),he=Math.max(ie,20),ve=ci(B.elasticity,0,1),ze=ci(B.damping,0,1);return{gravity:ie,hold:he*to(2.2,5.5,ve),stiffness:he*10*Yt,spring:he*to(.1,.4,ve)*Yt,bandDamping:he*to(.3,.08,ve)*Yt,linearDrag:.25*16**ze,angularDrag:.5*12**ze,air:.15,broadside:.5,spinAir:.03,nodeDrag:2,nodeAir:.2,twist:30,twistDamping:3,grip:40,gripDamping:6,breeze:rt?0:ci(B.breeze,0,1)}},no=B=>{if(De=0,!Pe)return;let ie=Math.min(1/30,Math.max(1/240,(B-Fe)/1e3));if(Fe=B,We+=ie,U>0){st===null&&(st=B);let Re=ci((B-st)/100,0,1),et=1-(1-Re)**3;j.position.x=U*(1-et),Re===1&&(U=0)}let he=uu();A.current.autoFlip&&!rt&&!b.grab&&(ae&&b.twist*Math.sign(b.turn)>=Math.PI*.85?(ae=!1,so(b.body.position,3.5),te=We+8+Math.random()*12):!ae&&b.turn===0&&We>=te&&(so(b.body.position,3.5),ae=b.turn!==0)),QE(b,ie,he,We);let ve=b.body;Number.isFinite(ve.position.x+ve.position.y+ve.position.z+ve.quaternion.w)||(b.grab=null,Dd(b,se,!1)),za();let ze=A.current.autoFlip&&!rt,Ve=b.calm>1.2&&!b.grab&&he.breeze===0&&!ze;Te&&!Ve&&(De=requestAnimationFrame(no))},Ar=()=>{!De&&Te&&Pe&&(b.calm=0,Fe=performance.now(),De=requestAnimationFrame(no))},ka=new uS,Un=new _e,Ba=B=>{let ie=$.getBoundingClientRect();Un.set((B.clientX-ie.left)/ie.width*2-1,-((B.clientY-ie.top)/ie.height)*2+1),ka.setFromCamera(Un,W)},Va=()=>(Le.updateMatrixWorld(),ka.intersectObjects([Oe,Ge,Be],!1)[0]||null),ao=B=>{$.style.cursor!==B&&($.style.cursor=B)},so=(B,ie=OE)=>{let he=b.body,ve=pt.a.set(0,1,0).applyQuaternion(he.quaternion),ze=b.turn>0?-1:1;if(b.turn===0){let Ve=pt.c.subVectors(B,W.position).normalize();ze=pt.b.subVectors(B,he.position).cross(Ve).dot(ve)<0?-1:1}b.turn===0?b.turn=Math.PI*ze:b.turn=0,he.angular.addScaledVector(ve,ie*ze)},cu=B=>{var he;if(!A.current.interactive||B.button>0)return;Ba(B);let ie=Va();ie&&(b.grab={local:ie.point.clone().sub(b.body.position).applyQuaternion(b.body.quaternion.clone().invert()),rotation:b.body.quaternion.clone(),reach:ie.distance,from:ie.point.clone(),target:ie.point.clone()},Ue={x:B.clientX,y:B.clientY,time:performance.now(),point:ie.point.clone()},(he=$.setPointerCapture)==null||he.call($,B.pointerId),ao("grabbing"),B.preventDefault(),Ar())},hu=B=>{A.current.interactive&&(Ba(B),b.grab?(Ue&&Math.hypot(B.clientX-Ue.x,B.clientY-Ue.y)>6&&(Ue=null),ka.ray.at(b.grab.reach,b.grab.target),Ar()):B.pointerType!=="touch"&&(Ee=!!Va(),ao(Ee?"grab":"")))},Ni=B=>{var ie;b.grab&&(b.grab=null,Ue&&B.type==="pointerup"&&performance.now()-Ue.time<450&&so(Ue.point),Ue=null,(ie=$.releasePointerCapture)==null||ie.call($,B.pointerId),ao(Ee&&B.pointerType!=="touch"?"grab":""),Ar())},E=B=>{A.current.interactive&&B.touches.length===1&&(Ba(B.touches[0]),Va()&&B.preventDefault())};$.addEventListener("pointerdown",cu),$.addEventListener("pointermove",hu),$.addEventListener("pointerup",Ni),$.addEventListener("pointercancel",Ni),$.addEventListener("lostpointercapture",Ni),$.addEventListener("touchstart",E,{passive:!1});let I=()=>{O.width=Math.max(1,P.clientWidth),O.height=Math.max(1,P.clientHeight),z.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),z.setSize(O.width,O.height,!1),ro(),za()},q=new ResizeObserver(I);q.observe(P);let X=new IntersectionObserver(([B])=>{Te=B.isIntersecting,Te&&Ar()});X.observe(P);let V=()=>{document.hidden||Ar()};return document.addEventListener("visibilitychange",V),L.current=ro,I(),()=>{Pe=!1,cancelAnimationFrame(De),L.current=null,q.disconnect(),X.disconnect(),document.removeEventListener("visibilitychange",V),$.removeEventListener("pointerdown",cu),$.removeEventListener("pointermove",hu),$.removeEventListener("pointerup",Ni),$.removeEventListener("pointercancel",Ni),$.removeEventListener("lostpointercapture",Ni),$.removeEventListener("touchstart",E),[Oe,Ge,Be,N,w,M,Qe].forEach(B=>{var ie;return(ie=B.geometry)==null?void 0:ie.dispose()}),[re,Q,ce,Se,Me].forEach(B=>B.dispose()),[K,ne,oe,Ie,ke].forEach(B=>B.dispose()),J.dispose(),z.dispose(),$.parentNode&&$.parentNode.removeChild($)}},[]),(0,CE.jsx)("div",{ref:y,className:`lanyard ${R}`.trim(),style:C})};const tT={cardColor:"#04010e09",imagePadding:.035,strapColor:"#111827",finish:"glossy",anchor:"center",orientation:"portrait",size:.82,cornerRadius:.25,strapLength:.48,strapWidth:.7,gravity:1.05,damping:.22,elasticity:.55,breeze:.08,interactive:!0,autoFlip:!0,metal:"silver",intro:!0};function rT(e){return po.jsx(eT,{...tT,...e})}function s0(e,t={}){if(!e)return()=>{};const r=sg(e);return r.render(po.jsx(rT,{...t})),()=>r.unmount()}function Id(){const e=document.getElementById("hero-lanyard");if(!e||e.dataset.mounted==="1")return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.classList.add("is-static");return}e.dataset.mounted="1";const t=window.matchMedia("(max-width: 820px)").matches;s0(e,{frontImage:e.dataset.front||"assets/lanyard/front-v6.jpg",backImage:e.dataset.back||"assets/lanyard/back-v6.jpg",strapImage:e.dataset.strap||"assets/lanyard/strap-v4.png",anchor:"center",size:t?.9:.84})}return typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Id,{once:!0}):Id()),oo.autoMount=Id,oo.mount=s0,Object.defineProperty(oo,Symbol.toStringTag,{value:"Module"}),oo}({});
