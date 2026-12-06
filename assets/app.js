(()=>{var zI=Object.create;var Gx=Object.defineProperty;var GI=Object.getOwnPropertyDescriptor;var QI=Object.getOwnPropertyNames;var XI=Object.getPrototypeOf,$I=Object.prototype.hasOwnProperty;var Qx=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,a)=>(typeof require<"u"?require:t)[a]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var ba=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var jI=(e,t,a,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of QI(t))!$I.call(e,r)&&r!==a&&Gx(e,r,{get:()=>t[r],enumerable:!(o=GI(t,r))||o.enumerable});return e};var A=(e,t,a)=>(a=e!=null?zI(XI(e)):{},jI(t||!e||!e.__esModule?Gx(a,"default",{value:e,enumerable:!0}):a,e));var e0=ba(Ce=>{"use strict";function ap(e,t){var a=e.length;e.push(t);e:for(;0<a;){var o=a-1>>>1,r=e[o];if(0<wu(r,t))e[o]=t,e[a]=r,a=o;else break e}}function Ca(e){return e.length===0?null:e[0]}function Au(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var o=0,r=e.length,i=r>>>1;o<i;){var s=2*(o+1)-1,n=e[s],l=s+1,u=e[l];if(0>wu(n,a))l<r&&0>wu(u,n)?(e[o]=u,e[l]=a,o=l):(e[o]=n,e[s]=a,o=s);else if(l<r&&0>wu(u,a))e[o]=u,e[l]=a,o=l;else break e}}return t}function wu(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}Ce.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Xx=performance,Ce.unstable_now=function(){return Xx.now()}):(Zc=Date,$x=Zc.now(),Ce.unstable_now=function(){return Zc.now()-$x});var Xx,Zc,$x,_a=[],Io=[],_I=1,Yt=null,ct=3,op=!1,sn=!1,nn=!1,rp=!1,Kx=typeof setTimeout=="function"?setTimeout:null,Yx=typeof clearTimeout=="function"?clearTimeout:null,jx=typeof setImmediate<"u"?setImmediate:null;function Uu(e){for(var t=Ca(Io);t!==null;){if(t.callback===null)Au(Io);else if(t.startTime<=e)Au(Io),t.sortIndex=t.expirationTime,ap(_a,t);else break;t=Ca(Io)}}function ip(e){if(nn=!1,Uu(e),!sn)if(Ca(_a)!==null)sn=!0,Ii||(Ii=!0,Ci());else{var t=Ca(Io);t!==null&&sp(ip,t.startTime-e)}}var Ii=!1,ln=-1,Jx=5,Wx=-1;function Zx(){return rp?!0:!(Ce.unstable_now()-Wx<Jx)}function ep(){if(rp=!1,Ii){var e=Ce.unstable_now();Wx=e;var t=!0;try{e:{sn=!1,nn&&(nn=!1,Yx(ln),ln=-1),op=!0;var a=ct;try{t:{for(Uu(e),Yt=Ca(_a);Yt!==null&&!(Yt.expirationTime>e&&Zx());){var o=Yt.callback;if(typeof o=="function"){Yt.callback=null,ct=Yt.priorityLevel;var r=o(Yt.expirationTime<=e);if(e=Ce.unstable_now(),typeof r=="function"){Yt.callback=r,Uu(e),t=!0;break t}Yt===Ca(_a)&&Au(_a),Uu(e)}else Au(_a);Yt=Ca(_a)}if(Yt!==null)t=!0;else{var i=Ca(Io);i!==null&&sp(ip,i.startTime-e),t=!1}}break e}finally{Yt=null,ct=a,op=!1}t=void 0}}finally{t?Ci():Ii=!1}}}var Ci;typeof jx=="function"?Ci=function(){jx(ep)}:typeof MessageChannel<"u"?(tp=new MessageChannel,_x=tp.port2,tp.port1.onmessage=ep,Ci=function(){_x.postMessage(null)}):Ci=function(){Kx(ep,0)};var tp,_x;function sp(e,t){ln=Kx(function(){e(Ce.unstable_now())},t)}Ce.unstable_IdlePriority=5;Ce.unstable_ImmediatePriority=1;Ce.unstable_LowPriority=4;Ce.unstable_NormalPriority=3;Ce.unstable_Profiling=null;Ce.unstable_UserBlockingPriority=2;Ce.unstable_cancelCallback=function(e){e.callback=null};Ce.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Jx=0<e?Math.floor(1e3/e):5};Ce.unstable_getCurrentPriorityLevel=function(){return ct};Ce.unstable_next=function(e){switch(ct){case 1:case 2:case 3:var t=3;break;default:t=ct}var a=ct;ct=t;try{return e()}finally{ct=a}};Ce.unstable_requestPaint=function(){rp=!0};Ce.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=ct;ct=e;try{return t()}finally{ct=a}};Ce.unstable_scheduleCallback=function(e,t,a){var o=Ce.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?o+a:o):a=o,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,e={id:_I++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>o?(e.sortIndex=a,ap(Io,e),Ca(_a)===null&&e===Ca(Io)&&(nn?(Yx(ln),ln=-1):nn=!0,sp(ip,a-o))):(e.sortIndex=r,ap(_a,e),sn||op||(sn=!0,Ii||(Ii=!0,Ci()))),e};Ce.unstable_shouldYield=Zx;Ce.unstable_wrapCallback=function(e){var t=ct;return function(){var a=ct;ct=t;try{return e.apply(this,arguments)}finally{ct=a}}}});var a0=ba((DD,t0)=>{"use strict";t0.exports=e0()});var h0=ba(q=>{"use strict";var up=Symbol.for("react.transitional.element"),KI=Symbol.for("react.portal"),YI=Symbol.for("react.fragment"),JI=Symbol.for("react.strict_mode"),WI=Symbol.for("react.profiler"),ZI=Symbol.for("react.consumer"),ew=Symbol.for("react.context"),tw=Symbol.for("react.forward_ref"),aw=Symbol.for("react.suspense"),ow=Symbol.for("react.memo"),n0=Symbol.for("react.lazy"),rw=Symbol.for("react.activity"),iw=Symbol.for("react.view_transition"),o0=Symbol.iterator;function sw(e){return e===null||typeof e!="object"?null:(e=o0&&e[o0]||e["@@iterator"],typeof e=="function"?e:null)}var l0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},u0=Object.assign,d0={};function Ui(e,t,a){this.props=e,this.context=t,this.refs=d0,this.updater=a||l0}Ui.prototype.isReactComponent={};Ui.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ui.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function f0(){}f0.prototype=Ui.prototype;function dp(e,t,a){this.props=e,this.context=t,this.refs=d0,this.updater=a||l0}var fp=dp.prototype=new f0;fp.constructor=dp;u0(fp,Ui.prototype);fp.isPureReactComponent=!0;var r0=Array.isArray;function lp(){}var xe={H:null,A:null,T:null,S:null},c0=Object.prototype.hasOwnProperty;function cp(e,t,a){var o=a.ref;return{$$typeof:up,type:e,key:t,ref:o!==void 0?o:null,props:a}}function nw(e,t){return cp(e.type,t,e.props)}function pp(e){return typeof e=="object"&&e!==null&&e.$$typeof===up}function lw(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var i0=/\/+/g;function np(e,t){return typeof e=="object"&&e!==null&&e.key!=null?lw(""+e.key):t.toString(36)}function uw(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(lp,lp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function wi(e,t,a,o,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"bigint":case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case up:case KI:s=!0;break;case n0:return s=e._init,wi(s(e._payload),t,a,o,r)}}if(s)return r=r(e),s=o===""?"."+np(e,0):o,r0(r)?(a="",s!=null&&(a=s.replace(i0,"$&/")+"/"),wi(r,t,a,"",function(u){return u})):r!=null&&(pp(r)&&(r=nw(r,a+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(i0,"$&/")+"/")+s)),t.push(r)),1;s=0;var n=o===""?".":o+":";if(r0(e))for(var l=0;l<e.length;l++)o=e[l],i=n+np(o,l),s+=wi(o,t,a,i,r);else if(l=sw(e),typeof l=="function")for(e=l.call(e),l=0;!(o=e.next()).done;)o=o.value,i=n+np(o,l++),s+=wi(o,t,a,i,r);else if(i==="object"){if(typeof e.then=="function")return wi(uw(e),t,a,o,r);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return s}function Mu(e,t,a){if(e==null)return e;var o=[],r=0;return wi(e,o,"","",function(i){return t.call(a,i,r++)}),o}function dw(e){if(e._status===-1){var t=e._result,a=t();a.then(function(o){(e._status===0||e._status===-1)&&(e._status=1,e._result=o,a.status===void 0&&(a.status="fulfilled",a.value=o))},function(o){(e._status===0||e._status===-1)&&(e._status=2,e._result=o,a.status===void 0&&(a.status="rejected",a.reason=o))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var s0=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function p0(e){var t=xe.T,a={};a.types=t!==null?t.types:null,xe.T=a;try{var o=e(),r=xe.S;r!==null&&r(a,o),typeof o=="object"&&o!==null&&typeof o.then=="function"&&o.then(lp,s0)}catch(i){s0(i)}finally{t!==null&&a.types!==null&&(t.types=a.types),xe.T=t}}function m0(e){var t=xe.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else p0(m0.bind(null,e))}var fw={map:Mu,forEach:function(e,t,a){Mu(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Mu(e,function(){t++}),t},toArray:function(e){return Mu(e,function(t){return t})||[]},only:function(e){if(!pp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};q.Activity=rw;q.Children=fw;q.Component=Ui;q.Fragment=YI;q.Profiler=WI;q.PureComponent=dp;q.StrictMode=JI;q.Suspense=aw;q.ViewTransition=iw;q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=xe;q.__COMPILER_RUNTIME={__proto__:null,c:function(e){return xe.H.useMemoCache(e)}};q.addTransitionType=m0;q.cache=function(e){return function(){return e.apply(null,arguments)}};q.cacheSignal=function(){return null};q.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var o=u0({},e.props),r=e.key;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)!c0.call(t,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&t.ref===void 0||(o[i]=t[i]);var i=arguments.length-2;if(i===1)o.children=a;else if(1<i){for(var s=Array(i),n=0;n<i;n++)s[n]=arguments[n+2];o.children=s}return cp(e.type,r,o)};q.createContext=function(e){return e={$$typeof:ew,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:ZI,_context:e},e};q.createElement=function(e,t,a){var o,r={},i=null;if(t!=null)for(o in t.key!==void 0&&(i=""+t.key),t)c0.call(t,o)&&o!=="key"&&o!=="__self"&&o!=="__source"&&(r[o]=t[o]);var s=arguments.length-2;if(s===1)r.children=a;else if(1<s){for(var n=Array(s),l=0;l<s;l++)n[l]=arguments[l+2];r.children=n}if(e&&e.defaultProps)for(o in s=e.defaultProps,s)r[o]===void 0&&(r[o]=s[o]);return cp(e,i,r)};q.createRef=function(){return{current:null}};q.forwardRef=function(e){return{$$typeof:tw,render:e}};q.isValidElement=pp;q.lazy=function(e){return{$$typeof:n0,_payload:{_status:-1,_result:e},_init:dw}};q.memo=function(e,t){return{$$typeof:ow,type:e,compare:t===void 0?null:t}};q.startTransition=p0;q.unstable_useCacheRefresh=function(){return xe.H.useCacheRefresh()};q.use=function(e){return xe.H.use(e)};q.useActionState=function(e,t,a){return xe.H.useActionState(e,t,a)};q.useCallback=function(e,t){return xe.H.useCallback(e,t)};q.useContext=function(e){return xe.H.useContext(e)};q.useDebugValue=function(){};q.useDeferredValue=function(e,t){return xe.H.useDeferredValue(e,t)};q.useEffect=function(e,t){return xe.H.useEffect(e,t)};q.useEffectEvent=function(e){return xe.H.useEffectEvent(e)};q.useId=function(){return xe.H.useId()};q.useImperativeHandle=function(e,t,a){return xe.H.useImperativeHandle(e,t,a)};q.useInsertionEffect=function(e,t){return xe.H.useInsertionEffect(e,t)};q.useLayoutEffect=function(e,t){return xe.H.useLayoutEffect(e,t)};q.useMemo=function(e,t){return xe.H.useMemo(e,t)};q.useOptimistic=function(e,t){return xe.H.useOptimistic(e,t)};q.useReducer=function(e,t,a){return xe.H.useReducer(e,t,a)};q.useRef=function(e){return xe.H.useRef(e)};q.useState=function(e){return xe.H.useState(e)};q.useSyncExternalStore=function(e,t,a){return xe.H.useSyncExternalStore(e,t,a)};q.useTransition=function(){return xe.H.useTransition()};q.version="19.3.1"});var B=ba((RD,g0)=>{"use strict";g0.exports=h0()});var L0=ba(pt=>{"use strict";var cw=B();function y0(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function wo(){}var yt={d:{f:wo,r:function(){throw Error(y0(522))},D:wo,C:wo,L:wo,m:wo,X:wo,S:wo,M:wo},p:0,findDOMNode:null},pw=Symbol.for("react.portal"),mw=Symbol.for("react.recoverable"),x0=Symbol.for("react.optimistic_key");function hw(e,t,a){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:pw,key:o==null?null:o===x0?x0:""+o,children:e,containerInfo:t,implementation:a}}var un=cw.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ku(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=yt;pt.browser=function(e){return{$$typeof:mw,_reason:e}};pt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(y0(299));return hw(e,t,null,a)};pt.flushSync=function(e){var t=un.T,a=yt.p;try{if(un.T=null,yt.p=2,e)return e()}finally{un.T=t,yt.p=a,yt.d.f()}};pt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,yt.d.C(e,t))};pt.prefetchDNS=function(e){typeof e=="string"&&yt.d.D(e)};pt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,o=ku(a,t.crossOrigin),r=typeof t.integrity=="string"?t.integrity:void 0,i=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?yt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:o,integrity:r,fetchPriority:i}):a==="script"&&yt.d.X(e,{crossOrigin:o,integrity:r,fetchPriority:i,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};pt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=ku(t.as,t.crossOrigin);yt.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&yt.d.M(e)};pt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,o=ku(a,t.crossOrigin);yt.d.L(e,a,{crossOrigin:o,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};pt.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=ku(t.as,t.crossOrigin);yt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else yt.d.m(e)};pt.requestFormReset=function(e){yt.d.r(e)};pt.unstable_batchedUpdates=function(e,t){return e(t)};pt.useFormState=function(e,t,a){return un.H.useFormState(e,t,a)};pt.useFormStatus=function(){return un.H.useHostTransitionStatus()};pt.version="19.3.1"});var S0=ba((BD,v0)=>{"use strict";function T0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T0)}catch(e){console.error(e)}}T0(),v0.exports=L0()});var lS=ba(cf=>{"use strict";var je=a0(),nL=B(),gw=S0();function b(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function lL(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Yn(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function uL(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function dL(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function b0(e){if(Yn(e)!==e)throw Error(b(188))}function xw(e){var t=e.alternate;if(!t){if(t=Yn(e),t===null)throw Error(b(188));return t!==e?null:e}for(var a=e,o=t;;){var r=a.return;if(r===null)break;var i=r.alternate;if(i===null){if(o=r.return,o!==null){a=o;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===a)return b0(r),e;if(i===o)return b0(r),t;i=i.sibling}throw Error(b(188))}if(a.return!==o.return)a=r,o=i;else{for(var s=!1,n=r.child;n;){if(n===a){s=!0,a=r,o=i;break}if(n===o){s=!0,o=r,a=i;break}n=n.sibling}if(!s){for(n=i.child;n;){if(n===a){s=!0,a=i,o=r;break}if(n===o){s=!0,o=i,a=r;break}n=n.sibling}if(!s)throw Error(b(189))}}if(a.alternate!==o)throw Error(b(190))}if(a.tag!==3)throw Error(b(188));return a.stateNode.current===a?e:t}function fL(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=fL(e),t!==null)return t;e=e.sibling}return null}function Pt(e,t,a,o,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,r,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Pt(e.child,t,a,o,r,i))return!0;e=e.sibling}return!1}function Gr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function C0(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function cL(e){var t=[null,null],a=Gr(e);return a===null||pL(t,e,a.child,{foundSelf:!1}),t}function pL(e,t,a,o){for(;a!==null;){if(a===t)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&pL(e,t,a.child,o))return!0;a=a.sibling}return!1}function $e(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(b(559))}}var Ei=null,Xp=null;function yw(e,t,a){return e===a?!0:e===t?(Ei=e,!0):!1}function Lw(e,t,a){return e===a?(Xp=e,!1):e===t?(Xp!==null&&(Ei=e),!0):!1}function I0(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function $p(e,t,a){for(var o=0,r=e;r;r=a(r))o++;r=0;for(var i=t;i;i=a(i))r++;for(;0<o-r;)e=a(e),o--;for(;0<r-o;)t=a(t),r--;for(;o--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var he=Object.assign,Tw=Symbol.for("react.element"),Du=Symbol.for("react.transitional.element"),gn=Symbol.for("react.portal"),Bi=Symbol.for("react.fragment"),mL=Symbol.for("react.strict_mode"),jp=Symbol.for("react.profiler"),hL=Symbol.for("react.consumer"),ka=Symbol.for("react.context"),ah=Symbol.for("react.forward_ref"),_p=Symbol.for("react.suspense"),Kp=Symbol.for("react.suspense_list"),oh=Symbol.for("react.memo"),ko=Symbol.for("react.lazy"),Yp=Symbol.for("react.activity"),vw=Symbol.for("react.legacy_hidden"),Sw=Symbol.for("react.memo_cache_sentinel"),Jp=Symbol.for("react.view_transition"),bw=Symbol.for("react.recoverable"),w0=Symbol.iterator;function dn(e){return e===null||typeof e!="object"?null:(e=w0&&e[w0]||e["@@iterator"],typeof e=="function"?e:null)}var Cw=Symbol.for("react.client.reference");function Wp(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Cw?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Bi:return"Fragment";case jp:return"Profiler";case mL:return"StrictMode";case _p:return"Suspense";case Kp:return"SuspenseList";case Yp:return"Activity";case Jp:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case gn:return"Portal";case ka:return e.displayName||"Context";case hL:return(e._context.displayName||"Context")+".Consumer";case ah:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case oh:return t=e.displayName||null,t!==null?t:Wp(e.type)||"Memo";case ko:t=e._payload,e=e._init;try{return Wp(e(t))}catch{}}return null}var xn=Array.isArray,O=nL.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe=gw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,kr={pending:!1,data:null,method:null,action:null},Zp=[],Hi=-1;function Oa(e){return{current:e}}function st(e){0>Hi||(e.current=Zp[Hi],Zp[Hi]=null,Hi--)}function Te(e,t){Hi++,Zp[Hi]=e.current,e.current=t}var Ea=Oa(null),En=Oa(null),Vo=Oa(null),xd=Oa(null);function yd(e,t){switch(Te(Vo,t),Te(En,e),Te(Ea,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Fy(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Fy(t),e=Ov(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}st(Ea),Te(Ea,e)}function as(){st(Ea),st(En),st(Vo)}function em(e){var t=e.memoizedState;t!==null&&(cs._currentValue=t.memoizedState,Te(xd,e)),t=Ea.current;var a=Ov(t,e.type);t!==a&&(Te(En,e),Te(Ea,a))}function Ld(e){En.current===e&&(st(Ea),st(En)),xd.current===e&&(st(xd),cs._currentValue=kr)}var mp,U0;function Ao(e){if(mp===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);mp=t&&t[1]||"",U0=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+mp+e+U0}var hp=!1;function gp(e,t){if(!e||hp)return"";hp=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(t){var c=function(){throw Error()};if(Object.defineProperty(c.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(c,[])}catch(x){var f=x}Reflect.construct(e,[],c)}else{try{c.call()}catch(x){f=x}c=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),c=!0,new e}finally{c&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(x){f=x}(c=e())&&typeof c.catch=="function"&&c.catch(function(){})}}catch(x){if(x&&f&&typeof x.stack=="string")return[x.stack,f.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=o.DetermineComponentFrameRoot(),s=i[0],n=i[1];if(s&&n){var l=s.split(`
`),u=n.split(`
`);for(r=o=0;o<l.length&&!l[o].includes("DetermineComponentFrameRoot");)o++;for(;r<u.length&&!u[r].includes("DetermineComponentFrameRoot");)r++;if(o===l.length||r===u.length)for(o=l.length-1,r=u.length-1;1<=o&&0<=r&&l[o]!==u[r];)r--;for(;1<=o&&0<=r;o--,r--)if(l[o]!==u[r]){if(o!==1||r!==1)do if(o--,r--,0>r||l[o]!==u[r]){var d=`
`+l[o].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=o&&0<=r);break}}}finally{hp=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ao(a):""}function Iw(e,t){switch(e.tag){case 26:case 27:case 5:return Ao(e.type);case 16:return Ao("Lazy");case 13:return e.child!==t&&t!==null?Ao("Suspense Fallback"):Ao("Suspense");case 19:return Ao("SuspenseList");case 0:case 15:return gp(e.type,!1);case 11:return gp(e.type.render,!1);case 1:return gp(e.type,!0);case 31:return Ao("Activity");case 30:return Ao("ViewTransition");default:return""}}function A0(e){try{var t="",a=null;do t+=Iw(e,a),a=e,e=e.return;while(e);return t}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var tm=Object.prototype.hasOwnProperty,rh=je.unstable_scheduleCallback,xp=je.unstable_cancelCallback,ww=je.unstable_shouldYield,Uw=je.unstable_requestPaint,Vt=je.unstable_now,Aw=je.unstable_getCurrentPriorityLevel,gL=je.unstable_ImmediatePriority,xL=je.unstable_UserBlockingPriority,Td=je.unstable_NormalPriority,Mw=je.unstable_LowPriority,yL=je.unstable_IdlePriority,kw=je.log,Dw=je.unstable_setDisableYieldValue,Jn=null,Ft=null;function Ro(e){if(typeof kw=="function"&&Dw(e),Ft&&typeof Ft.setStrictMode=="function")try{Ft.setStrictMode(Jn,e)}catch{}}var Nt=Math.clz32?Math.clz32:Ew,Pw=Math.log,Rw=Math.LN2;function Ew(e){return e>>>=0,e===0?32:31-(Pw(e)/Rw|0)|0}var Pu=256,Ru=262144,Eu=4194304;function Ir(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $d(e,t,a){var o=e.pendingLanes;if(o===0)return 0;var r=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var n=o&134217727;return n!==0?(o=n&~i,o!==0?r=Ir(o):(s&=n,s!==0?r=Ir(s):a||(a=n&~e,a!==0&&(r=Ir(a))))):(n=o&~i,n!==0?r=Ir(n):s!==0?r=Ir(s):a||(a=o&~e,a!==0&&(r=Ir(a)))),r===0?0:t!==0&&t!==r&&(t&i)===0&&(i=r&-r,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:r}function Wn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function LL(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var o=31-Nt(a),r=1<<o;t|=e[o],a&=~r}return t}function Bw(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function TL(){var e=Eu;return Eu<<=1,(Eu&62914560)===0&&(Eu=4194304),e}function yp(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Zn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Hw(e,t,a,o,r,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var n=e.entanglements,l=e.expirationTimes,u=e.hiddenUpdates;for(a=s&~a;0<a;){var d=31-Nt(a),c=1<<d;n[d]=0,l[d]=-1;var f=u[d];if(f!==null)for(u[d]=null,d=0;d<f.length;d++){var p=f[d];p!==null&&(p.lane&=-536870913)}a&=~c}o!==0&&vL(e,o,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function vL(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var o=31-Nt(t);e.entangledLanes|=t,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function SL(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var o=31-Nt(a),r=1<<o;r&t|e[o]&t&&(e[o]|=t),a&=~r}}function bL(e,t){var a=t&-t;return a=(a&42)!==0?1:ih(a),(a&(e.suspendedLanes|t))!==0?0:a}function ih(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function sh(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function CL(){var e=oe.p;return e!==0?e:(e=window.event,e===void 0?32:iS(e.type))}function M0(e,t){var a=oe.p;try{return oe.p=e,t()}finally{oe.p=a}}var no=Math.random().toString(36).slice(2),rt="__reactFiber$"+no,Rt="__reactProps$"+no,hs="__reactContainer$"+no,k0="__reactEvents$"+no,Ow="__reactListeners$"+no,qw="__reactHandles$"+no,D0="__reactResources$"+no,el="__reactMarker$"+no,vd="__reactLoad$"+no;function jd(e){delete e[rt],delete e[Rt],delete e[Ow],delete e[qw]}function Ar(e){var t;if(t=e[rt])return t;for(var a=e.parentNode;a;){if(t=a[hs]||a[rt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=_y(e);e!==null;){if(a=e[rt])return a;e=_y(e)}return t}e=a,a=e.parentNode}return null}function gs(e){if(e=e[rt]||e[hs]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function yn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(b(33))}function $i(e){var t=e[D0];return t||(t=e[D0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ze(e){e[el]=!0}function IL(e){e[vd]=void 0}var wL=new Set,UL={};function Qr(e,t){os(e,t),os(e+"Capture",t)}function os(e,t){for(UL[e]=t,e=0;e<t.length;e++)wL.add(t[e])}var Vw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),P0={},R0={};function Fw(e){return tm.call(R0,e)?!0:tm.call(P0,e)?!1:Vw.test(e)?R0[e]=!0:(P0[e]=!0,!1)}var te=!1;function E0(){var e=te;return te=!1,e}function Wu(e,t,a){if(Fw(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var o=t.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function Bu(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ka(e,t,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,o)}}function Bt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function AL(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Nw(e,t,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var r=o.get,i=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function am(e){if(!e._valueTracker){var t=AL(e)?"checked":"value";e._valueTracker=Nw(e,t,""+e[t])}}function ML(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),o="";return e&&(o=AL(e)?e.checked?"true":"false":e.value),e=o,e!==a?(t.setValue(e),!0):!1}var zw=/[\n"\\]/g;function ta(e){return e.replace(zw,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function om(e,t,a,o,r,i,s,n){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Bt(t)):e.value!==""+Bt(t)&&(e.value=""+Bt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?Lp(e,Bt(e.value)):Lp(e,Bt(t)):a!=null?Lp(e,Bt(a)):o!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.name=""+Bt(n):e.removeAttribute("name")}function kL(e,t,a,o,r,i,s,n){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){am(e);return}a=a!=null?""+Bt(a):"",t=t!=null?""+Bt(t):a,n||t===e.value||(e.value=t),e.defaultValue=t}o=o??r,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=n?e.checked:!!o,e.defaultChecked=!!o,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),am(e)}function Lp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ji(e,t,a,o){if(e=e.options,t){t={};for(var r=0;r<a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&o&&(e[a].defaultSelected=!0)}else{for(a=""+Bt(a),t=null,r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,o&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function DL(e,t,a){if(t!=null&&(t=""+Bt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Bt(a):""}function PL(e,t,a,o){if(t==null){if(o!=null){if(a!=null)throw Error(b(92));if(xn(o)){if(1<o.length)throw Error(b(93));o=o[0]}a=o}a==null&&(a=""),t=a}a=Bt(t),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),am(e)}function rs(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Gw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function B0(e,t,a){var o=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":o?e.setProperty(t,a):typeof a!="number"||a===0||Gw.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function RL(e,t,a){if(t!=null&&typeof t!="object")throw Error(b(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||t!=null&&t.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",te=!0);for(var r in t)o=t[r],t.hasOwnProperty(r)&&a[r]!==o&&(B0(e,r,o),te=!0)}else for(var i in t)t.hasOwnProperty(i)&&B0(e,i,t[i])}function nh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Xw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zu(e){return Xw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Da(){}var rm=null;function lh(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Oi=null,_i=null;function H0(e){var t=gs(e);if(t&&(e=t.stateNode)){var a=e[Rt]||null;e:switch(e=t.stateNode,t.type){case"input":if(om(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ta(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var o=a[t];if(o!==e&&o.form===e.form){var r=o[Rt]||null;if(!r)throw Error(b(90));om(o,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<a.length;t++)o=a[t],o.form===e.form&&ML(o)}break e;case"textarea":DL(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&ji(e,!!a.multiple,t,!1)}}}var Tp=!1;function EL(e,t,a){if(Tp)return e(t,a);Tp=!0;try{var o=e(t);return o}finally{if(Tp=!1,(Oi!==null||_i!==null)&&(lf(),Oi&&(t=Oi,e=_i,_i=Oi=null,H0(t),e)))for(t=0;t<e.length;t++)H0(e[t])}}function Bn(e,t){var a=e.stateNode;if(a===null)return null;var o=a[Rt]||null;if(o===null)return null;a=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(b(231,t,typeof a));return a}var to=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),im=!1;if(to)try{Ai={},Object.defineProperty(Ai,"passive",{get:function(){im=!0}}),window.addEventListener("test",Ai,Ai),window.removeEventListener("test",Ai,Ai)}catch{im=!1}var Ai,Eo=null,uh=null,ed=null;function BL(){if(ed)return ed;var e,t=uh,a=t.length,o,r="value"in Eo?Eo.value:Eo.textContent,i=r.length;for(e=0;e<a&&t[e]===r[e];e++);var s=a-e;for(o=1;o<=s&&t[a-o]===r[i-o];o++);return ed=r.slice(e,1<o?1-o:void 0)}function td(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Hu(){return!0}function O0(){return!1}function St(e){function t(a,o,r,i,s){this._reactName=a,this._targetInst=r,this.type=o,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var n in e)e.hasOwnProperty(n)&&(a=e[n],this[n]=a?a(i):i[n]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Hu:O0,this.isPropagationStopped=O0,this}return he(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hu)},persist:function(){},isPersistent:Hu}),t}var er={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_d=St(er),tl=he({},er,{view:0,detail:0}),$w=St(tl),vp,Sp,fn,Kd=he({},tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==fn&&(fn&&e.type==="mousemove"?(vp=e.screenX-fn.screenX,Sp=e.screenY-fn.screenY):Sp=vp=0,fn=e),vp)},movementY:function(e){return"movementY"in e?e.movementY:Sp}}),q0=St(Kd),jw=he({},Kd,{dataTransfer:0}),_w=St(jw),Kw=he({},tl,{relatedTarget:0}),bp=St(Kw),Yw=he({},er,{animationName:0,elapsedTime:0,pseudoElement:0}),Jw=St(Yw),Ww=he({},er,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Zw=St(Ww),eU=he({},er,{data:0}),V0=St(eU),tU={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},aU={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oU={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rU(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=oU[e])?!!t[e]:!1}function dh(){return rU}var iU=he({},tl,{key:function(e){if(e.key){var t=tU[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=td(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?aU[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dh,charCode:function(e){return e.type==="keypress"?td(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?td(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sU=St(iU),nU=he({},Kd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),F0=St(nU),lU=he({},er,{submitter:0}),uU=St(lU),dU=he({},tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dh}),fU=St(dU),cU=he({},er,{propertyName:0,elapsedTime:0,pseudoElement:0}),pU=St(cU),mU=he({},Kd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hU=St(mU),gU=he({},er,{newState:0,oldState:0,source:0}),xU=St(gU),yU=[9,13,27,32],fh=to&&"CompositionEvent"in window,vn=null;to&&"documentMode"in document&&(vn=document.documentMode);var LU=to&&"TextEvent"in window&&!vn,HL=to&&(!fh||vn&&8<vn&&11>=vn),N0=" ",z0=!1;function OL(e,t){switch(e){case"keyup":return yU.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qL(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var qi=!1;function TU(e,t){switch(e){case"compositionend":return qL(t);case"keypress":return t.which!==32?null:(z0=!0,N0);case"textInput":return e=t.data,e===N0&&z0?null:e;default:return null}}function vU(e,t){if(qi)return e==="compositionend"||!fh&&OL(e,t)?(e=BL(),ed=uh=Eo=null,qi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return HL&&t.locale!=="ko"?null:t.data;default:return null}}var SU={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function G0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!SU[e.type]:t==="textarea"}function VL(e,t,a,o){Oi?_i?_i.push(o):_i=[o]:Oi=o,t=Gd(t,"onChange"),0<t.length&&(a=new _d("onChange","change",null,a,o),e.push({event:a,listeners:t}))}var Sn=null,Hn=null;function bU(e){Ev(e,0)}function Yd(e){var t=yn(e);if(ML(t))return e}function Q0(e,t){if(e==="change")return t}var FL=!1;to&&(to?(qu="oninput"in document,qu||(Cp=document.createElement("div"),Cp.setAttribute("oninput","return;"),qu=typeof Cp.oninput=="function"),Ou=qu):Ou=!1,FL=Ou&&(!document.documentMode||9<document.documentMode));var Ou,qu,Cp;function X0(){Sn&&(Sn.detachEvent("onpropertychange",NL),Hn=Sn=null)}function NL(e){if(e.propertyName==="value"&&Yd(Hn)){var t=[];VL(t,Hn,e,lh(e)),EL(bU,t)}}function CU(e,t,a){e==="focusin"?(X0(),Sn=t,Hn=a,Sn.attachEvent("onpropertychange",NL)):e==="focusout"&&X0()}function IU(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yd(Hn)}function wU(e,t){if(e==="click")return Yd(t)}function UU(e,t){if(e==="input"||e==="change")return Yd(t)}function AU(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Gt=typeof Object.is=="function"?Object.is:AU;function On(e,t){if(Gt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var r=a[o];if(!tm.call(t,r)||!Gt(e[r],t[r]))return!1}return!0}function sm(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function j0(e,t){var a=$0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=t&&o>=t)return{node:a,offset:t-e};e=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=$0(a)}}function zL(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?zL(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function GL(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=sm(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=sm(e.document)}return t}function ch(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var MU=to&&"documentMode"in document&&11>=document.documentMode,Vi=null,nm=null,bn=null,lm=!1;function _0(e,t,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lm||Vi==null||Vi!==sm(o)||(o=Vi,"selectionStart"in o&&ch(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),bn&&On(bn,o)||(bn=o,o=Gd(nm,"onSelect"),0<o.length&&(t=new _d("onSelect","select",null,t,a),e.push({event:t,listeners:o}),t.target=Vi)))}function br(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Fi={animationend:br("Animation","AnimationEnd"),animationiteration:br("Animation","AnimationIteration"),animationstart:br("Animation","AnimationStart"),transitionrun:br("Transition","TransitionRun"),transitionstart:br("Transition","TransitionStart"),transitioncancel:br("Transition","TransitionCancel"),transitionend:br("Transition","TransitionEnd")},Ip={},QL={};to&&(QL=document.createElement("div").style,"AnimationEvent"in window||(delete Fi.animationend.animation,delete Fi.animationiteration.animation,delete Fi.animationstart.animation),"TransitionEvent"in window||delete Fi.transitionend.transition);function Xr(e){if(Ip[e])return Ip[e];if(!Fi[e])return e;var t=Fi[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in QL)return Ip[e]=t[a];return e}var XL=Xr("animationend"),$L=Xr("animationiteration"),jL=Xr("animationstart"),kU=Xr("transitionrun"),DU=Xr("transitionstart"),PU=Xr("transitioncancel"),_L=Xr("transitionend"),KL=new Map,um="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");um.push("scrollEnd");function ya(e,t){KL.set(e,t),Qr(t,[e])}var RU=0;function ao(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=xa.identifierPrefix;var a=RU++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function K0(e){if(e==null||typeof e=="string")return e;var t=null,a=ts;if(a!==null)for(var o=0;o<a.length;o++){var r=e[a[o]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function lo(e,t){return e=K0(e),t=K0(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Sd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Wt=[],Ni=0,ph=0;function Jd(){for(var e=Ni,t=ph=Ni=0;t<e;){var a=Wt[t];Wt[t++]=null;var o=Wt[t];Wt[t++]=null;var r=Wt[t];Wt[t++]=null;var i=Wt[t];if(Wt[t++]=null,o!==null&&r!==null){var s=o.pending;s===null?r.next=r:(r.next=s.next,s.next=r),o.pending=r}i!==0&&YL(a,r,i)}}function Wd(e,t,a,o){Wt[Ni++]=e,Wt[Ni++]=t,Wt[Ni++]=a,Wt[Ni++]=o,ph|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function mh(e,t,a,o){return Wd(e,t,a,o),bd(e)}function $r(e,t){return Wd(e,null,null,t),bd(e)}function YL(e,t,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var r=!1,i=e.return;i!==null;)i.childLanes|=a,o=i.alternate,o!==null&&(o.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&t!==null&&(r=31-Nt(a),e=i.hiddenUpdates,o=e[r],o===null?e[r]=[t]:o.push(t),t.lane=a|536870912),i):null}function bd(e){if(50<Rn)throw Rn=0,fd=null,Error(b(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var zi={};function EU(e,t,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kt(e,t,a,o){return new EU(e,t,a,o)}function hh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Za(e,t){var a=e.alternate;return a===null?(a=kt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function JL(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ad(e,t,a,o,r,i){var s=0;if(o=e,typeof o=="function")hh(o)&&(s=1);else if(typeof o=="string")s=s2(e,a,Ea.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(o){case Yp:return e=kt(31,a,t,r),e.elementType=Yp,e.lanes=i,e;case Bi:return Dr(a.children,r,i,t);case mL:s=8,r|=24;break;case jp:return e=kt(12,a,t,r|2),e.elementType=jp,e.lanes=i,e;case _p:return e=kt(13,a,t,r),e.elementType=_p,e.lanes=i,e;case Kp:return e=kt(19,a,t,r),e.elementType=Kp,e.lanes=i,e;case vw:case Jp:return e=r|32,e=kt(30,a,t,e),e.elementType=Jp,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case ka:s=10;break e;case hL:s=9;break e;case ah:s=11;break e;case oh:s=14;break e;case ko:s=16,o=null;break e}s=29,a=Error(b(130,e===null?"null":typeof e,"")),o=null}return t=kt(s,a,t,r),t.elementType=e,t.type=o,t.lanes=i,t}function Dr(e,t,a,o){return e=kt(7,e,o,t),e.lanes=a,e}function wp(e,t,a){return e=kt(6,e,null,t),e.lanes=a,e}function WL(e){var t=kt(18,null,null,0);return t.stateNode=e,t}function Up(e,t,a){return t=kt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Y0=new WeakMap;function aa(e,t){if(typeof e=="object"&&e!==null){var a=Y0.get(e);return a!==void 0?a:(t={value:e,source:t,stack:A0(t)},Y0.set(e,t),t)}return{value:e,source:t,stack:A0(t)}}var Gi=[],Qi=0,Cd=null,qn=0,Zt=[],ea=0,Ko=null,Pa=1,Ra="";function Ja(e,t){Gi[Qi++]=qn,Gi[Qi++]=Cd,Cd=e,qn=t}function ZL(e,t,a){Zt[ea++]=Pa,Zt[ea++]=Ra,Zt[ea++]=Ko,Ko=e;var o=Pa;e=Ra;var r=32-Nt(o)-1;o&=~(1<<r),a+=1;var i=32-Nt(t)+r;if(30<i){var s=r-r%5;i=(o&(1<<s)-1).toString(32),o>>=s,r-=s,Pa=1<<32-Nt(t)+r|a<<r|o,Ra=i+e}else Pa=1<<i|a<<r|o,Ra=e}function Zd(e){e.return!==null&&(Ja(e,1),ZL(e,1,0))}function gh(e){for(;e===Cd;)Cd=Gi[--Qi],Gi[Qi]=null,qn=Gi[--Qi],Gi[Qi]=null;for(;e===Ko;)Ko=Zt[--ea],Zt[ea]=null,Ra=Zt[--ea],Zt[ea]=null,Pa=Zt[--ea],Zt[ea]=null}function eT(e,t){Zt[ea++]=Pa,Zt[ea++]=Ra,Zt[ea++]=Ko,Pa=t.id,Ra=t.overflow,Ko=e}var et=null,Le=null,$=!1,Fo=null,oa=!1,dm=Error(b(519));function Yo(e){var t=Error(b(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vn(aa(t,e)),dm}function J0(e){var t=e.stateNode,a=e.type,o=e.memoizedProps;switch(t[rt]=e,t[Rt]=o,a){case"dialog":K("cancel",t),K("close",t);break;case"iframe":case"object":case"embed":K("load",t);break;case"video":case"audio":for(a=0;a<Gn.length;a++)K(Gn[a],t);break;case"source":K("error",t);break;case"img":case"image":case"link":K("error",t),K("load",t);break;case"details":K("toggle",t);break;case"input":K("invalid",t),kL(t,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":K("invalid",t);break;case"textarea":K("invalid",t),PL(t,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||o.suppressHydrationWarning===!0||Hv(t.textContent,a)?(o.popover!=null&&(K("beforetoggle",t),K("toggle",t)),o.onScroll!=null&&K("scroll",t),o.onScrollEnd!=null&&K("scrollend",t),o.onClick!=null&&(t.onclick=Da),t=!0):t=!1,t||Yo(e,!0)}function Id(e){for(et=e.return;et;)switch(et.tag){case 5:case 31:case 13:oa=!1;return;case 27:case 3:oa=!0;return;default:et=et.return}}function Mi(e){if(e!==et)return!1;if(!$)return Id(e),$=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||_m(e.type,e.memoizedProps)),a=!a),a&&Le&&Yo(e),Id(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(b(317));Le=jy(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(b(317));Le=jy(e)}else t===27?(t=Le,tr(e.type)?(e=Wm,Wm=null,Le=e):Le=t):Le=et?ra(e.stateNode.nextSibling):null;return!0}function Br(){Le=et=null,$=!1}function Ap(){var e=Fo;return e!==null&&(At===null?At=e:At.push.apply(At,e),Fo=null),e}function Vn(e){Fo===null?Fo=[e]:Fo.push(e)}var fm=Oa(null),jr=null,Wa=null;function Bo(e,t,a){Te(fm,t._currentValue),t._currentValue=a}function eo(e){e._currentValue=fm.current,st(fm)}function od(e,t,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===a)break;e=e.return}}function cm(e,t,a,o){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var s=r.child;i=i.firstContext;e:for(;i!==null;){var n=i;i=r;for(var l=0;l<t.length;l++)if(n.context===t[l]){i.lanes|=a,n=i.alternate,n!==null&&(n.lanes|=a),od(i.return,a,e),o||(s=null);break e}i=n.next}}else if(r.tag===18){if(s=r.return,s===null)throw Error(b(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),od(s,a,e),s=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),od(r.return,a,e),s=r.child,s=s!==null?s.sibling:null):s=r.child;if(s!==null)s.return=r;else for(s=r;s!==null;){if(s===e){s=null;break}if(r=s.sibling,r!==null){r.return=s.return,s=r;break}s=s.return}r=s}}function Hr(e,t,a,o){e=null;for(var r=t,i=!1;r!==null;){if(!i){if((r.flags&524288)!==0)i=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var s=r.alternate;if(s===null)throw Error(b(387));if(s=s.memoizedProps,s!==null){var n=r.type;Gt(r.pendingProps.value,s.value)||(e!==null?e.push(n):e=[n])}}else if(r===xd.current){if(s=r.alternate,s===null)throw Error(b(387));s.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(cs):e=[cs])}r=r.return}return e!==null&&cm(t,e,a,o),t.flags|=262144,e!==null}function wd(e){for(e=e.firstContext;e!==null;){if(!Gt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Or(e){jr=e,Wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function it(e){return tT(jr,e)}function Vu(e,t){return jr===null&&Or(e),tT(e,t)}function tT(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Wa===null){if(e===null)throw Error(b(308));Wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Wa=Wa.next=t;return a}var BU=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},HU=je.unstable_scheduleCallback,OU=je.unstable_NormalPriority,ze={$$typeof:ka,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xh(){return{controller:new BU,data:new Map,refCount:0}}function al(e){e.refCount--,e.refCount===0&&HU(OU,function(){e.controller.abort()})}function W0(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var o=t[e];a.indexOf(o)===-1&&a.push(o)}}}var Ln=null;function qU(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Cn=null,pm=0,qr=0,Ki=null;function VU(e,t){if(Cn===null){var a=Cn=[];pm=0,qr=Xh(),Ki={status:"pending",value:void 0,then:function(o){a.push(o)}}}return pm++,t.then(Z0,Z0),t}function Z0(){if(--pm===0&&(Ln=null,Cn!==null)){Ki!==null&&(Ki.status="fulfilled");var e=Cn;Cn=null,qr=0,Ki=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function FU(e,t){var a=[],o={status:"pending",value:null,reason:null,then:function(r){a.push(r)}};return e.then(function(){o.status="fulfilled",o.value=t;for(var r=0;r<a.length;r++)(0,a[r])(t)},function(r){for(o.status="rejected",o.reason=r,r=0;r<a.length;r++)(0,a[r])(void 0)}),o}var ey=O.S;O.S=function(e,t){if(Lv=Vt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&VU(e,t),Ln!==null)for(var a=us;a!==null;)W0(a,Ln),a=a.next;if(a=e.types,a!==null){for(var o=us;o!==null;)W0(o,a),o=o.next;if(qr!==0){o=Ln,o===null&&(o=Ln=[]);for(var r=0;r<a.length;r++){var i=a[r];o.indexOf(i)===-1&&o.push(i)}}}ey!==null&&ey(e,t)};var Pr=Oa(null);function yh(){var e=Pr.current;return e!==null?e:me.pooledCache}function rd(e,t){t===null?Te(Pr,Pr.current):Te(Pr,t.pool)}function aT(){var e=yh();return e===null?null:{parent:ze._currentValue,pool:e}}var xs=Error(b(460)),Lh=Error(b(474)),ef=Error(b(542)),Ud={then:function(){}};function ty(e){return e=e.status,e==="fulfilled"||e==="rejected"}function oT(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Da,Da),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,oy(e),e===void 0&&!("reason"in t)?Error(b(600)):e;default:if(typeof t.status=="string")t.then(Da,Da);else{if(e=me,e!==null&&100<e.shellSuspendCounter)throw Error(b(482));e=t,e.status="pending",e.then(function(o){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=o}},function(o){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=o}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,oy(e),e}throw Rr=t,xs}}function wr(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Rr=a,xs):a}}var Rr=null;function ay(){if(Rr===null)throw Error(b(459));var e=Rr;return Rr=null,e}function oy(e){if(e===xs||e===ef)throw Error(b(483))}var Yi=null,Fn=0;function Fu(e){var t=Fn;return Fn+=1,Yi===null&&(Yi=[]),oT(Yi,e,t)}function Uo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Nu(e,t){throw t.$$typeof===Tw?Error(b(525)):(e=Object.prototype.toString.call(t),Error(b(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function rT(e){function t(m,h){if(e){var g=m.deletions;g===null?(m.deletions=[h],m.flags|=16):g.push(h)}}function a(m,h){if(!e)return null;for(;h!==null;)t(m,h),h=h.sibling;return null}function o(m){for(var h=new Map;m!==null;)m.key===null?h.set(m.index,m):h.set(m.key,m),m=m.sibling;return h}function r(m,h){return m=Za(m,h),m.index=0,m.sibling=null,m}function i(m,h,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<h?(m.flags|=2,h):g):(m.flags|=134217730,h)):(m.flags|=1048576,h)}function s(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function n(m,h,g,y){return h===null||h.tag!==6?(h=wp(g,m.mode,y),h.return=m,h):(h=r(h,g),h.return=m,h)}function l(m,h,g,y){var v=g.type;return v===Bi?(m=d(m,h,g.props.children,y,g.key),Uo(m,g),m):h!==null&&(h.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===ko&&wr(v)===h.type)?(h=r(h,g.props),Uo(h,g),h.return=m,h):(h=ad(g.type,g.key,g.props,null,m.mode,y),Uo(h,g),h.return=m,h)}function u(m,h,g,y){return h===null||h.tag!==4||h.stateNode.containerInfo!==g.containerInfo||h.stateNode.implementation!==g.implementation?(h=Up(g,m.mode,y),h.return=m,h):(h=r(h,g.children||[]),h.return=m,h)}function d(m,h,g,y,v){return h===null||h.tag!==7?(h=Dr(g,m.mode,y,v),h.return=m,h):(h=r(h,g),h.return=m,h)}function c(m,h,g){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return h=wp(""+h,m.mode,g),h.return=m,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Du:return g=ad(h.type,h.key,h.props,null,m.mode,g),Uo(g,h),g.return=m,g;case gn:return h=Up(h,m.mode,g),h.return=m,h;case ko:return h=wr(h),c(m,h,g)}if(xn(h)||dn(h))return h=Dr(h,m.mode,g,null),h.return=m,h;if(typeof h.then=="function")return c(m,Fu(h),g);if(h.$$typeof===ka)return c(m,Vu(m,h),g);Nu(m,h)}return null}function f(m,h,g,y){var v=h!==null?h.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return v!==null?null:n(m,h,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Du:return g.key===v?l(m,h,g,y):null;case gn:return g.key===v?u(m,h,g,y):null;case ko:return g=wr(g),f(m,h,g,y)}if(xn(g)||dn(g))return v!==null?null:d(m,h,g,y,null);if(typeof g.then=="function")return f(m,h,Fu(g),y);if(g.$$typeof===ka)return f(m,h,Vu(m,g),y);Nu(m,g)}return null}function p(m,h,g,y,v){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return m=m.get(g)||null,n(h,m,""+y,v);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Du:return m=m.get(y.key===null?g:y.key)||null,l(h,m,y,v);case gn:return m=m.get(y.key===null?g:y.key)||null,u(h,m,y,v);case ko:return y=wr(y),p(m,h,g,y,v)}if(xn(y)||dn(y))return m=m.get(g)||null,d(h,m,y,v,null);if(typeof y.then=="function")return p(m,h,g,Fu(y),v);if(y.$$typeof===ka)return p(m,h,g,Vu(h,y),v);Nu(h,y)}return null}function x(m,h,g,y){for(var v=null,w=null,I=h,S=h=0,U=null;I!==null&&S<g.length;S++){I.index>S?(U=I,I=null):U=I.sibling;var C=f(m,I,g[S],y);if(C===null){I===null&&(I=U);break}e&&I&&C.alternate===null&&t(m,I),h=i(C,h,S),w===null?v=C:w.sibling=C,w=C,I=U}if(S===g.length)return a(m,I),$&&Ja(m,S),v;if(I===null){for(;S<g.length;S++)I=c(m,g[S],y),I!==null&&(h=i(I,h,S),w===null?v=I:w.sibling=I,w=I);return $&&Ja(m,S),v}for(I=o(I);S<g.length;S++)U=p(I,m,S,g[S],y),U!==null&&(e&&(C=U.alternate,C!==null&&I.delete(C.key===null?S:C.key)),h=i(U,h,S),w===null?v=U:w.sibling=U,w=U);return e&&I.forEach(function(P){return t(m,P)}),$&&Ja(m,S),v}function L(m,h,g,y){if(g==null)throw Error(b(151));for(var v=null,w=null,I=h,S=h=0,U=null,C=g.next();I!==null&&!C.done;S++,C=g.next()){I.index>S?(U=I,I=null):U=I.sibling;var P=f(m,I,C.value,y);if(P===null){I===null&&(I=U);break}e&&I&&P.alternate===null&&t(m,I),h=i(P,h,S),w===null?v=P:w.sibling=P,w=P,I=U}if(C.done)return a(m,I),$&&Ja(m,S),v;if(I===null){for(;!C.done;S++,C=g.next())C=c(m,C.value,y),C!==null&&(h=i(C,h,S),w===null?v=C:w.sibling=C,w=C);return $&&Ja(m,S),v}for(I=o(I);!C.done;S++,C=g.next())C=p(I,m,S,C.value,y),C!==null&&(e&&(U=C.alternate,U!==null&&I.delete(U.key===null?S:U.key)),h=i(C,h,S),w===null?v=C:w.sibling=C,w=C);return e&&I.forEach(function(G){return t(m,G)}),$&&Ja(m,S),v}function T(m,h,g,y){if(typeof g=="object"&&g!==null&&g.type===Bi&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Du:e:{for(var v=g.key;h!==null;){if(h.key===v){if(v=g.type,v===Bi){if(h.tag===7){a(m,h.sibling),y=r(h,g.props.children),Uo(y,g),y.return=m,m=y;break e}}else if(h.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===ko&&wr(v)===h.type){a(m,h.sibling),y=r(h,g.props),Uo(y,g),y.return=m,m=y;break e}a(m,h);break}else t(m,h);h=h.sibling}g.type===Bi?(y=Dr(g.props.children,m.mode,y,g.key),Uo(y,g),y.return=m,m=y):(y=ad(g.type,g.key,g.props,null,m.mode,y),Uo(y,g),y.return=m,m=y)}return s(m);case gn:e:{for(v=g.key;h!==null;){if(h.key===v)if(h.tag===4&&h.stateNode.containerInfo===g.containerInfo&&h.stateNode.implementation===g.implementation){a(m,h.sibling),y=r(h,g.children||[]),y.return=m,m=y;break e}else{a(m,h);break}else t(m,h);h=h.sibling}y=Up(g,m.mode,y),y.return=m,m=y}return s(m);case ko:return g=wr(g),T(m,h,g,y)}if(xn(g))return x(m,h,g,y);if(dn(g)){if(v=dn(g),typeof v!="function")throw Error(b(150));return g=v.call(g),L(m,h,g,y)}if(typeof g.then=="function")return T(m,h,Fu(g),y);if(g.$$typeof===ka)return T(m,h,Vu(m,g),y);Nu(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,h!==null&&h.tag===6?(a(m,h.sibling),y=r(h,g),y.return=m,m=y):(a(m,h),y=wp(g,m.mode,y),y.return=m,m=y),s(m)):a(m,h)}return function(m,h,g,y){try{Fn=0;var v=T(m,h,g,y);return Yi=null,v}catch(I){if(I===xs||I===ef)throw I;var w=kt(29,I,null,m.mode);return w.lanes=y,w.return=m,w}}}var Vr=rT(!0),iT=rT(!1),Do=!1;function Th(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function No(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function zo(e,t,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(ae&2)!==0){var r=o.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),o.pending=t,t=bd(e),YL(e,null,a),t}return Wd(e,o,t,a),bd(e)}function In(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,SL(e,a)}}function Mp(e,t){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var r=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?r=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?r=i=t:i=i.next=t}else r=i=t;a={baseState:o.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var hm=!1;function wn(){if(hm){var e=Ki;if(e!==null)throw e}}function Un(e,t,a,o){hm=!1;var r=e.updateQueue;Do=!1;var i=r.firstBaseUpdate,s=r.lastBaseUpdate,n=r.shared.pending;if(n!==null){r.shared.pending=null;var l=n,u=l.next;l.next=null,s===null?i=u:s.next=u,s=l;var d=e.alternate;d!==null&&(d=d.updateQueue,n=d.lastBaseUpdate,n!==s&&(n===null?d.firstBaseUpdate=u:n.next=u,d.lastBaseUpdate=l))}if(i!==null){var c=r.baseState;s=0,d=u=l=null,n=i;do{var f=n.lane&-536870913,p=f!==n.lane;if(p?(W&f)===f:(o&f)===f){f!==0&&f===qr&&(hm=!0),d!==null&&(d=d.next={lane:0,tag:n.tag,payload:n.payload,callback:null,next:null});e:{var x=e,L=n;f=t;var T=a;switch(L.tag){case 1:if(x=L.payload,typeof x=="function"){c=x.call(T,c,f);break e}c=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=L.payload,f=typeof x=="function"?x.call(T,c,f):x,f==null)break e;c=he({},c,f);break e;case 2:Do=!0}}f=n.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=r.callbacks,p===null?r.callbacks=[f]:p.push(f))}else p={lane:f,tag:n.tag,payload:n.payload,callback:n.callback,next:null},d===null?(u=d=p,l=c):d=d.next=p,s|=f;if(n=n.next,n===null){if(n=r.shared.pending,n===null)break;p=n,n=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);d===null&&(l=c),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=d,i===null&&(r.shared.lanes=0),Zo|=s,e.lanes=s,e.memoizedState=c}}function sT(e,t){if(typeof e!="function")throw Error(b(191,e));e.call(t)}function nT(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)sT(a[e],t)}var Jo=Oa(null),Ad=Oa(0);function ry(e,t){e=so,Te(Ad,e),Te(Jo,t),so=e|t.baseLanes}function gm(){Te(Ad,so),Te(Jo,Jo.current)}function vh(){so=Ad.current,st(Jo),st(Ad)}var ut=Oa(null),mt=null;function Go(e){var t=e.alternate;Te(nt,nt.current&1),Te(ut,e),mt===null&&(t===null||Jo.current!==null||t.memoizedState!==null)&&(mt=e)}function xm(e){Te(nt,nt.current),Te(ut,e),mt===null&&(mt=e)}function lT(e){e.tag===22?(Te(nt,nt.current),Te(ut,e),mt===null&&(mt=e)):Qo()}function Qo(){Te(nt,nt.current),Te(ut,ut.current)}function Ht(e){st(ut),mt===e&&(mt=null),st(nt)}var nt=Oa(0);function Nn(e,t){Te(ut,ut.current),Te(nt,t)}function Sh(e){st(nt),st(ut),mt===e&&(mt=null)}function Md(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Jm(a)||Kh(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var oo=0,N=null,ce=null,Ne=null,kd=!1,Ji=!1,Fr=!1,Dd=0,zn=0,Wi=null,NU=0;function Ee(){throw Error(b(321))}function bh(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Gt(e[a],t[a]))return!1;return!0}function Ch(e,t,a,o,r,i){return oo=i,N=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?VT:FT,Fr=!1,i=a(o,r),Fr=!1,Ji&&(i=dT(t,a,o,r)),uT(e),i}function uT(e){O.H=Pd;var t=ce!==null&&ce.next!==null;if(oo=0,Ne=ce=N=null,kd=!1,zn=0,Wi=null,t)throw Error(b(300));e===null||Ge||(e=e.dependencies,e!==null&&wd(e)&&(Ge=!0))}function dT(e,t,a,o){N=e;var r=0;do{if(Ji&&(Wi=null),zn=0,Ji=!1,25<=r)throw Error(b(301));if(r+=1,Ne=ce=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}O.H=KU,i=t(a,o)}while(Ji);return i}function zU(){var e=O.H,t=e.useState()[0];return t=typeof t.then=="function"?ol(t):t,e=e.useState()[0],(ce!==null?ce.memoizedState:null)!==e&&(N.flags|=1024),t}function Ih(){var e=Dd!==0;return Dd=0,e}function wh(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Uh(e){if(kd){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}kd=!1}oo=0,Ne=ce=N=null,Ji=!1,zn=Dd=0,Wi=null}function vt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ne===null?N.memoizedState=Ne=e:Ne=Ne.next=e,Ne}function He(){if(ce===null){var e=N.alternate;e=e!==null?e.memoizedState:null}else e=ce.next;var t=Ne===null?N.memoizedState:Ne.next;if(t!==null)Ne=t,ce=e;else{if(e===null)throw N.alternate===null?Error(b(467)):Error(b(310));ce=e,e={memoizedState:ce.memoizedState,baseState:ce.baseState,baseQueue:ce.baseQueue,queue:ce.queue,next:null},Ne===null?N.memoizedState=Ne=e:Ne=Ne.next=e}return Ne}function tf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ol(e){var t=zn;return zn+=1,Wi===null&&(Wi=[]),e=oT(Wi,e,t),t=N,(Ne===null?t.memoizedState:Ne.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?VT:FT),e}function af(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ol(e);if(e.$$typeof===bw)return;if(e.$$typeof===ka)return it(e)}throw Error(b(438,String(e)))}function Ah(e){var t=null,a=N.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var o=N.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(t={data:o.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=tf(),N.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),o=0;o<e;o++)a[o]=Sw;return t.index++,a}function ro(e,t){return typeof t=="function"?t(e):t}function id(e){var t=He();return Mh(t,ce,e)}function Mh(e,t,a){var o=e.queue;if(o===null)throw Error(b(311));o.lastRenderedReducer=a;var r=e.baseQueue,i=o.pending;if(i!==null){if(r!==null){var s=r.next;r.next=i.next,i.next=s}t.baseQueue=r=i,o.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{t=r.next;var n=s=null,l=null,u=t,d=!1;do{var c=u.lane&-536870913;if(c!==u.lane?(W&c)===c:(oo&c)===c){var f=u.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),c===qr&&(d=!0);else if((oo&f)===f){u=u.next,f===qr&&(d=!0);continue}else c={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(n=l=c,s=i):l=l.next=c,N.lanes|=f,Zo|=f;c=u.action,Fr&&a(i,c),i=u.hasEagerState?u.eagerState:a(i,c)}else f={lane:c,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(n=l=f,s=i):l=l.next=f,N.lanes|=c,Zo|=c;u=u.next}while(u!==null&&u!==t);if(l===null?s=i:l.next=n,!Gt(i,e.memoizedState)&&(Ge=!0,d&&(a=Ki,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=l,o.lastRenderedState=i}return r===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function kp(e){var t=He(),a=t.queue;if(a===null)throw Error(b(311));a.lastRenderedReducer=e;var o=a.dispatch,r=a.pending,i=t.memoizedState;if(r!==null){a.pending=null;var s=r=r.next;do i=e(i,s.action),s=s.next;while(s!==r);Gt(i,t.memoizedState)||(Ge=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,o]}function fT(e,t,a){var o=N,r=He(),i=$;if(i){if(a===void 0)throw Error(b(407));a=a()}else a=t();var s=!Gt((ce||r).memoizedState,a);if(s&&(r.memoizedState=a,Ge=!0),r=r.queue,kh(mT.bind(null,o,r,e),[e]),e=r.getSnapshot!==t||s||Ne!==null&&(Ne.memoizedState.tag&1)!==0,is(e?9:8,{destroy:void 0},pT.bind(null,o,r,a,t),null),e){if(o.flags|=2048,me===null)throw Error(b(349));i||(oo&127)!==0||cT(o,t,a)}return a}function cT(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=N.updateQueue,t===null?(t=tf(),N.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function pT(e,t,a,o){t.value=a,t.getSnapshot=o,hT(t)&&gT(e)}function mT(e,t,a){return a(function(){hT(t)&&gT(e)})}function hT(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Gt(e,a)}catch{return!0}}function gT(e){var t=$r(e,2);t!==null&&Dt(t,e,2)}function ym(e){var t=vt();if(typeof e=="function"){var a=e;if(e=a(),Fr){Ro(!0);try{a()}finally{Ro(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ro,lastRenderedState:e},t}function xT(e,t,a,o){return e.baseState=a,Mh(e,ce,typeof o=="function"?o:ro)}function GU(e,t,a,o,r){if(rf(e))throw Error(b(485));if(e=t.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};O.T!==null?a(!0):i.isTransition=!1,o(i),a=t.pending,a===null?(i.next=t.pending=i,yT(t,i)):(i.next=a.next,t.pending=a.next=i)}}function yT(e,t){var a=t.action,o=t.payload,r=e.state;if(t.isTransition){var i=O.T,s={};s.types=i!==null?i.types:null,O.T=s;try{var n=a(r,o),l=O.S;l!==null&&l(s,n),iy(e,t,n)}catch(u){Lm(e,t,u)}finally{i!==null&&s.types!==null&&(i.types=s.types),O.T=i}}else try{i=a(r,o),iy(e,t,i)}catch(u){Lm(e,t,u)}}function iy(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){sy(e,t,o)},function(o){return Lm(e,t,o)}):sy(e,t,a)}function sy(e,t,a){t.status="fulfilled",t.value=a,LT(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,yT(e,a)))}function Lm(e,t,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do t.status="rejected",t.reason=a,LT(t),t=t.next;while(t!==o)}e.action=null}function LT(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function TT(e,t){return t}function ny(e,t){if($){var a=me.formState;if(a!==null){e:{var o=N;if($){if(Le){t:{for(var r=Le,i=oa;r.nodeType!==8;){if(!i){r=null;break t}if(r=ra(r.nextSibling),r===null){r=null;break t}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){Le=ra(r.nextSibling),o=r.data==="F!";break e}}Yo(o)}o=!1}o&&(t=a[0])}}return a=vt(),a.memoizedState=a.baseState=t,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:TT,lastRenderedState:t},a.queue=o,a=HT.bind(null,N,o),o.dispatch=a,o=ym(!1),i=Eh.bind(null,N,!1,o.queue),o=vt(),r={state:t,dispatch:null,action:e,pending:null},o.queue=r,a=GU.bind(null,N,r,i,a),r.dispatch=a,o.memoizedState=e,[t,a,!1]}function ly(e){var t=He();return vT(t,ce,e)}function vT(e,t,a){if(t=Mh(e,t,TT)[0],e=id(ro)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var o=ol(t)}catch(s){throw s===xs?ef:s}else o=t;t=He();var r=t.queue,i=r.dispatch;return a!==t.memoizedState&&(N.flags|=2048,is(9,{destroy:void 0},QU.bind(null,r,a),null)),[o,i,e]}function QU(e,t){e.action=t}function uy(e){var t=He(),a=ce;if(a!==null)return vT(t,a,e);He(),t=t.memoizedState,a=He();var o=a.queue.dispatch;return a.memoizedState=e,[t,o,!1]}function is(e,t,a,o){return e={tag:e,create:a,deps:o,inst:t,next:null},t=N.updateQueue,t===null&&(t=tf(),N.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,t.lastEffect=e),e}function ST(){return He().memoizedState}function sd(e,t,a,o){var r=vt();N.flags|=e,r.memoizedState=is(1|t,{destroy:void 0},a,o===void 0?null:o)}function of(e,t,a,o){var r=He();o=o===void 0?null:o;var i=r.memoizedState.inst;ce!==null&&o!==null&&bh(o,ce.memoizedState.deps)?r.memoizedState=is(t,i,a,o):(N.flags|=e,r.memoizedState=is(1|t,i,a,o))}function dy(e,t){sd(8390656,8,e,t)}function kh(e,t){of(2048,8,e,t)}function XU(e){N.flags|=4;var t=N.updateQueue;if(t===null)t=tf(),N.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function bT(e){var t=He().memoizedState;return XU({ref:t,nextImpl:e}),function(){if((ae&2)!==0)throw Error(b(440));return t.impl.apply(void 0,arguments)}}function CT(e,t){return of(4,2,e,t)}function IT(e,t){return of(4,4,e,t)}function wT(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function UT(e,t,a){a=a!=null?a.concat([e]):null,of(4,4,wT.bind(null,t,e),a)}function Dh(){}function AT(e,t){var a=He();t=t===void 0?null:t;var o=a.memoizedState;return t!==null&&bh(t,o[1])?o[0]:(a.memoizedState=[e,t],e)}function MT(e,t){var a=He();t=t===void 0?null:t;var o=a.memoizedState;if(t!==null&&bh(t,o[1]))return o[0];if(o=e(),Fr){Ro(!0);try{e()}finally{Ro(!1)}}return a.memoizedState=[o,t],o}function Ph(e,t,a){return a===void 0||(oo&1073741824)!==0&&(W&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=vv(),N.lanes|=e,Zo|=e,a)}function kT(e,t,a,o){return Gt(a,t)?a:Jo.current!==null?(e=Ph(e,a,o),Gt(e,t)||(Ge=!0),e):(oo&106)===0||(oo&1073741824)!==0&&(W&261930)===0?(Ge=!0,e.memoizedState=a):(e=vv(),N.lanes|=e,Zo|=e,t)}function DT(e,t,a,o,r){var i=oe.p;oe.p=i!==0&&8>i?i:8;var s=O.T,n={};n.types=s!==null?s.types:null,O.T=n,Eh(e,!1,t,a);try{var l=r(),u=O.S;if(u!==null&&u(n,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=FU(l,o);An(e,t,d,zt(e))}else An(e,t,o,zt(e))}catch(c){An(e,t,{then:function(){},status:"rejected",reason:c},zt())}finally{oe.p=i,s!==null&&n.types!==null&&(s.types=n.types),O.T=s}}function $U(){}function Tm(e,t,a,o){if(e.tag!==5)throw Error(b(476));var r=PT(e).queue;DT(e,r,t,kr,a===null?$U:function(){return RT(e),a(o)})}function PT(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:kr,baseState:kr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ro,lastRenderedState:kr},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ro,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function RT(e){var t=PT(e);t.next===null&&(t=e.alternate.memoizedState),An(e,t.next.queue,{},zt())}function Rh(){return it(cs)}function ET(){return He().memoizedState}function BT(){return He().memoizedState}function jU(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=zt();e=No(a);var o=zo(t,e,a);o!==null&&(Dt(o,t,a),In(o,t,a)),t={cache:xh()},e.payload=t;return}t=t.return}}function _U(e,t,a){var o=zt();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},rf(e)?OT(t,a):(a=mh(e,t,a,o),a!==null&&(Dt(a,e,o),qT(a,t,o)))}function HT(e,t,a){var o=zt();An(e,t,a,o)}function An(e,t,a,o){var r={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(rf(e))OT(t,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,n=i(s,a);if(r.hasEagerState=!0,r.eagerState=n,Gt(n,s))return Wd(e,t,r,0),me===null&&Jd(),!1}catch{}if(a=mh(e,t,r,o),a!==null)return Dt(a,e,o),qT(a,t,o),!0}return!1}function Eh(e,t,a,o){if(o={lane:2,revertLane:Xh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},rf(e)){if(t)throw Error(b(479))}else t=mh(e,a,o,2),t!==null&&Dt(t,e,2)}function rf(e){var t=e.alternate;return e===N||t!==null&&t===N}function OT(e,t){Ji=kd=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function qT(e,t,a){if((a&4194048)!==0){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,SL(e,a)}}var Pd={readContext:it,use:af,useCallback:Ee,useContext:Ee,useEffect:Ee,useImperativeHandle:Ee,useLayoutEffect:Ee,useInsertionEffect:Ee,useMemo:Ee,useReducer:Ee,useRef:Ee,useState:Ee,useDebugValue:Ee,useDeferredValue:Ee,useTransition:Ee,useSyncExternalStore:Ee,useId:Ee,useHostTransitionStatus:Ee,useFormState:Ee,useActionState:Ee,useOptimistic:Ee,useMemoCache:Ee,useCacheRefresh:Ee,useEffectEvent:Ee},VT={readContext:it,use:af,useCallback:function(e,t){return vt().memoizedState=[e,t===void 0?null:t],e},useContext:it,useEffect:dy,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,sd(4194308,4,wT.bind(null,t,e),a)},useLayoutEffect:function(e,t){return sd(4194308,4,e,t)},useInsertionEffect:function(e,t){sd(4,2,e,t)},useMemo:function(e,t){var a=vt();t=t===void 0?null:t;var o=e();if(Fr){Ro(!0);try{e()}finally{Ro(!1)}}return a.memoizedState=[o,t],o},useReducer:function(e,t,a){var o=vt();if(a!==void 0){var r=a(t);if(Fr){Ro(!0);try{a(t)}finally{Ro(!1)}}}else r=t;return o.memoizedState=o.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},o.queue=e,e=e.dispatch=_U.bind(null,N,e),[o.memoizedState,e]},useRef:function(e){var t=vt();return e={current:e},t.memoizedState=e},useState:function(e){e=ym(e);var t=e.queue,a=HT.bind(null,N,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Dh,useDeferredValue:function(e,t){var a=vt();return Ph(a,e,t)},useTransition:function(){var e=ym(!1);return e=DT.bind(null,N,e.queue,!0,!1),vt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var o=N,r=vt();if($){if(a===void 0)throw Error(b(407));a=a()}else{if(a=t(),me===null)throw Error(b(349));(W&127)!==0||cT(o,t,a)}r.memoizedState=a;var i={value:a,getSnapshot:t};return r.queue=i,dy(mT.bind(null,o,i,e),[e]),o.flags|=2048,is(9,{destroy:void 0},pT.bind(null,o,i,a,t),null),a},useId:function(){var e=vt(),t=me.identifierPrefix;if($){var a=Ra,o=Pa;a=(o&~(1<<32-Nt(o)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Dd++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=NU++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Rh,useFormState:ny,useActionState:ny,useOptimistic:function(e){var t=vt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Eh.bind(null,N,!0,a),a.dispatch=t,[e,t]},useMemoCache:Ah,useCacheRefresh:function(){return vt().memoizedState=jU.bind(null,N)},useEffectEvent:function(e){var t=vt(),a={impl:e};return t.memoizedState=a,function(){if((ae&2)!==0)throw Error(b(440));return a.impl.apply(void 0,arguments)}}},FT={readContext:it,use:af,useCallback:AT,useContext:it,useEffect:kh,useImperativeHandle:UT,useInsertionEffect:CT,useLayoutEffect:IT,useMemo:MT,useReducer:id,useRef:ST,useState:function(){return id(ro)},useDebugValue:Dh,useDeferredValue:function(e,t){var a=He();return kT(a,ce.memoizedState,e,t)},useTransition:function(){var e=id(ro)[0],t=He().memoizedState;return[typeof e=="boolean"?e:ol(e),t]},useSyncExternalStore:fT,useId:ET,useHostTransitionStatus:Rh,useFormState:ly,useActionState:ly,useOptimistic:function(e,t){var a=He();return xT(a,ce,e,t)},useMemoCache:Ah,useCacheRefresh:BT,useEffectEvent:bT},KU={readContext:it,use:af,useCallback:AT,useContext:it,useEffect:kh,useImperativeHandle:UT,useInsertionEffect:CT,useLayoutEffect:IT,useMemo:MT,useReducer:kp,useRef:ST,useState:function(){return kp(ro)},useDebugValue:Dh,useDeferredValue:function(e,t){var a=He();return ce===null?Ph(a,e,t):kT(a,ce.memoizedState,e,t)},useTransition:function(){var e=kp(ro)[0],t=He().memoizedState;return[typeof e=="boolean"?e:ol(e),t]},useSyncExternalStore:fT,useId:ET,useHostTransitionStatus:Rh,useFormState:uy,useActionState:uy,useOptimistic:function(e,t){var a=He();return ce!==null?xT(a,ce,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ah,useCacheRefresh:BT,useEffectEvent:bT};function Dp(e,t,a,o){t=e.memoizedState,a=a(o,t),a=a==null?t:he({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var vm={enqueueSetState:function(e,t,a){e=e._reactInternals;var o=zt(),r=No(o);r.payload=t,a!=null&&(r.callback=a),t=zo(e,r,o),t!==null&&(Dt(t,e,o),In(t,e,o))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var o=zt(),r=No(o);r.tag=1,r.payload=t,a!=null&&(r.callback=a),t=zo(e,r,o),t!==null&&(Dt(t,e,o),In(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=zt(),o=No(a);o.tag=2,t!=null&&(o.callback=t),t=zo(e,o,a),t!==null&&(Dt(t,e,a),In(t,e,a))}};function fy(e,t,a,o,r,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,i,s):t.prototype&&t.prototype.isPureReactComponent?!On(a,o)||!On(r,i):!0}function cy(e,t,a,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,o),t.state!==e&&vm.enqueueReplaceState(t,t.state,null)}function Nr(e,t){var a=t;if("ref"in t){a={};for(var o in t)o!=="ref"&&(a[o]=t[o])}if(e=e.defaultProps){a===t&&(a=he({},a));for(var r in e)a[r]===void 0&&(a[r]=e[r])}return a}function NT(e){Sd(e)}function zT(e){console.error(e)}function GT(e){Sd(e)}function Rd(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(o){setTimeout(function(){throw o})}}function py(e,t,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Sm(e,t,a){return a=No(a),a.tag=3,a.payload={element:null},a.callback=function(){Rd(e,t)},a}function QT(e){return e=No(e),e.tag=3,e}function XT(e,t,a,o){var r=a.type.getDerivedStateFromError;if(typeof r=="function"){var i=o.value;e.payload=function(){return r(i)},e.callback=function(){py(t,a,o)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){py(t,a,o),typeof r!="function"&&(Xo===null?Xo=new Set([this]):Xo.add(this));var n=o.stack;this.componentDidCatch(o.value,{componentStack:n!==null?n:""})})}function YU(e,t,a,o,r){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(t=a.alternate,t!==null&&Hr(t,a,r,!0),a=ut.current,a!==null){switch(a.tag){case 31:case 13:case 19:return mt===null?Nd():a.alternate===null&&Be===0&&(Be=3),a.flags&=-257,a.flags|=65536,a.lanes=r,o===Ud?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([o]):t.add(o),qp(e,o,r)),!1;case 22:return a.flags|=65536,o===Ud?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([o]):a.add(o)),qp(e,o,r)),!1}throw Error(b(435,a.tag))}return qp(e,o,r),Nd(),!1}if($)return t=ut.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,o!==dm&&(e=Error(b(422),{cause:o}),Vn(aa(e,a)))):(o!==dm&&(t=Error(b(423),{cause:o}),Vn(aa(t,a))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,o=aa(o,a),r=Sm(e.stateNode,o,r),Mp(e,r),Be!==4&&(Be=2)),!1;var i=Error(b(520),{cause:o});if(i=aa(i,a),Pn===null?Pn=[i]:Pn.push(i),Be!==4&&(Be=2),t===null)return!0;o=aa(o,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=r&-r,a.lanes|=e,e=Sm(a.stateNode,o,e),Mp(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Xo===null||!Xo.has(i))))return a.flags|=65536,r&=-r,a.lanes|=r,r=QT(r),XT(r,e,a,o),Mp(a,r),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Bh=Error(b(461)),Ge=!1;function Xe(e,t,a,o){t.child=e===null?iT(t,null,a,o):Vr(t,e.child,a,o)}function my(e,t,a,o,r){a=a.render;var i=t.ref;if("ref"in o){var s={};for(var n in o)n!=="ref"&&(s[n]=o[n])}else s=o;return Or(t),o=Ch(e,t,a,s,i,r),n=Ih(),e!==null&&!Ge?(wh(e,t,r),io(e,t,r)):($&&n&&Zd(t),t.flags|=1,Xe(e,t,o,r),t.child)}function hy(e,t,a,o,r){if(e===null){var i=a.type;return typeof i=="function"&&!hh(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,$T(e,t,i,o,r)):(e=ad(a.type,null,o,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Oh(e,r)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:On,a(s,o)&&e.ref===t.ref)return io(e,t,r)}return t.flags|=1,e=Za(i,o),e.ref=t.ref,e.return=t,t.child=e}function $T(e,t,a,o,r){if(e!==null){var i=e.memoizedProps;if(On(i,o)&&e.ref===t.ref)if(Ge=!1,t.pendingProps=o=i,Oh(e,r))(e.flags&131072)!==0&&(Ge=!0);else return t.lanes=e.lanes,io(e,t,r)}return bm(e,t,a,o,r)}function jT(e,t,a,o){var r=o.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(o=t.child=e.child,r=0;o!==null;)r=r|o.lanes|o.childLanes,o=o.sibling;o=r&~i}else o=0,t.child=null;return gy(e,t,i,a,o)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&rd(t,i!==null?i.cachePool:null),i!==null?ry(t,i):gm(),lT(t);else return o=t.lanes=536870912,gy(e,t,i!==null?i.baseLanes|a:a,a,o)}else i!==null?(rd(t,i.cachePool),ry(t,i),Qo(),t.memoizedState=null):(e!==null&&rd(t,null),gm(),Qo());return Xe(e,t,r,a),t.child}function Mn(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function gy(e,t,a,o,r){var i=yh();return i=i===null?null:{parent:ze._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&rd(t,null),gm(),lT(t),e!==null&&Hr(e,t,o,!0),t.childLanes=r,null}function nd(e,t){return t=sf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function xy(e,t,a){return Vr(t,e.child,null,a),e=nd(t,t.pendingProps),e.flags|=2,Ht(t),t.memoizedState=null,e}function JU(e,t,a){var o=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if($){if(o.mode==="hidden")return e=nd(t,o),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Mn(null,e);if(xm(t),(e=Le)?(e=jv(e,oa),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ko!==null?{id:Pa,overflow:Ra}:null,retryLane:536870912,hydrationErrors:null},a=WL(e),a.return=t,t.child=a,et=t,Le=null)):e=null,e===null)throw Yo(t);return t.lanes=536870912,null}return nd(t,o)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(xm(t),r)if(t.flags&256)t.flags&=-257,t=xy(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(b(558));else if(Ge||Hr(e,t,a,!1),r=(a&e.childLanes)!==0,Ge||r){if(Jo.current===null){if(o=me,o!==null&&(s=bL(o,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,$r(e,s),Dt(o,e,s),Bh;Nd()}t=xy(e,t,a)}else e=i.treeContext,Le=ra(s.nextSibling),et=t,$=!0,Fo=null,oa=!1,e!==null&&eT(t,e),t=nd(t,o),t.flags|=134221824;return t}return e=Za(e.child,{mode:o.mode,children:o.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Di(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(b(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function bm(e,t,a,o,r){return Or(t),a=Ch(e,t,a,o,void 0,r),o=Ih(),e!==null&&!Ge?(wh(e,t,r),io(e,t,r)):($&&o&&Zd(t),t.flags|=1,Xe(e,t,a,r),t.child)}function yy(e,t,a,o,r,i){return Or(t),t.updateQueue=null,a=dT(t,o,a,r),uT(e),o=Ih(),e!==null&&!Ge?(wh(e,t,i),io(e,t,i)):($&&o&&Zd(t),t.flags|=1,Xe(e,t,a,i),t.child)}function Ly(e,t,a,o,r){if(Or(t),t.stateNode===null){var i=zi,s=a.contextType;typeof s=="object"&&s!==null&&(i=it(s)),i=new a(o,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=vm,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=o,i.state=t.memoizedState,i.refs={},Th(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?it(s):zi,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Dp(t,a,s,o),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&vm.enqueueReplaceState(i,i.state,null),Un(t,o,i,r),wn(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),o=!0}else if(e===null){i=t.stateNode;var n=t.memoizedProps,l=Nr(a,n);i.props=l;var u=i.context,d=a.contextType;s=zi,typeof d=="object"&&d!==null&&(s=it(d));var c=a.getDerivedStateFromProps;d=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function",n=t.pendingProps!==n,d||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(n||u!==s)&&cy(t,i,o,s),Do=!1;var f=t.memoizedState;i.state=f,Un(t,o,i,r),wn(),u=t.memoizedState,n||f!==u||Do?(typeof c=="function"&&(Dp(t,a,c,o),u=t.memoizedState),(l=Do||fy(t,a,l,o,f,u,s))?(d||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=u),i.props=o,i.state=u,i.context=s,o=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{i=t.stateNode,mm(e,t),s=t.memoizedProps,d=Nr(a,s),i.props=d,c=t.pendingProps,f=i.context,u=a.contextType,l=zi,typeof u=="object"&&u!==null&&(l=it(u)),n=a.getDerivedStateFromProps,(u=typeof n=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==c||f!==l)&&cy(t,i,o,l),Do=!1,f=t.memoizedState,i.state=f,Un(t,o,i,r),wn();var p=t.memoizedState;s!==c||f!==p||Do||e!==null&&e.dependencies!==null&&wd(e.dependencies)?(typeof n=="function"&&(Dp(t,a,n,o),p=t.memoizedState),(d=Do||fy(t,a,d,o,f,p,l)||e!==null&&e.dependencies!==null&&wd(e.dependencies))?(u||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(o,p,l),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(o,p,l)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=p),i.props=o,i.state=p,i.context=l,o=d):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),o=!1)}return i=o,Di(e,t),o=(t.flags&128)!==0,i||o?(i=t.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&o?(t.child=Vr(t,e.child,null,r),t.child=Vr(t,null,a,r)):Xe(e,t,a,r),t.memoizedState=i.state,e=t.child):e=io(e,t,r),e}function Ty(e,t,a,o){return Br(),t.flags|=256,Xe(e,t,a,o),t.child}var Cm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Im(e){return{baseLanes:e,cachePool:aT()}}function wm(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=qt),e}function _T(e,t,a){var o=t.pendingProps,r=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(nt.current&2)!==0),s&&(r=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if($){if(r?Go(t):Qo(),(e=Le)?(e=jv(e,oa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ko!==null?{id:Pa,overflow:Ra}:null,retryLane:536870912,hydrationErrors:null},a=WL(e),a.return=t,t.child=a,et=t,Le=null)):e=null,e===null)throw Yo(t);return Kh(e)?t.lanes=32:t.lanes=536870912,null}return i=o.children,o=o.fallback,r?(Qo(),r=t.mode,i=sf({mode:"hidden",children:i},r),o=Dr(o,r,a,null),i.return=t,o.return=t,i.sibling=o,t.child=i,o=t.child,o.memoizedState=Im(a),o.childLanes=wm(e,s,a),t.memoizedState=Cm,Mn(null,o)):(Go(t),Hh(t,i))}var n=e.memoizedState;if(n!==null){var l=n.dehydrated;if(l!==null)return WU(e,t,i,s,o,l,n,a)}return r?(Qo(),r=o.fallback,i=t.mode,n=e.child,l=n.sibling,o=Za(n,{mode:"hidden",children:o.children}),o.subtreeFlags=n.subtreeFlags&1206910976,l!==null?r=Za(l,r):(r=Dr(r,i,a,null),r.flags|=2),r.return=t,o.return=t,o.sibling=r,t.child=o,Mn(null,o),o=t.child,r=e.child.memoizedState,r===null?r=Im(a):(i=r.cachePool,i!==null?(n=ze._currentValue,i=i.parent!==n?{parent:n,pool:n}:i):i=aT(),r={baseLanes:r.baseLanes|a,cachePool:i}),o.memoizedState=r,o.childLanes=wm(e,s,a),t.memoizedState=Cm,Mn(e.child,o)):(Go(t),a=e.child,e=a.sibling,a=Za(a,{mode:"visible",children:o.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function Hh(e,t){return t=sf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function sf(e,t){return e=kt(22,e,null,t),e.lanes=0,e}function zu(e,t,a){return Vr(t,e.child,null,a),e=Hh(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function WU(e,t,a,o,r,i,s,n){if(a)return t.flags&256?(Go(t),t.flags&=-257,zu(e,t,n)):t.memoizedState!==null?(Qo(),t.child=e.child,t.flags|=128,null):(Qo(),i=r.fallback,s=t.mode,r=sf({mode:"visible",children:r.children},s),i=Dr(i,s,n,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,Vr(t,e.child,null,n),r=t.child,r.memoizedState=Im(n),r.childLanes=wm(e,o,n),t.memoizedState=Cm,Mn(null,r));if(Go(t),Kh(i)){if(o=i.nextSibling&&i.nextSibling.dataset,o)var l=o.dgst;return o=l,o!==""&&(r=Error(b(419)),r.stack="",r.digest=o,Vn({value:r,source:null,stack:null})),zu(e,t,n)}if(Ge||Hr(e,t,n,!1),o=(n&e.childLanes)!==0,Ge||o){if(Jo.current!==null)return zu(e,t,n);if(o=me,o!==null&&(r=bL(o,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,$r(e,r),Dt(o,e,r),Bh;return Jm(i)||Nd(),zu(e,t,n)}return Jm(i)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Le=ra(i.nextSibling),et=t,$=!0,Fo=null,oa=!1,e!==null&&eT(t,e),t=Hh(t,r.children),t.flags|=134221824,t)}function vy(e,t,a){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),od(e.return,t,a)}function Sy(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Md(a)===null&&(t=e),e=e.sibling}return t}function Gu(e,t,a,o,r,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:r,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=o,s.tail=a,s.tailMode=r,s.treeForkCount=i)}function Pp(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function Um(e,t,a){var o=t.pendingProps,r=o.revealOrder,i=o.tail;o=o.children;var s=nt.current;if(t.flags&128)return Nn(t,s),null;var n=(s&2)!==0;if(n?(s=s&1|2,t.flags|=128):s&=1,Nn(t,s),r==="backwards"&&e!==null?(Pp(e),Xe(e,t,o,a),Pp(e)):Xe(e,t,o,a),o=$?qn:0,!n&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&vy(e,a,t);else if(e.tag===19)vy(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":a=Sy(t.child),a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null,Pp(t)),Gu(t,!0,r,null,i,o);break;case"unstable_legacy-backwards":for(a=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Md(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}Gu(t,!0,a,null,i,o);break;case"together":Gu(t,!1,null,null,void 0,o);break;case"independent":t.memoizedState=null;break;default:a=Sy(t.child),a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),Gu(t,!1,r,a,i,o)}return t.child}function by(e,t,a){var o=t.pendingProps;return Bo(t,t.type,o.value),Xe(e,t,o.children,a),t.child}function io(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Zo|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Hr(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(b(153));if(t.child!==null){for(e=t.child,a=Za(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Za(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Oh(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&wd(e)))}function ZU(e,t,a){switch(t.tag){case 3:yd(t,t.stateNode.containerInfo),Bo(t,ze,e.memoizedState.cache),Br();break;case 27:case 5:em(t);break;case 4:yd(t,t.stateNode.containerInfo);break;case 10:Bo(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,xm(t),null;break;case 13:var o=t.memoizedState;if(o!==null){if(o.dehydrated!==null)return Go(t),t.flags|=128,null;o=Hr(e,t,a,!1);var r=t.child.childLanes;return o||(a&r)!==0?_T(e,t,a):(Go(t),e=io(e,t,a),e!==null?e.sibling:null)}Go(t);break;case 19:if(t.flags&128)return Um(e,t,a);if(r=(e.flags&128)!==0,o=(a&t.childLanes)!==0,o||(Hr(e,t,a,!1),o=(a&t.childLanes)!==0),r){if(o)return Um(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nn(t,nt.current),o)break;return null;case 22:return t.lanes=0,jT(e,t,a,t.pendingProps);case 24:Bo(t,ze,e.memoizedState.cache)}return io(e,t,a)}function KT(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ge=!0;else{if(!Oh(e,a)&&(t.flags&128)===0)return Ge=!1,ZU(e,t,a);Ge=(e.flags&131072)!==0}else Ge=!1,$&&(t.flags&1048576)!==0&&ZL(t,qn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var o=t.pendingProps;if(e=wr(t.elementType),t.type=e,typeof e=="function")hh(e)?(o=Nr(e,o),t.tag=1,t=Ly(null,t,e,o,a)):(t.tag=0,t=bm(null,t,e,o,a));else{if(e!=null){var r=e.$$typeof;if(r===ah){t.tag=11,t=my(null,t,e,o,a);break e}else if(r===oh){t.tag=14,t=hy(null,t,e,o,a);break e}else if(r===ka){t.tag=10,t.type=e,t=by(null,t,a);break e}}throw t=Wp(e)||e,Error(b(306,t,""))}}return t;case 0:return bm(e,t,t.type,t.pendingProps,a);case 1:return o=t.type,r=Nr(o,t.pendingProps),Ly(e,t,o,r,a);case 3:e:{if(yd(t,t.stateNode.containerInfo),e===null)throw Error(b(387));o=t.pendingProps;var i=t.memoizedState;r=i.element,mm(e,t),Un(t,o,null,a);var s=t.memoizedState;if(o=s.cache,Bo(t,ze,o),o!==i.cache&&cm(t,[ze],a,!0),wn(),o=s.element,i.isDehydrated)if(i={element:o,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Ty(e,t,o,a);break e}else if(o!==r){r=aa(Error(b(424)),t),Vn(r),t=Ty(e,t,o,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Le=ra(e.firstChild),et=t,$=!0,Fo=null,oa=!0,a=iT(t,null,o,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Br(),o===r){t=io(e,t,a);break e}Xe(e,t,o,a)}t=t.child}return t;case 26:return Di(e,t),e===null?(a=Yy(t.type,null,t.pendingProps,null))?t.memoizedState=a:$||(t.stateNode=qv(t.type,t.pendingProps,Vo.current,t)):t.memoizedState=Yy(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return em(t),e===null&&$&&(o=t.stateNode=_v(t.type,t.pendingProps,Vo.current),et=t,oa=!0,r=Le,tr(t.type)?(Wm=r,Le=ra(o.firstChild)):Le=r),Xe(e,t,t.pendingProps.children,a),Di(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&$&&((r=o=Le)&&(o=XA(o,t.type,t.pendingProps,oa),o!==null?(t.stateNode=o,et=t,Le=ra(o.firstChild),oa=!1,r=!0):r=!1),r||Yo(t)),em(t),r=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,o=i.children,_m(r,i)?o=null:s!==null&&_m(r,s)&&(t.flags|=32),t.memoizedState!==null&&(r=Ch(e,t,zU,null,null,a),cs._currentValue=r),Di(e,t),Xe(e,t,o,a),t.child;case 6:return e===null&&$&&((e=a=Le)&&(a=$A(a,t.pendingProps,oa),a!==null?(t.stateNode=a,et=t,Le=null,e=!0):e=!1),e||Yo(t)),null;case 13:return _T(e,t,a);case 4:return yd(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Vr(t,null,o,a):Xe(e,t,o,a),t.child;case 11:return my(e,t,t.type,t.pendingProps,a);case 7:return o=t.pendingProps,Di(e,t),Xe(e,t,o,a),t.child;case 8:return Xe(e,t,t.pendingProps.children,a),t.child;case 12:return Xe(e,t,t.pendingProps.children,a),t.child;case 10:return by(e,t,a);case 9:return r=t.type._context,o=t.pendingProps.children,Or(t),r=it(r),o=o(r),t.flags|=1,Xe(e,t,o,a),t.child;case 14:return hy(e,t,t.type,t.pendingProps,a);case 15:return $T(e,t,t.type,t.pendingProps,a);case 19:return Um(e,t,a);case 31:return JU(e,t,a);case 22:return jT(e,t,a,t.pendingProps);case 24:return Or(t),o=it(ze),e===null?(r=yh(),r===null&&(r=me,i=xh(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=a),r=i),t.memoizedState={parent:o,cache:r},Th(t),Bo(t,ze,r)):((e.lanes&a)!==0&&(mm(e,t),Un(t,null,null,a),wn()),r=e.memoizedState,i=t.memoizedState,r.parent!==o?(r={parent:o,cache:o},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),Bo(t,ze,o)):(o=i.cache,Bo(t,ze,o),o!==r.cache&&cm(t,[ze],a,!0))),Xe(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=t.pendingProps,o.name!=null&&o.name!=="auto"?t.flags|=e===null?18882560:18874368:$&&Zd(t),e!==null&&e.memoizedProps.name!==o.name?t.flags|=4194816:Di(e,t),Xe(e,t,o.children,a),t.child;case 29:throw t.pendingProps}throw Error(b(156,t.tag))}function Ya(e){e.flags|=4}function Rp(e,t,a,o,r){var i;if((i=(e.mode&32)!==0)&&(i=a===null?Zy(t,o):Zy(t,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Cv())e.flags|=8192;else throw Rr=Ud,Lh}else e.flags&=-16777217}function Cy(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Wv(t))if(Cv())e.flags|=8192;else throw Rr=Ud,Lh}function Qu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?TL():536870912,e.lanes|=t,ss|=t)}function cn(e,t){if(!$)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function ye(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|r.childLanes,o|=r.subtreeFlags&1206910976,o|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,o|=r.subtreeFlags,o|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=o,e.childLanes=a,t}function eA(e,t,a){var o=t.pendingProps;switch(gh(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ye(t),null;case 1:return ye(t),null;case 3:return a=t.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),t.memoizedState.cache!==o&&(t.flags|=2048),eo(ze),as(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Mi(t)?Ya(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ap())),ye(t),null;case 26:var r=t.type,i=t.memoizedState;return e===null?(Ya(t),i!==null?(ye(t),Cy(t,i)):(ye(t),Rp(t,r,null,o,a))):i?i!==e.memoizedState?(Ya(t),ye(t),Cy(t,i)):(ye(t),t.flags&=-16777217):(e=e.memoizedProps,e!==o&&Ya(t),ye(t),Rp(t,r,e,o,a)),null;case 27:if(Ld(t),a=Vo.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&Ya(t);else{if(!o){if(t.stateNode===null)throw Error(b(166));return ye(t),t.subtreeFlags&=-33554433,null}e=Ea.current,Mi(t)?J0(t,e):(e=_v(r,o,a),t.stateNode=e,Ya(t))}return ye(t),t.subtreeFlags&=-33554433,null;case 5:if(Ld(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&Ya(t);else{if(!o){if(t.stateNode===null)throw Error(b(166));return ye(t),t.subtreeFlags&=-33554433,null}if(i=Ea.current,Mi(t))J0(t,i);else{var s=Xn(Vo.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof o.is=="string"?s.createElement("select",{is:o.is}):s.createElement("select"),o.multiple?i.multiple=!0:o.size&&(i.size=o.size);break;default:i=typeof o.is=="string"?s.createElement(r,{is:o.is}):s.createElement(r)}}i[rt]=t,i[Rt]=o;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(lt(i,r,o),r){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Ya(t)}}return ye(t),t.subtreeFlags&=-33554433,Rp(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==o&&Ya(t);else{if(typeof o!="string"&&t.stateNode===null)throw Error(b(166));if(e=Vo.current,Mi(t)){if(e=t.stateNode,a=t.memoizedProps,o=null,r=et,r!==null)switch(r.tag){case 27:case 5:o=r.memoizedProps}e[rt]=t,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Hv(e.nodeValue,a)),e||Yo(t,!0)}else e=Xn(e).createTextNode(o),e[rt]=t,t.stateNode=e}return ye(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(o=Mi(t),a!==null){if(e===null){if(!o)throw Error(b(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(b(557));e[rt]=t}else Br(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ye(t),e=!1}else a=Ap(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Ht(t),t):(Ht(t),null);if((t.flags&128)!==0)throw Error(b(558))}return ye(t),null;case 13:if(o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Mi(t),o!==null&&o.dehydrated!==null){if(e===null){if(!r)throw Error(b(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(b(317));r[rt]=t}else Br(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ye(t),r=!1}else r=Ap(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(Ht(t),t):(Ht(t),null)}return Ht(t),(t.flags&128)!==0?(t.lanes=a,t):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=t.child,r=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(r=o.alternate.memoizedState.cachePool.pool),i=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(i=o.memoizedState.cachePool.pool),i!==r&&(o.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Qu(t,t.updateQueue),ye(t),null);case 4:return as(),e===null&&$h(t.stateNode.containerInfo),t.flags|=67108864,ye(t),null;case 10:return eo(t.type),ye(t),null;case 19:if(Sh(t),o=t.memoizedState,o===null)return ye(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)cn(o,!1);else{if(Be!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Md(e),i!==null){for(t.flags|=128,cn(o,!1),e=i.updateQueue,t.updateQueue=e,Qu(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)JL(a,e),a=a.sibling;return Nn(t,nt.current&1|2),$&&Ja(t,o.treeForkCount),t.child}e=e.sibling}o.tail!==null&&Vt()>Vd&&(t.flags|=128,r=!0,cn(o,!1),t.lanes=4194304)}else{if(!r)if(e=Md(i),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Qu(t,e),cn(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!i.alternate&&!$)return ye(t),null}else 2*Vt()-o.renderingStartTime>Vd&&a!==536870912&&(t.flags|=128,r=!0,cn(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(e=o.last,e!==null?e.sibling=i:t.child=i,o.last=i)}if(o.tail!==null){e=o.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Vt(),e.sibling=null,i=nt.current,i=r?i&1|2:i&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||$?Nn(t,i):(a=i,Te(ut,t),Te(nt,a),mt===null&&(mt=t)),$&&Ja(t,o.treeForkCount),e}return ye(t),null;case 22:case 23:return Ht(t),vh(),o=t.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(t.flags|=8192):o&&(t.flags|=8192),o?(a&536870912)!==0&&(t.flags&128)===0&&(ye(t),t.subtreeFlags&6&&(t.flags|=8192)):ye(t),a=t.updateQueue,a!==null&&Qu(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(o=t.memoizedState.cachePool.pool),o!==a&&(t.flags|=2048),e!==null&&st(Pr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),eo(ze),ye(t),null;case 25:return null;case 30:return t.flags|=33554432,ye(t),null}throw Error(b(156,t.tag))}function tA(e,t){switch(gh(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return eo(ze),as(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ld(t),null;case 31:if(t.memoizedState!==null){if(Ht(t),t.alternate===null)throw Error(b(340));Br()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ht(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(b(340));Br()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Sh(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return as(),null;case 10:return eo(t.type),null;case 22:case 23:return Ht(t),vh(),e!==null&&st(Pr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return eo(ze),null;case 25:return null;default:return null}}function YT(e,t){switch(gh(t),t.tag){case 3:eo(ze),as();break;case 26:case 27:case 5:Ld(t);break;case 4:as();break;case 31:t.memoizedState!==null&&Ht(t);break;case 13:Ht(t);break;case 19:Sh(t);break;case 10:eo(t.type);break;case 22:case 23:Ht(t),vh(),e!==null&&st(Pr);break;case 24:eo(ze)}}function rl(e,t){try{var a=t.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var r=o.next;a=r;do{if((a.tag&e)===e){o=void 0;var i=a.create,s=a.inst;o=i(),s.destroy=o}a=a.next}while(a!==r)}}catch(n){de(t,t.return,n)}}function Wo(e,t,a){try{var o=t.updateQueue,r=o!==null?o.lastEffect:null;if(r!==null){var i=r.next;o=i;do{if((o.tag&e)===e){var s=o.inst,n=s.destroy;if(n!==void 0){s.destroy=void 0,r=t;var l=a,u=n;try{u()}catch(d){de(r,l,d)}}}o=o.next}while(o!==i)}}catch(d){de(t,t.return,d)}}function JT(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{nT(t,a)}catch(o){de(e,e.return,o)}}}function WT(e,t,a){a.props=Nr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){de(e,t,o)}}function Aa(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var r=e.stateNode,i=ao(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=zv(i)),o=r.ref;break;case 7:if(e.stateNode===null){var s=new Qt(e);Pt(e.child,!1,GA,s,void 0,void 0),e.stateNode=s}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(n){de(e,t,n)}}function ot(e,t){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(r){de(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(r){de(e,t,r)}else a.current=null}function Ed(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)$v(e.stateNode,t[a])}function Iy(e){for(var t=e.return;t!==null&&(Vh(t)&&$v(e.stateNode,t.stateNode),!qh(t));)t=t.return}function kn(e){for(var t=e.return;t!==null&&(Vh(t)&&QA(e.stateNode,t.stateNode),!qh(t));)t=t.return}function qh(e){return e.tag===5||e.tag===3||e.tag===27}function Vh(e){return e&&e.tag===7&&e.stateNode!==null}function Am(e){var t=e.type,a=e.memoizedProps,o=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(r){de(e,e.return,r)}}function Ep(e,t,a){try{var o=e.stateNode;IA(o,e.type,a,t),o[Rt]=t}catch(r){de(e,e.return,r)}}function ZT(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&tr(e.type)||e.tag===4}function Bp(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ZT(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&tr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Mm(e,t,a,o){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(r,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(r),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Da)),Ed(e,o),te=!0;else if(r!==4&&(r===27&&(Ed(e,o),o=null,tr(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(Mm(e,t,a,o),e=e.sibling;e!==null;)Mm(e,t,a,o),e=e.sibling}function Bd(e,t,a,o){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?a.insertBefore(r,t):a.appendChild(r),Ed(e,o),te=!0;else if(r!==4&&(r===27&&(Ed(e,o),o=null,tr(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Bd(e,t,a,o),e=e.sibling;e!==null;)Bd(e,t,a,o),e=e.sibling}function ev(e){var t=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);lt(t,o,a),t[rt]=e,t[Rt]=a}catch(i){de(e,e.return,i)}}var Hd=!1,Ot=null;function wy(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Hd=!0)}var Ma=null;function Uy(){var e=Ma;return Ma=null,e}var Mt=0;function ys(e,t,a,o,r){return Mt=0,tv(e.child,t,a,o,r)}function tv(e,t,a,o,r){for(var i=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(o!==null){var n=Km(s);o.push(n),n.view&&(i=!0)}else i||Km(s).view&&(i=!0);Hd=!0,Vv(s,Mt===0?t:t+"_"+Mt,a),Mt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||tv(e.child,t,a,o,r)&&(i=!0));e=e.sibling}return i}function Ha(e,t){for(;e!==null;)e.tag===5?Fv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ha(e.child,t)),e=e.sibling}function ld(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ld(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(b(544));var a=t.name;t=lo(t.default,t.share),t!=="none"&&(ys(e,a,t,null,!1)||Ha(e.child,!1))}e=e.sibling}}function km(e,t){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,r=ao(o,a),i=lo(o.default,a.paired?o.share:o.enter);i!=="none"?ys(e,r,i,null,!1)?(ld(e),a.paired||t||ns(e,o.onEnter)):Ha(e.child,!1):ld(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)km(e,t),e=e.sibling;else ld(e)}function Dm(e){if(Ot!==null&&Ot.size!==0){var t=Ot;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var r=t.get(o);if(r!==void 0){var i=lo(a.default,a.share);if(i!=="none"&&(ys(e,o,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,ns(e,a.onShare)):Ha(e.child,!1)),t.delete(o),t.size===0)break}}}Dm(e)}e=e.sibling}}}function Pm(e){if(e.tag===30){var t=e.memoizedProps,a=ao(t,e.stateNode),o=Ot!==null?Ot.get(a):void 0,r=lo(t.default,o!==void 0?t.share:t.exit);r!=="none"&&(ys(e,a,r,null,!1)?o!==void 0?(r=e.stateNode,o.paired=r,r.paired=o,Ot.delete(a),ns(e,t.onShare)):ns(e,t.onExit):Ha(e.child,!1)),Ot!==null&&Dm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Pm(e),e=e.sibling;else Ot!==null&&Dm(e)}function av(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=ao(t,e.stateNode);t=lo(t.default,t.update),e.flags&=-5,t!=="none"&&ys(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&av(e);e=e.sibling}}function Rm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ha(e.child,!1))}Rm(e)}e=e.sibling}}function ud(e){if(e.tag===30)e.stateNode.paired=null,Ha(e.child,!1),Rm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ud(e),e=e.sibling;else Rm(e)}function ov(e){for(e=e.child;e!==null;)e.tag===30?Ha(e.child,!1):(e.subtreeFlags&33554432)!==0&&ov(e),e=e.sibling}function Fh(e,t,a,o,r,i,s){for(var n=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(i!==null&&Mt<i.length){var u=i[Mt],d=Km(l);(u.view||d.view)&&(n=!0);var c;if(c=(e.flags&4)===0)if(d.clip)c=!0;else{c=u.rect;var f=d.rect;c=c.y!==f.y||c.x!==f.x||c.height!==f.height||c.width!==f.width}c&&(e.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Vv(l,Mt===0?a:a+"_"+Mt,r),n&&(e.flags&4)!==0||(Ma===null&&(Ma=[]),Ma.push(l,Mt===0?o:o+"_"+Mt,t.memoizedProps)),Mt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:Fh(e,t.child,a,o,r,i,s)&&(n=!0));t=t.sibling}return n}function rv(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,r=ao(a,o),i=lo(a.default,a.update);if(t){o=o.clones;var s=o===null?null:o.map(DA)}else s=e.memoizedState,e.memoizedState=null;o=e;var n=e.child;Mt=0,r=Fh(o,n,r,r,i,s,!1),(e.flags&4)!==0&&r&&(t||ns(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&rv(e,t);e=e.sibling}}var Je=!1,se=!1,Ia=!1,Hp=!1,Ay=typeof WeakSet=="function"?WeakSet:Set,We=null,wa=!1,Tn=!1,Od=!1,Em=!1;function aA(e,t,a){if(e=e.containerInfo,$m=ps,e=GL(e),ch(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&o.defaultView||window;var r=o.getSelection&&o.getSelection();if(r&&r.rangeCount!==0){o=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{o.nodeType,s.nodeType}catch{o=null;break e}var n=0,l=-1,u=-1,d=0,c=0,f=e,p=null;t:for(;;){for(var x;f!==o||i!==0&&f.nodeType!==3||(l=n+i),f!==s||r!==0&&f.nodeType!==3||(u=n+r),f.nodeType===3&&(n+=f.nodeValue.length),(x=f.firstChild)!==null;)p=f,f=x;for(;;){if(f===e)break t;if(p===o&&++d===i&&(l=n),p===s&&++c===r&&(u=n),(x=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=x}o=l===-1||u===-1?null:{start:l,end:u}}else o=null}o=o||{start:0,end:0}}else o=null;for(jm={focusedElem:e,selectionRange:o},ps=!1,a=(a&335544064)===a,We=t,t=a?9270:1024;We!==null;){if(e=We,a&&(o=e.deletions,o!==null))for(i=0;i<o.length;i++)a&&Pm(o[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&wy(e),Xu(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Pm(o),Xu(a);continue}else if(o!==null&&o.memoizedState!==null){a&&wy(e),Xu(a);continue}}o=e.child,(e.subtreeFlags&t)!==0&&o!==null?(o.return=e,We=o):(a&&av(e),Xu(a))}}Ot=null}function Xu(e){for(;We!==null;){var t=We,a=e,o=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&o!==null){a=void 0,r=o.memoizedProps,o=o.memoizedState;var i=t.stateNode;try{var s=Nr(t.type,r);a=i.getSnapshotBeforeUpdate(s,o),i.__reactInternalSnapshotBeforeUpdate=a}catch(n){de(t,t.return,n)}}break;case 3:if((r&1024)!==0){if(o=t.stateNode.containerInfo,a=o.nodeType,a===9)Ym(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Ym(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=ao(o.memoizedProps,o.stateNode),r=t.memoizedProps,r=lo(r.default,r.update),r!=="none"&&ys(o,a,r,o.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(b(163))}if(o=t.sibling,o!==null){o.return=t.return,We=o;break}We=t.return}}function iv(e,t,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ua(e,a),o&4&&rl(5,a);break;case 1:if(Ua(e,a),o&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){de(a,a.return,s)}else{var r=Nr(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){de(a,a.return,s)}}o&64&&JT(a),o&512&&Aa(a,a.return);break;case 3:if(Ua(e,a),o&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{nT(e,t)}catch(s){de(a,a.return,s)}}break;case 27:t===null&&o&4&&ev(a);case 26:case 5:Ua(e,a),t===null&&o&4&&Am(a),o&512&&Aa(a,a.return);break;case 12:Ua(e,a);break;case 31:Ua(e,a),o&4&&uv(e,a);break;case 13:Ua(e,a),o&4&&dv(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=mA.bind(null,a),jA(e,a))));break;case 22:if(o=a.memoizedState!==null||Je,!o){var i=t!==null&&t.memoizedState!==null||se;t=Je,r=se,Je=o,(se=i)&&!r?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),ma(e,a,o)):Ua(e,a),Je=t,se=r}break;case 30:Ua(e,a),o&512&&Aa(a,a.return);break;case 7:o&512&&Aa(a,a.return);default:Ua(e,a)}}function Bm(e,t){for(e=e.child;e!==null;)sv(e,t),e=e.sibling}function sv(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,s=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(l){de(e,e.return,l)}Hm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,te=!0}catch(l){de(e,e.return,l)}break;case 18:try{var n=e.stateNode;t?Qy(n,!0):Qy(e.stateNode,!1)}catch(l){de(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Bm(e,t);break;default:Bm(e,t)}}function Hm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,o=t;switch(a.tag){case 4:sv(a,o);break e;case 22:a.memoizedState===null&&Hm(a,o);break e;default:Hm(a,o)}}e=e.sibling}}function nv(e){var t=e.alternate;t!==null&&(e.alternate=null,nv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&jd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ie=null,Ut=!1;function pa(e,t,a){for(a=a.child;a!==null;)lv(e,t,a),a=a.sibling}function lv(e,t,a){if(Ft&&typeof Ft.onCommitFiberUnmount=="function")try{Ft.onCommitFiberUnmount(Jn,a)}catch{}switch(a.tag){case 26:se||ot(a,t),pa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!se&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:se||ot(a,t),kn(a);var o=Ie,r=Ut;tr(a.type)&&(Ie=a.stateNode,Ut=!1),pa(e,t,a),Kv(a.stateNode,a.type,a.memoizedProps),Ie=o,Ut=r;break;case 5:se||ot(a,t),kn(a);case 6:if(a.tag===6&&kn(a),o=Ie,r=Ut,Ie=null,pa(e,t,a),Ie=o,Ut=r,Ie!==null)if(Ut)try{(Ie.nodeType===9?Ie.body:Ie.nodeName==="HTML"?Ie.ownerDocument.body:Ie).removeChild(a.stateNode),te=!0}catch(i){de(a,t,i)}else try{Ie.removeChild(a.stateNode),te=!0}catch(i){de(a,t,i)}break;case 18:Ie!==null&&(Ut?(e=Ie,Gy(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ms(e)):Gy(Ie,a.stateNode));break;case 4:o=Ie,r=Ut,Ie=a.stateNode.containerInfo,Ut=!0,pa(e,t,a),Ie=o,Ut=r;break;case 0:case 11:case 14:case 15:Wo(2,a,t),se||Wo(4,a,t),pa(e,t,a);break;case 1:se||(ot(a,t),o=a.stateNode,typeof o.componentWillUnmount=="function"&&WT(a,t,o)),pa(e,t,a);break;case 21:pa(e,t,a);break;case 22:se=(o=se)||a.memoizedState!==null,pa(e,t,a),se=o;break;case 30:ot(a,t),pa(e,t,a);break;case 7:se||ot(a,t),pa(e,t,a);break;default:pa(e,t,a)}}function uv(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ms(e)}catch(a){de(t,t.return,a)}}}function dv(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ms(e)}catch(a){de(t,t.return,a)}}function oA(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ay),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ay),t;default:throw Error(b(435,e.tag))}}function $u(e,t){var a=oA(e);t.forEach(function(o){if(!a.has(o)){a.add(o);var r=hA.bind(null,e,o);o.then(r,r)}})}function Lt(e,t,a){var o=t.deletions;if(o!==null)for(var r=0;r<o.length;r++){var i=o[r],s=e,n=t,l=n;e:for(;l!==null;){switch(l.tag){case 27:if(tr(l.type)){Ie=l.stateNode,Ut=!1;break e}break;case 5:Ie=l.stateNode,Ut=!1;break e;case 3:case 4:Ie=l.stateNode.containerInfo,Ut=!0;break e}l=l.return}if(Ie===null)throw Error(b(160));lv(s,n,i),Ie=null,Ut=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)fv(t,e,a),t=t.sibling}var ha=null;function fv(e,t,a){var o=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var i=0;i<o.length;i++){var s=o[i];s.ref.impl=s.nextImpl}Lt(t,e,a),Tt(e),r&4&&(Wo(3,e,e.return),rl(3,e),Wo(5,e,e.return));break;case 1:Lt(t,e,a),Tt(e),r&512&&(se||o===null||ot(o,o.return)),r&64&&Je&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=ha,Lt(t,e,a),Tt(e),r&512&&(se||o===null||ot(o,o.return)),r&4)if(r=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(Je)e.stateNode=qv(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,r=i.ownerDocument||i;t:switch(t){case"title":o=r.getElementsByTagName("title")[0],(!o||o[el]||o[rt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=r.createElement(t),r.head.insertBefore(o,r.querySelector("head > title"))),lt(o,t,a),o[rt]=e,Ze(o),t=o;break e;case"link":if(i=Wy("link","href",r).get(t+(a.href||""))){for(s=0;s<i.length;s++)if(o=i[s],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(s,1);break t}}o=r.createElement(t),lt(o,t,a),r.head.appendChild(o);break;case"meta":if(i=Wy("meta","content",r).get(t+(a.content||""))){for(s=0;s<i.length;s++)if(o=i[s],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(s,1);break t}}o=r.createElement(t),lt(o,t,a),r.head.appendChild(o);break;default:throw Error(b(468,t))}o[rt]=e,Ze(o),t=o}e.stateNode=t}else Je||Zm(i,e.type,e.stateNode);else e.stateNode=Jy(i,a,e.memoizedProps);else r!==a?(r===null?(t=o.stateNode,t===null||se||t.parentNode.removeChild(t)):r.count--,a===null?Je||Zm(i,e.type,e.stateNode):Jy(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Ep(e,e.memoizedProps,o.memoizedProps);break;case 27:Lt(t,e,a),Tt(e),r&512&&(se||o===null||ot(o,o.return)),o!==null&&r&4&&Ep(e,e.memoizedProps,o.memoizedProps);break;case 5:if(i=Ia,Ia=!1,Lt(t,e,a),Ia=i,Tt(e),r&512&&(se||o===null||ot(o,o.return)),e.flags&32){t=e.stateNode;try{rs(t,""),te=!0}catch(d){de(e,e.return,d)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,Ep(e,t,o!==null?o.memoizedProps:t)),r&1024&&(Hp=!0);break;case 6:if(Lt(t,e,a),Tt(e),r&4){if(e.stateNode===null)throw Error(b(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,te=!0}catch(d){de(e,e.return,d)}}break;case 3:if(te=!1,pd=null,i=ha,ha=$n(t.containerInfo),Lt(t,e,a),ha=i,Tt(e),r&4&&o!==null&&o.memoizedState.isDehydrated)try{ms(t.containerInfo)}catch(d){de(e,e.return,d)}Hp&&(Hp=!1,cv(e)),te=!1;break;case 4:r=Ia,Ia=Je,o=E0(),i=ha,ha=$n(e.stateNode.containerInfo),Lt(t,e,a),Tt(e),ha=i,te&&Tn&&(Od=!0),te=o,Ia=r;break;case 12:Lt(t,e,a),Tt(e);break;case 31:Lt(t,e,a),Tt(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,$u(e,t)));break;case 13:Lt(t,e,a),Tt(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(nf=Vt()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,$u(e,t)));break;case 22:i=e.memoizedState!==null,s=o!==null&&o.memoizedState!==null;var n=Je,l=se,u=Ia;Je=n||i,Ia=u||i,se=l||s,Lt(t,e,a),se=l,Ia=u,Je=n,Tt(e),r&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||o===null||s||Je||se||(t=s||se,a=Je,o=se,Je=i||Je,se=t,Mo(e,2),Je=a,se=o),!i&&Ia||Bm(e,i)),r&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,$u(e,a))));break;case 19:Lt(t,e,a),Tt(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,$u(e,t)));break;case 30:r&512&&(se||o===null||ot(o,o.return)),r=E0(),i=Tn,s=(a&335544064)===a,n=e.memoizedProps,Tn=s&&lo(n.default,n.update)!=="none",Lt(t,e,a),Tt(e),s&&o!==null&&te&&(e.flags|=4),Tn=i,te=r;break;case 21:break;case 7:r&512&&(se||o===null||ot(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:Lt(t,e,a),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{for(var a,o=e.return;o!==null;){if(ZT(o)){a=o;break}o=o.return}o=null;for(var r=e.return;r!==null;){if(Vh(r)){var i=r.stateNode;o===null?o=[i]:o.push(i)}if(qh(r))break;r=r.return}var s=o;if(a==null)throw Error(b(160));switch(a.tag){case 27:var n=a.stateNode,l=Bp(e);Bd(e,l,n,s);break;case 5:var u=a.stateNode;a.flags&32&&(rs(u,""),a.flags&=-33);var d=Bp(e);Bd(e,d,u,s);break;case 3:case 4:var c=a.stateNode.containerInfo,f=Bp(e);Mm(e,f,c,s);break;default:throw Error(b(161))}}catch(p){de(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function cv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;cv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ps=!0,t.reset(),ps=!1),e=e.sibling}}function ki(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)pv(t,e),t=t.sibling;else rv(t,!1)}function pv(e,t){var a=e.alternate;if(a===null)km(e,!1);else switch(e.tag){case 3:if(Em=wa=!1,Uy(),ki(t,e),!wa&&!Od){if(e=Ma,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var r=e[o+1];Fv(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Em=!0}Ma=null;break;case 5:ki(t,e);break;case 4:o=wa,wa=!1,ki(t,e),wa&&(Od=!0),wa=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?km(e,!1):ki(t,e));break;case 30:o=wa,r=Uy(),wa=!1,ki(t,e),wa&&(e.flags|=4);var i=e.memoizedProps,s=e.stateNode;t=ao(i,s),s=ao(a.memoizedProps,s);var n=lo(i.default,i.update);n==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,Mt=0,t=Fh(e,a,t,s,n,i,!0),Mt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ns(e,e.memoizedProps.onUpdate),Ma=r):r!==null&&(r.push.apply(r,Ma),Ma=r),wa=(e.flags&32)!==0?!0:o;break;default:ki(t,e)}}function Ua(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)iv(e,t.alternate,t),t=t.sibling}function Mo(e,t){for(e=e.child;e!==null;){var a=e,o=t;switch(a.tag){case 0:case 11:case 14:case 15:Wo(4,a,a.return),Mo(a,o);break;case 1:ot(a,a.return);var r=a.stateNode;typeof r.componentWillUnmount=="function"&&WT(a,a.return,r),Mo(a,o);break;case 27:(o&2)!==0&&Kv(a.stateNode,a.type,a.memoizedProps);case 5:ot(a,a.return),a.tag!==5&&a.tag!==27||kn(a),Mo(a,o);break;case 6:kn(a);break;case 26:ot(a,a.return),r=a.stateNode,a.memoizedState!==null||r===null||se||r.parentNode.removeChild(r),Mo(a,o);break;case 22:a.memoizedState===null&&Mo(a,o);break;case 30:ot(a,a.return),Mo(a,o);break;case 7:ot(a,a.return);default:Mo(a,o)}e=e.sibling}}function ma(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var o=t.alternate,r=e,i=t,s=i.flags,n=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:ma(r,i,a),rl(4,i);break;case 1:if(ma(r,i,a),o=i,r=o.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(d){de(o,o.return,d)}if(o=i,r=o.updateQueue,r!==null){var l=o.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)sT(u[r],l)}catch(d){de(o,o.return,d)}}n&&s&64&&JT(i),Aa(i,i.return);break;case 27:(a&2)!==0&&ev(i);case 5:i.tag!==5&&i.tag!==27||Iy(i),ma(r,i,a),n&&o===null&&s&4&&Am(i),Aa(i,i.return);break;case 6:Iy(i);break;case 26:l=i.stateNode,i.memoizedState!==null||l===null||Je||Zm($n(l.ownerDocument),i.type,l),ma(r,i,a),n&&o===null&&s&4&&Am(i),Aa(i,i.return);break;case 12:ma(r,i,a);break;case 31:ma(r,i,a),n&&s&4&&uv(r,i);break;case 13:ma(r,i,a),n&&s&4&&dv(r,i);break;case 22:i.memoizedState===null&&ma(r,i,a),Aa(i,i.return);break;case 30:ma(r,i,a),Aa(i,i.return);break;case 7:Aa(i,i.return);default:ma(r,i,a)}t=t.sibling}}function Nh(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&al(a))}function zh(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&al(e))}function Jt(e,t,a,o){var r=(a&335544064)===a;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)mv(e,t,a,o),t=t.sibling;else r&&ov(t)}function mv(e,t,a,o){var r=(a&335544064)===a;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ud(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Jt(e,t,a,o),i&2048&&rl(9,t);break;case 1:Jt(e,t,a,o);break;case 3:Jt(e,t,a,o),r&&Em&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&al(i)));break;case 12:if(i&2048){Jt(e,t,a,o),i=t.stateNode;try{var s=t.memoizedProps,n=s.id,l=s.onPostCommit;typeof l=="function"&&l(n,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(u){de(t,t.return,u)}}else Jt(e,t,a,o);break;case 31:Jt(e,t,a,o);break;case 13:Jt(e,t,a,o);break;case 23:break;case 22:s=t.stateNode,n=t.alternate,t.memoizedState!==null?(r&&n!==null&&n.memoizedState===null&&ud(n),s._visibility&2?Jt(e,t,a,o):Dn(e,t)):(r&&n!==null&&n.memoizedState!==null&&ud(t),s._visibility&2?Jt(e,t,a,o):(s._visibility|=2,Pi(e,t,a,o,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Nh(n,t);break;case 24:Jt(e,t,a,o),i&2048&&zh(t.alternate,t);break;case 30:r&&(i=t.alternate,i!==null&&(Ha(i.child,!0),Ha(t.child,!0))),Jt(e,t,a,o);break;default:Jt(e,t,a,o)}}function Pi(e,t,a,o,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,n=a,l=o,u=s.flags;switch(s.tag){case 0:case 11:case 15:Pi(i,s,n,l,r),rl(8,s);break;case 23:break;case 22:var d=s.stateNode;s.memoizedState!==null?d._visibility&2?Pi(i,s,n,l,r):Dn(i,s):(d._visibility|=2,Pi(i,s,n,l,r)),r&&u&2048&&Nh(s.alternate,s);break;case 24:Pi(i,s,n,l,r),r&&u&2048&&zh(s.alternate,s);break;default:Pi(i,s,n,l,r)}t=t.sibling}}function Dn(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,o=t,r=o.flags;switch(o.tag){case 22:Dn(a,o),r&2048&&Nh(o.alternate,o);break;case 24:Dn(a,o),r&2048&&zh(o.alternate,o);break;default:Dn(a,o)}t=t.sibling}}var Ur=8192;function Cr(e,t,a){if(e.subtreeFlags&Ur)for(e=e.child;e!==null;)hv(e,t,a),e=e.sibling}function hv(e,t,a){switch(e.tag){case 26:Cr(e,t,a),e.flags&Ur&&(e.memoizedState!==null?n2(a,ha,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&eL(a,e)));break;case 5:Cr(e,t,a),e.flags&Ur&&(e=e.stateNode,(t&335544128)===t&&eL(a,e));break;case 3:case 4:var o=ha;ha=$n(e.stateNode.containerInfo),Cr(e,t,a),ha=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Ur,Ur=16777216,Cr(e,t,a),Ur=o):Cr(e,t,a));break;case 30:if((e.flags&Ur)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var r=e.stateNode;r.paired=null,Ot===null&&(Ot=new Map),Ot.set(o,r)}Cr(e,t,a);break;default:Cr(e,t,a)}}function gv(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function pn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];We=o,yv(o,e)}gv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xv(e),e=e.sibling}function xv(e){switch(e.tag){case 0:case 11:case 15:pn(e),e.flags&2048&&Wo(9,e,e.return);break;case 3:pn(e);break;case 12:pn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,dd(e)):pn(e);break;default:pn(e)}}function dd(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];We=o,yv(o,e)}gv(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Wo(8,t,t.return),dd(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,dd(t));break;default:dd(t)}e=e.sibling}}function yv(e,t){for(;We!==null;){var a=We;switch(a.tag){case 0:case 11:case 15:Wo(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:al(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,We=o;else e:for(a=e;We!==null;){o=We;var r=o.sibling,i=o.return;if(nv(o),o===a){We=null;break e}if(r!==null){r.return=i,We=r;break e}We=i}}}var rA={getCacheForType:function(e){var t=it(ze),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return it(ze).controller.signal}},iA=typeof WeakMap=="function"?WeakMap:Map,ae=0,me=null,Y=null,W=0,le=0,Et=null,Ho=!1,Ls=!1,Gh=!1,so=0,Be=0,Zo=0,Er=0,qd=0,qt=0,ss=0,Pn=null,At=null,Om=!1,nf=0,Lv=0,Vd=1/0,Fd=null,Xo=null,Me=0,xa=null,zr=null,Ba=0,qm=0,Vm=null,Tv=null,Zi=null,es=null,ts=null,Rn=0,fd=null;function zt(){return(ae&2)!==0&&W!==0?W&-W:O.T!==null?Xh():CL()}function vv(){if(qt===0)if((W&536870912)===0||$){var e=Ru;Ru<<=1,(Ru&3932160)===0&&(Ru=262144),qt=e}else qt=536870912;return e=ut.current,e!==null&&(e.flags|=32),qt}function ns(e,t){if(t!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=zv(ao(e.memoizedProps,a))),es===null&&(es=[]),es.push(t.bind(null,o))}}function Dt(e,t,a){(e===me&&(le===2||le===9)||e.cancelPendingCommit!==null)&&(ls(e,0),Oo(e,W,qt,!1)),Zn(e,a),((ae&2)===0||e!==me)&&(e===me&&((ae&2)===0&&(Er|=a),Be===4&&Oo(e,W,qt,!1)),qa(e))}function Sv(e,t,a){if((ae&6)!==0)throw Error(b(327));var o=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Wn(e,t),r=o?lA(e,t):Op(e,t,!0),i=o;do{if(r===0){Ls&&!o&&Oo(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!sA(a)){r=Op(e,t,!1),i=!1;continue}if(r===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var n=e;r=Pn;var l=n.current.memoizedState.isDehydrated;if(l&&(ls(n,s).flags|=256),s=Op(n,s,!1),s!==2&&s!==6){if(Gh&&!l){n.errorRecoveryDisabledLanes|=i,Er|=i,r=4;break e}i=At,At=r,i!==null&&(At===null?At=i:At.push.apply(At,i))}r=s}if(i=!1,r!==2)continue}}if(r===1){ls(e,0),Oo(e,t,0,!0);break}e:{switch(o=e,i=r,i){case 0:case 1:throw Error(b(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Oo(o,t,qt,!Ho);break e;case 2:At=null;break;case 3:case 5:break;default:throw Error(b(329))}if((t&62914560)===t&&(r=nf+300-Vt(),10<r)){if(Oo(o,t,qt,!Ho),$d(o,0,!0)!==0)break e;Ba=t,o.timeoutHandle=jh(My.bind(null,o,a,At,Fd,Om,t,qt,Er,ss,Ho,i,"Throttled",-0,0),r);break e}My(o,a,At,Fd,Om,t,qt,Er,ss,Ho,i,null,-0,0)}}break}while(!0);qa(e)}function My(e,t,a,o,r,i,s,n,l,u,d,c,f,p){e.timeoutHandle=-1;var x=t.subtreeFlags,L=(i&335544064)===i;if(c=null,(L||x&8192||(x&16785408)===16785408)&&(c={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Da},Ot=null,hv(t,i,c),L&&(x=c,L=e.containerInfo,L=(L.nodeType===9?L:L.ownerDocument).__reactViewTransition,L!=null&&(x.count++,x.waitingForViewTransition=!0,x=jn.bind(x),L.finished.then(x,x))),x=(i&62914560)===i?nf-Vt():(i&4194048)===i?Lv-Vt():0,x=l2(c,x),x!==null)){Ba=i,e.cancelPendingCommit=x(Dy.bind(null,e,t,i,a,o,r,s,n,l,u,d,c,null,f,p)),Oo(e,i,s,!u);return}Dy(e,t,i,a,o,r,s,n,l,u,d,c)}function sA(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var r=a[o],i=r.getSnapshot;r=r.value;try{if(!Gt(i(),r))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Oo(e,t,a,o){t=LL(e,t),t&=~qd,t&=~Er,e.suspendedLanes|=t,e.pingedLanes&=~t,o&&(e.warmLanes|=t),o=e.expirationTimes;for(var r=t;0<r;){var i=31-Nt(r),s=1<<i;o[i]=-1,r&=~s}a!==0&&vL(e,a,t)}function lf(){return(ae&6)===0?(il(0,!1),!1):!0}function Qh(){if(Y!==null){if(le===0)var e=Y.return;else e=Y,Wa=jr=null,Uh(e),Yi=null,Fn=0,e=Y;for(;e!==null;)YT(e.alternate,e),e=e.return;Y=null}}function ls(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,AA(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ba=0,Qh(),me=e,Y=a=Za(e.current,null),W=t,le=0,Et=null,Ho=!1,Ls=Wn(e,t),Gh=!1,ss=qt=qd=Er=Zo=Be=0,At=Pn=null,Om=!1,so=LL(e,t),Jd(),a}function bv(e,t){N=null,O.H=Pd,t===xs||t===ef?(t=ay(),le=3):t===Lh?(t=ay(),le=4):le=t===Bh?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Et=t,Y===null&&(Be=1,Rd(e,aa(t,e.current)))}function Cv(){var e=ut.current;return e===null?!0:(W&4194048)===W?mt===null:(W&62914560)===W||(W&536870912)!==0?e===mt:!1}function Iv(){var e=O.H;return O.H=Pd,e===null?Pd:e}function wv(){var e=O.A;return O.A=rA,e}function Nd(){Be=4,Ho||(W&4194048)!==W&&ut.current!==null||(Ls=!0),(Zo&134217727)===0&&(Er&134217727)===0||me===null||Oo(me,W,qt,!1)}function Op(e,t,a){var o=ae;ae|=2;var r=Iv(),i=wv();(me!==e||W!==t)&&(Fd=null,ls(e,t)),t=!1;var s=Be;e:do try{if(le!==0&&Y!==null){var n=Y,l=Et;switch(le){case 8:Qh(),s=6;break e;case 3:case 2:case 9:case 6:ut.current===null&&(t=!0);var u=le;if(le=0,Et=null,Xi(e,n,l,u),a&&Ls){s=0;break e}break;default:u=le,le=0,Et=null,Xi(e,n,l,u)}}nA(),s=Be;break}catch(d){bv(e,d)}while(!0);return t&&e.shellSuspendCounter++,Wa=jr=null,ae=o,O.H=r,O.A=i,Y===null&&(me=null,W=0,Jd()),s}function nA(){for(;Y!==null;)Uv(Y)}function lA(e,t){var a=ae;ae|=2;var o=Iv(),r=wv();me!==e||W!==t?(Fd=null,Vd=Vt()+500,ls(e,t)):Ls=Wn(e,t);e:do try{if(le!==0&&Y!==null){t=Y;var i=Et;t:switch(le){case 1:le=0,Et=null,Xi(e,t,i,1);break;case 2:case 9:if(ty(i)){le=0,Et=null,ky(t);break}t=function(){le!==2&&le!==9||me!==e||(le=7),qa(e)},i.then(t,t);break e;case 3:le=7;break e;case 4:le=5;break e;case 7:ty(i)?(le=0,Et=null,ky(t)):(le=0,Et=null,Xi(e,t,i,7));break;case 5:var s=null;switch(Y.tag){case 26:s=Y.memoizedState;case 5:case 27:var n=Y;if(s?Wv(s):n.stateNode.complete){le=0,Et=null;var l=n.sibling;if(l!==null)Y=l;else{var u=n.return;u!==null?(Y=u,uf(u)):Y=null}break t}}le=0,Et=null,Xi(e,t,i,5);break;case 6:le=0,Et=null,Xi(e,t,i,6);break;case 8:Qh(),Be=6;break e;default:throw Error(b(462))}}uA();break}catch(d){bv(e,d)}while(!0);return Wa=jr=null,O.H=o,O.A=r,ae=a,Y!==null?0:(me=null,W=0,Jd(),Be)}function uA(){for(;Y!==null&&!ww();)Uv(Y)}function Uv(e){var t=KT(e.alternate,e,so);e.memoizedProps=e.pendingProps,t===null?uf(e):Y=t}function ky(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=yy(a,t,t.pendingProps,t.type,void 0,W);break;case 11:t=yy(a,t,t.pendingProps,t.type.render,t.ref,W);break;case 5:Uh(t);var o=t;o===et&&($?(Id(o),o.tag===5&&o.stateNode!=null&&(Le=o.stateNode)):(Id(o),$=!0));default:YT(a,t),t=Y=JL(t,so),t=KT(a,t,so)}e.memoizedProps=e.pendingProps,t===null?uf(e):Y=t}function Xi(e,t,a,o){Wa=jr=null,Uh(t),Yi=null,Fn=0;var r=t.return;try{if(YU(e,r,t,a,W)){Be=1,Rd(e,aa(a,e.current)),Y=null;return}}catch(i){if(r!==null)throw Y=r,i;Be=1,Rd(e,aa(a,e.current)),Y=null;return}t.flags&32768?($||o===1?e=!0:Ls||(W&536870912)!==0?e=!1:(Ho=e=!0,(o===2||o===9||o===3||o===6)&&(o=ut.current,o!==null&&o.tag===13&&(o.flags|=16384))),Av(t,e)):uf(t)}function uf(e){var t=e;do{if((t.flags&32768)!==0){Av(t,Ho);return}e=t.return;var a=eA(t.alternate,t,so);if(a!==null){Y=a;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);Be===0&&(Be=5)}function Av(e,t){do{var a=tA(e.alternate,e);if(a!==null){a.flags&=32767,Y=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){Y=e;return}Y=e=a}while(e!==null);Be=6,Y=null}function Dy(e,t,a,o,r,i,s,n,l,u,d,c){e.cancelPendingCommit=null;do df();while(Me!==0);if((ae&6)!==0)throw Error(b(327));if(t!==null){if(t===e.current)throw Error(b(177));e===me&&(Y=me=null,W=0),zr=t,xa=e,Ba=a,Vm=r,Tv=o,dA(e,t,a,s,n,l,c)}}function dA(e,t,a,o,r,i,s){var n=t.lanes|t.childLanes;if(qm=n,n|=ph,Hw(e,a,n,o,r,i),es=null,(a&335544064)===a?(ts=qU(e),o=10262):(ts=null,o=10256),(t.subtreeFlags&o)!==0||(t.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,gA(Td,function(){return Gm(),null})):(e.callbackNode=null,e.callbackPriority=0),Hd=!1,o=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||o){o=O.T,O.T=null,r=oe.p,oe.p=2,i=ae,ae|=4;try{aA(e,t,a)}finally{ae=i,oe.p=r,O.T=o}}Me=1,Hd?Zi=EA(s,e.containerInfo,ts,Fm,Nm,cA,zm,Gm,fA,null,null):(Fm(),Nm(),zm())}function fA(e){if(Me!==0){var t=xa.onRecoverableError;t(e,{componentStack:null})}}function cA(){Me===3&&(Me=0,pv(zr,xa),Me=4)}function Fm(){if(Me===1){Me=0;var e=xa,t=zr,a=Ba,o=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||o){o=O.T,O.T=null;var r=oe.p;oe.p=2;var i=ae;ae|=4;try{Tn=Od=!1,fv(t,e,a),a=jm;var s=GL(e.containerInfo),n=a.focusedElem,l=a.selectionRange;if(s!==n&&n&&n.ownerDocument&&zL(n.ownerDocument.documentElement,n)){if(l!==null&&ch(n)){var u=l.start,d=l.end;if(d===void 0&&(d=u),"selectionStart"in n)n.selectionStart=u,n.selectionEnd=Math.min(d,n.value.length);else{var c=n.ownerDocument||document,f=c&&c.defaultView||window;if(f.getSelection){var p=f.getSelection(),x=n.textContent.length,L=Math.min(l.start,x),T=l.end===void 0?L:Math.min(l.end,x);!p.extend&&L>T&&(s=T,T=L,L=s);var m=j0(n,L),h=j0(n,T);if(m&&h&&(p.rangeCount!==1||p.anchorNode!==m.node||p.anchorOffset!==m.offset||p.focusNode!==h.node||p.focusOffset!==h.offset)){var g=c.createRange();g.setStart(m.node,m.offset),p.removeAllRanges(),L>T?(p.addRange(g),p.extend(h.node,h.offset)):(g.setEnd(h.node,h.offset),p.addRange(g))}}}}for(c=[],p=n;p=p.parentNode;)p.nodeType===1&&c.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<c.length;n++){var y=c[n];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}ps=!!$m,jm=$m=null}finally{ae=i,oe.p=r,O.T=o}}e.current=t,Me=2}}function Nm(){if(Me===2){Me=0;var e=xa,t=zr,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var o=oe.p;oe.p=2;var r=ae;ae|=4;try{iv(e,t.alternate,t)}finally{ae=r,oe.p=o,O.T=a}}Me=3}}function zm(){if(Me===4||Me===3){Me=0;var e=Zi;Zi=null,Uw();var t=xa,a=zr,o=Ba,r=Tv,i=(o&335544064)===o?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?Me=5:(Me=0,zr=xa=null,Mv(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Xo=null),sh(o),a=a.stateNode,Ft&&typeof Ft.onCommitFiberRoot=="function")try{Ft.onCommitFiberRoot(Jn,a,void 0,(a.current.flags&128)===128)}catch{}if(r!==null){a=O.T,i=oe.p,oe.p=2,O.T=null;try{for(var s=t.onRecoverableError,n=0;n<r.length;n++){var l=r[n];s(l.value,{componentStack:l.stack})}}finally{O.T=a,oe.p=i}}if(r=es,s=ts,ts=null,r!==null&&(es=null,s===null&&(s=[]),e!==null))for(l=0;l<r.length;l++)a=(0,r[l])(s),a!==void 0&&e.finished.finally(a);(Ba&3)!==0&&df(),qa(t),i=t.pendingLanes,(o&261930)!==0&&(i&42)!==0?t===fd?Rn++:(Rn=0,fd=t):(Rn=0,fd=null),il(0,!1)}}function Mv(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,al(t)))}function df(){return Zi!==null&&(Zi.skipTransition(),Zi=null),Fm(),Nm(),zm(),Gm()}function Gm(){if(Me!==5)return!1;var e=xa,t=qm;qm=0;var a=sh(Ba),o=O.T,r=oe.p;try{oe.p=32>a?32:a,O.T=null,a=Vm,Vm=null;var i=xa,s=Ba;if(Me=0,zr=xa=null,Ba=0,(ae&6)!==0)throw Error(b(331));var n=ae;if(ae|=4,xv(i.current),mv(i,i.current,s,a),ae=n,il(0,!1),Ft&&typeof Ft.onPostCommitFiberRoot=="function")try{Ft.onPostCommitFiberRoot(Jn,i)}catch{}return!0}finally{oe.p=r,O.T=o,Mv(e,t)}}function Py(e,t,a){t=aa(a,t),t=Sm(e.stateNode,t,2),e=zo(e,t,2),e!==null&&(Zn(e,2),qa(e))}function de(e,t,a){if(e.tag===3)Py(e,e,a);else for(;t!==null;){if(t.tag===3){Py(t,e,a);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Xo===null||!Xo.has(o))){e=aa(a,e),a=QT(2),o=zo(t,a,2),o!==null&&(XT(a,o,t,e),Zn(o,2),qa(o));break}}t=t.return}}function qp(e,t,a){var o=e.pingCache;if(o===null){o=e.pingCache=new iA;var r=new Set;o.set(t,r)}else r=o.get(t),r===void 0&&(r=new Set,o.set(t,r));r.has(a)||(Gh=!0,r.add(a),e=pA.bind(null,e,t,a),t.then(e,e))}function pA(e,t,a){var o=e.pingCache;o!==null&&o.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,me===e&&(W&a)===a&&((Be===4||Be===3&&(W&62914560)===W&&300>Vt()-nf)&&(ae&2)===0?ls(e,0):qd|=a,ss===W&&(ss=0)),qa(e)}function kv(e,t){t===0&&(t=TL()),e=$r(e,t),e!==null&&(Zn(e,t),qa(e))}function mA(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),kv(e,a)}function hA(e,t){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,r=e.memoizedState;r!==null&&(a=r.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(b(314))}o!==null&&o.delete(t),kv(e,a)}function gA(e,t){return rh(e,t)}var us=null,Ri=null,Qm=!1,zd=!1,Vp=!1,qo=0;function qa(e){e!==Ri&&e.next===null&&(Ri===null?us=Ri=e:Ri=Ri.next=e),zd=!0,Qm||(Qm=!0,yA())}function il(e,t){if(!Vp&&zd){Vp=!0;do for(var a=!1,o=us;o!==null;){if(!t)if(e!==0){var r=o.pendingLanes;if(r===0)var i=0;else{var s=o.suspendedLanes,n=o.pingedLanes;i=(1<<31-Nt(42|e)+1)-1,i&=r&~(s&~n),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Ry(o,i))}else i=W,i=$d(o,o===me?i:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(i&3)===0||Wn(o,i)||(a=!0,Ry(o,i));o=o.next}while(a);Vp=!1}}function xA(){Dv()}function Dv(){zd=Qm=!1;var e=0;qo!==0&&UA()&&(e=qo);for(var t=Vt(),a=null,o=us;o!==null;){var r=o.next,i=Pv(o,t);i===0?(o.next=null,a===null?us=r:a.next=r,r===null&&(Ri=a)):(a=o,(e!==0||(i&3)!==0)&&(zd=!0)),o=r}Me!==0&&Me!==5||il(e,!1),qo!==0&&(qo=0)}function Pv(e,t){for(var a=e.suspendedLanes,o=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-Nt(i),n=1<<s,l=r[s];l===-1?((n&a)===0||(n&o)!==0)&&(r[s]=Bw(n,t)):l<=t&&(e.expiredLanes|=n),i&=~n}if(t=me,a=W,a=$d(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===t&&(le===2||le===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&xp(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Wn(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(o!==null&&xp(o),sh(a)){case 2:case 8:a=xL;break;case 32:a=Td;break;case 268435456:a=yL;break;default:a=Td}return o=Rv.bind(null,e),a=rh(a,o),e.callbackPriority=t,e.callbackNode=a,t}return o!==null&&o!==null&&xp(o),e.callbackPriority=2,e.callbackNode=null,2}function Rv(e,t){if(Me!==0&&Me!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(df()&&e.callbackNode!==a)return null;var o=W;return o=$d(e,e===me?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Sv(e,o,t),Pv(e,Vt()),e.callbackNode!=null&&e.callbackNode===a?Rv.bind(null,e):null)}function Ry(e,t){if(df())return null;Sv(e,t,!0)}function yA(){MA(function(){(ae&6)!==0?rh(gL,xA):Dv()})}function Xh(){if(qo===0){var e=qr;e===0&&(e=Pu,Pu<<=1,(Pu&261888)===0&&(Pu=256)),qo=e}return qo}function Ey(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Zu(e)}function LA(e,t,a,o,r){if(t==="submit"&&a&&a.stateNode===r){var i=Ey((r[Rt]||null).action),s=o.submitter;s&&(t=(t=s[Rt]||null)?Ey(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var n=new _d("action","action",null,o,r);e.push({event:n,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(qo!==0){var l=new FormData(r,s);Tm(a,{pending:!0,data:l,method:r.method,action:i},null,l)}}else typeof i=="function"&&(n.preventDefault(),l=new FormData(r,s),Tm(a,{pending:!0,data:l,method:r.method,action:i},i,l))},currentTarget:r}]})}}for(ju=0;ju<um.length;ju++)_u=um[ju],By=_u.toLowerCase(),Hy=_u[0].toUpperCase()+_u.slice(1),ya(By,"on"+Hy);var _u,By,Hy,ju;ya(XL,"onAnimationEnd");ya($L,"onAnimationIteration");ya(jL,"onAnimationStart");ya("dblclick","onDoubleClick");ya("focusin","onFocus");ya("focusout","onBlur");ya(kU,"onTransitionRun");ya(DU,"onTransitionStart");ya(PU,"onTransitionCancel");ya(_L,"onTransitionEnd");os("onMouseEnter",["mouseout","mouseover"]);os("onMouseLeave",["mouseout","mouseover"]);os("onPointerEnter",["pointerout","pointerover"]);os("onPointerLeave",["pointerout","pointerover"]);Qr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),TA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Gn));function Ev(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],r=o.event;o=o.listeners;e:{var i=void 0;if(t)for(var s=o.length-1;0<=s;s--){var n=o[s],l=n.instance,u=n.currentTarget;if(n=n.listener,l!==i&&r.isPropagationStopped())break e;i=n,r.currentTarget=u;try{i(r)}catch(d){Sd(d)}r.currentTarget=null,i=l}else for(s=0;s<o.length;s++){if(n=o[s],l=n.instance,u=n.currentTarget,n=n.listener,l!==i&&r.isPropagationStopped())break e;i=n,r.currentTarget=u;try{i(r)}catch(d){Sd(d)}r.currentTarget=null,i=l}}}}function K(e,t){var a=t[k0];a===void 0&&(a=t[k0]=new Set);var o=e+"__bubble";a.has(o)||(Bv(t,e,2,!1),a.add(o))}function Fp(e,t,a){var o=0;t&&(o|=4),Bv(a,e,o,t)}var Ku="_reactListening"+Math.random().toString(36).slice(2);function $h(e){if(!e[Ku]){e[Ku]=!0,wL.forEach(function(a){a!=="selectionchange"&&(TA.has(a)||Fp(a,!1,e),Fp(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ku]||(t[Ku]=!0,Fp("selectionchange",!1,t))}}function Bv(e,t,a,o){switch(iS(t)){case 2:var r=c2;break;case 8:r=p2;break;default:r=Zh}a=r.bind(null,t,a,e),r=void 0,!im||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),o?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function Np(e,t,a,o,r){var i=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var s=o.tag;if(s===3||s===4){var n=o.stateNode.containerInfo;if(n===r)break;if(s===4)for(s=o.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===r)return;s=s.return}for(;n!==null;){if(s=Ar(n),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){o=i=s;continue e}n=n.parentNode}}o=o.return}EL(function(){var u=i,d=lh(a),c=[];e:{var f=KL.get(e);if(f!==void 0){var p=_d,x=e;switch(e){case"keypress":if(td(a)===0)break e;case"keydown":case"keyup":p=sU;break;case"focusin":x="focus",p=bp;break;case"focusout":x="blur",p=bp;break;case"beforeblur":case"afterblur":p=bp;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=q0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=_w;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=fU;break;case XL:case $L:case jL:p=Jw;break;case _L:p=pU;break;case"scroll":case"scrollend":p=$w;break;case"wheel":p=hU;break;case"copy":case"cut":case"paste":p=Zw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=F0;break;case"submit":p=uU;break;case"toggle":case"beforetoggle":p=xU}var L=(t&4)!==0,T=!L&&(e==="scroll"||e==="scrollend"),m=L?f!==null?f+"Capture":null:f;L=[];for(var h=u,g;h!==null;){var y=h;if(g=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||g===null||m===null||(y=Bn(h,m),y!=null&&L.push(Qn(h,y,g))),T)break;h=h.return}0<L.length&&(f=new p(f,x,null,a,d),c.push({event:f,listeners:L}))}}if((t&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",p&&a!==rm&&(x=a.relatedTarget||a.fromElement)&&(Ar(x)||x[hs]))break e;(f||p)&&(x=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,f?(p=a.relatedTarget||a.toElement,f=u,p=p?Ar(p):null,p!==null&&(T=Yn(p),L=p.tag,p!==T||L!==5&&L!==27&&L!==6)&&(p=null)):(f=null,p=u),f!==p&&(L=q0,y="onMouseLeave",m="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(L=F0,y="onPointerLeave",m="onPointerEnter",h="pointer"),T=f==null?x:yn(f),g=p==null?x:yn(p),x=new L(y,h+"leave",f,a,d),x.target=T,x.relatedTarget=g,y=null,Ar(d)===u&&(L=new L(m,h+"enter",p,a,d),L.target=g,L.relatedTarget=T,y=L),T=y,L=f&&p?$p(f,p,vA):null,f!==null&&Oy(c,x,f,L,!1),p!==null&&T!==null&&Oy(c,T,p,L,!0)))}e:{if(f=u?yn(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var v=Q0;else if(G0(f))if(FL)v=UU;else{v=IU;var w=CU}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&nh(u.elementType)&&(v=Q0):v=wU;if(v&&(v=v(e,u))){VL(c,v,a,d);break e}w&&w(e,f,u)}switch(w=u?yn(u):window,e){case"focusin":(G0(w)||w.contentEditable==="true")&&(Vi=w,nm=u,bn=null);break;case"focusout":bn=nm=Vi=null;break;case"mousedown":lm=!0;break;case"contextmenu":case"mouseup":case"dragend":lm=!1,_0(c,a,d);break;case"selectionchange":if(MU)break;case"keydown":case"keyup":_0(c,a,d)}var I;if(fh)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else qi?OL(e,a)&&(S="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(S="onCompositionStart");S&&(HL&&a.locale!=="ko"&&(qi||S!=="onCompositionStart"?S==="onCompositionEnd"&&qi&&(I=BL()):(Eo=d,uh="value"in Eo?Eo.value:Eo.textContent,qi=!0)),w=Gd(u,S),0<w.length&&(S=new V0(S,e,null,a,d),c.push({event:S,listeners:w}),I?S.data=I:(I=qL(a),I!==null&&(S.data=I)))),(I=LU?TU(e,a):vU(e,a))&&(S=Gd(u,"onBeforeInput"),0<S.length&&(w=new V0("onBeforeInput","beforeinput",null,a,d),c.push({event:w,listeners:S}),w.data=I)),LA(c,e,u,a,d)}Ev(c,t)})}function Qn(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Gd(e,t){for(var a=t+"Capture",o=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Bn(e,a),r!=null&&o.unshift(Qn(e,r,i)),r=Bn(e,t),r!=null&&o.push(Qn(e,r,i))),e.tag===3)return o;e=e.return}return[]}function vA(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Oy(e,t,a,o,r){for(var i=t._reactName,s=[];a!==null&&a!==o;){var n=a,l=n.alternate,u=n.stateNode;if(n=n.tag,l!==null&&l===o)break;n!==5&&n!==26&&n!==27||u===null||(l=u,r?(u=Bn(a,i),u!=null&&s.unshift(Qn(a,u,l))):r||(u=Bn(a,i),u!=null&&s.push(Qn(a,u,l)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var SA=/\r\n?/g,bA=/\u0000|\uFFFD/g;function qy(e){return(typeof e=="string"?e:""+e).replace(SA,`
`).replace(bA,"")}function Hv(e,t){return t=qy(t),qy(e)===t}function ue(e,t,a,o,r,i){switch(a){case"children":if(typeof o=="string")t==="body"||t==="textarea"&&o===""||rs(e,o);else if(typeof o=="number"||typeof o=="bigint")t!=="body"&&rs(e,""+o);else return;break;case"className":Bu(e,"class",o);break;case"tabIndex":Bu(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Bu(e,a,o);break;case"style":RL(e,o,i);return;case"data":if(t!=="object"){Bu(e,"data",o);break}case"src":case"href":if(o===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Zu(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&ue(e,t,"name",r.name,r,null),ue(e,t,"formEncType",r.formEncType,r,null),ue(e,t,"formMethod",r.formMethod,r,null),ue(e,t,"formTarget",r.formTarget,r,null)):(ue(e,t,"encType",r.encType,r,null),ue(e,t,"method",r.method,r,null),ue(e,t,"target",r.target,r,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Zu(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=Da);return;case"onScroll":o!=null&&K("scroll",e);return;case"onScrollEnd":o!=null&&K("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(b(61));if(a=o.__html,a!=null){if(r.children!=null)throw Error(b(60));i?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Zu(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":K("beforetoggle",e),K("toggle",e),Wu(e,"popover",o);break;case"xlinkActuate":Ka(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ka(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ka(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ka(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ka(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ka(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ka(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ka(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ka(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Wu(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Qw.get(a)||a,Wu(e,a,o);else return}te=!0}function Xm(e,t,a,o,r,i){switch(a){case"style":RL(e,o,i);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(b(61));if(a=o.__html,a!=null){if(r.children!=null)throw Error(b(60));i?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")rs(e,o);else if(typeof o=="number"||typeof o=="bigint")rs(e,""+o);else return;break;case"onScroll":o!=null&&K("scroll",e);return;case"onScrollEnd":o!=null&&K("scrollend",e);return;case"onClick":o!=null&&(e.onclick=Da);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!UL.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(r=a.endsWith("Capture"),i=a.slice(2,r?a.length-7:void 0),t=e[Rt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,r),typeof o=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,o,r);break e}te=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):Wu(e,a,o)}return}te=!0}function lt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":K("error",e),K("load",e);var o=!1,r=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":o=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,t));default:ue(e,t,i,s,a,null)}}r&&ue(e,t,"srcSet",a.srcSet,a,null),o&&ue(e,t,"src",a.src,a,null);return;case"input":K("invalid",e);var n=i=s=r=null,l=null,u=null;for(o in a)if(a.hasOwnProperty(o)){var d=a[o];if(d!=null)switch(o){case"name":r=d;break;case"type":s=d;break;case"checked":l=d;break;case"defaultChecked":u=d;break;case"value":i=d;break;case"defaultValue":n=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(b(137,t));break;default:ue(e,t,o,d,a,null)}}kL(e,i,n,l,u,s,r,!1);return;case"select":K("invalid",e),o=s=i=null;for(r in a)if(a.hasOwnProperty(r)&&(n=a[r],n!=null))switch(r){case"value":i=n;break;case"defaultValue":s=n;break;case"multiple":o=n;default:ue(e,t,r,n,a,null)}t=i,a=s,e.multiple=!!o,t!=null?ji(e,!!o,t,!1):a!=null&&ji(e,!!o,a,!0);return;case"textarea":K("invalid",e),i=r=o=null;for(s in a)if(a.hasOwnProperty(s)&&(n=a[s],n!=null))switch(s){case"value":o=n;break;case"defaultValue":r=n;break;case"children":i=n;break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(b(91));break;default:ue(e,t,s,n,a,null)}PL(e,o,r,i);return;case"option":for(l in a)a.hasOwnProperty(l)&&(o=a[l],o!=null)&&(l==="selected"?e.selected=o&&typeof o!="function"&&typeof o!="symbol":ue(e,t,l,o,a,null));return;case"dialog":K("beforetoggle",e),K("toggle",e),K("cancel",e),K("close",e);break;case"iframe":case"object":K("load",e);break;case"video":case"audio":for(o=0;o<Gn.length;o++)K(Gn[o],e);break;case"image":K("error",e),K("load",e);break;case"details":K("toggle",e);break;case"embed":case"source":case"link":K("error",e),K("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(o=a[u],o!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,t));default:ue(e,t,u,o,a,null)}return;default:if(nh(t)){for(d in a)a.hasOwnProperty(d)&&(o=a[d],o!==void 0&&Xm(e,t,d,o,a,void 0));return}}for(n in a)a.hasOwnProperty(n)&&(o=a[n],o!=null&&ue(e,t,n,o,a,null))}var CA={};function IA(e,t,a,o){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,s=null,n=null,l=null,u=null,d=null;for(p in a){var c=a[p];if(a.hasOwnProperty(p)&&c!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=c;default:o.hasOwnProperty(p)||ue(e,t,p,null,o,c)}}for(var f in o){var p=o[f];if(c=a[f],o.hasOwnProperty(f)&&(p!=null||c!=null))switch(f){case"type":p!==c&&(te=!0),i=p;break;case"name":p!==c&&(te=!0),r=p;break;case"checked":p!==c&&(te=!0),u=p;break;case"defaultChecked":p!==c&&(te=!0),d=p;break;case"value":p!==c&&(te=!0),s=p;break;case"defaultValue":p!==c&&(te=!0),n=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(b(137,t));break;default:p!==c&&ue(e,t,f,p,o,c)}}om(e,s,n,l,u,d,i,r);return;case"select":p=s=n=f=null;for(i in a)if(l=a[i],a.hasOwnProperty(i)&&l!=null)switch(i){case"value":break;case"multiple":p=l;default:o.hasOwnProperty(i)||ue(e,t,i,null,o,l)}for(r in o)if(i=o[r],l=a[r],o.hasOwnProperty(r)&&(i!=null||l!=null))switch(r){case"value":i!==l&&(te=!0),f=i;break;case"defaultValue":i!==l&&(te=!0),n=i;break;case"multiple":i!==l&&(te=!0),s=i;default:i!==l&&ue(e,t,r,i,o,l)}t=n,a=s,o=p,f!=null?ji(e,!!a,f,!1):!!o!=!!a&&(t!=null?ji(e,!!a,t,!0):ji(e,!!a,a?[]:"",!1));return;case"textarea":p=f=null;for(n in a)if(r=a[n],a.hasOwnProperty(n)&&r!=null&&!o.hasOwnProperty(n))switch(n){case"value":break;case"children":break;default:ue(e,t,n,null,o,r)}for(s in o)if(r=o[s],i=a[s],o.hasOwnProperty(s)&&(r!=null||i!=null))switch(s){case"value":r!==i&&(te=!0),f=r;break;case"defaultValue":r!==i&&(te=!0),p=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(b(91));break;default:r!==i&&ue(e,t,s,r,o,i)}DL(e,f,p);return;case"option":for(var x in a)f=a[x],a.hasOwnProperty(x)&&f!=null&&!o.hasOwnProperty(x)&&(x==="selected"?e.selected=!1:ue(e,t,x,null,o,f));for(l in o)f=o[l],p=a[l],o.hasOwnProperty(l)&&f!==p&&(f!=null||p!=null)&&(l==="selected"?(f!==p&&(te=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):ue(e,t,l,f,o,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var L in a)f=a[L],a.hasOwnProperty(L)&&f!=null&&!o.hasOwnProperty(L)&&ue(e,t,L,null,o,f);for(u in o)if(f=o[u],p=a[u],o.hasOwnProperty(u)&&f!==p&&(f!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(b(137,t));break;default:ue(e,t,u,f,o,p)}return;default:if(nh(t)){for(var T in a)f=a[T],a.hasOwnProperty(T)&&f!==void 0&&!o.hasOwnProperty(T)&&Xm(e,t,T,void 0,o,f);for(d in o)f=o[d],p=a[d],!o.hasOwnProperty(d)||f===p||f===void 0&&p===void 0||Xm(e,t,d,f,o,p);return}}for(var m in a)f=a[m],a.hasOwnProperty(m)&&f!=null&&!o.hasOwnProperty(m)&&ue(e,t,m,null,o,f);for(c in o)f=o[c],p=a[c],!o.hasOwnProperty(c)||f===p||f==null&&p==null||ue(e,t,c,f,o,p)}function Vy(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function wA(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var r=a[o],i=r.transferSize,s=r.initiatorType,n=r.duration;if(i&&n&&Vy(s)){for(s=0,n=r.responseEnd,o+=1;o<a.length;o++){var l=a[o],u=l.startTime;if(u>n)break;var d=l.transferSize,c=l.initiatorType;d&&Vy(c)&&(l=l.responseEnd,s+=d*(l<n?1:(n-u)/(l-u)))}if(--o,t+=8*(i+s)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var $m=null,jm=null;function Xn(e){return e.nodeType===9?e:e.ownerDocument}function Fy(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ov(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function qv(e,t,a,o){return a=Xn(a).createElement(e),a[rt]=o,a[Rt]=t,lt(a,e,t),Ze(a),a}function _m(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zp=null;function UA(){var e=window.event;return e&&e.type==="popstate"?e===zp?!1:(zp=e,!0):(zp=null,!1)}var jh=typeof setTimeout=="function"?setTimeout:void 0,AA=typeof clearTimeout=="function"?clearTimeout:void 0,Ny=typeof Promise=="function"?Promise:void 0,zy=typeof requestAnimationFrame=="function"?requestAnimationFrame:jh,MA=typeof queueMicrotask=="function"?queueMicrotask:typeof Ny<"u"?function(e){return Ny.resolve(null).then(e).catch(kA)}:jh;function kA(e){setTimeout(function(){throw e})}function tr(e){return e==="head"}function Gy(e,t){var a=t,o=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(r),ms(t);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Qp(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Qp(a);for(var i=a.firstChild;i;){var s=i.nextSibling,n=i.nodeName;i[el]||n==="SCRIPT"||n==="STYLE"||n==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&Qp(e.ownerDocument.body);a=r}while(a);ms(t)}function Qy(e,t){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function Vv(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var o=1;else for(var r=o=0;r<t.length;r++){var i=t[r];0<i.width&&0<i.height&&o++}o===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Fv(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Nv(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Km(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Nv(t,a,e)}function DA(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return Nv(t,a,e)}function PA(e){return e.documentElement.clientHeight}function RA(e){this.addEventListener("load",e),this.addEventListener("error",e)}function EA(e,t,a,o,r,i,s,n,l){var u=t.nodeType===9?t:t.ownerDocument;try{var d=u.startViewTransition({update:function(){var f=u.defaultView,p=f.navigation&&f.navigation.transition,x=u.fonts.status;o();var L=[];if(x==="loaded"&&(PA(u),u.fonts.status==="loading"&&L.push(u.fonts.ready)),x=L.length,e!==null)for(var T=e.suspenseyImages,m=0,h=0;h<T.length;h++){var g=T[h];if(!g.complete){var y=g.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(m+=Zv(g),m>md){L.length=x;break}g=new Promise(RA.bind(g)),L.push(g)}}}if(0<L.length)return f=Promise.race([Promise.all(L),new Promise(function(v){return setTimeout(v,500)})]).then(r,r),(p?Promise.allSettled([p.finished,f]):f).then(i,i);if(r(),p)return p.finished.then(i,i);i()},types:a});u.__reactViewTransition=d;var c=[];return d.ready.then(function(){for(var f=u.documentElement.getAnimations({subtree:!0}),p=0;p<f.length;p++){var x=f[p],L=x.effect,T=L.pseudoElement;if(T!=null&&T.startsWith("::view-transition")){c.push(x),x=L.getKeyframes();for(var m=T=void 0,h=!0,g=0;g<x.length;g++){var y=x[g],v=y.width;if(T===void 0)T=v;else if(T!==v){h=!1;break}if(v=y.height,m===void 0)m=v;else if(m!==v){h=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}h&&T!==void 0&&m!==void 0&&(L.setKeyframes(x),h=getComputedStyle(L.target,L.pseudoElement),h.width!==T||h.height!==m)&&(h=x[0],h.width=T,h.height=m,h=x[x.length-1],h.width=T,h.height=m,L.setKeyframes(x))}}s()},function(f){u.__reactViewTransition===d&&(u.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&l(f)}finally{o(),r(),s()}}),d.finished.finally(function(){for(var f=0;f<c.length;f++)c[f].cancel();u.__reactViewTransition===d&&(u.__reactViewTransition=null),n()}),d}catch{return o(),r(),s(),null}}function Mr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Mr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:he({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Mr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),o=[],r=0;r<a.length;r++){var i=a[r].effect;i!==null&&i.target===e&&i.pseudoElement===t&&o.push(a[r])}return o};Mr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function zv(e){return{name:e,group:new Mr("group",e),imagePair:new Mr("image-pair",e),old:new Mr("old",e),new:new Mr("new",e)}}function Qt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Qt.prototype.addEventListener=function(e,t,a){var o=null,r=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Gv(i,e,t,a)===-1){var s=this,n=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(n=function(l){s.removeEventListener(e,t,a),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),o!==null&&(r=s.removeEventListener.bind(s,e,t,a),o.addEventListener("abort",r,{once:!0}),r=o.removeEventListener.bind(o,"abort",r)),o=ds(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:n,cleanup:r}),Pt(this._fragmentFiber.child,!1,BA,e,n,o)}this._eventListeners=i}};function BA(e,t,a,o){return $e(e).addEventListener(t,a,o),!1}Qt.prototype.removeEventListener=function(e,t,a){var o=this._eventListeners;if(o!==null&&(t=Gv(o,e,t,a),t!==-1)){var r=o[t];a=r.attachedListener;var i=r.cleanup;r=ds(r.optionsOrUseCapture),Pt(this._fragmentFiber.child,!1,HA,e,a,r),o.splice(t,1),i!==null&&i()}};function HA(e,t,a,o){return $e(e).removeEventListener(t,a,o),!1}function ds(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Xy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Gv(e,t,a,o){if(e.length===0)return-1;o=Xy(o);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===t&&i.listener===a&&Xy(i.optionsOrUseCapture)===o)return r}return-1}Qt.prototype.dispatchEvent=function(e){var t=Gr(this._fragmentFiber);if(t===null)return!0;t=$e(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var r=0;r<a.length;r++){var i=a[r];o.addEventListener(i.type,i.attachedListener,ds(i.optionsOrUseCapture))}if(t.appendChild(o),e=o.dispatchEvent(e),a)for(r=0;r<a.length;r++)i=a[r],o.removeEventListener(i.type,i.attachedListener,ds(i.optionsOrUseCapture));return t.removeChild(o),e}return t.dispatchEvent(e)};Qt.prototype.focus=function(e){Pt(this._fragmentFiber.child,!0,Qv,e,void 0,void 0)};function Qv(e,t){return e.tag===6?!1:(e=$e(e),_A(e,t))}Qt.prototype.focusLast=function(e){var t=[];Pt(this._fragmentFiber.child,!0,_h,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Qv(t[a],e);a--);};function _h(e,t){return t.push(e),!1}Qt.prototype.blur=function(){var e=Gr(this._fragmentFiber);e!==null&&(e=$e(e),e=Xn(e).activeElement,e!==null&&Pt(this._fragmentFiber.child,!1,OA,e,void 0,void 0))};function OA(e,t){return e.tag===6?!1:(e=$e(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Qt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Pt(this._fragmentFiber.child,!1,qA,e,void 0,void 0)};function qA(e,t){return e.tag===6||(e=$e(e),t.observe(e)),!1}Qt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Pt(this._fragmentFiber.child,!1,VA,e,void 0,void 0);for(var a=t=0;a<ga.length;a++){var o=ga[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):ga[t++]=o}ga.length=t}};function VA(e,t){return e.tag===6||(e=$e(e),t.unobserve(e)),!1}var ga=[],Gp=!1;function FA(e,t,a){ga.push({fragmentInstance:e,observer:t,instance:a}),Gp||(Gp=!0,KA(function(){Gp=!1;var o=ga;ga=[];for(var r=0;r<o.length;r++){var i=o[r];i.observer.unobserve(i.instance)}}))}Qt.prototype.getClientRects=function(){var e=[];return Pt(this._fragmentFiber.child,!1,NA,e,void 0,void 0),e};function NA(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=$e(e),t.push.apply(t,e.getClientRects());return!1}Qt.prototype.getRootNode=function(e){var t=Gr(this._fragmentFiber);return t===null?this:$e(t).getRootNode(e)};Qt.prototype.compareDocumentPosition=function(e){var t=Gr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Pt(this._fragmentFiber.child,!1,_h,a,void 0,void 0);var o=$e(t);if(a.length===0){if(a=o,C0(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var r=o=a.compareDocumentPosition(e);return a===e?r=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=cL(t)[1],a===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=$e(a).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=$e(a[0]),r=$e(a[a.length-1]);var i=C0(this._fragmentFiber)?t.parentElement:o;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),n=r.compareDocumentPosition(e),l=s&Node.DOCUMENT_POSITION_CONTAINED_BY||n&Node.DOCUMENT_POSITION_CONTAINED_BY;return n=o&&i&&s&Node.DOCUMENT_POSITION_FOLLOWING&&n&Node.DOCUMENT_POSITION_PRECEDING,t=o&&t===e||i&&r===e||l||n?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&t===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||zA(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function zA(e,t,a,o,r){var i=Ar(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=t,t=Gr(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=$p(a,i,I0),t===null?t=!1:(Pt(t,!0,yw,i,a),i=Ei,Ei=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===o)&&(t=$p(o,i,I0),t===null?t=!1:(Pt(t,!0,Lw,i,o),i=Ei,Xp=Ei=null,t=i!==null)),t):!1}function $y(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Qt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(b(566));var t=[];Pt(this._fragmentFiber.child,!1,_h,t,void 0,void 0);var a=e!==!1;if(t.length===0){var o=cL(this._fragmentFiber);if(o=a?o[1]||o[0]||Gr(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=$e(o),$y(e,a);return}if(o=$e(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?t.length-1:0;o!==(a?-1:t.length);){var r=t[o];r.tag===6?(r=$e(r),$y(r,a)):$e(r).scrollIntoView(e),o+=a?-1:1}};function GA(e,t){return e=$e(e),Xv(e,t),!1}function Xv(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function $v(e,t){var a=t._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var r=a[o];e.addEventListener(r.type,r.attachedListener,ds(r.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var s=0,n=0;n<ga.length;n++){var l=ga[n];(l.fragmentInstance!==t||l.observer!==i||l.instance!==e)&&(ga[s++]=l)}ga.length=s,i.observe(e)}),Xv(e,t))}function QA(e,t){var a=t._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var r=a[o];e.removeEventListener(r.type,r.attachedListener,ds(r.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?FA(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Ym(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ym(a),jd(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function XA(e,t,a,o){for(;e.nodeType===1;){var r=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[el])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=ra(e.nextSibling),e===null)break}return null}function $A(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ra(e.nextSibling),e===null))return null;return e}function jv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ra(e.nextSibling),e===null))return null;return e}function Jm(e){return e.data==="$?"||e.data==="$~"}function Kh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function jA(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var o=function(){t(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function ra(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Wm=null;function jy(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return ra(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function _y(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function _A(e,t){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function KA(e){zy(function(){zy(function(t){return e(t)})})}function _v(e,t,a){switch(t=Xn(a),e){case"html":if(e=t.documentElement,!e)throw Error(b(452));return e;case"head":if(e=t.head,!e)throw Error(b(453));return e;case"body":if(e=t.body,!e)throw Error(b(454));return e;default:throw Error(b(451))}}function Kv(e,t,a){for(var o in a){var r=a[o];a.hasOwnProperty(o)&&r!=null&&ue(e,t,o,null,CA,r)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Da&&(e.onclick=null),jd(e)}function Qp(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);jd(e)}var ia=new Map,Ky=new Set;function $n(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var uo=oe.d;oe.d={f:YA,r:JA,D:WA,C:ZA,L:e2,m:t2,X:o2,S:a2,M:r2};function YA(){var e=uo.f(),t=lf();return e||t}function JA(e){var t=gs(e);t!==null&&t.tag===5&&t.type==="form"?RT(t):uo.r(e)}var Ts=typeof document>"u"?null:document;function Yv(e,t,a){var o=Ts;if(o&&typeof t=="string"&&t){var r=ta(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof a=="string"&&(r+='[crossorigin="'+a+'"]'),Ky.has(r)||(Ky.add(r),e={rel:e,crossOrigin:a,href:t},o.querySelector(r)===null&&(t=o.createElement("link"),lt(t,"link",e),Ze(t),o.head.appendChild(t)))}}function WA(e){uo.D(e),Yv("dns-prefetch",e,null)}function ZA(e,t){uo.C(e,t),Yv("preconnect",e,t)}function e2(e,t,a){uo.L(e,t,a);var o=Ts;if(o&&e&&t){var r='link[rel="preload"][as="'+ta(t)+'"]';t==="image"&&a&&a.imageSrcSet?(r+='[imagesrcset="'+ta(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(r+='[imagesizes="'+ta(a.imageSizes)+'"]')):r+='[href="'+ta(e)+'"]';var i=r;switch(t){case"style":i=fs(e);break;case"script":i=vs(e)}if(!(ia.has(i)||(e=he({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),ia.set(i,e),o.querySelector(r)!==null||t==="style"&&o.querySelector(sl(i))||t==="script"&&o.querySelector(nl(i))))){var s=o.createElement("link");lt(s,"link",e),t==="style"&&(s[vd]=!0,s.onload=s.onerror=function(){IL(s)}),Ze(s),o.head.appendChild(s)}}}function t2(e,t){uo.m(e,t);var a=Ts;if(a&&e){var o=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+ta(o)+'"][href="'+ta(e)+'"]',i=r;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=vs(e)}if(!ia.has(i)&&(e=he({rel:"modulepreload",href:e},t),ia.set(i,e),a.querySelector(r)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(nl(i)))return}o=a.createElement("link"),lt(o,"link",e),Ze(o),a.head.appendChild(o)}}}function a2(e,t,a){uo.S(e,t,a);var o=Ts;if(o&&e){var r=$i(o).hoistableStyles,i=fs(e);t=t||"default";var s=r.get(i);if(!s){var n={loading:0,preload:null};if(s=o.querySelector(sl(i)))n.loading=5;else{e=he({rel:"stylesheet",href:e,"data-precedence":t},a),(a=ia.get(i))&&Yh(e,a);var l=s=o.createElement("link");Ze(l),lt(l,"link",e),l._p=new Promise(function(u,d){l.onload=u,l.onerror=d}),l.addEventListener("load",function(){n.loading|=1}),l.addEventListener("error",function(){n.loading|=2}),n.loading|=4,cd(s,t,o)}s={type:"stylesheet",instance:s,count:1,state:n},r.set(i,s)}}}function o2(e,t){uo.X(e,t);var a=Ts;if(a&&e){var o=$i(a).hoistableScripts,r=vs(e),i=o.get(r);i||(i=a.querySelector(nl(r)),i||(e=he({src:e,async:!0},t),(t=ia.get(r))&&Jh(e,t),i=a.createElement("script"),Ze(i),lt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},o.set(r,i))}}function r2(e,t){uo.M(e,t);var a=Ts;if(a&&e){var o=$i(a).hoistableScripts,r=vs(e),i=o.get(r);i||(i=a.querySelector(nl(r)),i||(e=he({src:e,async:!0,type:"module"},t),(t=ia.get(r))&&Jh(e,t),i=a.createElement("script"),Ze(i),lt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},o.set(r,i))}}function Yy(e,t,a,o){var r=(r=Vo.current)?$n(r):null;if(!r)throw Error(b(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=fs(a.href),t=$i(r).hoistableStyles,o=t.get(a),o||(o={type:"style",instance:null,count:0,state:null},t.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=fs(a.href);var i=$i(r).hoistableStyles,s=i.get(e);if(s||(r=r.ownerDocument||r,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=r.querySelector(sl(e)))?i._p||(s.instance=i,s.state.loading=5):(i=ia.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ia.set(e,i)),i2(r,e,i,s.state))),t&&o===null)throw Error(b(528,""));return s}if(t&&o!==null)throw Error(b(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=vs(a),t=$i(r).hoistableScripts,o=t.get(a),o||(o={type:"script",instance:null,count:0,state:null},t.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,e))}}function fs(e){return'href="'+ta(e)+'"'}function sl(e){return'link[rel="stylesheet"]['+e+"]"}function Jv(e){return he({},e,{"data-precedence":e.precedence,precedence:null})}function i2(e,t,a,o){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[vd]!==!0){o.loading=1;return}}else t=e.createElement("link"),t[vd]=!0,t.onload=t.onerror=IL.bind(null,t),lt(t,"link",a),Ze(t),e.head.appendChild(t);o.preload=t,t.addEventListener("load",function(){return o.loading|=1}),t.addEventListener("error",function(){return o.loading|=2})}function vs(e){return'[src="'+ta(e)+'"]'}function nl(e){return"script[async]"+e}function Jy(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var o=e.querySelector('style[data-href~="'+ta(a.href)+'"]');if(o)return t.instance=o,Ze(o),o;var r=he({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Ze(o),lt(o,"style",r),cd(o,a.precedence,e),t.instance=o;case"stylesheet":r=fs(a.href);var i=e.querySelector(sl(r));if(i)return t.state.loading|=4,t.instance=i,Ze(i),i;o=Jv(a),(r=ia.get(r))&&Yh(o,r),i=(e.ownerDocument||e).createElement("link"),Ze(i);var s=i;return s._p=new Promise(function(n,l){s.onload=n,s.onerror=l}),lt(i,"link",o),t.state.loading|=4,cd(i,a.precedence,e),t.instance=i;case"script":return i=vs(a.src),(r=e.querySelector(nl(i)))?(t.instance=r,Ze(r),r):(o=a,(r=ia.get(i))&&(o=he({},a),Jh(o,r)),e=e.ownerDocument||e,r=e.createElement("script"),Ze(r),lt(r,"link",o),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(b(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(o=t.instance,t.state.loading|=4,cd(o,a.precedence,e));return t.instance}function cd(e,t,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=o.length?o[o.length-1]:null,i=r,s=0;s<o.length;s++){var n=o[s];if(n.dataset.precedence===t)i=n;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Yh(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Jh(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var pd=null;function Wy(e,t,a){if(pd===null){var o=new Map,r=pd=new Map;r.set(a,o)}else r=pd,o=r.get(a),o||(o=new Map,r.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),r=0;r<a.length;r++){var i=a[r];if(!(i[el]||i[rt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var n=o.get(s);n?n.push(i):o.set(s,[i])}}return o}function Zm(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function s2(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Zy(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Wv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Zv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function eL(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Zv(t),e.suspenseyImages.push(t)),e=u2.bind(e),t.decode().then(e,e))}function n2(e,t,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var r=fs(o.href),i=t.querySelector(sl(r));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=jn.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,Ze(i);return}i=t.ownerDocument||t,o=Jv(o),(r=ia.get(r))&&Yh(o,r),i=i.createElement("link"),Ze(i);var s=i;s._p=new Promise(function(n,l){s.onload=n,s.onerror=l}),lt(i,"link",o),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=jn.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var md=0;function l2(e,t){return e.stylesheets&&e.count===0&&hd(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&hd(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&md===0&&(md=62500*wA());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&hd(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>md?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(r)}}:null}function eS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)hd(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function jn(){this.count--,eS(this)}function u2(){this.imgCount--,eS(this)}var Qd=null;function hd(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Qd=new Map,t.forEach(d2,e),Qd=null,jn.call(e))}function d2(e,t){if(!(t.state.loading&4)){var a=Qd.get(e);if(a)var o=a.get(null);else{a=new Map,Qd.set(e,a);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var s=r[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),o=s)}o&&a.set(null,o)}r=t.instance,s=r.getAttribute("data-precedence"),i=a.get(s)||o,i===o&&a.set(null,r),a.set(s,r),this.count++,o=jn.bind(this),r.addEventListener("load",o),r.addEventListener("error",o),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var cs={$$typeof:ka,Provider:null,Consumer:null,_currentValue:kr,_currentValue2:kr,_threadCount:0};function f2(e,t,a,o,r,i,s,n,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yp(0),this.hiddenUpdates=yp(null),this.identifierPrefix=o,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function tS(e,t,a,o,r,i,s,n,l,u,d,c){return e=new f2(e,t,a,s,l,u,d,c,n),t=1,i===!0&&(t|=24),i=kt(3,null,null,t),e.current=i,i.stateNode=e,t=xh(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:o,isDehydrated:a,cache:t},Th(i),e}function aS(e){return e?(e=zi,e):zi}function oS(e,t,a,o,r,i){r=aS(r),o.context===null?o.context=r:o.pendingContext=r,o=No(t),o.payload={element:a},i=i===void 0?null:i,i!==null&&(o.callback=i),a=zo(e,o,t),a!==null&&(Dt(a,e,t),In(a,e,t))}function tL(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Wh(e,t){tL(e,t),(e=e.alternate)&&tL(e,t)}function rS(e){if(e.tag===13||e.tag===31){var t=$r(e,67108864);t!==null&&Dt(t,e,67108864),Wh(e,67108864)}}function aL(e){if(e.tag===13||e.tag===31){var t=zt();t=ih(t);var a=$r(e,t);a!==null&&Dt(a,e,t),Wh(e,t)}}var ps=!0;function c2(e,t,a,o){var r=O.T;O.T=null;var i=oe.p;try{oe.p=2,Zh(e,t,a,o)}finally{oe.p=i,O.T=r}}function p2(e,t,a,o){var r=O.T;O.T=null;var i=oe.p;try{oe.p=8,Zh(e,t,a,o)}finally{oe.p=i,O.T=r}}function Zh(e,t,a,o){if(ps){var r=eh(o);if(r===null)Np(e,t,o,Xd,a),oL(e,o);else if(h2(r,e,t,a,o))o.stopPropagation();else if(oL(e,o),t&4&&-1<m2.indexOf(e)){for(;r!==null;){var i=gs(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=Ir(i.pendingLanes);if(s!==0){var n=i;for(n.pendingLanes|=2,n.entangledLanes|=2;s;){var l=1<<31-Nt(s);n.entanglements[1]|=l,s&=~l}qa(i),(ae&6)===0&&(Vd=Vt()+500,il(0,!1))}}break;case 31:case 13:n=$r(i,2),n!==null&&Dt(n,i,2),lf(),Wh(i,2)}if(i=eh(o),i===null&&Np(e,t,o,Xd,a),i===r)break;r=i}r!==null&&o.stopPropagation()}else Np(e,t,o,null,a)}}function eh(e){return e=lh(e),eg(e)}var Xd=null;function eg(e){if(Xd=null,e=Ar(e),e!==null){var t=Yn(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=uL(t),e!==null)return e;e=null}else if(a===31){if(e=dL(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Xd=e,null}function iS(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Aw()){case gL:return 2;case xL:return 8;case Td:case Mw:return 32;case yL:return 268435456;default:return 32}default:return 32}}var th=!1,$o=null,jo=null,_o=null,_n=new Map,Kn=new Map,Po=[],m2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function oL(e,t){switch(e){case"focusin":case"focusout":$o=null;break;case"dragenter":case"dragleave":jo=null;break;case"mouseover":case"mouseout":_o=null;break;case"pointerover":case"pointerout":_n.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Kn.delete(t.pointerId)}}function mn(e,t,a,o,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:o,nativeEvent:i,targetContainers:[r]},t!==null&&(t=gs(t),t!==null&&rS(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function h2(e,t,a,o,r){switch(t){case"focusin":return $o=mn($o,e,t,a,o,r),!0;case"dragenter":return jo=mn(jo,e,t,a,o,r),!0;case"mouseover":return _o=mn(_o,e,t,a,o,r),!0;case"pointerover":var i=r.pointerId;return _n.set(i,mn(_n.get(i)||null,e,t,a,o,r)),!0;case"gotpointercapture":return i=r.pointerId,Kn.set(i,mn(Kn.get(i)||null,e,t,a,o,r)),!0}return!1}function sS(e){var t=Ar(e.target);if(t!==null){var a=Yn(t);if(a!==null){if(t=a.tag,t===13){if(t=uL(a),t!==null){e.blockedOn=t,M0(e.priority,function(){aL(a)});return}}else if(t===31){if(t=dL(a),t!==null){e.blockedOn=t,M0(e.priority,function(){aL(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gd(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=eh(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);rm=o,a.target.dispatchEvent(o),rm=null}else return t=gs(a),t!==null&&rS(t),e.blockedOn=a,!1;t.shift()}return!0}function rL(e,t,a){gd(e)&&a.delete(t)}function g2(){th=!1,$o!==null&&gd($o)&&($o=null),jo!==null&&gd(jo)&&(jo=null),_o!==null&&gd(_o)&&(_o=null),_n.forEach(rL),Kn.forEach(rL)}function Yu(e,t){e.blockedOn===t&&(e.blockedOn=null,th||(th=!0,je.unstable_scheduleCallback(je.unstable_NormalPriority,g2)))}var Ju=null;function iL(e){Ju!==e&&(Ju=e,je.unstable_scheduleCallback(je.unstable_NormalPriority,function(){Ju===e&&(Ju=null);for(var t=0;t<e.length;t+=3){var a=e[t],o=e[t+1],r=e[t+2];if(typeof o!="function"){if(eg(o||a)===null)continue;break}var i=gs(a);i!==null&&(e.splice(t,3),t-=3,Tm(i,{pending:!0,data:r,method:a.method,action:o},o,r))}}))}function ms(e){function t(l){return Yu(l,e)}$o!==null&&Yu($o,e),jo!==null&&Yu(jo,e),_o!==null&&Yu(_o,e),_n.forEach(t),Kn.forEach(t);for(var a=0;a<Po.length;a++){var o=Po[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Po.length&&(a=Po[0],a.blockedOn===null);)sS(a),a.blockedOn===null&&Po.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var r=a[o],i=a[o+1],s=r[Rt]||null;if(typeof i=="function")s||iL(a);else if(s){var n=null;if(i&&i.hasAttribute("formAction")){if(r=i,s=i[Rt]||null)n=s.formAction;else if(eg(r)!==null)continue}else n=s.action;typeof n=="function"?a[o+1]=n:(a.splice(o,3),o-=3),iL(a)}}}function nS(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return r=s})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function tg(e){this._internalRoot=e}ff.prototype.render=tg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(b(409));var a=t.current,o=zt();oS(a,o,e,t,null,null)};ff.prototype.unmount=tg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;oS(e.current,2,null,e,null,null),lf(),t[hs]=null}};function ff(e){this._internalRoot=e}ff.prototype.unstable_scheduleHydration=function(e){if(e){var t=CL();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Po.length&&t!==0&&t<Po[a].priority;a++);Po.splice(a,0,e),a===0&&sS(e)}};var sL=nL.version;if(sL!=="19.3.1")throw Error(b(527,sL,"19.3.1"));oe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(b(188)):(e=Object.keys(e).join(","),Error(b(268,e)));return e=xw(t),e=e!==null?fL(e):null,e=e===null?null:e.stateNode,e};var x2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(hn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!hn.isDisabled&&hn.supportsFiber))try{Jn=hn.inject(x2),Ft=hn}catch{}var hn;cf.createRoot=function(e,t){if(!lL(e))throw Error(b(299));var a=!1,o="",r=NT,i=zT,s=GT;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=tS(e,1,!1,null,null,a,o,null,r,i,s,nS),e[hs]=t.current,$h(e),new tg(t)};cf.hydrateRoot=function(e,t,a){if(!lL(e))throw Error(b(299));var o=!1,r="",i=NT,s=zT,n=GT,l=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(r=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(n=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),t=tS(e,1,!0,t,a??null,o,r,l,i,s,n,nS),t.context=aS(null),a=t.current,o=zt(),o=ih(o),r=No(o),r.callback=null,zo(a,r,o),a=o,t.current.lanes=a,Zn(t,a),qa(t),e[hs]=t.current,$h(e),new ff(t)};cf.version="19.3.1"});var fS=ba((OD,dS)=>{"use strict";function uS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uS)}catch(e){console.error(e)}}uS(),dS.exports=lS()});var pS=ba(pf=>{"use strict";var y2=Symbol.for("react.transitional.element"),L2=Symbol.for("react.fragment");function cS(e,t,a){var o=null;if(a!==void 0&&(o=""+a),t.key!==void 0&&(o=""+t.key),"key"in t){a={};for(var r in t)r!=="key"&&(a[r]=t[r])}else a=t;return t=a.ref,{$$typeof:y2,type:e,key:o,ref:t!==void 0?t:null,props:a}}pf.Fragment=L2;pf.jsx=cS;pf.jsxs=cS});var J=ba((VD,mS)=>{"use strict";mS.exports=pS()});var FI=A(fS(),1),bi=A(B(),1);var Zl=A(J(),1),Sa=A(B(),1);var hS=A(B(),1),Ss=(0,hS.createContext)({});var gS=A(B(),1);function ht(e){let t=(0,gS.useRef)(null);return t.current===null&&(t.current=e()),t.current}var mf=A(B(),1);var xS=typeof window<"u";var Va=xS?mf.useLayoutEffect:mf.useEffect;var cx=A(J(),1),bb=A(B(),1),pr=A(B(),1);var yS=A(B(),1),ar=(0,yS.createContext)(null);var vb=A(J(),1);function _r(e,t){e.indexOf(t)===-1&&e.push(t)}function or(e,t){let a=e.indexOf(t);a>-1&&e.splice(a,1)}var Oe=(e,t,a)=>a>t?t:a<e?e:a;var fo=()=>{},dt=()=>{};var bt={};var ll=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);var ul=e=>typeof e=="object"&&e!==null;var dl=e=>/^0[^.\s]+$/u.test(e);function fl(e){let t;return()=>(t===void 0&&(t=e()),t)}var ge=e=>e;var La=(...e)=>e.reduce((t,a)=>o=>a(t(o)));var sa=(e,t,a)=>{let o=t-e;return o?(a-e)/o:1};var co=class{constructor(){this.subscriptions=[]}add(t){return _r(this.subscriptions,t),()=>or(this.subscriptions,t)}notify(t,a,o){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](t,a,o);else for(let i=0;i<r;i++){let s=this.subscriptions[i];s&&s(t,a,o)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var qe=e=>e*1e3,tt=e=>e/1e3;var Kr=(e,t)=>t?e*(1e3/t):0;var LS=(e,t,a)=>(((1-3*a+3*t)*e+(3*a-6*t))*e+3*t)*e,T2=1e-7,v2=12;function S2(e,t,a,o,r){let i,s,n=0;do s=t+(a-t)/2,i=LS(s,o,r)-e,i>0?a=s:t=s;while(Math.abs(i)>T2&&++n<v2);return s}function rr(e,t,a,o){if(e===t&&a===o)return ge;let r=i=>S2(i,0,1,e,a);return i=>i===0||i===1?i:LS(r(i),t,o)}var hf=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2;var gf=e=>t=>1-e(1-t);var xf=rr(.33,1.53,.69,.99),bs=gf(xf),cl=hf(bs);var pl=e=>e>=1?1:(e*=2)<1?.5*bs(e):.5*(2-Math.pow(2,-10*(e-1)));var ml=e=>1-Math.sin(Math.acos(e)),hl=gf(ml),gl=hf(ml);var ag=rr(.42,0,1,1),og=rr(0,0,.58,1),xl=rr(.42,0,.58,1);var rg=e=>Array.isArray(e)&&typeof e[0]!="number";var yl=e=>Array.isArray(e)&&typeof e[0]=="number";var TS={linear:ge,easeIn:ag,easeInOut:xl,easeOut:og,circIn:ml,circInOut:gl,circOut:hl,backIn:bs,backInOut:cl,backOut:xf,anticipate:pl},b2=e=>typeof e=="string",yf=e=>{if(yl(e)){dt(e.length===4,"Cubic bezier arrays must contain four numerical values.","cubic-bezier-length");let[t,a,o,r]=e;return rr(t,a,o,r)}else if(b2(e))return dt(TS[e]!==void 0,`Invalid easing type '${e}'`,"invalid-easing-type"),TS[e];return e};var Ll=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function vS(e){let t=new Set,a=new Set,o=!1,r=!1,i=new WeakSet,s={delta:0,timestamp:0,isProcessing:!1};function n(u){i.has(u)&&(l.schedule(u),e()),u(s)}let l={schedule:(u,d=!1,c=!1)=>{let p=c&&o?t:a;return d&&i.add(u),p.add(u),u},cancel:u=>{a.delete(u),i.delete(u)},process:u=>{if(s=u,o){r=!0;return}o=!0;let d=t;t=a,a=d,t.forEach(n),t.clear(),o=!1,r&&(r=!1,l.process(u))}};return l}var C2=40;function Lf(e,t){let a=!1,o=!0,r={delta:0,timestamp:0,isProcessing:!1},i=()=>a=!0,s=Ll.reduce((g,y)=>(g[y]=vS(i),g),{}),{setup:n,read:l,resolveKeyframes:u,preUpdate:d,update:c,preRender:f,render:p,postRender:x}=s,L=()=>{let g=bt.useManualTiming,y=g?r.timestamp:performance.now();a=!1,g||(r.delta=o?1e3/60:Math.max(Math.min(y-r.timestamp,C2),1)),r.timestamp=y,r.isProcessing=!0,n.process(r),l.process(r),u.process(r),d.process(r),c.process(r),f.process(r),p.process(r),x.process(r),r.isProcessing=!1,a&&t&&(o=!1,e(L))},T=()=>{a=!0,o=!0,r.isProcessing||e(L)};return{schedule:Ll.reduce((g,y)=>{let v=s[y];return g[y]=(w,I=!1,S=!1)=>(a||T(),v.schedule(w,I,S)),g},{}),cancel:g=>{for(let y=0;y<Ll.length;y++)s[Ll[y]].cancel(g)},state:r,steps:s}}var{schedule:E,cancel:Ve,state:we,steps:Tl}=Lf(typeof requestAnimationFrame<"u"?requestAnimationFrame:ge,!0);var Tf;function I2(){Tf=void 0}var ke={now:()=>(Tf===void 0&&ke.set(we.isProcessing||bt.useManualTiming?we.timestamp:performance.now()),Tf),set:e=>{Tf=e,queueMicrotask(I2)}};var SS=e=>t=>typeof t=="string"&&t.startsWith(e),vf=SS("--"),w2=SS("var(--"),Cs=e=>w2(e)?U2.test(e.split("/*")[0].trim()):!1,U2=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function ig(e){return typeof e!="string"?!1:e.split("/*")[0].includes("var(--")}var Fa={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},po={...Fa,transform:e=>Oe(0,1,e)},vl={...Fa,default:1};var ir=e=>Math.round(e*1e5)/1e5;var Is=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function bS(e){return e==null}var CS=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;var ws=(e,t)=>a=>!!(typeof a=="string"&&CS.test(a)&&a.startsWith(e)||t&&!bS(a)&&Object.prototype.hasOwnProperty.call(a,t)),Sf=(e,t,a)=>o=>{if(typeof o!="string")return o;let[r,i,s,n]=o.match(Is);return{[e]:parseFloat(r),[t]:parseFloat(i),[a]:parseFloat(s),alpha:n!==void 0?parseFloat(n):1}};var A2=e=>Oe(0,255,e),sg={...Fa,transform:e=>Math.round(A2(e))},Na={test:ws("rgb","red"),parse:Sf("red","green","blue"),transform:({red:e,green:t,blue:a,alpha:o=1})=>"rgba("+sg.transform(e)+", "+sg.transform(t)+", "+sg.transform(a)+", "+ir(po.transform(o))+")"};function M2(e){let t="",a="",o="",r="";return e.length>5?(t=e.substring(1,3),a=e.substring(3,5),o=e.substring(5,7),r=e.substring(7,9)):(t=e.substring(1,2),a=e.substring(2,3),o=e.substring(3,4),r=e.substring(4,5),t+=t,a+=a,o+=o,r+=r),{red:parseInt(t,16),green:parseInt(a,16),blue:parseInt(o,16),alpha:r?parseInt(r,16)/255:1}}var Sl={test:ws("#"),parse:M2,transform:Na.transform};var bl=e=>({test:t=>typeof t=="string"&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),na=bl("deg"),gt=bl("%"),M=bl("px"),ng=bl("vh"),lg=bl("vw"),bf={...gt,parse:e=>gt.parse(e)/100,transform:e=>gt.transform(e*100)};var sr={test:ws("hsl","hue"),parse:Sf("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:a,alpha:o=1})=>"hsla("+Math.round(e)+", "+gt.transform(ir(t))+", "+gt.transform(ir(a))+", "+ir(po.transform(o))+")"};var Ue={test:e=>Na.test(e)||Sl.test(e)||sr.test(e),parse:e=>Na.test(e)?Na.parse(e):sr.test(e)?sr.parse(e):Sl.parse(e),transform:e=>typeof e=="string"?e:e.hasOwnProperty("red")?Na.transform(e):sr.transform(e),getAnimatableNone:e=>{let t=Ue.parse(e);return t.alpha=0,Ue.transform(t)}};var IS=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function k2(e){return isNaN(e)&&typeof e=="string"&&(e.match(Is)?.length||0)+(e.match(IS)?.length||0)>0}var US="number",AS="color",D2="var",P2="var(",wS="${}",R2=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function nr(e){let t=e.toString(),a=[],o={color:[],number:[],var:[]},r=[],i=0,n=t.replace(R2,l=>(Ue.test(l)?(o.color.push(i),r.push(AS),a.push(Ue.parse(l))):l.startsWith(P2)?(o.var.push(i),r.push(D2),a.push(l)):(o.number.push(i),r.push(US),a.push(parseFloat(l))),++i,wS)).split(wS);return{values:a,split:n,indexes:o,types:r}}function E2(e){return nr(e).values}function MS({split:e,types:t}){let a=e.length;return o=>{let r="";for(let i=0;i<a;i++)if(r+=e[i],o[i]!==void 0){let s=t[i];s===US?r+=ir(o[i]):s===AS?r+=Ue.transform(o[i]):r+=o[i]}return r}}function B2(e){return MS(nr(e))}var H2=e=>typeof e=="number"?0:Ue.test(e)?Ue.getAnimatableNone(e):e,O2=(e,t)=>typeof e=="number"?t?.trim().endsWith("/")?e:0:H2(e);function q2(e){let t=nr(e);return MS(t)(t.values.map((o,r)=>O2(o,t.split[r])))}var _e={test:k2,parse:E2,createTransformer:B2,getAnimatableNone:q2};function ug(e,t,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?e+(t-e)*6*a:a<1/2?t:a<2/3?e+(t-e)*(2/3-a)*6:e}function kS({hue:e,saturation:t,lightness:a,alpha:o}){e/=360,t/=100,a/=100;let r=0,i=0,s=0;if(!t)r=i=s=a;else{let n=a<.5?a*(1+t):a+t-a*t,l=2*a-n;r=ug(l,n,e+1/3),i=ug(l,n,e),s=ug(l,n,e-1/3)}return{red:Math.round(r*255),green:Math.round(i*255),blue:Math.round(s*255),alpha:o}}function Us(e,t){return a=>a>0?t:e}var Q=(e,t,a)=>e+(t-e)*a;var dg=(e,t,a)=>{let o=e*e,r=a*(t*t-o)+o;return r<0?0:Math.sqrt(r)},V2=[Sl,Na,sr],F2=e=>V2.find(t=>t.test(e));function DS(e){let t=F2(e);if(fo(!!t,`'${e}' is not an animatable color. Use the equivalent color code instead.`,"color-not-animatable"),!t)return!1;let a=t.parse(e);return t===sr&&(a=kS(a)),a}var fg=(e,t)=>{let a=DS(e),o=DS(t);if(!a||!o)return Us(e,t);let r={...a};return i=>(r.red=dg(a.red,o.red,i),r.green=dg(a.green,o.green,i),r.blue=dg(a.blue,o.blue,i),r.alpha=Q(a.alpha,o.alpha,i),Na.transform(r))};var Cf=new Set(["none","hidden"]);function PS(e,t){return Cf.has(e)?a=>a<=0?e:t:a=>a>=1?t:e}function N2(e,t){return a=>Q(e,t,a)}function If(e){return typeof e=="number"?N2:typeof e=="string"?Cs(e)?Us:Ue.test(e)?fg:Q2:Array.isArray(e)?RS:typeof e=="object"?Ue.test(e)?fg:z2:Us}function RS(e,t){let a=[...e],o=a.length,r=e.map((i,s)=>If(i)(i,t[s]));return i=>{for(let s=0;s<o;s++)a[s]=r[s](i);return a}}function z2(e,t){let a={...e,...t},o={};for(let r in a)e[r]!==void 0&&t[r]!==void 0&&(o[r]=If(e[r])(e[r],t[r]));return r=>{for(let i in o)a[i]=o[i](r);return a}}function G2(e,t){let a=[],o={color:0,var:0,number:0};for(let r=0;r<t.values.length;r++){let i=t.types[r],s=e.indexes[i][o[i]],n=e.values[s]??0;a[r]=n,o[i]++}return a}var Q2=(e,t)=>{let a=_e.createTransformer(t),o=nr(e),r=nr(t);return o.indexes.var.length===r.indexes.var.length&&o.indexes.color.length===r.indexes.color.length&&o.indexes.number.length>=r.indexes.number.length?Cf.has(e)&&!r.values.length||Cf.has(t)&&!o.values.length?PS(e,t):La(RS(G2(o,r),r.values),a):(fo(!0,`Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,"complex-values-different"),Us(e,t))};function wf(e,t,a){return typeof e=="number"&&typeof t=="number"&&typeof a=="number"?Q(e,t,a):If(e)(e,t)}var ES=e=>{let t=({timestamp:a})=>e(a);return{start:(a=!0)=>E.update(t,a),stop:()=>Ve(t),now:()=>we.isProcessing?we.timestamp:ke.now()}};var Uf=(e,t,a=10)=>{let o="",r=Math.max(Math.round(t/a),2);for(let i=0;i<r;i++)o+=Math.round(e(i/(r-1))*1e4)/1e4+", ";return`linear(${o.substring(0,o.length-2)})`};function As(e){let t=0,a=50,o=e.next(t);for(;!o.done&&t<2e4;)t+=a,o=e.next(t);return t>=2e4?1/0:t}function BS(e,t=100,a){let o=a({...e,keyframes:[0,t]}),r=Math.min(As(o),2e4);return{type:"keyframes",ease:i=>o.next(r*i).value/t,duration:tt(r)}}var De={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function mg(e,t){return e*Math.sqrt(1-t*t)}var X2=12;function $2(e,t,a){let o=a;for(let r=1;r<X2;r++)o=o-e(o)/t(o);return o}var pg=.001;function j2({duration:e=De.duration,bounce:t=De.bounce,velocity:a=De.velocity,mass:o=De.mass}){let r,i;fo(e<=qe(De.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let s=1-t;s=Oe(De.minDamping,De.maxDamping,s),e=Oe(De.minDuration,De.maxDuration,tt(e)),s<1?(r=u=>{let d=u*s,c=d*e,f=d-a,p=mg(u,s),x=Math.exp(-c);return pg-f/p*x},i=u=>{let c=u*s*e,f=c*a+a,p=Math.pow(s,2)*Math.pow(u,2)*e,x=Math.exp(-c),L=mg(Math.pow(u,2),s);return(-r(u)+pg>0?-1:1)*((f-p)*x)/L}):(r=u=>{let d=Math.exp(-u*e),c=(u-a)*e+1;return-pg+d*c},i=u=>{let d=Math.exp(-u*e),c=(a-u)*(e*e);return d*c});let n=5/e,l=$2(r,i,n);if(e=qe(e),isNaN(l))return{stiffness:De.stiffness,damping:De.damping,duration:e};{let u=Math.pow(l,2)*o;return{stiffness:u,damping:s*2*Math.sqrt(o*u),duration:e}}}var _2=["duration","bounce"],K2=["stiffness","damping","mass"];function HS(e,t){return t.some(a=>e[a]!==void 0)}function Y2(e){let t={velocity:De.velocity,stiffness:De.stiffness,damping:De.damping,mass:De.mass,isResolvedFromDuration:!1,...e};if(!HS(e,K2)&&HS(e,_2))if(t.velocity=0,e.visualDuration){let a=e.visualDuration,o=2*Math.PI/(a*1.2),r=o*o,i=2*Oe(.05,1,1-(e.bounce||0))*Math.sqrt(r);t={...t,mass:De.mass,stiffness:r,damping:i}}else{let a=j2({...e,velocity:0});t={...t,...a,mass:De.mass},t.isResolvedFromDuration=!0}return t}function Ms(e=De.visualDuration,t=De.bounce){let a=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e,{restSpeed:o,restDelta:r}=a,i=a.keyframes[0],s=a.keyframes[a.keyframes.length-1],n={done:!1,value:i},{stiffness:l,damping:u,mass:d,duration:c,velocity:f,isResolvedFromDuration:p}=Y2({...a,velocity:-tt(a.velocity||0)}),x=f||0,L=u/(2*Math.sqrt(l*d)),T=s-i,m=tt(Math.sqrt(l/d)),h=Math.abs(T)<5;o||(o=h?De.restSpeed.granular:De.restSpeed.default),r||(r=h?De.restDelta.granular:De.restDelta.default);let g,y,v,w,I,S;if(L<1)v=mg(m,L),w=(x+L*m*T)/v,g=C=>{let P=Math.exp(-L*m*C);return s-P*(w*Math.sin(v*C)+T*Math.cos(v*C))},I=L*m*w+T*v,S=L*m*T-w*v,y=C=>Math.exp(-L*m*C)*(I*Math.sin(v*C)+S*Math.cos(v*C));else if(L===1){g=P=>s-Math.exp(-m*P)*(T+(x+m*T)*P);let C=x+m*T;y=P=>Math.exp(-m*P)*(m*C*P-x)}else{let C=m*Math.sqrt(L*L-1);g=j=>{let ie=Math.exp(-L*m*j),Se=Math.min(C*j,300);return s-ie*((x+L*m*T)*Math.sinh(Se)+C*T*Math.cosh(Se))/C};let P=(x+L*m*T)/C,G=L*m*P-T*C,ne=L*m*T-P*C;y=j=>{let ie=Math.exp(-L*m*j),Se=Math.min(C*j,300);return ie*(G*Math.sinh(Se)+ne*Math.cosh(Se))}}let U={calculatedDuration:p&&c||null,velocity:C=>qe(y(C)),next:C=>{if(!p&&L<1){let G=Math.exp(-L*m*C),ne=Math.sin(v*C),j=Math.cos(v*C),ie=s-G*(w*ne+T*j),Se=qe(G*(I*ne+S*j));return n.done=Math.abs(Se)<=o&&Math.abs(s-ie)<=r,n.value=n.done?s:ie,n}let P=g(C);if(p)n.done=C>=c;else{let G=qe(y(C));n.done=Math.abs(G)<=o&&Math.abs(s-P)<=r}return n.value=n.done?s:P,n},toString:()=>{let C=Math.min(As(U),2e4),P=Uf(G=>U.next(C*G).value,C,30);return C+"ms "+P},toTransition:()=>{}};return U}Ms.applyToOptions=e=>{let t=BS(e,100,Ms);return e.ease=t.ease,e.duration=qe(t.duration),e.type="keyframes",e};var J2=5;function Af(e,t,a){let o=Math.max(t-J2,0);return Kr(a-e(o),t-o)}function Cl({keyframes:e,velocity:t=0,power:a=.8,timeConstant:o=325,bounceDamping:r=10,bounceStiffness:i=500,modifyTarget:s,min:n,max:l,restDelta:u=.5,restSpeed:d}){let c=e[0],f={done:!1,value:c},p=S=>n!==void 0&&S<n||l!==void 0&&S>l,x=S=>n===void 0?l:l===void 0||Math.abs(n-S)<Math.abs(l-S)?n:l,L=a*t,T=c+L,m=s===void 0?T:s(T);m!==T&&(L=m-c);let h=S=>-L*Math.exp(-S/o),g=S=>m+h(S),y=S=>{let U=h(S),C=g(S);f.done=Math.abs(U)<=u,f.value=f.done?m:C},v,w,I=S=>{p(f.value)&&(v=S,w=Ms({keyframes:[f.value,x(f.value)],velocity:Af(g,S,f.value),damping:r,stiffness:i,restDelta:u,restSpeed:d}))};return I(0),{calculatedDuration:null,next:S=>{let U=!1;return!w&&v===void 0&&(U=!0,y(S),I(S)),v!==void 0&&S>=v?w.next(S-v):(!U&&y(S),f)}}}function W2(e,t,a){let o=[],r=a||bt.mix||wf,i=e.length-1;for(let s=0;s<i;s++){let n=r(e[s],e[s+1]);if(t){let l=Array.isArray(t)?t[s]||ge:t;n=La(l,n)}o.push(n)}return o}function Yr(e,t,{clamp:a=!0,ease:o,mixer:r}={}){let i=e.length;if(dt(i===t.length,"Both input and output ranges must be the same length","range-length"),i===1)return()=>t[0];if(i===2&&t[0]===t[1])return()=>t[1];let s=e[0]===e[1];e[0]>e[i-1]&&(e=[...e].reverse(),t=[...t].reverse());let n=W2(t,o,r),l=n.length,u=d=>{if(s&&d<e[0])return t[0];let c=0;if(l>1)for(;c<e.length-2&&!(d<e[c+1]);c++);let f=sa(e[c],e[c+1],d);return n[c](f)};return a?d=>u(Oe(e[0],e[i-1],d)):u}function OS(e,t){let a=e[e.length-1];for(let o=1;o<=t;o++){let r=sa(0,t,o);e.push(Q(a,1,r))}}function Il(e){let t=[0];return OS(t,e.length-1),t}function qS(e,t){return e.map(a=>a*t)}function Z2(e,t){return e.map(()=>t||xl).splice(0,e.length-1)}function Jr({duration:e=300,keyframes:t,times:a,ease:o="easeInOut"}){let r=rg(o)?o.map(yf):yf(o),i={done:!1,value:t[0]},s=qS(a&&a.length===t.length?a:Il(t),e),n=Yr(s,t,{ease:Array.isArray(r)?r:Z2(t,r)});return{calculatedDuration:e,next:l=>(i.value=n(l),i.done=l>=e,i)}}var eM=e=>e!==null;function lr(e,{repeat:t,repeatType:a="loop"},o,r=1){let i=e.filter(eM),n=r<0||t&&a!=="loop"&&t%2===1?0:i.length-1;return!n||o===void 0?i[n]:o}var tM={decay:Cl,inertia:Cl,tween:Jr,keyframes:Jr,spring:Ms};function Mf(e){typeof e.type=="string"&&(e.type=tM[e.type])}var ur=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(t=>{this.resolve=t})}notifyFinished(){this.resolve()}then(t,a){return this.finished.then(t,a)}};var aM=e=>e/100,Ta=class extends ur{constructor(t){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:a}=this.options;a&&a.updatedAt!==ke.now()&&this.tick(ke.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=t,this.initAnimation(),this.play(),t.autoplay===!1&&this.pause()}initAnimation(){let{options:t}=this;Mf(t);let{type:a=Jr,repeat:o=0,repeatDelay:r=0,repeatType:i,velocity:s=0}=t,{keyframes:n}=t,l=a||Jr;l!==Jr&&typeof n[0]!="number"&&(this.mixKeyframes=La(aM,wf(n[0],n[1])),n=[0,100]);let u=l({...t,keyframes:n});i==="mirror"&&(this.mirroredGenerator=l({...t,keyframes:[...n].reverse(),velocity:-s})),u.calculatedDuration===null&&(u.calculatedDuration=As(u));let{calculatedDuration:d}=u;this.calculatedDuration=d,this.resolvedDuration=d+r,this.totalDuration=this.resolvedDuration*(o+1)-r,this.generator=u}updateTime(t){let a=Math.round(t-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=a}tick(t,a=!1){let{generator:o,totalDuration:r,mixKeyframes:i,mirroredGenerator:s,resolvedDuration:n,calculatedDuration:l}=this;if(this.startTime===null)return o.next(0);let{delay:u=0,keyframes:d,repeat:c,repeatType:f,repeatDelay:p,type:x,onUpdate:L,finalKeyframe:T}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-r/this.speed,this.startTime)),a?this.currentTime=t:this.updateTime(t);let m=this.currentTime-u*(this.playbackSpeed>=0?1:-1),h=this.playbackSpeed>=0?m<0:m>r;this.currentTime=Math.max(m,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=r);let g=this.currentTime,y=o;if(c){let S=Math.min(this.currentTime,r)/n,U=Math.floor(S),C=S%1;!C&&S>=1&&(C=1),C===1&&U--,U=Math.min(U,c+1),U%2&&(f==="reverse"?(C=1-C,p&&(C-=p/n)):f==="mirror"&&(y=s)),g=Oe(0,1,C)*n}let v;h?(this.delayState.value=d[0],v=this.delayState):v=y.next(g),i&&!h&&(v.value=i(v.value));let{done:w}=v;!h&&l!==null&&(w=this.playbackSpeed>=0?this.currentTime>=r:this.currentTime<=0);let I=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&w);return I&&x!==Cl&&(v.value=lr(d,this.options,T,this.speed)),L&&L(v.value),I&&this.finish(),v}then(t,a){return this.finished.then(t,a)}get duration(){return tt(this.calculatedDuration)}get iterationDuration(){let{delay:t=0}=this.options||{};return this.duration+tt(t)}get time(){return tt(this.currentTime)}set time(t){t=qe(t),this.currentTime=t,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=t,this.tick(t))}getGeneratorVelocity(){let t=this.currentTime;if(t<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(t);let a=this.generator.next(t).value;return Af(o=>this.generator.next(o).value,t,a)}get speed(){return this.playbackSpeed}set speed(t){let a=this.playbackSpeed!==t;a&&this.driver&&this.updateTime(ke.now()),this.playbackSpeed=t,a&&this.driver&&(this.time=tt(this.currentTime))}play(){if(this.isStopped)return;let{driver:t=ES,startTime:a}=this.options;this.driver||(this.driver=t(r=>this.tick(r))),this.options.onPlay?.();let o=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=o):this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime||(this.startTime=a??o),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(ke.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}attachTimeline(t){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),t.observe(this)}};function VS(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var Wr=e=>e*180/Math.PI,hg=e=>{let t=Wr(Math.atan2(e[1],e[0]));return gg(t)},oM={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:hg,rotateZ:hg,skewX:e=>Wr(Math.atan(e[1])),skewY:e=>Wr(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},gg=e=>(e=e%360,e<0&&(e+=360),e),FS=hg,NS=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),zS=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),rM={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:NS,scaleY:zS,scale:e=>(NS(e)+zS(e))/2,rotateX:e=>gg(Wr(Math.atan2(e[6],e[5]))),rotateY:e=>gg(Wr(Math.atan2(-e[2],e[0]))),rotateZ:FS,rotate:FS,skewX:e=>Wr(Math.atan(e[4])),skewY:e=>Wr(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function kf(e){return e.includes("scale")?1:0}function Df(e,t){if(!e||e==="none")return kf(t);let a=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),o,r;if(a)o=rM,r=a;else{let n=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);o=oM,r=n}if(!r)return kf(t);let i=o[t],s=r[1].split(",").map(iM);return typeof i=="function"?i(s):s[i]}var GS=(e,t)=>{let{transform:a="none"}=getComputedStyle(e);return Df(a,t)};function iM(e){return parseFloat(e.trim())}var za=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],la=new Set([...za,"pathRotation"]);var xg=e=>e===Fa||e===M,sM=new Set(["x","y","z"]),nM=za.filter(e=>!sM.has(e));function QS(e){let t=[];return nM.forEach(a=>{let o=e.getValue(a);o!==void 0&&(t.push([a,o.get()]),o.set(a.startsWith("scale")?1:0))}),t}var mo={width:({x:e},{paddingLeft:t="0",paddingRight:a="0",boxSizing:o})=>{let r=e.max-e.min;return o==="border-box"?r:r-parseFloat(t)-parseFloat(a)},height:({y:e},{paddingTop:t="0",paddingBottom:a="0",boxSizing:o})=>{let r=e.max-e.min;return o==="border-box"?r:r-parseFloat(t)-parseFloat(a)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>Df(t,"x"),y:(e,{transform:t})=>Df(t,"y")};mo.translateX=mo.x;mo.translateY=mo.y;var Zr=new Set,yg=!1,Lg=!1,Tg=!1;function XS(){if(Lg){let e=Array.from(Zr).filter(o=>o.needsMeasurement),t=new Set(e.map(o=>o.element)),a=new Map;t.forEach(o=>{let r=QS(o);r.length&&(a.set(o,r),o.render())}),e.forEach(o=>o.measureInitialState()),t.forEach(o=>{o.render();let r=a.get(o);r&&r.forEach(([i,s])=>{o.getValue(i)?.set(s)})}),e.forEach(o=>o.measureEndState()),e.forEach(o=>{o.suspendedScrollY!==void 0&&window.scrollTo(0,o.suspendedScrollY)})}Lg=!1,yg=!1,Zr.forEach(e=>e.complete(Tg)),Zr.clear()}function $S(){Zr.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Lg=!0)})}function jS(){Tg=!0,$S(),XS(),Tg=!1}var dr=class{constructor(t,a,o,r,i,s=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=a,this.name=o,this.motionValue=r,this.element=i,this.isAsync=s}scheduleResolve(){this.state="scheduled",this.isAsync?(Zr.add(this),yg||(yg=!0,E.read($S),E.resolveKeyframes(XS))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:t,name:a,element:o,motionValue:r}=this;if(t[0]===null){let i=r?.get(),s=t[t.length-1];if(i!==void 0)t[0]=i;else if(o&&a){let n=o.readValue(a,s);n!=null&&(t[0]=n)}t[0]===void 0&&(t[0]=s),r&&i===void 0&&r.set(t[0])}VS(t)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),Zr.delete(this)}cancel(){this.state==="scheduled"&&(Zr.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};var _S=e=>e.startsWith("--");function Pf(e,t,a){_S(t)?e.style.setProperty(t,a):e.style[t]=a}var KS={};function wl(e,t){let a=fl(e);return()=>KS[t]??a()}var ei=wl(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),Ul=wl(()=>window.ViewTimeline!==void 0,"viewTimeline");var Rf=wl(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var ti=([e,t,a,o])=>`cubic-bezier(${e}, ${t}, ${a}, ${o})`;var vg={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:ti([0,.65,.55,1]),circOut:ti([.55,0,1,.45]),backIn:ti([.31,.01,.66,-.59]),backOut:ti([.33,1.53,.69,.99])};function Sg(e,t){if(e)return typeof e=="function"?Rf()?Uf(e,t):"ease-out":yl(e)?ti(e):Array.isArray(e)?e.map(a=>Sg(a,t)||vg.easeOut):vg[e]}function YS(e,t,a,{delay:o=0,duration:r=300,repeat:i=0,repeatType:s="loop",ease:n="easeOut",times:l}={},u=void 0){let d={[t]:a};l&&(d.offset=l);let c=Sg(n,r);Array.isArray(c)&&(d.easing=c);let f={delay:o,duration:r,easing:Array.isArray(c)?"linear":c,fill:"both",iterations:i+1,direction:s==="reverse"?"alternate":"normal"};return u&&(f.pseudoElement=u),e.animate(d,f)}function Ef(e){return typeof e=="function"&&"applyToOptions"in e}function JS({type:e,...t}){return Ef(e)&&Rf()?e.applyToOptions(t):(t.duration??(t.duration=300),t.ease??(t.ease="easeOut"),t)}var ks=class extends ur{constructor(t){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!t)return;let{element:a,name:o,keyframes:r,pseudoElement:i,allowFlatten:s=!1,finalKeyframe:n,onComplete:l}=t;this.isPseudoElement=!!i,this.allowFlatten=s,this.options=t,dt(typeof t.type!="string",`Mini animate() doesn't support "type" as a string.`,"mini-spring");let u=JS(t);this.animation=YS(a,o,r,u,i),u.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!i){let d=lr(r,this.options,n,this.speed);this.updateMotionValue&&this.updateMotionValue(d),Pf(a,o,d),this.animation.cancel()}l?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:t}=this;t==="idle"||t==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let t=this.options?.element;!this.isPseudoElement&&t?.isConnected&&this.animation.commitStyles?.()}get duration(){let t=this.animation.effect?.getComputedTiming?.().duration||0;return tt(Number(t))}get iterationDuration(){let{delay:t=0}=this.options||{};return this.duration+tt(t)}get time(){return tt(Number(this.animation.currentTime)||0)}set time(t){let a=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=qe(t),a&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),this.animation.playbackRate=t}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(t){this.manualStartTime=this.animation.startTime=t}attachTimeline({timeline:t,rangeStart:a,rangeEnd:o,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,t&&ei()?(this.animation.timeline=t,a&&(this.animation.rangeStart=a),o&&(this.animation.rangeEnd=o),ge):r(this)}};var WS={anticipate:pl,backInOut:cl,circInOut:gl};function lM(e){return e in WS}function ZS(e){typeof e.ease=="string"&&lM(e.ease)&&(e.ease=WS[e.ease])}var bg=10,Bf=class extends ks{constructor(t){ZS(t),Mf(t),super(t),t.startTime!==void 0&&t.autoplay!==!1&&(this.startTime=t.startTime),this.options=t}updateMotionValue(t){let{motionValue:a,onUpdate:o,onComplete:r,element:i,...s}=this.options;if(!a)return;if(t!==void 0){a.set(t);return}let n=new Ta({...s,autoplay:!1}),l=Math.max(bg,ke.now()-this.startTime),u=Oe(0,bg,l-bg),d=n.sample(l).value,{name:c}=this.options;i&&c&&Pf(i,c,d),a.setWithVelocity(n.sample(Math.max(0,l-u)).value,d,u),n.stop()}};var Cg=(e,t)=>t==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(_e.test(e)||e==="0")&&!e.startsWith("url("));function uM(e){let t=e[0];if(e.length===1)return!0;for(let a=0;a<e.length;a++)if(e[a]!==t)return!0}function e1(e,t,a,o){let r=e[0];if(r===null)return!1;if(t==="display"||t==="visibility")return!0;let i=e[e.length-1],s=Cg(r,t),n=Cg(i,t);return fo(s===n,`You are trying to animate ${t} from "${r}" to "${i}". "${s?i:r}" is not an animatable value.`,"value-not-animatable"),!s||!n?!1:uM(e)||(a==="spring"||Ef(a))&&o}function Al(e){e.duration=0,e.type="keyframes"}var Hf=new Set(["opacity","clipPath","filter","transform","backgroundColor"]);var dM=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function t1(e){for(let t=0;t<e.length;t++)if(typeof e[t]=="string"&&dM.test(e[t]))return!0;return!1}var fM=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),cM=fl(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function a1(e){let{motionValue:t,name:a,repeatDelay:o,repeatType:r,damping:i,type:s,keyframes:n}=e,l=t?.owner?.current;if(!(l instanceof HTMLElement)&&!(l instanceof SVGElement))return!1;let{onUpdate:u,transformTemplate:d}=t.owner.getProps();return cM()&&a&&(Hf.has(a)||fM.has(a)&&t1(n))&&(a!=="transform"||!d)&&!u&&!o&&r!=="mirror"&&i!==0&&s!=="inertia"}var pM=40,Of=class extends ur{constructor({autoplay:t=!0,delay:a=0,type:o="keyframes",repeat:r=0,repeatDelay:i=0,repeatType:s="loop",keyframes:n,name:l,motionValue:u,element:d,...c}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=ke.now();let f={autoplay:t,delay:a,type:o,repeat:r,repeatDelay:i,repeatType:s,name:l,motionValue:u,element:d,...c},p=d?.KeyframeResolver||dr;this.keyframeResolver=new p(n,(x,L,T)=>this.onKeyframesResolved(x,L,f,!T),l,u,d),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(t,a,o,r){this.keyframeResolver=void 0;let{name:i,type:s,velocity:n,delay:l,isHandoff:u,onUpdate:d}=o;this.resolvedAt=ke.now();let c=!0;e1(t,i,s,n)||(c=!1,(bt.instantAnimations||!l)&&d?.(lr(t,o,a)),t[0]=t[t.length-1],Al(o),o.repeat=0);let p={startTime:r?this.resolvedAt?this.resolvedAt-this.createdAt>pM?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:a,...o,keyframes:t},x=c&&!u&&a1(p),L=p.motionValue?.owner?.current,T;if(x)try{T=new Bf({...p,element:L})}catch{T=new Ta(p)}else T=new Ta(p);T.finished.then(()=>{this.notifyFinished()}).catch(ge),this.pendingTimeline&&(this.stopTimeline=T.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=T}get finished(){return this._animation?this.animation.finished:this._finished}then(t,a){return this.finished.finally(t).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),jS()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(t){this.animation.time=t}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(t){this.animation.speed=t}get startTime(){return this.animation.startTime}attachTimeline(t){return this._animation?this.stopTimeline=this.animation.attachTimeline(t):this.pendingTimeline=t,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}};function qf(e,t,a,o=0,r=1){let i=Array.from(e).sort((u,d)=>u.sortNodePosition(d)).indexOf(t),s=e.size,n=(s-1)*o;return typeof a=="function"?a(i,s):r===1?i*o:n-i*o}var o1=30,mM=e=>!isNaN(parseFloat(e)),ai={current:void 0},Vf=class{constructor(t,a={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=o=>{let r=ke.now();if(this.updatedAt!==r&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(o),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let i of this.dependents)i.dirty()},this.hasAnimated=!1,this.setCurrent(t),this.owner=a.owner}setCurrent(t){this.current=t,this.updatedAt=ke.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=mM(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,a){this.events[t]||(this.events[t]=new co);let o=this.events[t].add(a);return t==="change"?()=>{o(),E.read(()=>{this.events.change.getSize()||this.stop()})}:o}clearListeners(){for(let t in this.events)this.events[t].clear()}attach(t,a){this.passiveEffect=t,this.stopPassiveEffect=a}set(t){this.passiveEffect?this.passiveEffect(t,this.updateAndNotify):this.updateAndNotify(t)}setWithVelocity(t,a,o){this.set(a),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-o}jump(t,a=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,a&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(t){this.dependents||(this.dependents=new Set),this.dependents.add(t)}removeDependent(t){this.dependents&&this.dependents.delete(t)}get(){return ai.current&&ai.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let t=ke.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>o1)return 0;let a=Math.min(this.updatedAt-this.prevUpdatedAt,o1);return Kr(parseFloat(this.current)-parseFloat(this.prevFrameValue),a)}start(t){return this.stop(),new Promise(a=>{this.hasAnimated=!0,this.animation=t(a),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function Ke(e,t){return new Vf(e,t)}function oi(e,t){if(e?.inherit&&t){let{inherit:a,...o}=e;return{...t,...o}}return e}function Ds(e,t){let a=e?.[t]??e?.default??e;return a!==e?oi(a,e):a}var hM={type:"spring",stiffness:500,damping:25,restSpeed:10},gM=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),xM={type:"keyframes",duration:.8},yM={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},r1=(e,{keyframes:t})=>t.length>2?xM:la.has(e)?e.startsWith("scale")?gM(t[1]):hM:yM;var LM=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function i1(e){for(let t in e)if(!LM.has(t))return!0;return!1}var ri=(e,t,a,o={},r,i)=>s=>{let n=Ds(o,e)||{},l=n.delay||o.delay||0,{elapsed:u=0}=o;u=u-qe(l);let d={keyframes:Array.isArray(a)?a:[null,a],ease:"easeOut",velocity:t.getVelocity(),...n,delay:-u,onUpdate:f=>{t.set(f),n.onUpdate&&n.onUpdate(f)},onComplete:()=>{s(),n.onComplete&&n.onComplete()},name:e,motionValue:t,element:i?void 0:r};i1(n)||Object.assign(d,r1(e,d)),d.duration&&(d.duration=qe(d.duration)),d.repeatDelay&&(d.repeatDelay=qe(d.repeatDelay)),d.from!==void 0&&(d.keyframes[0]=d.from);let c=!1;if((d.type===!1||d.duration===0&&!d.repeatDelay)&&(Al(d),d.delay===0&&(c=!0)),(bt.instantAnimations||bt.skipAnimations||r?.shouldSkipAnimations||n.skipAnimations)&&(c=!0,Al(d),d.delay=0),d.allowFlatten=!n.type&&!n.ease,c&&!i&&t.get()!==void 0){let f=lr(d.keyframes,n);if(f!==void 0){E.update(()=>{d.onUpdate(f),d.onComplete()});return}}return n.isSync?new Ta(d):new Of(d)};var TM=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function vM(e){let t=TM.exec(e);if(!t)return[,];let[,a,o,r]=t;return[`--${a??o}`,r]}var SM=4;function Ig(e,t,a=1){dt(a<=SM,`Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`,"max-css-var-depth");let[o,r]=vM(e);if(!o)return;let i=window.getComputedStyle(t).getPropertyValue(o);if(i){let s=i.trim();return ll(s)?parseFloat(s):s}return Cs(r)?Ig(r,t,a+1):r}function s1(e){let t=[{},{}];return e?.values.forEach((a,o)=>{t[0][o]=a.get(),t[1][o]=a.getVelocity()}),t}function ii(e,t,a,o){if(typeof t=="function"){let[r,i]=s1(o);t=t(a!==void 0?a:e.custom,r,i)}if(typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"){let[r,i]=s1(o);t=t(a!==void 0?a:e.custom,r,i)}return t}function Xt(e,t,a){let o=e.getProps();return ii(o,t,a!==void 0?a:o.custom,e)}var Ff=new Set(["width","height","top","left","right","bottom",...za]);var Ml=e=>Array.isArray(e);function bM(e,t,a){e.hasValue(t)?e.getValue(t).set(a):e.addValue(t,Ke(a))}function CM(e){return Ml(e)?e[e.length-1]||0:e}function n1(e,t){let a=Xt(e,t),{transitionEnd:o={},transition:r={},...i}=a||{};i={...i,...o};for(let s in i){let n=CM(i[s]);bM(e,s,n)}}var ee=e=>!!(e&&e.getVelocity);function l1(e){return!!(ee(e)&&e.add)}function Ps(e,t){let a=e.getValue("willChange");if(l1(a))return a.add(t);if(!a&&bt.WillChange){let o=new bt.WillChange("auto");e.addValue("willChange",o),o.add(t)}}function Rs(e){return e.replace(/([A-Z])/g,t=>`-${t.toLowerCase()}`)}var u1="framerAppearId",kl="data-"+Rs(u1);function Nf(e){return e.props[kl]}function IM({protectedKeys:e,needsAnimating:t},a){let o=e.hasOwnProperty(a)&&t[a]!==!0;return t[a]=!1,o}function zf(e,t,{delay:a=0,transitionOverride:o,type:r}={}){let{transition:i,transitionEnd:s,...n}=t,l=e.getDefaultTransition();i=i?oi(i,l):l;let u=i?.reduceMotion,d=i?.skipAnimations;o&&(i=o);let c=[],f=r&&e.animationState&&e.animationState.getState()[r],p=i?.path;p&&p.animateVisualElement(e,n,i,a,c);for(let x in n){let L=e.getValue(x,e.latestValues[x]??null),T=n[x];if(T===void 0||f&&IM(f,x))continue;let m={delay:a,...Ds(i||{},x)};d&&(m.skipAnimations=!0);let h=L.get();if(h!==void 0&&!L.isAnimating()&&!Array.isArray(T)&&T===h&&!m.velocity){E.update(()=>L.set(T));continue}let g=!1;if(window.MotionHandoffAnimation){let w=Nf(e);if(w){let I=window.MotionHandoffAnimation(w,x,E);I!==null&&(m.startTime=I,g=!0)}}Ps(e,x);let y=u??e.shouldReduceMotion;L.start(ri(x,L,T,y&&Ff.has(x)?{type:!1}:m,e,g));let v=L.animation;v&&c.push(v)}if(s){let x=()=>E.update(()=>{s&&n1(e,s)});c.length?Promise.all(c).then(x):x()}return c}function Gf(e,t,a={}){let o=Xt(e,t,a.type==="exit"?e.presenceContext?.custom:void 0),{transition:r=e.getDefaultTransition()||{}}=o||{};a.transitionOverride&&(r=a.transitionOverride);let i=o?()=>Promise.all(zf(e,o,a)):()=>Promise.resolve(),s=e.variantChildren&&e.variantChildren.size?(l=0)=>{let{delayChildren:u=0,staggerChildren:d,staggerDirection:c}=r;return wM(e,t,l,u,d,c,a)}:()=>Promise.resolve(),{when:n}=r;if(n){let[l,u]=n==="beforeChildren"?[i,s]:[s,i];return l().then(()=>u())}else return Promise.all([i(),s(a.delay)])}function wM(e,t,a=0,o=0,r=0,i=1,s){let n=[];for(let l of e.variantChildren)l.notify("AnimationStart",t),n.push(Gf(l,t,{...s,delay:a+(typeof o=="function"?0:o)+qf(e.variantChildren,l,o,r,i)}).then(()=>l.notify("AnimationComplete",t)));return Promise.all(n)}function d1(e,t,a={}){e.notify("AnimationStart",t);let o;if(Array.isArray(t)){let r=t.map(i=>Gf(e,i,a));o=Promise.all(r)}else if(typeof t=="string")o=Gf(e,t,a);else{let r=typeof t=="function"?Xt(e,t,a.custom):t;o=Promise.all(zf(e,r,a))}return o.then(()=>{e.notify("AnimationComplete",t)})}var f1={test:e=>e==="auto",parse:e=>e};var Qf=e=>t=>t.test(e);var wg=[Fa,M,gt,na,lg,ng,f1],Ug=e=>wg.find(Qf(e));function c1(e){return typeof e=="number"?e===0:e!==null?e==="none"||e==="0"||dl(e):!0}var UM=new Set(["brightness","contrast","saturate","opacity"]);function AM(e){let[t,a]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;let[o]=a.match(Is)||[];if(!o)return e;let r=a.replace(o,""),i=UM.has(t)?1:0;return o!==a&&(i*=100),t+"("+i+r+")"}var MM=/\b([a-z-]*)\(.*?\)/gu,Dl={..._e,getAnimatableNone:e=>{let t=e.match(MM);return t?t.map(AM).join(" "):e}};var Pl={..._e,getAnimatableNone:e=>{let t=_e.parse(e);return _e.createTransformer(e)(t.map(o=>typeof o=="number"?0:typeof o=="object"?{...o,alpha:1}:o))}};var Ag={...Fa,transform:Math.round};var p1={rotate:na,pathRotation:na,rotateX:na,rotateY:na,rotateZ:na,scale:vl,scaleX:vl,scaleY:vl,scaleZ:vl,skew:na,skewX:na,skewY:na,distance:M,translateX:M,translateY:M,translateZ:M,x:M,y:M,z:M,perspective:M,transformPerspective:M,opacity:po,originX:bf,originY:bf,originZ:M};var si={borderWidth:M,borderTopWidth:M,borderRightWidth:M,borderBottomWidth:M,borderLeftWidth:M,borderRadius:M,borderTopLeftRadius:M,borderTopRightRadius:M,borderBottomRightRadius:M,borderBottomLeftRadius:M,width:M,maxWidth:M,height:M,maxHeight:M,top:M,right:M,bottom:M,left:M,inset:M,insetBlock:M,insetBlockStart:M,insetBlockEnd:M,insetInline:M,insetInlineStart:M,insetInlineEnd:M,padding:M,paddingTop:M,paddingRight:M,paddingBottom:M,paddingLeft:M,paddingBlock:M,paddingBlockStart:M,paddingBlockEnd:M,paddingInline:M,paddingInlineStart:M,paddingInlineEnd:M,margin:M,marginTop:M,marginRight:M,marginBottom:M,marginLeft:M,marginBlock:M,marginBlockStart:M,marginBlockEnd:M,marginInline:M,marginInlineStart:M,marginInlineEnd:M,fontSize:M,backgroundPositionX:M,backgroundPositionY:M,...p1,zIndex:Ag,fillOpacity:po,strokeOpacity:po,numOctaves:Ag};var kM={...si,color:Ue,backgroundColor:Ue,outlineColor:Ue,fill:Ue,stroke:Ue,borderColor:Ue,borderTopColor:Ue,borderRightColor:Ue,borderBottomColor:Ue,borderLeftColor:Ue,filter:Dl,WebkitFilter:Dl,mask:Pl,WebkitMask:Pl},Xf=e=>kM[e];var DM=new Set([Dl,Pl]);function $f(e,t){let a=Xf(e);return DM.has(a)||(a=_e),a.getAnimatableNone?a.getAnimatableNone(t):void 0}var PM=new Set(["auto","none","0"]);function m1(e,t,a){let o=0,r;for(;o<e.length&&!r;){let i=e[o];typeof i=="string"&&!PM.has(i)&&nr(i).values.length&&(r=e[o]),o++}if(r&&a)for(let i of t)e[i]=$f(a,r)}var jf=class extends dr{constructor(t,a,o,r,i){super(t,a,o,r,i,!0)}readKeyframes(){let{unresolvedKeyframes:t,element:a,name:o}=this;if(!a||!a.current)return;super.readKeyframes();for(let d=0;d<t.length;d++){let c=t[d];if(typeof c=="string"&&(c=c.trim(),Cs(c))){let f=Ig(c,a.current);f!==void 0&&(t[d]=f),d===t.length-1&&(this.finalKeyframe=c)}}if(this.resolveNoneKeyframes(),!Ff.has(o)||t.length!==2)return;let[r,i]=t,s=Ug(r),n=Ug(i),l=ig(r),u=ig(i);if(l!==u&&mo[o]){this.needsMeasurement=!0;return}if(s!==n)if(xg(s)&&xg(n))for(let d=0;d<t.length;d++){let c=t[d];typeof c=="string"&&(t[d]=parseFloat(c))}else mo[o]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:t,name:a}=this,o=[];for(let r=0;r<t.length;r++)(t[r]===null||c1(t[r]))&&o.push(r);o.length&&m1(t,o,a)}measureInitialState(){let{element:t,unresolvedKeyframes:a,name:o}=this;if(!t||!t.current)return;o==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=mo[o](t.measureViewportBox(),window.getComputedStyle(t.current)),a[0]=this.measuredOrigin;let r=a[a.length-1];r!==void 0&&t.getValue(o,r).jump(r,!1)}measureEndState(){let{element:t,name:a,unresolvedKeyframes:o}=this;if(!t||!t.current)return;let r=t.getValue(a);r&&r.jump(this.measuredOrigin,!1);let i=o.length-1,s=o[i];o[i]=mo[a](t.measureViewportBox(),window.getComputedStyle(t.current)),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),this.removedTransforms?.length&&this.removedTransforms.forEach(([n,l])=>{t.getValue(n).set(l)}),this.resolveNoneKeyframes()}};var Rl=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function _f(e,t,a){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e=="string"){let o=document;t&&(o=t.current);let r=a?.[e]??o.querySelectorAll(e);return r?Array.from(r):[]}return Array.from(e).filter(o=>o!=null)}var El=(e,t)=>t&&typeof e=="number"?t.transform(e):e;function ho(e){return ul(e)&&"offsetHeight"in e&&!("ownerSVGElement"in e)}var{schedule:va,cancel:Kf}=Lf(queueMicrotask,!1);var ua={x:!1,y:!1};function Yf(){return ua.x||ua.y}function Mg(e){return e==="x"||e==="y"?ua[e]?null:(ua[e]=!0,()=>{ua[e]=!1}):ua.x||ua.y?null:(ua.x=ua.y=!0,()=>{ua.x=ua.y=!1})}function Jf(e,t){let a=_f(e),o=new AbortController,r={passive:!0,...t,signal:o.signal};return[a,r,()=>o.abort()]}function RM(e){return!(e.pointerType==="touch"||Yf())}function kg(e,t,a={}){let[o,r,i]=Jf(e,a);return o.forEach(s=>{let n=!1,l=!1,u,d=()=>{s.removeEventListener("pointerleave",x)},c=T=>{u&&(u(T),u=void 0),d()},f=T=>{n=!1,window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",f),l&&(l=!1,c(T))},p=()=>{n=!0,window.addEventListener("pointerup",f,r),window.addEventListener("pointercancel",f,r)},x=T=>{if(T.pointerType!=="touch"){if(n){l=!0;return}c(T)}},L=T=>{if(!RM(T))return;l=!1;let m=t(s,T);typeof m=="function"&&(u=m,s.addEventListener("pointerleave",x,r))};s.addEventListener("pointerenter",L,r),s.addEventListener("pointerdown",p,r)}),i}var Dg=(e,t)=>t?e===t?!0:Dg(e,t.parentElement):!1;var ni=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1;var EM=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Pg(e){return EM.has(e.tagName)||e.isContentEditable===!0}var BM=new Set(["INPUT","SELECT","TEXTAREA"]);function Rg(e){return BM.has(e.tagName)||e.isContentEditable===!0}var Es=new WeakSet;function h1(e){return t=>{t.key==="Enter"&&e(t)}}function Eg(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}var g1=(e,t)=>{let a=e.currentTarget;if(!a)return;let o=h1(()=>{if(Es.has(a))return;Eg(a,"down");let r=h1(()=>{Eg(a,"up")}),i=()=>Eg(a,"cancel");a.addEventListener("keyup",r,t),a.addEventListener("blur",i,t)});a.addEventListener("keydown",o,t),a.addEventListener("blur",()=>a.removeEventListener("keydown",o),t)};function x1(e){return ni(e)&&!Yf()}var y1=new WeakSet;function Bg(e,t,a={}){let[o,r,i]=Jf(e,a),s=n=>{let l=n.currentTarget;if(!x1(n)||y1.has(n))return;Es.add(l),a.stopPropagation&&y1.add(n);let u=t(l,n),d={...r,capture:!0},c=(x,L)=>{window.removeEventListener("pointerup",f,d),window.removeEventListener("pointercancel",p,d),Es.has(l)&&Es.delete(l),x1(x)&&typeof u=="function"&&u(x,{success:L})},f=x=>{c(x,l===window||l===document||a.useGlobalTarget||Dg(l,x.target))},p=x=>{c(x,!1)};window.addEventListener("pointerup",f,d),window.addEventListener("pointercancel",p,d)};return o.forEach(n=>{(a.useGlobalTarget?window:n).addEventListener("pointerdown",s,r),ho(n)&&(n.addEventListener("focus",u=>g1(u,r)),!Pg(n)&&!n.hasAttribute("tabindex")&&(n.tabIndex=0))}),i}function Bs(e){return ul(e)&&"ownerSVGElement"in e}var Wf=new WeakMap,Zf,L1=(e,t,a)=>(o,r)=>r&&r[0]?r[0][e+"Size"]:Bs(o)&&"getBBox"in o?o.getBBox()[t]:o[a],HM=L1("inline","width","offsetWidth"),OM=L1("block","height","offsetHeight");function qM({target:e,borderBoxSize:t}){Wf.get(e)?.forEach(a=>{a(e,{get width(){return HM(e,t)},get height(){return OM(e,t)}})})}function VM(e){e.forEach(qM)}function FM(){typeof ResizeObserver>"u"||(Zf=new ResizeObserver(VM))}function T1(e,t){Zf||FM();let a=_f(e);return a.forEach(o=>{let r=Wf.get(o);r||(r=new Set,Wf.set(o,r)),r.add(t),Zf?.observe(o)}),()=>{a.forEach(o=>{let r=Wf.get(o);r?.delete(t),r?.size||Zf?.unobserve(o)})}}var ec=new Set,Hs;function NM(){Hs=()=>{let e={get width(){return window.innerWidth},get height(){return window.innerHeight}};ec.forEach(t=>t(e))},window.addEventListener("resize",Hs)}function v1(e){return ec.add(e),Hs||NM(),()=>{ec.delete(e),!ec.size&&typeof Hs=="function"&&(window.removeEventListener("resize",Hs),Hs=void 0)}}function Os(e,t){return typeof e=="function"?v1(e):T1(e,t)}function Bl(e,t){let a,o=()=>{let{currentTime:r}=t,s=(r===null?0:r.value)/100;a!==s&&e(s),a=s};return E.preUpdate(o,!0),()=>Ve(o)}var li={value:null,addProjectionMetrics:null};function S1(e){return Bs(e)&&e.tagName==="svg"}function Hg(...e){let t=!Array.isArray(e[0]),a=t?0:-1,o=e[0+a],r=e[1+a],i=e[2+a],s=e[3+a],n=Yr(r,i,s);return t?n(o):n}function qg(e,t,a={}){let o=e.get(),r=null,i=o,s,n=typeof o=="string"?o.replace(/[\d.-]/g,""):void 0,l=()=>{r&&(r.stop(),r=null),e.animation=void 0},u=()=>{let c=b1(e.get()),f=b1(i);if(c===f){l();return}let p=r?r.getGeneratorVelocity():e.getVelocity();l(),r=new Ta({keyframes:[c,f],velocity:p,type:"spring",restDelta:.001,restSpeed:.01,...a,onUpdate:s})},d=()=>{u(),e.animation=r??void 0,e.events.animationStart?.notify(),r?.then(()=>{e.animation=void 0,e.events.animationComplete?.notify()})};if(e.attach((c,f)=>{i=c,s=p=>f(Og(p,n)),E.postRender(d)},l),ee(t)){let c=a.skipInitialAnimation===!0,f=t.on("change",x=>{c?(c=!1,e.jump(Og(x,n),!1)):e.set(Og(x,n))}),p=e.on("destroy",f);return()=>{f(),p()}}return l}function Og(e,t){return t?e+t:e}function b1(e){return typeof e=="number"?e:parseFloat(e)}var zM=[...wg,Ue,_e],C1=e=>zM.find(Qf(e));var Vg=()=>({translate:0,scale:1,origin:0,originPoint:0}),fr=()=>({x:Vg(),y:Vg()}),Fg=()=>({min:0,max:0}),Ae=()=>({x:Fg(),y:Fg()});var I1=new WeakMap;function go(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}function Ga(e){return typeof e=="string"||Array.isArray(e)}var tc=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Hl=["initial",...tc];function cr(e){return go(e.animate)||Hl.some(t=>Ga(e[t]))}function Ol(e){return!!(cr(e)||e.variants)}function w1(e,t,a){for(let o in t){let r=t[o],i=a[o];if(ee(r))e.addValue(o,r);else if(ee(i))e.addValue(o,Ke(r,{owner:e}));else if(i!==r)if(e.hasValue(o)){let s=e.getValue(o);s.liveStyle===!0?s.jump(r):s.hasAnimated||s.set(r)}else{let s=e.getStaticValue(o);e.addValue(o,Ke(s!==void 0?s:r,{owner:e}))}}for(let o in a)t[o]===void 0&&e.removeValue(o);return t}var ql={current:null},ac={current:!1};var GM=typeof window<"u";function U1(){if(ac.current=!0,!!GM)if(window.matchMedia){let e=window.matchMedia("(prefers-reduced-motion)"),t=()=>ql.current=e.matches;e.addEventListener("change",t),t()}else ql.current=!1}var A1=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],oc={};function Fl(e){oc=e}function Ng(){return oc}var Vl=class{scrapeMotionValuesFromProps(t,a,o){return{}}constructor({parent:t,props:a,presenceContext:o,reducedMotionConfig:r,skipAnimations:i,blockInitialAnimation:s,visualState:n},l={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=dr,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let p=ke.now();this.renderScheduledAt<p&&(this.renderScheduledAt=p,E.render(this.render,!1,!0))};let{latestValues:u,renderState:d}=n;this.latestValues=u,this.baseTarget={...u},this.initialValues=a.initial?{...u}:{},this.renderState=d,this.parent=t,this.props=a,this.presenceContext=o,this.depth=t?t.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=i,this.options=l,this.blockInitialAnimation=!!s,this.isControllingVariants=cr(a),this.isVariantNode=Ol(a),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);let{willChange:c,...f}=this.scrapeMotionValuesFromProps(a,{},this);for(let p in f){let x=f[p];u[p]!==void 0&&ee(x)&&x.set(u[p])}}mount(t){if(this.hasBeenMounted)for(let a in this.initialValues)this.values.get(a)?.jump(this.initialValues[a]),this.latestValues[a]=this.initialValues[a];this.current=t,I1.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((a,o)=>this.bindToMotionValue(o,a)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(ac.current||U1(),this.shouldReduceMotion=ql.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),Ve(this.notifyUpdate),Ve(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let t in this.events)this.events[t].clear();for(let t in this.features){let a=this.features[t];a&&(a.unmount(),a.isMounted=!1)}this.current=null}addChild(t){this.children.add(t),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(t)}removeChild(t){this.children.delete(t),this.enteringChildren&&this.enteringChildren.delete(t)}bindToMotionValue(t,a){if(this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)(),a.accelerate&&Hf.has(t)&&this.current instanceof HTMLElement){let{factory:s,keyframes:n,times:l,ease:u,duration:d}=a.accelerate,c=new ks({element:this.current,name:t,keyframes:n,times:l,ease:u,duration:qe(d)}),f=s(c);this.valueSubscriptions.set(t,()=>{f(),c.cancel()});return}let o=la.has(t);o&&this.onBindTransform&&this.onBindTransform();let r=a.on("change",s=>{this.latestValues[t]=s,this.props.onUpdate&&E.preRender(this.notifyUpdate),o&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),i;typeof window<"u"&&window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,t,a)),this.valueSubscriptions.set(t,()=>{r(),i&&i()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in oc){let a=oc[t];if(!a)continue;let{isEnabled:o,Feature:r}=a;if(!this.features[t]&&r&&o(this.props)&&(this.features[t]=new r(this)),this.features[t]){let i=this.features[t];i.isMounted?i.update():(i.mount(),i.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Ae()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,a){this.latestValues[t]=a}update(t,a){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=a;for(let o=0;o<A1.length;o++){let r=A1[o];this.propEventSubscriptions[r]&&(this.propEventSubscriptions[r](),delete this.propEventSubscriptions[r]);let i="on"+r,s=t[i];s&&(this.propEventSubscriptions[r]=this.on(r,s))}this.prevMotionValues=w1(this,this.scrapeMotionValuesFromProps(t,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){let a=this.getClosestVariantNode();if(a)return a.variantChildren&&a.variantChildren.add(t),()=>a.variantChildren.delete(t)}addValue(t,a){let o=this.values.get(t);a!==o&&(o&&this.removeValue(t),this.bindToMotionValue(t,a),this.values.set(t,a),this.latestValues[t]=a.get())}removeValue(t){this.values.delete(t);let a=this.valueSubscriptions.get(t);a&&(a(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,a){if(this.props.values&&this.props.values[t])return this.props.values[t];let o=this.values.get(t);return o===void 0&&a!==void 0&&(o=Ke(a===null?void 0:a,{owner:this}),this.addValue(t,o)),o}readValue(t,a){let o=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:this.getBaseTargetFromProps(this.props,t)??this.readValueFromInstance(this.current,t,this.options);return o!=null&&(typeof o=="string"&&(ll(o)||dl(o))?o=parseFloat(o):!C1(o)&&_e.test(a)&&(o=$f(t,a)),this.setBaseTarget(t,ee(o)?o.get():o)),ee(o)?o.get():o}setBaseTarget(t,a){this.baseTarget[t]=a}getBaseTarget(t){let{initial:a}=this.props,o;if(typeof a=="string"||typeof a=="object"){let i=ii(this.props,a,this.presenceContext?.custom);i&&(o=i[t])}if(a&&o!==void 0)return o;let r=this.getBaseTargetFromProps(this.props,t);return r!==void 0&&!ee(r)?r:this.initialValues[t]!==void 0&&o===void 0?void 0:this.baseTarget[t]}on(t,a){return this.events[t]||(this.events[t]=new co),this.events[t].add(a)}notify(t,...a){this.events[t]&&this.events[t].notify(...a)}scheduleRenderMicrotask(){va.render(this.render)}};var qs=class extends Vl{constructor(){super(...arguments),this.KeyframeResolver=jf}sortInstanceNodePosition(t,a){return t.compareDocumentPosition(a)&2?1:-1}getBaseTargetFromProps(t,a){let o=t.style;return o?o[a]:void 0}removeValueFromRenderState(t,{vars:a,style:o}){delete a[t],delete o[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:t}=this.props;ee(t)&&(this.childSubscription=t.on("change",a=>{this.current&&(this.current.textContent=`${a}`)}))}};var Ye=class{constructor(t){this.isMounted=!1,this.node=t}update(){}};function Nl({top:e,left:t,right:a,bottom:o}){return{x:{min:t,max:a},y:{min:e,max:o}}}function zg({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function Gg(e,t){if(!t)return e;let a=t({x:e.left,y:e.top}),o=t({x:e.right,y:e.bottom});return{top:a.y,left:a.x,bottom:o.y,right:o.x}}function Qg(e){return e===void 0||e===1}function rc({scale:e,scaleX:t,scaleY:a}){return!Qg(e)||!Qg(t)||!Qg(a)}function xo(e){return rc(e)||Xg(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function Xg(e){return M1(e.x)||M1(e.y)}function M1(e){return e&&e!=="0%"}function zl(e,t,a){let o=e-a,r=t*o;return a+r}function k1(e,t,a,o,r){return r!==void 0&&(e=zl(e,r,o)),zl(e,a,o)+t}function $g(e,t=0,a=1,o,r){e.min=k1(e.min,t,a,o,r),e.max=k1(e.max,t,a,o,r)}function jg(e,{x:t,y:a}){$g(e.x,t.translate,t.scale,t.originPoint),$g(e.y,a.translate,a.scale,a.originPoint)}var D1=.999999999999,P1=1.0000000000001;function B1(e,t,a,o=!1){let r=a.length;if(!r)return;t.x=t.y=1;let i,s;for(let n=0;n<r;n++){i=a[n],s=i.projectionDelta;let{visualElement:l}=i.options;l&&l.props.style&&l.props.style.display==="contents"||(o&&i.options.layoutScroll&&i.scroll&&i!==i.root&&(da(e.x,-i.scroll.offset.x),da(e.y,-i.scroll.offset.y)),s&&(t.x*=s.x.scale,t.y*=s.y.scale,jg(e,s)),o&&xo(i.latestValues)&&Gl(e,i.latestValues,i.layout?.layoutBox))}t.x<P1&&t.x>D1&&(t.x=1),t.y<P1&&t.y>D1&&(t.y=1)}function da(e,t){e.min+=t,e.max+=t}function R1(e,t,a,o,r=.5){let i=Q(e.min,e.max,r);$g(e,t,a,i,o)}function E1(e,t){return typeof e=="string"?parseFloat(e)/100*(t.max-t.min):e}function Gl(e,t,a){let o=a??e;R1(e.x,E1(t.x,o.x),t.scaleX,t.scale,t.originX),R1(e.y,E1(t.y,o.y),t.scaleY,t.scale,t.originY)}function ic(e,t){return Nl(Gg(e.getBoundingClientRect(),t))}function _g(e,t,a){let o=ic(e,a),{scroll:r}=t;return r&&(da(o.x,r.offset.x),da(o.y,r.offset.y)),o}var QM={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},XM=za.length;function H1(e,t,a){let o="",r=!0;for(let s=0;s<XM;s++){let n=za[s],l=e[n];if(l===void 0)continue;let u=!0;if(typeof l=="number")u=l===(n.startsWith("scale")?1:0);else{let d=parseFloat(l);u=n.startsWith("scale")?d===1:d===0}if(!u||a){let d=El(l,si[n]);if(!u){r=!1;let c=QM[n]||n;o+=`${c}(${d}) `}a&&(t[n]=d)}}let i=e.pathRotation;return i&&(r=!1,o+=`rotate(${El(i,si.pathRotation)}) `),o=o.trim(),a?o=a(t,r?"":o):r&&(o="none"),o}function ui(e,t,a){let{style:o,vars:r,transformOrigin:i}=e,s=!1,n=!1;for(let l in t){let u=t[l];if(la.has(l)){s=!0;continue}else if(vf(l)){r[l]=u;continue}else{let d=El(u,si[l]);l.startsWith("origin")?(n=!0,i[l]=d):o[l]=d}}if(t.transform||(s||a?o.transform=H1(t,e.transform,a):o.transform&&(o.transform="none")),n){let{originX:l="50%",originY:u="50%",originZ:d=0}=i;o.transformOrigin=`${l} ${u} ${d}`}}function sc(e,{style:t,vars:a},o,r){let i=e.style,s;for(s in t)i[s]=t[s];r?.applyProjectionStyles(i,o);for(s in a)i.setProperty(s,a[s])}function O1(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}var Vs={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(M.test(e))e=parseFloat(e);else return e;let a=O1(e,t.target.x),o=O1(e,t.target.y);return`${a}% ${o}%`}};var q1={correct:(e,{treeScale:t,projectionDelta:a})=>{let o=e,r=_e.parse(e);if(r.length>5)return o;let i=_e.createTransformer(e),s=typeof r[0]!="number"?1:0,n=a.x.scale*t.x,l=a.y.scale*t.y;r[0+s]/=n,r[1+s]/=l;let u=Q(n,l,.5);return typeof r[2+s]=="number"&&(r[2+s]/=u),typeof r[3+s]=="number"&&(r[3+s]/=u),i(r)}};var Ql={borderRadius:{...Vs,applyTo:[...Rl]},borderTopLeftRadius:Vs,borderTopRightRadius:Vs,borderBottomLeftRadius:Vs,borderBottomRightRadius:Vs,boxShadow:q1};function Xl(e,{layout:t,layoutId:a}){return la.has(e)||e.startsWith("origin")||(t||a!==void 0)&&(!!Ql[e]||e==="opacity")}function di(e,t,a){let o=e.style,r=t?.style,i={};if(!o)return i;for(let s in o)(ee(o[s])||r&&ee(r[s])||Xl(s,e)||a?.getValue(s)?.liveStyle!==void 0)&&(i[s]=o[s]);return i}function $M(e){return window.getComputedStyle(e)}var $l=class extends qs{constructor(){super(...arguments),this.type="html",this.renderInstance=sc}mount(t){dt(!!t.style,"motion.create() components must forward their ref to a HTML or SVG element","custom-component-ref"),super.mount(t)}readValueFromInstance(t,a){if(la.has(a))return this.projection?.isProjecting?kf(a):GS(t,a);{let o=$M(t),r=(vf(a)?o.getPropertyValue(a):o[a])||0;return typeof r=="string"?r.trim():r}}measureInstanceViewportBox(t,{transformPagePoint:a}){return ic(t,a)}build(t,a,o){ui(t,a,o.transformTemplate)}scrapeMotionValuesFromProps(t,a,o){return di(t,a,o)}};var jM={offset:"stroke-dashoffset",array:"stroke-dasharray"},_M={offset:"strokeDashoffset",array:"strokeDasharray"};function V1(e,t,a=1,o=0,r=!0){e.pathLength=1;let i=r?jM:_M;e[i.offset]=`${-o}`,e[i.array]=`${t} ${a}`}var KM=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function jl(e,{attrX:t,attrY:a,attrScale:o,pathLength:r,pathSpacing:i=1,pathOffset:s=0,...n},l,u,d){if(ui(e,n,u),l){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:c,style:f}=e;c.transform&&(f.transform=c.transform,delete c.transform),(f.transform||c.transformOrigin)&&(f.transformOrigin=c.transformOrigin??"50% 50%",delete c.transformOrigin),f.transform&&(f.transformBox=d?.transformBox??"fill-box",delete c.transformBox);for(let p of KM)c[p]!==void 0&&(f[p]=c[p],delete c[p]);t!==void 0&&(c.x=t),a!==void 0&&(c.y=a),o!==void 0&&(c.scale=o),r!==void 0&&V1(c,r,i,s,!1)}var nc=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);var _l=e=>typeof e=="string"&&e.toLowerCase()==="svg";function F1(e,t,a,o){sc(e,t,void 0,o);for(let r in t.attrs)e.setAttribute(nc.has(r)?r:Rs(r),t.attrs[r])}function Kl(e,t,a){let o=di(e,t,a);for(let r in e)if(ee(e[r])||ee(t[r])){let i=za.indexOf(r)!==-1?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r;o[i]=e[r]}return o}var Yl=class extends qs{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Ae}getBaseTargetFromProps(t,a){return t[a]}readValueFromInstance(t,a){if(la.has(a)){let o=Xf(a);return o&&o.default||0}return a=nc.has(a)?a:Rs(a),t.getAttribute(a)}scrapeMotionValuesFromProps(t,a,o){return Kl(t,a,o)}build(t,a,o){jl(t,a,this.isSVGTag,o.transformTemplate,o.style)}renderInstance(t,a,o,r){F1(t,a,o,r)}mount(t){this.isSVGTag=_l(t.tagName),super.mount(t)}};var YM=Hl.length;function Kg(e){if(!e)return;if(!e.isControllingVariants){let a=e.parent?Kg(e.parent)||{}:{};return e.props.initial!==void 0&&(a.initial=e.props.initial),a}let t={};for(let a=0;a<YM;a++){let o=Hl[a],r=e.props[o];(Ga(r)||r===!1)&&(t[o]=r)}return t}function Yg(e,t){if(!Array.isArray(t))return!1;let a=t.length;if(a!==e.length)return!1;for(let o=0;o<a;o++)if(t[o]!==e[o])return!1;return!0}var JM=[...tc].reverse(),WM=tc.length;function ZM(e){return t=>Promise.all(t.map(({animation:a,options:o})=>d1(e,a,o)))}function Jg(e){let t=ZM(e),a=N1(),o=!0,r=!1,i=u=>(d,c)=>{let f=Xt(e,c,u==="exit"?e.presenceContext?.custom:void 0);if(f){let{transition:p,transitionEnd:x,...L}=f;d={...d,...L,...x}}return d};function s(u){t=u(e)}function n(u){let{props:d}=e,c=Kg(e.parent)||{},f=[],p=new Set,x={},L=1/0;for(let m=0;m<WM;m++){let h=JM[m],g=a[h],y=d[h]!==void 0?d[h]:c[h],v=Ga(y),w=h===u?g.isActive:null;w===!1&&(L=m);let I=y===c[h]&&y!==d[h]&&v;if(I&&(o||r)&&e.manuallyAnimateOnMount&&(I=!1),g.protectedKeys={...x},!g.isActive&&w===null||!y&&!g.prevProp||go(y)||typeof y=="boolean")continue;if(h==="exit"&&g.isActive&&w!==!0){g.prevResolvedValues&&(x={...x,...g.prevResolvedValues});continue}let S=z1(g.prevProp,y),U=S||h===u&&g.isActive&&!I&&v||m>L&&v,C=!1,P=Array.isArray(y)?y:[y],G=P.reduce(i(h),{});w===!1&&(G={});let{prevResolvedValues:ne={}}=g,j={...ne,...G},ie=Fe=>{U=!0,p.has(Fe)&&(C=!0,p.delete(Fe)),g.needsAnimating[Fe]=!0;let _=e.getValue(Fe);_&&(_.liveStyle=!1)};for(let Fe in j){let _=G[Fe],Kt=ne[Fe];if(x.hasOwnProperty(Fe))continue;let Co=!1;Ml(_)&&Ml(Kt)?Co=!Yg(_,Kt)||S:Co=_!==Kt,Co?_!=null?ie(Fe):p.add(Fe):_!==void 0&&p.has(Fe)?ie(Fe):g.protectedKeys[Fe]=!0}g.prevProp=y,g.prevResolvedValues=G,g.isActive&&(x={...x,...G}),(o||r)&&e.blockInitialAnimation&&(U=!1);let Se=I&&S;U&&(!Se||C)&&f.push(...P.map(Fe=>{let _={type:h};if(typeof Fe=="string"&&(o||r)&&!Se&&e.manuallyAnimateOnMount&&e.parent){let{parent:Kt}=e,Co=Xt(Kt,Fe);if(Kt.enteringChildren&&Co){let{delayChildren:Wc}=Co.transition||{};_.delay=qf(Kt.enteringChildren,e,Wc)}}return{animation:Fe,options:_}}))}if(p.size){let m={};if(typeof d.initial!="boolean"){let h=Xt(e,Array.isArray(d.initial)?d.initial[0]:d.initial);h&&h.transition&&(m.transition=h.transition)}p.forEach(h=>{let g=e.getBaseTarget(h),y=e.getValue(h);y&&(y.liveStyle=!0),m[h]=g??null}),f.push({animation:m})}let T=!!f.length;return o&&(d.initial===!1||d.initial===d.animate)&&!e.manuallyAnimateOnMount&&(T=!1),o=!1,r=!1,T?t(f):Promise.resolve()}function l(u,d){if(a[u].isActive===d)return Promise.resolve();e.variantChildren?.forEach(f=>f.animationState?.setActive(u,d)),a[u].isActive=d;let c=n(u);for(let f in a)a[f].protectedKeys={};return c}return{animateChanges:n,setActive:l,setAnimateFunction:s,getState:()=>a,reset:()=>{a=N1(),r=!0}}}function z1(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!Yg(t,e):!1}function fi(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function N1(){return{animate:fi(!0),whileInView:fi(),whileHover:fi(),whileTap:fi(),whileDrag:fi(),whileFocus:fi(),exit:fi()}}function lc(e,t){e.min=t.min,e.max=t.max}function fa(e,t){lc(e.x,t.x),lc(e.y,t.y)}function Wg(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}var G1=1e-4,ek=1-G1,tk=1+G1,Q1=.01,ak=0-Q1,ok=0+Q1;function Qe(e){return e.max-e.min}function ax(e,t,a){return Math.abs(e-t)<=a}function Zg(e,t,a,o=.5){e.origin=o,e.originPoint=Q(t.min,t.max,e.origin),e.scale=Qe(a)/Qe(t),e.translate=Q(a.min,a.max,e.origin)-e.originPoint,(e.scale>=ek&&e.scale<=tk||isNaN(e.scale))&&(e.scale=1),(e.translate>=ak&&e.translate<=ok||isNaN(e.translate))&&(e.translate=0)}function ci(e,t,a,o){Zg(e.x,t.x,a.x,o?o.originX:void 0),Zg(e.y,t.y,a.y,o?o.originY:void 0)}function ex(e,t,a,o=0){let r=o?Q(a.min,a.max,o):a.min;e.min=r+t.min,e.max=e.min+Qe(t)}function ox(e,t,a,o){ex(e.x,t.x,a.x,o?.x),ex(e.y,t.y,a.y,o?.y)}function tx(e,t,a,o=0){let r=o?Q(a.min,a.max,o):a.min;e.min=t.min-r,e.max=e.min+Qe(t)}function Fs(e,t,a,o){tx(e.x,t.x,a.x,o?.x),tx(e.y,t.y,a.y,o?.y)}function X1(e,t,a,o,r){return e-=t,e=zl(e,1/a,o),r!==void 0&&(e=zl(e,1/r,o)),e}function rk(e,t=0,a=1,o=.5,r,i=e,s=e){if(gt.test(t)&&(t=parseFloat(t),t=Q(s.min,s.max,t/100)-s.min),typeof t!="number")return;let n=Q(i.min,i.max,o);e===i&&(n-=t),e.min=X1(e.min,t,a,n,r),e.max=X1(e.max,t,a,n,r)}function $1(e,t,[a,o,r],i,s){rk(e,t[a],t[o],t[r],t.scale,i,s)}var ik=["x","scaleX","originX"],sk=["y","scaleY","originY"];function rx(e,t,a,o){$1(e.x,t,ik,a?a.x:void 0,o?o.x:void 0),$1(e.y,t,sk,a?a.y:void 0,o?o.y:void 0)}function j1(e){return e.translate===0&&e.scale===1}function ix(e){return j1(e.x)&&j1(e.y)}function _1(e,t){return e.min===t.min&&e.max===t.max}function Y1(e,t){return _1(e.x,t.x)&&_1(e.y,t.y)}function K1(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function sx(e,t){return K1(e.x,t.x)&&K1(e.y,t.y)}function nx(e){return Qe(e.x)/Qe(e.y)}function lx(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}function $t(e){return[e("x"),e("y")]}function J1(e,t,a){let o="",r=e.x.translate/t.x,i=e.y.translate/t.y,s=a?.z||0;if((r||i||s)&&(o=`translate3d(${r}px, ${i}px, ${s}px) `),(t.x!==1||t.y!==1)&&(o+=`scale(${1/t.x}, ${1/t.y}) `),a){let{transformPerspective:u,rotate:d,pathRotation:c,rotateX:f,rotateY:p,skewX:x,skewY:L}=a;u&&(o=`perspective(${u}px) ${o}`),d&&(o+=`rotate(${d}deg) `),c&&(o+=`rotate(${c}deg) `),f&&(o+=`rotateX(${f}deg) `),p&&(o+=`rotateY(${p}deg) `),x&&(o+=`skewX(${x}deg) `),L&&(o+=`skewY(${L}deg) `)}let n=e.x.scale*t.x,l=e.y.scale*t.y;return(n!==1||l!==1)&&(o+=`scale(${n}, ${l})`),o||"none"}var nk=Rl.length,W1=e=>typeof e=="string"?parseFloat(e):e,Z1=e=>typeof e=="number"||M.test(e);function tb(e,t,a,o,r,i){r?(e.opacity=Q(0,a.opacity??1,lk(o)),e.opacityExit=Q(t.opacity??1,0,uk(o))):i&&(e.opacity=Q(t.opacity??1,a.opacity??1,o));for(let s=0;s<nk;s++){let n=Rl[s],l=eb(t,n),u=eb(a,n);if(l===void 0&&u===void 0)continue;l||(l=0),u||(u=0),l===0||u===0||Z1(l)===Z1(u)?(e[n]=Math.max(Q(W1(l),W1(u),o),0),(gt.test(u)||gt.test(l))&&(e[n]+="%")):e[n]=u}(t.rotate||a.rotate)&&(e.rotate=Q(t.rotate||0,a.rotate||0,o))}function eb(e,t){return e[t]!==void 0?e[t]:e.borderRadius}var lk=ab(0,.5,hl),uk=ab(.5,.95,ge);function ab(e,t,a){return o=>o<e?0:o>t?1:a(sa(e,t,o))}function ob(e,t,a){let o=ee(e)?e:Ke(e);return o.start(ri("",o,t,a)),o.animation}function Qa(e,t,a,o={passive:!0}){return e.addEventListener(t,a,o),()=>e.removeEventListener(t,a,o)}var rb=(e,t)=>e.depth-t.depth;var uc=class{constructor(){this.children=[],this.isDirty=!1}add(t){_r(this.children,t),this.isDirty=!0}remove(t){or(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(rb),this.isDirty=!1,this.children.forEach(t)}};function ib(e,t){let a=ke.now(),o=({timestamp:r})=>{let i=r-a;i>=t&&(Ve(o),e(i-t))};return E.setup(o,!0),()=>Ve(o)}function pi(e){return ee(e)?e.get():e}var dc=class{constructor(){this.members=[]}add(t){_r(this.members,t);for(let a=this.members.length-1;a>=0;a--){let o=this.members[a];if(o===t||o===this.lead||o===this.prevLead)continue;let r=o.instance;(!r||r.isConnected===!1)&&!o.snapshot&&(or(this.members,o),o.unmount())}t.scheduleRender()}remove(t){if(or(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){let a=this.members[this.members.length-1];a&&this.promote(a)}}relegate(t){for(let a=this.members.indexOf(t)-1;a>=0;a--){let o=this.members[a];if(o.isPresent!==!1&&o.instance?.isConnected!==!1)return this.promote(o),!0}return!1}promote(t,a){let o=this.lead;if(t!==o&&(this.prevLead=o,this.lead=t,t.show(),o)){o.updateSnapshot(),t.scheduleRender();let{layoutDependency:r}=o.options,{layoutDependency:i}=t.options;(r===void 0||r!==i)&&(t.resumeFrom=o,a&&(o.preserveOpacity=!0),o.snapshot&&(t.snapshot=o.snapshot,t.snapshot.latestValues=o.animationValues||o.latestValues),t.root?.isUpdating&&(t.isLayoutDirty=!0)),t.options.crossfade===!1&&o.hide()}}exitAnimationComplete(){this.members.forEach(t=>{t.options.onExitComplete?.(),t.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(t=>t.instance&&t.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}};var mi={hasAnimatedSinceResize:!0,hasEverUpdated:!1};var hi={nodes:0,calculatedTargetDeltas:0,calculatedProjections:0},ux=["","X","Y","Z"],dk=1e3,fk=0;function dx(e,t,a,o){let{latestValues:r}=t;r[e]&&(a[e]=r[e],t.setStaticValue(e,0),o&&(o[e]=0))}function mb(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;let{visualElement:t}=e.options;if(!t)return;let a=Nf(t);if(window.MotionHasOptimisedAnimation(a,"transform")){let{layout:r,layoutId:i}=e.options;window.MotionCancelOptimisedAnimation(a,"transform",E,!(r||i))}let{parent:o}=e;o&&!o.hasCheckedOptimisedAppear&&mb(o)}function fc({attachResizeListener:e,defaultParent:t,measureScroll:a,checkIsScrollRoot:o,resetTransform:r}){return class{constructor(s={},n=t?.()){this.id=fk++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,li.value&&(hi.nodes=hi.calculatedTargetDeltas=hi.calculatedProjections=0),this.nodes.forEach(mk),this.nodes.forEach(Tk),this.nodes.forEach(vk),this.nodes.forEach(hk),li.addProjectionMetrics&&li.addProjectionMetrics(hi)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=s,this.root=n?n.root||n:this,this.path=n?[...n.path,n]:[],this.parent=n,this.depth=n?n.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new uc)}addEventListener(s,n){return this.eventHandlers.has(s)||this.eventHandlers.set(s,new co),this.eventHandlers.get(s).add(n)}notifyListeners(s,...n){let l=this.eventHandlers.get(s);l&&l.notify(...n)}hasListeners(s){return this.eventHandlers.has(s)}mount(s){if(this.instance)return;this.isSVG=Bs(s)&&!S1(s),this.instance=s;let{layoutId:n,layout:l,visualElement:u}=this.options;if(u&&!u.current&&u.mount(s),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(l||n)&&(this.isLayoutDirty=!0),e){let d,c=0,f=()=>this.root.updateBlockedByResize=!1;E.read(()=>{c=window.innerWidth}),e(s,()=>{let p=window.innerWidth;p!==c&&(c=p,this.root.updateBlockedByResize=!0,d&&d(),d=ib(f,250),mi.hasAnimatedSinceResize&&(mi.hasAnimatedSinceResize=!1,this.nodes.forEach(lb)))})}n&&this.root.registerSharedNode(n,this),this.options.animate!==!1&&u&&(n||l)&&this.addEventListener("didUpdate",({delta:d,hasLayoutChanged:c,hasRelativeLayoutChanged:f,layout:p})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let x=this.options.transition||u.getDefaultTransition()||wk,{onLayoutAnimationStart:L,onLayoutAnimationComplete:T}=u.getProps(),m=!this.targetLayout||!sx(this.targetLayout,p),h=!c&&f;if(this.options.layoutRoot||this.resumeFrom||h||c&&(m||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let g={...Ds(x,"layout"),onPlay:L,onComplete:T};(u.shouldReduceMotion||this.options.layoutRoot)&&(g.delay=0,g.type=!1),this.startAnimation(g),this.setAnimationOrigin(d,h,g.path)}else c||lb(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=p})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let s=this.getStack();s&&s.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Ve(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(Sk),this.animationId++)}getTransformTemplate(){let{visualElement:s}=this.options;return s&&s.getProps().transformTemplate}willUpdate(s=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&mb(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let d=0;d<this.path.length;d++){let c=this.path[d];c.shouldResetTransform=!0,(typeof c.latestValues.x=="string"||typeof c.latestValues.y=="string")&&(c.isLayoutDirty=!0),c.updateScroll("snapshot"),c.options.layoutRoot&&c.willUpdate(!1)}let{layoutId:n,layout:l}=this.options;if(n===void 0&&!l)return;let u=this.getTransformTemplate();this.prevTransformTemplateValue=u?u(this.latestValues,""):void 0,this.updateSnapshot(),s&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){let l=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),l&&this.nodes.forEach(xk),this.nodes.forEach(sb);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(nb);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(yk),this.nodes.forEach(Lk),this.nodes.forEach(ck),this.nodes.forEach(pk)):this.nodes.forEach(nb),this.clearAllSnapshots();let n=ke.now();we.delta=Oe(0,1e3/60,n-we.timestamp),we.timestamp=n,we.isProcessing=!0,Tl.update.process(we),Tl.preRender.process(we),Tl.render.process(we),we.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,va.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(gk),this.sharedNodes.forEach(bk)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,E.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){E.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Qe(this.snapshot.measuredBox.x)&&!Qe(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();let s=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=Ae()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);let{visualElement:n}=this.options;n&&n.notify("LayoutMeasure",this.layout.layoutBox,s?s.layoutBox:void 0)}updateScroll(s="measure"){let n=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===s&&(n=!1),n&&this.instance){let l=o(this.instance);this.scroll={animationId:this.root.animationId,phase:s,isRoot:l,offset:a(this.instance),wasRoot:this.scroll?this.scroll.isRoot:l}}}resetTransform(){if(!r)return;let s=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,n=this.projectionDelta&&!ix(this.projectionDelta),l=this.getTransformTemplate(),u=l?l(this.latestValues,""):void 0,d=u!==this.prevTransformTemplateValue;s&&this.instance&&(n||xo(this.latestValues)||d)&&(r(this.instance,u),this.shouldResetTransform=!1,this.scheduleRender())}measure(s=!0){let n=this.measurePageBox(),l=this.removeElementScroll(n);return s&&(l=this.removeTransform(l)),Uk(l),{animationId:this.root.animationId,measuredBox:n,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:s}=this.options;if(!s)return Ae();let n=s.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(Ak))){let{scroll:u}=this.root;u&&(da(n.x,u.offset.x),da(n.y,u.offset.y))}return n}removeElementScroll(s){let n=Ae();if(fa(n,s),this.scroll?.wasRoot)return n;for(let l=0;l<this.path.length;l++){let u=this.path[l],{scroll:d,options:c}=u;u!==this.root&&d&&c.layoutScroll&&(d.wasRoot&&fa(n,s),da(n.x,d.offset.x),da(n.y,d.offset.y))}return n}applyTransform(s,n=!1,l){let u=l||Ae();fa(u,s);for(let d=0;d<this.path.length;d++){let c=this.path[d];!n&&c.options.layoutScroll&&c.scroll&&c!==c.root&&(da(u.x,-c.scroll.offset.x),da(u.y,-c.scroll.offset.y)),xo(c.latestValues)&&Gl(u,c.latestValues,c.layout?.layoutBox)}return xo(this.latestValues)&&Gl(u,this.latestValues,this.layout?.layoutBox),u}removeTransform(s){let n=Ae();fa(n,s);for(let l=0;l<this.path.length;l++){let u=this.path[l];if(!xo(u.latestValues))continue;let d;u.instance&&(rc(u.latestValues)&&u.updateSnapshot(),d=Ae(),fa(d,u.measurePageBox())),rx(n,u.latestValues,u.snapshot?.layoutBox,d)}return xo(this.latestValues)&&rx(n,this.latestValues),n}setTargetDelta(s){this.targetDelta=s,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(s){this.options={...this.options,...s,crossfade:s.crossfade!==void 0?s.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==we.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(s=!1){let n=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=n.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=n.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=n.isSharedProjectionDirty);let l=!!this.resumingFrom||this!==n;if(!(s||l&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:d,layoutId:c}=this.options;if(!this.layout||!(d||c))return;this.resolvedRelativeTargetAt=we.timestamp;let f=this.getClosestProjectingParent();f&&this.linkedParentVersion!==f.layoutVersion&&!f.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&f&&f.layout?this.createRelativeTarget(f,this.layout.layoutBox,f.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Ae(),this.targetWithTransforms=Ae()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),ox(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):fa(this.target,this.layout.layoutBox),jg(this.target,this.targetDelta)):fa(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&f&&!!f.resumingFrom==!!this.resumingFrom&&!f.options.layoutScroll&&f.target&&this.animationProgress!==1?this.createRelativeTarget(f,this.target,f.target):this.relativeParent=this.relativeTarget=void 0),li.value&&hi.calculatedTargetDeltas++)}getClosestProjectingParent(){if(!(!this.parent||rc(this.parent.latestValues)||Xg(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(s,n,l){this.relativeParent=s,this.linkedParentVersion=s.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Ae(),this.relativeTargetOrigin=Ae(),Fs(this.relativeTargetOrigin,n,l,this.options.layoutAnchor||void 0),fa(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){let s=this.getLead(),n=!!this.resumingFrom||this!==s,l=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(l=!1),n&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(l=!1),this.resolvedRelativeTargetAt===we.timestamp&&(l=!1),l)return;let{layout:u,layoutId:d}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(u||d))return;fa(this.layoutCorrected,this.layout.layoutBox);let c=this.treeScale.x,f=this.treeScale.y;B1(this.layoutCorrected,this.treeScale,this.path,n),s.layout&&!s.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(s.target=s.layout.layoutBox,s.targetWithTransforms=Ae());let{target:p}=s;if(!p){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Wg(this.prevProjectionDelta.x,this.projectionDelta.x),Wg(this.prevProjectionDelta.y,this.projectionDelta.y)),ci(this.projectionDelta,this.layoutCorrected,p,this.latestValues),(this.treeScale.x!==c||this.treeScale.y!==f||!lx(this.projectionDelta.x,this.prevProjectionDelta.x)||!lx(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",p)),li.value&&hi.calculatedProjections++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(s=!0){if(this.options.visualElement?.scheduleRender(),s){let n=this.getStack();n&&n.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=fr(),this.projectionDelta=fr(),this.projectionDeltaWithTransform=fr()}setAnimationOrigin(s,n=!1,l){let u=this.snapshot,d=u?u.latestValues:{},c={...this.latestValues},f=fr();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!n;let p=Ae(),x=u?u.source:void 0,L=this.layout?this.layout.source:void 0,T=x!==L,m=this.getStack(),h=!m||m.members.length<=1,g=!!(T&&!h&&this.options.crossfade===!0&&!this.path.some(Ik));this.animationProgress=0;let y,v=l?.interpolateProjection(s);this.mixTargetDelta=w=>{let I=w/1e3,S=v?.(I);S?(f.x.translate=S.x,f.x.scale=Q(s.x.scale,1,I),f.x.origin=s.x.origin,f.x.originPoint=s.x.originPoint,f.y.translate=S.y,f.y.scale=Q(s.y.scale,1,I),f.y.origin=s.y.origin,f.y.originPoint=s.y.originPoint):(ub(f.x,s.x,I),ub(f.y,s.y,I)),this.setTargetDelta(f),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Fs(p,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),Ck(this.relativeTarget,this.relativeTargetOrigin,p,I),y&&Y1(this.relativeTarget,y)&&(this.isProjectionDirty=!1),y||(y=Ae()),fa(y,this.relativeTarget)),T&&(this.animationValues=c,tb(c,d,this.latestValues,I,g,h)),S&&S.rotate!==void 0&&(this.animationValues||(this.animationValues=c),this.animationValues.pathRotation=S.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=I},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(s){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(Ve(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=E.update(()=>{mi.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Ke(0)),this.motionValue.jump(0,!1),this.currentAnimation=ob(this.motionValue,[0,1e3],{...s,velocity:0,isSync:!0,onUpdate:n=>{this.mixTargetDelta(n),s.onUpdate&&s.onUpdate(n)},onComplete:()=>{s.onComplete&&s.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let s=this.getStack();s&&s.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(dk),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let s=this.getLead(),{targetWithTransforms:n,target:l,layout:u,latestValues:d}=s;if(!(!n||!l||!u)){if(this!==s&&this.layout&&u&&hb(this.options.animationType,this.layout.layoutBox,u.layoutBox)){l=this.target||Ae();let c=Qe(this.layout.layoutBox.x);l.x.min=s.target.x.min,l.x.max=l.x.min+c;let f=Qe(this.layout.layoutBox.y);l.y.min=s.target.y.min,l.y.max=l.y.min+f}fa(n,l),Gl(n,d),ci(this.projectionDeltaWithTransform,this.layoutCorrected,n,d)}}registerSharedNode(s,n){this.sharedNodes.has(s)||this.sharedNodes.set(s,new dc),this.sharedNodes.get(s).add(n);let u=n.options.initialPromotionConfig;n.promote({transition:u?u.transition:void 0,preserveFollowOpacity:u&&u.shouldPreserveFollowOpacity?u.shouldPreserveFollowOpacity(n):void 0})}isLead(){let s=this.getStack();return s?s.lead===this:!0}getLead(){let{layoutId:s}=this.options;return s?this.getStack()?.lead||this:this}getPrevLead(){let{layoutId:s}=this.options;return s?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:s}=this.options;if(s)return this.root.sharedNodes.get(s)}promote({needsReset:s,transition:n,preserveFollowOpacity:l}={}){let u=this.getStack();u&&u.promote(this,l),s&&(this.projectionDelta=void 0,this.needsReset=!0),n&&this.setOptions({transition:n})}relegate(){let s=this.getStack();return s?s.relegate(this):!1}resetSkewAndRotation(){let{visualElement:s}=this.options;if(!s)return;let n=!1,{latestValues:l}=s;if((l.z||l.rotate||l.rotateX||l.rotateY||l.rotateZ||l.skewX||l.skewY)&&(n=!0),!n)return;let u={};l.z&&dx("z",s,u,this.animationValues);for(let d=0;d<ux.length;d++)dx(`rotate${ux[d]}`,s,u,this.animationValues),dx(`skew${ux[d]}`,s,u,this.animationValues);s.render();for(let d in u)s.setStaticValue(d,u[d]),this.animationValues&&(this.animationValues[d]=u[d]);s.scheduleRender()}applyProjectionStyles(s,n){if(!this.instance||this.isSVG)return;if(!this.isVisible){s.visibility="hidden";return}let l=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,s.visibility="",s.opacity="",s.pointerEvents=pi(n?.pointerEvents)||"",s.transform=l?l(this.latestValues,""):"none";return}let u=this.getLead();if(!this.projectionDelta||!this.layout||!u.target){this.options.layoutId&&(s.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,s.pointerEvents=pi(n?.pointerEvents)||""),this.hasProjected&&!xo(this.latestValues)&&(s.transform=l?l({},""):"none",this.hasProjected=!1);return}s.visibility="";let d=u.animationValues||u.latestValues;this.applyTransformsToTarget();let c=J1(this.projectionDeltaWithTransform,this.treeScale,d);l&&(c=l(d,c)),s.transform=c;let{x:f,y:p}=this.projectionDelta;s.transformOrigin=`${f.origin*100}% ${p.origin*100}% 0`,u.animationValues?s.opacity=u===this?d.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:d.opacityExit:s.opacity=u===this?d.opacity!==void 0?d.opacity:"":d.opacityExit!==void 0?d.opacityExit:0;for(let x in Ql){if(d[x]===void 0)continue;let{correct:L,applyTo:T,isCSSVariable:m}=Ql[x],h=c==="none"?d[x]:L(d[x],u);if(T){let g=T.length;for(let y=0;y<g;y++)s[T[y]]=h}else m?this.options.visualElement.renderState.vars[x]=h:s[x]=h}this.options.layoutId&&(s.pointerEvents=u===this?pi(n?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(s=>s.currentAnimation?.stop()),this.root.nodes.forEach(sb),this.root.sharedNodes.clear()}}}function ck(e){e.updateLayout()}function pk(e){let t=e.resumeFrom?.snapshot||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners("didUpdate")){let{layoutBox:a,measuredBox:o}=e.layout,{animationType:r}=e.options,i=t.source!==e.layout.source;if(r==="size")$t(d=>{let c=i?t.measuredBox[d]:t.layoutBox[d],f=Qe(c);c.min=a[d].min,c.max=c.min+f});else if(r==="x"||r==="y"){let d=r==="x"?"y":"x";lc(i?t.measuredBox[d]:t.layoutBox[d],a[d])}else hb(r,t.layoutBox,a)&&$t(d=>{let c=i?t.measuredBox[d]:t.layoutBox[d],f=Qe(a[d]);c.max=c.min+f,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[d].max=e.relativeTarget[d].min+f)});let s=fr();ci(s,a,t.layoutBox);let n=fr();i?ci(n,e.applyTransform(o,!0),t.measuredBox):ci(n,a,t.layoutBox);let l=!ix(s),u=!1;if(!e.resumeFrom){let d=e.getClosestProjectingParent();if(d&&!d.resumeFrom){let{snapshot:c,layout:f}=d;if(c&&f){let p=e.options.layoutAnchor||void 0,x=Ae();Fs(x,t.layoutBox,c.layoutBox,p);let L=Ae();Fs(L,a,f.layoutBox,p),sx(x,L)||(u=!0),d.options.layoutRoot&&(e.relativeTarget=L,e.relativeTargetOrigin=x,e.relativeParent=d)}}}e.notifyListeners("didUpdate",{layout:a,snapshot:t,delta:n,layoutDelta:s,hasLayoutChanged:l,hasRelativeLayoutChanged:u})}else if(e.isLead()){let{onExitComplete:a}=e.options;a&&a()}e.options.transition=void 0}function mk(e){li.value&&hi.nodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function hk(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function gk(e){e.clearSnapshot()}function sb(e){e.clearMeasurements()}function xk(e){e.isLayoutDirty=!0,e.updateLayout()}function nb(e){e.isLayoutDirty=!1}function yk(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.layout,e.isLayoutDirty=!0)}function Lk(e){let{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function lb(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function Tk(e){e.resolveTargetDelta()}function vk(e){e.calcProjection()}function Sk(e){e.resetSkewAndRotation()}function bk(e){e.removeLeadSnapshot()}function ub(e,t,a){e.translate=Q(t.translate,0,a),e.scale=Q(t.scale,1,a),e.origin=t.origin,e.originPoint=t.originPoint}function db(e,t,a,o){e.min=Q(t.min,a.min,o),e.max=Q(t.max,a.max,o)}function Ck(e,t,a,o){db(e.x,t.x,a.x,o),db(e.y,t.y,a.y,o)}function Ik(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}var wk={duration:.45,ease:[.4,0,.1,1]},fb=e=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),cb=fb("applewebkit/")&&!fb("chrome/")?Math.round:ge;function pb(e){e.min=cb(e.min),e.max=cb(e.max)}function Uk(e){pb(e.x),pb(e.y)}function hb(e,t,a){return e==="position"||e==="preserve-aspect"&&!ax(nx(t),nx(a),.2)}function Ak(e){return e!==e.root&&e.scroll?.wasRoot}var gb=fc({attachResizeListener:(e,t)=>Qa(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0});var cc={current:void 0},Jl=fc({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!cc.current){let e=new gb({});e.mount(window),e.setOptions({layoutScroll:!0}),cc.current=e}return cc.current},resetTransform:(e,t)=>{e.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"});var pc=A(B(),1),yo=A(B(),1);var xb=A(B(),1),jt=(0,xb.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});var Lb=A(B(),1);function yb(e,t){if(typeof e=="function")return e(t);e!=null&&(e.current=t)}function Mk(...e){return t=>{let a=!1,o=e.map(r=>{let i=yb(r,t);return!a&&typeof i=="function"&&(a=!0),i});if(a)return()=>{for(let r=0;r<o.length;r++){let i=o[r];typeof i=="function"?i():yb(e[r],null)}}}}function Tb(...e){return Lb.useCallback(Mk(...e),e)}var fx=class extends pc.Component{getSnapshotBeforeUpdate(t){let a=this.props.childRef.current;if(ho(a)&&t.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let o=a.offsetParent,r=ho(o)&&o.offsetWidth||0,i=ho(o)&&o.offsetHeight||0,s=getComputedStyle(a),n=this.props.sizeRef.current;n.height=parseFloat(s.height),n.width=parseFloat(s.width),n.top=a.offsetTop,n.left=a.offsetLeft,n.right=r-n.width-n.left,n.bottom=i-n.height-n.top,n.direction=s.direction}return null}componentDidUpdate(){}render(){return this.props.children}};function Sb({children:e,isPresent:t,anchorX:a,anchorY:o,root:r,pop:i}){let s=(0,yo.useId)(),n=(0,yo.useRef)(null),l=(0,yo.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:u}=(0,yo.useContext)(jt),d=i!==!1?e.props?.ref??e?.ref:void 0,c=Tb(n,d);return(0,yo.useInsertionEffect)(()=>{let{width:f,height:p,top:x,left:L,right:T,bottom:m,direction:h}=l.current;if(t||i===!1||!n.current||!f||!p)return;let g=h==="rtl",y=a==="left"?g?`right: ${T}`:`left: ${L}`:g?`left: ${L}`:`right: ${T}`,v=o==="bottom"?`bottom: ${m}`:`top: ${x}`;n.current.dataset.motionPopId=s;let w=document.createElement("style");u&&(w.nonce=u);let I=r??document.head;return I.appendChild(w),w.sheet&&w.sheet.insertRule(`
          [data-motion-pop-id="${s}"] {
            position: absolute !important;
            width: ${f}px !important;
            height: ${p}px !important;
            ${y}px !important;
            ${v}px !important;
          }
        `),()=>{n.current?.removeAttribute("data-motion-pop-id"),I.contains(w)&&I.removeChild(w)}},[t]),(0,vb.jsx)(fx,{isPresent:t,childRef:n,sizeRef:l,pop:i,children:i===!1?e:pc.cloneElement(e,{ref:c})})}var Cb=({children:e,initial:t,isPresent:a,onExitComplete:o,custom:r,presenceAffectsLayout:i,mode:s,anchorX:n,anchorY:l,root:u})=>{let d=ht(kk),c=(0,pr.useId)(),f=(0,pr.useRef)(a),p=(0,pr.useRef)(o);Va(()=>{f.current=a,p.current=o});let x=!0,L=(0,pr.useMemo)(()=>(x=!1,{id:c,initial:t,isPresent:a,custom:r,onExitComplete:T=>{d.set(T,!0);for(let m of d.values())if(!m)return;o&&o()},register:T=>(d.set(T,!1),()=>{d.delete(T),!f.current&&!d.size&&p.current?.()})}),[a,d,o]);return i&&x&&(L={...L}),(0,pr.useMemo)(()=>{d.forEach((T,m)=>d.set(m,!1))},[a]),bb.useEffect(()=>{!a&&!d.size&&o&&o()},[a]),e=(0,cx.jsx)(Sb,{pop:s==="popLayout",isPresent:a,anchorX:n,anchorY:l,root:u,children:e}),(0,cx.jsx)(ar.Provider,{value:L,children:e})};function kk(){return new Map}var mr=A(B(),1);function mc(e=!0){let t=(0,mr.useContext)(ar);if(t===null)return[!0,null];let{isPresent:a,onExitComplete:o,register:r}=t,i=(0,mr.useId)();(0,mr.useEffect)(()=>{if(e)return r(i)},[e]);let s=(0,mr.useCallback)(()=>e&&o&&o(i),[i,o,e]);return!a&&o?[!1,s]:[!0]}var hc=A(B(),1),Wl=e=>e.key||"";function px(e){let t=[];return hc.Children.forEach(e,a=>{(0,hc.isValidElement)(a)&&t.push(a)}),t}var Lo=({children:e,custom:t,initial:a=!0,onExitComplete:o,presenceAffectsLayout:r=!0,mode:i="sync",propagate:s=!1,anchorX:n="left",anchorY:l="top",root:u})=>{let[d,c]=mc(s),f=(0,Sa.useMemo)(()=>px(e),[e]),p=s&&!d?[]:f.map(Wl),x=(0,Sa.useRef)(!0),L=(0,Sa.useRef)(f),T=ht(()=>new Map),m=(0,Sa.useRef)(new Set),[h,g]=(0,Sa.useState)(f),[y,v]=(0,Sa.useState)(f);Va(()=>{x.current=!1,L.current=f;for(let S=0;S<y.length;S++){let U=Wl(y[S]);p.includes(U)?(T.delete(U),m.current.delete(U)):T.get(U)!==!0&&T.set(U,!1)}},[y,p.length,p.join("-")]);let w=[];if(f!==h){let S=[...f];for(let U=0;U<y.length;U++){let C=y[U],P=Wl(C);p.includes(P)||(S.splice(U,0,C),w.push(C))}return i==="wait"&&w.length&&(S=w),v(px(S)),g(f),null}let{forceRender:I}=(0,Sa.useContext)(Ss);return(0,Zl.jsx)(Zl.Fragment,{children:y.map(S=>{let U=Wl(S),C=s&&!d?!1:f===y||p.includes(U),P=()=>{if(m.current.has(U))return;if(T.has(U))m.current.add(U),T.set(U,!0);else return;let G=!0;T.forEach(ne=>{ne||(G=!1)}),G&&(I?.(),v(L.current),s&&c?.(),o&&o())};return(0,Zl.jsx)(Cb,{isPresent:C,initial:!x.current||a?void 0:!1,custom:t,presenceAffectsLayout:r,mode:i,root:u,onExitComplete:C?void 0:P,anchorX:n,anchorY:l,children:S},U)})})};var Ib=A(B(),1),gc=(0,Ib.createContext)({strict:!1});var wb={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Ub=!1;function Dk(){if(Ub)return;let e={};for(let t in wb)e[t]={isEnabled:a=>wb[t].some(o=>!!a[o])};Fl(e),Ub=!0}function xc(){return Dk(),Ng()}function Ab(e){let t=xc();for(let a in e)t[a]={...t[a],...e[a]};Fl(t)}var Db=A(J(),1),yc=A(B(),1);var Pk=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function eu(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||Pk.has(e)}var Mb=e=>!eu(e);function mx(e){typeof e=="function"&&(Mb=t=>t.startsWith("on")?!eu(t):e(t))}try{mx(Qx("@emotion/is-prop-valid").default)}catch{}function kb(e,t,a){let o={};for(let r in e)r==="values"&&typeof e.values=="object"||ee(e[r])||(Mb(r)||a===!0&&eu(r)||!t&&!eu(r)||e.draggable&&r.startsWith("onDrag"))&&(o[r]=e[r]);return o}function hx({children:e,isValidProp:t,...a}){t&&mx(t);let o=(0,yc.useContext)(jt);a={...o,...a},a.transition=oi(a.transition,o.transition),a.isStatic=ht(()=>a.isStatic);let r=(0,yc.useMemo)(()=>a,[JSON.stringify(a.transition),a.transformPagePoint,a.reducedMotion,a.skipAnimations]);return(0,Db.jsx)(jt.Provider,{value:r,children:e})}var bc=A(J(),1);var Qs=A(B(),1);var Pb=A(B(),1),hr=(0,Pb.createContext)({});var Lc=A(B(),1);function Rb(e,t){if(cr(e)){let{initial:a,animate:o}=e;return{initial:a===!1||Ga(a)?a:void 0,animate:Ga(o)?o:void 0}}return e.inherit!==!1?t:{}}function Bb(e){let{initial:t,animate:a}=Rb(e,(0,Lc.useContext)(hr));return(0,Lc.useMemo)(()=>({initial:t,animate:a}),[Eb(t),Eb(a)])}function Eb(e){return Array.isArray(e)?e.join(" "):e}var Gs=A(B(),1);var Hb=A(B(),1);var Ns=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function gx(e,t,a){for(let o in t)!ee(t[o])&&!Xl(o,a)&&(e[o]=t[o])}function Rk({transformTemplate:e},t){return(0,Hb.useMemo)(()=>{let a=Ns();return ui(a,t,e),Object.assign({},a.vars,a.style)},[t])}function Ek(e,t){let a=e.style||{},o={};return gx(o,a,e),Object.assign(o,Rk(e,t)),o}function Ob(e,t){let a={},o=Ek(e,t);return e.drag&&e.dragListener!==!1&&(a.draggable=!1,o.userSelect=o.WebkitUserSelect=o.WebkitTouchCallout="none",o.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(a.tabIndex=0),a.style=o,a}var qb=A(B(),1);var Tc=()=>({...Ns(),attrs:{}});function Vb(e,t,a,o){let r=(0,qb.useMemo)(()=>{let i=Tc();return jl(i,t,_l(o),e.transformTemplate,e.style),{...i.attrs,style:{...i.style}}},[t]);if(e.style){let i={};gx(i,e.style,e),r.style={...i,...r.style}}return r}var Fb=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function zs(e){return typeof e!="string"||e.includes("-")?!1:!!(Fb.indexOf(e)>-1||/[A-Z]/u.test(e))}function Nb(e,t,a,{latestValues:o},r,i=!1,s){let l=(s??zs(e)?Vb:Ob)(t,o,r,e),u=kb(t,typeof e=="string",i),d=e!==Gs.Fragment?{...u,...l,ref:a}:{},{children:c}=t,f=(0,Gs.useMemo)(()=>ee(c)?c.get():c,[c]);return(0,Gs.createElement)(e,{...d,children:f})}var xx=A(B(),1);function Bk({scrapeMotionValuesFromProps:e,createRenderState:t},a,o,r){return{latestValues:Hk(a,o,r,e),renderState:t()}}function Hk(e,t,a,o){let r={},i=o(e,{});for(let f in i)r[f]=pi(i[f]);let{initial:s,animate:n}=e,l=cr(e),u=Ol(e);t&&u&&!l&&e.inherit!==!1&&(s===void 0&&(s=t.initial),n===void 0&&(n=t.animate));let d=a?a.initial===!1:!1;d=d||s===!1;let c=d?n:s;if(c&&typeof c!="boolean"&&!go(c)){let f=Array.isArray(c)?c:[c];for(let p=0;p<f.length;p++){let x=ii(e,f[p]);if(x){let{transitionEnd:L,transition:T,...m}=x;for(let h in m){let g=m[h];if(Array.isArray(g)){let y=d?g.length-1:0;g=g[y]}g!==null&&(r[h]=g)}for(let h in L)r[h]=L[h]}}}return r}var vc=e=>(t,a)=>{let o=(0,xx.useContext)(hr),r=(0,xx.useContext)(ar),i=()=>Bk(e,t,o,r);return a?i():ht(i)};var zb=vc({scrapeMotionValuesFromProps:di,createRenderState:Ns});var Gb=vc({scrapeMotionValuesFromProps:Kl,createRenderState:Tc});var Qb=Symbol.for("motionComponentSymbol");var gi=A(B(),1);function Xb(e,t,a){let o=(0,gi.useRef)(a);(0,gi.useInsertionEffect)(()=>{o.current=a});let r=(0,gi.useRef)(null);return(0,gi.useCallback)(i=>{i&&e.onMount?.(i),t&&(i?t.mount(i):t.unmount());let s=o.current;if(typeof s=="function")if(i){let n=s(i);typeof n=="function"&&(r.current=n)}else r.current?(r.current(),r.current=null):s(i);else s&&(s.current=i)},[t])}var Ct=A(B(),1);var $b=A(B(),1),Sc=(0,$b.createContext)({});function gr(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function jb(e,t,a,o,r,i){let{visualElement:s}=(0,Ct.useContext)(hr),n=(0,Ct.useContext)(gc),l=(0,Ct.useContext)(ar),u=(0,Ct.useContext)(jt),d=u.reducedMotion,c=u.skipAnimations,f=(0,Ct.useRef)(null),p=(0,Ct.useRef)(!1);o=o||n.renderer,!f.current&&o&&(f.current=o(e,{visualState:t,parent:s,props:a,presenceContext:l,blockInitialAnimation:l?l.initial===!1:!1,reducedMotionConfig:d,skipAnimations:c,isSVG:i}),p.current&&f.current&&(f.current.manuallyAnimateOnMount=!0));let x=f.current,L=(0,Ct.useContext)(Sc);x&&!x.projection&&r&&(x.type==="html"||x.type==="svg")&&Ok(f.current,a,r,L);let T=(0,Ct.useRef)(!1);(0,Ct.useInsertionEffect)(()=>{x&&T.current&&x.update(a,l)});let m=a[kl],h=(0,Ct.useRef)(!!m&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(m)&&window.MotionHasOptimisedAnimation?.(m));return Va(()=>{p.current=!0,x&&(T.current=!0,window.MotionIsMounted=!0,x.updateFeatures(),x.scheduleRenderMicrotask(),h.current&&x.animationState&&x.animationState.animateChanges())}),(0,Ct.useEffect)(()=>{x&&(!h.current&&x.animationState&&x.animationState.animateChanges(),h.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(m)}),h.current=!1),x.enteringChildren=void 0)}),x}function Ok(e,t,a,o){let{layoutId:r,layout:i,drag:s,dragConstraints:n,layoutScroll:l,layoutRoot:u,layoutAnchor:d,layoutCrossfade:c}=t;e.projection=new a(e.latestValues,t["data-framer-portal-id"]?void 0:_b(e.parent)),e.projection.setOptions({layoutId:r,layout:i,alwaysMeasureLayout:!!s||n&&gr(n),visualElement:e,animationType:typeof i=="string"?i:"both",initialPromotionConfig:o,crossfade:c,layoutScroll:l,layoutRoot:u,layoutAnchor:d})}function _b(e){if(e)return e.options.allowProjection!==!1?e.projection:_b(e.parent)}function Cc(e,{forwardMotionProps:t=!1,type:a}={},o,r){o&&Ab(o);let i=a?a==="svg":zs(e),s=i?Gb:zb;function n(u,d){let c,f={...(0,Qs.useContext)(jt),...u,layoutId:qk(u)},{isStatic:p}=f,x=Bb(u),L=s(u,p);if(!p&&typeof window<"u"){Vk(f,o);let T=Fk(f);c=T.MeasureLayout,x.visualElement=jb(e,L,f,r,T.ProjectionNode,i)}return(0,bc.jsxs)(hr.Provider,{value:x,children:[c&&x.visualElement?(0,bc.jsx)(c,{visualElement:x.visualElement,...f}):null,Nb(e,u,Xb(L,x.visualElement,d),L,p,t,i)]})}n.displayName=`motion.${typeof e=="string"?e:`create(${e.displayName??e.name??""})`}`;let l=(0,Qs.forwardRef)(n);return l[Qb]=e,l}function qk({layoutId:e}){let t=(0,Qs.useContext)(Ss).id;return t&&e!==void 0?t+"-"+e:e}function Vk(e,t){let a=(0,Qs.useContext)(gc).strict}function Fk(e){let t=xc(),{drag:a,layout:o}=t;if(!a&&!o)return{};let r={...a,...o};return{MeasureLayout:a?.isEnabled(e)||o?.isEnabled(e)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}function Kb(e,t){if(typeof Proxy>"u")return Cc;let a=new Map,o=(i,s)=>Cc(i,s,e,t),r=(i,s)=>o(i,s);return new Proxy(r,{get:(i,s)=>s==="create"?o:(a.has(s)||a.set(s,Cc(s,void 0,e,t)),a.get(s))})}var Yb=A(B(),1);var Jb=(e,t)=>t.isSVG??zs(e)?new Yl(t):new $l(t,{allowProjection:e!==Yb.Fragment});var Ic=class extends Ye{constructor(t){super(t),t.animationState||(t.animationState=Jg(t))}updateAnimationControlsSubscription(){let{animate:t}=this.node.getProps();go(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:t}=this.node.getProps(),{animate:a}=this.node.prevProps||{};t!==a&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}};var Nk=0,wc=class extends Ye{constructor(){super(...arguments),this.id=Nk++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;let{isPresent:t,onExitComplete:a}=this.node.presenceContext,{isPresent:o}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===o)return;if(t&&o===!1){if(this.isExitComplete){let{initial:i,custom:s}=this.node.getProps();if(typeof i=="string"||typeof i=="object"&&i!==null&&!Array.isArray(i)){let n=Xt(this.node,i,s);if(n){let{transition:l,transitionEnd:u,...d}=n;for(let c in d)this.node.getValue(c)?.jump(d[c])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}let r=this.node.animationState.setActive("exit",!t);a&&!t&&r.then(()=>{this.isExitComplete=!0,a(this.id)})}mount(){let{register:t,onExitComplete:a}=this.node.presenceContext||{};a&&a(this.id),t&&(this.unmount=t(this.id))}unmount(){}};var Wb={animation:{Feature:Ic},exit:{Feature:wc}};function To(e){return{point:{x:e.pageX,y:e.pageY}}}var Zb=e=>t=>ni(t)&&e(t,To(t));function xr(e,t,a,o){return Qa(e,t,Zb(a),o)}var Uc=({current:e})=>e?e.ownerDocument.defaultView:null;var eC=(e,t)=>Math.abs(e-t);function tC(e,t){let a=eC(e.x,t.x),o=eC(e.y,t.y);return Math.sqrt(a**2+o**2)}var aC=new Set(["auto","scroll"]),Xs=class{constructor(t,a,{transformPagePoint:o,contextWindow:r=window,dragSnapToOrigin:i=!1,distanceThreshold:s=3,element:n}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=x=>{this.handleScroll(x.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Ac(this.lastRawMoveEventInfo,this.transformPagePoint));let x=yx(this.lastMoveEventInfo,this.history),L=this.startEvent!==null,T=tC(x.offset,{x:0,y:0})>=this.distanceThreshold;if(!L&&!T)return;let{point:m}=x,{timestamp:h}=we;this.history.push({...m,timestamp:h});let{onStart:g,onMove:y}=this.handlers;L||(g&&g(this.lastMoveEvent,x),this.startEvent=this.lastMoveEvent),y&&y(this.lastMoveEvent,x)},this.handlePointerMove=(x,L)=>{this.lastMoveEvent=x,this.lastRawMoveEventInfo=L,this.lastMoveEventInfo=Ac(L,this.transformPagePoint),E.update(this.updatePoint,!0)},this.handlePointerUp=(x,L)=>{this.end();let{onEnd:T,onSessionEnd:m,resumeAnimation:h}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&h&&h(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let g=yx(x.type==="pointercancel"?this.lastMoveEventInfo:Ac(L,this.transformPagePoint),this.history);this.startEvent&&T&&T(x,g),m&&m(x,g)},!ni(t))return;this.dragSnapToOrigin=i,this.handlers=a,this.transformPagePoint=o,this.distanceThreshold=s,this.contextWindow=r||window;let l=To(t),u=Ac(l,this.transformPagePoint),{point:d}=u,{timestamp:c}=we;this.history=[{...d,timestamp:c}];let{onSessionStart:f}=a;f&&f(t,yx(u,this.history));let p={passive:!0,capture:!0};this.removeListeners=La(xr(this.contextWindow,"pointermove",this.handlePointerMove,p),xr(this.contextWindow,"pointerup",this.handlePointerUp,p),xr(this.contextWindow,"pointercancel",this.handlePointerUp,p)),n&&this.startScrollTracking(n)}startScrollTracking(t){let a=t.parentElement;for(;a;){let o=getComputedStyle(a);(aC.has(o.overflowX)||aC.has(o.overflowY))&&this.scrollPositions.set(a,{x:a.scrollLeft,y:a.scrollTop}),a=a.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(t){let a=this.scrollPositions.get(t);if(!a)return;let o=t===window,r=o?{x:window.scrollX,y:window.scrollY}:{x:t.scrollLeft,y:t.scrollTop},i={x:r.x-a.x,y:r.y-a.y};i.x===0&&i.y===0||(o?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=i.x,this.lastMoveEventInfo.point.y+=i.y):this.history.length>0&&(this.history[0].x-=i.x,this.history[0].y-=i.y),this.scrollPositions.set(t,r),E.update(this.updatePoint,!0))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Ve(this.updatePoint)}};function Ac(e,t){return t?{point:t(e.point)}:e}function oC(e,t){return{x:e.x-t.x,y:e.y-t.y}}function yx({point:e},t){return{point:e,delta:oC(e,rC(t)),offset:oC(e,zk(t)),velocity:Gk(t,.1)}}function zk(e){return e[0]}function rC(e){return e[e.length-1]}function Gk(e,t){if(e.length<2)return{x:0,y:0};let a=e.length-1,o=null,r=rC(e);for(;a>=0&&(o=e[a],!(r.timestamp-o.timestamp>qe(t)));)a--;if(!o)return{x:0,y:0};o===e[0]&&e.length>2&&r.timestamp-o.timestamp>qe(t)*2&&(o=e[1]);let i=tt(r.timestamp-o.timestamp);if(i===0)return{x:0,y:0};let s={x:(r.x-o.x)/i,y:(r.y-o.y)/i};return s.x===1/0&&(s.x=0),s.y===1/0&&(s.y=0),s}function uC(e,{min:t,max:a},o){return t!==void 0&&e<t?e=o?Q(t,e,o.min):Math.max(e,t):a!==void 0&&e>a&&(e=o?Q(a,e,o.max):Math.min(e,a)),e}function iC(e,t,a){return{min:t!==void 0?e.min+t:void 0,max:a!==void 0?e.max+a-(e.max-e.min):void 0}}function dC(e,{top:t,left:a,bottom:o,right:r}){return{x:iC(e.x,a,r),y:iC(e.y,t,o)}}function sC(e,t){let a=t.min-e.min,o=t.max-e.max;return t.max-t.min<e.max-e.min&&([a,o]=[o,a]),{min:a,max:o}}function fC(e,t){return{x:sC(e.x,t.x),y:sC(e.y,t.y)}}function cC(e,t){let a=.5,o=Qe(e),r=Qe(t);return r>o?a=sa(t.min,t.max-o,e.min):o>r&&(a=sa(e.min,e.max-r,t.min)),Oe(0,1,a)}function pC(e,t){let a={};return t.min!==void 0&&(a.min=t.min-e.min),t.max!==void 0&&(a.max=t.max-e.min),a}var Mc=.35;function mC(e=Mc){return e===!1?e=0:e===!0&&(e=Mc),{x:nC(e,"left","right"),y:nC(e,"top","bottom")}}function nC(e,t,a){return{min:lC(e,t),max:lC(e,a)}}function lC(e,t){return typeof e=="number"?e:e[t]||0}var Qk=new WeakMap,Dc=class{constructor(t){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Ae(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=t}start(t,{snapToCursor:a=!1,distanceThreshold:o}={}){let{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;let i=c=>{a&&this.snapToCursor(To(c).point),this.stopAnimation()},s=(c,f)=>{let{drag:p,dragPropagation:x,onDragStart:L}=this.getProps();if(p&&!x&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Mg(p),!this.openDragLock))return;this.latestPointerEvent=c,this.latestPanInfo=f,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),$t(m=>{let h=this.getAxisMotionValue(m).get()||0;if(gt.test(h)){let{projection:g}=this.visualElement;if(g&&g.layout){let y=g.layout.layoutBox[m];y&&(h=Qe(y)*(parseFloat(h)/100))}}this.originPoint[m]=h}),L&&E.update(()=>L(c,f),!1,!0),Ps(this.visualElement,"transform");let{animationState:T}=this.visualElement;T&&T.setActive("whileDrag",!0)},n=(c,f)=>{this.latestPointerEvent=c,this.latestPanInfo=f;let{dragPropagation:p,dragDirectionLock:x,onDirectionLock:L,onDrag:T}=this.getProps();if(!p&&!this.openDragLock)return;let{offset:m}=f;if(x&&this.currentDirection===null){this.currentDirection=$k(m),this.currentDirection!==null&&L&&L(this.currentDirection);return}this.updateAxis("x",f.point,m),this.updateAxis("y",f.point,m),this.visualElement.render(),T&&E.update(()=>T(c,f),!1,!0)},l=(c,f)=>{this.latestPointerEvent=c,this.latestPanInfo=f,this.stop(c,f),this.latestPointerEvent=null,this.latestPanInfo=null},u=()=>{let{dragSnapToOrigin:c}=this.getProps();(c||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:d}=this.getProps();this.panSession=new Xs(t,{onSessionStart:i,onStart:s,onMove:n,onSessionEnd:l,resumeAnimation:u},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:d,distanceThreshold:o,contextWindow:Uc(this.visualElement),element:this.visualElement.current})}stop(t,a){let o=t||this.latestPointerEvent,r=a||this.latestPanInfo,i=this.isDragging;if(this.cancel(),!i||!r||!o)return;let{velocity:s}=r;this.startAnimation(s);let{onDragEnd:n}=this.getProps();n&&E.postRender(()=>n(o,r))}cancel(){this.isDragging=!1;let{projection:t,animationState:a}=this.visualElement;t&&(t.isAnimationBlocked=!1),this.endPanSession();let{dragPropagation:o}=this.getProps();!o&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),a&&a.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(t,a,o){let{drag:r}=this.getProps();if(!o||!kc(t,r,this.currentDirection))return;let i=this.getAxisMotionValue(t),s=this.originPoint[t]+o[t];this.constraints&&this.constraints[t]&&(s=uC(s,this.constraints[t],this.elastic[t])),i.set(s)}resolveConstraints(){let{dragConstraints:t,dragElastic:a}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,r=this.constraints;t&&gr(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&o?this.constraints=dC(o.layoutBox,t):this.constraints=!1,this.elastic=mC(a),r!==this.constraints&&!gr(t)&&o&&this.constraints&&!this.hasMutatedConstraints&&$t(i=>{this.constraints!==!1&&this.getAxisMotionValue(i)&&(this.constraints[i]=pC(o.layoutBox[i],this.constraints[i]))})}resolveRefConstraints(){let{dragConstraints:t,onMeasureDragConstraints:a}=this.getProps();if(!t||!gr(t))return!1;let o=t.current;dt(o!==null,"If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.","drag-constraints-ref");let{projection:r}=this.visualElement;if(!r||!r.layout)return!1;r.root&&(r.root.scroll=void 0,r.root.updateScroll());let i=_g(o,r.root,this.visualElement.getTransformPagePoint()),s=fC(r.layout.layoutBox,i);if(a){let n=a(zg(s));this.hasMutatedConstraints=!!n,n&&(s=Nl(n))}return s}startAnimation(t){let{drag:a,dragMomentum:o,dragElastic:r,dragTransition:i,dragSnapToOrigin:s,onDragTransitionEnd:n}=this.getProps(),l=this.constraints||{},u=$t(d=>{if(!kc(d,a,this.currentDirection))return;let c=l&&l[d]||{};(s===!0||s===d)&&(c={min:0,max:0});let f=r?200:1e6,p=r?40:1e7,x={type:"inertia",velocity:o?t[d]:0,bounceStiffness:f,bounceDamping:p,timeConstant:750,restDelta:1,restSpeed:10,...i,...c};return this.startAxisValueAnimation(d,x)});return Promise.all(u).then(n)}startAxisValueAnimation(t,a){let o=this.getAxisMotionValue(t);return Ps(this.visualElement,t),o.start(ri(t,o,0,a,this.visualElement,!1))}stopAnimation(){$t(t=>this.getAxisMotionValue(t).stop())}getAxisMotionValue(t){let a=`_drag${t.toUpperCase()}`,r=this.visualElement.getProps()[a];return r||this.visualElement.getValue(t,this.visualElement.latestValues[t]??0)}snapToCursor(t){$t(a=>{let{drag:o}=this.getProps();if(!kc(a,o,this.currentDirection))return;let{projection:r}=this.visualElement,i=this.getAxisMotionValue(a);if(r&&r.layout){let{min:s,max:n}=r.layout.layoutBox[a],l=i.get()||0;i.set(t[a]-Q(s,n,.5)+l)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:t,dragConstraints:a}=this.getProps(),{projection:o}=this.visualElement;if(!gr(a)||!o||!this.constraints)return;this.stopAnimation();let r={x:0,y:0};$t(s=>{let n=this.getAxisMotionValue(s);if(n&&this.constraints!==!1){let l=n.get();r[s]=cC({min:l,max:l},this.constraints[s])}});let{transformTemplate:i}=this.visualElement.getProps();this.visualElement.current.style.transform=i?i({},""):"none",o.root&&o.root.updateScroll(),o.updateLayout(),this.constraints=!1,this.resolveConstraints(),$t(s=>{if(!kc(s,t,null))return;let n=this.getAxisMotionValue(s),{min:l,max:u}=this.constraints[s];n.set(Q(l,u,r[s]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;Qk.set(this.visualElement,this);let t=this.visualElement.current,a=xr(t,"pointerdown",u=>{let{drag:d,dragListener:c=!0}=this.getProps(),f=u.target,p=f!==t&&Rg(f);d&&c&&!p&&this.start(u)}),o,r=()=>{let{dragConstraints:u}=this.getProps();gr(u)&&u.current&&(this.constraints=this.resolveRefConstraints(),o||(o=Xk(t,u.current,()=>this.scalePositionWithinConstraints())))},{projection:i}=this.visualElement,s=i.addEventListener("measure",r);i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),E.read(r);let n=Qa(window,"resize",()=>this.scalePositionWithinConstraints()),l=i.addEventListener("didUpdate",(({delta:u,hasLayoutChanged:d})=>{this.isDragging&&d&&($t(c=>{let f=this.getAxisMotionValue(c);f&&(this.originPoint[c]+=u[c].translate,f.set(f.get()+u[c].translate))}),this.visualElement.render())}));return()=>{n(),a(),s(),l&&l(),o&&o()}}getProps(){let t=this.visualElement.getProps(),{drag:a=!1,dragDirectionLock:o=!1,dragPropagation:r=!1,dragConstraints:i=!1,dragElastic:s=Mc,dragMomentum:n=!0}=t;return{...t,drag:a,dragDirectionLock:o,dragPropagation:r,dragConstraints:i,dragElastic:s,dragMomentum:n}}};function hC(e){let t=!0;return()=>{if(t){t=!1;return}e()}}function Xk(e,t,a){let o=Os(e,hC(a)),r=Os(t,hC(a));return()=>{o(),r()}}function kc(e,t,a){return(t===!0||t===e)&&(a===null||a===e)}function $k(e,t=10){let a=null;return Math.abs(e.y)>t?a="y":Math.abs(e.x)>t&&(a="x"),a}var Pc=class extends Ye{constructor(t){super(t),this.removeGroupControls=ge,this.removeListeners=ge,this.controls=new Dc(t)}mount(){let{dragControls:t}=this.node.getProps();t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||ge}update(){let{dragControls:t}=this.node.getProps(),{dragControls:a}=this.node.prevProps||{};t!==a&&(this.removeGroupControls(),t&&(this.removeGroupControls=t.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}};var Lx=e=>(t,a)=>{e&&E.update(()=>e(t,a),!1,!0)},Rc=class extends Ye{constructor(){super(...arguments),this.removePointerDownListener=ge}onPointerDown(t){this.session=new Xs(t,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Uc(this.node)})}createPanHandlers(){let{onPanSessionStart:t,onPanStart:a,onPan:o,onPanEnd:r}=this.node.getProps();return{onSessionStart:Lx(t),onStart:Lx(a),onMove:Lx(o),onEnd:(i,s)=>{delete this.session,r&&E.postRender(()=>r(i,s))}}}mount(){this.removePointerDownListener=xr(this.node.current,"pointerdown",t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}};var gC=A(J(),1);var tu=A(B(),1);var Tx=!1,vx=class extends tu.Component{componentDidMount(){let{visualElement:t,layoutGroup:a,switchLayoutGroup:o,layoutId:r}=this.props,{projection:i}=t;i&&(a.group&&a.group.add(i),o&&o.register&&r&&o.register(i),Tx&&i.root.didUpdate(),i.addEventListener("animationComplete",()=>{this.safeToRemove()}),i.setOptions({...i.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),mi.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){let{layoutDependency:a,visualElement:o,drag:r,isPresent:i}=this.props,{projection:s}=o;return s&&(s.isPresent=i,t.layoutDependency!==a&&s.setOptions({...s.options,layoutDependency:a}),Tx=!0,r||t.layoutDependency!==a||a===void 0||t.isPresent!==i?s.willUpdate():this.safeToRemove(),t.isPresent!==i&&(i?s.promote():s.relegate()||E.postRender(()=>{let n=s.getStack();(!n||!n.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){let{visualElement:t,layoutAnchor:a}=this.props,{projection:o}=t;o&&(o.options.layoutAnchor=a,o.root.didUpdate(),va.postRender(()=>{!o.currentAnimation&&o.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:t,layoutGroup:a,switchLayoutGroup:o}=this.props,{projection:r}=t;Tx=!0,r&&(r.scheduleCheckAfterUnmount(),a&&a.group&&a.group.remove(r),o&&o.deregister&&o.deregister(r))}safeToRemove(){let{safeToRemove:t}=this.props;t&&t()}render(){return null}};function Ec(e){let[t,a]=mc(),o=(0,tu.useContext)(Ss);return(0,gC.jsx)(vx,{...e,layoutGroup:o,switchLayoutGroup:(0,tu.useContext)(Sc),isPresent:t,safeToRemove:a})}var xC={pan:{Feature:Rc},drag:{Feature:Pc,ProjectionNode:Jl,MeasureLayout:Ec}};function yC(e,t,a){let{props:o}=e;e.animationState&&o.whileHover&&e.animationState.setActive("whileHover",a==="Start");let r="onHover"+a,i=o[r];i&&E.postRender(()=>i(t,To(t)))}var Bc=class extends Ye{mount(){let{current:t}=this.node;t&&(this.unmount=kg(t,(a,o)=>(yC(this.node,o,"Start"),r=>yC(this.node,r,"End"))))}unmount(){}};var Hc=class extends Ye{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=La(Qa(this.node.current,"focus",()=>this.onFocus()),Qa(this.node.current,"blur",()=>this.onBlur()))}unmount(){}};function LC(e,t,a){let{props:o}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&o.whileTap&&e.animationState.setActive("whileTap",a==="Start");let r="onTap"+(a==="End"?"":a),i=o[r];i&&E.postRender(()=>i(t,To(t)))}var Oc=class extends Ye{mount(){let{current:t}=this.node;if(!t)return;let{globalTapTarget:a,propagate:o}=this.node.props;this.unmount=Bg(t,(r,i)=>(LC(this.node,i,"Start"),(s,{success:n})=>LC(this.node,s,n?"End":"Cancel")),{useGlobalTarget:a,stopPropagation:o?.tap===!1})}unmount(){}};var bx=new WeakMap,Sx=new WeakMap,jk=e=>{let t=bx.get(e.target);t&&t(e)},_k=e=>{e.forEach(jk)};function Kk({root:e,...t}){let a=e||document;Sx.has(a)||Sx.set(a,{});let o=Sx.get(a),r=JSON.stringify(t);return o[r]||(o[r]=new IntersectionObserver(_k,{root:e,...t})),o[r]}function TC(e,t,a){let o=Kk(t);return bx.set(e,a),o.observe(e),()=>{bx.delete(e),o.unobserve(e)}}var Yk={some:0,all:1},qc=class extends Ye{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();let{viewport:t={}}=this.node.getProps(),{root:a,margin:o,amount:r="some",once:i}=t,s={root:a?a.current:void 0,rootMargin:o,threshold:typeof r=="number"?r:Yk[r]},n=l=>{let{isIntersecting:u}=l;if(this.isInView===u||(this.isInView=u,i&&!u&&this.hasEnteredView))return;u&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",u);let{onViewportEnter:d,onViewportLeave:c}=this.node.getProps(),f=u?d:c;f&&f(l)};this.stopObserver=TC(this.node.current,s,n)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;let{props:t,prevProps:a}=this.node;["amount","margin","root"].some(Jk(t,a))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}};function Jk({viewport:e={}},{viewport:t={}}={}){return a=>e[a]!==t[a]}var vC={inView:{Feature:qc},tap:{Feature:Oc},focus:{Feature:Hc},hover:{Feature:Bc}};var SC={layout:{ProjectionNode:Jl,MeasureLayout:Ec}};var bC={...Wb,...vC,...xC,...SC};var re=Kb(bC,Jb);var yi=A(B(),1);function $s(e){return typeof window>"u"?!1:e?Ul():ei()}var Wk=50,CC=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),wC=()=>({time:0,x:CC(),y:CC()}),Zk={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function IC(e,t,a,o){let r=a[t],{length:i,position:s}=Zk[t],n=r.current,l=a.time;r.current=Math.abs(e[`scroll${s}`]),r.scrollLength=e[`scroll${i}`]-e[`client${i}`],r.offset.length=0,r.offset[0]=0,r.offset[1]=r.scrollLength,r.progress=sa(0,r.scrollLength,r.current);let u=o-l;r.velocity=u>Wk?0:Kr(r.current-n,u)}function UC(e,t,a){IC(e,"x",t,a),IC(e,"y",t,a),t.time=a}function AC(e,t){let a={x:0,y:0},o=e;for(;o&&o!==t;)if(ho(o))a.x+=o.offsetLeft,a.y+=o.offsetTop,o=o.offsetParent;else if(o.tagName==="svg"){let r=o.getBoundingClientRect();o=o.parentElement;let i=o.getBoundingClientRect();a.x+=r.left-i.left,a.y+=r.top-i.top}else if(o instanceof SVGGraphicsElement){let{x:r,y:i}=o.getBBox();a.x+=r,a.y+=i;let s=null,n=o.parentNode;for(;!s;)n.tagName==="svg"&&(s=n),n=o.parentNode;o=s}else break;return a}var Vc={start:0,center:.5,end:1};function Cx(e,t,a=0){let o=0;if(e in Vc&&(e=Vc[e]),typeof e=="string"){let r=parseFloat(e);e.endsWith("px")?o=r:e.endsWith("%")?e=r/100:e.endsWith("vw")?o=r/100*document.documentElement.clientWidth:e.endsWith("vh")?o=r/100*document.documentElement.clientHeight:e=r}return typeof e=="number"&&(o=t*e),a+o}var eD=[0,0];function MC(e,t,a,o){let r=Array.isArray(e)?e:eD,i=0,s=0;return typeof e=="number"?r=[e,e]:typeof e=="string"&&(e=e.trim(),e.includes(" ")?r=e.split(" "):r=[e,Vc[e]?e:"0"]),i=Cx(r[0],a,o),s=Cx(r[1],t),i-s}var xi={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]};var tD={x:0,y:0};function aD(e){return"getBBox"in e&&e.tagName!=="svg"?e.getBBox():{width:e.clientWidth,height:e.clientHeight}}function kC(e,t,a){let{offset:o=xi.All}=a,{target:r=e,axis:i="y"}=a,s=i==="y"?"height":"width",n=r!==e?AC(r,e):tD,l=r===e?{width:e.scrollWidth,height:e.scrollHeight}:aD(r),u={width:e.clientWidth,height:e.clientHeight};t[i].offset.length=0;let d=!t[i].interpolate,c=o.length;for(let f=0;f<c;f++){let p=MC(o[f],u[s],l[s],n[i]);!d&&p!==t[i].interpolatorOffsets[f]&&(d=!0),t[i].offset[f]=p}d&&(t[i].interpolate=Yr(t[i].offset,Il(o),{clamp:!1}),t[i].interpolatorOffsets=[...t[i].offset]),t[i].progress=Oe(0,1,t[i].interpolate(t[i].current))}function oD(e,t=e,a){if(a.x.targetOffset=0,a.y.targetOffset=0,t!==e){let o=t;for(;o&&o!==e;)a.x.targetOffset+=o.offsetLeft,a.y.targetOffset+=o.offsetTop,o=o.offsetParent}a.x.targetLength=t===e?t.scrollWidth:t.clientWidth,a.y.targetLength=t===e?t.scrollHeight:t.clientHeight,a.x.containerLength=e.clientWidth,a.y.containerLength=e.clientHeight}function DC(e,t,a,o={}){return{measure:r=>{oD(e,o.target,a),UC(e,a,r),(o.offset||o.target)&&kC(e,a,o)},notify:()=>t(a)}}var js=new WeakMap,PC=new WeakMap,Ix=new WeakMap,RC=new WeakMap,Fc=new WeakMap,EC=e=>e===document.scrollingElement?window:e;function Nc(e,{container:t=document.scrollingElement,trackContentSize:a=!1,...o}={}){if(!t)return ge;let r=Ix.get(t);r||(r=new Set,Ix.set(t,r));let i=wC(),s=DC(t,e,i,o);if(r.add(s),!js.has(t)){let l=()=>{for(let f of r)f.measure(we.timestamp);E.preUpdate(u)},u=()=>{for(let f of r)f.notify()},d=()=>E.read(l);js.set(t,d);let c=EC(t);window.addEventListener("resize",d),t!==document.documentElement&&PC.set(t,Os(t,d)),c.addEventListener("scroll",d),d()}if(a&&!Fc.has(t)){let l=js.get(t),u={width:t.scrollWidth,height:t.scrollHeight};RC.set(t,u);let d=()=>{let f=t.scrollWidth,p=t.scrollHeight;(u.width!==f||u.height!==p)&&(l(),u.width=f,u.height=p)},c=E.read(d,!0);Fc.set(t,c)}let n=js.get(t);return E.read(n,!1,!0),()=>{Ve(n);let l=Ix.get(t);if(!l||(l.delete(s),l.size))return;let u=js.get(t);js.delete(t),u&&(EC(t).removeEventListener("scroll",u),PC.get(t)?.(),window.removeEventListener("resize",u));let d=Fc.get(t);d&&(Ve(d),Fc.delete(t)),RC.delete(t)}}var rD=[[xi.Enter,"entry"],[xi.Exit,"exit"],[xi.Any,"cover"],[xi.All,"contain"]],BC={start:0,end:1};function iD(e){let t=e.trim().split(/\s+/);if(t.length!==2)return;let a=BC[t[0]],o=BC[t[1]];if(!(a===void 0||o===void 0))return[a,o]}function sD(e){if(e.length!==2)return;let t=[];for(let a of e)if(Array.isArray(a))t.push(a);else if(typeof a=="string"){let o=iD(a);if(!o)return;t.push(o)}else return;return t}function nD(e,t){let a=sD(e);if(!a)return!1;for(let o=0;o<2;o++){let r=a[o],i=t[o];if(r[0]!==i[0]||r[1]!==i[1])return!1}return!0}function _s(e){if(!e)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(let[t,a]of rD)if(nD(e,t))return{rangeStart:`${a} 0%`,rangeEnd:`${a} 100%`}}var HC=new Map;function OC(e){let t={value:0},a=Nc(o=>{t.value=o[e.axis].progress*100},e);return{currentTime:t,cancel:a}}function zc({source:e,container:t,...a}){let{axis:o}=a;e&&(t=e);let r=HC.get(t);r||(r=new Map,HC.set(t,r));let i=a.target??"self",s=r.get(i);s||(s={},r.set(i,s));let n=o+(a.offset??[]).join(",");return s[n]||(a.target&&$s(a.target)?_s(a.offset)?s[n]=new ViewTimeline({subject:a.target,axis:o}):s[n]=OC({container:t,...a}):$s()?s[n]=new ScrollTimeline({source:t,axis:o}):s[n]=OC({container:t,...a})),s[n]}function qC(e,t){let a=zc(t),o=t.target?_s(t.offset):void 0,r=t.target?$s(t.target)&&!!o:$s();return e.attachTimeline({timeline:r?a:void 0,...o&&r&&{rangeStart:o.rangeStart,rangeEnd:o.rangeEnd},observe:i=>(i.pause(),Bl(s=>{i.time=i.iterationDuration*s},a))})}function VC(e){return e&&(e.target||e.offset)}function lD(e){return e.length===2}function FC(e,t){return lD(e)||VC(t)?Nc(a=>{e(a[t.axis].progress,a)},t):Bl(e,zc(t))}function wx(e,{axis:t="y",container:a=document.scrollingElement,...o}={}){if(!a)return ge;let r={axis:t,container:a,...o};return typeof e=="function"?FC(e,r):qC(e,r)}var uD=()=>({scrollX:Ke(0),scrollY:Ke(0),scrollXProgress:Ke(0),scrollYProgress:Ke(0)}),Ks=e=>e?!e.current:!1;function NC(e,t,a,o){return{factory:r=>{let i,s=()=>{if(Ks(a)||Ks(o)){va.read(s);return}i=wx(r,{...t,axis:e,container:a?.current||void 0,target:o?.current||void 0})};return va.read(s),()=>{Kf(s),i?.()}},times:[0,1],keyframes:[0,1],ease:r=>r,duration:1}}function dD(e,t){return typeof window>"u"?!1:e?Ul()&&!!_s(t):ei()}function au({container:e,target:t,...a}={}){let o=ht(uD);dD(t,a.offset)&&(o.scrollXProgress.accelerate=NC("x",a,e,t),o.scrollYProgress.accelerate=NC("y",a,e,t));let r=(0,yi.useRef)(null),i=(0,yi.useRef)(!1),s=(0,yi.useCallback)(()=>(r.current=wx((n,{x:l,y:u})=>{o.scrollX.set(l.current),o.scrollXProgress.set(l.progress),o.scrollY.set(u.current),o.scrollYProgress.set(u.progress)},{...a,container:e?.current||void 0,target:t?.current||void 0}),()=>{r.current?.()}),[e,t,JSON.stringify(a.offset)]);return Va(()=>{if(i.current=!1,Ks(e)||Ks(t)){i.current=!0;return}else return s()},[s]),(0,yi.useEffect)(()=>{if(!i.current)return;let n,l=()=>{let u=Ks(e),d=Ks(t);dt(!u,"Container ref is defined but not hydrated","use-scroll-ref"),dt(!d,"Target ref is defined but not hydrated","use-scroll-ref"),!u&&!d&&(n=s())};return va.read(l),()=>{Kf(l),n?.()}},[s]),o}var Ys=A(B(),1);function yr(e){let t=ht(()=>Ke(e)),{isStatic:a}=(0,Ys.useContext)(jt);if(a){let[,o]=(0,Ys.useState)(e);(0,Ys.useEffect)(()=>t.on("change",o),[])}return t}function Gc(e,t){let a=yr(t()),o=()=>a.set(t());return o(),Va(()=>{let r=()=>E.preRender(o,!1,!0),i=e.map(s=>s.on("change",r));return()=>{i.forEach(s=>s()),Ve(o)}}),a}var Qc=A(B(),1);function zC(e){ai.current=[],e();let t=Gc(ai.current,e);return ai.current=void 0,t}function Li(e,t,a,o){if(typeof e=="function")return zC(e);if(a!==void 0&&!Array.isArray(a)&&typeof t!="function")return fD(e,t,a,o);let s=typeof t=="function"?t:Hg(t,a,o),n=Array.isArray(e)?GC(e,s):GC([e],([u])=>s(u)),l=Array.isArray(e)?void 0:e.accelerate;return l&&!l.isTransformed&&typeof t!="function"&&Array.isArray(a)&&o?.clamp!==!1&&(n.accelerate={...l,times:t,keyframes:a,isTransformed:!0,...o?.ease?{ease:o.ease}:{}}),n}function GC(e,t){let a=ht(()=>[]);return Gc(e,()=>{a.length=0;let o=e.length;for(let r=0;r<o;r++)a[r]=e[r].get();return t(a)})}function fD(e,t,a,o){let r=ht(()=>Object.keys(a)),i=ht(()=>({}));for(let s of r)i[s]=Li(e,t,a[s],o);return i}function QC(e,t={}){let{isStatic:a}=(0,Qc.useContext)(jt),o=()=>ee(e)?e.get():e;if(a)return Li(o);let r=yr(o());return(0,Qc.useInsertionEffect)(()=>qg(r,e,t),[r,JSON.stringify(t)]),r}function Js(e,t={}){return QC(e,{type:"spring",...t})}var XC="assets/portrait-URYDG6QH.webp";var $C="assets/intro-MMQ32AHH.mp3";var Pe={referenceWebsite:"https://touquirakhtar.com/",websiteUrl:"https://deepaklaxmanchavan.com/",identity:{fullName:"Deepak Laxman Chavan",firstName:"Deepak",lastName:"Chavan",displayName:"Deepak Chavan",wordmark:"DEEPAK",profession:"Business & Data Analyst",roleLine2:"Power BI, SQL and Python",location:"Cardiff, UK",availability:"Open to analyst roles",workRights:"Eligible to work in the UK",greeting:"hello, I'm",headline:"Data in. Decisions out.",intro:"I turn messy business data into Power BI dashboards and clear recommendations, then check every number in SQL and Python. MSc Business Analytics with Distinction from Cardiff University.",portrait:XC,portraitAlt:"Deepak Laxman Chavan in a navy suit and white shirt",introVoice:$C,resume:""},contact:{email:"deepaklaxmanchavan87@gmail.com",phone:"",whatsapp:"",linkedin:"https://www.linkedin.com/in/deepak-chavan87",github:"https://github.com/deepaklc87"},metrics:[{value:"82%",label:"MSc average"},{value:"541,909",label:"Rows analysed"},{value:"250+",label:"Banking clients managed"}],skills:["Power BI","DAX","Power Query","SQL","Python","pandas","Excel","VBA","SAP ERP","KPI reporting","Requirements","Stakeholders"],appearance:{background:"#090909",text:"#f2efeb",accent:"#e32b3c",muted:"#a09c9a"},motionStorageKey:"deepakchavan-portfolio-motion",preferences:{showEducation:!0,showExperience:!0,showContactForm:!0,showDownloadResume:!1,showProjectArchive:!0}};var _t=A(B(),1),jC=A(J(),1),ou=(0,_t.createContext)({on:!0,toggle:()=>{}}),at=()=>(0,_t.useContext)(ou).on,It=[.22,1,.36,1];function Xc(){let e=(0,_t.useRef)(null),[t,a]=(0,_t.useState)({w:0,h:0});return(0,_t.useEffect)(()=>{if(!e.current)return;let o=new ResizeObserver(([r])=>a({w:r.contentRect.width,h:r.contentRect.height}));return o.observe(e.current),()=>o.disconnect()},[]),[e,t]}var Ws=e=>Math.round(e).toLocaleString("en-GB");function Zs({value:e}){let t=at(),a=(0,_t.useRef)(null),[o,r]=(0,_t.useState)(()=>t?e.replace(/\d/g,(i,s)=>s===e.search(/\d/)?"0":"").replace(/[,.]/g,""):e);return(0,_t.useEffect)(()=>{let i=e.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);if(!t||!i||!a.current){r(e);return}let[,s,n,l]=i,u=(n.split(".")[1]||"").length,d=n.includes(","),c=parseFloat(n.replace(/,/g,"")),f=0,p=!1,x=new IntersectionObserver(([L])=>{if(!L.isIntersecting||p)return;p=!0,x.disconnect();let T=performance.now(),m=h=>{let g=Math.min(1,(h-T)/1400),y=c*(1-Math.pow(1-g,3)),v=u?y.toFixed(u):String(Math.round(y));d&&(v=Number(v).toLocaleString("en-GB",{minimumFractionDigits:u,maximumFractionDigits:u})),r(g<1?s+v+l:e),g<1&&(f=requestAnimationFrame(m))};f=requestAnimationFrame(m)},{threshold:.3});return x.observe(a.current),()=>{x.disconnect(),cancelAnimationFrame(f)}},[e,t]),(0,jC.jsx)("span",{ref:a,children:o})}var Sr=A(B(),1);var $c=A(B(),1);var _C=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function KC(e,t,a=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:_C(e),size:24,node:t,...a.length>0?{aliases:a}:{}}}var YC=e=>{let t="",a=!1;for(let o of e){if(o==="-"||o==="_"||o<=" "){a=t.length>0;continue}t.length===0?t+=o.toLowerCase():t+=a?o.toUpperCase():o,a=!1}return t};var JC=e=>{let t=YC(e);return t.charAt(0).toUpperCase()+t.slice(1)};var iu=A(B(),1);var ru=(...e)=>{let t=new Set;for(let a of e)if(typeof a=="string")for(let o of a.split(/\s+/))o&&t.add(o);return[...t].join(" ")};var Ti={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Ux(e){return e!=null}function WC(e,t={}){let a=t.attributeNames??{},o=f=>a[f]??f,r=e.size??e.width??Ti.width,i=e.size??e.height??Ti.height,s=e.aliases?.filter(f=>typeof f=="string"&&f.trim()!=="").map(f=>`lucide-${f}`)??[],n=[...e.name?[`lucide-${e.name}`]:[],...s],l=t.className?.split(" ").filter(Boolean)??[],u=t.includeDefaultClasses===!1?ru(...l):ru("lucide",...n,...l),d=t.strokeWidth??Ti["stroke-width"];if(t.absoluteStrokeWidth){let f=Number(d)*Number(e.size??e.width??Ti.width)/Number(t.size??t.width??Ti.width);Number.isFinite(f)&&(d=f)}return["svg",{...Object.entries(Ti).reduce((f,[p,x])=>(f[o(p)]=x,f),{}),..."color"in t&&t.color&&{[o("stroke")]:t.color},..."size"in t&&Ux(t.size)&&{[o("width")]:t.size,[o("height")]:t.size},..."width"in t&&Ux(t.width)&&{[o("width")]:t.width},..."height"in t&&Ux(t.height)&&{[o("height")]:t.height},[o("stroke-width")]:d,...u&&{[o("class")]:u},[o("viewBox")]:`0 0 ${r} ${i}`,...t.hasA11yProp===!1?{[o("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},e.node.map(f=>{let[p,x,L]=f,T=t.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...x}:x;return L?[p,T,L]:[p,T]})]}function ZC(e,t={}){return WC(e,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var eI=e=>{if(e==null||typeof e!="object")return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&e[t]!=null)return!0;return!1};var en=A(B(),1),mD=(0,en.createContext)({});var tI=()=>(0,en.useContext)(mD);var aI=(0,iu.forwardRef)(({color:e,size:t,width:a,height:o,strokeWidth:r,absoluteStrokeWidth:i,nonScalingStroke:s,className:n="",children:l,iconNode:u=[],icon:d={node:u,aliases:[],size:24},...c},f)=>{let{size:p=24,strokeWidth:x=2,absoluteStrokeWidth:L=!1,nonScalingStroke:T=!1,color:m="currentColor",className:h=""}=tI()??{},g=eI(c),[y,v,w=[]]=ZC(d,{color:e??m,width:a??t??p,height:o??t??p,strokeWidth:r??x,absoluteStrokeWidth:i??L,nonScalingStroke:s??T,className:ru(h,n),hasA11yProp:g,attributes:c});return(0,iu.createElement)(y,{ref:f,...v},[...w.map(([I,S])=>(0,iu.createElement)(I,S)),...Array.isArray(l)?l:[l]])});function X(e,t=[],a=[]){let o=typeof e=="string"?KC(e,t,a):e,r=(0,$c.forwardRef)(({className:i,...s},n)=>(0,$c.createElement)(aI,{ref:n,icon:o,className:i,...s}));return o.name&&(r.displayName=JC(o.name)),r}var oI={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};oI.node;var Lr=X(oI);var rI={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};rI.node;var Xa=X(rI);var iI={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};iI.node;var su=X(iI);var sI={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};sI.node;var vi=X(sI);var nI={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};nI.node;var nu=X(nI);var lI={name:"code",size:24,node:[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]]};lI.node;var lu=X(lI);var uI={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};uI.node;var uu=X(uI);var dI={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};dI.node;var du=X(dI);var fI={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};fI.node;var fu=X(fI);var cI={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};cI.node;var cu=X(cI);var pI={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};pI.node;var pu=X(pI);var mI={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};mI.node;var mu=X(mI);var hI={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};hI.node;var vo=X(hI);var gI={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};gI.node;var hu=X(gI);var xI={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};xI.node;var gu=X(xI);var yI={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};yI.node;var Tr=X(yI);var LI={name:"square",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]};LI.node;var xu=X(LI);var TI={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};TI.node;var yu=X(TI);var vI={name:"wand-sparkles",size:24,node:[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],aliases:["wand-2"]};vI.node;var vr=X(vI);var SI={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};SI.node;var So=X(SI);var II=A(B(),1);var bI=`/*
 * Swarmline: watch a swarm build any website, live, in your browser.
 *
 * One click and the page becomes a blank canvas in its own colours. A swarm of
 * pointers then builds it back in reading order, like designers in a design tool:
 * click and drag each box out (which then fills in for real), click and type every
 * line of text letter by letter, and drag out image frames the picture scans into. Everything that appears is the real
 * page, in place, so fonts, video, animations and links are exactly the site's.
 * When the last screen is built the page is fully live again.
 *
 * Injected by background.js; injecting again while it runs exits.
 */
(() => {
  "use strict";

  const KEY = "__swarmline";
  if (window[KEY]) {
    window[KEY].toggle();
    return;
  }

  // ----------------------------------------------------------------- constants

  const SHOWN = "data-swarmline-v"; // elements the swarm has put back on the page
  const ACTIVE = "data-swarmline"; // on <html> while the page is being built
  const GHOST = "data-swarmline-ghost"; // the look-alike carried during a duplicate (never scanned)
  const SANS = 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const MAX_UNITS = 3000;
  const CHAR_BUDGET = 9000; // exact letter positions per scan; past that they're estimated
  // toolbar placement for this tab only: kept in memory, never stored
  const prefs = { hudHidden: false, hudPos: null };
  const MEASURE = "#F43F5E"; // spacing measurements while a copy is dragged
  const INK = "#2F6BFF"; // the one colour every drawing mark uses: a design tool's selection blue
  const rand = (a, b) => a + Math.random() * (b - a);
  const CURSOR_COLORS = ["#FF5A6E", "#3D9BFF", "#FFB020", "#19D3A2", "#A46BFF", "#FF7AC8", "#2FE0F0", "#FF8A3D", "#6C7CFF", "#4CD964", "#FF4F9A", "#00C2A8"];
  const CREW = ["Aria", "Blake", "Cleo", "Dash", "Ezra", "Faye", "Gale", "Hugo", "Iris", "Jade", "Kai", "Luna", "Milo", "Nia", "Otto", "Pia", "Quinn", "Remy", "Sage", "Theo", "Uma", "Vale", "Wren", "Xavi", "Yara", "Zane", "Arlo", "Bea", "Cyrus", "Dara", "Eden", "Finn"];
  const PALETTE = ["#FF5A6E", "#FFB020", "#19D3A2", "#3D9BFF", "#A46BFF", "#FF7AC8", "#2FE0F0", "#FF8A3D"];

  const SKIP = new Set([
    "script", "style", "noscript", "template", "head", "meta", "link", "title", "base", "br", "wbr",
    "option", "optgroup", "datalist", "source", "track", "param", "area", "map", "swarmline-layer",
  ]);
  const MEDIA = new Set(["img", "svg", "video", "canvas", "picture", "iframe", "embed", "object"]);
  const LIVE_MEDIA = new Set(["video", "canvas", "iframe", "embed", "object"]); // shown without animation (see Stage.live)
  // class or attribute names that scroll-animation libraries put on what they reveal
  const REVEAL = /\\b(wow|aos|data-aos|reveal|fade|animate|animated|sal|data-sal|scroll|data-scroll|motion|appear|inview|in-view|lazy|sr-)/i;
  const CONTROL = new Set(["input", "textarea", "select"]);

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const inkOn = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    return l > 0.62 ? "#14151C" : "#FFFFFF";
  };
  // is \`el\`, or something it sits inside, in the set?
  const within = (el, set) => {
    if (!set || !set.size) return false;
    for (let e = el; e && e !== document.body; e = e.parentElement) if (set.has(e)) return true;
    return false;
  };
  const TAU = Math.PI * 2;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeSine = (t) => (1 - Math.cos(Math.PI * t)) / 2;

  const reduced = () => {
    try {
      return matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (_) {
      return false;
    }
  };
  const rgba = (hex, a) => {
    const n = parseInt(hex.slice(1), 16);
    return \`rgba(\${(n >> 16) & 255},\${(n >> 8) & 255},\${n & 255},\${a})\`;
  };

  function parseColor(c) {
    const m = c && c.match(/rgba?\\(([^)]+)\\)/);
    if (!m) return null;
    const p = m[1].split(/[\\s,/]+/).filter(Boolean).map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p.length >= 4 ? p[3] : 1 };
  }
  const alphaOf = (c) => {
    if (!c || c === "transparent") return 0;
    const p = parseColor(c);
    return p ? p.a : 1;
  };
  const luminance = (c) => {
    const p = parseColor(c);
    return p ? (0.2126 * p.r + 0.7152 * p.g + 0.0722 * p.b) / 255 : 1;
  };

  // ---------------------------------------------------------------- environment

  // Most pages scroll the window; app shells scroll one big inner element.
  function findScroller() {
    const se = document.scrollingElement || document.documentElement;
    if (se.scrollHeight > innerHeight + 4) return null;
    let best = null;
    let area = 0;
    const all = document.body ? document.body.getElementsByTagName("*") : [];
    for (let i = 0; i < all.length && i < 20000; i++) {
      const el = all[i];
      if (el.scrollHeight <= el.clientHeight + 40 || el.clientHeight < innerHeight * 0.4) continue;
      if (!/(auto|scroll|overlay)/.test(getComputedStyle(el).overflowY)) continue;
      const r = el.getBoundingClientRect();
      if (r.width * r.height > area && r.width > innerWidth * 0.35) {
        best = el;
        area = r.width * r.height;
      }
    }
    return best;
  }

  class Env {
    constructor() {
      this.el = findScroller();
    }
    get top() {
      return this.el ? this.el.scrollTop : window.scrollY;
    }
    get height() {
      if (this.el) return this.el.scrollHeight;
      return Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0);
    }
    view() {
      if (!this.el) return { x: 0, y: 0, w: document.documentElement.clientWidth || innerWidth, h: innerHeight };
      const r = this.el.getBoundingClientRect();
      return { x: r.left + this.el.clientLeft, y: r.top + this.el.clientTop, w: this.el.clientWidth, h: this.el.clientHeight };
    }
    maxTop() {
      return Math.max(0, this.height - this.view().h);
    }
    scrollTo(y) {
      const o = { top: y, behavior: "instant" };
      if (this.el) this.el.scrollTo(o);
      else window.scrollTo(o);
    }
    owns(el) {
      return !this.el || this.el.contains(el);
    }
  }

  // ------------------------------------------------------------- the page itself

  // While building, every element on the page is hidden except the ones the swarm has
  // put back. Layout never changes (visibility keeps boxes in place), the page keeps
  // running underneath, and the "blank canvas" is simply the site's own background.
  class Stage {
    constructor() {
      this.marked = [];
      this.fading = new WeakSet(); // fading in by our hand: its opacity is ours, not the page's
      this.clips = new Map();
      this.style = document.createElement("style");
      this.style.setAttribute("data-swarmline", "");
      this.style.textContent =
        \`html[\${ACTIVE}] body *:not([\${SHOWN}]):not(swarmline-layer){visibility:hidden !important}\` +
        \`html[\${ACTIVE}] [\${SHOWN}]{visibility:visible !important}\`;
    }
    hide() {
      const head = document.head || document.documentElement;
      head.appendChild(this.style);
      // transitions off while we read the page: with \`transition: all\` on an element,
      // lifting our hiding rule starts a visibility transition whose first instant still
      // reads "hidden", so the element would look hidden to us when it isn't
      this.calm = document.createElement("style");
      this.calm.setAttribute("data-swarmline", "");
      this.calm.textContent = "*,*::before,*::after{transition:none !important}";
      head.appendChild(this.calm);
      this.calm.disabled = true;
      document.documentElement.setAttribute(ACTIVE, "");
    }
    // read the page as it really is (our hiding rule off for a moment, never painted)
    peek(fn) {
      const was = this.style.disabled;
      const calm = this.needCalm && this.calm && this.calm.isConnected ? this.calm : null; // only on pages that need it
      if (calm) calm.disabled = false;
      this.style.disabled = true;
      try {
        return fn();
      } finally {
        this.style.disabled = was;
        if (calm) {
          void document.documentElement.offsetWidth; // settle back on the hidden state first
          calm.disabled = true;
        }
      }
    }
    show(el) {
      if (!el || el.hasAttribute(SHOWN)) return false;
      el.setAttribute(SHOWN, "");
      this.marked.push(el);
      return true;
    }
    shown(el) {
      return !!el && el.hasAttribute(SHOWN);
    }
    // is this a video, canvas or embed, or does it hold one? Animating such an element's
    // opacity or clip while the page scrolls can lock up Chrome's renderer, so it's shown
    // without animation. (The set of their ancestors is rebuilt at most once a second.)
    live(el) {
      const now = performance.now();
      if (!this.liveSet || now - this.liveAt > 1000) {
        this.liveAt = now;
        this.liveSet = new Set();
        for (const m of document.querySelectorAll("video,canvas,iframe,embed,object")) {
          if (m.closest(\`[\${GHOST}]\`)) continue;
          for (let e = m; e && e !== document.body; e = e.parentElement) {
            if (this.liveSet.has(e)) break;
            this.liveSet.add(e);
          }
        }
      }
      return this.liveSet.has(el) || LIVE_MEDIA.has(el.localName);
    }
    fadeIn(el, ms, from = 0) {
      if (!this.show(el)) return;
      if (this.live(el)) return;
      try {
        // the end value is left implicit (the element's own opacity): no style read per fade
        const a = el.animate([{ opacity: from }, {}], { duration: ms, easing: "cubic-bezier(.2,.7,.2,1)" });
        this.fading.add(el);
        a.onfinish = a.oncancel = () => this.fading.delete(el);
      } catch (_) {}
    }
    // text typed in place: clip the element to the letters written so far
    clip(el, path) {
      if (!this.clips.has(el)) this.clips.set(el, [el.style.getPropertyValue("clip-path"), el.style.getPropertyPriority("clip-path")]);
      el.style.setProperty("clip-path", path, "important");
    }
    unclip(el) {
      const c = this.clips.get(el);
      if (!c) return;
      this.clips.delete(el);
      if (c[0]) el.style.setProperty("clip-path", c[0], c[1]);
      else el.style.removeProperty("clip-path");
    }
    restore() {
      for (const el of [...this.clips.keys()]) this.unclip(el);
      document.documentElement.removeAttribute(ACTIVE);
      for (const el of this.marked) el.removeAttribute(SHOWN);
      this.marked = [];
      this.style.remove();
      if (this.calm) this.calm.remove();
    }
  }

  // --------------------------------------------------------------------- scanner

  function radiiOf(s, w, h) {
    const m = Math.min(w, h) / 2;
    return [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius].map((v) => {
      const n = parseFloat(v) || 0;
      return clamp(/%$/.test(v) ? (n / 100) * Math.min(w, h) : n, 0, m);
    });
  }

  const sameColor = (a, b) => !!a && !!b && a.replace(/\\s/g, "") === b.replace(/\\s/g, "");

  function paintsBox(s, under) {
    const bg = s.backgroundColor;
    if (alphaOf(bg) > 0.03 && !sameColor(bg, under)) return true;
    if (s.backgroundImage && s.backgroundImage !== "none") return true;
    if (s.boxShadow && s.boxShadow !== "none") return true;
    if (s.backdropFilter && s.backdropFilter !== "none") return true;
    for (const side of ["Top", "Right", "Bottom", "Left"]) {
      if (parseFloat(s["border" + side + "Width"]) > 0 && s["border" + side + "Style"] !== "none" && alphaOf(s["border" + side + "Color"]) > 0.05) return true;
    }
    return false;
  }

  const isInlineLevel = (d) => d.startsWith("inline") || d === "contents";

  class Scanner {
    constructor(env, host, stage) {
      this.env = env;
      this.host = host;
      this.stage = stage;
      this.seen = new WeakSet();
      this.deferred = new Map(); // hidden by the page for now (scroll-reveal): element -> { at, dirty }
      // reveal libraries (WOW, AOS...) show an element by changing its style or class: watch
      // just that, so the page is only re-read when something may have appeared
      this.mo = typeof MutationObserver === "function" ? new MutationObserver((list) => {
        for (const m of list) {
          const d = this.deferred.get(m.target);
          if (d) d.dirty = true;
        }
      }) : null;
      this.boxOf = new WeakMap();
      this.flowRoots = new WeakSet();
      this.count = 0;
    }

    // An element's own running text: line boxes, letter edges and the inline elements
    // that carry it (links, spans, split-text letters), all relative to its box.
    text(el, r, cs, budget) {
      const nodes = [];
      const flow = [];
      const inFlow = (n) => {
        for (let p = n.parentElement; p && p !== el; p = p.parentElement) if (!isInlineLevel(cs(p).display)) return false;
        return true;
      };
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = tw.nextNode(); n; n = tw.nextNode()) if (/\\S/.test(n.data) && inFlow(n)) nodes.push(n);
      for (const d of el.querySelectorAll("*")) {
        const s = cs(d);
        if (MEDIA.has(d.localName) && d.localName !== "svg") continue;
        if (isInlineLevel(s.display) && s.display !== "contents" && inFlow(d) && s.visibility === "visible") {
          flow.push(d);
          if (d.localName === "svg") for (const k of d.querySelectorAll("*")) flow.push(k);
        }
      }
      const rects = [];
      const chars = [];
      const rg = document.createRange();
      for (const n of nodes) {
        rg.selectNodeContents(n);
        for (const q of rg.getClientRects()) if (q.width > 0.5 && q.height > 0.5) rects.push(q);
        if (budget.left > 0) {
          const s = n.data;
          for (let i = 0; i < s.length; i++) {
            if (/\\s/.test(s[i]) && (i === 0 || /\\s/.test(s[i - 1]))) continue;
            rg.setStart(n, i);
            rg.setEnd(n, i + 1);
            const q = rg.getBoundingClientRect();
            if (q.width > 0 || q.height > 0) chars.push(q);
          }
          budget.left -= s.length;
        }
      }
      rects.sort((a, b) => a.top - b.top || a.left - b.left);
      const lines = [];
      for (const q of rects) {
        const last = lines[lines.length - 1];
        const mid = q.top + q.height / 2;
        if (last && mid > last.t && mid < last.b) {
          last.l = Math.min(last.l, q.left);
          last.r = Math.max(last.r, q.right);
          last.t = Math.min(last.t, q.top);
          last.b = Math.max(last.b, q.bottom);
        } else lines.push({ l: q.left, r: q.right, t: q.top, b: q.bottom, edges: [] });
      }
      if (!lines.length) return null;
      if (chars.length) {
        for (const q of chars) {
          const mid = q.top + q.height / 2;
          const L = lines.find((l) => mid >= l.t - 1 && mid <= l.b + 1);
          if (L) L.edges.push(q.right);
        }
      }
      const fs = parseFloat(cs(el).fontSize) || 16;
      const out = lines.map((L) => {
        let e = L.edges.sort((a, b) => a - b);
        if (!e.length) {
          // estimate letters for text past the exact-measurement budget
          const n = Math.max(1, Math.round((L.r - L.l) / (fs * 0.52)));
          e = Array.from({ length: n }, (_, i) => L.l + ((L.r - L.l) * (i + 1)) / n);
        }
        return { x: L.l - r.left, y: L.t - r.top, w: L.r - L.l, h: L.b - L.t, edges: e.map((x) => x - r.left) };
      });
      return { lines: out, flow, total: out.reduce((n, L) => n + L.edges.length, 0) };
    }

    // Walk the DOM and register what's new inside a band of the page (content px).
    scan(band) {
      return this.stage.peek(() => this.walk(band));
    }

    walk(band) {
      const env = this.env;
      const v = env.view();
      const top = env.top;
      const toContent = (y) => y - v.y + top;
      const out = [];
      const cache = new Map();
      const cs = (el) => {
        let s = cache.get(el);
        if (!s) {
          s = getComputedStyle(el);
          cache.set(el, s);
        }
        return s;
      };
      const html = document.documentElement;
      const body = document.body;
      const budget = { left: CHAR_BUDGET };

      const make = (el, kind, r, s, parent, fixed, extra) => {
        const u = {
          id: this.count++, el, kind, parent, fixed,
          state: 0, phase: 0, p: 0, typed: 0, color: PALETTE[this.count % PALETTE.length],
          y: fixed ? -1e9 : toContent(r.top), w: r.width, h: r.height, top0: r.top, left0: r.left,
          rad: radiiOf(s, r.width, r.height), lead: null,
          ...extra,
        };
        out.push(u);
        return u;
      };

      // under: the solid colour painted behind this element, or null over images/gradients
      const visit = (el, parent, fixed, under, inFlow, hid) => {
        if (this.count >= MAX_UNITS) return;
        const tag = el.localName;
        if (SKIP.has(tag) || el === this.host || el.hasAttribute(GHOST)) return;
        const s = cs(el);
        const d = s.display;
        if (d === "none") return;
        if (d === "contents") {
          for (const k of el.children) visit(k, parent, fixed, under, inFlow, hid);
          return;
        }
        const faint = parseFloat(s.opacity) < 0.04 && !this.stage.fading.has(el);
        if (faint && fixed) return;
        const isFixed = fixed || s.position === "fixed" || s.position === "sticky" || !env.owns(el);
        const r = el.getBoundingClientRect();
        let inBand = true;
        if (!isFixed) {
          const y0 = toContent(r.top);
          const y1 = toContent(r.bottom);
          inBand = y1 > band.top && y0 < band.bottom;
        }
        // hidden by the page itself, in the page's flow: most often content that animates in
        // as it's scrolled to. Remember it; it is read again once it shows.
        const hiddenHere = s.visibility !== "visible" && !hid;
        // a visibility transition here means our reads need transitions paused (see Stage.hide)
        if (hiddenHere && !this.stage.needCalm && /all|visibility/.test(s.transitionProperty) && /[1-9]/.test(s.transitionDuration)) this.stage.needCalm = true;
        // (menus, tooltips, dialogs and tiny bits are hidden on purpose: not waited for)
        if ((faint || hiddenHere) && !isFixed && inBand && r.width >= 40 && r.height >= 16 && !this.seen.has(el) && !this.deferred.has(el) &&
          !el.closest(\`nav,header,dialog,[popover],[role="menu"],[role="tooltip"],[role="dialog"],[aria-hidden="true"]\`)) {
          // worth waiting for only if it looks like a scroll-reveal target (a library marker, or an
          // inline opacity:0 / visibility:hidden set by script); anything else is just re-checked
          const sty = el.getAttribute("style") || "";
          const sig = (el.getAttribute("class") || "") + " " + [...el.attributes].map((x) => x.name).join(" ");
          const likely = REVEAL.test(sig) || /opacity:\\s*0(\\.0*)?\\s*(;|$)|visibility:\\s*hidden/i.test(sty);
          this.deferred.set(el, { at: null, dirty: false, likely });
          if (this.mo) this.mo.observe(el, { attributes: true, attributeFilter: ["style", "class"] });
        }
        if (faint) return;
        const show = s.visibility === "visible" && r.width >= 2 && r.height >= 2 && inBand;
        const isMedia = MEDIA.has(tag);
        const isControl = CONTROL.has(tag);
        let boxUnit = this.boxOf.get(el) || null;
        let madeText = false;
        const flowPiece = inFlow && isInlineLevel(d);
        if (show && !this.seen.has(el) && !flowPiece) {
          this.seen.add(el);
          if (isMedia) {
            make(el, "media", r, s, parent, isFixed);
            return;
          }
          if (isControl) {
            if ((el.getAttribute("type") || "").toLowerCase() !== "hidden") make(el, "control", r, s, parent, isFixed);
            return;
          }
          const inline = d === "inline";
          if (!inline && paintsBox(s, under)) {
            boxUnit = make(el, "box", r, s, parent, isFixed);
            this.boxOf.set(el, boxUnit);
          }
          if (!inline) {
            let hasText = false;
            for (const n of el.childNodes) {
              if (n.nodeType === 3 ? /\\S/.test(n.data) : n.nodeType === 1 && isInlineLevel(cs(n).display) && !MEDIA.has(n.localName) && /\\S/.test(n.textContent)) {
                hasText = true;
                break;
              }
            }
            if (hasText) {
              const t = this.text(el, r, cs, budget);
              if (t) {
                // how to type it: clip the element to the letters so far, unless the
                // element paints its own box (a button) - then reveal by colour
                const mode = boxUnit && boxUnit.el === el ? "fade" : "clip";
                // block children (a heading inside a wrapper that also has a line of its
                // own text) stay outside the typing clip: they appear on their own schedule
                const keep = [];
                if (mode === "clip") {
                  for (const c of el.children) {
                    if (SKIP.has(c.localName)) continue;
                    const d2 = cs(c).display;
                    if (d2 === "none" || isInlineLevel(d2)) continue;
                    const q = c.getBoundingClientRect();
                    if (q.width >= 1 && q.height >= 1) keep.push({ x: q.left - r.left - 2, y: q.top - r.top - 2, w: q.width + 4, h: q.height + 4 });
                  }
                }
                make(el, "text", r, s, boxUnit || parent, isFixed, {
                  lines: t.lines, flow: t.flow, total: t.total, mode, keep, fs: parseFloat(s.fontSize) || 16,
                  ink: s.color, caretColor: s.color,
                });
                madeText = true;
                this.flowRoots.add(el);
              }
            } else if (!el.firstElementChild && r.width <= 96 && r.height <= 96 && !/\\S/.test(el.textContent)) {
              for (const w of ["::before", "::after"]) {
                const ps = getComputedStyle(el, w);
                if (ps.display !== "none" && /^"(.+)"$/.test(ps.content || "")) {
                  make(el, "glyph", r, s, boxUnit || parent, isFixed);
                  break;
                }
              }
            }
          }
        } else if (isMedia || isControl) return;
        if (isMedia || isControl) return;
        const bg = s.backgroundColor;
        let kidUnder = under;
        if (s.backgroundImage && s.backgroundImage !== "none") kidUnder = null;
        else if (alphaOf(bg) > 0.99) kidUnder = bg;
        else if (alphaOf(bg) > 0.03) kidUnder = null;
        const kidParent = boxUnit || parent;
        const kidFlow = madeText || flowPiece || this.flowRoots.has(el);
        const kidHid = hid || s.visibility !== "visible";
        for (const k of el.children) visit(k, kidParent, isFixed, kidUnder, kidFlow, kidHid);
        if (el.shadowRoot) for (const k of el.shadowRoot.children) visit(k, kidParent, isFixed, kidUnder, kidFlow, kidHid);
      };

      let pageBg = "rgb(255, 255, 255)";
      for (const e of [body, html]) {
        if (e && alphaOf(cs(e).backgroundColor) > 0.5) {
          pageBg = cs(e).backgroundColor;
          break;
        }
      }
      if (body) for (const k of body.children) visit(k, null, false, pageBg, false, false);
      return out;
    }

    // Everything still hidden on screen (decoration, wrappers, anything that isn't a
    // unit of its own), top to bottom, for the end-of-screen sweep.
    // \`keep\` holds the elements of pieces still to be built: they (and what's inside them)
    // stay hidden, so the sweep never gives away a piece the swarm hasn't drawn yet.
    leftovers(vTop, vBottom, keep) {
      return this.stage.peek(() => {
        const out = [];
        const all = document.body ? document.body.getElementsByTagName("*") : [];
        // faded out by the page itself (scroll-reveal, a header that appears later): not
        // decoration, just not there yet; the swarm builds it once it shows
        const faint = new Map();
        const isFaint = (el) => {
          if (!el || el === document.body) return false;
          let f = faint.get(el);
          if (f === undefined) {
            f = (parseFloat(getComputedStyle(el).opacity) < 0.04 && !this.stage.fading.has(el)) || isFaint(el.parentElement);
            faint.set(el, f);
          }
          return f;
        };
        for (let i = 0; i < all.length && out.length < 4000; i++) {
          const el = all[i];
          if (el === this.host || SKIP.has(el.localName) || this.stage.shown(el) || el.closest(\`[\${GHOST}]\`)) continue;
          if (keep && keep.size && within(el, keep)) continue;
          const r = el.getBoundingClientRect();
          // no box (display:none, an image still loading): nothing to sweep in yet
          if (r.width < 1 || r.height < 1) continue;
          if (r.bottom < vTop || r.top > vBottom) continue;
          // hidden by the page itself (a closed menu, a dialog): showing it would force it
          // open, since a shown element is made visible over the page's own styles
          if (getComputedStyle(el).visibility !== "visible" || isFaint(el)) continue;
          out.push({ el, y: r.top });
        }
        return out.sort((a, b) => a.y - b.y);
      });
    }
  }

  // ---------------------------------------------------------------------- styles

  const STYLE = \`
:host{all:initial}
*{box-sizing:border-box}
canvas{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:auto;cursor:default}
canvas.off{pointer-events:none}
.hud{position:fixed;left:50%;bottom:22px;display:flex;align-items:center;gap:8px;padding:7px 7px 9px 9px;border-radius:16px;background:linear-gradient(180deg,rgba(26,28,40,.95),rgba(14,15,22,.95));-webkit-backdrop-filter:blur(16px) saturate(150%);backdrop-filter:blur(16px) saturate(150%);box-shadow:0 18px 44px rgba(0,0,0,.34),inset 0 0 0 1px rgba(255,255,255,.08);color:#F4F5F8;font:500 12px/1 \${SANS};pointer-events:auto;opacity:0;transform:translate(-50%,14px);transition:opacity .45s ease,transform .45s cubic-bezier(.2,.8,.2,1);user-select:none;white-space:nowrap;overflow:hidden}
.hud.on{opacity:1;transform:translate(-50%,0)}
.hud .mark{width:26px;height:26px;flex:none;display:block}
.hud .bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.06);overflow:hidden}
.hud .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#FF5A6E,#A46BFF 55%,#3D9BFF);transition:width .35s ease}
.hud button.snd{display:flex;align-items:center;gap:6px;padding:7px 9px}
.hud button.snd.off{color:#7D8496}
.hud button.snd.tap{background:#2F6BFF;animation:hudpulse 1.6s ease-in-out infinite}
@keyframes hudpulse{50%{box-shadow:0 0 0 4px rgba(47,107,255,.3)}}
.meta{display:flex;flex-direction:column;gap:4px;padding:0 8px 0 4px;min-width:108px}
.meta .t{font-weight:650;color:#fff;display:flex;align-items:center;gap:6px}
.meta .t i{width:7px;height:7px;border-radius:50%;background:#19D3A2;flex:none;animation:livepulse 1.8s ease-out infinite}
@keyframes livepulse{0%{box-shadow:0 0 0 0 rgba(25,211,162,.55)}100%{box-shadow:0 0 0 6px rgba(25,211,162,0)}}
.crew{position:relative;flex:none;width:152px;height:24px;margin-right:6px}
.crew .site{position:absolute;left:0;top:1px;width:22px;height:22px;border-radius:50%;background:#F1F2F5;display:grid;place-items:center;overflow:hidden;box-shadow:0 0 0 2px #181A24;color:#14151C;font:750 11px/1 \${SANS};text-transform:uppercase}
.crew .site img{width:14px;height:14px;object-fit:contain;filter:grayscale(1) contrast(1.15)}
.crew .av{--x:0px;--s:.4;position:absolute;left:0;top:1px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:700 11px/1 \${SANS};box-shadow:0 0 0 2px #181A24;opacity:0;transform:translateX(var(--x)) scale(var(--s));transition:transform .5s cubic-bezier(.3,1.3,.4,1),opacity .3s ease}
.crew .av.in{--s:1;opacity:1}
.crew .more{--x:0px;position:absolute;left:0;top:1px;height:22px;min-width:22px;padding:0 6px;border-radius:11px;display:grid;place-items:center;background:#2A2D3B;color:#C9CED9;font:650 10px/1 \${SANS};font-variant-numeric:tabular-nums;box-shadow:0 0 0 2px #181A24;transform:translateX(var(--x));transition:transform .5s cubic-bezier(.3,1.3,.4,1),opacity .3s ease}
.crew .more[hidden]{display:grid;opacity:0}
@media (prefers-reduced-motion:reduce){.crew .av,.crew .more{transition:opacity .2s}.meta .t i{animation:none}}
.meta .s{color:#9CA3B4;font:500 11px/1 \${SANS};font-variant-numeric:tabular-nums}
.hud button{all:unset;cursor:pointer;padding:8px 11px;border-radius:10px;color:#F4F5F8;background:rgba(255,255,255,.07);font:550 12px/1 \${SANS};transition:background .15s,color .15s}
.hud button:hover{background:rgba(255,255,255,.14)}
.hud button:focus-visible{outline:2px solid #2F6BFF;outline-offset:1px}
.hud button.on{background:#2F6BFF;color:#fff}
.hud button.on:hover{background:#4A7FFF}
.hud button.pri{background:linear-gradient(90deg,#FF5A6E,#A46BFF 55%,#3D9BFF);color:#fff;font-weight:650}
.hud button[hidden]{display:none}
.hud .x{padding:8px 10px;color:#9CA3B4;background:transparent}
.hud{cursor:grab;touch-action:none}
.hud.dragging{cursor:grabbing;transition:opacity .45s ease}
.hud.placed{bottom:auto;transform:translate(0,14px)}
.hud.placed.on{transform:none}
.hud.on.gone{opacity:0;pointer-events:none;transform:translate(-50%,14px)}
.hud.placed.on.gone{transform:translate(0,14px)}
.hud .ico{display:inline-flex;align-items:center;justify-content:center;padding:6px 8px}
.hud .ico svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,10px);padding:9px 14px;border-radius:12px;background:rgba(16,17,22,.86);color:#F4F5F8;font:500 12px/1.2 \${SANS};box-shadow:0 14px 36px rgba(0,0,0,.28);opacity:0;pointer-events:none;transition:opacity .35s ease,transform .35s ease;white-space:nowrap}
.toast.on{opacity:1;transform:translate(-50%,0)}
.toast kbd{font:650 11px/1 \${SANS};padding:3px 6px;border-radius:6px;background:rgba(255,255,255,.14);margin:0 2px}
\`;

  // A soft mallet instrument in D. Every finished piece of the page plays one note of
  // the D minor pentatonic on a gentle 8th-note grid, so a busy swarm comes out as a
  // calm generative melody: big sections low, small things high, pitch rising left to
  // right, panned to where the cursor is. Typing is light laptop-key taps, clicks are
  // trackpad taps. All synthesized; no audio files.
  const PENTA = [0, 3, 5, 7, 10]; // D F G A C
  const E2 = 38; // D2: the root (name kept for the engine's call sites)
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  let soundPref = true;
  const SPK_ICON = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6v4h2.5l3.5 3V3L5 6z" fill="currentColor"/>';

  class Sound {
    constructor() {
      this.on = soundPref;
      this.ctx = null;
      this.bpm = 92;
      this.slots = new Map();
      this.lastKey = new Map();
      this.keyTimes = [];
      this.pressTimes = [];
      this.ends = []; // when each sounding piano voice dies out
      this.fakeNow = null; // offline renders drive the clock explicitly
    }

    init(offline) {
      if (this.ctx) return true;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        this.ctx = offline || new Ctx({ latencyHint: "interactive" });
      } catch (_) {
        return false;
      }
      const ctx = this.ctx;
      const out = ctx.createGain();
      out.gain.value = this.on ? 1 : 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.knee.value = 14;
      comp.ratio.value = 5;
      comp.attack.value = 0.003;
      comp.release.value = 0.3;
      const master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(comp);
      comp.connect(out);
      out.connect(ctx.destination);
      const verb = ctx.createConvolver();
      verb.buffer = this.impulse(2.1, 3.2);
      const wet = ctx.createGain();
      wet.gain.value = 0.36;
      verb.connect(wet);
      wet.connect(master);
      this.out = out;
      this.master = master;
      this.verb = verb;
      this.noiseBuf = this.noise(1.5);
      this.t0 = this.now();
      return true;
    }

    now() {
      return this.fakeNow != null ? this.fakeNow : this.ctx.currentTime;
    }

    // Generated room: decaying stereo noise, darkened as it rings out.
    impulse(secs, decay) {
      const sr = this.ctx.sampleRate;
      const n = Math.floor(sr * secs);
      const b = this.ctx.createBuffer(2, n, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = b.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < n; i++) {
          const k = i / n;
          const a = 0.55 - 0.4 * k; // lowpass closes over time: warm tail
          lp += a * (Math.random() * 2 - 1 - lp);
          d[i] = lp * Math.pow(1 - k, decay) * (i < sr * 0.012 ? i / (sr * 0.012) : 1);
        }
      }
      return b;
    }

    noise(secs) {
      const sr = this.ctx.sampleRate;
      const b = this.ctx.createBuffer(1, Math.floor(sr * secs), sr);
      const d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return b;
    }

    setOn(on) {
      this.on = soundPref = on;
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      this.out.gain.cancelScheduledValues(t);
      this.out.gain.setTargetAtTime(on ? 1 : 0, t, 0.05);
      if (on) this.resume();
    }

    resume() {
      if (this.ctx && this.ctx.state === "suspended" && this.ctx.resume) this.ctx.resume().catch(() => {});
    }

    get blocked() {
      return !!this.ctx && this.ctx.state !== "running" && this.fakeNow == null;
    }

    log(fn, args) {
      if (Array.isArray(window.__swarmSfxLog)) window.__swarmSfxLog.push({ t: performance.now() / 1000, fn, args });
    }

    ready() {
      return this.ctx && this.on && (this.fakeNow != null || this.ctx.state === "running");
    }

    // next 16th-note on the grid (or 8th for slow, low events)
    grid(div = 4) {
      const step = 60 / this.bpm / div;
      const now = this.now() + 0.015;
      const k = Math.ceil((now - this.t0) / step);
      return { when: this.t0 + k * step, slot: \`\${div}:\${k}\` };
    }

    pan(x, vw) {
      return clamp((x / Math.max(1, vw)) * 1.6 - 0.8, -0.8, 0.8);
    }

    bus(when, pan, send) {
      const g = this.ctx.createGain();
      const p = this.ctx.createStereoPanner();
      p.pan.setValueAtTime(pan, when);
      g.connect(p);
      p.connect(this.master);
      if (send) {
        const s = this.ctx.createGain();
        s.gain.value = send;
        p.connect(s);
        s.connect(this.verb);
      }
      return g;
    }

    // Soft mallet (marimba-like): a warm fundamental, the bar's bright 4th and 10th
    // partials dying fast, and a felt "tock" on the attack.
    piano(midi, when, vel, pan, ring = 2.4) {
      const now = this.now();
      this.ends = this.ends.filter((e) => e > now);
      if (this.ends.length >= 24) return;
      const ctx = this.ctx;
      const f = mtof(midi);
      const v = this.bus(when, pan, 0.55);
      v.gain.value = 0.34 * vel;
      const len = Math.min(2.2, ring * 0.55);
      const parts = [
        [1, 1, 1],
        [4, 0.22, 0.16],
        [10, 0.06, 0.05],
        [2, 0.1, 0.4],
      ];
      let last = null;
      for (const [r, a, d] of parts) {
        if (f * r > 14000) continue;
        const o = ctx.createOscillator();
        o.type = r === 1 ? "triangle" : "sine";
        o.frequency.value = f * r * (1 + (Math.random() - 0.5) * 0.003);
        const g = ctx.createGain();
        const dec = Math.max(0.05, len * d);
        g.gain.setValueAtTime(0, when);
        g.gain.linearRampToValueAtTime(a, when + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0006, when + dec);
        o.connect(g);
        g.connect(v);
        o.start(when);
        o.stop(when + dec + 0.05);
        last = o;
      }
      this.hammer(when, v, f * 0.5, 0.7);
      this.ends.push(when + len);
      if (last) last.onended = () => v.disconnect();
    }

    hammer(when, dest, f, amt) {
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = Math.min(5000, f * 2 + 500);
      bp.Q.value = 0.9;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(0.25 * amt, when + 0.001);
      g.gain.exponentialRampToValueAtTime(0.0005, when + 0.03);
      src.connect(bp);
      bp.connect(g);
      g.connect(dest);
      src.start(when, Math.random());
      src.stop(when + 0.05);
    }

    // short filtered-noise ticks: typing and clicks
    tick(when, pan, freq, q, vel, len) {
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = freq;
      bp.Q.value = q;
      const g = this.bus(when, pan, 0.06);
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(vel, when + 0.0008);
      g.gain.exponentialRampToValueAtTime(0.0004, when + len);
      src.connect(bp);
      bp.connect(g);
      src.start(when, Math.random() * 1.2);
      src.stop(when + len + 0.02);
      src.onended = () => g.disconnect();
    }

    // ---- events (screen coords in; all plain numbers so a log can be replayed)

    // one mechanical key: a sharp click on top of a short "thock" (deeper for space)
    clack(when, pan, space, vel = 1) {
      this.tick(when, pan, rand(2200, 3000), 3, rand(0.28, 0.36) * vel, rand(0.004, 0.007));
      this.tick(when + rand(0.0005, 0.002), pan, space ? rand(260, 340) : rand(420, 640), 1.2, (space ? 0.32 : rand(0.17, 0.23)) * vel, space ? 0.05 : rand(0.016, 0.026));
    }

    key(x, vw, id, n = 1, space = 0) {
      this.log("key", [x, vw, id, n, space]);
      if (!this.ready()) return;
      const t = this.now();
      if (t - (this.lastKey.get(id) || -1) < 0.024) return;
      this.keyTimes = this.keyTimes.filter((k) => t - k < 1);
      if (this.keyTimes.length > 80) return;
      this.lastKey.set(id, t);
      const pan = this.pan(x, vw);
      // a burst of characters in one frame becomes a quick roll of keys
      let at = t + 0.004;
      for (let k = 0; k < Math.min(n, 3) && this.keyTimes.length <= 80; k++) {
        this.keyTimes.push(t);
        this.clack(at, pan, space && k === 0, rand(0.75, 1));
        at += rand(0.018, 0.032);
      }
    }

    // a mouse button: press click, then a lighter release
    press(x, vw) {
      this.log("press", [x, vw]);
      if (!this.ready()) return;
      const t = this.now();
      this.pressTimes = this.pressTimes.filter((k) => t - k < 1);
      if (this.pressTimes.length > 40) return;
      this.pressTimes.push(t);
      const pan = this.pan(x, vw);
      this.tick(t + 0.003, pan, rand(1500, 1900), 6, 0.7, 0.01);
      this.tick(t + 0.004, pan, rand(320, 420), 1.5, 0.34, 0.032);
    }

    // a finished element: rect, image, text, line, dup, guide, edit, restyle
    place(kind, x, y, w, h, vw, vh, fs) {
      this.log("place", [kind, x, y, w, h, vw, vh, fs]);
      if (!this.ready()) return;
      // only boxes, media, duplicates and guides sing; text and lines stay percussive
      if (kind === "text" || kind === "edit" || kind === "line") return;
      const area = (w * h) / Math.max(1, vw * vh);
      let oct;
      if (kind === "text") oct = fs >= 40 ? 2 : fs >= 22 ? 3 : 4;
      else if (kind === "guide") oct = 5;
      else oct = area > 0.08 ? 1 : area > 0.015 ? 2 : area > 0.002 ? 3 : 4;
      const deg = Math.floor(clamp(x / Math.max(1, vw), 0, 0.999) * 5);
      const midi = E2 + oct * 12 + PENTA[deg];
      const { when, slot } = this.grid(2);
      const seen = this.slots.get(slot) || [];
      if (seen.length >= 1) return;
      seen.push(midi);
      this.slots.set(slot, seen);
      if (this.slots.size > 64) this.slots.delete(this.slots.keys().next().value);
      const off = y < -40 || y > vh + 40 ? 0.45 : 1;
      const pan = this.pan(x, vw);
      const vel = ({ rect: 0.55, image: 0.5, dup: 0.5, guide: 0.3, restyle: 0.34 }[kind] || 0.4) * 0.42;
      const ring = oct <= 1 ? 3.6 : oct >= 4 ? 1.6 : 2.4;
      this.piano(midi, when, vel * off, pan, ring);
      if (kind === "image") this.piano(midi + (PENTA[(deg + 2) % 5] - PENTA[deg] + 12) % 12, when + 0.04, vel * 0.6 * off, pan, ring);
      if (kind === "dup") this.piano(E2 + 12 + (deg % 2 ? 7 : 0), when, 0.15 * off, pan * 0.5, 2.8);
    }

    // headings stepping up in size: a little rising run
    grow(step, x, vw) {
      this.log("grow", [step, x, vw]);
      if (!this.ready()) return;
      const t = this.now() + 0.004;
      this.tick(t, this.pan(x, vw), 2400 + step * 260, 5, 0.12, 0.01);
    }

    snap(x, vw) {
      this.log("snap", [x, vw]);
      if (!this.ready()) return;
      const t = this.now() + 0.004;
      const pan = this.pan(x, vw);
      this.tick(t, pan, 2600, 8, 0.7, 0.022);
      this.tick(t + 0.001, pan, 700, 3, 0.36, 0.042);
    }

    // the page clearing: a quick rising sparkle over a soft open fifth
    intro() {
      this.log("intro", []);
      if (!this.ready()) return;
      const t = this.now() + 0.03;
      [E2 + 24, E2 + 31, E2 + 36, E2 + 39, E2 + 43, E2 + 48].forEach((m, i) => this.piano(m, t + i * 0.07, 0.16 - i * 0.012, -0.5 + i * 0.2, 1.8));
      for (const [m, d] of [[E2 + 12, 0], [E2 + 19, 0.1]]) this.pad(m, t + 0.2 + d, 0.05, 2.2);
    }

    pad(midi, when, vel, len) {
      const ctx = this.ctx;
      const g = this.bus(when, 0, 0.9);
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(vel, when + len * 0.4);
      g.gain.exponentialRampToValueAtTime(0.0005, when + len);
      for (const det of [-6, 6]) {
        const o = ctx.createOscillator();
        o.type = "sine";
        o.frequency.value = mtof(midi);
        o.detune.value = det;
        o.connect(g);
        o.start(when);
        o.stop(when + len + 0.05);
      }
    }

    // the swarm fans out: E G# B E arpeggio on the grid
    start() {
      this.log("start", []);
      if (!this.ready()) return;
      const { when } = this.grid(4);
      const step = 60 / this.bpm / 4;
      [E2 + 31, E2 + 27, E2 + 24, E2 + 31, E2 + 36].forEach((m, i) => this.piano(m, when + i * step * 1.5, 0.32, -0.5 + i * 0.25, 1.8));
    }

    // the last chord rings: E major add9, strummed
    finale() {
      this.log("finale", []);
      if (!this.ready()) return;
      const { when } = this.grid(2);
      const chord = [E2, E2 + 7, E2 + 12, E2 + 15, E2 + 19, E2 + 22, E2 + 26, E2 + 31, E2 + 36];
      chord.forEach((m, i) => this.piano(m, when + i * 0.055, 0.32 - i * 0.016, -0.6 + (i / chord.length) * 1.2, 4.4));
      this.pad(E2 + 12, when, 0.05, 5);
    }

    // back to the real page: a falling sweep
    release() {
      this.log("release", []);
      if (!this.ready()) return;
      const ctx = this.ctx;
      const t = this.now() + 0.01;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 1;
      bp.frequency.setValueAtTime(300, t);
      bp.frequency.exponentialRampToValueAtTime(3600, t + 0.9);
      const g = this.bus(t, 0, 0.5);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 1.1);
      src.connect(bp);
      bp.connect(g);
      src.start(t);
      src.stop(t + 1.2);
      this.piano(E2 + 24, t + 0.08, 0.26, -0.2, 2);
      this.piano(E2 + 31, t + 0.16, 0.2, 0.2, 2);
    }

    close(after = 0) {
      if (!this.ctx || this.fakeNow != null) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      this.out.gain.cancelScheduledValues(t);
      this.out.gain.setValueAtTime(this.out.gain.value, t);
      this.out.gain.linearRampToValueAtTime(0, t + Math.max(0.05, after));
      setTimeout(() => ctx.close().catch(() => {}), (after + 0.2) * 1000);
    }
  }

  // ------------------------------------------------------------------------- app

  class App {
    constructor() {
      this.env = new Env();
      this.stage = new Stage();
      this.dead = false;
      this.speed = reduced() ? 3 : 1;
      this.tour = true; // on by default: glide through the page on its own
      this.units = [];
      this.waiting = [];
      this.active = [];
      this.bands = []; // finished rows of the page, content px
      this.scanned = [];
      this.sweep = null;
      this.reveals = [];
      this.jump = null;
      this.frontier = -Infinity;
      this.done = 0;
      this.time = 0;
      this.intro = 0;
      this.hidden = false;
      this.outro = null;
      this.lastTop = null;
      this.speedPx = 0;
      this.restFor = 0;
      this.dwell = 0;
      this.nibs = [];
      this.dt = 0;
      this.startedAt = performance.now();
      this.pageBg = this.readPageBg();
      this.dark = luminance(this.pageBg) < 0.45;
      this.mount();
      this.scanner = new Scanner(this.env, this.host, this.stage);
      this.makeNibs();
      this.sfx = new Sound();
      this.sfx.init();
      this.bind();
      this.renderSoundBtn();
      this.sfx.intro();
      this.last = performance.now();
      this.raf = requestAnimationFrame((t) => this.frame(t));
    }

    readPageBg() {
      for (const e of [document.body, document.documentElement]) {
        if (!e) continue;
        const c = getComputedStyle(e).backgroundColor;
        if (alphaOf(c) > 0.5) return c;
      }
      return "rgb(255, 255, 255)";
    }

    mount() {
      for (const old of document.querySelectorAll("swarmline-layer")) old.remove();
      const host = document.createElement("swarmline-layer");
      host.style.cssText = "all:initial !important;position:fixed !important;inset:0 !important;z-index:2147483647 !important;display:block !important;visibility:visible !important;pointer-events:none !important;contain:strict !important;";
      const root = host.attachShadow({ mode: "closed" }); // page scripts can't reach in
      root.innerHTML = \`<style>\${STYLE}</style>
<canvas aria-hidden="true"></canvas>
<div class="hud" role="toolbar" aria-label="Swarmline">
  <svg class="mark" viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="swl-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF5470"/><stop offset=".52" stop-color="#9B4DFF"/><stop offset="1" stop-color="#2E6BFF"/></linearGradient></defs><rect width="128" height="128" rx="30" fill="url(#swl-g)"/><path d="M86 56 V44 a12 12 0 0 0 -12 -12 H32 a12 12 0 0 0 -12 12 V84 a12 12 0 0 0 12 12 H62" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M35 62 H64" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M82 60 L82 93.6 L90.5 86 L96.1 98.5 L102.6 95.6 L97 83.3 L108.2 83.1 Z" fill="#fff" stroke="#24104F" stroke-width="3" stroke-linejoin="round"/></svg>
  <div class="meta" aria-live="polite"><span class="t"><i aria-hidden="true"></i><b>Live agents</b></span><span class="s">joining\u2026</span></div>
  <div class="crew" aria-hidden="true"><span class="site"></span><span class="more" hidden></span></div>
  <button data-a="tour" class="\${this.tour ? "on" : ""}" aria-pressed="\${this.tour}" title="Glide down the page as it's built (T)">Auto-tour</button>
  <button data-a="speed" title="Build speed" aria-label="Build speed 1\xD7">1\xD7</button>
  <button data-a="sound" class="snd" title="Sound (M)" aria-label="Sound (M)"></button>
  <button data-a="finish" title="Show the finished page now (F)">Finish</button>
  <button data-a="replay" class="pri" hidden title="Build the page again">Replay</button>
  <button data-a="hide" class="ico" title="Hide the controls for a clean recording (H) \xB7 drag the bar to move it" aria-label="Hide controls"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.5 10.5 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.9 8.4 2.5 12 2.5 12s3.5 7 9.5 7a9.6 9.6 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg></button>
  <button data-a="close" class="x" title="Exit (Esc)" aria-label="Exit Swarmline">\u2715</button>
  <div class="bar" aria-hidden="true"><i></i></div>
</div>
<div class="toast" role="status"></div>\`;
      document.documentElement.appendChild(host);
      this.host = host;
      this.root = root;
      this.cv = root.querySelector("canvas");
      this.g = this.cv.getContext("2d");
      this.hud = root.querySelector(".hud");
      this.$ = (s) => root.querySelector(s);
      this.$('[data-a="speed"]').textContent = this.speed + "\xD7";
      this.toast = root.querySelector(".toast");
      this.resize();
      if (prefs.hudPos) this.placeHud(prefs.hudPos.x, prefs.hudPos.y);
      if (prefs.hudHidden) this.hud.classList.add("gone");
    }

    // ---------------------------------------------------------------- toolbar

    // hide or show the controls (H), e.g. for a clean screen recording
    setHud(show, quiet) {
      prefs.hudHidden = !show;
      this.hud.classList.toggle("gone", !show);
      if (!show && !quiet) this.say("Controls hidden \xB7 press <kbd>H</kbd> to bring them back");
    }

    say(html, ms = 2200) {
      const t = this.toast;
      t.innerHTML = html;
      t.classList.add("on");
      clearTimeout(this._toastT);
      this._toastT = setTimeout(() => t.classList.remove("on"), ms);
    }

    // put the bar at a spot on screen (kept inside the window)
    placeHud(x, y) {
      const h = this.hud;
      const w = h.offsetWidth || 560;
      const ht = h.offsetHeight || 44;
      const px = clamp(x, 8, Math.max(8, innerWidth - w - 8));
      const py = clamp(y, 8, Math.max(8, innerHeight - ht - 8));
      h.classList.add("placed");
      h.style.left = px + "px";
      h.style.top = py + "px";
      prefs.hudPos = { x: px, y: py };
    }

    resetHud() {
      const h = this.hud;
      h.classList.remove("placed");
      h.style.left = "";
      h.style.top = "";
      prefs.hudPos = null;
    }

    resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.dpr = dpr;
      this.W = innerWidth;
      this.H = innerHeight;
      this.cv.width = Math.round(this.W * dpr);
      this.cv.height = Math.round(this.H * dpr);
    }

    bind() {
      const on = (t, ev, fn, o) => {
        t.addEventListener(ev, fn, o);
        (this.unbinds || (this.unbinds = [])).push(() => t.removeEventListener(ev, fn, o));
      };
      on(window, "resize", () => {
        this.resize();
        if (prefs.hudPos) this.placeHud(prefs.hudPos.x, prefs.hudPos.y);
      });
      on(window, "pagehide", () => stop(true));
      on(window, "pointermove", (e) => {
        if (e.pointerType === "touch") return;
        this.mouse = { x: e.clientX, y: e.clientY };
      }, { passive: true, capture: true });
      on(window, "wheel", () => {
        if (this.jump) this.jump = null; // the reader took over
        this.userHold = this.time + 2.5; // the camera waits for them, then glides on
        this.cruise = 0;
      }, { passive: true });
      if (this.env.el) {
        on(this.cv, "wheel", (e) => {
          e.preventDefault();
          this.jump = null;
          this.userHold = this.time + 2.5;
          this.cruise = 0;
          this.env.el.scrollBy({ top: e.deltaY, left: e.deltaX, behavior: "instant" });
        }, { passive: false });
      }
      on(window, "keydown", (e) => {
        const tgt = e.composedPath()[0];
        if (tgt && (tgt.isContentEditable || /^(input|textarea|select)$/i.test(tgt.localName || ""))) return;
        if (e.key === "Escape") {
          e.stopPropagation();
          stop();
        } else if ((e.key === "t" || e.key === "T") && !e.ctrlKey && !e.metaKey && !e.altKey && !this.outro) this.setTour(!this.tour);
        else if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey) this.finish();
        else if ((e.key === "h" || e.key === "H") && !e.ctrlKey && !e.metaKey && !e.altKey) this.setHud(prefs.hudHidden);
        else if ((e.key === "m" || e.key === "M") && !e.ctrlKey && !e.metaKey && !e.altKey) {
          this.sfx.setOn(!this.sfx.on);
          this.renderSoundBtn();
        }
        this.unlockSound();
      }, true);
      // browsers only let audio start after a click or key press on the page
      on(window, "pointerdown", () => this.unlockSound(), true);
      // drag the bar anywhere (double-click puts it back at the bottom)
      let drag = null;
      on(this.hud, "pointerdown", (e) => {
        if (e.button !== 0 || e.target.closest("button")) return;
        const r = this.hud.getBoundingClientRect();
        drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId };
        this.hud.setPointerCapture(e.pointerId);
        this.hud.classList.add("dragging");
        e.preventDefault();
      });
      on(this.hud, "pointermove", (e) => {
        if (drag && e.pointerId === drag.id) this.placeHud(e.clientX - drag.dx, e.clientY - drag.dy);
      });
      const endDrag = (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        drag = null;
        this.hud.classList.remove("dragging");
      };
      on(this.hud, "pointerup", endDrag);
      on(this.hud, "pointercancel", endDrag);
      on(this.hud, "dblclick", (e) => {
        if (!e.target.closest("button")) this.resetHud();
      });
      on(this.hud, "click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        const a = b.dataset.a;
        if (a === "close") stop();
        else if (a === "hide") this.setHud(false);
        else if (a === "sound") {
          if (this.sfx.on && this.sfx.blocked) this.sfx.resume();
          else this.sfx.setOn(!this.sfx.on);
          setTimeout(() => this.renderSoundBtn(), 60);
        }
        else if (a === "tour") this.setTour(!this.tour);
        else if (a === "finish") this.finish();
        else if (a === "replay") replay();
        else if (a === "speed") {
          this.speed = this.speed >= 3 ? 1 : this.speed + 1;
          b.textContent = this.speed + "\xD7";
          b.setAttribute("aria-label", \`Build speed \${this.speed}\xD7\`);
        }
      });
    }

    unlockSound() {
      if (this.dead || !this.sfx || !this.sfx.blocked) return;
      this.sfx.resume();
      setTimeout(() => this.renderSoundBtn(), 80);
    }

    renderSoundBtn() {
      const b = this.$('[data-a="sound"]');
      if (!b || !this.sfx) return;
      const tap = this.sfx.on && this.sfx.blocked;
      const key = this.sfx.on ? (tap ? "tap" : "on") : "off";
      if (b._k === key) return;
      b._k = key;
      b.classList.toggle("off", key === "off");
      b.classList.toggle("tap", tap);
      const waves = '<path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.6a6 6 0 0 1 0 8.8"/>';
      const mute = '<path d="M11 6l4 4M15 6l-4 4"/>';
      b.innerHTML = \`\${SPK_ICON}\${key === "off" ? mute : waves}</svg>\${tap ? "<span>Tap for sound</span>" : ""}\`;
      b.title = key === "off" ? "Sound off (M)" : "Sound on (M)";
      b.setAttribute("aria-label", tap ? "Tap for sound (M)" : b.title);
    }

    setTour(on) {
      this.tour = on;
      this.dwell = 0;
      if (!on) this.jump = null;
      const b = this.$('[data-a="tour"]');
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    }

    // ---------------------------------------------------------------- bands

    covered(a, b) {
      for (const k of this.bands) if (k.top <= a + 1 && k.bottom >= b - 1) return true;
      return false;
    }
    gapIn(a, b) {
      let y = a;
      for (const k of this.bands) {
        if (k.bottom <= y) continue;
        if (k.top > y + 1) return { top: y, bottom: Math.min(b, k.top) };
        y = Math.max(y, k.bottom);
        if (y >= b - 1) return null;
      }
      return y < b - 1 ? { top: y, bottom: b } : null;
    }
    addBand(list, top, bottom) {
      list.push({ top, bottom });
      list.sort((p, q) => p.top - q.top);
      const out = [];
      for (const k of list) {
        const l = out[out.length - 1];
        if (l && k.top <= l.bottom + 1) l.bottom = Math.max(l.bottom, k.bottom);
        else out.push({ ...k });
      }
      return out;
    }
    // the elements of every piece not yet built (waiting, or under way); the set is live:
    // pieces registered later add themselves through register()
    unbuilt() {
      const keep = new Set();
      for (const u of this.waiting) if (u.state === 0 && u.el && u.kind !== "guide") keep.add(u.el);
      for (const u of this.active) if (u.el && u.kind !== "guide") keep.add(u.el);
      return keep;
    }
    scannedCovers(a, b) {
      for (const k of this.scanned) if (k.top <= a + 1 && k.bottom >= b - 1) return true;
      return false;
    }

    // ---------------------------------------------------------------- units

    register(list) {
      const fresh = list.slice();
      for (const u of list) {
        this.units.push(u);
        // already on the page (an earlier sweep put it back): nothing to build
        if (this.stage.shown(u.el)) this.complete(u, true);
        else {
          this.waiting.push(u);
          if (this.sweep && this.sweep.keep && u.el) this.sweep.keep.add(u.el);
        }
      }
      try {
        this.findRepeats(fresh);
      } catch (err) {
        console.error("[swarmline] repeats", err);
      }
      try {
        this.findGuides(fresh);
      } catch (err) {
        console.error("[swarmline] guides", err);
      }
      this.waiting.sort((a, b) => (a.fixed !== b.fixed ? (a.fixed ? -1 : 1) : a.y - b.y || a.id - b.id));
    }

    // ---------------------------------------------------------------- repeats
    // Cards in a grid, rows in a list, items in a menu: build the first one, then
    // duplicate it into the next slot and edit only what differs.
    findRepeats(list) {
      if (!this.groups) {
        this.groups = new Map(); // parent element -> Map(signature -> group)
        this.roleOf = new WeakMap(); // component element -> "master" | job
        this.dupCount = 0;
      }
      const v = this.env.view();
      const top = this.env.top;
      const unitsIn = new Map();
      for (const u of list) {
        if (u.state !== 0 || u.fixed) continue;
        let e = u.el;
        for (let d = 0; e && e !== document.body && d < 9; d++, e = e.parentElement) {
          let a = unitsIn.get(e);
          if (!a) unitsIn.set(e, (a = []));
          a.push(u);
        }
      }
      const depth = (e) => {
        let d = 0;
        for (; e; e = e.parentElement) d++;
        return d;
      };
      const parents = [...new Set([...unitsIn.keys()].map((e) => e.parentElement).filter(Boolean))].sort((a, b) => depth(a) - depth(b));
      const ratio = (a, b) => Math.max(a, b) / Math.max(1, Math.min(a, b));
      const insideCopy = (e) => {
        for (let p = e; p; p = p.parentElement) {
          const r = this.roleOf.get(p);
          if (r && r !== "master") return true;
        }
        return false;
      };
      for (const P of parents) {
        if (P === document.body || P === document.documentElement || insideCopy(P)) continue;
        const buckets = new Map();
        for (const c of P.children) {
          const us = unitsIn.get(c);
          if (!us || !us.length || this.roleOf.has(c)) continue;
          // a lone line of text is typed, not duplicated, unless it's a short item in a row
          // (nav links, tags): headings, sentences and stacked lines are typed letter by letter
          const lone = us.length === 1 && us[0].kind === "text";
          if (lone && (c.textContent.trim().length > 24 || (us[0].fs || 16) >= 22)) continue;
          const r = c.getBoundingClientRect();
          if (r.width < 14 || r.height < 12 || r.height > v.h * 0.8 || r.width > v.w * 0.96) continue;
          if (getComputedStyle(c).translate !== "none") continue;
          const counts = {};
          for (const u of us) counts[u.kind] = (counts[u.kind] || 0) + 1;
          const sig = c.localName + "|" + (c.getAttribute("class") || "") + "|" + Object.keys(counts).sort().map((k) => k + counts[k]).join("");
          if (!buckets.has(sig)) buckets.set(sig, []);
          buckets.get(sig).push({ c, r, us, loose: us.length === 1 && us[0].kind === "text" });
        }
        let known = this.groups.get(P);
        if (!known) this.groups.set(P, (known = new Map()));
        for (const [sig, found] of buckets) {
          found.sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
          let g = known.get(sig);
          let rest = found;
          if (!g) {
            if (found.length < 2) continue;
            const m = found[0];
            if (m.loose && !found.slice(1).some((k) => Math.abs(k.r.top - m.r.top) < 6)) continue; // a column of lines: typed
            g = { master: m.c, masterUnits: m.us, mw: m.r.width, mh: m.r.height, mTop: m.r.top, copies: [], loose: m.loose };
            known.set(sig, g);
            this.roleOf.set(m.c, "master");
            rest = found.slice(1);
          }
          for (const k of rest) {
            if (ratio(k.r.height, g.mh) >= 1.8 || (!g.loose && ratio(k.r.width, g.mw) >= 1.6)) continue;
            if (g.loose && Math.abs(k.r.top - g.mTop) > 6) continue;
            if (k.us.some((u) => u.state !== 0)) continue;
            this.makeDup(g, k, v, top);
          }
        }
      }
    }

    // ---------------------------------------------------------------- guides
    // Text that lines up (three or more blocks sharing a left edge, or a row sharing a top)
    // gets a red guide pulled out of the ruler; the biggest of those texts is then typed a
    // little off and dragged onto the guide until it snaps.
    findGuides(list) {
      if (!this.guides) this.guides = [];
      if (this.guides.length >= 16) return;
      const texts = list.filter((u) => u.kind === "text" && u.state === 0 && !u.fixed && !u.inCopy && u.fs >= 13 && u.w > 30);
      const byX = new Map();
      for (const u of texts) {
        const k = Math.round(u.left0);
        if (!byX.has(k)) byX.set(k, []);
        byX.get(k).push(u);
      }
      let best = null;
      for (const [x, l] of byX) if (l.length >= 3 && (!best || l.length > best[1].length)) best = [x, l];
      if (best) {
        const top = Math.min(...best[1].map((m) => m.y));
        const members = best[1].filter((m) => m.y < top + 450).sort((a, b) => b.fs - a.fs).slice(0, 2);
        this.addGuide("x", best[0], members, Math.min(...members.map((m) => m.y)) - 30);
      }
      const byY = new Map();
      for (const u of texts) {
        const k = Math.round(u.y);
        if (!byY.has(k)) byY.set(k, []);
        byY.get(k).push(u);
      }
      let row = null;
      for (const [y, l] of byY) if (l.length >= 3 && (!row || l.length > row[1].length)) row = [y, l];
      if (row && this.guides.length < 16) {
        const m = row[1].find((u) => !u.snap);
        if (m) this.addGuide("y", row[0], [m], row[0] - 30);
      }
    }

    addGuide(axis, pos, members, gy) {
      // axis "x": pos is a screen x; axis "y": pos is a page y
      const g = { axis, pos, cur: pos, op: 0, flash: 0, dragging: false, vis: false, members, doneT: null };
      const job = {
        id: -(2e6 + this.guides.length), kind: "guide", g, el: document.documentElement, parent: null, fixed: false,
        state: 0, phase: 0, p: 0, typed: 0, step: 0, st: 0, y: gy, w: 1, h: 1, left0: 0, top0: 0,
        rad: [0, 0, 0, 0], lead: null, r: rand(-0.15, 0.15),
      };
      g.job = job;
      for (const m of members) m.snap = g;
      this.guides.push(g);
      this.waiting.push(job);
    }

    // a guide: to the ruler, wait for it, then pull the line out to where the text aligns
    stepGuide(u, T, dt) {
      const g = u.g;
      if (u.step === 0) {
        if (this.arrived(u, "from", dt)) u.step = 1;
      } else if (u.step === 1) {
        if (this.rulers.t > 0.95) {
          this.press(u);
          g.vis = true;
          g.dragging = true;
          g.op = 1;
          g.shownAt = this.time;
          u.step = 2;
        }
      } else if (u.step === 2) {
        if (this.arrived(u, "pull", dt)) {
          g.cur = g.pos;
          g.dragging = false;
          if (this.sfx && u.lead) this.sfx.place("guide", u.lead.x, u.lead.y, 1, 1, this.W, this.H, 0);
          u.step = 3;
          u.st = 0;
        }
      } else {
        u.st += T;
        if (u.st >= 0.25) {
          u.state = 2;
          this.release(u);
        }
      }
    }

    // move a text block off (or back onto) its true place
    setShift(u, x, y) {
      u.shx = x;
      u.shy = y;
      if (x || y) this.shiftEl(u.el, x, y);
      else this.unshift(u.el);
    }

    // while a text is dragged onto its guide it snaps once it's within 9px
    dragSnap(u) {
      const n = u.lead;
      const R = this.liveRect(u);
      if (!n || n.unit !== u || !R || !u.rel) return;
      const bx = R.x - (u.shx || 0);
      const by = R.y - (u.shy || 0);
      let h = n.x - (bx + u.rel[0]);
      let v = n.y - (by + u.rel[1]);
      const g = u.snap;
      const hit = (d, was) => {
        if (Math.abs(d) >= 9) return d;
        if (d !== 0 && was !== 0) {
          if (g.flash < 0.5 && this.sfx) this.sfx.snap(n.x, this.W);
          g.flash = 1;
        }
        return 0;
      };
      if (g.axis === "x") h = hit(h, u.shx || 0);
      else v = hit(v, u.shy || 0);
      this.setShift(u, h, v);
    }

    makeDup(g, k, v, top) {
      const job = {
        id: -(++this.dupCount), kind: "dup", el: k.c, group: g, parent: null, fixed: false,
        state: 0, phase: 0, p: 0, typed: 0, step: 0, st: 0, done: false,
        y: k.r.top - v.y + top, w: k.r.width, h: k.r.height, top0: k.r.top, left0: k.r.left,
        rad: [0, 0, 0, 0], lead: null, units: k.us,
      };
      this.roleOf.set(k.c, job);
      // what the copy shares with the original comes along with it; what differs is edited after
      const pathTo = (root, el) => {
        const p = [];
        for (let e = el; e && e !== root; e = e.parentElement) p.unshift([...e.parentElement.children].indexOf(e));
        return p;
      };
      const follow = (root, p) => {
        let e = root;
        for (const i of p) e = e && e.children[i];
        return e || null;
      };
      for (const u of k.us) {
        u.inCopy = job;
        const twin = follow(g.master, pathTo(k.c, u.el));
        let alike = !!twin && twin.localName === u.el.localName;
        if (alike && u.kind === "text") alike = twin.textContent.trim() === u.el.textContent.trim();
        else if (alike && u.kind === "media" && u.el.localName === "img") alike = (twin.currentSrc || twin.src) === (u.el.currentSrc || u.el.src);
        else if (alike && u.kind === "media" && u.el.localName === "svg") alike = twin.innerHTML.length === u.el.innerHTML.length;
        else if (alike && u.kind === "box") {
          const a = getComputedStyle(twin);
          const b = getComputedStyle(u.el);
          alike = sameColor(a.backgroundColor, b.backgroundColor) && sameColor(a.borderTopColor, b.borderTopColor) && a.backgroundImage === b.backgroundImage;
        }
        u.dupSame = alike;
        u.twinPath = pathTo(k.c, u.el);
      }
      g.copies.push(job);
      this.waiting.push(job);
    }

    // the duplicate can start once something to copy from is finished and on screen
    dupSource(job) {
      const g = job.group;
      const ready = [];
      if (g.masterUnits.every((u) => u.state === 2)) ready.push(g.master);
      for (const c of g.copies) if (c.done && c.state === 2 && c.units.every((x) => x.state === 2)) ready.push(c.el);
      if (!ready.length) return undefined; // not yet
      const D = job.el.getBoundingClientRect();
      let best = null;
      let bd = Infinity;
      for (const e of ready) {
        const r = e.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
        const d = Math.hypot(r.left - D.left, r.top - D.top);
        if (d < bd) {
          bd = d;
          best = e;
        }
      }
      return best; // null: nothing visible to copy from
    }

    // Move an element off its place without touching the layout. Elements in normal flow are
    // offset with relative positioning rather than a transform (no extra compositing layer
    // on text that is also clipped while it's typed). Already-positioned elements (sticky,
    // absolute, fixed) keep a translate, so their own left/top keep meaning what they did.
    shiftEl(el, x, y) {
      if (!this.shifted) this.shifted = new Map();
      let rec = this.shifted.get(el);
      if (!rec) {
        const rel = getComputedStyle(el).position === "static";
        const props = rel ? ["position", "left", "top"] : ["translate"];
        rec = { rel, prev: props.map((p) => [p, el.style.getPropertyValue(p), el.style.getPropertyPriority(p)]), v: "" };
        this.shifted.set(el, rec);
        if (rel) el.style.setProperty("position", "relative", "important");
      }
      const v = \`\${x.toFixed(1)}px \${y.toFixed(1)}px\`;
      if (rec.v === v) return; // unchanged: no style write, no relayout
      rec.v = v;
      if (rec.rel) {
        el.style.setProperty("left", x.toFixed(1) + "px", "important");
        el.style.setProperty("top", y.toFixed(1) + "px", "important");
      } else el.style.setProperty("translate", v, "important");
    }

    unshift(el) {
      const rec = this.shifted && this.shifted.get(el);
      if (!rec) return;
      for (const [p, val, pri] of rec.prev) {
        if (val) el.style.setProperty(p, val, pri);
        else el.style.removeProperty(p);
      }
      this.shifted.delete(el);
    }

    unshiftAll() {
      if (this.shifted) for (const el of [...this.shifted.keys()]) this.unshift(el);
      if (this.ghosts) for (const gh of [...this.ghosts]) this.dropGhost(gh);
    }

    // the duplicate, step by step: click the original, hold Alt, drag the copy out, let go
    stepDup(u, T, dt) {
      const n = u.lead;
      if (u.step === 0) {
        if (this.arrived(u, "grab", dt)) {
          this.press(u);
          u.step = 1;
          u.st = 0;
        }
        return;
      }
      u.st += T;
      if (u.step === 1 && u.st >= 0.07) {
        u.step = 15;
        u.st = 0;
        u.hold = rand(0.15, 0.3);
      } else if (u.step === 15 && u.st >= u.hold) {
        u.step = 2; // Alt down: the pointer shows it will copy
        u.st = 0;
      } else if (u.step === 2 && u.st >= 0.12) {
        const S = u.src.getBoundingClientRect();
        if (n) n.press = 1;
        // the copy looks exactly like the original while it's carried; the real element
        // takes its place on release and anything that differs is then typed in
        u.ghost = this.makeGhost(u.src, S);
        if (!u.ghost) for (const x of u.units) if (x.dupSame) this.reveal(x);
        u.step = 3;
        u.st = 0;
      } else if (u.step === 3) {
        if (this.arrived(u, "carry", dt)) {
          const edits = u.units.filter((x) => !x.dupSame && x.kind === "text");
          if (u.ghost && edits.length) this.holdGhost(u, edits);
          else {
            if (u.ghost) this.dropGhost(u.ghost);
            u.ghost = null;
          }
          for (const x of u.units) if (x.dupSame) this.complete(x, true);
          u.done = true; // now the differences can be edited in
          this.sound(u, "dup");
          u.step = 4;
          u.st = 0;
        }
      } else if (u.step === 4 && u.st >= 0.1) {
        u.step = 5;
        u.st = 0;
      } else if (u.step === 5 && u.st >= 0.35) {
        u.state = 2;
        this.release(u);
      }
    }

    // keep only the original's words of the copy on screen (over the real copy, whose own
    // words are still hidden); each is selected and retyped in turn
    holdGhost(u, edits) {
      const gh = u.ghost;
      const D = u.el.getBoundingClientRect();
      this.moveGhost(gh, D.left, D.top);
      gh.el.style.setProperty("box-shadow", "none", "important");
      for (const e of [gh.el, ...gh.el.querySelectorAll("*")]) e.removeAttribute(SHOWN);
      for (const x of edits) {
        let t = gh.el;
        for (const i of x.twinPath || []) t = t && t.children[i];
        if (!t) continue;
        for (const e of [t, ...t.querySelectorAll("*")]) e.setAttribute(SHOWN, "");
        x.ghostTwin = t;
      }
      (this.held || (this.held = new Set())).add(u);
    }

    // the old words go as the new ones are typed
    dropTwin(x) {
      const t = x.ghostTwin;
      if (!t) return;
      for (const e of [t, ...t.querySelectorAll("*")]) e.removeAttribute(SHOWN);
      x.ghostTwin = null;
      const job = x.inCopy;
      if (job && job.ghost && job.units.every((y) => y.dupSame || !y.ghostTwin)) {
        this.dropGhost(job.ghost);
        job.ghost = null;
        if (this.held) this.held.delete(job);
      }
    }

    abortDup(u) {
      if (u.ghost) this.dropGhost(u.ghost);
      u.ghost = null;
      for (const x of u.units) if (x.dupSame) this.complete(x, true);
      u.done = true;
      u.state = 2;
      this.release(u);
    }

    // the copy rides under the pointer (called after the pointers move, so it never lags)
    dragCopy(u) {
      const n = u.lead;
      if (!u.ghost || !n || n.unit !== u) return;
      this.moveGhost(u.ghost, n.x - u.grab[0], n.y - u.grab[1]);
    }

    // a look-alike of an element, as it looks right now, laid over the page
    makeGhost(src, S) {
      try {
        const el = src.cloneNode(true);
        el.setAttribute(GHOST, "");
        el.setAttribute(SHOWN, "");
        el.setAttribute("aria-hidden", "true");
        el.removeAttribute("id");
        for (const k of el.querySelectorAll("[id],[name],[autofocus]")) {
          k.removeAttribute("id");
          k.removeAttribute("name");
          k.removeAttribute("autofocus");
        }
        for (const v of el.querySelectorAll("video,audio")) {
          v.removeAttribute("autoplay");
          v.muted = true;
        }
        const set = (p, val) => el.style.setProperty(p, val, "important");
        set("position", "fixed");
        set("left", "0px");
        set("top", "0px");
        set("margin", "0");
        set("width", S.width + "px");
        set("height", S.height + "px");
        set("box-sizing", "border-box");
        set("translate", "none");
        set("transform", "none");
        set("transition", "none");
        set("animation", "none");
        set("pointer-events", "none");
        set("z-index", "2147483000");
        set("box-shadow", "0 12px 32px rgba(15,23,42,.18)");
        src.parentNode.insertBefore(el, src.nextSibling);
        // a transformed ancestor can move "fixed": measure and correct for it
        const r = el.getBoundingClientRect();
        const gh = { el, ox: -r.left, oy: -r.top };
        this.moveGhost(gh, S.left, S.top);
        (this.ghosts || (this.ghosts = new Set())).add(gh);
        return gh;
      } catch (_) {
        return null;
      }
    }

    moveGhost(gh, x, y) {
      const l = (x + gh.ox).toFixed(1);
      const t = (y + gh.oy).toFixed(1);
      if (gh.l === l && gh.t === t) return; // unchanged: no style write, no relayout
      gh.l = l;
      gh.t = t;
      gh.el.style.setProperty("left", l + "px", "important");
      gh.el.style.setProperty("top", t + "px", "important");
    }

    dropGhost(gh) {
      gh.el.remove();
      if (this.ghosts) this.ghosts.delete(gh);
    }

    // show a unit's element(s) as they are (a copy carries them along)
    reveal(x) {
      const st = this.stage;
      st.show(x.el);
      if (x.kind === "text") for (const f of x.flow) st.show(f);
      else if (x.kind === "media" || x.kind === "control") for (const k of x.el.querySelectorAll("*")) st.show(k);
    }

    complete(u, silent) {
      if (u.state === 2) return;
      if (u.kind === "guide") {
        this.release(u);
        u.state = 2;
        return;
      }
      if (u.shx || u.shy) this.setShift(u, 0, 0);
      if (u.ghostTwin) this.dropTwin(u);
      if (u.scaleWas) this.unscaleText(u);
      this.release(u);
      u.state = 2;
      u.p = 1;
      this.done++;
      const st = this.stage;
      if (u.kind === "text") {
        st.show(u.el);
        for (const f of u.flow) st.show(f);
        st.unclip(u.el);
      } else if (u.kind === "media" || u.kind === "control") {
        st.show(u.el);
        for (const k of u.el.querySelectorAll("*")) st.show(k);
      } else st.show(u.el);
    }

    liveRect(u) {
      const el = u.el;
      if (!el.isConnected) return null;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return null;
      return { x: r.left, y: r.top, w: r.width, h: r.height };
    }

    inView(u, v, top, pad = 0) {
      if (u.fixed) return true;
      const y = u.y - top + v.y;
      return y + u.h > v.y - pad && y < v.y + v.h + pad;
    }

    // a unit can start once the box it sits in has been drawn
    parentReady(u) {
      const p = u.parent;
      if (!p) return true;
      return p.state === 2 || (p.kind === "box" && p.state === 1 && p.phase >= 1);
    }

    // ---------------------------------------------------------------- frame

    frame(now) {
      if (this.dead) return;
      const dt = clamp((now - this.last) / 1000, 0, 0.05); // the first frame can be stamped before we started
      this.last = now;
      try {
        this.update(dt);
        this.draw();
        if (!this._hudT || now - this._hudT > 180) {
          this._hudT = now;
          this.updateHud();
          this.renderSoundBtn();
        }
      } catch (err) {
        console.error("[swarmline]", err);
        stop(true); // never leave a page hidden
        return;
      }
      if (!this.dead) this.raf = requestAnimationFrame((t) => this.frame(t));
    }

    update(dt) {
      this.time += dt;
      this.dt = dt;
      const env = this.env;
      const v = env.view();
      const top = env.top;
      const sdt = dt * this.speed;
      const st = this.stage;

      const moved = this.lastTop == null ? 0 : Math.abs(top - this.lastTop);
      this.lastTop = top;
      // the tour's own camera movement doesn't count as the reader scrolling
      const own = this.ownMove || 0;
      this.ownMove = 0;
      const inst = this.jump ? 0 : Math.max(0, moved - own - 0.5) / Math.max(dt, 0.001);
      this.speedPx += (inst - this.speedPx) * (1 - Math.exp(-dt / 0.12));
      const resting = !this.jump && this.speedPx < 45;
      this.restFor = resting ? this.restFor + dt : 0;

      // intro: the page fades into a blank canvas of its own colour
      if (this.intro < 1) {
        this.intro = Math.min(1, this.intro + dt / 0.75);
        if (this.intro >= 0.45 && !this.hidden) {
          this.hidden = true;
          st.hide();
        }
        if (this.intro > 0.3) this.hud.classList.add("on");
        if (this.intro < 1) return;
        if (this.sfx) this.sfx.start();
      }

      if (this.outro) {
        this.outro.t = Math.min(1, this.outro.t + dt / 1.1);
        if (this.outro.t >= 1 && !this.outro.off) {
          this.outro.off = true;
          this.cv.classList.add("off");
        }
        return;
      }

      this.stepReveals(dt);
      this.checkDeferred(dt, top, v);
      if (this.jump) {
        const J = this.jump;
        J.t += dt;
        const k = Math.min(1, J.t / J.dur);
        env.scrollTo(Math.round(J.from + (J.to - J.from) * easeSine(k)));
        if (k >= 1) this.jump = null;
      }

      // read the page ahead of the camera: two screens' worth at a time, so content is ready
      // before it rises into view; rescan where the page settles (lazy content appears late)
      const ahead = (this.cruise || 0) > 0 && !this.scannedCovers(top - v.h * 0.05, top + v.h * 1.2);
      // while the camera glides, "settled" means every quarter screen, not every pixel
      const drift = Math.abs((this.scanTop == null ? -1e9 : this.scanTop) - top);
      const settled = this.restFor > 0.12 && ((this.cruise || 0) > 0 ? drift > v.h * 0.25 : drift >= 1 || this.scanH !== env.height);
      if (ahead || settled) {
        this.scanTop = Math.round(top);
        this.scanH = env.height;
        const band = { top: top - v.h * 0.1, bottom: top + v.h * (ahead ? 2.2 : 1.1) };
        this.register(this.scanner.scan(band));
        this.scanned = this.addBand(this.scanned, band.top, band.bottom);
      }
      if (this.scannedCovers(top, top + v.h)) this.frontier = Math.max(this.frontier, top + v.h);

      // start work in reading order, a crew at a time
      // how much is waiting on screen (drives the tempo and how many hands come in)
      let avail = 0;
      for (const w of this.waiting) {
        if (w.state !== 0 || w.fixed) continue;
        const y = w.y - top + v.y;
        if (y > v.y + v.h) break;
        if (y + w.h > v.y) avail++;
      }
      this.avail = avail;
      const slots = Math.min(this.nibs.length, 5 + Math.floor(avail / 4) + Math.floor(this.speedPx / 40));
      let busy = 0;
      for (const u of this.active) if (!(u.kind === "box" && u.phase >= 1)) busy++;
      let started = 0;
      if (resting && this.waiting.length) {
        const keep = [];
        for (const u of this.waiting) {
          if (u.state !== 0) continue;
          if (u.kind !== "dup" && u.kind !== "guide" && st.shown(u.el)) {
            this.complete(u, true);
            continue;
          }
          let go = busy < slots && (u.fixed || u.y <= this.frontier) && this.parentReady(u) && (!u.inCopy || u.inCopy.done);
          if (go && u.snap && u.snap.job.state !== 2 && (u.snapWait = (u.snapWait || 0) + dt) < 1.6) go = false;
          // up to three copies of a group at once, each from the nearest finished one
          if (go && u.kind === "dup" && u.group.copies.filter((c) => c !== u && c.state === 1).length >= 3) go = false;
          if (go && u.kind === "dup") {
            const src = this.dupSource(u);
            // the original can't finish yet (part of it is still off screen) and nothing else
            // is happening: don't wait for it, build this copy by hand
            const stuck = src === undefined && (this.idleT || 0) > 0.6;
            if (src === undefined && !stuck) go = false;
            else if (stuck || src === null || !this.inView(u, v, top, 0)) {
              // nothing on screen to copy from: build this one by hand instead
              u.why = stuck ? "stuck" : src === null ? "no-source" : "off-screen";
              u.done = true;
              u.state = 2;
              for (const x of u.units) x.dupSame = false;
              continue;
            } else u.src = src;
          }
          if (!go) {
            keep.push(u);
            continue;
          }
          if (!this.inView(u, v, top, 40)) {
            this.complete(u, true); // scrolled past without being seen: it simply appears
            continue;
          }
          u.state = 1;
          u.phase = 0;
          u.p = 0;
          u.step = 0;
          u.st = 0;
          u.line = this.isLine(u);
          if (u.line) {
            u.bend = rand(-0.03, 0.03);
            u.off = [rand(14, 30), rand(10, 24)];
          }
          if (u.kind === "text" && u.snap && u.snap.vis) {
            // typed a little off, to be dragged onto its guide afterwards
            if (u.snap.axis === "x") this.setShift(u, rand(28, 64), rand(-8, 8));
            else this.setShift(u, rand(-8, 8), rand(18, 34) * (Math.random() < 0.5 ? -1 : 1));
          }
          if (u.kind !== "text" && u.kind !== "dup" && u.kind !== "guide") {
            u.swap = !!u.inCopy && !!u.inCopy.src && !u.dupSame && !u.line;
            u.jx = rand(-6, 6);
            // now and then the box's edges are pulled out as long guide lines while it's drawn
            u.edges = (u.kind === "box" || u.kind === "media") && !u.inCopy && u.w > 60 && u.h > 30 && Math.random() < 0.4;
          }
          if (u.kind === "text") {
            u.edit = !!u.inCopy && !!u.inCopy.src && !u.dupSame; // only a real copy is edited
            u.jx = rand(-5, 5);
            // big display type is typed at full size, letter by letter; now and then a mid-size
            // heading is typed small and then scaled up into place
            u.grow = !u.edit && u.mode !== "fade" && u.fs >= 28 && u.fs < 48 && u.h < 400 && Math.random() < 0.3;
          }
          if (u.kind === "dup") {
            const S = u.src.getBoundingClientRect();
            u.grab = [Math.min(S.width * 0.45, 70) + rand(-8, 8), Math.min(S.height * 0.45, 30) + rand(-4, 4)];
          }
          this.crew(u);
          this.active.push(u);
          busy++;
          started++;
        }
        this.waiting = keep;
      }
      // truly idle: the page is still, nothing is being built and nothing could start
      this.idleT = this.active.length || started || !resting ? 0 : (this.idleT || 0) + dt;

      // each piece is made by its cursor, step by step, at the swarm's tempo
      const T = dt * this.tempo;
      // rulers slide in while a guide is being pulled (and linger a moment)
      const R0 = this.rulers || (this.rulers = { t: 0, lastNeed: -10 });
      if (this.active.some((x) => x.kind === "guide" && x.state === 1)) R0.lastNeed = this.time;
      const rt = this.time - R0.lastNeed < 0.7 ? 1 : 0;
      R0.t += (rt - R0.t) * Math.min(1, dt * 10);
      if (Math.abs(rt - R0.t) < 0.002) R0.t = rt;
      for (const g of this.guides || []) {
        if (!g.vis) continue;
        if (g.flash > 0) g.flash = Math.max(0, g.flash - dt * 1.5);
        if (g.dragging || g.op <= 0) continue;
        const busyM = g.members.some((m) => m.state === 1);
        if (g.members.every((m) => m.state === 2)) g.doneT = g.doneT == null ? this.time : g.doneT;
        if ((g.doneT != null && this.time - g.doneT > 1.2) || (this.time - g.shownAt > 7 && !busyM)) g.op = Math.max(0, g.op - dt * 1.2);
      }
      for (const u of this.active) {
        if (u.state !== 1) continue;
        if (!this.inView(u, v, top, 80)) {
          // scrolled away mid-job: it simply appears
          if ((u.offT = (u.offT || 0) + dt) > 0.6) {
            if (u.kind === "dup") this.abortDup(u);
            else this.complete(u, true);
          }
          continue;
        }
        u.offT = 0;
        // watchdog: an element that collapsed or vanished mid-job (or any job that stalls)
        // never holds up the build: it simply appears and the swarm moves on
        u.age = (u.age || 0) + dt;
        if ((u.noRect || 0) > 0.5 || u.age > 20) {
          if (u.kind === "dup") this.abortDup(u);
          else this.complete(u, true);
          continue;
        }
        if (u.kind === "dup") this.stepDup(u, T, dt);
        else if (u.kind === "guide") this.stepGuide(u, T, dt);
        else if (u.line) this.stepLine(u, T, dt);
        else if (u.kind === "text") this.stepText(u, T, dt);
        else if (u.kind === "glyph") this.stepGlyph(u, T, dt);
        else this.stepShape(u, T, dt);
      }
      if (this.active.some((u) => u.state === 2)) this.active = this.active.filter((u) => u.state !== 2);

      // a finished stretch of the page: everything still hidden there (backgrounds of plain
      // wrappers, decoration) fades in gently, top to bottom
      if (this.sweep) {
        const s = this.sweep;
        s.p = Math.min(1, s.p + sdt / s.dur);
        const edge = s.vTop + (s.vBottom - s.vTop) * easeInOut(s.p) + 60; // in the coordinates it started in
        while (s.i < s.items.length && s.items[s.i].y <= edge) {
          const it = s.items[s.i++];
          if (st.shown(it.el) || within(it.el, s.keep)) continue;
          if (it.el.querySelector(\`[\${SHOWN}]\`)) st.show(it.el); // has built content inside: no fade
          else st.fadeIn(it.el, 300);
        }
        if (s.p >= 1) {
          for (; s.i < s.items.length; s.i++) if (!within(s.items[s.i].el, s.keep)) st.show(s.items[s.i].el);
          this.bands = this.addBand(this.bands, s.top, s.bottom);
          this.sweep = null;
        }
      } else if (resting && this.restFor > 0.08) {
        const vt = top;
        const vb = Math.min(env.height, top + v.h);
        const gap = this.gapIn(vt, vb);
        if (gap && this.scannedCovers(vt, vb)) {
          // everything above the first unfinished piece is done: sweep that part in
          let first = gap.bottom;
          for (const u of this.waiting) {
            if (u.state !== 0 || u.fixed) continue;
            if (u.y >= gap.bottom) break;
            if (u.y + u.h > gap.top && u.y >= vt - 2) first = Math.min(first, u.y);
          }
          for (const u of this.active) {
            if (u.fixed || u.kind === "guide" || (u.kind === "box" && u.phase >= 1)) continue;
            if (u.y + u.h > gap.top && u.y < gap.bottom) first = Math.min(first, u.y);
          }
          const bottom = Math.min(first, gap.bottom);
          if (bottom >= gap.bottom - 1 || bottom - gap.top >= 120) {
            const sTop = gap.top - top + v.y;
            const sBottom = bottom - top + v.y;
            const keep = this.unbuilt();
            const items = this.scanner.leftovers(Math.max(0, sTop - 2), sBottom + 2, keep);
            this.sweep = { top: gap.top, bottom, vTop: sTop, vBottom: sBottom, p: 0, i: 0, items, keep, dur: items.length ? 0.6 : 0.2 };
          }
        }
      }

      // tour: the end, or keep the camera moving
      const viewDone = !this.sweep && !this.gapIn(top, Math.min(env.height, top + v.h));
      const atEnd = top >= env.maxTop() - 1;
      if (viewDone && !this.jump && atEnd && this.covered(0, env.height)) {
        this.cruise = 0;
        this.dwell += dt;
        if (this.dwell > 0.5) this.finish();
        return;
      }
      if (!this.tour || this.jump || this.time < (this.userHold || 0)) {
        this.cruise = 0;
        this.dwell = 0;
        return;
      }
      if (reduced() || atEnd) {
        // reduced motion: screen by screen; at the bottom: back to anything skipped above
        this.cruise = 0;
        if (viewDone && resting) {
          this.dwell += dt * this.speed;
          if (this.dwell > 0.12) {
            this.dwell = 0;
            const gap = atEnd ? this.gapIn(0, env.height) : null;
            const to = gap ? clamp(gap.top, 0, env.maxTop()) : Math.min(env.maxTop(), top + v.h * 0.82);
            if (to !== top) {
              if (reduced()) env.scrollTo(to);
              else this.jump = { from: top, to, t: 0, dur: clamp(0.4 + Math.abs(to - top) / 2600, 0.5, 1.1) / Math.sqrt(this.speed) };
            }
          }
        } else this.dwell = 0;
        return;
      }
      this.dwell = 0;
      this.cruiseStep(dt, top, v, viewDone);
    }

    // The camera glides on continuously: it creeps while there's work on screen (so the page
    // is built as it rises), never leaves unfinished work behind, and hurries on once the
    // screen is done. Its speed is eased, so it never stops and starts with a jolt.
    cruiseStep(dt, top, v, viewDone) {
      const env = this.env;
      // what is still to be built on screen, and how much of it is in the part you're reading
      let pending = 0;
      let upper = 0;
      let first = Infinity;
      const mid = top + v.h * 0.6;
      const count = (u) => {
        pending++;
        if (u.y < mid) upper++;
        first = Math.min(first, u.y);
      };
      for (const u of this.waiting) {
        if (u.state !== 0 || u.fixed) continue;
        if (u.y > top + v.h) break;
        if (u.y + u.h > top) count(u);
      }
      for (const u of this.active) {
        if (u.fixed || u.kind === "guide" || (u.kind === "box" && u.phase >= 1)) continue;
        if (u.y + u.h > top && u.y < top + v.h) count(u);
      }
      const sp = Math.sqrt(this.speed);
      let want;
      if (!pending && viewDone) want = 1150 * sp; // the whole screen is finished: on to the next, quickly
      else if (!upper) want = 620 * sp; // the section you're reading is done: hurry the next one up
      else want = clamp(150 - upper * 6, 34, 150) * sp; // building here: creep, so it's built as it rises
      // something here is still animating in: slow down, but only for a moment per screen
      if (this.deferHold) {
        if (this.holdAt == null || Math.abs(top - this.holdAt) > v.h * 0.6) {
          this.holdAt = top;
          this.holdUsed = 0;
        }
        if (this.holdUsed < 1.2) {
          this.holdUsed += dt;
          want = Math.min(want, 90 * sp);
        }
      }
      const c = this.cruise || 0;
      this.cruise = c + (want - c) * (1 - Math.exp(-dt * (want > c ? 1.4 : 3.2)));
      // never leave unfinished work behind: a hard limit that shrinks as the first unfinished
      // piece nears the top, so the camera brakes in time (smoothly: the limit falls off gradually)
      if (first < Infinity) this.cruise = Math.min(this.cruise, Math.max(0, (first - top - v.h * 0.2) * 2.2));
      if (this.cruise < 1.5 && want < 1.5) this.cruise = 0;
      // a float camera, so slow speeds don't stall on whole pixels
      if (this.camY == null || Math.abs(this.camY - top) > 3) this.camY = top;
      if (!this.cruise) return;
      const max = env.maxTop();
      const next = Math.min(max, this.camY + this.cruise * dt);
      if (next <= this.camY) return;
      // the camera keeps its fraction, the page scrolls in whole pixels: fractional scroll
      // offsets every frame can wedge the compositor on heavy pages (WebGL, video)
      this.camY = next;
      const y = Math.round(next);
      if (y === Math.round(top)) return;
      this.ownMove = Math.abs(y - top);
      env.scrollTo(y);
    }

    // ---- how each kind of piece is made (steps run at the swarm's tempo)

    sound(u, kind) {
      const R = this.liveRect(u);
      if (this.sfx && R) this.sfx.place(kind, R.x + R.w / 2, R.y + R.h / 2, R.w, R.h, this.W, this.H, u.fs || 16);
    }

    // boxes, image frames and form fields: crosshair to the corner, press, drag, let go, fill
    stepShape(u, T, dt) {
      const st = this.stage;
      if (u.step === 0) {
        if (this.arrived(u, "to", dt)) {
          this.press(u);
          u.st = 0;
          if (u.swap) {
            u.step = 3;
            u.hold = rand(0.1, 0.18);
          } else u.step = 2;
        }
      } else if (u.step === 2) {
        if (this.arrived(u, "drag", dt)) {
          const R = this.liveRect(u);
          const n = u.lead;
          if (R && n && n.unit === u && u.endRel && (u.endRel[0] < R.w - 0.5 || u.endRel[1] < R.h - 0.5)) {
            // a box bigger than the screen: the rest of it stretches out after the drag
            u.dw0 = clamp(n.x - R.x, 0, R.w);
            u.dh0 = clamp(n.y - R.y, 0, R.h);
            u.step = 25;
            u.ext = 0;
          } else {
            u.step = 3;
            u.hold = rand(0.18, 0.3);
          }
          u.st = 0;
        }
      } else if (u.step === 25) {
        u.ext = Math.min(1, (u.ext || 0) + T / 0.5);
        if (u.ext >= 1) {
          u.step = 3;
          u.st = 0;
          u.hold = rand(0.18, 0.3);
        }
      } else if (u.step === 3) {
        u.st += T;
        if (u.st >= u.hold) {
          u.phase = 1;
          if (u.kind === "box") st.fadeIn(u.el, 260);
          else {
            st.show(u.el);
            for (const k of u.el.querySelectorAll("*")) st.show(k);
            this.scanIn(u);
          }
          this.sound(u, u.swap ? "restyle" : u.kind === "box" ? "rect" : "image");
          u.step = 4;
          u.st = 0;
        }
      } else {
        u.st += T;
        if (u.st >= (u.kind === "box" ? 0.35 : 0.5)) this.complete(u);
      }
    }

    // text: click (or drag a text box), then type beside a parked I-beam; big headings grow
    stepText(u, T, dt) {
      const st = this.stage;
      const n = u.lead;
      if (u.step === 0) {
        if (!this.arrived(u, "to", dt)) return;
        this.press(u);
        u.st = 0;
        if (u.edit) u.step = 10;
        else {
          const R = this.liveRect(u);
          const tb = R && this.textBox(u, R);
          u.step = !tb || (tb.w < 140 && tb.h < tb.lh * 1.6) ? 1 : 2;
        }
        return;
      }
      if (u.step === 10) {
        // editing a copy: a double-click selects the words
        u.st += T;
        if (u.st >= 0.08) {
          this.press(u);
          u.step = 11;
          u.st = 0;
          u.hold = rand(0.2, 0.35);
        }
        return;
      }
      if (u.step === 11 || u.step === 1) {
        u.st += T;
        if (u.st >= (u.step === 1 ? 0.07 : u.hold)) this.beginTyping(u);
        return;
      }
      if (u.step === 2) {
        if (this.arrived(u, "ghost", dt)) this.beginTyping(u);
        return;
      }
      if (u.step === 3) {
        // an uneven human rhythm, quicker on long passages; on its own clock (not the swarm's
        // tempo), and big type slow enough to watch every letter arrive
        const N = u.total;
        const fsz = u.fs || 16;
        const size = fsz >= 34 ? 3.2 : fsz >= 24 ? 2.2 : fsz >= 18 ? 1.4 : 1;
        const k = clamp(70 / Math.max(1, N), 0.06, 1) * size;
        u.budget = (u.budget || 0) + dt * this.speed * 1.9;
        let i = Math.floor(u.typed);
        const i0 = i;
        while (i < N && u.budget > 0) {
          let d = rand(0.012, 0.04);
          if (Math.random() < 0.16) d += rand(0, 0.03);
          if (u.lineEnds.has(i + 1)) d += 0.1;
          if (Math.random() < 0.025) d += rand(0.08, 0.2);
          u.budget -= d * k;
          i++;
        }
        u.typed = i;
        if (i > i0 && this.sfx && n) this.sfx.key(n.x, this.W, n.id, i - i0, 0);
        if (u.mode !== "fade" && i !== i0) st.clip(u.el, this.typedPath(u, i)); // only when a letter was added
        if (i >= N) {
          u.step = 4;
          u.st = 0;
        }
        return;
      }
      if (u.step === 4) {
        u.st += T;
        if (u.st >= 0.12) {
          this.sound(u, u.edit ? "edit" : "text");
          u.step = u.grow ? 5 : 6;
          u.st = 0;
          u.gi = 0;
        }
        return;
      }
      if (u.step === 5) {
        u.st += T;
        if (u.st >= 0.06) {
          u.st = 0;
          this.scaleText(u, u.gsteps[u.gi] / u.fs);
          u.gi++;
          if (this.sfx && n) this.sfx.grow(u.gi, n.x, this.W);
          if (u.gi >= u.gsteps.length) {
            u.step = 6;
            u.st = -0.15;
          }
        }
        return;
      }
      if (u.step === 6) {
        u.st += T;
        if (u.st >= (u.edit ? 0.3 : 0.2)) {
          if (u.snap && u.snap.vis && (u.shx || u.shy)) {
            u.step = 20;
            u.st = 0;
          } else this.complete(u);
        }
        return;
      }
      // onto the guide: grab, nudge until it snaps, settle
      if (u.step === 20) {
        if (this.arrived(u, "grab", dt)) {
          this.press(u);
          u.step = 21;
        }
        return;
      }
      if (u.step === 21) {
        if (this.arrived(u, "nudge", dt)) {
          u.step = 22;
          u.st = 0;
        }
        return;
      }
      if (u.step === 22) {
        u.st += T;
        if (u.st >= 0.1) u.step = 23;
        return;
      }
      if (u.step === 23) {
        if (this.arrived(u, "settle", dt)) {
          this.setShift(u, 0, 0);
          u.step = 24;
          u.st = 0;
        }
        return;
      }
      u.st += T;
      if (u.st >= 0.25) this.complete(u);
    }

    beginTyping(u) {
      const st = this.stage;
      const n = u.lead;
      this.dropTwin(u);
      u.phase = 1;
      u.step = 3;
      u.budget = 0;
      if (u.grow) {
        u.gsteps = [24, 32, 40, 48, 56, 64, 72, 88, 104].filter((x) => x < u.fs && x > 18).concat([u.fs]);
        this.scaleText(u, Math.min(1, 18 / u.fs));
      }
      st.show(u.el);
      for (const f of u.flow) st.show(f);
      if (u.mode === "fade") this.colorIn(u);
      else st.clip(u.el, this.typedPath(u, 0));
      u.lineEnds = new Set();
      let c = 0;
      for (const L of u.lines) {
        c += L.edges.length;
        u.lineEnds.add(c);
      }
      const R = this.liveRect(u);
      if (R && n && n.unit === u) {
        const tb = this.textBox(u, R);
        u.park = u.edit ? [n.x - tb.x, n.y - tb.y] : [n.x - tb.x + rand(-30, 10), n.y - tb.y + rand(10, 30)];
      } else u.park = [0, 0];
    }

    scaleText(u, s) {
      const el = u.el;
      if (!u.scaleWas) u.scaleWas = [el.style.getPropertyValue("scale"), el.style.getPropertyPriority("scale"), el.style.getPropertyValue("transform-origin"), el.style.getPropertyPriority("transform-origin")];
      if (s >= 0.999) {
        this.unscaleText(u);
        return;
      }
      u.curScale = s;
      el.style.setProperty("transform-origin", "0 0", "important");
      el.style.setProperty("scale", String(s), "important");
    }

    unscaleText(u) {
      const w = u.scaleWas;
      u.curScale = 1;
      if (!w) return;
      const el = u.el;
      if (w[0]) el.style.setProperty("scale", w[0], w[1]);
      else el.style.removeProperty("scale");
      if (w[2]) el.style.setProperty("transform-origin", w[2], w[3]);
      else el.style.removeProperty("transform-origin");
      u.scaleWas = null;
    }

    // icons: a click, and it's there
    stepGlyph(u, T, dt) {
      if (u.step === 0) {
        if (this.arrived(u, "to", dt)) {
          this.press(u);
          u.step = 1;
          u.st = 0;
        }
      } else if (u.step === 1) {
        u.st += T;
        if (u.st >= 0.07) {
          u.phase = 1;
          this.stage.fadeIn(u.el, 200);
          u.step = 2;
          u.st = 0;
        }
      } else {
        u.st += T;
        if (u.st >= 0.2) this.complete(u);
      }
    }

    // dividers and rules: the pen tool, one click at each end
    stepLine(u, T, dt) {
      if (u.step === 0) {
        if (this.arrived(u, "to", dt)) {
          this.press(u);
          u.placed = 1;
          u.step = 1;
          u.st = 0;
        }
      } else if (u.step === 1) {
        u.st += T;
        if (u.st >= 0.07) u.step = 2;
      } else if (u.step === 2) {
        if (this.arrived(u, "to-end", dt)) {
          this.press(u);
          u.placed = 2;
          u.step = 3;
          u.st = 0;
          u.hold = 0.07 + rand(0.04, 0.12);
        }
      } else if (u.step === 3) {
        u.st += T;
        if (u.st >= u.hold) u.step = 4;
      } else if (u.step === 4) {
        if (this.arrived(u, "away", dt)) {
          u.step = 5;
          u.st = 0;
        }
      } else {
        u.st += T;
        if (u.st >= 0.3) {
          u.phase = 1;
          this.stage.fadeIn(u.el, 200);
          this.sound(u, "line");
          this.complete(u);
        }
      }
    }

    // the clip that shows a text element's first n letters (element-local px)
    typedPath(u, n) {
      let d = "";
      let left = n;
      for (let i = 0; i < u.lines.length; i++) {
        const L = u.lines[i];
        if (left <= 0) break;
        const k = Math.min(left, L.edges.length);
        left -= k;
        const x0 = Math.min(L.x, 0) - 4;
        const right = k >= L.edges.length ? L.x + L.w + 6 : L.edges[k - 1] + 0.5;
        const y0 = L.y - 3;
        let h = L.h + 6;
        // tight line-height: stop halfway into the next line, so its letters don't peek through
        const N = u.lines[i + 1];
        if (N && N.y < L.y + L.h && N.x < L.x + L.w && N.x + N.w > L.x) h = Math.min(h, (L.y + L.h + N.y) / 2 - y0);
        d += \`M\${(x0).toFixed(1)} \${y0.toFixed(1)}H\${right.toFixed(1)}V\${(y0 + h).toFixed(1)}H\${x0.toFixed(1)}Z\`;
      }
      for (const k of u.keep || []) d += \`M\${k.x.toFixed(1)} \${k.y.toFixed(1)}H\${(k.x + k.w).toFixed(1)}V\${(k.y + k.h).toFixed(1)}H\${k.x.toFixed(1)}Z\`;
      return d ? \`path('\${d}')\` : "path('M0 0Z')";
    }

    // where the caret sits after n letters (element-local px)
    caretAt(u, n) {
      let left = Math.floor(n);
      for (const L of u.lines) {
        if (left <= L.edges.length) return { x: left ? L.edges[left - 1] : L.x, y: L.y, h: L.h };
        left -= L.edges.length;
      }
      const L = u.lines[u.lines.length - 1];
      return { x: L.x + L.w, y: L.y, h: L.h };
    }

    colorIn(u) {
      try {
        const c = getComputedStyle(u.el).color;
        u.el.animate([{ color: "transparent", WebkitTextFillColor: "transparent" }, { color: c, WebkitTextFillColor: c }], { duration: 500 / this.speed, easing: "ease-out" });
      } catch (_) {}
    }

    scanIn(u) {
      try {
        // live media (video, canvas, embeds) simply appears: animating its clip or opacity
        // can lock up Chrome's renderer (a WebGL canvas, a playing video under a scroll)
        if (this.stage.live(u.el)) return;
        // the wipe is stepped from our own frame loop, not a clip-path animation: Chrome runs
        // those on the compositor, and one under a page scrolling every frame can wedge it
        const side = u.kind === "control";
        this.reveals.push({ el: u.el, side, t: 0, dur: (u.kind === "media" ? 620 : 360) / 1000 / this.speed });
        this.stage.clip(u.el, side ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)");
        if (!side) u.el.animate([{ opacity: 0.6 }, {}], { duration: 620 / this.speed, easing: "ease-out" });
      } catch (_) {}
    }
    checkDeferred(dt, top, v) {
      const D = this.scanner.deferred;
      if (!D.size) {
        this.deferHold = false;
        return;
      }
      this.deferT = (this.deferT || 0) - dt;
      if (this.deferT > 0) return;
      this.deferT = 0.25;
      let hold = false;
      let dirty = false;
      const here = [];
      let n = 0;
      for (const [el, d] of D) {
        if (++n > 600) break;
        if (!el.isConnected) {
          D.delete(el);
          continue;
        }
        const r = el.getBoundingClientRect();
        if (r.bottom <= v.y || r.top >= v.y + v.h * 0.9) continue;
        if (d.at == null) d.at = this.time;
        here.push([el, d, r]);
        if (d.dirty) dirty = true;
      }
      const found = [];
      if (here.length && (dirty || this.time - (this.deferPeekAt || 0) > 1.5)) {
        this.deferPeekAt = this.time;
        this.stage.peek(() => {
          for (const [el, d, r] of here) {
            d.dirty = false;
            const c = getComputedStyle(el);
            if (c.visibility === "visible" && parseFloat(c.opacity) >= 0.04 && r.width >= 2 && r.height >= 2) {
              const y0 = r.top - v.y + top;
              found.push({ top: y0 - 4, bottom: y0 + r.height + 4 });
              D.delete(el);
            }
          }
        });
      }
      for (const [el, d] of here) {
        if (!D.has(el)) continue;
        if (this.time - d.at < 2.2) hold = hold || d.likely;
        else D.delete(el); // still hidden after a good look: not meant to show yet
      }
      this.deferHold = hold;
      for (const band of found) this.register(this.scanner.scan(band));
    }

    stepReveals(dt) {
      if (!this.reveals.length) return;
      let n = 0;
      for (const r of this.reveals) {
        r.t += dt;
        const k = Math.min(1, r.t / r.dur);
        if (k >= 1 || !r.el.isConnected) {
          this.stage.unclip(r.el);
          continue;
        }
        const left = ((1 - easeInOut(k)) * 100).toFixed(2) + "%";
        this.stage.clip(r.el, r.side ? \`inset(0 \${left} 0 0)\` : \`inset(0 0 \${left} 0)\`);
        this.reveals[n++] = r;
      }
      this.reveals.length = n;
    }

    finish() {
      if (this.outro || this.dead) return;
      this.jump = null;
      this.outro = { t: 0, at: performance.now() };
      this.cv.classList.add("off"); // the page is live: clicks go straight through
      this.unshiftAll();
      if (this.sfx) this.sfx.finale();
      this.secs = (this.outro.at - this.startedAt) / 1000;
      // the rest of the page comes back at once, gently
      const leftover = [];
      for (const u of this.units) if (u.state !== 2) this.complete(u, true);
      this.stage.peek(() => {
        for (const el of document.body ? document.body.getElementsByTagName("*") : []) if (!this.stage.shown(el) && el !== this.host) leftover.push(el);
      });
      this.stage.restore();
      for (const el of leftover.slice(0, 600)) {
        try {
          const r = el.getBoundingClientRect();
          if (r.bottom > 0 && r.top < innerHeight && !el.firstElementChild && !LIVE_MEDIA.has(el.localName)) el.animate([{ opacity: 0 }, {}], { duration: 450 });
        } catch (_) {}
      }
      this.$('[data-a="tour"]').hidden = true;
      this.$('[data-a="speed"]').hidden = true;
      this.$('[data-a="finish"]').hidden = true;
      this.$('[data-a="replay"]').hidden = false;
      this.updateHud(true);
    }

    // ---------------------------------------------------------------- the swarm
    // How the cursors move and how each piece is made follow the feel of Swarm Rebuild
    // (Dhvanil Patel, after Joel Califa's Swarm), used with permission: quick hand-like
    // moves with a slight sideways bend, a tempo that rises with the backlog, crosshair
    // drags, typing beside a parked I-beam, pen-tool lines, Alt-drag copies, spare cursors
    // that wander and slip off-screen, and a boids orbit around your pointer at the end.

    makeNibs() {
      const n = reduced() ? 8 : 32;
      const first = reduced() ? 8 : 18;
      for (let i = 0; i < n; i++) {
        const fast = Math.random() < 0.25;
        this.nibs.push({
          id: i, color: CURSOR_COLORS[i % CURSOR_COLORS.length], name: CREW[i % CREW.length],
          x: i < first ? this.W / 2 + rand(-60, 60) : -80, y: i < first ? this.H / 2 + rand(-40, 40) : this.H / 2,
          vx: 0, vy: 0, angle: 0, press: 0, shape: "arrow", unit: null, mv: null, wander: null,
          idleFor: 0, leaving: false, away: i >= first, vis: 0, born: 0.3 + i * 0.012,
          speed: fast ? rand(1000, 1500) : rand(300, 750),
          force: fast ? rand(3500, 6000) : rand(700, 1800),
          spin: fast ? rand(2.2, 3.4) : rand(0.8, 1.8),
          curl: rand(-1, 1), orbit: rand(70, 170),
        });
      }
      this.tv = { x: 0, y: 0 };
      this.spawnT = 0;
      this.tempo = 2.1;
      this.avail = 0;
    }

    present() {
      return this.nibs.filter((n) => !n.away);
    }

    // bring a cursor in from the nearest side of the screen
    spawn(n, nearX) {
      const left = nearX != null ? nearX < this.W / 2 : Math.random() < 0.5;
      n.away = false;
      n.leaving = false;
      n.x = left ? -40 : this.W + 40;
      n.y = this.H * rand(0.2, 0.8);
      n.vx = 0;
      n.vy = 0;
      n.mv = null;
      n.wander = null;
      n.idleFor = 0;
      n.vis = 1;
    }

    crew(u) {
      const r = u.el.getBoundingClientRect();
      let pool = this.nibs.filter((n) => !n.away && !n.unit);
      if (!pool.length) {
        const out = this.nibs.find((n) => n.away);
        if (out) {
          this.spawn(out, r.left);
          pool = [out];
        }
      }
      if (!pool.length) return;
      const d = (n) => Math.hypot(n.x - r.left, n.y - r.top) + (n.leaving ? 400 : 0);
      pool.sort((a, b) => d(a) - d(b));
      const n = pool[0];
      n.unit = u;
      n.mv = null;
      n.wander = null;
      n.leaving = false;
      n.idleFor = 0;
      u.lead = n;
      u.color = n.color;
    }

    release(u) {
      if (!u.lead) return;
      for (const n of this.nibs) {
        if (n.unit !== u) continue;
        n.unit = null;
        n.mv = null;
        n.wander = null;
        n.idleFor = 0;
        n.shape = "arrow";
      }
      u.lead = null;
    }

    // ---- moves: the curve of a hand moving a pointer

    go(n, key, p, o = {}) {
      if (n.mv && n.mv.key === key) return;
      const d = Math.hypot(p[0] - n.x, p[1] - n.y);
      n.mv = {
        key, x0: n.x, y0: n.y, t: 0, done: d < 0.5, drag: !!o.drag,
        dur: clamp(0.12 + Math.sqrt(d) * 0.021, 0.14, 0.9) / (o.speed || 1),
        bend: (o.bend != null ? o.bend : (Math.random() < 0.5 ? -1 : 1) * rand(0.04, 0.14)) * Math.min(d, 600),
      };
    }

    advance(n, p, dt) {
      const m = n.mv;
      if (!m) return;
      if (m.done) {
        n.x = p[0];
        n.y = p[1];
        return;
      }
      m.t += dt * this.tempo;
      const k = Math.min(1, m.t / m.dur);
      const e = m.drag || k < 0.15 ? easeInOut(k) : easeOut(k);
      const dx = p[0] - m.x0;
      const dy = p[1] - m.y0;
      const L = Math.hypot(dx, dy) || 1;
      const off = Math.sin(Math.PI * e) * m.bend;
      n.x = m.x0 + dx * e + (-dy / L) * off;
      n.y = m.y0 + dy * e + (dx / L) * off;
      if (k >= 1) {
        m.done = true;
        n.x = p[0];
        n.y = p[1];
      }
    }

    // has the unit's cursor finished the given leg? (no cursor: a short pause stands in)
    arrived(u, key, dt) {
      const n = u.lead;
      if (!n || n.unit !== u) return (u.noLead = (u.noLead || 0) + dt) > 0.2;
      return !!(n.mv && n.mv.key === key && n.mv.done);
    }

    // a click: the pointer dips
    press(u) {
      const n = u.lead;
      if (!n) return;
      n.press = 1;
      if (this.sfx) this.sfx.press(n.x, this.W);
    }

    // where a huge box's drag ends so the cursor doesn't leave the screen
    dragEnd(R) {
      const right = this.W;
      const bot = this.H;
      const x = R.x + R.w > right - 16 ? Math.max(R.x + Math.min(R.w, 40), right - 30) : R.x + R.w;
      const y = R.y + R.h > bot - 16 ? Math.max(R.y + Math.min(R.h, 40), bot - 40) : R.y + R.h;
      return [Math.min(x, R.x + R.w), Math.min(y, R.y + R.h)];
    }

    // the text block's box on screen (follows a growing heading's scale)
    textBox(u, R) {
      const s = u.curScale || 1;
      const L0 = u.lines[0];
      const L1 = u.lines[u.lines.length - 1];
      const lx = Math.min(...u.lines.map((L) => L.x));
      const rx = Math.max(...u.lines.map((L) => L.x + L.w));
      return { x: R.x + lx * s, y: R.y + L0.y * s, w: (rx - lx) * s, h: (L1.y + L1.h - L0.y) * s, lh: L0.h * s };
    }

    isLine(u) {
      return u.kind === "box" && ((u.h <= 4 && u.w >= 24) || (u.w <= 4 && u.h >= 24));
    }

    // the leg a unit's cursor is on: where it's headed, how, and which tool it shows
    legOf(n, u, R) {
      const W = this.W;
      const H = this.H;
      const cl = (x, y) => [clamp(x, 4, W - 4), clamp(y, 4, H - 4)];
      if (u.kind === "dup") {
        const S = u.src.getBoundingClientRect();
        if (u.step <= 2) return { key: "grab", p: cl(S.left + u.grab[0], S.top + u.grab[1]), shape: u.step === 2 ? "dup" : "arrow" };
        const D = u.el.getBoundingClientRect();
        return { key: "carry", p: [D.left + u.grab[0], D.top + u.grab[1]], shape: u.step === 3 ? "dup" : "arrow", o: { speed: 0.6, drag: true } };
      }
      if (u.line) {
        const horiz = u.w >= u.h;
        const a = horiz ? cl(R.x, R.y + R.h / 2) : cl(R.x + R.w / 2, R.y);
        const b = horiz ? cl(R.x + R.w, R.y + R.h / 2) : cl(R.x + R.w / 2, R.y + R.h);
        if (u.step <= 1) return { key: "to", p: a, shape: "pen-add" };
        if (u.step <= 3) return { key: "to-end", p: b, shape: "pen", o: { bend: u.bend } };
        return { key: "away", p: [b[0] + u.off[0], b[1] + u.off[1]], shape: u.step === 4 ? "pen" : "arrow", o: { speed: 1.4 } };
      }
      if ((u.kind === "box" || u.kind === "media" || u.kind === "control") && u.swap) {
        const p = cl(R.x + Math.min(R.w * 0.5, 60) + u.jx, R.y + Math.min(R.h * 0.5, 30));
        return { key: "to", p, shape: "arrow" };
      }
      if (u.kind === "box" || u.kind === "media" || u.kind === "control") {
        if (u.step === 0) return { key: "to", p: cl(R.x, R.y), shape: "cross" };
        if (!u.endRel) {
          const e = this.dragEnd(R);
          u.endRel = [e[0] - R.x, e[1] - R.y];
        }
        return { key: "drag", p: [R.x + u.endRel[0], R.y + u.endRel[1]], shape: u.step === 2 ? "cross" : "arrow", o: { speed: 0.75, drag: true, bend: 0 } };
      }
      if (u.kind === "guide") {
        const top = this.env.top;
        const vy = this.env.view().y;
        const from = u.g.axis === "x" ? [10, H * (0.45 + u.r)] : [W * 0.3 + u.r * 200, 10];
        const tool = u.g.axis === "x" ? "ew" : "ns";
        if (u.step <= 1) return { key: "from", p: from, shape: u.step === 1 ? tool : "arrow" };
        const to = u.g.axis === "x" ? [u.g.pos, from[1] + 40] : [from[0] + 30, u.g.pos - top + vy];
        return { key: "pull", p: to, shape: u.step === 2 ? tool : "arrow", o: { speed: 0.55, drag: true } };
      }
      if (u.kind === "text" && u.step >= 20) {
        const tb = this.textBox(u, R);
        if (!u.rel) u.rel = [tb.x - R.x + Math.min(tb.w * 0.4, 60) + rand(-6, 6), tb.y - R.y + Math.min(tb.h * 0.5, 22)];
        const bx = R.x - (u.shx || 0);
        const by = R.y - (u.shy || 0);
        const p = [bx + u.rel[0], by + u.rel[1]];
        if (u.step === 20) return { key: "grab", p: [R.x + u.rel[0], R.y + u.rel[1]], shape: "arrow" };
        if (u.step === 21) {
          if (!u.over) u.over = u.snap.axis === "x" ? [-rand(2, 5), rand(-6, 6)] : [rand(-6, 6), -rand(2, 5)];
          return { key: "nudge", p: [p[0] + u.over[0], p[1] + u.over[1]], shape: "arrow", o: { speed: 0.6, drag: true } };
        }
        if (u.step === 22) return { key: "nudge", p: [n.x, n.y], shape: "arrow" };
        return { key: "settle", p, shape: "arrow", o: { speed: 2 } };
      }
      if (u.kind === "text") {
        const tb = this.textBox(u, R);
        if (u.step === 0) {
          if (u.edit) return { key: "to", p: cl(tb.x + Math.min(tb.w * 0.5, 50) + u.jx, tb.y + Math.min(tb.lh, tb.h) * 0.55), shape: "arrow" };
          return { key: "to", p: cl(tb.x, tb.y), shape: "cross" };
        }
        if (u.step === 2) return { key: "ghost", p: [tb.x + tb.w, tb.y + Math.min(tb.h, tb.lh)], shape: "cross", o: { speed: 0.9, drag: true, bend: 0 } };
        if (u.step >= 3 && u.park) return { key: "park", p: [tb.x + u.park[0], tb.y + u.park[1]], shape: u.step === 3 ? "ibeam" : "arrow", o: { speed: 1.5 } };
        return { key: "to", p: [n.x, n.y], shape: u.edit ? "arrow" : "cross" };
      }
      // icons
      return { key: "to", p: cl(R.x + R.w / 2, R.y + R.h / 2), shape: "arrow" };
    }

    // ---- the spare cursors: a boids orbit (before the build, and around your pointer after)

    follow(dt, list, target, scale = 1) {
      const m = this.mouse;
      const o = target;
      const time = this.time;
      if (m && this.lastM && dt > 0) {
        const k = Math.min(1, dt * 18);
        this.tv.x += ((m.x - this.lastM.x) / dt - this.tv.x) * k;
        this.tv.y += ((m.y - this.lastM.y) / dt - this.tv.y) * k;
      }
      this.lastM = m ? { x: m.x, y: m.y } : null;
      const R = 135 * scale * (1 + 0.18 * Math.sin(time * 0.55));
      const swirl = Math.tanh(Math.cos(time * 0.11) * 3);
      const want = [];
      for (const c of list) {
        const vx = c.x - o.x;
        const vy = c.y - o.y;
        const d = Math.hypot(vx, vy) || 0.01;
        const nx = vx / d;
        const ny = vy / d;
        const ang = Math.atan2(vy, vx);
        const off = (c.orbit - 120) * 0.55 * scale;
        const rr = R * (1 + 0.3 * Math.sin(3 * ang + time * 0.7)) + off;
        const tang = 300 * (0.7 + c.spin * 0.2) * swirl;
        const rad = clamp((rr - d) * 4, -2600, 1400);
        const far = Math.min(1, Math.max(0, (d - rr) / 600));
        want.push([-ny * tang + nx * rad - ny * c.curl * 400 * far, nx * tang + ny * rad + nx * c.curl * 400 * far]);
      }
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        let ax = 0;
        let ay = 0;
        let wsum = 0;
        for (let j = 0; j < list.length; j++) {
          if (j === i) continue;
          const q = list[j];
          const d = Math.hypot(q.x - c.x, q.y - c.y);
          if (d > 90) continue;
          const w = 1 - d / 90;
          ax += q.vx * w;
          ay += q.vy * w;
          wsum += w;
        }
        let [fx, fy] = want[i];
        if (wsum > 0) {
          fx = fx * 0.7 + (ax / wsum) * 0.3;
          fy = fy * 0.7 + (ay / wsum) * 0.3;
        }
        const dist = Math.max(0, Math.hypot(c.x - o.x, c.y - o.y) - 180 * scale);
        const maxV = c.speed * (1.3 + Math.min(3.2, dist / 90));
        const L = Math.hypot(fx, fy);
        if (L > maxV) {
          fx *= maxV / L;
          fy *= maxV / L;
        }
        let gx = (fx - c.vx) * 6;
        let gy = (fy - c.vy) * 6;
        const maxF = c.force * (1.4 + Math.min(5, dist / 50));
        const G = Math.hypot(gx, gy);
        if (G > maxF) {
          gx *= maxF / G;
          gy *= maxF / G;
        }
        c.vx += gx * dt;
        c.vy += gy * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
      }
      // your own pointer pushes them aside
      const R0 = 48;
      if (m)
        for (const c of list) {
          const vx = c.x - m.x;
          const vy = c.y - m.y;
          const d = Math.hypot(vx, vy) || 0.01;
          if (d >= R0) continue;
          const nx = vx / d;
          const ny = vy / d;
          c.x = m.x + nx * R0;
          c.y = m.y + ny * R0;
          const rel = (c.vx - this.tv.x) * nx + (c.vy - this.tv.y) * ny;
          if (rel < 0) {
            c.vx -= nx * rel * 1.6;
            c.vy -= ny * rel * 1.6;
          }
          c.vx += nx * 260;
          c.vy += ny * 260;
        }
      // in flight a pointer leans into its heading
      for (const c of list) {
        if (Math.hypot(c.vx, c.vy) < 30) continue;
        const d = ((((Math.atan2(c.vy, c.vx) * 180) / Math.PI + 128 - c.angle + 540) % 360) + 360) % 360 - 180;
        c.angle += d * Math.min(1, dt * 8);
      }
    }

    flockTarget() {
      if (this.mouse) return { x: this.mouse.x, y: this.mouse.y };
      const t = this.time;
      return { x: this.W * (0.5 + 0.28 * Math.sin(t * 0.37)), y: this.H * (0.5 + 0.25 * Math.sin(t * 0.53 + 1)) };
    }

    stepSwarm(rects) {
      const dt = this.dt;
      const W = this.W;
      const H = this.H;
      for (const n of this.nibs) n.vis = this.time < n.born ? 0 : Math.min(1, n.vis + dt / 0.3);
      const here = this.present();
      // the swarm works faster when there's a lot to do or the reader is moving
      this.tempo = clamp(1.4 + this.speedPx / 900 + (this.avail / Math.max(1, here.length)) * 0.35, 1.4, 3) * this.speed;

      // before the build and after it: everyone orbits (after: around your pointer)
      if (this.intro < 1 || this.outro) {
        if (this.outro) {
          this.spawnT -= dt;
          const out = this.nibs.find((n) => n.away);
          if (out && this.spawnT <= 0 && !reduced()) {
            this.spawn(out);
            this.spawnT = 0.04;
          }
        }
        const list = this.present();
        for (const n of list) {
          n.mv = null;
          n.shape = "arrow";
          n.press = Math.max(0, n.press - dt * 6);
        }
        this.follow(dt, list, this.outro ? this.flockTarget() : { x: W / 2, y: H / 2 }, this.outro ? 1 : 0.7);
        return;
      }

      // bring in more hands when work piles up
      this.spawnT -= dt;
      const busy = here.filter((n) => n.unit).length;
      const want = clamp(7 + Math.floor(this.speedPx / 40) + Math.floor(this.avail / 3), 7, this.nibs.length);
      if (here.length < want && this.avail > here.length - busy && this.spawnT <= 0) {
        const out = this.nibs.find((n) => n.away);
        if (out) {
          this.spawn(out);
          this.spawnT = 0.035;
        }
      }

      for (const n of this.nibs) {
        if (n.away) continue;
        const ox = n.x;
        const oy = n.y;
        n.press = Math.max(0, n.press - dt * 6);
        if (n.angle !== 0) n.angle = Math.abs(n.angle) < 0.5 ? 0 : n.angle * (1 - Math.min(1, dt * 10));
        const R = n.unit && rects.get(n.unit);
        if (R) {
          const L = this.legOf(n, n.unit, R);
          this.go(n, L.key, L.p, L.o);
          this.advance(n, L.p, dt);
          n.shape = L.shape;
          n.idleFor = 0;
        } else {
          // nothing to do: wander a little, and slip away if there are plenty of hands
          n.shape = "arrow";
          n.idleFor += dt;
          if (!n.leaving && !n.unit && n.idleFor > 2.5 && this.present().length > 8) {
            n.leaving = true;
            n.mv = null;
          }
          if (n.leaving) {
            const p = [n.x > W / 2 ? W + 60 : -60, n.y];
            if (!n.mv || n.mv.key !== "leave") {
              n.mv = null;
              this.go(n, "leave", p, { speed: 0.8 });
              n.leaveTo = p;
            }
            this.advance(n, n.leaveTo, dt);
            if (n.mv.done) {
              n.away = true;
              n.leaving = false;
              n.mv = null;
            }
          } else {
            const w = n.wander;
            if (!w || (n.mv && n.mv.done && w.wait <= 0) || !n.mv) {
              const p = [rand(W * 0.17, W * 0.83), rand(H * 0.2, H * 0.8)];
              n.wander = { p, wait: rand(0.4, 1.4), key: "w" + Math.random() };
              this.go(n, n.wander.key, p, { speed: 0.35 });
            } else if (n.mv && n.mv.done) w.wait -= dt;
            this.advance(n, n.wander.p, dt);
          }
        }
        n.vx = (n.x - ox) / Math.max(dt, 1e-3);
        n.vy = (n.y - oy) / Math.max(dt, 1e-3);
      }
    }

    // ---- cursors: Swarmline's own set, tip (hotspot) on the point it works
    drawSwarm(g, alpha) {
      const fade = this.outro && reduced() ? 1 - easeInOut(this.outro.t) : 1;
      for (const n of this.nibs) {
        if (n.away) continue;
        const a = alpha * n.vis * fade;
        if (a < 0.02) continue;
        this.drawCursor(g, n, a);
      }
      g.globalAlpha = 1;
    }

    drawCursor(g, n, a) {
      const P = this.cursorPaths || (this.cursorPaths = {
        arrow: new Path2D("M4.5 3.2 L4.5 21 L9.1 16.9 L12.3 23.9 L15.9 22.3 L12.8 15.4 L19.2 15.3 Z"),
        hi: new Path2D("M6.3 7.4 L6.3 14.6"),
        pencil: new Path2D("M3.2 3.2 L9 4.9 L20.6 16.5 L16.5 20.6 L4.9 9 Z"),
        tip: new Path2D("M3.2 3.2 L6.6 4.2 L4.2 6.6 Z"),
        band: new Path2D("M17.6 13.5 L13.5 17.6"),
        cross: new Path2D("M12 2.5 V8.5 M12 15.5 V21.5 M2.5 12 H8.5 M15.5 12 H21.5"),
        ibeam: new Path2D("M8.5 4.2 H15.5 M12 4.2 V19.8 M8.5 19.8 H15.5"),
        plus: new Path2D("M21.5 18.9 V24.1 M18.9 21.5 H24.1"),
        ew: new Path2D("M6.5 8.5 L3 12 L6.5 15.5 M17.5 8.5 L21 12 L17.5 15.5 M3.5 12 H20.5"),
      });
      const HOTS = { arrow: [4.5, 3.2], dup: [4.5, 3.2], pen: [3.2, 3.2], "pen-add": [3.2, 3.2], cross: [12, 12], ibeam: [12, 12], ew: [12, 12], ns: [12, 12] };
      const sh = HOTS[n.shape] ? n.shape : "arrow";
      const [hx, hy] = HOTS[sh];
      const s = 1.08 * (1 - n.press * 0.12);
      const c = n.color;
      g.save();
      g.globalAlpha = a;
      g.translate(n.x, n.y);
      g.rotate((n.angle * Math.PI) / 180);
      g.scale(s, s);
      g.translate(-hx, -hy);
      g.lineJoin = "round";
      g.lineCap = "round";
      g.shadowColor = "rgba(15,23,42,0.32)";
      g.shadowBlur = 2.5;
      g.shadowOffsetY = 2;
      const badge = () => {
        g.beginPath();
        g.arc(21.5, 21.5, 5.2, 0, TAU);
        g.fillStyle = c;
        g.fill();
        g.strokeStyle = "#fff";
        g.lineWidth = 1.5;
        g.stroke();
        g.lineWidth = 1.6;
        g.stroke(P.plus);
      };
      if (sh === "arrow" || sh === "dup") {
        g.fillStyle = c;
        g.fill(P.arrow);
        g.shadowColor = "transparent";
        g.strokeStyle = "#fff";
        g.lineWidth = 1.6;
        g.stroke(P.arrow);
        g.globalAlpha = a * 0.45;
        g.lineWidth = 1.2;
        g.stroke(P.hi);
        g.globalAlpha = a;
        if (sh === "dup") badge();
      } else if (sh === "pen" || sh === "pen-add") {
        g.fillStyle = c;
        g.fill(P.pencil);
        g.shadowColor = "transparent";
        g.strokeStyle = "#fff";
        g.lineWidth = 1.6;
        g.stroke(P.pencil);
        g.fillStyle = "#fff";
        g.fill(P.tip);
        g.lineWidth = 1.3;
        g.stroke(P.band);
        if (sh === "pen-add") badge();
      } else if (sh === "cross") {
        g.strokeStyle = "#fff";
        g.lineWidth = 4;
        g.stroke(P.cross);
        g.shadowColor = "transparent";
        g.strokeStyle = c;
        g.lineWidth = 1.8;
        g.stroke(P.cross);
        g.beginPath();
        g.arc(12, 12, 1.9, 0, TAU);
        g.fillStyle = c;
        g.fill();
        g.strokeStyle = "#fff";
        g.lineWidth = 1.2;
        g.stroke();
      } else if (sh === "ew" || sh === "ns") {
        if (sh === "ns") {
          g.translate(12, 12);
          g.rotate(Math.PI / 2);
          g.translate(-12, -12);
        }
        g.strokeStyle = "#fff";
        g.lineWidth = 4.2;
        g.stroke(P.ew);
        g.shadowColor = "transparent";
        g.strokeStyle = c;
        g.lineWidth = 2;
        g.stroke(P.ew);
      } else {
        g.strokeStyle = "#fff";
        g.lineWidth = 4;
        g.stroke(P.ibeam);
        g.shadowColor = "transparent";
        g.strokeStyle = c;
        g.lineWidth = 1.9;
        g.stroke(P.ibeam);
      }
      g.restore();
    }

    // ---------------------------------------------------------------- drawing

    draw() {
      const g = this.g;
      const { W, H, dpr } = this;
      const v = this.env.view();
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.globalCompositeOperation = "source-over";
      g.globalAlpha = 1;
      g.clearRect(0, 0, W, H);
      if (this.outro && this.outro.off) {
        if (reduced()) return;
        this.stepSwarm(new Map());
        this.drawSwarm(g, 1);
        return;
      }

      // intro: a wash of the page's own colour covers it while it's cleared
      if (this.intro < 1) {
        const k = this.intro < 0.45 ? easeOut(this.intro / 0.45) : 1 - easeInOut((this.intro - 0.45) / 0.55);
        g.globalAlpha = k;
        g.fillStyle = this.pageBg;
        g.fillRect(0, 0, W, H);
        g.globalAlpha = 1;
      }

      const rects = new Map();
      const top = this.env.top;
      for (const u of this.active) {
        if (!this.inView(u, v, top, 60)) continue;
        const R = this.liveRect(u);
        if (R) {
          rects.set(u, R);
          u.noRect = 0;
        } else u.noRect = (u.noRect || 0) + this.dt; // collapsed or gone: noted, the watchdog decides
      }
      this.stepSwarm(rects); // pointers first, so a shape being dragged sits exactly under its pointer
      if (this.held) {
        for (const j of this.held) {
          if (!j.ghost) continue;
          const D = j.el.getBoundingClientRect();
          this.moveGhost(j.ghost, D.left, D.top);
        }
      }
      for (const u of this.active) {
        if (u.state !== 1) continue;
        if (u.kind === "dup" && u.step === 3) this.dragCopy(u);
        else if (u.kind === "guide" && u.step === 2 && u.lead) u.g.cur = u.g.axis === "x" ? u.lead.x : u.lead.y + top - v.y;
        else if (u.kind === "text" && u.step >= 21 && u.step <= 23) this.dragSnap(u);
      }
      this.selRects = [];
      for (const u of this.active) {
        const R = rects.get(u);
        if (R) this.mark(g, u, R);
      }
      this.drawGuides(g, v, top);
      this.drawRulers(g, v, top);
      const sheetA = this.intro < 1 ? clamp((this.intro - 0.3) / 0.5, 0, 1) : 1;
      this.drawSwarm(g, sheetA);
    }

    roundPath(g, x, y, w, h, r) {
      g.beginPath();
      if (g.roundRect && r && r.some((k) => k > 0.5)) g.roundRect(x, y, w, h, r);
      else g.rect(x, y, w, h);
    }

    // red alignment guides, glowing for a moment when something snaps to them
    drawGuides(g, v, top) {
      for (const gd of this.guides || []) {
        if (!gd.vis || gd.op <= 0) continue;
        g.save();
        g.globalAlpha = gd.op;
        g.strokeStyle = MEASURE;
        g.lineWidth = 1 + gd.flash;
        if (gd.flash > 0) {
          g.shadowColor = MEASURE;
          g.shadowBlur = 2 + gd.flash * 3;
        }
        g.beginPath();
        if (gd.axis === "x") {
          const x = Math.round(gd.cur) + 0.5;
          g.moveTo(x, 0);
          g.lineTo(x, this.H);
        } else {
          const y = Math.round(gd.cur - top + v.y) + 0.5;
          g.moveTo(0, y);
          g.lineTo(this.W, y);
        }
        g.stroke();
        g.restore();
      }
    }

    // rulers: page coordinates along the top and left, the selection's span in blue,
    // a guide's position in red; they slide in while a guide is pulled out
    drawRulers(g, v, top) {
      const t = this.rulers ? this.rulers.t : 0;
      if (t <= 0.001) return;
      const W = this.W;
      const H = this.H;
      const RS = 20;
      const off = (t - 1) * RS;
      g.save();
      g.font = \`500 9px \${SANS}\`;
      g.textBaseline = "alphabetic";
      // top
      g.save();
      g.translate(0, off);
      g.fillStyle = "#171923";
      g.fillRect(0, 0, W, RS);
      g.fillStyle = "#2D3140";
      g.fillRect(0, RS - 1, W, 1);
      for (const r of this.selRects) {
        g.fillStyle = rgba(INK, 0.16);
        g.fillRect(r.x, 0, r.w, RS - 1);
      }
      g.strokeStyle = "#4A5064";
      g.lineWidth = 1;
      g.beginPath();
      for (let c = 0; c < W; c += 50) {
        const x = Math.round(c) + 0.5;
        g.moveTo(x, c % 100 === 0 ? 13 : 16);
        g.lineTo(x, RS);
      }
      g.stroke();
      g.fillStyle = "#8C93A6";
      for (let c = 100; c < W; c += 100) g.fillText(String(c), c + 3, 11);
      for (const r of this.selRects) {
        g.fillStyle = "#6E9BFF";
        g.fillText(String(Math.round(r.x)), r.x + 3, 11);
      }
      for (const gd of this.guides || []) {
        if (!gd.dragging || gd.axis !== "x") continue;
        g.fillStyle = MEASURE;
        g.fillRect(Math.round(gd.cur), 0, 1, RS);
        g.fillText(String(Math.round(gd.cur)), gd.cur + 4, 11);
      }
      g.restore();
      // left
      g.save();
      g.translate(off, 0);
      g.fillStyle = "#171923";
      g.fillRect(0, 0, RS, H);
      g.fillStyle = "#2D3140";
      g.fillRect(RS - 1, 0, 1, H);
      for (const r of this.selRects) {
        g.fillStyle = rgba(INK, 0.16);
        g.fillRect(0, r.y, RS - 1, r.h);
      }
      const page = (y) => y - top + v.y; // page y -> screen y
      const y0 = Math.floor((top - v.y) / 50) * 50;
      g.strokeStyle = "#4A5064";
      g.beginPath();
      for (let c = y0; page(c) < H; c += 50) {
        const y = Math.round(page(c)) + 0.5;
        g.moveTo(c % 100 === 0 ? 13 : 16, y);
        g.lineTo(RS, y);
      }
      g.stroke();
      g.fillStyle = "#8C93A6";
      for (let c = Math.ceil(y0 / 100) * 100; page(c) < H; c += 100) {
        const y = page(c);
        if (y < RS + 4) continue;
        g.save();
        g.translate(11, y - 3);
        g.rotate(-Math.PI / 2);
        g.fillText(String(c), 0, 0);
        g.restore();
      }
      for (const gd of this.guides || []) {
        if (!gd.dragging || gd.axis !== "y") continue;
        g.fillStyle = MEASURE;
        g.fillRect(0, Math.round(page(gd.cur)), RS, 1);
      }
      g.restore();
      // corner
      g.globalAlpha = t;
      g.fillStyle = "#171923";
      g.fillRect(0, 0, RS, RS);
      g.restore();
    }

    // a selection: a crisp 1px box, square corner handles and the size under it
    sel(g, x, y, w, h, col, handles, badge) {
      // while the rulers are out, dotted lines run from the selection to each ruler
      const rt = this.rulers ? this.rulers.t : 0;
      if (handles && col === INK) (this.selRects || (this.selRects = [])).push({ x, y, w, h });
      if (handles && rt > 0.05 && w > 0 && h > 0) {
        g.save();
        g.globalAlpha = rt;
        g.strokeStyle = INK;
        g.lineWidth = 1;
        g.setLineDash([2, 2]);
        g.beginPath();
        const my = Math.round(y + h / 2) + 0.5;
        const mx = Math.round(x + w / 2) + 0.5;
        if (x > 20) {
          g.moveTo(20, my);
          g.lineTo(x, my);
        }
        if (y > 20) {
          g.moveTo(mx, 20);
          g.lineTo(mx, y);
        }
        g.stroke();
        g.restore();
      }
      g.save();
      g.strokeStyle = col;
      g.lineWidth = 1;
      g.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, Math.max(0, Math.round(w)), Math.max(0, Math.round(h)));
      if (handles) {
        g.fillStyle = "#fff";
        for (const [hx, hy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) {
          g.fillRect(Math.round(hx - 3.5), Math.round(hy - 3.5), 7, 7);
          g.strokeRect(Math.round(hx - 3.5) + 0.5, Math.round(hy - 3.5) + 0.5, 6, 6);
        }
      }
      g.restore();
      if (badge && w > 0) this.badge(g, \`\${Math.round(w)} \xD7 \${Math.round(h)}\`, x + w / 2, y + h + 8, col);
    }

    badge(g, text, cx, ty, col) {
      g.save();
      g.font = \`600 11px \${SANS}\`;
      const tw = g.measureText(text).width;
      const bw = tw + 8;
      const bx = Math.round(clamp(cx - bw / 2, 2, this.W - bw - 2));
      const by = Math.round(ty > this.H - 70 ? ty - 40 : ty);
      g.fillStyle = col;
      this.roundPath(g, bx, by, bw, 16, [2, 2, 2, 2]);
      g.fill();
      g.fillStyle = "#fff";
      g.textBaseline = "middle";
      g.fillText(text, bx + 4, by + 8.5);
      g.restore();
    }

    // what a designer sees while each piece is made
    mark(g, u, R) {
      const { x, y, w, h } = R;
      if (u.kind === "guide") return;
      if (u.kind === "dup") {
        if (!u.src || !u.step) return;
        const S = u.src.getBoundingClientRect();
        const q = (u.step === 3 && u.ghost ? u.ghost.el : u.el).getBoundingClientRect(); // fresh: the copy moved this frame
        const C = { x: q.left, y: q.top, w: q.width, h: q.height };
        if (u.step <= 2) this.sel(g, S.left, S.top, S.width, S.height, INK, true, true);
        else if (u.step === 3) {
          this.sel(g, S.left, S.top, S.width, S.height, MEASURE, false, false);
          this.sel(g, C.x, C.y, C.w, C.h, MEASURE, false, false);
          this.measure(g, { x: S.left, y: S.top, w: S.width, h: S.height }, C);
        } else if (u.step >= 5) this.sel(g, C.x, C.y, C.w, C.h, INK, true, true);
        return;
      }
      if (u.line) {
        const n = u.lead;
        const horiz = u.w >= u.h;
        const a = horiz ? [x, y + h / 2] : [x + w / 2, y];
        const b = horiz ? [x + w, y + h / 2] : [x + w / 2, y + h];
        if (!u.placed) return;
        const pts = u.placed >= 2 ? [a, b] : [a];
        const tail = u.placed === 1 && n && n.unit === u ? [n.x, n.y] : null;
        g.save();
        g.strokeStyle = INK;
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(a[0], a[1]);
        if (tail) g.lineTo(tail[0], tail[1]);
        else if (pts[1]) g.lineTo(pts[1][0], pts[1][1]);
        g.stroke();
        for (const p of pts) {
          g.beginPath();
          g.arc(p[0], p[1], 3.6, 0, TAU);
          g.fillStyle = "#fff";
          g.fill();
          g.stroke();
        }
        g.restore();
        return;
      }
      if ((u.kind === "box" || u.kind === "media" || u.kind === "control") && u.swap) {
        if (u.step >= 3) this.sel(g, x, y, w, h, INK, true, true);
        return;
      }
      if (u.kind === "box" || u.kind === "media" || u.kind === "control") {
        if (!u.step) return;
        let dw = w;
        let dh = h;
        if (u.step === 2) {
          const n = u.lead;
          if (n && n.unit === u) {
            dw = clamp(n.x - x, 0, w);
            dh = clamp(n.y - y, 0, h);
          } else {
            dw = 0;
            dh = 0;
          }
        } else if (u.step === 25) {
          const e = easeOut(clamp(u.ext || 0, 0, 1));
          dw = u.dw0 + (w - u.dw0) * e;
          dh = u.dh0 + (h - u.dh0) * e;
        }
        if (u.phase === 0) {
          // the shape being drawn, before the real one fills in
          g.save();
          // a big background frame stays see-through, so what is already built on top still shows
          if (u.kind === "media" && u.step >= 3) this.placeholder(g, x, y, w, h, w * h > this.W * this.H * 0.12 ? 0.4 : 0.94);
          else {
            g.fillStyle = this.dark ? "rgba(255,255,255,0.08)" : "rgba(20,24,40,0.06)";
            g.fillRect(x, y, dw, dh);
          }
          g.restore();
        }
        if (u.edges && u.phase === 0 && dw > 2 && dh > 2) this.edgeGuides(g, x, y, dw, dh);
        this.sel(g, x, y, dw, dh, INK, true, true);
        return;
      }
      if (u.kind === "text") {
        if (!u.step) return;
        const tb = this.textBox(u, R);
        if (u.step === 11) {
          g.save();
          g.fillStyle = rgba(INK, 0.28);
          g.fillRect(tb.x - 1, tb.y, tb.w + 2, tb.h);
          g.restore();
          this.sel(g, tb.x - 2, tb.y - 2, tb.w + 4, tb.h + 4, INK, false, false);
          return;
        }
        if (u.step === 2) {
          const n = u.lead;
          const gw = n && n.unit === u ? Math.max(0, n.x - tb.x) : 0;
          const gh = n && n.unit === u ? Math.max(0, n.y - tb.y) : 0;
          this.sel(g, tb.x, tb.y, gw, gh, INK, true, true);
          return;
        }
        if (u.step === 3) {
          // typing: a frame round the text and the caret
          this.sel(g, tb.x - 2, tb.y - 2, tb.w + 4, tb.h + 4, INK, false, false);
          if (u.phase === 1) {
            const s = u.curScale || 1;
            const c = this.caretAt(u, u.typed);
            g.fillStyle = INK;
            g.fillRect(Math.round(x + c.x * s + 1), y + c.y * s + 1, Math.max(1.5, Math.min(2.5, (u.fs * s) / 18)), c.h * s - 2);
          }
          return;
        }
        if (u.step >= 4) this.sel(g, tb.x - 2, tb.y - 2, tb.w + 4, tb.h + 4, INK, true, u.step < 20);
        return;
      }
      if (u.kind === "glyph" && u.step >= 1) this.sel(g, x - 2, y - 2, w + 4, h + 4, INK, true, false);
    }

    // the gap between two shapes, the way a design tool shows it while you drag
    measure(g, a, b) {
      const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      let p0;
      let p1;
      if (oy > 0) {
        const yy = Math.max(a.y, b.y) + oy / 2;
        const [l, r] = a.x < b.x ? [a, b] : [b, a];
        if (r.x - (l.x + l.w) <= 0) return;
        p0 = [l.x + l.w, yy];
        p1 = [r.x, yy];
      } else if (ox > 0) {
        const xx = Math.max(a.x, b.x) + ox / 2;
        const [t, d] = a.y < b.y ? [a, b] : [b, a];
        if (d.y - (t.y + t.h) <= 0) return;
        p0 = [xx, t.y + t.h];
        p1 = [xx, d.y];
      } else return;
      const gap = Math.round(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]));
      g.save();
      g.strokeStyle = MEASURE;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(p0[0], p0[1]);
      g.lineTo(p1[0], p1[1]);
      g.stroke();
      g.restore();
      const horiz = p0[1] === p1[1];
      this.badge(g, String(gap), horiz ? (p0[0] + p1[0]) / 2 : p0[0] + 18, horiz ? p0[1] + 8 : (p0[1] + p1[1]) / 2 - 9, MEASURE);
    }

    // the edges of a box being drawn, run out across the screen as thin guide lines
    edgeGuides(g, x, y, w, h) {
      g.save();
      g.lineWidth = 1;
      g.strokeStyle = rgba(INK, 0.34);
      g.beginPath();
      for (const gx of [x, x + w]) {
        g.moveTo(Math.round(gx) + 0.5, 0);
        g.lineTo(Math.round(gx) + 0.5, this.H);
      }
      g.stroke();
      g.strokeStyle = rgba(INK, 0.2);
      g.beginPath();
      for (const gy of [y, y + h]) {
        g.moveTo(0, Math.round(gy) + 0.5);
        g.lineTo(this.W, Math.round(gy) + 0.5);
      }
      g.stroke();
      g.restore();
    }

    // an image placeholder: a light frame with a small picture icon in the middle
    placeholder(g, x, y, w, h, a) {
      g.save();
      g.globalAlpha = a;
      g.fillStyle = this.dark ? "#F4F4F1" : "#EEF0F4";
      g.fillRect(x, y, w, h);
      if (w > 40 && h > 32) {
        const s = clamp(Math.min(w, h) * 0.14, 12, 22);
        const cx = x + w / 2;
        const cy = y + h / 2;
        const r = s * 0.14;
        g.strokeStyle = "#A3A8B6";
        g.fillStyle = "#A3A8B6";
        g.lineWidth = Math.max(1.2, s / 12);
        g.lineJoin = "round";
        this.roundPath(g, cx - s / 2, cy - s * 0.4, s, s * 0.8, [r, r, r, r]);
        g.stroke();
        g.beginPath(); // the hills
        g.moveTo(cx - s * 0.38, cy + s * 0.28);
        g.lineTo(cx - s * 0.1, cy - s * 0.04);
        g.lineTo(cx + s * 0.1, cy + s * 0.14);
        g.lineTo(cx + s * 0.22, cy + s * 0.04);
        g.lineTo(cx + s * 0.38, cy + s * 0.28);
        g.stroke();
        g.beginPath(); // the sun
        g.arc(cx + s * 0.18, cy - s * 0.17, s * 0.07, 0, TAU);
        g.fill();
      }
      g.restore();
    }

    // ---------------------------------------------------------------- HUD

    updateHud(force) {
      const env = this.env;
      const H = Math.max(1, env.height);
      let shown = 0;
      for (const b of this.bands) shown += Math.min(H, b.bottom) - Math.max(0, b.top);
      const frac = this.outro ? 1 : clamp(shown / H, 0, 1);
      this.$(".bar i").style.width = (frac * 100).toFixed(1) + "%";
      const t = this.$(".meta .t b");
      const s = this.$(".meta .s");
      // the agents are the cursors on screen: more come in for a busy section, idle ones leave
      const here = this.present();
      this.renderSite();
      this.renderCrew(here);
      const n = here.length;
      if (this.outro) {
        t.textContent = \`Built in \${this.secs.toFixed(1)} s\`;
        s.textContent = "live again";
        return;
      }
      if (!force && this.intro < 1) return;
      t.textContent = "Live agents";
      s.textContent = \`\${n} agent\${n === 1 ? "" : "s"} working\`;
    }

    // avatars of the agents on screen: their initial in their cursor's colour, five at most
    // (no two with the same letter), now and then trading places; the rest are "+N"
    renderCrew(here) {
      const box = this.$(".crew");
      if (!box) return;
      const ids = new Set(here.map((n) => n.id));
      const order = (this.crewOrder || []).filter((id) => ids.has(id));
      for (const n of here) {
        if (!order.includes(n.id)) order.splice(Math.floor(Math.random() * (Math.min(order.length, 4) + 1)), 0, n.id);
      }
      if (order.length > 1 && this.time - (this.crewSwapT || 0) > 1.3) {
        this.crewSwapT = this.time;
        const i = Math.floor(Math.random() * Math.min(5, order.length));
        let j = Math.floor(Math.random() * order.length);
        if (j === i) j = (i + 1) % order.length;
        [order[i], order[j]] = [order[j], order[i]];
      }
      this.crewOrder = order;
      const shown = [];
      const letters = new Set();
      for (const id of order) {
        const n = this.nibs[id];
        const L = n.name[0];
        if (letters.has(L)) continue;
        letters.add(L);
        shown.push(n);
        if (shown.length === 5) break;
      }
      if (!this.avs) this.avs = new Map();
      for (const n of this.nibs) {
        let a = this.avs.get(n.id);
        const i = shown.indexOf(n);
        if (i < 0) {
          if (a) a.classList.remove("in");
          continue;
        }
        if (!a) {
          a = document.createElement("span");
          a.className = "av";
          a.textContent = n.name[0];
          a.style.background = n.color;
          a.style.color = inkOn(n.color);
          box.appendChild(a);
          this.avs.set(n.id, a);
          a.style.setProperty("--x", 28 + i * 17 + "px");
          void a.offsetWidth; // start small at its place, then pop in
        }
        a.style.setProperty("--x", 28 + i * 17 + "px");
        a.style.zIndex = String(10 - i);
        a.classList.add("in");
      }
      const more = box.querySelector(".more");
      const extra = here.length - shown.length;
      more.hidden = extra <= 0;
      if (extra > 0) more.textContent = "+" + extra;
      more.style.setProperty("--x", 28 + shown.length * 17 + 4 + "px");
    }

    // the site being built, as a round black-and-white badge: its favicon, or its initial
    renderSite() {
      const box = this.$(".crew .site");
      if (!box || box.firstChild) return;
      const host = (location.hostname || "").replace(/^www\\./, "");
      const letter = () => {
        box.textContent = (host || document.title || "\xB7").trim()[0] || "\xB7";
      };
      box.title = host;
      let href = "";
      try {
        const links = [...document.querySelectorAll('link[rel~="icon" i], link[rel="apple-touch-icon" i]')];
        const size = (l) => parseInt((l.getAttribute("sizes") || "0").split("x")[0], 10) || (/\\.svg(\\?|$)/i.test(l.href) ? 64 : 16);
        links.sort((a, b) => Math.abs(size(a) - 32) - Math.abs(size(b) - 32));
        href = links.length ? links[0].href : /^https?:$/.test(location.protocol) ? location.origin + "/favicon.ico" : "";
      } catch (_) {}
      if (!href) return letter();
      const img = document.createElement("img");
      img.alt = "";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => {
        img.remove();
        letter();
      };
      img.src = href;
      box.appendChild(img);
    }

    destroy(quick) {
      if (this.dead) return;
      this.dead = true;
      cancelAnimationFrame(this.raf);
      for (const u of this.unbinds || []) u();
      this.unshiftAll();
      for (const u of this.units) if (u.scaleWas) this.unscaleText(u);
      if (this.sfx) {
        if (!quick) this.sfx.release();
        this.sfx.close(quick ? 0.1 : 0.8);
      }
      if (this.scanner && this.scanner.mo) this.scanner.mo.disconnect();
      this.stage.restore(); // the page is always fully back
      const host = this.host;
      host.style.setProperty("transition", \`opacity \${quick ? 0.15 : 0.3}s ease\`, "important");
      host.style.setProperty("opacity", "0", "important");
      setTimeout(() => host.remove(), quick ? 170 : 330);
    }
  }

  // --------------------------------------------------------------------- control

  let app = null;

  function start() {
    if (app || !document.body) return;
    try {
      app = new App();
    } catch (err) {
      console.error("[swarmline]", err);
      if (app) app.destroy(true);
      app = null;
    }
  }

  function stop(quick) {
    if (!app) return;
    const a = app;
    app = null;
    a.destroy(quick);
  }

  function replay() {
    if (app) {
      const env = app.env;
      app.destroy(true);
      app = null;
      env.scrollTo(0);
    }
    setTimeout(start, 200);
  }

  window[KEY] = {
    toggle() {
      if (app) stop();
      else start();
    },
    start,
    stop,
    get app() {
      return app;
    },
  };
  start();
})();
`;function CI(){if(window.__swarmline){window.__swarmline.toggle();return}let e=document.createElement("script");e.textContent=bI,document.body.appendChild(e),e.remove()}var Re=A(J(),1);function Ax({links:e}){let{on:t,toggle:a}=(0,II.useContext)(ou),[o,r]=(0,Sr.useState)(!1),[i,s]=(0,Sr.useState)(""),n=(0,Sr.useRef)(null),{scrollYProgress:l}=au(),u=Js(l,{stiffness:200,damping:30,restDelta:.001});return(0,Sr.useEffect)(()=>{let d=new IntersectionObserver(c=>c.forEach(f=>f.isIntersecting&&s(f.target.id)),{rootMargin:"-45% 0px -50% 0px"});return e.forEach(c=>{let f=document.getElementById(c.id);f&&d.observe(f)}),()=>d.disconnect()},[e]),(0,Sr.useEffect)(()=>{if(!o)return;let d=c=>{c.key==="Escape"&&(r(!1),n.current?.focus())};return document.addEventListener("keydown",d),()=>document.removeEventListener("keydown",d)},[o]),(0,Re.jsxs)("header",{className:"hdr",children:[(0,Re.jsx)(re.div,{className:"prog",style:{scaleX:u},"aria-hidden":"true"}),(0,Re.jsxs)("div",{className:"hdr-in",children:[(0,Re.jsxs)("a",{className:"mark",href:"#top","aria-label":Pe.identity.displayName+", back to top",children:[Pe.identity.wordmark,(0,Re.jsx)("span",{className:"acc",children:"."})]}),(0,Re.jsx)("nav",{"aria-label":"Main",children:(0,Re.jsxs)("ul",{className:"nav"+(o?" open":""),id:"menu",children:[e.map(d=>(0,Re.jsx)("li",{children:(0,Re.jsxs)("a",{href:"#"+d.id,"aria-current":i===d.id?"true":void 0,onClick:()=>r(!1),children:[d.label,i===d.id&&(0,Re.jsx)(re.span,{layoutId:"navline",className:"navline"})]})},d.id)),(0,Re.jsx)("li",{className:"nav-cta",children:(0,Re.jsx)("a",{href:"#contact",className:"btn solid sm",onClick:()=>r(!1),children:"Hire me"})})]})}),(0,Re.jsxs)("div",{className:"hdr-tools",children:[(0,Re.jsx)("a",{href:"#contact",className:"btn solid sm bar-cta",children:"Hire me"}),(0,Re.jsxs)("button",{type:"button",className:"chip-btn motion-btn",onClick:CI,title:"Watch a swarm of cursors build this page. Press Esc to stop.",children:[(0,Re.jsx)(vr,{size:16,"aria-hidden":"true"})," Motion"]}),(0,Re.jsx)("button",{type:"button",className:"icon-btn",onClick:a,"aria-pressed":t,"aria-label":t?"Turn animations off":"Turn animations on",title:t?"Animations on":"Animations off",children:(0,Re.jsx)(Tr,{size:18,"aria-hidden":"true",className:t?"":"dim"})}),(0,Re.jsx)("button",{ref:n,type:"button",className:"icon-btn menu-btn","aria-expanded":o,"aria-controls":"menu","aria-label":o?"Close menu":"Open menu",onClick:()=>r(d=>!d),children:o?(0,Re.jsx)(So,{size:20,"aria-hidden":"true"}):(0,Re.jsx)(pu,{size:20,"aria-hidden":"true"})})]})]})]})}var UI=A(B(),1);var $a=A(B(),1);var wt=A(J(),1);function pe({children:e,delay:t=0,as:a="div",className:o,y:r=24,head:i=!1}){let s=at(),n=re[a];return!s||!i?(0,wt.jsx)(a,{className:o,children:e}):(0,wt.jsx)(n,{className:o,initial:{opacity:0,y:r},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"0px 0px -8% 0px"},transition:{duration:.7,ease:It,delay:t},children:e})}function Lu({href:e,children:t,className:a="btn",...o}){let r=at(),i=(0,$a.useRef)(null),s=yr(0),n=yr(0),l=Js(s,{stiffness:220,damping:18}),u=Js(n,{stiffness:220,damping:18}),[d,c]=(0,$a.useState)(!1);(0,$a.useEffect)(()=>c(window.matchMedia("(pointer: fine)").matches),[]);let f=x=>{if(!r||!d||!i.current)return;let L=i.current.getBoundingClientRect();s.set((x.clientX-L.left-L.width/2)*.25),n.set((x.clientY-L.top-L.height/2)*.35)},p=()=>{s.set(0),n.set(0)};return(0,wt.jsx)(re.a,{ref:i,href:e,className:a,style:{x:l,y:u},onMouseMove:f,onMouseLeave:p,...o,children:t})}function wI(){let e=(0,$a.useRef)(null),[t,a]=(0,$a.useState)(!1),[o,r]=(0,$a.useState)("");(0,$a.useEffect)(()=>{let s=new Audio(Pe.identity.introVoice);s.preload="none";let n=()=>a(!1);return s.addEventListener("ended",n),s.addEventListener("pause",n),e.current=s,()=>{s.pause()}},[]);let i=()=>{let s=e.current;if(s){if(!s.paused){s.pause(),s.currentTime=0;return}s.currentTime=0,s.play().then(()=>{a(!0),r("")},()=>r("Tap again to play"))}};return(0,wt.jsxs)("button",{type:"button",className:"voice"+(t?" on":""),"aria-pressed":t,onClick:i,children:[(0,wt.jsx)("img",{src:Pe.identity.portrait,alt:"",width:"34",height:"34"}),t?(0,wt.jsxs)("span",{className:"eq","aria-hidden":"true",children:[(0,wt.jsx)("i",{}),(0,wt.jsx)("i",{}),(0,wt.jsx)("i",{}),(0,wt.jsx)("i",{})]}):(0,wt.jsx)(yu,{size:16,"aria-hidden":"true"}),(0,wt.jsx)("span",{children:o||(t?"Stop intro":"Hear my intro")}),t&&(0,wt.jsx)(xu,{size:12,"aria-hidden":"true"})]})}var Z=A(J(),1);function Mx(){let e=at(),t=(0,UI.useRef)(null),{scrollYProgress:a}=au({target:t,offset:["start start","end start"]}),o=Li(a,[0,1],[0,120]),r=Li(a,[0,1],[0,-40]),i=Pe.identity,s=n=>e?{initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{duration:.9,ease:It,delay:n}}:{};return(0,Z.jsxs)("section",{className:"hero",id:"top",ref:t,"aria-label":"Introduction",children:[(0,Z.jsxs)("div",{className:"hero-top",children:[(0,Z.jsxs)(re.p,{className:"role",...s(.1),children:[i.profession,(0,Z.jsx)("span",{className:"sep","aria-hidden":"true"}),(0,Z.jsx)("span",{className:"r2",children:i.roleLine2})]}),(0,Z.jsxs)(re.p,{className:"avail",...s(.15),children:[(0,Z.jsx)("i",{"aria-hidden":"true"}),i.availability]})]}),(0,Z.jsxs)("div",{className:"stage",children:[(0,Z.jsxs)(re.h1,{className:"name",style:e?{y:o}:void 0,"aria-label":`${i.fullName}, ${i.profession}`,children:[(0,Z.jsx)(re.span,{className:"l1",...s(.2),children:i.firstName}),(0,Z.jsxs)(re.span,{className:"l2",...s(.32),children:[i.lastName,(0,Z.jsx)("span",{className:"acc",children:"."})]})]}),(0,Z.jsx)(re.img,{className:"me",src:i.portrait,alt:i.portraitAlt,width:"700",height:"897",fetchPriority:"high",style:e?{y:r}:void 0,...e?{initial:{opacity:0,y:60},animate:{opacity:1,y:0},transition:{duration:1.1,ease:It,delay:.35}}:{}}),(0,Z.jsxs)(re.div,{className:"name ghost",style:e?{y:o}:void 0,"aria-hidden":"true",children:[(0,Z.jsx)("span",{className:"l1",children:i.firstName}),(0,Z.jsxs)("span",{className:"l2",children:[i.lastName,(0,Z.jsx)("span",{className:"acc",children:"."})]})]}),(0,Z.jsx)(re.p,{className:"hello",...s(.6),children:i.greeting})]}),(0,Z.jsxs)("div",{className:"hero-foot",children:[(0,Z.jsxs)(re.div,{className:"intro",...s(.5),children:[(0,Z.jsx)("p",{children:i.intro}),(0,Z.jsxs)("div",{className:"row",children:[(0,Z.jsxs)(Lu,{href:"#work",className:"btn solid",children:["View work ",(0,Z.jsx)(Lr,{size:16,"aria-hidden":"true"})]}),(0,Z.jsx)(Lu,{href:"#contact",className:"btn",children:"Contact"})]}),(0,Z.jsxs)("p",{className:"meta",children:[(0,Z.jsx)(fu,{size:14,"aria-hidden":"true"})," ",i.location,(0,Z.jsx)("span",{className:"sep","aria-hidden":"true"}),i.workRights]})]}),(0,Z.jsx)(re.dl,{className:"metrics",...s(.6),children:Pe.metrics.map(n=>(0,Z.jsxs)("div",{children:[(0,Z.jsx)("dt",{children:n.label}),(0,Z.jsx)("dd",{children:(0,Z.jsx)(Zs,{value:n.value})})]},n.label))})]})]})}var ja=A(B(),1);var AI="assets/retail-powerbi-NTRSIEKM.webp";var tn=[{id:"retail-sales",title:"Retail sales analytics",category:"Business intelligence",year:"2026",summary:"A year of UK online retail sales in Power BI, with every KPI rebuilt in Python and SQL.",description:"A year of UK online retail transactions (UCI Online Retail, Dec 2010 to Dec 2011) turned into a Power BI dashboard with DAX measures, country and month slicers, and charts for revenue, products, countries and customers. Then I rebuilt every KPI in Python and in SQL. All three tools gave the same answer, to the penny.",role:"Sole analyst: data preparation, modelling, DAX, dashboard design and cross-checks",responsibilities:["Cleaned 541,909 rows in Power Query and kept returns in as negative revenue.","Wrote nine DAX measures behind the KPI cards.","Rebuilt every KPI in a pandas notebook and as SQLite queries.","Turned the results into four recommendations on stock, markets and customers."],outcomes:["\xA39.77M net revenue","65.58% repeat rate","Power BI, Python and SQL match"],tools:["Power BI","DAX","Power Query","pandas","SQLite"],cover:{img:AI,w:1600,h:748,alt:"Power BI dashboard with KPI cards, monthly revenue, top products, top countries and repeat customers"},sourceUrl:"https://github.com/deepaklc87/retail-sales-business-analytics",caseStudy:!0,featured:!0},{id:"romulus",title:"ROMULUS readiness index",category:"Research",year:"2026",summary:"A market readiness index for reusing construction materials in London, for Maconda Solutions.",description:"ROMULUS is Maconda's platform for scaling the reuse of construction materials across London. Their brief was to build the business case for city-wide reuse. I turned it into the Circular Construction Market Readiness Index, a score showing how ready the market is for reuse, delivered as a Power BI dashboard.",role:"MSc live project lead, working with the Maconda team",responsibilities:["Mapped the barriers to reuse and the data needed to compare circular supply chains with business as usual.","Designed the method: expert weighting with the Analytic Hierarchy Process, then case-study scoring on a 0 to 4 rubric.","Wrote the charter, research protocol, ethics pack, interview guides and AHP survey, and ran fieldwork with the Maconda team."],steps:[["Define 6 readiness dimensions","From the literature and Maconda's brief"],["Weight them with experts","15 pairwise comparisons, Saaty 1 to 9, consistency ratio under 0.10"],["Score the ROMULUS case","0 to 4 rubric from interviews and documents"],["Report it in Power BI","Weighted readiness score and gaps for Maconda"]],outcomes:["6 dimensions","15 pairwise comparisons","Consistency ratio under 0.10"],tools:["Power BI","AHP","Index design","Interviews"],cover:{art:"romulus"},featured:!0},{id:"supply-chain-dynamics",title:"Supply chain dynamics",category:"Supply chain",year:"",summary:"An Excel model of the bullwhip effect, with a live Beer Game you can run on this page.",description:"Excel model and oral presentation (BST855) on how delays and ordering rules turn a small change in demand into big swings up the chain, the bullwhip effect. The live demo below runs MIT's Beer Game with Sterman's anchor-and-adjust ordering rule, so you can watch it happen.",role:"MSc coursework: model, analysis and presentation",responsibilities:["Modelled a four-tier chain with shipping and production delays.","Showed how ignoring the supply line drives the bullwhip.","Presented the findings and the ordering policy that reduces it."],outcomes:["4 tiers","2-week delays","Typical players reach a 6.9x bullwhip"],tools:["Excel","System dynamics","Presentation"],cover:{art:"bullwhip"},demo:"beer",featured:!0},{id:"location-tracker",title:"Location-tracking web app",category:"Web app",year:"",summary:"Logs a device's position, stores each point in SQLite and draws the route on a live map.",description:"A web app that logs a device's position at a set interval, stores each point in SQLite and draws the route on a Leaflet.js map. The demo below copies the app's flow with a simulated walk around Cardiff Bay.",role:"Built it end to end",responsibilities:["Node.js back end with a small API and SQLite for storage.","JavaScript front end for the live Leaflet.js map.","Scoped the features, released in small versions, tested each release and fixed what broke."],outcomes:["Interval logging","SQLite store","Live route map"],tools:["Node.js","SQLite","JavaScript","Leaflet.js"],cover:{art:"route"},demo:"tracker",featured:!0},{id:"erpsim",title:"ERPSim on SAP",category:"Supply chain",year:"",summary:"Ran a simulated company in SAP ERP and wrote up the decisions behind the results.",description:"Ran a simulated company in SAP ERP and wrote an individual essay (BST853) on the planning, pricing and stock decisions behind the results.",role:"MSc coursework: team simulation and individual essay",responsibilities:["Made planning, pricing and stock decisions in SAP ERP during the simulation.","Wrote an individual essay on what drove the results."],outcomes:["SAP ERP","Planning, pricing and stock"],tools:["SAP ERP","Excel"],cover:{art:"erp"},featured:!1},{id:"monte-carlo",title:"Monte Carlo model",category:"Supply chain",year:"",summary:"An Excel and VBA model that runs thousands of random scenarios to test outcomes under uncertainty.",description:"Excel and VBA model that runs thousands of random scenarios to test business outcomes under uncertainty.",role:"MSc coursework: model build",responsibilities:["Built the scenario engine in VBA.","Summarised the spread of outcomes for a decision."],outcomes:["Thousands of scenarios","Excel and VBA"],tools:["Excel","VBA"],cover:{art:"montecarlo"},featured:!1}],an={kpis:[["Net revenue","\xA39,769,872.05"],["Sales orders","19,960"],["Units sold","5,588,376"],["Customers","4,338"],["Repeat customers","2,845"],["One-time customers","1,493"],["Repeat rate","65.58%"]],results:[["Net revenue","\xA39.77M","after \xA30.90M returns"],["Orders","19,960","distinct invoices"],["Avg order value","\xA3489.47","revenue per order"],["Units sold","5.59M","5,588,376"],["Customers","4,338","identified"],["Repeat rate","65.58%","2,845 came back"],["Peak month","\xA31.46M","November 2011"],["UK share","84%","\xA38.21M of revenue"]],tabs:[{name:"Data preparation",head:"541,909 rows in, 539,392 out",text:["Loaded the UCI Online Retail file in Power Query and removed 2,517 rows with a zero or negative unit price.","Added Revenue as quantity times unit price, and flagged 9,288 cancellation rows whose invoice starts with C. Returns stay in as negative values, so net revenue reflects them."],file:"power_query.m",code:`Table.SelectRows(Source, each [UnitPrice] > 0)
Revenue = [Quantity] * [UnitPrice]
Transaction_Type = if Text.StartsWith([InvoiceNo], "C")
    then "Cancellation" else "Sale"`},{name:"DAX measures",head:"Nine measures behind the cards",text:["Each KPI card is a DAX measure, so the country and month slicers filter everything at once.","Repeat customers count only buyers with more than one distinct sales invoice."],file:"measures.dax",code:`Repeat Customers =
COUNTROWS(
  FILTER(VALUES(Sales[CustomerID]),
    CALCULATE(DISTINCTCOUNT(Sales[InvoiceNo]),
      Sales[Transaction_Type] = "Sale") > 1))

Repeat Purchase Rate =
DIVIDE([Repeat Customers], [Total Identified Customers])`},{name:"SQL and Python check",head:"Three tools, same answer",text:["A Python notebook rebuilds every KPI with pandas, loads the data into SQLite and runs the same KPIs as SQL queries.","Every figure matched Power BI, as the table shows."],file:"kpi_queries.sql",code:`SELECT COUNT(DISTINCT InvoiceNo) AS orders
FROM sales
WHERE Transaction_Type = 'Sale'
  AND Quantity > 0 AND UnitPrice > 0;
-- 19960, same as Power BI`},{name:"Findings",head:"What the business should do",text:["Revenue sat around \xA30.5M to \xA30.75M a month, then climbed to \xA31.46M in November as wholesale customers stocked up for Christmas. Plan stock and staff for September to November.","The UK is 84% of revenue. The Netherlands (\xA3285K), EIRE (\xA3263K) and Germany (\xA3222K) are the next markets to grow. 1,493 one-time customers are the target for a follow-up offer."],file:"summary.txt",code:`Peak month      Nov 2011   \xA31.46M
UK share        84%
Next markets    Netherlands \xA3285K
                EIRE        \xA3263K
                Germany     \xA3222K
Repeat rate     65.58%`}]};var Si={human:{a:.26,b:.34,t:.36},book:{a:.3,b:1,t:.25}},kx=["Customer","Retailer","Wholesaler","Distributor","Factory"],Dx=["#f2efeb","#e32b3c","#f5a524","#7cc4ff","#7bd389"];function jc(e,t,a,o){let l=Array(4).fill(12),u=Array(4).fill(0),d=Array(4).fill(4),c=Array.from({length:4},()=>Array(2).fill(4)),f=Array.from({length:4},(x,L)=>Array(L===3?3:2).fill(4)),p={orders:Array.from({length:5},()=>[]),inv:Array.from({length:4},()=>[]),cost:0};for(let x=1;x<=36;x++){let L=x>=5?o:4,T=c.map(g=>g.shift()),m=[L,...f.slice(0,3).map(g=>g.shift())],h=f[3].shift();for(let g=0;g<4;g++){l[g]+=T[g];let y=m[g]+u[g],v=Math.min(l[g],y);l[g]-=v,u[g]=y-v,g>0&&c[g-1].push(v),d[g]=a*m[g]+(1-a)*d[g]}c[3].push(h),p.orders[0].push(L);for(let g=0;g<4;g++){let y=c[g].reduce((S,U)=>S+U,0)+f[g].reduce((S,U)=>S+U,0)+(g<3?u[g+1]:0),v=d[g]*(c[g].length+f[g].length),w=l[g]-u[g],I=Math.max(0,d[g]+e*(12-w)+e*t*(v-y));f[g].push(I),p.orders[g+1].push(I),p.inv[g].push(w),p.cost+=.5*l[g]+1*u[g]}}return p}var xt=[[51.4757,-3.1791,"Cardiff Central"],[51.4741,-3.1832,""],[51.4706,-3.1782,""],[51.4672,-3.1712,""],[51.465,-3.1634,"Millennium Centre"],[51.4636,-3.1631,"Mermaid Quay"],[51.4627,-3.1676,""],[51.4659,-3.169,""],[51.4703,-3.166,"Atlantic Wharf"],[51.4738,-3.1712,""],[51.4757,-3.1791,""]],vu=5,_c=(e,t)=>{let o=Math.PI/180,r=(t[0]-e[0])*o,i=(t[1]-e[1])*o,s=Math.sin(r/2)**2+Math.cos(e[0]*o)*Math.cos(t[0]*o)*Math.sin(i/2)**2;return 2*6371*Math.asin(Math.sqrt(s))},Tu=xt.slice(1).map((e,t)=>_c(xt[t],e)),Kc=Tu.reduce((e,t)=>e+t,0),Px=e=>{e=e%Kc;for(let t=0;t<Tu.length;t++){if(e<=Tu[t]){let a=e/Tu[t],o=xt[t],r=xt[t+1];return[o[0]+(r[0]-o[0])*a,o[1]+(r[1]-o[1])*a]}e-=Tu[t]}return xt[0]},MI=(e=11)=>()=>(e=e*16807%2147483647)/2147483647,Yc=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(Math.floor(e%60)).padStart(2,"0")}`;var z=A(J(),1),kI=800,Rx=500,xD=(0,z.jsx)("rect",{width:kI,height:Rx,fill:"#121111"}),yD=(0,z.jsx)("g",{opacity:".5",children:Array.from({length:9},(e,t)=>(0,z.jsx)("line",{x1:(t+1)*80,x2:(t+1)*80,y1:"0",y2:Rx,stroke:"#1c1a19"},t))});function LD(){let e=jc(Si.human.a,Si.human.b,Si.human.t,8),t=Math.max(...e.orders[4]),a=o=>o.map((r,i)=>`${60+i/35*680},${430-r/t*340}`).join(" ");return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("polyline",{points:a(e.orders[0]),fill:"none",stroke:"#f2efeb",strokeWidth:"3",strokeDasharray:"8 6"}),(0,z.jsx)("polyline",{points:a(e.orders[2]),fill:"none",stroke:"#6d6866",strokeWidth:"3"}),(0,z.jsx)("polyline",{points:a(e.orders[4]),fill:"none",stroke:"#e32b3c",strokeWidth:"5",strokeLinejoin:"round"}),(0,z.jsx)("text",{x:"60",y:"60",className:"cv-t",children:"Factory orders vs customer demand"})]})}function TD(){let e=xt.map(r=>r[0]),t=xt.map(r=>r[1]),a=r=>140+(r-Math.min(...t))/(Math.max(...t)-Math.min(...t))*520,o=r=>430-(r-Math.min(...e))/(Math.max(...e)-Math.min(...e))*340;return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("polyline",{points:xt.map(r=>`${a(r[1])},${o(r[0])}`).join(" "),fill:"none",stroke:"#2c2928",strokeWidth:"16",strokeLinejoin:"round"}),(0,z.jsx)("polyline",{points:xt.map(r=>`${a(r[1])},${o(r[0])}`).join(" "),fill:"none",stroke:"#e32b3c",strokeWidth:"4",strokeLinejoin:"round",strokeDasharray:"2 10",strokeLinecap:"round"}),xt.filter(r=>r[2]).map(r=>(0,z.jsx)("circle",{cx:a(r[1]),cy:o(r[0]),r:"8",fill:"#f2efeb"},r[2])),(0,z.jsx)("text",{x:"60",y:"60",className:"cv-t",children:"Cardiff Bay loop"})]})}function vD(){let o=(r,i)=>[400+i*Math.cos(Math.PI/3*r-Math.PI/2),270+i*Math.sin(Math.PI/3*r-Math.PI/2)];return(0,z.jsxs)(z.Fragment,{children:[[1,.66,.33].map(r=>(0,z.jsx)("polygon",{points:[0,1,2,3,4,5].map(i=>o(i,170*r).join(",")).join(" "),fill:"none",stroke:"#2c2928",strokeWidth:"2"},r)),[0,1,2,3,4,5].map(r=>(0,z.jsx)("line",{x1:400,y1:270,x2:o(r,170)[0],y2:o(r,170)[1],stroke:"#2c2928",strokeWidth:"2"},r)),[0,1,2,3,4,5].map(r=>(0,z.jsx)("circle",{cx:o(r,170)[0],cy:o(r,170)[1],r:"9",fill:"#e32b3c"},r)),(0,z.jsx)("text",{x:"60",y:"60",className:"cv-t",children:"6 readiness dimensions"}),(0,z.jsx)("text",{x:"740",y:"470",className:"cv-s",textAnchor:"end",children:"Illustration"})]})}function SD(){return(0,z.jsxs)(z.Fragment,{children:[["Plan","Price","Stock","Sell"].map((t,a)=>(0,z.jsxs)("g",{children:[(0,z.jsx)("rect",{x:90+a*160,y:180,width:"130",height:"130",rx:"10",fill:"none",stroke:a===2?"#e32b3c":"#3a3634",strokeWidth:"3"}),(0,z.jsx)("text",{x:155+a*160,y:252,textAnchor:"middle",className:"cv-b",children:t}),a<3&&(0,z.jsx)("line",{x1:222+a*160,x2:248+a*160,y1:"245",y2:"245",stroke:"#6d6866",strokeWidth:"3"})]},t)),(0,z.jsx)("text",{x:"60",y:"60",className:"cv-t",children:"Decisions in SAP ERP"}),(0,z.jsx)("text",{x:"740",y:"470",className:"cv-s",textAnchor:"end",children:"Illustration"})]})}function bD(){let e=Array.from({length:24},(t,a)=>Math.exp(-((a-11.5)**2)/30));return(0,z.jsxs)(z.Fragment,{children:[e.map((t,a)=>(0,z.jsx)("rect",{x:100+a*25,y:420-t*300,width:"19",height:t*300,fill:a>15?"#e32b3c":"#3a3634"},a)),(0,z.jsx)("line",{x1:"90",x2:"710",y1:"420",y2:"420",stroke:"#6d6866",strokeWidth:"2"}),(0,z.jsx)("text",{x:"60",y:"60",className:"cv-t",children:"Spread of simulated outcomes"}),(0,z.jsx)("text",{x:"740",y:"470",className:"cv-s",textAnchor:"end",children:"Illustration"})]})}var CD={bullwhip:LD,route:TD,romulus:vD,erp:SD,montecarlo:bD};function Su({cover:e,eager:t=!1}){if(e.img)return(0,z.jsx)("img",{src:e.img,width:e.w,height:e.h,alt:e.alt,loading:t?"eager":"lazy",decoding:"async"});let a=CD[e.art];return(0,z.jsxs)("svg",{viewBox:`0 0 ${kI} ${Rx}`,role:"img","aria-label":"Project cover graphic",preserveAspectRatio:"xMidYMid slice",children:[xD,yD,(0,z.jsx)(a,{})]})}var bu=A(B(),1);var V=A(J(),1);function Ex({project:e,onClose:t}){let a=at(),o=(0,bu.useRef)(null),r=(0,bu.useRef)(null);(0,bu.useEffect)(()=>{r.current?.focus();let n=document.body.style.overflow;document.body.style.overflow="hidden";let l=u=>{if(u.key==="Escape"){u.preventDefault(),t();return}if(u.key!=="Tab"||!o.current)return;let d=[...o.current.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')];if(!d.length)return;let c=d[0],f=d[d.length-1];u.shiftKey&&document.activeElement===c?(u.preventDefault(),f.focus()):!u.shiftKey&&document.activeElement===f&&(u.preventDefault(),c.focus())};return document.addEventListener("keydown",l),()=>{document.removeEventListener("keydown",l),document.body.style.overflow=n}},[t]);let i=n=>{t(),setTimeout(()=>document.querySelector(n)?.scrollIntoView({behavior:a?"smooth":"auto"}),60)},s={duration:a?.45:0,ease:It};return(0,V.jsx)(re.div,{className:"dlg-back",onMouseDown:n=>n.target===n.currentTarget&&t(),initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:s,children:(0,V.jsxs)(re.div,{ref:o,className:"dlg",role:"dialog","aria-modal":"true","aria-labelledby":"dlg-title",initial:a?{opacity:0,y:40,scale:.98}:!1,animate:{opacity:1,y:0,scale:1},exit:a?{opacity:0,y:30}:{opacity:0},transition:s,children:[(0,V.jsx)("button",{ref:r,type:"button",className:"icon-btn dlg-x",onClick:t,"aria-label":"Close project",children:(0,V.jsx)(So,{size:20,"aria-hidden":"true"})}),(0,V.jsx)("div",{className:"dlg-cover",children:(0,V.jsx)(Su,{cover:e.cover,eager:!0})}),(0,V.jsxs)("div",{className:"dlg-body",children:[(0,V.jsx)("h2",{id:"dlg-title",className:"display sm",children:e.title}),(0,V.jsxs)("p",{className:"tag dlg-tag",children:[e.category,e.year&&(0,V.jsxs)(V.Fragment,{children:[" \xB7 ",e.year]})]}),(0,V.jsx)("p",{className:"lead",children:e.description}),(0,V.jsxs)("div",{className:"dlg-cols",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("h3",{className:"mini",children:"My role"}),(0,V.jsx)("p",{children:e.role}),(0,V.jsx)("h3",{className:"mini",children:"What I did"}),(0,V.jsx)("ul",{className:"ticks",children:e.responsibilities.map(n=>(0,V.jsx)("li",{children:n},n))})]}),(0,V.jsxs)("div",{children:[e.steps&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("h3",{className:"mini",children:"Method"}),(0,V.jsx)("ol",{className:"steps",children:e.steps.map(([n,l],u)=>(0,V.jsxs)("li",{children:[(0,V.jsx)("b",{children:u+1}),(0,V.jsxs)("span",{children:[(0,V.jsx)("strong",{children:n}),l]})]},n))})]}),(0,V.jsx)("h3",{className:"mini",children:"Outcomes"}),(0,V.jsx)("ul",{className:"pills",children:e.outcomes.map(n=>(0,V.jsx)("li",{children:n},n))}),(0,V.jsx)("h3",{className:"mini",children:"Tools"}),(0,V.jsx)("ul",{className:"pills ghost",children:e.tools.map(n=>(0,V.jsx)("li",{children:n},n))})]})]}),(0,V.jsxs)("div",{className:"row",children:[e.caseStudy&&(0,V.jsxs)("button",{type:"button",className:"btn solid",onClick:()=>i("#case"),children:["Read the case study ",(0,V.jsx)(Lr,{size:16,"aria-hidden":"true"})]}),e.demo&&(0,V.jsxs)("button",{type:"button",className:"btn solid",onClick:()=>i("#demo-"+e.demo),children:["Try the live demo ",(0,V.jsx)(Lr,{size:16,"aria-hidden":"true"})]}),e.sourceUrl&&(0,V.jsxs)("a",{className:"btn",href:e.sourceUrl,target:"_blank",rel:"noopener noreferrer",children:[(0,V.jsx)(lu,{size:16,"aria-hidden":"true"})," Code on GitHub"]})]})]})]})})}var F=A(J(),1),Jc=6;function Bx(){let e=at(),t=(0,ja.useMemo)(()=>["All",...new Set(tn.map(T=>T.category))],[]),[a,o]=(0,ja.useState)("All"),[r,i]=(0,ja.useState)(""),[s,n]=(0,ja.useState)(Jc),[l,u]=(0,ja.useState)(null),d=(0,ja.useRef)(null),c=(0,ja.useMemo)(()=>{let T=r.trim().toLowerCase();return[...tn].sort((m,h)=>Number(h.featured)-Number(m.featured)).filter(m=>a==="All"||m.category===a).filter(m=>!T||[m.title,m.summary,m.category,...m.tools].join(" ").toLowerCase().includes(T))},[a,r]),f=c.slice(0,s),p=tn.find(T=>T.id===l),x=(T,m)=>{d.current=m.currentTarget,u(T)},L=()=>{u(null),requestAnimationFrame(()=>d.current?.focus())};return(0,F.jsxs)("section",{className:"band",id:"work","aria-labelledby":"work-h",children:[(0,F.jsxs)("div",{className:"wrap",children:[(0,F.jsxs)("div",{className:"sec-head",children:[(0,F.jsx)(pe,{head:!0,children:(0,F.jsxs)("h2",{id:"work-h",className:"display",children:["Work that ",(0,F.jsx)("span",{className:"acc",children:"delivers."})]})}),(0,F.jsx)(pe,{delay:.1,className:"sec-note",children:(0,F.jsx)("p",{children:"Four projects I'd show first, two more in the archive. Open any card for the full story, or try the live demos further down."})})]}),(0,F.jsxs)("div",{className:"tools-bar",children:[(0,F.jsx)("div",{className:"filters",role:"group","aria-label":"Filter projects by category",children:t.map(T=>(0,F.jsxs)("button",{type:"button","aria-pressed":a===T,onClick:()=>{o(T),n(Jc)},children:[T,a===T&&(0,F.jsx)(re.span,{layoutId:"filterline",className:"filterline",transition:{duration:e?.4:0,ease:It}})]},T))}),(0,F.jsxs)("label",{className:"search",children:[(0,F.jsx)(gu,{size:16,"aria-hidden":"true"}),(0,F.jsx)("span",{className:"sr-only",children:"Search projects"}),(0,F.jsx)("input",{type:"search",placeholder:"Search projects or tools",value:r,onChange:T=>{i(T.target.value),n(Jc)}})]})]}),(0,F.jsxs)("p",{className:"sr-only","aria-live":"polite",children:[c.length," projects shown"]}),c.length===0?(0,F.jsxs)("div",{className:"empty-state",children:[(0,F.jsxs)("p",{children:['No project matches "',r,'".']}),(0,F.jsx)("button",{type:"button",className:"btn",onClick:()=>{i(""),o("All")},children:"Show all projects"})]}):(0,F.jsx)(re.ul,{className:"grid",layout:e,children:(0,F.jsx)(Lo,{mode:"popLayout",children:f.map((T,m)=>(0,F.jsx)(re.li,{layout:e,className:"card",initial:!1,exit:e?{opacity:0,scale:.96}:void 0,transition:{duration:.45,ease:It},children:(0,F.jsxs)("button",{type:"button",className:"card-btn",onClick:h=>x(T.id,h),"aria-haspopup":"dialog",children:[(0,F.jsxs)("span",{className:"thumb",children:[(0,F.jsx)(Su,{cover:T.cover}),T.demo&&(0,F.jsxs)("span",{className:"live-tag",children:[(0,F.jsx)(vo,{size:12,"aria-hidden":"true"})," Live demo"]})]}),(0,F.jsxs)("span",{className:"card-meta",children:[(0,F.jsxs)("span",{className:"tag",children:[T.category,T.year&&(0,F.jsxs)(F.Fragment,{children:[" \xB7 ",T.year]})]}),(0,F.jsx)("span",{className:"card-title",children:T.title}),(0,F.jsx)("span",{className:"card-sum",children:T.summary}),(0,F.jsxs)("span",{className:"card-cta",children:["View project ",(0,F.jsx)(Xa,{size:16,"aria-hidden":"true"})]})]})]})},T.id))})}),c.length>s&&(0,F.jsx)("div",{className:"more",children:(0,F.jsx)("button",{type:"button",className:"btn",onClick:()=>n(T=>T+Jc),children:"Load more"})})]}),(0,F.jsx)(Lo,{children:p&&(0,F.jsx)(Ex,{project:p,onClose:L})})]})}var Cu=A(B(),1);var D=A(J(),1);function Hx(){let e=at(),t=tn.find(l=>l.caseStudy),[a,o]=(0,Cu.useState)(0),[r,i]=(0,Cu.useState)(!1);if((0,Cu.useEffect)(()=>{if(!r)return;let l=u=>u.key==="Escape"&&i(!1);return document.addEventListener("keydown",l),()=>document.removeEventListener("keydown",l)},[r]),!t)return null;let s=an.tabs[a],n=l=>{let u=an.tabs.length;if(l.key==="ArrowRight")o(d=>(d+1)%u);else if(l.key==="ArrowLeft")o(d=>(d-1+u)%u);else return;l.preventDefault(),requestAnimationFrame(()=>document.getElementById("ct-"+(l.key==="ArrowRight"?a+1:a-1+u)%u)?.focus())};return(0,D.jsxs)("section",{className:"band alt",id:"case","aria-labelledby":"case-h",children:[(0,D.jsxs)("div",{className:"wrap",children:[(0,D.jsxs)("div",{className:"sec-head",children:[(0,D.jsx)(pe,{head:!0,children:(0,D.jsxs)("h2",{id:"case-h",className:"display",children:["Retail sales. ",(0,D.jsx)("span",{className:"acc",children:"Three tools, one answer."})]})}),(0,D.jsx)(pe,{delay:.1,className:"sec-note",children:(0,D.jsx)("p",{children:t.description})})]}),(0,D.jsxs)("div",{className:"case-grid",children:[(0,D.jsxs)(pe,{className:"pbi",children:[(0,D.jsxs)("div",{className:"pbi-bar",children:[(0,D.jsx)("i",{"aria-hidden":"true"}),"retail_sales_dashboard.pbix",(0,D.jsx)("span",{children:"Power BI Desktop"})]}),(0,D.jsxs)("button",{type:"button",className:"pbi-btn",onClick:()=>i(!0),"aria-label":"Open the Power BI dashboard full size",children:[(0,D.jsx)("img",{src:t.cover.img,width:t.cover.w,height:t.cover.h,alt:t.cover.alt,loading:"lazy"}),(0,D.jsxs)("span",{className:"hint",children:[(0,D.jsx)(cu,{size:14,"aria-hidden":"true"})," Enlarge"]})]})]}),(0,D.jsxs)(pe,{delay:.1,children:[(0,D.jsx)("h3",{className:"mini",children:"KPI check"}),(0,D.jsx)("div",{className:"scroll-x",children:(0,D.jsxs)("table",{className:"chk",children:[(0,D.jsx)("thead",{children:(0,D.jsxs)("tr",{children:[(0,D.jsx)("th",{scope:"col",children:"KPI"}),(0,D.jsx)("th",{scope:"col",children:"Power BI"}),(0,D.jsx)("th",{scope:"col",children:"Python"}),(0,D.jsx)("th",{scope:"col",children:"SQL"}),(0,D.jsx)("th",{scope:"col",children:"Match"})]})}),(0,D.jsx)("tbody",{children:an.kpis.map(([l,u])=>(0,D.jsxs)("tr",{children:[(0,D.jsx)("th",{scope:"row",children:l}),(0,D.jsx)("td",{children:u}),(0,D.jsx)("td",{children:u}),(0,D.jsx)("td",{children:u}),(0,D.jsx)("td",{className:"ok",children:(0,D.jsx)(vi,{size:16,"aria-label":"Match"})})]},l))})]})})]})]}),(0,D.jsx)("ul",{className:"res",children:an.results.map(([l,u,d],c)=>(0,D.jsxs)(pe,{as:"li",delay:c%4*.06,children:[(0,D.jsx)("span",{children:l}),(0,D.jsx)("b",{children:(0,D.jsx)(Zs,{value:u})}),(0,D.jsx)("em",{children:d})]},l))}),(0,D.jsx)("div",{className:"tabs",role:"tablist","aria-label":"How the project was built",onKeyDown:n,children:an.tabs.map((l,u)=>(0,D.jsxs)("button",{id:"ct-"+u,type:"button",role:"tab","aria-selected":a===u,"aria-controls":"ct-panel",tabIndex:a===u?0:-1,onClick:()=>o(u),children:[(0,D.jsxs)("span",{className:"tn",children:["0",u+1]})," ",l.name,a===u&&(0,D.jsx)(re.span,{layoutId:"tabline",className:"tabline",transition:{duration:e?.4:0,ease:It}})]},l.name))}),(0,D.jsx)(Lo,{mode:"wait",children:(0,D.jsxs)(re.div,{id:"ct-panel",role:"tabpanel","aria-labelledby":"ct-"+a,className:"pane",initial:e?{opacity:0,y:16}:!1,animate:{opacity:1,y:0},exit:e?{opacity:0,y:-8}:void 0,transition:{duration:.35,ease:It},children:[(0,D.jsxs)("div",{children:[(0,D.jsx)("h3",{className:"pane-h",children:s.head}),s.text.map(l=>(0,D.jsx)("p",{children:l},l))]}),(0,D.jsxs)("div",{className:"term",children:[(0,D.jsxs)("div",{className:"bar",children:[(0,D.jsx)("span",{children:s.file}),(0,D.jsx)("span",{"aria-hidden":"true",children:"\u25CF \u25CF \u25CF"})]}),(0,D.jsx)("pre",{children:(0,D.jsx)("code",{children:s.code})})]})]},a)})]}),(0,D.jsx)(Lo,{children:r&&(0,D.jsxs)(re.div,{className:"lb",role:"dialog","aria-modal":"true","aria-label":"Power BI dashboard full size",onClick:()=>i(!1),initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:[(0,D.jsx)("button",{type:"button",className:"icon-btn lb-x","aria-label":"Close",autoFocus:!0,onClick:()=>i(!1),children:(0,D.jsx)(So,{size:20,"aria-hidden":"true"})}),(0,D.jsx)("img",{src:t.cover.img,alt:t.cover.alt})]})})]})}var ca=A(B(),1);var H=A(J(),1),ID=[["a","Stock adjustment",.05,1,.01,"How hard each company chases its inventory gap each week."],["b","Weight on supply line",0,1,.01,"How much of the beer already on order they count. Ignoring it causes the bullwhip."],["t","Forecast smoothing",.05,1,.01,"How quickly they react to the latest order they received."],["d","New customer demand",4,12,1,"Cases a week from week 5. The original game uses 8."]];function Ox(){let e=at(),[t,a]=(0,ca.useState)({...Si.human,d:8}),[o,r]=(0,ca.useState)("human"),[i,s]=(0,ca.useState)("orders"),[n,l]=(0,ca.useState)(36),[u,d]=(0,ca.useState)(0),c=(0,ca.useRef)(null),[f,{w:p,h:x}]=Xc(),L=(0,ca.useMemo)(()=>jc(t.a,t.b,t.t,t.d),[t]);(0,ca.useEffect)(()=>()=>clearInterval(c.current),[]);let T=()=>{clearInterval(c.current),l(36)},m=(U,C)=>{r(""),T(),a(P=>({...P,[U]:C}))},h=U=>{r(U),T(),a(C=>({...C,...Si[U]}))},g=()=>{if(clearInterval(c.current),d(C=>C+1),!e){l(36);return}let U=1;l(1),c.current=setInterval(()=>{U++,l(U),U>=36&&clearInterval(c.current)},140)},y=Math.max(1,n)-1,v=Math.max(...L.orders[4]),w=i==="orders"?L.orders:L.inv,I=i==="orders"?0:1,S=null;if(p&&x){let U=w.flat(),C=Math.min(0,...U),P=Math.max(...U,12),G=P-C>120?40:P-C>60?20:P-C>30?10:5;P=Math.ceil(P/G)*G,C=Math.floor(C/G)*G;let ne={l:40,r:12,t:12,b:24},j=p-ne.l-ne.r,ie=x-ne.t-ne.b,Se=_=>ne.l+_/35*j,rn=_=>ne.t+ie-(_-C)/(P-C||1)*ie,Fe=[];for(let _=C;_<=P;_+=G)Fe.push(_);S=(0,H.jsxs)("svg",{role:"img","aria-label":i==="orders"?"Weekly orders placed by each company":"Net inventory at each company",children:[Fe.map(_=>(0,H.jsxs)("g",{children:[(0,H.jsx)("line",{x1:ne.l,x2:p-ne.r,y1:rn(_),y2:rn(_),stroke:_===0?"#4a4644":"#1f1d1c"}),(0,H.jsx)("text",{x:ne.l-6,y:rn(_)+4,textAnchor:"end",children:_})]},_)),[1,5,10,15,20,25,30,36].filter(_=>p>420||_%10===0||_===5).map(_=>(0,H.jsx)("text",{x:Se(_-1),y:x-5,textAnchor:"middle",children:_===1?"Wk 1":_},_)),(0,H.jsx)("line",{x1:Se(4),x2:Se(4),y1:ne.t,y2:ne.t+ie,stroke:"#555",strokeDasharray:"3 4"}),(0,H.jsx)("text",{x:Se(4)+5,y:ne.t+12,children:"demand steps up"}),w.map((_,Kt)=>(0,H.jsx)("polyline",{fill:"none",stroke:Dx[Kt+I],strokeWidth:Kt+I===0?1.5:2.2,strokeDasharray:Kt+I===0?"4 3":void 0,strokeLinejoin:"round",points:_.slice(0,n).map((Co,Wc)=>`${Se(Wc).toFixed(1)},${rn(Co).toFixed(1)}`).join(" ")},Kt+I))]})}return(0,H.jsxs)("div",{className:"sim"+(u?u%2?" burstA":" burstB":""),children:[(0,H.jsx)("div",{className:"board",children:kx.map((U,C)=>{let P=C===0?null:L.inv[C-1][y],G=L.orders[C][y];return(0,H.jsxs)("div",{className:"tier"+(P!==null&&P<0?" neg":""),children:[(0,H.jsx)("b",{children:U}),(0,H.jsx)("strong",{children:C===0?Ws(G)+" / wk":Ws(P)}),(0,H.jsxs)("span",{children:[C===0?"demand":P<0?"cases backlogged":"cases in stock",", orders ",Ws(G)]})]},U)})}),(0,H.jsxs)("div",{className:"sim-body",children:[(0,H.jsxs)("div",{className:"ctrl",children:[(0,H.jsxs)("div",{className:"seg",role:"group","aria-label":"Ordering style",children:[(0,H.jsx)("button",{type:"button","aria-pressed":o==="human",onClick:()=>h("human"),children:"Typical players"}),(0,H.jsx)("button",{type:"button","aria-pressed":o==="book",onClick:()=>h("book"),children:"By the book"})]}),ID.map(([U,C,P,G,ne,j])=>(0,H.jsxs)("div",{className:"sl",children:[(0,H.jsxs)("label",{htmlFor:"bg-"+U,children:[C," ",(0,H.jsx)("output",{children:U==="d"?t.d+" cases":t[U].toFixed(2)})]}),(0,H.jsx)("input",{id:"bg-"+U,type:"range",min:P,max:G,step:ne,value:t[U],onChange:ie=>m(U,+ie.target.value)}),(0,H.jsx)("small",{children:j})]},U)),(0,H.jsxs)("button",{type:"button",className:"btn solid",onClick:g,children:[(0,H.jsx)(vo,{size:16,"aria-hidden":"true"})," Run 36 weeks"]})]}),(0,H.jsxs)("div",{children:[(0,H.jsxs)("div",{className:"views",children:[(0,H.jsxs)("div",{className:"seg",role:"group","aria-label":"Chart",children:[(0,H.jsx)("button",{type:"button","aria-pressed":i==="orders",onClick:()=>s("orders"),children:"Orders placed"}),(0,H.jsx)("button",{type:"button","aria-pressed":i==="inv",onClick:()=>s("inv"),children:"Net inventory"})]}),(0,H.jsxs)("span",{children:["Week ",n]})]}),(0,H.jsx)("div",{className:"fig",ref:f,children:S}),(0,H.jsx)("div",{className:"leg",children:w.map((U,C)=>(0,H.jsxs)("span",{children:[(0,H.jsx)("i",{style:{background:Dx[C+I]}}),kx[C+I]]},C))}),(0,H.jsxs)("div",{className:"stats",children:[(0,H.jsxs)("div",{children:[(0,H.jsx)("span",{children:"Factory peak order"}),(0,H.jsxs)("b",{children:[Ws(v)," cases"]})]}),(0,H.jsxs)("div",{children:[(0,H.jsx)("span",{children:"Bullwhip: factory vs customer peak"}),(0,H.jsxs)("b",{children:[(v/Math.max(...L.orders[0])).toFixed(1),"x"]})]}),(0,H.jsxs)("div",{children:[(0,H.jsx)("span",{children:"Chain cost, 36 weeks"}),(0,H.jsxs)("b",{children:["$",Ws(L.cost)]})]})]})]})]}),(0,H.jsx)("p",{className:"src",children:`Model: Sterman (1989), "Modeling managerial behavior", the Beer Distribution Game at MIT. Holding cost $0.50 per case per week, backlog cost $1.00. "Typical players" uses settings close to Sterman's estimates for real participants. "By the book" counts the full supply line.`})]})}var bo=A(B(),1);var k=A(J(),1),DI=xt.map(e=>e[0]),PI=xt.map(e=>e[1]),on={la0:Math.min(...DI)-.002,la1:Math.max(...DI)+.002,ln0:Math.min(...PI)-.003,ln1:Math.max(...PI)+.003},qx=()=>({t:0,logs:[],rng:MI(11)});function Vx(){let e=at(),[t,a]=(0,bo.useState)(15),[o,r]=(0,bo.useState)(!1),[i,s]=(0,bo.useState)(qx),[n,l]=(0,bo.useState)(0),[u,{w:d,h:c}]=Xc(),f=(0,bo.useRef)(t);f.current=t;let p=v=>{let w=Px(v.t/3600*vu),I=w[0]+(v.rng()-.5)*12e-5,S=w[1]+(v.rng()-.5)*18e-5,U=v.logs[v.logs.length-1],C=U?_c([U.lat,U.lng],[I,S])/((v.t-U.t)/3600||1):0;return{...v,logs:[...v.logs,{id:v.logs.length+1,t:v.t,lat:I,lng:S,v:C}]}};(0,bo.useEffect)(()=>{if(!o)return;let v=setInterval(()=>{s(w=>{let I=p({...w,t:w.t+f.current});return I.t/3600*vu>=Kc&&r(!1),I})},e?350:60);return()=>clearInterval(v)},[o,e]);let x=()=>{if(o){r(!1);return}l(v=>v+1),s(v=>{let w=v.t/3600*vu>=Kc?qx():v;return w.logs.length||(w=p(w)),w}),r(!0)},L=()=>{r(!1),s(qx())},{t:T,logs:m}=i,h=0;for(let v=1;v<m.length;v++)h+=_c([m[v-1].lat,m[v-1].lng],[m[v].lat,m[v].lng]);let g=T/3600,y=null;if(d&&c){let v=Math.cos(51.47*Math.PI/180),w=(on.ln1-on.ln0)*v,I=on.la1-on.la0,S=Math.min((d-40)/w,(c-40)/I),U=(d-w*S)/2,C=(c-I*S)/2,P=j=>U+(j-on.ln0)*v*S,G=j=>c-C-(j-on.la0)*S,ne=Px(g*vu);y=(0,k.jsxs)("svg",{role:"img","aria-label":"Map of a simulated walk around Cardiff Bay with logged points",children:[(0,k.jsx)("rect",{x:"0",y:G(51.4625),width:d,height:Math.max(0,c-G(51.4625)),fill:"#121012"}),Array.from({length:14},(j,ie)=>{let Se=ie/13*c;return(0,k.jsx)("line",{x1:"0",x2:d,y1:Se,y2:Se+(ie%3-1)*24,stroke:"#1a1817",strokeWidth:ie%4?1:3},"h"+ie)}),Array.from({length:18},(j,ie)=>{let Se=ie/17*d;return(0,k.jsx)("line",{x1:Se,x2:Se+(ie%3-1)*30,y1:"0",y2:c,stroke:"#1a1817",strokeWidth:ie%5?1:3},"v"+ie)}),(0,k.jsx)("polyline",{points:xt.map(j=>`${P(j[1]).toFixed(1)},${G(j[0]).toFixed(1)}`).join(" "),fill:"none",stroke:"#2c2928",strokeWidth:"6",strokeLinejoin:"round"}),xt.filter(j=>j[2]).map(j=>{let ie=P(j[1]),Se=ie>d-130;return(0,k.jsxs)("g",{children:[(0,k.jsx)("circle",{cx:ie,cy:G(j[0]),r:"4",fill:"#6d6866"}),(0,k.jsx)("text",{x:Se?ie-8:ie+8,y:G(j[0])+4,textAnchor:Se?"end":"start",children:j[2]})]},j[2])}),m.length>0&&(0,k.jsx)("polyline",{points:m.map(j=>`${P(j.lng).toFixed(1)},${G(j.lat).toFixed(1)}`).join(" "),fill:"none",stroke:"#e32b3c",strokeWidth:"2.5",strokeLinejoin:"round"}),m.map(j=>(0,k.jsx)("circle",{cx:P(j.lng).toFixed(1),cy:G(j.lat).toFixed(1),r:"2.5",fill:"#f2efeb"},j.id)),(0,k.jsx)("circle",{cx:P(ne[1]),cy:G(ne[0]),r:"14",fill:"rgba(227,43,60,.25)",className:"pulse-dot"}),(0,k.jsx)("circle",{cx:P(ne[1]),cy:G(ne[0]),r:"6",fill:"#e32b3c",stroke:"#fff",strokeWidth:"2"})]})}return(0,k.jsx)("div",{className:"sim"+(n?n%2?" burstA":" burstB":""),children:(0,k.jsxs)("div",{className:"gps",children:[(0,k.jsxs)("div",{className:"map",ref:u,children:[y,(0,k.jsxs)("span",{className:"badge",children:["Simulated time ",Yc(T)]})]}),(0,k.jsxs)("div",{className:"side",children:[(0,k.jsx)("div",{className:"seg",role:"group","aria-label":"Logging interval",children:[5,15,30].map(v=>(0,k.jsx)("button",{type:"button","aria-pressed":t===v,onClick:()=>a(v),children:v===5?"Log every 5 s":v+" s"},v))}),(0,k.jsxs)("div",{className:"row",children:[(0,k.jsx)("button",{type:"button",className:"btn solid",onClick:x,children:o?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(mu,{size:16,"aria-hidden":"true"})," Pause"]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(vo,{size:16,"aria-hidden":"true"})," Start tracking"]})}),(0,k.jsxs)("button",{type:"button",className:"btn",onClick:L,children:[(0,k.jsx)(hu,{size:16,"aria-hidden":"true"})," Reset"]})]}),(0,k.jsxs)("div",{className:"stats two",children:[(0,k.jsxs)("div",{children:[(0,k.jsx)("span",{children:"Points logged"}),(0,k.jsx)("b",{children:m.length})]}),(0,k.jsxs)("div",{children:[(0,k.jsx)("span",{children:"Distance"}),(0,k.jsxs)("b",{children:[h.toFixed(2)," km"]})]}),(0,k.jsxs)("div",{children:[(0,k.jsx)("span",{children:"Time tracked"}),(0,k.jsx)("b",{children:Yc(T)})]}),(0,k.jsxs)("div",{children:[(0,k.jsx)("span",{children:"Avg speed"}),(0,k.jsxs)("b",{children:[g>0&&m.length>1?(h/g).toFixed(1):"0.0"," km/h"]})]})]}),(0,k.jsxs)("div",{className:"db",children:[(0,k.jsxs)("div",{className:"bar",children:[(0,k.jsx)("span",{children:"locations.sqlite"}),(0,k.jsxs)("span",{children:[m.length," rows"]})]}),(0,k.jsx)("div",{className:"scroll-x",children:(0,k.jsxs)("table",{children:[(0,k.jsx)("thead",{children:(0,k.jsxs)("tr",{children:[(0,k.jsx)("th",{children:"id"}),(0,k.jsx)("th",{children:"time"}),(0,k.jsx)("th",{children:"lat"}),(0,k.jsx)("th",{children:"lng"}),(0,k.jsx)("th",{children:"km/h"})]})}),(0,k.jsx)("tbody",{children:m.length?m.slice(-6).reverse().map((v,w)=>(0,k.jsxs)("tr",{className:w===0&&o?"new":"",children:[(0,k.jsx)("td",{children:v.id}),(0,k.jsx)("td",{children:Yc(v.t)}),(0,k.jsx)("td",{children:v.lat.toFixed(5)}),(0,k.jsx)("td",{children:v.lng.toFixed(5)}),(0,k.jsx)("td",{children:v.v.toFixed(1)})]},v.id)):(0,k.jsx)("tr",{children:(0,k.jsx)("td",{colSpan:"5",className:"empty",children:"No rows yet. Press Start tracking."})})})]})})]})]})]})})}var ve=A(J(),1);function Fx(){return(0,ve.jsx)("section",{className:"band",id:"demos","aria-labelledby":"demos-h",children:(0,ve.jsxs)("div",{className:"wrap",children:[(0,ve.jsxs)("div",{className:"sec-head",children:[(0,ve.jsx)(pe,{head:!0,children:(0,ve.jsxs)("h2",{id:"demos-h",className:"display",children:["Live demos. ",(0,ve.jsx)("span",{className:"acc",children:"Press run."})]})}),(0,ve.jsx)(pe,{delay:.1,className:"sec-note",children:(0,ve.jsx)("p",{children:"Two of my projects, rebuilt as small simulations you can play with right here."})})]}),(0,ve.jsxs)("article",{className:"demo",id:"demo-beer","aria-labelledby":"beer-h",children:[(0,ve.jsxs)(pe,{className:"demo-head",children:[(0,ve.jsxs)("p",{className:"live",children:[(0,ve.jsx)("i",{"aria-hidden":"true"}),"Live. Press Run"]}),(0,ve.jsx)("h3",{id:"beer-h",className:"display sm",children:"The Beer Game: see the bullwhip"}),(0,ve.jsx)("p",{children:"MIT's Beer Game is the classic supply chain dynamics simulation. Four companies pass orders up and beer down a chain, with two-week delays at each step. Every inventory starts at 12 cases with 4 cases a week flowing through, then customer demand steps up in week 5. Each company orders with Sterman's anchor-and-adjust rule."})]}),(0,ve.jsx)(pe,{children:(0,ve.jsx)(Ox,{})})]}),(0,ve.jsxs)("article",{className:"demo",id:"demo-tracker","aria-labelledby":"trk-h",children:[(0,ve.jsxs)(pe,{className:"demo-head",children:[(0,ve.jsxs)("p",{className:"live",children:[(0,ve.jsx)("i",{"aria-hidden":"true"}),"Live. Press Start"]}),(0,ve.jsx)("h3",{id:"trk-h",className:"display sm",children:"Tracker demo: log a walk"}),(0,ve.jsx)("p",{children:"This copies my location app's flow. A simulated phone walks a loop around Cardiff Bay, the tracker logs a point at the interval you choose, each point is written to a table like the SQLite store, and the map and figures update as it goes. The positions are simulated, with small GPS noise added."})]}),(0,ve.jsx)(pe,{children:(0,ve.jsx)(Vx,{})})]})]})})}var OI=A(B(),1);var RI=[{title:"Team Supervisor",org:"Sword Security Group",place:"Cardiff",dates:"Nov 2025 to Nov 2026",year:"2026",points:["Promoted from Event Operations Steward in January 2026.","Led teams of 8 to 15 stewards at large events, covering crowd management, access control and safety compliance."]},{title:"IT Business Analyst Intern",org:"London Success Academy",place:"Remote",dates:"Apr to Jun 2026",year:"2026",points:["Requirements gathering, documentation and process improvement with business stakeholders."]},{title:"Business and Operations Insight",org:"Budweiser Brewing Group (AB InBev)",place:"Cardiff",dates:"Mar 2026",year:"2026",points:["Selected for a Business and Operations Insight Day, focused on operations and supply chain management."]},{title:"Business Insight",org:"Hodge",place:"Cardiff",dates:"Mar 2026",year:"2026",points:["Insight programme at a specialist bank, covering how its teams are structured and how it reports and checks performance."]},{title:"AI Data Analyst Intern",org:"Uptrail",place:"Remote",dates:"Jan to Mar 2026",year:"2026",points:["Cleaned and analysed business data and used LLM prompting to automate manual data preparation."]},{title:"Backend Operations Associate",org:"Amazon Transportation",place:"India",dates:"Jan to Sep 2023",year:"2023",points:["Analysed shipment data in Excel and built reports on dispatch accuracy, turnaround time and route efficiency.","Process changes cut order processing errors."]},{title:"Account Manager",org:"Karnataka State Souharda Federal Cooperative",place:"Bagalkot",dates:"Sep 2022 to Feb 2023",year:"2022",points:["Managed 250+ retail banking clients and ran account opening, KYC checks, loan documentation and transaction monitoring."]}],EI=[{title:"MSc Business Analytics, Distinction",org:"Cardiff Business School, Cardiff University",note:"82% average"},{title:"BBA",org:"Rani Channamma University",note:""}],BI=[{label:"Data and BI",items:"Power BI, DAX, Power Query, SQL, Python (pandas), Excel, VBA"},{label:"Systems",items:"SAP ERP, Git and GitHub, SharePoint, JIRA, Confluence"},{label:"Certifications",items:"SAP ERP module. Data Analyst Internship Programme, Uptrail. IT Business Analytics, Coursera. PL-300 in progress"}],HI=[{title:"Start with the question",text:"Agree what decision the numbers are for before building anything."},{title:"Check every number",text:"Rebuild key figures in a second tool. If they differ, find out why."},{title:"Show it simply",text:"One clear chart beats five clever ones."},{title:"Write it down",text:"Document the steps so anyone can repeat them."}];var be=A(J(),1);function Nx(){let e=at(),[t,a]=(0,OI.useState)(0);return(0,be.jsx)("section",{className:"band alt",id:"experience","aria-labelledby":"exp-h",children:(0,be.jsxs)("div",{className:"wrap exp",children:[(0,be.jsxs)("div",{children:[(0,be.jsx)(pe,{head:!0,children:(0,be.jsxs)("h2",{id:"exp-h",className:"display",children:["Experience. ",(0,be.jsx)("span",{className:"acc",children:"Learned fast."})]})}),(0,be.jsxs)(pe,{delay:.1,children:[(0,be.jsx)("p",{className:"big",children:(0,be.jsx)(Zs,{value:"250+"})}),(0,be.jsx)("p",{className:"big-note",children:"Retail banking clients I managed before moving into analytics, which is where I learned that every number has a person behind it."})]})]}),(0,be.jsx)("ol",{className:"timeline",children:RI.map((o,r)=>{let i=t===r;return(0,be.jsxs)(pe,{as:"li",delay:Math.min(r,5)*.05,children:[(0,be.jsx)("h3",{children:(0,be.jsxs)("button",{type:"button",className:"tl-btn","aria-expanded":i,"aria-controls":"tl-"+r,id:"tlb-"+r,onClick:()=>a(i?-1:r),children:[(0,be.jsx)("span",{className:"tl-year",children:o.year}),(0,be.jsxs)("span",{className:"tl-main",children:[(0,be.jsx)("span",{className:"tl-title",children:o.title}),(0,be.jsxs)("span",{className:"tl-org",children:[o.org,". ",o.place,". ",o.dates]})]}),(0,be.jsx)(nu,{size:20,"aria-hidden":"true",className:"chev"+(i?" up":"")})]})}),(0,be.jsx)(Lo,{initial:!1,children:i&&(0,be.jsx)(re.div,{id:"tl-"+r,role:"region","aria-labelledby":"tlb-"+r,className:"tl-body",initial:e?{height:0,opacity:0}:!1,animate:{height:"auto",opacity:1},exit:e?{height:0,opacity:0}:{opacity:0},transition:{duration:e?.4:0,ease:It},children:(0,be.jsx)("ul",{children:o.points.map(s=>(0,be.jsx)("li",{children:s},s))})})})]},o.title+o.org)})})]})})}var fe=A(J(),1);function zx(){return(0,fe.jsx)("section",{className:"band",id:"about","aria-labelledby":"about-h",children:(0,fe.jsxs)("div",{className:"wrap",children:[(0,fe.jsx)(pe,{head:!0,children:(0,fe.jsxs)("h2",{id:"about-h",className:"display",children:["About me. ",(0,fe.jsx)("span",{className:"acc",children:"Data that decides."})]})}),(0,fe.jsxs)("div",{className:"about",children:[(0,fe.jsxs)(pe,{className:"about-text",children:[(0,fe.jsx)("p",{className:"lead",children:"I'm a business and data analyst in Cardiff. I finished an MSc in Business Analytics at Cardiff Business School with a Distinction and an 82% average."}),(0,fe.jsx)("p",{children:"Before that I managed retail banking clients in India, analysed shipment data at Amazon, and led event teams in Cardiff. Every one of those jobs ran on numbers someone had to trust, so I build dashboards the same way: answer the real question, then prove the figures."}),Pe.preferences.showEducation&&(0,fe.jsxs)("dl",{className:"facts",children:[(0,fe.jsxs)("div",{children:[(0,fe.jsx)("dt",{children:"Education"}),(0,fe.jsx)("dd",{children:EI.map(e=>(0,fe.jsxs)("span",{children:[e.title,". ",e.org]},e.title))})]}),BI.map(e=>(0,fe.jsxs)("div",{children:[(0,fe.jsx)("dt",{children:e.label}),(0,fe.jsx)("dd",{children:e.items})]},e.label))]})]}),(0,fe.jsxs)(pe,{delay:.1,className:"about-side",children:[(0,fe.jsx)("ol",{className:"process",children:HI.map((e,t)=>(0,fe.jsxs)("li",{children:[(0,fe.jsxs)("b",{children:["0",t+1]}),(0,fe.jsxs)("div",{children:[(0,fe.jsx)("h3",{children:e.title}),(0,fe.jsx)("p",{children:e.text})]})]},e.title))}),(0,fe.jsxs)("figure",{className:"note",children:[(0,fe.jsx)("blockquote",{children:"Build the dashboard. Then prove every number on it."}),(0,fe.jsx)("figcaption",{children:"Deepak"})]})]})]})]})})}var Iu=A(B(),1);var R=A(J(),1),wD=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);function qI(){let e=Pe.contact,[t,a]=(0,Iu.useState)(""),[o,r]=(0,Iu.useState)({name:"",email:"",message:""}),[i,s]=(0,Iu.useState)({}),[n,l]=(0,Iu.useState)(""),u=()=>{let f=p=>{a(p),setTimeout(()=>a(""),2e3)};navigator.clipboard?navigator.clipboard.writeText(e.email).then(()=>f("Copied"),()=>f("Select it")):f("Select it")},d=f=>{f.preventDefault();let p={};if(o.name.trim()||(p.name="Please add your name."),wD(o.email)||(p.email="Please add a valid email."),o.message.trim().length<10&&(p.message="Please write a few words."),s(p),Object.keys(p).length){document.getElementById("cf-"+Object.keys(p)[0])?.focus();return}let x=encodeURIComponent(`Portfolio enquiry from ${o.name.trim()}`),L=encodeURIComponent(`${o.message.trim()}

${o.name.trim()}
${o.email.trim()}`);window.location.href=`mailto:${e.email}?subject=${x}&body=${L}`,l("Your email app should open with the message ready. Press send there to deliver it.")},c=(f,p,x="text")=>(0,R.jsxs)("div",{className:"fld",children:[(0,R.jsx)("label",{htmlFor:"cf-"+f,children:p}),x==="area"?(0,R.jsx)("textarea",{id:"cf-"+f,rows:"4",value:o[f],"aria-invalid":!!i[f],"aria-describedby":i[f]?"cfe-"+f:void 0,onChange:L=>r({...o,[f]:L.target.value})}):(0,R.jsx)("input",{id:"cf-"+f,type:x,autoComplete:f==="email"?"email":"name",value:o[f],"aria-invalid":!!i[f],"aria-describedby":i[f]?"cfe-"+f:void 0,onChange:L=>r({...o,[f]:L.target.value})}),i[f]&&(0,R.jsx)("span",{className:"ferr",id:"cfe-"+f,children:i[f]})]});return(0,R.jsx)("section",{className:"band",id:"contact","aria-labelledby":"contact-h",children:(0,R.jsxs)("div",{className:"wrap contact",children:[(0,R.jsxs)("div",{children:[(0,R.jsx)(pe,{head:!0,children:(0,R.jsxs)("h2",{id:"contact-h",className:"display",children:["Let's work ",(0,R.jsx)("span",{className:"acc",children:"together."})]})}),(0,R.jsxs)(pe,{delay:.1,children:[(0,R.jsx)("p",{className:"lead",children:"I'm looking for business analyst and data analyst roles in the UK. I'm eligible to work in the UK and can start soon."}),(0,R.jsx)("div",{className:"row",children:(0,R.jsxs)(Lu,{href:"mailto:"+e.email,className:"btn solid",children:[(0,R.jsx)(du,{size:16,"aria-hidden":"true"})," Email me"]})}),(0,R.jsxs)("ul",{className:"links",children:[(0,R.jsxs)("li",{children:[(0,R.jsx)("span",{children:"Email"}),(0,R.jsx)("b",{children:e.email}),(0,R.jsxs)("button",{type:"button",className:"mini-btn",onClick:u,"aria-label":"Copy email address",children:[t?(0,R.jsx)(vi,{size:14,"aria-hidden":"true"}):(0,R.jsx)(uu,{size:14,"aria-hidden":"true"}),t||"Copy"]})]}),e.linkedin&&(0,R.jsxs)("li",{children:[(0,R.jsx)("span",{children:"LinkedIn"}),(0,R.jsxs)("a",{href:e.linkedin,target:"_blank",rel:"noopener noreferrer",children:["in/deepak-chavan87 ",(0,R.jsx)(Xa,{size:14,"aria-hidden":"true"})]})]}),e.github&&(0,R.jsxs)("li",{children:[(0,R.jsx)("span",{children:"GitHub"}),(0,R.jsxs)("a",{href:e.github,target:"_blank",rel:"noopener noreferrer",children:["deepaklc87 ",(0,R.jsx)(Xa,{size:14,"aria-hidden":"true"})]})]}),(0,R.jsxs)("li",{children:[(0,R.jsx)("span",{children:"Location"}),(0,R.jsx)("b",{children:Pe.identity.location})]})]})]})]}),Pe.preferences.showContactForm&&(0,R.jsx)(pe,{delay:.15,children:(0,R.jsxs)("form",{className:"form",onSubmit:d,noValidate:!0,children:[(0,R.jsx)("h3",{className:"mini",children:"Send a message"}),c("name","Your name"),c("email","Your email","email"),c("message","Message","area"),(0,R.jsxs)("button",{type:"submit",className:"btn solid",children:["Write the email ",(0,R.jsx)(Xa,{size:16,"aria-hidden":"true"})]}),(0,R.jsx)("p",{className:"fnote",role:"status",children:n||"This opens your own email app. Nothing is sent from this page."})]})})]})})}function VI(){let e=Pe.identity;return(0,R.jsx)("footer",{className:"ftr",children:(0,R.jsxs)("div",{className:"wrap",children:[(0,R.jsx)("p",{className:"ftr-big","aria-hidden":"true",children:e.headline}),(0,R.jsxs)("div",{className:"ftr-row",children:[(0,R.jsxs)("span",{children:[e.fullName,", ",new Date().getFullYear()]}),(0,R.jsxs)("span",{className:"ftr-links",children:[(0,R.jsx)("a",{href:Pe.contact.linkedin,target:"_blank",rel:"noopener noreferrer",children:"LinkedIn"}),(0,R.jsx)("a",{href:Pe.contact.github,target:"_blank",rel:"noopener noreferrer",children:"GitHub"}),(0,R.jsx)("a",{href:"mailto:"+Pe.contact.email,children:"Email"}),(0,R.jsxs)("a",{href:"#top",className:"top-link",children:[(0,R.jsx)(su,{size:14,"aria-hidden":"true"})," Top"]})]})]}),(0,R.jsxs)("p",{className:"credit",children:["Motion button: ",(0,R.jsx)("a",{href:"https://github.com/imperfec-t/swarmline",target:"_blank",rel:"noopener noreferrer",children:"Swarmline"})," (MIT), with cursor motion after Swarm Rebuild by Dhvanil Patel and Swarm by Joel Califa."]})]})})}var ft=A(J(),1),NI=Pe.motionStorageKey,UD=()=>{try{let e=localStorage.getItem(NI);if(e==="on"||e==="off")return e==="on"}catch{}return!window.matchMedia("(prefers-reduced-motion: reduce)").matches};function AD(){let[e,t]=(0,bi.useState)(UD),a=()=>t(i=>{try{localStorage.setItem(NI,i?"off":"on")}catch{}return!i});(0,bi.useEffect)(()=>{document.documentElement.classList.toggle("still",!e)},[e]);let o=(0,bi.useMemo)(()=>({on:e,toggle:a}),[e]),r=(0,bi.useMemo)(()=>[{id:"work",label:"Work"},{id:"demos",label:"Live demos"},...Pe.preferences.showExperience?[{id:"experience",label:"Experience"}]:[],{id:"about",label:"About"},{id:"contact",label:"Contact"}],[]);return(0,ft.jsx)(ou.Provider,{value:o,children:(0,ft.jsxs)(hx,{reducedMotion:e?"never":"always",children:[(0,ft.jsx)("a",{className:"skip",href:"#work",children:"Skip to work"}),(0,ft.jsx)(Ax,{links:r}),(0,ft.jsxs)("main",{children:[(0,ft.jsx)(Mx,{}),(0,ft.jsx)(Bx,{}),(0,ft.jsx)(Hx,{}),(0,ft.jsx)(Fx,{}),Pe.preferences.showExperience&&(0,ft.jsx)(Nx,{}),(0,ft.jsx)(zx,{}),(0,ft.jsx)(qI,{})]}),(0,ft.jsx)(VI,{}),(0,ft.jsx)(wI,{})]})})}(0,FI.createRoot)(document.getElementById("root")).render((0,ft.jsx)(AD,{}));})();
