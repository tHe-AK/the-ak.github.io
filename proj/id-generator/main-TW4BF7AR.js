import{$ as A,$a as z,$b as Tn,A as ki,Aa as Vl,Ab as J,B as ja,Ba as Bl,Bb as ln,C as El,Ca as zl,Cb as Fe,D as Ua,Da as jl,Db as K,E as Ni,Ea as Ul,Eb as Z,F as $e,Fa as Hl,Fb as Ql,G as lt,Ga as $l,Gb as Jl,H as ke,Ha as It,Hb as Wa,I as Ml,Ia as Gl,Ib as ft,J as Et,Ja as sn,Jb as B,K as ne,Ka as Wl,Kb as Nt,L as Qe,La as $a,Lb as p,M as oe,Ma as Xl,Mb as se,N as P,Na as Je,Nb as Oe,O as _,Oa as b,Ob as ed,P as H,Pa as dt,Pb as Xa,Q as d,Qa as Ae,Qb as Ka,R as tn,Ra as ge,Rb as Za,S as Il,Sa as Ti,Sb as ve,T as it,Ta as Ri,Tb as td,U as kl,Ua as An,Ub as nd,V as Ve,Va as ee,Vb as id,W as pe,Wa as Kl,Wb as Pe,X as fe,Xa as ct,Xb as le,Y as Ai,Ya as On,Yb as Pi,Z as Nl,Za as Zl,Zb as zt,_ as Y,_a as Fi,_b as Te,a as E,aa as Pt,ab as L,ac as rd,b as ye,ba as Q,bb as O,bc as De,c as yl,ca as N,cb as Yl,cc as od,d as wt,da as Lt,db as Ga,dc as ad,e as _e,ea as Al,eb as xe,ec as j,f as qe,fa as Ol,fb as kt,fc as Rn,g as S,ga as ie,gb as ql,gc as Ya,h as wi,ha as Nn,hb as Bt,hc as Li,i as vl,ia as Tl,ib as ae,j as _l,ja as nn,jb as G,k as Ie,ka as rn,kb as W,l as xl,la as Vt,lb as ut,m as re,ma as Rl,mb as mt,n as Di,na as rt,nb as ce,o as Cl,oa as Ge,ob as f,p as Ei,pa as Fl,pb as h,q as Mi,qa as Pl,qb as Re,r as nt,ra as Ne,rb as I,s as Se,sa as Mt,sb as T,t as Ba,ta as M,tb as Be,u as Sl,ua as $,ub as je,v as wl,va as Ha,vb as et,w as Ii,wa as Ll,wb as X,x as Dt,xa as Oi,xb as pt,y as Dl,ya as on,yb as R,z as za,za as an,zb as we}from"./chunk-LLN7M52Z.js";var sd=null;function We(){return sd}function qa(r){sd??=r}var Fn=class{},dn=(()=>{class r{historyGo(e){throw new Error("")}static \u0275fac=function(t){return new(t||r)};static \u0275prov=oe({token:r,factory:()=>d(ld),providedIn:"platform"})}return r})();var ld=(()=>{class r extends dn{_location;_history;_doc=d(A);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return We().getBaseHref(this._doc)}onPopState(e){let t=We().getGlobalEventTarget(this._doc,"window");return t.addEventListener("popstate",e,!1),()=>t.removeEventListener("popstate",e)}onHashChange(e){let t=We().getGlobalEventTarget(this._doc,"window");return t.addEventListener("hashchange",e,!1),()=>t.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,t,i){this._history.pushState(e,t,i)}replaceState(e,t,i){(i===""?this.href:new URL(i,this._doc.baseURI).href)===this.href?this._history.replaceState(e,t):this._history.replaceState(e,t,i)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(t){return new(t||r)};static \u0275prov=oe({token:r,factory:()=>new r,providedIn:"platform"})}return r})();function ud(r,n){return r?n?r.endsWith("/")?n.startsWith("/")?r+n.slice(1):r+n:n.startsWith("/")?r+n:`${r}/${n}`:r:n}function dd(r){let n=r.search(/#|\?|$/);return r[n-1]==="/"?r.slice(0,n-1)+r.slice(n):r}function At(r){return r&&r[0]!=="?"?`?${r}`:r}var Vi=(()=>{class r{historyGo(e){throw new Error("")}static \u0275fac=function(t){return new(t||r)};static \u0275prov=oe({token:r,factory:()=>d(Yu),providedIn:"root"})}return r})(),Zu=new _(""),Yu=(()=>{class r extends Vi{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,t){super(),this._platformLocation=e,this._baseHref=t??this._platformLocation.getBaseHrefFromDOM()??d(A).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return ud(this._baseHref,e)}path(e=!1){let t=this._platformLocation.pathname+At(this._platformLocation.search),i=this._platformLocation.hash;return i&&e?`${t}${i}`:t}pushState(e,t,i,o){let a=this.prepareExternalUrl(i+At(o));this._platformLocation.pushState(e,t,a)}replaceState(e,t,i,o){let a=this.prepareExternalUrl(i+At(o));this._platformLocation.replaceState(e,t,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(t){return new(t||r)(H(dn),H(Zu,8))};static \u0275prov=oe({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();var Bi=(()=>{class r{_subject=new S;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let t=this._locationStrategy.getBaseHref();this._basePath=Ju(dd(cd(t))),this._locationStrategy.onPopState(i=>{let o={url:this.path(!0),pop:!0,state:i.state,type:i.type};i.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,t=""){return this.path()==this.normalize(e+At(t))}normalize(e){return r.stripTrailingSlash(Qu(this._basePath,cd(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,t="",i=null){this._locationStrategy.pushState(i,"",e,t),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+At(t)),i)}replaceState(e,t="",i=null){this._locationStrategy.replaceState(i,"",e,t),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+At(t)),i)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(t=>{this._notifyUrlChangeListeners(t.url,t.state)}),()=>{let t=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(t,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",t){this._urlChangeListeners.forEach(i=>i(e,t))}subscribe(e,t,i){return this._subject.subscribe({next:e,error:t??void 0,complete:i??void 0})}static normalizeQueryParams=At;static joinWithSlash=ud;static stripTrailingSlash=dd;static \u0275fac=function(t){return new(t||r)(H(Vi))};static \u0275prov=oe({token:r,factory:()=>qu(),providedIn:"root"})}return r})();function qu(){return new Bi(H(Vi))}function Qu(r,n){if(!r||!n.startsWith(r))return n;let e=n.substring(r.length);return e===""||["/",";","?","#"].includes(e[0])?e:n}function cd(r){return r.replace(/\/index\.html$/,"")}function Ju(r){if(new RegExp("^(https?:)?//").test(r)){let[,e]=r.split(/\/\/[^\/]+/);return e}return r}var ts=(()=>{class r{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=d(Y);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let t=this._viewContainerRef;if(this._viewRef&&t.remove(t.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let i=this._createContextForwardProxy();this._viewRef=t.createEmbeddedView(this.ngTemplateOutlet,i,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,t,i)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,t,i):!1,get:(e,t,i)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,t,i)}})}static \u0275fac=function(t){return new(t||r)(ee(ct))};static \u0275dir=O({type:r,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[Ne]})}return r})();function tm(r,n){return new ne(2100,!1)}var Qa=class{createSubscription(n,e,t){return le(()=>n.subscribe({next:e,error:t}))}dispose(n){le(()=>n.unsubscribe())}},Ja=class{createSubscription(n,e,t){return n.then(i=>e?.(i),i=>t?.(i)),{unsubscribe:()=>{e=null,t=null}}}dispose(n){n.unsubscribe()}},nm=new Ja,im=new Qa,ns=(()=>{class r{_ref;_latestValue=null;markForCheckOnValueUpdate=!0;_subscription=null;_obj=null;_strategy=null;applicationErrorHandler=d(Al);constructor(e){this._ref=e}ngOnDestroy(){this._subscription&&this._dispose(),this._ref=null}transform(e){if(!this._obj){if(e)try{this.markForCheckOnValueUpdate=!1,this._subscribe(e)}finally{this.markForCheckOnValueUpdate=!0}return this._latestValue}return e!==this._obj?(this._dispose(),this.transform(e)):this._latestValue}_subscribe(e){this._obj=e,this._strategy=this._selectStrategy(e),this._subscription=this._strategy.createSubscription(e,t=>this._updateLatestValue(e,t),t=>this.applicationErrorHandler(t))}_selectStrategy(e){if(On(e))return nm;if(Zl(e))return im;throw tm(r,e)}_dispose(){this._strategy.dispose(this._subscription),this._latestValue=null,this._subscription=null,this._obj=null}_updateLatestValue(e,t){e===this._obj&&(this._latestValue=t,this.markForCheckOnValueUpdate&&this._ref?.markForCheck())}static \u0275fac=function(t){return new(t||r)(ee(De,16))};static \u0275pipe=Yl({name:"async",type:r,pure:!1})}return r})();var zi=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({})}return r})();function Pn(r,n){n=encodeURIComponent(n);for(let e of r.split(";")){let t=e.indexOf("="),[i,o]=t==-1?[e,""]:[e.slice(0,t),e.slice(t+1)];if(i.trim()!==n)continue;let a=o;try{a=decodeURIComponent(o)}catch(s){}return a.length>1&&a[0]==='"'&&a[a.length-1]==='"'&&(a=a.slice(1,-1)),a}return null}var is="browser";function md(r){return r===is}var Ln=class{_doc;constructor(n){this._doc=n}manager},ji=(()=>{class r extends Ln{constructor(e){super(e)}supports(e){return!0}addEventListener(e,t,i,o){return e.addEventListener(t,i,o),()=>this.removeEventListener(e,t,i,o)}removeEventListener(e,t,i,o){return e.removeEventListener(t,i,o)}static \u0275fac=function(t){return new(t||r)(H(A))};static \u0275prov=oe({token:r,factory:r.\u0275fac})}return r})(),$i=new _(""),ss=(()=>{class r{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,t){this._zone=t,e.forEach(a=>{a.manager=this});let i=e.filter(a=>!(a instanceof ji));this._plugins=i.slice().reverse();let o=e.find(a=>a instanceof ji);o&&this._plugins.push(o)}addEventListener(e,t,i,o){return this._findPluginFor(t).addEventListener(e,t,i,o)}getZone(){return this._zone}_findPluginFor(e){let t=this._eventNameToPlugin.get(e);if(t)return t;if(t=this._plugins.find(o=>o.supports(e)),!t)throw new ne(-5101,!1);return this._eventNameToPlugin.set(e,t),t}static \u0275fac=function(t){return new(t||r)(H($i),H(N))};static \u0275prov=oe({token:r,factory:r.\u0275fac})}return r})(),rs="ng-app-id";function pd(r){for(let n of r)n.remove()}function fd(r,n){let e=n.createElement("style");return e.textContent=r,e}function sm(r,n,e,t){let i=r.head?.querySelectorAll(`style[${rs}="${n}"],link[${rs}="${n}"]`);if(!i||i.length===0)return!1;for(let o of i)o.removeAttribute(rs),o instanceof HTMLLinkElement?t.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function as(r,n){let e=n.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",r),e}var ls=(()=>{class r{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,t,i,o={}){this.doc=e,this.appId=t,this.nonce=i,sm(e,t,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,t){for(let i of e)this.addUsage(i,this.inline,fd);t?.forEach(i=>this.addUsage(i,this.external,as))}removeStyles(e,t){for(let i of e)this.removeUsage(i,this.inline);t?.forEach(i=>this.removeUsage(i,this.external))}addUsage(e,t,i){let o=t.get(e);o?o.usage++:t.set(e,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,i(e,this.doc)))})}removeUsage(e,t){let i=t.get(e);i&&(i.usage--,i.usage<=0&&(pd(i.elements),t.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])pd(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[t,{elements:i}]of this.inline)i.push(this.addElement(e,fd(t,this.doc)));for(let[t,{elements:i}]of this.external)i.push(this.addElement(e,as(t,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let t of[...this.inline.values(),...this.external.values()]){let i=[];for(let o of t.elements)o.parentNode===e?o.remove():i.push(o);t.elements=i}}addElement(e,t){return this.nonce&&t.setAttribute("nonce",this.nonce),e.appendChild(t)}static \u0275fac=function(t){return new(t||r)(H(A),H(Nn),H(Vt,8),H(nn))};static \u0275prov=oe({token:r,factory:r.\u0275fac})}return r})(),os={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},ds=/%COMP%/g;var gd="%COMP%",lm=`_nghost-${gd}`,dm=`_ngcontent-${gd}`,cm=!0,um=new _("",{factory:()=>cm}),mm=new _("");function pm(r){return dm.replace(ds,r)}function fm(r){return lm.replace(ds,r)}function bd(r,n){return n.map(e=>e.replace(ds,r))}var Bn=(()=>{class r{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,t,i,o,a,s,l=null,c=null,u=null){this.eventManager=e,this.sharedStylesHost=t,this.appId=i,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=l,this.tracingService=c,this.cssVarNamespace=u??"",this.defaultRenderer=new cn(e,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,t){if(!e||!t)return this.defaultRenderer;let i=this.getOrCreateRenderer(e,t);return i instanceof Hi?i.applyToHost(e):i instanceof Vn&&i.applyStyles(),i}getOrCreateRenderer(e,t){let i=this.rendererByCompId,o=i.get(t.id);if(!o){let a=this.doc,s=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,g=this.tracingService;switch(t.encapsulation){case Oi.Emulated:o=new Hi(l,c,t,this.appId,u,a,s,g,this.cssVarNamespace);break;case Oi.ShadowDom:return new Ui(l,e,t,a,s,this.nonce,g,this.cssVarNamespace,c);case Oi.ExperimentalIsolatedShadowDom:return new Ui(l,e,t,a,s,this.nonce,g,this.cssVarNamespace);default:o=new Vn(l,c,t,u,a,s,g,this.cssVarNamespace);break}i.set(t.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(t){return new(t||r)(H(ss),H(An),H(Nn),H(um),H(A),H(N),H(Vt),H($a,8),H(mm,8))};static \u0275prov=oe({token:r,factory:r.\u0275fac})}return r})(),cn=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,t,i,o=""){this.eventManager=n,this.doc=e,this.ngZone=t,this.tracingService=i,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(os[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(hd(n)?n.content:n).appendChild(e)}insertBefore(n,e,t){if(n){let i=hd(n)?n.content:n;try{i.insertBefore(e,t)}catch(o){throw t!=null&&t.parentNode!==i?new ne(-5106,!1):o}}}removeChild(n,e){e.remove()}selectRootElement(n,e){let t=typeof n=="string"?this.doc.querySelector(n):n;if(!t)throw new ne(-5104,!1);return e||(t.textContent=""),t}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,t,i){if(i){e=i+":"+e;let o=os[i];o?n.setAttributeNS(o,e,t):n.setAttribute(e,t)}else n.setAttribute(e,t)}removeAttribute(n,e,t){if(t){let i=os[t];i?n.removeAttributeNS(i,e):n.removeAttribute(`${t}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,t,i){let o=e.startsWith("--");o&&(e=e.replace("%NS%",this.cssVarNamespace)),o||i&(sn.DashCase|sn.Important)?n.style.setProperty(e,t,i&sn.Important?"important":""):n.style[e]=t}removeStyle(n,e,t){let i=e.startsWith("--");i&&(e=e.replace("%NS%",this.cssVarNamespace)),i||t&sn.DashCase?n.style.removeProperty(e):n.style[e]=""}setProperty(n,e,t){n!=null&&(n[e]=t)}setValue(n,e){n.nodeValue=e}listen(n,e,t,i){if(typeof n=="string"&&(n=We().getGlobalEventTarget(this.doc,n),!n))throw new ne(-5102,!1);let o=this.decoratePreventDefault(t);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,i)}decoratePreventDefault(n){return e=>{if(e==="__ngUnwrap__")return n;n(e)===!1&&e.preventDefault()}}};function yd(r){r instanceof cn&&(r.throwOnSyntheticProps=!1)}function hd(r){return r.tagName==="TEMPLATE"&&r.content!==void 0}var Ui=class extends cn{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,t,i,o,a,s,l,c){super(n,i,o,s,l),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let u=t.styles;u=bd(t.id,u).map(x=>x.replace(/%NS%/g,l));for(let x of u){let y=document.createElement("style");a&&y.setAttribute("nonce",a),y.textContent=x,this.shadowRoot.appendChild(y)}let g=t.getExternalStyles?.();if(g)for(let x of g){let y=as(x,i);a&&y.setAttribute("nonce",a),this.shadowRoot.appendChild(y)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,t){return super.insertBefore(this.nodeOrShadowRoot(n),e,t)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},Vn=class extends cn{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,t,i,o,a,s,l,c){super(n,o,a,s,l),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=i;let u=t.styles,g=c?bd(c,u):u;this.styles=g.map(x=>x.replace(/%NS%/g,l)),this.styleUrls=t.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Wl.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Hi=class extends Vn{contentAttr;hostAttr;constructor(n,e,t,i,o,a,s,l,c){let u=i+"-"+t.id;super(n,e,t,o,a,s,l,c,u),this.contentAttr=pm(u),this.hostAttr=fm(u)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,"")}createElement(n,e){let t=super.createElement(n,e);return super.setAttribute(t,this.contentAttr,""),t}};var Gi=class r extends Fn{supportsDOMEvents=!0;static makeCurrent(){qa(new r)}onAndCancel(n,e,t,i){return n.addEventListener(e,t,i),()=>{n.removeEventListener(e,t,i)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e==="window"?window:e==="document"?n:e==="body"?n.body:null}getBaseHref(n){let e=gm();return e==null?null:bm(e)}resetBaseElement(){zn=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return Pn(document.cookie,n)}},zn=null;function gm(){return zn=zn||document.head.querySelector("base"),zn?zn.getAttribute("href"):null}function bm(r){return new URL(r,document.baseURI).pathname}var vd=["alt","control","meta","shift"],ym={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},vm={alt:r=>r.altKey,control:r=>r.ctrlKey,meta:r=>r.metaKey,shift:r=>r.shiftKey},_d=(()=>{class r extends Ln{constructor(e){super(e)}supports(e){return r.parseEventName(e)!=null}addEventListener(e,t,i,o){let a=r.parseEventName(t),s=r.eventCallback(a.fullKey,i,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>We().onAndCancel(e,a.domEventName,s,o))}static parseEventName(e){let t=e.toLowerCase().split("."),i=t.shift();if(t.length===0||!(i==="keydown"||i==="keyup"))return null;let o=r._normalizeKey(t.pop()),a="",s=t.indexOf("code");if(s>-1&&(t.splice(s,1),a="code."),vd.forEach(c=>{let u=t.indexOf(c);u>-1&&(t.splice(u,1),a+=c+".")}),a+=o,t.length!=0||o.length===0)return null;let l={};return l.domEventName=i,l.fullKey=a,l}static matchEventFullKeyCode(e,t){let i=ym[e.key]||e.key,o="";return t.indexOf("code.")>-1&&(i=e.code,o="code."),i==null||!i?!1:(i=i.toLowerCase(),i===" "?i="space":i==="."&&(i="dot"),vd.forEach(a=>{if(a!==i){let s=vm[a];s(e)&&(o+=a+".")}}),o+=i,o===t)}static eventCallback(e,t,i){return o=>{r.matchEventFullKeyCode(o,e)&&i.runGuarded(()=>t(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(t){return new(t||r)(H(A))};static \u0275prov=oe({token:r,factory:r.\u0275fac})}return r})();function cs(r,n,e){return wt(this,null,function*(){let t=E({rootComponent:r},_m(n,e));return ad(t)})}function _m(r,n){return{platformRef:n?.platformRef,appProviders:[...Dm,...r?.providers??[]],platformProviders:wm}}function xm(){Gi.makeCurrent()}function Cm(){return new Lt}function Sm(){return Ll(document),document}var wm=[{provide:nn,useValue:is},{provide:Tl,useValue:xm,multi:!0},{provide:A,useFactory:Sm}];var Dm=[{provide:Il,useValue:"root"},{provide:Lt,useFactory:Cm},{provide:$i,useClass:ji,multi:!0},{provide:$i,useClass:_d,multi:!0},Bn,{provide:An,useClass:ls},{provide:ls,useExisting:An},ss,{provide:Ae,useExisting:Bn},[]];var gt=class r{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(n){n?typeof n=="string"?this.lazyInit=()=>{this.headers=new Map,n.split(`
`).forEach(e=>{let t=e.indexOf(":");if(t>0){let i=e.slice(0,t),o=e.slice(t+1).trim();this.addHeaderEntry(i,o)}})}:typeof Headers<"u"&&n instanceof Headers?(this.headers=new Map,n.forEach((e,t)=>{this.addHeaderEntry(t,e)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(n).forEach(([e,t])=>{this.setHeaderEntries(e,t)})}:this.headers=new Map}has(n){return this.init(),this.headers.has(n.toLowerCase())}get(n){this.init();let e=this.headers.get(n.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(n){return this.init(),this.headers.get(n.toLowerCase())||null}append(n,e){return this.clone({name:n,value:e,op:"a"})}set(n,e){return this.clone({name:n,value:e,op:"s"})}delete(n,e){return this.clone({name:n,value:e,op:"d"})}maybeSetNormalizedName(n,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,n)}init(){this.lazyInit&&(this.lazyInit instanceof r?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(n=>this.applyUpdate(n)),this.lazyUpdate=null))}copyFrom(n){n.init();for(let[e,t]of n.headers.entries())this.headers.set(e,t),this.normalizedNames.set(e,n.normalizedNames.get(e))}clone(n){let e=new r;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof r?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([n]),e}applyUpdate(n){let e=n.name.toLowerCase();switch(n.op){case"a":case"s":let t=n.value;if(typeof t=="string"&&(t=[t]),t.length===0)return;this.maybeSetNormalizedName(n.name,e);let i=n.op==="a"?(this.headers.get(e)||[]).slice():[];i.push(...t),this.headers.set(e,i);break;case"d":let o=n.value;if(o===void 0)this.headers.delete(e),this.normalizedNames.delete(e);else{let a=Array.isArray(o)?o:[o],s=this.headers.get(e);if(!s)return;s=s.filter(l=>a.indexOf(l)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s)}break}}addHeaderEntry(n,e){let t=n.toLowerCase();this.maybeSetNormalizedName(n,t),this.headers.has(t)?this.headers.get(t).push(e):this.headers.set(t,[e])}setHeaderEntries(n,e){let t=(Array.isArray(e)?e:[e]).map(o=>o.toString()),i=n.toLowerCase();this.headers.set(i,t),this.maybeSetNormalizedName(n,i)}forEach(n){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>n(this.normalizedNames.get(e),this.headers.get(e)))}};var ms=class{map=new Map;set(n,e){return this.map.set(n,e),this}get(n){return this.map.has(n)||this.map.set(n,n.defaultValue()),this.map.get(n)}delete(n){return this.map.delete(n),this}has(n){return this.map.has(n)}keys(){return this.map.keys()}},ps=class{encodeKey(n){return xd(n)}encodeValue(n){return xd(n)}decodeKey(n){return decodeURIComponent(n)}decodeValue(n){return decodeURIComponent(n)}};function Em(r,n){let e=new Map;return r.length>0&&r.replace(/^\?/,"").split("&").forEach(i=>{let o=i.indexOf("="),[a,s]=o==-1?[n.decodeKey(i),""]:[n.decodeKey(i.slice(0,o)),n.decodeValue(i.slice(o+1))],l=e.get(a)||[];l.push(s),e.set(a,l)}),e}var Mm=/[&+#]/g;function xd(r){return encodeURI(r).replace(Mm,encodeURIComponent)}function Wi(r){return`${r}`}var ht=class r{map;encoder;updates=null;cloneFrom=null;constructor(n={}){if(this.encoder=n.encoder||new ps,n.fromString){if(n.fromObject)throw new ne(2805,!1);this.map=Em(n.fromString,this.encoder)}else n.fromObject?(this.map=new Map,Object.keys(n.fromObject).forEach(e=>{let t=n.fromObject[e],i=Array.isArray(t)?t.map(Wi):[Wi(t)];i.length>0&&this.map.set(e,i)})):this.map=null}has(n){return this.init(),this.map.has(n)}get(n){this.init();let e=this.map.get(n);return e?e[0]:null}getAll(n){return this.init(),this.map.get(n)||null}keys(){return this.init(),Array.from(this.map.keys())}append(n,e){return this.clone({param:n,value:e,op:"a"})}appendAll(n){let e=[];return Object.keys(n).forEach(t=>{let i=n[t];Array.isArray(i)?i.forEach(o=>{e.push({param:t,value:o,op:"a"})}):e.push({param:t,value:i,op:"a"})}),this.clone(e)}set(n,e){return this.clone({param:n,value:e,op:"s"})}delete(n,e){return this.clone({param:n,value:e,op:"d"})}toString(){return this.init(),this.keys().map(n=>{let e=this.encoder.encodeKey(n);return this.map.get(n).map(t=>e+"="+this.encoder.encodeValue(t)).join("&")}).filter(n=>n!=="").join("&")}clone(n){let e=new r({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(n),e}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[n,e]of this.cloneFrom.map.entries())this.map.set(n,e);this.updates.forEach(n=>{switch(n.op){case"a":case"s":let e=n.op==="a"?(this.map.get(n.param)||[]).slice():[];e.push(Wi(n.value)),this.map.set(n.param,e);break;case"d":if(n.value!==void 0){let t=(this.map.get(n.param)||[]).slice(),i=t.indexOf(Wi(n.value));i!==-1&&t.splice(i,1),t.length>0?this.map.set(n.param,t):this.map.delete(n.param)}else{this.map.delete(n.param);break}}}),this.cloneFrom=this.updates=null}}};function Im(r){switch(r){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function Cd(r){return typeof ArrayBuffer<"u"&&r instanceof ArrayBuffer}function Sd(r){return typeof Blob<"u"&&r instanceof Blob}function wd(r){return typeof FormData<"u"&&r instanceof FormData}function km(r){return typeof URLSearchParams<"u"&&r instanceof URLSearchParams}var us="Content-Type",Dd="Accept",Id="text/plain",kd="application/json",Nm=`${kd}, ${Id}, */*`,un=class r{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(n,e,t,i){this.url=e,this.method=n.toUpperCase();let o;if(Im(this.method)||i?(this.body=t!==void 0?t:null,o=i):o=t,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new ne(2822,"");this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer!==void 0&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new gt,this.context??=new ms,!this.params)this.params=new ht,this.urlWithParams=e;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=e;else{let s=e,l="",c=e.indexOf("#");c!==-1&&(l=e.substring(c),s=e.substring(0,c));let u=s.indexOf("?"),g=u===-1?"?":u<s.length-1?"&":"";this.urlWithParams=s+g+a+l}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||Cd(this.body)||Sd(this.body)||wd(this.body)||km(this.body)?this.body:this.body instanceof ht?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||wd(this.body)?null:Sd(this.body)?this.body.type||null:Cd(this.body)?null:typeof this.body=="string"?Id:this.body instanceof ht?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?kd:null}clone(n={}){let e=n.method||this.method,t=n.url||this.url,i=n.responseType||this.responseType,o=n.keepalive??this.keepalive,a=n.priority||this.priority,s=n.cache||this.cache,l=n.mode||this.mode,c=n.redirect||this.redirect,u=n.credentials||this.credentials,g=n.referrer??this.referrer,x=n.integrity||this.integrity,y=n.referrerPolicy||this.referrerPolicy,C=n.transferCache??this.transferCache,U=n.timeout??this.timeout,me=n.body!==void 0?n.body:this.body,at=n.withCredentials??this.withCredentials,He=n.reportProgress??this.reportProgress,st=n.reportUploadProgress??this.reportUploadProgress,Ct=n.reportDownloadProgress??this.reportDownloadProgress,tt=n.headers||this.headers,Rt=n.params||this.params,Ft=n.context??this.context;return n.setHeaders!==void 0&&(tt=Object.keys(n.setHeaders).reduce((St,Ye)=>St.set(Ye,n.setHeaders[Ye]),tt)),n.setParams&&(Rt=Object.keys(n.setParams).reduce((St,Ye)=>St.set(Ye,n.setParams[Ye]),Rt)),new r(e,t,me,{params:Rt,headers:tt,context:Ft,reportProgress:He,reportUploadProgress:st,reportDownloadProgress:Ct,responseType:i,withCredentials:at,transferCache:C,keepalive:o,cache:s,priority:a,timeout:U,mode:l,redirect:c,credentials:u,referrer:g,integrity:x,referrerPolicy:y})}},Ut=(function(r){return r[r.Sent=0]="Sent",r[r.UploadProgress=1]="UploadProgress",r[r.ResponseHeader=2]="ResponseHeader",r[r.DownloadProgress=3]="DownloadProgress",r[r.Response=4]="Response",r[r.User=5]="User",r})(Ut||{}),jn=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(n,e=200,t="OK"){this.headers=n.headers||new gt,this.status=n.status!==void 0?n.status:e,this.statusText=n.statusText||t,this.url=n.url||null,this.redirected=n.redirected,this.responseType=n.responseType,this.ok=this.status>=200&&this.status<300}},fs=class r extends jn{constructor(n={}){super(n)}type=Ut.ResponseHeader;clone(n={}){return new r({headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0})}},Un=class r extends jn{body;constructor(n={}){super(n),this.body=n.body!==void 0?n.body:null}type=Ut.Response;clone(n={}){return new r({body:n.body!==void 0?n.body:this.body,headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0,redirected:n.redirected??this.redirected,responseType:n.responseType??this.responseType})}},jt=class extends jn{name="HttpErrorResponse";message;error;ok=!1;constructor(n){super(n,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${n.url||"(unknown url)"}`:this.message=`Http failure response for ${n.url||"(unknown url)"}: ${n.status} ${n.statusText}`,this.error=n.error||null}},Am=200;var Om=/^\)\]\}',?\n/,Kb=1024*1024,Tm=new _("",{factory:()=>null}),Rm=(()=>{class r{fetchImpl=d(hs,{optional:!0})?.fetch??((...e)=>globalThis.fetch(...e));ngZone=d(N);destroyRef=d(Pt);maxResponseSize=d(Tm);handle(e){return new qe(t=>{if(this.destroyRef.destroyed){t.unsubscribe();return}let i=new AbortController,o=!1,a={next:c=>{this.destroyRef.destroyed||(c.type===Ut.Response&&(o=!0),t.next(c))},error:c=>{this.destroyRef.destroyed||(o=!0,t.error(c))},complete:()=>{this.destroyRef.destroyed||(o=!0,t.complete())}},s=this.destroyRef.onDestroy(()=>{t.unsubscribe()});this.doRequest(e,i.signal,a).then(gs,c=>a.error(new jt({error:c})));let l;return e.timeout&&(l=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{i.signal.aborted||i.abort(new DOMException("signal timed out","TimeoutError"))},e.timeout))),()=>{s(),l!==void 0&&clearTimeout(l),!o&&!i.signal.aborted&&i.abort()}})}doRequest(e,t,i){return wt(this,null,function*(){let o=this.createRequestInit(e),a;try{let me=this.ngZone.runOutsideAngular(()=>this.fetchImpl(e.urlWithParams,E({signal:t},o)));Fm(me),i.next({type:Ut.Sent}),a=yield me}catch(me){i.error(new jt({error:me,status:me.status??0,statusText:me.statusText,url:e.urlWithParams,headers:me.headers}));return}if(this.destroyRef.destroyed){yield a.body?.cancel();return}let s=new gt(a.headers),l=a.statusText,c=a.url||e.urlWithParams,u=a.status,g=null,x=e.reportProgress||e.reportDownloadProgress;if(x&&i.next(new fs({headers:s,status:u,statusText:l,url:c})),a.body){let me=a.headers.get(us)??"",at=a.headers.get("content-length"),He=at!==null?Number(at):NaN;this.maxResponseSize!==null&&Number.isFinite(He)&&He>this.maxResponseSize&&(yield a.body.cancel(),Ed(this.maxResponseSize));let st=[],Ct=a.body.getReader(),tt=0,Rt,Ft,St=typeof Zone<"u"&&Zone.current,Ye=!1;if(yield this.ngZone.runOutsideAngular(()=>wt(this,null,function*(){for(;;){if(this.destroyRef.destroyed){yield Ct.cancel(),Ye=!0;break}let{done:q,value:v}=yield Ct.read();if(this.destroyRef.destroyed){q||(yield Ct.cancel()),Ye=!0;break}if(q)break;if(st.push(v),tt+=v.length,this.maxResponseSize!==null&&tt>this.maxResponseSize&&(yield Ct.cancel(),Ed(this.maxResponseSize)),x){Ft=e.responseType==="text"?(Ft??"")+(Rt??=Md(me)).decode(v,{stream:!0}):void 0;let te=()=>i.next({type:Ut.DownloadProgress,total:Number.isFinite(He)?He:void 0,loaded:tt,partialText:Ft});St?St.run(te):te()}}})),Ye)return;let F=this.concatChunks(st,tt);try{g=this.parseBody(e,F,me,u)}catch(q){i.error(new jt({error:q,headers:new gt(a.headers),status:a.status,statusText:a.statusText,url:a.url||e.urlWithParams}));return}}u===0&&(u=g?Am:0);let y=u>=200&&u<300,C=a.redirected,U=a.type;y?(i.next(new Un({body:g,headers:s,status:u,statusText:l,url:c,redirected:C,responseType:U})),i.complete()):i.error(new jt({error:g,headers:s,status:u,statusText:l,url:c,redirected:C,responseType:U}))})}parseBody(e,t,i,o){switch(e.responseType){case"json":let a=new TextDecoder().decode(t).replace(Om,"");if(a==="")return null;try{return JSON.parse(a)}catch(s){if(o<200||o>=300)return a;throw s}case"text":return Md(i).decode(t);case"blob":return new Blob([t],{type:i});case"arraybuffer":return t.buffer}}createRequestInit(e){if(e.reportUploadProgress)throw new ne(2824,!1);let t={},i;if(i=e.credentials,e.withCredentials&&(i="include"),e.headers.forEach((o,a)=>t[o]=a.join(",")),e.headers.has(Dd)||(t[Dd]=Nm),!e.headers.has(us)){let o=e.detectContentTypeHeader();o!==null&&(t[us]=o)}return{body:e.serializeBody(),method:e.method,headers:t,credentials:i,keepalive:e.keepalive,cache:e.cache,priority:e.priority,mode:e.mode,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity,referrerPolicy:e.referrerPolicy}}concatChunks(e,t){let i=new Uint8Array(t),o=0;for(let a of e)i.set(a,o),o+=a.length;return i}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})(),hs=class{};function gs(){}function Fm(r){r.then(gs,gs)}function Ed(r){throw new ne(-2825,!1)}var Pm=/charset=\s*["']?([^;"'\s]+)["']?/i;function Md(r){let n=r.match(Pm);if(n!==null)try{return new TextDecoder(n[1])}catch(e){}return new TextDecoder}var Lm=new _("",{factory:()=>!0}),Vm="XSRF-TOKEN",Bm=new _("",{factory:()=>Vm}),zm="X-XSRF-TOKEN",jm=new _("",{factory:()=>zm}),Um=(()=>{class r{cookieName=d(Bm);doc=d(A);lastCookieString="";lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||"";return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=Pn(e,this.cookieName),this.lastCookieString=e),this.lastToken}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})(),Hm=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275prov=oe({token:r,factory:function(t){let i=null;return t?i=new(t||r):i=H(Um),i},providedIn:"root"})}return r})();function $m(r,n){if(!d(Lm)||r.method==="GET"||r.method==="HEAD"||r.method==="QUERY")return n(r);try{let i=d(dn).href,{origin:o}=new URL(i),{origin:a}=new URL(r.url,o);if(o!==a)return n(r)}catch(i){return n(r)}let e=d(Hm).getToken(),t=d(jm);return e!=null&&!r.headers.has(t)&&(r=r.clone({headers:r.headers.set(t,e)})),n(r)}function Gm(r,n){return n(r)}function Wm(r,n,e){return(t,i)=>kl(e,()=>n(t,o=>r(o,i)))}var Xm=new _("",{factory:()=>[$m]}),Nd=new _(""),Km=new _("",{factory:()=>!0});var Zm=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275prov=oe({token:r,factory:function(t){let i=null;return t?i=new(t||r):i=H(Rm),i},providedIn:"root"})}return r})();var Ym=(()=>{class r{backend;injector;chain=null;pendingTasks=d(Pl);contributeToStability=d(Km);destroyRef=d(Pt);constructor(e,t){this.backend=e,this.injector=t}handle(e){if(this.chain===null){let i=this.injector.get(Ad,null,{skipSelf:!0}),o=i!==null&&this.backend===i,a=this.injector.get(Nd,[],o?{self:!0}:void 0),s=Array.from(new Set([...this.injector.get(Xm),...a]));this.chain=s.reduceRight((l,c)=>Wm(l,c,this.injector),Gm)}let t=this.chain;if(this.contributeToStability&&!this.destroyRef.destroyed){let i=this.pendingTasks.add(),o=this.destroyRef.onDestroy(i),a=()=>{o(),i()};try{return le(()=>t(e,s=>this.backend.handle(s))).pipe(ki(a))}catch(s){throw a(),s}}else return le(()=>t(e,i=>this.backend.handle(i)))}static \u0275fac=function(t){return new(t||r)(H(Zm),H(it))};static \u0275prov=oe({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})(),Ad=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275prov=oe({token:r,factory:function(t){let i=null;return t?i=new(t||r):i=H(Ym),i},providedIn:"root"})}return r})();function Xi(r,n){return E({body:n},r)}var bs=(()=>{class r{handler;constructor(e){this.handler=e}request(e,t,i={}){let o;if(e instanceof un)o=e;else{let l;i.headers instanceof gt?l=i.headers:l=new gt(i.headers);let c;i.params&&(i.params instanceof ht?c=i.params:c=new ht({fromObject:i.params})),o=new un(e,t,i.body!==void 0?i.body:null,{headers:l,context:i.context,params:c,reportProgress:i.reportProgress,reportUploadProgress:i.reportUploadProgress,reportDownloadProgress:i.reportDownloadProgress,responseType:i.responseType||"json",withCredentials:i.withCredentials,transferCache:i.transferCache,keepalive:i.keepalive,priority:i.priority,cache:i.cache,mode:i.mode,redirect:i.redirect,credentials:i.credentials,referrer:i.referrer,referrerPolicy:i.referrerPolicy,integrity:i.integrity,timeout:i.timeout})}let a=Ie(o).pipe(wl(l=>this.handler.handle(l)));if(e instanceof un||i.observe==="events")return a;let s=a.pipe(Se(l=>l instanceof Un));switch(i.observe||"body"){case"body":switch(o.responseType){case"arraybuffer":return s.pipe(re(l=>{if(l.body!==null&&!(l.body instanceof ArrayBuffer))throw new ne(2806,!1);return l.body}));case"blob":return s.pipe(re(l=>{if(l.body!==null&&!(l.body instanceof Blob))throw new ne(2807,!1);return l.body}));case"text":return s.pipe(re(l=>{if(l.body!==null&&typeof l.body!="string")throw new ne(2808,!1);return l.body}));default:return s.pipe(re(l=>l.body))}case"response":return s;default:throw new ne(2809,!1)}}delete(e,t={}){return this.request("DELETE",e,t)}get(e,t={}){return this.request("GET",e,t)}head(e,t={}){return this.request("HEAD",e,t)}jsonp(e,t){return this.request("JSONP",e,{params:new ht().append(t,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(e,t={}){return this.request("OPTIONS",e,t)}patch(e,t,i={}){return this.request("PATCH",e,Xi(i,t))}post(e,t,i={}){return this.request("POST",e,Xi(i,t))}query(e,t,i={}){return this.request("QUERY",e,Xi(i,t))}put(e,t,i={}){return this.request("PUT",e,Xi(i,t))}static \u0275fac=function(t){return new(t||r)(H(Ad))};static \u0275prov=oe({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();var Hn=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275prov=oe({token:r,factory:function(t){let i=null;return t?i=new(t||r):i=H(Qm),i},providedIn:"root"})}return r})(),Qm=(()=>{class r extends Hn{_doc=d(A);sanitize(e,t){if(t==null)return null;switch(e){case Ve.NONE:return t;case Ve.HTML:return an(t,"HTML")?on(t):$l(this._doc,String(t)).toString();case Ve.STYLE:return an(t,"Style")?on(t):t;case Ve.SCRIPT:if(an(t,"Script"))return on(t);throw new ne(5200,!1);case Ve.URL:return an(t,"URL")?on(t):Hl(String(t));case Ve.RESOURCE_URL:if(an(t,"ResourceURL"))return on(t);throw new ne(-5201,!1);default:throw new ne(5202,!1)}}bypassSecurityTrustHtml(e){return Vl(e)}bypassSecurityTrustStyle(e){return Bl(e)}bypassSecurityTrustScript(e){return zl(e)}bypassSecurityTrustUrl(e){return jl(e)}bypassSecurityTrustResourceUrl(e){return Ul(e)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var Jm="@",ep=(()=>{class r{doc;delegate;zone;animationType;moduleImpl;_rendererFactoryPromise=null;scheduler=null;injector=d(Y);loadingSchedulerFn=d(tp,{optional:!0});_engine;constructor(e,t,i,o,a){this.doc=e,this.delegate=t,this.zone=i,this.animationType=o,this.moduleImpl=a}ngOnDestroy(){this._engine?.flush()}loadImpl(){let e=()=>this.moduleImpl??import("./chunk-DTDCPMPE.js").then(i=>i),t;return this.loadingSchedulerFn?t=this.loadingSchedulerFn(e):t=e(),t.catch(i=>{throw new ne(5300,!1)}).then(({\u0275createEngine:i,\u0275AnimationRendererFactory:o})=>{this._engine=i(this.animationType,this.doc);let a=new o(this.delegate,this._engine,this.zone);return this.delegate=a,a})}createRenderer(e,t){let i=this.delegate.createRenderer(e,t);if(i.\u0275type===0)return i;yd(i);let o=new ys(i);return t?.data?.animation&&!this._rendererFactoryPromise&&(this._rendererFactoryPromise=this.loadImpl()),this._rendererFactoryPromise?.then(a=>{let s=a.createRenderer(e,t);o.use(s),this.scheduler??=this.injector.get(Rl,null,{optional:!0}),this.scheduler?.notify(10)}).catch(a=>{o.use(i)}),o}begin(){this.delegate.begin?.()}end(){this.delegate.end?.()}whenRenderingDone(){return this.delegate.whenRenderingDone?.()??Promise.resolve()}componentReplaced(e){this._engine?.flush(),this.delegate.componentReplaced?.(e)}static \u0275fac=function(t){Kl()};static \u0275prov=oe({token:r,factory:r.\u0275fac})}return r})(),ys=class{delegate;replay=[];\u0275type=1;constructor(n){this.delegate=n}use(n){if(this.delegate=n,this.replay!==null){for(let e of this.replay)e(n);this.replay=null}}get data(){return this.delegate.data}destroy(){this.replay=null,this.delegate.destroy()}createElement(n,e){return this.delegate.createElement(n,e)}createComment(n){return this.delegate.createComment(n)}createText(n){return this.delegate.createText(n)}get destroyNode(){return this.delegate.destroyNode}appendChild(n,e){this.delegate.appendChild(n,e)}insertBefore(n,e,t,i){this.delegate.insertBefore(n,e,t,i)}removeChild(n,e,t,i){this.delegate.removeChild(n,e,t,i)}selectRootElement(n,e){return this.delegate.selectRootElement(n,e)}parentNode(n){return this.delegate.parentNode(n)}nextSibling(n){return this.delegate.nextSibling(n)}setAttribute(n,e,t,i){this.delegate.setAttribute(n,e,t,i)}removeAttribute(n,e,t){this.delegate.removeAttribute(n,e,t)}addClass(n,e){this.delegate.addClass(n,e)}removeClass(n,e){this.delegate.removeClass(n,e)}setStyle(n,e,t,i){this.delegate.setStyle(n,e,t,i)}removeStyle(n,e,t){this.delegate.removeStyle(n,e,t)}setProperty(n,e,t){this.shouldReplay(e)&&this.replay.push(i=>i.setProperty(n,e,t)),this.delegate.setProperty(n,e,t)}setValue(n,e){this.delegate.setValue(n,e)}listen(n,e,t,i){return this.shouldReplay(e)&&this.replay.push(o=>o.listen(n,e,t,i)),this.delegate.listen(n,e,t,i)}shouldReplay(n){return this.replay!==null&&n.startsWith(Jm)}},tp=new _("");function Od(r="animations"){return Xl("NgAsyncAnimations"),tn([{provide:Ae,useFactory:()=>new ep(d(A),d(Bn),d(N),r)},{provide:rn,useValue:r==="noop"?"NoopAnimations":"BrowserAnimations"}])}var Td={providers:[Ol(),od({eventCoalescing:!0}),Od()]};var vs=class{_document;_textarea;constructor(n,e){this._document=e;let t=this._textarea=this._document.createElement("textarea"),i=t.style;i.position="fixed",i.top=i.opacity="0",i.left="-999em",t.setAttribute("aria-hidden","true"),t.value=n,t.readOnly=!0,(this._document.fullscreenElement||this._document.body).appendChild(t)}copy(){let n=this._textarea,e=!1;try{if(n){let t=this._document.activeElement;n.select(),n.setSelectionRange(0,n.value.length),e=this._document.execCommand("copy"),t&&t.focus()}}catch(t){}return e}destroy(){let n=this._textarea;n&&(n.remove(),this._textarea=void 0)}},Rd=(()=>{class r{_document=d(A);copy(e){let t=this.beginCopy(e),i=t.copy();return t.destroy(),i}beginCopy(e){return new vs(e,this._document)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var Fd=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({})}return r})();var Ud=(()=>{class r{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,t){this._renderer=e,this._elementRef=t}setProperty(e,t){this._renderer.setProperty(this._elementRef.nativeElement,e,t)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(t){return new(t||r)(ee(ge),ee($))};static \u0275dir=O({type:r})}return r})(),np=(()=>{class r extends Ud{static \u0275fac=(()=>{let e;return function(i){return(e||(e=Mt(r)))(i||r)}})();static \u0275dir=O({type:r,features:[xe]})}return r})(),Zn=new _("");var ip={provide:Zn,useExisting:Qe(()=>or),multi:!0};function rp(){let r=We()?We().getUserAgent():"";return/android (\d+)/.test(r.toLowerCase())}var op=new _(""),or=(()=>{class r extends Ud{_compositionMode;_composing=!1;constructor(e,t,i){super(e,t),this._compositionMode=i,this._compositionMode==null&&(this._compositionMode=!rp())}writeValue(e){let t=e??"";this.setProperty("value",t)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(t){return new(t||r)(ee(ge),ee($),ee(op,8))};static \u0275dir=O({type:r,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(t,i){t&1&&X("input",function(a){return i._handleInput(a.target.value)})("blur",function(){return i.onTouched()})("compositionstart",function(){return i._compositionStart()})("compositionend",function(a){return i._compositionEnd(a.target.value)})},standalone:!1,features:[ve([ip]),xe]})}return r})();function ws(r){return r==null||Ds(r)===0}function Ds(r){return r==null?null:Array.isArray(r)||typeof r=="string"?r.length:r instanceof Set?r.size:null}var Yn=new _(""),ar=new _(""),ap=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Ht=class{static min(n){return sp(n)}static max(n){return lp(n)}static required(n){return Hd(n)}static requiredTrue(n){return dp(n)}static email(n){return cp(n)}static minLength(n){return up(n)}static maxLength(n){return mp(n)}static pattern(n){return pp(n)}static nullValidator(n){return Zi()}static compose(n){return Zd(n)}static composeAsync(n){return Yd(n)}};function sp(r){return n=>{if(n.value==null||r==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e<r?{min:{min:r,actual:n.value}}:null}}function lp(r){return n=>{if(n.value==null||r==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e>r?{max:{max:r,actual:n.value}}:null}}function Hd(r){return ws(r.value)?{required:!0}:null}function dp(r){return r.value===!0?null:{required:!0}}function cp(r){return ws(r.value)||ap.test(r.value)?null:{email:!0}}function up(r){return n=>{let e=n.value?.length??Ds(n.value);return e===null||e===0?null:e<r?{minlength:{requiredLength:r,actualLength:e}}:null}}function mp(r){return n=>{let e=n.value?.length??Ds(n.value);return e!==null&&e>r?{maxlength:{requiredLength:r,actualLength:e}}:null}}function pp(r){if(!r)return Zi;let n,e;return typeof r=="string"?(e="",r.charAt(0)!=="^"&&(e+="^"),e+=r,r.charAt(r.length-1)!=="$"&&(e+="$"),n=new RegExp(e)):(e=r.toString(),n=r),t=>{if(ws(t.value))return null;let i=t.value;return n.test(i)?null:{pattern:{requiredPattern:e,actualValue:i}}}}function Zi(r){return null}function $d(r){return r!=null}function Gd(r){return On(r)?_l(r):r}function Wd(r){let n={};return r.forEach(e=>{n=e!=null?E(E({},n),e):n}),Object.keys(n).length===0?null:n}function Xd(r,n){return n.map(e=>e(r))}function fp(r){return!r.validate}function Kd(r){return r.map(n=>fp(n)?n:e=>n.validate(e))}function Zd(r){if(!r)return null;let n=r.filter($d);return n.length==0?null:function(e){return Wd(Xd(e,n))}}function Es(r){return r!=null?Zd(Kd(r)):null}function Yd(r){if(!r)return null;let n=r.filter($d);return n.length==0?null:function(e){let t=Xd(e,n).map(Gd);return Mi(t).pipe(re(Wd))}}function Ms(r){return r!=null?Yd(Kd(r)):null}function Pd(r,n){return r===null?[n]:Array.isArray(r)?[...r,n]:[r,n]}function qd(r){return r._rawValidators}function Qd(r){return r._rawAsyncValidators}function _s(r){return r?Array.isArray(r)?r:[r]:[]}function Yi(r,n){return Array.isArray(r)?r.includes(n):r===n}function Ld(r,n){let e=_s(n);return _s(r).forEach(i=>{Yi(e,i)||e.push(i)}),e}function Vd(r,n){return _s(n).filter(e=>!Yi(r,e))}var qi=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=Es(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=Ms(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,e){return this.control?this.control.hasError(n,e):!1}getError(n,e){return this.control?this.control.getError(n,e):null}},$t=class extends qi{name;get formDirective(){return null}get path(){return null}};var $n="VALID",Ki="INVALID",mn="PENDING",Gn="DISABLED",Ot=class{},Qi=class extends Ot{value;source;constructor(n,e){super(),this.value=n,this.source=e}},Xn=class extends Ot{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e}},Kn=class extends Ot{touched;source;constructor(n,e){super(),this.touched=n,this.source=e}},pn=class extends Ot{status;source;constructor(n,e){super(),this.status=n,this.source=e}},Ji=class extends Ot{source;constructor(n){super(),this.source=n}},fn=class extends Ot{source;constructor(n){super(),this.source=n}};function Jd(r){return(sr(r)?r.validators:r)||null}function hp(r){return Array.isArray(r)?Es(r):r||null}function ec(r,n){return(sr(n)?n.asyncValidators:r)||null}function gp(r){return Array.isArray(r)?Ms(r):r||null}function sr(r){return r!=null&&!Array.isArray(r)&&typeof r=="object"}function bp(r,n,e){let t=r.controls;if(!(n?Object.keys(t):t).length)throw new ne(1e3,"");if(!tc(t,e))throw new ne(1001,"")}function yp(r,n,e){r._forEachChild((t,i)=>{if(e[i]===void 0)throw new ne(-1002,"")})}var vp=Symbol();var er=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=ie(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this[vp]=!0,this._assignValidators(n),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return le(this.statusReactive)}set status(n){le(()=>this.statusReactive.set(n))}_status=Pe(()=>this.statusReactive());statusReactive=ie(void 0);get valid(){return this.status===$n}get invalid(){return this.status===Ki}get pending(){return this.status===mn}get disabled(){return this.status===Gn}get enabled(){return this.status!==Gn}get errors(){return le(this.errorsReactive)}set errors(n){le(()=>this.errorsReactive.set(n))}_errors=Pe(()=>this.errorsReactive());errorsReactive=ie(null);get pristine(){return le(this.pristineReactive)}set pristine(n){le(()=>this.pristineReactive.set(n))}_pristine=Pe(()=>this.pristineReactive());pristineReactive=ie(!0);get dirty(){return!this.pristine}get touched(){return le(this.touchedReactive)}set touched(n){le(()=>this.touchedReactive.set(n))}_touched=Pe(()=>this.touchedReactive());touchedReactive=ie(!1);get untouched(){return!this.touched}_events=new S;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(Ld(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(Ld(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(Vd(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(Vd(n,this._rawAsyncValidators))}hasValidator(n){return Yi(this._rawValidators,n)}hasAsyncValidator(n){return Yi(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let e=this.touched===!1;this.touched=!0;let t=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(ye(E({},n),{sourceControl:t})),e&&n.emitEvent!==!1&&this._events.next(new Kn(!0,t))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n))}markAsUntouched(n={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let t=n.sourceControl??this;this._forEachChild(i=>{i.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:t})}),n.onlySelf||this._parent?._updateTouched(n,t),e&&n.emitEvent!==!1&&this._events.next(new Kn(!1,t))}markAsDirty(n={}){let e=this.pristine===!0;this.pristine=!1;let t=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(ye(E({},n),{sourceControl:t})),e&&n.emitEvent!==!1&&this._events.next(new Xn(!1,t))}markAsPristine(n={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let t=n.sourceControl??this;this._forEachChild(i=>{i.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,t),e&&n.emitEvent!==!1&&this._events.next(new Xn(!0,t))}markAsPending(n={}){this.status=mn;let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new pn(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(ye(E({},n),{sourceControl:e}))}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=Gn,this.errors=null,this._forEachChild(i=>{i.disable(ye(E({},n),{onlySelf:!0}))}),this._updateValue();let t=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Qi(this.value,t)),this._events.next(new pn(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(ye(E({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!0))}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=$n,this._forEachChild(t=>{t.enable(ye(E({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(ye(E({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(t=>t(!1))}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let t=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===$n||this.status===mn)&&this._runAsyncValidator(t,n.emitEvent)}let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Qi(this.value,e)),this._events.next(new pn(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(ye(E({},n),{sourceControl:e}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Gn:$n}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=mn,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:n!==!1};let t=Gd(this.asyncValidator(this));this._asyncValidationSubscription=t.subscribe(i=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(i,{emitEvent:e,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((t,i)=>t&&t._find(i),this)}getError(n,e){let t=e?this.get(e):this;return t?.errors?t.errors[n]:null}hasError(n,e){return!!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,t){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||t)&&this._events.next(new pn(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,t)}_initObservables(){this.valueChanges=new Q,this.statusChanges=new Q}_calculateStatus(){return this._allControlsDisabled()?Gn:this.errors?Ki:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(mn)?mn:this._anyControlsHaveStatus(Ki)?Ki:$n}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let t=!this._anyControlsDirty(),i=this.pristine!==t;this.pristine=t,n.onlySelf||this._parent?._updatePristine(n,e),i&&this._events.next(new Xn(this.pristine,e))}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new Kn(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){sr(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=hp(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=gp(this._rawAsyncValidators)}_updateHasRequiredValidator(){le(()=>this._hasRequired.set(this.hasValidator(Ht.required)))}};function tc(r,n){return Object.hasOwn(r,n)}function _p(r){return r.tagName==="INPUT"||r.tagName==="SELECT"||r.tagName==="TEXTAREA"}function xp(r,n,e,t){switch(e){case"name":r.setAttribute(n,e,t);break;case"disabled":case"readonly":case"required":t?r.setAttribute(n,e,""):r.removeAttribute(n,e);break;case"max":case"min":case"minLength":case"maxLength":t!==void 0?r.setAttribute(n,e,t.toString()):r.removeAttribute(n,e);break}}var xs=class{kind;context;control;message;constructor({kind:n,context:e,control:t}){this.kind=n,this.context=e,this.control=t}},Cp=new _(""),hn=new _("",{factory:()=>lr}),lr="always";function Sp(r,n){return[...n.path,r]}function Cs(r,n,e=lr){dr(r,n),n.valueAccessor.writeValue(r.value),(r.disabled||e==="always")&&n.valueAccessor.setDisabledState?.(r.disabled),Dp(r,n),Mp(r,n),Ep(r,n),wp(r,n)}function tr(r,n,e=!0){let t=()=>{};n?.valueAccessor?.registerOnChange(t),n?.valueAccessor?.registerOnTouched(t),ir(r,n),r&&(n._invokeOnDestroyCallbacks(),r._registerOnCollectionChange(()=>{}))}function nr(r,n){r.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n)})}function wp(r,n){if(n.valueAccessor.setDisabledState){let e=t=>{n.valueAccessor.setDisabledState(t)};r.registerOnDisabledChange(e),n._registerOnDestroy(()=>{r._unregisterOnDisabledChange(e)})}}function dr(r,n){let e=qd(r);n.validator!==null?r.setValidators(Pd(e,n.validator)):typeof e=="function"&&r.setValidators([e]);let t=Qd(r);n.asyncValidator!==null?r.setAsyncValidators(Pd(t,n.asyncValidator)):typeof t=="function"&&r.setAsyncValidators([t]);let i=()=>r.updateValueAndValidity();nr(n._rawValidators,i),nr(n._rawAsyncValidators,i)}function ir(r,n){let e=!1;if(r!==null){if(n.validator!==null){let i=qd(r);if(Array.isArray(i)&&i.length>0){let o=i.filter(a=>a!==n.validator);o.length!==i.length&&(e=!0,r.setValidators(o))}}if(n.asyncValidator!==null){let i=Qd(r);if(Array.isArray(i)&&i.length>0){let o=i.filter(a=>a!==n.asyncValidator);o.length!==i.length&&(e=!0,r.setAsyncValidators(o))}}}let t=()=>{};return nr(n._rawValidators,t),nr(n._rawAsyncValidators,t),e}function Dp(r,n){n.valueAccessor.registerOnChange(e=>{r._pendingValue=e,r._pendingChange=!0,r._pendingDirty=!0,r.updateOn==="change"&&nc(r,n)})}function Ep(r,n){n.valueAccessor.registerOnTouched(()=>{r._pendingTouched=!0,r.updateOn==="blur"&&r._pendingChange&&nc(r,n),r.updateOn!=="submit"&&r.markAsTouched()})}function nc(r,n){r._pendingDirty&&r.markAsDirty(),r.setValue(r._pendingValue,{emitModelToViewChange:!1}),n.viewToModelUpdate(r._pendingValue),r._pendingChange=!1}function Mp(r,n){let e=(t,i)=>{n.valueAccessor.writeValue(t),i&&n.viewToModelUpdate(t)};r.registerOnChange(e),n._registerOnDestroy(()=>{r._unregisterOnChange(e)})}function ic(r,n){r==null,dr(r,n)}function Ip(r,n){return ir(r,n)}function rc(r,n){if(!Object.hasOwn(r,"model"))return!1;let e=r.model;return e.isFirstChange()?!0:!Object.is(n,e.currentValue)}function kp(r){return Object.getPrototypeOf(r.constructor)===np}function oc(r,n){r._syncPendingControls(),n.forEach(e=>{let t=e.control;t.updateOn==="submit"&&t._pendingChange&&(e.viewToModelUpdate(t._pendingValue),t._pendingChange=!1)})}function Np(r,n){if(!n)return null;Array.isArray(n);let e,t,i;return n.forEach(o=>{o.constructor===or?e=o:kp(o)?t=o:i=o}),i||t||e||null}function Ap(r,n){let e=r.indexOf(n);e>-1&&r.splice(e,1)}var Op=(()=>{class r{_validator=Zi;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=ie(void 0);ngOnChanges(e){if(this.inputName in e){let t=this.normalizeInput(e[this.inputName].currentValue),i=this.enabled(t);this.enabledReactive.set(i),this._validator=i?this.createValidator(t):Zi,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,features:[Ne]})}return r})();var Tp={provide:Yn,useExisting:Qe(()=>ac),multi:!0};var ac=(()=>{class r extends Op{required;inputName="required";normalizeInput=j;createValidator=e=>Hd;enabled(e){return e}static \u0275fac=(()=>{let e;return function(i){return(e||(e=Mt(r)))(i||r)}})();static \u0275dir=O({type:r,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(t,i){t&2&&ae("required",i._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[ve([Tp]),xe]})}return r})();var sc={provide:Cp,useFactory:()=>{let r=d(Xe,{self:!0});return{setParseErrors:n=>{r.setParseErrorSource(n)},set onReset(n){r.onReset=n}}}},Xe=class extends qi{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof fn&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=Np(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(n,e,t){super(),this.injector=n,this.renderer=e,this.rawValueAccessors=t,this.injector?.get(Pt)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let n=this.control,e=this.injector?.get(De);if(!n||!e)return;dr(n,this);let t=e.markForCheck.bind(e);if(this.subscription=new _e,this.subscription.add(()=>this.discardPendingCustomValue(n)),typeof n.registerOnChange=="function"){let i=(o,a)=>{this.discardPendingCustomValue(n),a&&this.viewToModelUpdate(o),t()};n.registerOnChange(i),this.subscription.add(()=>n._unregisterOnChange(i))}this.subscription.add(n.valueChanges.subscribe(t)),this.subscription.add(n.statusChanges.subscribe(t)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=n.events.subscribe(i=>{i instanceof fn&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&n.addValidators(this.parseErrorsValidator)}ngControlCreate(n){!n.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=!0,n.listenToCustomControlModel(i=>{let o=this.control;o&&(o._pendingValue=i,o._pendingChange=!0,o._pendingDirty=!0,this.pendingCustomValue=i,this.hasPendingCustomValue=!0,o.updateOn==="change"&&this.updateControlFromCustom(o))}),n.listenToCustomControlOutput("touch",()=>{let i=this.control;i&&(i._pendingTouched=!0,i.updateOn==="blur"&&i._pendingChange&&this.updateControlFromCustom(i),i.updateOn!=="submit"&&i.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=_p(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(i=>i instanceof ac))}updateControlFromCustom(n){let e=n._pendingValue;n._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=e),n._pendingDirty&&n.markAsDirty(),n.setValue(e,{emitModelToViewChange:!1}),this.viewToModelUpdate(n.value)}discardPendingCustomValue(n){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),n._pendingValue=n.value,n._pendingChange=!1,n._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(n){if(!this.isCustomControlBased)return;let e=this.control,t=this.customControlBindings;if(!e||!t)return;this.hasPendingCustomValue&&!e._pendingChange&&(t.value=this.pendingCustomValue,this.clearPendingCustomValue()),e._status(),e._errors(),Object.is(t.value,e.value)||(this.discardPendingCustomValue(e),t.value=e.value,n.setCustomControlModelInput(e.value)),this.bindControlProperty(n,t,"touched",e.touched),this.bindControlProperty(n,t,"dirty",e.dirty),this.bindControlProperty(n,t,"valid",e.valid),this.bindControlProperty(n,t,"invalid",e.invalid),this.bindControlProperty(n,t,"pending",e.pending),this.bindControlProperty(n,t,"disabled",e.disabled);let i=this.requiredValidatorViaDi;if(i){let a=this.isRequired;n.setInputOnDirectives("required",a,(s,l)=>l!==i&&s!==a)}else this.bindControlProperty(n,t,"required",this.isRequired);let o=e.errors;if(t.errors!==o){t.errors=o;let a=this._convertErrors(o);n.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(n,e,t,i){if(e[t]===i)return;e[t]=i;let o=n.setInputOnDirectives(t,i);this.isNativeFormElement&&!o&&(t==="disabled"||t==="required")&&this.renderer&&xp(this.renderer,n.nativeElement,t,i)}_convertErrors(n){if(n===null)return[];let e=this.control;return Object.entries(n).map(([t,i])=>new xs({context:i,kind:t,control:e}))}setParseErrorSource(n){if(n===void 0)return;let e=null,t=Pe(()=>{let i=n();return i.length===0?null:i.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=()=>(e=le(t),e),rt(()=>{let i=t();i!==e&&(e=i,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(De)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:!1}))}},Ss=class{_cd;constructor(n){this._cd=n}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var lc=(()=>{class r extends Ss{constructor(e){super(e)}static \u0275fac=function(t){return new(t||r)(ee(Xe,2))};static \u0275dir=O({type:r,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(t,i){t&2&&B("ng-untouched",i.isUntouched)("ng-touched",i.isTouched)("ng-pristine",i.isPristine)("ng-dirty",i.isDirty)("ng-valid",i.isValid)("ng-invalid",i.isInvalid)("ng-pending",i.isPending)},standalone:!1,features:[xe]})}return r})();var rr=class extends er{constructor(n,e,t){super(Jd(e),ec(t,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,e){let t=this._find(n);return t||(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,t={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}removeControl(n,e={}){let t=this._find(n);t&&t._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(n,e,t={}){let i=this._find(n);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}contains(n){return this._find(n)?.enabled===!0}setValue(n,e={}){le(()=>{yp(this,!0,n),Object.keys(n).forEach(t=>{bp(this,!0,t),this.controls[t].setValue(n[t],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(t=>{let i=this._find(t);i&&i.patchValue(n[t],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(n={},e={}){this._forEachChild((t,i)=>{t.reset(n?n[i]:null,ye(E({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new fn(this))}getRawValue(){return this._reduceChildren({},(n,e,t)=>(n[t]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(e,t)=>t._syncPendingControls()?!0:e);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let t=this.controls[e];t&&n(t,e)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[e,t]of Object.entries(this.controls))if(this.contains(e)&&n(t))return!0;return!1}_reduceValue(){let n={};return this._reduceChildren(n,(e,t,i)=>((t.enabled||this.disabled)&&(e[i]=t.value),e))}_reduceChildren(n,e){let t=n;return this._forEachChild((i,o)=>{t=e(t,i,o)}),t}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return tc(this.controls,n)?this.controls[n]:null}};var Rp={provide:$t,useExisting:Qe(()=>qn)},Wn=Promise.resolve(),qn=(()=>{class r extends $t{callSetDisabledState;get submitted(){return le(this.submittedReactive)}_submitted=Pe(()=>this.submittedReactive());submittedReactive=ie(!1);_directives=new Set;form;ngSubmit=new Q;options;constructor(e,t,i){super(),this.callSetDisabledState=i,this.form=new rr({},Es(e),Ms(t))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Wn.then(()=>{let t=this._findContainer(e.path);e.control=t.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Wn.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Wn.then(()=>{let t=this._findContainer(e.path),i=new rr({});ic(i,e),t.registerControl(e.name,i),i.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Wn.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,t){Wn.then(()=>{this.form.get(e.path).setValue(t)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),oc(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Ji(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(t){return new(t||r)(ee(Yn,10),ee(ar,10),ee(hn,8))};static \u0275dir=O({type:r,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(t,i){t&1&&X("submit",function(a){return i.onSubmit(a)})("reset",function(){return i.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ve([Rp]),xe]})}return r})();function Bd(r,n){let e=r.indexOf(n);e>-1&&r.splice(e,1)}function zd(r){return typeof r=="object"&&r!==null&&Object.keys(r).length===2&&"value"in r&&"disabled"in r}var cr=class extends er{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,e,t){super(Jd(e),ec(t,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),sr(e)&&(e.nonNullable||e.initialValueIsDefault)&&(zd(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,e={}){le(()=>{this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(t=>t(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(n,e={}){this.setValue(n,e)}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new fn(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){Bd(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){Bd(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){zd(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var Fp=r=>r instanceof cr;var Pp=(()=>{class r extends $t{callSetDisabledState;get submitted(){return le(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=Pe(()=>this._submittedReactive());_submittedReactive=ie(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,t,i){super(),this.callSetDisabledState=i,this._setValidators(e),this._setAsyncValidators(t)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new ne(1052,!1);Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(ir(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let t=this.form.get(e.path);if(!t)throw new ne(-1055,!1);return e._setupWithForm(t,this.callSetDisabledState),t.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),t}getControl(e){return this.form.get(e.path)}removeControl(e){tr(e.control||null,e,!1),Ap(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,t){this.form.get(e.path).setValue(t)}onReset(){this.resetForm()}resetForm(e=void 0,t={}){this.form.reset(e,t),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,oc(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Ji(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let t=e.control,i=this.form.get(e.path);t!==i&&(tr(t||null,e),Fp(i)&&e._setupWithForm(i,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let t=this.form.get(e.path);ic(t,e),t.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let t=this.form?.get(e.path);t&&Ip(t,e)&&t.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){dr(this.form,this),this._oldForm&&ir(this._oldForm,this)}static \u0275fac=function(t){return new(t||r)(ee(Yn,10),ee(ar,10),ee(hn,8))};static \u0275dir=O({type:r,features:[xe,Ne]})}return r})(),Lp={provide:$t,useExisting:Qe(()=>Qn)},Qn=(()=>{class r extends Pp{form=null;ngSubmit=new Q;get control(){return this.form}static \u0275fac=(()=>{let e;return function(i){return(e||(e=Mt(r)))(i||r)}})();static \u0275dir=O({type:r,selectors:[["","formGroup",""]],hostBindings:function(t,i){t&1&&X("submit",function(a){return i.onSubmit(a)})("reset",function(){return i.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ve([Lp]),xe]})}return r})(),Vp={provide:Xe,useExisting:Qe(()=>Is)},jd=Promise.resolve(),Is=(()=>{class r extends Xe{_changeDetectorRef;callSetDisabledState;control=new cr;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name="";isDisabled;model;options;update=new Q;constructor(e,t,i,o,a,s,l,c){super(l,c,o),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=e,this._setValidators(t),this._setAsyncValidators(i)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let t=e.name.previousValue;this.formDirective.removeControl({name:t,path:this._getPath(t)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),rc(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Cs(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Cs(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){jd.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let t=e.isDisabled.currentValue,i=t!==0&&j(t);jd.then(()=>{i&&!this.control.disabled?this.control.disable():!i&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?Sp(e,this._parent):[e]}static \u0275fac=function(t){return new(t||r)(ee($t,9),ee(Yn,10),ee(ar,10),ee(Zn,10),ee(De,8),ee(hn,8),ee(Y,8),ee(ge,8))};static \u0275dir=O({type:r,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[ve([Vp,sc]),xe,Ne,Ga(null)]})}return r})();var dc=new _(""),Bp={provide:Xe,useExisting:Qe(()=>ks)},ks=(()=>{class r extends Xe{_ngModelWarningConfig;callSetDisabledState;viewModel;form;set isDisabled(e){}model;update=new Q;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,t,i,o,a,s,l){super(l,s,i),this._ngModelWarningConfig=o,this.callSetDisabledState=a,this._setValidators(e),this._setAsyncValidators(t)}ngOnChanges(e){if(this._isControlChanged(e)){let t=e.form.previousValue;t&&(tr(t,this,!1),this.removeParseErrorsValidator(t)),this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Cs(this.form,this,this.callSetDisabledState)),this.form.updateValueAndValidity({emitEvent:!1})}rc(e,this.viewModel)&&(this.form.setValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.form&&tr(this.form,this,!1)}get path(){return[]}get control(){return this.form}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_isControlChanged(e){return Object.hasOwn(e,"form")}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e)}static \u0275fac=function(t){return new(t||r)(ee(Yn,10),ee(ar,10),ee(Zn,10),ee(dc,8),ee(hn,8),ee(ge,8),ee(Y,8))};static \u0275dir=O({type:r,selectors:[["","formControl",""]],inputs:{form:[0,"formControl","form"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},exportAs:["ngForm"],standalone:!1,features:[ve([Bp,sc]),xe,Ne,Ga(null)]})}return r})();var cc=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({})}return r})();var uc=(()=>{class r{static withConfig(e){return{ngModule:r,providers:[{provide:hn,useValue:e.callSetDisabledState??lr}]}}static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[cc]})}return r})(),mc=(()=>{class r{static withConfig(e){return{ngModule:r,providers:[{provide:dc,useValue:e.warnOnNgModelWithFormControl??"always"},{provide:hn,useValue:e.callSetDisabledState??lr}]}}static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[cc]})}return r})();function Jn(r){return r.buttons===0||r.detail===0}function ei(r){let n=r.touches&&r.touches[0]||r.changedTouches&&r.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var Ns;function pc(){if(Ns==null){let r=typeof document<"u"?document.head:null;Ns=!!(r&&(r.createShadowRoot||r.attachShadow))}return Ns}function As(r){if(pc()){let n=r.getRootNode?r.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function Os(){let r=typeof document<"u"&&document?document.activeElement:null;for(;r&&r.shadowRoot;){let n=r.shadowRoot.activeElement;if(n===r)break;r=n}return r}function Ce(r){if(r.composedPath)try{return r.composedPath()[0]}catch(n){}return r.target}var Ts;try{Ts=typeof Intl<"u"&&Intl.v8BreakIterator}catch(r){Ts=!1}var de=(()=>{class r{_platformId=d(nn);isBrowser=this._platformId?md(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Ts)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var ti;function fc(){if(ti==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>ti=!0}))}finally{ti=ti||!1}return ti}function gn(r){return fc()?r:!!r.capture}function Ue(r){return r instanceof $?r.nativeElement:r}var hc=new _("cdk-input-modality-detector-options"),gc={ignoreKeys:[18,17,224,91,16]},bc=650,Rs={passive:!0,capture:!0},yc=(()=>{class r{_platform=d(de);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new wi(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(t=>t===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=Ce(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<bc||(this._modality.next(Jn(e)?"keyboard":"mouse"),this._mostRecentTarget=Ce(e))};_onTouchstart=e=>{if(ei(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=Ce(e)};constructor(){let e=d(N),t=d(A),i=d(hc,{optional:!0});if(this._options=E(E({},gc),i),this.modalityDetected=this._modality.pipe(Ni(1)),this.modalityChanged=this.modalityDetected.pipe(za()),this._platform.isBrowser){let o=d(Ae).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(t,"keydown",this._onKeydown,Rs),o.listen(t,"mousedown",this._onMousedown,Rs),o.listen(t,"touchstart",this._onTouchstart,Rs)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})(),ni=(function(r){return r[r.IMMEDIATE=0]="IMMEDIATE",r[r.EVENTUAL=1]="EVENTUAL",r})(ni||{}),vc=new _("cdk-focus-monitor-default-options"),ur=gn({passive:!0,capture:!0}),Fs=(()=>{class r{_ngZone=d(N);_platform=d(de);_inputModalityDetector=d(yc);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=d(A);_stopInputModalityDetector=new S;constructor(){let e=d(vc,{optional:!0});this._detectionMode=e?.detectionMode||ni.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let t=Ce(e);for(let i=t;i;i=i.parentElement)e.type==="focus"?this._onFocus(e,i):this._onBlur(e,i)};monitor(e,t=!1){let i=Ue(e);if(!this._platform.isBrowser||i.nodeType!==1)return Ie();let o=As(i)||this._document,a=this._elementInfo.get(i);if(a)return t&&(a.checkChildren=!0),a.subject;let s={checkChildren:t,subject:new S,rootNode:o};return this._elementInfo.set(i,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let t=Ue(e),i=this._elementInfo.get(t);i&&(i.subject.complete(),this._setClasses(t),this._elementInfo.delete(t),this._removeGlobalListeners(i))}focusVia(e,t,i){let o=Ue(e),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,l])=>this._originChanged(s,t,l)):(this._setOrigin(t),typeof o.focus=="function"&&o.focus(i))}ngOnDestroy(){this._elementInfo.forEach((e,t)=>this.stopMonitoring(t))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===ni.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,t){e.classList.toggle("cdk-focused",!!t),e.classList.toggle("cdk-touch-focused",t==="touch"),e.classList.toggle("cdk-keyboard-focused",t==="keyboard"),e.classList.toggle("cdk-mouse-focused",t==="mouse"),e.classList.toggle("cdk-program-focused",t==="program")}_setOrigin(e,t=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&t,this._detectionMode===ni.IMMEDIATE){clearTimeout(this._originTimeoutId);let i=this._originFromTouchInteraction?bc:1;this._originTimeoutId=setTimeout(()=>this._origin=null,i)}})}_onFocus(e,t){let i=this._elementInfo.get(t),o=Ce(e);!i||!i.checkChildren&&t!==o||this._originChanged(t,this._getFocusOrigin(o),i)}_onBlur(e,t){let i=this._elementInfo.get(t);!i||i.checkChildren&&e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||(this._setClasses(t),this._emitOrigin(i,null))}_emitOrigin(e,t){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(t))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let t=e.rootNode,i=this._rootNodeFocusListenerCount.get(t)||0;i||this._ngZone.runOutsideAngular(()=>{t.addEventListener("focus",this._rootNodeFocusAndBlurListener,ur),t.addEventListener("blur",this._rootNodeFocusAndBlurListener,ur)}),this._rootNodeFocusListenerCount.set(t,i+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(ke(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let t=e.rootNode;if(this._rootNodeFocusListenerCount.has(t)){let i=this._rootNodeFocusListenerCount.get(t);i>1?this._rootNodeFocusListenerCount.set(t,i-1):(t.removeEventListener("focus",this._rootNodeFocusAndBlurListener,ur),t.removeEventListener("blur",this._rootNodeFocusAndBlurListener,ur),this._rootNodeFocusListenerCount.delete(t))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,t,i){this._setClasses(e,t),this._emitOrigin(i,t),this._lastFocusOrigin=t}_getClosestElementsInfo(e){let t=[];return this._elementInfo.forEach((i,o)=>{(o===e||i.checkChildren&&o.contains(e))&&t.push([o,i])}),t}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:t,mostRecentModality:i}=this._inputModalityDetector;if(i!=="mouse"||!t||t===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(t))return!0}return!1}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var mr=new WeakMap,Ke=(()=>{class r{_appRef;_injector=d(Y);_environmentInjector=d(it);load(e){let t=this._appRef=this._appRef||this._injector.get(Bt),i=mr.get(t);i||(i={loaders:new Set,refs:[]},mr.set(t,i),t.onDestroy(()=>{mr.get(t)?.refs.forEach(o=>o.destroy()),mr.delete(t)})),i.loaders.has(e)||(i.loaders.add(e),i.refs.push(Li(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var Ps=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275cmp=z({type:r,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(t,i){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return r})(),pr;function jp(){if(pr===void 0&&(pr=null,typeof window<"u")){let r=window;if(r.trustedTypes!==void 0)try{pr=r.trustedTypes.createPolicy("angular#components",{createHTML:n=>n})}catch(n){console.error(n)}}return pr}function Gt(r){return jp()?.createHTML(r)||r}function _c(r,n,e){let t=e.sanitize(Ve.HTML,n);r.innerHTML=Gt(t||"")}function bt(r){return Array.isArray(r)?r:[r]}var xc=new Set,Wt,fr=(()=>{class r{_platform=d(de);_nonce=d(Vt,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):Hp}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&Up(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();function Up(r,n){if(!xc.has(r))try{Wt||(Wt=document.createElement("style"),n&&Wt.setAttribute("nonce",n),Wt.setAttribute("type","text/css"),document.head.appendChild(Wt)),Wt.sheet&&(Wt.sheet.insertRule(`@media ${r.replace(/[{}]/g,"")} {body{ }}`,0),xc.add(r))}catch(e){console.error(e)}}function Hp(r){return{matches:r==="all"||r==="",media:r,addListener:()=>{},removeListener:()=>{}}}var ii=(()=>{class r{_mediaMatcher=d(fr);_zone=d(N);_queries=new Map;_destroySubject=new S;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return Cc(bt(e)).some(i=>this._registerQuery(i).mql.matches)}observe(e){let i=Cc(bt(e)).map(a=>this._registerQuery(a).observable),o=Di(i);return o=Cl(o.pipe(Dt(1)),o.pipe(Ni(1),Ii(0))),o.pipe(re(a=>{let s={matches:!1,breakpoints:{}};return a.forEach(({matches:l,query:c})=>{s.matches=s.matches||l,s.breakpoints[c]=l}),s}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let t=this._mediaMatcher.matchMedia(e),o={observable:new qe(a=>{let s=l=>this._zone.run(()=>a.next(l));return t.addListener(s),()=>{t.removeListener(s)}}).pipe($e(t),re(({matches:a})=>({query:e,matches:a})),ke(this._destroySubject)),mql:t};return this._queries.set(e,o),o}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();function Cc(r){return r.map(n=>n.split(",")).reduce((n,e)=>n.concat(e)).map(n=>n.trim())}var $p=(()=>{class r{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var Sc=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({providers:[$p]})}return r})();var wc=new _("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),Dc=new _("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),Gp=0,ri=(()=>{class r{_ngZone=d(N);_defaultOptions=d(Dc,{optional:!0});_liveElement;_document=d(A);_sanitizer=d(Hn);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=d(wc,{optional:!0});this._liveElement=e||this._createLiveElement()}announce(e,...t){let i=this._defaultOptions,o,a;return t.length===1&&typeof t[0]=="number"?a=t[0]:[o,a]=t,this.clear(),clearTimeout(this._previousTimeout),o||(o=i&&i.politeness?i.politeness:"polite"),a==null&&i&&(a=i.duration),this._liveElement.setAttribute("aria-live",o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e=="string"?this._liveElement.textContent=e:_c(this._liveElement,e,this._sanitizer),typeof a=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let e="cdk-live-announcer-element",t=this._document.getElementsByClassName(e),i=this._document.createElement("div");for(let o=0;o<t.length;o++)t[o].remove();return i.classList.add(e),i.classList.add("cdk-visually-hidden"),i.setAttribute("aria-atomic","true"),i.setAttribute("aria-live","polite"),i.id=`cdk-live-announcer-${Gp++}`,this._document.body.appendChild(i),i}_exposeAnnouncerToModals(e){let t=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let i=0;i<t.length;i++){let o=t[i],a=o.getAttribute("aria-owns");a?a.indexOf(e)===-1&&o.setAttribute("aria-owns",a+" "+e):o.setAttribute("aria-owns",e)}}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var Wp=200,hr=class{_letterKeyStream=new S;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new S;selectedItem=this._selectedItem;constructor(n,e){let t=typeof e?.debounceInterval=="number"?e.debounceInterval:Wp;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(n),this._setupKeyHandler(t)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(n){this._selectedItemIndex=n}setItems(n){this._items=n}handleKey(n){let e=n.keyCode;n.key&&n.key.length===1?this._letterKeyStream.next(n.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(n){this._letterKeyStream.pipe(Et(e=>this._pressedLetters.push(e)),Ii(n),Se(()=>this._pressedLetters.length>0),re(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let i=(this._selectedItemIndex+t)%this._items.length,o=this._items[i];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function ze(r,...n){return n.length?n.some(e=>r[e]):r.altKey||r.shiftKey||r.ctrlKey||r.metaKey}var gr=class{_items;_activeItemIndex=ie(-1);_activeItem=ie(null);_wrap=!1;_typeaheadSubscription=_e.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=n=>n.disabled;constructor(n,e){this._items=n,n instanceof Ha?this._itemChangesSubscription=n.changes.subscribe(t=>this._itemsChanged(t.toArray())):Ge(n)&&(this._effectRef=rt(()=>this._itemsChanged(n()),{injector:e}))}tabOut=new S;change=new S;skipPredicate(n){return this._skipPredicateFn=n,this}withWrap(n=!0){return this._wrap=n,this}withVerticalOrientation(n=!0){return this._vertical=n,this}withHorizontalOrientation(n){return this._horizontal=n,this}withAllowedModifierKeys(n){return this._allowedModifierKeys=n,this}withTypeAhead(n=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new hr(e,{debounceInterval:typeof n=="number"?n:void 0,skipPredicate:t=>this._skipPredicateFn(t)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(t=>{this.setActiveItem(t)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(n=!0){return this._homeAndEnd=n,this}withPageUpDown(n=!0,e=10){return this._pageUpAndDown={enabled:n,delta:e},this}setActiveItem(n){let e=this._activeItem();this.updateActiveItem(n),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(n){let e=n.keyCode,i=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!n[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&i){this.setNextItemActive();break}else return;case 38:if(this._vertical&&i){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&i){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&i){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&i){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&i){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(o<a?o:a-1,-1);break}else return;default:(i||ze(n,"shiftKey"))&&this._typeahead?.handleKey(n);return}this._typeahead?.reset(),n.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(n){let e=this._getItemsArray(),t=typeof n=="number"?n:e.indexOf(n),i=e[t];this._activeItem.set(i??null),this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(n){this._wrap?this._setActiveInWrapMode(n):this._setActiveInDefaultMode(n)}_setActiveInWrapMode(n){let e=this._getItemsArray();for(let t=1;t<=e.length;t++){let i=(this._activeItemIndex()+n*t+e.length)%e.length,o=e[i];if(!this._skipPredicateFn(o)){this.setActiveItem(i);return}}}_setActiveInDefaultMode(n){this._setActiveItemByIndex(this._activeItemIndex()+n,n)}_setActiveItemByIndex(n,e){let t=this._getItemsArray();if(t[n]){for(;this._skipPredicateFn(t[n]);)if(n+=e,!t[n])return;this.setActiveItem(n)}}_getItemsArray(){return Ge(this._items)?this._items():this._items instanceof Ha?this._items.toArray():this._items}_itemsChanged(n){this._typeahead?.setItems(n);let e=this._activeItem();if(e){let t=n.indexOf(e);t>-1&&t!==this._activeItemIndex()&&(this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t))}}};var Xt=class extends gr{setActiveItem(n){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(n),this.activeItem&&this.activeItem.setActiveStyles()}};var Nc=new Map,Ee=class r{_appId=d(Nn);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=!1){this._appId!=="ng"&&(n+=this._appId);let t=Nc.get(n);return t===void 0?t=0:t++,Nc.set(n,t),`${n}${e?r._infix+"-":""}${t}`}static \u0275fac=function(e){return new(e||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})};var Kt;function Ac(){if(Kt==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return Kt=!1,Kt;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)Kt=!0;else{let r=Element.prototype.scrollTo;r?Kt=!/\{\s*\[native code\]\s*\}/.test(r.toString()):Kt=!1}}return Kt}function Ls(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var yn,Oc=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function Vs(){if(yn)return yn;if(typeof document!="object"||!document)return yn=new Set(Oc),yn;let r=document.createElement("input");return yn=new Set(Oc.filter(n=>(r.setAttribute("type",n),r.type===n))),yn}var br={XSmall:"(max-width: 599.98px)",Small:"(min-width: 600px) and (max-width: 959.98px)",Medium:"(min-width: 960px) and (max-width: 1279.98px)",Large:"(min-width: 1280px) and (max-width: 1919.98px)",XLarge:"(min-width: 1920px)",Handset:"(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)",Tablet:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",Web:"(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)",HandsetPortrait:"(max-width: 599.98px) and (orientation: portrait)",TabletPortrait:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)",WebPortrait:"(min-width: 840px) and (orientation: portrait)",HandsetLandscape:"(max-width: 959.98px) and (orientation: landscape)",TabletLandscape:"(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",WebLandscape:"(min-width: 1280px) and (orientation: landscape)"};var Xp=new _("MATERIAL_ANIMATIONS"),Tc=null;function Kp(){return d(Xp,{optional:!0})?.animationsDisabled||d(rn,{optional:!0})==="NoopAnimations"?"di-disabled":(Tc??=d(fr).matchMedia("(prefers-reduced-motion)").matches,Tc?"reduced-motion":"enabled")}function Me(){return Kp()!=="enabled"}function be(r){return r==null?"":typeof r=="string"?r:`${r}px`}function vn(r){return r!=null&&`${r}`!="false"}var Ze=(function(r){return r[r.FADING_IN=0]="FADING_IN",r[r.VISIBLE=1]="VISIBLE",r[r.FADING_OUT=2]="FADING_OUT",r[r.HIDDEN=3]="HIDDEN",r})(Ze||{}),Bs=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Ze.HIDDEN;constructor(n,e,t,i=!1){this._renderer=n,this.element=e,this.config=t,this._animationForciblyDisabledThroughCss=i}fadeOut(){this._renderer.fadeOutRipple(this)}},Fc=gn({passive:!0,capture:!0}),zs=class{_events=new Map;addHandler(n,e,t,i){let o=this._events.get(e);if(o){let a=o.get(t);a?a.add(i):o.set(t,new Set([i]))}else this._events.set(e,new Map([[t,new Set([i])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,Fc)})}removeHandler(n,e,t){let i=this._events.get(n);if(!i)return;let o=i.get(e);o&&(o.delete(t),o.size===0&&i.delete(e),i.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,Fc)))}_delegateEventHandler=n=>{let e=Ce(n);e&&this._events.get(n.type)?.forEach((t,i)=>{(i===e||i.contains(e))&&t.forEach(o=>o.handleEvent(n))})}},ai={enterDuration:225,exitDuration:150},Zp=800,Pc=gn({passive:!0,capture:!0}),Lc=["mousedown","touchstart"],Vc=["mouseup","mouseleave","touchend","touchcancel"],Yp=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275cmp=z({type:r,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(t,i){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return r})(),si=class r{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new zs;constructor(n,e,t,i,o){this._target=n,this._ngZone=e,this._platform=i,i.isBrowser&&(this._containerElement=Ue(t)),o&&o.get(Ke).load(Yp)}fadeInRipple(n,e,t={}){let i=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=E(E({},ai),t.animation);t.centered&&(n=i.left+i.width/2,e=i.top+i.height/2);let a=t.radius||qp(n,e,i),s=n-i.left,l=e-i.top,c=o.enterDuration,u=document.createElement("div");u.classList.add("mat-ripple-element"),u.style.left=`${s-a}px`,u.style.top=`${l-a}px`,u.style.height=`${a*2}px`,u.style.width=`${a*2}px`,t.color!=null&&(u.style.backgroundColor=t.color),u.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(u);let g=window.getComputedStyle(u),x=g.transitionProperty,y=g.transitionDuration,C=x==="none"||y==="0s"||y==="0s, 0s"||i.width===0&&i.height===0,U=new Bs(this,u,t,C);u.style.transform="scale3d(1, 1, 1)",U.state=Ze.FADING_IN,t.persistent||(this._mostRecentTransientRipple=U);let me=null;return!C&&(c||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let at=()=>{me&&(me.fallbackTimer=null),clearTimeout(st),this._finishRippleTransition(U)},He=()=>this._destroyRipple(U),st=setTimeout(He,c+100);u.addEventListener("transitionend",at),u.addEventListener("transitioncancel",He),me={onTransitionEnd:at,onTransitionCancel:He,fallbackTimer:st}}),this._activeRipples.set(U,me),(C||!c)&&this._finishRippleTransition(U),U}fadeOutRipple(n){if(n.state===Ze.FADING_OUT||n.state===Ze.HIDDEN)return;let e=n.element,t=E(E({},ai),n.config.animation);e.style.transitionDuration=`${t.exitDuration}ms`,e.style.opacity="0",n.state=Ze.FADING_OUT,(n._animationForciblyDisabledThroughCss||!t.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let e=Ue(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,Lc.forEach(t=>{r._eventManager.addHandler(this._ngZone,t,e,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Vc.forEach(e=>{this._triggerElement.addEventListener(e,this,Pc)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===Ze.FADING_IN?this._startFadeOutTransition(n):n.state===Ze.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:t}=n.config;n.state=Ze.VISIBLE,!t&&(!e||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=Ze.HIDDEN,e!==null&&(n.element.removeEventListener("transitionend",e.onTransitionEnd),n.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove()}_onMousedown(n){let e=Jn(n),t=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Zp;!this._target.rippleDisabled&&!e&&!t&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!ei(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=n.changedTouches;if(e)for(let t=0;t<e.length;t++)this.fadeInRipple(e[t].clientX,e[t].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let e=n.state===Ze.VISIBLE||n.config.terminateOnPointerUp&&n.state===Ze.FADING_IN;!n.config.persistent&&e&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(Lc.forEach(e=>r._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(Vc.forEach(e=>n.removeEventListener(e,this,Pc)),this._pointerUpEventsRegistered=!1))}};function qp(r,n,e){let t=Math.max(Math.abs(r-e.left),Math.abs(r-e.right)),i=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(t*t+i*i)}var js=new _("mat-ripple-global-options"),Bc=(()=>{class r{_elementRef=d($);_animationsDisabled=Me();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=d(N),t=d(de),i=d(js,{optional:!0}),o=d(Y);this._globalOptions=i||{},this._rippleRenderer=new si(this,e,this._elementRef,t,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:E(E(E({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,t=0,i){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,t,E(E({},this.rippleConfig),i)):this._rippleRenderer.fadeInRipple(0,0,E(E({},this.rippleConfig),e))}static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(t,i){t&2&&B("mat-ripple-unbounded",i.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return r})();var zc=(()=>{class r{_animationsDisabled=Me();state="unchecked";disabled=!1;appearance="full";static \u0275fac=function(t){return new(t||r)};static \u0275cmp=z({type:r,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(t,i){t&2&&B("mat-pseudo-checkbox-indeterminate",i.state==="indeterminate")("mat-pseudo-checkbox-checked",i.state==="checked")("mat-pseudo-checkbox-disabled",i.disabled)("mat-pseudo-checkbox-minimal",i.appearance==="minimal")("mat-pseudo-checkbox-full",i.appearance==="full")("_mat-animation-noopable",i._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(t,i){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return r})();var yr=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275cmp=z({type:r,selectors:[["structural-styles"]],decls:0,vars:0,template:function(t,i){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return r})();var di=new _("MAT_OPTION_PARENT_COMPONENT"),ci=new _("MatOptgroup");var li=class{source;isUserInput;constructor(n,e=!1){this.source=n,this.isUserInput=e}},Tt=(()=>{class r{_element=d($);_changeDetectorRef=d(De);_parent=d(di,{optional:!0});group=d(ci,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=d(Ee).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=ie(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Q;_text;_stateChanges=new S;constructor(){let e=d(Ke);e.load(yr),e.load(Ps),this._signalDisableRipple=!!this._parent&&Ge(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let i=this._getHostElement();typeof i.focus=="function"&&i.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!ze(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new li(this,e))}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){let e=["text"],t=[[["mat-icon"]],"*"],i=["mat-icon","*"];function o(l,c){if(l&1&&Re(0,"mat-pseudo-checkbox",1),l&2){let u=R();ce("disabled",u.disabled)("state",u.selected?"checked":"unchecked")}}function a(l,c){if(l&1&&Re(0,"mat-pseudo-checkbox",3),l&2){let u=R();ce("disabled",u.disabled)}}function s(l,c){if(l&1&&(f(0,"span",4),p(1),h()),l&2){let u=R();b(),Oe("(",u.group.label,")")}}return z({type:r,selectors:[["mat-option"]],viewQuery:function(c,u){if(c&1&&Fe(e,7),c&2){let g;K(g=Z())&&(u._text=g.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(c,u){c&1&&X("click",function(){return u._selectViaInteraction()})("keydown",function(x){return u._handleKeydown(x)}),c&2&&(et("id",u.id),ae("aria-selected",u.selected)("aria-disabled",u.disabled.toString()),B("mdc-list-item--selected",u.selected)("mat-mdc-option-multiple",u.multiple)("mat-mdc-option-active",u.active)("mdc-list-item--disabled",u.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",j]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:i,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(c,u){c&1&&(we(t),G(0,o,1,2,"mat-pseudo-checkbox",1),J(1),f(2,"span",2,0),J(4,1),h(),G(5,a,1,1,"mat-pseudo-checkbox",3),G(6,s,2,1,"span",4),Re(7,"div",5)),c&2&&(W(u.multiple?0:-1),b(5),W(!u.multiple&&u.selected&&!u.hideSingleSelectionIndicator?5:-1),b(),W(u.group&&u.group._inert?6:-1),b(),ce("matRippleTrigger",u._getHostElement())("matRippleDisabled",u.disabled||u.disableRipple))},dependencies:[zc,Bc],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return r})();function _r(r,n,e){if(e.length){let t=n.toArray(),i=e.toArray(),o=0;for(let a=0;a<r+1;a++)t[a].group&&t[a].group===i[o]&&o++;return o}return 0}function xr(r,n,e,t){return r<e?r:r+n>e+t?Math.max(0,r-t+n):e}var Qp=new _("cdk-dir-doc",{providedIn:"root",factory:()=>d(A)}),Jp=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function jc(r){let n=r?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?Jp.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var ot=(()=>{class r{get value(){return this.valueSignal()}valueSignal=ie("ltr");change=new Q;constructor(){let e=d(Qp,{optional:!0});if(e){let t=e.body?e.body.dir:null,i=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(jc(t||i||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var ue=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({})}return r})();var ef=20,Us=(()=>{class r{_ngZone=d(N);_platform=d(de);_renderer=d(Ae).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new S;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let t=this.scrollContainers.get(e);t&&(t.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=ef){return this._platform.isBrowser?new qe(t=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let i=e>0?this._scrolled.pipe(Ba(e)).subscribe(t):this._scrolled.subscribe(t);return this._scrolledCount++,()=>{i.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Ie()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,t)=>this.deregister(t)),this._scrolled.complete()}ancestorScrolled(e,t){let i=this.getAncestorScrollContainers(e);return this.scrolled(t).pipe(Se(o=>!o||i.indexOf(o)>-1))}getAncestorScrollContainers(e){let t=[];return this.scrollContainers.forEach((i,o)=>{this._targetContainsElement(o,e)&&t.push(o)}),t}_targetContainsElement(e,t){let i=Ue(t),o=e.getElementRef().nativeElement;do if(i==o)return!0;while(i=i.parentElement);return!1}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var tf=20,yt=(()=>{class r{_platform=d(de);_listeners;_viewportSize=null;_change=new S;_document=d(A);constructor(){let e=d(N),t=d(Ae).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let i=o=>this._change.next(o);this._listeners=[t.listen("window","resize",i),t.listen("window","orientationchange",i)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:t,height:i}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+i,right:e.left+t,height:i,width:t}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,t=this._getWindow(),i=e.documentElement,o=i.getBoundingClientRect(),a=-o.top||e.body?.scrollTop||t.scrollY||i.scrollTop||0,s=-o.left||e.body?.scrollLeft||t.scrollX||i.scrollLeft||0;return{top:a,left:s}}change(e=tf){return e>0?this._change.pipe(Ba(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var xn=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({})}return r})(),Hs=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[ue,xn,ue,xn]})}return r})();var ui=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}},Cn=class extends ui{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(n,e,t,i,o,a){super(),this.component=n,this.viewContainerRef=e,this.injector=t,this.projectableNodes=i,this.bindings=o||null,this.directives=a||null}},vt=class extends ui{templateRef;viewContainerRef;context;injector;constructor(n,e,t,i){super(),this.templateRef=n,this.viewContainerRef=e,this.context=t,this.injector=i}get origin(){return this.templateRef.elementRef}attach(n,e=this.context){return this.context=e,super.attach(n)}detach(){return this.context=void 0,super.detach()}},$s=class extends ui{element;constructor(n){super(),this.element=n instanceof $?n.nativeElement:n}},Sn=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof Cn)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof vt)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof $s)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},Cr=class extends Sn{outletElement;_appRef;_defaultInjector;constructor(n,e,t){super(),this.outletElement=n,this._appRef=e,this._defaultInjector=t}attachComponentPortal(n){let e;if(n.viewContainerRef){let t=n.injector||n.viewContainerRef.injector,i=t.get(Fi,null,{optional:!0})||void 0;e=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:t,ngModuleRef:i,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),this.setDisposeFn(()=>e.destroy())}else{let t=this._appRef,i=n.injector||this._defaultInjector||Y.NULL,o=i.get(it,t.injector);e=Li(n.component,{elementInjector:i,environmentInjector:o,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),t.attachView(e.hostView),this.setDisposeFn(()=>{t.viewCount>0&&t.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=n,e}attachTemplatePortal(n){let e=n.viewContainerRef,t=e.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return t.rootNodes.forEach(i=>this.outletElement.appendChild(i)),t.detectChanges(),this.setDisposeFn(()=>{let i=e.indexOf(t);i!==-1&&e.remove(i)}),this._attachedPortal=n,t}attachDomPortal=n=>{let e=n.element;e.parentNode;let t=this.outletElement.ownerDocument.createComment("dom-portal");e.parentNode.insertBefore(t,e),this.outletElement.appendChild(e),this._attachedPortal=n,super.setDisposeFn(()=>{t.parentNode&&t.parentNode.replaceChild(e,t)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(n){return n.hostView.rootNodes[0]}};var Gs=(()=>{class r extends Sn{_moduleRef=d(Fi,{optional:!0});_document=d(A);_viewContainerRef=d(ct);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new Q;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let t=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,i=t.createComponent(e.component,{index:t.length,injector:e.injector||t.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return t!==this._viewContainerRef&&this._insertContent(i.hostView.rootNodes[0]),super.setDisposeFn(()=>i.destroy()),this._attachedPortal=e,this._attachedRef=i,this.attached.emit(i),i}attachTemplatePortal(e){e.setAttachedHost(this);let t=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=t,this.attached.emit(t),t}attachDomPortal=e=>{let t=e.element;t.parentNode;let i=this._document.createComment("dom-portal");e.setAttachedHost(this),t.parentNode.insertBefore(i,t),this._insertContent(t),this._attachedPortal=e,super.setDisposeFn(()=>i.parentNode?.replaceChild(t,i))};_insertContent(e){let t=this._viewContainerRef.element.nativeElement;t.nodeType===t.ELEMENT_NODE?t.appendChild(e):t.parentNode?.insertBefore(e,t)}static \u0275fac=(()=>{let e;return function(i){return(e||(e=Mt(r)))(i||r)}})();static \u0275dir=O({type:r,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[xe]})}return r})(),Sr=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({})}return r})();var Uc=Ac();function Zc(r){return new wr(r.get(yt),r.get(A))}var wr=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=!1;_document;constructor(n,e){this._viewportRuler=n,this._document=e}attach(){}enable(){if(this._canBeEnabled()){let n=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=n.style.left||"",this._previousHTMLStyles.top=n.style.top||"",n.style.left=be(-this._previousScrollPosition.left),n.style.top=be(-this._previousScrollPosition.top),n.classList.add("cdk-global-scrollblock"),this._isEnabled=!0}}disable(){if(this._isEnabled){let n=this._document.documentElement,e=this._document.body,t=n.style,i=e.style,o=t.scrollBehavior||"",a=i.scrollBehavior||"";this._isEnabled=!1,t.left=this._previousHTMLStyles.left,t.top=this._previousHTMLStyles.top,n.classList.remove("cdk-global-scrollblock"),Uc&&(t.scrollBehavior=i.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),Uc&&(t.scrollBehavior=o,i.scrollBehavior=a)}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return!1;let e=this._document.documentElement,t=this._viewportRuler.getViewportSize();return e.scrollHeight>t.height||e.scrollWidth>t.width}};function Yc(r,n){return new Dr(r.get(Us),r.get(N),r.get(yt),n)}var Dr=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(n,e,t,i){this._scrollDispatcher=n,this._ngZone=e,this._viewportRuler=t,this._config=i}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(this._scrollSubscription)return;let n=this._scrollDispatcher.scrolled(0).pipe(Se(e=>!e||!this._overlayRef.overlayElement.contains(e.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=n.subscribe(()=>{let e=this._viewportRuler.getViewportScrollPosition().top;Math.abs(e-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=n.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var mi=class{enable(){}disable(){}attach(){}};function Xs(r,n){return n.some(e=>{let t=r.bottom<e.top,i=r.top>e.bottom,o=r.right<e.left,a=r.left>e.right;return t||i||o||a})}function Hc(r,n){return n.some(e=>{let t=r.top<e.top,i=r.bottom>e.bottom,o=r.left<e.left,a=r.right>e.right;return t||i||o||a})}function Yt(r,n){return new Er(r.get(Us),r.get(yt),r.get(N),n)}var Er=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(n,e,t,i){this._scrollDispatcher=n,this._viewportRuler=e,this._ngZone=t,this._config=i}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(!this._scrollSubscription){let n=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(n).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:t,height:i}=this._viewportRuler.getViewportSize();Xs(e,[{width:t,height:i,bottom:i,right:t,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}},qc=(()=>{class r{_injector=d(Y);noop=()=>new mi;close=e=>Yc(this._injector,e);block=()=>Zc(this._injector);reposition=e=>Yt(this._injector,e);static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})(),_t=class{positionStrategy;scrollStrategy=new mi;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(n){if(n){let e=Object.keys(n);for(let t of e)n[t]!==void 0&&(this[t]=n[t])}}};var Mr=class{connectionPair;scrollableViewProperties;constructor(n,e){this.connectionPair=n,this.scrollableViewProperties=e}};var Qc=(()=>{class r{_attachedOverlays=[];_document=d(A);_isAttached=!1;ngOnDestroy(){this.detach()}add(e){this.remove(e),this._attachedOverlays.push(e)}remove(e){let t=this._attachedOverlays.indexOf(e);t>-1&&this._attachedOverlays.splice(t,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(e,t,i){return i.observers.length<1?!1:e.eventPredicate?e.eventPredicate(t):!0}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})(),Jc=(()=>{class r extends Qc{_ngZone=d(N);_renderer=d(Ae).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=e=>{let t=this._attachedOverlays;for(let i=t.length-1;i>-1;i--){let o=t[i];if(this.canReceiveEvent(o,e,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(e));break}}};static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})(),eu=(()=>{class r extends Qc{_platform=d(de);_ngZone=d(N);_renderer=d(Ae).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let t=this._document.body,i={capture:!0},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(t,"pointerdown",this._pointerDownListener,i),o.listen(t,"click",this._clickListener,i),o.listen(t,"auxclick",this._clickListener,i),o.listen(t,"contextmenu",this._clickListener,i)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=t.style.cursor,t.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=e=>{this._pointerDownEventTarget=Ce(e)};_clickListener=e=>{let t=Ce(e),i=e.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:t;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let a=o.length-1;a>-1;a--){let s=o[a],l=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,e,l))){if($c(s.overlayElement,t)||$c(s.overlayElement,i))break;this._ngZone?this._ngZone.run(()=>l.next(e)):l.next(e)}}};static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();function $c(r,n){let e=typeof ShadowRoot<"u"&&ShadowRoot,t=n;for(;t;){if(t===r)return!0;t=e&&t instanceof ShadowRoot?t.host:t.parentNode}return!1}var tu=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275cmp=z({type:r,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(t,i){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return r})(),nu=(()=>{class r{_platform=d(de);_containerElement;_document=d(A);_styleLoader=d(Ke);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e="cdk-overlay-container";if(this._platform.isBrowser||Ls()){let i=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let o=0;o<i.length;o++)i[o].remove()}let t=this._document.createElement("div");t.classList.add(e),Ls()?t.setAttribute("platform","test"):this._platform.isBrowser||t.setAttribute("platform","server"),this._document.body.appendChild(t),this._containerElement=t}_loadStyles(){this._styleLoader.load(tu)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})(),Ks=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(n,e,t,i){this._renderer=e,this._ngZone=t,this.element=n.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=e.listen(this.element,"click",i)}detach(){this._ngZone.runOutsideAngular(()=>{let n=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(n,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),n.style.pointerEvents="none",n.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Zs(r){return r&&r.nodeType===1}var Ws=ie([]),Ir=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new S;_attachments=new S;_detachments=new S;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new S;_outsidePointerEvents=new S;_afterNextRenderRef;constructor(n,e,t,i,o,a,s,l,c,u=!1,g,x){this._portalOutlet=n,this._host=e,this._pane=t,this._config=i,this._ngZone=o,this._keyboardDispatcher=a,this._document=s,this._location=l,this._outsideClickDispatcher=c,this._animationsDisabled=u,this._injector=g,this._renderer=x,i.scrollStrategy&&(this._scrollStrategy=i.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=i.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(n){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(n);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),le(()=>{Ws.update(t=>t.includes(this)?t:[...t,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Je(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation==="pop-state"){let t=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>t.unsubscribe()}else this._config.disposeOnNavigation==="url-change"&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof e?.onDestroy=="function"&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let n=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),le(()=>{Ws.update(e=>e.filter(t=>t!==this))}),n}dispose(){if(this._disposed)return;let n=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,n&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,le(()=>{Ws.update(e=>e.filter(t=>t!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(n){n!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=n,this.hasAttached()&&(n.attach(this),this.updatePosition()))}updateSize(n){this._config=E(E({},this._config),n),this._updateElementSize()}setDirection(n){this._config=ye(E({},this._config),{direction:n}),this._updateElementDirection()}addPanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!0)}removePanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!1)}getDirection(){let n=this._config.direction;return n?typeof n=="string"?n:n.value:"ltr"}updateScrollStrategy(n){n!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=n,this.hasAttached()&&(n.attach(this),n.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let n=this._pane.style;n.width=be(this._config.width),n.height=be(this._config.height),n.minWidth=be(this._config.minWidth),n.minHeight=be(this._config.minHeight),n.maxWidth=be(this._config.maxWidth),n.maxHeight=be(this._config.maxHeight)}_togglePointerEvents(n){this._pane.style.pointerEvents=n?"":"none"}_attachHost(){if(!this._host.parentElement){let n=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Zs(n)?n.after(this._host):n?.type==="parent"?n.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch(n){}}_attachBackdrop(){let n="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new Ks(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(n))}):this._backdropRef.element.classList.add(n)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(n,e,t){let i=bt(e||[]).filter(o=>!!o);i.length&&(t?n.classList.add(...i):n.classList.remove(...i))}_detachContentWhenEmpty(){let n=!1;try{this._detachContentAfterRenderRef=Je(()=>{n=!0,this._detachContent()},{injector:this._injector})}catch(e){if(n)throw e;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let n=this._scrollStrategy;n?.disable(),n?.detach?.()}},Gc="cdk-overlay-connected-position-bounding-box",nf=/([A-Za-z%]+)$/;function fi(r,n){return new kr(n,r.get(yt),r.get(A),r.get(de),r.get(nu))}var kr=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new S;_resizeSubscription=_e.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(n,e,t,i,o){this._viewportRuler=e,this._document=t,this._platform=i,this._overlayContainer=o,this.setOrigin(n)}attach(n){this._overlayRef&&this._overlayRef,this._validatePositions(),n.hostElement.classList.add(Gc),this._overlayRef=n,this._boundingBox=n.hostElement,this._pane=n.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let n=this._originRect,e=this._overlayRect,t=this._viewportRect,i=this._containerRect,o=[],a;for(let s of this._preferredPositions){let l=this._getOriginPoint(n,i,s),c=this._getOverlayPoint(l,e,s),u=this._getOverlayFit(c,e,t,s);if(u.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,l);return}if(this._canFitWithFlexibleDimensions(u,c,t)){o.push({position:s,origin:l,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(l,s)});continue}(!a||a.overlayFit.visibleArea<u.visibleArea)&&(a={overlayFit:u,overlayPoint:c,originPoint:l,position:s,overlayRect:e})}if(o.length){let s=null,l=-1;for(let c of o){let u=c.boundingBoxRect.width*c.boundingBoxRect.height*(c.position.weight||1);u>l&&(l=u,s=c)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&Zt(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(Gc),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let n=this._lastPosition;n?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(n,this._getOriginPoint(this._originRect,this._containerRect,n))):this.apply()}withScrollableContainers(n){return this._scrollables=n,this}withPositions(n){return this._preferredPositions=n,n.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(n){return this._viewportMargin=n,this}withFlexibleDimensions(n=!0){return this._hasFlexibleDimensions=n,this}withGrowAfterOpen(n=!0){return this._growAfterOpen=n,this}withPush(n=!0){return this._canPush=n,this}withLockedPosition(n=!0){return this._positionLocked=n,this}setOrigin(n){return this._origin=n,this}withDefaultOffsetX(n){return this._offsetX=n,this}withDefaultOffsetY(n){return this._offsetY=n,this}withTransformOriginOn(n){return this._transformOriginSelector=n,this}withPopoverLocation(n){return this._popoverLocation=n,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof $?this._origin.nativeElement:Zs(this._origin)?this._origin:null}_getOriginPoint(n,e,t){let i;if(t.originX=="center")i=n.left+n.width/2;else{let a=this._isRtl()?n.right:n.left,s=this._isRtl()?n.left:n.right;i=t.originX=="start"?a:s}e.left<0&&(i-=e.left);let o;return t.originY=="center"?o=n.top+n.height/2:o=t.originY=="top"?n.top:n.bottom,e.top<0&&(o-=e.top),{x:i,y:o}}_getOverlayPoint(n,e,t){let i;t.overlayX=="center"?i=-e.width/2:t.overlayX==="start"?i=this._isRtl()?-e.width:0:i=this._isRtl()?0:-e.width;let o;return t.overlayY=="center"?o=-e.height/2:o=t.overlayY=="top"?0:-e.height,{x:n.x+i,y:n.y+o}}_getOverlayFit(n,e,t,i){let o=Xc(e),{x:a,y:s}=n,l=this._getOffset(i,"x"),c=this._getOffset(i,"y");l&&(a+=l),c&&(s+=c);let u=0-a,g=a+o.width-t.width,x=0-s,y=s+o.height-t.height,C=this._subtractOverflows(o.width,u,g),U=this._subtractOverflows(o.height,x,y),me=C*U;return{visibleArea:me,isCompletelyWithinViewport:o.width*o.height===me,fitsInViewportVertically:U===o.height,fitsInViewportHorizontally:C==o.width}}_canFitWithFlexibleDimensions(n,e,t){if(this._hasFlexibleDimensions){let i=t.bottom-e.y,o=t.right-e.x,a=Wc(this._overlayRef.getConfig().minHeight),s=Wc(this._overlayRef.getConfig().minWidth),l=n.fitsInViewportVertically||a!=null&&a<=i,c=n.fitsInViewportHorizontally||s!=null&&s<=o;return l&&c}return!1}_pushOverlayOnScreen(n,e,t){if(this._previousPushAmount&&this._positionLocked)return{x:n.x+this._previousPushAmount.x,y:n.y+this._previousPushAmount.y};let i=Xc(e),o=this._viewportRect,a=Math.max(n.x+i.width-o.width,0),s=Math.max(n.y+i.height-o.height,0),l=Math.max(o.top-t.top-n.y,0),c=Math.max(o.left-t.left-n.x,0),u=0,g=0;return i.width<=o.width?u=c||-a:u=n.x<this._getViewportMarginStart()?o.left-t.left-n.x:0,i.height<=o.height?g=l||-s:g=n.y<this._getViewportMarginTop()?o.top-t.top-n.y:0,this._previousPushAmount={x:u,y:g},{x:n.x+u,y:n.y+g}}_applyPosition(n,e){if(this._setTransformOrigin(n),this._setOverlayElementStyles(e,n),this._setBoundingBoxStyles(e,n),n.panelClass&&this._addPanelClasses(n.panelClass),this._positionChanges.observers.length){let t=this._getScrollVisibility();if(n!==this._lastPosition||!this._lastScrollVisibility||!rf(this._lastScrollVisibility,t)){let i=new Mr(n,t);this._positionChanges.next(i)}this._lastScrollVisibility=t}this._lastPosition=n,this._isInitialRender=!1}_setTransformOrigin(n){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),t,i=n.overlayY;n.overlayX==="center"?t="center":this._isRtl()?t=n.overlayX==="start"?"right":"left":t=n.overlayX==="start"?"left":"right";for(let o=0;o<e.length;o++)e[o].style.transformOrigin=`${t} ${i}`}_calculateBoundingBoxRect(n,e){let t=this._viewportRect,i=this._isRtl(),o,a,s;if(e.overlayY==="top")a=n.y,o=t.height-a+this._getViewportMarginBottom();else if(e.overlayY==="bottom")s=t.height-n.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=t.height-s+this._getViewportMarginTop();else{let y=Math.min(t.bottom-n.y+t.top,n.y),C=this._lastBoundingBoxSize.height;o=y*2,a=n.y-y,o>C&&!this._isInitialRender&&!this._growAfterOpen&&(a=n.y-C/2)}let l=e.overlayX==="start"&&!i||e.overlayX==="end"&&i,c=e.overlayX==="end"&&!i||e.overlayX==="start"&&i,u,g,x;if(c)x=t.width-n.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),u=n.x-this._getViewportMarginStart();else if(l)g=n.x,u=t.right-n.x-this._getViewportMarginEnd();else{let y=Math.min(t.right-n.x+t.left,n.x),C=this._lastBoundingBoxSize.width;u=y*2,g=n.x-y,u>C&&!this._isInitialRender&&!this._growAfterOpen&&(g=n.x-C/2)}return{top:a,left:g,bottom:s,right:x,width:u,height:o}}_setBoundingBoxStyles(n,e){let t=this._calculateBoundingBoxRect(n,e);!this._isInitialRender&&!this._growAfterOpen&&(t.height=Math.min(t.height,this._lastBoundingBoxSize.height),t.width=Math.min(t.width,this._lastBoundingBoxSize.width));let i={};if(this._hasExactPosition())i.top=i.left="0",i.bottom=i.right="auto",i.maxHeight=i.maxWidth="",i.width=i.height="100%";else{let o=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;i.width=be(t.width),i.height=be(t.height),i.top=be(t.top)||"auto",i.bottom=be(t.bottom)||"auto",i.left=be(t.left)||"auto",i.right=be(t.right)||"auto",e.overlayX==="center"?i.alignItems="center":i.alignItems=e.overlayX==="end"?"flex-end":"flex-start",e.overlayY==="center"?i.justifyContent="center":i.justifyContent=e.overlayY==="bottom"?"flex-end":"flex-start",o&&(i.maxHeight=be(o)),a&&(i.maxWidth=be(a))}this._lastBoundingBoxSize=t,Zt(this._boundingBox.style,i)}_resetBoundingBoxStyles(){Zt(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){Zt(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(n,e){let t={},i=this._hasExactPosition(),o=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(i){let u=this._viewportRuler.getViewportScrollPosition();Zt(t,this._getExactOverlayY(e,n,u)),Zt(t,this._getExactOverlayX(e,n,u))}else t.position="static";let s="",l=this._getOffset(e,"x"),c=this._getOffset(e,"y");l&&(s+=`translateX(${l}px) `),c&&(s+=`translateY(${c}px)`),t.transform=s.trim(),a.maxHeight&&(i?t.maxHeight=be(a.maxHeight):o&&(t.maxHeight="")),a.maxWidth&&(i?t.maxWidth=be(a.maxWidth):o&&(t.maxWidth="")),Zt(this._pane.style,t)}_getExactOverlayY(n,e,t){let i={top:"",bottom:""},o=this._getOverlayPoint(e,this._overlayRect,n);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,t)),n.overlayY==="bottom"){let a=this._document.documentElement.clientHeight;i.bottom=`${a-(o.y+this._overlayRect.height)}px`}else i.top=be(o.y);return i}_getExactOverlayX(n,e,t){let i={left:"",right:""},o=this._getOverlayPoint(e,this._overlayRect,n);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,t));let a;if(this._isRtl()?a=n.overlayX==="end"?"left":"right":a=n.overlayX==="end"?"right":"left",a==="right"){let s=this._document.documentElement.clientWidth;i.right=`${s-(o.x+this._overlayRect.width)}px`}else i.left=be(o.x);return i}_getScrollVisibility(){let n=this._getOriginRect(),e=this._pane.getBoundingClientRect(),t=this._scrollables.map(i=>i.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:Hc(n,t),isOriginOutsideView:Xs(n,t),isOverlayClipped:Hc(e,t),isOverlayOutsideView:Xs(e,t)}}_subtractOverflows(n,...e){return e.reduce((t,i)=>t-Math.max(i,0),n)}_getNarrowedViewportRect(){let n=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,t=this._viewportRuler.getViewportScrollPosition();return{top:t.top+this._getViewportMarginTop(),left:t.left+this._getViewportMarginStart(),right:t.left+n-this._getViewportMarginEnd(),bottom:t.top+e-this._getViewportMarginBottom(),width:n-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(n,e){return e==="x"?n.offsetX==null?this._offsetX:n.offsetX:n.offsetY==null?this._offsetY:n.offsetY}_validatePositions(){}_addPanelClasses(n){this._pane&&bt(n).forEach(e=>{e!==""&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(n=>{this._pane.classList.remove(n)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let n=this._origin;if(n instanceof $)return n.nativeElement.getBoundingClientRect();if(n instanceof Element)return n.getBoundingClientRect();let e=n.width||0,t=n.height||0;return{top:n.y,bottom:n.y+t,left:n.x,right:n.x+e,height:t,width:e}}_getContainerRect(){let n=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",e=this._overlayContainer.getContainerElement();n&&(e.style.display="block");let t=e.getBoundingClientRect();return n&&(e.style.display=""),t}};function Zt(r,n){for(let e in n)Object.hasOwn(n,e)&&(r[e]=n[e]);return r}function Wc(r){if(typeof r!="number"&&r!=null){let[n,e]=r.split(nf);return!e||e==="px"?parseFloat(n):null}return r||null}function Xc(r){return{top:Math.floor(r.top),right:Math.floor(r.right),bottom:Math.floor(r.bottom),left:Math.floor(r.left),width:Math.floor(r.width),height:Math.floor(r.height)}}function rf(r,n){return r===n?!0:r.isOriginClipped===n.isOriginClipped&&r.isOriginOutsideView===n.isOriginOutsideView&&r.isOverlayClipped===n.isOverlayClipped&&r.isOverlayOutsideView===n.isOverlayOutsideView}var Kc="cdk-global-overlay-wrapper";function Ar(r){return new Nr}var Nr=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(n){let e=n.getConfig();this._overlayRef=n,this._width&&!e.width&&n.updateSize({width:this._width}),this._height&&!e.height&&n.updateSize({height:this._height}),n.hostElement.classList.add(Kc),this._isDisposed=!1}top(n=""){return this._bottomOffset="",this._topOffset=n,this._alignItems="flex-start",this}left(n=""){return this._xOffset=n,this._xPosition="left",this}bottom(n=""){return this._topOffset="",this._bottomOffset=n,this._alignItems="flex-end",this}right(n=""){return this._xOffset=n,this._xPosition="right",this}start(n=""){return this._xOffset=n,this._xPosition="start",this}end(n=""){return this._xOffset=n,this._xPosition="end",this}width(n=""){return this._overlayRef?this._overlayRef.updateSize({width:n}):this._width=n,this}height(n=""){return this._overlayRef?this._overlayRef.updateSize({height:n}):this._height=n,this}centerHorizontally(n=""){return this.left(n),this._xPosition="center",this}centerVertically(n=""){return this.top(n),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,t=this._overlayRef.getConfig(),{width:i,height:o,maxWidth:a,maxHeight:s}=t,l=(i==="100%"||i==="100vw")&&(!a||a==="100%"||a==="100vw"),c=(o==="100%"||o==="100vh")&&(!s||s==="100%"||s==="100vh"),u=this._xPosition,g=this._xOffset,x=this._overlayRef.getConfig().direction==="rtl",y="",C="",U="";l?U="flex-start":u==="center"?(U="center",x?C=g:y=g):x?u==="left"||u==="end"?(U="flex-end",y=g):(u==="right"||u==="start")&&(U="flex-start",C=g):u==="left"||u==="start"?(U="flex-start",y=g):(u==="right"||u==="end")&&(U="flex-end",C=g),n.position=this._cssPosition,n.marginLeft=l?"0":y,n.marginTop=c?"0":this._topOffset,n.marginBottom=this._bottomOffset,n.marginRight=l?"0":C,e.justifyContent=U,e.alignItems=c?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,t=e.style;e.classList.remove(Kc),t.justifyContent=t.alignItems=n.marginTop=n.marginBottom=n.marginLeft=n.marginRight=n.position="",this._overlayRef=null,this._isDisposed=!0}},iu=(()=>{class r{_injector=d(Y);global(){return Ar()}flexibleConnectedTo(e){return fi(this._injector,e)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})(),hi=new _("OVERLAY_DEFAULT_CONFIG");function qt(r,n){r.get(Ke).load(tu);let e=r.get(nu),t=r.get(A),i=r.get(Ee),o=r.get(Bt),a=r.get(ot),s=r.get(ge,null,{optional:!0})||r.get(Ae).createRenderer(null,null),l=new _t(n),c=r.get(hi,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,!t.body||!("showPopover"in t.body)?l.usePopover=!1:l.usePopover=n?.usePopover??c;let u=t.createElement("div"),g=t.createElement("div");u.id=i.getId("cdk-overlay-"),u.classList.add("cdk-overlay-pane"),g.appendChild(u),l.usePopover&&(g.setAttribute("popover","manual"),g.classList.add("cdk-overlay-popover"));let x=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Zs(x)?x.after(g):x?.type==="parent"?x.element.appendChild(g):e.getContainerElement().appendChild(g),new Ir(new Cr(u,o,r),g,u,l,r.get(N),r.get(Jc),t,r.get(Bi),r.get(eu),n?.disableAnimations??r.get(rn,null,{optional:!0})==="NoopAnimations",r.get(it),s)}var ru=(()=>{class r{scrollStrategies=d(qc);_positionBuilder=d(iu);_injector=d(Y);create(e){return qt(this._injector,e)}position(){return this._positionBuilder}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})(),of=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],af=new _("cdk-connected-overlay-scroll-strategy",{providedIn:"root",factory:()=>{let r=d(Y);return()=>Yt(r)}}),wn=(()=>{class r{elementRef=d($);static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["","cdk-overlay-origin",""],["","overlay-origin",""],["","cdkOverlayOrigin",""]],exportAs:["cdkOverlayOrigin"]})}return r})(),ou=new _("cdk-connected-overlay-default-config"),Or=(()=>{class r{_dir=d(ot,{optional:!0});_injector=d(Y);_overlayRef;_templatePortal;_backdropSubscription=_e.EMPTY;_attachSubscription=_e.EMPTY;_detachSubscription=_e.EMPTY;_positionSubscription=_e.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=d(af);_ngZone=d(N);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(e){this._offsetX=e,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(e){this._offsetY=e,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(e){typeof e!="string"&&this._assignConfig(e)}backdropClick=new Q;positionChange=new Q;attach=new Q;detach=new Q;overlayKeydown=new Q;overlayOutsideClick=new Q;constructor(){let e=d(dt),t=d(ct),i=d(ou,{optional:!0}),o=d(hi,{optional:!0});this.usePopover=o?.usePopover===!1?null:"global",this._templatePortal=new vt(e,t),this.scrollStrategy=this._scrollStrategyFactory(),i&&this._assignConfig(i)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:"ltr"}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(e){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),e.origin&&this.open&&this._position.apply()),e.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=of);let e=this._overlayRef=qt(this._injector,this._buildConfig());this._attachSubscription=e.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=e.detachments().subscribe(()=>this.detach.emit()),e.keydownEvents().subscribe(t=>{this.overlayKeydown.next(t),t.keyCode===27&&!this.disableClose&&!ze(t)&&(t.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(t=>{let i=this._getOriginElement(),o=Ce(t);(!i||i!==o&&!i.contains(o))&&this.overlayOutsideClick.next(t)})}_buildConfig(){let e=this._position=this.positionStrategy||this._createPositionStrategy(),t=new _t({direction:this._dir||"ltr",positionStrategy:e,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(t.height=this.height),(this.minWidth||this.minWidth===0)&&(t.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(t.minHeight=this.minHeight),this.backdropClass&&(t.backdropClass=this.backdropClass),this.panelClass&&(t.panelClass=this.panelClass),t}_updatePositionStrategy(e){let t=this.positions.map(i=>({originX:i.originX,originY:i.originY,overlayX:i.overlayX,overlayY:i.overlayY,offsetX:i.offsetX||this.offsetX,offsetY:i.offsetY||this.offsetY,panelClass:i.panelClass||void 0}));return e.setOrigin(this._getOrigin()).withPositions(t).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?"global":this.usePopover)}_createPositionStrategy(){let e=fi(this._injector,this._getOrigin());return this._updatePositionStrategy(e),e}_getOrigin(){return this.origin instanceof wn?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof wn?this.origin.elementRef.nativeElement:this.origin instanceof $?this.origin.nativeElement:typeof Element<"u"&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let e=this._overlayRef;e.getConfig().hasBackdrop=this.hasBackdrop,e.updateSize({width:this._getWidth()}),e.hasAttached()||e.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=e.backdropClick().subscribe(t=>this.backdropClick.emit(t)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(Ml(()=>this.positionChange.observers.length>0)).subscribe(t=>{this._ngZone.run(()=>this.positionChange.emit(t)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(e){this.origin=e.origin??this.origin,this.positions=e.positions??this.positions,this.positionStrategy=e.positionStrategy??this.positionStrategy,this.offsetX=e.offsetX??this.offsetX,this.offsetY=e.offsetY??this.offsetY,this.width=e.width??this.width,this.height=e.height??this.height,this.minWidth=e.minWidth??this.minWidth,this.minHeight=e.minHeight??this.minHeight,this.backdropClass=e.backdropClass??this.backdropClass,this.panelClass=e.panelClass??this.panelClass,this.viewportMargin=e.viewportMargin??this.viewportMargin,this.scrollStrategy=e.scrollStrategy??this.scrollStrategy,this.disableClose=e.disableClose??this.disableClose,this.transformOriginSelector=e.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=e.hasBackdrop??this.hasBackdrop,this.lockPosition=e.lockPosition??this.lockPosition,this.flexibleDimensions=e.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=e.growAfterOpen??this.growAfterOpen,this.push=e.push??this.push,this.disposeOnNavigation=e.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=e.usePopover??this.usePopover,this.matchWidth=e.matchWidth??this.matchWidth}static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["","cdk-connected-overlay",""],["","connected-overlay",""],["","cdkConnectedOverlay",""]],inputs:{origin:[0,"cdkConnectedOverlayOrigin","origin"],positions:[0,"cdkConnectedOverlayPositions","positions"],positionStrategy:[0,"cdkConnectedOverlayPositionStrategy","positionStrategy"],offsetX:[0,"cdkConnectedOverlayOffsetX","offsetX"],offsetY:[0,"cdkConnectedOverlayOffsetY","offsetY"],width:[0,"cdkConnectedOverlayWidth","width"],height:[0,"cdkConnectedOverlayHeight","height"],minWidth:[0,"cdkConnectedOverlayMinWidth","minWidth"],minHeight:[0,"cdkConnectedOverlayMinHeight","minHeight"],backdropClass:[0,"cdkConnectedOverlayBackdropClass","backdropClass"],panelClass:[0,"cdkConnectedOverlayPanelClass","panelClass"],viewportMargin:[0,"cdkConnectedOverlayViewportMargin","viewportMargin"],scrollStrategy:[0,"cdkConnectedOverlayScrollStrategy","scrollStrategy"],open:[0,"cdkConnectedOverlayOpen","open"],disableClose:[0,"cdkConnectedOverlayDisableClose","disableClose"],transformOriginSelector:[0,"cdkConnectedOverlayTransformOriginOn","transformOriginSelector"],hasBackdrop:[2,"cdkConnectedOverlayHasBackdrop","hasBackdrop",j],lockPosition:[2,"cdkConnectedOverlayLockPosition","lockPosition",j],flexibleDimensions:[2,"cdkConnectedOverlayFlexibleDimensions","flexibleDimensions",j],growAfterOpen:[2,"cdkConnectedOverlayGrowAfterOpen","growAfterOpen",j],push:[2,"cdkConnectedOverlayPush","push",j],disposeOnNavigation:[2,"cdkConnectedOverlayDisposeOnNavigation","disposeOnNavigation",e=>e==="url-change"||e==="pop-state"?e:j(e)],usePopover:[0,"cdkConnectedOverlayUsePopover","usePopover"],matchWidth:[2,"cdkConnectedOverlayMatchWidth","matchWidth",j],_config:[0,"cdkConnectedOverlay","_config"]},outputs:{backdropClick:"backdropClick",positionChange:"positionChange",attach:"attach",detach:"detach",overlayKeydown:"overlayKeydown",overlayOutsideClick:"overlayOutsideClick"},exportAs:["cdkConnectedOverlay"],features:[Ne]})}return r})(),Qt=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({providers:[ru],imports:[ue,Sr,Hs,Hs]})}return r})();var su=Symbol("FIELD_TREE");var lu=Symbol("IS_ASYNC_VALIDATION_RESOURCE"),au=class{reducer;create;brand;[lu];constructor(n,e){this.reducer=n,this.create=e}};function gi(r){return typeof r=="function"&&r[su]===!0}var Tr=new _("");var Ys=class{_box;_destroyed=new S;_resizeSubject=new S;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new qe(e=>{let t=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),t.unsubscribe(),this._elementObservables.delete(n)}}).pipe(re(e=>e.filter(t=>t.target===n)),Se(e=>e.length>0),Ua({bufferSize:1,refCount:!0}),ke(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},du=(()=>{class r{_cleanupErrorListener;_observers=new Map;_ngZone=d(N);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,t){let i=t?.box||"content-box";return this._observers.has(i)||this._observers.set(i,new Ys(i)),this._observers.get(i).observe(e)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var bi=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["mat-label"]]})}return r})(),sf=new _("MatError");var qs=(()=>{class r{align="start";id=d(Ee).getId("mat-mdc-hint-");static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(t,i){t&2&&(et("id",i.id),ae("align",null),B("mat-mdc-form-field-hint-end",i.align==="end"))},inputs:{align:"align",id:"id"}})}return r})(),lf=new _("MatPrefix");var gu=new _("MatSuffix"),Qs=(()=>{class r{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[ve([{provide:gu,useExisting:r}])]})}return r})(),bu=new _("FloatingLabelParent"),cu=(()=>{class r{_elementRef=d($);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=d(du);_ngZone=d(N);_parent=d(bu);_resizeSubscription=new _e;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return df(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(t,i){t&2&&B("mdc-floating-label--float-above",i.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return r})();function df(r){let n=r;if(n.offsetParent!==null)return n.scrollWidth;let e=n.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let t=e.scrollWidth;return e.remove(),t}var uu="mdc-line-ripple--active",Rr="mdc-line-ripple--deactivating",mu=(()=>{class r{_elementRef=d($);_cleanupTransitionEnd;constructor(){let e=d(N),t=d(ge);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=t.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(Rr),e.add(uu)}deactivate(){this._elementRef.nativeElement.classList.add(Rr)}_handleTransitionEnd=e=>{let t=this._elementRef.nativeElement.classList,i=t.contains(Rr);e.propertyName==="opacity"&&i&&t.remove(uu,Rr)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return r})(),pu=(()=>{class r{_elementRef=d($);_ngZone=d(N);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,t=e.querySelector(".mdc-floating-label");t?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(t.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>t.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let t=this._notch.nativeElement;!this.open||!e?t.style.width="":t.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){let e=["notch"];return z({type:r,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(o,a){if(o&1&&Fe(e,5),o&2){let s;K(s=Z())&&(a._notch=s.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(o,a){o&2&&B("mdc-notched-outline--notched",a.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:["*"],decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(o,a){o&1&&(we(),Be(0,"div",1),I(1,"div",2,0),J(3),T(),Be(4,"div",3))},encapsulation:2})})()}return r})(),yi=(()=>{class r{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r})}return r})();var Jt=new _("MatFormField"),cf=new _("MAT_FORM_FIELD_DEFAULT_OPTIONS"),fu="fill",uf="auto",hu="fixed",mf="translateY(-50%)",Fr=(()=>{class r{_elementRef=d($);_changeDetectorRef=d(De);_platform=d(de);_idGenerator=d(Ee);_ngZone=d(N);_defaults=d(cf,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return Ge(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Tn("iconPrefixContainer");_textPrefixContainerSignal=Tn("textPrefixContainer");_iconSuffixContainerSignal=Tn("iconSuffixContainer");_textSuffixContainerSignal=Tn("textSuffixContainer");_prefixSuffixContainers=Pe(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=rd(bi);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=vn(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||uf}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let t=e||this._defaults?.appearance||fu;this._appearanceSignal.set(t)}_appearanceSignal=ie(fu);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||hu}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||hu}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new S;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Me();constructor(){let e=this._defaults,t=d(ot);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),rt(()=>this._currentDirection=t.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=gi(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!gi(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=Pe(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let t=this._control,i="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(i+e.controlType),t.controlType&&this._elementRef.nativeElement.classList.add(i+t.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=t.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=t.stateChanges?.pipe($e([void 0,void 0]),re(()=>[this._unwrapMaybeSignal(t.errorState),t.userAriaDescribedBy]),ja(),Se(([[o,a],[s,l]])=>o!==s||a!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),t.ngControl&&t.ngControl.valueChanges&&!gi(t.ngField)&&(this._valueChanges=t.ngControl.valueChanges.pipe(ke(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),nt(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){Ya({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=Pe(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let t=this._control?.ngField||this._control?.ngControl;if(!t)return!1;if(gi(t)){let i=t();return e==="valid"?i.valid():e==="dirty"?i.dirty():e==="touched"?i.touched():e==="pending"?i.pending():e==="untouched"?!i.touched():e==="pristine"?!i.dirty():e==="invalid"?!i.valid():!1}else{let i=t;return e==="valid"?i.valid:e==="dirty"?i.dirty:e==="touched"?i.touched:e==="pending"?i.pending:e==="untouched"?i.untouched:e==="pristine"?i.pristine:e==="invalid"?i.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let t=this._control.describedByIds,i;if(t){let o=this._describedByIds||e;i=e.concat(t.filter(a=>a&&!o.includes(a)))}else i=e;this._control.setDescribedByIds(i),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,t=this._textPrefixContainer?.nativeElement,i=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,s=t?.getBoundingClientRect().width??0,l=i?.getBoundingClientRect().width??0,c=o?.getBoundingClientRect().width??0,u=this._currentDirection==="rtl"?"-1":"1",g=`${a+s}px`,y=`calc(${u} * (${g} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,C=`var(--mat-mdc-form-field-label-transform, ${mf} translateX(${y}))`,U=a+s+l+c;return[C,U]}_writeOutlinedLabelStyles(e){if(e!==null){let[t,i]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=t),i!==null&&this._notchedOutline?._setMaxWidth(i)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let t=e.getRootNode();return t&&t!==e}return document.documentElement.contains(e)}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){let e=["iconPrefixContainer"],t=["textPrefixContainer"],i=["iconSuffixContainer"],o=["textSuffixContainer"],a=["textField"],s=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],l=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function c(F,q){F&1&&Re(0,"span",21)}function u(F,q){if(F&1&&(f(0,"label",20),J(1,1),G(2,c,1,0,"span",21),h()),F&2){let v=R(2);ce("floating",v._shouldLabelFloat())("monitorResize",v._hasOutline())("id",v._labelId),ae("for",v._control.disableAutomaticLabeling?null:v._control.id),b(2),W(!v.hideRequiredMarker&&v._unwrapMaybeSignal(v._control.required)?2:-1)}}function g(F,q){if(F&1&&G(0,u,3,5,"label",20),F&2){let v=R();W(v._hasFloatingLabel()?0:-1)}}function x(F,q){F&1&&Re(0,"div",7)}function y(F,q){}function C(F,q){if(F&1&&kt(0,y,0,0,"ng-template",13),F&2){R(2);let v=ft(1);ce("ngTemplateOutlet",v)}}function U(F,q){if(F&1&&(f(0,"div",9),G(1,C,1,1,null,13),h()),F&2){let v=R();ce("matFormFieldNotchedOutlineOpen",v._shouldLabelFloat()),b(),W(v._forceDisplayInfixLabel()?-1:1)}}function me(F,q){F&1&&(f(0,"div",10,2),J(2,2),h())}function at(F,q){F&1&&(f(0,"div",11,3),J(2,3),h())}function He(F,q){}function st(F,q){if(F&1&&kt(0,He,0,0,"ng-template",13),F&2){R();let v=ft(1);ce("ngTemplateOutlet",v)}}function Ct(F,q){F&1&&(f(0,"div",14,4),J(2,4),h())}function tt(F,q){F&1&&(f(0,"div",15,5),J(2,5),h())}function Rt(F,q){F&1&&Re(0,"div",16)}function Ft(F,q){F&1&&(f(0,"div",18),J(1,6),h())}function St(F,q){if(F&1&&(f(0,"mat-hint",22),p(1),h()),F&2){let v=R(2);ce("id",v._hintLabelId),b(),se(v.hintLabel)}}function Ye(F,q){if(F&1&&(f(0,"div",19),G(1,St,2,2,"mat-hint",22),J(2,7),Re(3,"div",23),J(4,8),h()),F&2){let v=R();b(),W(v.hintLabel?1:-1)}}return z({type:r,selectors:[["mat-form-field"]],contentQueries:function(q,v,te){if(q&1&&(Ql(te,v._labelChild,bi,5),ln(te,yi,5)(te,lf,5)(te,gu,5)(te,sf,5)(te,qs,5)),q&2){Wa();let Le;K(Le=Z())&&(v._formFieldControl=Le.first),K(Le=Z())&&(v._prefixChildren=Le),K(Le=Z())&&(v._suffixChildren=Le),K(Le=Z())&&(v._errorChildren=Le),K(Le=Z())&&(v._hintChildren=Le)}},viewQuery:function(q,v){if(q&1&&(Jl(v._iconPrefixContainerSignal,e,5)(v._textPrefixContainerSignal,t,5)(v._iconSuffixContainerSignal,i,5)(v._textSuffixContainerSignal,o,5),Fe(a,5)(e,5)(t,5)(i,5)(o,5)(cu,5)(pu,5)(mu,5)),q&2){Wa(4);let te;K(te=Z())&&(v._textField=te.first),K(te=Z())&&(v._iconPrefixContainer=te.first),K(te=Z())&&(v._textPrefixContainer=te.first),K(te=Z())&&(v._iconSuffixContainer=te.first),K(te=Z())&&(v._textSuffixContainer=te.first),K(te=Z())&&(v._floatingLabel=te.first),K(te=Z())&&(v._notchedOutline=te.first),K(te=Z())&&(v._lineRipple=te.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(q,v){q&2&&B("mat-mdc-form-field-label-always-float",v._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",v._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",v._hasIconSuffix)("mat-form-field-invalid",v._unwrapMaybeSignal(v._control.errorState))("mat-form-field-disabled",v._unwrapMaybeSignal(v._control.disabled))("mat-form-field-autofilled",v._unwrapMaybeSignal(v._control.autofilled))("mat-form-field-appearance-fill",v.appearance=="fill")("mat-form-field-appearance-outline",v.appearance=="outline")("mat-form-field-hide-placeholder",v._hasFloatingLabel()&&!v._shouldLabelFloat())("mat-primary",v.color!=="accent"&&v.color!=="warn")("mat-accent",v.color==="accent")("mat-warn",v.color==="warn")("ng-untouched",v._shouldForward("untouched"))("ng-touched",v._shouldForward("touched"))("ng-pristine",v._shouldForward("pristine"))("ng-dirty",v._shouldForward("dirty"))("ng-valid",v._shouldForward("valid"))("ng-invalid",v._shouldForward("invalid"))("ng-pending",v._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[ve([{provide:Jt,useExisting:r},{provide:bu,useExisting:r}])],ngContentSelectors:l,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(q,v){if(q&1&&(we(s),kt(0,g,1,1,"ng-template",null,0,id),f(2,"div",6,1),X("click",function(Le){return v._control.onContainerClick(Le)}),G(4,x,1,0,"div",7),f(5,"div",8),G(6,U,2,2,"div",9),G(7,me,3,0,"div",10),G(8,at,3,0,"div",11),f(9,"div",12),G(10,st,1,1,null,13),J(11),h(),G(12,Ct,3,0,"div",14),G(13,tt,3,0,"div",15),h(),G(14,Rt,1,0,"div",16),h(),f(15,"div",17),G(16,Ft,2,0,"div",18)(17,Ye,5,1,"div",19),h()),q&2){let te,Le=v._unwrapMaybeSignal(v._control.disabled);b(2),B("mdc-text-field--filled",!v._hasOutline())("mdc-text-field--outlined",v._hasOutline())("mdc-text-field--no-label",!v._hasFloatingLabel())("mdc-text-field--disabled",Le)("mdc-text-field--invalid",v._unwrapMaybeSignal(v._control.errorState)),b(2),W(!v._hasOutline()&&!Le?4:-1),b(2),W(v._hasOutline()?6:-1),b(),W(v._hasIconPrefix?7:-1),b(),W(v._hasTextPrefix?8:-1),b(2),W(!v._hasOutline()||v._forceDisplayInfixLabel()?10:-1),b(2),W(v._hasTextSuffix?12:-1),b(),W(v._hasIconSuffix?13:-1),b(),W(v._hasOutline()?-1:14),b(),B("mat-mdc-form-field-subscript-dynamic-size",v.subscriptSizing==="dynamic");let Ku=v._getSubscriptMessageType();b(),W((te=Ku)==="error"?16:te==="hint"?17:-1)}},dependencies:[cu,pu,ts,mu,qs],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return r})();var Pr=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[ue]})}return r})();var yu=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[ue]})}return r})();var Dn=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[Pr,yu,Tt,ue]})}return r})();var Js=class{source;option;constructor(n,e){this.source=n,this.option=e}},vu=new _("mat-autocomplete-default-options",{providedIn:"root",factory:()=>({autoActiveFirstOption:!1,autoSelectActiveOption:!1,hideSingleSelectionIndicator:!1,requireSelection:!1,hasBackdrop:!1})}),_u=(()=>{class r{_changeDetectorRef=d(De);_elementRef=d($);_defaults=d(vu);_animationsDisabled=Me();_activeOptionChanges=_e.EMPTY;_keyManager;showPanel=!1;get isOpen(){return this._isOpen&&this.showPanel}_isOpen=!1;_latestOpeningTrigger;_setColor(e){this._color=e,this._changeDetectorRef.markForCheck()}_color;template;panel;options;optionGroups;ariaLabel;ariaLabelledby;displayWith=null;autoActiveFirstOption;autoSelectActiveOption;requireSelection;panelWidth;disableRipple=!1;optionSelected=new Q;opened=new Q;closed=new Q;optionActivated=new Q;set classList(e){this._classList=e,this._elementRef.nativeElement.className=""}_classList;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator;_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}id=d(Ee).getId("mat-autocomplete-");inertGroups;constructor(){let e=d(de);this.inertGroups=e?.SAFARI||!1,this.autoActiveFirstOption=!!this._defaults.autoActiveFirstOption,this.autoSelectActiveOption=!!this._defaults.autoSelectActiveOption,this.requireSelection=!!this._defaults.requireSelection,this._hideSingleSelectionIndicator=this._defaults.hideSingleSelectionIndicator??!1}ngAfterContentInit(){this._keyManager=new Xt(this.options).withWrap().skipPredicate(this._skipPredicate),this._activeOptionChanges=this._keyManager.change.subscribe(e=>{this.isOpen&&this.optionActivated.emit({source:this,option:this.options.toArray()[e]||null})}),this._setVisibility()}ngOnDestroy(){this._keyManager?.destroy(),this._activeOptionChanges.unsubscribe()}_setScrollTop(e){this.panel&&(this.panel.nativeElement.scrollTop=e)}_getScrollTop(){return this.panel?this.panel.nativeElement.scrollTop:0}_setVisibility(){this.showPanel=!!this.options?.length,this._changeDetectorRef.markForCheck()}_emitSelectEvent(e){let t=new Js(this,e);this.optionSelected.emit(t)}_getPanelAriaLabelledby(e){if(this.ariaLabel)return null;let t=e?e+" ":"";return this.ariaLabelledby?t+this.ariaLabelledby:e}_skipPredicate(){return!1}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){let e=["panel"],t=["*"];function i(o,a){if(o&1&&(I(0,"div",1,0),J(2),T()),o&2){let s=a.id,l=R();Nt(l._classList),B("mat-mdc-autocomplete-visible",l.showPanel)("mat-mdc-autocomplete-hidden",!l.showPanel)("mat-autocomplete-panel-animations-enabled",!l._animationsDisabled)("mat-primary",l._color==="primary")("mat-accent",l._color==="accent")("mat-warn",l._color==="warn"),et("id",l.id),ae("aria-label",l.ariaLabel||null)("aria-labelledby",l._getPanelAriaLabelledby(s))}}return z({type:r,selectors:[["mat-autocomplete"]],contentQueries:function(a,s,l){if(a&1&&ln(l,Tt,5)(l,ci,5),a&2){let c;K(c=Z())&&(s.options=c),K(c=Z())&&(s.optionGroups=c)}},viewQuery:function(a,s){if(a&1&&Fe(dt,7)(e,5),a&2){let l;K(l=Z())&&(s.template=l.first),K(l=Z())&&(s.panel=l.first)}},hostAttrs:[1,"mat-mdc-autocomplete"],inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],displayWith:"displayWith",autoActiveFirstOption:[2,"autoActiveFirstOption","autoActiveFirstOption",j],autoSelectActiveOption:[2,"autoSelectActiveOption","autoSelectActiveOption",j],requireSelection:[2,"requireSelection","requireSelection",j],panelWidth:"panelWidth",disableRipple:[2,"disableRipple","disableRipple",j],classList:[0,"class","classList"],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",j]},outputs:{optionSelected:"optionSelected",opened:"opened",closed:"closed",optionActivated:"optionActivated"},exportAs:["matAutocomplete"],features:[ve([{provide:di,useExisting:r}])],ngContentSelectors:t,decls:1,vars:0,consts:[["panel",""],["role","listbox",1,"mat-mdc-autocomplete-panel","mdc-menu-surface","mdc-menu-surface--open",3,"id"]],template:function(a,s){a&1&&(we(),ql(0,i,3,17,"ng-template"))},styles:[`div.mat-mdc-autocomplete-panel {
  width: 100%;
  max-height: 256px;
  visibility: hidden;
  transform-origin: center top;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  position: relative;
  border-radius: var(--%NS%mat-autocomplete-container-shape, var(--%NS%mat-sys-corner-extra-small));
  box-shadow: var(--%NS%mat-autocomplete-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  background-color: var(--%NS%mat-autocomplete-background-color, var(--%NS%mat-sys-surface-container));
}
@media (forced-colors: active) {
  div.mat-mdc-autocomplete-panel {
    outline: solid 1px;
  }
}
.cdk-overlay-pane:not(.mat-mdc-autocomplete-panel-above) div.mat-mdc-autocomplete-panel {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
.mat-mdc-autocomplete-panel-above div.mat-mdc-autocomplete-panel {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  transform-origin: center bottom;
}
div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-visible {
  visibility: visible;
}

div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-hidden,
.cdk-overlay-pane:has(> .mat-mdc-autocomplete-hidden) {
  visibility: hidden;
  pointer-events: none;
}

@keyframes _mat-autocomplete-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.mat-autocomplete-panel-animations-enabled {
  animation: _mat-autocomplete-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}

mat-autocomplete {
  display: none;
}
`],encapsulation:2})})()}return r})();var pf={provide:Zn,useExisting:Qe(()=>el),multi:!0};var ff=new _("mat-autocomplete-scroll-strategy",{providedIn:"root",factory:()=>{let r=d(Y);return()=>Yt(r)}}),el=(()=>{class r{_environmentInjector=d(it);_element=d($);_injector=d(Y);_viewContainerRef=d(ct);_zone=d(N);_changeDetectorRef=d(De);_dir=d(ot,{optional:!0});_formField=d(Jt,{optional:!0,host:!0});_viewportRuler=d(yt);_scrollStrategy=d(ff);_renderer=d(ge);_animationsDisabled=Me();_defaults=d(vu,{optional:!0});_overlayRef=null;_portal;_componentDestroyed=!1;_initialized=new S;_keydownSubscription;_outsideClickSubscription;_cleanupWindowBlur;_previousValue=null;_valueOnAttach=null;_valueOnLastKeydown=null;_positionStrategy;_manuallyFloatingLabel=!1;_closingActionsSubscription;_viewportSubscription=_e.EMPTY;_breakpointObserver=d(ii);_handsetLandscapeSubscription=_e.EMPTY;_canOpenOnNextFocus=!0;_valueBeforeAutoSelection;_pendingAutoselectedOption=null;_closeKeyEventStream=new S;_overlayPanelClass=bt(this._defaults?.overlayPanelClass||[]);_windowBlurHandler=()=>{this._canOpenOnNextFocus=this.panelOpen||!this._hasFocus()};_onChange=()=>{};_onTouched=()=>{};autocomplete;position="auto";connectedTo;autocompleteAttribute="off";autocompleteDisabled=!1;_aboveClass="mat-mdc-autocomplete-panel-above";ngAfterViewInit(){this._initialized.next(),this._initialized.complete(),this._cleanupWindowBlur=this._renderer.listen("window","blur",this._windowBlurHandler)}ngOnChanges(e){e.position&&this._positionStrategy&&(this._setStrategyPositions(this._positionStrategy),this.panelOpen&&this._overlayRef.updatePosition())}ngOnDestroy(){this._cleanupWindowBlur?.(),this._handsetLandscapeSubscription.unsubscribe(),this._viewportSubscription.unsubscribe(),this._componentDestroyed=!0,this._destroyPanel(),this._closeKeyEventStream.complete()}get panelOpen(){return this._overlayAttached&&this.autocomplete.showPanel}_overlayAttached=!1;openPanel(){this._openPanelInternal()}closePanel(){this._resetLabel(),this._overlayAttached&&(this.panelOpen&&this._zone.run(()=>{this.autocomplete.closed.emit()}),this.autocomplete._latestOpeningTrigger===this&&(this.autocomplete._isOpen=!1,this.autocomplete._latestOpeningTrigger=null),this._overlayAttached=!1,this._pendingAutoselectedOption=null,this._overlayRef&&this._overlayRef.hasAttached()&&(this._overlayRef.detach(),this._closingActionsSubscription.unsubscribe()),this._updatePanelState(),this._componentDestroyed||this._changeDetectorRef.detectChanges())}updatePosition(){this._overlayAttached&&this._overlayRef.updatePosition()}get panelClosingActions(){return nt(this.optionSelections,this.autocomplete._keyManager.tabOut.pipe(Se(()=>this._overlayAttached)),this._closeKeyEventStream,this._getOutsideClickStream(),this._overlayRef?this._overlayRef.detachments().pipe(Se(()=>this._overlayAttached)):Ie()).pipe(re(e=>e instanceof li?e:null))}optionSelections=Ei(()=>{let e=this.autocomplete?this.autocomplete.options:null;return e?e.changes.pipe($e(e),lt(()=>nt(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(lt(()=>this.optionSelections))});get activeOption(){return this.autocomplete&&this.autocomplete._keyManager?this.autocomplete._keyManager.activeItem:null}_getOutsideClickStream(){return new qe(e=>{let t=o=>{let a=Ce(o),s=this._formField?this._formField.getConnectedOverlayOrigin().nativeElement:null,l=this.connectedTo?this.connectedTo.elementRef.nativeElement:null;this._overlayAttached&&a!==this._element.nativeElement&&!this._hasFocus()&&(!s||!s.contains(a))&&(!l||!l.contains(a))&&this._overlayRef&&!this._overlayRef.overlayElement.contains(a)&&e.next(o)},i=[this._renderer.listen("document","click",t),this._renderer.listen("document","auxclick",t),this._renderer.listen("document","touchend",t)];return()=>{i.forEach(o=>o())}})}writeValue(e){Promise.resolve(null).then(()=>this._assignOptionValue(e))}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this._element.nativeElement.disabled=e}_handleKeydown(e){let t=e,i=t.keyCode,o=ze(t);if(i===27&&!o&&t.preventDefault(),this._valueOnLastKeydown=this._element.nativeElement.value,this.activeOption&&i===13&&this.panelOpen&&!o)this.activeOption._selectViaInteraction(),this._resetActiveItem(),t.preventDefault();else if(this.autocomplete){let a=this.autocomplete._keyManager.activeItem,s=i===38||i===40;i===9||s&&!o&&this.panelOpen?this.autocomplete._keyManager.onKeydown(t):s&&this._canOpen()&&this._openPanelInternal(this._valueOnLastKeydown),(s||this.autocomplete._keyManager.activeItem!==a)&&(this._scrollToOption(this.autocomplete._keyManager.activeItemIndex||0),this.autocomplete.autoSelectActiveOption&&this.activeOption&&(this._pendingAutoselectedOption||(this._valueBeforeAutoSelection=this._valueOnLastKeydown),this._pendingAutoselectedOption=this.activeOption,this._assignOptionValue(this.activeOption.value)))}}_handleInput(e){let t=e.target,i=t.value;if(t.type==="number"&&(i=i==""?null:parseFloat(i)),this._previousValue!==i){if(this._previousValue=i,this._pendingAutoselectedOption=null,(!this.autocomplete||!this.autocomplete.requireSelection)&&this._onChange(i),!i)this._clearPreviousSelectedOption(null,!1);else if(this.panelOpen&&!this.autocomplete.requireSelection){let o=this.autocomplete.options?.find(a=>a.selected);if(o){let a=this._getDisplayValue(o.value);i!==a&&o.deselect(!1)}}if(this._canOpen()&&this._hasFocus()){let o=this._valueOnLastKeydown??this._element.nativeElement.value;this._valueOnLastKeydown=null,this._openPanelInternal(o)}}}_handleFocus(){this._canOpenOnNextFocus?this._canOpen()&&(this._previousValue=this._element.nativeElement.value,this._attachOverlay(this._previousValue),this._floatLabel(!0)):this._canOpenOnNextFocus=!0}_handleClick(){this._canOpen()&&!this.panelOpen&&this._openPanelInternal()}_hasFocus(){return Os()===this._element.nativeElement}_floatLabel(e=!1){this._formField&&this._formField.floatLabel==="auto"&&(e?this._formField._animateAndLockLabel():this._formField.floatLabel="always",this._manuallyFloatingLabel=!0)}_resetLabel(){this._manuallyFloatingLabel&&(this._formField&&(this._formField.floatLabel="auto"),this._manuallyFloatingLabel=!1)}_subscribeToClosingActions(){let e=new qe(i=>{Je(()=>{i.next()},{injector:this._environmentInjector})}),t=this.autocomplete.options?.changes.pipe(Et(()=>this._positionStrategy.reapplyLastPosition()),Dl(0))??Ie();return nt(e,t).pipe(lt(()=>this._zone.run(()=>{let i=this.panelOpen;return this._resetActiveItem(),this._updatePanelState(),this._changeDetectorRef.detectChanges(),this.panelOpen&&this._overlayRef.updatePosition(),i!==this.panelOpen&&(this.panelOpen?this._emitOpened():this.autocomplete.closed.emit()),this.panelClosingActions})),Dt(1)).subscribe(i=>this._setValueAndClose(i))}_emitOpened(){this.autocomplete.opened.emit()}_destroyPanel(){this._overlayRef&&(this.closePanel(),this._overlayRef.dispose(),this._overlayRef=null)}_getDisplayValue(e){let t=this.autocomplete;return t&&t.displayWith?t.displayWith(e):e}_assignOptionValue(e){let t=this._getDisplayValue(e);e==null&&this._clearPreviousSelectedOption(null,!1),this._updateNativeInputValue(t??"")}_updateNativeInputValue(e){let t=this._formField?._control;t?Fl(t.value)?t.value.set(e):t.value=e:this._element.nativeElement.value=e,this._previousValue=e}_setValueAndClose(e){let t=this.autocomplete,i=e?e.source:this._pendingAutoselectedOption;i?(this._clearPreviousSelectedOption(i),this._assignOptionValue(i.value),this._onChange(i.value),t._emitSelectEvent(i),this._element.nativeElement.focus()):t.requireSelection&&this._element.nativeElement.value!==this._valueOnAttach&&(this._clearPreviousSelectedOption(null),this._assignOptionValue(null),this._onChange(null)),this.closePanel()}_clearPreviousSelectedOption(e,t){this.autocomplete?.options?.forEach(i=>{i!==e&&i.selected&&i.deselect(t)})}_openPanelInternal(e=this._element.nativeElement.value){this._attachOverlay(e),this._floatLabel()}_attachOverlay(e){if(!this.autocomplete)return;let t=this._overlayRef;t?(this._positionStrategy.setOrigin(this._getConnectedElement()),t.updateSize({width:this._getPanelWidth()})):(this._portal=new vt(this.autocomplete.template,this._viewContainerRef,{id:this._formField?.getLabelId()}),t=qt(this._injector,this._getOverlayConfig()),this._overlayRef=t,this._viewportSubscription=this._viewportRuler.change().subscribe(()=>{this.panelOpen&&t&&t.updateSize({width:this._getPanelWidth()})}),this._handsetLandscapeSubscription=this._breakpointObserver.observe(br.HandsetLandscape).subscribe(o=>{o.matches?this._positionStrategy.withFlexibleDimensions(!0).withGrowAfterOpen(!0).withViewportMargin(8):this._positionStrategy.withFlexibleDimensions(!1).withGrowAfterOpen(!1).withViewportMargin(0)})),t&&!t.hasAttached()&&(t.attach(this._portal),this._valueOnAttach=e,this._valueOnLastKeydown=null,this._closingActionsSubscription=this._subscribeToClosingActions());let i=this.panelOpen;this.autocomplete._isOpen=this._overlayAttached=!0,this.autocomplete._latestOpeningTrigger=this,this.autocomplete._setColor(this._formField?.color),this._updatePanelState(),this.panelOpen&&i!==this.panelOpen&&this._emitOpened()}_handlePanelKeydown=e=>{(e.keyCode===27&&!ze(e)||e.keyCode===38&&ze(e,"altKey"))&&(this._pendingAutoselectedOption&&(this._updateNativeInputValue(this._valueBeforeAutoSelection??""),this._pendingAutoselectedOption=null),this._closeKeyEventStream.next(),this._resetActiveItem(),e.stopPropagation(),e.preventDefault())};_updatePanelState(){if(this.autocomplete._setVisibility(),this.panelOpen){let e=this._overlayRef;this._keydownSubscription||(this._keydownSubscription=e.keydownEvents().subscribe(this._handlePanelKeydown)),this._outsideClickSubscription||(this._outsideClickSubscription=e.outsidePointerEvents().subscribe())}else this._keydownSubscription?.unsubscribe(),this._outsideClickSubscription?.unsubscribe(),this._keydownSubscription=this._outsideClickSubscription=void 0}_getOverlayConfig(){return new _t({positionStrategy:this._getOverlayPosition(),scrollStrategy:this._scrollStrategy(),width:this._getPanelWidth(),direction:this._dir??void 0,hasBackdrop:this._defaults?.hasBackdrop,backdropClass:this._defaults?.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:this._overlayPanelClass,disableAnimations:this._animationsDisabled})}_getOverlayPosition(){let e=fi(this._injector,this._getConnectedElement()).withFlexibleDimensions(!1).withPush(!1).withPopoverLocation("inline");return this._setStrategyPositions(e),this._positionStrategy=e,e}_setStrategyPositions(e){let t=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],i=this._aboveClass,o=[{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:i},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:i}],a;this.position==="above"?a=o:this.position==="below"?a=t:a=[...t,...o],e.withPositions(a)}_getConnectedElement(){return this.connectedTo?this.connectedTo.elementRef:this._formField?this._formField.getConnectedOverlayOrigin():this._element}_getPanelWidth(){return this.autocomplete.panelWidth||this._getHostWidth()}_getHostWidth(){return this._getConnectedElement().nativeElement.getBoundingClientRect().width}_resetActiveItem(){let e=this.autocomplete;if(e.autoActiveFirstOption){let t=-1;for(let i=0;i<e.options.length;i++)if(!e.options.get(i).disabled){t=i;break}e._keyManager.setActiveItem(t)}else e._keyManager.setActiveItem(-1)}_canOpen(){let e=this._element.nativeElement;return!e.readOnly&&!e.disabled&&!this.autocompleteDisabled}_scrollToOption(e){let t=this.autocomplete,i=_r(e,t.options,t.optionGroups);if(e===0&&i===1)t._setScrollTop(0);else if(t.panel){let o=t.options.toArray()[e];if(o){let a=o._getHostElement(),s=xr(a.offsetTop,a.offsetHeight,t._getScrollTop(),t.panel.nativeElement.offsetHeight);t._setScrollTop(s)}}}static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["input","matAutocomplete",""],["textarea","matAutocomplete",""]],hostAttrs:[1,"mat-mdc-autocomplete-trigger"],hostVars:7,hostBindings:function(t,i){t&1&&X("focusin",function(){return i._handleFocus()})("blur",function(){return i._onTouched()})("input",function(a){return i._handleInput(a)})("keydown",function(a){return i._handleKeydown(a)})("click",function(){return i._handleClick()}),t&2&&ae("autocomplete",i.autocompleteAttribute)("role",i.autocompleteDisabled?null:"combobox")("aria-autocomplete",i.autocompleteDisabled?null:"list")("aria-activedescendant",i.panelOpen&&i.activeOption?i.activeOption.id:null)("aria-expanded",i.autocompleteDisabled?null:i.panelOpen.toString())("aria-controls",i.autocompleteDisabled||!i.panelOpen?null:i.autocomplete?.id)("aria-haspopup",i.autocompleteDisabled?null:"listbox")},inputs:{autocomplete:[0,"matAutocomplete","autocomplete"],position:[0,"matAutocompletePosition","position"],connectedTo:[0,"matAutocompleteConnectedTo","connectedTo"],autocompleteAttribute:[0,"autocomplete","autocompleteAttribute"],autocompleteDisabled:[2,"matAutocompleteDisabled","autocompleteDisabled",j]},exportAs:["matAutocompleteTrigger"],features:[ve([pf]),Ne]})}return r})(),xu=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[Qt,Dn,xn,Dn,ue]})}return r})();var gf={capture:!0},bf=["focus","mousedown","mouseenter","touchstart"],tl="mat-ripple-loader-uninitialized",nl="mat-ripple-loader-class-name",Cu="mat-ripple-loader-centered",Lr="mat-ripple-loader-disabled",Su=(()=>{class r{_document=d(A);_animationsDisabled=Me();_globalRippleOptions=d(js,{optional:!0});_platform=d(de);_ngZone=d(N);_injector=d(Y);_eventCleanups;_hosts=new Map;constructor(){let e=d(Ae).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>bf.map(t=>e.listen(this._document,t,this._onInteraction,gf)))}ngOnDestroy(){let e=this._hosts.keys();for(let t of e)this.destroyRipple(t);this._eventCleanups.forEach(t=>t())}configureRipple(e,t){e.setAttribute(tl,this._globalRippleOptions?.namespace??""),(t.className||!e.hasAttribute(nl))&&e.setAttribute(nl,t.className||""),t.centered&&e.setAttribute(Cu,""),t.disabled&&e.setAttribute(Lr,"")}setDisabled(e,t){let i=this._hosts.get(e);if(i){let o=t||this._isGloballyDisabled();i.target.rippleDisabled=o,!o&&!i.hasSetUpEvents&&(i.hasSetUpEvents=!0,i.renderer.setupTriggerEvents(e))}else t?e.setAttribute(Lr,""):e.removeAttribute(Lr)}_onInteraction=e=>{let t=Ce(e);if(t instanceof HTMLElement){let i=t.closest(`[${tl}="${this._globalRippleOptions?.namespace??""}"]`);i&&this._createRipple(i)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let t=this._document.createElement("span");t.classList.add("mat-ripple",e.getAttribute(nl)),e.append(t);let i=this._globalRippleOptions,o=this._animationsDisabled?0:i?.animation?.enterDuration??ai.enterDuration,a=this._animationsDisabled?0:i?.animation?.exitDuration??ai.exitDuration,s={rippleDisabled:this._isGloballyDisabled()||e.hasAttribute(Lr),rippleConfig:{centered:e.hasAttribute(Cu),terminateOnPointerUp:i?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},l=new si(s,this._ngZone,t,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:l,hasSetUpEvents:c}),e.removeAttribute(tl)}_isGloballyDisabled(){return this._animationsDisabled||!!this._globalRippleOptions?.disabled}destroyRipple(e){let t=this._hosts.get(e);t&&(t.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var yf=new _("MAT_BUTTON_CONFIG");function wu(r){return r==null?void 0:Rn(r)}var il=(()=>{class r{_elementRef=d($);_ngZone=d(N);_animationsDisabled=Me();_config=d(yf,{optional:!0});_focusMonitor=d(Fs);_cleanupClick;_renderer=d(ge);_rippleLoader=d(Su);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=Te(!1,{transform:j});constructor(){d(Ke).load(yr);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",t){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,t):this._elementRef.nativeElement.focus(t)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(t,i){t&2&&(ae("disabled",i._getDisabledAttribute())("aria-disabled",i._getAriaDisabled())("tabindex",i._getTabIndex()),Nt(i.color?"mat-"+i.color:""),B("mat-mdc-button-progress-indicator-shown",i.showProgress())("mat-mdc-button-disabled",i.disabled)("mat-mdc-button-disabled-interactive",i.disabledInteractive)("mat-unthemed",!i.color)("_mat-animation-noopable",i._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",j],disabled:[2,"disabled","disabled",j],ariaDisabled:[2,"aria-disabled","ariaDisabled",j],disabledInteractive:[2,"disabledInteractive","disabledInteractive",j],tabIndex:[2,"tabIndex","tabIndex",wu],_tabindex:[2,"tabindex","_tabindex",wu],showProgress:[1,"showProgress"]}})}return r})(),rl=(()=>{class r extends il{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){let e=["*",[["","progressIndicator",""]]],t=["*","[progressIndicator]"];function i(o,a){o&1&&(I(0,"div",1),J(1,1),T())}return z({type:r,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[xe],ngContentSelectors:t,decls:5,vars:1,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(we(e),Be(0,"span",0),J(1),G(2,i,2,0,"div",1),Be(3,"span",2)(4,"span",3)),a&2&&(b(2),W(s.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--%NS%mat-icon-button-state-layer-size, 40px);
  height: var(--%NS%mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--%NS%mat-icon-button-state-layer-size, 40px) - var(--%NS%mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--%NS%mat-icon-button-icon-size, 24px);
  color: var(--%NS%mat-icon-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--%NS%mat-icon-button-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface-variant) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-icon-button-touch-target-size, 48px);
  display: var(--%NS%mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--%NS%mat-icon-button-icon-size, 24px);
  height: var(--%NS%mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return r})();var Du=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Vr=(()=>{class r extends il{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=vf(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let t=this._elementRef.nativeElement.classList,i=this._appearance?Du.get(this._appearance):null,o=Du.get(e);i&&t.remove(...i),t.add(...o),this._appearance=e}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){let e=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],t=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function i(o,a){o&1&&(I(0,"div",2),J(1,3),T())}return z({type:r,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[xe],ngContentSelectors:t,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(we(e),Be(0,"span",0),J(1),I(2,"span",1),J(3,1),T(),J(4,2),G(5,i,2,0,"div",2),Be(6,"span",3)(7,"span",4)),a&2&&(B("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),b(5),W(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return r})();function vf(r){return r.hasAttribute("mat-raised-button")?"elevated":r.hasAttribute("mat-stroked-button")?"outlined":r.hasAttribute("mat-flat-button")?"filled":r.hasAttribute("mat-button")?"text":null}var Br=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[Pr,ue]})}return r})();var en=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[Sc,Fr,ue]})}return r})();function Eu(r){return Error(`Unable to find icon with the name "${r}"`)}function Cf(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function Mu(r){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${r}".`)}function Iu(r){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${r}".`)}var xt=class{url;svgText;options;svgElement=null;constructor(n,e,t){this.url=n,this.svgText=e,this.options=t}},Nu=(()=>{class r{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass;constructor(e,t,i,o){this._httpClient=e,this._sanitizer=t,this._errorHandler=o,this._document=i}addSvgIcon(e,t,i){return this.addSvgIconInNamespace("",e,t,i)}addSvgIconLiteral(e,t,i){return this.addSvgIconLiteralInNamespace("",e,t,i)}addSvgIconInNamespace(e,t,i,o){return this._addSvgIconConfig(e,t,new xt(i,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,i,o){let a=this._sanitizer.sanitize(Ve.HTML,i);if(!a)throw Iu(i);let s=Gt(a);return this._addSvgIconConfig(e,t,new xt("",s,o))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace("",e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace("",e,t)}addSvgIconSetInNamespace(e,t,i){return this._addSvgIconSetConfig(e,new xt(t,null,i))}addSvgIconSetLiteralInNamespace(e,t,i){let o=this._sanitizer.sanitize(Ve.HTML,t);if(!o)throw Iu(t);let a=Gt(o);return this._addSvgIconSetConfig(e,new xt("",a,i))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=wf(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(Ve.RESOURCE_URL,e);if(!t)throw Mu(e);let i=this._cachedIconsByUrl.get(t);return i?Ie(zr(i)):this._loadSvgIconFromConfig(new xt(e,null)).pipe(Et(o=>this._cachedIconsByUrl.set(t,o)),re(o=>zr(o)))}getNamedSvgIcon(e,t=""){let i=ku(t,e),o=this._svgIconConfigs.get(i);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(t,e),o)return this._svgIconConfigs.set(i,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(t);return a?this._getSvgFromIconSetConfigs(e,a):xl(Eu(i))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Ie(zr(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(re(t=>zr(t)))}_getSvgFromIconSetConfigs(e,t){let i=this._extractIconWithNameFromAnySet(e,t);if(i)return Ie(i);let o=t.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(Sl(s=>{let c=`Loading icon set URL: ${this._sanitizer.sanitize(Ve.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(c)),Ie(null)})));return Mi(o).pipe(re(()=>{let a=this._extractIconWithNameFromAnySet(e,t);if(!a)throw Eu(e);return a}))}_extractIconWithNameFromAnySet(e,t){for(let i=t.length-1;i>=0;i--){let o=t[i];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,e,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(Et(t=>e.svgText=t),re(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Ie(null):this._fetchIcon(e).pipe(Et(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,i){let o=e.querySelector(`[id="${t}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,i);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),i);let s=this._svgElementFromString(Gt("<svg></svg>"));return s.appendChild(a),this._setSvgAttributes(s,i)}_svgElementFromString(e){let t=this._document.createElement("DIV");t.innerHTML=e;let i=t.querySelector("svg");if(!i)throw Error("<svg> tag not found");return i}_toSvgElement(e){let t=this._svgElementFromString(Gt("<svg></svg>")),i=e.attributes;for(let o=0;o<i.length;o++){let{name:a,value:s}=i[o],l=a.toLowerCase();l!=="id"&&!l.startsWith("on")&&t.setAttribute(a,s)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[o].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),t&&t.viewBox&&e.setAttribute("viewBox",t.viewBox),e}_fetchIcon(e){let{url:t,options:i}=e,o=i?.withCredentials??!1;if(!this._httpClient)throw Cf();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let a=this._sanitizer.sanitize(Ve.RESOURCE_URL,t);if(!a)throw Mu(t);let s=this._inProgressUrlFetches.get(a);if(s)return s;let l=this._httpClient.get(a,{responseType:"text",withCredentials:o}).pipe(re(c=>Gt(c)),ki(()=>this._inProgressUrlFetches.delete(a)),El());return this._inProgressUrlFetches.set(a,l),l}_addSvgIconConfig(e,t,i){return this._svgIconConfigs.set(ku(e,t),i),this}_addSvgIconSetConfig(e,t){let i=this._iconSetConfigs.get(e);return i?i.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let i=0;i<this._resolvers.length;i++){let o=this._resolvers[i](t,e);if(o)return Sf(o)?new xt(o.url,null,o.options):new xt(o,null)}}static \u0275fac=function(t){return new(t||r)(H(bs,8),H(Hn),H(A,8),H(Lt))};static \u0275prov=oe({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();function zr(r){return r.cloneNode(!0)}function ku(r,n){return r+":"+n}function Sf(r){return!!(r.url&&r.options)}function wf(r){let n=null,e=!1;return r.fonts&&typeof r.fonts.forEach=="function"&&r.fonts.forEach(t=>{let i=t.family.replace(/['"]/g,"").trim().toLowerCase();(i==="material icons"||i.startsWith("material icons "))&&(e=!0),i.startsWith("material symbols rounded")?n="rounded":i.startsWith("material symbols sharp")?n="sharp":i.startsWith("material symbols")&&(n="outlined")}),[n&&!e?`material-symbols-${n}`:"material-icons","mat-ligature-font"]}var Df=new _("MAT_ICON_DEFAULT_OPTIONS"),Ef=new _("mat-icon-location",{providedIn:"root",factory:()=>{let r=d(A),n=r?r.location:null;return{getPathname:()=>n?n.pathname+n.search:""}}}),Au=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],Mf=Au.map(r=>`[${r}]`).join(", "),If=/^url\(['"]?#(.*?)['"]?\)$/,Ou=(()=>{class r{_elementRef=d($);_iconRegistry=d(Nu);_location=d(Ef);_errorHandler=d(Lt);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=_e.EMPTY;constructor(){let e=d(new Pi("aria-hidden"),{optional:!0}),t=d(Df,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let t=e.split(":");switch(t.length){case 1:return["",t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let i=e.childNodes[t];(i.nodeType!==1||i.nodeName.toLowerCase()==="svg")&&i.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(i=>i.length>0);this._previousFontSetClass.forEach(i=>e.classList.remove(i)),t.forEach(i=>e.classList.add(i)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences,i=e.startsWith("//")?`/.${e}`:e;t&&t.forEach((o,a)=>{o.forEach(s=>{a.setAttribute(s.name,`url('${i}#${s.value}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll(Mf),i=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<t.length;o++)Au.forEach(a=>{let s=t[o],l=s.getAttribute(a),c=l?l.match(If):null;if(c){let u=i.get(s);u||(u=[],i.set(s,u)),u.push({name:a,value:c[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,i]=this._splitIconName(e);t&&(this._svgNamespace=t),i&&(this._svgName=i),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(i,t).pipe(Dt(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${t}:${i}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){return z({type:r,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(i,o){i&2&&(ae("data-mat-icon-type",o._usingFontIcon()?"font":"svg")("data-mat-icon-name",o._svgName||o.fontIcon)("data-mat-icon-namespace",o._svgNamespace||o.fontSet)("fontIcon",o._usingFontIcon()?o.fontIcon:null),Nt(o.color?"mat-"+o.color:""),B("mat-icon-inline",o.inline)("mat-icon-no-color",o.color!=="primary"&&o.color!=="accent"&&o.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",j],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:["*"],decls:1,vars:0,template:function(i,o){i&1&&(we(),J(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return r})(),Tu=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[ue]})}return r})();var Nf=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275cmp=z({type:r,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(t,i){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return r})(),Af={passive:!0},Ru=(()=>{class r{_platform=d(de);_ngZone=d(N);_renderer=d(Ae).createRenderer(null,null);_styleLoader=d(Ke);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return vl;this._styleLoader.load(Nf);let t=Ue(e),i=this._monitoredElements.get(t);if(i)return i.subject;let o=new S,a="cdk-text-field-autofilled",s=c=>{c.animationName==="cdk-text-field-autofill-start"&&!t.classList.contains(a)?(t.classList.add(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!0}))):c.animationName==="cdk-text-field-autofill-end"&&t.classList.contains(a)&&(t.classList.remove(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(t.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(t,"animationstart",s,Af)));return this._monitoredElements.set(t,{subject:o,unlisten:l}),o}stopMonitoring(e){let t=Ue(e),i=this._monitoredElements.get(t);i&&(i.unlisten(),i.subject.complete(),t.classList.remove("cdk-text-field-autofill-monitored"),t.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(t))}ngOnDestroy(){this._monitoredElements.forEach((e,t)=>this.stopMonitoring(t))}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var Fu=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({})}return r})();var Pu=new _("MAT_INPUT_VALUE_ACCESSOR");var jr=(()=>{class r{isErrorState(e,t){return!!(e&&e.invalid&&(e.touched||t&&t.submitted))}isSignalErrorState(e){if(!e)return!1;let t=e().invalid(),i=e().touched();return t&&i}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var En=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(n,e,t,i,o){this._defaultMatcher=n,this._parentFormGroup=t,this._parentForm=i,this._stateChanges=o,e?Ge(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let n=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==n&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(n){if(this.formField&&n?.isSignalErrorState)return n.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,t=this.ngControl?this.ngControl.control:null;return n?.isErrorState(t,e)??!1}};var Of=["button","checkbox","file","hidden","image","radio","range","reset","submit"],Tf=new _("MAT_INPUT_CONFIG"),Lu=(()=>{class r{_elementRef=d($);_platform=d(de);ngControl=d(Xe,{optional:!0,self:!0});_autofillMonitor=d(Ru);_ngZone=d(N);_formField=d(Jt,{optional:!0});_renderer=d(ge);_uid=d(Ee).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=d(Tf,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new S;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=vn(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(Ht.required)??!1}set required(e){this._required=vn(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&Vs().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=vn(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>Vs().has(e));constructor(){let e=d(qn,{optional:!0}),t=d(Qn,{optional:!0}),i=d(jr),o=d(Pu,{optional:!0,self:!0}),a=d(Tr,{optional:!0,self:!0}),s=this._elementRef.nativeElement,l=s.nodeName.toLowerCase();o?Ge(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new En(i,a||this.ngControl,t,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=l==="select",this._isTextarea=l==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&rt(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let t=this._elementRef.nativeElement;t.type==="number"?(t.type="text",t.setSelectionRange(0,0),t.type="number"):t.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let t=this._elementRef.nativeElement;this._previousPlaceholder=e,e?t.setAttribute("placeholder",e):t.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){Of.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,t=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&t&&t.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute("aria-describedby",e.join(" ")):t.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let t=e.target;!t.value&&t.selectionStart===0&&t.selectionEnd===0&&(t.setSelectionRange(1,1),t.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(t,i){t&1&&X("focus",function(){return i._focusChanged(!0)})("blur",function(){return i._focusChanged(!1)})("input",function(){return i._onInput()}),t&2&&(et("id",i.id)("disabled",i.disabled&&!i.disabledInteractive)("required",i.required),ae("name",i.name||null)("readonly",i._getReadonlyAttribute())("aria-disabled",i.disabled&&i.disabledInteractive?"true":null)("aria-invalid",i.empty&&i.required?null:i.errorState)("aria-required",i.required)("id",i.id),B("mat-input-server",i._isServer)("mat-mdc-form-field-textarea-control",i._isInFormField&&i._isTextarea)("mat-mdc-form-field-input-control",i._isInFormField)("mat-mdc-input-disabled-interactive",i.disabledInteractive)("mdc-text-field__input",i._isInFormField)("mat-mdc-native-select-inline",i._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",j]},exportAs:["matInput"],features:[ve([{provide:yi,useExisting:r}]),Ne]})}return r})(),Vu=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[en,en,Fu,ue]})}return r})();var vi=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new S;bulk={select:n=>this._select(n),deselect:n=>this._deselect(n),setSelection:n=>this._setSelection(n)};constructor(n=!1,e,t=!0,i){this._multiple=n,this._emitChanges=t,this.compareWith=i,e&&e.length&&(n?e.forEach(o=>this._markSelected(o)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...n){return this._select(n)}deselect(...n){return this._deselect(n)}setSelection(...n){return this._setSelection(n)}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let e=this._hasQueuedChanges();return n&&this._emitChangeEvent(),e}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_select(n){this._verifyValueAssignment(n),n.forEach(t=>this._markSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(n){this._verifyValueAssignment(n),n.forEach(t=>this._unmarkSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(n){this._verifyValueAssignment(n);let e=this.selected,t=new Set(n.map(o=>this._getConcreteValue(o)));n.forEach(o=>this._markSelected(o)),e.filter(o=>!t.has(this._getConcreteValue(o,t))).forEach(o=>this._unmarkSelected(o));let i=this._hasQueuedChanges();return this._emitChangeEvent(),i}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,e){if(this.compareWith){e=e??this._selection;for(let t of e)if(this.compareWith(n,t))return t;return n}else return n}};var Ff=new _("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let r=d(Y);return()=>Yt(r)}}),Pf=new _("MAT_SELECT_CONFIG"),Lf=new _("MatSelectTrigger"),ol=class{source;value;constructor(n,e){this.source=n,this.value=e}},Bu=(()=>{class r{_viewportRuler=d(yt);_changeDetectorRef=d(De);_elementRef=d($);_dir=d(ot,{optional:!0});_idGenerator=d(Ee);_renderer=d(ge);_parentFormField=d(Jt,{optional:!0});ngControl=d(Xe,{self:!0,optional:!0});_liveAnnouncer=d(ri);_defaultOptions=d(Pf,{optional:!0});_animationsDisabled=Me();_popoverLocation;_initialized=new S;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let i=this.panel.nativeElement,o=_r(e,this.options,this.optionGroups),a=t._getHostElement();e===0&&o===1?i.scrollTop=0:i.scrollTop=xr(a.offsetTop,a.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new ol(this,e)}_scrollStrategyFactory=d(Ff);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new S;_errorStateTracker;stateChanges=new S;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=ie(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(Ht.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Ei(()=>{let e=this.options;return e?e.changes.pipe($e(e),lt(()=>nt(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(lt(()=>this.optionSelectionChanges))});openedChange=new Q;_openedStream=this.openedChange.pipe(Se(e=>e),re(()=>{}));_closedStream=this.openedChange.pipe(Se(e=>!e),re(()=>{}));selectionChange=new Q;valueChange=new Q;constructor(){let e=d(jr),t=d(qn,{optional:!0}),i=d(Qn,{optional:!0}),o=d(new Pi("tabindex"),{optional:!0}),a=d(hi,{optional:!0}),s=d(Tr,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new En(e,s||this.ngControl,i,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=a?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new vi(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(ke(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(ke(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe($e(null),ke(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?i.setAttribute("aria-labelledby",e):i.removeAttribute("aria-labelledby")}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Dt(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(i),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,"animationend",o=>{o.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,i=t===40||t===38||t===37||t===39,o=t===13||t===32,a=this._keyManager;if(!a.isTyping()&&o&&!ze(e)||(this.multiple||e.altKey)&&i)e.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;a.onKeydown(e);let l=this.selected;l&&s!==l&&this._liveAnnouncer.announce(l.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,i=e.keyCode,o=i===40||i===38,a=t.isTyping();if(o&&e.altKey)e.preventDefault(),this.close();else if(!a&&(i===13||i===32)&&t.activeItem&&!ze(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!a&&this._multiple&&i===65&&e.ctrlKey){e.preventDefault();let s=this.options.some(l=>!l.disabled&&!l.selected);this.options.forEach(l=>{l.disabled||(s?l.select():l.deselect())})}else{let s=t.activeItemIndex;t.onKeydown(e),this._multiple&&o&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==s&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!ze(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)Array.isArray(e),e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,e)}catch(o){return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth==="auto"?(e instanceof wn?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new Xt(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=nt(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(ke(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),nt(...this.options.map(t=>t._stateChanges)).pipe(ke(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let i=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(i!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),i!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,i)=>this.sortComparator?this.sortComparator(t,i,e):e.indexOf(t)-e.indexOf(i)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(i=>i.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+" ":"";return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(e+=" "+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute("aria-describedby",e.join(" ")):t.removeAttribute("aria-describedby")}onContainerClick(e){let t=Ce(e);t&&(t.tagName==="MAT-OPTION"||t.classList.contains("cdk-overlay-backdrop")||t.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){let e=["trigger"],t=["panel"],i=[[["mat-select-trigger"]],"*"],o=["mat-select-trigger","*"];function a(g,x){if(g&1&&(f(0,"span",4),p(1),h()),g&2){let y=R();b(),se(y.placeholder)}}function s(g,x){g&1&&J(0)}function l(g,x){if(g&1&&(f(0,"span",11),p(1),h()),g&2){let y=R(2);b(),se(y.triggerValue)}}function c(g,x){if(g&1&&(f(0,"span",5),G(1,s,1,0)(2,l,2,1,"span",11),h()),g&2){let y=R();b(),W(y.customTrigger?1:2)}}function u(g,x){if(g&1){let y=je();f(0,"div",12,1),X("keydown",function(U){pe(y);let me=R();return fe(me._handleKeydown(U))}),J(2,1),h()}if(g&2){let y=R();Nt(y.panelClass),B("mat-select-panel-animations-enabled",!y._animationsDisabled)("mat-primary",y._parentFormField?.color==="primary")("mat-accent",y._parentFormField?.color==="accent")("mat-warn",y._parentFormField?.color==="warn")("mat-undefined",!y._parentFormField?.color),ae("id",y.id+"-panel")("aria-multiselectable",y.multiple)("aria-label",y.ariaLabel||null)("aria-labelledby",y._getPanelAriaLabelledby())}}return z({type:r,selectors:[["mat-select"]],contentQueries:function(x,y,C){if(x&1&&ln(C,Lf,5)(C,Tt,5)(C,ci,5),x&2){let U;K(U=Z())&&(y.customTrigger=U.first),K(U=Z())&&(y.options=U),K(U=Z())&&(y.optionGroups=U)}},viewQuery:function(x,y){if(x&1&&Fe(e,5)(t,5)(Or,5),x&2){let C;K(C=Z())&&(y.trigger=C.first),K(C=Z())&&(y.panel=C.first),K(C=Z())&&(y._overlayDir=C.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(x,y){x&1&&X("keydown",function(U){return y._handleKeydown(U)})("focus",function(){return y._onFocus()})("blur",function(){return y._onBlur()}),x&2&&(ae("id",y.id)("tabindex",y.disabled?-1:y.tabIndex)("aria-controls",y.panelOpen?y.id+"-panel":null)("aria-expanded",y.panelOpen)("aria-label",y.ariaLabel||null)("aria-required",y.required.toString())("aria-disabled",y.disabled.toString())("aria-invalid",y.errorState)("aria-activedescendant",y._getAriaActiveDescendant()),B("mat-mdc-select-disabled",y.disabled)("mat-mdc-select-invalid",y.errorState)("mat-mdc-select-required",y.required)("mat-mdc-select-empty",y.empty)("mat-mdc-select-multiple",y.multiple)("mat-select-open",y.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",j],disableRipple:[2,"disableRipple","disableRipple",j],tabIndex:[2,"tabIndex","tabIndex",g=>g==null?0:Rn(g)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",j],placeholder:"placeholder",required:[2,"required","required",j],multiple:[2,"multiple","multiple",j],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",j],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",Rn],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",j]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[ve([{provide:yi,useExisting:r},{provide:di,useExisting:r}]),Ne],ngContentSelectors:o,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(x,y){if(x&1&&(we(i),f(0,"div",2,0),X("click",function(){return y.open()}),f(3,"div",3),G(4,a,2,1,"span",4)(5,c,3,1,"span",5),h(),f(6,"div",6)(7,"div",7),Ai(),f(8,"svg",8),Re(9,"path",9),h()()()(),kt(10,u,3,16,"ng-template",10),X("detach",function(){return y.close()})("backdropClick",function(){return y.close()})("overlayKeydown",function(U){return y._handleOverlayKeydown(U)})),x&2){let C=ft(1);b(3),ae("id",y._valueId),b(),W(y.empty?4:5),b(6),ce("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",y._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",y._scrollStrategy)("cdkConnectedOverlayOrigin",y._preferredOverlayOrigin||C)("cdkConnectedOverlayPositions",y._positions)("cdkConnectedOverlayWidth",y._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",y._popoverLocation)}},dependencies:[wn,Or],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return r})();var zu=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({imports:[Qt,Dn,ue,xn,en,Dn]})}return r})();var Bf=Math.pow(2,31)-1,_i=class{_overlayRef;instance;containerInstance;_afterDismissed=new S;_afterOpened=new S;_onAction=new S;_durationTimeoutId;_dismissedByAction=!1;constructor(n,e){this._overlayRef=e,this.containerInstance=n,n._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(n){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(n,Bf))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}},ju=new _("MatSnackBarData"),Mn=class{politeness="polite";announcementMessage="";viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition="center";verticalPosition="bottom"},zf=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["","matSnackBarLabel",""]],hostAttrs:[1,"mat-mdc-snack-bar-label","mdc-snackbar__label"]})}return r})(),jf=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["","matSnackBarActions",""]],hostAttrs:[1,"mat-mdc-snack-bar-actions","mdc-snackbar__actions"]})}return r})(),Uf=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275dir=O({type:r,selectors:[["","matSnackBarAction",""]],hostAttrs:[1,"mat-mdc-snack-bar-action","mdc-snackbar__action"]})}return r})(),Uu=(()=>{class r{snackBarRef=d(_i);data=d(ju);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){function e(t,i){if(t&1){let o=je();f(0,"div",1)(1,"button",2),X("click",function(){pe(o);let s=R();return fe(s.action())}),p(2),h()()}if(t&2){let o=R();b(2),Oe(" ",o.data.action," ")}}return z({type:r,selectors:[["simple-snack-bar"]],hostAttrs:[1,"mat-mdc-simple-snack-bar"],exportAs:["matSnackBar"],decls:3,vars:2,consts:[["matSnackBarLabel",""],["matSnackBarActions",""],["matButton","","matSnackBarAction","",3,"click"]],template:function(i,o){i&1&&(f(0,"div",0),p(1),h(),G(2,e,3,1,"div",1)),i&2&&(b(),Oe(" ",o.data.message,`
`),b(),W(o.hasAction?2:-1))},dependencies:[Vr,zf,jf,Uf],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})})()}return r})(),al="_mat-snack-bar-enter",sl="_mat-snack-bar-exit",Hf=(()=>{class r extends Sn{_ngZone=d(N);_elementRef=d($);_changeDetectorRef=d(De);_platform=d(de);_animationsDisabled=Me();snackBarConfig=d(Mn);_document=d(A);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=d(Y);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new S;_onExit=new S;_onEnter=new S;_animationState="void";_live;_label;_role;_liveElementId=d(Ee).getId("mat-snack-bar-container-live-");constructor(){super();let e=this.snackBarConfig;e.politeness==="assertive"&&!e.announcementMessage?this._live="assertive":e.politeness==="off"?this._live="off":this._live="polite",this._platform.FIREFOX&&(this._live==="polite"&&(this._role="status"),this._live==="assertive"&&(this._role="alert"))}attachComponentPortal(e){this._assertNotAttached();let t=this._portalOutlet.attachComponentPortal(e);return this._afterPortalAttached(),t}attachTemplatePortal(e){this._assertNotAttached();let t=this._portalOutlet.attachTemplatePortal(e);return this._afterPortalAttached(),t}attachDomPortal=e=>{this._assertNotAttached();let t=this._portalOutlet.attachDomPortal(e);return this._afterPortalAttached(),t};onAnimationEnd(e){e===sl?this._completeExit():e===al&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState="visible",this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?Je(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(al)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-snack-bar-fallback-visible"),this.onAnimationEnd(al)},200)))}exit(){return this._destroyed?Ie(void 0):(this._ngZone.run(()=>{this._animationState="hidden",this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute("mat-exit",""),clearTimeout(this._announceTimeoutId),this._animationsDisabled?Je(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(sl)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(sl),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let e=this._elementRef.nativeElement,t=this.snackBarConfig.panelClass;t&&(Array.isArray(t)?t.forEach(a=>e.classList.add(a)):e.classList.add(t)),this._exposeToModals();let i=this._label.nativeElement,o="mdc-snackbar__label";i.classList.toggle(o,!i.querySelector(`.${o}`))}_exposeToModals(){let e=this._liveElementId,t=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let i=0;i<t.length;i++){let o=t[i],a=o.getAttribute("aria-owns");this._trackedModals.add(o),a?a.indexOf(e)===-1&&o.setAttribute("aria-owns",a+" "+e):o.setAttribute("aria-owns",e)}}_clearFromModals(){this._trackedModals.forEach(e=>{let t=e.getAttribute("aria-owns");if(t){let i=t.replace(this._liveElementId,"").trim();i.length>0?e.setAttribute("aria-owns",i):e.removeAttribute("aria-owns")}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let e=this._elementRef.nativeElement,t=e.querySelector("[aria-hidden]"),i=e.querySelector("[aria-live]");if(t&&i){let o=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&t.contains(document.activeElement)&&(o=document.activeElement),t.removeAttribute("aria-hidden"),i.appendChild(t),o?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=(function(){let e=["label"];function t(i,o){}return z({type:r,selectors:[["mat-snack-bar-container"]],viewQuery:function(o,a){if(o&1&&Fe(Gs,7)(e,7),o&2){let s;K(s=Z())&&(a._portalOutlet=s.first),K(s=Z())&&(a._label=s.first)}},hostAttrs:[1,"mdc-snackbar","mat-mdc-snack-bar-container"],hostVars:6,hostBindings:function(o,a){o&1&&X("animationend",function(l){return a.onAnimationEnd(l.animationName)})("animationcancel",function(l){return a.onAnimationEnd(l.animationName)}),o&2&&B("mat-snack-bar-container-enter",a._animationState==="visible")("mat-snack-bar-container-exit",a._animationState==="hidden")("mat-snack-bar-container-animations-enabled",!a._animationsDisabled)},features:[xe],decls:6,vars:3,consts:[["label",""],[1,"mdc-snackbar__surface","mat-mdc-snackbar-surface"],[1,"mat-mdc-snack-bar-label"],["aria-hidden","true"],["cdkPortalOutlet",""]],template:function(o,a){o&1&&(f(0,"div",1)(1,"div",2,0)(3,"div",3),kt(4,t,0,0,"ng-template",4),h(),Re(5,"div"),h()()),o&2&&(b(5),ae("aria-live",a._live)("role",a._role)("id",a._liveElementId))},dependencies:[Gs],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--%NS%mat-snack-bar-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-snack-bar-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-snack-bar-container-color, var(--%NS%mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--%NS%mat-snack-bar-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-snack-bar-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-snack-bar-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  line-height: var(--%NS%mat-snack-bar-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--%NS%mat-snack-bar-button-color, var(--%NS%mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --%NS%mat-button-text-state-layer-color: currentColor;
  --%NS%mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2,changeDetection:1})})()}return r})(),$f=new _("mat-snack-bar-default-options",{providedIn:"root",factory:()=>new Mn}),ll=(()=>{class r{_live=d(ri);_injector=d(Y);_breakpointObserver=d(ii);_parentSnackBar=d(r,{optional:!0,skipSelf:!0});_defaultConfig=d($f);_animationsDisabled=Me();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=Uu;snackBarContainerComponent=Hf;handsetCssClass="mat-mdc-snack-bar-handset";get _openedSnackBarRef(){let e=this._parentSnackBar;return e?e._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(e){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=e:this._snackBarRefAtThisLevel=e}openFromComponent(e,t){return this._attach(e,t)}openFromTemplate(e,t){return this._attach(e,t)}open(e,t="",i){let o=E(E({},this._defaultConfig),i);return o.data={message:e,action:t},o.announcementMessage===e&&(o.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,o)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(e,t){let i=t&&t.viewContainerRef&&t.viewContainerRef.injector,o=Y.create({parent:i||this._injector,providers:[{provide:Mn,useValue:t}]}),a=new Cn(this.snackBarContainerComponent,t.viewContainerRef,o),s=e.attach(a);return s.instance.snackBarConfig=t,s.instance}_attach(e,t){let i=E(E(E({},new Mn),this._defaultConfig),t),o=this._createOverlay(i),a=this._attachSnackBarContainer(o,i),s=new _i(a,o);if(e instanceof dt){let l=new vt(e,null,{$implicit:i.data,snackBarRef:s});s.instance=a.attachTemplatePortal(l)}else{let l=this._createInjector(i,s),c=new Cn(e,void 0,l),u=a.attachComponentPortal(c);s.instance=u.instance}return this._breakpointObserver.observe(br.HandsetPortrait).pipe(ke(o.detachments())).subscribe(l=>{o.overlayElement.classList.toggle(this.handsetCssClass,l.matches)}),i.announcementMessage&&a._onAnnounce.subscribe(()=>{this._live.announce(i.announcementMessage,i.politeness)}),this._animateSnackBar(s,i),this._openedSnackBarRef=s,this._openedSnackBarRef}_animateSnackBar(e,t){e.afterDismissed().subscribe(()=>{this._openedSnackBarRef==e&&(this._openedSnackBarRef=null),t.announcementMessage&&this._live.clear()}),t.duration&&t.duration>0&&e.afterOpened().subscribe(()=>e._dismissAfter(t.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{e.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):e.containerInstance.enter()}_createOverlay(e){let t=new _t;t.direction=e.direction;let i=Ar(this._injector),o=e.direction==="rtl",a=e.horizontalPosition==="left"||e.horizontalPosition==="start"&&!o||e.horizontalPosition==="end"&&o,s=!a&&e.horizontalPosition!=="center";return a?i.left("0"):s?i.right("0"):i.centerHorizontally(),e.verticalPosition==="top"?i.top("0"):i.bottom("0"),t.positionStrategy=i,t.disableAnimations=this._animationsDisabled,qt(this._injector,t)}_createInjector(e,t){let i=e&&e.viewContainerRef&&e.viewContainerRef.injector;return Y.create({parent:i||this._injector,providers:[{provide:_i,useValue:t},{provide:ju,useValue:e.data}]})}static \u0275fac=function(t){return new(t||r)};static \u0275prov=M({token:r,factory:r.\u0275fac})}return r})();var Hu=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=L({type:r});static \u0275inj=P({providers:[ll],imports:[Qt,Sr,Br,Uu,ue]})}return r})();var he=class{static calculateHkidChecksum(n){if(typeof n!="string")throw new TypeError("HKID must be a string");let e=n.toUpperCase(),t=/^[A-Z]{2}\d{6}/.test(e),i=t?8:7,o=e.slice(0,i),a=t?/^[A-Z]{2}\d{6}$/:/^[A-Z]\d{6}$/;if(!(e.length===i||e.length===i+1)||!a.test(o)||e.length===i+1&&!/[A-Z0-9]$/.test(e))throw new TypeError("HKID must contain one or two letters followed by six digits");let s,l=0;t?(l+=9*(e.charCodeAt(0)-55),l+=8*(e.charCodeAt(1)-55),s=2):(l+=324,l+=8*(e.charCodeAt(0)-55),s=1);for(let u=0;u<6;u++)l+=Number(e[s+u])*(7-u);let c=(11-l%11)%11;return c===10?"A":String(c)}static calculateTwidChecksum(n){let e={A:10,B:11,C:12,D:13,E:14,F:15,G:16,H:17,I:34,J:18,K:19,L:20,M:21,N:22,O:35,P:23,Q:24,R:25,S:26,T:27,U:28,V:29,W:32,X:30,Y:31,Z:33}[n[0].toUpperCase()],t=Math.floor(e/10)+e%10*9;for(let i=1;i<9;i++)t+=parseInt(n[i])*(9-i);return(10-t%10)%10}static calculateVerhoeffChecksum(n){let e=[[0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],[3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],[5,9,8,7,6,0,4,3,2,1],[6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],[9,8,7,6,5,4,3,2,1,0]],t=[[0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],[8,9,1,6,0,4,3,5,2,7],[9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],[2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]],i=0,o=n.split("").reverse();for(let a=0;a<o.length;a++)i=e[i][t[(a+1)%8][parseInt(o[a])]];return[0,4,3,2,1,5,6,7,8,9][i]}static calculateNricChecksum(n){let e=[2,7,6,5,4,3,2],t=["A","B","C","D","E","F","G","H","I","Z","J"],i=["K","L","M","N","P","Q","R","T","U","W","X"],o=0;for(let l=1;l<8;l++)o+=parseInt(n[l])*e[l-1];let a=o%11,s=n[0].toUpperCase();return s==="S"||s==="T"?t[a]:i[a]}static calculateLuhnChecksum(n){let e=0,t=!0;for(let i=n.length-1;i>=0;i--){let o=parseInt(n[i]);t&&(o*=2,o>9&&(o=o%10+1)),e+=o,t=!t}return(10-e%10)%10}static calculateMod11Checksum(n,e=null){e||(e=Array.from({length:n.length},(o,a)=>a%6+2));let t=0;for(let o=0;o<n.length;o++)t+=parseInt(n[o])*e[o];let i=t%11;return i<2?i:11-i}static calculateBsnChecksum(n){let e=[9,8,7,6,5,4,3,2,-1],t=0;for(let i=0;i<9;i++)t+=parseInt(n[i])*e[i];return t%11==0}static calculateCpfChecksum(n){let e=0;for(let o=0;o<9;o++)e+=parseInt(n[o])*(10-o);let t=e%11,i=t<2?0:11-t;e=0;for(let o=0;o<9;o++)e+=parseInt(n[o])*(11-o);return e+=2*i,t=e%11,[i,t<2?0:11-t]}static calculateRutChecksum(n){let e=[2,3,4,5,6,7],t=0,i=0;for(let a=n.length-1;a>=0;a--)t+=parseInt(n[a])*e[i],i=(i+1)%e.length;let o=t%11;return o===0?"0":o===1?"K":(11-o).toString()}static calculateCuilChecksum(n){let e=[5,4,3,2,7,6,5,4,3,2],t=0;for(let o=0;o<10;o++)t+=parseInt(n[o])*e[o];let i=t%11;return i===0?0:i===1?9:11-i}};var dl=class{validate(n){throw new Error("validate method must be implemented")}},m=class r{constructor(n,e="",t={}){this.isValid=n,this.message=e,this.details=t}static valid(n="Valid",e={}){return new r(!0,n,e)}static invalid(n,e={}){return new r(!1,n,e)}toString(){return this.isValid?"Valid":`Invalid: ${this.message}`}},w=class extends dl{constructor(n){super(),this.config=n}validate(n){try{let e=this.validateBasic(n);if(!e.isValid)return e;let t=this.validateFormat(n);return t.isValid?this.validateChecksum(n):t}catch(e){return m.invalid(`Validation error: ${e.message}`)}}validateBasic(n){return n?typeof n!="string"?m.invalid("ID must be a string"):n.trim().length===0?m.invalid("ID cannot be empty"):m.valid():m.invalid("ID cannot be empty")}validateFormat(n){throw new Error("validateFormat must be implemented by subclass")}validateChecksum(n){throw new Error("validateChecksum must be implemented by subclass")}validateRegex(n,e,t){return e.test(n)?m.valid():m.invalid(t)}validateLength(n,e,t){return n.length!==e?m.invalid(t||`ID must be ${e} characters long`):m.valid()}},Ur=class extends w{constructor(){super({name:"Hong Kong Identity Card",pattern:/^[A-Z]{1,2}\d{6}[A-Z0-9]$/i,lengths:[8,9]})}validateFormat(n){let e=n.toUpperCase();return this.config.lengths.includes(e.length)?this.validateRegex(e,this.config.pattern,"HKID format must be 1-2 letters followed by 6 digits and a check character"):m.invalid("HKID must be 8 or 9 characters long")}validateChecksum(n){let e=n.toUpperCase(),t=he.calculateHkidChecksum(e),i=e.slice(-1);return t!==i?m.invalid(`Invalid HKID checksum. Expected: ${t}, Got: ${i}`):m.valid("Valid HKID")}},Hr=class extends w{constructor(){super({name:"Taiwan Identity Card",pattern:/^[A-Z][12]\d{8}$/i,length:10})}validateFormat(n){let e=n.toUpperCase(),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(e,this.config.pattern,"TWID format must be a letter, followed by 1 or 2, then 8 digits"):t}validateChecksum(n){let e=n.toUpperCase(),t=he.calculateTwidChecksum(e),i=parseInt(e.slice(-1));return t!==i?m.invalid(`Invalid TWID checksum. Expected: ${t}, Got: ${i}`):m.valid("Valid TWID")}},$r=class extends w{constructor(){super({name:"Aadhaar Card",pattern:/^\d{12}$/,length:12})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Aadhaar must be exactly 12 digits"):e}validateChecksum(n){let e=n.slice(0,11),t=he.calculateVerhoeffChecksum(e),i=parseInt(n.slice(-1));return t!==i?m.invalid(`Invalid Aadhaar checksum. Expected: ${t}, Got: ${i}`):m.valid("Valid Aadhaar")}},Gr=class extends w{constructor(){super({name:"Singapore NRIC",pattern:/^[STFG]\d{7}[A-Z]$/i,length:9})}validateFormat(n){let e=n.toUpperCase(),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(e,this.config.pattern,"NRIC format must start with S, T, F, or G, followed by 7 digits and a letter"):t}validateChecksum(n){let e=n.toUpperCase(),t=he.calculateNricChecksum(e),i=e.slice(-1);return t!==i?m.invalid(`Invalid NRIC checksum. Expected: ${t}, Got: ${i}`):m.valid("Valid NRIC")}},Wr=class extends w{constructor(){super({name:"Singapore FIN",pattern:/^[FG]\d{7}[A-Z]$/i,length:9})}validateFormat(n){let e=n.toUpperCase(),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(e,this.config.pattern,"FIN format must start with F or G, followed by 7 digits and a letter"):t}validateChecksum(n){let e=n.toUpperCase(),t=he.calculateNricChecksum(e),i=e.slice(-1);return t!==i?m.invalid(`Invalid FIN checksum. Expected: ${t}, Got: ${i}`):m.valid("Valid FIN")}},Xr=class extends w{constructor(){super({name:"Indian PAN",pattern:/^[A-Z]{5}\d{4}[A-Z]$/i,length:10}),this.entityTypes={P:"Individual",C:"Company",T:"Trust",F:"Firm/LLP",A:"Association of Persons (AOP)",B:"Body of Individuals (BOI)",G:"Government",J:"Artificial Juridical Person",L:"Local Authority",H:"Hindu Undivided Family (HUF)",K:"Krish (rarely used)"}}validateFormat(n){let e=n.toUpperCase(),t=this.validateLength(e,this.config.length);if(!t.isValid)return t;let i=this.validateRegex(e,this.config.pattern,"PAN format must be 5 letters, 4 digits, and 1 letter");if(!i.isValid)return i;let o=e[3];return this.entityTypes[o]?m.valid():m.invalid(`Invalid entity type '${o}'. Must be one of: ${Object.keys(this.entityTypes).join(", ")}`)}validateChecksum(n){return m.valid("Valid PAN structure")}getEntityType(n){if(!n||n.length<4)return null;let e=n.toUpperCase()[3];return this.entityTypes[e]||null}},Kr=class extends w{constructor(){super({name:"US Social Security Number",pattern:/^\d{3}-?\d{2}-?\d{4}$/,length:9})}validateFormat(n){let e=n.replace(/-/g,""),t=this.validateLength(e,this.config.length);if(!t.isValid)return t;let i=this.validateRegex(n,this.config.pattern,"SSN format must be XXX-XX-XXXX or XXXXXXXXX");if(!i.isValid)return i;let o=e.substring(0,3),a=e.substring(3,5),s=e.substring(5,9);return o==="000"||o==="666"||o.startsWith("9")?m.invalid("Invalid SSN area number"):a==="00"?m.invalid("Invalid SSN group number"):s==="0000"?m.invalid("Invalid SSN serial number"):m.valid()}validateChecksum(n){return m.valid("Valid SSN")}},Zr=class extends w{constructor(){super({name:"Canadian Social Insurance Number",pattern:/^\d{3}[\s-]?\d{3}[\s-]?\d{3}$/,length:9})}validateFormat(n){let e=n.replace(/[\s-]/g,""),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"SIN format must be XXX XXX XXX or XXX-XXX-XXX or XXXXXXXXX"):t}validateChecksum(n){let e=n.replace(/[\s-]/g,""),t=0;for(let i=0;i<9;i++){let o=parseInt(e[i]);i%2==1&&(o*=2,o>9&&(o=Math.floor(o/10)+o%10)),t+=o}return t%10!=0?m.invalid("Invalid SIN checksum"):m.valid("Valid SIN")}},Yr=class extends w{constructor(){super({name:"UK National Insurance Number",pattern:/^[A-CEGHJ-PR-TW-Z][A-CEGHJ-NPR-TW-Z]\d{6}[A-D]$/i,length:9}),this.invalidPrefixes=["BG","GB","NK","KN","TN","NT","ZZ"]}validateFormat(n){let e=n.toUpperCase(),t=this.validateLength(e,this.config.length);if(!t.isValid)return t;let i=this.validateRegex(e,this.config.pattern,"NINO format must be 2 letters, 6 digits, and 1 letter (A-D)");if(!i.isValid)return i;let o=e.substring(0,2);return this.invalidPrefixes.includes(o)?m.invalid(`Invalid NINO prefix: ${o}`):m.valid()}validateChecksum(n){return m.valid("Valid NINO")}},qr=class extends w{constructor(){super({name:"Dutch BSN",pattern:/^\d{9}$/,length:9})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"BSN must be exactly 9 digits"):e}validateChecksum(n){return he.calculateBsnChecksum(n)?m.valid("Valid BSN"):m.invalid("Invalid BSN checksum")}},Qr=class extends w{constructor(){super({name:"Brazilian CPF",pattern:/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/,length:11})}validateFormat(n){let e=n.replace(/[.-]/g,""),t=this.validateLength(e,this.config.length);if(!t.isValid)return t;let i=this.validateRegex(n,this.config.pattern,"CPF format must be XXX.XXX.XXX-XX or XXXXXXXXXXX");return i.isValid?/^(\d)\1{10}$/.test(e)?m.invalid("CPF cannot have all identical digits"):m.valid():i}validateChecksum(n){let e=n.replace(/[.-]/g,""),t=e.substring(0,9),[i,o]=he.calculateCpfChecksum(t),a=parseInt(e[9]),s=parseInt(e[10]);return i!==a||o!==s?m.invalid("Invalid CPF checksum"):m.valid("Valid CPF")}},Jr=class extends w{constructor(){super({name:"Chilean RUT",pattern:/^\d{1,2}\.\d{3}\.\d{3}-[\dK]$/i,minLength:8,maxLength:12})}validateFormat(n){let e=n.toUpperCase();return e.length<this.config.minLength||e.length>this.config.maxLength?m.invalid("RUT length must be between 8 and 12 characters"):this.validateRegex(e,this.config.pattern,"RUT format must be XX.XXX.XXX-X")}validateChecksum(n){let e=n.toUpperCase().split("-"),t=e[0].replace(/\./g,""),i=he.calculateRutChecksum(t),o=e[1];return i!==o?m.invalid(`Invalid RUT checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid RUT")}},eo=class extends w{constructor(){super({name:"Argentine CUIL",pattern:/^\d{2}-?\d{8}-?\d$/,length:11})}validateFormat(n){let e=n.replace(/-/g,""),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"CUIL format must be XX-XXXXXXXX-X or XXXXXXXXXXX"):t}validateChecksum(n){let e=n.replace(/-/g,""),t=e.substring(0,10),i=he.calculateCuilChecksum(t),o=parseInt(e[10]);return i!==o?m.invalid(`Invalid CUIL checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid CUIL")}},to=class extends w{constructor(){super({name:"Mexican RFC",pattern:/^[A-Z&Ñ]{3,4}\d{6}[A-Z\d]{3}$/i,minLength:12,maxLength:13})}validateFormat(n){let e=n.toUpperCase();return e.length<this.config.minLength||e.length>this.config.maxLength?m.invalid("RFC length must be 12 or 13 characters"):this.validateRegex(e,this.config.pattern,"RFC format must be 3-4 letters, 6 digits, and 3 alphanumeric characters")}validateChecksum(n){return m.valid("Valid RFC format")}},no=class extends w{constructor(){super({name:"Norwegian Personalnummer",pattern:/^\d{11}$/,length:11})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Personalnummer must be exactly 11 digits"):e}validateChecksum(n){let e=[3,7,6,1,8,9,4,5,2],t=0;for(let l=0;l<9;l++)t+=parseInt(n[l])*e[l];let i=11-t%11;if((i===11?0:i)!==parseInt(n[9]))return m.invalid("Invalid first check digit");let o=[5,4,3,2,7,6,5,4,3,2],a=0;for(let l=0;l<10;l++)a+=parseInt(n[l])*o[l];let s=11-a%11;return(s===11?0:s)!==parseInt(n[10])?m.invalid("Invalid second check digit"):m.valid("Valid Personalnummer")}},io=class extends w{constructor(){super({name:"Swedish Personnummer",pattern:/^\d{6}-?\d{4}$/,length:10})}validateFormat(n){let e=n.replace(/-/g,""),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"Personnummer format must be YYMMDD-XXXX or YYMMDDXXXX"):t}validateChecksum(n){let e=n.replace(/-/g,""),t=0;for(let a=0;a<9;a++){let s=parseInt(e[a]);a%2==1&&(s*=2,s>9&&(s=Math.floor(s/10)+s%10)),t+=s}let i=(10-t%10)%10,o=parseInt(e[9]);return i!==o?m.invalid(`Invalid Personnummer checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid Personnummer")}},ro=class extends w{constructor(){super({name:"Danish CPR",pattern:/^\d{6}-?\d{4}$/,length:10})}validateFormat(n){let e=n.replace(/-/g,""),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"CPR format must be DDMMYY-XXXX or DDMMYYXXXX"):t}validateChecksum(n){let e=n.replace(/-/g,""),t=[4,3,2,7,6,5,4,3,2,1],i=0;for(let o=0;o<10;o++)i+=parseInt(e[o])*t[o];return i%11!=0?m.invalid("Invalid CPR checksum"):m.valid("Valid CPR")}},oo=class extends w{constructor(){super({name:"Polish PESEL",pattern:/^\d{11}$/,length:11})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"PESEL must be exactly 11 digits"):e}validateChecksum(n){let e=[1,3,7,9,1,3,7,9,1,3],t=0;for(let a=0;a<10;a++)t+=parseInt(n[a])*e[a];let i=(10-t%10)%10,o=parseInt(n[10]);return i!==o?m.invalid(`Invalid PESEL checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid PESEL")}},ao=class extends w{constructor(){super({name:"Romanian CNP",pattern:/^\d{13}$/,length:13})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"CNP must be exactly 13 digits"):e}validateChecksum(n){let e=[2,7,9,1,4,6,3,5,8,2,7,9],t=0;for(let a=0;a<12;a++)t+=parseInt(n[a])*e[a];let i=t%11;i===10&&(i=1);let o=parseInt(n[12]);return i!==o?m.invalid(`Invalid CNP checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid CNP")}},so=class extends w{constructor(){super({name:"Australian Tax File Number",pattern:/^\d{8,9}$/,minLength:8,maxLength:9})}validateFormat(n){return n.length<this.config.minLength||n.length>this.config.maxLength?m.invalid("TFN must be 8 or 9 digits"):this.validateRegex(n,this.config.pattern,"TFN must contain only digits")}validateChecksum(n){let e=[1,4,3,7,5,8,6,9,10],t=0;for(let o=0;o<Math.min(n.length,8);o++)t+=parseInt(n[o])*e[o];let i=t%11;return i===0||i===1?m.valid("Valid TFN"):m.invalid("Invalid TFN checksum")}},lo=class extends w{constructor(){super({name:"New Zealand IRD Number",pattern:/^\d{8,9}$/,minLength:8,maxLength:9})}validateFormat(n){return n.length<this.config.minLength||n.length>this.config.maxLength?m.invalid("IRD must be 8 or 9 digits"):this.validateRegex(n,this.config.pattern,"IRD must contain only digits")}validateChecksum(n){let e=[3,2,7,6,5,4,3,2],t=0;for(let s=0;s<Math.min(n.length-1,8);s++)t+=parseInt(n[s])*e[s];let i=t%11,o;if(i===0)o=0;else{if(i===1)return m.invalid("Invalid IRD - remainder cannot be 1");o=11-i}let a=parseInt(n[n.length-1]);return o!==a?m.invalid(`Invalid IRD checksum. Expected: ${o}, Got: ${a}`):m.valid("Valid IRD")}},co=class extends w{constructor(){super({name:"Japanese My Number",pattern:/^\d{12}$/,length:12})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"My Number must be exactly 12 digits"):e}validateChecksum(n){let e=[6,5,4,3,2,7,6,5,4,3,2],t=0;for(let s=0;s<11;s++)t+=parseInt(n[s])*e[s];let i=t%11,o;o=i<=1?0:11-i;let a=parseInt(n[11]);return o!==a?m.invalid(`Invalid My Number checksum. Expected: ${o}, Got: ${a}`):m.valid("Valid My Number")}},uo=class extends w{constructor(){super({name:"Korean Resident Registration Number",pattern:/^\d{6}-?\d{7}$/,length:13})}validateFormat(n){let e=n.replace(/-/g,""),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"RRN format must be YYMMDD-XXXXXXX or YYMMDDXXXXXXX"):t}validateChecksum(n){let e=n.replace(/-/g,""),t=[2,3,4,5,6,7,8,9,2,3,4,5],i=0;for(let s=0;s<12;s++)i+=parseInt(e[s])*t[s];let o=(11-i%11)%10,a=parseInt(e[12]);return o!==a?m.invalid(`Invalid RRN checksum. Expected: ${o}, Got: ${a}`):m.valid("Valid RRN")}},mo=class extends w{constructor(){super({name:"Chinese Resident Identity Card",pattern:/^\d{17}[\dX]$/i,length:18})}validateFormat(n){let e=n.toUpperCase(),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(e,this.config.pattern,"Chinese ID must be 17 digits followed by a digit or X"):t}validateChecksum(n){let e=n.toUpperCase(),t=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],i=0;for(let s=0;s<17;s++)i+=parseInt(e[s])*t[s];let o=["1","0","X","9","8","7","6","5","4","3","2"][i%11],a=e[17];return o!==a?m.invalid(`Invalid Chinese ID checksum. Expected: ${o}, Got: ${a}`):m.valid("Valid Chinese ID")}},po=class extends w{constructor(){super({name:"Thai National ID",pattern:/^\d{13}$/,length:13})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Thai ID must be exactly 13 digits"):e}validateChecksum(n){let e=0;for(let o=0;o<12;o++)e+=parseInt(n[o])*(13-o);let t=(11-e%11)%10,i=parseInt(n[12]);return t!==i?m.invalid(`Invalid Thai ID checksum. Expected: ${t}, Got: ${i}`):m.valid("Valid Thai ID")}},fo=class extends w{constructor(){super({name:"Malaysian NRIC",pattern:/^\d{6}-?\d{2}-?\d{4}$/,length:12})}validateFormat(n){let e=n.replace(/-/g,""),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"Malaysian NRIC format must be YYMMDD-SS-NNNN"):t}validateChecksum(n){let e=n.replace(/-/g,""),t=e.substring(0,6);e.substring(6,8),parseInt(t.substring(0,2));let i=parseInt(t.substring(2,4)),o=parseInt(t.substring(4,6));return i<1||i>12?m.invalid("Invalid birth month"):o<1||o>31?m.invalid("Invalid birth day"):m.valid("Valid Malaysian NRIC")}},ho=class extends w{constructor(){super({name:"Philippine UMID",pattern:/^\d{4}-?\d{7}-?\d$/,length:12})}validateFormat(n){let e=n.replace(/-/g,""),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"Philippine UMID format must be XXXX-XXXXXXX-X"):t}validateChecksum(n){let e=n.replace(/-/g,""),t=0,i=!1;for(let s=e.length-2;s>=0;s--){let l=parseInt(e[s]);i&&(l*=2,l>9&&(l=l%10+1)),t+=l,i=!i}let o=(10-t%10)%10,a=parseInt(e[e.length-1]);return o!==a?m.invalid(`Invalid UMID checksum. Expected: ${o}, Got: ${a}`):m.valid("Valid Philippine UMID")}},go=class extends w{constructor(){super({name:"Vietnamese Citizen Identity Card",pattern:/^\d{12}$/,length:12})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Vietnamese ID must be exactly 12 digits"):e}validateChecksum(n){let e=n.substring(0,3),t=n.substring(3,4);return n.substring(4,6),parseInt(e)<1||parseInt(e)>96?m.invalid("Invalid province code"):parseInt(t)<0||parseInt(t)>9?m.invalid("Invalid gender/century code"):m.valid("Valid Vietnamese ID")}},bo=class extends w{constructor(){super({name:"Indonesian NIK",pattern:/^\d{16}$/,length:16})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Indonesian NIK must be exactly 16 digits"):e}validateChecksum(n){n.substring(0,2),n.substring(2,4),n.substring(4,6);let e=n.substring(6,8),t=n.substring(8,10);n.substring(10,12);let i=parseInt(e),o=parseInt(t),a=i>40?i-40:i;return a<1||a>31?m.invalid("Invalid birth date"):o<1||o>12?m.invalid("Invalid birth month"):m.valid("Valid Indonesian NIK")}},yo=class extends w{constructor(){super({name:"South African ID Number",pattern:/^\d{13}$/,length:13})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"South African ID must be exactly 13 digits"):e}validateChecksum(n){let e=0,t=!1;for(let a=n.length-2;a>=0;a--){let s=parseInt(n[a]);t&&(s*=2,s>9&&(s=s%10+1)),e+=s,t=!t}let i=(10-e%10)%10,o=parseInt(n[12]);return i!==o?m.invalid(`Invalid South African ID checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid South African ID")}},vo=class extends w{constructor(){super({name:"Egyptian National ID",pattern:/^\d{14}$/,length:14})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Egyptian ID must be exactly 14 digits"):e}validateChecksum(n){let e=n.substring(0,1);n.substring(1,3);let t=n.substring(3,5),i=n.substring(5,7);return n.substring(7,9),e!=="2"&&e!=="3"?m.invalid("Invalid century code"):parseInt(t)<1||parseInt(t)>12?m.invalid("Invalid birth month"):parseInt(i)<1||parseInt(i)>31?m.invalid("Invalid birth day"):m.valid("Valid Egyptian ID")}},_o=class extends w{constructor(){super({name:"Nigerian NIN",pattern:/^\d{11}$/,length:11})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Nigerian NIN must be exactly 11 digits"):e}validateChecksum(n){let e=[3,7,3,7,3,7,3,7,3,7],t=0;for(let a=0;a<10;a++)t+=parseInt(n[a])*e[a];let i=t%10,o=parseInt(n[10]);return i!==o?m.invalid(`Invalid NIN checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid Nigerian NIN")}},xo=class extends w{constructor(){super({name:"Kenyan National ID",pattern:/^\d{7,8}$/,minLength:7,maxLength:8})}validateFormat(n){return n.length<this.config.minLength||n.length>this.config.maxLength?m.invalid("Kenyan ID must be 7 or 8 digits"):this.validateRegex(n,this.config.pattern,"Kenyan ID must contain only digits")}validateChecksum(n){let e=parseInt(n);return e<1e6||e>99999999?m.invalid("Invalid Kenyan ID number range"):m.valid("Valid Kenyan ID")}},Co=class extends w{constructor(){super({name:"Ghanaian Ghana Card",pattern:/^GHA-\d{9}-\d$/,length:15})}validateFormat(n){let e=n.toUpperCase(),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(e,this.config.pattern,"Ghana Card format must be GHA-XXXXXXXXX-X"):t}validateChecksum(n){let e=n.toUpperCase().replace(/[^0-9]/g,""),t=0,i=!1;for(let s=e.length-2;s>=0;s--){let l=parseInt(e[s]);i&&(l*=2,l>9&&(l=l%10+1)),t+=l,i=!i}let o=(10-t%10)%10,a=parseInt(e[e.length-1]);return o!==a?m.invalid(`Invalid Ghana Card checksum. Expected: ${o}, Got: ${a}`):m.valid("Valid Ghana Card")}},So=class extends w{constructor(){super({name:"French INSEE Number",pattern:/^\d{15}$/,length:15})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"INSEE number must be exactly 15 digits"):e}validateChecksum(n){let e=n.substring(0,13),t=parseInt(n.substring(13,15),10),i=97-parseInt(e,10)%97;return i!==t?m.invalid(`Invalid INSEE checksum. Expected: ${i}, Got: ${t}`):m.valid("Valid INSEE number")}},wo=class extends w{constructor(){super({name:"German Tax ID",pattern:/^\d{11}$/,length:11})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"German Tax ID must be exactly 11 digits"):e}validateChecksum(n){let e=10;for(let o=0;o<10;o++){let a=(parseInt(n[o])+e)%10;a===0&&(a=10),e=2*a%11}let t=11-e,i=parseInt(n[10]);return t===10&&i===0?m.valid("Valid German Tax ID"):t!==i?m.invalid(`Invalid German Tax ID checksum. Expected: ${t}, Got: ${i}`):m.valid("Valid German Tax ID")}},Do=class extends w{constructor(){super({name:"Italian Fiscal Code",pattern:/^[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]$/i,length:16})}validateFormat(n){let e=n.toUpperCase(),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(e,this.config.pattern,"Italian Fiscal Code format must be LLLLLLNNLNNLNNNL"):t}validateChecksum(n){let e=n.toUpperCase(),t={0:1,1:0,2:5,3:7,4:9,5:13,6:15,7:17,8:19,9:21,A:1,B:0,C:5,D:7,E:9,F:13,G:15,H:17,I:19,J:21,K:2,L:4,M:18,N:20,O:11,P:3,Q:6,R:8,S:12,T:14,U:16,V:10,W:22,X:25,Y:24,Z:23},i={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:0,B:1,C:2,D:3,E:4,F:5,G:6,H:7,I:8,J:9,K:10,L:11,M:12,N:13,O:14,P:15,Q:16,R:17,S:18,T:19,U:20,V:21,W:22,X:23,Y:24,Z:25},o=0;for(let l=0;l<15;l++){let c=e[l];o+=l%2==0?t[c]:i[c]}let a="ABCDEFGHIJKLMNOPQRSTUVWXYZ"[o%26],s=e[15];return a!==s?m.invalid(`Invalid Italian Fiscal Code checksum. Expected: ${a}, Got: ${s}`):m.valid("Valid Italian Fiscal Code")}},Eo=class extends w{constructor(){super({name:"Spanish DNI",pattern:/^\d{8}[A-Z]$/i,length:9})}validateFormat(n){let e=n.toUpperCase(),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(e,this.config.pattern,"Spanish DNI format must be 8 digits followed by a letter"):t}validateChecksum(n){let e=n.toUpperCase(),t=e.substring(0,8),i="TRWAGMYFPDXBNJZSQVHLCKE"[parseInt(t)%23],o=e[8];return i!==o?m.invalid(`Invalid Spanish DNI checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid Spanish DNI")}},Mo=class extends w{constructor(){super({name:"Portuguese Citizen Card",pattern:/^\d{8}\s?\d{1}\s?[A-Z]{2}\d{1}$/i,length:12})}validateFormat(n){let e=n.replace(/\s/g,"").toUpperCase(),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"Portuguese Citizen Card format must be XXXXXXXX X XXX"):t}validateChecksum(n){let e=n.replace(/\s/g,"").toUpperCase(),t=e.substring(0,8),i=parseInt(e[8]),o=0;for(let l=0;l<8;l++)o+=parseInt(t[l])*(9-l);let a=o%11,s=a>=10?0:a;return s!==i?m.invalid(`Invalid Portuguese Citizen Card checksum. Expected: ${s}, Got: ${i}`):m.valid("Valid Portuguese Citizen Card")}},Io=class extends w{constructor(){super({name:"Russian Passport Number",pattern:/^\d{4}\s?\d{6}$/,length:10})}validateFormat(n){let e=n.replace(/\s/g,""),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"Russian Passport format must be XXXX XXXXXX or XXXXXXXXXX"):t}validateChecksum(n){let e=n.replace(/\s/g,""),t=e.substring(0,4),i=e.substring(4,10),o=[7,2,4,10,3,5,9,4,6,8],a=0;for(let s=0;s<4;s++)a+=parseInt(t[s])*o[s];for(let s=0;s<6;s++)a+=parseInt(i[s])*o[s+4];return m.valid("Valid Russian Passport format")}},ko=class extends w{constructor(){super({name:"Ukrainian Tax Number",pattern:/^\d{10}$/,length:10})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Ukrainian Tax Number must be exactly 10 digits"):e}validateChecksum(n){let e=[-1,5,7,9,4,6,10,5,7],t=0;for(let a=0;a<9;a++)t+=parseInt(n[a])*e[a];let i=t%11;if(i>=10){let a=[7,1,3,5,8,2,4,6,9];t=0;for(let s=0;s<9;s++)t+=parseInt(n[s])*a[s];i=t%11,i>=10&&(i=0)}let o=parseInt(n[9]);return i!==o?m.invalid(`Invalid Ukrainian Tax Number checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid Ukrainian Tax Number")}},No=class extends w{constructor(){super({name:"Turkish TC Kimlik No",pattern:/^\d{11}$/,length:11})}validateFormat(n){let e=this.validateLength(n,this.config.length);if(!e.isValid)return e;let t=this.validateRegex(n,this.config.pattern,"Turkish TC Kimlik No must be exactly 11 digits");return t.isValid?n[0]==="0"?m.invalid("Turkish TC Kimlik No cannot start with 0"):m.valid():t}validateChecksum(n){let e=0,t=0;for(let o=0;o<9;o++)o%2==0?e+=parseInt(n[o]):t+=parseInt(n[o]);if((7*e-t)%10!==parseInt(n[9]))return m.invalid("Invalid Turkish TC Kimlik No 10th digit");let i=0;for(let o=0;o<10;o++)i+=parseInt(n[o]);return i%10!==parseInt(n[10])?m.invalid("Invalid Turkish TC Kimlik No 11th digit"):m.valid("Valid Turkish TC Kimlik No")}},Ao=class extends w{constructor(){super({name:"Israeli ID Number",pattern:/^\d{9}$/,length:9})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Israeli ID must be exactly 9 digits"):e}validateChecksum(n){let e=0;for(let t=0;t<9;t++){let i=parseInt(n[t]);t%2==1&&(i*=2,i>9&&(i=Math.floor(i/10)+i%10)),e+=i}return e%10!=0?m.invalid("Invalid Israeli ID checksum"):m.valid("Valid Israeli ID")}},Oo=class extends w{constructor(){super({name:"UAE Emirates ID",pattern:/^784-\d{4}-\d{7}-\d$/,length:18})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"UAE Emirates ID format must be 784-XXXX-XXXXXXX-X"):e}validateChecksum(n){let e=n.replace(/-/g,"").substring(3),t=0,i=!1;for(let s=e.length-2;s>=0;s--){let l=parseInt(e[s]);i&&(l*=2,l>9&&(l=l%10+1)),t+=l,i=!i}let o=(10-t%10)%10,a=parseInt(e[e.length-1]);return o!==a?m.invalid(`Invalid UAE Emirates ID checksum. Expected: ${o}, Got: ${a}`):m.valid("Valid UAE Emirates ID")}},To=class extends w{constructor(){super({name:"Saudi Arabian National ID",pattern:/^[12]\d{9}$/,length:10})}validateFormat(n){let e=this.validateLength(n,this.config.length);return e.isValid?this.validateRegex(n,this.config.pattern,"Saudi ID must start with 1 or 2 followed by 9 digits"):e}validateChecksum(n){let e=0,t=!1;for(let a=n.length-2;a>=0;a--){let s=parseInt(n[a]);t&&(s*=2,s>9&&(s=s%10+1)),e+=s,t=!t}let i=(10-e%10)%10,o=parseInt(n[n.length-1]);return i!==o?m.invalid(`Invalid Saudi ID checksum. Expected: ${i}, Got: ${o}`):m.valid("Valid Saudi Arabian National ID")}},Ro=class extends w{constructor(){super({name:"Pakistani CNIC",pattern:/^\d{5}-?\d{7}-?\d$/,length:13})}validateFormat(n){let e=n.replace(/-/g,""),t=this.validateLength(e,this.config.length);return t.isValid?this.validateRegex(n,this.config.pattern,"Pakistani CNIC format must be XXXXX-XXXXXXX-X"):t}validateChecksum(n){let e=n.replace(/-/g,""),t=[6,5,4,3,2,7,6,5,4,3,2,7],i=0;for(let l=0;l<12;l++)i+=parseInt(e[l])*t[l];let o=i%11,a;a=o<2?o:11-o;let s=parseInt(e[12]);return a!==s?m.invalid(`Invalid Pakistani CNIC checksum. Expected: ${a}, Got: ${s}`):m.valid("Valid Pakistani CNIC")}},Fo=class extends w{constructor(){super({name:"Bangladeshi National ID",pattern:/^\d{10}|\d{13}|\d{17}$/,minLength:10,maxLength:17})}validateFormat(n){return[10,13,17].includes(n.length)?this.validateRegex(n,this.config.pattern,"Bangladeshi NID must contain only digits"):m.invalid("Bangladeshi NID must be 10, 13, or 17 digits")}validateChecksum(n){return n.length===10&&parseInt(n)<1e9?m.invalid("Invalid 10-digit NID format"):m.valid("Valid Bangladeshi NID")}},Po=class extends w{constructor(){super({name:"Sri Lankan National ID",pattern:/^\d{9}[VX]|\d{12}$/i,minLength:10,maxLength:12})}validateFormat(n){let e=n.toUpperCase();return e.length<this.config.minLength||e.length>this.config.maxLength?m.invalid("Sri Lankan NID must be 10 or 12 characters"):this.validateRegex(e,this.config.pattern,"Sri Lankan NID format must be XXXXXXXXXV/X or XXXXXXXXXXXX")}validateChecksum(n){let e=n.toUpperCase();if(e.length===10){e.substring(0,9);let t=e[9];if(t!=="V"&&t!=="X")return m.invalid("Invalid check character - must be V or X")}else if(e.length===12){let t=e.substring(0,4),i=e.substring(4,7);if(parseInt(t)<1900||parseInt(t)>2100)return m.invalid("Invalid birth year");if(parseInt(i)<1||parseInt(i)>366)return m.invalid("Invalid day of year")}return m.valid("Valid Sri Lankan NID")}},Lo=class extends w{constructor(){super({name:"Myanmar NRC",pattern:/^\d{1,2}\/[A-Z]{6}\([A-Z]\)\d{6}$/i,minLength:14,maxLength:18})}validateFormat(n){let e=n.toUpperCase();return e.length<this.config.minLength||e.length>this.config.maxLength?m.invalid("Myanmar NRC length must be between 14-18 characters"):this.validateRegex(e,this.config.pattern,"Myanmar NRC format must be XX/XXXXXX(X)XXXXXX")}validateChecksum(n){let e=n.toUpperCase().split("/");if(e.length!==2)return m.invalid("Invalid NRC format - missing /");let t=e[0];e[1];let i=parseInt(t);return i<1||i>14?m.invalid("Invalid state code - must be 1-14"):m.valid("Valid Myanmar NRC")}};var cl=class{generate(n={}){throw new Error("generate method must be implemented")}},D=class extends cl{constructor(n={}){if(super(),typeof n!="object"||n===null||Array.isArray(n))throw new TypeError("config must be an object");if(this.config=n,this.rng=n.rng===void 0?Math.random:n.rng,typeof this.rng!="function")throw new TypeError("rng must be a function")}randomInt(n,e){let t=this.rng();if(!Number.isFinite(t)||t<0||t>=1)throw new RangeError("rng must return a number in [0, 1)");return Math.floor(t*(e-n+1))+n}randomDigits(n){return Array.from({length:n},()=>this.randomInt(0,9)).join("")}randomLetter(n=!0){let e=n?"ABCDEFGHIJKLMNOPQRSTUVWXYZ":"abcdefghijklmnopqrstuvwxyz";return e[this.randomInt(0,e.length-1)]}padZero(n,e){return n.toString().padStart(e,"0")}},Vo=class extends D{generate(n={}){let{doublePrefix:e=!1}=n,t;t=e?this.randomLetter()+this.randomLetter():this.randomLetter();let i=t+this.randomDigits(6);return i+he.calculateHkidChecksum(i)}},Bo=class extends D{generate(n={}){let{gender:e=null}=n,t="ABCDEFGHJKLMNPQRSTUVXYWZIO",i=t[this.randomInt(0,25)]+(e||this.randomInt(1,2))+this.randomDigits(7);return i+he.calculateTwidChecksum(i+"0")}},zo=class extends D{generate(){let n=this.randomInt(2,9)+this.randomDigits(10);return n+he.calculateVerhoeffChecksum(n)}},jo=class extends D{generate(n={}){let{prefix:e=null,birthYear:t=null}=n,i=["S","T"],o=e||i[this.randomInt(0,i.length-1)],a;t?a=t.toString().slice(-2)+this.randomDigits(5):a=this.randomDigits(7);let s=o+a;return s+he.calculateNricChecksum(s+"A")}},Uo=class extends D{generate(n={}){let{prefix:e=null}=n,t=["F","G"],i=(e||t[this.randomInt(0,t.length-1)])+this.randomDigits(7);return i+he.calculateNricChecksum(i+"A")}},Ho=class extends D{constructor(n={}){super(n),this.entityTypes=["P","C","T","F","A","B","G","J","L","H","K"]}generate(n={}){let{entityType:e=null,prefix:t=null}=n,i;return i=t&&t.length>=3?t.substring(0,3).toUpperCase():this.randomLetter()+this.randomLetter()+this.randomLetter(),i+(e||this.entityTypes[this.randomInt(0,this.entityTypes.length-1)])+this.randomLetter()+this.randomDigits(4)+this.randomLetter()}generateForIndividual(){return this.generate({entityType:"P"})}generateForCompany(){return this.generate({entityType:"C"})}generateForTrust(){return this.generate({entityType:"T"})}},$o=class extends D{generate(n={}){let{formatted:e=!0}=n,t;t=this.randomInt(0,1)?this.padZero(this.randomInt(1,665),3):this.padZero(this.randomInt(667,899),3);let i=this.padZero(this.randomInt(1,99),2),o=this.padZero(this.randomInt(1,9999),4);return e?`${t}-${i}-${o}`:t+i+o}},Go=class extends D{generate(n={}){let{formatted:e=!0}=n,t=this.randomDigits(8),i=0;for(let a=0;a<8;a++){let s=parseInt(t[a]);a%2==1&&(s*=2,s>9&&(s=Math.floor(s/10)+s%10)),i+=s}let o=t+(10-i%10)%10;return e?`${o.substring(0,3)} ${o.substring(3,6)} ${o.substring(6,9)}`:o}},Wo=class extends D{constructor(n={}){super(n),this.validFirstLetters="ACEGHJ-PR-TW-Z".replace(/-/g,"").split(""),this.validSecondLetters="ACEGHJ-NPR-TW-Z".replace(/-/g,"").split(""),this.invalidPrefixes=["BG","GB","NK","KN","TN","NT","ZZ"],this.suffixLetters=["A","B","C","D"]}generate(){let n;do n=this.validFirstLetters[this.randomInt(0,this.validFirstLetters.length-1)]+this.validSecondLetters[this.randomInt(0,this.validSecondLetters.length-1)];while(this.invalidPrefixes.includes(n));return n+this.randomDigits(6)+this.suffixLetters[this.randomInt(0,this.suffixLetters.length-1)]}},Xo=class extends D{generate(){let n;do n=this.randomDigits(9),n[0]==="0"&&(n=this.randomInt(1,9)+n.substring(1));while(!he.calculateBsnChecksum(n));return n}},Ko=class extends D{generate(n={}){let{formatted:e=!0}=n,t=this.randomDigits(9),[i,o]=he.calculateCpfChecksum(t),a=t+i+o;return e?`${a.substring(0,3)}.${a.substring(3,6)}.${a.substring(6,9)}-${a.substring(9,11)}`:a}},Zo=class extends D{generate(n={}){let{formatted:e=!0}=n,t=this.randomInt(7,8),i=this.randomDigits(t),o=he.calculateRutChecksum(i);return e?i.length===7?`${i.substring(0,1)}.${i.substring(1,4)}.${i.substring(4,7)}-${o}`:`${i.substring(0,2)}.${i.substring(2,5)}.${i.substring(5,8)}-${o}`:i+o}},Yo=class extends D{generate(n={}){let{formatted:e=!0,gender:t=null}=n,i;i=t==="male"?["20","23","24"][this.randomInt(0,2)]:t==="female"?"27":["20","23","24","27"][this.randomInt(0,3)];let o=i+this.randomDigits(8),a=o+he.calculateCuilChecksum(o);return e?`${a.substring(0,2)}-${a.substring(2,10)}-${a.substring(10,11)}`:a}},qo=class extends D{generate(n={}){let{isCompany:e=!1}=n,t=e?4:3,i="";for(let o=0;o<t;o++)i+=this.randomLetter();return i+this.padZero(this.randomInt(50,99),2)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(1,28),2)+(this.randomLetter()+this.randomInt(0,9))+this.randomLetter()}},Qo=class extends D{generate(n={}){let{formatted:e=!0,birthYear:t=null}=n,i=(t?t.toString().slice(-2):this.padZero(this.randomInt(0,99),2))+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(1,28),2)+this.randomDigits(3),o=0;for(let s=0;s<9;s++){let l=parseInt(i[s]);s%2==1&&(l*=2,l>9&&(l=Math.floor(l/10)+l%10)),o+=l}let a=i+(10-o%10)%10;return e?`${a.substring(0,6)}-${a.substring(6,10)}`:a}},Jo=class extends D{generate(n={}){let{birthDate:e=null}=n,t;if(e){let a=new Date(e);t=this.padZero(a.getDate(),2)+this.padZero(a.getMonth()+1,2)+a.getFullYear().toString().slice(-2)}else t=this.padZero(this.randomInt(1,28),2)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(0,99),2);let i=[3,7,6,1,8,9,4,5,2],o=[5,4,3,2,7,6,5,4,3,2];for(let a=0;a<100;a++){let s=t+this.randomDigits(3),l=(11-[...s].reduce((g,x,y)=>g+Number(x)*i[y],0)%11)%11;if(l===10)continue;let c=s+l,u=(11-[...c].reduce((g,x,y)=>g+Number(x)*o[y],0)%11)%11;if(u!==10)return c+u}throw new Error("Unable to generate a valid Norwegian Personalnummer")}},ea=class extends D{generate(n={}){let{formatted:e=!0,birthDate:t=null}=n,i,o,a;if(t){let l=new Date(t);i=this.padZero(l.getDate(),2)+this.padZero(l.getMonth()+1,2)+l.getFullYear().toString().slice(-2)}else i=this.padZero(this.randomInt(1,28),2)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(0,99),2);let s=0;do{o=i+this.randomDigits(3)+this.randomInt(0,9);let l=[4,3,2,7,6,5,4,3,2,1];a=0;for(let c=0;c<10;c++)a+=parseInt(o[c])*l[c];s++}while(a%11!=0&&s<100);return e?`${o.substring(0,6)}-${o.substring(6,10)}`:o}},ta=class extends D{generate(n={}){let{birthDate:e=null,gender:t=null}=n,i;if(e){let c=new Date(e),u=c.getFullYear(),g=c.getMonth()+1,x=this.padZero(c.getDate(),2);u>=1800&&u<=1899?g+=80:u>=2e3&&u<=2099?g+=20:u>=2100&&u<=2199?g+=40:u>=2200&&u<=2299&&(g+=60),i=u.toString().slice(-2)+this.padZero(g,2)+x}else i=this.padZero(this.randomInt(0,99),2)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(1,28),2);let o=this.randomDigits(4);t==="male"?o=o.slice(0,3)+(parseInt(o[3])%2==0?parseInt(o[3])+1:o[3]):t==="female"&&(o=o.slice(0,3)+(parseInt(o[3])%2==1?parseInt(o[3])-1:o[3]));let a=i+o,s=[1,3,7,9,1,3,7,9,1,3],l=0;for(let c=0;c<10;c++)l+=parseInt(a[c])*s[c];return a+(10-l%10)%10}},na=class extends D{generate(n={}){let{birthDate:e=null,gender:t=null,county:i=null}=n,o,a;if(o=t==="male"?this.randomInt(0,1)?"1":"3":t==="female"?this.randomInt(0,1)?"2":"4":this.randomInt(1,4).toString(),e){let g=new Date(e);a=g.getFullYear().toString().slice(-2)+this.padZero(g.getMonth()+1,2)+this.padZero(g.getDate(),2)}else a=this.padZero(this.randomInt(0,99),2)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(1,28),2);let s=o+a+(i||this.padZero(this.randomInt(1,52),2))+this.padZero(this.randomInt(1,999),3),l=[2,7,9,1,4,6,3,5,8,2,7,9],c=0;for(let g=0;g<12;g++)c+=parseInt(s[g])*l[g];let u=c%11;return u===10&&(u=1),s+u}},ia=class extends D{generate(){let n,e=0;do n=this.randomDigits(8),e++;while(!this.isValidTfn(n)&&e<100);return n}isValidTfn(n){let e=[1,4,3,7,5,8,6,9,10],t=0;for(let o=0;o<8;o++)t+=parseInt(n[o])*e[o];let i=t%11;return i===0||i===1}},ra=class extends D{generate(){let n,e=0;do n=this.randomDigits(8),e++;while(!this.isValidIrd(n)&&e<100);return n+this.calculateCheckDigit(n)}calculateCheckDigit(n){let e=[3,2,7,6,5,4,3,2],t=0;for(let o=0;o<8;o++)t+=parseInt(n[o])*e[o];let i=t%11;return i===0?"0":i===1?null:(11-i).toString()}isValidIrd(n){return this.calculateCheckDigit(n)!==null}},oa=class extends D{generate(){let n=this.randomDigits(11),e=[6,5,4,3,2,7,6,5,4,3,2],t=0;for(let o=0;o<11;o++)t+=parseInt(n[o])*e[o];let i=t%11;return n+(i<=1?0:11-i)}},aa=class extends D{generate(n={}){let{formatted:e=!0,birthDate:t=null}=n,i;if(t){let c=new Date(t);i=c.getFullYear().toString().slice(-2)+this.padZero(c.getMonth()+1,2)+this.padZero(c.getDate(),2)}else i=this.padZero(this.randomInt(0,99),2)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(1,28),2);let o=i+this.randomDigits(6),a=[2,3,4,5,6,7,8,9,2,3,4,5],s=0;for(let c=0;c<12;c++)s+=parseInt(o[c])*a[c];let l=o+(11-s%11)%10;return e?`${l.substring(0,6)}-${l.substring(6,13)}`:l}},sa=class extends D{generate(n={}){let{birthDate:e=null,gender:t=null}=n,i=["110101","310101","440101","500101","120101"],o=i[this.randomInt(0,i.length-1)],a;if(e){let u=new Date(e);a=u.getFullYear()+this.padZero(u.getMonth()+1,2)+this.padZero(u.getDate(),2)}else a=this.randomInt(1950,2005)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(1,28),2);let s,l=this.randomDigits(2);s=t==="male"?2*this.randomInt(0,4)+1:t==="female"?2*this.randomInt(0,4):this.randomInt(0,9),l+=s;let c=o+a+l;return c+this.calculateCheckDigit(c)}calculateCheckDigit(n){let e=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],t=0;for(let i=0;i<17;i++)t+=parseInt(n[i])*e[i];return["1","0","X","9","8","7","6","5","4","3","2"][t%11]}},la=class extends D{generate(){let n=this.randomDigits(12),e=0;for(let t=0;t<12;t++)e+=parseInt(n[t])*(13-t);return n+(11-e%11)%10}},da=class extends D{generate(n={}){let{formatted:e=!0,birthDate:t=null}=n,i;if(t){let s=new Date(t);i=s.getFullYear().toString().slice(-2)+this.padZero(s.getMonth()+1,2)+this.padZero(s.getDate(),2)}else i=this.padZero(this.randomInt(0,99),2)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(1,28),2);let o=["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16"],a=i+o[this.randomInt(0,o.length-1)]+this.randomDigits(4);return e?`${a.substring(0,6)}-${a.substring(6,8)}-${a.substring(8,12)}`:a}},ca=class extends D{generate(n={}){let{formatted:e=!0}=n,t=this.randomDigits(11),i=0,o=!1;for(let s=t.length-1;s>=0;s--){let l=parseInt(t[s]);o&&(l*=2,l>9&&(l=l%10+1)),i+=l,o=!o}let a=t+(10-i%10)%10;return e?`${a.substring(0,4)}-${a.substring(4,11)}-${a.substring(11,12)}`:a}},ua=class extends D{generate(n={}){let{birthYear:e=null,gender:t=null}=n,i=["001","002","004","006","008","010","011","012","014","015"],o=i[this.randomInt(0,i.length-1)],a;return a=t==="male"?this.randomInt(0,1)?"0":"2":t==="female"?this.randomInt(0,1)?"1":"3":this.randomInt(0,3).toString(),o+a+(e?e.toString().slice(-2):this.padZero(this.randomInt(0,99),2))+this.randomDigits(6)}},ma=class extends D{generate(n={}){let{birthDate:e=null,gender:t=null}=n,i=["11","12","13","14","15","16","17","18","19","21"],o=i[this.randomInt(0,i.length-1)],a=this.padZero(this.randomInt(1,99),2),s=this.padZero(this.randomInt(1,99),2),l;if(e){let c=new Date(e),u=c.getDate();t==="female"&&(u+=40);let g=this.padZero(c.getMonth()+1,2),x=c.getFullYear().toString().slice(-2);l=this.padZero(u,2)+g+x}else{let c=this.randomInt(1,31);(t==="female"||t===null&&this.randomInt(0,1))&&(c+=40);let u=this.padZero(this.randomInt(1,12),2),g=this.padZero(this.randomInt(0,99),2);l=this.padZero(c,2)+u+g}return o+a+s+l+this.randomDigits(4)}},pa=class extends D{generate(n={}){let{birthDate:e=null,gender:t=null}=n,i,o;if(e){let c=new Date(e);i=c.getFullYear().toString().slice(-2)+this.padZero(c.getMonth()+1,2)+this.padZero(c.getDate(),2)}else i=this.padZero(this.randomInt(0,99),2)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(1,28),2);o=t==="male"?this.randomInt(5,9):t==="female"?this.randomInt(0,4):this.randomInt(0,9);let a=i+o+this.randomDigits(3)+this.randomInt(0,1)+this.randomInt(8,9),s=0,l=!1;for(let c=a.length-1;c>=0;c--){let u=parseInt(a[c]);l&&(u*=2,u>9&&(u=u%10+1)),s+=u,l=!l}return a+(10-s%10)%10}},fa=class extends D{generate(n={}){let{birthDate:e=null}=n,t;if(e){let i=new Date(e),o=i.getFullYear();t=(o>=2e3?"3":"2")+o.toString().slice(-2)+this.padZero(i.getMonth()+1,2)+this.padZero(i.getDate(),2)}else t=(this.randomInt(0,1)?"2":"3")+this.padZero(this.randomInt(0,99),2)+this.padZero(this.randomInt(1,12),2)+this.padZero(this.randomInt(1,28),2);return t+this.padZero(this.randomInt(1,35),2)+this.randomDigits(5)}},ha=class extends D{generate(){let n=this.randomDigits(10),e=[3,7,3,7,3,7,3,7,3,7],t=0;for(let i=0;i<10;i++)t+=parseInt(n[i])*e[i];return n+t%10}},ga=class extends D{generate(){let n=this.randomInt(7,8);return this.randomInt(1,9)+this.randomDigits(n-1)}},ba=class extends D{generate(){let n=this.randomDigits(9),e=0,t=!1;for(let i=n.length-1;i>=0;i--){let o=parseInt(n[i]);t&&(o*=2,o>9&&(o=o%10+1)),e+=o,t=!t}return`GHA-${n}-${(10-e%10)%10}`}},ya=class extends D{generate(n={}){let{gender:e=null,birthYear:t=null}=n,i;i=e==="male"?"1":e==="female"?"2":this.randomInt(1,2).toString();let o=["01","02","06","13","33","59","69","75","92","93"],a=i+(t?t.toString().slice(-2):this.padZero(this.randomInt(0,99),2))+this.padZero(this.randomInt(1,12),2)+o[this.randomInt(0,o.length-1)]+this.padZero(this.randomInt(1,999),3)+this.padZero(this.randomInt(1,999),3),s=parseInt(a,10)%97;return a+this.padZero(97-s,2)}},va=class extends D{generate(){let n,e=0;do{let t=this.randomDigits(10),i=10;for(let a=0;a<10;a++){let s=(parseInt(t[a])+i)%10;s===0&&(s=10),i=2*s%11}let o=11-i;o===10&&(o=0),n=t+o,e++}while(!this.isValidStructure(n)&&e<100);return n}isValidStructure(n){let e={};for(let t of n.substring(0,10))e[t]=(e[t]||0)+1;for(let t of Object.values(e))if(t>3)return!1;return!0}},_a=class extends D{generate(n={}){let{lastName:e=null,firstName:t=null,birthDate:i=null,gender:o=null,birthPlace:a=null}=n,s=e?this.extractConsonants(e,3):this.randomLetter()+this.randomLetter()+this.randomLetter(),l=t?this.extractConsonants(t,3):this.randomLetter()+this.randomLetter()+this.randomLetter(),c;c=i?new Date(i).getFullYear().toString().slice(-2):this.padZero(this.randomInt(0,99),2);let u="ABCDEHLMPRST",g,x;if(i?g=u[new Date(i).getMonth()]:g=u[this.randomInt(0,11)],i){let C=new Date(i).getDate();o==="female"&&(C+=40),x=this.padZero(C,2)}else{let C=this.randomInt(1,31);(o==="female"||o===null&&this.randomInt(0,1))&&(C+=40),x=this.padZero(C,2)}let y=s+l+c+g+x+(a||"H"+this.padZero(this.randomInt(1,999),3));return y+this.calculateCheckDigit(y)}extractConsonants(n,e){let t=n.toUpperCase().replace(/[AEIOU\s]/g,""),i=n.toUpperCase().replace(/[^AEIOU]/g,""),o=t.substring(0,e);for(o.length<e&&(o+=i.substring(0,e-o.length));o.length<e;)o+="X";return o.substring(0,e)}calculateCheckDigit(n){let e={0:1,1:0,2:5,3:7,4:9,5:13,6:15,7:17,8:19,9:21,A:1,B:0,C:5,D:7,E:9,F:13,G:15,H:17,I:19,J:21,K:2,L:4,M:18,N:20,O:11,P:3,Q:6,R:8,S:12,T:14,U:16,V:10,W:22,X:25,Y:24,Z:23},t={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:0,B:1,C:2,D:3,E:4,F:5,G:6,H:7,I:8,J:9,K:10,L:11,M:12,N:13,O:14,P:15,Q:16,R:17,S:18,T:19,U:20,V:21,W:22,X:23,Y:24,Z:25},i=0;for(let o=0;o<15;o++){let a=n[o];i+=o%2==0?e[a]:t[a]}return"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i%26]}},xa=class extends D{generate(){let n=this.randomDigits(8);return n+"TRWAGMYFPDXBNJZSQVHLCKE"[parseInt(n)%23]}},Ca=class extends D{generate(n={}){let{formatted:e=!0}=n,t=this.randomDigits(8),i=0;for(let s=0;s<8;s++)i+=parseInt(t[s])*(9-s);let o=i%11,a=t+(o>=10?0:o)+(this.randomLetter()+this.randomLetter())+this.randomInt(0,9);return e?`${a.substring(0,8)} ${a.substring(8,9)} ${a.substring(9)}`:a}},Sa=class extends D{generate(n={}){let{formatted:e=!0}=n,t=this.randomDigits(4),i=this.randomDigits(6);return e?`${t} ${i}`:t+i}},wa=class extends D{generate(){let n=this.randomDigits(9),e=[-1,5,7,9,4,6,10,5,7],t=0;for(let o=0;o<9;o++)t+=parseInt(n[o])*e[o];let i=t%11;if(i>=10){let o=[7,1,3,5,8,2,4,6,9];t=0;for(let a=0;a<9;a++)t+=parseInt(n[a])*o[a];i=t%11,i>=10&&(i=0)}return n+i}},Da=class extends D{generate(){let n=this.randomInt(1,9)+this.randomDigits(8),e=0,t=0;for(let a=0;a<9;a++)a%2==0?e+=parseInt(n[a]):t+=parseInt(n[a]);let i=n+(7*e-t)%10,o=0;for(let a=0;a<10;a++)o+=parseInt(i[a]);return i+o%10}},Ea=class extends D{generate(){let n=this.randomDigits(8),e=0;for(let t=0;t<8;t++){let i=parseInt(n[t]);t%2==1&&(i*=2,i>9&&(i=Math.floor(i/10)+i%10)),e+=i}return n+(10-e%10)%10}},Ma=class extends D{generate(){let n=this.randomInt(1950,2010),e=this.randomDigits(7),t=n+e,i=0,o=!1;for(let a=t.length-1;a>=0;a--){let s=parseInt(t[a]);o&&(s*=2,s>9&&(s=s%10+1)),i+=s,o=!o}return`784-${n}-${e}-${(10-i%10)%10}`}},Ia=class extends D{generate(){let n=this.randomInt(1,2)+this.randomDigits(8),e=0,t=!1;for(let i=n.length-1;i>=0;i--){let o=parseInt(n[i]);t&&(o*=2,o>9&&(o=o%10+1)),e+=o,t=!t}return n+(10-e%10)%10}},ka=class extends D{generate(n={}){let{formatted:e=!0}=n,t=this.randomDigits(12),i=[6,5,4,3,2,7,6,5,4,3,2,7],o=0;for(let l=0;l<12;l++)o+=parseInt(t[l])*i[l];let a=o%11,s=t+(a<2?a:11-a);return e?`${s.substring(0,5)}-${s.substring(5,12)}-${s.substring(12,13)}`:s}},Na=class extends D{generate(n={}){let{length:e=10}=n;if(![10,13,17].includes(e))throw new Error("Bangladeshi NID length must be 10, 13, or 17 digits");return e===10?this.randomInt(1,9)+this.randomDigits(9):this.randomDigits(e)}},Aa=class extends D{generate(n={}){let{format:e="old"}=n;return e==="old"?this.randomDigits(9)+(this.randomInt(0,1)?"V":"X"):this.randomInt(1900,2100)+this.padZero(this.randomInt(1,366),3)+this.randomDigits(5)}},Oa=class extends D{generate(){let n=["BAMANA","DAPEIN","HLAING","INSEIN","KAMAYA","LANMAD","MAYANK","TAMANA","THAKIN","YANKIN"],e=["N","A","P"];return`${this.randomInt(1,14)}/${n[this.randomInt(0,n.length-1)]}(${e[this.randomInt(0,e.length-1)]})${this.randomDigits(6)}`}};var ul=class{constructor(){this.validators=new Map([["HKID",Ur],["TWID",Hr],["AADHAAR",$r],["NRIC",Gr],["FIN",Wr],["PAN",Xr],["SSN",Kr],["SIN",Zr],["NINO",Yr],["BSN",qr],["CPF",Qr],["RUT",Jr],["CUIL",eo],["RFC",to],["PERSONNUMMER",io],["PERSONALNUMMER",no],["CPR",ro],["PESEL",oo],["CNP",ao],["AUS",so],["NZ",lo],["JP",co],["KR",uo],["CN",mo],["TH",po],["MY",fo],["PH",ho],["VN",go],["ID",bo],["ZA",yo],["EG",vo],["NG",_o],["KE",xo],["GH",Co],["FR",So],["DE",wo],["IT",Do],["ES",Eo],["PT",Mo],["RU",Io],["UA",ko],["TR",No],["IL",Ao],["AR",Oo],["SA",To],["PK",Ro],["BD",Fo],["LK",Po],["MM",Lo]])}create(n){let e=this.validators.get(n?.toUpperCase());if(!e)throw new Error(`Unsupported ID type: ${n}`);return new e}register(n,e){this.validators.set(n.toUpperCase(),e)}getSupportedTypes(){return Array.from(this.validators.keys())}},ml=class{constructor(){this.generators=new Map([["HKID",Vo],["TWID",Bo],["AADHAAR",zo],["NRIC",jo],["FIN",Uo],["PAN",Ho],["SSN",$o],["SIN",Go],["NINO",Wo],["BSN",Xo],["CPF",Ko],["RUT",Zo],["CUIL",Yo],["RFC",qo],["PERSONNUMMER",Qo],["PERSONALNUMMER",Jo],["CPR",ea],["PESEL",ta],["CNP",na],["AUS",ia],["NZ",ra],["JP",oa],["KR",aa],["CN",sa],["TH",la],["MY",da],["PH",ca],["VN",ua],["ID",ma],["ZA",pa],["EG",fa],["NG",ha],["KE",ga],["GH",ba],["FR",ya],["DE",va],["IT",_a],["ES",xa],["PT",Ca],["RU",Sa],["UA",wa],["TR",Da],["IL",Ea],["AR",Ma],["SA",Ia],["PK",ka],["BD",Na],["LK",Aa],["MM",Oa]])}create(n,e={}){let t=this.generators.get(n?.toUpperCase());if(!t)throw new Error(`Unsupported ID type: ${n}`);return new t(e)}register(n,e){this.generators.set(n.toUpperCase(),e)}getSupportedTypes(){return Array.from(this.generators.keys())}},pl=class{constructor(){this.patterns=[{type:"HKID",pattern:/^[A-Z]{1,2}\d{6}[A-Z0-9]$/i},{type:"TWID",pattern:/^[A-Z][12]\d{8}$/i},{type:"AADHAAR",pattern:/^\d{4}\s?\d{4}\s?\d{4}$/},{type:"NRIC",pattern:/^[ST]\d{7}[A-Z]$/i},{type:"FIN",pattern:/^[FG]\d{7}[A-Z]$/i},{type:"PAN",pattern:/^[A-Z]{5}\d{4}[A-Z]$/i},{type:"SSN",pattern:/^\d{3}-?\d{2}-?\d{4}$/},{type:"SIN",pattern:/^\d{3}[\s-]?\d{3}[\s-]?\d{3}$/},{type:"NINO",pattern:/^[A-CEGHJ-PR-TW-Z][A-CEGHJ-NPR-TW-Z]\d{6}[A-D]$/i},{type:"BSN",pattern:/^\d{9}$/},{type:"CPF",pattern:/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/},{type:"RUT",pattern:/^\d{1,2}\.\d{3}\.\d{3}-[\dK]$/i},{type:"CUIL",pattern:/^\d{2}-?\d{8}-?\d$/},{type:"RFC",pattern:/^[A-Z&Ñ]{3,4}\d{6}[A-Z\d]{3}$/i},{type:"PERSONNUMMER",pattern:/^\d{6}-?\d{4}$/},{type:"PERSONALNUMMER",pattern:/^\d{10}$/},{type:"CPR",pattern:/^\d{6}-?\d{4}$/},{type:"PESEL",pattern:/^\d{11}$/},{type:"CNP",pattern:/^\d{13}$/},{type:"AUS",pattern:/^\d{8,9}$/},{type:"NZ",pattern:/^\d{8,9}$/},{type:"JP",pattern:/^\d{12}$/},{type:"KR",pattern:/^\d{6}-?\d{7}$/},{type:"CN",pattern:/^\d{17}[\dX]$/i},{type:"TH",pattern:/^\d{13}$/},{type:"MY",pattern:/^\d{6}-?\d{2}-?\d{4}$/},{type:"PH",pattern:/^\d{4}-?\d{7}-?\d$/},{type:"VN",pattern:/^\d{12}$/},{type:"ID",pattern:/^\d{16}$/},{type:"ZA",pattern:/^\d{13}$/},{type:"EG",pattern:/^\d{14}$/},{type:"NG",pattern:/^\d{11}$/},{type:"KE",pattern:/^\d{7,8}$/},{type:"GH",pattern:/^GHA-\d{9}-\d$/i},{type:"FR",pattern:/^\d{13}$/},{type:"DE",pattern:/^\d{11}$/},{type:"IT",pattern:/^[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]$/i},{type:"ES",pattern:/^\d{8}[A-Z]$/i},{type:"PT",pattern:/^\d{8}\s?\d{1}\s?[A-Z]{2}\d{1}$/i},{type:"RU",pattern:/^\d{4}\s?\d{6}$/},{type:"UA",pattern:/^\d{10}$/},{type:"TR",pattern:/^\d{11}$/},{type:"IL",pattern:/^\d{9}$/},{type:"AR",pattern:/^784-\d{4}-\d{7}-\d$/},{type:"SA",pattern:/^[12]\d{9}$/},{type:"PK",pattern:/^\d{5}-?\d{7}-?\d$/},{type:"BD",pattern:/^\d{10}|\d{13}|\d{17}$/},{type:"LK",pattern:/^\d{9}[VX]|\d{12}$/i},{type:"MM",pattern:/^\d{1,2}\/[A-Z]{6}\([A-Z]\)\d{6}$/i}]}detect(n){if(!n||typeof n!="string")return null;let e=n.trim();for(let{type:t,pattern:i}of this.patterns)if(i.test(e))return t;return null}addPattern(n,e){this.patterns.push({type:n.toUpperCase(),pattern:e})}},Ta=class{constructor(){this.validatorFactory=new ul,this.generatorFactory=new ml,this.detector=new pl}validate(n,e=null){let t=e||this.detector.detect(n);return t?this.validatorFactory.create(t).validate(n):{isValid:!1,message:"Unable to detect ID type",details:{}}}generate(n,e={}){let a=e,{rng:t}=a,i=yl(a,["rng"]),o=t===void 0?{}:{rng:t};return this.generatorFactory.create(n,o).generate(i)}detectType(n){return this.detector.detect(n)}getSupportedTypes(){return this.validatorFactory.getSupportedTypes()}};var Ra="nc-preferences";function Gf(){return typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}function fl(){let r={theme:Gf(),tools:{}};if(typeof window>"u")return r;try{let n=window.localStorage.getItem(Ra);if(n){let t=JSON.parse(n),i=t.theme==="dark"||t.theme==="light"?t.theme:r.theme,o=t.tools&&typeof t.tools=="object"&&!Array.isArray(t.tools)?t.tools:{};return{theme:i,tools:o}}let e=window.localStorage.getItem("nc-theme")??window.localStorage.getItem("nc-portfolio-theme");if(e==="dark"||e==="light")return{theme:e,tools:{}}}catch(n){}return r}function Wf(r){if(!(typeof window>"u"))try{window.localStorage.setItem(Ra,JSON.stringify(r))}catch(n){}}function Fa(){return fl().theme}function In(r){typeof document>"u"||(document.documentElement.dataset.theme=r,document.documentElement.classList.toggle("dark",r==="dark"))}function hl(r){let n=fl();n.theme=r,Wf(n),In(r)}function gl(r){if(typeof window>"u")return()=>{};let n=e=>{if(e.key!==Ra)return;let t=fl().theme;In(t),r(t)};return window.addEventListener("storage",n),()=>window.removeEventListener("storage",n)}var bl=[{slug:"json-formatter",name:"JSON Formatter & Validator",description:"Format, minify, validate, diff, and inspect JSON locally.",category:"Data & Formatters",href:"/proj/json-formatter/"},{slug:"csv-viewer",name:"CSV Viewer",description:"Search, sort, filter, and inspect CSV/TSV files.",category:"Data & Formatters",href:"/proj/csv-viewer/"},{slug:"regex-tester",name:"Regex Tester",description:"Test JavaScript regular expressions with highlights and groups.",category:"Data & Formatters",href:"/proj/regex-tester/"},{slug:"base64-converter",name:"Base64 Encoder & Decoder",description:"Encode or decode text and local files with Base64.",category:"Encoders & Decoders",href:"/proj/base64-converter/"},{slug:"url-encoder",name:"URL Encoder & Decoder",description:"Encode URL text and inspect query parameters.",category:"Encoders & Decoders",href:"/proj/url-encoder/"},{slug:"uuid-generator",name:"UUID Generator",description:"Generate UUIDs locally in single or batch mode.",category:"Generators & Security",href:"/proj/uuid-generator/"},{slug:"password-generator",name:"Password Generator",description:"Generate strong passwords using Web Crypto.",category:"Generators & Security",href:"/proj/password-generator/"},{slug:"id-generator",name:"ID Generator",description:"Generate and validate supported ID formats.",category:"Generators & Security",href:"/proj/id-generator/"},{slug:"word-counter",name:"Word & Character Counter",description:"Count words, characters, lines, and reading time.",category:"Text & Writing",href:"/proj/word-counter/"},{slug:"text-cleaner",name:"Text Cleaner",description:"Tidy whitespace, duplicate lines, and letter case.",category:"Text & Writing",href:"/proj/text-cleaner/"},{slug:"text-diff",name:"Text Diff Checker",description:"Compare two texts with line and word highlights.",category:"Text & Writing",href:"/proj/text-diff/"},{slug:"lorem-ipsum",name:"Lorem Ipsum Generator",description:"Generate placeholder text by word, sentence, or paragraph.",category:"Text & Writing",href:"/proj/lorem-ipsum/"},{slug:"markdown-previewer",name:"Markdown Previewer",description:"Write Markdown and preview safely in real time.",category:"Text & Writing",href:"/proj/markdown-previewer/"},{slug:"css-gradient-builder",name:"CSS Gradient Builder",description:"Build linear, radial, and conic gradients with live CSS.",category:"Design & CSS",href:"/proj/css-gradient-builder/"},{slug:"color-contrast-checker",name:"Color Contrast Checker",description:"Check foreground/background contrast against WCAG 2.2.",category:"Design & CSS",href:"/proj/color-contrast-checker/"},{slug:"image-resizer",name:"Image Resizer & Compressor",description:"Resize, crop, compress, and convert local images.",category:"Image & Media",href:"/proj/image-resizer/"},{slug:"unit-converter",name:"Unit Converter",description:"Convert measurements and currencies locally.",category:"Calculators & Converters",href:"/proj/unit-converter/"},{slug:"percentage-calculator",name:"Percentage & Tip Calculator",description:"Calculate discounts, tax, tips, splits, and percent change.",category:"Calculators & Converters",href:"/proj/percentage-calculator/"},{slug:"date-timestamp-converter",name:"Date & Timestamp Converter",description:"Convert Unix timestamps, dates, and time zones.",category:"Calculators & Converters",href:"/proj/date-timestamp-converter/"}];var Xf=["paletteSearch"],Kf=(r,n)=>n.slug;function Zf(r,n){if(r&1){let e=je();I(0,"button",17),pt("click",function(){pe(e);let i=R();return fe(i.clearSearch.emit())}),p(1," \xD7 "),T()}}function Yf(r,n){r&1&&p(0),r&2&&Oe(" ",n.name," ")}function qf(r,n){r&1&&p(0," No available tools match that search. ")}function Qf(r,n){if(r&1){let e=je();I(0,"li")(1,"a",18),pt("mouseenter",function(){let i=pe(e).$index,o=R(2);return fe(o.selectedIndexChange.emit(i))})("click",function(){pe(e);let i=R(2);return fe(i.close.emit())}),I(2,"span",19),p(3),T(),I(4,"span",20)(5,"span",21),p(6),I(7,"span"),p(8),T()(),I(9,"span",22),p(10),T()(),I(11,"span",23),p(12,"\u203A"),T()()()}if(r&2){let e=n.$implicit,t=n.$index,i=R(2);b(),B("selected",t===i.selectedIndex()),et("href",e.href,It),b(),B("group-generators",e.group==="generators"||e.category==="Generators & Security")("group-encoders",e.group==="encoders"||e.category==="Encoders & Decoders")("group-data",e.group==="data"||e.category==="Data & Formatters")("group-text",e.group==="text"||e.category==="Text & Writing")("group-design",e.group==="design"||e.category==="Design & CSS")("group-calculators",e.group==="calculators"||e.category==="Calculators & Converters")("group-image",e.group==="image"||e.category==="Image & Media"),b(),Oe(" ",e.group??e.category," "),b(3),Oe(" ",e.name," "),b(2),se(e.category),b(2),Oe(" ",e.description," ")}}function Jf(r,n){if(r&1&&(I(0,"ul",13),ut(1,Qf,13,21,"li",null,Kf),T()),r&2){let e=R();b(),mt(e.items())}}function eh(r,n){r&1&&(I(0,"p",14),p(1,"No available tools match that search."),T())}var kn=class r{items=Te.required();indexedCount=Te.required();query=Te.required();selectedIndex=Te.required();close=zt();clearSearch=zt();queryChange=zt();selectedIndexChange=zt();paletteSearch;focusSearch(){this.paletteSearch?.nativeElement.focus()}updateQuery(n){let e=n.target;e instanceof HTMLInputElement&&this.queryChange.emit(e.value)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=z({type:r,selectors:[["nc-tool-command-palette"]],viewQuery:function(e,t){if(e&1&&Fe(Xf,5),e&2){let i;K(i=Z())&&(t.paletteSearch=i.first)}},inputs:{items:[1,"items"],indexedCount:[1,"indexedCount"],query:[1,"query"],selectedIndex:[1,"selectedIndex"]},outputs:{close:"close",clearSearch:"clearSearch",queryChange:"queryChange",selectedIndexChange:"selectedIndexChange"},decls:39,vars:7,consts:[["paletteSearch",""],["tabindex","-1",1,"palette-overlay",3,"click","keydown.escape"],["role","dialog","aria-modal","true","aria-labelledby","command-palette-title",1,"command-palette",3,"click","keydown.escape"],[1,"palette-search"],["aria-hidden","true",1,"palette-search-icon"],["for","command-palette-search",1,"palette-visually-hidden"],["id","command-palette-search","type","search","autocomplete","off","placeholder","Search tools...",3,"input","value"],["type","button","aria-label","Clear search",1,"palette-close"],["type","button","aria-label","Close command palette",1,"palette-close",3,"click"],[1,"palette-results-heading"],["id","command-palette-title"],["aria-live","polite"],["aria-live","polite","aria-atomic","true",1,"palette-visually-hidden"],[1,"palette-results"],[1,"palette-empty"],[1,"palette-help"],[1,"palette-indexed"],["type","button","aria-label","Clear search",1,"palette-close",3,"click"],[1,"palette-result",3,"mouseenter","click","href"],["aria-hidden","true",1,"palette-tool-icon"],[1,"palette-result-copy"],[1,"palette-result-title"],[1,"palette-result-description"],["aria-hidden","true",1,"palette-result-arrow"]],template:function(e,t){if(e&1&&(I(0,"div",1),pt("click",function(){return t.close.emit()})("keydown.escape",function(){return t.close.emit()}),I(1,"section",2),pt("click",function(o){return o.stopPropagation()})("keydown.escape",function(){return t.close.emit()}),I(2,"div",3)(3,"span",4),p(4,"\u2315"),T(),I(5,"label",5),p(6," Search available tools "),T(),I(7,"input",6,0),pt("input",function(o){return t.updateQuery(o)}),T(),G(9,Zf,2,0,"button",7),I(10,"button",8),pt("click",function(){return t.close.emit()}),p(11," Esc "),T()(),I(12,"div",9)(13,"h2",10),p(14,"Quick navigation"),T(),I(15,"p",11),p(16),T()(),I(17,"p",12),G(18,Yf,1,1)(19,qf,1,0),T(),G(20,Jf,3,0,"ul",13)(21,eh,2,0,"p",14),I(22,"div",15)(23,"span")(24,"kbd"),p(25,"\u2191"),T(),I(26,"kbd"),p(27,"\u2193"),T(),p(28," navigate"),T(),I(29,"span")(30,"kbd"),p(31,"Enter"),T(),p(32," open"),T(),I(33,"span")(34,"kbd"),p(35,"Esc"),T(),p(36," close"),T(),I(37,"span",16),p(38),T()()()()),e&2){let i;b(7),et("value",t.query()),b(2),W(t.query()?9:-1),b(7),ed(" ",t.items().length," ",t.items().length===1?"match":"matches"," "),b(2),W((i=t.items()[t.selectedIndex()])?18:19,i),b(2),W(t.items().length>0?20:21),b(18),Oe("",t.indexedCount()," tools indexed")}},styles:['[_nghost-%COMP%]{--%NS%palette-border: #e2e8f0;--%NS%palette-help: #f8fafc;--%NS%palette-kbd: #475569;--%NS%palette-muted: #64748b;--%NS%palette-surface: #ffffff;--%NS%palette-text: #0f172a;--%NS%palette-well: #f1f5f9;display:contents}[data-theme="dark"][_nghost-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]{--%NS%palette-border: #374151;--%NS%palette-help: #1f2937;--%NS%palette-kbd: #e5e7eb;--%NS%palette-muted: #9ca3af;--%NS%palette-surface: #111827;--%NS%palette-text: #f9fafb;--%NS%palette-well: #1f2937}.palette-overlay[_ngcontent-%COMP%]{align-items:flex-start;background:#0f172a73;display:flex;inset:0;justify-content:center;overflow-y:auto;padding:min(16vh,132px) 20px 24px;position:fixed;z-index:1000}.command-palette[_ngcontent-%COMP%]{background:var(--%NS%palette-surface);border:1px solid var(--%NS%palette-border);border-radius:12px;box-shadow:0 24px 60px #0f172a3d;color:var(--%NS%palette-text);max-height:72vh;max-width:600px;overflow:hidden;width:100%}.palette-search[_ngcontent-%COMP%]{align-items:center;border-bottom:1px solid var(--%NS%palette-border);display:flex;gap:12px;min-height:62px;padding:0 18px}.palette-search-icon[_ngcontent-%COMP%]{color:var(--%NS%palette-muted);font-size:23px}.palette-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{background:transparent;border:0;color:inherit;flex:1;font:inherit;min-width:0;outline:0}.palette-close[_ngcontent-%COMP%], .palette-help[_ngcontent-%COMP%]   kbd[_ngcontent-%COMP%]{background:var(--%NS%palette-well);border:1px solid var(--%NS%palette-border);border-radius:4px;color:var(--%NS%palette-muted);font:inherit;padding:3px 6px}.palette-close[_ngcontent-%COMP%]{cursor:pointer;font-size:11px}.palette-results-heading[_ngcontent-%COMP%]{align-items:center;color:var(--%NS%palette-muted);display:flex;font-size:12px;justify-content:space-between;padding:15px 18px 8px}.palette-results-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .palette-results-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font:inherit;margin:0}.palette-results[_ngcontent-%COMP%]{list-style:none;margin:0;max-height:calc(72vh - 144px);overflow-y:auto;padding:0 8px 8px}.palette-result[_ngcontent-%COMP%]{align-items:center;border-radius:8px;color:inherit;display:flex;gap:12px;min-height:58px;padding:8px 10px;text-decoration:none}.palette-result[_ngcontent-%COMP%]:hover, .palette-result.selected[_ngcontent-%COMP%]{background:var(--%NS%palette-well)}.palette-tool-icon[_ngcontent-%COMP%]{align-items:center;border-radius:7px;display:flex;flex:0 0 36px;font-size:0;height:36px;justify-content:center}.palette-tool-icon[_ngcontent-%COMP%]:after{color:#4f46e5;content:"\\2022";font-size:22px}.palette-tool-icon.group-generators[_ngcontent-%COMP%]{background:#ecfdf5}.palette-tool-icon.group-generators[_ngcontent-%COMP%]:after{color:#047857}.palette-tool-icon.group-encoders[_ngcontent-%COMP%]{background:#eff6ff}.palette-tool-icon.group-encoders[_ngcontent-%COMP%]:after{color:#1d4ed8}.palette-tool-icon.group-data[_ngcontent-%COMP%]{background:#eef2ff}.palette-tool-icon.group-data[_ngcontent-%COMP%]:after{color:#4338ca}.palette-tool-icon.group-text[_ngcontent-%COMP%]{background:#fffbeb}.palette-tool-icon.group-text[_ngcontent-%COMP%]:after{color:#b45309}.palette-tool-icon.group-design[_ngcontent-%COMP%]{background:#fdf2f8}.palette-tool-icon.group-design[_ngcontent-%COMP%]:after{color:#be185d}.palette-tool-icon.group-calculators[_ngcontent-%COMP%]{background:#ecfeff}.palette-tool-icon.group-calculators[_ngcontent-%COMP%]:after{color:#0e7490}.palette-tool-icon.group-image[_ngcontent-%COMP%]{background:#fff7ed}.palette-tool-icon.group-image[_ngcontent-%COMP%]:after{color:#c2410c}.palette-result-copy[_ngcontent-%COMP%]{display:grid;flex:1;gap:3px;min-width:0}.palette-result-title[_ngcontent-%COMP%]{align-items:center;display:flex;font-size:13px;font-weight:600;gap:8px}.palette-result-title[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{background:var(--%NS%palette-well);border-radius:4px;color:var(--%NS%palette-muted);font-size:10px;font-weight:500;padding:2px 5px}.palette-result-description[_ngcontent-%COMP%]{color:var(--%NS%palette-muted);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.palette-result-arrow[_ngcontent-%COMP%]{color:#94a3b8;font-size:21px}.palette-empty[_ngcontent-%COMP%]{color:var(--%NS%palette-muted);font-size:13px;margin:0;padding:12px 18px 24px}.palette-help[_ngcontent-%COMP%]{align-items:center;background:var(--%NS%palette-help);border-top:1px solid var(--%NS%palette-border);color:var(--%NS%palette-muted);display:flex;flex-wrap:wrap;font-size:11px;gap:14px;padding:11px 16px}.palette-help[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{align-items:center;display:inline-flex;gap:4px}.palette-help[_ngcontent-%COMP%]   kbd[_ngcontent-%COMP%]{color:var(--%NS%palette-kbd);font-size:10px}.palette-indexed[_ngcontent-%COMP%]{margin-left:auto}.palette-visually-hidden[_ngcontent-%COMP%]{clip:rect(0,0,0,0);clip-path:inset(50%);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}@media(max-width:600px){.palette-overlay[_ngcontent-%COMP%]{padding:8vh 12px 20px}.command-palette[_ngcontent-%COMP%]{max-height:80vh}.palette-results[_ngcontent-%COMP%]{max-height:calc(80vh - 144px)}}']})};var xi=class r{static \u0275fac=function(e){return new(e||r)};static \u0275cmp=z({type:r,selectors:[["nc-tool-footer"]],decls:20,vars:0,consts:[["id","about",1,"site-footer"],[1,"footer-main"],["href","#top","aria-label","Nibble Codes home",1,"brand","footer-brand"],["src","/assets/logo150x45-f9e758.png","srcset",`
          /assets/logo150x45-f9e758.png 1x,
          /assets/logo300x90-fa769f.png 2x
        `,"alt","Nibble Codes","width","150","height","45"],["aria-label","About and legal pages",1,"footer-links"],["href","/about/"],["href","/privacy-policy/"],["href","/terms/"],["href","#top",1,"back-to-top"],[1,"footer-bottom"]],template:function(e,t){e&1&&(I(0,"footer",0)(1,"div",1)(2,"a",2),Be(3,"img",3),T(),I(4,"p"),p(5," Small, useful tools for everyday work. Each utility is built to do one job clearly, with your privacy in mind. "),T(),I(6,"nav",4)(7,"a",5),p(8,"About"),T(),I(9,"a",6),p(10,"Privacy Policy"),T(),I(11,"a",7),p(12,"Terms"),T()(),I(13,"a",8),p(14,"Back to top \u2191"),T()(),I(15,"div",9)(16,"span"),p(17,"\xA9 2026 Nibble Codes"),T(),I(18,"span"),p(19,"All utilities run locally in your browser."),T()()())},styles:['[_nghost-%COMP%]{display:block;padding:0 24px}.site-footer[_ngcontent-%COMP%]{border-top:1px solid #e2e8f0;color:#64748b;padding:22px 0 18px}.footer-main[_ngcontent-%COMP%], .footer-bottom[_ngcontent-%COMP%]{align-items:center;display:flex;justify-content:space-between}.brand[_ngcontent-%COMP%]{align-items:center;color:#0f172a;display:inline-flex;flex:0 0 auto;gap:10px;text-decoration:none}.brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{display:block;height:auto;width:105px}.footer-main[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]{font-size:11px;line-height:1.6;margin:0 20px;max-width:480px;text-align:center}.footer-links[_ngcontent-%COMP%]{align-items:center;display:flex;flex-wrap:wrap;gap:12px}.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .back-to-top[_ngcontent-%COMP%]{color:#475569;font-size:11px;text-decoration:none;white-space:nowrap}.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .back-to-top[_ngcontent-%COMP%]:hover{color:#4f46e5}.back-to-top[_ngcontent-%COMP%]{flex:0 0 auto}.footer-bottom[_ngcontent-%COMP%]{border-top:1px solid #e2e8f0;font-size:10px;margin-top:18px;padding-top:14px}[data-theme="dark"][_nghost-%COMP%]   .site-footer[_ngcontent-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]   .site-footer[_ngcontent-%COMP%]{background:#0b0f19;border-color:#1f2937;color:#f9fafb}[data-theme="dark"][_nghost-%COMP%]   .brand[_ngcontent-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]   .brand[_ngcontent-%COMP%]{color:#f9fafb}[data-theme="dark"][_nghost-%COMP%]   .footer-main[_ngcontent-%COMP%] > p[_ngcontent-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]   .footer-main[_ngcontent-%COMP%] > p[_ngcontent-%COMP%], [data-theme="dark"][_nghost-%COMP%]   .footer-bottom[_ngcontent-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]   .footer-bottom[_ngcontent-%COMP%], [data-theme="dark"][_nghost-%COMP%]   .footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]   .footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], [data-theme="dark"][_nghost-%COMP%]   .back-to-top[_ngcontent-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]   .back-to-top[_ngcontent-%COMP%]{color:#9ca3af}[data-theme="dark"][_nghost-%COMP%]   .footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, [data-theme="dark"]   [_nghost-%COMP%]   .footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, [data-theme="dark"][_nghost-%COMP%]   .back-to-top[_ngcontent-%COMP%]:hover, [data-theme="dark"]   [_nghost-%COMP%]   .back-to-top[_ngcontent-%COMP%]:hover{color:#a5b4fc}[data-theme="dark"][_nghost-%COMP%]   .footer-bottom[_ngcontent-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]   .footer-bottom[_ngcontent-%COMP%]{border-color:#1f2937}@media(max-width:680px){[_nghost-%COMP%]{padding:0 17px}.footer-main[_ngcontent-%COMP%]{align-items:flex-start;flex-wrap:wrap;gap:13px}.footer-main[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]{flex-basis:100%;margin:0;order:1;text-align:left}.back-to-top[_ngcontent-%COMP%]{margin-left:auto;padding-top:7px}}@media(max-width:460px){.footer-bottom[_ngcontent-%COMP%]{align-items:flex-start;flex-direction:column;gap:6px}}']})};var Ci=class r{wide=Te(!1);activate=zt();static \u0275fac=function(e){return new(e||r)};static \u0275cmp=z({type:r,selectors:[["nc-tool-search-trigger"]],inputs:{wide:[1,"wide"]},outputs:{activate:"activate"},decls:6,vars:2,consts:[["type","button","aria-label","Search tools","title","Search tools",1,"header-search",3,"click"],["viewBox","0 0 24 24","width","16","height","16","fill","none","stroke","currentColor","stroke-width","1.7","stroke-linecap","round","aria-hidden","true"],["cx","10.5","cy","10.5","r","6.5"],["d","m15 15 4 4"]],template:function(e,t){e&1&&(I(0,"button",0),pt("click",function(){return t.activate.emit()}),Ai(),I(1,"svg",1),Be(2,"circle",2)(3,"path",3),T(),Nl(),I(4,"span"),p(5,"Search 21+ tools..."),T()()),e&2&&B("wide",t.wide())},styles:['[_nghost-%COMP%]{display:block;min-width:0}.header-search[_ngcontent-%COMP%]{align-items:center;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:8px;color:#64748b;cursor:pointer;display:flex;font:inherit;gap:12px;height:38px;margin:0;max-width:240px;min-width:0;padding:0 13px;text-align:left;width:240px}.header-search.wide[_ngcontent-%COMP%]{margin:0 auto;max-width:390px;width:100%}.header-search[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{flex:0 0 16px}.header-search[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{flex:1;font-size:12px;white-space:nowrap}.header-search[_ngcontent-%COMP%]:hover, .header-search[_ngcontent-%COMP%]:focus-visible{background:#fff;border-color:#6366f1;box-shadow:0 0 0 3px #4f46e51a;outline:0}[data-theme="dark"][_nghost-%COMP%]   .header-search[_ngcontent-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]   .header-search[_ngcontent-%COMP%]{background:#0b0f19;border-color:#1f2937;color:#9ca3af}[data-theme="dark"][_nghost-%COMP%]   .header-search[_ngcontent-%COMP%]:hover, [data-theme="dark"]   [_nghost-%COMP%]   .header-search[_ngcontent-%COMP%]:hover, [data-theme="dark"][_nghost-%COMP%]   .header-search[_ngcontent-%COMP%]:focus-visible, [data-theme="dark"]   [_nghost-%COMP%]   .header-search[_ngcontent-%COMP%]:focus-visible{background:#111827;border-color:#818cf8;box-shadow:0 0 0 3px #818cf833}@media(max-width:680px){.header-search[_ngcontent-%COMP%]{flex:0 0 36px;height:36px;justify-content:center;max-width:36px;padding:0;width:36px}.header-search.wide[_ngcontent-%COMP%]{margin:0}.header-search[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}}']})};var th=["*"],$u=(r,n)=>n.slug;function nh(r,n){if(r&1){let e=je();f(0,"button",25),X("click",function(){pe(e);let i=R();return fe(i.sidebarOpen.set(!i.sidebarOpen()))}),p(1," \u2630 "),h()}}function ih(r,n){if(r&1&&(f(0,"a",29),p(1),h()),r&2){let e=n.$implicit,t=R(2);B("active",e.slug===t.activeSlug()),ce("href",e.href,It),b(),Oe(" ",e.name," ")}}function rh(r,n){if(r&1&&(f(0,"aside",26)(1,"p",27),p(2,"Quick Switcher"),h(),f(3,"nav"),ut(4,ih,2,4,"a",28,$u),h()()),r&2){let e=R();B("open",e.sidebarOpen()),b(4),mt(e.tools)}}function oh(r,n){if(r&1&&(f(0,"a",22)(1,"span",30),p(2),h(),f(3,"strong"),p(4),h(),f(5,"p"),p(6),h()()),r&2){let e=n.$implicit;ce("href",e.href,It),b(2),se(e.category),b(2),se(e.name),b(2),se(e.description)}}function ah(r,n){if(r&1){let e=je();f(0,"nc-tool-command-palette",31),X("close",function(){pe(e);let i=R();return fe(i.closePalette())})("clearSearch",function(){pe(e);let i=R();return fe(i.clearPaletteQuery())})("queryChange",function(i){pe(e);let o=R();return fe(o.updateQuery(i))})("selectedIndexChange",function(i){pe(e);let o=R();return fe(o.selectedIndex.set(i))}),h()}if(r&2){let e=R();ce("items",e.paletteResults())("indexedCount",e.tools.length)("query",e.paletteQuery())("selectedIndex",e.selectedIndex())}}var Si=class r{activeSlug=Te.required();toolTitle=Te.required();category=Te.required();description=Te("");homeHref=Te("../../");showSidebar=Te(!0);tools=bl;sidebarOpen=ie(!1);paletteOpen=ie(!1);paletteQuery=ie("");selectedIndex=ie(0);darkMode=ie(Fa()==="dark");returnFocusTarget=null;unsubscribeTheme;commandPalette;paletteResults=Pe(()=>{let n=this.paletteQuery().trim().toLowerCase();return this.tools.filter(e=>!n||`${e.name} ${e.description} ${e.category}`.toLowerCase().includes(n))});relatedTools=Pe(()=>{let n=this.activeSlug(),e=this.category(),t=this.tools.filter(o=>o.slug!==n&&o.category===e),i=this.tools.filter(o=>o.slug!==n&&o.category!==e);return[...t,...i].slice(0,4)});constructor(){In(this.darkMode()?"dark":"light"),this.unsubscribeTheme=gl(n=>{this.darkMode.set(n==="dark")})}ngAfterViewInit(){In(Fa())}ngOnDestroy(){this.unsubscribeTheme()}toggleTheme(){let n=!this.darkMode();this.darkMode.set(n),hl(n?"dark":"light")}openPalette(){let n=document.activeElement;this.returnFocusTarget=n instanceof HTMLElement?n:null,this.paletteQuery.set(""),this.selectedIndex.set(0),this.paletteOpen.set(!0),setTimeout(()=>this.commandPalette?.focusSearch())}closePalette(){this.paletteOpen.set(!1),setTimeout(()=>this.returnFocusTarget?.focus())}clearPaletteQuery(){this.paletteQuery.set(""),this.selectedIndex.set(0),setTimeout(()=>this.commandPalette?.focusSearch())}updateQuery(n){this.paletteQuery.set(n),this.selectedIndex.set(0)}handleKeydown(n){if((n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k"){n.preventDefault(),this.paletteOpen()?this.closePalette():this.openPalette();return}if(this.paletteOpen()){if(n.key==="Escape")n.preventDefault(),this.closePalette();else if(n.key==="Tab"){let t=document.querySelector(".command-palette")?.querySelectorAll("input:not([disabled]), button:not([disabled]), a[href]");if(!t?.length){n.preventDefault();return}let i=t.item(0),o=t.item(t.length-1);if(!i||!o)return;n.shiftKey&&document.activeElement===i?(n.preventDefault(),o.focus()):!n.shiftKey&&document.activeElement===o&&(n.preventDefault(),i.focus())}else if(n.key==="ArrowDown"&&this.paletteResults().length>0)n.preventDefault(),this.selectedIndex.update(e=>(e+1)%this.paletteResults().length);else if(n.key==="ArrowUp"&&this.paletteResults().length>0)n.preventDefault(),this.selectedIndex.update(e=>(e-1+this.paletteResults().length)%this.paletteResults().length);else if(n.key==="Enter"){let e=this.paletteResults()[this.selectedIndex()];e&&(n.preventDefault(),window.location.assign(e.href))}}}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=z({type:r,selectors:[["nc-tool-shell"]],viewQuery:function(e,t){if(e&1&&Fe(kn,5),e&2){let i;K(i=Z())&&(t.commandPalette=i.first)}},hostBindings:function(e,t){e&1&&X("keydown",function(o){return t.handleKeydown(o)},Gl)},inputs:{activeSlug:[1,"activeSlug"],toolTitle:[1,"toolTitle"],category:[1,"category"],description:[1,"description"],homeHref:[1,"homeHref"],showSidebar:[1,"showSidebar"]},ngContentSelectors:th,decls:43,vars:12,consts:[["id","top",1,"td-shell"],[1,"td-topbar"],[1,"td-topbar-left"],["type","button","aria-label","Toggle quick switcher sidebar",1,"td-icon-btn","td-menu-btn"],["aria-label","Nibble Codes home",1,"td-brand",3,"href"],["src","https://the-ak.github.io/assets/logo150x45-f9e758.png","srcset",`
            https://the-ak.github.io/assets/logo150x45-f9e758.png 1x,
            https://the-ak.github.io/assets/logo300x90-fa769f.png 2x
          `,"alt","Nibble Codes","width","120","height","36",1,"td-brand-logo"],[1,"td-count-pill"],[1,"td-topbar-right"],[3,"activate"],[1,"td-nav-link",3,"href"],["type","button",1,"td-icon-btn",3,"click"],[1,"td-layout"],["aria-label","Quick tool switcher",1,"td-sidebar",3,"open"],[1,"td-main-column"],[1,"td-header-meta"],["aria-label","Breadcrumb",1,"td-breadcrumbs"],[3,"href"],["aria-hidden","true"],[1,"td-privacy-badge"],["aria-label","Related tools and sponsor",1,"td-below-fold"],[1,"td-related"],[1,"td-related-grid"],[1,"td-related-card",3,"href"],["aria-label","Advertisement",1,"td-ad-rail"],[3,"items","indexedCount","query","selectedIndex"],["type","button","aria-label","Toggle quick switcher sidebar",1,"td-icon-btn","td-menu-btn",3,"click"],["aria-label","Quick tool switcher",1,"td-sidebar"],[1,"td-sidebar-title"],[1,"td-sidebar-link",3,"active","href"],[1,"td-sidebar-link",3,"href"],[1,"td-related-cat"],[3,"close","clearSearch","queryChange","selectedIndexChange","items","indexedCount","query","selectedIndex"]],template:function(e,t){e&1&&(we(),f(0,"div",0)(1,"header",1)(2,"div",2),G(3,nh,2,0,"button",3),f(4,"a",4),Re(5,"img",5),h(),f(6,"span",6),p(7,"21+ Tools"),h()(),f(8,"div",7)(9,"nc-tool-search-trigger",8),X("activate",function(){return t.openPalette()}),h(),f(10,"a",9),p(11,"All Tools"),h(),f(12,"button",10),X("click",function(){return t.toggleTheme()}),p(13),h()()(),f(14,"div",11),G(15,rh,6,2,"aside",12),f(16,"div",13)(17,"div",14)(18,"nav",15)(19,"a",16),p(20,"Home"),h(),f(21,"span",17),p(22,"\u203A"),h(),f(23,"span"),p(24),h(),f(25,"span",17),p(26,"\u203A"),h(),f(27,"strong"),p(28),h()(),f(29,"span",18),p(30," 100% Client-Side \xB7 Your data stays in your browser "),h()(),J(31),f(32,"section",19)(33,"div",20)(34,"h2"),p(35,"Related Utilities"),h(),f(36,"div",21),ut(37,oh,7,4,"a",22,$u),h()(),f(39,"aside",23),p(40," Advertisement \xB7 300\xD7250 "),h()()()(),Re(41,"nc-tool-footer"),G(42,ah,1,4,"nc-tool-command-palette",24),h()),e&2&&(b(3),W(t.showSidebar()?3:-1),b(),ce("href",t.homeHref(),It),b(6),ce("href",t.homeHref(),It),b(2),ae("aria-label",t.darkMode()?"Switch to light theme":"Switch to dark theme"),b(),Oe(" ",t.darkMode()?"\u2600":"\u263E"," "),b(),B("td-with-sidebar",t.showSidebar()),b(),W(t.showSidebar()?15:-1),b(4),ce("href",t.homeHref(),It),b(5),se(t.category()),b(4),se(t.toolTitle()),b(9),mt(t.relatedTools()),b(5),W(t.paletteOpen()?42:-1))},dependencies:[kn,xi,Ci],styles:['[_nghost-%COMP%]{--%NS%td-bg: #f8fafc;--%NS%td-surface: #ffffff;--%NS%td-well: #f1f5f9;--%NS%td-border: #e2e8f0;--%NS%td-border-strong: #cbd5e1;--%NS%td-text: #0f172a;--%NS%td-muted: #64748b;--%NS%td-primary: #4f46e5;--%NS%td-primary-tint: #eef2ff;--%NS%td-on-primary-tint: #3730a3;--%NS%td-success-bg: #ecfdf5;--%NS%td-success-fg: #065f46;display:block;background:var(--%NS%td-bg);color:var(--%NS%td-text);font-family:Inter,system-ui,-apple-system,sans-serif;min-height:100vh}[data-theme="dark"][_nghost-%COMP%], [data-theme="dark"]   [_nghost-%COMP%]{--%NS%td-bg: #0b0f19;--%NS%td-surface: #111827;--%NS%td-well: #1f2937;--%NS%td-border: #1f2937;--%NS%td-border-strong: #374151;--%NS%td-text: #f9fafb;--%NS%td-muted: #9ca3af;--%NS%td-primary: #818cf8;--%NS%td-primary-tint: #1e1b4b;--%NS%td-on-primary-tint: #c7d2fe;--%NS%td-success-bg: #064e3b;--%NS%td-success-fg: #a7f3d0}[_nghost-%COMP%]     .td-main-column .nc-tool-intro{display:block;margin:0;padding:56px 0 34px;text-align:center}[_nghost-%COMP%]     .td-main-column :not(.nc-tool-intro):has(.nc-tool-intro){margin-block-start:0;padding-block-start:0}[_nghost-%COMP%]     .td-main-column>:not(.td-header-meta):not(.td-below-fold), [_nghost-%COMP%]     .td-main-column>:not(.td-header-meta):not(.td-below-fold)>main, [_nghost-%COMP%]     .td-main-column>:not(.td-header-meta):not(.td-below-fold)>.main, [_nghost-%COMP%]     .td-main-column>:not(.td-header-meta):not(.td-below-fold)>.b64-main{margin-left:0;margin-right:0;max-width:none;padding-left:0;padding-right:0;width:100%}[_nghost-%COMP%]     .td-main-column .guide, [_nghost-%COMP%]     .td-main-column .seo-guide{margin-left:0;margin-right:0;max-width:none}[_nghost-%COMP%]     .td-main-column .nc-tool-intro .nc-tool-title{color:var(--%NS%td-text);font-size:clamp(30px,5vw,46px);font-weight:700;letter-spacing:-.055em;line-height:1.12;margin:0 auto}[_nghost-%COMP%]     .td-main-column .nc-tool-intro .nc-tool-title .nc-tool-title-accent{color:var(--%NS%td-primary)}[_nghost-%COMP%]     .td-main-column .nc-tool-intro .nc-tool-subtitle{color:var(--%NS%td-muted);font-size:15px;line-height:1.6;margin:14px auto 0;max-width:65ch;text-align:center}.td-topbar[_ngcontent-%COMP%]{align-items:center;background:var(--%NS%td-surface);border-bottom:1px solid var(--%NS%td-border);display:flex;height:64px;justify-content:space-between;padding:0 24px;position:sticky;top:0;z-index:40}.td-topbar-left[_ngcontent-%COMP%], .td-topbar-right[_ngcontent-%COMP%]{align-items:center;display:flex;gap:12px}.td-brand[_ngcontent-%COMP%]{align-items:center;color:var(--%NS%td-text);display:inline-flex;font-weight:700;gap:8px;text-decoration:none}.td-brand-logo[_ngcontent-%COMP%]{display:block;height:auto;width:120px}.td-count-pill[_ngcontent-%COMP%]{background:var(--%NS%td-primary-tint);border-radius:9999px;color:var(--%NS%td-on-primary-tint);font-size:12px;font-weight:600;padding:3px 10px}.td-nav-link[_ngcontent-%COMP%]{color:var(--%NS%td-muted);font-size:13px;font-weight:500;text-decoration:none}.td-nav-link[_ngcontent-%COMP%]:hover{color:var(--%NS%td-text)}.td-icon-btn[_ngcontent-%COMP%]{background:var(--%NS%td-surface);border:1px solid var(--%NS%td-border);border-radius:8px;color:var(--%NS%td-text);cursor:pointer;height:36px;width:36px}.td-menu-btn[_ngcontent-%COMP%]{display:none}.td-layout[_ngcontent-%COMP%]{margin:0 auto;max-width:1360px}.td-with-sidebar[_ngcontent-%COMP%]{display:grid;grid-template-columns:240px minmax(0,1fr)}.td-sidebar[_ngcontent-%COMP%]{background:var(--%NS%td-surface);border-right:1px solid var(--%NS%td-border);height:calc(100vh - 64px);overflow-y:auto;padding:16px 12px;position:sticky;top:64px}.td-sidebar-title[_ngcontent-%COMP%]{color:var(--%NS%td-muted);font-size:11px;font-weight:700;letter-spacing:.06em;margin:0 0 10px 8px;text-transform:uppercase}.td-sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px}.td-sidebar-link[_ngcontent-%COMP%]{border-radius:6px;color:var(--%NS%td-muted);font-size:13px;padding:7px 10px;text-decoration:none}.td-sidebar-link[_ngcontent-%COMP%]:hover{background:var(--%NS%td-well);color:var(--%NS%td-text)}.td-sidebar-link.active[_ngcontent-%COMP%]{background:var(--%NS%td-primary-tint);color:var(--%NS%td-on-primary-tint);font-weight:600}.td-main-column[_ngcontent-%COMP%]{min-width:0;padding:20px 24px 48px}.td-header-meta[_ngcontent-%COMP%]{align-items:center;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;margin-bottom:16px}.td-breadcrumbs[_ngcontent-%COMP%]{color:var(--%NS%td-muted);display:flex;font-size:13px;gap:6px}.td-breadcrumbs[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--%NS%td-muted);text-decoration:none}.td-privacy-badge[_ngcontent-%COMP%]{background:var(--%NS%td-success-bg);border-radius:9999px;color:var(--%NS%td-success-fg);font-size:12px;font-weight:500;padding:4px 10px}.td-below-fold[_ngcontent-%COMP%]{display:grid;gap:24px;grid-template-columns:minmax(0,1fr) 300px;margin-top:32px}.td-related[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:18px;margin:0 0 12px}.td-related-grid[_ngcontent-%COMP%]{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.td-related-card[_ngcontent-%COMP%]{background:var(--%NS%td-surface);border:1px solid var(--%NS%td-border);border-radius:10px;color:var(--%NS%td-text);display:flex;flex-direction:column;gap:4px;padding:14px;text-decoration:none}.td-related-card[_ngcontent-%COMP%]:hover{border-color:var(--%NS%td-border-strong)}.td-related-cat[_ngcontent-%COMP%]{color:var(--%NS%td-muted);font-size:11px;font-weight:600}.td-related-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:var(--%NS%td-muted);font-size:13px;margin:0}.td-ad-rail[_ngcontent-%COMP%]{align-items:center;background:var(--%NS%td-well);border:1px dashed var(--%NS%td-border-strong);border-radius:10px;color:var(--%NS%td-muted);display:flex;font-size:12px;height:250px;justify-content:center;position:sticky;top:84px;width:300px}@media(max-width:1024px){.td-with-sidebar[_ngcontent-%COMP%]{grid-template-columns:1fr}.td-menu-btn[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center}.td-sidebar[_ngcontent-%COMP%]{display:none;height:auto;position:static;border-right:0;border-bottom:1px solid var(--%NS%td-border)}.td-sidebar.open[_ngcontent-%COMP%]{display:block}.td-below-fold[_ngcontent-%COMP%]{grid-template-columns:1fr}.td-ad-rail[_ngcontent-%COMP%]{position:static;width:100%;max-width:300px}}@media(max-width:640px){.td-topbar[_ngcontent-%COMP%]{padding:0 12px}.td-count-pill[_ngcontent-%COMP%], .td-nav-link[_ngcontent-%COMP%]{display:none}.td-brand-logo[_ngcontent-%COMP%]{width:108px}.td-main-column[_ngcontent-%COMP%]{padding:16px}[_nghost-%COMP%]     .td-main-column .nc-tool-intro{padding:36px 0 26px}.td-related-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}']})};var Gu=(r,n)=>n.code,sh=(r,n)=>n.id;function lh(r,n){r&1&&(f(0,"span",42),p(1,"Added"),h())}function dh(r,n){if(r&1&&(f(0,"mat-option",15)(1,"span",39)(2,"span",40),p(3),h(),f(4,"span"),p(5),h(),f(6,"span",41),p(7),h(),G(8,lh,2,0,"span",42),h()()),r&2){let e=n.$implicit,t=R();ce("value",e)("disabled",t.isCountryAdded(e.code)),b(3),se(e.flag),b(2),se(e.label),b(2),se(e.region),b(),W(t.isCountryAdded(e.code)?8:-1)}}function ch(r,n){if(r&1){let e=je();f(0,"article",43)(1,"div",44)(2,"div",45)(3,"mat-icon"),p(4,"badge"),h()(),f(5,"button",46),X("click",function(){let i=pe(e).$implicit,o=R(2);return fe(o.removeWidget(i.id))}),f(6,"mat-icon"),p(7,"close"),h()()(),f(8,"div",47)(9,"div")(10,"h3"),p(11),h(),f(12,"p")(13,"span",40),p(14),h(),p(15),f(16,"span",48),p(17),h()()(),f(18,"span",49),p(19,"GENERATOR"),h()(),f(20,"div",50),p(21),h(),f(22,"div",51)(23,"button",52),X("click",function(){let i=pe(e).$implicit,o=R(2);return fe(o.copy(i.value))}),f(24,"mat-icon",17),p(25,"content_copy"),h(),p(26," Copy "),h(),f(27,"button",53),X("click",function(){let i=pe(e).$implicit,o=R(2);return fe(o.generate(i))}),f(28,"mat-icon",17),p(29,"autorenew"),h(),p(30," Generate "),h()()()}if(r&2){let e=n.$implicit;b(5),ae("aria-label","Remove "+e.label+" widget"),b(6),se(e.label),b(3),se(e.flag),b(),Oe(" ",e.region," "),b(2),se(e.code),b(4),se(e.value)}}function uh(r,n){if(r&1&&(f(0,"div",18),ut(1,ch,31,6,"article",43,sh),h()),r&2){let e=R();b(),mt(e.widgets)}}function mh(r,n){r&1&&(f(0,"div",19)(1,"mat-icon",17),p(2,"dashboard_customize"),h(),f(3,"h3"),p(4,"Your dashboard is clear"),h(),f(5,"p"),p(6,"Add an ID generator above to get started."),h()())}function ph(r,n){if(r&1&&(f(0,"mat-option",32)(1,"span",39)(2,"span",40),p(3),h(),f(4,"span"),p(5),h(),f(6,"span",41),p(7),h()()()),r&2){let e=n.$implicit;ce("value",e.code),b(3),se(e.flag),b(2),se(e.label),b(2),se(e.region)}}function fh(r,n){if(r&1&&p(0),r&2){let e=R();Oe(" \xB7 ",e.typeLabel," ")}}function hh(r,n){if(r&1&&(f(0,"div",54)(1,"mat-icon",17),p(2),h(),f(3,"div")(4,"strong"),p(5),h(),f(6,"p"),p(7),G(8,fh,1,1),h()()()),r&2){let e=n;B("validation-result--valid",e.isValid)("validation-result--invalid",!e.isValid),b(2),se(e.isValid?"check_circle":"error_outline"),b(3),se(e.isValid?"This ID is valid":"This ID is not valid"),b(2),se(e.message),b(),W(e.typeLabel?8:-1)}}var gh={HKID:{label:"Hong Kong ID",region:"Hong Kong",countryCode:"HK"},TWID:{label:"National ID",region:"Taiwan",countryCode:"TW"},AADHAAR:{label:"Aadhaar",region:"India",countryCode:"IN"},NRIC:{label:"NRIC",region:"Singapore",countryCode:"SG"},FIN:{label:"FIN",region:"Singapore",countryCode:"SG"},PAN:{label:"PAN",region:"India",countryCode:"IN"},SSN:{label:"Social Security Number",region:"United States",countryCode:"US"},SIN:{label:"Social Insurance Number",region:"Canada",countryCode:"CA"},NINO:{label:"National Insurance Number",region:"United Kingdom",countryCode:"GB"},BSN:{label:"Citizen Service Number",region:"Netherlands",countryCode:"NL"},CPF:{label:"CPF",region:"Brazil",countryCode:"BR"},RUT:{label:"RUT",region:"Chile",countryCode:"CL"},CUIL:{label:"CUIL",region:"Argentina",countryCode:"AR"},RFC:{label:"RFC",region:"Mexico",countryCode:"MX"},PERSONNUMMER:{label:"Personnummer",region:"Sweden",countryCode:"SE"},PERSONALNUMMER:{label:"Personalnummer",region:"Germany",countryCode:"DE"},CPR:{label:"CPR Number",region:"Denmark",countryCode:"DK"},PESEL:{label:"PESEL",region:"Poland",countryCode:"PL"},CNP:{label:"CNP",region:"Romania",countryCode:"RO"},AUS:{label:"Tax File Number",region:"Australia",countryCode:"AU"},NZ:{label:"IRD Number",region:"New Zealand",countryCode:"NZ"},JP:{label:"My Number",region:"Japan",countryCode:"JP"},KR:{label:"Resident Registration Number",region:"South Korea",countryCode:"KR"},CN:{label:"Resident Identity Card",region:"China",countryCode:"CN"},TH:{label:"National ID",region:"Thailand",countryCode:"TH"},MY:{label:"NRIC",region:"Malaysia",countryCode:"MY"},PH:{label:"UMID",region:"Philippines",countryCode:"PH"},VN:{label:"Citizen Identity Card",region:"Vietnam",countryCode:"VN"},ID:{label:"NIK",region:"Indonesia",countryCode:"ID"},ZA:{label:"National ID",region:"South Africa",countryCode:"ZA"},EG:{label:"National ID",region:"Egypt",countryCode:"EG"},NG:{label:"National Identification Number",region:"Nigeria",countryCode:"NG"},KE:{label:"National ID",region:"Kenya",countryCode:"KE"},GH:{label:"Ghana Card Number",region:"Ghana",countryCode:"GH"},FR:{label:"INSEE Number",region:"France",countryCode:"FR"},DE:{label:"Tax ID",region:"Germany",countryCode:"DE"},IT:{label:"Fiscal Code",region:"Italy",countryCode:"IT"},ES:{label:"DNI",region:"Spain",countryCode:"ES"},PT:{label:"Citizen Card Number",region:"Portugal",countryCode:"PT"},RU:{label:"Passport Number",region:"Russia",countryCode:"RU"},UA:{label:"Tax Number",region:"Ukraine",countryCode:"UA"},TR:{label:"Turkish Identity Number",region:"Turkey",countryCode:"TR"},IL:{label:"ID Number",region:"Israel",countryCode:"IL"},AR:{label:"Emirates ID",region:"United Arab Emirates",countryCode:"AE"},SA:{label:"National ID",region:"Saudi Arabia",countryCode:"SA"},PK:{label:"CNIC",region:"Pakistan",countryCode:"PK"},BD:{label:"National ID",region:"Bangladesh",countryCode:"BD"},LK:{label:"National ID",region:"Sri Lanka",countryCode:"LK"},MM:{label:"National Registration Card",region:"Myanmar",countryCode:"MM"}},La=["TH","AADHAAR","HKID"],Wu="id-studio.widget-types";function bh(r){return Array.from(r.toUpperCase()).map(n=>String.fromCodePoint(127397+n.charCodeAt(0))).join("")}function Xu(r){return typeof r=="object"&&r!==null&&"code"in r&&"label"in r&&"region"in r&&"flag"in r}var Va=class r{title="id-generator";idValidator=new Ta;nextWidgetId=0;typeOptions=this.idValidator.getSupportedTypes().map(n=>{let e=gh[n];return{code:n,label:e?.label??n,region:e?.region??"Other",flag:e?bh(e.countryCode):"",countryCode:e?.countryCode??n}}).sort((n,e)=>n.label.localeCompare(e.label));widgets=[];selectedType="";typeSearchControl=new cr(null);showAllTypeOptions$=new wi(!1);filteredTypeOptions$=Di([this.typeSearchControl.valueChanges.pipe($e(this.typeSearchControl.value)),this.showAllTypeOptions$]).pipe(re(([n,e])=>e?this.typeOptions:this.filterTypeOptions(n)));validationType="auto";validationInput="";validationFeedback=null;_clipboard=d(Rd);_snackBar=d(ll);constructor(){this.restoreWidgetSelection()}addWidget(){!this.selectedType||this.isCountryAdded(this.selectedType)||(this.widgets=[...this.widgets,this.createWidget(this.selectedType)],this.selectedType="",this.typeSearchControl.setValue(null),this.persistWidgetSelection())}removeWidget(n){this.widgets=this.widgets.filter(({id:e})=>e!==n),this.persistWidgetSelection()}isCountryAdded(n){let e=this.typeOptions.find(t=>t.code===n);return e!==void 0&&this.widgets.some(t=>t.countryCode===e.countryCode)}clearSelectedType(){this.selectedType="",this.showAllTypeOptions$.next(!1)}showAllWidgetTypes(){this.showAllTypeOptions$.next(!0)}selectWidgetType(n){this.selectedType=n.code}displayType(n){return Xu(n)?`${n.flag} ${n.label} \xB7 ${n.region}`:""}generate(n){n.value=this.idValidator.generate(n.code)}copy(n){let e=this._clipboard.copy(n);this._snackBar.open(e?"ID copied to clipboard":"Could not copy ID to clipboard","",{duration:2e3,horizontalPosition:"right",verticalPosition:"top"})}checkId(){let n=this.validationInput.trim();if(!n){this.validationFeedback={isValid:!1,message:"Enter an ID to check."};return}let e=this.validationType==="auto"?this.idValidator.detectType(n):this.validationType,t=this.idValidator.validate(n,this.validationType==="auto"?e:this.validationType),i=this.typeOptions.find(({code:o})=>o===e);this.validationFeedback={isValid:t.isValid,message:t.message,typeLabel:i&&!t.message.toLowerCase().includes(i.label.toLowerCase())?`${i.label} \xB7 ${i.region}`:void 0}}filterTypeOptions(n){let e=(Xu(n)?`${n.label} ${n.region} ${n.code}`:typeof n=="string"?n:"").trim().toLocaleLowerCase();return this.typeOptions.filter(t=>`${t.label} ${t.region} ${t.code}`.toLocaleLowerCase().includes(e))}restoreWidgetSelection(){let n;try{n=localStorage.getItem(Wu)}catch(o){this.widgets=this.createWidgets(La),this.showStorageNotice("Could not access saved widgets. Using the default dashboard for this session.");return}if(n===null){this.widgets=this.createWidgets(La),this.persistWidgetSelection();return}let e;try{e=JSON.parse(n)}catch(o){this.widgets=this.createWidgets(La),this.showStorageNotice("Saved widget settings could not be read. Restored the default dashboard."),this.persistWidgetSelection();return}if(!Array.isArray(e)||!e.every(o=>typeof o=="string")){this.widgets=this.createWidgets(La),this.showStorageNotice("Saved widget settings were invalid. Restored the default dashboard."),this.persistWidgetSelection();return}let t=new Set,i=e.filter(o=>{let a=this.typeOptions.find(s=>s.code===o);return!a||t.has(a.countryCode)?!1:(t.add(a.countryCode),!0)});this.widgets=this.createWidgets(i),i.length!==e.length&&(this.showStorageNotice("Some saved ID types were unavailable or from a country already on the dashboard and were removed."),this.persistWidgetSelection())}createWidgets(n){return n.map(e=>this.createWidget(e))}persistWidgetSelection(){try{localStorage.setItem(Wu,JSON.stringify(this.widgets.map(({code:n})=>n)))}catch(n){this.showStorageNotice("Could not save dashboard changes. Check your browser storage settings.")}}showStorageNotice(n){this._snackBar.open(n,"",{duration:4e3,horizontalPosition:"right",verticalPosition:"top"})}createWidget(n){let e=this.typeOptions.find(t=>t.code===n);if(!e)throw new Error(`Unsupported ID type: ${n}`);return ye(E({},e),{id:this.nextWidgetId++,value:this.idValidator.generate(n)})}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=z({type:r,selectors:[["app-root"]],decls:95,vars:11,consts:[["widgetTypeTrigger","matAutocompleteTrigger"],["widgetTypeAutocomplete","matAutocomplete"],["activeSlug","id-generator","toolTitle","ID Generator","category","Generators & Security"],[1,"workspace"],[1,"intro","nc-tool-intro"],[1,"nc-tool-title"],[1,"nc-tool-title-accent"],[1,"intro__copy","nc-tool-subtitle"],["aria-labelledby","dashboard-title",1,"dashboard-section"],[1,"section-heading"],["id","dashboard-title"],[1,"add-widget"],["appearance","outline",1,"type-picker"],["matInput","","aria-label","Choose an ID type",3,"focus","click","input","formControl","matAutocomplete"],[3,"optionSelected","displayWith"],[3,"value","disabled"],["mat-flat-button","","color","primary",1,"add-button",3,"click","disabled"],["aria-hidden","true"],[1,"widget-grid"],[1,"empty-state"],["aria-labelledby","validator-title",1,"validator-card"],[1,"validator-card__intro"],[1,"validator-icon"],[1,"eyebrow"],["id","validator-title"],[1,"validator-form"],["appearance","outline",1,"id-input"],["matInput","","name","validationInput","autocomplete","off","spellcheck","false",3,"ngModelChange","keyup.enter","ngModel"],["matSuffix","","aria-hidden","true"],["appearance","outline",1,"validation-type"],["name","validationType",3,"ngModelChange","ngModel"],["value","auto"],[3,"value"],["mat-flat-button","","color","primary",1,"check-button",3,"click","disabled"],["role","status","aria-live","polite",1,"validation-result",3,"validation-result--valid","validation-result--invalid"],[1,"disclaimer"],["aria-label","ID Generator guide and FAQ",1,"seo-guide"],[1,"seo-card"],[1,"seo-faq-list"],[1,"type-option"],["aria-hidden","true",1,"country-flag"],[1,"option-region"],[1,"option-added"],[1,"generator-card"],[1,"generator-card__top"],["aria-hidden","true",1,"type-icon"],["mat-icon-button","",1,"remove-button",3,"click"],[1,"generator-card__title"],[1,"type-code"],[1,"card-tag"],["aria-live","polite",1,"generated-value"],[1,"generator-card__actions"],["mat-stroked-button","",1,"copy-button",3,"click"],["mat-flat-button","","color","primary",1,"generate-button",3,"click"],["role","status","aria-live","polite",1,"validation-result"]],template:function(e,t){if(e&1){let i=je();f(0,"nc-tool-shell",2)(1,"main",3)(2,"section",4)(3,"div")(4,"h1",5),p(5,"ID "),f(6,"span",6),p(7,"Generator"),h()(),f(8,"p",7),p(9,"Generate sample IDs and check whether an ID passes its format and checksum rules."),h()()(),f(10,"section",8)(11,"div",9)(12,"div")(13,"h2",10),p(14,"Your dashboard"),h(),f(15,"p"),p(16,"Keep the generators you use most within reach."),h()(),f(17,"div",11)(18,"mat-form-field",12)(19,"mat-label"),p(20,"Choose an ID type"),h(),f(21,"input",13,0),Ti(),X("focus",function(){pe(i);let a=ft(22);return t.showAllWidgetTypes(),fe(a.openPanel())})("click",function(){pe(i);let a=ft(22);return t.showAllWidgetTypes(),fe(a.openPanel())})("input",function(){return t.clearSelectedType()}),h(),f(23,"mat-autocomplete",14,1),X("optionSelected",function(a){return t.selectWidgetType(a.option.value)}),ut(25,dh,9,6,"mat-option",15,Gu),td(27,"async"),h()(),f(28,"button",16),X("click",function(){return t.addWidget()}),f(29,"mat-icon",17),p(30,"add"),h(),p(31," Add widget "),h()()(),G(32,uh,3,0,"div",18)(33,mh,7,0,"div",19),h(),f(34,"section",20)(35,"div",21)(36,"div",22)(37,"mat-icon",17),p(38,"fact_check"),h()(),f(39,"div")(40,"p",23),p(41,"QUICK CHECK"),h(),f(42,"h2",24),p(43,"Validate an ID"),h(),f(44,"p"),p(45,"Check an entered ID against a specific format or try automatic detection."),h()()(),f(46,"div",25)(47,"mat-form-field",26)(48,"mat-label"),p(49,"Enter an ID to check"),h(),f(50,"input",27),Ti(),Za("ngModelChange",function(a){return pe(i),Ka(t.validationInput,a)||(t.validationInput=a),fe(a)}),X("keyup.enter",function(){return t.checkId()}),h(),f(51,"mat-icon",28),p(52,"tag"),h()(),f(53,"mat-form-field",29)(54,"mat-label"),p(55,"ID format"),h(),f(56,"mat-select",30),Ti(),Za("ngModelChange",function(a){return pe(i),Ka(t.validationType,a)||(t.validationType=a),fe(a)}),f(57,"mat-option",31),p(58,"Auto-detect"),h(),ut(59,ph,8,4,"mat-option",32,Gu),h()(),f(61,"button",33),X("click",function(){return t.checkId()}),p(62," Check ID "),f(63,"mat-icon",17),p(64,"arrow_forward"),h()()(),G(65,hh,9,8,"div",34),h(),f(66,"p",35)(67,"mat-icon",17),p(68,"info"),h(),p(69," Generated IDs are synthetic test data only. Do not use them as real identity documents. "),h(),f(70,"section",36)(71,"div",37)(72,"h2"),p(73,"About this ID Generator & Validator"),h(),f(74,"p"),p(75," Build a custom dashboard of sample ID generators for QA, form testing, and automated test fixtures, or paste any ID into the validator to verify its format and checksum rules with automatic type detection\u2014100% locally in your browser. "),h()(),f(76,"div",37)(77,"h2"),p(78,"Frequently Asked Questions"),h(),f(79,"div",38)(80,"details")(81,"summary"),p(82,"Are generated IDs real identity numbers?"),h(),f(83,"p"),p(84," No. All generated IDs are synthetic test data that satisfy format and checksum rules for software testing and QA only. Never use them as real identity documents. "),h()(),f(85,"details")(86,"summary"),p(87,"How does the ID validator work?"),h(),f(88,"p"),p(89," Enter any ID in the Validate an ID section and choose Auto-detect or a specific ID format. The tool checks length, character rules, and checksum digits locally in your browser. "),h()(),f(90,"details")(91,"summary"),p(92,"Is any entered or generated ID sent to a server?"),h(),f(93,"p"),p(94," Never. Both ID generation and checksum validation run 100% locally in your browser. "),h()()()()()()()}if(e&2){let i,o=ft(24);b(21),ce("formControl",t.typeSearchControl)("matAutocomplete",o),Ri(),b(2),ce("displayWith",t.displayType),b(2),mt(nd(27,9,t.filteredTypeOptions$)),b(3),ce("disabled",!t.selectedType||t.isCountryAdded(t.selectedType)),b(4),W(t.widgets.length?32:33),b(18),Xa("ngModel",t.validationInput),Ri(),b(6),Xa("ngModel",t.validationType),Ri(),b(3),mt(t.typeOptions),b(2),ce("disabled",!t.validationInput.trim()),b(4),W((i=t.validationFeedback)?65:-1,i)}},dependencies:[zi,Fd,uc,or,lc,Is,xu,_u,Tt,el,Br,Vr,rl,en,Fr,bi,Qs,Tu,Ou,Vu,Lu,zu,Bu,Hu,mc,ks,Si,ns],encapsulation:2})};cs(Va,Td).catch(r=>console.error(r));
