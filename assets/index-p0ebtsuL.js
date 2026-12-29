const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./site-DAHYpRGy.js","./site-BPEQmylQ.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(n){if(n.ep)return;n.ep=!0;const o=t(n);fetch(n.href,o)}})();const va="modulepreload",ya=function(r,e){return new URL(r,e).href},yo={},ss=function(e,t,i){let n=Promise.resolve();if(t&&t.length>0){let u=function(h){return Promise.all(h.map(p=>Promise.resolve(p).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};const s=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");n=u(t.map(h=>{if(h=ya(h,i),h in yo)return;yo[h]=!0;const p=h.endsWith(".css"),g=p?'[rel="stylesheet"]':"";if(!!i)for(let C=s.length-1;C>=0;C--){const x=s[C];if(x.href===h&&(!p||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${g}`))return;const k=document.createElement("link");if(k.rel=p?"stylesheet":va,p||(k.as="script"),k.crossOrigin="",k.href=h,c&&k.setAttribute("nonce",c),document.head.appendChild(k),p)return new Promise((C,x)=>{k.addEventListener("load",C),k.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(s){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=s,window.dispatchEvent(l),!l.defaultPrevented)throw s}return n.then(s=>{for(const l of s||[])l.status==="rejected"&&o(l.reason);return e().catch(o)})};function bo(r){return r!==null&&typeof r=="object"&&"constructor"in r&&r.constructor===Object}function Kn(r={},e={}){const t=["__proto__","constructor","prototype"];Object.keys(e).filter(i=>t.indexOf(i)<0).forEach(i=>{typeof r[i]>"u"?r[i]=e[i]:bo(e[i])&&bo(r[i])&&Object.keys(e[i]).length>0&&Kn(r[i],e[i])})}const as={body:{},addEventListener(){},removeEventListener(){},activeElement:{blur(){},nodeName:""},querySelector(){return null},querySelectorAll(){return[]},getElementById(){return null},createEvent(){return{initEvent(){}}},createElement(){return{children:[],childNodes:[],style:{},setAttribute(){},getElementsByTagName(){return[]}}},createElementNS(){return{}},importNode(){return null},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""}};function Le(){const r=typeof document<"u"?document:{};return Kn(r,as),r}const ba={document:as,navigator:{userAgent:""},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""},history:{replaceState(){},pushState(){},go(){},back(){}},CustomEvent:function(){return this},addEventListener(){},removeEventListener(){},getComputedStyle(){return{getPropertyValue(){return""}}},Image(){},Date(){},screen:{},setTimeout(){},clearTimeout(){},matchMedia(){return{}},requestAnimationFrame(r){return typeof setTimeout>"u"?(r(),null):setTimeout(r,0)},cancelAnimationFrame(r){typeof setTimeout>"u"||clearTimeout(r)}};function Et(){const r=typeof window<"u"?window:{};return Kn(r,ba),r}const wa=r=>r?.nodeName.toLowerCase()??"",ar=(r,e)=>r?.nodeName.toLowerCase()===e.toLowerCase(),be=r=>typeof r=="function",ye=r=>typeof r=="string",Kr=r=>typeof r=="number",ls=r=>typeof r=="boolean",he=r=>typeof r>"u",qn=r=>r===null,jn=r=>typeof Window<"u"&&r instanceof Window,Wn=r=>typeof Document<"u"&&r instanceof Document,Dt=r=>typeof Element<"u"&&r instanceof Element,ka=r=>typeof Node<"u"&&r instanceof Node,xi=r=>!be(r)&&!jn(r)&&Kr(r.length),Rt=r=>typeof r=="object"&&r!==null,Tr=r=>Wn(r)?r.documentElement:r,qr=r=>r.replace(/-([a-z])/g,(e,t)=>t.toUpperCase()),lr=r=>r&&r.replace(/^./,r[0].toLowerCase()).replace(/[A-Z]/g,e=>"-"+e.toLowerCase()),cs=()=>!1,Kt=()=>!0,pe=(r,e)=>{for(let t=0;t<r.length;t+=1)if(e.call(r[t],r[t],t)===!1)return r;return r},Ue=(r,e)=>{const t=Object.keys(r);for(let i=0;i<t.length;i+=1){const n=t[i];if(e.call(r[n],n,r[n])===!1)return r}return r};class De{constructor(e){return this.length=0,e?(pe(e,(t,i)=>{this[i]=t}),this.length=e.length,this):this}}const Rr=(r=Le())=>/complete|interactive/.test(r.readyState),jr=r=>Le().createElement(r),Yn=(r,e)=>r.appendChild(e),Gn=r=>r.parentNode?r.parentNode.removeChild(r):r,ds=(r,e)=>{const t=jr(e);return t.innerHTML=r,[].slice.call(t.childNodes)},Ca=()=>{const r=function(e){if(!e)return new De;if(e instanceof De)return e;if(be(e)){const t=Le();return Rr(t)?e.call(t,r):t.addEventListener("DOMContentLoaded",()=>e.call(t,r),{once:!0}),new De([t])}if(ye(e)){const t=e.trim();if(t.startsWith("<")&&t.endsWith(">")){let n="div";return Ue({li:"ul",tr:"tbody",td:"tr",th:"tr",tbody:"table",option:"select"},(s,l)=>{if(t.startsWith(`<${s}`))return n=l,!1}),new De(ds(t,n))}const i=Le();return new De(i.querySelectorAll(e))}return xi(e)&&!ka(e)?new De(e):new De([e])};return r.fn=De.prototype,r},v=Ca(),Xn=(r,e)=>(pe(e,t=>{r.push(t)}),r),Bi=r=>[...new Set(r)];v.fn.get=function(r){return r===void 0?[].slice.call(this):this[r>=0?r:r+this.length]};v.fn.add=function(r){return new De(Bi(Xn(this.get(),v(r).get())))};const us=(r,e,t)=>{const i=r.getAttribute(e);return qn(i)?t:i},hs=(r,e)=>{r.removeAttribute(e)},ps=(r,e,t)=>{qn(t)?hs(r,e):r.setAttribute(e,t)};v.fn.each=function(r){return pe(this,(e,t)=>r.call(e,t,e))};pe(["add","remove","toggle"],r=>{v.fn[`${r}Class`]=function(e){return r==="remove"&&!arguments.length?this.each((t,i)=>{ps(i,"class","")}):this.each((t,i)=>{if(!Dt(i))return;const n=(be(e)?e.call(i,t,us(i,"class","")):e).split(" ").filter(o=>o);pe(n,o=>{i.classList[r](o)})})}});pe(["insertBefore","insertAfter"],(r,e)=>{v.fn[r]=function(t){const i=e?v(this.get().reverse()):this,n=v(t),o=[];return n.each((s,l)=>{l.parentNode&&i.each((c,u)=>{const h=s?u.cloneNode(!0):u,p=e?l.nextSibling:l;o.push(h),l.parentNode.insertBefore(h,p)})}),v(e?o.reverse():o)}});const xa=r=>ye(r)&&!(r.startsWith("<")&&r.endsWith(">"));pe(["before","after"],(r,e)=>{v.fn[r]=function(...t){return e===1&&(t=t.reverse()),this.each((i,n)=>{const o=be(t[0])?[t[0].call(n,i,n.innerHTML)]:t;pe(o,s=>{let l;xa(s)?l=v(ds(s,"div")):i&&Dt(s)?l=v(s.cloneNode(!0)):l=v(s),l[e?"insertAfter":"insertBefore"](n)})})}});function ms(r,e){return xi(r)?pe(r,(t,i)=>e.call(t,i,t)):Ue(r,e)}function Ui(r,e){const t=Et();let i;const n=[];return ms(r,(o,s)=>{i=e.call(t,s,o),i!=null&&n.push(i)}),[].concat(...n)}v.fn.map=function(r){return new De(Ui(this,(e,t)=>r.call(e,t,e)))};v.fn.clone=function(){return this.map(function(){return this.cloneNode(!0)})};v.fn.is=function(r){let e=!1;if(be(r))return this.each((i,n)=>{r.call(n,i,n)&&(e=!0)}),e;if(ye(r))return this.each((i,n)=>{Wn(n)||jn(n)||n.matches.call(n,r)&&(e=!0)}),e;const t=v(r);return this.each((i,n)=>{t.each((o,s)=>{n===s&&(e=!0)})}),e};v.fn.remove=function(r){return this.each((e,t)=>{(!r||v(t).is(r))&&Gn(t)})};pe(["prepend","append"],(r,e)=>{v.fn[r]=function(...t){return this.each((i,n)=>{const o=n.childNodes,s=o.length,l=s?o[e?s-1:0]:jr("div");s||Yn(n,l);let c=be(t[0])?[t[0].call(n,i,n.innerHTML)]:t;i&&(c=c.map(u=>ye(u)?u:v(u).clone())),v(l)[e?"after":"before"](...c),s||Gn(l)})}});pe(["appendTo","prependTo"],(r,e)=>{v.fn[r]=function(t){const i=[],n=v(t).map((s,l)=>{const c=l.childNodes,u=c.length;if(u)return c[e?0:u-1];const h=jr("div");return Yn(l,h),i.push(h),h}),o=this[e?"insertBefore":"insertAfter"](n);return v(i).remove(),o}});const Wr=(r,e)=>Et().getComputedStyle(r).getPropertyValue(lr(e)),fs=r=>Wr(r,"box-sizing")==="border-box",yn=(r,e,t)=>{const i=e==="width"?["Left","Right"]:["Top","Bottom"];return[0,1].reduce((n,o,s)=>{let l=t+i[s];return t==="border"&&(l+="Width"),n+parseFloat(Wr(r,l)||"0")},0)},Yr=(r,e)=>{if(e==="width"||e==="height"){const t=r.getBoundingClientRect()[e];return fs(r)?`${t}px`:`${t-yn(r,e,"border")-yn(r,e,"padding")}px`}return Wr(r,e)},$a=["animation-iteration-count","column-count","fill-opacity","flex-grow","flex-shrink","font-weight","grid-area","grid-column","grid-column-end","grid-column-start","grid-row","grid-row-end","grid-row-start","line-height","opacity","order","orphans","widows","z-index","zoom"];pe(["attr","prop","css"],(r,e)=>{const t=(n,o,s)=>{if(he(s))return;if(e===0)return ps(n,o,s);if(e===1){n[o]=s;return}o=lr(o);const l=()=>o.startsWith("--")||$a.includes(o)?"":"px";n.style.setProperty(o,Kr(s)?`${s}${l()}`:s)},i=(n,o)=>e===0?us(n,o):e===1?n[o]:Yr(n,o);v.fn[r]=function(n,o){if(Rt(n))return Ue(n,(s,l)=>{this[r](s,l)}),this;if(arguments.length===1){const s=this[0];return Dt(s)?i(s,n):void 0}return this.each((s,l)=>{t(l,n,be(o)?o.call(l,s,i(l,n)):o)})}});v.fn.children=function(r){const e=[];return this.each((t,i)=>{pe(i.childNodes,n=>{Dt(n)&&(!r||v(n).is(r))&&e.push(n)})}),new De(Bi(e))};v.fn.slice=function(...r){return new De([].slice.apply(this,r))};v.fn.eq=function(r){const e=r===-1?this.slice(r):this.slice(r,+r+1);return new De(e)};const Jn=(r,e,t,i,n)=>{const o=[];let s;return r.each((l,c)=>{for(s=c[t];s&&Dt(s);){if(e===2){if(i&&v(s).is(i))break;(!n||v(s).is(n))&&o.push(s)}else if(e===0){(!i||v(s).is(i))&&o.push(s);break}else(!i||v(s).is(i))&&o.push(s);s=s[t]}}),new De(Bi(o))};pe(["","s","sUntil"],(r,e)=>{v.fn[`parent${r}`]=function(t,i){const n=e?v(this.get().reverse()):this;return Jn(n,e,"parentNode",t,i)}});v.fn.closest=function(r){if(this.is(r))return this;const e=[];return this.parents().each((t,i)=>{if(v(i).is(r))return e.push(i),!1}),new De(e)};const Gr=new WeakMap,cr=r=>Gr.get(r)??{},gs=(r,e)=>{const t=cr(r),i=qr(e);return i in t?t[i]:void 0},Zn=(r,e)=>{const t=cr(r);Ue(e,(i,n)=>{t[qr(i)]=n}),Gr.set(r,t)},vs=(r,e,t)=>{Zn(r,{[e]:t})},Pa=r=>{Gr.delete(r)},Sa=(r,e)=>{const t=cr(r);pe(e,i=>{const n=qr(i);delete t[n]}),Gr.set(r,t)},Ea=/^(?:{[\w\W]*\}|\[[\w\W]*\])$/,Aa=r=>r==="true"?!0:r==="false"?!1:r==="null"?null:r===+r+""?+r:Ea.test(r)?JSON.parse(r):r,wo=(r,e,t)=>{if(he(t)&&r.nodeType===1&&(t=r.dataset[e],ye(t)))try{t=Aa(t)}catch{}return t};v.fn.data=function(r,e){if(he(r)){if(!this.length)return;const t=this[0],i=cr(t);return t.nodeType!==1||Ue(t.dataset,n=>{i[n]=wo(t,n,i[n])}),i}if(Rt(r))return this.each(function(){Zn(this,r)});if(arguments.length===2&&he(e))return this;if(!he(e))return this.each(function(){vs(this,r,e)});if(this.length)return wo(this[0],qr(r),gs(this[0],r))};v.fn.empty=function(){return this.each((r,e)=>{e.innerHTML=""})};v.fn.extend=function(r){return Ue(r,(e,t)=>{v.fn[e]=t}),this};v.fn.filter=function(r){if(be(r))return this.map((t,i)=>r.call(i,t,i)?i:void 0);if(ye(r))return this.map((t,i)=>v(i).is(r)?i:void 0);const e=v(r);return this.map((t,i)=>e.get().includes(i)?i:void 0)};v.fn.find=function(r){const e=[];return this.each((t,i)=>{Xn(e,v(i.querySelectorAll(r)).get())}),new De(e)};v.fn.first=function(){return this.eq(0)};const Qn=(r,e)=>r!==e&&Tr(r).contains(e);v.fn.has=function(r){const e=ye(r)?this.find(r):v(r),{length:t}=e;return this.map(function(){for(let i=0;i<t;i+=1)if(Qn(this,e[i]))return this})};v.fn.hasClass=function(r){return this[0].classList.contains(r)};const ys=(r,e,t,i,n,o)=>{const s=l=>yn(r,e.toLowerCase(),l)*o;return i===2&&n&&(t+=s("margin")),fs(r)?(i===0&&(t-=s("border")),i===1&&(t-=s("border"),t-=s("padding"))):(i===0&&(t+=s("padding")),i===2&&(t+=s("border"),t+=s("padding"))),t},bs=(r,e,t,i)=>{const n=Le(),o=`client${e}`,s=`scroll${e}`,l=`offset${e}`,c=`inner${e}`;if(jn(r))return t===2?r[c]:Tr(n)[o];if(Wn(r)){const h=Tr(r);return Math.max(r.body[s],h[s],r.body[l],h[l],h[o])}const u=parseFloat(Wr(r,e.toLowerCase())||"0");return ys(r,e,u,t,i,1)},Ta=(r,e,t,i,n,o)=>{let s=be(o)?o.call(r,e,bs(r,t,i,n)):o;if(s==null)return;const l=v(r),c=t.toLowerCase();if(ye(s)&&["auto","inherit",""].includes(s)){l.css(c,s);return}const u=s.toString().replace(/\b[0-9.]*/,""),h=parseFloat(s);s=ys(r,t,h,i,n,-1)+(u||"px"),l.css(c,s)};pe(["Width","Height"],r=>{pe([`inner${r}`,r.toLowerCase(),`outer${r}`],(e,t)=>{v.fn[e]=function(i,n){const o=arguments.length&&(t<2||!ls(i)),s=i===!0||n===!0;return o?this.each((l,c)=>Ta(c,l,r,t,s,i)):this.length?bs(this[0],r,t,s):void 0}})});v.fn.hide=function(){return this.each((r,e)=>{e.style.display="none"})};pe(["val","html","text"],(r,e)=>{const i=["value","innerHTML","textContent"][e],n=s=>{if(e===2)return Ui(s,u=>Tr(u)[i]).join("");if(!s.length)return;const l=s[0],c=v(l);return e===0&&c.is("select[multiple]")?Ui(c.find("option:checked"),u=>u.value):l[i]},o=(s,l)=>{if(he(l)){if(e!==0)return;l=""}e===1&&Dt(l)&&(l=l.outerHTML),s[i]=l};v.fn[r]=function(s){return arguments.length?this.each((l,c)=>{const u=v(c),h=be(s)?s.call(c,l,n(u)):s;e===0&&Array.isArray(h)?u.is("select[multiple]")?Ui(u.find("option"),p=>p.selected=h.includes(p.value)):c.checked=h.includes(c.value):o(c,h)}):n(this)}});v.fn.index=function(r){return arguments.length?ye(r)?v(r).get().indexOf(this[0]):this.get().indexOf(v(r)[0]):this.eq(0).parent().children().get().indexOf(this[0])};v.fn.last=function(){return this.eq(-1)};pe(["","All","Until"],(r,e)=>{v.fn[`next${r}`]=function(t,i){return Jn(this,e,"nextElementSibling",t,i)}});v.fn.not=function(r){const e=this.filter(r);return this.map((t,i)=>e.index(i)>-1?void 0:i)};const Ra=Et().CustomEvent;class Ia extends Ra{constructor(e,t){super(e,t),this.data=t.data,this.namespace=t.namespace}}const nn=new WeakMap;let Da=1;const bn=r=>(nn.has(r)||nn.set(r,++Da),nn.get(r)),ko=new Map,Ir=r=>{const e=bn(r);return ko.get(e)||ko.set(e,[]).get(e)},eo=r=>{const e=r.split(".");return{type:e[0],namespace:e.slice(1).sort().join(" ")}},ws=r=>new RegExp("(?:^| )"+r.replace(" "," .* ?")+"(?: |$)"),La=(r,e,t,i)=>{const n=eo(e);return Ir(r).filter(o=>o&&(!n.type||o.type===n.type)&&(!n.namespace||ws(n.namespace).test(o.namespace))&&(!t||bn(o.func)===bn(t))&&(!i||o.selector===i))},Ma=(r,e,t,i,n)=>{let o=!1;Rt(i)&&i.useCapture&&(o=!0),e.split(" ").forEach(s=>{if(!s)return;const l=eo(s),c=(p,g)=>{t.apply(g,p.detail===null?[p]:[p].concat(p.detail))===!1&&(p.preventDefault(),p.stopPropagation())},u=p=>{p.namespace&&!ws(p.namespace).test(l.namespace)||(p.data=i,n?v(r).find(n).get().reverse().forEach(g=>{(g===p.target||Qn(g,p.target))&&c(p,g)}):c(p,r))},h={type:l.type,namespace:l.namespace,func:t,selector:n,id:Ir(r).length,proxy:u};Ir(r).push(h),r.addEventListener(h.type,u,o)})},Ba=(r,e,t,i)=>{const n=Ir(r),o=s=>{delete n[s.id],r.removeEventListener(s.type,s.proxy,!1)};e?e.split(" ").forEach(s=>{s&&La(r,s,t,i).forEach(l=>{o(l)})}):n.forEach(s=>{o(s)})};v.fn.off=function(r,e,t){return Rt(r)?(Ue(r,(i,n)=>{this.off(i,e,n)}),this):((e===!1||be(e))&&(t=e,e=void 0),t===!1&&(t=cs),this.each(function(){Ba(this,r,t,e)}))};function Xr(r,...e){return pe(e,t=>{Ue(t,(i,n)=>{he(n)||(r[i]=n)})}),r}v.fn.offsetParent=function(){const r=Le();return this.map(function(){let e=this.offsetParent;for(;e&&v(e).css("position")==="static";)e=e.offsetParent;return e||r.documentElement})};const vr=(r,e)=>parseFloat(r.css(e));v.fn.position=function(){if(!this.length)return;const r=this.eq(0);let e,t={left:0,top:0};if(r.css("position")==="fixed")e=r[0].getBoundingClientRect();else{e=r.offset();const i=r.offsetParent();t=i.offset(),t.top+=vr(i,"border-top-width"),t.left+=vr(i,"border-left-width")}return{top:e.top-t.top-vr(r,"margin-top"),left:e.left-t.left-vr(r,"margin-left")}};const ks=r=>{if(!r.getClientRects().length)return{top:0,left:0};const{top:e,left:t}=r.getBoundingClientRect(),{pageYOffset:i,pageXOffset:n}=r.ownerDocument.defaultView;return{top:e+i,left:t+n}},Fa=(r,e,t)=>{const i=v(r),n=i.css("position");n==="static"&&i.css("position","relative");const o=ks(r),s=i.css("top"),l=i.css("left");let c,u;if((n==="absolute"||n==="fixed")&&(s+l).includes("auto")){const g=i.position();c=g.top,u=g.left}else c=parseFloat(s),u=parseFloat(l);const p=be(e)?e.call(r,t,Xr({},o)):e;i.css({top:p.top!=null?p.top-o.top+c:void 0,left:p.left!=null?p.left-o.left+u:void 0})};v.fn.offset=function(r){return arguments.length?this.each(function(e){Fa(this,r,e)}):this.length?ks(this[0]):void 0};v.fn.on=function(r,e,t,i,n){if(Rt(r))return ye(e)||(t=t||e,e=void 0),Ue(r,(o,s)=>{this.on(o,e,t,s,n)}),this;if(t==null&&i==null?(i=e,t=e=void 0):i==null&&(ye(e)?(i=t,t=void 0):(i=t,t=e,e=void 0)),i===!1)i=cs;else if(!i)return this;if(n){const o=this,s=i;i=function(l,...c){return o.off(l.type,e,i),s.call(this,l,...c)}}return this.each(function(){Ma(this,r,i,t,e)})};v.fn.one=function(r,e,t,i){return this.on(r,e,t,i,!0)};pe(["","All","Until"],(r,e)=>{v.fn[`prev${r}`]=function(t,i){const n=e?v(this.get().reverse()):this;return Jn(n,e,"previousElementSibling",t,i)}});v.fn.removeAttr=function(r){const e=r.split(" ").filter(t=>t);return this.each(function(){pe(e,t=>{hs(this,t)})})};const Cs=(r,e)=>{if(he(e))return Pa(r);const t=ye(e)?e.split(" ").filter(i=>i):e;Sa(r,t)};v.fn.removeData=function(r){return this.each((e,t)=>{Cs(t,r)})};v.fn.removeProp=function(r){return this.each((e,t)=>{try{delete t[r]}catch{}})};v.fn.replaceWith=function(r){return this.each((e,t)=>{let i=r;be(i)?i=i.call(t,e,t.innerHTML):e&&!ye(i)&&(i=v(i).clone()),v(t).before(i)}),this.remove()};v.fn.replaceAll=function(r){return v(r).map((e,t)=>(v(t).replaceWith(e?this.clone():this),this.get()))};const to=r=>{if(!Rt(r)&&!Array.isArray(r))return"";const e=[],t=(i,n)=>{let o;Rt(n)?Ue(n,(s,l)=>{o=Array.isArray(n)&&!Rt(l)?"":s,t(`${i}[${o}]`,l)}):(o=n==null||n===""?"=":`=${encodeURIComponent(n)}`,e.push(encodeURIComponent(i)+o))};return Array.isArray(r)?pe(r,({name:i,value:n})=>t(i,n)):Ue(r,t),e.join("&")},ki=new WeakMap,xs=r=>{const e=[...r.elements],t=ki.get(r)||[],i=(n,o)=>n.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1;return[...e,...t].sort(i)},$s=r=>{const e=[];return r.each((t,i)=>{const n=i instanceof HTMLFormElement?xs(i):[i];v(n).each((o,s)=>{const l=v(s),c=s.type,u=s.nodeName.toLowerCase();u!=="fieldset"&&s.name&&!s.disabled&&["input","select","textarea","keygen","mdui-checkbox","mdui-radio-group","mdui-switch","mdui-text-field","mdui-select","mdui-slider","mdui-range-slider","mdui-segmented-button-group"].includes(u)&&!["submit","button","image","reset","file"].includes(c)&&(!["radio","checkbox"].includes(c)||s.checked)&&(!["mdui-checkbox","mdui-switch"].includes(u)||s.checked)&&e.push({name:s.name,value:l.val()})})}),e};v.fn.serializeArray=function(){return $s(this).map(r=>Array.isArray(r.value)?r.value.map(e=>({name:r.name,value:e})):r).flat()};v.fn.serialize=function(){return to(this.serializeArray())};v.fn.serializeObject=function(){const r={};return $s(this).forEach(e=>{const{name:t,value:i}=e;if(!Object.prototype.hasOwnProperty.call(r,t))r[t]=i;else{const n=r[t];Array.isArray(n)||(r[t]=[n]),Array.isArray(i)?r[t].push(...i):r[t].push(i)}}),r};const on={},Oa=r=>{const e=Le();let t,i;return on[r]||(t=jr(r),Yn(e.body,t),i=Yr(t,"display"),Gn(t),i==="none"&&(i="block"),on[r]=i),on[r]};v.fn.show=function(){return this.each((r,e)=>{e.style.display==="none"&&(e.style.display=""),Yr(e,"display")==="none"&&(e.style.display=Oa(e.nodeName))})};v.fn.siblings=function(r){return this.prevAll(r).add(this.nextAll(r))};v.fn.toggle=function(){return this.each((r,e)=>{Yr(e,"display")==="none"?v(e).show():v(e).hide()})};v.fn.trigger=function(r,e=null,t){const{type:i,namespace:n}=eo(r),o=new Ia(i,{detail:e,data:null,namespace:n,bubbles:!0,cancelable:!1,composed:!0,...t});return this.each((s,l)=>{l.dispatchEvent(o)})};const _a="ajaxStart",Co="ajaxSuccess",yr="ajaxError",sn="ajaxComplete",Ki={},Na=r=>["GET","HEAD"].includes(r),xo=(r,e)=>`${r}&${e}`.replace(/[&?]{1,2}/,"?"),za=r=>{const e=Et();return/^([\w-]+:)?\/\/([^/]+)/.test(r)&&RegExp.$2!==e.location.host},Va=r=>r>=200&&r<300||[0,304].includes(r),Ha=r=>{const e={url:"",method:"GET",data:"",processData:!0,async:!0,cache:!0,username:"",password:"",headers:{},xhrFields:{},statusCode:{},dataType:"",contentType:"application/x-www-form-urlencoded",timeout:0,global:!0};return Ue(Ki,(t,i)=>{!["beforeSend","success","error","complete","statusCode"].includes(t)&&!he(i)&&(e[t]=i)}),Xr({},e,r)},Ps=r=>{const e=Le(),t=Et();let i=!1;const n={},o={},s=Ha(r),l=s.method.toUpperCase();let{data:c,url:u}=s;u=u||t.location.toString();const{processData:h,async:p,cache:g,username:w,password:k,headers:C,xhrFields:x,statusCode:T,dataType:D,contentType:K,timeout:G,global:R}=s,I=Na(l);c&&(I||h)&&!ye(c)&&!(c instanceof ArrayBuffer)&&!(c instanceof Blob)&&!(c instanceof Document)&&!(c instanceof FormData)&&(c=to(c)),c&&I&&(u=xo(u,c),c=null);const P=(F,J,...ne)=>{R&&v(e).trigger(F,J==="success"?o:n);let me,z;J in Ki&&(me=Ki[J](...ne)),s[J]&&(z=s[J](...ne)),J==="beforeSend"&&[me,z].includes(!1)&&(i=!0)};return(()=>{let F;return new Promise((J,ne)=>{const me=ce=>ne(new Error(ce));I&&!g&&(u=xo(u,`_=${Date.now()}`));const z=new XMLHttpRequest;z.open(l,u,p,w,k),(K||c&&!I&&K!==!1)&&z.setRequestHeader("Content-Type",K),D==="json"&&z.setRequestHeader("Accept","application/json, text/javascript"),Ue(C,(ce,ve)=>{he(ve)||z.setRequestHeader(ce,ve+"")}),za(u)||z.setRequestHeader("X-Requested-With","XMLHttpRequest"),Ue(x,(ce,ve)=>{z[ce]=ve}),n.xhr=o.xhr=z,n.options=o.options=s;let le;if(z.onload=()=>{le&&clearTimeout(le);const ce=Va(z.status);let ve;if(ce)if(F=z.status===204||l==="HEAD"?"nocontent":z.status===304?"notmodified":"success",D==="json"||!D&&(z.getResponseHeader("content-type")||"").includes("json")){try{ve=l==="HEAD"?void 0:JSON.parse(z.responseText),o.response=ve}catch{F="parsererror",P(yr,"error",z,F),me(F)}F!=="parsererror"&&(P(Co,"success",ve,F,z),J(ve))}else ve=l==="HEAD"?void 0:z.responseType==="text"||z.responseType===""?z.responseText:z.response,o.response=ve,P(Co,"success",ve,F,z),J(ve);else F="error",P(yr,"error",z,F),me(F);pe([Ki.statusCode??{},T],Oe=>{Oe[z.status]&&(ce?Oe[z.status](ve,F,z):Oe[z.status](z,F))}),P(sn,"complete",z,F)},z.onerror=()=>{le&&clearTimeout(le),P(yr,"error",z,z.statusText),P(sn,"complete",z,"error"),me(z.statusText)},z.onabort=()=>{let ce="abort";le&&(ce="timeout",clearTimeout(le)),P(yr,"error",z,ce),P(sn,"complete",z,ce),me(ce)},P(_a,"beforeSend",z,s),i)return me("cancel");G>0&&(le=t.setTimeout(()=>z.abort(),G)),z.send(c)})})()};v.ajax=Ps;const Ua=r=>Xr(Ki,r);v.ajaxSetup=Ua;v.contains=Qn;function Ka(r,e,t){return Rt(e)?(Zn(r,e),e):he(t)?he(e)?cr(r):gs(r,e):(vs(r,e,t),t)}v.data=Ka;v.each=ms;v.extend=function(r,...e){return e.length?Xr(r,...e):(Ue(r,(t,i)=>{this[t]=i}),this)};v.map=Ui;v.merge=Xn;v.param=to;v.removeData=Cs;v.unique=Bi;function a(r,e,t,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(r,e,t,i);else for(var l=r.length-1;l>=0;l--)(s=r[l])&&(o=(n<3?s(o):n>3?s(e,t,o):s(e,t))||o);return n>3&&o&&Object.defineProperty(e,t,o),o}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Sr=globalThis,io=Sr.ShadowRoot&&(Sr.ShadyCSS===void 0||Sr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ro=Symbol(),$o=new WeakMap;let Ss=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==ro)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(io&&e===void 0){const i=t!==void 0&&t.length===1;i&&(e=$o.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&$o.set(t,e))}return e}toString(){return this.cssText}};const qa=r=>new Ss(typeof r=="string"?r:r+"",void 0,ro),N=(r,...e)=>{const t=r.length===1?r[0]:e.reduce((i,n,o)=>i+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+r[o+1],r[0]);return new Ss(t,r,ro)},ja=(r,e)=>{if(io)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const t of e){const i=document.createElement("style"),n=Sr.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=t.cssText,r.appendChild(i)}},Po=io?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return qa(t)})(r):r;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Wa,defineProperty:Ya,getOwnPropertyDescriptor:Ga,getOwnPropertyNames:Xa,getOwnPropertySymbols:Ja,getPrototypeOf:Za}=Object,Jr=globalThis,So=Jr.trustedTypes,Qa=So?So.emptyScript:"",el=Jr.reactiveElementPolyfillSupport,qi=(r,e)=>r,Si={toAttribute(r,e){switch(e){case Boolean:r=r?Qa:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},no=(r,e)=>!Wa(r,e),Eo={attribute:!0,type:String,converter:Si,reflect:!1,useDefault:!1,hasChanged:no};Symbol.metadata??=Symbol("metadata"),Jr.litPropertyMetadata??=new WeakMap;let Ci=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Eo){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(e,i,t);n!==void 0&&Ya(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){const{get:n,set:o}=Ga(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:n,set(s){const l=n?.call(this);o?.call(this,s),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Eo}static _$Ei(){if(this.hasOwnProperty(qi("elementProperties")))return;const e=Za(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(qi("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(qi("properties"))){const t=this.properties,i=[...Xa(t),...Ja(t)];for(const n of i)this.createProperty(n,t[n])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[i,n]of t)this.elementProperties.set(i,n)}this._$Eh=new Map;for(const[t,i]of this.elementProperties){const n=this._$Eu(t,i);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const n of i)t.unshift(Po(n))}else e!==void 0&&t.push(Po(e));return t}static _$Eu(e,t){const i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ja(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(n!==void 0&&i.reflect===!0){const o=(i.converter?.toAttribute!==void 0?i.converter:Si).toAttribute(t,i.type);this._$Em=e,o==null?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,n=i._$Eh.get(e);if(n!==void 0&&this._$Em!==n){const o=i.getPropertyOptions(n),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:Si;this._$Em=n,this[n]=s.fromAttribute(t,o.type)??this._$Ej?.get(n)??null,this._$Em=null}}requestUpdate(e,t,i){if(e!==void 0){const n=this.constructor,o=this[e];if(i??=n.getPropertyOptions(e),!((i.hasChanged??no)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:o},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),o!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[n,o]of this._$Ep)this[n]=o;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[n,o]of i){const{wrapped:s}=o,l=this[n];s!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,o,l)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};Ci.elementStyles=[],Ci.shadowRootOptions={mode:"open"},Ci[qi("elementProperties")]=new Map,Ci[qi("finalized")]=new Map,el?.({ReactiveElement:Ci}),(Jr.reactiveElementVersions??=[]).push("2.1.0");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const oo=globalThis,Dr=oo.trustedTypes,Ao=Dr?Dr.createPolicy("lit-html",{createHTML:r=>r}):void 0,Es="$lit$",Ht=`lit$${Math.random().toFixed(9).slice(2)}$`,As="?"+Ht,tl=`<${As}>`,li=document,Ji=()=>li.createComment(""),Zi=r=>r===null||typeof r!="object"&&typeof r!="function",so=Array.isArray,il=r=>so(r)||typeof r?.[Symbol.iterator]=="function",an=`[ 	
\f\r]`,Ni=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,To=/-->/g,Ro=/>/g,ei=RegExp(`>|${an}(?:([^\\s"'>=/]+)(${an}*=${an}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Io=/'/g,Do=/"/g,Ts=/^(?:script|style|textarea|title)$/i,rl=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),m=rl(1),Ve=Symbol.for("lit-noChange"),re=Symbol.for("lit-nothing"),Lo=new WeakMap,ni=li.createTreeWalker(li,129);function Rs(r,e){if(!so(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ao!==void 0?Ao.createHTML(e):e}const nl=(r,e)=>{const t=r.length-1,i=[];let n,o=e===2?"<svg>":e===3?"<math>":"",s=Ni;for(let l=0;l<t;l++){const c=r[l];let u,h,p=-1,g=0;for(;g<c.length&&(s.lastIndex=g,h=s.exec(c),h!==null);)g=s.lastIndex,s===Ni?h[1]==="!--"?s=To:h[1]!==void 0?s=Ro:h[2]!==void 0?(Ts.test(h[2])&&(n=RegExp("</"+h[2],"g")),s=ei):h[3]!==void 0&&(s=ei):s===ei?h[0]===">"?(s=n??Ni,p=-1):h[1]===void 0?p=-2:(p=s.lastIndex-h[2].length,u=h[1],s=h[3]===void 0?ei:h[3]==='"'?Do:Io):s===Do||s===Io?s=ei:s===To||s===Ro?s=Ni:(s=ei,n=void 0);const w=s===ei&&r[l+1].startsWith("/>")?" ":"";o+=s===Ni?c+tl:p>=0?(i.push(u),c.slice(0,p)+Es+c.slice(p)+Ht+w):c+Ht+(p===-2?l:w)}return[Rs(r,o+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class Qi{constructor({strings:e,_$litType$:t},i){let n;this.parts=[];let o=0,s=0;const l=e.length-1,c=this.parts,[u,h]=nl(e,t);if(this.el=Qi.createElement(u,i),ni.currentNode=this.el.content,t===2||t===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=ni.nextNode())!==null&&c.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(const p of n.getAttributeNames())if(p.endsWith(Es)){const g=h[s++],w=n.getAttribute(p).split(Ht),k=/([.?@])?(.*)/.exec(g);c.push({type:1,index:o,name:k[2],strings:w,ctor:k[1]==="."?sl:k[1]==="?"?al:k[1]==="@"?ll:Zr}),n.removeAttribute(p)}else p.startsWith(Ht)&&(c.push({type:6,index:o}),n.removeAttribute(p));if(Ts.test(n.tagName)){const p=n.textContent.split(Ht),g=p.length-1;if(g>0){n.textContent=Dr?Dr.emptyScript:"";for(let w=0;w<g;w++)n.append(p[w],Ji()),ni.nextNode(),c.push({type:2,index:++o});n.append(p[g],Ji())}}}else if(n.nodeType===8)if(n.data===As)c.push({type:2,index:o});else{let p=-1;for(;(p=n.data.indexOf(Ht,p+1))!==-1;)c.push({type:7,index:o}),p+=Ht.length-1}o++}}static createElement(e,t){const i=li.createElement("template");return i.innerHTML=e,i}}function Ei(r,e,t=r,i){if(e===Ve)return e;let n=i!==void 0?t._$Co?.[i]:t._$Cl;const o=Zi(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),o===void 0?n=void 0:(n=new o(r),n._$AT(r,t,i)),i!==void 0?(t._$Co??=[])[i]=n:t._$Cl=n),n!==void 0&&(e=Ei(r,n._$AS(r,e.values),n,i)),e}class ol{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??li).importNode(t,!0);ni.currentNode=n;let o=ni.nextNode(),s=0,l=0,c=i[0];for(;c!==void 0;){if(s===c.index){let u;c.type===2?u=new dr(o,o.nextSibling,this,e):c.type===1?u=new c.ctor(o,c.name,c.strings,this,e):c.type===6&&(u=new cl(o,this,e)),this._$AV.push(u),c=i[++l]}s!==c?.index&&(o=ni.nextNode(),s++)}return ni.currentNode=li,n}p(e){let t=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class dr{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=re,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Ei(this,e,t),Zi(e)?e===re||e==null||e===""?(this._$AH!==re&&this._$AR(),this._$AH=re):e!==this._$AH&&e!==Ve&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):il(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==re&&Zi(this._$AH)?this._$AA.nextSibling.data=e:this.T(li.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,n=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Qi.createElement(Rs(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{const o=new ol(n,this),s=o.u(this.options);o.p(t),this.T(s),this._$AH=o}}_$AC(e){let t=Lo.get(e.strings);return t===void 0&&Lo.set(e.strings,t=new Qi(e)),t}k(e){so(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,n=0;for(const o of e)n===t.length?t.push(i=new dr(this.O(Ji()),this.O(Ji()),this,this.options)):i=t[n],i._$AI(o),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e&&e!==this._$AB;){const i=e.nextSibling;e.remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class Zr{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,o){this.type=1,this._$AH=re,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=o,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=re}_$AI(e,t=this,i,n){const o=this.strings;let s=!1;if(o===void 0)e=Ei(this,e,t,0),s=!Zi(e)||e!==this._$AH&&e!==Ve,s&&(this._$AH=e);else{const l=e;let c,u;for(e=o[0],c=0;c<o.length-1;c++)u=Ei(this,l[i+c],t,c),u===Ve&&(u=this._$AH[c]),s||=!Zi(u)||u!==this._$AH[c],u===re?e=re:e!==re&&(e+=(u??"")+o[c+1]),this._$AH[c]=u}s&&!n&&this.j(e)}j(e){e===re?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class sl extends Zr{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===re?void 0:e}}class al extends Zr{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==re)}}class ll extends Zr{constructor(e,t,i,n,o){super(e,t,i,n,o),this.type=5}_$AI(e,t=this){if((e=Ei(this,e,t,0)??re)===Ve)return;const i=this._$AH,n=e===re&&i!==re||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==re&&(i===re||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class cl{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Ei(this,e)}}const dl=oo.litHtmlPolyfillSupport;dl?.(Qi,dr),(oo.litHtmlVersions??=[]).push("3.3.0");const ul=(r,e,t)=>{const i=t?.renderBefore??e;let n=i._$litPart$;if(n===void 0){const o=t?.renderBefore??null;i._$litPart$=n=new dr(e.insertBefore(Ji(),o),o,void 0,t??{})}return n._$AI(r),n};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ao=globalThis;let we=class extends Ci{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ul(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ve}};we._$litElement$=!0,we.finalized=!0,ao.litElementHydrateSupport?.({LitElement:we});const hl=ao.litElementPolyfillSupport;hl?.({LitElement:we});(ao.litElementVersions??=[]).push("4.2.0");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const M=r=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(r,e)}):customElements.define(r,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const pl={attribute:!0,type:String,converter:Si,reflect:!1,hasChanged:no},ml=(r=pl,e,t)=>{const{kind:i,metadata:n}=t;let o=globalThis.litPropertyMetadata.get(n);if(o===void 0&&globalThis.litPropertyMetadata.set(n,o=new Map),i==="setter"&&((r=Object.create(r)).wrapped=!0),o.set(t.name,r),i==="accessor"){const{name:s}=t;return{set(l){const c=e.get.call(this);e.set.call(this,l),this.requestUpdate(s,c,r)},init(l){return l!==void 0&&this.C(s,void 0,r,l),l}}}if(i==="setter"){const{name:s}=t;return function(l){const c=this[s];e.call(this,l),this.requestUpdate(s,c,r)}}throw Error("Unsupported decorator location: "+i)};function d(r){return(e,t)=>typeof t=="object"?ml(r,e,t):((i,n,o)=>{const s=n.hasOwnProperty(o);return n.constructor.createProperty(o,i),s?Object.getOwnPropertyDescriptor(n,o):void 0})(r,e,t)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Y(r){return d({...r,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Is=(r,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(r,e,t),t);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ds(r,e){return(t,i,n)=>{const o=s=>s.renderRoot?.querySelector(r)??null;return Is(t,i,{get(){return o(this)}})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ge(r){return(e,t)=>{const{slot:i,selector:n}=r??{},o="slot"+(i?`[name=${i}]`:":not([name])");return Is(e,t,{get(){const s=this.renderRoot?.querySelector(o),l=s?.assignedElements(r)??[];return n===void 0?l:l.filter(c=>c.matches(n))}})}}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const q=r=>r??re;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const kt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},Fi=r=>(...e)=>({_$litDirective$:r,values:e});let ur=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ls="important",fl=" !"+Ls,It=Fi(class extends ur{constructor(r){if(super(r),r.type!==kt.ATTRIBUTE||r.name!=="style"||r.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(r){return Object.keys(r).reduce((e,t)=>{const i=r[t];return i==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(r,[e]){const{style:t}=r.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?t.removeProperty(i):t[i]=null);for(const i in e){const n=e[i];if(n!=null){this.ft.add(i);const o=typeof n=="string"&&n.endsWith(fl);i.includes("-")||o?t.setProperty(i,o?n.slice(0,-11):n,o?Ls:""):t[i]=n}}return Ve}});class Z extends we{emit(e,t){const i=new CustomEvent(e,Object.assign({bubbles:!0,cancelable:!1,composed:!0,detail:{}},t));return this.dispatchEvent(i)}}class $e{constructor(e,...t){this.slotNames=[],(this.host=e).addController(this),this.slotNames=t,this.onSlotChange=this.onSlotChange.bind(this)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.onSlotChange),Rr()||v(()=>{this.host.requestUpdate()})}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.onSlotChange)}test(e){return e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hasDefaultSlot(){return[...this.host.childNodes].some(e=>e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==""||e.nodeType===e.ELEMENT_NODE&&!e.hasAttribute("slot"))}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}onSlotChange(e){const t=e.target;(this.slotNames.includes("[default]")&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}}const te=m`${re}`,j=N`
  :host {
    box-sizing: border-box;
  }
  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }
  :host(:focus),
  :host(:focus-visible),
  :host *:focus,
  :host *:focus-visible {
    outline: none;
  }
  [hidden] {
    display: none !important;
  }
`;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let wn=class extends ur{constructor(e){if(super(e),this.it=re,e.type!==kt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===re||e==null)return this._t=void 0,this.it=e;if(e===Ve)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;const t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};wn.directiveName="unsafeHTML",wn.resultType=1;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class kn extends wn{}kn.directiveName="unsafeSVG",kn.resultType=2;const Ms=Fi(kn);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const gl=r=>r===null||typeof r!="object"&&typeof r!="function",Bs=r=>r.strings===void 0,vl={},yl=(r,e=vl)=>r._$AH=e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ji=(r,e)=>{const t=r._$AN;if(t===void 0)return!1;for(const i of t)i._$AO?.(e,!1),ji(i,e);return!0},Lr=r=>{let e,t;do{if((e=r._$AM)===void 0)break;t=e._$AN,t.delete(r),r=e}while(t?.size===0)},Fs=r=>{for(let e;e=r._$AM;r=e){let t=e._$AN;if(t===void 0)e._$AN=t=new Set;else if(t.has(r))break;t.add(r),kl(e)}};function bl(r){this._$AN!==void 0?(Lr(this),this._$AM=r,Fs(this)):this._$AM=r}function wl(r,e=!1,t=0){const i=this._$AH,n=this._$AN;if(n!==void 0&&n.size!==0)if(e)if(Array.isArray(i))for(let o=t;o<i.length;o++)ji(i[o],!1),Lr(i[o]);else i!=null&&(ji(i,!1),Lr(i));else ji(this,r)}const kl=r=>{r.type==kt.CHILD&&(r._$AP??=wl,r._$AQ??=bl)};class Os extends ur{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),Fs(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(ji(this,e),Lr(this))}setValue(e){if(Bs(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Cl{constructor(e){this.G=e}disconnect(){this.G=void 0}reconnect(e){this.G=e}deref(){return this.G}}class xl{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){this.Y??=new Promise(e=>this.Z=e)}resume(){this.Z?.(),this.Y=this.Z=void 0}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Mo=r=>!gl(r)&&typeof r.then=="function",Bo=1073741823;class $l extends Os{constructor(){super(...arguments),this._$Cwt=Bo,this._$Cbt=[],this._$CK=new Cl(this),this._$CX=new xl}render(...e){return e.find(t=>!Mo(t))??Ve}update(e,t){const i=this._$Cbt;let n=i.length;this._$Cbt=t;const o=this._$CK,s=this._$CX;this.isConnected||this.disconnected();for(let l=0;l<t.length&&!(l>this._$Cwt);l++){const c=t[l];if(!Mo(c))return this._$Cwt=l,c;l<n&&c===i[l]||(this._$Cwt=Bo,n=0,Promise.resolve(c).then(async u=>{for(;s.get();)await s.get();const h=o.deref();if(h!==void 0){const p=h._$Cbt.indexOf(c);p>-1&&p<h._$Cwt&&(h._$Cwt=p,h.setValue(u))}}))}return Ve}disconnected(){this._$CK.disconnect(),this._$CX.pause()}reconnected(){this._$CK.reconnect(this),this._$CX.resume()}}const Pl=Fi($l),Sl=N`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    font-weight: normal;
    font-family: 'Material Icons';
    font-display: block;
    font-style: normal;
    line-height: 1;
    direction: ltr;
    letter-spacing: normal;
    white-space: nowrap;
    text-transform: none;
    word-wrap: normal;
    /* Support for all WebKit browsers. */
    -webkit-font-smoothing: antialiased;
    /* Support for Safari and Chrome. */
    text-rendering: optimizelegibility;
    /* Support for Firefox. */
    -moz-osx-font-smoothing: grayscale;
    font-size: 1.5rem;
  }
  svg,
  ::slotted(svg) {
    width: 100%;
    height: 100%;
    fill: currentcolor;
  }
`;let Ai=class extends Z{constructor(){super(...arguments),this.hasSlotController=new $e(this,"[default]")}render(){const e=()=>{if(this.name){const[t,i]=this.name.split("--");return m`<span
          translate="no"
          style=${It({fontFamily:new Map([["outlined","Material Icons Outlined"],["filled","Material Icons"],["rounded","Material Icons Round"],["sharp","Material Icons Sharp"],["two-tone","Material Icons Two Tone"]]).get(i)})}
        >
          ${t}
        </span>`}return this.src?m`${Pl(Ps({url:this.src}).then(Ms))}`:m``};return this.hasSlotController.test("[default]")?m`<slot></slot>`:e()}};Ai.styles=[j,Sl];a([d({reflect:!0})],Ai.prototype,"name",void 0);a([d({reflect:!0})],Ai.prototype,"src",void 0);Ai=a([M("mdui-icon")],Ai);const El=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-full);
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
    white-space: nowrap;
    vertical-align: middle;
    border-radius: var(--shape-corner);
    user-select: none;
    width: 2.5rem;
    height: 2.5rem;
    background-color: rgb(var(--mdui-color-primary-container));
    color: rgb(var(--mdui-color-on-primary-container));
    font-size: var(--mdui-typescale-title-medium-size);
    font-weight: var(--mdui-typescale-title-medium-weight);
    letter-spacing: var(--mdui-typescale-title-medium-tracking);
    line-height: var(--mdui-typescale-title-medium-line-height);
  }
  img {
    width: 100%;
    height: 100%;
  }
  mdui-icon,
  ::slotted(mdui-icon) {
    font-size: 1.5em;
  }
`;let qt=class extends Z{constructor(){super(...arguments),this.hasSlotController=new $e(this,"[default]")}render(){return this.hasSlotController.test("[default]")?m`<slot></slot>`:this.src?m`<img
            part="image"
            alt=${q(this.label)}
            src=${this.src}
            style=${It({objectFit:this.fit})}
          />`:this.icon?m`<mdui-icon part="icon" name=${this.icon}></mdui-icon>`:te}};qt.styles=[j,El];a([d({reflect:!0})],qt.prototype,"src",void 0);a([d({reflect:!0})],qt.prototype,"fit",void 0);a([d({reflect:!0})],qt.prototype,"icon",void 0);a([d({reflect:!0})],qt.prototype,"label",void 0);qt=a([M("mdui-avatar")],qt);const Al=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-full);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: var(--shape-corner);
    padding-left: 0.25rem;
    padding-right: 0.25rem;
    color: rgb(var(--mdui-color-on-error));
    background-color: rgb(var(--mdui-color-error));
    height: 1rem;
    min-width: 1rem;
    font-size: var(--mdui-typescale-label-small-size);
    font-weight: var(--mdui-typescale-label-small-weight);
    letter-spacing: var(--mdui-typescale-label-small-tracking);
    line-height: var(--mdui-typescale-label-small-line-height);
  }
  :host([variant='small']) {
    min-width: 0;
    padding: 0;
    width: 0.375rem;
    height: 0.375rem;
  }
`;let er=class extends Z{constructor(){super(...arguments),this.variant="large"}render(){return this.variant==="small"?te:m`<slot></slot>`}};er.styles=[j,Al];a([d({reflect:!0})],er.prototype,"variant",void 0);er=a([M("mdui-badge")],er);const $=r=>r!==null&&r.toLowerCase()!=="false";class Re{constructor(e,t){this.defined=!1,(this.host=e).addController(this),this.relatedElements=t.relatedElements,this.needDomReady=t.needDomReady||!!t.relatedElements,this.onSlotChange=this.onSlotChange.bind(this)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.onSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.onSlotChange)}isDefined(){return this.defined?!0:(this.defined=(!this.needDomReady||Rr())&&!this.getUndefinedLocalNames().length,this.defined)}async whenDefined(){if(this.defined)return Promise.resolve();const e=Le();this.needDomReady&&!Rr(e)&&await new Promise(i=>{e.addEventListener("DOMContentLoaded",()=>i(),{once:!0})});const t=this.getUndefinedLocalNames();if(t.length){const i=[];t.forEach(n=>{i.push(customElements.whenDefined(n))}),await Promise.all(i)}this.defined=!0}getScopeLocalNameSelector(){const e=this.relatedElements;return e?Array.isArray(e)?e.map(t=>`${t}:not(:defined)`).join(","):Object.keys(e).filter(t=>!e[t]).map(t=>`${t}:not(:defined)`).join(","):null}getGlobalLocalNameSelector(){const e=this.relatedElements;return!e||Array.isArray(e)?null:Object.keys(e).filter(t=>e[t]).map(t=>`${t}:not(:defined)`).join(",")}getUndefinedLocalNames(){const e=this.getScopeLocalNameSelector(),t=this.getGlobalLocalNameSelector(),i=e?[...this.host.querySelectorAll(e)]:[],n=t?[...Le().querySelectorAll(t)]:[],o=[...i,...n].map(s=>s.localName);return Bi(o)}onSlotChange(){const e=this.getScopeLocalNameSelector();e&&this.host.querySelectorAll(e).length&&(this.defined=!1)}}function L(r,e=!1){return(t,i)=>{const{update:n}=t;r in t&&(t.update=function(o){if(o.has(r)){const s=o.get(r),l=this[r];s!==l&&(!e||this.hasUpdated)&&this[i](s,l)}n.call(this,o)})}}const br=new WeakMap,lo=r=>{class e extends r{constructor(...i){super(...i),this.scrollBehaviorDefinedController=new Re(this,{needDomReady:!0}),this.lastScrollTopThreshold=0,this.lastScrollTopNoThreshold=0,this.isParentLayout=!1,this.onListeningScroll=this.onListeningScroll.bind(this)}get scrollPaddingPosition(){throw new Error("Must implement scrollPaddingPosition getter")}async onScrollTargetChange(i,n){const o=this.hasUpdated;if(await this.scrollBehaviorDefinedController.whenDefined(),o&&(this.setContainerPadding("remove",i),this.setContainerPadding("add",n)),!this.scrollBehavior)return;const s=this.getListening(i);s&&s.removeEventListener("scroll",this.onListeningScroll);const l=this.getListening(n);l&&(this.updateScrollTop(l),l.addEventListener("scroll",this.onListeningScroll))}async onScrollBehaviorChange(){await this.scrollBehaviorDefinedController.whenDefined();const i=this.getListening(this.scrollTarget);i&&(this.scrollBehavior?(this.updateScrollTop(i),i.addEventListener("scroll",this.onListeningScroll)):i.removeEventListener("scroll",this.onListeningScroll))}connectedCallback(){super.connectedCallback(),this.scrollBehaviorDefinedController.whenDefined().then(()=>{this.isParentLayout=ar(this.parentElement,"mdui-layout"),this.setContainerPadding("add",this.scrollTarget)})}disconnectedCallback(){super.disconnectedCallback(),this.scrollBehaviorDefinedController.whenDefined().then(()=>{this.setContainerPadding("remove",this.scrollTarget)})}hasScrollBehavior(i){const n=this.scrollBehavior?.split(" ")??[];return Array.isArray(i)?!!n.filter(o=>i.includes(o)).length:n.includes(i)}runScrollThreshold(i,n){}runScrollNoThreshold(i,n){}setContainerPadding(i,n){const o=this.getContainer(n);if(!o||this.isParentLayout)return;const s=this.scrollPaddingPosition,l=s==="top"?"paddingTop":"paddingBottom";if(i==="add"||i==="update"){const c=["fixed","absolute"].includes(v(this).css("position"))?this.offsetHeight:null;if(v(o).css({[l]:c}),i==="add"&&c!==null){const u=br.get(o)??{top:[],bottom:[]};u[s].push(this),br.set(o,u)}}if(i==="remove"){const c=br.get(o);if(!c)return;const u=c[s].indexOf(this);u>-1&&(c[s].splice(u,1),br.set(o,c)),c[s].length||v(o).css({[l]:null})}}onListeningScroll(){const i=this.getListening(this.scrollTarget);window.requestAnimationFrame(()=>this.onScroll(i))}onScroll(i){const n=i.scrollY??i.scrollTop;this.lastScrollTopNoThreshold!==n&&(this.runScrollNoThreshold(n<this.lastScrollTopNoThreshold,n),this.lastScrollTopNoThreshold=n),Math.abs(n-this.lastScrollTopThreshold)>(this.scrollThreshold||0)&&(this.runScrollThreshold(n<this.lastScrollTopThreshold,n),this.lastScrollTopThreshold=n)}updateScrollTop(i){this.lastScrollTopThreshold=this.lastScrollTopNoThreshold=i.scrollY??i.scrollTop}getListening(i){return i?v(i)[0]:window}getContainer(i){return i?v(i)[0]:document.body}}return a([d({attribute:"scroll-target"})],e.prototype,"scrollTarget",void 0),a([d({reflect:!0,attribute:"scroll-behavior"})],e.prototype,"scrollBehavior",void 0),a([d({type:Number,reflect:!0,attribute:"scroll-threshold"})],e.prototype,"scrollThreshold",void 0),a([L("scrollTarget")],e.prototype,"onScrollTargetChange",null),a([L("scrollBehavior")],e.prototype,"onScrollBehaviorChange",null),e};let Tl=0;const Gt=()=>++Tl;let Nt,ln;const Ft=(r,e)=>{const t=v(r),i=Gt(),n={unobserve:()=>{t.each((o,s)=>{const l=Nt.get(s),c=l.coArr.findIndex(u=>u.key===i);c!==-1&&l.coArr.splice(c,1),l.coArr.length?Nt.set(s,l):(ln.unobserve(s),Nt.delete(s))})}};return Nt||(Nt=new WeakMap,ln=new ResizeObserver(o=>{o.forEach(s=>{const l=s.target,c=Nt.get(l);c.entry=s,c.coArr.forEach(u=>{u.callback.call(n,s,n)})})})),t.each((o,s)=>{const l=Nt.get(s)??{coArr:[]};l.coArr.length&&l.entry&&e.call(n,l.entry,n),l.coArr.push({callback:e,key:i}),Nt.set(s,l),ln.observe(s)}),n};class Rl{constructor(){this.states=[]}registerMain(e){this.$main=v(e)}unregisterMain(){this.$main=void 0}registerItem(e){const t={element:e};this.states.push(t),t.observeResize=Ft(t.element,()=>{this.updateLayout(t.element,{width:this.isNoWidth(t)?0:void 0})}),this.items=void 0,this.resort(),this.updateLayout()}unregisterItem(e){const t=this.states.findIndex(n=>n.element===e);if(t<0)return;this.states[t].observeResize?.unobserve(),this.items=void 0,this.states.splice(t,1),this.states[t]&&this.updateLayout(this.states[t].element)}getItems(){if(!this.items){const e=this.states.map(t=>t.element);this.items=e.sort((t,i)=>{const n=t.compareDocumentPosition(i);return n&Node.DOCUMENT_POSITION_FOLLOWING?-1:n&Node.DOCUMENT_POSITION_PRECEDING?1:0})}return this.items}getMain(){return this.$main?this.$main[0]:void 0}getItemsAndMain(){return[...this.getItems(),this.getMain()].filter(e=>e)}updateOrder(){this.resort(),this.updateLayout()}updateLayout(e,t){const i=e?{element:e,width:t?.width,height:t?.height}:void 0,n=i?this.states.findIndex(s=>s.element===i.element):0;if(n<0)return;Object.assign(this.states[n],i),this.states.forEach((s,l)=>{if(l<n)return;const c=s.element.layoutPlacement,u=l>0?this.states[l-1]:void 0,h=u?.top??0,p=u?.right??0,g=u?.bottom??0,w=u?.left??0;switch(Object.assign(s,{top:h,right:p,bottom:g,left:w}),c){case"top":case"bottom":s[c]+=s.height??s.element.offsetHeight;break;case"right":case"left":s[c]+=(this.isNoWidth(s)?0:s.width)??s.element.offsetWidth;break}s.height=s.width=void 0,v(s.element).css({position:"absolute",top:c==="bottom"?null:h,right:c==="left"?null:p,bottom:c==="top"?null:g,left:c==="right"?null:w})});const o=this.states[this.states.length-1];this.$main&&this.$main.css({paddingTop:o.top,paddingRight:o.right,paddingBottom:o.bottom,paddingLeft:o.left})}resort(){const e=this.getItems();this.states.sort((t,i)=>{const n=t.element.order??0,o=i.element.order??0;return n>o?1:n<o?-1:e.indexOf(t.element)>e.indexOf(i.element)?1:e.indexOf(t.element)<e.indexOf(i.element)?-1:0})}isNoWidth(e){return ar(e.element,"mdui-navigation-drawer")&&e.element.isModal}}const cn=new WeakMap,_s=r=>(cn.has(r)||cn.set(r,new Rl),cn.get(r));class Xt extends Z{constructor(){super(...arguments),this.isParentLayout=!1}get layoutPlacement(){throw new Error("Must implement placement getter!")}onOrderChange(){this.layoutManager?.updateOrder()}connectedCallback(){super.connectedCallback();const e=this.parentElement;this.isParentLayout=ar(e,"mdui-layout"),this.isParentLayout&&(this.layoutManager=_s(e),this.layoutManager.registerItem(this))}disconnectedCallback(){super.disconnectedCallback(),this.layoutManager&&this.layoutManager.unregisterItem(this)}}a([d({type:Number,reflect:!0})],Xt.prototype,"order",void 0);a([L("order",!0)],Xt.prototype,"onOrderChange",null);const Il=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-none);
    --z-index: 2000;
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: flex-start;
    border-radius: var(--shape-corner) var(--shape-corner) 0 0;
    z-index: var(--z-index);
    transition: transform var(--mdui-motion-duration-long2)
      var(--mdui-motion-easing-emphasized);
    padding: 0rem 1rem;
    height: 5rem;
    background-color: rgb(var(--mdui-color-surface-container));
    box-shadow: var(--mdui-elevation-level2);
  }
  :host([scroll-target]:not([scroll-target=''])) {
    position: absolute;
  }
  :host([hide]:not([hide='false' i])) {
    transition-duration: var(--mdui-motion-duration-short4);
    transform: translateY(5.625rem);
  }
  ::slotted(:not(:first-child)) {
    margin-left: 0.5rem;
  }
  ::slotted(mdui-fab) {
    box-shadow: var(--mdui-elevation-level0);
  }
  :host([fab-detach]:not([fab-detach='false' i])) ::slotted(mdui-fab) {
    transition: transform var(--mdui-motion-duration-long2)
      var(--mdui-motion-easing-standard);
  }
  :host(
      [fab-detach][hide][scroll-behavior~='hide']:not(
          [hide='false' i],
          [fab-detach='false' i]
        )
    )
    ::slotted(mdui-fab) {
    transition-duration: var(--mdui-motion-duration-short4);
    box-shadow: var(--mdui-elevation-level2);
    transform: translateY(-5.875rem);
  }
  :host([hide]:not([hide='false' i])) ::slotted(:not(mdui-fab)),
  :host([hide]:not([hide='false' i], [fab-detach])) ::slotted(mdui-fab),
  :host([hide][fab-detach='false' i]:not([hide='false' i]))
    ::slotted(mdui-fab) {
    transform: translateY(8.75rem);
    transition: transform var(--mdui-motion-duration-0)
      var(--mdui-motion-easing-emphasized-accelerate)
      var(--mdui-motion-duration-short4);
  }
  ::slotted(:first-child) {
    transition: transform var(--mdui-motion-duration-short3)
      var(--mdui-motion-easing-emphasized-decelerate)
      var(--mdui-motion-duration-short1);
  }
  ::slotted(:nth-child(2)) {
    transition: transform var(--mdui-motion-duration-short3)
      var(--mdui-motion-easing-emphasized-decelerate)
      var(--mdui-motion-duration-short3);
  }
  ::slotted(:nth-child(3)) {
    transition: transform var(--mdui-motion-duration-short3)
      var(--mdui-motion-easing-emphasized-decelerate)
      var(--mdui-motion-duration-short4);
  }
  ::slotted(:nth-child(4)) {
    transition: transform var(--mdui-motion-duration-short3)
      var(--mdui-motion-easing-emphasized-decelerate)
      var(--mdui-motion-duration-medium1);
  }
  ::slotted(:nth-child(5)) {
    transition: transform var(--mdui-motion-duration-short3)
      var(--mdui-motion-easing-emphasized-decelerate)
      var(--mdui-motion-duration-medium2);
  }
  ::slotted(:nth-child(6)) {
    transition: transform var(--mdui-motion-duration-short3)
      var(--mdui-motion-easing-emphasized-decelerate)
      var(--mdui-motion-duration-medium3);
  }
`;let ci=class extends lo(Xt){constructor(){super(...arguments),this.hide=!1,this.fabDetach=!1}get scrollPaddingPosition(){return"bottom"}get layoutPlacement(){return"bottom"}firstUpdated(e){super.firstUpdated(e),this.addEventListener("transitionend",t=>{t.target===this&&this.emit(this.hide?"hidden":"shown")})}render(){return m`<slot></slot>`}runScrollThreshold(e){!e&&!this.hide&&this.emit("hide",{cancelable:!0})&&(this.hide=!0),e&&this.hide&&this.emit("show",{cancelable:!0})&&(this.hide=!1)}};ci.styles=[j,Il];a([d({type:Boolean,reflect:!0,converter:$})],ci.prototype,"hide",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"fab-detach"})],ci.prototype,"fabDetach",void 0);a([d({reflect:!0,attribute:"scroll-behavior"})],ci.prototype,"scrollBehavior",void 0);ci=a([M("mdui-bottom-app-bar")],ci);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const W=()=>new Dl;class Dl{}const dn=new WeakMap,H=Fi(class extends Os{render(r){return re}update(r,[e]){const t=e!==this.G;return t&&this.G!==void 0&&this.rt(void 0),(t||this.lt!==this.ct)&&(this.G=e,this.ht=r.options?.host,this.rt(this.ct=r.element)),re}rt(r){if(this.isConnected||(r=void 0),typeof this.G=="function"){const e=this.ht??globalThis;let t=dn.get(e);t===void 0&&(t=new WeakMap,dn.set(e,t)),t.get(this.G)!==void 0&&this.G.call(this.ht,void 0),t.set(this.G,r),r!==void 0&&this.G.call(this.ht,r)}else this.G.value=r}get lt(){return typeof this.G=="function"?dn.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});function $t(r){if(typeof r=="string"||typeof r=="number")return""+r;let e="";if(Array.isArray(r))for(let t=0,i;t<r.length;t++)(i=$t(r[t]))!==""&&(e+=(e&&" ")+i);else for(let t in r)r[t]&&(e+=(e&&" ")+t);return e}const zi=new WeakMap,Ce=new WeakMap;class Ot{constructor(e,t){(this.host=e).addController(this),this.definedController=new Re(e,{needDomReady:!0}),this.options={form:i=>{const n=v(i).attr("form");return n?i.getRootNode().getElementById(n):i.closest("form")},name:i=>i.name,value:i=>i.value,defaultValue:i=>i.defaultValue,setValue:(i,n)=>i.value=n,disabled:i=>i.disabled,reportValidity:i=>be(i.reportValidity)?i.reportValidity():!0,...t},this.onFormData=this.onFormData.bind(this),this.onFormSubmit=this.onFormSubmit.bind(this),this.onFormReset=this.onFormReset.bind(this),this.reportFormValidity=this.reportFormValidity.bind(this)}hostConnected(){this.definedController.whenDefined().then(()=>{this.form=this.options.form(this.host),this.form&&this.attachForm(this.form)})}hostDisconnected(){this.detachForm()}hostUpdated(){this.definedController.whenDefined().then(()=>{const e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e))})}getForm(){return this.form??null}reset(e){this.doAction("reset",e)}submit(e){this.doAction("submit",e)}attachForm(e){if(!e){this.form=void 0;return}this.form=e,ki.has(this.form)?ki.get(this.form).add(this.host):ki.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.onFormData),this.form.addEventListener("submit",this.onFormSubmit),this.form.addEventListener("reset",this.onFormReset),zi.has(this.form)||(zi.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity())}detachForm(){this.form&&(ki.get(this.form).delete(this.host),this.form.removeEventListener("formdata",this.onFormData),this.form.removeEventListener("submit",this.onFormSubmit),this.form.removeEventListener("reset",this.onFormReset),zi.has(this.form)&&!ki.get(this.form).size&&(this.form.reportValidity=zi.get(this.form),zi.delete(this.form)))}doAction(e,t){if(!this.form)return;const i=v(`<button type="${e}">`).css({position:"absolute",width:0,height:0,clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap"}),n=i[0];t&&(n.name=t.name,n.value=t.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(o=>{i.attr(o,v(t).attr(o))})),this.form.append(n),n.click(),n.remove()}onFormData(e){const t=this.options.disabled(this.host),i=this.options.name(this.host),n=this.options.value(this.host),o=["mdui-button","mdui-button-icon","mdui-chip","mdui-fab","mdui-segmented-button"].includes(this.host.tagName.toLowerCase());!t&&!o&&ye(i)&&i&&!he(n)&&(Array.isArray(n)?n.forEach(s=>{e.formData.append(i,s.toString())}):e.formData.append(i,n.toString()))}onFormSubmit(e){const t=this.options.disabled(this.host),i=this.options.reportValidity;this.form&&!this.form.noValidate&&!t&&!i(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())}onFormReset(){this.form&&(this.options.setValue(this.host,this.options.defaultValue(this.host)),this.host.invalid=!1,Ce.has(this.form)?Ce.get(this.form).add(this.host):Ce.set(this.form,new Set([this.host])))}reportFormValidity(){if(this.form&&!this.form.noValidate){const e=xs(this.form);for(const t of e)if(be(t.reportValidity)&&!t.reportValidity())return!1}return!0}}const Oi=r=>{class e extends r{renderAnchor({id:i,className:n,part:o,content:s=m`<slot></slot>`,refDirective:l,tabIndex:c}){return m`<a
        ${l}
        id=${q(i)}
        class="_a ${n||""}"
        part=${q(o)}
        href=${q(this.href)}
        download=${q(this.download)}
        target=${q(this.target)}
        rel=${q(this.rel)}
        tabindex=${q(c)}
      >
        ${s}
      </a>`}}return a([d({reflect:!0})],e.prototype,"href",void 0),a([d({reflect:!0})],e.prototype,"download",void 0),a([d({reflect:!0})],e.prototype,"target",void 0),a([d({reflect:!0})],e.prototype,"rel",void 0),e};let co=!0;const Ns=Le();Ns.addEventListener("pointerdown",()=>{co=!0});Ns.addEventListener("keydown",()=>{co=!1});const st=r=>{class e extends r{constructor(){super(...arguments),this.autofocus=!1,this.focused=!1,this.focusVisible=!1,this.focusableDefinedController=new Re(this,{relatedElements:[""]}),this._manipulatingTabindex=!1,this._tabIndex=0}get tabIndex(){const i=v(this);if(this.focusElement===this)return Number(i.attr("tabindex")||-1);const n=Number(i.attr("tabindex")||0);return this.focusDisabled||n<0?-1:this.focusElement?this.focusElement.tabIndex:n}set tabIndex(i){if(this._manipulatingTabindex){this._manipulatingTabindex=!1;return}const n=v(this);if(this.focusElement===this){i!==null&&(this._tabIndex=i),n.attr("tabindex",this.focusDisabled?null:i);return}const o=()=>{this.tabIndex===-1&&(this.tabIndex=0,this.focus({preventScroll:!0}))};if(i===-1?this.addEventListener("pointerdown",o):(this._manipulatingTabindex=!0,this.removeEventListener("pointerdown",o)),i===-1||this.focusDisabled){n.attr("tabindex",-1),i!==-1&&this.manageFocusElementTabindex(i);return}this.hasAttribute("tabindex")||(this._manipulatingTabindex=!1),this.manageFocusElementTabindex(i)}get focusDisabled(){throw new Error("Must implement focusDisabled getter!")}get focusElement(){throw new Error("Must implement focusElement getter!")}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{requestAnimationFrame(()=>{this.manageAutoFocus()})})}click(){this.focusDisabled||(this.focusElement!==this?this.focusElement.click():HTMLElement.prototype.click.apply(this))}focus(i){this.focusDisabled||!this.focusElement||(this.focusElement!==this?this.focusElement.focus(i):HTMLElement.prototype.focus.apply(this,[i]))}blur(){this.focusElement!==this?this.focusElement.blur():HTMLElement.prototype.blur.apply(this)}firstUpdated(i){super.firstUpdated(i),this.focusElement.addEventListener("focus",()=>{this.focused=!0,this.focusVisible=!co}),this.focusElement.addEventListener("blur",()=>{this.focused=!1,this.focusVisible=!1})}update(i){if(this._lastFocusDisabled===void 0||this._lastFocusDisabled!==this.focusDisabled){this._lastFocusDisabled=this.focusDisabled;const n=v(this);this.focusDisabled?n.removeAttr("tabindex"):this.focusElement===this?(this._manipulatingTabindex=!0,n.attr("tabindex",this._tabIndex)):this.tabIndex>-1&&n.removeAttr("tabindex")}super.update(i)}updated(i){super.updated(i),this.focused&&this.focusDisabled&&this.blur()}async manageFocusElementTabindex(i){this.focusElement||await this.updateComplete,i===null?this.focusElement.removeAttribute("tabindex"):this.focusElement.tabIndex=i}manageAutoFocus(){this.autofocus&&(this.dispatchEvent(new KeyboardEvent("keydown",{code:"Tab"})),this.focusElement.focus())}}return a([d({type:Boolean,reflect:!0,converter:$})],e.prototype,"autofocus",void 0),a([d({type:Boolean,reflect:!0,converter:$})],e.prototype,"focused",void 0),a([d({type:Boolean,reflect:!0,converter:$,attribute:"focus-visible"})],e.prototype,"focusVisible",void 0),a([d({type:Number,attribute:"tabindex"})],e.prototype,"tabIndex",null),e},He=(r,e)=>{const t=`--mdui-motion-easing-${e}`;return v(r).css(t).trim()},lt=(r,e)=>{const t=`--mdui-motion-duration-${e}`,i=v(r).css(t).trim().toLowerCase();return i.endsWith("ms")?parseFloat(i):parseFloat(i)*1e3},jt=r=>Math.min(1,Math.max(0,r)),Fo=(r,e,t)=>r*(3*(1-r)*((1-r)*e+r*t)+r*r);function Ll(r,e,t,i){return r===e&&t===i?jt:n=>{if(n<=0||n>=1)return jt(n);let o=0,s=1;for(let l=0;l<15;l++){const c=(o+s)/2;Fo(c,r,t)<n?o=c:s=c}return Fo((o+s)/2,e,i)}}function uo(r,e){const i=He(r,e).match(/^cubic-bezier\((.+)\)$/)?.[1].split(",").map(Number);return i?.length===4&&i.every(Number.isFinite)?Ll(i[0],i[1],i[2],i[3]):jt}function Ml(r,e){const t=r%1750;return[[e((t-900)/850),e((t-650)/850)],[e((t-250)/1e3),e(t/1e3)]]}function Bl(r,e,t){const i=360*t(r%1568/1568),n=r%5332/1333*2,o=Math.floor(n),s=e(n-o),l=135*(o+s),c=5+135*(o%2===0?s:1-s);return{rotation:i,start:(l-c)/360,end:(l+c)/360}}class Qr extends Z{constructor(){super(...arguments),this.max=1,this.time=0,this.progress=0,this.indeterminate=!0,this.standard=jt,this.duration=0,this.from=0,this.target=0,this.start=0,this.frame=0,this.visible=!1,this.origin=0,this.refresh=()=>{cancelAnimationFrame(this.frame),this.frame=0,this.isConnected&&this.requestUpdate()}}get animated(){return this.indeterminate}connectedCallback(){super.connectedCallback(),this.origin=performance.now(),this.standard=uo(this,"standard"),this.duration=lt(this,"long2")||0,this.motion=window.matchMedia("(prefers-reduced-motion: reduce)"),this.motion.addEventListener("change",this.refresh),this.observer=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting,this.refresh()}),this.observer.observe(this),this.refresh()}disconnectedCallback(){super.disconnectedCallback(),this.motion?.removeEventListener("change",this.refresh),this.observer?.disconnect(),this.visible=!1,cancelAnimationFrame(this.frame),this.frame=0}willUpdate(e){const t=performance.now(),i=this.motion?.matches;if(this.time=i?750:t-this.origin,!this.hasUpdated||e.has("value")||e.has("max")){const n=Number.isFinite(this.max)&&this.max>0?this.max:1,o=this.indeterminate;this.indeterminate=!Number.isFinite(this.value),this.target=this.indeterminate?0:jt(this.value/n),this.from=o?this.target:this.progress,this.start=t,this.hasAttribute("role")||this.setAttribute("role","progressbar"),this.setAttribute("aria-valuemin","0"),this.setAttribute("aria-valuemax",String(n)),this.indeterminate?this.removeAttribute("aria-valuenow"):this.setAttribute("aria-valuenow",String(Math.max(0,Math.min(this.value,n))))}this.indeterminate||i||!this.visible||t-this.start>=this.duration?this.progress=this.target:this.progress=this.from+(this.target-this.from)*this.standard((t-this.start)/this.duration)}updated(){!this.frame&&this.visible&&!this.motion?.matches&&(this.animated||this.progress!==this.target)&&(this.frame=requestAnimationFrame(this.refresh))}}a([d({type:Number,reflect:!0})],Qr.prototype,"max",void 0);a([d({type:Number})],Qr.prototype,"value",void 0);class hr extends Qr{constructor(){super(...arguments),this.wavy=!1,this.thick=!1,this.showPercentage=!1}get thickness(){return this.thick?8:4}get amplitude(){return this.wavy?this.indeterminate?1:jt(Math.min((this.progress-.1)/.05,(.95-this.progress)/.05)):0}get animated(){return this.indeterminate||this.amplitude>0}renderPercentage(){return this.showPercentage&&!this.indeterminate?m`<span part="percentage" aria-hidden="true"
          >${Math.round(this.progress*100)}%</span
        >`:re}}a([d({type:Boolean,reflect:!0,converter:$})],hr.prototype,"wavy",void 0);a([d({type:Boolean,reflect:!0,converter:$})],hr.prototype,"thick",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"show-percentage"})],hr.prototype,"showPercentage",void 0);const Fl=N`
  :host {
    --indicator-color: rgb(var(--mdui-color-primary));
    --track-color: rgb(var(--mdui-color-secondary-container));
    height: var(--size);
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    vertical-align: middle;
    --size: 2.5rem;
    stroke: var(--indicator-color);
  }
  :host([wavy]:not([wavy='false' i])) {
    --size: 3rem;
  }
  :host([thick]:not([thick='false' i])) {
    --size: 3.25rem;
  }
  svg {
    height: 100%;
    aspect-ratio: 1;
    fill: none;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  [part='track'] {
    stroke: var(--track-color);
  }
  [part='percentage'] {
    margin-inline-start: 0.75rem;
    font-variant-numeric: tabular-nums;
    font-size: var(--mdui-typescale-label-medium-size);
    font-weight: var(--mdui-typescale-label-medium-weight);
    letter-spacing: var(--mdui-typescale-label-medium-tracking);
    line-height: var(--mdui-typescale-label-medium-line-height);
    color: rgb(var(--mdui-color-on-surface));
  }
`,Vt=2*Math.PI;function Oo(r,e,t){if(t<=e)return"";const i=o=>`${r*Math.sin(o*Vt)} ${-r*Math.cos(o*Vt)}`,n=`A${r} ${r} 0 0 1 `;return`M${i(e)}${n}${i((e+t)/2)}${n}${i(t)}`}let Mr=class extends hr{constructor(){super(...arguments),this.linear=jt}connectedCallback(){super.connectedCallback(),this.linear=uo(this,"linear")}render(){const e=this.thick?52:this.wavy?48:40,i=(e-this.thickness)/2-(this.wavy?1.6:0),{rotation:n,start:o,end:s}=this.indeterminate?Bl(this.time,this.standard,this.linear):{rotation:0,start:0,end:this.progress},l=s-o,c=(4+this.thickness)/(i*Vt),u=this.indeterminate?c:Math.min(l,c),h=Math.min(1,Math.max(0,(1-l-2*u)*i*Vt/this.thickness)),p=this.amplitude>0?this.wave(i,o,s):Oo(i,o,s);return m`<svg
        aria-hidden="true"
        viewBox="${-e/2} ${-e/2} ${e} ${e}"
        stroke-width=${this.thickness}
      >
        <g transform="rotate(${n})">
          <path
            part="track"
            opacity=${h}
            d=${Oo(i,s+u,o+1-u)}
          ></path>
          <path part="indicator" d=${p}></path>
        </g></svg
      >${this.renderPercentage()}`}wave(e,t,i){const n=Math.round(Vt*(e+1.6)/15),o=this.time%1e3/1e3,s=1.6*this.amplitude,l=n*16;let c="";const u=Math.floor(l*t),h=Math.ceil(l*i);for(let p=u;p<=h;p++){const g=Math.max(t,Math.min(p/l,i)),w=e+s*Math.sin(Vt*(n*g-o));c+=`${p===u?"M":"L"}${(w*Math.sin(Vt*g)).toFixed(3)} ${(-w*Math.cos(Vt*g)).toFixed(3)}`}return c}};Mr.styles=[j,Fl];Mr=a([M("mdui-circular-progress")],Mr);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ke=Fi(class extends ur{constructor(r){if(super(r),r.type!==kt.ATTRIBUTE||r.name!=="class"||r.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(r){return" "+Object.keys(r).filter(e=>r[e]).join(" ")+" "}update(r,[e]){if(this.st===void 0){this.st=new Set,r.strings!==void 0&&(this.nt=new Set(r.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}const t=r.element.classList;for(const i of this.st)i in e||(t.remove(i),this.st.delete(i));for(const i in e){const n=!!e[i];n===this.st.has(i)||this.nt?.has(i)||(n?(t.add(i),this.st.add(i)):(t.remove(i),this.st.delete(i)))}return Ve}}),Ol=N`
  :host {
    position: absolute;
    top: 0;
    left: 0;
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
  }
  .surface {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    transition-duration: 280ms;
    transition-property: background-color;
    pointer-events: none;
    transition-timing-function: var(--mdui-motion-easing-standard);
  }
  .hover {
    background-color: rgba(
      var(--mdui-comp-ripple-state-layer-color, var(--mdui-color-on-surface)),
      var(--mdui-state-layer-hover)
    );
  }
  :host-context([focus-visible]) .focused {
    background-color: rgba(
      var(--mdui-comp-ripple-state-layer-color, var(--mdui-color-on-surface)),
      var(--mdui-state-layer-focus)
    );
  }
  .dragged {
    background-color: rgba(
      var(--mdui-comp-ripple-state-layer-color, var(--mdui-color-on-surface)),
      var(--mdui-state-layer-dragged)
    );
  }
  .wave {
    position: absolute;
    z-index: 1;
    background-color: rgb(
      var(--mdui-comp-ripple-state-layer-color, var(--mdui-color-on-surface))
    );
    border-radius: 50%;
    transform: translate3d(0, 0, 0) scale(0.4);
    opacity: 0;
    animation:
      225ms ease 0s 1 normal forwards running mdui-comp-ripple-radius-in,
      75ms ease 0s 1 normal forwards running mdui-comp-ripple-opacity-in;
    pointer-events: none;
  }
  .out {
    transform: translate3d(
        var(--mdui-comp-ripple-transition-x, 0),
        var(--mdui-comp-ripple-transition-y, 0),
        0
      )
      scale(1);
    animation: 150ms ease 0s 1 normal none running mdui-comp-ripple-opacity-out;
  }
  @keyframes mdui-comp-ripple-radius-in {
    from {
      transform: translate3d(0, 0, 0) scale(0.4);
      animation-timing-function: var(--mdui-motion-easing-standard);
    }
    to {
      transform: translate3d(
          var(--mdui-comp-ripple-transition-x, 0),
          var(--mdui-comp-ripple-transition-y, 0),
          0
        )
        scale(1);
    }
  }
  @keyframes mdui-comp-ripple-opacity-in {
    from {
      opacity: 0;
      animation-timing-function: linear;
    }
    to {
      opacity: var(--mdui-state-layer-pressed);
    }
  }
  @keyframes mdui-comp-ripple-opacity-out {
    from {
      animation-timing-function: linear;
      opacity: var(--mdui-state-layer-pressed);
    }
    to {
      opacity: 0;
    }
  }
`;let Wt=class extends Z{constructor(){super(...arguments),this.noRipple=!1,this.hover=!1,this.focused=!1,this.dragged=!1,this.surfaceRef=W()}startPress(e){if(this.noRipple)return;const t=v(this.surfaceRef.value),i=t.innerHeight(),n=t.innerWidth();let o,s;if(!e)o=n/2,s=i/2;else{const p=typeof TouchEvent<"u"&&e instanceof TouchEvent&&e.touches.length?e.touches[0]:e,g=t.offset();if(p.pageX<g.left||p.pageX>g.left+n||p.pageY<g.top||p.pageY>g.top+i)return;o=p.pageX-g.left,s=p.pageY-g.top}const l=Math.max(Math.pow(Math.pow(i,2)+Math.pow(n,2),.5),48),c=`${-o+n/2}px`,u=`${-s+i/2}px`,h=`translate3d(${c}, ${u}, 0) scale(1)`;v('<div class="wave"></div>').css({width:l,height:l,marginTop:-l/2,marginLeft:-l/2,left:o,top:s}).each((p,g)=>{g.style.setProperty("--mdui-comp-ripple-transition-x",c),g.style.setProperty("--mdui-comp-ripple-transition-y",u)}).prependTo(this.surfaceRef.value).each((p,g)=>g.clientLeft).css("transform",h).on("animationend",function(p){p.animationName==="mdui-comp-ripple-radius-in"&&v(this).data("filled",!0)})}endPress(){const e=v(this.surfaceRef.value).children().filter((i,n)=>!v(n).data("removing")).data("removing",!0),t=i=>{i.addClass("out").each((n,o)=>o.clientLeft).on("animationend",function(){v(this).remove()})};e.filter((i,n)=>!v(n).data("filled")).on("animationend",function(i){i.animationName==="mdui-comp-ripple-radius-in"&&t(v(this))}),t(e.filter((i,n)=>!!v(n).data("filled")))}startHover(){this.hover=!0}endHover(){this.hover=!1}startFocus(){this.focused=!0}endFocus(){this.focused=!1}startDrag(){this.dragged=!0}endDrag(){this.dragged=!1}render(){return m`<div
      ${H(this.surfaceRef)}
      class="surface ${ke({hover:this.hover,focused:this.focused,dragged:this.dragged})}"
    ></div>`}};Wt.styles=[j,Ol];a([d({type:Boolean,reflect:!0,converter:$,attribute:"no-ripple"})],Wt.prototype,"noRipple",void 0);a([Y()],Wt.prototype,"hover",void 0);a([Y()],Wt.prototype,"focused",void 0);a([Y()],Wt.prototype,"dragged",void 0);Wt=a([M("mdui-ripple")],Wt);const bt=r=>{class e extends r{constructor(){super(...arguments),this.noRipple=!1,this.rippleIndex=void 0,this.getRippleIndex=()=>this.rippleIndex}get rippleElement(){throw new Error("Must implement rippleElement getter!")}get rippleDisabled(){throw new Error("Must implement rippleDisabled getter!")}get rippleTarget(){return this}firstUpdated(i){super.firstUpdated(i);const n=v(this.rippleTarget),o=l=>{xi(this.rippleTarget)&&(this.rippleIndex=n.index(l.target))};(xi(this.rippleTarget)?this.rippleTarget:[this.rippleTarget]).forEach(l=>{l.addEventListener("pointerdown",c=>{o(c),this.startPress(c)}),l.addEventListener("pointerenter",c=>{o(c),this.startHover(c)}),l.addEventListener("pointerleave",c=>{o(c),this.endHover(c)}),l.addEventListener("focus",c=>{o(c),this.startFocus()}),l.addEventListener("blur",c=>{o(c),this.endFocus()})})}startHover(i){i.pointerType!=="mouse"||this.isRippleDisabled()||(this.getRippleTarget().setAttribute("hover",""),this.getRippleElement().startHover())}endHover(i){i.pointerType!=="mouse"||this.isRippleDisabled()||(this.getRippleTarget().removeAttribute("hover"),this.getRippleElement().endHover())}isRippleDisabled(){const i=this.rippleDisabled;if(!Array.isArray(i))return i;const n=this.getRippleIndex();return n!==void 0?i[n]:i.length?i[0]:!1}getRippleElement(){const i=this.rippleElement;if(!xi(i))return i;const n=this.getRippleIndex();return n!==void 0?i[n]:i[0]}getRippleTarget(){const i=this.rippleTarget;if(!xi(i))return i;const n=this.getRippleIndex();return n!==void 0?i[n]:i[0]}startFocus(){this.isRippleDisabled()||this.getRippleElement().startFocus()}endFocus(){this.isRippleDisabled()||this.getRippleElement().endFocus()}startPress(i){if(this.isRippleDisabled()||i.button)return;const n=this.getRippleTarget();if(n.setAttribute("pressed",""),["touch","pen"].includes(i.pointerType)){let o=!1,s=setTimeout(()=>{s=0,this.getRippleElement().startPress(i)},70);const l=()=>{s&&(clearTimeout(s),s=0,this.getRippleElement().startPress(i)),o||(o=!0,this.endPress()),n.removeEventListener("pointerup",l),n.removeEventListener("pointercancel",l)},c=()=>{s&&(clearTimeout(s),s=0),n.removeEventListener("touchmove",c)};n.addEventListener("touchmove",c),n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l)}if(i.pointerType==="mouse"&&i.button===0){const o=()=>{this.endPress(),n.removeEventListener("pointerup",o),n.removeEventListener("pointercancel",o),n.removeEventListener("pointerleave",o)};this.getRippleElement().startPress(i),n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("pointerleave",o)}}endPress(){this.isRippleDisabled()||(this.getRippleTarget().removeAttribute("pressed"),this.getRippleElement().endPress())}startDrag(){this.isRippleDisabled()||this.getRippleElement().startDrag()}endDrag(){this.isRippleDisabled()||this.getRippleElement().endDrag()}}return a([d({type:Boolean,reflect:!0,converter:$,attribute:"no-ripple"})],e.prototype,"noRipple",void 0),e},_l=N`
  :host(:is(mdui-button, mdui-button-icon, mdui-fab)[focus-visible]) {
    z-index: 1;
    outline: solid rgb(var(--mdui-color-secondary));
    outline-width: 0.1875rem;
    outline-offset: 0.125rem;
  }
  .button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    padding: 0;
    overflow: hidden;
    color: inherit;
    font-size: inherit;
    font-family: inherit;
    font-weight: inherit;
    letter-spacing: inherit;
    white-space: nowrap;
    text-align: center;
    text-decoration: none;
    vertical-align: middle;
    background: transparent;
    border: none;
    outline: none;
    cursor: inherit;
    -webkit-user-select: none;
    user-select: none;
    touch-action: manipulation;
    zoom: 1;
    -webkit-user-drag: none;
  }
  mdui-circular-progress {
    --track-color: transparent;
  }
`;class ge extends Oi(bt(st(Z))){constructor(){super(...arguments),this.disabled=!1,this.loading=!1,this.name="",this.value="",this.type="button",this.formNoValidate=!1,this.formController=new Ot(this)}get validity(){if(this.isButton())return this.focusElement.validity}get validationMessage(){if(this.isButton())return this.focusElement.validationMessage}get pressedState(){}get rippleDisabled(){return this.disabled||this.loading}get focusElement(){return this.isButton()?this.renderRoot?.querySelector("._button"):this.focusDisabled?this:this.renderRoot?.querySelector("._a")}get focusDisabled(){return this.disabled||this.loading}checkValidity(){if(this.isButton()){const e=this.focusElement.checkValidity();return e||this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),e}return!0}reportValidity(){if(this.isButton()){const e=!this.focusElement.reportValidity();return e&&this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),!e}return!0}setCustomValidity(e){this.isButton()&&this.focusElement.setCustomValidity(e)}firstUpdated(e){super.firstUpdated(e),this.addEventListener("click",()=>{this.focusDisabled||(this.type==="submit"&&this.formController.submit(this),this.type==="reset"&&this.formController.reset(this))})}renderLoading(){return this.loading?m`<mdui-circular-progress
          part="loading"
          aria-hidden="true"
        ></mdui-circular-progress>`:te}renderButton({id:e,className:t,part:i,content:n=m`<slot></slot>`}){return m`<button
      id=${q(e)}
      class=${$t(["_button",t])}
      part=${q(i)}
      aria-label=${q(this.accessibleLabel)}
      aria-pressed=${q(this.pressedState)}
      aria-expanded=${q(this.expandedState)}
      aria-haspopup=${q(this.popupType)}
      ?disabled=${this.rippleDisabled||this.focusDisabled}
    >
      ${n}
    </button>`}isButton(){return!this.href}}ge.styles=[j,_l];a([d({type:Boolean,reflect:!0,converter:$})],ge.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ge.prototype,"loading",void 0);a([d({reflect:!0})],ge.prototype,"name",void 0);a([d({reflect:!0})],ge.prototype,"value",void 0);a([d({reflect:!0})],ge.prototype,"type",void 0);a([d({reflect:!0})],ge.prototype,"form",void 0);a([d({reflect:!0,attribute:"formaction"})],ge.prototype,"formAction",void 0);a([d({reflect:!0,attribute:"formenctype"})],ge.prototype,"formEnctype",void 0);a([d({reflect:!0,attribute:"formmethod"})],ge.prototype,"formMethod",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"formnovalidate"})],ge.prototype,"formNoValidate",void 0);a([d({reflect:!0,attribute:"formtarget"})],ge.prototype,"formTarget",void 0);a([d({attribute:"aria-label"})],ge.prototype,"accessibleLabel",void 0);a([d({attribute:"aria-expanded"})],ge.prototype,"expandedState",void 0);a([d({attribute:"aria-haspopup"})],ge.prototype,"popupType",void 0);const Nl=N`
  :host {
    --button-height: 2.5rem;
    --mdui-comp-button-outline: 0.0625rem;
    --mdui-comp-button-square: var(--mdui-shape-corner-medium);
    --mdui-comp-button-pressed: var(--mdui-shape-corner-small);
    --shape-corner: var(--mdui-shape-corner-full);
    --mdui-comp-button-width-change: 0px;
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    overflow: hidden;
    height: var(--button-height);
    text-align: center;
    border-radius: min(var(--shape-corner), calc(var(--button-height) / 2));
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition-property:
      border-radius, background-color, color, box-shadow, width;
    transition-duration: var(--mdui-motion-duration-short4);
    transition-timing-function: var(--mdui-motion-easing-emphasized);
  }
  :host([size='extra-small']) {
    --button-height: 2rem;
    --mdui-comp-button-outline: 0.0625rem;
    --mdui-comp-button-square: var(--mdui-shape-corner-medium);
    --mdui-comp-button-pressed: var(--mdui-shape-corner-small);
  }
  :host([size='medium']) {
    --button-height: 3.5rem;
    --mdui-comp-button-outline: 0.0625rem;
    --mdui-comp-button-square: var(--mdui-shape-corner-large);
    --mdui-comp-button-pressed: var(--mdui-shape-corner-medium);
  }
  :host([size='large']) {
    --button-height: 6rem;
    --mdui-comp-button-outline: 0.125rem;
    --mdui-comp-button-square: var(--mdui-shape-corner-extra-large);
    --mdui-comp-button-pressed: var(--mdui-shape-corner-large);
  }
  :host([size='extra-large']) {
    --button-height: 8.5rem;
    --mdui-comp-button-outline: 0.1875rem;
    --mdui-comp-button-square: var(--mdui-shape-corner-extra-large);
    --mdui-comp-button-pressed: var(--mdui-shape-corner-large);
  }
  :host([shape='square']),
  :host([selected]:not([selected='false' i])) {
    --shape-corner: var(--mdui-comp-button-square);
  }
  :host([shape='square'][selected]:not([selected='false' i])) {
    --shape-corner: var(--mdui-shape-corner-full);
  }
  :host([pressed]),
  :host(:active) {
    border-radius: var(--mdui-comp-button-pressed);
  }
  .button {
    width: 100%;
  }
  :host([variant='filled']) {
    color: rgb(var(--mdui-color-on-primary));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-primary);
    background-color: rgb(var(--mdui-color-primary));
  }
  :host(
    [variant='filled']:is(
        [selectable]:not([selectable='false' i]),
        [data-group-selectable]
      ):not([selected]:not([selected='false' i]))
  ) {
    color: rgb(var(--mdui-color-on-surface-variant));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface-variant);
    background-color: rgb(var(--mdui-color-surface-container));
  }
  :host([variant='tonal']) {
    color: rgb(var(--mdui-color-on-secondary-container));
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-secondary-container
    );
    background-color: rgb(var(--mdui-color-secondary-container));
  }
  :host([variant='tonal'][selected]:not([selected='false' i])) {
    color: rgb(var(--mdui-color-on-secondary));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-secondary);
    background-color: rgb(var(--mdui-color-secondary));
  }
  :host([variant='outlined']) {
    border-style: solid;
    border-width: var(--mdui-comp-button-outline);
    border-color: rgb(var(--mdui-color-outline-variant));
    color: rgb(var(--mdui-color-on-surface-variant));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface-variant);
  }
  :host([variant='outlined'][selected]:not([selected='false' i])) {
    border-color: transparent;
    color: rgb(var(--mdui-color-inverse-on-surface));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-inverse-on-surface);
    background-color: rgb(var(--mdui-color-inverse-surface));
  }
  :host([variant='standard']) {
    color: rgb(var(--mdui-color-on-surface-variant));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface-variant);
  }
  :host([variant='elevated']),
  :host([variant='text']),
  :host([variant='standard'][selected]:not([selected='false' i])) {
    color: rgb(var(--mdui-color-primary));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-primary);
  }
  :host([variant='elevated']) {
    background-color: rgb(var(--mdui-color-surface-container-low));
  }
  :host([variant='elevated'][selected]:not([selected='false' i])),
  :host([variant='text'][selected]:not([selected='false' i])) {
    color: rgb(var(--mdui-color-on-primary));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-primary);
    background-color: rgb(var(--mdui-color-primary));
  }
  :host([disabled]:not([disabled='false' i])),
  :host([loading]:not([loading='false' i])) {
    cursor: default;
    pointer-events: none;
  }
  :host([disabled]:not([disabled='false' i])) {
    color: rgba(var(--mdui-color-on-surface), 38%) !important;
    box-shadow: var(--mdui-elevation-level0) !important;
  }
  :host(
    [disabled]:not([disabled='false' i]):is(
        [variant='filled'],
        [variant='tonal'],
        [variant='elevated'],
        [selected]:not([selected='false' i], [variant='standard'])
      )
  ) {
    background-color: rgba(var(--mdui-color-on-surface), 12%) !important;
  }
  :host([variant='outlined'][disabled]:not([disabled='false' i])) {
    border-color: rgba(var(--mdui-color-on-surface), 12%);
  }
  mdui-circular-progress {
    width: var(--icon-size);
    height: var(--icon-size);
    stroke: currentcolor;
  }
  @media (prefers-reduced-motion: reduce) {
    .button,
    :host,
    :host([pressed]),
    :host(:active) {
      transition: none;
    }
  }
`;class ut extends ge{constructor(){super(...arguments),this.size="small",this.shape="round",this.selectable=!1,this.selected=!1,this.groupSelectable=!1}get pressedState(){return this.groupSelectable||this.selectable?String(this.selected):void 0}onSelectedChange(){this.groupSelectable||this.emit("change")}firstUpdated(e){super.firstUpdated(e),this.addEventListener("click",()=>{this.selectable&&!this.groupSelectable&&!this.focusDisabled&&(this.selected=!this.selected)})}}ut.styles=[ge.styles,Nl];a([d({reflect:!0})],ut.prototype,"size",void 0);a([d({reflect:!0})],ut.prototype,"shape",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ut.prototype,"selectable",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ut.prototype,"selected",void 0);a([d({reflect:!0,attribute:"selected-icon"})],ut.prototype,"selectedIcon",void 0);a([d({type:Boolean,attribute:"data-group-selectable"})],ut.prototype,"groupSelectable",void 0);a([L("selected",!0)],ut.prototype,"onSelectedChange",null);const zl=N`
  :host {
    --icon-size: 1.25rem;
    --mdui-comp-button-padding: 1rem;
    --mdui-comp-button-gap: 0.5rem;
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
    line-height: var(--mdui-typescale-label-large-line-height);
    min-width: 3rem;
  }
  :host([size='extra-small']) {
    --icon-size: 1.25rem;
    --mdui-comp-button-padding: 0.75rem;
    --mdui-comp-button-gap: 0.25rem;
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
    line-height: var(--mdui-typescale-label-large-line-height);
  }
  :host([size='medium']) {
    --icon-size: 1.5rem;
    --mdui-comp-button-padding: 1.5rem;
    --mdui-comp-button-gap: 0.5rem;
    font-size: var(--mdui-typescale-title-medium-size);
    font-weight: var(--mdui-typescale-title-medium-weight);
    letter-spacing: var(--mdui-typescale-title-medium-tracking);
    line-height: var(--mdui-typescale-title-medium-line-height);
  }
  :host([size='large']) {
    --icon-size: 2rem;
    --mdui-comp-button-padding: 3rem;
    --mdui-comp-button-gap: 0.75rem;
    font-size: var(--mdui-typescale-headline-small-size);
    font-weight: var(--mdui-typescale-headline-small-weight);
    letter-spacing: var(--mdui-typescale-headline-small-tracking);
    line-height: var(--mdui-typescale-headline-small-line-height);
  }
  :host([size='extra-large']) {
    --icon-size: 2.5rem;
    --mdui-comp-button-padding: 4rem;
    --mdui-comp-button-gap: 1rem;
    font-size: var(--mdui-typescale-headline-large-size);
    font-weight: var(--mdui-typescale-headline-large-weight);
    letter-spacing: var(--mdui-typescale-headline-large-tracking);
    line-height: var(--mdui-typescale-headline-large-line-height);
  }
  :host([full-width]:not([full-width='false' i])) {
    width: 100%;
  }
  :host([variant='elevated']),
  :host([variant='filled'][hover]),
  :host([variant='tonal'][hover]) {
    box-shadow: var(--mdui-elevation-level1);
  }
  :host([variant='elevated'][hover]) {
    box-shadow: var(--mdui-elevation-level2);
  }
  .button {
    padding-inline: calc(
      var(--mdui-comp-button-padding) + var(--mdui-comp-button-width-change) / 2
    );
    transition: padding var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-emphasized);
    gap: var(--mdui-comp-button-gap);
  }
  .icon,
  .end-icon {
    font-size: var(--icon-size);
  }
  .label,
  .icon:not([hidden]),
  .end-icon:not([hidden]) {
    display: inline-flex;
  }
  .icon mdui-icon,
  .end-icon mdui-icon,
  ::slotted([slot='icon']),
  ::slotted([slot='selected-icon']),
  ::slotted([slot='end-icon']) {
    font-size: inherit;
  }
`;let Yt=class extends ut{constructor(){super(...arguments),this.variant="filled",this.fullWidth=!1,this.hasSlotController=new $e(this,"icon","selected-icon","end-icon"),this.rippleRef=W()}get rippleElement(){return this.rippleRef.value}render(){return m`<mdui-ripple
        ${H(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      ${this.isButton()?this.renderButton({className:"button",part:"button",content:this.renderInner()}):this.disabled||this.loading?m`<span part="button" class="button _a">
              ${this.renderInner()}
            </span>`:this.renderAnchor({className:"button",part:"button",content:this.renderInner()})}`}renderIcon(){if(this.loading)return this.renderLoading();const e=this.selected&&(this.selectedIcon||this.hasSlotController.test("selected-icon")),t=e?"selected-icon":"icon",i=e?this.selectedIcon:this.icon;return m`<slot
      name=${t}
      part="icon"
      class="icon"
      ?hidden=${!i&&!this.hasSlotController.test(t)}
    >
      ${i?m`<mdui-icon name=${i}></mdui-icon>`:te}
    </slot>`}renderLabel(){return m`<slot part="label" class="label"></slot>`}renderEndIcon(){return m`<slot
      name="end-icon"
      part="end-icon"
      class="end-icon"
      ?hidden=${!this.endIcon&&!this.hasSlotController.test("end-icon")}
    >
      ${this.endIcon?m`<mdui-icon name=${this.endIcon}></mdui-icon>`:te}
    </slot>`}renderInner(){return[this.renderIcon(),this.renderLabel(),this.renderEndIcon()]}};Yt.styles=[ut.styles,zl];a([d({reflect:!0})],Yt.prototype,"variant",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"full-width"})],Yt.prototype,"fullWidth",void 0);a([d({reflect:!0})],Yt.prototype,"icon",void 0);a([d({reflect:!0,attribute:"end-icon"})],Yt.prototype,"endIcon",void 0);Yt=a([M("mdui-button")],Yt);const di=(r,e)=>{if(r.length!==e.length)return!1;const t=[...r].sort(),i=[...e].sort();return t.every((n,o)=>n===i[o])},Vl=N`
  :host {
    --icon-size: 1.5rem;
    --mdui-comp-button-narrow: 2rem;
    --mdui-comp-button-wide: 3.25rem;
    --mdui-comp-button-width: var(--button-height);
    width: calc(
      var(--mdui-comp-button-width) + var(--mdui-comp-button-width-change)
    );
    font-size: var(--icon-size);
  }
  :host([size='extra-small']) {
    --icon-size: 1.25rem;
    --mdui-comp-button-narrow: 1.75rem;
    --mdui-comp-button-wide: 2.5rem;
  }
  :host([size='medium']) {
    --icon-size: 1.5rem;
    --mdui-comp-button-narrow: 3rem;
    --mdui-comp-button-wide: 4.5rem;
  }
  :host([size='large']) {
    --icon-size: 2rem;
    --mdui-comp-button-narrow: 4rem;
    --mdui-comp-button-wide: 8rem;
  }
  :host([size='extra-large']) {
    --icon-size: 2.5rem;
    --mdui-comp-button-narrow: 6.5rem;
    --mdui-comp-button-wide: 11.5rem;
  }
  :host([width='narrow']) {
    --mdui-comp-button-width: var(--mdui-comp-button-narrow);
  }
  :host([width='wide']) {
    --mdui-comp-button-width: var(--mdui-comp-button-wide);
  }
  :host([loading]:not([loading='false' i])) mdui-ripple,
  :host([loading]:not([loading='false' i])) .button {
    opacity: 0;
  }
  .icon,
  .selected-icon mdui-icon,
  ::slotted(*) {
    font-size: inherit;
  }
  mdui-circular-progress {
    position: absolute;
    inset: 0;
    margin: auto;
  }
`;let ui=class extends ut{constructor(){super(...arguments),this.variant="standard",this.width="default",this.rippleRef=W(),this.hasSlotController=new $e(this,"[default]","selected-icon")}get rippleElement(){return this.rippleRef.value}render(){return m`<mdui-ripple
        ${H(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      ${this.isButton()?this.renderButton({className:"button",part:"button",content:this.renderIcon()}):this.disabled||this.loading?m`<span part="button" class="button _a">
              ${this.renderIcon()}
            </span>`:this.renderAnchor({className:"button",part:"button",content:this.renderIcon()})}
      ${this.renderLoading()}`}renderIcon(){const e=()=>this.hasSlotController.test("[default]")?m`<slot></slot>`:this.icon?m`<mdui-icon
              part="icon"
              class="icon"
              name=${this.icon}
            ></mdui-icon>`:te,t=()=>this.hasSlotController.test("selected-icon")||this.selectedIcon?m`<slot
            name="selected-icon"
            part="selected-icon"
            class="selected-icon"
          >
            <mdui-icon name=${q(this.selectedIcon)}></mdui-icon>
          </slot>`:e();return this.selected?t():e()}};ui.styles=[ut.styles,Vl];a([d({reflect:!0})],ui.prototype,"variant",void 0);a([d({reflect:!0})],ui.prototype,"icon",void 0);a([d({reflect:!0})],ui.prototype,"width",void 0);ui=a([M("mdui-button-icon")],ui);const Hl=N`
  :host {
    --inner-corner: var(--mdui-shape-corner-small);
    display: inline-flex;
    align-items: center;
    gap: var(--gap);
    --gap: 0.75rem;
  }
  :host([variant='connected']) {
    --gap: 0.125rem;
  }
  :host([variant='connected']) ::slotted(*) {
    --mdui-comp-button-outer: calc(var(--button-height) / 2);
    border-radius: var(--inner-corner);
  }
  :host([variant='connected']) ::slotted([pressed]) {
    border-radius: var(--mdui-shape-corner-extra-small);
  }
  :host([variant='connected']) ::slotted(:first-child) {
    border-start-start-radius: var(--mdui-comp-button-outer);
    border-end-start-radius: var(--mdui-comp-button-outer);
  }
  :host([variant='connected']) ::slotted(:last-child) {
    border-start-end-radius: var(--mdui-comp-button-outer);
    border-end-end-radius: var(--mdui-comp-button-outer);
  }
  :host([variant='connected']) ::slotted([selected]:not([selected='false' i])) {
    border-radius: var(--mdui-comp-button-outer);
  }
`;let Lt=class extends Z{constructor(){super(...arguments),this.variant="standard",this.required=!1,this.value="",this.managed=[],this.observer=new MutationObserver(e=>{e.some(t=>t.attributeName!=="pressed")&&this.syncSelection(),e.some(t=>t.attributeName==="pressed")&&this.updateWidths()})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.bindItems()}disconnectedCallback(){super.disconnectedCallback(),this.releaseItems()}willUpdate(e){this.hasUpdated&&(e.has("selects")||e.has("variant")?this.bindItems():this.syncSelection())}render(){return m`<slot
      role="group"
      @slotchange=${this.bindItems}
      @click=${this.onClick}
      @keydown=${this.onKeydown}
    ></slot>`}releaseItems(){this.observer.disconnect();for(const e of this.managed)e.removeAttribute("data-group-selectable"),e.style.removeProperty("--mdui-comp-button-width-change");this.managed=[]}bindItems(){if(this.releaseItems(),!!this.isConnected){this.managed=this.items;for(const e of this.managed)e.toggleAttribute("data-group-selectable",!!this.selects),this.observer.observe(e,{attributeFilter:["pressed","value","disabled","loading"]});this.syncSelection()}}syncSelection(){if(!this.selects||!this.isConnected)return;const e=Array.isArray(this.value)?this.value:[this.value],t=new Set(this.managed.map(n=>n.value)),i=[...new Set(e)].filter(n=>n&&t.has(n));if(this.required&&!i.length){const n=this.managed.find(o=>o.value&&!o.disabled&&!o.loading);n&&i.push(n.value)}this.selects==="single"?this.value=i[0]||"":(!Array.isArray(this.value)||!di(i,e))&&(this.value=i);for(const n of this.managed)n.selected=!!n.value&&(Array.isArray(this.value)?this.value.includes(n.value):this.value===n.value)}updateWidths(){if(this.variant!=="standard"||this.managed.length<2)return;const e=this.managed.findIndex(n=>n.hasAttribute("pressed")),t=e<0?0:this.managed[e].offsetWidth*.15,i=e===0||e===this.managed.length-1?t:t/2;this.managed.forEach((n,o)=>{const s=o===e?t:Math.abs(o-e)===1?-i:0;s?n.style.setProperty("--mdui-comp-button-width-change",`${s}px`):n.style.removeProperty("--mdui-comp-button-width-change")})}onClick(e){const t=e.composedPath(),i=this.managed.find(n=>t.includes(n));if(!(!this.selects||!i?.value||i.disabled||i.loading)){if(Array.isArray(this.value)){if(i.selected&&this.required&&this.value.length===1)return;this.value=i.selected?this.value.filter(n=>n!==i.value):[...this.value,i.value]}else{if(i.selected&&this.required)return;this.value=i.selected?"":i.value}this.syncSelection(),this.emit("change")}}onKeydown(e){const t=this.managed.filter(l=>!l.disabled&&!l.loading),i=e.composedPath(),n=t.findIndex(l=>i.includes(l));if(n<0||!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const o=e.key==="ArrowRight"!=(getComputedStyle(this).direction==="rtl"),s=(n+(o?1:-1)+t.length)%t.length;t[e.key==="Home"?0:e.key==="End"?t.length-1:s].focus()}};Lt.styles=[j,Hl];a([d({reflect:!0})],Lt.prototype,"variant",void 0);a([d({reflect:!0})],Lt.prototype,"selects",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Lt.prototype,"required",void 0);a([d()],Lt.prototype,"value",void 0);a([Ge({selector:"mdui-button, mdui-button-icon"})],Lt.prototype,"items",void 0);Lt=a([M("mdui-button-group")],Lt);const Ul=N`
  /**
 * mdui-card 组件。默认为 variant="elevated"
 */
  :host {
    --shape-corner: var(--mdui-shape-corner-medium);
    position: relative;
    display: inline-block;
    overflow: hidden;
    border-radius: var(--shape-corner);
    -webkit-tap-highlight-color: transparent;
    transition: box-shadow var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-linear);
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  :host([clickable]:not([clickable='false' i])) {
    cursor: pointer;
  }
  :host([variant='elevated']) {
    background-color: rgb(var(--mdui-color-surface-container-low));
    box-shadow: var(--mdui-elevation-level1);
  }
  :host([variant='filled']) {
    background-color: rgb(var(--mdui-color-surface-container-highest));
  }
  :host([variant='outlined']) {
    background-color: rgb(var(--mdui-color-surface));
    border: 0.0625rem solid rgb(var(--mdui-color-outline));
  }
  :host([variant='elevated'][hover]) {
    box-shadow: var(--mdui-elevation-level2);
  }
  :host([variant='filled'][hover]),
  :host([variant='outlined'][hover]) {
    box-shadow: var(--mdui-elevation-level1);
  }
  :host([variant='elevated'][dragged]),
  :host([variant='filled'][dragged]),
  :host([variant='outlined'][dragged]) {
    box-shadow: var(--mdui-elevation-level3);
  }
  :host([disabled]:not([disabled='false' i])) {
    opacity: 0.38;
    cursor: default;
    user-select: none;
  }
  :host([variant='elevated'][disabled]:not([disabled='false' i])) {
    background-color: rgb(var(--mdui-color-surface-variant));
    box-shadow: var(--mdui-elevation-level0);
  }
  :host([variant='filled'][disabled]:not([disabled='false' i])) {
    background-color: rgb(var(--mdui-color-surface));
    box-shadow: var(--mdui-elevation-level1);
  }
  :host([variant='outlined'][disabled]:not([disabled='false' i])) {
    box-shadow: var(--mdui-elevation-level0);
    border-color: rgba(var(--mdui-color-outline), 0.32);
  }
  .link {
    position: relative;
    display: inline-block;
    width: 100%;
    height: 100%;
    color: inherit;
    font-size: inherit;
    letter-spacing: inherit;
    text-decoration: none;
    touch-action: manipulation;
    -webkit-user-drag: none;
  }
`;let hi=class extends Oi(bt(st(Z))){constructor(){super(...arguments),this.variant="elevated",this.clickable=!1,this.disabled=!1,this.rippleRef=W()}get rippleElement(){return this.rippleRef.value}get rippleDisabled(){return this.disabled||!this.href&&!this.clickable}get focusElement(){return this.href&&!this.disabled?this.renderRoot.querySelector("._a"):this}get focusDisabled(){return this.rippleDisabled}render(){return m`<mdui-ripple
        ${H(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple
      >${this.href&&!this.disabled?this.renderAnchor({className:"link",content:m`<slot></slot>`}):m`<slot></slot>`}`}};hi.styles=[j,Ul];a([d({reflect:!0})],hi.prototype,"variant",void 0);a([d({type:Boolean,reflect:!0,converter:$})],hi.prototype,"clickable",void 0);a([d({type:Boolean,reflect:!0,converter:$})],hi.prototype,"disabled",void 0);hi=a([M("mdui-card")],hi);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ti=Fi(class extends ur{constructor(r){if(super(r),r.type!==kt.PROPERTY&&r.type!==kt.ATTRIBUTE&&r.type!==kt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Bs(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[e]){if(e===Ve||e===re)return e;const t=r.element,i=r.name;if(r.type===kt.PROPERTY){if(e===t[i])return Ve}else if(r.type===kt.BOOLEAN_ATTRIBUTE){if(!!e===t.hasAttribute(i))return Ve}else if(r.type===kt.ATTRIBUTE&&t.getAttribute(i)===e+"")return Ve;return yl(r),e}}),Xe=N`:host{display:inline-block;width:1em;height:1em;line-height:1;font-size:1.5rem}`,Je=r=>m`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor">${Ms(r)}</svg>`;let Cn=class extends we{render(){return Je('<path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>')}};Cn.styles=Xe;Cn=a([M("mdui-icon-check-box-outline-blank")],Cn);let xn=class extends we{render(){return Je('<path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-9 14-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>')}};xn.styles=Xe;xn=a([M("mdui-icon-check-box")],xn);let $n=class extends we{render(){return Je('<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2z"/>')}};$n.styles=Xe;$n=a([M("mdui-icon-indeterminate-check-box")],$n);function Jt(r="value"){return(e,t)=>{const i=e.constructor,n=i.prototype.attributeChangedCallback;i.prototype.attributeChangedCallback=function(o,s,l){const c=i.getPropertyOptions(r),u=ye(c.attribute)?c.attribute:r;if(o===u){const h=c.converter||Si,g=(be(h)?h:h?.fromAttribute??Si.fromAttribute)(l,c.type);this[r]!==g&&(this[t]=g)}n.call(this,o,s,l)}}}const Kl=N`
  :host {
    position: relative;
    display: inline-flex;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    border-radius: 0.125rem;
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
    line-height: var(--mdui-typescale-label-large-line-height);
  }
  label {
    display: inline-flex;
    align-items: center;
    width: 100%;
    cursor: inherit;
    user-select: none;
    touch-action: manipulation;
    zoom: 1;
    -webkit-user-drag: none;
  }
  /* 隐藏系统 input 标签，用自定义的图标代替 */
  input {
    position: absolute;
    padding: 0;
    opacity: 0;
    pointer-events: none;
    width: 1.125rem;
    height: 1.125rem;
    margin: 0rem 0rem 0rem 0.6875rem;
  }
  .icon {
    display: flex;
    position: absolute;
    opacity: 1;
    transform: scale(1);
    color: rgb(var(--mdui-color-on-surface));
    font-size: 1.5rem;
    transition: color var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
  }
  .checked-icon,
  .indeterminate-icon {
    opacity: 0;
    transform: scale(0.5);
    transition-property: color, opacity, transform;
    transition-duration: var(--mdui-motion-duration-short4);
    transition-timing-function: var(--mdui-motion-easing-standard);
  }
  .icon .i,
  ::slotted([slot='unchecked-icon']),
  ::slotted([slot='checked-icon']),
  ::slotted([slot='indeterminate-icon']) {
    color: inherit;
    font-size: inherit;
  }
  i {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
    border-radius: 50%;
    width: 2.5rem;
    height: 2.5rem;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  .label {
    display: flex;
    width: 100%;
    padding-top: 0.625rem;
    padding-bottom: 0.625rem;
    color: rgb(var(--mdui-color-on-surface));
    transition: color var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
  }
  :host([checked]:not([checked='false' i])) i {
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-primary);
  }
  :host([checked]:not([checked='false' i])) .icon {
    color: rgb(var(--mdui-color-primary));
  }
  :host([checked]:not([checked='false' i])) .indeterminate-icon {
    opacity: 0;
    transform: scale(0.5);
  }
  :host([checked]:not([checked='false' i])) .checked-icon {
    opacity: 1;
    transform: scale(1);
  }
  :host([indeterminate]:not([indeterminate='false' i])) i {
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-primary);
  }
  :host([indeterminate]:not([indeterminate='false' i])) .icon {
    color: rgb(var(--mdui-color-primary));
  }
  :host([indeterminate]:not([indeterminate='false' i])) .checked-icon {
    opacity: 0;
    transform: scale(0.5);
  }
  :host([indeterminate]:not([indeterminate='false' i])) .indeterminate-icon {
    opacity: 1;
    transform: scale(1);
  }
  .invalid i {
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-error);
  }
  .invalid .icon {
    color: rgb(var(--mdui-color-error));
  }
  .invalid .label {
    color: rgb(var(--mdui-color-error));
  }
  :host([disabled]:not([disabled='false' i])) {
    cursor: default;
    pointer-events: none;
  }
  :host([disabled]:not([disabled='false' i])) .icon {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
  :host([disabled]:not([disabled='false' i])) .label {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
  :host([disabled][checked]:not([disabled='false' i], [checked='false' i]))
    .unchecked-icon,
  :host(
      [disabled][indeterminate]:not(
          [disabled='false' i],
          [indeterminate='false' i]
        )
    )
    .unchecked-icon {
    opacity: 0;
  }
`;let Se=class extends bt(st(Z)){constructor(){super(...arguments),this.disabled=!1,this.checked=!1,this.defaultChecked=!1,this.indeterminate=!1,this.required=!1,this.name="",this.value="on",this.invalid=!1,this.inputRef=W(),this.rippleRef=W(),this.formController=new Ot(this,{value:e=>e.checked?e.value:void 0,defaultValue:e=>e.defaultChecked,setValue:(e,t)=>e.checked=t})}get validity(){return this.inputRef.value.validity}get validationMessage(){return this.inputRef.value.validationMessage}get rippleElement(){return this.rippleRef.value}get rippleDisabled(){return this.disabled}get focusElement(){return this.inputRef.value}get focusDisabled(){return this.disabled}async onDisabledChange(){await this.updateComplete,this.invalid=!this.inputRef.value.checkValidity()}async onCheckedChange(){await this.updateComplete;const e=this.formController.getForm();e&&Ce.get(e)?.has(this)?(this.invalid=!1,Ce.get(e).delete(this)):this.invalid=!this.inputRef.value.checkValidity()}checkValidity(){const e=this.inputRef.value.checkValidity();return e||this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),e}reportValidity(){return this.invalid=!this.inputRef.value.reportValidity(),this.invalid&&(this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1})||(this.blur(),this.focus())),!this.invalid}setCustomValidity(e){this.inputRef.value.setCustomValidity(e),this.invalid=!this.inputRef.value.checkValidity()}render(){return m`<label class="${ke({invalid:this.invalid})}">
      <input
        ${H(this.inputRef)}
        type="checkbox"
        name=${q(this.name)}
        value=${q(this.value)}
        .indeterminate=${Ti(this.indeterminate)}
        .disabled=${this.disabled}
        .checked=${Ti(this.checked)}
        .required=${this.required}
        @change=${this.onChange}
      />
      <i part="control">
        <mdui-ripple
          ${H(this.rippleRef)}
          .noRipple=${this.noRipple}
        ></mdui-ripple>
        <slot
          name="unchecked-icon"
          part="unchecked-icon"
          class="icon unchecked-icon"
        >
          ${this.uncheckedIcon?m`<mdui-icon name=${this.uncheckedIcon} class="i"></mdui-icon>`:m`<mdui-icon-check-box-outline-blank
                class="i"
              ></mdui-icon-check-box-outline-blank>`}
        </slot>
        <slot name="checked-icon" part="checked-icon" class="icon checked-icon">
          ${this.checkedIcon?m`<mdui-icon name=${this.checkedIcon} class="i"></mdui-icon>`:m`<mdui-icon-check-box class="i"></mdui-icon-check-box>`}
        </slot>
        <slot
          name="indeterminate-icon"
          part="indeterminate-icon"
          class="icon indeterminate-icon"
        >
          ${this.indeterminateIcon?m`<mdui-icon
                name=${this.indeterminateIcon}
                class="i"
              ></mdui-icon>`:m`<mdui-icon-indeterminate-check-box
                class="i"
              ></mdui-icon-indeterminate-check-box>`}
        </slot>
      </i>
      <slot part="label" class="label"></slot>
    </label>`}onChange(){this.checked=this.inputRef.value.checked,this.indeterminate=!1,this.emit("change")}};Se.styles=[j,Kl];a([d({type:Boolean,reflect:!0,converter:$})],Se.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Se.prototype,"checked",void 0);a([Jt("checked")],Se.prototype,"defaultChecked",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Se.prototype,"indeterminate",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Se.prototype,"required",void 0);a([d({reflect:!0})],Se.prototype,"form",void 0);a([d({reflect:!0})],Se.prototype,"name",void 0);a([d({reflect:!0})],Se.prototype,"value",void 0);a([d({reflect:!0,attribute:"unchecked-icon"})],Se.prototype,"uncheckedIcon",void 0);a([d({reflect:!0,attribute:"checked-icon"})],Se.prototype,"checkedIcon",void 0);a([d({reflect:!0,attribute:"indeterminate-icon"})],Se.prototype,"indeterminateIcon",void 0);a([Y()],Se.prototype,"invalid",void 0);a([L("disabled",!0),L("indeterminate",!0),L("required",!0)],Se.prototype,"onDisabledChange",null);a([L("checked",!0)],Se.prototype,"onCheckedChange",null);Se=a([M("mdui-checkbox")],Se);let Pn=class extends we{render(){return Je('<path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>')}};Pn.styles=Xe;Pn=a([M("mdui-icon-check")],Pn);let Sn=class extends we{render(){return Je('<path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>')}};Sn.styles=Xe;Sn=a([M("mdui-icon-clear")],Sn);const ql=N`
  /**
 * mdui-chip 组件。默认为 variant="assist"
 */
  :host {
    --shape-corner: var(--mdui-shape-corner-small);
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    overflow: hidden;
    border-radius: var(--shape-corner);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: box-shadow var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-linear);
    height: 2rem;
    background-color: rgb(var(--mdui-color-surface));
    border: 0.0625rem solid rgb(var(--mdui-color-outline));
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
    line-height: var(--mdui-typescale-label-large-line-height);
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface-variant);
  }
  .button {
    padding-right: 0.4375rem;
    padding-left: 0.4375rem;
  }
  :host([variant='input']) .button {
    padding-right: 0.1875rem;
    padding-left: 0.1875rem;
  }
  :host([selected]:not([selected='false' i])) .button {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  :host([selected][variant='input']:not([selected='false' i])) .button {
    padding-right: 0.25rem;
    padding-left: 0.25rem;
  }
  :host([elevated]:not([elevated='false' i])) .button {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  :host([variant='assist']) {
    color: rgb(var(--mdui-color-on-surface));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  :host([elevated]:not([elevated='false' i])) {
    border-width: 0;
    background-color: rgb(var(--mdui-color-surface-container-low));
    box-shadow: var(--mdui-elevation-level1);
  }
  :host([selected]:not([selected='false' i])) {
    color: rgb(var(--mdui-color-on-secondary-container));
    background-color: rgb(var(--mdui-color-secondary-container));
    border-width: 0rem;
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-secondary-container
    );
  }
  :host([disabled]:not([disabled='false' i])),
  :host([loading]:not([loading='false' i])) {
    cursor: default;
    pointer-events: none;
  }
  :host([disabled]:not([disabled='false' i])) {
    border-color: rgba(var(--mdui-color-on-surface), 12%);
    color: rgba(var(--mdui-color-on-surface), 38%);
    box-shadow: var(--mdui-elevation-level0);
  }
  :host([disabled][elevated]:not([disabled='false' i], [elevated='false' i])),
  :host([disabled][selected]:not([disabled='false' i], [selected='false' i])) {
    background-color: rgba(var(--mdui-color-on-surface), 12%);
  }
  :host([selected][hover]:not([selected='false' i])) {
    box-shadow: var(--mdui-elevation-level1);
  }
  :host([elevated][hover]:not([elevated='false' i])) {
    color: rgb(var(--mdui-color-on-secondary-container));
    box-shadow: var(--mdui-elevation-level2);
  }
  :host([variant='filter'][hover]),
  :host([variant='input'][hover]),
  :host([variant='suggestion'][hover]) {
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  :host([variant='filter'][focus-visible]),
  :host([variant='input'][focus-visible]),
  :host([variant='suggestion'][focus-visible]) {
    border-color: rgb(var(--mdui-color-on-surface-variant));
  }
  :host([dragged]),
  :host([dragged][hover]) {
    box-shadow: var(--mdui-elevation-level4);
  }
  .button {
    overflow: visible;
  }
  .label {
    display: inline-flex;
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  .icon,
  .selected-icon,
  .end-icon {
    display: inline-flex;
    font-size: 1.28571429em;
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  :host([variant='assist']) .icon,
  :host([variant='assist']) .selected-icon,
  :host([variant='assist']) .end-icon {
    color: rgb(var(--mdui-color-primary));
  }
  :host([selected]:not([selected='false' i])) .icon,
  :host([selected]:not([selected='false' i])) .selected-icon,
  :host([selected]:not([selected='false' i])) .end-icon {
    color: rgb(var(--mdui-color-on-secondary-container));
  }
  :host([disabled]:not([disabled='false' i])) .icon,
  :host([disabled]:not([disabled='false' i])) .selected-icon,
  :host([disabled]:not([disabled='false' i])) .end-icon {
    opacity: 0.38;
    color: rgb(var(--mdui-color-on-surface));
  }
  .icon .i,
  .selected-icon .i,
  .end-icon .i,
  ::slotted([slot='icon']),
  ::slotted([slot='selected-icon']),
  ::slotted([slot='end-icon']) {
    font-size: inherit;
  }
  :host([variant='input']) .has-icon .icon,
  :host([variant='input']) .has-icon .selected-icon,
  :host([variant='input']) .has-icon mdui-circular-progress {
    margin-left: 0.25rem;
  }
  :host([variant='input']) .has-end-icon .end-icon {
    margin-right: 0.25rem;
  }
  mdui-circular-progress {
    display: inline-flex;
    width: 1.125rem;
    height: 1.125rem;
  }
  :host([disabled]:not([disabled='false' i])) mdui-circular-progress {
    stroke: rgba(var(--mdui-color-on-surface), 38%);
  }
  ::slotted(mdui-avatar[slot='icon']),
  ::slotted(mdui-avatar[slot='end-icon']),
  ::slotted(mdui-avatar[slot='selected-icon']) {
    width: 1.5rem;
    height: 1.5rem;
  }
  :host([disabled]:not([disabled='false' i]))
    ::slotted(mdui-avatar[slot='icon']),
  :host([disabled]:not([disabled='false' i]))
    ::slotted(mdui-avatar[slot='end-icon']),
  :host([disabled]:not([disabled='false' i]))
    ::slotted(mdui-avatar[slot='selected-icon']) {
    opacity: 0.38;
  }
  ::slotted(mdui-avatar[slot='icon']),
  ::slotted(mdui-avatar[slot='selected-icon']) {
    margin-left: -0.25rem;
    margin-right: -0.125rem;
  }
  ::slotted(mdui-avatar[slot='end-icon']) {
    margin-right: -0.25rem;
    margin-left: -0.125rem;
  }
  .delete-icon {
    display: inline-flex;
    font-size: 1.28571429em;
    transition: background-color var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-linear);
    border-radius: var(--mdui-shape-corner-full);
    margin-right: -0.25rem;
    margin-left: -0.25rem;
    padding: 0.25rem;
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  .delete-icon:hover {
    background-color: rgba(var(--mdui-color-on-surface-variant), 12%);
  }
  .has-end-icon .delete-icon {
    margin-left: 0.25rem;
  }
  :host([variant='assiat']) .delete-icon {
    color: rgb(var(--mdui-color-primary));
  }
  :host([variant='input']) .delete-icon {
    margin-right: 0.0625rem;
  }
  :host([disabled]:not([disabled='false' i])) .delete-icon {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
  .delete-icon .i,
  ::slotted([slot='delete-icon']) {
    font-size: inherit;
  }
  ::slotted(mdui-avatar[slot='delete-icon']) {
    width: 1.125rem;
    height: 1.125rem;
  }
`;let tt=class extends ge{constructor(){super(),this.variant="assist",this.elevated=!1,this.selectable=!1,this.selected=!1,this.deletable=!1,this.rippleRef=W(),this.hasSlotController=new $e(this,"icon","selected-icon","end-icon"),this.onClick=this.onClick.bind(this),this.onKeyDown=this.onKeyDown.bind(this)}get rippleElement(){return this.rippleRef.value}onSelectedChange(){this.emit("change")}firstUpdated(e){super.firstUpdated(e),this.addEventListener("click",this.onClick),this.addEventListener("keydown",this.onKeyDown)}render(){const e=this.icon||this.hasSlotController.test("icon"),t=this.endIcon||this.hasSlotController.test("end-icon"),i=this.selectedIcon||["assist","filter"].includes(this.variant)||e||this.hasSlotController.test("selected-icon"),n=$t({button:!0,"has-icon":this.loading||!this.selected&&e||this.selected&&i,"has-end-icon":t});return m`<mdui-ripple
        ${H(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      ${this.isButton()?this.renderButton({className:n,part:"button",content:this.renderInner()}):this.disabled||this.loading?m`<span part="button" class="${n} _a">
              ${this.renderInner()}
            </span>`:this.renderAnchor({className:n,part:"button",content:this.renderInner()})}`}onClick(){this.disabled||this.loading||this.selectable&&(this.selected=!this.selected)}onKeyDown(e){this.disabled||this.loading||(this.selectable&&e.key===" "&&(e.preventDefault(),this.selected=!this.selected),this.deletable&&["Delete","Backspace"].includes(e.key)&&this.emit("delete"))}onDelete(e){e.stopPropagation(),this.emit("delete")}renderIcon(){if(this.loading)return this.renderLoading();const e=()=>this.icon?m`<mdui-icon name=${this.icon} class="i"></mdui-icon>`:te,t=()=>this.selectedIcon?m`<mdui-icon
          name="${this.selectedIcon}"
          class="i"
        ></mdui-icon>`:this.variant==="assist"||this.variant==="filter"?m`<mdui-icon-check class="i"></mdui-icon-check>`:e();return this.selected?m`<slot
          name="selected-icon"
          part="selected-icon"
          class="selected-icon"
        >
          ${t()}
        </slot>`:m`<slot name="icon" part="icon" class="icon">${e()}</slot>`}renderLabel(){return m`<slot part="label" class="label"></slot>`}renderEndIcon(){return m`<slot name="end-icon" part="end-icon" class="end-icon">
      ${this.endIcon?m`<mdui-icon name="${this.endIcon}" class="i"></mdui-icon>`:te}
    </slot>`}renderDeleteIcon(){return this.deletable?m`<slot
      name="delete-icon"
      part="delete-icon"
      class="delete-icon"
      @click=${this.onDelete}
    >
      ${this.deleteIcon?m`<mdui-icon name="${this.deleteIcon}" class="i"></mdui-icon>`:m`<mdui-icon-clear class="i"></mdui-icon-clear>`}
    </slot>`:te}renderInner(){return[this.renderIcon(),this.renderLabel(),this.renderEndIcon(),this.renderDeleteIcon()]}};tt.styles=[ge.styles,ql];a([d({reflect:!0})],tt.prototype,"variant",void 0);a([d({type:Boolean,reflect:!0,converter:$})],tt.prototype,"elevated",void 0);a([d({type:Boolean,reflect:!0,converter:$})],tt.prototype,"selectable",void 0);a([d({type:Boolean,reflect:!0,converter:$})],tt.prototype,"selected",void 0);a([d({type:Boolean,reflect:!0,converter:$})],tt.prototype,"deletable",void 0);a([d({reflect:!0})],tt.prototype,"icon",void 0);a([d({reflect:!0,attribute:"selected-icon"})],tt.prototype,"selectedIcon",void 0);a([d({reflect:!0,attribute:"end-icon"})],tt.prototype,"endIcon",void 0);a([d({reflect:!0,attribute:"delete-icon"})],tt.prototype,"deleteIcon",void 0);a([L("selected",!0)],tt.prototype,"onSelectedChange",null);tt=a([M("mdui-chip")],tt);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const tr="lit-localize-status";/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const jl=r=>typeof r!="string"&&"strTag"in r,zs=(r,e,t)=>{let i=r[0];for(let n=1;n<r.length;n++)i+=e[t?t[n-1]:n-1],i+=r[n];return i};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Vs=r=>jl(r)?zs(r.strings,r.values):r;let Mt=Vs,_o=!1;function Wl(r){if(_o)throw new Error("lit-localize can only be configured once");Mt=r,_o=!0}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Yl{constructor(e){this.__litLocalizeEventHandler=t=>{t.detail.status==="ready"&&this.host.requestUpdate()},this.host=e}hostConnected(){window.addEventListener(tr,this.__litLocalizeEventHandler)}hostDisconnected(){window.removeEventListener(tr,this.__litLocalizeEventHandler)}}const Gl=r=>r.addController(new Yl(r)),Xl=Gl;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Jl=()=>(r,e)=>(r.addInitializer(Xl),r);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Hs{constructor(){this.settled=!1,this.promise=new Promise((e,t)=>{this._resolve=e,this._reject=t})}resolve(e){this.settled=!0,this._resolve(e)}reject(e){this.settled=!0,this._reject(e)}}/**
 * @license
 * Copyright 2014 Travis Webb
 * SPDX-License-Identifier: MIT
 */const Tt=[];for(let r=0;r<256;r++)Tt[r]=(r>>4&15).toString(16)+(r&15).toString(16);function Zl(r){let e=0,t=8997,i=0,n=33826,o=0,s=40164,l=0,c=52210;for(let u=0;u<r.length;u++)t^=r.charCodeAt(u),e=t*435,i=n*435,o=s*435,l=c*435,o+=t<<8,l+=n<<8,i+=e>>>16,t=e&65535,o+=i>>>16,n=i&65535,c=l+(o>>>16)&65535,s=o&65535;return Tt[c>>8]+Tt[c&255]+Tt[s>>8]+Tt[s&255]+Tt[n>>8]+Tt[n&255]+Tt[t>>8]+Tt[t&255]}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ql="",ec="h",tc="s";function ic(r,e){return(e?ec:tc)+Zl(typeof r=="string"?r:r.join(Ql))}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const No=new WeakMap,zo=new Map;function rc(r,e,t){if(r){const i=t?.id??nc(e),n=r[i];if(n){if(typeof n=="string")return n;if("strTag"in n)return zs(n.strings,e.values,n.values);{let o=No.get(n);return o===void 0&&(o=n.values,No.set(n,o)),{...n,values:o.map(s=>e.values[s])}}}}return Vs(e)}function nc(r){const e=typeof r=="string"?r:r.strings;let t=zo.get(e);return t===void 0&&(t=ic(e,typeof r!="string"&&!("strTag"in r)),zo.set(e,t)),t}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function un(r){window.dispatchEvent(new CustomEvent(tr,{detail:r}))}let Br="",hn,Us,Fr,En,Ks,ti=new Hs;ti.resolve();let wr=0;const oc=r=>(Wl((e,t)=>rc(Ks,e,t)),Br=Us=r.sourceLocale,Fr=new Set(r.targetLocales),Fr.add(r.sourceLocale),En=r.loadLocale,{getLocale:sc,setLocale:ac}),sc=()=>Br,ac=r=>{if(r===(hn??Br))return ti.promise;if(!Fr||!En)throw new Error("Internal error");if(!Fr.has(r))throw new Error("Invalid locale code");wr++;const e=wr;return hn=r,ti.settled&&(ti=new Hs),un({status:"loading",loadingLocale:r}),(r===Us?Promise.resolve({templates:void 0}):En(r)).then(i=>{wr===e&&(Br=r,hn=void 0,Ks=i.templates,un({status:"ready",readyLocale:r}),ti.resolve())},i=>{wr===e&&(un({status:"error",errorLocale:r,errorMessage:i.toString()}),ti.reject(i))}),ti.promise};let An=class extends we{render(){return Je('<path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>')}};An.styles=Xe;An=a([M("mdui-icon-content-copy")],An);function ho(){return typeof window<"u"}function qs(r){return js(r)?(r.nodeName||"").toLowerCase():"#document"}function pr(r){var e;return(r==null||(e=r.ownerDocument)==null?void 0:e.defaultView)||window}function lc(r){var e;return(e=(js(r)?r.ownerDocument:r.document)||window.document)==null?void 0:e.documentElement}function js(r){return ho()?r instanceof Node||r instanceof pr(r).Node:!1}function cc(r){return ho()?r instanceof HTMLElement||r instanceof pr(r).HTMLElement:!1}function Vo(r){return!ho()||typeof ShadowRoot>"u"?!1:r instanceof ShadowRoot||r instanceof pr(r).ShadowRoot}const dc=new Set(["inline","contents"]);function Ws(r){const{overflow:e,overflowX:t,overflowY:i,display:n}=pc(r);return/auto|scroll|overlay|hidden|clip/.test(e+i+t)&&!dc.has(n)}const uc=new Set(["html","body","#document"]);function hc(r){return uc.has(qs(r))}function pc(r){return pr(r).getComputedStyle(r)}function mc(r){if(qs(r)==="html")return r;const e=r.assignedSlot||r.parentNode||Vo(r)&&r.host||lc(r);return Vo(e)?e.host:e}function Ys(r){const e=mc(r);return hc(e)?r.ownerDocument?r.ownerDocument.body:r.body:cc(e)&&Ws(e)?e:Ys(e)}function Or(r,e,t){var i;e===void 0&&(e=[]),t===void 0&&(t=!0);const n=Ys(r),o=n===((i=r.ownerDocument)==null?void 0:i.body),s=pr(n);if(o){const l=fc(s);return e.concat(s,s.visualViewport||[],Ws(n)?n:[],l&&t?Or(l):[])}return e.concat(n,Or(n,[],t))}function fc(r){return r.parent&&Object.getPrototypeOf(r.parent)?r.frameElement:null}function oe(r,e,t){return r?new Promise(i=>{if(t.duration===1/0)throw new Error("Promise-based animations must be finite.");Kr(t.duration)&&isNaN(t.duration)&&(t.duration=0),t.easing===""&&(t.easing="linear");const n=r.animate(e,t);n.addEventListener("cancel",i,{once:!0}),n.addEventListener("finish",i,{once:!0})}):Promise.resolve()}function et(r){return r?Promise.all(r.getAnimations().map(e=>new Promise(t=>{const i=requestAnimationFrame(t);e.addEventListener("cancel",()=>i,{once:!0}),e.addEventListener("finish",()=>i,{once:!0}),e.cancel()}))):Promise.resolve()}const gc=N`
  :host {
    --z-index: 2100;
    display: contents;
  }
  .panel {
    display: block;
    position: fixed;
    z-index: var(--z-index);
  }
`;let Me=class extends Z{constructor(){super(),this.open=!1,this.disabled=!1,this.trigger="click",this.placement="auto",this.stayOpenOnClick=!1,this.openDelay=150,this.closeDelay=150,this.openOnPointer=!1,this.panelRef=W(),this.definedController=new Re(this,{relatedElements:[""]}),this.onDocumentClick=this.onDocumentClick.bind(this),this.onDocumentKeydown=this.onDocumentKeydown.bind(this),this.onWindowScroll=this.onWindowScroll.bind(this),this.onMouseLeave=this.onMouseLeave.bind(this),this.onFocus=this.onFocus.bind(this),this.onClick=this.onClick.bind(this),this.onContextMenu=this.onContextMenu.bind(this),this.onMouseEnter=this.onMouseEnter.bind(this),this.onPanelClick=this.onPanelClick.bind(this)}get triggerElement(){return this.triggerElements[0]}async onPositionChange(){this.open&&(await this.definedController.whenDefined(),this.updatePositioner())}async onOpenChange(){const e=this.hasUpdated;if(!this.open&&!e)return;await this.definedController.whenDefined(),e||await this.updateComplete;const t=He(this,"linear"),i=He(this,"emphasized-decelerate"),n=He(this,"emphasized-accelerate");if(this.open){if(e&&!this.emit("open",{cancelable:!0}))return;const o=this.panelElements.find(l=>be(l.focus));setTimeout(()=>{o?.focus()});const s=lt(this,"medium4");await et(this.panelRef.value),this.panelRef.value.hidden=!1,this.updatePositioner(),await Promise.all([oe(this.panelRef.value,[{transform:`${this.getCssScaleName()}(0.45)`},{transform:`${this.getCssScaleName()}(1)`}],{duration:e?s:0,easing:i}),oe(this.panelRef.value,[{opacity:0},{opacity:1,offset:.125},{opacity:1}],{duration:e?s:0,easing:t})]),e&&this.emit("opened")}else{if(!this.emit("close",{cancelable:!0}))return;!this.hasTrigger("focus")&&be(this.triggerElement?.focus)&&(this.contains(document.activeElement)||this.contains(document.activeElement?.assignedSlot??null))&&this.triggerElement.focus();const s=lt(this,"short4");await et(this.panelRef.value),await Promise.all([oe(this.panelRef.value,[{transform:`${this.getCssScaleName()}(1)`},{transform:`${this.getCssScaleName()}(0.45)`}],{duration:s,easing:n}),oe(this.panelRef.value,[{opacity:1},{opacity:1,offset:.875},{opacity:0}],{duration:s,easing:t})]),this.panelRef.value&&(this.panelRef.value.hidden=!0),this.emit("closed")}}connectedCallback(){super.connectedCallback(),this.definedController.whenDefined().then(()=>{document.addEventListener("pointerdown",this.onDocumentClick),document.addEventListener("keydown",this.onDocumentKeydown),this.overflowAncestors=Or(this.triggerElement),this.overflowAncestors.forEach(e=>{e.addEventListener("scroll",this.onWindowScroll)}),this.observeResize=Ft(this.triggerElement,()=>{this.updatePositioner()})})}disconnectedCallback(){!this.open&&this.panelRef.value&&(this.panelRef.value.hidden=!0),super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentClick),document.removeEventListener("keydown",this.onDocumentKeydown),this.overflowAncestors?.forEach(e=>{e.removeEventListener("scroll",this.onWindowScroll)}),this.observeResize?.unobserve()}firstUpdated(e){super.firstUpdated(e),this.addEventListener("mouseleave",this.onMouseLeave),this.definedController.whenDefined().then(()=>{this.triggerElement.addEventListener("focus",this.onFocus),this.triggerElement.addEventListener("click",this.onClick),this.triggerElement.addEventListener("contextmenu",this.onContextMenu),this.triggerElement.addEventListener("mouseenter",this.onMouseEnter)})}render(){return m`<slot name="trigger" part="trigger" class="trigger"></slot>
      <slot
        ${H(this.panelRef)}
        part="panel"
        class="panel"
        hidden
        @click=${this.onPanelClick}
      ></slot>`}getCssScaleName(){return this.animateDirection==="horizontal"?"scaleX":"scaleY"}onDocumentClick(e){if(this.disabled||!this.open)return;const t=e.composedPath();t.includes(this)||(this.open=!1),this.hasTrigger("contextmenu")&&!this.hasTrigger("click")&&t.includes(this.triggerElement)&&(this.open=!1)}onDocumentKeydown(e){if(!(this.disabled||!this.open)){if(e.key==="Escape"){this.open=!1;return}e.key==="Tab"&&(!this.hasTrigger("focus")&&be(this.triggerElement?.focus)&&e.preventDefault(),this.open=!1)}}onWindowScroll(){window.requestAnimationFrame(()=>this.onPositionChange())}hasTrigger(e){return this.trigger.split(" ").includes(e)}onFocus(){this.disabled||this.open||!this.hasTrigger("focus")||(this.open=!0)}onClick(e){this.disabled||e.button||!this.hasTrigger("click")||this.open&&(this.hasTrigger("hover")||this.hasTrigger("focus"))||(this.pointerOffsetX=e.offsetX,this.pointerOffsetY=e.offsetY,this.open=!this.open)}onPanelClick(e){const t=v(e.target);if(!this.disabled&&!this.stayOpenOnClick&&t.is("mdui-menu-item")){if(e.target.hasSubmenu)return;this.open=!1}}onContextMenu(e){this.disabled||!this.hasTrigger("contextmenu")||(e.preventDefault(),this.pointerOffsetX=e.offsetX,this.pointerOffsetY=e.offsetY,this.open=!0)}onMouseEnter(){this.disabled||!this.hasTrigger("hover")||(window.clearTimeout(this.closeTimeout),this.openDelay?this.openTimeout=window.setTimeout(()=>{this.open=!0},this.openDelay):this.open=!0)}onMouseLeave(){this.disabled||!this.hasTrigger("hover")||(window.clearTimeout(this.openTimeout),this.closeTimeout=window.setTimeout(()=>{this.open=!1},this.closeDelay||50))}updatePositioner(){const e=v(this.panelRef.value),t=v(window),i=this.panelElements,n={width:Math.max(...i?.map(C=>C.offsetWidth)??[]),height:i?.map(C=>C.offsetHeight).reduce((C,x)=>C+x,0)},o=this.triggerElement.getBoundingClientRect(),s=this.openOnPointer?{top:this.pointerOffsetY+o.top,left:this.pointerOffsetX+o.left,width:0,height:0}:o,l=8;let c,u,h,p,g=this.placement;if(g==="auto"){const C=t.width(),x=t.height();let T,D;x-s.top-s.height>n.height+l?T="bottom":s.top>n.height+l?T="top":C-s.left-s.width>n.width+l?T="right":s.left>n.width+l?T="left":T="bottom",["top","bottom"].includes(T)?C-s.left>n.width+l?D="start":s.left+s.width/2>n.width/2+l&&C-s.left-s.width/2>n.width/2+l?D=void 0:s.left+s.width>n.width+l?D="end":D="start":x-s.top>n.height+l?D="start":s.top+s.height/2>n.height/2+l&&x-s.top-s.height/2>n.height/2+l?D=void 0:s.top+s.height>n.height+l?D="end":D="start",g=D?[T,D].join("-"):T}const[w,k]=g.split("-");switch(this.animateDirection=["top","bottom"].includes(w)?"vertical":"horizontal",w){case"top":u="bottom",h=s.top-n.height;break;case"bottom":u="top",h=s.top+s.height;break;default:switch(u="center",k){case"start":h=s.top;break;case"end":h=s.top+s.height-n.height;break;default:h=s.top+s.height/2-n.height/2;break}break}switch(w){case"left":c="right",p=s.left-n.width;break;case"right":c="left",p=s.left+s.width;break;default:switch(c="center",k){case"start":p=s.left;break;case"end":p=s.left+s.width-n.width;break;default:p=s.left+s.width/2-n.width/2;break}break}e.css({top:h,left:p,transformOrigin:[c,u].join(" ")})}};Me.styles=[j,gc];a([d({type:Boolean,reflect:!0,converter:$})],Me.prototype,"open",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Me.prototype,"disabled",void 0);a([d({reflect:!0})],Me.prototype,"trigger",void 0);a([d({reflect:!0})],Me.prototype,"placement",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"stay-open-on-click"})],Me.prototype,"stayOpenOnClick",void 0);a([d({type:Number,reflect:!0,attribute:"open-delay"})],Me.prototype,"openDelay",void 0);a([d({type:Number,reflect:!0,attribute:"close-delay"})],Me.prototype,"closeDelay",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"open-on-pointer"})],Me.prototype,"openOnPointer",void 0);a([Ge({slot:"trigger",flatten:!0})],Me.prototype,"triggerElements",void 0);a([Ge({flatten:!0})],Me.prototype,"panelElements",void 0);a([L("placement",!0),L("openOnPointer",!0)],Me.prototype,"onPositionChange",null);a([L("open")],Me.prototype,"onOpenChange",null);Me=a([M("mdui-dropdown")],Me);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function*$i(r,e){if(r!==void 0){let t=0;for(const i of r)yield e(i,t++)}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function se(r,e,t){return r?e(r):t?.(r)}const vc=N`
  :host {
    position: relative;
    display: block;
    width: 100%;
    -webkit-tap-highlight-color: transparent;
    height: 2.5rem;
    padding: 0rem 1.25rem;
  }
  label {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
  }
  input[type='range'] {
    position: absolute;
    inset: 0;
    z-index: 4;
    height: 100%;
    cursor: pointer;
    opacity: 0;
    appearance: none;
    width: calc(100% + 20rem * 2 / 16);
    margin: 0rem -1.25rem;
    padding: 0rem 0.75rem;
  }
  :host([disabled]:not([disabled='false' i])) input[type='range'] {
    cursor: not-allowed;
  }
  .track-inactive,
  .track-active {
    position: absolute;
    top: 50%;
    height: 0.25rem;
    margin-top: -0.125rem;
  }
  .track-inactive {
    left: -0.125rem;
    right: -0.125rem;
    border-radius: var(--mdui-shape-corner-full);
    background-color: rgb(var(--mdui-color-surface-container-highest));
  }
  .invalid .track-inactive {
    background-color: rgba(var(--mdui-color-error), 0.12);
  }
  :host([disabled]:not([disabled='false' i])) .track-inactive {
    background-color: rgba(var(--mdui-color-on-surface), 0.12);
  }
  .track-active {
    background-color: rgb(var(--mdui-color-primary));
  }
  .invalid .track-active {
    background-color: rgb(var(--mdui-color-error));
  }
  :host([disabled]:not([disabled='false' i])) .track-active {
    background-color: rgba(var(--mdui-color-on-surface), 0.38);
  }
  .handle {
    position: absolute;
    top: 50%;
    transform: translate(-50%);
    cursor: pointer;
    z-index: 2;
    width: 2.5rem;
    height: 2.5rem;
    margin-top: -1.25rem;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-primary);
  }
  .invalid .handle {
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-error);
  }
  .handle::before,
  .handle .elevation {
    position: absolute;
    display: block;
    content: ' ';
    left: 0.625rem;
    top: 0.625rem;
    width: 1.25rem;
    height: 1.25rem;
    border-radius: var(--mdui-shape-corner-full);
  }
  .handle .elevation {
    background-color: rgb(var(--mdui-color-primary));
    box-shadow: var(--mdui-elevation-level1);
  }
  .invalid .handle .elevation {
    background-color: rgb(var(--mdui-color-error));
  }
  :host([disabled]:not([disabled='false' i])) .handle .elevation {
    background-color: rgba(var(--mdui-color-on-surface), 0.38);
    box-shadow: var(--mdui-elevation-level0);
  }
  .handle::before {
    background-color: rgb(var(--mdui-color-background));
  }
  .handle mdui-ripple {
    border-radius: var(--mdui-shape-corner-full);
  }
  .label {
    position: absolute;
    left: 50%;
    transform: translateX(-50%) scale(0);
    transform-origin: center bottom;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: default;
    white-space: nowrap;
    user-select: none;
    pointer-events: none;
    transition: transform var(--mdui-motion-duration-short2)
      var(--mdui-motion-easing-standard);
    bottom: 2.5rem;
    min-width: 1.75rem;
    height: 1.75rem;
    padding: 0.375rem 0.5rem;
    border-radius: var(--mdui-shape-corner-full);
    color: rgb(var(--mdui-color-on-primary));
    font-size: var(--mdui-typescale-label-medium-size);
    font-weight: var(--mdui-typescale-label-medium-weight);
    letter-spacing: var(--mdui-typescale-label-medium-tracking);
    line-height: var(--mdui-typescale-label-medium-line-height);
    background-color: rgb(var(--mdui-color-primary));
  }
  .invalid .label {
    color: rgb(var(--mdui-color-on-error));
    background-color: rgb(var(--mdui-color-error));
  }
  .label::after {
    content: ' ';
    position: absolute;
    z-index: -1;
    transform: rotate(45deg);
    width: 0.875rem;
    height: 0.875rem;
    bottom: -0.125rem;
    background-color: rgb(var(--mdui-color-primary));
  }
  .invalid .label::after {
    background-color: rgb(var(--mdui-color-error));
  }
  .label-visible {
    transform: translateX(-50%) scale(1);
    transition: transform var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
  }
  .tickmark {
    position: absolute;
    top: 50%;
    transform: translate(-50%);
    width: 0.125rem;
    height: 0.125rem;
    margin-top: -0.0625rem;
    border-radius: var(--mdui-shape-corner-full);
    background-color: rgba(var(--mdui-color-on-surface-variant), 0.38);
  }
  .invalid .tickmark {
    background-color: rgba(var(--mdui-color-error), 0.38);
  }
  .tickmark.active {
    background-color: rgba(var(--mdui-color-on-primary), 0.38);
  }
  .invalid .tickmark.active {
    background-color: rgba(var(--mdui-color-on-error), 0.38);
  }
  :host([disabled]:not([disabled='false' i])) .tickmark {
    background-color: rgba(var(--mdui-color-on-surface), 0.38);
  }
`;class Ie extends bt(st(Z)){constructor(){super(...arguments),this.min=0,this.max=100,this.step=1,this.tickmarks=!1,this.nolabel=!1,this.disabled=!1,this.name="",this.invalid=!1,this.labelVisible=!1,this.inputRef=W(),this.trackActiveRef=W(),this.labelFormatter=e=>e.toString()}get validity(){return this.inputRef.value.validity}get validationMessage(){return this.inputRef.value.validationMessage}get rippleDisabled(){return this.disabled}get focusElement(){return this.inputRef.value}get focusDisabled(){return this.disabled}onDisabledChange(){this.invalid=!this.inputRef.value.checkValidity()}checkValidity(){const e=this.inputRef.value.checkValidity();return e||this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),e}reportValidity(){return this.invalid=!this.inputRef.value.reportValidity(),this.invalid&&(this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1})||(this.blur(),this.focus())),!this.invalid}setCustomValidity(e){this.inputRef.value.setCustomValidity(e),this.invalid=!this.inputRef.value.checkValidity()}fixValue(e){const{min:t,max:i,step:n}=this;e=Math.min(Math.max(e,t),i);const o=Math.round((e-t)/n);let s=t+o*n;return s>i&&(s-=n),s}getCandidateValues(){return Array.from({length:this.max-this.min+1},(e,t)=>t+this.min).filter(e=>!((e-this.min)%this.step))}renderLabel(e){return se(!this.nolabel,()=>m`<div
          part="label"
          class="label ${ke({"label-visible":this.labelVisible})}"
        >
          ${this.labelFormatter(e)}
        </div>`)}onChange(){this.emit("change")}}Ie.styles=[j,vc];a([d({type:Number,reflect:!0})],Ie.prototype,"min",void 0);a([d({type:Number,reflect:!0})],Ie.prototype,"max",void 0);a([d({type:Number,reflect:!0})],Ie.prototype,"step",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ie.prototype,"tickmarks",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ie.prototype,"nolabel",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ie.prototype,"disabled",void 0);a([d({reflect:!0})],Ie.prototype,"form",void 0);a([d({reflect:!0})],Ie.prototype,"name",void 0);a([Y()],Ie.prototype,"invalid",void 0);a([Y()],Ie.prototype,"labelVisible",void 0);a([d({attribute:!1})],Ie.prototype,"labelFormatter",void 0);a([L("disabled",!0)],Ie.prototype,"onDisabledChange",null);const yc=N`
  .track-active {
    left: -0.125rem;
    border-radius: var(--mdui-shape-corner-full) 0 0
      var(--mdui-shape-corner-full);
  }
`;let pi=class extends Ie{constructor(){super(...arguments),this.value=0,this.defaultValue=0,this.rippleRef=W(),this.handleRef=W(),this.formController=new Ot(this)}get rippleElement(){return this.rippleRef.value}async onValueChange(){this.value=this.fixValue(this.value);const e=this.formController.getForm();e&&Ce.get(e)?.has(this)?(this.invalid=!1,Ce.get(e).delete(this)):(await this.updateComplete,this.invalid=!this.inputRef.value.checkValidity()),this.updateStyle()}connectedCallback(){super.connectedCallback(),this.value=this.fixValue(this.value)}firstUpdated(e){super.firstUpdated(e);const t=()=>{this.disabled||(this.labelVisible=!0)},i=()=>{this.disabled||(this.labelVisible=!1)};this.addEventListener("touchstart",t),this.addEventListener("mousedown",t),this.addEventListener("touchend",i),this.addEventListener("mouseup",i),this.updateStyle()}render(){return m`<label class=${ke({invalid:this.invalid})}>
      <input
        ${H(this.inputRef)}
        type="range"
        step=${this.step}
        min=${this.min}
        max=${this.max}
        ?disabled=${this.disabled}
        .value=${Ti(this.value.toString())}
        @input=${this.onInput}
        @change=${this.onChange}
      />
      <div part="track-inactive" class="track-inactive"></div>
      <div
        ${H(this.trackActiveRef)}
        part="track-active"
        class="track-active"
      ></div>
      <div ${H(this.handleRef)} part="handle" class="handle">
        <div class="elevation"></div>
        <mdui-ripple
          ${H(this.rippleRef)}
          .noRipple=${this.noRipple}
        ></mdui-ripple>
        ${this.renderLabel(this.value)}
      </div>
      ${se(this.tickmarks,()=>$i(this.getCandidateValues(),e=>m`<div
              part="tickmark"
              class="tickmark ${ke({active:e<this.value})}"
              style="${It({left:`${(e-this.min)/this.max*100}%`,display:e===this.value?"none":"block"})}"
            ></div>`))}
    </label>`}updateStyle(){const e=(this.value-this.min)/(this.max-this.min)*100;this.trackActiveRef.value.style.width=`${e}%`,this.handleRef.value.style.left=`${e}%`}onInput(){this.value=parseFloat(this.inputRef.value.value),this.updateStyle()}};pi.styles=[Ie.styles,yc];a([d({type:Number})],pi.prototype,"value",void 0);a([Jt()],pi.prototype,"defaultValue",void 0);a([L("value",!0)],pi.prototype,"onValueChange",null);pi=a([M("mdui-slider")],pi);let Tn=class extends we{render(){return Je('<path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.59-13L12 10.59 8.41 7 7 8.41 10.59 12 7 15.59 8.41 17 12 13.41 15.59 17 17 15.59 13.41 12 17 8.41z"/>')}};Tn.styles=Xe;Tn=a([M("mdui-icon-cancel--outlined")],Tn);let Rn=class extends we{render(){return Je('<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>')}};Rn.styles=Xe;Rn=a([M("mdui-icon-error")],Rn);let In=class extends we{render(){return Je('<path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46A11.804 11.804 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>')}};In.styles=Xe;In=a([M("mdui-icon-visibility-off")],In);let Dn=class extends we{render(){return Je('<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>')}};Dn.styles=Xe;Dn=a([M("mdui-icon-visibility")],Dn);const bc="en-us",wc=["ar-eg","az-az","be-by","bg-bg","bn-bd","ca-es","cs-cz","da-dk","de-de","el-gr","en-gb","es-es","et-ee","fa-ir","fi-fi","fr-be","fr-ca","fr-fr","ga-ie","gl-es","he-il","hi-in","hr-hr","hu-hu","hy-am","id-id","is-is","it-it","ja-jp","ka-ge","kk-kz","km-kh","kmr-iq","kn-in","ko-kr","lt-lt","lv-lv","mk-mk","ml-in","mn-mn","ms-my","nb-no","ne-np","nl-be","nl-nl","pl-pl","pt-br","pt-pt","ro-ro","ru-ru","sk-sk","sl-si","sr-rs","sv-se","ta-in","th-th","tr-tr","uk-ua","ur-pk","vi-vn","zh-cn","zh-hk","zh-tw"],Gs="You must call `loadLocale` first to set up the localized template.";let Ln,Mn;const kc=r=>{const e=Et(),t=oc({sourceLocale:bc,targetLocales:wc,loadLocale:r});Ln=t.getLocale,Mn=t.setLocale,e.addEventListener(tr,i=>{e.dispatchEvent(new CustomEvent("mdui-localize-status",{detail:i.detail}))})};let Ho=!1;const Er=new Map,Ri=(r,e)=>{Ho||(Ho=!0,Et().addEventListener(tr,n=>{n.detail.status==="ready"&&Er.forEach(o=>{o.forEach(s=>s())})}));const t=Er.get(r)||[];t.push(e),Er.set(r,t)},si=r=>{Er.delete(r)},Cc=N`
  :host {
    display: inline-block;
    width: 100%;
  }
  :host([disabled]:not([disabled='false' i])) {
    pointer-events: none;
  }
  :host([type='hidden']) {
    display: none;
  }
  .outline {
    position: absolute;
    inset: 0;
    min-width: 0;
    margin: 0;
    padding: 0 calc(8rem / 16 - var(--outline-width));
    border: var(--outline-width) solid var(--outline-color);
    border-radius: inherit;
    pointer-events: none;
    text-align: left;
    transition: border-color var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
  }
  .outline legend {
    display: none;
    visibility: hidden;
    height: 0;
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    padding: 0rem 0.25rem;
    font-size: var(--mdui-typescale-body-small-size);
    font-weight: var(--mdui-typescale-body-small-weight);
    letter-spacing: var(--mdui-typescale-body-small-tracking);
    line-height: var(--mdui-typescale-body-small-line-height);
  }
  .container {
    position: relative;
    display: flex;
    align-items: center;
    height: 100%;
    padding: 0.125rem 0.125rem 0.125rem 1rem;
    transition: box-shadow var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
  }
  .container.has-icon {
    padding-left: 0.75rem;
  }
  .container.has-action,
  .container.has-suffix,
  .container.has-right-icon {
    padding-right: 0.75rem;
  }
  :host([variant='filled']) .container {
    box-shadow: inset 0 -0.0625rem 0 0 rgb(var(--mdui-color-on-surface-variant));
    background-color: rgb(var(--mdui-color-surface-container-highest));
    border-radius: var(--mdui-shape-corner-extra-small)
      var(--mdui-shape-corner-extra-small) 0 0;
  }
  :host([variant='outlined']) .container {
    --outline-width: 0.0625rem;
    --outline-color: rgb(var(--mdui-color-outline));
    border-radius: var(--mdui-shape-corner-extra-small);
  }
  :host([variant='filled']) .container.invalid,
  :host([variant='filled']) .container.invalid-style {
    box-shadow: inset 0 -0.0625rem 0 0 rgb(var(--mdui-color-error));
  }
  :host([variant='outlined']) .container.invalid,
  :host([variant='outlined']) .container.invalid-style {
    --outline-color: rgb(var(--mdui-color-error));
  }
  :host([variant='filled']:hover) .container {
    box-shadow: inset 0 -0.0625rem 0 0 rgb(var(--mdui-color-on-surface));
  }
  :host([variant='outlined']:hover) .container {
    --outline-color: rgb(var(--mdui-color-on-surface));
  }
  :host([variant='filled']:hover) .container.invalid,
  :host([variant='filled']:hover) .container.invalid-style {
    box-shadow: inset 0 -0.0625rem 0 0 rgb(var(--mdui-color-on-error-container));
  }
  :host([variant='outlined']:hover) .container.invalid,
  :host([variant='outlined']:hover) .container.invalid-style {
    --outline-color: rgb(var(--mdui-color-on-error-container));
  }
  :host([variant='filled'][focused]) .container,
  :host([variant='filled'][focused-style]) .container {
    box-shadow: inset 0 -0.125rem 0 0 rgb(var(--mdui-color-primary));
  }
  :host([variant='outlined'][focused]) .container,
  :host([variant='outlined'][focused-style]) .container {
    --outline-width: 0.125rem;
    --outline-color: rgb(var(--mdui-color-primary));
  }
  :host([variant='filled'][focused]) .container.invalid,
  :host([variant='filled'][focused-style]) .container.invalid,
  :host([variant='filled'][focused]) .container.invalid-style,
  :host([variant='filled'][focused-style]) .container.invalid-style {
    box-shadow: inset 0 -0.125rem 0 0 rgb(var(--mdui-color-error));
  }
  :host([variant='outlined'][focused]) .container.invalid,
  :host([variant='outlined'][focused-style]) .container.invalid,
  :host([variant='outlined'][focused]) .container.invalid-style,
  :host([variant='outlined'][focused-style]) .container.invalid-style {
    --outline-color: rgb(var(--mdui-color-error));
  }
  :host([variant='filled'][disabled]:not([disabled='false' i])) .container {
    box-shadow: inset 0 -0.0625rem 0 0 rgba(var(--mdui-color-on-surface), 38%);
    background-color: rgba(var(--mdui-color-on-surface), 4%);
  }
  :host([variant='outlined'][disabled]:not([disabled='false' i])) .container {
    --outline-width: 0.125rem;
    --outline-color: rgba(var(--mdui-color-on-surface), 12%);
  }
  :host([variant='outlined'][focused]) .container .label,
  :host([variant='outlined'][focused-style]) .container .label,
  :host([variant='outlined']) .container.has-value .label,
  :host([variant='outlined'][type='date']) .container .label,
  :host([variant='outlined'][type='datetime-local']) .container .label,
  :host([variant='outlined'][type='month']) .container .label,
  :host([variant='outlined'][type='time']) .container .label,
  :host([variant='outlined'][type='week']) .container .label {
    font-size: var(--mdui-typescale-body-small-size);
    font-weight: var(--mdui-typescale-body-small-weight);
    letter-spacing: var(--mdui-typescale-body-small-tracking);
    line-height: var(--mdui-typescale-body-small-line-height);
    top: -0.5rem;
    left: 0.75rem;
  }
  :host([variant='outlined'][focused]) .container legend,
  :host([variant='outlined'][focused-style]) .container legend,
  :host([variant='outlined']) .container.has-value legend,
  :host([variant='outlined'][type='date']) .container legend,
  :host([variant='outlined'][type='datetime-local']) .container legend,
  :host([variant='outlined'][type='month']) .container legend,
  :host([variant='outlined'][type='time']) .container legend,
  :host([variant='outlined'][type='week']) .container legend {
    display: block;
  }
  .icon,
  .action,
  .right-icon,
  .prefix,
  .suffix {
    display: flex;
    -webkit-user-select: none;
    user-select: none;
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  :host([disabled]:not([disabled='false' i])) .icon,
  :host([disabled]:not([disabled='false' i])) .action,
  :host([disabled]:not([disabled='false' i])) .right-icon,
  :host([disabled]:not([disabled='false' i])) .prefix,
  :host([disabled]:not([disabled='false' i])) .suffix {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
  .invalid .right-icon,
  .invalid-style .right-icon {
    color: rgb(var(--mdui-color-error));
  }
  :host(:hover) .invalid .right-icon,
  :host(:hover) .invalid-style .right-icon {
    color: rgb(var(--mdui-color-on-error-container));
  }
  :host([focused]) .invalid .right-icon,
  :host([focused-style]) .invalid .right-icon,
  :host([focused]) .invalid-style .right-icon,
  :host([focused-style]) .invalid-style .right-icon {
    color: rgb(var(--mdui-color-error));
  }
  .icon,
  .action,
  .right-icon {
    font-size: 1.5rem;
  }
  .icon mdui-button-icon,
  .action mdui-button-icon,
  .right-icon mdui-button-icon,
  ::slotted(mdui-button-icon[slot]) {
    margin-left: -0.5rem;
    margin-right: -0.5rem;
  }
  .icon .i,
  .action .i,
  .right-icon .i,
  ::slotted([slot$='icon']) {
    font-size: inherit;
  }
  .has-icon .icon {
    margin-right: 1rem;
  }
  .has-prefix .prefix {
    padding-right: 0.125rem;
  }
  .has-action .action {
    margin-left: 0.75rem;
  }
  .has-suffix .suffix {
    padding-right: 0.25rem;
    padding-left: 0.125rem;
  }
  .has-right-icon .right-icon {
    margin-left: 0.75rem;
  }
  .prefix,
  .suffix {
    display: none;
    font-size: var(--mdui-typescale-body-large-size);
    font-weight: var(--mdui-typescale-body-large-weight);
    letter-spacing: var(--mdui-typescale-body-large-tracking);
    line-height: var(--mdui-typescale-body-large-line-height);
  }
  :host([variant='filled'][label]) .prefix,
  :host([variant='filled'][label]) .suffix {
    padding-top: 1rem;
  }
  .has-value .prefix,
  .has-value .suffix,
  :host([focused]) .prefix,
  :host([focused]) .suffix,
  :host([focused-style]) .prefix,
  :host([focused-style]) .suffix {
    display: flex;
  }
  .input-container {
    display: flex;
    width: 100%;
    height: 100%;
  }
  .label {
    position: absolute;
    pointer-events: none;
    max-width: calc(100% - 1rem);
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    transition: all var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
    top: 1rem;
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: var(--mdui-typescale-body-large-size);
    font-weight: var(--mdui-typescale-body-large-weight);
    letter-spacing: var(--mdui-typescale-body-large-tracking);
    line-height: var(--mdui-typescale-body-large-line-height);
  }
  .invalid .label,
  .invalid-style .label {
    color: rgb(var(--mdui-color-error));
  }
  :host([variant='outlined']) .label {
    padding: 0rem 0.25rem;
    margin: 0rem -0.25rem;
  }
  :host([variant='outlined']:hover) .label {
    color: rgb(var(--mdui-color-on-surface));
  }
  :host([variant='filled']:hover) .invalid .label,
  :host([variant='outlined']:hover) .invalid .label,
  :host([variant='filled']:hover) .invalid-style .label,
  :host([variant='outlined']:hover) .invalid-style .label {
    color: rgb(var(--mdui-color-on-error-container));
  }
  :host([variant='filled'][focused]) .label,
  :host([variant='filled'][focused-style]) .label,
  :host([variant='outlined'][focused]) .label,
  :host([variant='outlined'][focused-style]) .label {
    color: rgb(var(--mdui-color-primary));
  }
  :host([variant='filled'][focused]) .label,
  :host([variant='filled'][focused-style]) .label,
  :host([variant='filled']) .has-value .label,
  :host([variant='filled'][type='date']) .label,
  :host([variant='filled'][type='datetime-local']) .label,
  :host([variant='filled'][type='month']) .label,
  :host([variant='filled'][type='time']) .label,
  :host([variant='filled'][type='week']) .label {
    font-size: var(--mdui-typescale-body-small-size);
    font-weight: var(--mdui-typescale-body-small-weight);
    letter-spacing: var(--mdui-typescale-body-small-tracking);
    line-height: var(--mdui-typescale-body-small-line-height);
    top: 0.25rem;
  }
  :host([variant='filled'][focused]) .invalid .label,
  :host([variant='filled'][focused-style]) .invalid .label,
  :host([variant='outlined'][focused]) .invalid .label,
  :host([variant='outlined'][focused-style]) .invalid .label,
  :host([variant='filled'][focused]) .invalid-style .label,
  :host([variant='filled'][focused-style]) .invalid-style .label,
  :host([variant='outlined'][focused]) .invalid-style .label,
  :host([variant='outlined'][focused-style]) .invalid-style .label {
    color: rgb(var(--mdui-color-error));
  }
  :host([variant='filled'][disabled]:not([disabled='false' i])) .label,
  :host([variant='outlined'][disabled]:not([disabled='false' i])) .label {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
  .input {
    display: block;
    width: 100%;
    border: none;
    outline: none;
    background: none;
    appearance: none;
    resize: none;
    cursor: inherit;
    font-family: inherit;
    padding: 0.875rem 0.875rem 0.875rem 0rem;
    font-size: var(--mdui-typescale-body-large-size);
    font-weight: var(--mdui-typescale-body-large-weight);
    letter-spacing: var(--mdui-typescale-body-large-tracking);
    line-height: var(--mdui-typescale-body-large-line-height);
    color: rgb(var(--mdui-color-on-surface));
    caret-color: rgb(var(--mdui-color-primary));
  }
  .has-action .input,
  .has-right-icon .input {
    padding-right: 0.25rem;
  }
  .has-suffix .input {
    padding-right: 0rem;
  }
  .input.hide-input {
    opacity: 0;
    height: 0;
    min-height: 0;
    width: 0;
    padding: 0 !important;
    overflow: hidden;
  }
  .input::placeholder {
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  .invalid .input,
  .invalid-style .input {
    caret-color: rgb(var(--mdui-color-error));
  }
  :host([disabled]:not([disabled='false' i])) .input {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
  :host([end-aligned]:not([end-aligned='false' i])) .input {
    text-align: right;
  }
  textarea.input {
    padding-top: 0;
    margin-top: 0.875rem;
  }
  :host([variant='filled']) .label + .input {
    padding-top: 1.375rem;
    padding-bottom: 0.375rem;
  }
  :host([variant='filled']) .label + textarea.input {
    padding-top: 0;
    margin-top: 1.375rem;
  }
  .supporting {
    display: flex;
    justify-content: space-between;
    padding: 0.25rem 1rem;
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  .supporting.invalid,
  .supporting.invalid-style {
    color: rgb(var(--mdui-color-error));
  }
  .helper {
    display: block;
    opacity: 1;
    transition: opacity var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-linear);
    font-size: var(--mdui-typescale-body-small-size);
    font-weight: var(--mdui-typescale-body-small-weight);
    letter-spacing: var(--mdui-typescale-body-small-tracking);
    line-height: var(--mdui-typescale-body-small-line-height);
  }
  :host([disabled]:not([disabled='false' i])) .helper {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
  :host([helper-on-focus]:not([helper-on-focus='false' i])) .helper {
    opacity: 0;
  }
  :host([helper-on-focus][focused]:not([helper-on-focus='false' i])) .helper,
  :host([helper-on-focus][focused-style]:not([helper-on-focus='false' i]))
    .helper {
    opacity: 1;
  }
  .error {
    font-size: var(--mdui-typescale-body-small-size);
    font-weight: var(--mdui-typescale-body-small-weight);
    letter-spacing: var(--mdui-typescale-body-small-tracking);
    line-height: var(--mdui-typescale-body-small-line-height);
  }
  .counter {
    flex-wrap: nowrap;
    padding-left: 1rem;
    font-size: var(--mdui-typescale-body-small-size);
    font-weight: var(--mdui-typescale-body-small-weight);
    letter-spacing: var(--mdui-typescale-body-small-tracking);
    line-height: var(--mdui-typescale-body-small-line-height);
  }
  :host([disabled]:not([disabled='false' i])) .counter {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
  ::-ms-reveal {
    display: none;
  }
  .input[type='number']::-webkit-outer-spin-button,
  .input[type='number']::-webkit-inner-spin-button {
    -webkit-appearance: none;
    display: none;
  }
  .input[type='number'] {
    -moz-appearance: textfield;
  }
  .input[type='search']::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }
`;let O=class extends st(Z){constructor(){super(...arguments),this.variant="filled",this.type="text",this.name="",this.value="",this.defaultValue="",this.helperOnFocus=!1,this.clearable=!1,this.endAligned=!1,this.readonly=!1,this.disabled=!1,this.required=!1,this.autosize=!1,this.counter=!1,this.togglePassword=!1,this.spellcheck=!1,this.invalid=!1,this.invalidStyle=!1,this.focusedStyle=!1,this.isPasswordVisible=!1,this.hasValue=!1,this.error="",this.inputRef=W(),this.formController=new Ot(this),this.hasSlotController=new $e(this,"icon","end-icon","helper","input"),this.readonlyButClearable=!1}get validity(){return this.inputRef.value.validity}get validationMessage(){return this.inputRef.value.validationMessage}get valueAsNumber(){return this.inputRef.value?.valueAsNumber??parseFloat(this.value)}set valueAsNumber(e){const t=document.createElement("input");t.type="number",t.valueAsNumber=e,this.value=t.value}get focusElement(){return this.inputRef.value}get focusDisabled(){return this.disabled}get isFocusedStyle(){return this.focused||this.focusedStyle}get isTextarea(){return this.rows&&this.rows>1||this.autosize}onDisabledChange(){this.inputRef.value.disabled=this.disabled,this.invalid=!this.inputRef.value.checkValidity()}async onValueChange(){if(this.hasValue=!["",null].includes(this.value),this.hasUpdated){await this.updateComplete,this.setTextareaHeight();const e=this.formController.getForm();e&&Ce.get(e)?.has(this)?(this.invalid=!1,Ce.get(e).delete(this)):this.invalid=!this.inputRef.value.checkValidity()}}onRowsChange(){this.setTextareaHeight()}async onMaxRowsChange(){if(!this.autosize)return;this.hasUpdated||await this.updateComplete;const e=v(this.inputRef.value);e.css("max-height",parseFloat(e.css("line-height"))*(this.maxRows??1)+parseFloat(e.css("padding-top"))+parseFloat(e.css("padding-bottom")))}async onMinRowsChange(){if(!this.autosize)return;this.hasUpdated||await this.updateComplete;const e=v(this.inputRef.value);e.css("min-height",parseFloat(e.css("line-height"))*(this.minRows??1)+parseFloat(e.css("padding-top"))+parseFloat(e.css("padding-bottom")))}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this.setTextareaHeight(),this.observeResize=Ft(this.inputRef.value,()=>this.setTextareaHeight())})}disconnectedCallback(){super.disconnectedCallback(),this.observeResize?.unobserve(),si(this)}select(){this.inputRef.value.select()}setSelectionRange(e,t,i="none"){this.inputRef.value.setSelectionRange(e,t,i)}setRangeText(e,t,i,n="preserve"){this.inputRef.value.setRangeText(e,t,i,n),this.value!==this.inputRef.value.value&&(this.value=this.inputRef.value.value,this.setTextareaHeight(),this.emit("input"),this.emit("change"))}checkValidity(){const e=this.inputRef.value.checkValidity();return e||this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),e}reportValidity(){return this.invalid=!this.inputRef.value.reportValidity(),this.invalid&&(this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),this.focus()),!this.invalid}setCustomValidity(e){this.setCustomValidityInternal(e),si(this)}render(){const e=!!this.icon||this.hasSlotController.test("icon"),t=!!this.endIcon||this.hasSlotController.test("end-icon"),i=this.invalid||this.invalidStyle,n=this.type==="password"&&this.togglePassword&&!this.disabled,o=this.clearable&&!this.disabled&&(!this.readonly||this.readonlyButClearable)&&(typeof this.value=="number"||this.value.length>0),s=!!this.prefix||this.hasSlotController.test("prefix"),l=!!this.suffix||this.hasSlotController.test("suffix"),c=!!this.helper||this.hasSlotController.test("helper"),u=i&&!!(this.error||this.inputRef.value.validationMessage),h=this.counter&&!!this.maxlength,p=this.hasSlotController.test("input"),g={invalid:this.invalid,"invalid-style":this.invalidStyle},w=ke({container:!0,"has-value":this.hasValue,"has-icon":e,"has-right-icon":t||i,"has-action":o||n,"has-prefix":s,"has-suffix":l,"is-firefox":navigator.userAgent.includes("Firefox"),...g});return m`<div part="container" class=${w}>
        ${se(this.variant==="outlined",()=>m`<fieldset class="outline" aria-hidden="true">
              ${se(this.label,()=>m`<legend>${this.label}</legend>`)}
            </fieldset>`)}
        ${this.renderPrefix()}
        <div class="input-container">
          ${this.renderLabel()}
          ${this.isTextarea?this.renderTextArea(p):this.renderInput(p)}
          ${se(p,()=>m`<slot name="input" class="input"></slot>`)}
        </div>
        ${this.renderSuffix()}${this.renderClearButton(o)}
        ${this.renderTogglePasswordButton(n)}
        ${this.renderRightIcon(i)}
      </div>
      ${se(u||c||h,()=>m`<div
            part="supporting"
            class=${ke({supporting:!0,...g})}
          >
            ${this.renderHelper(u,c)}
            ${this.renderCounter(h)}
          </div>`)}`}setCustomValidityInternal(e){this.inputRef.value.setCustomValidity(e),this.invalid=!this.inputRef.value.checkValidity(),this.requestUpdate()}onChange(){this.value=this.inputRef.value.value,this.isTextarea&&this.setTextareaHeight(),this.emit("change")}onClear(e){this.value="",this.emit("clear"),this.emit("input"),this.emit("change"),this.focus(),e.stopPropagation()}onInput(e){e.stopPropagation(),this.value=this.inputRef.value.value,this.isTextarea&&this.setTextareaHeight(),this.emit("input")}onInvalid(e){e.preventDefault()}onKeyDown(e){const t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!t&&setTimeout(()=>{e.defaultPrevented||this.formController.submit()})}onTextAreaKeyUp(){if(this.pattern){const e=new RegExp(this.pattern);this.value&&!this.value.match(e)?(this.setCustomValidityInternal(this.getPatternErrorMsg()),Ri(this,()=>{this.setCustomValidityInternal(this.getPatternErrorMsg())})):(this.setCustomValidityInternal(""),si(this))}}onTogglePassword(){this.isPasswordVisible=!this.isPasswordVisible}getPatternErrorMsg(){return Mt("Please match the requested format.",{id:"components.textField.patternError"})}setTextareaHeight(){this.autosize?(this.inputRef.value.style.height="auto",this.inputRef.value.style.height=`${this.inputRef.value.scrollHeight}px`):this.inputRef.value.style.height=void 0}renderLabel(){return this.label?m`<label part="label" class="label">${this.label}</label>`:te}renderPrefix(){return m`<slot name="icon" part="icon" class="icon">
        ${this.icon?m`<mdui-icon name=${this.icon} class="i"></mdui-icon>`:te}
      </slot>
      <slot name="prefix" part="prefix" class="prefix">${this.prefix}</slot>`}renderSuffix(){return m`<slot name="suffix" part="suffix" class="suffix">
      ${this.suffix}
    </slot>`}renderRightIcon(e){return e?m`<slot name="error-icon" part="error-icon" class="right-icon">
          ${this.errorIcon?m`<mdui-icon name=${this.errorIcon} class="i"></mdui-icon>`:m`<mdui-icon-error class="i"></mdui-icon-error>`}
        </slot>`:m`<slot name="end-icon" part="end-icon" class="end-icon right-icon">
          ${this.endIcon?m`<mdui-icon name=${this.endIcon} class="i"></mdui-icon>`:te}
        </slot>`}renderClearButton(e){return se(e,()=>m`<slot
          name="clear-button"
          part="clear-button"
          class="action"
          @click=${this.onClear}
        >
          <mdui-button-icon tabindex="-1">
            <slot name="clear-icon" part="clear-icon">
              ${this.clearIcon?m`<mdui-icon name=${this.clearIcon} class="i"></mdui-icon>`:m`<mdui-icon-cancel--outlined
                    class="i"
                  ></mdui-icon-cancel--outlined>`}
            </slot>
          </mdui-button-icon>
        </slot>`)}renderTogglePasswordButton(e){return se(e,()=>m`<slot
          name="toggle-password-button"
          part="toggle-password-button"
          class="action"
          @click=${this.onTogglePassword}
        >
          <mdui-button-icon tabindex="-1">
            ${this.isPasswordVisible?m`<slot name="show-password-icon" part="show-password-icon">
                  ${this.showPasswordIcon?m`<mdui-icon
                        name=${this.showPasswordIcon}
                        class="i"
                      ></mdui-icon>`:m`<mdui-icon-visibility-off
                        class="i"
                      ></mdui-icon-visibility-off>`}
                </slot>`:m`<slot name="hide-password-icon" part="hide-password-icon">
                  ${this.hidePasswordIcon?m`<mdui-icon
                        name=${this.hidePasswordIcon}
                        class="i"
                      ></mdui-icon>`:m`<mdui-icon-visibility
                        class="i"
                      ></mdui-icon-visibility>`}
                </slot>`}
          </mdui-button-icon>
        </slot>`)}renderInput(e){return m`<input
      ${H(this.inputRef)}
      part="input"
      class="input ${ke({"hide-input":e})}"
      type=${this.type==="password"&&this.isPasswordVisible?"text":this.type}
      name=${q(this.name)}
      .value=${Ti(this.value)}
      placeholder=${q(!this.label||this.isFocusedStyle||this.hasValue?this.placeholder:void 0)}
      ?readonly=${this.readonly}
      ?disabled=${this.disabled}
      ?required=${this.required}
      minlength=${q(this.minlength)}
      maxlength=${q(this.maxlength)}
      min=${q(this.min)}
      max=${q(this.max)}
      step=${q(this.step)}
      autocapitalize=${q(this.type==="password"?"off":this.autocapitalize)}
      autocomplete=${q(this.autocomplete)}
      autocorrect=${q(this.type==="password"?"off":this.autocorrect)}
      spellcheck=${q(this.spellcheck)}
      pattern=${q(this.pattern)}
      enterkeyhint=${q(this.enterkeyhint)}
      inputmode=${q(this.inputmode)}
      @change=${this.onChange}
      @input=${this.onInput}
      @invalid=${this.onInvalid}
      @keydown=${this.onKeyDown}
    />`}renderTextArea(e){return m`<textarea
      ${H(this.inputRef)}
      part="input"
      class="input ${ke({"hide-input":e})}"
      name=${q(this.name)}
      .value=${Ti(this.value)}
      placeholder=${q(!this.label||this.isFocusedStyle||this.hasValue?this.placeholder:void 0)}
      ?readonly=${this.readonly}
      ?disabled=${this.disabled}
      ?required=${this.required}
      minlength=${q(this.minlength)}
      maxlength=${q(this.maxlength)}
      rows=${this.rows??1}
      autocapitalize=${q(this.autocapitalize)}
      autocorrect=${q(this.autocorrect)}
      spellcheck=${q(this.spellcheck)}
      enterkeyhint=${q(this.enterkeyhint)}
      inputmode=${q(this.inputmode)}
      @change=${this.onChange}
      @input=${this.onInput}
      @invalid=${this.onInvalid}
      @keydown=${this.onKeyDown}
      @keyup=${this.onTextAreaKeyUp}
    ></textarea>`}renderHelper(e,t){return e?m`<div part="error" class="error">
          ${this.error||this.inputRef.value.validationMessage}
        </div>`:t?m`<slot name="helper" part="helper" class="helper">
            ${this.helper}
          </slot>`:m`<span></span>`}renderCounter(e){return e?m`<div part="counter" class="counter">
          ${this.value.length}/${this.maxlength}
        </div>`:te}};O.styles=[j,Cc];a([d({reflect:!0})],O.prototype,"variant",void 0);a([d({reflect:!0})],O.prototype,"type",void 0);a([d({reflect:!0})],O.prototype,"name",void 0);a([d()],O.prototype,"value",void 0);a([Jt()],O.prototype,"defaultValue",void 0);a([d({reflect:!0})],O.prototype,"label",void 0);a([d({reflect:!0})],O.prototype,"placeholder",void 0);a([d({reflect:!0})],O.prototype,"helper",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"helper-on-focus"})],O.prototype,"helperOnFocus",void 0);a([d({type:Boolean,reflect:!0,converter:$})],O.prototype,"clearable",void 0);a([d({reflect:!0,attribute:"clear-icon"})],O.prototype,"clearIcon",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"end-aligned"})],O.prototype,"endAligned",void 0);a([d({reflect:!0})],O.prototype,"prefix",void 0);a([d({reflect:!0})],O.prototype,"suffix",void 0);a([d({reflect:!0})],O.prototype,"icon",void 0);a([d({reflect:!0,attribute:"end-icon"})],O.prototype,"endIcon",void 0);a([d({reflect:!0,attribute:"error-icon"})],O.prototype,"errorIcon",void 0);a([d({reflect:!0})],O.prototype,"form",void 0);a([d({type:Boolean,reflect:!0,converter:$})],O.prototype,"readonly",void 0);a([d({type:Boolean,reflect:!0,converter:$})],O.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],O.prototype,"required",void 0);a([d({type:Number,reflect:!0})],O.prototype,"rows",void 0);a([d({type:Boolean,reflect:!0,converter:$})],O.prototype,"autosize",void 0);a([d({type:Number,reflect:!0,attribute:"min-rows"})],O.prototype,"minRows",void 0);a([d({type:Number,reflect:!0,attribute:"max-rows"})],O.prototype,"maxRows",void 0);a([d({type:Number,reflect:!0})],O.prototype,"minlength",void 0);a([d({type:Number,reflect:!0})],O.prototype,"maxlength",void 0);a([d({type:Boolean,reflect:!0,converter:$})],O.prototype,"counter",void 0);a([d({type:Number,reflect:!0})],O.prototype,"min",void 0);a([d({type:Number,reflect:!0})],O.prototype,"max",void 0);a([d({type:Number,reflect:!0})],O.prototype,"step",void 0);a([d({reflect:!0})],O.prototype,"pattern",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"toggle-password"})],O.prototype,"togglePassword",void 0);a([d({reflect:!0,attribute:"show-password-icon"})],O.prototype,"showPasswordIcon",void 0);a([d({reflect:!0,attribute:"hide-password-icon"})],O.prototype,"hidePasswordIcon",void 0);a([d({reflect:!0})],O.prototype,"autocapitalize",void 0);a([d({reflect:!0})],O.prototype,"autocorrect",void 0);a([d({reflect:!0})],O.prototype,"autocomplete",void 0);a([d({reflect:!0})],O.prototype,"enterkeyhint",void 0);a([d({type:Boolean,reflect:!0,converter:$})],O.prototype,"spellcheck",void 0);a([d({reflect:!0})],O.prototype,"inputmode",void 0);a([Y()],O.prototype,"invalid",void 0);a([Y()],O.prototype,"invalidStyle",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"focused-style"})],O.prototype,"focusedStyle",void 0);a([Y()],O.prototype,"isPasswordVisible",void 0);a([Y()],O.prototype,"hasValue",void 0);a([Y()],O.prototype,"error",void 0);a([L("disabled",!0)],O.prototype,"onDisabledChange",null);a([L("value")],O.prototype,"onValueChange",null);a([L("rows",!0)],O.prototype,"onRowsChange",null);a([L("maxRows")],O.prototype,"onMaxRowsChange",null);a([L("minRows")],O.prototype,"onMinRowsChange",null);O=a([M("mdui-text-field")],O);const Uo=(r,e)=>{const[t,i,n]=[1,3,5].map(c=>parseInt(r.slice(c,c+2),16)/255),o=Math.max(t,i,n),s=o-Math.min(t,i,n);let l=e.hue;return s&&(l=((o===t?(i-n)/s:o===i?(n-t)/s+2:(t-i)/s+4)*60+360)%360),{hue:l,saturation:o?s/o:e.saturation,brightness:o}},xc=({hue:r,saturation:e,brightness:t})=>{const i=n=>{const o=(n+r/60)%6,s=Math.max(0,Math.min(o,4-o,1));return Math.round(255*t*(1-e*s)).toString(16).padStart(2,"0")};return"#"+i(5)+i(3)+i(1)},$c=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-large);
    --panel-width: 17.5rem;
    --plane-height: 9.375rem;
    display: inline-block;
    vertical-align: middle;
  }
  :host([hidden]) {
    display: none;
  }
  .dot {
    display: block;
    width: 1.125rem;
    height: 1.125rem;
    border-radius: 50%;
    border: 0.0625rem solid rgb(var(--mdui-color-outline-variant));
  }
  .panel {
    width: min(var(--panel-width), calc(100vw - 56rem / 16));
    max-height: calc(100dvh - 24rem / 16);
    padding: 1rem;
    overflow: auto;
    border-radius: var(--shape-corner);
    background-color: rgb(var(--mdui-color-surface-container));
    color: rgb(var(--mdui-color-on-surface));
    box-shadow: var(--mdui-elevation-level3);
  }
  .plane {
    position: relative;
    height: var(--plane-height);
    background-image:
      linear-gradient(to top, black, transparent),
      linear-gradient(to right, white, transparent);
    cursor: crosshair;
    touch-action: none;
    border-radius: var(--mdui-shape-corner-small);
  }
  .plane:focus-visible {
    outline: 0.125rem solid rgb(var(--mdui-color-primary));
    outline-offset: 0.25rem;
  }
  .cursor {
    position: absolute;
    width: 1.125rem;
    height: 1.125rem;
    transform: translate(-50%, -50%);
    border: solid white;
    border-width: 0.125rem;
    border-radius: 50%;
    box-shadow: 0 0 0 0.0625rem rgba(var(--mdui-color-shadow), 40%);
    pointer-events: none;
  }
  mdui-slider {
    display: block;
    margin: 0.5rem 0rem;
  }
  mdui-slider::part(track-inactive) {
    background: linear-gradient(
      to right,
      red,
      yellow,
      lime,
      cyan,
      blue,
      magenta,
      red
    );
  }
  mdui-slider::part(track-active) {
    background: transparent;
  }
`,Ko=/^#?[\da-f]{6}$/i,yi=r=>Math.min(1,Math.max(0,r));let Pt=class extends Z{constructor(){super(...arguments),this.label="",this.disabled=!1,this.open=!1,this.hsv={hue:0,saturation:0,brightness:0},this.copied=!1,this.initialValue="#000000"}get value(){return xc(this.hsv)}set value(e){typeof e=="string"&&Ko.test(e)&&(this.hsv=Uo("#"+e.slice(-6),this.hsv))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.copyTimer),this.copied=!1}willUpdate(e){this.disabled&&(this.open=!1),(!this.open||e.has("value"))&&(this.copied=!1),e.has("open")&&this.open&&(this.initialValue=this.value)}render(){const{hue:e,saturation:t,brightness:i}=this.hsv,n=this.copied?Mt("Copied",{id:"components.colorPicker.copied"}):Mt("Copy HEX color",{id:"components.colorPicker.copy"});return m`<mdui-dropdown
      .open=${this.open}
      .disabled=${this.disabled}
      @open=${()=>{this.open=!0}}
      @close=${this.onClose}
      @focusout=${o=>{o.relatedTarget&&!o.currentTarget.contains(o.relatedTarget)&&(this.open=!1)}}
    >
      <mdui-button
        part="trigger"
        slot="trigger"
        variant="outlined"
        ?disabled=${this.disabled}
        aria-haspopup="dialog"
        aria-expanded=${String(this.open)}
      >
        <span
          slot="icon"
          class="dot"
          style=${It({backgroundColor:this.value})}
        ></span>
        ${this.label?this.label+" ":""}${this.value}
      </mdui-button>
      <div
        part="panel"
        class="panel"
        role="dialog"
        aria-label=${this.label||"HSV"}
        tabindex="-1"
        @input=${o=>o.stopPropagation()}
        @change=${o=>o.stopPropagation()}
        @keydown=${o=>{o.key==="Tab"&&o.stopPropagation(),o.key==="Enter"&&!o.isComposing&&(o.preventDefault(),this.open=!1)}}
      >
        <div
          part="plane"
          class="plane"
          role="slider"
          tabindex="0"
          aria-label="S ↔ · V ↕"
          aria-valuenow=${Math.round(t*100)}
          aria-valuetext=${`S ${Math.round(t*100)}%, V ${Math.round(i*100)}%`}
          style=${It({backgroundColor:`hsl(${e} 100% 50%)`})}
          @pointerdown=${this.onPointer}
          @pointermove=${this.onPointer}
          @keydown=${this.onArrow}
        >
          <span
            class="cursor"
            style=${It({left:t*100+"%",top:(1-i)*100+"%",backgroundColor:this.value})}
          ></span>
        </div>
        <mdui-slider
          part="hue"
          aria-label="H (°)"
          max="360"
          nolabel
          .value=${Math.round(e)}
          @input=${o=>this.updateColor({hue:o.currentTarget.value})}
        ></mdui-slider>
        <mdui-text-field
          part="hex"
          variant="outlined"
          label="HEX"
          maxlength="7"
          .value=${this.value}
          @input=${this.onHex}
          @change=${this.onHex}
        >
          <mdui-button-icon
            slot="end-icon"
            part="copy-button"
            aria-label=${n}
            title=${n}
            @keydown=${o=>{o.key==="Enter"&&o.stopPropagation()}}
            @click=${this.onCopy}
          >
            ${this.copied?m`<mdui-icon-check></mdui-icon-check>`:m`<mdui-icon-content-copy></mdui-icon-content-copy>`}
          </mdui-button-icon>
        </mdui-text-field>
      </div>
    </mdui-dropdown>`}updateColor(e){const t=this.value;this.hsv={...this.hsv,...e},this.value!==t&&(this.requestUpdate("value",t),this.emit("input"))}onPointer(e){const t=e.currentTarget;if(!e.isPrimary||(e.type==="pointerdown"&&e.button===0&&(t.setPointerCapture(e.pointerId),t.focus({preventScroll:!0})),!t.hasPointerCapture(e.pointerId)))return;const i=t.getBoundingClientRect();this.updateColor({saturation:yi((e.clientX-i.left)/i.width),brightness:yi(1-(e.clientY-i.top)/i.height)})}onArrow(e){const t=e.shiftKey?.1:.01,{saturation:i,brightness:n}=this.hsv;switch(e.key){case"ArrowLeft":this.updateColor({saturation:yi(i-t)});break;case"ArrowRight":this.updateColor({saturation:yi(i+t)});break;case"ArrowUp":this.updateColor({brightness:yi(n+t)});break;case"ArrowDown":this.updateColor({brightness:yi(n-t)});break;default:return}e.preventDefault()}onHex(e){const t=e.currentTarget;Ko.test(t.value)&&this.updateColor(Uo("#"+t.value.slice(-6),this.hsv)),e.type==="change"&&(t.value=this.value)}async onCopy(){const e=this.value;try{await navigator.clipboard.writeText(e)}catch{this.open&&this.isConnected&&this.shadowRoot?.querySelector("mdui-text-field")?.select();return}!this.open||!this.isConnected||e!==this.value||(this.copied=!0,window.clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copied=!1},1500))}onClose(){this.open=!1,this.shadowRoot?.activeElement?.closest(".panel")&&this.shadowRoot?.querySelector("mdui-button")?.focus();const t=this.shadowRoot?.querySelector("mdui-text-field");t&&(t.value=this.value),this.initialValue!==this.value&&this.emit("change")}};Pt.styles=[j,$c];a([d()],Pt.prototype,"label",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Pt.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Pt.prototype,"open",void 0);a([Y()],Pt.prototype,"hsv",void 0);a([Y()],Pt.prototype,"copied",void 0);a([d({reflect:!0})],Pt.prototype,"value",null);Pt=a([Jl(),M("mdui-color-picker")],Pt);const Pc=N`
  :host {
    display: block;
  }
`;let mt=class extends Z{constructor(){super(...arguments),this.accordion=!1,this.disabled=!1,this.activeKeys=[],this.isInitial=!0,this.definedController=new Re(this,{relatedElements:["mdui-collapse-item"]})}async onActiveKeysChange(){await this.definedController.whenDefined();const e=this.accordion?this.items.find(t=>this.activeKeys.includes(t.key))?.value:this.items.filter(t=>this.activeKeys.includes(t.key)).map(t=>t.value);this.setValue(e),this.isInitial||this.emit("change")}async onValueChange(){if(this.isInitial=!this.hasUpdated,await this.definedController.whenDefined(),this.accordion){const e=this.value;if(!e)this.setActiveKeys([]);else{const t=this.items.find(i=>i.value===e);this.setActiveKeys(t?[t.key]:[])}}else{const e=this.value;if(!e.length)this.setActiveKeys([]);else{const t=this.items.filter(i=>e.includes(i.value)).map(i=>i.key);this.setActiveKeys(t)}}this.updateItems()}render(){return m`<slot
      @slotchange=${this.onSlotChange}
      @click=${this.onClick}
    ></slot>`}setActiveKeys(e){di(this.activeKeys,e)||(this.activeKeys=e)}setValue(e){this.accordion||he(this.value)||he(e)?this.value=e:di(this.value,e)||(this.value=e)}onClick(e){if(this.disabled||e.button)return;const i=e.target.closest("mdui-collapse-item");if(!i||i.disabled)return;const n=e.composedPath();if(!(i.trigger&&!n.find(o=>Dt(o)&&v(o).is(i.trigger)))&&n.find(o=>Dt(o)&&o.part.contains("header"))){if(this.accordion)this.activeKeys.includes(i.key)?this.setActiveKeys([]):this.setActiveKeys([i.key]);else{const o=[...this.activeKeys];o.includes(i.key)?o.splice(o.indexOf(i.key),1):o.push(i.key),this.setActiveKeys(o)}this.isInitial=!1,this.updateItems()}}async onSlotChange(){await this.definedController.whenDefined(),this.updateItems()}updateItems(){this.items.forEach(e=>{e.active=this.activeKeys.includes(e.key),e.isInitial=this.isInitial})}};mt.styles=[j,Pc];a([d({type:Boolean,reflect:!0,converter:$})],mt.prototype,"accordion",void 0);a([d()],mt.prototype,"value",void 0);a([d({type:Boolean,reflect:!0,converter:$})],mt.prototype,"disabled",void 0);a([Y()],mt.prototype,"activeKeys",void 0);a([Ge({selector:"mdui-collapse-item",flatten:!0})],mt.prototype,"items",void 0);a([L("activeKeys",!0)],mt.prototype,"onActiveKeysChange",null);a([L("value")],mt.prototype,"onValueChange",null);mt=a([M("mdui-collapse")],mt);const Sc=N`
  :host {
    display: flex;
    flex-direction: column;
  }
  .header {
    display: block;
  }
  .body {
    display: block;
    overflow: hidden;
    transition: height var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-emphasized);
  }
  .body.opened {
    overflow: visible;
  }
  .body.active {
    transition-duration: var(--mdui-motion-duration-medium4);
  }
`;let ft=class extends Z{constructor(){super(...arguments),this.disabled=!1,this.active=!1,this.state="closed",this.isInitial=!0,this.key=Gt(),this.bodyRef=W()}onActiveChange(){this.isInitial?(this.state=this.active?"opened":"closed",this.hasUpdated&&this.updateBodyHeight()):(this.state=this.active?"open":"close",this.emit(this.state),this.updateBodyHeight())}firstUpdated(e){super.firstUpdated(e),this.updateBodyHeight()}render(){return m`<slot name="header" part="header" class="header">
        ${this.header}
      </slot>
      <slot
        part="body"
        class="body ${ke({opened:this.state==="opened",active:this.active})}"
        ${H(this.bodyRef)}
        @transitionend=${this.onTransitionEnd}
      ></slot>`}onTransitionEnd(e){e.target===this.bodyRef.value&&(this.state=this.active?"opened":"closed",this.emit(this.state),this.updateBodyHeight())}updateBodyHeight(){const e=this.bodyRef.value.scrollHeight;this.state==="close"&&(v(this.bodyRef.value).height(e),this.bodyRef.value.clientLeft),v(this.bodyRef.value).height(this.state==="opened"?"auto":this.state==="open"?e:0)}};ft.styles=[j,Sc];a([d({reflect:!0})],ft.prototype,"value",void 0);a([d({reflect:!0})],ft.prototype,"header",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ft.prototype,"disabled",void 0);a([d()],ft.prototype,"trigger",void 0);a([Y()],ft.prototype,"active",void 0);a([Y()],ft.prototype,"state",void 0);a([L("active")],ft.prototype,"onActiveChange",null);ft=a([M("mdui-collapse-item")],ft);function qo(r){const e=Et(),t=r.localName;return r.getAttribute("tabindex")==="-1"||r.hasAttribute("disabled")||r.hasAttribute("aria-disabled")&&r.getAttribute("aria-disabled")!=="false"||t==="input"&&r.getAttribute("type")==="radio"&&!r.hasAttribute("checked")||r.offsetParent===null||e.getComputedStyle(r).visibility==="hidden"?!1:(t==="audio"||t==="video")&&r.hasAttribute("controls")||r.hasAttribute("tabindex")||r.hasAttribute("contenteditable")&&r.getAttribute("contenteditable")!=="false"?!0:["button","input","select","textarea","a","audio","video","summary"].includes(t)}function Ec(r){const e=[];function t(o){o instanceof HTMLElement&&(e.push(o),o.shadowRoot!==null&&o.shadowRoot.mode==="open"&&t(o.shadowRoot)),[...o.children].forEach(l=>t(l))}t(r);const i=e.find(o=>qo(o))??null,n=e.reverse().find(o=>qo(o))??null;return{start:i,end:n}}let Vi=[];class Xs{constructor(e){this.tabDirection="forward",this.element=e,this.handleFocusIn=this.handleFocusIn.bind(this),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleKeyUp=this.handleKeyUp.bind(this)}activate(){Vi.push(this.element),document.addEventListener("focusin",this.handleFocusIn),document.addEventListener("keydown",this.handleKeyDown),document.addEventListener("keyup",this.handleKeyUp)}deactivate(){Vi=Vi.filter(e=>e!==this.element),document.removeEventListener("focusin",this.handleFocusIn),document.removeEventListener("keydown",this.handleKeyDown),document.removeEventListener("keyup",this.handleKeyUp)}isActive(){return Vi[Vi.length-1]===this.element}checkFocus(){if(this.isActive()&&!this.element.matches(":focus-within")){const{start:e,end:t}=Ec(this.element),i=this.tabDirection==="forward"?e:t;typeof i?.focus=="function"&&i.focus({preventScroll:!0})}}handleFocusIn(){this.checkFocus()}handleKeyDown(e){e.key==="Tab"&&e.shiftKey&&(this.tabDirection="backward"),requestAnimationFrame(()=>this.checkFocus())}handleKeyUp(){this.tabDirection="forward"}}let pn;const Ac=r=>{if(he(document))return 0;if(pn===void 0){const e=v("<div>").css({width:"100%",height:"200px"}),t=v("<div>").css({position:"absolute",top:"0",left:"0",pointerEvents:"none",visibility:"hidden",width:"200px",height:"150px",overflow:"hidden"}).append(e).appendTo(document.body),i=e[0].offsetWidth;t.css("overflow","scroll");let n=e[0].offsetWidth;i===n&&(n=t[0].clientWidth),t.remove(),pn=i-n}return pn},Tc=r=>r.scrollHeight>r.clientHeight,Wi=new WeakMap,Js="mdui-lock-screen",Bn=(r,e)=>{const t=Le();e??=t.documentElement,Wi.has(e)||Wi.set(e,new Set),Wi.get(e).add(r);const n=v(e);Tc(e)&&n.css("width",`calc(100% - ${Ac()}px)`),n.addClass(Js)},Yi=(r,e)=>{const t=Le();e??=t.documentElement;const i=Wi.get(e);i&&(i.delete(r),i.size===0&&(Wi.delete(e),v(e).removeClass(Js).width("")))},Rc=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-extra-large);
    --z-index: 2300;
    position: fixed;
    z-index: var(--z-index);
    display: none;
    align-items: center;
    justify-content: center;
    inset: 0;
    padding: 3rem;
  }
  ::slotted(mdui-top-app-bar[slot='header']) {
    position: absolute;
    border-top-left-radius: var(--mdui-shape-corner-extra-large);
    border-top-right-radius: var(--mdui-shape-corner-extra-large);
    background-color: rgb(var(--mdui-color-surface-container-high));
  }
  :host([fullscreen]:not([fullscreen='false' i])) {
    --shape-corner: var(--mdui-shape-corner-none);
    padding: 0;
  }
  :host([fullscreen]:not([fullscreen='false' i]))
    ::slotted(mdui-top-app-bar[slot='header']) {
    border-top-left-radius: var(--mdui-shape-corner-none);
    border-top-right-radius: var(--mdui-shape-corner-none);
  }
  .overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(var(--mdui-color-scrim), 0.4);
  }
  .panel {
    --mdui-color-background: var(--mdui-color-surface-container-high);
    position: relative;
    display: flex;
    flex-direction: column;
    max-height: 100%;
    border-radius: var(--shape-corner);
    outline: none;
    transform-origin: top;
    min-width: 17.5rem;
    max-width: 35rem;
    padding: 1.5rem;
    background-color: rgb(var(--mdui-color-surface-container-high));
    box-shadow: var(--mdui-elevation-level3);
  }
  :host([fullscreen]:not([fullscreen='false' i])) .panel {
    width: 100%;
    max-width: 100%;
    height: 100%;
    max-height: 100%;
    box-shadow: var(--mdui-elevation-level0);
  }
  .header {
    display: flex;
    flex-direction: column;
  }
  .has-icon .header {
    align-items: center;
  }
  .icon {
    display: flex;
    color: rgb(var(--mdui-color-secondary));
    font-size: 1.5rem;
  }
  .icon mdui-icon,
  ::slotted([slot='icon']) {
    font-size: inherit;
  }
  .headline {
    display: flex;
    color: rgb(var(--mdui-color-on-surface));
    font-size: var(--mdui-typescale-headline-small-size);
    font-weight: var(--mdui-typescale-headline-small-weight);
    letter-spacing: var(--mdui-typescale-headline-small-tracking);
    line-height: var(--mdui-typescale-headline-small-line-height);
  }
  .icon + .headline {
    padding-top: 1rem;
  }
  .body {
    overflow: auto;
  }
  .header + .body {
    margin-top: 1rem;
  }
  .description {
    display: flex;
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: var(--mdui-typescale-body-medium-size);
    font-weight: var(--mdui-typescale-body-medium-weight);
    letter-spacing: var(--mdui-typescale-body-medium-tracking);
    line-height: var(--mdui-typescale-body-medium-line-height);
  }
  :host([fullscreen]:not([fullscreen='false' i])) .description {
    color: rgb(var(--mdui-color-on-surface));
  }
  .has-description.has-default .description {
    margin-bottom: 1rem;
  }
  .action {
    display: flex;
    justify-content: flex-end;
    padding-top: 1.5rem;
  }
  .action::slotted(:not(:first-child)) {
    margin-left: 0.5rem;
  }
  :host([stacked-actions]:not([stacked-actions='false' i])) .action {
    flex-direction: column;
    align-items: end;
  }
  :host([stacked-actions]:not([stacked-actions='false' i]))
    .action::slotted(:not(:first-child)) {
    margin-left: 0rem;
    margin-top: 0.5rem;
  }
`;let Ke=class extends Z{constructor(){super(...arguments),this.open=!1,this.fullscreen=!1,this.closeOnEsc=!1,this.closeOnOverlayClick=!1,this.stackedActions=!1,this.overlayRef=W(),this.panelRef=W(),this.bodyRef=W(),this.hasSlotController=new $e(this,"header","icon","headline","description","action","[default]"),this.definedController=new Re(this,{relatedElements:["mdui-top-app-bar"]})}async onOpenChange(){const e=this.hasUpdated;if(!this.open&&!e)return;await this.definedController.whenDefined(),e||await this.updateComplete;const t=Array.from(this.panelRef.value.querySelectorAll(".header, .body, .actions")),i=He(this,"linear"),n=He(this,"emphasized-decelerate"),o=He(this,"emphasized-accelerate"),s=()=>Promise.all([et(this.overlayRef.value),et(this.panelRef.value),...t.map(l=>et(l))]);if(this.open){if(e&&!this.emit("open",{cancelable:!0}))return;this.style.display="flex";const l=this.topAppBarElements??[];if(l.length){const u=l[0];u.scrollTarget||(u.scrollTarget=this.bodyRef.value),this.bodyRef.value.style.marginTop="0"}this.originalTrigger=document.activeElement,this.modalHelper.activate(),Bn(this),await s(),requestAnimationFrame(()=>{const u=this.querySelector("[autofocus]");u?u.focus({preventScroll:!0}):this.panelRef.value.focus({preventScroll:!0})});const c=lt(this,"medium4");await Promise.all([oe(this.overlayRef.value,[{opacity:0},{opacity:1,offset:.3},{opacity:1}],{duration:e?c:0,easing:i}),oe(this.panelRef.value,[{transform:"translateY(-1.875rem) scaleY(0)"},{transform:"translateY(0) scaleY(1)"}],{duration:e?c:0,easing:n}),oe(this.panelRef.value,[{opacity:0},{opacity:1,offset:.1},{opacity:1}],{duration:e?c:0,easing:i}),...t.map(u=>oe(u,[{opacity:0},{opacity:0,offset:.2},{opacity:1,offset:.8},{opacity:1}],{duration:e?c:0,easing:i}))]),e&&this.emit("opened")}else{if(!this.emit("close",{cancelable:!0}))return;this.modalHelper.deactivate(),await s();const c=lt(this,"short4");await Promise.all([oe(this.overlayRef.value,[{opacity:1},{opacity:0}],{duration:c,easing:i}),oe(this.panelRef.value,[{transform:"translateY(0) scaleY(1)"},{transform:"translateY(-1.875rem) scaleY(0.6)"}],{duration:c,easing:o}),oe(this.panelRef.value,[{opacity:1},{opacity:1,offset:.75},{opacity:0}],{duration:c,easing:i}),...t.map(h=>oe(h,[{opacity:1},{opacity:0,offset:.75},{opacity:0}],{duration:c,easing:i}))]),this.style.display="none",Yi(this);const u=this.originalTrigger;typeof u?.focus=="function"&&setTimeout(()=>u.focus()),this.emit("closed")}}disconnectedCallback(){super.disconnectedCallback(),Yi(this),si(this)}firstUpdated(e){super.firstUpdated(e),this.modalHelper=new Xs(this),this.addEventListener("keydown",t=>{this.open&&this.closeOnEsc&&t.key==="Escape"&&(t.stopPropagation(),this.open=!1)})}render(){const e=this.hasSlotController.test("action"),t=this.hasSlotController.test("[default]"),i=!!this.icon||this.hasSlotController.test("icon"),n=!!this.headline||this.hasSlotController.test("headline"),o=!!this.description||this.hasSlotController.test("description"),s=i||n||this.hasSlotController.test("header"),l=o||t;return m`<div
        ${H(this.overlayRef)}
        part="overlay"
        class="overlay"
        @click=${this.onOverlayClick}
        tabindex="-1"
      ></div>
      <div
        ${H(this.panelRef)}
        part="panel"
        class="panel ${ke({"has-icon":i,"has-description":o,"has-default":t})}"
        tabindex="0"
      >
        ${se(s,()=>m`<slot name="header" part="header" class="header">
              ${se(i,()=>this.renderIcon())}
              ${se(n,()=>this.renderHeadline())}
            </slot>`)}
        ${se(l,()=>m`<div ${H(this.bodyRef)} part="body" class="body">
              ${se(o,()=>this.renderDescription())}
              <slot></slot>
            </div>`)}
        ${se(e,()=>m`<slot name="action" part="action" class="action"></slot>`)}
      </div>`}onOverlayClick(){this.emit("overlay-click"),this.closeOnOverlayClick&&(this.open=!1)}renderIcon(){return m`<slot name="icon" part="icon" class="icon">
      ${this.icon?m`<mdui-icon name=${this.icon}></mdui-icon>`:te}
    </slot>`}renderHeadline(){return m`<slot name="headline" part="headline" class="headline">
      ${this.headline}
    </slot>`}renderDescription(){return m`<slot name="description" part="description" class="description">
      ${this.description}
    </slot>`}};Ke.styles=[j,Rc];a([d({reflect:!0})],Ke.prototype,"icon",void 0);a([d({reflect:!0})],Ke.prototype,"headline",void 0);a([d({reflect:!0})],Ke.prototype,"description",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ke.prototype,"open",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ke.prototype,"fullscreen",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"close-on-esc"})],Ke.prototype,"closeOnEsc",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"close-on-overlay-click"})],Ke.prototype,"closeOnOverlayClick",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"stacked-actions"})],Ke.prototype,"stackedActions",void 0);a([Ge({slot:"header",selector:"mdui-top-app-bar",flatten:!0})],Ke.prototype,"topAppBarElements",void 0);a([L("open")],Ke.prototype,"onOpenChange",null);Ke=a([M("mdui-dialog")],Ke);const Ic=N`
  :host {
    display: block;
    height: 0.0625rem;
    background-color: rgb(var(--mdui-color-surface-variant));
  }
  :host([inset]:not([inset='false' i])) {
    margin-left: 1rem;
  }
  :host([middle]:not([middle='false' i])) {
    margin-left: 1rem;
    margin-right: 1rem;
  }
  :host([vertical]:not([vertical='false' i])) {
    height: 100%;
    width: 0.0625rem;
  }
`;let mi=class extends Z{constructor(){super(...arguments),this.vertical=!1,this.inset=!1,this.middle=!1}render(){return m``}};mi.styles=[j,Ic];a([d({type:Boolean,reflect:!0,converter:$})],mi.prototype,"vertical",void 0);a([d({type:Boolean,reflect:!0,converter:$})],mi.prototype,"inset",void 0);a([d({type:Boolean,reflect:!0,converter:$})],mi.prototype,"middle",void 0);mi=a([M("mdui-divider")],mi);const Dc=N`
  :host {
    --shape-corner-small: var(--mdui-shape-corner-small);
    --shape-corner-normal: var(--mdui-shape-corner-large);
    --shape-corner-large: var(--mdui-shape-corner-extra-large);
    --shape-corner-medium: 1.25rem;
    --mdui-comp-button-size: 3.5rem;
    --icon-size: 1.5rem;
    --mdui-comp-button-padding: 1rem;
    --mdui-comp-button-gap: 0.5rem;
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
    line-height: var(--mdui-typescale-label-large-line-height);
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    overflow: hidden;
    height: var(--mdui-comp-button-size);
    min-width: var(--mdui-comp-button-size);
    text-align: center;
    border-radius: var(--shape-corner-normal);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition-property:
      box-shadow, bottom, transform, border-radius, min-width, height,
      background-color;
    transition-timing-function: var(--mdui-motion-easing-emphasized);
    transition-duration: var(--mdui-motion-duration-medium2);
    box-shadow: var(--mdui-elevation-level3);
  }
  :host([size='small']) {
    border-radius: var(--shape-corner-small);
    --mdui-comp-button-size: 2.5rem;
    --icon-size: 1.5rem;
    --mdui-comp-button-padding: 0.5rem;
    --mdui-comp-button-gap: 0.25rem;
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
    line-height: var(--mdui-typescale-label-large-line-height);
  }
  :host([size='medium']) {
    border-radius: var(--shape-corner-medium);
    --mdui-comp-button-size: 5rem;
    --icon-size: 1.75rem;
    --mdui-comp-button-padding: 1.625rem;
    --mdui-comp-button-gap: 0.75rem;
    font-size: var(--mdui-typescale-title-large-size);
    font-weight: var(--mdui-typescale-title-large-weight);
    letter-spacing: var(--mdui-typescale-title-large-tracking);
    line-height: var(--mdui-typescale-title-large-line-height);
  }
  :host([size='large']) {
    border-radius: var(--shape-corner-large);
    --mdui-comp-button-size: 6rem;
    --icon-size: 2.25rem;
    --mdui-comp-button-padding: 1.75rem;
    --mdui-comp-button-gap: 1rem;
    font-size: var(--mdui-typescale-headline-small-size);
    font-weight: var(--mdui-typescale-headline-small-weight);
    letter-spacing: var(--mdui-typescale-headline-small-tracking);
    line-height: var(--mdui-typescale-headline-small-line-height);
  }
  :host([hover]) {
    box-shadow: var(--mdui-elevation-level4);
  }
  :host([lowered]:not([lowered='false' i])) {
    box-shadow: var(--mdui-elevation-level1);
  }
  :host([lowered]:not([lowered='false' i])[hover]) {
    box-shadow: var(--mdui-elevation-level2);
  }
  :host([variant='primary']) {
    color: rgb(var(--mdui-color-on-primary-container));
    background-color: rgb(var(--mdui-color-primary-container));
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-primary-container
    );
  }
  :host([variant='primary'][prominent]:not([prominent='false' i])) {
    color: rgb(var(--mdui-color-on-primary));
    background-color: rgb(var(--mdui-color-primary));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-primary);
  }
  :host([variant='secondary']) {
    color: rgb(var(--mdui-color-on-secondary-container));
    background-color: rgb(var(--mdui-color-secondary-container));
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-secondary-container
    );
  }
  :host([variant='secondary'][prominent]:not([prominent='false' i])) {
    color: rgb(var(--mdui-color-on-secondary));
    background-color: rgb(var(--mdui-color-secondary));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-secondary);
  }
  :host([variant='tertiary']) {
    color: rgb(var(--mdui-color-on-tertiary-container));
    background-color: rgb(var(--mdui-color-tertiary-container));
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-tertiary-container
    );
  }
  :host([variant='tertiary'][prominent]:not([prominent='false' i])) {
    color: rgb(var(--mdui-color-on-tertiary));
    background-color: rgb(var(--mdui-color-tertiary));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-tertiary);
  }
  :host([variant='surface']) {
    color: rgb(var(--mdui-color-primary));
    background-color: rgb(var(--mdui-color-surface-container-high));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-primary);
  }
  :host([variant='surface'][lowered]:not([lowered='false' i])) {
    background-color: rgb(var(--mdui-color-surface-container-low));
  }
  :host([disabled]:not([disabled='false' i])),
  :host([loading]:not([loading='false' i])) {
    cursor: default;
    pointer-events: none;
  }
  :host([disabled]:not([disabled='false' i])) {
    color: rgba(var(--mdui-color-on-surface), 38%) !important;
    background-color: rgba(var(--mdui-color-on-surface), 12%) !important;
    box-shadow: var(--mdui-elevation-level0) !important;
  }
  .button {
    width: 100%;
    padding-inline: calc((var(--mdui-comp-button-size) - var(--icon-size)) / 2);
    gap: 0;
    transition-property: gap, padding;
    transition-timing-function: var(--mdui-motion-easing-emphasized);
    transition-duration: var(--mdui-motion-duration-medium2);
  }
  :host([icon-position='end']) .button {
    flex-direction: row-reverse;
  }
  .label {
    display: grid;
    grid-template-columns: 0fr;
    opacity: 0;
    transition-property: grid-template-columns, opacity;
    transition-timing-function: var(--mdui-motion-easing-emphasized);
    transition-duration: var(--mdui-motion-duration-medium2);
  }
  .label slot {
    display: block;
    overflow: hidden;
  }
  :host([extended]:not([extended='false' i])) .button {
    padding-inline: var(--mdui-comp-button-padding);
  }
  :host([extended]:not([extended='false' i])) .has-icon {
    gap: var(--mdui-comp-button-gap);
  }
  :host([extended]:not([extended='false' i])) .label {
    grid-template-columns: 1fr;
    opacity: 1;
  }
  .icon {
    display: inline-flex;
    font-size: var(--icon-size);
  }
  .icon mdui-icon,
  ::slotted([slot='icon']) {
    font-size: inherit;
  }
  mdui-circular-progress {
    width: var(--icon-size);
    height: var(--icon-size);
    stroke: currentcolor;
  }
  @media (prefers-reduced-motion: reduce) {
    :host,
    .button,
    .label {
      transition: none;
    }
  }
`;let gt=class extends ge{constructor(){super(...arguments),this.variant="primary",this.size="normal",this.extended=!1,this.prominent=!1,this.lowered=!1,this.iconPosition="start",this.rippleRef=W(),this.hasSlotController=new $e(this,"icon")}get rippleElement(){return this.rippleRef.value}render(){const e=$t({button:!0,"has-icon":this.loading||this.icon||this.hasSlotController.test("icon")});return m`<mdui-ripple
        ${H(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      ${this.isButton()?this.renderButton({className:e,part:"button",content:this.renderInner()}):this.disabled||this.loading?m`<span part="button" class="_a ${e}">
              ${this.renderInner()}
            </span>`:this.renderAnchor({className:e,part:"button",content:this.renderInner()})}`}renderLabel(){return m`<span class="label"><slot part="label"></slot></span>`}renderIcon(){return this.loading?this.renderLoading():m`<slot name="icon" part="icon" class="icon">
      ${this.icon?m`<mdui-icon name=${this.icon}></mdui-icon>`:te}
    </slot>`}renderInner(){return[this.renderIcon(),this.renderLabel()]}};gt.styles=[ge.styles,Dc];a([d({reflect:!0})],gt.prototype,"variant",void 0);a([d({reflect:!0})],gt.prototype,"size",void 0);a([d({reflect:!0})],gt.prototype,"icon",void 0);a([d({type:Boolean,reflect:!0,converter:$})],gt.prototype,"extended",void 0);a([d({type:Boolean,reflect:!0,converter:$})],gt.prototype,"prominent",void 0);a([d({type:Boolean,reflect:!0,converter:$})],gt.prototype,"lowered",void 0);a([d({attribute:"icon-position",reflect:!0})],gt.prototype,"iconPosition",void 0);gt=a([M("mdui-fab")],gt);let Fn=class extends we{render(){return Je('<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>')}};Fn.styles=Xe;Fn=a([M("mdui-icon-add")],Fn);const Lc=N`
  :host {
    --z-index: 2100;
    position: relative;
    display: inline-flex;
    align-items: flex-end;
    justify-content: flex-end;
    --gap: 0.25rem;
    width: 3.5rem;
    height: 3.5rem;
  }
  :host([size='medium']) {
    width: 5rem;
    height: 5rem;
  }
  :host([size='large']) {
    width: 6rem;
    height: 6rem;
  }
  mdui-icon-add,
  ::slotted([slot='icon']) {
    font-size: inherit;
  }
  [part='items'] {
    position: absolute;
    inset-inline-end: 0;
    display: flex;
    flex-direction: column-reverse;
    align-items: flex-end;
    gap: var(--gap);
    visibility: hidden;
    bottom: 4rem;
    transition: visibility var(--mdui-motion-duration-0)
      var(--mdui-motion-easing-linear) var(--mdui-motion-duration-short4);
  }
  :host([alignment='start']) {
    justify-content: flex-start;
  }
  :host([alignment='start']) [part='items'] {
    align-items: flex-start;
    inset-inline: 0 auto;
  }
  ::slotted(mdui-button) {
    --button-height: 3.5rem;
    --icon-size: 1.5rem;
    font-size: var(--mdui-typescale-title-medium-size);
    font-weight: var(--mdui-typescale-title-medium-weight);
    letter-spacing: var(--mdui-typescale-title-medium-tracking);
    line-height: var(--mdui-typescale-title-medium-line-height);
    box-shadow: var(--mdui-elevation-level0);
    opacity: 0;
    transform: translateY(25%) scale(0.9);
    transition-property: opacity, transform, box-shadow;
    transition-duration: var(--mdui-motion-duration-short4);
    transition-timing-function: var(--mdui-motion-easing-emphasized);
  }
  :host([variant='primary'])
    ::slotted(mdui-button:not([disabled]:not([disabled='false' i]))) {
    color: rgb(var(--mdui-color-on-primary-container));
    background-color: rgb(var(--mdui-color-primary-container));
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-primary-container
    );
  }
  :host([variant='secondary'])
    ::slotted(mdui-button:not([disabled]:not([disabled='false' i]))) {
    color: rgb(var(--mdui-color-on-secondary-container));
    background-color: rgb(var(--mdui-color-secondary-container));
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-secondary-container
    );
  }
  :host([variant='tertiary'])
    ::slotted(mdui-button:not([disabled]:not([disabled='false' i]))) {
    color: rgb(var(--mdui-color-on-tertiary-container));
    background-color: rgb(var(--mdui-color-tertiary-container));
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-tertiary-container
    );
  }
  ::slotted(mdui-button:is([hover], [focus-visible], [pressed])) {
    box-shadow: var(--mdui-elevation-level3);
  }
  :host([open]:not([open='false' i])) {
    z-index: var(--z-index);
  }
  :host([open]:not([open='false' i])) mdui-fab {
    --shape-corner-normal: var(--mdui-shape-corner-full);
    --icon-size: 1.25rem;
  }
  :host([open]:not([open='false' i])) [part='items'] {
    visibility: visible;
    transition-delay: 0ms;
  }
  :host([open]:not([open='false' i])) ::slotted(mdui-button) {
    opacity: 1;
    transform: none;
  }
  :host([open]:not([open='false' i])) ::slotted(mdui-button:nth-of-type(2)) {
    transition-delay: 30ms;
  }
  :host([open]:not([open='false' i])) ::slotted(mdui-button:nth-of-type(3)) {
    transition-delay: 60ms;
  }
  :host([open]:not([open='false' i])) ::slotted(mdui-button:nth-of-type(4)) {
    transition-delay: 90ms;
  }
  :host([open]:not([open='false' i])) ::slotted(mdui-button:nth-of-type(5)) {
    transition-delay: 120ms;
  }
  :host([open]:not([open='false' i])) ::slotted(mdui-button:nth-of-type(6)) {
    transition-delay: 150ms;
  }
  @media (prefers-reduced-motion: reduce) {
    [part='items'],
    ::slotted(mdui-button) {
      transition: none !important;
    }
  }
`;let rt=class extends Z{constructor(){super(...arguments),this.open=!1,this.disabled=!1,this.variant="primary",this.size="normal",this.alignment="end",this.openLabel="Show actions",this.closeLabel="Close actions",this.onOutsideClick=e=>{e.composedPath().includes(this)||(this.open=!1)},this.onEscape=e=>{e.key==="Escape"&&!e.defaultPrevented&&this.closeAndFocus()}}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this.onKeydown),this.addEventListener("focusout",this.onFocusOut),this.open&&this.listen()}disconnectedCallback(){super.disconnectedCallback(),this.unlisten(),this.removeEventListener("keydown",this.onKeydown),this.removeEventListener("focusout",this.onFocusOut)}willUpdate(){this.disabled&&(this.open=!1)}updated(e){e.has("open")&&(this.open&&this.isConnected?this.listen():this.unlisten(),e.get("open")!==void 0&&this.emit(this.open?"open":"close"))}render(){return m`
      <mdui-fab
        part="trigger"
        .variant=${this.variant}
        .size=${this.open?"normal":this.size}
        .prominent=${this.open}
        .disabled=${this.disabled}
        aria-label=${this.open?this.closeLabel:this.openLabel}
        aria-expanded=${String(this.open)}
        @click=${()=>this.open=!this.open}
      >
        ${this.open?m`<mdui-icon-clear slot="icon"></mdui-icon-clear>`:m`<slot slot="icon" name="icon"
              ><mdui-icon-add></mdui-icon-add
            ></slot>`}
      </mdui-fab>
      <div
        part="items"
        role="group"
        aria-label=${this.openLabel}
        ?inert=${!this.open}
      >
        <slot @click=${this.onItemClick}></slot>
      </div>
    `}listen(){document.addEventListener("click",this.onOutsideClick,!0),document.addEventListener("keydown",this.onEscape)}unlisten(){document.removeEventListener("click",this.onOutsideClick,!0),document.removeEventListener("keydown",this.onEscape)}onFocusOut(e){e.relatedTarget instanceof Node&&!this.contains(e.relatedTarget)&&(this.open=!1)}onItemClick(e){this.open&&this.items.some(t=>!t.disabled&&!t.loading&&e.composedPath().includes(t))&&this.closeAndFocus()}closeAndFocus(){this.open=!1,this.trigger.focus({preventScroll:!0})}onKeydown(e){if(!this.open||!["ArrowUp","ArrowDown","Home","End"].includes(e.key))return;e.preventDefault();const t=[this.trigger,...this.items.filter(o=>!o.disabled&&!o.loading)],n=(t.findIndex(o=>e.composedPath().includes(o))+(e.key==="ArrowUp"?1:-1)+t.length)%t.length;t[e.key==="Home"?t.length-1:e.key==="End"?0:n].focus()}};rt.styles=[j,Lc];a([d({type:Boolean,reflect:!0,converter:$})],rt.prototype,"open",void 0);a([d({type:Boolean,reflect:!0,converter:$})],rt.prototype,"disabled",void 0);a([d({reflect:!0})],rt.prototype,"variant",void 0);a([d({reflect:!0})],rt.prototype,"size",void 0);a([d({reflect:!0})],rt.prototype,"alignment",void 0);a([d({attribute:"open-label"})],rt.prototype,"openLabel",void 0);a([d({attribute:"close-label"})],rt.prototype,"closeLabel",void 0);a([Ds("mdui-fab")],rt.prototype,"trigger",void 0);a([Ge({selector:"mdui-button"})],rt.prototype,"items",void 0);rt=a([M("mdui-fab-menu")],rt);const Mc=N`
  :host {
    position: relative;
    display: flex;
    flex: 1 1 auto;
    overflow: hidden;
  }
  :host([full-height]:not([full-height='false' i])) {
    height: 100%;
  }
`;let ir=class extends Z{constructor(){super(...arguments),this.fullHeight=!1}render(){return m`<slot></slot>`}};ir.styles=[j,Mc];a([d({type:Boolean,reflect:!0,converter:$,attribute:"full-height"})],ir.prototype,"fullHeight",void 0);ir=a([M("mdui-layout")],ir);const Bc=N`
  :host {
    display: flex;
    z-index: 1;
  }
`;let Ii=class extends Xt{constructor(){super(...arguments),this.placement="top"}get layoutPlacement(){return this.placement}onPlacementChange(){this.layoutManager?.updateLayout(this)}render(){return m`<slot></slot>`}};Ii.styles=[j,Bc];a([d({reflect:!0})],Ii.prototype,"placement",void 0);a([L("placement",!0)],Ii.prototype,"onPlacementChange",null);Ii=a([M("mdui-layout-item")],Ii);const Fc=N`
  :host {
    flex: 1 0 auto;
    max-width: 100%;
    overflow: auto;
  }
`;let _r=class extends Z{connectedCallback(){super.connectedCallback();const e=this.parentElement;ar(e,"mdui-layout")&&(this.layoutManager=_s(e),this.layoutManager.registerMain(this))}disconnectedCallback(){super.disconnectedCallback(),this.layoutManager&&this.layoutManager.unregisterMain()}render(){return m`<slot></slot>`}};_r.styles=[j,Fc];_r=a([M("mdui-layout-main")],_r);const Oc=N`
  :host {
    --indicator-color: rgb(var(--mdui-color-primary));
    --track-color: rgb(var(--mdui-color-secondary-container));
    --shape-corner: var(--mdui-shape-corner-full);
    height: var(--height);
    display: inline-flex;
    align-items: center;
    width: 100%;
    vertical-align: middle;
    --height: 0.25rem;
    stroke: var(--indicator-color);
  }
  :host([thick]:not([thick='false' i])) {
    --height: 0.5rem;
  }
  :host([wavy]:not([wavy='false' i])) {
    --height: 0.625rem;
  }
  :host([wavy]:not([wavy='false' i])[thick]:not([thick='false' i])) {
    --height: 0.875rem;
  }
  :host([show-percentage]:not([show-percentage='false' i])) {
    min-height: var(--mdui-typescale-label-medium-line-height);
  }
  svg {
    flex: 1;
    min-width: 0;
    height: 100%;
    fill: none;
    stroke-linecap: round;
  }
  :host(:not([wavy])) svg,
  :host([wavy='false' i]) svg {
    border-radius: var(--shape-corner);
  }
  :host(:dir(rtl)) svg {
    transform: scaleX(-1);
  }
  :host([show-percentage]:not([show-percentage='false' i])) svg {
    height: var(--height);
  }
  [part='track'] {
    stroke: var(--track-color);
  }
  [part='stop'] {
    stroke: none;
    fill: var(--indicator-color);
  }
  [part='percentage'] {
    margin-inline-start: 0.75rem;
    font-variant-numeric: tabular-nums;
    font-size: var(--mdui-typescale-label-medium-size);
    font-weight: var(--mdui-typescale-label-medium-weight);
    letter-spacing: var(--mdui-typescale-label-medium-tracking);
    line-height: var(--mdui-typescale-label-medium-line-height);
    color: rgb(var(--mdui-color-on-surface));
  }
`;let rr=class extends hr{constructor(){super(...arguments),this.aspectRatio=60,this.accelerate=jt}get heightInUnits(){return this.thickness+(this.wavy?6:0)}connectedCallback(){super.connectedCallback(),this.accelerate=uo(this,"emphasized-accelerate"),this.updateComplete.then(()=>{!this.isConnected||this.resize||(this.resize=new ResizeObserver(([{contentRect:e}])=>{e.height>0&&(this.aspectRatio=e.width/e.height)}),this.resize.observe(this.renderRoot.querySelector("svg")))})}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),this.resize=void 0}render(){const e=this.thickness,t=this.heightInUnits,i=Math.max(this.aspectRatio*t,e),n=e/2,o=t/2,s=this.indeterminate?Ml(this.time,this.accelerate):[[0,this.progress]],l=e+4;let c="",u="",h=n;for(const[p,g]of s){if(g<=p)continue;const w=n+p*(i-e),k=n+g*(i-e),C=Math.min(l,k-w);w-C>h&&(c+=`M${h} ${o}H${w-C}`),u+=this.segment(w,k,o),h=k+C}return h<i-n&&(c+=`M${h} ${o}H${i-n}`),m`<svg
        aria-hidden="true"
        viewBox="0 0 ${i} ${t}"
        preserveAspectRatio="none"
        stroke-width=${e}
      >
        <path part="track" d=${c}></path>
        <path part="indicator" d=${u}></path>
        <circle
          part="stop"
          cx=${i-n}
          cy=${o}
          r=${this.indeterminate?0:2}
        ></circle></svg
      >${this.renderPercentage()}`}segment(e,t,i){const n=3*this.amplitude;if(!n)return`M${e} ${i}H${t}`;const o=this.indeterminate?20:40,s=2*Math.PI/o,l=this.time%1e3*2*Math.PI/1e3;let c=e,u=s*c-l,h=i+n*Math.sin(u),p=`M${c} ${h}`;for(;c<t;){const g=Math.min(c+o/4,t),w=(g-c)/3,k=n*s*w;p+=`C${c+w} ${h+k*Math.cos(u)} `,c=g,u=s*c-l,h=i+n*Math.sin(u),p+=`${c-w} ${h-k*Math.cos(u)} ${c} ${h}`}return p}};rr.styles=[j,Oc];a([Y()],rr.prototype,"aspectRatio",void 0);rr=a([M("mdui-linear-progress")],rr);const _c=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-none);
    --shape-corner-rounded: var(--mdui-shape-corner-extra-large);
    position: relative;
    display: block;
    border-radius: var(--shape-corner);
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  :host([rounded]:not([rounded='false' i])),
  :host([rounded]:not([rounded='false' i])) mdui-ripple {
    border-radius: var(--shape-corner-rounded);
  }
  :host([active]:not([active='false' i])) {
    background-color: rgb(var(--mdui-color-secondary-container));
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-secondary-container
    );
  }
  :host([disabled]:not([disabled='false' i])) {
    pointer-events: none;
  }
  .container {
    cursor: pointer;
    user-select: none;
    text-decoration: none;
    color: inherit;
    -webkit-tap-highlight-color: transparent;
  }
  :host([disabled]:not([disabled='false' i])) .container {
    cursor: default;
    opacity: 0.38;
  }
  :host([nonclickable]:not([href], [nonclickable='false' i])) .container {
    cursor: auto;
    user-select: auto;
  }
  .preset {
    display: flex;
    align-items: center;
    padding: 0.5rem 1.5rem 0.5rem 1rem;
    min-height: 3.5rem;
  }
  :host([alignment='start']) .preset {
    align-items: flex-start;
  }
  :host([alignment='end']) .preset {
    align-items: flex-end;
  }
  .body {
    display: flex;
    flex: 1 1 100%;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
  }
  .headline {
    display: block;
    color: rgb(var(--mdui-color-on-surface));
    font-size: var(--mdui-typescale-body-large-size);
    font-weight: var(--mdui-typescale-body-large-weight);
    letter-spacing: var(--mdui-typescale-body-large-tracking);
    line-height: var(--mdui-typescale-body-large-line-height);
  }
  :host([active]:not([active='false' i])) .headline {
    color: rgb(var(--mdui-color-on-secondary-container));
  }
  .description {
    display: none;
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: var(--mdui-typescale-body-medium-size);
    font-weight: var(--mdui-typescale-body-medium-weight);
    letter-spacing: var(--mdui-typescale-body-medium-tracking);
    line-height: var(--mdui-typescale-body-medium-line-height);
  }
  :host([disabled]:not([disabled='false' i])) .description,
  :host([hover]) .description,
  :host([focused]) .description,
  :host([pressed]) .description {
    color: rgb(var(--mdui-color-on-surface));
  }
  .has-description .description {
    display: block;
  }
  :host([headline-line='1']) .headline,
  :host([description-line='1']) .description {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  :host([headline-line='2']) .headline,
  :host([description-line='2']) .description,
  :host([headline-line='3']) .headline,
  :host([description-line='3']) .description {
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-box-orient: vertical;
  }
  :host([headline-line='2']) .headline,
  :host([description-line='2']) .description {
    -webkit-line-clamp: 2;
  }
  :host([headline-line='3']) .headline,
  :host([description-line='3']) .description {
    -webkit-line-clamp: 3;
  }
  .icon,
  .end-icon {
    display: flex;
    flex: 0 0 auto;
    font-size: var(--mdui-typescale-label-small-size);
    font-weight: var(--mdui-typescale-label-small-weight);
    letter-spacing: var(--mdui-typescale-label-small-tracking);
    line-height: var(--mdui-typescale-label-small-line-height);
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  :host([disabled]:not([disabled='false' i])) .icon,
  :host([disabled]:not([disabled='false' i])) .end-icon,
  :host([hover]) .icon,
  :host([hover]) .end-icon,
  :host([focused]) .icon,
  :host([focused]) .end-icon,
  :host([pressed]) .icon,
  :host([pressed]) .end-icon {
    color: rgb(var(--mdui-color-on-surface));
  }
  :host([active]:not([active='false' i])) .icon,
  :host([active]:not([active='false' i])) .end-icon {
    color: rgb(var(--mdui-color-on-secondary-container));
  }
  .icon mdui-icon,
  .end-icon mdui-icon,
  .is-icon ::slotted([slot='icon']),
  .is-end-icon ::slotted([slot='end-icon']) {
    font-size: 1.5rem;
  }
  .has-icon .icon {
    margin-right: 1rem;
  }
  .has-icon ::slotted(mdui-checkbox[slot='icon']),
  .has-icon ::slotted(mdui-radio[slot='icon']) {
    margin-left: -0.5rem;
  }
  .has-end-icon .end-icon {
    margin-left: 1rem;
  }
  .has-end-icon ::slotted(mdui-checkbox[slot='end-icon']),
  .has-end-icon ::slotted(mdui-radio[slot='end-icon']) {
    margin-right: -0.5rem;
  }
`;let Ae=class extends Oi(bt(st(Z))){constructor(){super(...arguments),this.disabled=!1,this.active=!1,this.nonclickable=!1,this.rounded=!1,this.alignment="center",this.rippleRef=W(),this.itemRef=W(),this.hasSlotController=new $e(this,"[default]","description","icon","end-icon","custom")}get rippleElement(){return this.rippleRef.value}get rippleDisabled(){return this.focusDisabled}get focusElement(){return this.href&&!this.disabled?this.itemRef.value:this}get focusDisabled(){return this.href?this.disabled:this.disabled||this.nonclickable}render(){const e=!this.hasSlotController.test("custom"),t=this.icon||this.hasSlotController.test("icon"),i=this.endIcon||this.hasSlotController.test("end-icon"),n=this.description||this.hasSlotController.test("description"),o=l=>ar(l,"mdui-icon")||wa(l).startsWith("mdui-icon-"),s=$t({container:!0,preset:e,"has-icon":t,"has-end-icon":i,"has-description":n,"is-icon":o(this.iconElements[0]),"is-end-icon":o(this.endIconElements[0])});return m`<mdui-ripple
        ${H(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      ${this.href&&!this.disabled?this.renderAnchor({className:s,content:this.renderInner(),part:"container",refDirective:H(this.itemRef)}):m`<div part="container" class="${s}" ${H(this.itemRef)}>
            ${this.renderInner()}
          </div>`}`}renderInner(){const e=this.hasSlotController.test("[default]");return m`<slot name="custom">
      <slot name="icon" part="icon" class="icon">
        ${this.icon?m`<mdui-icon name=${this.icon}></mdui-icon>`:te}
      </slot>
      <div part="body" class="body">
        ${e?m`<slot part="headline" class="headline"></slot>`:m`<div part="headline" class="headline">${this.headline}</div>`}
        <slot name="description" part="description" class="description">
          ${this.description}
        </slot>
      </div>
      <slot name="end-icon" part="end-icon" class="end-icon">
        ${this.endIcon?m`<mdui-icon name=${this.endIcon}></mdui-icon>`:te}
      </slot>
    </slot>`}};Ae.styles=[j,_c];a([d({reflect:!0})],Ae.prototype,"headline",void 0);a([d({type:Number,reflect:!0,attribute:"headline-line"})],Ae.prototype,"headlineLine",void 0);a([d({reflect:!0})],Ae.prototype,"description",void 0);a([d({type:Number,reflect:!0,attribute:"description-line"})],Ae.prototype,"descriptionLine",void 0);a([d({reflect:!0})],Ae.prototype,"icon",void 0);a([d({reflect:!0,attribute:"end-icon"})],Ae.prototype,"endIcon",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ae.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ae.prototype,"active",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ae.prototype,"nonclickable",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ae.prototype,"rounded",void 0);a([d({reflect:!0})],Ae.prototype,"alignment",void 0);a([Ge({slot:"icon",flatten:!0})],Ae.prototype,"iconElements",void 0);a([Ge({slot:"end-icon",flatten:!0})],Ae.prototype,"endIconElements",void 0);Ae=a([M("mdui-list-item")],Ae);const Nc=N`
  /* 规范中没有该描述 */
  :host {
    display: block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    cursor: default;
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: var(--mdui-typescale-label-small-size);
    font-weight: var(--mdui-typescale-label-small-weight);
    letter-spacing: var(--mdui-typescale-label-small-tracking);
    line-height: var(--mdui-typescale-label-small-line-height);
    padding-left: 1rem;
    padding-right: 1.5rem;
    height: 3.5rem;
    line-height: 3.5rem;
  }
`;let Nr=class extends Z{render(){return m`<slot></slot>`}};Nr.styles=[j,Nc];Nr=a([M("mdui-list-subheader")],Nr);const zc=N`
  :host {
    display: block;
    padding: 0.5rem 0rem;
  }
  ::slotted(mdui-divider[middle]) {
    margin-left: 1rem;
    margin-right: 1.5rem;
  }
`;let zr=class extends Z{render(){return m`<slot></slot>`}};zr.styles=[j,zc];zr=a([M("mdui-list")],zr);const Zs=2*Math.PI,nr=180,Qs=Array.from({length:nr},(r,e)=>{const t=e*Zs/nr;return{angle:t,x:Math.cos(t),y:Math.sin(t)}});function Vc(r,e){const t=Math.PI/e,i=(r+Zs+Math.PI/2)%(2*t)-t;return Math.cos(t)/Math.cos(i)}function Hc(r){const e=Math.abs(Math.cos(r)),t=Math.abs(Math.sin(r));return .62*e<.38*t?.62/t:.38*e+Math.sqrt(.62**2-(.38*t)**2)}const Uc=[r=>.83+.17*Math.asin(.96*Math.cos(10*r))/Math.asin(.96),r=>.93+.07*Math.cos(9*(r+Math.PI/2)),r=>Vc(r,5),r=>Hc(r+Math.PI/4),r=>.9+.1*Math.cos(8*r),r=>.84-.16*Math.cos(4*r),r=>1/Math.hypot(Math.cos(r+Math.PI/4),Math.sin(r+Math.PI/4)/.64)],kr=Uc.map((r,e)=>{const t=Qs.map(({angle:s})=>r(s)),i=e===2?6:1,n=t.map((s,l)=>{let c=0;for(let u=-i;u<=i;u++)c+=t[(l+u+nr)%nr];return c/(2*i+1)}),o=Math.max(...n);return n.map(s=>s/o)});function Kc(r){const e=r*Math.sqrt(200)/1e3;return 1-Math.exp(-.6*e)*Math.min(1,(650-r)/100)*(Math.cos(.8*e)+.75*Math.sin(.8*e))}function qc(r,e){const t=e===void 0,i=Math.floor(r/650),n=e??Kc(r%650),o=kr[i%kr.length],s=kr[t?(i+1)%kr.length:0],l=t?360*(r%4666)/4666+90*(i%4+1+n):-180*n;let c="";for(let u=0;u<nr;u++){const h=19*((t?o[u]:1)*(1-n)+s[u]*n),{x:p,y:g}=Qs[u];c+=`${u?"L":"M"}${(h*p).toFixed(3)} ${(h*g).toFixed(3)}`}return{d:c+"Z",rotation:l}}const jc=N`
  :host {
    --indicator-color: rgb(var(--mdui-color-primary));
    --container-color: rgb(var(--mdui-color-primary-container));
    display: inline-block;
    flex-shrink: 0;
    vertical-align: middle;
    --size: 3rem;
    width: var(--size);
    height: var(--size);
  }
  :host([contained]:not([contained='false' i])) {
    --indicator-color: rgb(var(--mdui-color-on-primary-container));
    background-color: var(--container-color);
    border-radius: var(--mdui-shape-corner-full);
  }
  svg {
    display: block;
    width: 100%;
    height: 100%;
    fill: var(--indicator-color);
  }
`;let or=class extends Qr{constructor(){super(...arguments),this.contained=!1}render(){const{d:e,rotation:t}=qc(this.time,this.indeterminate?void 0:this.progress);return m`<svg viewBox="-24 -24 48 48" aria-hidden="true">
      <path part="indicator" transform="rotate(${t})" d=${e}></path>
    </svg>`}};or.styles=[j,jc];a([d({type:Boolean,reflect:!0,converter:$})],or.prototype,"contained",void 0);or=a([M("mdui-loading-indicator")],or);let On=class extends we{render(){return Je('<path d="m10 17 5-5-5-5v10z"/>')}};On.styles=Xe;On=a([M("mdui-icon-arrow-right")],On);const Wc=N`
  :host {
    position: relative;
    display: block;
  }
  :host([selected]) {
    background-color: rgba(var(--mdui-color-primary), 12%);
  }
  :host([disabled]:not([disabled='false' i])) {
    pointer-events: none;
  }
  .container {
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  :host([disabled]:not([disabled='false' i])) .container {
    cursor: default;
    opacity: 0.38;
  }
  .preset {
    display: flex;
    align-items: center;
    text-decoration: none;
    height: 3rem;
    padding: 0rem 0.75rem;
  }
  .preset.dense {
    height: 2rem;
  }
  .label-container {
    flex: 1 1 100%;
    min-width: 0;
  }
  .label {
    display: block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: rgb(var(--mdui-color-on-surface));
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
  }
  .icon,
  .selected-icon,
  .end-icon,
  .end-text {
    display: none;
    flex: 0 0 auto;
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  .has-icon .icon,
  .has-icon .selected-icon,
  .has-end-icon .end-icon,
  .has-end-text .end-text {
    display: flex;
  }
  .icon,
  .selected-icon,
  .end-icon {
    font-size: 1.5rem;
  }
  .icon::slotted(mdui-avatar),
  .selected-icon::slotted(mdui-avatar),
  .end-icon::slotted(mdui-avatar) {
    width: 1.5rem;
    height: 1.5rem;
  }
  .dense .icon,
  .dense .selected-icon,
  .dense .end-icon {
    font-size: 1.125rem;
  }
  .dense .icon::slotted(mdui-avatar),
  .dense .selected-icon::slotted(mdui-avatar),
  .dense .end-icon::slotted(mdui-avatar) {
    width: 1.125rem;
    height: 1.125rem;
  }
  .icon .i,
  .selected-icon .i,
  .end-icon .i,
  ::slotted([slot='icon']),
  ::slotted([slot='selected-icon']),
  ::slotted([slot='end-icon']) {
    font-size: inherit;
  }
  .end-text {
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
    line-height: var(--mdui-typescale-label-large-line-height);
  }
  .icon,
  .selected-icon {
    margin-right: 0.75rem;
  }
  .end-icon,
  .end-text {
    margin-left: 0.75rem;
  }
  .arrow-right {
    color: rgb(var(--mdui-color-on-surface));
  }
  .submenu {
    --shape-corner: var(--mdui-shape-corner-extra-small);
    display: block;
    position: absolute;
    z-index: 1;
    border-radius: var(--shape-corner);
    background-color: rgb(var(--mdui-color-surface-container));
    box-shadow: var(--mdui-elevation-level2);
    min-width: 7rem;
    max-width: 17.5rem;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  .submenu::slotted(mdui-divider) {
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  }
`;let xe=class extends Oi(bt(st(Z))){constructor(){super(),this.disabled=!1,this.submenuOpen=!1,this.selected=!1,this.dense=!1,this.focusable=!1,this.key=Gt(),this.rippleRef=W(),this.containerRef=W(),this.submenuRef=W(),this.hasSlotController=new $e(this,"[default]","icon","end-icon","end-text","submenu","custom"),this.definedController=new Re(this,{relatedElements:[""]}),this.onOuterClick=this.onOuterClick.bind(this),this.onFocus=this.onFocus.bind(this),this.onBlur=this.onBlur.bind(this),this.onClick=this.onClick.bind(this),this.onKeydown=this.onKeydown.bind(this),this.onMouseEnter=this.onMouseEnter.bind(this),this.onMouseLeave=this.onMouseLeave.bind(this)}get focusDisabled(){return this.disabled||!this.focusable}get focusElement(){return this.href&&!this.disabled?this.containerRef.value:this}get rippleDisabled(){return this.disabled}get rippleElement(){return this.rippleRef.value}get hasSubmenu(){return this.hasSlotController.test("submenu")}async onOpenChange(){const e=this.hasUpdated;if(!this.submenuOpen&&!e)return;await this.definedController.whenDefined(),e||await this.updateComplete;const t=He(this,"linear"),i=He(this,"emphasized-decelerate"),n=He(this,"emphasized-accelerate");if(this.submenuOpen){if(e&&!this.emit("submenu-open",{cancelable:!0}))return;const o=lt(this,"medium4");await et(this.submenuRef.value),this.submenuRef.value.hidden=!1,this.updateSubmenuPositioner(),await Promise.all([oe(this.submenuRef.value,[{transform:"scaleY(0.45)"},{transform:"scaleY(1)"}],{duration:e?o:0,easing:i}),oe(this.submenuRef.value,[{opacity:0},{opacity:1,offset:.125},{opacity:1}],{duration:e?o:0,easing:t})]),e&&this.emit("submenu-opened")}else{if(!this.emit("submenu-close",{cancelable:!0}))return;const s=lt(this,"short4");await et(this.submenuRef.value),await Promise.all([oe(this.submenuRef.value,[{transform:"scaleY(1)"},{transform:"scaleY(0.45)"}],{duration:s,easing:n}),oe(this.submenuRef.value,[{opacity:1},{opacity:1,offset:.875},{opacity:0}],{duration:s,easing:t})]),this.submenuRef.value&&(this.submenuRef.value.hidden=!0),this.emit("submenu-closed")}}connectedCallback(){super.connectedCallback(),this.definedController.whenDefined().then(()=>{document.addEventListener("pointerdown",this.onOuterClick)})}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onOuterClick)}firstUpdated(e){super.firstUpdated(e),this.definedController.whenDefined().then(()=>{this.addEventListener("focus",this.onFocus),this.addEventListener("blur",this.onBlur),this.addEventListener("click",this.onClick),this.addEventListener("keydown",this.onKeydown),this.addEventListener("mouseenter",this.onMouseEnter),this.addEventListener("mouseleave",this.onMouseLeave)})}render(){const e=this.hasSubmenu,t=this.hasSlotController.test("custom"),i=this.hasSlotController.test("end-icon"),n=!this.endIcon&&e&&!i,o=this.endIcon||e||i,s=!he(this.icon)||this.selects==="single"||this.selects==="multiple"||this.hasSlotController.test("icon"),l=!!this.endText||this.hasSlotController.test("end-text"),c=$t({container:!0,dense:this.dense,preset:!t,"has-icon":s,"has-end-text":l,"has-end-icon":o});return m`<mdui-ripple
        ${H(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      ${this.href&&!this.disabled?this.renderAnchor({part:"container",className:c,content:this.renderInner(n,s),refDirective:H(this.containerRef),tabIndex:this.focusable?0:-1}):m`<div
            part="container"
            ${H(this.containerRef)}
            class=${c}
          >
            ${this.renderInner(n,s)}
          </div>`}
      ${se(e,()=>m`<slot
            name="submenu"
            ${H(this.submenuRef)}
            part="submenu"
            class="submenu"
            hidden
          ></slot>`)}`}onOuterClick(e){!this.disabled&&this.submenuOpen&&this!==e.target&&!v.contains(this,e.target)&&(this.submenuOpen=!1)}hasTrigger(e){return this.submenuTrigger?this.submenuTrigger.split(" ").includes(e):!1}onFocus(){this.disabled||this.submenuOpen||!this.hasTrigger("focus")||!this.hasSubmenu||(this.submenuOpen=!0)}onBlur(){this.disabled||!this.submenuOpen||!this.hasTrigger("focus")||!this.hasSubmenu||(this.submenuOpen=!1)}onClick(e){this.disabled||e.button||!this.hasTrigger("click")||e.target!==this||!this.hasSubmenu||this.submenuOpen&&(this.hasTrigger("hover")||this.hasTrigger("focus"))||(this.submenuOpen=!this.submenuOpen)}onKeydown(e){this.disabled||!this.hasSubmenu||(!this.submenuOpen&&e.key==="Enter"&&(e.stopPropagation(),this.submenuOpen=!0),this.submenuOpen&&e.key==="Escape"&&(e.stopPropagation(),this.submenuOpen=!1))}onMouseEnter(){this.disabled||!this.hasTrigger("hover")||!this.hasSubmenu||(window.clearTimeout(this.submenuCloseTimeout),this.submenuOpenDelay?this.submenuOpenTimeout=window.setTimeout(()=>{this.submenuOpen=!0},this.submenuOpenDelay):this.submenuOpen=!0)}onMouseLeave(){this.disabled||!this.hasTrigger("hover")||!this.hasSubmenu||(window.clearTimeout(this.submenuOpenTimeout),this.submenuCloseTimeout=window.setTimeout(()=>{this.submenuOpen=!1},this.submenuCloseDelay||50))}updateSubmenuPositioner(){const e=v(window),t=v(this.submenuRef.value),i=this.getBoundingClientRect(),n=t.innerWidth(),o=t.innerHeight(),s=8;let l="bottom",c="right";e.height()-i.top>o+s?l="bottom":i.top+i.height>o+s&&(l="top"),e.width()-i.left-i.width>n+s?c="right":i.left>n+s&&(c="left"),v(this.submenuRef.value).css({top:l==="bottom"?0:i.height-o,left:c==="right"?i.width:-n,transformOrigin:[c==="right"?0:"100%",l==="bottom"?0:"100%"].join(" ")})}renderInner(e,t){return m`<slot name="custom">
      ${this.selected?m`<slot
            name="selected-icon"
            part="selected-icon"
            class="selected-icon"
          >
            ${this.selectedIcon?m`<mdui-icon
                  name=${this.selectedIcon}
                  class="i"
                ></mdui-icon>`:m`<mdui-icon-check class="i"></mdui-icon-check>`}
          </slot>`:m`<slot name="icon" part="icon" class="icon">
            ${t?m`<mdui-icon
                  name=${q(this.icon)}
                  class="i"
                ></mdui-icon>`:te}
          </slot>`}
      <div class="label-container">
        <slot part="label" class="label"></slot>
      </div>
      <slot name="end-text" part="end-text" class="end-text">
        ${this.endText}
      </slot>
      ${e?m`<mdui-icon-arrow-right
            part="end-icon"
            class="end-icon arrow-right"
          ></mdui-icon-arrow-right>`:m`<slot name="end-icon" part="end-icon" class="end-icon">
            ${this.endIcon?m`<mdui-icon name=${this.endIcon}></mdui-icon>`:te}
          </slot>`}
    </slot>`}};xe.styles=[j,Wc];a([d({reflect:!0})],xe.prototype,"value",void 0);a([d({type:Boolean,reflect:!0,converter:$})],xe.prototype,"disabled",void 0);a([d({reflect:!0})],xe.prototype,"icon",void 0);a([d({reflect:!0,attribute:"end-icon"})],xe.prototype,"endIcon",void 0);a([d({reflect:!0,attribute:"end-text"})],xe.prototype,"endText",void 0);a([d({reflect:!0,attribute:"selected-icon"})],xe.prototype,"selectedIcon",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"submenu-open"})],xe.prototype,"submenuOpen",void 0);a([d({type:Boolean,reflect:!0,converter:$})],xe.prototype,"selected",void 0);a([Y()],xe.prototype,"dense",void 0);a([Y()],xe.prototype,"selects",void 0);a([Y()],xe.prototype,"submenuTrigger",void 0);a([Y()],xe.prototype,"submenuOpenDelay",void 0);a([Y()],xe.prototype,"submenuCloseDelay",void 0);a([Y()],xe.prototype,"focusable",void 0);a([L("submenuOpen")],xe.prototype,"onOpenChange",null);xe=a([M("mdui-menu-item")],xe);const Yc=(r=0)=>new Promise(e=>setTimeout(e,r)),Gc=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-extra-small);
    position: relative;
    display: block;
    border-radius: var(--shape-corner);
    background-color: rgb(var(--mdui-color-surface-container));
    box-shadow: var(--mdui-elevation-level2);
    min-width: 7rem;
    max-width: 17.5rem;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  ::slotted(mdui-divider) {
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  }
`;let Be=class extends Z{constructor(){super(...arguments),this.dense=!1,this.submenuTrigger="click hover",this.submenuOpenDelay=200,this.submenuCloseDelay=200,this.selectedKeys=[],this.isInitial=!0,this.lastActiveItems=[],this.definedController=new Re(this,{relatedElements:["mdui-menu-item"]})}get items(){return v(this.childrenItems).find("mdui-menu-item").add(this.childrenItems).get()}get itemsEnabled(){return this.items.filter(e=>!e.disabled)}get isSingle(){return this.selects==="single"}get isMultiple(){return this.selects==="multiple"}get isSelectable(){return this.isSingle||this.isMultiple}get isSubmenu(){return!v(this).parent().length}get lastActiveItem(){const e=this.lastActiveItems.length?this.lastActiveItems.length-1:0;return this.lastActiveItems[e]}set lastActiveItem(e){const t=this.lastActiveItems.length?this.lastActiveItems.length-1:0;this.lastActiveItems[t]=e}async onSlotChange(){await this.definedController.whenDefined(),this.items.forEach(e=>{e.dense=this.dense,e.selects=this.selects,e.submenuTrigger=this.submenuTrigger,e.submenuOpenDelay=this.submenuOpenDelay,e.submenuCloseDelay=this.submenuCloseDelay})}async onSelectsChange(){this.isSelectable?this.isSingle&&this.setSelectedKeys(this.selectedKeys.slice(0,1)):this.setSelectedKeys([]),await this.onSelectedKeysChange()}async onSelectedKeysChange(){await this.definedController.whenDefined();const e=this.itemsEnabled.filter(i=>this.selectedKeys.includes(i.key)).map(i=>i.value),t=this.isMultiple?e:e[0]||void 0;this.setValue(t),this.isInitial||this.emit("change")}async onValueChange(){if(this.isInitial=!this.hasUpdated,await this.definedController.whenDefined(),!this.isSelectable){this.updateSelected();return}const e=(this.isSingle?[this.value]:ye(this.value)?[this.value]:this.value).filter(t=>t);if(!e.length)this.setSelectedKeys([]);else if(this.isSingle){const t=this.itemsEnabled.find(i=>i.value===e[0]);this.setSelectedKeys(t?[t.key]:[])}else this.isMultiple&&this.setSelectedKeys(this.itemsEnabled.filter(t=>e.includes(t.value)).map(t=>t.key));this.updateSelected(),this.updateFocusable()}focus(e){this.lastActiveItem&&this.focusOne(this.lastActiveItem,e)}blur(){this.lastActiveItem&&this.lastActiveItem.blur()}firstUpdated(e){super.firstUpdated(e),this.definedController.whenDefined().then(()=>{this.updateFocusable(),this.lastActiveItem=this.items.find(t=>t.focusable)}),this.addEventListener("submenu-open",t=>{const i=v(t.target),n=i.children("mdui-menu-item:not([disabled])").get(),o=i.parents("mdui-menu-item").length+1;n.length&&(this.lastActiveItems[o]=n[0],this.updateFocusable(),this.focusOne(this.lastActiveItems[o]))}),this.addEventListener("submenu-close",t=>{const n=v(t.target).parents("mdui-menu-item").length+1;this.lastActiveItems.length-1===n&&(this.lastActiveItems.pop(),this.updateFocusable(),this.lastActiveItems[n-1]&&this.focusOne(this.lastActiveItems[n-1]))})}render(){return m`<slot
      @slotchange=${this.onSlotChange}
      @click=${this.onClick}
      @keydown=${this.onKeyDown}
    ></slot>`}setSelectedKeys(e){di(this.selectedKeys,e)||(this.selectedKeys=e)}setValue(e){this.isSingle||he(this.value)||he(e)?this.value=e:di(this.value,e)||(this.value=e)}getSiblingsItems(e,t=!1){return v(e).parent().children(`mdui-menu-item${t?":not([disabled])":""}`).get()}updateFocusable(){if(this.lastActiveItem){this.items.forEach(e=>{e.focusable=e.key===this.lastActiveItem.key});return}if(!this.selectedKeys.length){this.itemsEnabled.forEach((e,t)=>{e.focusable=!t});return}if(this.isSingle){this.items.forEach(e=>{e.focusable=this.selectedKeys.includes(e.key)});return}if(this.isMultiple){const e=this.items.find(t=>t.focusable);(!e?.key||!this.selectedKeys.includes(e.key))&&this.itemsEnabled.filter(t=>this.selectedKeys.includes(t.key)).forEach((t,i)=>t.focusable=!i)}}updateSelected(){this.items.forEach(e=>{e.selected=this.selectedKeys.includes(e.key)})}selectOne(e){if(this.isMultiple){const t=[...this.selectedKeys];t.includes(e.key)?t.splice(t.indexOf(e.key),1):t.push(e.key),this.setSelectedKeys(t)}this.isSingle&&(this.selectedKeys.includes(e.key)?this.setSelectedKeys([]):this.setSelectedKeys([e.key])),this.isInitial=!1,this.updateSelected()}async focusableOne(e){this.items.forEach(t=>t.focusable=t.key===e.key),await Yc()}focusOne(e,t){e.focus(t)}async onClick(e){if(!this.definedController.isDefined()||this.isSubmenu||e.button)return;const i=e.target.closest("mdui-menu-item");!i||i.disabled||(this.lastActiveItem=i,this.isSelectable&&i.value&&this.selectOne(i),await this.focusableOne(i),this.focusOne(i))}async onKeyDown(e){if(!this.definedController.isDefined()||this.isSubmenu)return;const t=e.target;if(e.key==="Enter"&&(e.preventDefault(),t.click()),e.key===" "&&(e.preventDefault(),this.isSelectable&&t.value&&(this.selectOne(t),await this.focusableOne(t),this.focusOne(t))),["ArrowUp","ArrowDown","Home","End"].includes(e.key)){const i=this.getSiblingsItems(t,!0),n=i.find(s=>s.focusable);let o=n?i.indexOf(n):0;if(i.length>0){e.preventDefault(),e.key==="ArrowDown"?o++:e.key==="ArrowUp"?o--:e.key==="Home"?o=0:e.key==="End"&&(o=i.length-1),o<0&&(o=i.length-1),o>i.length-1&&(o=0),this.lastActiveItem=i[o],await this.focusableOne(i[o]),this.focusOne(i[o]);return}}}};Be.styles=[j,Gc];a([d({reflect:!0})],Be.prototype,"selects",void 0);a([d()],Be.prototype,"value",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Be.prototype,"dense",void 0);a([d({reflect:!0,attribute:"submenu-trigger"})],Be.prototype,"submenuTrigger",void 0);a([d({type:Number,reflect:!0,attribute:"submenu-open-delay"})],Be.prototype,"submenuOpenDelay",void 0);a([d({type:Number,reflect:!0,attribute:"submenu-close-delay"})],Be.prototype,"submenuCloseDelay",void 0);a([Y()],Be.prototype,"selectedKeys",void 0);a([Ge({flatten:!0,selector:"mdui-menu-item"})],Be.prototype,"childrenItems",void 0);a([L("dense"),L("selects"),L("submenuTrigger"),L("submenuOpenDelay"),L("submenuCloseDelay")],Be.prototype,"onSlotChange",null);a([L("selects",!0)],Be.prototype,"onSelectsChange",null);a([L("selectedKeys",!0)],Be.prototype,"onSelectedKeysChange",null);a([L("value")],Be.prototype,"onValueChange",null);Be=a([M("mdui-menu")],Be);const Xc=N`
  :host {
    --shape-corner-indicator: var(--mdui-shape-corner-full);
    position: relative;
    z-index: 0;
    flex: 1;
    overflow: hidden;
    min-width: 3rem;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface-variant);
  }
  .container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    text-decoration: none;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
  }
  .container:not(.initial) {
    transition: padding var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
  }
  mdui-ripple {
    z-index: 1;
    left: 50%;
    transform: translateX(-50%);
    width: 4rem;
    height: 2rem;
    margin-top: 0.75rem;
    border-radius: var(--mdui-shape-corner-full);
  }
  mdui-ripple:not(.initial) {
    transition: margin-top var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
  }
  .indicator {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border-radius: var(--shape-corner-indicator);
    height: 2rem;
    width: 2rem;
  }
  :not(.initial) .indicator {
    transition:
      background-color var(--mdui-motion-duration-short1)
        var(--mdui-motion-easing-standard),
      width var(--mdui-motion-duration-short4)
        var(--mdui-motion-easing-standard);
  }
  ::slotted([slot='badge']) {
    position: absolute;
    transform: translate(50%, -50%);
  }
  ::slotted([slot='badge'][variant='small']) {
    transform: translate(0.5625rem, -0.5625rem);
  }
  .icon,
  .active-icon {
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: 1.5rem;
  }
  .icon mdui-icon,
  .active-icon mdui-icon,
  ::slotted([slot='icon']),
  ::slotted([slot='active']) {
    font-size: inherit;
  }
  .icon {
    display: flex;
  }
  .active-icon {
    display: none;
  }
  .label {
    display: flex;
    align-items: center;
    height: 1rem;
    color: rgb(var(--mdui-color-on-surface-variant));
    margin-top: 0.25rem;
    margin-bottom: 0.25rem;
    font-size: var(--mdui-typescale-label-medium-size);
    font-weight: var(--mdui-typescale-label-medium-weight);
    letter-spacing: var(--mdui-typescale-label-medium-tracking);
    line-height: var(--mdui-typescale-label-medium-line-height);
  }
  :not(.initial) .label {
    transition: opacity var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-linear);
  }
  mdui-ripple.label-visibility-unlabeled,
  :host(:not([active])) mdui-ripple.label-visibility-selected {
    margin-top: 1.5rem;
  }
  .container.label-visibility-unlabeled,
  :host(:not([active])) .container.label-visibility-selected {
    padding-top: 1.5rem;
    padding-bottom: 0rem;
  }
  .container.label-visibility-unlabeled .label,
  :host(:not([active])) .container.label-visibility-selected .label {
    opacity: 0;
  }
  :host([active]) {
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  :host([active]) .indicator {
    width: 4rem;
    background-color: rgb(var(--mdui-color-secondary-container));
  }
  :host([active]) .icon,
  :host([active]) .active-icon {
    color: rgb(var(--mdui-color-on-secondary-container));
  }
  :host([active]) .has-active-icon .active-icon {
    display: flex;
  }
  :host([active]) .has-active-icon .icon {
    display: none;
  }
  :host([active]) .label {
    color: rgb(var(--mdui-color-on-surface));
  }
`;let vt=class extends Oi(bt(st(Z))){constructor(){super(...arguments),this.isInitial=!0,this.active=!1,this.disabled=!1,this.key=Gt(),this.rippleRef=W(),this.hasSlotController=new $e(this,"active-icon")}get rippleElement(){return this.rippleRef.value}get rippleDisabled(){return this.disabled}get focusElement(){return this.href?this.renderRoot?.querySelector("._a"):this}get focusDisabled(){return this.disabled}render(){const e=$t({"label-visibility-selected":this.labelVisibility==="selected","label-visibility-labeled":this.labelVisibility==="labeled","label-visibility-unlabeled":this.labelVisibility==="unlabeled",initial:this.isInitial}),t=$t([{container:!0,"has-active-icon":this.activeIcon||this.hasSlotController.test("active-icon")},e]);return m`<mdui-ripple
        .noRipple=${!this.active||this.noRipple}
        class=${e}
        ${H(this.rippleRef)}
      ></mdui-ripple>
      ${this.href?this.renderAnchor({part:"container",className:t,content:this.renderInner()}):m`<div part="container" class=${t}>
            ${this.renderInner()}
          </div>`} `}renderInner(){return m`<div part="indicator" class="indicator">
        <slot name="badge" part="badge" class="badge"></slot>
        <slot name="active-icon" part="active-icon" class="active-icon">
          ${this.activeIcon?m`<mdui-icon name=${this.activeIcon}></mdui-icon>`:te}
        </slot>
        <slot name="icon" part="icon" class="icon">
          ${this.icon?m`<mdui-icon name=${this.icon}></mdui-icon>`:te}
        </slot>
      </div>
      <slot part="label" class="label"></slot>`}};vt.styles=[j,Xc];a([d({reflect:!0})],vt.prototype,"icon",void 0);a([d({reflect:!0,attribute:"active-icon"})],vt.prototype,"activeIcon",void 0);a([d({reflect:!0})],vt.prototype,"value",void 0);a([Y()],vt.prototype,"labelVisibility",void 0);a([Y()],vt.prototype,"isInitial",void 0);a([d({type:Boolean,reflect:!0,converter:$})],vt.prototype,"active",void 0);a([Y()],vt.prototype,"disabled",void 0);vt=a([M("mdui-navigation-bar-item")],vt);const Jc=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-none);
    --z-index: 2000;
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex: 0 0 auto;
    overflow: hidden;
    border-radius: var(--shape-corner) var(--shape-corner) 0 0;
    z-index: var(--z-index);
    transition: transform var(--mdui-motion-duration-long2)
      var(--mdui-motion-easing-emphasized);
    height: 5rem;
    background-color: rgb(var(--mdui-color-surface));
    box-shadow: var(--mdui-elevation-level2);
  }
  :host([scroll-target]:not([scroll-target=''])) {
    position: absolute;
  }
  :host([hide]:not([hide='false' i])) {
    transform: translateY(5.625rem);
    transition-duration: var(--mdui-motion-duration-short4);
  }
`;let nt=class extends lo(Xt){constructor(){super(...arguments),this.hide=!1,this.labelVisibility="auto",this.activeKey=0,this.isInitial=!0,this.definedController=new Re(this,{relatedElements:["mdui-navigation-bar-item"]})}get scrollPaddingPosition(){return"bottom"}get layoutPlacement(){return"bottom"}async onActiveKeyChange(){await this.definedController.whenDefined();const e=this.items.find(t=>t.key===this.activeKey);this.value=e?.value,this.isInitial||this.emit("change")}async onValueChange(){this.isInitial=!this.hasUpdated,await this.definedController.whenDefined();const e=this.items.find(t=>t.value===this.value);this.activeKey=e?.key??0,this.updateItems()}async onLabelVisibilityChange(){await this.definedController.whenDefined(),this.updateItems()}firstUpdated(e){super.firstUpdated(e),this.addEventListener("transitionend",t=>{t.target===this&&this.emit(this.hide?"hidden":"shown")})}render(){return m`<slot
      @slotchange=${this.onSlotChange}
      @click=${this.onClick}
    ></slot>`}runScrollThreshold(e){!e&&!this.hide&&this.emit("hide",{cancelable:!0})&&(this.hide=!0),e&&this.hide&&this.emit("show",{cancelable:!0})&&(this.hide=!1)}onClick(e){if(e.button)return;const i=e.target.closest("mdui-navigation-bar-item");i&&(this.activeKey=i.key,this.isInitial=!1,this.updateItems())}updateItems(){const e=this.items,t=this.labelVisibility==="auto"?e.length<=3?"labeled":"selected":this.labelVisibility;e.forEach(i=>{i.active=this.activeKey===i.key,i.labelVisibility=t,i.isInitial=this.isInitial})}async onSlotChange(){await this.definedController.whenDefined(),this.updateItems()}};nt.styles=[j,Jc];a([d({type:Boolean,reflect:!0,converter:$})],nt.prototype,"hide",void 0);a([d({reflect:!0,attribute:"label-visibility"})],nt.prototype,"labelVisibility",void 0);a([d({reflect:!0})],nt.prototype,"value",void 0);a([d({reflect:!0,attribute:"scroll-behavior"})],nt.prototype,"scrollBehavior",void 0);a([Y()],nt.prototype,"activeKey",void 0);a([Ge({selector:"mdui-navigation-bar-item",flatten:!0})],nt.prototype,"items",void 0);a([L("activeKey",!0)],nt.prototype,"onActiveKeyChange",null);a([L("value")],nt.prototype,"onValueChange",null);a([L("labelVisibility",!0)],nt.prototype,"onLabelVisibilityChange",null);nt=a([M("mdui-navigation-bar")],nt);const Vr=r=>{const e=Et(),t=Le(),i=e.getComputedStyle(t.documentElement),n=Dt(r)?v(r).innerWidth():Kr(r)?r:v(e).innerWidth(),o=l=>{const c=i.getPropertyValue(`--mdui-breakpoint-${l}`).toLowerCase();return parseFloat(c)},s=l=>{switch(l){case"xs":return"sm";case"sm":return"md";case"md":return"lg";case"lg":return"xl";case"xl":return"xxl"}};return{up(l){return n>=o(l)},down(l){return n<o(l)},only(l){return l==="xxl"?this.up(l):this.up(l)&&this.down(s(l))},not(l){return!this.only(l)},between(l,c){return this.up(l)&&this.down(c)}}},Zc=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-large);
    --z-index: 2200;
    display: none;
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 1;
    width: 22.5rem;
  }
  :host([placement='right']) {
    left: initial;
    right: 0;
  }
  :host([modal]:not([modal='false' i])),
  :host([mobile]) {
    top: 0 !important;
    right: 0;
    bottom: 0 !important;
    width: initial;
    z-index: var(--z-index);
  }
  :host([placement='right'][modal]:not([modal='false' i])),
  :host([placement='right'][mobile]) {
    left: 0;
  }
  :host([contained]:not([contained='false' i])) {
    position: absolute;
  }
  .overlay {
    position: absolute;
    inset: 0;
    z-index: inherit;
    background-color: rgba(var(--mdui-color-scrim), 0.4);
  }
  .panel {
    display: block;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 100%;
    overflow: auto;
    z-index: inherit;
    background-color: rgb(var(--mdui-color-surface));
    box-shadow: var(--mdui-elevation-level0);
  }
  :host([placement='right']) .panel {
    left: initial;
    right: 0;
  }
  :host([mobile]) .panel,
  :host([modal]:not([modal='false' i])) .panel {
    border-radius: 0 var(--shape-corner) var(--shape-corner) 0;
    max-width: 80%;
    width: 22.5rem;
    background-color: rgb(var(--mdui-color-surface-container-low));
    box-shadow: var(--mdui-elevation-level1);
  }
  :host([placement='right'][mobile]) .panel,
  :host([placement='right'][modal]:not([modal='false' i])) .panel {
    border-radius: var(--shape-corner) 0 0 var(--shape-corner);
  }
`;let qe=class extends Xt{constructor(){super(...arguments),this.open=!1,this.modal=!1,this.closeOnEsc=!1,this.closeOnOverlayClick=!1,this.placement="left",this.contained=!1,this.mobile=!1,this.overlayRef=W(),this.panelRef=W(),this.definedController=new Re(this,{needDomReady:!0})}get layoutPlacement(){return this.placement}get lockTarget(){return this.contained||this.isParentLayout?this.parentElement:document.documentElement}get isModal(){return this.mobile||this.modal}async onContainedChange(){await this.definedController.whenDefined(),this.observeResize?.unobserve(),this.setObserveResize()}onPlacementChange(){this.isParentLayout&&this.layoutManager.updateLayout(this)}async onMobileChange(){!this.open||this.isParentLayout||this.contained||(await this.definedController.whenDefined(),this.isModal?(Bn(this,this.lockTarget),await this.getLockTargetAnimate(!1,0)):(Yi(this,this.lockTarget),await this.getLockTargetAnimate(!0,0)))}async onOpenChange(){let e=this.panelRef.value,t=this.overlayRef.value;const i=this.placement==="right",n=He(this,"linear"),o=He(this,"emphasized"),s=(c,u)=>{v(this.layoutManager.getItemsAndMain()).css("transition",qn(c)?null:`all ${c}ms ${u}`)},l=async()=>{const c=[];if(this.isModal?c.push(t,e):this.isParentLayout||c.push(this.lockTarget),this.isParentLayout){const u=this.layoutManager.getItemsAndMain(),h=u.indexOf(this);c.push(...u.slice(h))}!this.isModal&&!c.includes(this)&&c.push(this),await Promise.all(c.map(u=>et(u)))};if(this.open){const c=this.hasUpdated;if(c||(await this.updateComplete,e=this.panelRef.value,t=this.overlayRef.value),c&&!this.emit("open",{cancelable:!0}))return;await this.definedController.whenDefined(),this.style.display="block",this.originalTrigger=document.activeElement,this.isModal&&(this.modalHelper.activate(),this.contained||Bn(this,this.lockTarget)),await l(),requestAnimationFrame(()=>{const p=this.querySelector("[autofocus]");p?p.focus({preventScroll:!0}):e.focus({preventScroll:!0})});const u=lt(this,"long2"),h=[];if(this.isModal?h.push(oe(t,[{opacity:0},{opacity:1,offset:.3},{opacity:1}],{duration:c?u:0,easing:n})):this.isParentLayout||h.push(this.getLockTargetAnimate(!0,c?u:0)),this.isParentLayout&&c&&(s(u,o),this.layoutManager.updateLayout(this)),h.push(oe(this.isModal?e:this,[{transform:`translateX(${i?"":"-"}100%)`},{transform:"translateX(0)"}],{duration:c?u:0,easing:o})),await Promise.all(h),!this.open)return;this.isParentLayout&&c&&s(null),c&&this.emit("opened")}else if(this.hasUpdated){if(!this.emit("close",{cancelable:!0}))return;await this.definedController.whenDefined(),this.isModal&&this.modalHelper.deactivate(),await l();const u=lt(this,"short4"),h=[];if(this.isModal?h.push(oe(t,[{opacity:1},{opacity:0}],{duration:u,easing:n})):this.isParentLayout||h.push(this.getLockTargetAnimate(!1,u)),this.isParentLayout&&(s(u,o),this.layoutManager.updateLayout(this,{width:0})),h.push(oe(this.isModal?e:this,[{transform:"translateX(0)"},{transform:`translateX(${i?"":"-"}100%)`}],{duration:u,easing:o})),await Promise.all(h),this.open)return;this.isParentLayout&&s(null),this.style.display="none",this.isModal&&!this.contained&&Yi(this,this.lockTarget);const p=this.originalTrigger;be(p?.focus)&&setTimeout(()=>p.focus()),this.emit("closed")}}connectedCallback(){super.connectedCallback(),this.modalHelper=new Xs(this),this.definedController.whenDefined().then(()=>{this.setObserveResize()})}disconnectedCallback(){super.disconnectedCallback(),Yi(this,this.lockTarget),this.observeResize?.unobserve()}firstUpdated(e){super.firstUpdated(e),this.addEventListener("keydown",t=>{this.open&&this.closeOnEsc&&t.key==="Escape"&&this.isModal&&(t.stopPropagation(),this.open=!1)})}render(){return m`${se(this.isModal,()=>m`<div
            ${H(this.overlayRef)}
            part="overlay"
            class="overlay"
            @click=${this.onOverlayClick}
          ></div>`)}
      <slot
        ${H(this.panelRef)}
        part="panel"
        class="panel"
        tabindex="0"
      ></slot>`}setObserveResize(){this.observeResize=Ft(this.contained?this.parentElement:document.documentElement,()=>{const e=this.contained?this.parentElement:void 0;this.mobile=Vr(e).down("md"),this.isParentLayout&&this.layoutManager.updateLayout(this,{width:this.isModal?0:void 0})})}onOverlayClick(){this.emit("overlay-click"),this.closeOnOverlayClick&&(this.open=!1)}getLockTargetAnimate(e,t){const i=this.placement==="right"?"paddingRight":"paddingLeft",n=v(this.panelRef.value).innerWidth()+"px";return oe(this.lockTarget,[{[i]:e?0:n},{[i]:e?n:0}],{duration:t,easing:He(this,"emphasized"),fill:"forwards"})}};qe.styles=[j,Zc];a([d({type:Boolean,reflect:!0,converter:$})],qe.prototype,"open",void 0);a([d({type:Boolean,reflect:!0,converter:$})],qe.prototype,"modal",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"close-on-esc"})],qe.prototype,"closeOnEsc",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"close-on-overlay-click"})],qe.prototype,"closeOnOverlayClick",void 0);a([d({reflect:!0})],qe.prototype,"placement",void 0);a([d({type:Boolean,reflect:!0,converter:$})],qe.prototype,"contained",void 0);a([d({type:Boolean,reflect:!0,converter:$})],qe.prototype,"mobile",void 0);a([L("contained",!0)],qe.prototype,"onContainedChange",null);a([L("placement",!0)],qe.prototype,"onPlacementChange",null);a([L("mobile",!0),L("modal",!0)],qe.prototype,"onMobileChange",null);a([L("open")],qe.prototype,"onOpenChange",null);qe=a([M("mdui-navigation-drawer")],qe);const Qc=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-none);
    --z-index: 2000;
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: 0 var(--shape-corner) var(--shape-corner) 0;
    z-index: var(--z-index);
    width: 5rem;
    background-color: rgb(var(--mdui-color-surface));
    padding: 0.375rem 0.75rem;
  }
  :host([contained]:not([contained='false' i])) {
    position: absolute;
  }
  :host([divider]:not([divider='false' i])) {
    border-right: 0.0625rem solid rgb(var(--mdui-color-surface-variant));
    width: 5.0625rem;
  }
  :host([placement='right']) {
    left: initial;
    right: 0;
    border-radius: var(--shape-corner) 0 0 var(--shape-corner);
  }
  :host([placement='right'][divider]:not([divider='false' i])) {
    border-right: none;
    border-left: 0.0625rem solid rgb(var(--mdui-color-surface-variant));
  }
  .top,
  .items,
  .bottom {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }
  .top {
    margin-bottom: 1.75rem;
  }
  .bottom {
    margin-top: 1.75rem;
  }
  ::slotted(mdui-navigation-rail-item),
  ::slotted([slot='top']),
  ::slotted([slot='bottom']) {
    margin-top: 0.375rem;
    margin-bottom: 0.375rem;
  }
  :host([alignment='start']) .top-spacer {
    flex-grow: 0;
  }
  :host([alignment='start']) .bottom-spacer {
    flex-grow: 1;
  }
  :host([alignment='end']) .top-spacer {
    flex-grow: 1;
  }
  :host([alignment='end']) .bottom-spacer {
    flex-grow: 0;
  }
  :host([alignment='center']) {
    justify-content: center;
  }
  :host([alignment='center']) .top,
  :host([alignment='center']) .bottom {
    position: absolute;
  }
  :host([alignment='center']) .top {
    top: 0.375rem;
  }
  :host([alignment='center']) .bottom {
    bottom: 0.375rem;
  }
`;let je=class extends Xt{constructor(){super(...arguments),this.placement="left",this.alignment="start",this.contained=!1,this.divider=!1,this.activeKey=0,this.hasSlotController=new $e(this,"top","bottom"),this.definedController=new Re(this,{relatedElements:["mdui-navigation-rail-item"]}),this.isInitial=!0}get layoutPlacement(){return this.placement}get parentTarget(){return this.contained||this.isParentLayout?this.parentElement:document.body}get isRight(){return this.placement==="right"}get paddingValue(){return["fixed","absolute"].includes(v(this).css("position"))?this.offsetWidth:void 0}async onActiveKeyChange(){await this.definedController.whenDefined();const e=this.items.find(t=>t.key===this.activeKey);this.value=e?.value,this.isInitial||this.emit("change")}async onValueChange(){this.isInitial=!this.hasUpdated,await this.definedController.whenDefined();const e=this.items.find(t=>t.value===this.value);this.activeKey=e?.key??0,this.updateItems()}async onContainedChange(){this.isParentLayout||(await this.definedController.whenDefined(),v(document.body).css({paddingLeft:this.contained||this.isRight?null:this.paddingValue,paddingRight:this.contained||!this.isRight?null:this.paddingValue}),v(this.parentElement).css({paddingLeft:this.contained&&!this.isRight?this.paddingValue:null,paddingRight:this.contained&&this.isRight?this.paddingValue:null}))}async onPlacementChange(){await this.definedController.whenDefined(),this.layoutManager?.updateLayout(this),this.items.forEach(e=>{e.placement=this.placement}),this.isParentLayout||v(this.parentTarget).css({paddingLeft:this.isRight?null:this.paddingValue,paddingRight:this.isRight?this.paddingValue:null})}connectedCallback(){super.connectedCallback(),this.isParentLayout||this.definedController.whenDefined().then(()=>{v(this.parentTarget).css({paddingLeft:this.isRight?null:this.paddingValue,paddingRight:this.isRight?this.paddingValue:null})})}disconnectedCallback(){super.disconnectedCallback(),!this.isParentLayout&&this.definedController.isDefined()&&v(this.parentTarget).css({paddingLeft:this.isRight?void 0:null,paddingRight:this.isRight?null:void 0})}render(){const e=this.hasSlotController.test("top"),t=this.hasSlotController.test("bottom");return m`${se(e,()=>m`<slot name="top" part="top" class="top"></slot>`)}
      <span class="top-spacer"></span>
      <slot
        part="items"
        class="items"
        @slotchange=${this.onSlotChange}
        @click=${this.onClick}
      ></slot>
      <span class="bottom-spacer"></span>
      ${se(t,()=>m`<slot name="bottom" part="bottom" class="bottom"></slot>`)}`}onClick(e){if(e.button)return;const i=e.target.closest("mdui-navigation-rail-item");i&&(this.activeKey=i.key,this.isInitial=!1,this.updateItems())}updateItems(){this.items.forEach(e=>{e.active=this.activeKey===e.key,e.placement=this.placement,e.isInitial=this.isInitial})}async onSlotChange(){await this.definedController.whenDefined(),this.updateItems()}};je.styles=[j,Qc];a([d({reflect:!0})],je.prototype,"value",void 0);a([d({reflect:!0})],je.prototype,"placement",void 0);a([d({reflect:!0})],je.prototype,"alignment",void 0);a([d({type:Boolean,reflect:!0,converter:$})],je.prototype,"contained",void 0);a([d({type:Boolean,reflect:!0,converter:$})],je.prototype,"divider",void 0);a([Y()],je.prototype,"activeKey",void 0);a([Ge({selector:"mdui-navigation-rail-item",flatten:!0})],je.prototype,"items",void 0);a([L("activeKey",!0)],je.prototype,"onActiveKeyChange",null);a([L("value")],je.prototype,"onValueChange",null);a([L("contained",!0)],je.prototype,"onContainedChange",null);a([L("placement",!0)],je.prototype,"onPlacementChange",null);je=a([M("mdui-navigation-rail")],je);const ed=N`
  :host {
    --shape-corner-indicator: var(--mdui-shape-corner-full);
    position: relative;
    z-index: 0;
    width: 100%;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface-variant);
  }
  .container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    height: 3.5rem;
  }
  .container:not(.initial) {
    transition: padding var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
  }
  mdui-ripple {
    z-index: 1;
    width: 3.5rem;
    height: 2rem;
    border-radius: var(--mdui-shape-corner-full);
  }
  .container:not(.has-label) + mdui-ripple {
    height: 3.5rem;
  }
  .indicator {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border-radius: var(--shape-corner-indicator);
    height: 2rem;
    width: 2rem;
  }
  :not(.initial) .indicator {
    transition:
      background-color var(--mdui-motion-duration-short1)
        var(--mdui-motion-easing-standard),
      width var(--mdui-motion-duration-short4)
        var(--mdui-motion-easing-standard),
      height var(--mdui-motion-duration-short4)
        var(--mdui-motion-easing-standard);
  }
  ::slotted([slot='badge']) {
    position: absolute;
    transform: translate(50%, -50%);
  }
  .placement-right::slotted([slot='badge']) {
    transform: translate(-50%, -50%);
  }
  ::slotted([slot='badge'][variant='small']) {
    transform: translate(0.5625rem, -0.5625rem);
  }
  .placement-right::slotted([slot='badge'][variant='small']) {
    transform: translate(-0.5625rem, -0.5625rem);
  }
  .icon,
  .active-icon {
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: 1.5rem;
  }
  .icon mdui-icon,
  .active-icon mdui-icon,
  ::slotted([slot='icon']),
  ::slotted([slot='active-icon']) {
    font-size: inherit;
  }
  .icon {
    display: flex;
  }
  .active-icon {
    display: none;
  }
  .label {
    display: flex;
    align-items: center;
    height: 1rem;
    color: rgb(var(--mdui-color-on-surface-variant));
    margin-top: 0.25rem;
    margin-bottom: 0.25rem;
    font-size: var(--mdui-typescale-label-medium-size);
    font-weight: var(--mdui-typescale-label-medium-weight);
    letter-spacing: var(--mdui-typescale-label-medium-tracking);
    line-height: var(--mdui-typescale-label-medium-line-height);
  }
  :not(.initial) .label {
    transition: opacity var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-linear);
  }
  :host([active]) {
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  :host([active]) .indicator {
    width: 3.5rem;
    background-color: rgb(var(--mdui-color-secondary-container));
  }
  :host([active]) :not(.has-label) .indicator {
    height: 3.5rem;
  }
  :host([active]) .icon,
  :host([active]) .active-icon {
    color: rgb(var(--mdui-color-on-secondary-container));
  }
  :host([active]) .has-active-icon .active-icon {
    display: flex;
  }
  :host([active]) .has-active-icon .icon {
    display: none;
  }
  :host([active]) .label {
    color: rgb(var(--mdui-color-on-surface));
  }
`;let yt=class extends Oi(bt(st(Z))){constructor(){super(...arguments),this.active=!1,this.isInitial=!0,this.placement="left",this.disabled=!1,this.key=Gt(),this.rippleRef=W(),this.hasSlotController=new $e(this,"[default]","active-icon")}get rippleElement(){return this.rippleRef.value}get rippleDisabled(){return this.disabled}get focusElement(){return this.href?this.renderRoot?.querySelector("._a"):this}get focusDisabled(){return this.disabled}render(){const e=this.hasSlotController.test("[default]"),t=$t({container:!0,"has-label":e,"has-active-icon":this.activeIcon||this.hasSlotController.test("active-icon"),initial:this.isInitial});return m`${this.href?this.renderAnchor({part:"container",className:t,content:this.renderInner(e)}):m`<div part="container" class=${t}>
            ${this.renderInner(e)}
          </div>`}
      <mdui-ripple
        .noRipple=${!this.active||this.noRipple}
        ${H(this.rippleRef)}
      ></mdui-ripple>`}renderInner(e){return m`<div part="indicator" class="indicator">
        <slot
          name="badge"
          part="badge"
          class=${ke({badge:!0,"placement-right":this.placement==="right"})}
        ></slot>
        <slot name="active-icon" part="active-icon" class="active-icon">
          ${this.activeIcon?m`<mdui-icon name=${this.activeIcon}></mdui-icon>`:te}
        </slot>
        <slot name="icon" part="icon" class="icon">
          ${this.icon?m`<mdui-icon name=${this.icon}></mdui-icon>`:te}
        </slot>
      </div>
      ${e?m`<slot part="label" class="label"></slot>`:re}`}};yt.styles=[j,ed];a([d({reflect:!0})],yt.prototype,"icon",void 0);a([d({reflect:!0,attribute:"active-icon"})],yt.prototype,"activeIcon",void 0);a([d({reflect:!0})],yt.prototype,"value",void 0);a([d({type:Boolean,reflect:!0,converter:$})],yt.prototype,"active",void 0);a([Y()],yt.prototype,"isInitial",void 0);a([Y()],yt.prototype,"placement",void 0);a([Y()],yt.prototype,"disabled",void 0);yt=a([M("mdui-navigation-rail-item")],yt);let _n=class extends we{render(){return Je('<path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2z"/>')}};_n.styles=Xe;_n=a([M("mdui-icon-circle")],_n);let Nn=class extends we{render(){return Je('<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>')}};Nn.styles=Xe;Nn=a([M("mdui-icon-radio-button-unchecked")],Nn);const td=N`
  :host {
    position: relative;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
    touch-action: manipulation;
    zoom: 1;
    -webkit-user-drag: none;
    border-radius: 0.125rem;
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
    line-height: var(--mdui-typescale-label-large-line-height);
  }
  .icon {
    display: flex;
    position: absolute;
    font-size: 1.5rem;
  }
  :not(.initial) .icon {
    transition-duration: var(--mdui-motion-duration-short4);
    transition-timing-function: var(--mdui-motion-easing-standard);
  }
  .unchecked-icon {
    transition-property: color;
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  :host([hover]) .unchecked-icon,
  :host([focused]) .unchecked-icon,
  :host([pressed]) .unchecked-icon {
    color: rgb(var(--mdui-color-on-surface));
  }
  .checked-icon {
    opacity: 0;
    transform: scale(0.2);
    transition-property: color, opacity, transform;
    color: rgb(var(--mdui-color-primary));
  }
  .icon .i,
  ::slotted([slot='unchecked-icon']),
  ::slotted([slot='checked-icon']) {
    color: inherit;
    font-size: inherit;
  }
  i {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
    border-radius: 50%;
    width: 2.5rem;
    height: 2.5rem;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  .label {
    display: flex;
    width: 100%;
    padding-top: 0.625rem;
    padding-bottom: 0.625rem;
    color: rgb(var(--mdui-color-on-surface));
  }
  .label:not(.initial) {
    transition: color var(--mdui-motion-duration-short4)
      var(--mdui-motion-easing-standard);
  }
  /* 选中状态的图标 */
  :host([checked]:not([checked='false' i])) i {
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-primary);
  }
  :host([checked]:not([checked='false' i])) .icon {
    color: rgb(var(--mdui-color-primary));
  }
  :host([checked]:not([checked='false' i])) .checked-icon {
    opacity: 1;
    transform: scale(0.5);
  }
  /* 验证不通过状态 */
  i.invalid {
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-error);
  }
  i.invalid .icon {
    color: rgb(var(--mdui-color-error));
  }
  .label.invalid {
    color: rgb(var(--mdui-color-error));
  }
  /* 禁用状态的图标 */
  :host([disabled]:not([disabled='false' i])),
  :host([group-disabled]) {
    cursor: default;
    pointer-events: none;
  }
  :host([disabled]:not([disabled='false' i])) .icon,
  :host([group-disabled]) .icon {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
  :host([disabled]:not([disabled='false' i])) .label,
  :host([group-disabled]) .label {
    color: rgba(var(--mdui-color-on-surface), 38%);
  }
`;let it=class extends bt(st(Z)){constructor(){super(...arguments),this.value="",this.disabled=!1,this.checked=!1,this.invalid=!1,this.groupDisabled=!1,this.focusable=!0,this.isInitial=!0,this.rippleRef=W()}get rippleElement(){return this.rippleRef.value}get rippleDisabled(){return this.isDisabled()}get focusElement(){return this}get focusDisabled(){return this.isDisabled()||!this.focusable}onCheckedChange(){this.emit("change")}firstUpdated(e){super.firstUpdated(e),this.addEventListener("click",()=>{this.isDisabled()||(this.checked=!0)})}render(){const e=ke({invalid:this.invalid,initial:this.isInitial});return m`<i part="control" class=${e}>
        <mdui-ripple
          ${H(this.rippleRef)}
          .noRipple=${this.noRipple}
        ></mdui-ripple>
        <slot
          name="unchecked-icon"
          part="unchecked-icon"
          class="icon unchecked-icon"
        >
          ${this.uncheckedIcon?m`<mdui-icon name=${this.uncheckedIcon} class="i"></mdui-icon>`:m`<mdui-icon-radio-button-unchecked
                class="i"
              ></mdui-icon-radio-button-unchecked>`}
        </slot>
        <slot name="checked-icon" part="checked-icon" class="icon checked-icon">
          ${this.checkedIcon?m`<mdui-icon name=${this.checkedIcon} class="i"></mdui-icon>`:m`<mdui-icon-circle class="i"></mdui-icon-circle>`}
        </slot>
      </i>
      <slot part="label" class="label ${e}"></slot>`}isDisabled(){return this.disabled||this.groupDisabled}};it.styles=[j,td];a([d({reflect:!0})],it.prototype,"value",void 0);a([d({type:Boolean,reflect:!0,converter:$})],it.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],it.prototype,"checked",void 0);a([d({reflect:!0,attribute:"unchecked-icon"})],it.prototype,"uncheckedIcon",void 0);a([d({reflect:!0,attribute:"checked-icon"})],it.prototype,"checkedIcon",void 0);a([Y()],it.prototype,"invalid",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"group-disabled"})],it.prototype,"groupDisabled",void 0);a([Y()],it.prototype,"focusable",void 0);a([Y()],it.prototype,"isInitial",void 0);a([L("checked",!0)],it.prototype,"onCheckedChange",null);it=a([M("mdui-radio")],it);const id=N`
  :host {
    display: inline-block;
  }
  fieldset {
    border: none;
    padding: 0;
    margin: 0;
    min-width: 0;
  }
  input {
    position: absolute;
    padding: 0;
    opacity: 0;
    pointer-events: none;
    width: 1.25rem;
    height: 1.25rem;
    margin: 0rem 0rem 0rem 0.625rem;
  }
`;let ot=class extends Z{constructor(){super(...arguments),this.disabled=!1,this.name="",this.value="",this.defaultValue="",this.required=!1,this.invalid=!1,this.isInitial=!0,this.inputRef=W(),this.formController=new Ot(this),this.definedController=new Re(this,{relatedElements:["mdui-radio"]})}get validity(){return this.inputRef.value.validity}get validationMessage(){return this.inputRef.value.validationMessage}get items(){return v(this).find("mdui-radio").get()}get itemsEnabled(){return v(this).find("mdui-radio:not([disabled])").get()}async onValueChange(){this.isInitial=!1,await this.definedController.whenDefined(),this.emit("input"),this.emit("change"),this.updateItems(),this.updateRadioFocusable(),await this.updateComplete;const e=this.formController.getForm();e&&Ce.get(e)?.has(this)?(this.invalid=!1,Ce.get(e).delete(this)):this.invalid=!this.inputRef.value.checkValidity()}async onInvalidChange(){await this.definedController.whenDefined(),this.updateItems()}checkValidity(){const e=this.inputRef.value.checkValidity();return e||this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),e}reportValidity(){return this.invalid=!this.inputRef.value.reportValidity(),this.invalid&&(this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1})||(this.inputRef.value.blur(),this.inputRef.value.focus())),!this.invalid}setCustomValidity(e){this.inputRef.value.setCustomValidity(e),this.invalid=!this.inputRef.value.checkValidity()}render(){return m`<fieldset>
      <input
        ${H(this.inputRef)}
        type="radio"
        class="input"
        name=${q(this.name)}
        value=${q(this.value)}
        .checked=${!!this.value}
        .required=${this.required}
        tabindex="-1"
        @keydown=${this.onKeyDown}
      />
      <slot
        @click=${this.onClick}
        @keydown=${this.onKeyDown}
        @slotchange=${this.onSlotChange}
        @change=${this.onCheckedChange}
      ></slot>
    </fieldset>`}updateRadioFocusable(){const e=this.items,t=e.find(i=>i.checked);t?e.forEach(i=>{i.focusable=i===t}):this.itemsEnabled.forEach((i,n)=>{i.focusable=!n})}async onClick(e){await this.definedController.whenDefined();const i=e.target.closest("mdui-radio");!i||i.disabled||(this.value=i.value,await this.updateComplete,i.focus())}async onKeyDown(e){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))return;e.preventDefault(),await this.definedController.whenDefined();const t=this.itemsEnabled,i=t.find(s=>s.checked)??t[0],n=e.key===" "?0:["ArrowUp","ArrowLeft"].includes(e.key)?-1:1;let o=t.indexOf(i)+n;o<0&&(o=t.length-1),o>t.length-1&&(o=0),this.value=t[o].value,await this.updateComplete,t[o].focus()}async onSlotChange(){await this.definedController.whenDefined(),this.updateItems(),this.updateRadioFocusable()}onCheckedChange(e){e.stopPropagation()}updateItems(){this.items.forEach(e=>{e.checked=e.value===this.value,e.invalid=this.invalid,e.groupDisabled=this.disabled,e.isInitial=this.isInitial})}};ot.styles=[j,id];a([d({type:Boolean,reflect:!0,converter:$})],ot.prototype,"disabled",void 0);a([d({reflect:!0})],ot.prototype,"form",void 0);a([d({reflect:!0})],ot.prototype,"name",void 0);a([d({reflect:!0})],ot.prototype,"value",void 0);a([Jt()],ot.prototype,"defaultValue",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ot.prototype,"required",void 0);a([Y()],ot.prototype,"invalid",void 0);a([L("value",!0)],ot.prototype,"onValueChange",null);a([L("invalid",!0),L("disabled")],ot.prototype,"onInvalidChange",null);ot=a([M("mdui-radio-group")],ot);let fi=class extends Ie{constructor(){super(...arguments),this.defaultValue=[],this.currentHandle="start",this.rippleStartRef=W(),this.rippleEndRef=W(),this.handleStartRef=W(),this.handleEndRef=W(),this.formController=new Ot(this),this._value=[],this.getRippleIndex=()=>this.hoverHandle?this.hoverHandle==="start"?0:1:this.currentHandle==="start"?0:1}get value(){return this._value}set value(e){const t=[...this._value];this._value=[this.fixValue(e[0]),this.fixValue(e[1])],this.requestUpdate("value",t),this.updateComplete.then(()=>{this.updateStyle();const i=this.formController.getForm();i&&Ce.get(i)?.has(this)?(this.invalid=!1,Ce.get(i).delete(this)):this.invalid=!this.inputRef.value.checkValidity()})}get rippleElement(){return[this.rippleStartRef.value,this.rippleEndRef.value]}connectedCallback(){super.connectedCallback(),this.value.length||(this.value=[this.min,this.max]),this.value[0]=this.fixValue(this.value[0]),this.value[1]=this.fixValue(this.value[1]),this.defaultValue.length||(this.defaultValue=[...this.value])}firstUpdated(e){super.firstUpdated(e);const t=o=>{const s=v(this),l=parseFloat(s.css("padding-left")),c=parseFloat(s.css("padding-right")),u=(o.offsetX-l)/(this.clientWidth-l-c),h=(this.max-this.min)*u+this.min,p=(this.value[1]-this.value[0])/2+this.value[0];return h>p?"end":"start"},i=()=>{this.disabled||(this.labelVisible=!0)},n=()=>{this.disabled||(this.labelVisible=!1)};this.addEventListener("touchstart",i),this.addEventListener("mousedown",i),this.addEventListener("touchend",n),this.addEventListener("mouseup",n),this.addEventListener("pointerdown",o=>{this.currentHandle=t(o)}),this.addEventListener("pointermove",o=>{const s=t(o);this.hoverHandle!==s&&(this.endHover(o),this.hoverHandle=s,this.startHover(o))}),this.updateStyle()}render(){return m`<label class=${ke({invalid:this.invalid})}>
      <input
        ${H(this.inputRef)}
        type="range"
        step=${this.step}
        min=${this.min}
        max=${this.max}
        ?disabled=${this.disabled}
        @input=${this.onInput}
        @change=${this.onChange}
      />
      <div part="track-inactive" class="track-inactive"></div>
      <div
        ${H(this.trackActiveRef)}
        part="track-active"
        class="track-active"
      ></div>
      <div
        ${H(this.handleStartRef)}
        part="handle"
        class="handle start"
        style=${It({"z-index":this.currentHandle==="start"?"2":"1"})}
      >
        <div class="elevation"></div>
        <mdui-ripple
          ${H(this.rippleStartRef)}
          .noRipple=${this.noRipple}
        ></mdui-ripple>
        ${this.renderLabel(this.value[0])}
      </div>
      <div
        ${H(this.handleEndRef)}
        part="handle"
        class="handle end"
        style=${It({"z-index":this.currentHandle==="end"?"2":"1"})}
      >
        <div class="elevation"></div>
        <mdui-ripple
          ${H(this.rippleEndRef)}
          .noRipple=${this.noRipple}
        ></mdui-ripple>
        ${this.renderLabel(this.value[1])}
      </div>
      ${se(this.tickmarks,()=>$i(this.getCandidateValues(),e=>m`<div
              part="tickmark"
              class="tickmark ${ke({active:e>this.value[0]&&e<this.value[1]})}"
              style="${It({left:`${(e-this.min)/this.max*100}%`,display:e===this.value[0]||e===this.value[1]?"none":"block"})}"
            ></div>`))}
    </label>`}updateStyle(){const e=n=>(n-this.min)/(this.max-this.min)*100,t=e(this.value[0]),i=e(this.value[1]);this.trackActiveRef.value.style.width=`${i-t}%`,this.trackActiveRef.value.style.left=`${t}%`,this.handleStartRef.value.style.left=`${t}%`,this.handleEndRef.value.style.left=`${i}%`}onInput(){const e=this.currentHandle==="start",t=parseFloat(this.inputRef.value.value),i=this.value[0],n=this.value[1],o=()=>{this.updateStyle()};e?t<=n?(this.value=[t,n],o()):i!==n&&(this.value=[n,n],o()):t>=i?(this.value=[i,t],o()):i!==n&&(this.value=[i,i],o())}};fi.styles=[Ie.styles];a([Jt()],fi.prototype,"defaultValue",void 0);a([Y()],fi.prototype,"currentHandle",void 0);a([d({type:Array,attribute:!1})],fi.prototype,"value",null);fi=a([M("mdui-range-slider")],fi);const rd=N`
  :host {
    position: relative;
    display: inline-flex;
    flex-grow: 1;
    flex-shrink: 0;
    float: left;
    height: 100%;
    overflow: hidden;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    border: 0.0625rem solid rgb(var(--mdui-color-outline));
  }
  .button {
    width: 100%;
    padding: 0rem 0.75rem;
  }
  :host([invalid]) {
    color: rgb(var(--mdui-color-error));
    border-color: rgb(var(--mdui-color-error));
  }
  :host([invalid]) .button {
    background-color: rgb(var(--mdui-color-error-container));
  }
  :host([selected]) {
    color: rgb(var(--mdui-color-on-secondary-container));
    background-color: rgb(var(--mdui-color-secondary-container));
    --mdui-comp-ripple-state-layer-color: var(
      --mdui-color-on-secondary-container
    );
  }
  :host([disabled]:not([disabled='false' i])),
  :host([group-disabled]) {
    cursor: default;
    pointer-events: none;
    color: rgba(var(--mdui-color-on-surface), 38%);
    border-color: rgba(var(--mdui-color-on-surface), 12%);
  }
  :host([loading]:not([loading='false' i])) {
    cursor: default;
    pointer-events: none;
  }
  :host(:not(.mdui-segmented-button-first)) {
    margin-left: -0.0625rem;
  }
  :host(.mdui-segmented-button-first) {
    border-radius: var(--shape-corner) 0 0 var(--shape-corner);
  }
  :host(.mdui-segmented-button-last) {
    border-radius: 0 var(--shape-corner) var(--shape-corner) 0;
  }
  .icon,
  .end-icon,
  .selected-icon {
    display: inline-flex;
    font-size: 1.28571429em;
  }
  .icon .i,
  .end-icon .i,
  .selected-icon .i,
  ::slotted([slot='icon']),
  ::slotted([slot='end-icon']),
  ::slotted([slot='selected-icon']) {
    font-size: inherit;
  }
  mdui-circular-progress {
    width: 1.125rem;
    height: 1.125rem;
  }
  :host([disabled]:not([disabled='false' i])) mdui-circular-progress {
    opacity: 0.38;
  }
  .label {
    display: inline-flex;
  }
  .has-icon .label {
    padding-left: 0.5rem;
  }
  .has-end-icon .label {
    padding-right: 0.5rem;
  }
`;let St=class extends ge{constructor(){super(...arguments),this.selected=!1,this.invalid=!1,this.groupDisabled=!1,this.key=Gt(),this.rippleRef=W(),this.hasSlotController=new $e(this,"[default]","icon","end-icon")}get rippleElement(){return this.rippleRef.value}get rippleDisabled(){return this.isDisabled()||this.loading}get focusDisabled(){return this.isDisabled()||this.loading}render(){const e=$t({button:!0,"has-icon":this.icon||this.selected||this.loading||this.hasSlotController.test("icon"),"has-end-icon":this.endIcon||this.hasSlotController.test("end-icon")});return m`<mdui-ripple
        ${H(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      ${this.isButton()?this.renderButton({className:e,part:"button",content:this.renderInner()}):this.isDisabled()||this.loading?m`<span part="button" class="_a ${e}">
              ${this.renderInner()}
            </span>`:this.renderAnchor({className:e,part:"button",content:this.renderInner()})}`}isDisabled(){return this.disabled||this.groupDisabled}renderIcon(){return this.loading?this.renderLoading():this.selected?m`<slot
        name="selected-icon"
        part="selected-icon"
        class="selected-icon"
      >
        ${this.selectedIcon?m`<mdui-icon name=${this.selectedIcon} class="i"></mdui-icon>`:m`<mdui-icon-check class="i"></mdui-icon-check>`}
      </slot>`:m`<slot name="icon" part="icon" class="icon">
      ${this.icon?m`<mdui-icon name=${this.icon} class="i"></mdui-icon>`:te}
    </slot>`}renderLabel(){return this.hasSlotController.test("[default]")?m`<slot part="label" class="label"></slot>`:te}renderEndIcon(){return m`<slot name="end-icon" part="end-icon" class="end-icon">
      ${this.endIcon?m`<mdui-icon name=${this.endIcon} class="i"></mdui-icon>`:te}
    </slot>`}renderInner(){return[this.renderIcon(),this.renderLabel(),this.renderEndIcon()]}};St.styles=[ge.styles,rd];a([d({reflect:!0})],St.prototype,"icon",void 0);a([d({reflect:!0,attribute:"end-icon"})],St.prototype,"endIcon",void 0);a([d({reflect:!0,attribute:"selected-icon"})],St.prototype,"selectedIcon",void 0);a([d({type:Boolean,reflect:!0,converter:$})],St.prototype,"selected",void 0);a([d({type:Boolean,reflect:!0,converter:$})],St.prototype,"invalid",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"group-disabled"})],St.prototype,"groupDisabled",void 0);St=a([M("mdui-segmented-button")],St);const nd=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-full);
    position: relative;
    display: inline-flex;
    vertical-align: middle;
    height: 2.5rem;
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
    line-height: var(--mdui-typescale-label-large-line-height);
    color: rgb(var(--mdui-color-on-surface));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  :host([full-width]:not([full-width='false' i])) {
    display: flex;
    flex-wrap: nowrap;
  }
  input,
  select {
    position: absolute;
    width: 100%;
    height: 100%;
    padding: 0;
    opacity: 0;
    pointer-events: none;
  }
`;let Ee=class extends Z{constructor(){super(...arguments),this.fullWidth=!1,this.disabled=!1,this.required=!1,this.name="",this.value="",this.defaultValue="",this.selectedKeys=[],this.invalid=!1,this.isInitial=!0,this.inputRef=W(),this.formController=new Ot(this),this.definedController=new Re(this,{relatedElements:["mdui-segmented-button"]})}get validity(){return this.inputRef.value.validity}get validationMessage(){return this.inputRef.value.validationMessage}get items(){return v(this).find("mdui-segmented-button").get()}get itemsEnabled(){return v(this).find("mdui-segmented-button:not([disabled])").get()}get isSingle(){return this.selects==="single"}get isMultiple(){return this.selects==="multiple"}get isSelectable(){return this.isSingle||this.isMultiple}async onSelectsChange(){this.isSelectable?this.isSingle&&this.setSelectedKeys(this.selectedKeys.slice(0,1)):this.setSelectedKeys([]),await this.onSelectedKeysChange()}async onSelectedKeysChange(){await this.definedController.whenDefined();const e=this.itemsEnabled.filter(i=>this.selectedKeys.includes(i.key)).map(i=>i.value),t=this.isMultiple?e:e[0]||"";this.setValue(t),this.isInitial||this.emit("change")}async onValueChange(){if(this.isInitial=!this.hasUpdated,await this.definedController.whenDefined(),!this.isSelectable){this.updateItems();return}const e=(this.isSingle?[this.value]:ye(this.value)?[this.value]:this.value).filter(t=>t);if(!e.length)this.setSelectedKeys([]);else if(this.isSingle){const t=this.itemsEnabled.find(i=>i.value===e[0]);this.setSelectedKeys(t?[t.key]:[])}else this.isMultiple&&this.setSelectedKeys(this.itemsEnabled.filter(t=>e.includes(t.value)).map(t=>t.key));if(this.updateItems(),!this.isInitial){const t=this.formController.getForm();t&&Ce.get(t)?.has(this)?(this.invalid=!1,Ce.get(t).delete(this)):this.invalid=!this.inputRef.value.checkValidity()}}async onInvalidChange(){await this.definedController.whenDefined(),this.updateItems()}connectedCallback(){super.connectedCallback(),this.value=this.isMultiple&&ye(this.value)?this.value?[this.value]:[]:this.value,this.defaultValue=this.selects==="multiple"?[]:""}checkValidity(){const e=this.inputRef.value.checkValidity();return e||this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),e}reportValidity(){return this.invalid=!this.inputRef.value.reportValidity(),this.invalid&&(this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1})||(this.inputRef.value.blur(),this.inputRef.value.focus())),!this.invalid}setCustomValidity(e){this.inputRef.value.setCustomValidity(e),this.invalid=!this.inputRef.value.checkValidity()}render(){return m`${se(this.isSelectable&&this.isSingle,()=>m`<input
            ${H(this.inputRef)}
            type="radio"
            name=${q(this.name)}
            value="1"
            .disabled=${this.disabled}
            .required=${this.required}
            .checked=${!!this.value}
            tabindex="-1"
            @keydown=${this.onInputKeyDown}
          />`)}${se(this.isSelectable&&this.isMultiple,()=>m`<select
            ${H(this.inputRef)}
            name=${q(this.name)}
            .disabled=${this.disabled}
            .required=${this.required}
            multiple
            tabindex="-1"
            @keydown=${this.onInputKeyDown}
          >
            ${$i(this.value,e=>m`<option selected value=${e}></option>`)}
          </select>`)}<slot @slotchange=${this.onSlotChange} @click=${this.onClick}></slot>`}selectOne(e){if(this.isMultiple){const t=[...this.selectedKeys];t.includes(e.key)?t.splice(t.indexOf(e.key),1):t.push(e.key),this.setSelectedKeys(t)}this.isSingle&&(this.selectedKeys.includes(e.key)?this.setSelectedKeys([]):this.setSelectedKeys([e.key])),this.isInitial=!1,this.updateItems()}async onClick(e){if(e.button)return;await this.definedController.whenDefined();const i=e.target.closest("mdui-segmented-button");!i||i.disabled||this.isSelectable&&i.value&&this.selectOne(i)}async onInputKeyDown(e){if(["Enter"," "].includes(e.key)){if(e.preventDefault(),await this.definedController.whenDefined(),this.isSingle){const t=e.target;t.checked=!t.checked,this.selectOne(this.itemsEnabled[0]),this.itemsEnabled[0].focus()}this.isMultiple&&(this.selectOne(this.itemsEnabled[0]),this.itemsEnabled[0].focus())}}async onSlotChange(){await this.definedController.whenDefined(),this.updateItems(!0)}setSelectedKeys(e){di(this.selectedKeys,e)||(this.selectedKeys=e)}setValue(e){this.isSingle?this.value=e:di(this.value,e)||(this.value=e)}updateItems(e=!1){const t=this.items;t.forEach((i,n)=>{i.invalid=this.invalid,i.groupDisabled=this.disabled,i.selected=this.selectedKeys.includes(i.key),e&&(i.classList.toggle("mdui-segmented-button-first",n===0),i.classList.toggle("mdui-segmented-button-last",n===t.length-1))})}};Ee.styles=[j,nd];a([d({type:Boolean,reflect:!0,converter:$,attribute:"full-width"})],Ee.prototype,"fullWidth",void 0);a([d({reflect:!0})],Ee.prototype,"selects",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ee.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ee.prototype,"required",void 0);a([d({reflect:!0})],Ee.prototype,"form",void 0);a([d({reflect:!0})],Ee.prototype,"name",void 0);a([d()],Ee.prototype,"value",void 0);a([Jt()],Ee.prototype,"defaultValue",void 0);a([Y()],Ee.prototype,"selectedKeys",void 0);a([Y()],Ee.prototype,"invalid",void 0);a([L("selects",!0)],Ee.prototype,"onSelectsChange",null);a([L("selectedKeys",!0)],Ee.prototype,"onSelectedKeysChange",null);a([L("value")],Ee.prototype,"onValueChange",null);a([L("invalid",!0),L("disabled")],Ee.prototype,"onInvalidChange",null);Ee=a([M("mdui-segmented-button-group")],Ee);const od=N`
  :host {
    display: inline-block;
    width: 100%;
  }
  .hidden-input {
    display: none;
  }
  .text-field {
    cursor: pointer;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    margin: -0.5rem -0.25rem;
    min-height: 2.5rem;
  }
  :host([variant='filled'][label]) .chips {
    margin: 0rem -0.25rem -1rem -0.25rem;
  }
  .chip {
    margin: 0.25rem;
  }
  mdui-menu {
    max-width: none;
  }
`;let ae=class extends st(Z){constructor(){super(...arguments),this.variant="filled",this.multiple=!1,this.name="",this.value="",this.defaultValue="",this.clearable=!1,this.placement="auto",this.endAligned=!1,this.readonly=!1,this.disabled=!1,this.required=!1,this.invalid=!1,this.menuRef=W(),this.textFieldRef=W(),this.hiddenInputRef=W(),this.formController=new Ot(this),this.hasSlotController=new $e(this,"icon","end-icon","error-icon","prefix","suffix","clear-button","clear-icon","helper"),this.definedController=new Re(this,{relatedElements:["mdui-menu-item"]})}get validity(){return this.hiddenInputRef.value.validity}get validationMessage(){return this.hiddenInputRef.value.validationMessage}get focusElement(){return this.textFieldRef.value}get focusDisabled(){return this.disabled}connectedCallback(){super.connectedCallback(),this.value=this.multiple&&ye(this.value)?this.value?[this.value]:[]:this.value,this.defaultValue=this.multiple?[]:"",this.definedController.whenDefined().then(()=>{this.requestUpdate()}),this.updateComplete.then(()=>{this.observeResize=Ft(this.textFieldRef.value,()=>this.resizeMenu())})}disconnectedCallback(){super.disconnectedCallback(),this.observeResize?.unobserve()}checkValidity(){const e=this.hiddenInputRef.value.checkValidity();return e||this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),e}reportValidity(){return this.invalid=!this.hiddenInputRef.value.reportValidity(),this.invalid&&(this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),this.focus()),!this.invalid}setCustomValidity(e){this.hiddenInputRef.value.setCustomValidity(e),this.invalid=!this.hiddenInputRef.value.checkValidity()}render(){const e=this.multiple?!!this.value.length:!!this.value;return m`${this.multiple?m`<select
            ${H(this.hiddenInputRef)}
            class="hidden-input"
            name=${q(this.name)}
            value=${q(this.value)}
            .required=${this.required}
            .disabled=${this.disabled}
            multiple
            tabindex="-1"
          >
            ${$i(this.value,t=>m`<option selected value=${t}></option>`)}
          </select>`:m`<input
            ${H(this.hiddenInputRef)}
            type="radio"
            class="hidden-input"
            name=${q(this.name)}
            value=${q(this.value)}
            .required=${this.required}
            .disabled=${this.disabled}
            .checked=${e}
            tabindex="-1"
          />`}
      <mdui-dropdown
        .stayOpenOnClick=${this.multiple}
        .disabled=${this.readonly||this.disabled}
        .placement=${this.placement==="top"?"top-start":this.placement==="bottom"?"bottom-start":"auto"}
        @open=${this.onDropdownOpen}
        @close=${this.onDropdownClose}
      >
        <mdui-text-field
          ${H(this.textFieldRef)}
          slot="trigger"
          part="text-field"
          class="text-field"
          exportparts=${["container","icon","end-icon","error-icon","prefix","suffix","label","input","clear-button","clear-icon","supporting","helper","error"].map(t=>`${t}:text-field__${t}`).join(",")}
          readonly
          .readonlyButClearable=${!0}
          .variant=${this.variant}
          .name=${this.name}
          .value=${this.multiple?this.value.length?" ":"":this.getMenuItemLabelByValue(this.value)}
          .label=${this.label}
          .placeholder=${this.placeholder}
          .helper=${this.helper}
          .error=${this.hiddenInputRef.value?.validationMessage}
          .clearable=${this.clearable}
          .clearIcon=${this.clearIcon}
          .endAligned=${this.endAligned}
          .prefix=${this.prefix}
          .suffix=${this.suffix}
          .icon=${this.icon}
          .endIcon=${this.endIcon}
          .errorIcon=${this.errorIcon}
          .form=${this.form}
          .disabled=${this.disabled}
          .required=${this.required}
          .invalidStyle=${this.invalid}
          @clear=${this.onClear}
          @change=${t=>t.stopPropagation()}
          @keydown=${this.onTextFieldKeyDown}
        >
          ${$i(["icon","end-icon","error-icon","prefix","suffix","clear-button","clear-icon","helper"],t=>this.hasSlotController.test(t)?m`<slot name=${t} slot=${t}></slot>`:re)}
          ${se(this.multiple&&this.value.length,()=>m`<div slot="input" class="chips" part="chips">
                ${$i(this.value,t=>m`<mdui-chip
                      class="chip"
                      part="chip"
                      exportparts=${["button","label","delete-icon"].map(i=>`${i}:chip__${i}`).join(",")}
                      variant="input"
                      deletable
                      tabindex="-1"
                      @delete=${()=>this.onDeleteOneValue(t)}
                    >
                      ${this.getMenuItemLabelByValue(t)}
                    </mdui-chip>`)}
              </div>`)}
        </mdui-text-field>
        <mdui-menu
          ${H(this.menuRef)}
          part="menu"
          .selects=${this.multiple?"multiple":"single"}
          .value=${this.value}
          @change=${this.onValueChange}
        >
          <slot></slot>
        </mdui-menu>
      </mdui-dropdown>`}getMenuItemLabelByValue(e){return this.menuItems.length&&this.menuItems.find(t=>t.value===e)?.textContent?.trim()||e}resizeMenu(){this.menuRef.value.style.width=`${this.textFieldRef.value.clientWidth}px`}async onDropdownOpen(){this.textFieldRef.value.focusedStyle=!0}onDropdownClose(){this.textFieldRef.value.focusedStyle=!1,(this.contains(document.activeElement)||this.contains(document.activeElement?.assignedSlot??null))&&setTimeout(()=>{this.focus()})}async onValueChange(e){const t=e.target;this.value=this.multiple?t.value.map(n=>n??""):t.value??"",await this.updateComplete;const i=this.formController.getForm();i&&Ce.get(i)?.has(this)?(this.invalid=!1,Ce.get(i).delete(this)):this.invalid=!this.hiddenInputRef.value.checkValidity()}onDeleteOneValue(e){const t=[...this.value];t.includes(e)&&t.splice(t.indexOf(e),1),this.value=t}onClear(){this.value=this.multiple?[]:""}onTextFieldKeyDown(e){e.key==="Enter"&&(e.preventDefault(),this.textFieldRef.value.click())}};ae.styles=[j,od];a([d({reflect:!0})],ae.prototype,"variant",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ae.prototype,"multiple",void 0);a([d({reflect:!0})],ae.prototype,"name",void 0);a([d()],ae.prototype,"value",void 0);a([Jt()],ae.prototype,"defaultValue",void 0);a([d({reflect:!0})],ae.prototype,"label",void 0);a([d({reflect:!0})],ae.prototype,"placeholder",void 0);a([d({reflect:!0})],ae.prototype,"helper",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ae.prototype,"clearable",void 0);a([d({reflect:!0,attribute:"clear-icon"})],ae.prototype,"clearIcon",void 0);a([d({reflect:!0})],ae.prototype,"placement",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"end-aligned"})],ae.prototype,"endAligned",void 0);a([d({reflect:!0})],ae.prototype,"prefix",void 0);a([d({reflect:!0})],ae.prototype,"suffix",void 0);a([d({reflect:!0})],ae.prototype,"icon",void 0);a([d({reflect:!0,attribute:"end-icon"})],ae.prototype,"endIcon",void 0);a([d({reflect:!0,attribute:"error-icon"})],ae.prototype,"errorIcon",void 0);a([d({reflect:!0})],ae.prototype,"form",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ae.prototype,"readonly",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ae.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ae.prototype,"required",void 0);a([Y()],ae.prototype,"invalid",void 0);a([Ge({flatten:!0,selector:"mdui-menu-item"})],ae.prototype,"menuItems",void 0);ae=a([M("mdui-select")],ae);const sd=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-extra-small);
    --z-index: 2400;
    position: fixed;
    z-index: var(--z-index);
    display: none;
    align-items: center;
    flex-wrap: wrap;
    border-radius: var(--shape-corner);
    transform: scaleY(0);
    transition: transform 0ms var(--mdui-motion-easing-linear)
      var(--mdui-motion-duration-short4);
    min-width: 20rem;
    max-width: 36rem;
    padding: 0.25rem 0rem;
    box-shadow: var(--mdui-elevation-level3);
    background-color: rgb(var(--mdui-color-inverse-surface));
    color: rgb(var(--mdui-color-inverse-on-surface));
    font-size: var(--mdui-typescale-body-medium-size);
    font-weight: var(--mdui-typescale-body-medium-weight);
    letter-spacing: var(--mdui-typescale-body-medium-tracking);
    line-height: var(--mdui-typescale-body-medium-line-height);
  }
  :host([placement^='top']) {
    transform-origin: top;
  }
  :host([placement^='bottom']) {
    transform-origin: bottom;
  }
  :host([placement='top-start']:not([mobile])),
  :host([placement='bottom-start']:not([mobile])) {
    left: 1rem;
  }
  :host([placement='top-end']:not([mobile])),
  :host([placement='bottom-end']:not([mobile])) {
    right: 1rem;
  }
  :host([placement='top']:not([mobile])),
  :host([placement='bottom']:not([mobile])) {
    left: 50%;
    transform: scaleY(0) translateX(-50%);
  }
  :host([mobile]) {
    min-width: 0;
    left: 1rem;
    right: 1rem;
  }
  :host([open]) {
    transform: scaleY(1);
    transition:
      top var(--mdui-motion-duration-short4) var(--mdui-motion-easing-standard),
      bottom var(--mdui-motion-duration-short4)
        var(--mdui-motion-easing-standard),
      transform var(--mdui-motion-duration-medium4)
        var(--mdui-motion-easing-emphasized-decelerate);
  }
  :host([placement='top'][open]:not([mobile])),
  :host([placement='bottom'][open]:not([mobile])) {
    transform: scaleY(1) translateX(-50%);
  }
  .message {
    display: block;
    margin: 0.625rem 1rem;
  }
  :host([message-line='1']) .message {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  :host([message-line='2']) .message {
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  .action-group {
    display: flex;
    align-items: center;
    margin-left: auto;
    padding-right: 0.5rem;
  }
  .action,
  .close-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .action {
    color: rgb(var(--mdui-color-inverse-primary));
    font-size: var(--mdui-typescale-label-large-size);
    font-weight: var(--mdui-typescale-label-large-weight);
    letter-spacing: var(--mdui-typescale-label-large-tracking);
  }
  .action mdui-button,
  ::slotted(mdui-button[slot='action'][variant='text']),
  ::slotted(mdui-button[slot='action'][variant='outlined']) {
    color: inherit;
    font-size: inherit;
    font-weight: inherit;
    letter-spacing: inherit;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-inverse-primary);
  }
  .action mdui-button::part(button) {
    padding: 0rem 0.5rem;
  }
  .close-button {
    margin: 0rem -0.25rem 0rem 0.25rem;
    font-size: 1.5rem;
    color: rgb(var(--mdui-color-inverse-on-surface));
  }
  .close-button mdui-button-icon,
  ::slotted(mdui-button-icon[slot='close-button'][variant='standard']),
  ::slotted(mdui-button-icon[slot='close-button'][variant='outlined']) {
    font-size: inherit;
    color: inherit;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-inverse-on-surface);
  }
  .close-button .i,
  ::slotted([slot='close-icon']) {
    font-size: inherit;
  }
`,wt=[];let mn=!1,Te=class extends Z{constructor(){super(),this.open=!1,this.placement="bottom",this.actionLoading=!1,this.closeable=!1,this.autoCloseDelay=5e3,this.closeOnOutsideClick=!1,this.mobile=!1,this.onDocumentClick=this.onDocumentClick.bind(this)}async onOpenChange(){const e=He(this,"linear"),t=Array.from(this.renderRoot.querySelectorAll(".message, .action-group"));if(this.open){const i=this.hasUpdated;if(i||await this.updateComplete,i&&!this.emit("open",{cancelable:!0}))return;window.clearTimeout(this.closeTimeout),this.autoCloseDelay&&(this.closeTimeout=window.setTimeout(()=>{this.open=!1},this.autoCloseDelay)),this.style.display="flex",await Promise.all([et(this),...t.map(o=>et(o))]),wt.push({height:this.clientHeight,snackbar:this}),await this.reorderStack(this);const n=lt(this,"medium4");await Promise.all([oe(this,[{opacity:0},{opacity:1,offset:.5},{opacity:1}],{duration:i?n:0,easing:e,fill:"forwards"}),...t.map(o=>oe(o,[{opacity:0},{opacity:0,offset:.2},{opacity:1,offset:.8},{opacity:1}],{duration:i?n:0,easing:e}))]),i&&this.emit("opened");return}if(!this.open&&this.hasUpdated){if(!this.emit("close",{cancelable:!0}))return;window.clearTimeout(this.closeTimeout),await Promise.all([et(this),...t.map(s=>et(s))]);const n=lt(this,"short4");await Promise.all([oe(this,[{opacity:1},{opacity:0}],{duration:n,easing:e,fill:"forwards"}),...t.map(s=>oe(s,[{opacity:1},{opacity:0,offset:.75},{opacity:0}],{duration:n,easing:e}))]),this.style.display="none",this.emit("closed");const o=wt.findIndex(s=>s.snackbar===this);wt.splice(o,1),wt[o]&&await this.reorderStack(wt[o].snackbar);return}}async onStackChange(){await this.reorderStack(this)}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onDocumentClick),this.mobile=Vr().down("sm"),this.observeResize=Ft(document.documentElement,async()=>{const e=Vr().down("sm");this.mobile!==e&&(this.mobile=e,mn||(mn=!0,await this.reorderStack(),mn=!1))})}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentClick),window.clearTimeout(this.closeTimeout),this.open&&(this.open=!1),this.observeResize?.unobserve()}render(){return m`<slot part="message" class="message"></slot>
      <div class="action-group">
        <slot
          name="action"
          part="action"
          class="action"
          @click=${this.onActionClick}
        >
          ${this.action?m`<mdui-button variant="text" loading=${this.actionLoading}>
                ${this.action}
              </mdui-button>`:te}
        </slot>
        ${se(this.closeable,()=>m`<slot
              name="close-button"
              part="close-button"
              class="close-button"
              @click=${this.onCloseClick}
            >
              <mdui-button-icon>
                <slot name="close-icon" part="close-icon">
                  ${this.closeIcon?m`<mdui-icon
                        name=${this.closeIcon}
                        class="i"
                      ></mdui-icon>`:m`<mdui-icon-clear class="i"></mdui-icon-clear>`}
                </slot>
              </mdui-button-icon>
            </slot>`)}
      </div>`}async reorderStack(e){const t=e?wt.findIndex(i=>i.snackbar===e):0;for(let i=t;i<wt.length;i++){const o=wt[i].snackbar;this.mobile?["top","bottom"].forEach(s=>{if(o.placement.startsWith(s)){const l=wt.filter((u,h)=>h<i&&u.snackbar.placement.startsWith(s)),c=l.reduce((u,h)=>u+h.height,0);o.style[s]=`calc(${c}px + ${l.length+1}rem)`,o.style[s==="top"?"bottom":"top"]="auto"}}):["top","top-start","top-end","bottom","bottom-start","bottom-end"].forEach(s=>{if(o.placement===s){const l=wt.filter((u,h)=>h<i&&u.snackbar.placement===s),c=l.reduce((u,h)=>u+h.height,0);o.style[s.startsWith("top")?"top":"bottom"]=`calc(${c}px + ${l.length+1}rem)`,o.style[s.startsWith("top")?"bottom":"top"]="auto"}})}}onDocumentClick(e){if(!this.open||!this.closeOnOutsideClick)return;const t=e.target;!this.contains(t)&&this!==t&&(this.open=!1)}onActionClick(e){e.stopPropagation(),this.emit("action-click")}onCloseClick(){this.open=!1}};Te.styles=[j,sd];a([d({type:Boolean,reflect:!0,converter:$})],Te.prototype,"open",void 0);a([d({reflect:!0})],Te.prototype,"placement",void 0);a([d({reflect:!0,attribute:"action"})],Te.prototype,"action",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"action-loading"})],Te.prototype,"actionLoading",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Te.prototype,"closeable",void 0);a([d({reflect:!0,attribute:"close-icon"})],Te.prototype,"closeIcon",void 0);a([d({type:Number,reflect:!0,attribute:"message-line"})],Te.prototype,"messageLine",void 0);a([d({type:Number,reflect:!0,attribute:"auto-close-delay"})],Te.prototype,"autoCloseDelay",void 0);a([d({type:Boolean,reflect:!0,attribute:"close-on-outside-click",converter:$})],Te.prototype,"closeOnOutsideClick",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Te.prototype,"mobile",void 0);a([L("open")],Te.prototype,"onOpenChange",null);a([L("placement",!0),L("messageLine",!0)],Te.prototype,"onStackChange",null);Te=a([M("mdui-snackbar")],Te);let zn=class extends we{render(){return Je('<path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"/>')}};zn.styles=Xe;zn=a([M("mdui-icon-expand-more")],zn);const ad=N`
  :host {
    display: inline-flex;
    gap: var(--gap);
    --gap: 0.125rem;
    --mdui-comp-button-width: 3rem;
    --mdui-comp-button-icon: 1.375rem;
    --mdui-comp-button-trailing-padding: 0.75rem;
    --inner-corner: 0.25rem;
    --mdui-comp-button-active: 0.75rem;
  }
  :host([size='extra-small']) {
    --mdui-comp-button-width: 3rem;
    --mdui-comp-button-icon: 1.375rem;
    --mdui-comp-button-trailing-padding: 0.625rem;
    --inner-corner: 0.25rem;
    --mdui-comp-button-active: 0.5rem;
  }
  :host([size='medium']) {
    --mdui-comp-button-width: 3.5rem;
    --mdui-comp-button-icon: 1.625rem;
    --mdui-comp-button-trailing-padding: 1.5rem;
    --inner-corner: 0.25rem;
    --mdui-comp-button-active: 0.75rem;
  }
  :host([size='large']) {
    --mdui-comp-button-width: 6rem;
    --mdui-comp-button-icon: 2.375rem;
    --mdui-comp-button-trailing-padding: 3rem;
    --inner-corner: 0.5rem;
    --mdui-comp-button-active: 1.25rem;
  }
  :host([size='extra-large']) {
    --mdui-comp-button-width: 8.5rem;
    --mdui-comp-button-icon: 3.125rem;
    --mdui-comp-button-trailing-padding: 4rem;
    --inner-corner: 0.75rem;
    --mdui-comp-button-active: 1.25rem;
  }
  mdui-button,
  mdui-button-icon {
    --mdui-comp-button-inner: var(--inner-corner);
    border-radius: calc(var(--button-height) / 2);
  }
  mdui-button {
    border-start-end-radius: var(--mdui-comp-button-inner);
    border-end-end-radius: var(--mdui-comp-button-inner);
  }
  mdui-button::part(button) {
    padding-inline-end: var(--mdui-comp-button-trailing-padding);
  }
  mdui-button-icon {
    --icon-size: var(--mdui-comp-button-icon);
    width: var(--mdui-comp-button-width);
    border-start-start-radius: var(--mdui-comp-button-inner);
    border-end-start-radius: var(--mdui-comp-button-inner);
  }
  mdui-button:is([hover], [pressed], :active),
  mdui-button-icon:is([hover], [pressed], :active) {
    --mdui-comp-button-inner: var(--mdui-comp-button-active);
  }
  :host([variant='elevated']:not([disabled]:not([disabled='false' i])))
    mdui-button-icon {
    color: rgb(var(--mdui-color-primary));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-primary);
    background-color: rgb(var(--mdui-color-surface-container-low));
    box-shadow: var(--mdui-elevation-level1);
  }
  mdui-icon-expand-more {
    transition: transform var(--mdui-motion-duration-medium2)
      var(--mdui-motion-easing-emphasized);
  }
  :host([open]:not([open='false' i])) mdui-button-icon {
    --mdui-comp-button-inner: calc(var(--button-height) / 2);
  }
  :host([open]:not([open='false' i])) mdui-icon-expand-more {
    transform: rotate(180deg);
  }
  @media (prefers-reduced-motion: reduce) {
    mdui-icon-expand-more {
      transition: none;
    }
  }
`;let ct=class extends Z{constructor(){super(...arguments),this.variant="filled",this.size="small",this.menuLabel="More options",this.disabled=!1,this.loading=!1,this.open=!1}willUpdate(){(this.disabled||this.loading)&&(this.open=!1)}render(){const e=this.disabled||this.loading;return m`
      <mdui-button
        part="leading"
        .variant=${this.variant}
        .size=${this.size}
        .icon=${this.icon}
        .disabled=${this.disabled}
        .loading=${this.loading}
        @click=${()=>!e&&this.emit("action")}
        ><slot></slot
      ></mdui-button>
      <mdui-dropdown
        .open=${this.open}
        .disabled=${e}
        @open=${()=>this.open=!0}
        @close=${this.onClose}
      >
        <mdui-button-icon
          part="trailing"
          slot="trigger"
          .variant=${this.variant==="elevated"?"tonal":this.variant}
          .size=${this.size}
          .disabled=${e}
          aria-label=${this.menuLabel}
          aria-haspopup="menu"
          aria-expanded=${String(this.open)}
          @keydown=${this.onKeydown}
          ><mdui-icon-expand-more></mdui-icon-expand-more
        ></mdui-button-icon>
        <slot name="menu"></slot>
      </mdui-dropdown>
    `}onKeydown(e){e.key==="ArrowDown"&&(e.preventDefault(),this.open=!0)}onClose(){this.open=!1,this.matches(":focus-within")&&!this.shadowRoot?.activeElement&&this.trigger.focus()}};ct.styles=[j,ad];a([d({reflect:!0})],ct.prototype,"variant",void 0);a([d({reflect:!0})],ct.prototype,"size",void 0);a([d({reflect:!0})],ct.prototype,"icon",void 0);a([d({attribute:"menu-label"})],ct.prototype,"menuLabel",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ct.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ct.prototype,"loading",void 0);a([d({type:Boolean,reflect:!0,converter:$})],ct.prototype,"open",void 0);a([Ds("mdui-button-icon")],ct.prototype,"trigger",void 0);ct=a([M("mdui-split-button")],ct);const ld=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-full);
    --shape-corner-thumb: var(--mdui-shape-corner-full);
    position: relative;
    display: inline-block;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    height: 2.5rem;
  }
  :host([disabled]:not([disabled='false' i])) {
    cursor: default;
    pointer-events: none;
  }
  label {
    display: inline-flex;
    align-items: center;
    width: 100%;
    height: 100%;
    white-space: nowrap;
    cursor: inherit;
    user-select: none;
    touch-action: manipulation;
    zoom: 1;
    -webkit-user-drag: none;
  }
  /* 轨道 */
  .track {
    position: relative;
    display: flex;
    align-items: center;
    border-radius: var(--shape-corner);
    transition-property: background-color, border-width;
    transition-duration: var(--mdui-motion-duration-short4);
    transition-timing-function: var(--mdui-motion-easing-standard);
    height: 2rem;
    width: 3.25rem;
    border: 0.125rem solid rgb(var(--mdui-color-outline));
    background-color: rgb(var(--mdui-color-surface-container-highest));
  }
  :host([checked]:not([checked='false' i])) .track {
    background-color: rgb(var(--mdui-color-primary));
    border-width: 0rem;
  }
  .invalid .track {
    background-color: rgb(var(--mdui-color-error-container));
    border-color: rgb(var(--mdui-color-error));
  }
  :host([disabled]:not([disabled='false' i])) .track {
    background-color: rgba(var(--mdui-color-surface-container-highest), 0.12);
    border-color: rgba(var(--mdui-color-on-surface), 0.12);
  }
  :host([disabled][checked]:not([disabled='false' i], [checked='false' i]))
    .track {
    background-color: rgba(var(--mdui-color-on-surface), 0.12);
  }
  /* 隐藏系统 input 标签，用自定义的图标代替 */
  input {
    position: absolute;
    padding: 0;
    opacity: 0;
    pointer-events: none;
    width: 1.25rem;
    height: 1.25rem;
    margin: 0rem 0rem 0rem 0.625rem;
  }
  mdui-ripple {
    border-radius: 50%;
    transition-property: left, top;
    transition-duration: var(--mdui-motion-duration-short4);
    transition-timing-function: var(--mdui-motion-easing-standard);
    width: 2.5rem;
    height: 2.5rem;
  }
  .thumb {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--shape-corner-thumb);
    transition-property: width, height, left, background-color;
    transition-duration: var(--mdui-motion-duration-short4);
    transition-timing-function: var(--mdui-motion-easing-standard);
    height: 1rem;
    width: 1rem;
    left: 0.375rem;
    background-color: rgb(var(--mdui-color-outline));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  .thumb mdui-ripple {
    left: -0.75rem;
    top: -0.75rem;
  }
  .has-unchecked-icon .thumb {
    height: 1.5rem;
    width: 1.5rem;
    left: 0.125rem;
  }
  .has-unchecked-icon .thumb mdui-ripple {
    left: -0.5rem;
    top: -0.5rem;
  }
  :host([hover]) .thumb,
  :host([focus-visible]) .thumb,
  :host([pressed]) .thumb {
    background-color: rgb(var(--mdui-color-on-surface-variant));
  }
  :host([checked]:not([checked='false' i])) .thumb {
    height: 1.5rem;
    width: 1.5rem;
    left: 1.5rem;
    background-color: rgb(var(--mdui-color-on-primary));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-primary);
  }
  :host([checked]:not([checked='false' i])) .thumb mdui-ripple {
    left: -0.5rem;
    top: -0.5rem;
  }
  :host([pressed]) .thumb {
    height: 1.75rem;
    width: 1.75rem;
    left: 0rem;
  }
  :host([pressed]) .thumb mdui-ripple {
    left: -0.375rem;
    top: -0.375rem;
  }
  :host([pressed][checked]:not([checked='false' i])) .thumb {
    left: 1.375rem;
  }
  :host([hover][checked]:not([checked='false' i])) .thumb,
  :host([focus-visible][checked]:not([checked='false' i])) .thumb,
  :host([pressed][checked]:not([checked='false' i])) .thumb {
    background-color: rgb(var(--mdui-color-primary-container));
  }
  .invalid .thumb {
    background-color: rgb(var(--mdui-color-error));
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-error);
  }
  :host([hover]) .invalid .thumb,
  :host([focus-visible]) .invalid .thumb,
  :host([pressed]) .invalid .thumb {
    background-color: rgb(var(--mdui-color-error));
  }
  :host([disabled]:not([disabled='false' i])) .thumb {
    background-color: rgba(var(--mdui-color-on-surface), 0.38);
  }
  :host([disabled][checked]:not([disabled='false' i], [checked='false' i]))
    .thumb {
    background-color: rgb(var(--mdui-color-surface));
  }
  .unchecked-icon,
  .checked-icon {
    display: flex;
    position: absolute;
    transition-property: opacity, transform;
    font-size: 1rem;
  }
  .unchecked-icon {
    opacity: 1;
    transform: scale(1);
    transition-delay: var(--mdui-motion-duration-short1);
    transition-duration: var(--mdui-motion-duration-short3);
    transition-timing-function: var(--mdui-motion-easing-linear);
    color: rgb(var(--mdui-color-surface-container-highest));
  }
  :host([checked]:not([checked='false' i])) .unchecked-icon {
    opacity: 0;
    transform: scale(0.92);
    transition-delay: 0ms;
    transition-duration: var(--mdui-motion-duration-short1);
  }
  :host([disabled]:not([disabled='false' i])) .unchecked-icon {
    color: rgba(var(--mdui-color-surface-container-highest), 0.38);
  }
  .checked-icon {
    opacity: 0;
    transform: scale(0.92);
    transition-delay: 0ms;
    transition-duration: var(--mdui-motion-duration-short1);
    transition-timing-function: var(--mdui-motion-easing-linear);
    color: rgb(var(--mdui-color-on-primary-container));
  }
  :host([checked]:not([checked='false' i])) .checked-icon {
    opacity: 1;
    transform: scale(1);
    transition-delay: var(--mdui-motion-duration-short1);
    transition-duration: var(--mdui-motion-duration-short3);
  }
  .invalid .checked-icon {
    color: rgb(var(--mdui-color-error-container));
  }
  :host([disabled]:not([disabled='false' i])) .checked-icon {
    color: rgba(var(--mdui-color-on-surface), 0.38);
  }
  .unchecked-icon .i,
  .checked-icon .i,
  ::slotted([slot='unchecked-icon']),
  ::slotted([slot='checked-icon']) {
    font-size: inherit;
    color: inherit;
  }
`;let Fe=class extends bt(st(Z)){constructor(){super(...arguments),this.disabled=!1,this.checked=!1,this.defaultChecked=!1,this.required=!1,this.name="",this.value="on",this.invalid=!1,this.rippleRef=W(),this.inputRef=W(),this.formController=new Ot(this,{value:e=>e.checked?e.value:void 0,defaultValue:e=>e.defaultChecked,setValue:(e,t)=>e.checked=t}),this.hasSlotController=new $e(this,"unchecked-icon")}get validity(){return this.inputRef.value.validity}get validationMessage(){return this.inputRef.value.validationMessage}get rippleElement(){return this.rippleRef.value}get rippleDisabled(){return this.disabled}get focusElement(){return this.inputRef.value}get focusDisabled(){return this.disabled}async onDisabledChange(){await this.updateComplete,this.invalid=!this.inputRef.value.checkValidity()}async onCheckedChange(){await this.updateComplete;const e=this.formController.getForm();e&&Ce.get(e)?.has(this)?(this.invalid=!1,Ce.get(e).delete(this)):this.invalid=!this.inputRef.value.checkValidity()}checkValidity(){const e=this.inputRef.value.checkValidity();return e||this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1}),e}reportValidity(){return this.invalid=!this.inputRef.value.reportValidity(),this.invalid&&(this.emit("invalid",{bubbles:!1,cancelable:!0,composed:!1})||(this.blur(),this.focus())),!this.invalid}setCustomValidity(e){this.inputRef.value.setCustomValidity(e),this.invalid=!this.inputRef.value.checkValidity()}render(){return m`<label
      class=${ke({invalid:this.invalid,"has-unchecked-icon":this.uncheckedIcon||this.hasSlotController.test("unchecked-icon")})}
    >
      <input
        ${H(this.inputRef)}
        type="checkbox"
        name=${q(this.name)}
        value=${q(this.value)}
        .disabled=${this.disabled}
        .checked=${Ti(this.checked)}
        .required=${this.required}
        @change=${this.onChange}
      />
      <div part="track" class="track">
        <div part="thumb" class="thumb">
          <mdui-ripple
            ${H(this.rippleRef)}
            .noRipple=${this.noRipple}
          ></mdui-ripple>
          <slot name="checked-icon" part="checked-icon" class="checked-icon">
            ${this.checkedIcon?m`<mdui-icon name=${this.checkedIcon} class="i"></mdui-icon>`:this.checkedIcon===""?te:m`<mdui-icon-check class="i"></mdui-icon-check>`}
          </slot>
          <slot
            name="unchecked-icon"
            part="unchecked-icon"
            class="unchecked-icon"
          >
            ${this.uncheckedIcon?m`<mdui-icon
                  name=${this.uncheckedIcon}
                  class="i"
                ></mdui-icon>`:te}
          </slot>
        </div>
      </div>
    </label>`}onChange(){this.checked=this.inputRef.value.checked,this.emit("change")}};Fe.styles=[j,ld];a([d({type:Boolean,reflect:!0,converter:$})],Fe.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Fe.prototype,"checked",void 0);a([Jt("checked")],Fe.prototype,"defaultChecked",void 0);a([d({reflect:!0,attribute:"unchecked-icon"})],Fe.prototype,"uncheckedIcon",void 0);a([d({reflect:!0,attribute:"checked-icon"})],Fe.prototype,"checkedIcon",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Fe.prototype,"required",void 0);a([d({reflect:!0})],Fe.prototype,"form",void 0);a([d({reflect:!0})],Fe.prototype,"name",void 0);a([d({reflect:!0})],Fe.prototype,"value",void 0);a([Y()],Fe.prototype,"invalid",void 0);a([L("disabled",!0),L("required",!0)],Fe.prototype,"onDisabledChange",null);a([L("checked",!0)],Fe.prototype,"onCheckedChange",null);Fe=a([M("mdui-switch")],Fe);const cd=N`
  :host {
    position: relative;
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-on-surface);
  }
  :host([active]) {
    --mdui-comp-ripple-state-layer-color: var(--mdui-color-primary);
  }
  .container {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    height: 100%;
  }
  .preset {
    flex-direction: column;
    min-height: 3rem;
    padding: 0.625rem 1rem;
  }
  :host([inline]:not([inline='false' i])) .preset {
    flex-direction: row;
  }
  .icon-container,
  .label-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .icon-container ::slotted([slot='badge']) {
    position: absolute;
    transform: translate(50%, -50%);
  }
  .icon-container ::slotted([slot='badge'][variant='small']) {
    transform: translate(0.5625rem, -0.5625rem);
  }
  .label-container ::slotted([slot='badge']) {
    position: absolute;
    left: 100%;
    bottom: 100%;
    transform: translate(-0.75rem, 0.625rem);
  }
  .label-container ::slotted([slot='badge'][variant='small']) {
    transform: translate(-0.375rem, 0.375rem);
  }
  .icon,
  .label {
    display: flex;
    color: rgb(var(--mdui-color-on-surface-variant));
  }
  :host([hover]) .icon,
  :host([hover]) .label,
  :host([focused]) .icon,
  :host([focused]) .label,
  :host([pressed]) .icon,
  :host([pressed]) .label {
    color: rgb(var(--mdui-color-on-surface));
  }
  :host([active]) .icon,
  :host([active]) .label {
    color: rgb(var(--mdui-color-primary));
  }
  :host([active]) .variant-secondary .icon,
  :host([active]) .variant-secondary .label {
    color: rgb(var(--mdui-color-on-surface));
  }
  .icon {
    font-size: 1.5rem;
  }
  .label {
    font-size: var(--mdui-typescale-title-small-size);
    font-weight: var(--mdui-typescale-title-small-weight);
    letter-spacing: var(--mdui-typescale-title-small-tracking);
    line-height: var(--mdui-typescale-title-small-line-height);
  }
  .icon mdui-icon,
  ::slotted([slot='icon']) {
    font-size: inherit;
    color: inherit;
  }
`;let Bt=class extends bt(st(Z)){constructor(){super(...arguments),this.inline=!1,this.active=!1,this.variant="primary",this.key=Gt(),this.rippleRef=W(),this.hasSlotController=new $e(this,"icon","custom")}get rippleElement(){return this.rippleRef.value}get rippleDisabled(){return!1}get focusElement(){return this}get focusDisabled(){return!1}render(){const e=this.icon||this.hasSlotController.test("icon"),t=this.hasSlotController.test("custom"),i=()=>m`<slot name="badge"></slot>`;return m`<mdui-ripple
        ${H(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      <div
        part="container"
        class=${ke({container:!0,preset:!t,"variant-secondary":this.variant==="secondary"})}
      >
        <slot name="custom">
          <div class="icon-container">
            ${se(e||this.icon,i)}
            <slot name="icon" part="icon" class="icon">
              ${this.icon?m`<mdui-icon name=${this.icon}></mdui-icon>`:te}
            </slot>
          </div>
          <div class="label-container">
            ${se(!e,i)}
            <slot part="label" class="label"></slot>
          </div>
        </slot>
      </div>`}};Bt.styles=[j,cd];a([d({reflect:!0})],Bt.prototype,"value",void 0);a([d({reflect:!0})],Bt.prototype,"icon",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Bt.prototype,"inline",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Bt.prototype,"active",void 0);a([Y()],Bt.prototype,"variant",void 0);Bt=a([M("mdui-tab")],Bt);const dd=N`
  :host {
    display: block;
    overflow-y: auto;
    flex: 1 1 auto;
  }
  :host(:not([active])) {
    display: none;
  }
`;let Di=class extends Z{constructor(){super(...arguments),this.active=!1}render(){return m`<slot></slot>`}};Di.styles=[j,dd];a([d({reflect:!0})],Di.prototype,"value",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Di.prototype,"active",void 0);Di=a([M("mdui-tab-panel")],Di);const ud=N`
  :host {
    position: relative;
    display: flex;
  }
  :host([placement^='top']) {
    flex-direction: column;
  }
  :host([placement^='bottom']) {
    flex-direction: column-reverse;
  }
  :host([placement^='left']) {
    flex-direction: row;
  }
  :host([placement^='right']) {
    flex-direction: row-reverse;
  }
  .container {
    position: relative;
    display: flex;
    flex: 0 0 auto;
    overflow-x: auto;
    background-color: rgb(var(--mdui-color-surface));
  }
  :host([placement^='top']) .container,
  :host([placement^='bottom']) .container {
    flex-direction: row;
  }
  :host([placement^='left']) .container,
  :host([placement^='right']) .container {
    flex-direction: column;
  }
  :host([placement$='-start']) .container {
    justify-content: flex-start;
  }
  :host([placement='top']) .container,
  :host([placement='bottom']) .container,
  :host([placement='left']) .container,
  :host([placement='right']) .container {
    justify-content: center;
  }
  :host([placement$='-end']) .container {
    justify-content: flex-end;
  }
  .container::after {
    content: ' ';
    position: absolute;
    background-color: rgb(var(--mdui-color-surface-variant));
  }
  :host([placement^='top']) .container::after,
  :host([placement^='bottom']) .container::after {
    left: 0;
    width: 100%;
    height: 0.0625rem;
  }
  :host([placement^='top']) .container::after {
    bottom: 0;
  }
  :host([placement^='bottom']) .container::after {
    top: 0;
  }
  :host([placement^='left']) .container::after,
  :host([placement^='right']) .container::after {
    top: 0;
    height: 100%;
    width: 0.0625rem;
  }
  :host([placement^='left']) .container::after {
    right: 0;
  }
  :host([placement^='right']) .container::after {
    left: 0;
  }
  .indicator {
    position: absolute;
    z-index: 1;
    background-color: rgb(var(--mdui-color-primary));
  }
  .container:not(.initial) .indicator {
    transition-duration: var(--mdui-motion-duration-medium2);
    transition-timing-function: var(--mdui-motion-easing-standard-decelerate);
  }
  :host([placement^='top']) .indicator,
  :host([placement^='bottom']) .indicator {
    transition-property: transform, left, width;
  }
  :host([placement^='left']) .indicator,
  :host([placement^='right']) .indicator {
    transition-property: transform, top, height;
  }
  :host([placement^='top']) .indicator {
    bottom: 0;
  }
  :host([placement^='bottom']) .indicator {
    top: 0;
  }
  :host([placement^='left']) .indicator {
    right: 0;
  }
  :host([placement^='right']) .indicator {
    left: 0;
  }
  :host([placement^='top'][variant='primary']) .indicator,
  :host([placement^='bottom'][variant='primary']) .indicator {
    height: 0.1875rem;
  }
  :host([placement^='top'][variant='secondary']) .indicator,
  :host([placement^='bottom'][variant='secondary']) .indicator {
    height: 0.125rem;
  }
  :host([placement^='left'][variant='primary']) .indicator,
  :host([placement^='right'][variant='primary']) .indicator {
    width: 0.1875rem;
  }
  :host([placement^='left'][variant='secondary']) .indicator,
  :host([placement^='right'][variant='secondary']) .indicator {
    width: 0.125rem;
  }
  :host([placement^='top'][variant='primary']) .indicator {
    border-top-left-radius: 0.1875rem;
    border-top-right-radius: 0.1875rem;
  }
  :host([placement^='bottom'][variant='primary']) .indicator {
    border-bottom-right-radius: 0.1875rem;
    border-bottom-left-radius: 0.1875rem;
  }
  :host([placement^='left'][variant='primary']) .indicator {
    border-top-left-radius: 0.1875rem;
    border-bottom-left-radius: 0.1875rem;
  }
  :host([placement^='right'][variant='primary']) .indicator {
    border-top-right-radius: 0.1875rem;
    border-bottom-right-radius: 0.1875rem;
  }
  :host([full-width]:not([full-width='false' i])) ::slotted(mdui-tab) {
    flex: 1;
  }
`;let We=class extends Z{constructor(){super(...arguments),this.variant="primary",this.placement="top-start",this.fullWidth=!1,this.activeKey=0,this.isInitial=!0,this.containerRef=W(),this.indicatorRef=W(),this.definedController=new Re(this,{relatedElements:["mdui-tab","mdui-tab-panel"]})}async onActiveKeyChange(){await this.definedController.whenDefined(),this.value=this.tabs.find(e=>e.key===this.activeKey)?.value,this.updateActive(),this.isInitial||this.emit("change")}async onValueChange(){this.isInitial=!this.hasUpdated,await this.definedController.whenDefined();const e=this.tabs.find(t=>t.value===this.value);this.activeKey=e?.key??0}async onIndicatorChange(){await this.updateComplete,this.updateIndicator()}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this.observeResize=Ft(this.containerRef.value,()=>this.updateIndicator())})}disconnectedCallback(){super.disconnectedCallback(),this.observeResize?.unobserve()}render(){return m`<div
        ${H(this.containerRef)}
        part="container"
        class="container ${ke({initial:this.isInitial})}"
      >
        <slot @slotchange=${this.onSlotChange} @click=${this.onClick}></slot>
        <div ${H(this.indicatorRef)} part="indicator" class="indicator"></div>
      </div>
      <slot name="panel" @slotchange=${this.onSlotChange}></slot>`}async onSlotChange(){await this.definedController.whenDefined(),this.updateActive()}async onClick(e){if(e.button)return;await this.definedController.whenDefined();const i=e.target.closest("mdui-tab");i&&(this.activeKey=i.key,this.isInitial=!1,this.updateActive())}updateActive(){this.activeTab=this.tabs.map(e=>(e.active=this.activeKey===e.key,e)).find(e=>e.active),this.panels.forEach(e=>e.active=e.value===this.activeTab?.value),this.updateIndicator()}updateIndicator(){const e=this.activeTab,t=v(this.indicatorRef.value),i=this.placement.startsWith("left")||this.placement.startsWith("right");if(!e){t.css({transform:i?"scaleY(0)":"scaleX(0)"});return}const n=v(e),o=e.offsetTop,s=e.offsetLeft,l=i?{transform:"scaleY(1)",width:"",left:""}:{transform:"scaleX(1)",height:"",top:""};let c={};if(this.variant==="primary"){const u=n.find(':scope > [slot="custom"]'),h=u.length?u.get():v(e.renderRoot).find('slot[name="custom"]').children().get();if(i){const p=Math.min(...h.map(w=>w.offsetTop))+o,g=Math.max(...h.map(w=>w.offsetTop+w.offsetHeight))+o;c={top:p,height:g-p}}else{const p=Math.min(...h.map(w=>w.offsetLeft))+s,g=Math.max(...h.map(w=>w.offsetLeft+w.offsetWidth))+s;c={left:p,width:g-p}}}this.variant==="secondary"&&(c=i?{top:o,height:e.offsetHeight}:{left:s,width:e.offsetWidth}),t.css({...l,...c})}};We.styles=[j,ud];a([d({reflect:!0})],We.prototype,"variant",void 0);a([d({reflect:!0})],We.prototype,"value",void 0);a([d({reflect:!0})],We.prototype,"placement",void 0);a([d({type:Boolean,reflect:!0,converter:$,attribute:"full-width"})],We.prototype,"fullWidth",void 0);a([Y()],We.prototype,"activeKey",void 0);a([Y()],We.prototype,"isInitial",void 0);a([Ge({selector:"mdui-tab",flatten:!0})],We.prototype,"tabs",void 0);a([Ge({selector:"mdui-tab-panel",slot:"panel",flatten:!0})],We.prototype,"panels",void 0);a([L("activeKey",!0)],We.prototype,"onActiveKeyChange",null);a([L("value")],We.prototype,"onValueChange",null);a([L("variant",!0),L("placement",!0),L("fullWidth",!0)],We.prototype,"onIndicatorChange",null);We=a([M("mdui-tabs")],We);class hd{constructor(e,t){this.isHover=!1,this.uniqueID=Gt(),this.enterEventName=`mouseenter.${this.uniqueID}.hoverController`,this.leaveEventName=`mouseleave.${this.uniqueID}.hoverController`,this.mouseEnterItems=[],this.mouseLeaveItems=[],(this.host=e).addController(this),this.elementRef=t}hostConnected(){this.host.updateComplete.then(()=>{v(this.elementRef.value).on(this.enterEventName,()=>{this.isHover=!0;for(let e=this.mouseEnterItems.length-1;e>=0;e--){const t=this.mouseEnterItems[e];t.callback(),t.one&&this.mouseEnterItems.splice(e,1)}}).on(this.leaveEventName,()=>{this.isHover=!1;for(let e=this.mouseLeaveItems.length-1;e>=0;e--){const t=this.mouseLeaveItems[e];t.callback(),t.one&&this.mouseLeaveItems.splice(e,1)}})})}hostDisconnected(){v(this.elementRef.value).off(this.enterEventName).off(this.leaveEventName)}onMouseEnter(e,t=!1){this.mouseEnterItems.push({callback:e,one:t})}onMouseLeave(e,t=!1){this.mouseLeaveItems.push({callback:e,one:t})}}const pd=N`
  :host {
    --shape-corner-plain: var(--mdui-shape-corner-extra-small);
    --shape-corner-rich: var(--mdui-shape-corner-medium);
    --z-index: 2500;
    display: contents;
  }
  .popup {
    position: fixed;
    display: flex;
    flex-direction: column;
    z-index: var(--z-index);
    border-radius: var(--shape-corner-plain);
    background-color: rgb(var(--mdui-color-inverse-surface));
    padding: 0rem 0.5rem;
    min-width: 1.75rem;
    max-width: 20rem;
  }
  :host([variant='rich']) .popup {
    border-radius: var(--shape-corner-rich);
    background-color: rgb(var(--mdui-color-surface-container));
    box-shadow: var(--mdui-elevation-level2);
    padding: 0.75rem 1rem 0.5rem 1rem;
  }
  .headline {
    display: flex;
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: var(--mdui-typescale-title-small-size);
    font-weight: var(--mdui-typescale-title-small-weight);
    letter-spacing: var(--mdui-typescale-title-small-tracking);
    line-height: var(--mdui-typescale-title-small-line-height);
  }
  .content {
    display: flex;
    padding: 0.25rem 0rem;
    color: rgb(var(--mdui-color-inverse-on-surface));
    font-size: var(--mdui-typescale-body-small-size);
    font-weight: var(--mdui-typescale-body-small-weight);
    letter-spacing: var(--mdui-typescale-body-small-tracking);
    line-height: var(--mdui-typescale-body-small-line-height);
  }
  :host([variant='rich']) .content {
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: var(--mdui-typescale-body-medium-size);
    font-weight: var(--mdui-typescale-body-medium-weight);
    letter-spacing: var(--mdui-typescale-body-medium-tracking);
    line-height: var(--mdui-typescale-body-medium-line-height);
  }
  .action {
    display: flex;
    justify-content: flex-start;
    padding-top: 0.5rem;
  }
  .action ::slotted(:not(:last-child)) {
    margin-right: 0.5rem;
  }
`;let Ye=class extends Z{constructor(){super(),this.variant="plain",this.placement="auto",this.openDelay=150,this.closeDelay=150,this.trigger="hover focus",this.disabled=!1,this.open=!1,this.popupRef=W(),this.hasSlotController=new $e(this,"headline","action"),this.hoverController=new hd(this,this.popupRef),this.definedController=new Re(this,{needDomReady:!0}),this.onDocumentClick=this.onDocumentClick.bind(this),this.onWindowScroll=this.onWindowScroll.bind(this),this.onFocus=this.onFocus.bind(this),this.onBlur=this.onBlur.bind(this),this.onClick=this.onClick.bind(this),this.onKeydown=this.onKeydown.bind(this),this.onMouseEnter=this.onMouseEnter.bind(this),this.onMouseLeave=this.onMouseLeave.bind(this)}get target(){return[...this.children].find(e=>e.tagName.toLowerCase()!=="style"&&e.getAttribute("slot")!=="content")}async onPositionChange(){this.open&&(await this.definedController.whenDefined(),this.updatePositioner())}async onOpenChange(){const e=this.hasUpdated,t=lt(this,"short4"),i=He(this,"standard");if(this.open){if(await this.definedController.whenDefined(),v(`mdui-tooltip[variant="${this.variant}"]`).filter((n,o)=>o!==this).prop("open",!1),e||await this.updateComplete,e&&!this.emit("open",{cancelable:!0}))return;await et(this.popupRef.value),this.popupRef.value.hidden=!1,this.updatePositioner(),await oe(this.popupRef.value,[{transform:"scale(0)"},{transform:"scale(1)"}],{duration:e?t:0,easing:i}),e&&this.emit("opened");return}if(!this.open&&e){if(!this.emit("close",{cancelable:!0}))return;await et(this.popupRef.value),await oe(this.popupRef.value,[{transform:"scale(1)"},{transform:"scale(0)"}],{duration:t,easing:i}),this.popupRef.value.hidden=!0,this.emit("closed")}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onDocumentClick),this.definedController.whenDefined().then(()=>{this.overflowAncestors=Or(this.target),this.overflowAncestors.forEach(e=>{e.addEventListener("scroll",this.onWindowScroll)}),this.observeResize=Ft(this.target,()=>{this.updatePositioner()})})}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentClick),this.overflowAncestors?.forEach(e=>{e.removeEventListener("scroll",this.onWindowScroll)}),this.observeResize?.unobserve()}firstUpdated(e){super.firstUpdated(e),this.definedController.whenDefined().then(()=>{const t=this.target;t.addEventListener("focus",this.onFocus),t.addEventListener("blur",this.onBlur),t.addEventListener("pointerdown",this.onClick),t.addEventListener("keydown",this.onKeydown),t.addEventListener("mouseenter",this.onMouseEnter),t.addEventListener("mouseleave",this.onMouseLeave)})}render(){const e=this.isRich()&&(this.headline||this.hasSlotController.test("headline")),t=this.isRich()&&this.hasSlotController.test("action");return m`<slot></slot>
      <div ${H(this.popupRef)} part="popup" class="popup" hidden>
        ${se(e,()=>m`<slot name="headline" part="headline" class="headline">
              ${this.headline}
            </slot>`)}
        <slot name="content" part="content" class="content">
          ${this.content}
        </slot>
        ${se(t,()=>m`<slot name="action" part="action" class="action"></slot>`)}
      </div>`}isRich(){return this.variant==="rich"}requestClose(){if(!this.hoverController.isHover){this.open=!1;return}this.hoverController.onMouseLeave(()=>{this.hasTrigger("hover")?this.hoverTimeout=window.setTimeout(()=>{this.open=!1},this.closeDelay||50):this.open=!1},!0)}hasTrigger(e){return this.trigger.split(" ").includes(e)}onFocus(){this.disabled||this.open||!this.hasTrigger("focus")||(this.open=!0)}onBlur(){this.disabled||!this.open||!this.hasTrigger("focus")||this.requestClose()}onClick(e){this.disabled||e.button||!this.hasTrigger("click")||this.open&&(this.hasTrigger("hover")||this.hasTrigger("focus"))||(this.open=!this.open)}onKeydown(e){this.disabled||!this.open||e.key!=="Escape"||(e.stopPropagation(),this.requestClose())}onMouseEnter(){this.disabled||this.open||!this.hasTrigger("hover")||(this.openDelay?(window.clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.open=!0},this.openDelay)):this.open=!0)}onMouseLeave(){window.clearTimeout(this.hoverTimeout),!(this.disabled||!this.open||!this.hasTrigger("hover"))&&(this.hoverTimeout=window.setTimeout(()=>{this.requestClose()},this.closeDelay||50))}onDocumentClick(e){if(this.disabled||!this.open)return;e.composedPath().includes(this)||this.requestClose()}onWindowScroll(){window.requestAnimationFrame(()=>this.updatePositioner())}updatePositioner(){const e=v(this.popupRef.value),t=this.isRich()?0:4,i=4,n=this.target.getBoundingClientRect(),o=n.top,s=n.left,l=n.height,c=n.width,u=this.popupRef.value.offsetHeight,h=this.popupRef.value.offsetWidth,p=h+t+i,g=u+t+i;let w,k,C,x,T=this.placement;if(T==="auto"){const G=v(window),R=o>g,I=G.height()-o-l>g,P=s>p,V=G.width()-s-c>p;this.isRich()?(T="bottom-right",I&&V?T="bottom-right":I&&P?T="bottom-left":R&&V?T="top-right":R&&P?T="top-left":I?T="bottom":R?T="top":V?T="right":P&&(T="left")):(T="top",R?T="top":I?T="bottom":P?T="left":V&&(T="right"))}const[D,K]=T.split("-");switch(D){case"top":k="bottom",C=o-u-t;break;case"bottom":k="top",C=o+l+t;break;default:switch(k="center",K){case"start":C=o;break;case"end":C=o+l-u;break;default:C=o+l/2-u/2;break}break}switch(D){case"left":w="right",x=s-h-t;break;case"right":w="left",x=s+c+t;break;default:switch(w="center",K){case"start":x=s;break;case"end":x=s+c-h;break;case"left":w="right",x=s-h-t;break;case"right":w="left",x=s+c+t;break;default:x=s+c/2-h/2;break}break}e.css({top:C,left:x,transformOrigin:[w,k].join(" ")})}};Ye.styles=[j,pd];a([d({reflect:!0})],Ye.prototype,"variant",void 0);a([d({reflect:!0})],Ye.prototype,"placement",void 0);a([d({type:Number,reflect:!0,attribute:"open-delay"})],Ye.prototype,"openDelay",void 0);a([d({type:Number,reflect:!0,attribute:"close-delay"})],Ye.prototype,"closeDelay",void 0);a([d({reflect:!0})],Ye.prototype,"headline",void 0);a([d({reflect:!0})],Ye.prototype,"content",void 0);a([d({reflect:!0})],Ye.prototype,"trigger",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ye.prototype,"disabled",void 0);a([d({type:Boolean,reflect:!0,converter:$})],Ye.prototype,"open",void 0);a([L("placement",!0),L("content",!0)],Ye.prototype,"onPositionChange",null);a([L("open")],Ye.prototype,"onOpenChange",null);Ye=a([M("mdui-tooltip")],Ye);const md=r=>{const e=r.assignedNodes({flatten:!0});let t="";return[...e].forEach(i=>{i.nodeType===Node.ELEMENT_NODE&&(t+=i.outerHTML),i.nodeType===Node.TEXT_NODE&&(t+=i.textContent)}),t},fd=N`
  :host {
    display: block;
    width: 100%;
    flex-shrink: initial !important;
    overflow: hidden;
    color: rgb(var(--mdui-color-on-surface));
    font-size: var(--mdui-typescale-title-large-size);
    font-weight: var(--mdui-typescale-title-large-weight);
    letter-spacing: var(--mdui-typescale-title-large-tracking);
    line-height: var(--mdui-typescale-title-large-line-height);
    line-height: 2.5rem;
  }
  .label {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    opacity: 1;
    transition: opacity var(--mdui-motion-duration-short2)
      var(--mdui-motion-easing-linear);
  }
  .label.variant-center-aligned {
    text-align: center;
  }
  .label.variant-medium:not(.shrink),
  .label.variant-large:not(.shrink) {
    opacity: 0;
  }
  .label.variant-medium.shrink,
  .label.variant-large.shrink {
    transition-delay: var(--mdui-motion-duration-short2);
  }
  .label-large {
    display: none;
    position: absolute;
    width: 100%;
    left: 0;
    margin-right: 0;
    padding: 0rem 1rem;
    transition: opacity var(--mdui-motion-duration-short2)
      var(--mdui-motion-easing-linear);
  }
  .label-large.variant-medium,
  .label-large.variant-large {
    display: block;
  }
  .label-large.variant-medium {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    bottom: 0.75rem;
    font-size: var(--mdui-typescale-headline-small-size);
    font-weight: var(--mdui-typescale-headline-small-weight);
    letter-spacing: var(--mdui-typescale-headline-small-tracking);
    line-height: var(--mdui-typescale-headline-small-line-height);
  }
  .label-large.variant-large {
    display: -webkit-box;
    /* stylelint-disable-line value-no-vendor-prefix */
    overflow: hidden;
    white-space: normal;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    bottom: 1.25rem;
    font-size: var(--mdui-typescale-headline-medium-size);
    font-weight: var(--mdui-typescale-headline-medium-weight);
    letter-spacing: var(--mdui-typescale-headline-medium-tracking);
    line-height: var(--mdui-typescale-headline-medium-line-height);
  }
  .label-large.variant-medium:not(.shrink),
  .label-large.variant-large:not(.shrink) {
    opacity: 1;
    transition-delay: var(--mdui-motion-duration-short2);
  }
  .label-large.variant-medium.shrink,
  .label-large.variant-large.shrink {
    opacity: 0;
    z-index: -1;
  }
`;let Li=class extends Z{constructor(){super(...arguments),this.variant="small",this.shrink=!1,this.hasSlotController=new $e(this,"label-large"),this.labelLargeRef=W(),this.defaultSlotRef=W()}render(){const e=this.hasSlotController.test("label-large"),t=ke({shrink:this.shrink,"variant-center-aligned":this.variant==="center-aligned","variant-small":this.variant==="small","variant-medium":this.variant==="medium","variant-large":this.variant==="large"});return m`<slot
        part="label"
        class="label ${t}"
        ${H(this.defaultSlotRef)}
        @slotchange="${()=>this.onSlotChange(e)}"
      ></slot>
      ${e?m`<slot
            name="label-large"
            part="label-large"
            class="label-large ${t}"
          ></slot>`:m`<div
            ${H(this.labelLargeRef)}
            part="label-large"
            class="label-large ${t}"
          ></div>`}`}onSlotChange(e){e||(this.labelLargeRef.value.innerHTML=md(this.defaultSlotRef.value))}};Li.styles=[j,fd];a([Y()],Li.prototype,"variant",void 0);a([Y()],Li.prototype,"shrink",void 0);Li=a([M("mdui-top-app-bar-title")],Li);const gd=N`
  :host {
    --shape-corner: var(--mdui-shape-corner-none);
    --z-index: 2000;
    position: fixed;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex: 0 0 auto;
    align-items: flex-start;
    justify-content: flex-start;
    border-bottom-left-radius: var(--shape-corner);
    border-bottom-right-radius: var(--shape-corner);
    z-index: var(--z-index);
    transition:
      transform var(--mdui-motion-duration-long2)
        var(--mdui-motion-easing-standard),
      height var(--mdui-motion-duration-long2)
        var(--mdui-motion-easing-standard),
      box-shadow var(--mdui-motion-duration-short4)
        var(--mdui-motion-easing-linear),
      background-color var(--mdui-motion-duration-short4)
        var(--mdui-motion-easing-linear);
    padding: 0.75rem 0.5rem;
    height: 4rem;
    background-color: rgb(var(--mdui-color-surface));
  }
  :host([scroll-target]:not([scroll-target=''])) {
    position: absolute;
  }
  :host([scroll-behavior~='shrink']) {
    transition-duration: var(--mdui-motion-duration-short4);
  }
  :host([scrolling]) {
    background-color: rgb(var(--mdui-color-surface-container));
    box-shadow: var(--mdui-elevation-level2);
  }
  ::slotted(mdui-button-icon) {
    color: rgb(var(--mdui-color-on-surface-variant));
    font-size: 1.5rem;
  }
  ::slotted(mdui-button-icon:first-child) {
    color: rgb(var(--mdui-color-on-surface));
  }
  ::slotted(mdui-avatar) {
    width: 1.875rem;
    height: 1.875rem;
    margin-top: 0.3125rem;
    margin-bottom: 0.3125rem;
  }
  ::slotted(*) {
    flex-shrink: 0;
  }
  ::slotted(:not(:last-child)) {
    margin-right: 0.5rem;
  }
  :host([variant='medium']) {
    height: 7rem;
  }
  :host([variant='large']) {
    height: 9.5rem;
  }
  :host([hide]:not([hide='false' i])) {
    transition-duration: var(--mdui-motion-duration-short4);
    transform: translateY(-4.625rem);
  }
  :host([hide][variant='medium']:not([hide='false' i])) {
    transform: translateY(-7.625rem);
  }
  :host([hide][variant='large']:not([hide='false' i])) {
    transform: translateY(-10.125rem);
  }
  :host([shrink][variant='medium']:not([shrink='false' i])),
  :host([shrink][variant='large']:not([shrink='false' i])) {
    transition-duration: var(--mdui-motion-duration-short4);
    height: 4rem;
  }
`;let dt=class extends lo(Xt){constructor(){super(...arguments),this.variant="small",this.hide=!1,this.shrink=!1,this.scrolling=!1,this.definedController=new Re(this,{relatedElements:["mdui-top-app-bar-title"]})}get scrollPaddingPosition(){return"top"}get layoutPlacement(){return"top"}async onVariantChange(){this.hasUpdated?this.addEventListener("transitionend",async()=>{await this.scrollBehaviorDefinedController.whenDefined(),this.setContainerPadding("update",this.scrollTarget)},{once:!0}):await this.updateComplete,await this.definedController.whenDefined(),this.titleElements.forEach(e=>{e.variant=this.variant})}async onShrinkChange(){this.hasUpdated||await this.updateComplete,await this.definedController.whenDefined(),this.titleElements.forEach(e=>{e.shrink=this.shrink})}firstUpdated(e){super.firstUpdated(e),this.addEventListener("transitionend",t=>{t.target===this&&this.emit(this.hide?"hidden":"shown")})}render(){return m`<slot></slot>`}runScrollNoThreshold(e,t){this.hasScrollBehavior("shrink")&&e&&t<8&&(this.shrink=!1)}runScrollThreshold(e,t){this.hasScrollBehavior("elevate")&&(this.scrolling=!!t),this.hasScrollBehavior("shrink")&&(e||(this.shrink=!0)),this.hasScrollBehavior("hide")&&(!e&&!this.hide&&this.emit("hide",{cancelable:!0})&&(this.hide=!0),e&&this.hide&&this.emit("show",{cancelable:!0})&&(this.hide=!1))}};dt.styles=[j,gd];a([d({reflect:!0})],dt.prototype,"variant",void 0);a([d({type:Boolean,reflect:!0,converter:$})],dt.prototype,"hide",void 0);a([d({type:Boolean,reflect:!0,converter:$})],dt.prototype,"shrink",void 0);a([d({reflect:!0,attribute:"scroll-behavior"})],dt.prototype,"scrollBehavior",void 0);a([d({type:Boolean,reflect:!0,converter:$})],dt.prototype,"scrolling",void 0);a([Ge({selector:"mdui-top-app-bar-title",flatten:!0})],dt.prototype,"titleElements",void 0);a([L("variant")],dt.prototype,"onVariantChange",null);a([L("shrink")],dt.prototype,"onShrinkChange",null);dt=a([M("mdui-top-app-bar")],dt);function Mi(r){return!!r&&(typeof r=="object"||typeof r=="function")&&typeof r.then=="function"}const oi={};function ea(r,e){if(he(oi[r])&&(oi[r]=[]),he(e))return oi[r];oi[r].push(e)}function ta(r){if(he(oi[r])||!oi[r].length)return;oi[r].shift()()}const vd={onClick:Kt},jo="mdui.functions.dialog.";let Cr;const en=r=>{const e=new Ke,t=v(e),i=["headline","description","icon","closeOnEsc","closeOnOverlayClick","stackedActions"],n=["onOpen","onOpened","onClose","onClosed","onOverlayClick"];return Object.entries(r).forEach(([o,s])=>{if(i.includes(o))e[o]=s;else if(n.includes(o)){const l=lr(o.slice(2));t.on(l,c=>{c.target===e&&s.call(e,e)})}}),r.body&&t.append(r.body),r.actions&&r.actions.forEach(o=>{const s=Object.assign({},vd,o);v(`<mdui-button
        slot="action"
        variant="text"
      >${s.text}</mdui-button>`).appendTo(t).on("click",function(){const l=s.onClick.call(e,e);Mi(l)?(this.loading=!0,l.then(()=>{e.open=!1}).finally(()=>{this.loading=!1})):l!==!1&&(e.open=!1)})}),t.appendTo("body").on("closed",o=>{o.target===e&&(t.remove(),r.queue&&(Cr=void 0,ta(jo+r.queue)))}),r.queue?Cr?ea(jo+r.queue,()=>{e.open=!0,Cr=e}):(setTimeout(()=>{e.open=!0}),Cr=e):setTimeout(()=>{e.open=!0}),e},Wo=()=>Mt("OK",{id:"functions.alert.confirmText"}),yd=r=>{const e=Object.assign({},{confirmText:Wo(),onConfirm:Kt},r),t=["headline","description","icon","closeOnEsc","closeOnOverlayClick","queue","onOpen","onOpened","onClose","onClosed","onOverlayClick"];return new Promise((i,n)=>{let o=!1;const s=en({...Object.fromEntries(t.filter(l=>!he(e[l])).map(l=>[l,e[l]])),actions:[{text:e.confirmText,onClick:l=>{const c=e.onConfirm.call(l,l);return Mi(c)?c.then(()=>{o=!0}):c!==!1&&(o=!0),c}}]});r.confirmText||Ri(s,()=>{v(s).find('[slot="action"]').text(Wo())}),v(s).on("close",l=>{l.target===s&&(o?i():n(),si(s))})})},Yo=()=>Mt("OK",{id:"functions.confirm.confirmText"}),Go=()=>Mt("Cancel",{id:"functions.confirm.cancelText"}),bd=r=>{const e=Object.assign({},{confirmText:Yo(),cancelText:Go(),onConfirm:Kt,onCancel:Kt},r),t=["headline","description","icon","closeOnEsc","closeOnOverlayClick","stackedActions","queue","onOpen","onOpened","onClose","onClosed","onOverlayClick"];return new Promise((i,n)=>{let o=!1;const s=en({...Object.fromEntries(t.filter(l=>!he(e[l])).map(l=>[l,e[l]])),actions:[{text:e.cancelText,onClick:l=>e.onCancel.call(l,l)},{text:e.confirmText,onClick:l=>{const c=e.onConfirm.call(l,l);return Mi(c)?c.then(()=>{o=!0}):c!==!1&&(o=!0),c}}]});r.confirmText||Ri(s,()=>{v(s).find('[slot="action"]').last().text(Yo())}),r.cancelText||Ri(s,()=>{v(s).find('[slot="action"]').first().text(Go())}),v(s).on("close",l=>{l.target===s&&(o?i():n(),si(s))})})};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ze(r){return r<0?-1:r===0?0:1}function Gi(r,e,t){return(1-t)*r+t*e}function wd(r,e,t){return t<r?r:t>e?e:t}function de(r,e,t){return t<r?r:t>e?e:t}function Hr(r){return r=r%360,r<0&&(r=r+360),r}function ze(r){return r=r%360,r<0&&(r=r+360),r}function kd(r,e){return ze(e-r)<=180?1:-1}function ia(r,e){return 180-Math.abs(Math.abs(r-e)-180)}function Vn(r,e){const t=r[0]*e[0][0]+r[1]*e[0][1]+r[2]*e[0][2],i=r[0]*e[1][0]+r[1]*e[1][1]+r[2]*e[1][2],n=r[0]*e[2][0]+r[1]*e[2][1]+r[2]*e[2][2];return[t,i,n]}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ra=[[.41233895,.35762064,.18051042],[.2126,.7152,.0722],[.01932141,.11916382,.95034478]],Cd=[[3.2413774792388685,-1.5376652402851851,-.49885366846268053],[-.9691452513005321,1.8758853451067872,.04156585616912061],[.05562093689691305,-.20395524564742123,1.0571799111220335]],po=[95.047,100,108.883];function tn(r,e,t){return(255<<24|(r&255)<<16|(e&255)<<8|t&255)>>>0}function Xo(r){const e=ai(r[0]),t=ai(r[1]),i=ai(r[2]);return tn(e,t,i)}function mr(r){return r>>16&255}function fr(r){return r>>8&255}function gr(r){return r&255}function na(r,e,t){const i=Cd,n=i[0][0]*r+i[0][1]*e+i[0][2]*t,o=i[1][0]*r+i[1][1]*e+i[1][2]*t,s=i[2][0]*r+i[2][1]*e+i[2][2]*t,l=ai(n),c=ai(o),u=ai(s);return tn(l,c,u)}function xd(r){const e=xt(mr(r)),t=xt(fr(r)),i=xt(gr(r));return Vn([e,t,i],ra)}function $d(r,e,t){const i=po,n=(r+16)/116,o=e/500+n,s=n-t/200,l=Ar(o),c=Ar(n),u=Ar(s),h=l*i[0],p=c*i[1],g=u*i[2];return na(h,p,g)}function Pd(r){const e=xt(mr(r)),t=xt(fr(r)),i=xt(gr(r)),n=ra,o=n[0][0]*e+n[0][1]*t+n[0][2]*i,s=n[1][0]*e+n[1][1]*t+n[1][2]*i,l=n[2][0]*e+n[2][1]*t+n[2][2]*i,c=po,u=o/c[0],h=s/c[1],p=l/c[2],g=Xi(u),w=Xi(h),k=Xi(p),C=116*w-16,x=500*(g-w),T=200*(w-k);return[C,x,T]}function Sd(r){const e=Ut(r),t=ai(e);return tn(t,t,t)}function Hn(r){const e=xd(r)[1];return 116*Xi(e/100)-16}function Ut(r){return 100*Ar((r+16)/116)}function Un(r){return Xi(r/100)*116-16}function xt(r){const e=r/255;return e<=.040449936?e/12.92*100:Math.pow((e+.055)/1.055,2.4)*100}function ai(r){const e=r/100;let t=0;return e<=.0031308?t=e*12.92:t=1.055*Math.pow(e,1/2.4)-.055,wd(0,255,Math.round(t*255))}function Ed(){return po}function Xi(r){const e=.008856451679035631,t=24389/27;return r>e?Math.pow(r,1/3):(t*r+16)/116}function Ar(r){const e=.008856451679035631,t=24389/27,i=r*r*r;return i>e?i:(116*r-16)/t}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ad(r){const e=mr(r),t=fr(r),i=gr(r),n=[e.toString(16),t.toString(16),i.toString(16)];for(const[o,s]of n.entries())s.length===1&&(n[o]="0"+s);return"#"+n.join("")}function Td(r){r=r.replace("#","");const e=r.length===3,t=r.length===6,i=r.length===8;if(!e&&!t&&!i)throw new Error("unexpected hex "+r);let n=0,o=0,s=0;return e?(n=At(r.slice(0,1).repeat(2)),o=At(r.slice(1,2).repeat(2)),s=At(r.slice(2,3).repeat(2))):t?(n=At(r.slice(0,2)),o=At(r.slice(2,4)),s=At(r.slice(4,6))):i&&(n=At(r.slice(2,4)),o=At(r.slice(4,6)),s=At(r.slice(6,8))),(255<<24|(n&255)<<16|(o&255)<<8|s&255)>>>0}function At(r){return parseInt(r,16)}const Ur=r=>{if(typeof r!="string"||!/^#?(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(r))throw new TypeError("Expected a hexadecimal color");return Td(r)};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ct{static make(e=Ed(),t=200/Math.PI*Ut(50)/100,i=50,n=2,o=!1){const s=e,l=s[0]*.401288+s[1]*.650173+s[2]*-.051461,c=s[0]*-.250268+s[1]*1.204414+s[2]*.045854,u=s[0]*-.002079+s[1]*.048952+s[2]*.953127,h=.8+n/10,p=h>=.9?Gi(.59,.69,(h-.9)*10):Gi(.525,.59,(h-.8)*10);let g=o?1:h*(1-1/3.6*Math.exp((-t-42)/92));g=g>1?1:g<0?0:g;const w=h,k=[g*(100/l)+1-g,g*(100/c)+1-g,g*(100/u)+1-g],C=1/(5*t+1),x=C*C*C*C,T=1-x,D=x*t+.1*T*T*Math.cbrt(5*t),K=Ut(i)/e[1],G=1.48+Math.sqrt(K),R=.725/Math.pow(K,.2),I=R,P=[Math.pow(D*k[0]*l/100,.42),Math.pow(D*k[1]*c/100,.42),Math.pow(D*k[2]*u/100,.42)],V=[400*P[0]/(P[0]+27.13),400*P[1]/(P[1]+27.13),400*P[2]/(P[2]+27.13)],F=(2*V[0]+V[1]+.05*V[2])*R;return new Ct(K,F,R,I,p,w,k,D,Math.pow(D,.25),G)}constructor(e,t,i,n,o,s,l,c,u,h){this.n=e,this.aw=t,this.nbb=i,this.ncb=n,this.c=o,this.nc=s,this.rgbD=l,this.fl=c,this.fLRoot=u,this.z=h}}Ct.DEFAULT=Ct.make();/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pe{constructor(e,t,i,n,o,s,l,c,u){this.hue=e,this.chroma=t,this.j=i,this.q=n,this.m=o,this.s=s,this.jstar=l,this.astar=c,this.bstar=u}distance(e){const t=this.jstar-e.jstar,i=this.astar-e.astar,n=this.bstar-e.bstar,o=Math.sqrt(t*t+i*i+n*n);return 1.41*Math.pow(o,.63)}static fromInt(e){return Pe.fromIntInViewingConditions(e,Ct.DEFAULT)}static fromIntInViewingConditions(e,t){const i=(e&16711680)>>16,n=(e&65280)>>8,o=e&255,s=xt(i),l=xt(n),c=xt(o),u=.41233895*s+.35762064*l+.18051042*c,h=.2126*s+.7152*l+.0722*c,p=.01932141*s+.11916382*l+.95034478*c,g=.401288*u+.650173*h-.051461*p,w=-.250268*u+1.204414*h+.045854*p,k=-.002079*u+.048952*h+.953127*p,C=t.rgbD[0]*g,x=t.rgbD[1]*w,T=t.rgbD[2]*k,D=Math.pow(t.fl*Math.abs(C)/100,.42),K=Math.pow(t.fl*Math.abs(x)/100,.42),G=Math.pow(t.fl*Math.abs(T)/100,.42),R=Ze(C)*400*D/(D+27.13),I=Ze(x)*400*K/(K+27.13),P=Ze(T)*400*G/(G+27.13),V=(11*R+-12*I+P)/11,F=(R+I-2*P)/9,J=(20*R+20*I+21*P)/20,ne=(40*R+20*I+P)/20,z=Math.atan2(F,V)*180/Math.PI,le=ze(z),ce=le*Math.PI/180,ve=ne*t.nbb,Oe=100*Math.pow(ve/t.aw,t.c*t.z),_t=4/t.c*Math.sqrt(Oe/100)*(t.aw+4)*t.fLRoot,Zt=le<20.14?le+360:le,at=.25*(Math.cos(Zt*Math.PI/180+2)+3.8),vi=5e4/13*at*t.nc*t.ncb*Math.sqrt(V*V+F*F)/(J+.305),Qt=Math.pow(vi,.9)*Math.pow(1.64-Math.pow(.29,t.n),.73),_i=Qt*Math.sqrt(Oe/100),go=_i*t.fLRoot,pa=50*Math.sqrt(Qt*t.c/(t.aw+4)),ma=(1+100*.007)*Oe/(1+.007*Oe),vo=1/.0228*Math.log(1+.0228*go),fa=vo*Math.cos(ce),ga=vo*Math.sin(ce);return new Pe(le,_i,Oe,_t,go,pa,ma,fa,ga)}static fromJch(e,t,i){return Pe.fromJchInViewingConditions(e,t,i,Ct.DEFAULT)}static fromJchInViewingConditions(e,t,i,n){const o=4/n.c*Math.sqrt(e/100)*(n.aw+4)*n.fLRoot,s=t*n.fLRoot,l=t/Math.sqrt(e/100),c=50*Math.sqrt(l*n.c/(n.aw+4)),u=i*Math.PI/180,h=(1+100*.007)*e/(1+.007*e),p=1/.0228*Math.log(1+.0228*s),g=p*Math.cos(u),w=p*Math.sin(u);return new Pe(i,t,e,o,s,c,h,g,w)}static fromUcs(e,t,i){return Pe.fromUcsInViewingConditions(e,t,i,Ct.DEFAULT)}static fromUcsInViewingConditions(e,t,i,n){const o=t,s=i,l=Math.sqrt(o*o+s*s),u=(Math.exp(l*.0228)-1)/.0228/n.fLRoot;let h=Math.atan2(s,o)*(180/Math.PI);h<0&&(h+=360);const p=e/(1-(e-100)*.007);return Pe.fromJchInViewingConditions(p,u,h,n)}toInt(){return this.viewed(Ct.DEFAULT)}viewed(e){const t=this.chroma===0||this.j===0?0:this.chroma/Math.sqrt(this.j/100),i=Math.pow(t/Math.pow(1.64-Math.pow(.29,e.n),.73),1/.9),n=this.hue*Math.PI/180,o=.25*(Math.cos(n+2)+3.8),s=e.aw*Math.pow(this.j/100,1/e.c/e.z),l=o*(5e4/13)*e.nc*e.ncb,c=s/e.nbb,u=Math.sin(n),h=Math.cos(n),p=23*(c+.305)*i/(23*l+11*i*h+108*i*u),g=p*h,w=p*u,k=(460*c+451*g+288*w)/1403,C=(460*c-891*g-261*w)/1403,x=(460*c-220*g-6300*w)/1403,T=Math.max(0,27.13*Math.abs(k)/(400-Math.abs(k))),D=Ze(k)*(100/e.fl)*Math.pow(T,1/.42),K=Math.max(0,27.13*Math.abs(C)/(400-Math.abs(C))),G=Ze(C)*(100/e.fl)*Math.pow(K,1/.42),R=Math.max(0,27.13*Math.abs(x)/(400-Math.abs(x))),I=Ze(x)*(100/e.fl)*Math.pow(R,1/.42),P=D/e.rgbD[0],V=G/e.rgbD[1],F=I/e.rgbD[2],J=1.86206786*P-1.01125463*V+.14918677*F,ne=.38752654*P+.62144744*V-.00897398*F,me=-.0158415*P-.03412294*V+1.04996444*F;return na(J,ne,me)}static fromXyzInViewingConditions(e,t,i,n){const o=.401288*e+.650173*t-.051461*i,s=-.250268*e+1.204414*t+.045854*i,l=-.002079*e+.048952*t+.953127*i,c=n.rgbD[0]*o,u=n.rgbD[1]*s,h=n.rgbD[2]*l,p=Math.pow(n.fl*Math.abs(c)/100,.42),g=Math.pow(n.fl*Math.abs(u)/100,.42),w=Math.pow(n.fl*Math.abs(h)/100,.42),k=Ze(c)*400*p/(p+27.13),C=Ze(u)*400*g/(g+27.13),x=Ze(h)*400*w/(w+27.13),T=(11*k+-12*C+x)/11,D=(k+C-2*x)/9,K=(20*k+20*C+21*x)/20,G=(40*k+20*C+x)/20,I=Math.atan2(D,T)*180/Math.PI,P=I<0?I+360:I>=360?I-360:I,V=P*Math.PI/180,F=G*n.nbb,J=100*Math.pow(F/n.aw,n.c*n.z),ne=4/n.c*Math.sqrt(J/100)*(n.aw+4)*n.fLRoot,me=P<20.14?P+360:P,z=1/4*(Math.cos(me*Math.PI/180+2)+3.8),ce=5e4/13*z*n.nc*n.ncb*Math.sqrt(T*T+D*D)/(K+.305),ve=Math.pow(ce,.9)*Math.pow(1.64-Math.pow(.29,n.n),.73),Oe=ve*Math.sqrt(J/100),_t=Oe*n.fLRoot,Zt=50*Math.sqrt(ve*n.c/(n.aw+4)),at=(1+100*.007)*J/(1+.007*J),gi=Math.log(1+.0228*_t)/.0228,vi=gi*Math.cos(V),Qt=gi*Math.sin(V);return new Pe(P,Oe,J,ne,_t,Zt,at,vi,Qt)}xyzInViewingConditions(e){const t=this.chroma===0||this.j===0?0:this.chroma/Math.sqrt(this.j/100),i=Math.pow(t/Math.pow(1.64-Math.pow(.29,e.n),.73),1/.9),n=this.hue*Math.PI/180,o=.25*(Math.cos(n+2)+3.8),s=e.aw*Math.pow(this.j/100,1/e.c/e.z),l=o*(5e4/13)*e.nc*e.ncb,c=s/e.nbb,u=Math.sin(n),h=Math.cos(n),p=23*(c+.305)*i/(23*l+11*i*h+108*i*u),g=p*h,w=p*u,k=(460*c+451*g+288*w)/1403,C=(460*c-891*g-261*w)/1403,x=(460*c-220*g-6300*w)/1403,T=Math.max(0,27.13*Math.abs(k)/(400-Math.abs(k))),D=Ze(k)*(100/e.fl)*Math.pow(T,1/.42),K=Math.max(0,27.13*Math.abs(C)/(400-Math.abs(C))),G=Ze(C)*(100/e.fl)*Math.pow(K,1/.42),R=Math.max(0,27.13*Math.abs(x)/(400-Math.abs(x))),I=Ze(x)*(100/e.fl)*Math.pow(R,1/.42),P=D/e.rgbD[0],V=G/e.rgbD[1],F=I/e.rgbD[2],J=1.86206786*P-1.01125463*V+.14918677*F,ne=.38752654*P+.62144744*V-.00897398*F,me=-.0158415*P-.03412294*V+1.04996444*F;return[J,ne,me]}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{static sanitizeRadians(e){return(e+Math.PI*8)%(Math.PI*2)}static trueDelinearized(e){const t=e/100;let i=0;return t<=.0031308?i=t*12.92:i=1.055*Math.pow(t,1/2.4)-.055,i*255}static chromaticAdaptation(e){const t=Math.pow(Math.abs(e),.42);return Ze(e)*400*t/(t+27.13)}static hueOf(e){const t=Vn(e,U.SCALED_DISCOUNT_FROM_LINRGB),i=U.chromaticAdaptation(t[0]),n=U.chromaticAdaptation(t[1]),o=U.chromaticAdaptation(t[2]),s=(11*i+-12*n+o)/11,l=(i+n-2*o)/9;return Math.atan2(l,s)}static areInCyclicOrder(e,t,i){const n=U.sanitizeRadians(t-e),o=U.sanitizeRadians(i-e);return n<o}static intercept(e,t,i){return(t-e)/(i-e)}static lerpPoint(e,t,i){return[e[0]+(i[0]-e[0])*t,e[1]+(i[1]-e[1])*t,e[2]+(i[2]-e[2])*t]}static setCoordinate(e,t,i,n){const o=U.intercept(e[n],t,i[n]);return U.lerpPoint(e,o,i)}static isBounded(e){return 0<=e&&e<=100}static nthVertex(e,t){const i=U.Y_FROM_LINRGB[0],n=U.Y_FROM_LINRGB[1],o=U.Y_FROM_LINRGB[2],s=t%4<=1?0:100,l=t%2===0?0:100;if(t<4){const c=s,u=l,h=(e-c*n-u*o)/i;return U.isBounded(h)?[h,c,u]:[-1,-1,-1]}else if(t<8){const c=s,u=l,h=(e-u*i-c*o)/n;return U.isBounded(h)?[u,h,c]:[-1,-1,-1]}else{const c=s,u=l,h=(e-c*i-u*n)/o;return U.isBounded(h)?[c,u,h]:[-1,-1,-1]}}static bisectToSegment(e,t){let i=[-1,-1,-1],n=i,o=0,s=0,l=!1,c=!0;for(let u=0;u<12;u++){const h=U.nthVertex(e,u);if(h[0]<0)continue;const p=U.hueOf(h);if(!l){i=h,n=h,o=p,s=p,l=!0;continue}(c||U.areInCyclicOrder(o,p,s))&&(c=!1,U.areInCyclicOrder(o,t,p)?(n=h,s=p):(i=h,o=p))}return[i,n]}static midpoint(e,t){return[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2]}static criticalPlaneBelow(e){return Math.floor(e-.5)}static criticalPlaneAbove(e){return Math.ceil(e-.5)}static bisectToLimit(e,t){const i=U.bisectToSegment(e,t);let n=i[0],o=U.hueOf(n),s=i[1];for(let l=0;l<3;l++)if(n[l]!==s[l]){let c=-1,u=255;n[l]<s[l]?(c=U.criticalPlaneBelow(U.trueDelinearized(n[l])),u=U.criticalPlaneAbove(U.trueDelinearized(s[l]))):(c=U.criticalPlaneAbove(U.trueDelinearized(n[l])),u=U.criticalPlaneBelow(U.trueDelinearized(s[l])));for(let h=0;h<8&&!(Math.abs(u-c)<=1);h++){const p=Math.floor((c+u)/2),g=U.CRITICAL_PLANES[p],w=U.setCoordinate(n,g,s,l),k=U.hueOf(w);U.areInCyclicOrder(o,t,k)?(s=w,u=p):(n=w,o=k,c=p)}}return U.midpoint(n,s)}static inverseChromaticAdaptation(e){const t=Math.abs(e),i=Math.max(0,27.13*t/(400-t));return Ze(e)*Math.pow(i,1/.42)}static findResultByJ(e,t,i){let n=Math.sqrt(i)*11;const o=Ct.DEFAULT,s=1/Math.pow(1.64-Math.pow(.29,o.n),.73),c=.25*(Math.cos(e+2)+3.8)*(5e4/13)*o.nc*o.ncb,u=Math.sin(e),h=Math.cos(e);for(let p=0;p<5;p++){const g=n/100,w=t===0||n===0?0:t/Math.sqrt(g),k=Math.pow(w*s,1/.9),x=o.aw*Math.pow(g,1/o.c/o.z)/o.nbb,T=23*(x+.305)*k/(23*c+11*k*h+108*k*u),D=T*h,K=T*u,G=(460*x+451*D+288*K)/1403,R=(460*x-891*D-261*K)/1403,I=(460*x-220*D-6300*K)/1403,P=U.inverseChromaticAdaptation(G),V=U.inverseChromaticAdaptation(R),F=U.inverseChromaticAdaptation(I),J=Vn([P,V,F],U.LINRGB_FROM_SCALED_DISCOUNT);if(J[0]<0||J[1]<0||J[2]<0)return 0;const ne=U.Y_FROM_LINRGB[0],me=U.Y_FROM_LINRGB[1],z=U.Y_FROM_LINRGB[2],le=ne*J[0]+me*J[1]+z*J[2];if(le<=0)return 0;if(p===4||Math.abs(le-i)<.002)return J[0]>100.01||J[1]>100.01||J[2]>100.01?0:Xo(J);n=n-(le-i)*n/(2*le)}return 0}static solveToInt(e,t,i){if(t<1e-4||i<1e-4||i>99.9999)return Sd(i);e=ze(e);const n=e/180*Math.PI,o=Ut(i),s=U.findResultByJ(n,t,o);if(s!==0)return s;const l=U.bisectToLimit(o,n);return Xo(l)}static solveToCam(e,t,i){return Pe.fromInt(U.solveToInt(e,t,i))}}U.SCALED_DISCOUNT_FROM_LINRGB=[[.001200833568784504,.002389694492170889,.0002795742885861124],[.0005891086651375999,.0029785502573438758,.0003270666104008398],[.00010146692491640572,.0005364214359186694,.0032979401770712076]];U.LINRGB_FROM_SCALED_DISCOUNT=[[1373.2198709594231,-1100.4251190754821,-7.278681089101213],[-271.815969077903,559.6580465940733,-32.46047482791194],[1.9622899599665666,-57.173814538844006,308.7233197812385]];U.Y_FROM_LINRGB=[.2126,.7152,.0722];U.CRITICAL_PLANES=[.015176349177441876,.045529047532325624,.07588174588720938,.10623444424209313,.13658714259697685,.16693984095186062,.19729253930674434,.2276452376616281,.2579979360165119,.28835063437139563,.3188300904430532,.350925934958123,.3848314933096426,.42057480301049466,.458183274052838,.4976837250274023,.5391024159806381,.5824650784040898,.6277969426914107,.6751227633498623,.7244668422128921,.775853049866786,.829304845476233,.8848452951698498,.942497089126609,1.0022825574869039,1.0642236851973577,1.1283421258858297,1.1946592148522128,1.2631959812511864,1.3339731595349034,1.407011200216447,1.4823302800086415,1.5599503113873272,1.6398909516233677,1.7221716113234105,1.8068114625156377,1.8938294463134073,1.9832442801866852,2.075074464868551,2.1693382909216234,2.2660538449872063,2.36523901573795,2.4669114995532007,2.5710888059345764,2.6777882626779785,2.7870270208169257,2.898822059350997,3.0131901897720907,3.1301480604002863,3.2497121605402226,3.3718988244681087,3.4967242352587946,3.624204428461639,3.754355295633311,3.887192587735158,4.022731918402185,4.160988767090289,4.301978482107941,4.445716283538092,4.592217266055746,4.741496401646282,4.893568542229298,5.048448422192488,5.20615066083972,5.3666897647573375,5.5300801301023865,5.696336044816294,5.865471690767354,6.037501145825082,6.212438385869475,6.390297286737924,6.571091626112461,6.7548350853498045,6.941541251256611,7.131223617812143,7.323895587840543,7.5195704746346665,7.7182615035334345,7.919981813454504,8.124744458384042,8.332562408825165,8.543448553206703,8.757415699253682,8.974476575321063,9.194643831691977,9.417930041841839,9.644347703669503,9.873909240696694,10.106627003236781,10.342513269534024,10.58158024687427,10.8238400726681,11.069304815507364,11.317986476196008,11.569896988756009,11.825048221409341,12.083451977536606,12.345119996613247,12.610063955123938,12.878295467455942,13.149826086772048,13.42466730586372,13.702830557985108,13.984327217668513,14.269168601521828,14.55736596900856,14.848930523210871,15.143873411576273,15.44220572664832,15.743938506781891,16.04908273684337,16.35764934889634,16.66964922287304,16.985093187232053,17.30399201960269,17.62635644741625,17.95219714852476,18.281524751807332,18.614349837764564,18.95068293910138,19.290534541298456,19.633915083172692,19.98083495742689,20.331304511189067,20.685334046541502,21.042933821039977,21.404114048223256,21.76888489811322,22.137256497705877,22.50923893145328,22.884842241736916,23.264076429332462,23.6469514538663,24.033477234264016,24.42366364919083,24.817520537484558,25.21505769858089,25.61628489293138,26.021211842414342,26.429848230738664,26.842203703840827,27.258287870275353,27.678110301598522,28.10168053274597,28.529008062403893,28.96010235337422,29.39497283293396,29.83362889318845,30.276079891419332,30.722335150426627,31.172403958865512,31.62629557157785,32.08401920991837,32.54558406207592,33.010999283389665,33.4802739966603,33.953417292456834,34.430438229418264,34.911345834551085,35.39614910352207,35.88485700094671,36.37747846067349,36.87402238606382,37.37449765026789,37.87891309649659,38.38727753828926,38.89959975977785,39.41588851594697,39.93615253289054,40.460400508064545,40.98864111053629,41.520882981230194,42.05713473317016,42.597404951718396,43.141702194811224,43.6900349931913,44.24241185063697,44.798841244188324,45.35933162437017,45.92389141541209,46.49252901546552,47.065252796817916,47.64207110610409,48.22299226451468,48.808024568002054,49.3971762874833,49.9904556690408,50.587870934119984,51.189430279724725,51.79514187861014,52.40501387947288,53.0190544071392,53.637271562750364,54.259673423945976,54.88626804504493,55.517063457223934,56.15206766869424,56.79128866487574,57.43473440856916,58.08241284012621,58.734331877617365,59.39049941699807,60.05092333227251,60.715611475655585,61.38457167773311,62.057811747619894,62.7353394731159,63.417162620860914,64.10328893648692,64.79372614476921,65.48848194977529,66.18756403501224,66.89098006357258,67.59873767827808,68.31084450182222,69.02730813691093,69.74813616640164,70.47333615344107,71.20291564160104,71.93688215501312,72.67524319850172,73.41800625771542,74.16517879925733,74.9167682708136,75.67278210128072,76.43322770089146,77.1981124613393,77.96744375590167,78.74122893956174,79.51947534912904,80.30219030335869,81.08938110306934,81.88105503125999,82.67721935322541,83.4778813166706,84.28304815182372,85.09272707154808,85.90692527145302,86.72564993000343,87.54890820862819,88.3767072518277,89.2090541872801,90.04595612594655,90.88742016217518,91.73345337380438,92.58406282226491,93.43925555268066,94.29903859396902,95.16341895893969,96.03240364439274,96.9059996312159,97.78421388448044,98.6670533535366,99.55452497210776];/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B{static from(e,t,i){return new B(U.solveToInt(e,t,i))}static fromInt(e){return new B(e)}toInt(){return this.argb}get hue(){return this.internalHue}set hue(e){this.setInternalState(U.solveToInt(e,this.internalChroma,this.internalTone))}get chroma(){return this.internalChroma}set chroma(e){this.setInternalState(U.solveToInt(this.internalHue,e,this.internalTone))}get tone(){return this.internalTone}set tone(e){this.setInternalState(U.solveToInt(this.internalHue,this.internalChroma,e))}setValue(e,t){this[e]=t}toString(){return`HCT(${this.hue.toFixed(0)}, ${this.chroma.toFixed(0)}, ${this.tone.toFixed(0)})`}static isBlue(e){return e>=250&&e<270}static isYellow(e){return e>=105&&e<125}static isCyan(e){return e>=170&&e<207}constructor(e){this.argb=e;const t=Pe.fromInt(e);this.internalHue=t.hue,this.internalChroma=t.chroma,this.internalTone=Hn(e),this.argb=e}setInternalState(e){const t=Pe.fromInt(e);this.internalHue=t.hue,this.internalChroma=t.chroma,this.internalTone=Hn(e),this.argb=e}inViewingConditions(e){const i=Pe.fromInt(this.toInt()).xyzInViewingConditions(e),n=Pe.fromXyzInViewingConditions(i[0],i[1],i[2],Ct.make());return B.from(n.hue,n.chroma,Un(i[1]))}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mo{static harmonize(e,t){const i=B.fromInt(e),n=B.fromInt(t),o=ia(i.hue,n.hue),s=Math.min(o*.5,15),l=ze(i.hue+s*kd(i.hue,n.hue));return B.from(l,i.chroma,i.tone).toInt()}static hctHue(e,t,i){const n=mo.cam16Ucs(e,t,i),o=Pe.fromInt(n),s=Pe.fromInt(e);return B.from(o.hue,s.chroma,Hn(e)).toInt()}static cam16Ucs(e,t,i){const n=Pe.fromInt(e),o=Pe.fromInt(t),s=n.jstar,l=n.astar,c=n.bstar,u=o.jstar,h=o.astar,p=o.bstar,g=s+(u-s)*i,w=l+(h-l)*i,k=c+(p-c)*i;return Pe.fromUcs(g,w,k).toInt()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ue{static ratioOfTones(e,t){return e=de(0,100,e),t=de(0,100,t),ue.ratioOfYs(Ut(e),Ut(t))}static ratioOfYs(e,t){const i=e>t?e:t,n=i===t?e:t;return(i+5)/(n+5)}static lighter(e,t){if(e<0||e>100)return-1;const i=Ut(e),n=t*(i+5)-5,o=ue.ratioOfYs(n,i),s=Math.abs(o-t);if(o<t&&s>.04)return-1;const l=Un(n)+.4;return l<0||l>100?-1:l}static darker(e,t){if(e<0||e>100)return-1;const i=Ut(e),n=(i+5)/t-5,o=ue.ratioOfYs(i,n),s=Math.abs(o-t);if(o<t&&s>.04)return-1;const l=Un(n)-.4;return l<0||l>100?-1:l}static lighterUnsafe(e,t){const i=ue.lighter(e,t);return i<0?100:i}static darkerUnsafe(e,t){const i=ue.darker(e,t);return i<0?0:i}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sr{static isDisliked(e){const t=Math.round(e.hue)>=90&&Math.round(e.hue)<=111,i=Math.round(e.chroma)>16,n=Math.round(e.tone)<65;return t&&i&&n}static fixIfDisliked(e){return sr.isDisliked(e)?B.from(e.hue,e.chroma,70):e}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A{static fromInt(e){const t=B.fromInt(e);return A.fromHct(t)}static fromHct(e){return new A(e.hue,e.chroma,e)}static fromHueAndChroma(e,t){const i=new Rd(e,t).create();return new A(e,t,i)}constructor(e,t,i){this.hue=e,this.chroma=t,this.keyColor=i,this.cache=new Map}tone(e){let t=this.cache.get(e);return t===void 0&&(e==99&&B.isYellow(this.hue)?t=this.averageArgb(this.tone(98),this.tone(100)):t=B.from(this.hue,this.chroma,e).toInt(),this.cache.set(e,t)),t}getHct(e){return B.fromInt(this.tone(e))}averageArgb(e,t){const i=e>>>16&255,n=e>>>8&255,o=e&255,s=t>>>16&255,l=t>>>8&255,c=t&255,u=Math.round((i+s)/2),h=Math.round((n+l)/2),p=Math.round((o+c)/2);return(255<<24|(u&255)<<16|(h&255)<<8|p&255)>>>0}}class Rd{constructor(e,t){this.hue=e,this.requestedChroma=t,this.chromaCache=new Map,this.maxChromaValue=200}create(){let n=0,o=100;for(;n<o;){const s=Math.floor((n+o)/2),l=this.maxChroma(s)<this.maxChroma(s+1);if(this.maxChroma(s)>=this.requestedChroma-.01)if(Math.abs(n-50)<Math.abs(o-50))o=s;else{if(n===s)return B.from(this.hue,this.requestedChroma,n);n=s}else l?n=s+1:o=s}return B.from(this.hue,this.requestedChroma,n)}maxChroma(e){if(this.chromaCache.has(e))return this.chromaCache.get(e);const t=B.from(this.hue,this.maxChromaValue,e).chroma;return this.chromaCache.set(e,t),t}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Id(r,e,t){if(r.name!==t.name)throw new Error(`Attempting to extend color ${r.name} with color ${t.name} of different name for spec version ${e}.`);if(r.isBackground!==t.isBackground)throw new Error(`Attempting to extend color ${r.name} as a ${r.isBackground?"background":"foreground"} with color ${t.name} as a ${t.isBackground?"background":"foreground"} for spec version ${e}.`)}function S(r,e,t){return Id(r,e,t),y.fromPalette({name:r.name,palette:i=>i.specVersion>=e?t.palette(i):r.palette(i),tone:i=>i.specVersion>=e?t.tone(i):r.tone(i),isBackground:r.isBackground,chromaMultiplier:i=>{const n=i.specVersion>=e?t.chromaMultiplier:r.chromaMultiplier;return n!==void 0?n(i):1},background:i=>{const n=i.specVersion>=e?t.background:r.background;return n!==void 0?n(i):void 0},secondBackground:i=>{const n=i.specVersion>=e?t.secondBackground:r.secondBackground;return n!==void 0?n(i):void 0},contrastCurve:i=>{const n=i.specVersion>=e?t.contrastCurve:r.contrastCurve;return n!==void 0?n(i):void 0},toneDeltaPair:i=>{const n=i.specVersion>=e?t.toneDeltaPair:r.toneDeltaPair;return n!==void 0?n(i):void 0}})}class y{static fromPalette(e){return new y(e.name??"",e.palette,e.tone??y.getInitialToneFromBackground(e.background),e.isBackground??!1,e.chromaMultiplier,e.background,e.secondBackground,e.contrastCurve,e.toneDeltaPair)}static getInitialToneFromBackground(e){return e===void 0?t=>50:t=>e(t)?e(t).getTone(t):50}constructor(e,t,i,n,o,s,l,c,u){if(this.name=e,this.palette=t,this.tone=i,this.isBackground=n,this.chromaMultiplier=o,this.background=s,this.secondBackground=l,this.contrastCurve=c,this.toneDeltaPair=u,this.hctCache=new Map,!s&&l)throw new Error(`Color ${e} has secondBackgrounddefined, but background is not defined.`);if(!s&&c)throw new Error(`Color ${e} has contrastCurvedefined, but background is not defined.`);if(s&&!c)throw new Error(`Color ${e} has backgrounddefined, but contrastCurve is not defined.`)}clone(){return y.fromPalette({name:this.name,palette:this.palette,tone:this.tone,isBackground:this.isBackground,chromaMultiplier:this.chromaMultiplier,background:this.background,secondBackground:this.secondBackground,contrastCurve:this.contrastCurve,toneDeltaPair:this.toneDeltaPair})}clearCache(){this.hctCache.clear()}getArgb(e){return this.getHct(e).toInt()}getHct(e){const t=this.hctCache.get(e);if(t!=null)return t;const i=Jo(e.specVersion).getHct(e,this);return this.hctCache.size>4&&this.hctCache.clear(),this.hctCache.set(e,i),i}getTone(e){return Jo(e.specVersion).getTone(e,this)}static foregroundTone(e,t){const i=ue.lighterUnsafe(e,t),n=ue.darkerUnsafe(e,t),o=ue.ratioOfTones(i,e),s=ue.ratioOfTones(n,e);if(y.tonePrefersLightForeground(e)){const c=Math.abs(o-s)<.1&&o<t&&s<t;return o>=t||o>=s||c?i:n}else return s>=t||s>=o?n:i}static tonePrefersLightForeground(e){return Math.round(e)<60}static toneAllowsLightForeground(e){return Math.round(e)<=49}static enableLightForeground(e){return y.tonePrefersLightForeground(e)&&!y.toneAllowsLightForeground(e)?49:e}}class Dd{getHct(e,t){const i=t.getTone(e);return t.palette(e).getHct(i)}getTone(e,t){const i=e.contrastLevel<0,n=t.toneDeltaPair?t.toneDeltaPair(e):void 0;if(n){const o=n.roleA,s=n.roleB,l=n.delta,c=n.polarity,u=n.stayTogether,h=c==="nearer"||c==="lighter"&&!e.isDark||c==="darker"&&e.isDark,p=h?o:s,g=h?s:o,w=t.name===p.name,k=e.isDark?1:-1;let C=p.tone(e),x=g.tone(e);if(t.background&&p.contrastCurve&&g.contrastCurve){const T=t.background(e),D=p.contrastCurve(e),K=g.contrastCurve(e);if(T&&D&&K){const G=T.getTone(e),R=D.get(e.contrastLevel),I=K.get(e.contrastLevel);ue.ratioOfTones(G,C)<R&&(C=y.foregroundTone(G,R)),ue.ratioOfTones(G,x)<I&&(x=y.foregroundTone(G,I)),i&&(C=y.foregroundTone(G,R),x=y.foregroundTone(G,I))}}return(x-C)*k<l&&(x=de(0,100,C+l*k),(x-C)*k>=l||(C=de(0,100,x-l*k))),50<=C&&C<60?k>0?(C=60,x=Math.max(x,C+l*k)):(C=49,x=Math.min(x,C+l*k)):50<=x&&x<60&&(u?k>0?(C=60,x=Math.max(x,C+l*k)):(C=49,x=Math.min(x,C+l*k)):k>0?x=60:x=49),w?C:x}else{let o=t.tone(e);if(t.background==null||t.background(e)===void 0||t.contrastCurve==null||t.contrastCurve(e)===void 0)return o;const s=t.background(e).getTone(e),l=t.contrastCurve(e).get(e.contrastLevel);if(ue.ratioOfTones(s,o)>=l||(o=y.foregroundTone(s,l)),i&&(o=y.foregroundTone(s,l)),t.isBackground&&50<=o&&o<60&&(ue.ratioOfTones(49,s)>=l?o=49:o=60),t.secondBackground==null||t.secondBackground(e)===void 0)return o;const[c,u]=[t.background,t.secondBackground],[h,p]=[c(e).getTone(e),u(e).getTone(e)],[g,w]=[Math.max(h,p),Math.min(h,p)];if(ue.ratioOfTones(g,o)>=l&&ue.ratioOfTones(w,o)>=l)return o;const k=ue.lighter(g,l),C=ue.darker(w,l),x=[];return k!==-1&&x.push(k),C!==-1&&x.push(C),y.tonePrefersLightForeground(h)||y.tonePrefersLightForeground(p)?k<0?100:k:x.length===1?x[0]:C<0?0:C}}}class Ld{getHct(e,t){const i=t.palette(e),n=t.getTone(e),o=t.chromaMultiplier?t.chromaMultiplier(e):1;if(o===1)return i.getHct(n);const s=i.chroma*o;return n===99&&B.isYellow(i.hue)?A.fromHueAndChroma(i.hue,s).getHct(n):B.from(i.hue,s,n)}getTone(e,t){const i=t.toneDeltaPair?t.toneDeltaPair(e):void 0;if(i){const n=i.roleA,o=i.roleB,s=i.polarity,l=i.constraint,c=s==="darker"||s==="relative_lighter"&&e.isDark||s==="relative_darker"&&!e.isDark?-i.delta:i.delta,u=t.name===n.name,h=u?n:o,p=u?o:n;let g=h.tone(e),w=p.getTone(e);const k=c*(u?1:-1);if(l==="exact"?g=de(0,100,w+k):l==="nearer"?k>0?g=de(0,100,de(w,w+k,g)):g=de(0,100,de(w+k,w,g)):l==="farther"&&(k>0?g=de(w+k,100,g):g=de(0,w+k,g)),t.background&&t.contrastCurve){const C=t.background(e),x=t.contrastCurve(e);if(C&&x){const T=C.getTone(e),D=x.get(e.contrastLevel);g=ue.ratioOfTones(T,g)>=D&&e.contrastLevel>=0?g:y.foregroundTone(T,D)}}return e.platform==="phone"&&t.isBackground&&!t.name.endsWith("_fixed_dim")&&(g>=57?g=de(65,100,g):g=de(0,49,g)),g}else{let n=t.tone(e);if(t.background==null||t.background(e)===void 0||t.contrastCurve==null||t.contrastCurve(e)===void 0)return n;const o=t.background(e).getTone(e),s=t.contrastCurve(e).get(e.contrastLevel);if(n=ue.ratioOfTones(o,n)>=s&&e.contrastLevel>=0?n:y.foregroundTone(o,s),e.platform==="phone"&&t.isBackground&&!t.name.endsWith("_fixed_dim")?n>=57?n=de(65,100,n):n=de(0,49,n):e.platform==="watch"&&t.isBackground&&50<=n&&n<60&&(ue.ratioOfTones(49,o)>=s?n=49:n=60),t.secondBackground==null||t.secondBackground(e)===void 0)return n;const[l,c]=[t.background,t.secondBackground],[u,h]=[l(e).getTone(e),c(e).getTone(e)],[p,g]=[Math.max(u,h),Math.min(u,h)];if(ue.ratioOfTones(p,n)>=s&&ue.ratioOfTones(g,n)>=s)return n;const w=ue.lighter(p,s),k=ue.darker(g,s),C=[];return w!==-1&&C.push(w),k!==-1&&C.push(k),y.tonePrefersLightForeground(u)||y.tonePrefersLightForeground(h)?w<0?100:w:C.length===1?C[0]:k<0?0:k}}}const Md=new Dd,Bd=new Ld;function Jo(r){return r==="2021"?Md:Bd}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pi{constructor(e){this.input=e,this.hctsByTempCache=[],this.hctsByHueCache=[],this.tempsByHctCache=new Map,this.inputRelativeTemperatureCache=-1,this.complementCache=null}get hctsByTemp(){if(this.hctsByTempCache.length>0)return this.hctsByTempCache;const e=this.hctsByHue.concat([this.input]),t=this.tempsByHct;return e.sort((i,n)=>t.get(i)-t.get(n)),this.hctsByTempCache=e,e}get warmest(){return this.hctsByTemp[this.hctsByTemp.length-1]}get coldest(){return this.hctsByTemp[0]}analogous(e=5,t=12){const i=Math.round(this.input.hue),n=this.hctsByHue[i];let o=this.relativeTemperature(n);const s=[n];let l=0;for(let k=0;k<360;k++){const C=Hr(i+k),x=this.hctsByHue[C],T=this.relativeTemperature(x),D=Math.abs(T-o);o=T,l+=D}let c=1;const u=l/t;let h=0;for(o=this.relativeTemperature(n);s.length<t;){const k=Hr(i+c),C=this.hctsByHue[k],x=this.relativeTemperature(C),T=Math.abs(x-o);h+=T;const D=s.length*u;let K=h>=D,G=1;for(;K&&s.length<t;){s.push(C);const R=(s.length+G)*u;K=h>=R,G++}if(o=x,c++,c>360){for(;s.length<t;)s.push(C);break}}const p=[this.input],g=Math.floor((e-1)/2);for(let k=1;k<g+1;k++){let C=0-k;for(;C<0;)C=s.length+C;C>=s.length&&(C=C%s.length),p.splice(0,0,s[C])}const w=e-g-1;for(let k=1;k<w+1;k++){let C=k;for(;C<0;)C=s.length+C;C>=s.length&&(C=C%s.length),p.push(s[C])}return p}get complement(){if(this.complementCache!=null)return this.complementCache;const e=this.coldest.hue,t=this.tempsByHct.get(this.coldest),i=this.warmest.hue,o=this.tempsByHct.get(this.warmest)-t,s=Pi.isBetween(this.input.hue,e,i),l=s?i:e,c=s?e:i,u=1;let h=1e3,p=this.hctsByHue[Math.round(this.input.hue)];const g=1-this.inputRelativeTemperature;for(let w=0;w<=360;w+=1){const k=ze(l+u*w);if(!Pi.isBetween(k,l,c))continue;const C=this.hctsByHue[Math.round(k)],x=(this.tempsByHct.get(C)-t)/o,T=Math.abs(g-x);T<h&&(h=T,p=C)}return this.complementCache=p,this.complementCache}relativeTemperature(e){const t=this.tempsByHct.get(this.warmest)-this.tempsByHct.get(this.coldest),i=this.tempsByHct.get(e)-this.tempsByHct.get(this.coldest);return t===0?.5:i/t}get inputRelativeTemperature(){return this.inputRelativeTemperatureCache>=0?this.inputRelativeTemperatureCache:(this.inputRelativeTemperatureCache=this.relativeTemperature(this.input),this.inputRelativeTemperatureCache)}get tempsByHct(){if(this.tempsByHctCache.size>0)return this.tempsByHctCache;const e=this.hctsByHue.concat([this.input]),t=new Map;for(const i of e)t.set(i,Pi.rawTemperature(i));return this.tempsByHctCache=t,t}get hctsByHue(){if(this.hctsByHueCache.length>0)return this.hctsByHueCache;const e=[];for(let t=0;t<=360;t+=1){const i=B.from(t,this.input.chroma,this.input.tone);e.push(i)}return this.hctsByHueCache=e,this.hctsByHueCache}static isBetween(e,t,i){return t<i?t<=e&&e<=i:t<=e||e<=i}static rawTemperature(e){const t=Pd(e.toInt()),i=ze(Math.atan2(t[2],t[1])*180/Math.PI),n=Math.sqrt(t[1]*t[1]+t[2]*t[2]);return-.5+.02*Math.pow(n,1.07)*Math.cos(ze(i-50)*Math.PI/180)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class E{constructor(e,t,i,n){this.low=e,this.normal=t,this.medium=i,this.high=n}get(e){return e<=-1?this.low:e<0?Gi(this.low,this.normal,(e- -1)/1):e<.5?Gi(this.normal,this.medium,(e-0)/.5):e<1?Gi(this.medium,this.high,(e-.5)/.5):this.high}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ee{constructor(e,t,i,n,o,s){this.roleA=e,this.roleB=t,this.delta=i,this.polarity=n,this.stayTogether=o,this.constraint=s,this.constraint=s??"exact"}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var f;(function(r){r[r.MONOCHROME=0]="MONOCHROME",r[r.NEUTRAL=1]="NEUTRAL",r[r.TONAL_SPOT=2]="TONAL_SPOT",r[r.VIBRANT=3]="VIBRANT",r[r.EXPRESSIVE=4]="EXPRESSIVE",r[r.FIDELITY=5]="FIDELITY",r[r.CONTENT=6]="CONTENT",r[r.RAINBOW=7]="RAINBOW",r[r.FRUIT_SALAD=8]="FRUIT_SALAD",r[r.CMF=9]="CMF"})(f||(f={}));/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bi(r){return r.variant===f.FIDELITY||r.variant===f.CONTENT}function fe(r){return r.variant===f.MONOCHROME}function Fd(r,e,t,i){let n=t,o=B.from(r,e,t);if(o.chroma<e){let s=o.chroma;for(;o.chroma<e;){n+=i?-1:1;const l=B.from(r,e,n);if(s>l.chroma||Math.abs(l.chroma-e)<.4)break;const c=Math.abs(l.chroma-e),u=Math.abs(o.chroma-e);c<u&&(o=l),s=Math.max(s,l.chroma)}}return n}class Od{primaryPaletteKeyColor(){return y.fromPalette({name:"primary_palette_key_color",palette:e=>e.primaryPalette,tone:e=>e.primaryPalette.keyColor.tone})}secondaryPaletteKeyColor(){return y.fromPalette({name:"secondary_palette_key_color",palette:e=>e.secondaryPalette,tone:e=>e.secondaryPalette.keyColor.tone})}tertiaryPaletteKeyColor(){return y.fromPalette({name:"tertiary_palette_key_color",palette:e=>e.tertiaryPalette,tone:e=>e.tertiaryPalette.keyColor.tone})}neutralPaletteKeyColor(){return y.fromPalette({name:"neutral_palette_key_color",palette:e=>e.neutralPalette,tone:e=>e.neutralPalette.keyColor.tone})}neutralVariantPaletteKeyColor(){return y.fromPalette({name:"neutral_variant_palette_key_color",palette:e=>e.neutralVariantPalette,tone:e=>e.neutralVariantPalette.keyColor.tone})}errorPaletteKeyColor(){return y.fromPalette({name:"error_palette_key_color",palette:e=>e.errorPalette,tone:e=>e.errorPalette.keyColor.tone})}background(){return y.fromPalette({name:"background",palette:e=>e.neutralPalette,tone:e=>e.isDark?6:98,isBackground:!0})}onBackground(){return y.fromPalette({name:"on_background",palette:e=>e.neutralPalette,tone:e=>e.isDark?90:10,background:e=>this.background(),contrastCurve:e=>new E(3,3,4.5,7)})}surface(){return y.fromPalette({name:"surface",palette:e=>e.neutralPalette,tone:e=>e.isDark?6:98,isBackground:!0})}surfaceDim(){return y.fromPalette({name:"surface_dim",palette:e=>e.neutralPalette,tone:e=>e.isDark?6:new E(87,87,80,75).get(e.contrastLevel),isBackground:!0})}surfaceBright(){return y.fromPalette({name:"surface_bright",palette:e=>e.neutralPalette,tone:e=>e.isDark?new E(24,24,29,34).get(e.contrastLevel):98,isBackground:!0})}surfaceContainerLowest(){return y.fromPalette({name:"surface_container_lowest",palette:e=>e.neutralPalette,tone:e=>e.isDark?new E(4,4,2,0).get(e.contrastLevel):100,isBackground:!0})}surfaceContainerLow(){return y.fromPalette({name:"surface_container_low",palette:e=>e.neutralPalette,tone:e=>e.isDark?new E(10,10,11,12).get(e.contrastLevel):new E(96,96,96,95).get(e.contrastLevel),isBackground:!0})}surfaceContainer(){return y.fromPalette({name:"surface_container",palette:e=>e.neutralPalette,tone:e=>e.isDark?new E(12,12,16,20).get(e.contrastLevel):new E(94,94,92,90).get(e.contrastLevel),isBackground:!0})}surfaceContainerHigh(){return y.fromPalette({name:"surface_container_high",palette:e=>e.neutralPalette,tone:e=>e.isDark?new E(17,17,21,25).get(e.contrastLevel):new E(92,92,88,85).get(e.contrastLevel),isBackground:!0})}surfaceContainerHighest(){return y.fromPalette({name:"surface_container_highest",palette:e=>e.neutralPalette,tone:e=>e.isDark?new E(22,22,26,30).get(e.contrastLevel):new E(90,90,84,80).get(e.contrastLevel),isBackground:!0})}onSurface(){return y.fromPalette({name:"on_surface",palette:e=>e.neutralPalette,tone:e=>e.isDark?90:10,background:e=>this.highestSurface(e),contrastCurve:e=>new E(4.5,7,11,21)})}surfaceVariant(){return y.fromPalette({name:"surface_variant",palette:e=>e.neutralVariantPalette,tone:e=>e.isDark?30:90,isBackground:!0})}onSurfaceVariant(){return y.fromPalette({name:"on_surface_variant",palette:e=>e.neutralVariantPalette,tone:e=>e.isDark?80:30,background:e=>this.highestSurface(e),contrastCurve:e=>new E(3,4.5,7,11)})}inverseSurface(){return y.fromPalette({name:"inverse_surface",palette:e=>e.neutralPalette,tone:e=>e.isDark?90:20,isBackground:!0})}inverseOnSurface(){return y.fromPalette({name:"inverse_on_surface",palette:e=>e.neutralPalette,tone:e=>e.isDark?20:95,background:e=>this.inverseSurface(),contrastCurve:e=>new E(4.5,7,11,21)})}outline(){return y.fromPalette({name:"outline",palette:e=>e.neutralVariantPalette,tone:e=>e.isDark?60:50,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1.5,3,4.5,7)})}outlineVariant(){return y.fromPalette({name:"outline_variant",palette:e=>e.neutralVariantPalette,tone:e=>e.isDark?30:80,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5)})}shadow(){return y.fromPalette({name:"shadow",palette:e=>e.neutralPalette,tone:e=>0})}scrim(){return y.fromPalette({name:"scrim",palette:e=>e.neutralPalette,tone:e=>0})}surfaceTint(){return y.fromPalette({name:"surface_tint",palette:e=>e.primaryPalette,tone:e=>e.isDark?80:40,isBackground:!0})}primary(){return y.fromPalette({name:"primary",palette:e=>e.primaryPalette,tone:e=>fe(e)?e.isDark?100:0:e.isDark?80:40,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(3,4.5,7,7),toneDeltaPair:e=>new ee(this.primaryContainer(),this.primary(),10,"nearer",!1)})}primaryDim(){}onPrimary(){return y.fromPalette({name:"on_primary",palette:e=>e.primaryPalette,tone:e=>fe(e)?e.isDark?10:90:e.isDark?20:100,background:e=>this.primary(),contrastCurve:e=>new E(4.5,7,11,21)})}primaryContainer(){return y.fromPalette({name:"primary_container",palette:e=>e.primaryPalette,tone:e=>bi(e)?e.sourceColorHct.tone:fe(e)?e.isDark?85:25:e.isDark?30:90,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.primaryContainer(),this.primary(),10,"nearer",!1)})}onPrimaryContainer(){return y.fromPalette({name:"on_primary_container",palette:e=>e.primaryPalette,tone:e=>bi(e)?y.foregroundTone(this.primaryContainer().tone(e),4.5):fe(e)?e.isDark?0:100:e.isDark?90:30,background:e=>this.primaryContainer(),contrastCurve:e=>new E(3,4.5,7,11)})}inversePrimary(){return y.fromPalette({name:"inverse_primary",palette:e=>e.primaryPalette,tone:e=>e.isDark?40:80,background:e=>this.inverseSurface(),contrastCurve:e=>new E(3,4.5,7,7)})}secondary(){return y.fromPalette({name:"secondary",palette:e=>e.secondaryPalette,tone:e=>e.isDark?80:40,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(3,4.5,7,7),toneDeltaPair:e=>new ee(this.secondaryContainer(),this.secondary(),10,"nearer",!1)})}secondaryDim(){}onSecondary(){return y.fromPalette({name:"on_secondary",palette:e=>e.secondaryPalette,tone:e=>fe(e)?e.isDark?10:100:e.isDark?20:100,background:e=>this.secondary(),contrastCurve:e=>new E(4.5,7,11,21)})}secondaryContainer(){return y.fromPalette({name:"secondary_container",palette:e=>e.secondaryPalette,tone:e=>{const t=e.isDark?30:90;return fe(e)?e.isDark?30:85:bi(e)?Fd(e.secondaryPalette.hue,e.secondaryPalette.chroma,t,!e.isDark):t},isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.secondaryContainer(),this.secondary(),10,"nearer",!1)})}onSecondaryContainer(){return y.fromPalette({name:"on_secondary_container",palette:e=>e.secondaryPalette,tone:e=>fe(e)?e.isDark?90:10:bi(e)?y.foregroundTone(this.secondaryContainer().tone(e),4.5):e.isDark?90:30,background:e=>this.secondaryContainer(),contrastCurve:e=>new E(3,4.5,7,11)})}tertiary(){return y.fromPalette({name:"tertiary",palette:e=>e.tertiaryPalette,tone:e=>fe(e)?e.isDark?90:25:e.isDark?80:40,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(3,4.5,7,7),toneDeltaPair:e=>new ee(this.tertiaryContainer(),this.tertiary(),10,"nearer",!1)})}tertiaryDim(){}onTertiary(){return y.fromPalette({name:"on_tertiary",palette:e=>e.tertiaryPalette,tone:e=>fe(e)?e.isDark?10:90:e.isDark?20:100,background:e=>this.tertiary(),contrastCurve:e=>new E(4.5,7,11,21)})}tertiaryContainer(){return y.fromPalette({name:"tertiary_container",palette:e=>e.tertiaryPalette,tone:e=>{if(fe(e))return e.isDark?60:49;if(!bi(e))return e.isDark?30:90;const t=e.tertiaryPalette.getHct(e.sourceColorHct.tone);return sr.fixIfDisliked(t).tone},isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.tertiaryContainer(),this.tertiary(),10,"nearer",!1)})}onTertiaryContainer(){return y.fromPalette({name:"on_tertiary_container",palette:e=>e.tertiaryPalette,tone:e=>fe(e)?e.isDark?0:100:bi(e)?y.foregroundTone(this.tertiaryContainer().tone(e),4.5):e.isDark?90:30,background:e=>this.tertiaryContainer(),contrastCurve:e=>new E(3,4.5,7,11)})}error(){return y.fromPalette({name:"error",palette:e=>e.errorPalette,tone:e=>e.isDark?80:40,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(3,4.5,7,7),toneDeltaPair:e=>new ee(this.errorContainer(),this.error(),10,"nearer",!1)})}errorDim(){}onError(){return y.fromPalette({name:"on_error",palette:e=>e.errorPalette,tone:e=>e.isDark?20:100,background:e=>this.error(),contrastCurve:e=>new E(4.5,7,11,21)})}errorContainer(){return y.fromPalette({name:"error_container",palette:e=>e.errorPalette,tone:e=>e.isDark?30:90,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.errorContainer(),this.error(),10,"nearer",!1)})}onErrorContainer(){return y.fromPalette({name:"on_error_container",palette:e=>e.errorPalette,tone:e=>fe(e)?e.isDark?90:10:e.isDark?90:30,background:e=>this.errorContainer(),contrastCurve:e=>new E(3,4.5,7,11)})}primaryFixed(){return y.fromPalette({name:"primary_fixed",palette:e=>e.primaryPalette,tone:e=>fe(e)?40:90,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.primaryFixed(),this.primaryFixedDim(),10,"lighter",!0)})}primaryFixedDim(){return y.fromPalette({name:"primary_fixed_dim",palette:e=>e.primaryPalette,tone:e=>fe(e)?30:80,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.primaryFixed(),this.primaryFixedDim(),10,"lighter",!0)})}onPrimaryFixed(){return y.fromPalette({name:"on_primary_fixed",palette:e=>e.primaryPalette,tone:e=>fe(e)?100:10,background:e=>this.primaryFixedDim(),secondBackground:e=>this.primaryFixed(),contrastCurve:e=>new E(4.5,7,11,21)})}onPrimaryFixedVariant(){return y.fromPalette({name:"on_primary_fixed_variant",palette:e=>e.primaryPalette,tone:e=>fe(e)?90:30,background:e=>this.primaryFixedDim(),secondBackground:e=>this.primaryFixed(),contrastCurve:e=>new E(3,4.5,7,11)})}secondaryFixed(){return y.fromPalette({name:"secondary_fixed",palette:e=>e.secondaryPalette,tone:e=>fe(e)?80:90,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.secondaryFixed(),this.secondaryFixedDim(),10,"lighter",!0)})}secondaryFixedDim(){return y.fromPalette({name:"secondary_fixed_dim",palette:e=>e.secondaryPalette,tone:e=>fe(e)?70:80,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.secondaryFixed(),this.secondaryFixedDim(),10,"lighter",!0)})}onSecondaryFixed(){return y.fromPalette({name:"on_secondary_fixed",palette:e=>e.secondaryPalette,tone:e=>10,background:e=>this.secondaryFixedDim(),secondBackground:e=>this.secondaryFixed(),contrastCurve:e=>new E(4.5,7,11,21)})}onSecondaryFixedVariant(){return y.fromPalette({name:"on_secondary_fixed_variant",palette:e=>e.secondaryPalette,tone:e=>fe(e)?25:30,background:e=>this.secondaryFixedDim(),secondBackground:e=>this.secondaryFixed(),contrastCurve:e=>new E(3,4.5,7,11)})}tertiaryFixed(){return y.fromPalette({name:"tertiary_fixed",palette:e=>e.tertiaryPalette,tone:e=>fe(e)?40:90,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.tertiaryFixed(),this.tertiaryFixedDim(),10,"lighter",!0)})}tertiaryFixedDim(){return y.fromPalette({name:"tertiary_fixed_dim",palette:e=>e.tertiaryPalette,tone:e=>fe(e)?30:80,isBackground:!0,background:e=>this.highestSurface(e),contrastCurve:e=>new E(1,1,3,4.5),toneDeltaPair:e=>new ee(this.tertiaryFixed(),this.tertiaryFixedDim(),10,"lighter",!0)})}onTertiaryFixed(){return y.fromPalette({name:"on_tertiary_fixed",palette:e=>e.tertiaryPalette,tone:e=>fe(e)?100:10,background:e=>this.tertiaryFixedDim(),secondBackground:e=>this.tertiaryFixed(),contrastCurve:e=>new E(4.5,7,11,21)})}onTertiaryFixedVariant(){return y.fromPalette({name:"on_tertiary_fixed_variant",palette:e=>e.tertiaryPalette,tone:e=>fe(e)?90:30,background:e=>this.tertiaryFixedDim(),secondBackground:e=>this.tertiaryFixed(),contrastCurve:e=>new E(3,4.5,7,11)})}highestSurface(e){return e.isDark?this.surfaceBright():this.surfaceDim()}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ie(r,e=0,t=100,i=1){let n=oa(r.hue,r.chroma*i,100,!0);return de(e,t,n)}function zt(r,e=0,t=100){let i=oa(r.hue,r.chroma,0,!1);return de(e,t,i)}function oa(r,e,t,i){let n=t,o=B.from(r,e,n);for(;o.chroma<e&&!(t<0||t>100);){t+=i?-1:1;const s=B.from(r,e,t);o.chroma<s.chroma&&(o=s,n=t)}return n}function Zo(r,e){return Math.abs(r.chroma-e)<.4}function rn(r,e,t,i){if(i===t)return t;let n=t,o=n;const s=i<t?-1:1;let l=B.from(r,e,t);for(;l.chroma<e&&!Zo(l,e);){if(o+=s,o<i&&i<t)return n;if(o>i&&i>t)return n;const c=B.from(r,e,o);if(Zo(c,e))return o;const u=Math.abs(c.chroma-e),h=Math.abs(l.chroma-e);u<h&&(l=c,n=o)}return n}function ii(r,e){const t=y.foregroundTone(25,7);return rn(r.hue,r.chroma,e,t)}function ri(r,e){const t=Math.min(ii(r,e)-5,e),i=y.foregroundTone(25,4.5);return rn(r.hue,r.chroma,t,i)}function _d(r,e){const t=Math.min(ri(r,e)-5,e),i=y.foregroundTone(0,7);return rn(r.hue,r.chroma,t,i)}function X(r){return r===1.5?new E(1.5,1.5,3,5.5):r===3?new E(3,3,4.5,7):r===4.5?new E(4.5,4.5,7,11):r===6?new E(6,6,7,11):r===7?new E(7,7,11,21):r===9?new E(9,9,11,21):r===11?new E(11,11,21,21):r===21?new E(21,21,21,21):new E(r,r,7,21)}class Nd extends Od{surface(){const e=y.fromPalette({name:"surface",palette:t=>t.neutralPalette,tone:t=>(super.surface().tone(t),t.platform==="phone"?t.isDark?4:B.isYellow(t.neutralPalette.hue)?99:t.variant===f.VIBRANT?97:98:0),isBackground:!0});return S(super.surface(),"2025",e)}surfaceDim(){const e=y.fromPalette({name:"surface_dim",palette:t=>t.neutralPalette,tone:t=>t.isDark||t.platform==="watch"?4:B.isYellow(t.neutralPalette.hue)?90:t.variant===f.VIBRANT?85:87,isBackground:!0,chromaMultiplier:t=>{if(!t.isDark&&t.platform==="phone"){if(t.variant===f.NEUTRAL)return 2.5;if(t.variant===f.TONAL_SPOT)return 1.7;if(t.variant===f.EXPRESSIVE)return B.isYellow(t.neutralPalette.hue)?2.7:1.75;if(t.variant===f.VIBRANT)return 1.36}return 1}});return S(super.surfaceDim(),"2025",e)}surfaceBright(){const e=y.fromPalette({name:"surface_bright",palette:t=>t.neutralPalette,tone:t=>t.isDark||t.platform==="watch"?18:B.isYellow(t.neutralPalette.hue)?99:t.variant===f.VIBRANT?97:98,isBackground:!0,chromaMultiplier:t=>{if(t.isDark||t.platform==="watch"){if(t.variant===f.NEUTRAL)return 2.5;if(t.variant===f.TONAL_SPOT)return 1.7;if(t.variant===f.EXPRESSIVE)return B.isYellow(t.neutralPalette.hue)?2.7:1.75;if(t.variant===f.VIBRANT)return 1.36}return 1}});return S(super.surfaceBright(),"2025",e)}surfaceContainerLowest(){const e=y.fromPalette({name:"surface_container_lowest",palette:t=>t.neutralPalette,tone:t=>t.isDark||t.platform==="watch"?0:100,isBackground:!0});return S(super.surfaceContainerLowest(),"2025",e)}surfaceContainerLow(){const e=y.fromPalette({name:"surface_container_low",palette:t=>t.neutralPalette,tone:t=>t.platform==="phone"?t.isDark?6:B.isYellow(t.neutralPalette.hue)?98:t.variant===f.VIBRANT?95:96:15,isBackground:!0,chromaMultiplier:t=>{if(t.platform==="phone"){if(t.variant===f.NEUTRAL)return 1.3;if(t.variant===f.TONAL_SPOT)return 1.25;if(t.variant===f.EXPRESSIVE)return B.isYellow(t.neutralPalette.hue)?1.3:1.15;if(t.variant===f.VIBRANT)return 1.08}return 1}});return S(super.surfaceContainerLow(),"2025",e)}surfaceContainer(){const e=y.fromPalette({name:"surface_container",palette:t=>t.neutralPalette,tone:t=>t.platform==="phone"?t.isDark?9:B.isYellow(t.neutralPalette.hue)?96:t.variant===f.VIBRANT?92:94:20,isBackground:!0,chromaMultiplier:t=>{if(t.platform==="phone"){if(t.variant===f.NEUTRAL)return 1.6;if(t.variant===f.TONAL_SPOT)return 1.4;if(t.variant===f.EXPRESSIVE)return B.isYellow(t.neutralPalette.hue)?1.6:1.3;if(t.variant===f.VIBRANT)return 1.15}return 1}});return S(super.surfaceContainer(),"2025",e)}surfaceContainerHigh(){const e=y.fromPalette({name:"surface_container_high",palette:t=>t.neutralPalette,tone:t=>t.platform==="phone"?t.isDark?12:B.isYellow(t.neutralPalette.hue)?94:t.variant===f.VIBRANT?90:92:25,isBackground:!0,chromaMultiplier:t=>{if(t.platform==="phone"){if(t.variant===f.NEUTRAL)return 1.9;if(t.variant===f.TONAL_SPOT)return 1.5;if(t.variant===f.EXPRESSIVE)return B.isYellow(t.neutralPalette.hue)?1.95:1.45;if(t.variant===f.VIBRANT)return 1.22}return 1}});return S(super.surfaceContainerHigh(),"2025",e)}surfaceContainerHighest(){const e=y.fromPalette({name:"surface_container_highest",palette:t=>t.neutralPalette,tone:t=>t.isDark||t.platform==="watch"?15:B.isYellow(t.neutralPalette.hue)?92:t.variant===f.VIBRANT?88:90,isBackground:!0,chromaMultiplier:t=>t.variant===f.NEUTRAL?2.2:t.variant===f.TONAL_SPOT?1.7:t.variant===f.EXPRESSIVE?B.isYellow(t.neutralPalette.hue)?2.3:1.6:t.variant===f.VIBRANT?1.29:1});return S(super.surfaceContainerHighest(),"2025",e)}onSurface(){const e=y.fromPalette({name:"on_surface",palette:t=>t.neutralPalette,tone:t=>t.platform==="phone"&&t.variant===f.VIBRANT?ie(t.neutralPalette,0,100,1.1):y.getInitialToneFromBackground(i=>i.platform==="phone"?this.highestSurface(i):this.surfaceContainerHigh())(t),chromaMultiplier:t=>{if(t.platform==="phone"){if(t.variant===f.NEUTRAL)return 2.2;if(t.variant===f.TONAL_SPOT)return 1.7;if(t.variant===f.EXPRESSIVE)return B.isYellow(t.neutralPalette.hue)?t.isDark?3:2.3:1.6}return 1},background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?t.isDark?X(11):X(9):new E(4.5,9,11,21)});return S(super.onSurface(),"2025",e)}onSurfaceVariant(){const e=y.fromPalette({name:"on_surface_variant",palette:t=>t.platform==="watch"?t.neutralVariantPalette:t.neutralPalette,chromaMultiplier:t=>{if(t.platform==="phone"){if(t.variant===f.NEUTRAL)return 2.2;if(t.variant===f.TONAL_SPOT)return 1.7;if(t.variant===f.EXPRESSIVE)return B.isYellow(t.neutralPalette.hue)?t.isDark?3:2.3:1.6}return 1},background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?t.isDark?X(6):X(4.5):new E(3,7,7,11)});return S(super.onSurfaceVariant(),"2025",e)}outline(){const e=y.fromPalette({name:"outline",palette:t=>t.platform==="watch"?t.neutralVariantPalette:t.neutralPalette,chromaMultiplier:t=>{if(t.platform==="phone"){if(t.variant===f.NEUTRAL)return 2.2;if(t.variant===f.TONAL_SPOT)return 1.7;if(t.variant===f.EXPRESSIVE)return B.isYellow(t.neutralPalette.hue)?t.isDark?3:2.3:1.6}return 1},background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?X(3):new E(1.5,4.5,4.5,7)});return S(super.outline(),"2025",e)}outlineVariant(){const e=y.fromPalette({name:"outline_variant",palette:t=>t.platform==="watch"?t.neutralVariantPalette:t.neutralPalette,chromaMultiplier:t=>{if(t.platform==="phone"){if(t.variant===f.NEUTRAL)return 2.2;if(t.variant===f.TONAL_SPOT)return 1.7;if(t.variant===f.EXPRESSIVE)return B.isYellow(t.neutralPalette.hue)?t.isDark?3:2.3:1.6}return 1},background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?X(1.5):new E(1,3,3,4.5)});return S(super.outlineVariant(),"2025",e)}inverseSurface(){const e=y.fromPalette({name:"inverse_surface",palette:t=>t.neutralPalette,tone:t=>t.isDark||t.platform==="watch"?98:4,isBackground:!0});return S(super.inverseSurface(),"2025",e)}inverseOnSurface(){const e=y.fromPalette({name:"inverse_on_surface",palette:t=>t.neutralPalette,background:t=>this.inverseSurface(),contrastCurve:t=>X(7)});return S(super.inverseOnSurface(),"2025",e)}primary(){const e=y.fromPalette({name:"primary",palette:t=>t.primaryPalette,tone:t=>t.platform==="watch"?t.variant===f.NEUTRAL?90:ii(t.primaryPalette,t.variant===f.TONAL_SPOT?90:100):t.variant===f.NEUTRAL?t.isDark?80:40:t.variant===f.TONAL_SPOT?t.isDark?80:ie(t.primaryPalette):t.variant===f.EXPRESSIVE?ie(t.primaryPalette,0,t.isDark?B.isCyan(t.primaryPalette.hue)?88:98:B.isYellow(t.primaryPalette.hue)?25:98):ie(t.primaryPalette,0,B.isCyan(t.primaryPalette.hue)?88:98),isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?X(4.5):X(7),toneDeltaPair:t=>t.platform==="phone"?new ee(this.primaryContainer(),this.primary(),5,"relative_lighter",!0,"farther"):void 0});return S(super.primary(),"2025",e)}primaryDim(){return y.fromPalette({name:"primary_dim",palette:e=>e.primaryPalette,tone:e=>e.platform==="watch"?e.variant===f.NEUTRAL?85:ri(e.primaryPalette,e.variant===f.TONAL_SPOT?90:100):e.variant===f.NEUTRAL?85:e.variant===f.TONAL_SPOT?ie(e.primaryPalette,0,90):ie(e.primaryPalette),isBackground:!0,background:e=>this.surfaceContainerHigh(),contrastCurve:e=>e.platform==="watch"?new E(4.5,4.5,4.5,4.5):X(4.5),toneDeltaPair:e=>e.platform==="watch"?void 0:new ee(this.primaryDim(),this.primary(),5,"darker",!0,"farther")})}onPrimary(){const e=y.fromPalette({name:"on_primary",palette:t=>t.primaryPalette,background:t=>t.platform==="phone"?this.primary():this.primaryDim(),contrastCurve:t=>t.platform==="phone"?X(6):X(7)});return S(super.onPrimary(),"2025",e)}primaryContainer(){const e=y.fromPalette({name:"primary_container",palette:t=>t.primaryPalette,tone:t=>t.platform==="watch"?30:t.variant===f.NEUTRAL?t.isDark?30:90:t.variant===f.TONAL_SPOT?t.isDark?zt(t.primaryPalette,35,93):ie(t.primaryPalette,0,90):t.variant===f.EXPRESSIVE?t.isDark?zt(t.primaryPalette,30,93):ie(t.primaryPalette,78,B.isCyan(t.primaryPalette.hue)?88:90):t.isDark?zt(t.primaryPalette,66,93):ie(t.primaryPalette,66,B.isCyan(t.primaryPalette.hue)?88:93),isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),toneDeltaPair:t=>t.platform==="phone"?void 0:new ee(this.primaryContainer(),this.primaryDim(),10,"darker",!0,"farther"),contrastCurve:t=>t.platform==="phone"?t.contrastLevel>0?X(1.5):void 0:new E(1,1,3,4.5)});return S(super.primaryContainer(),"2025",e)}onPrimaryContainer(){const e=y.fromPalette({name:"on_primary_container",palette:t=>t.primaryPalette,background:t=>this.primaryContainer(),contrastCurve:t=>t.platform==="phone"?X(6):new E(3,7,7,11)});return S(super.onPrimaryContainer(),"2025",e)}primaryFixed(){const e=y.fromPalette({name:"primary_fixed",palette:t=>t.primaryPalette,tone:t=>{if(t.platform==="watch")return t.variant===f.NEUTRAL?90:ii(t.primaryPalette,t.variant===f.TONAL_SPOT?90:100);let i=Object.assign({},t,{isDark:!1,contrastLevel:0});return this.primaryContainer().getTone(i)},isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?t.contrastLevel>0?X(1.5):void 0:new E(7,7,7,7)});return S(super.primaryFixed(),"2025",e)}primaryFixedDim(){const e=y.fromPalette({name:"primary_fixed_dim",palette:t=>t.primaryPalette,tone:t=>t.platform==="watch"?t.variant===f.NEUTRAL?85:ri(t.primaryPalette,t.variant===f.TONAL_SPOT?90:100):this.primaryFixed().getTone(t),isBackground:!0,background:t=>t.platform==="watch"?this.surfaceContainerHigh():void 0,contrastCurve:t=>t.platform==="watch"?new E(4.5,4.5,4.5,4.5):void 0,toneDeltaPair:t=>t.platform==="watch"?void 0:new ee(this.primaryFixedDim(),this.primaryFixed(),5,"darker",!0,"exact")});return S(super.primaryFixedDim(),"2025",e)}onPrimaryFixed(){const e=y.fromPalette({name:"on_primary_fixed",palette:t=>t.primaryPalette,background:t=>this.primaryFixedDim(),secondBackground:t=>t.platform==="watch"?this.primaryFixed():void 0,contrastCurve:t=>t.platform==="watch"?new E(4.5,7,11,21):X(7)});return S(super.onPrimaryFixed(),"2025",e)}onPrimaryFixedVariant(){const e=y.fromPalette({name:"on_primary_fixed_variant",palette:t=>t.primaryPalette,tone:t=>t.platform==="watch"?30:y.getInitialToneFromBackground(i=>this.primaryFixedDim())(t),background:t=>this.primaryFixedDim(),secondBackground:t=>t.platform==="watch"?this.primaryFixed():void 0,contrastCurve:t=>t.platform==="watch"?new E(3,4.5,7,11):X(4.5)});return S(super.onPrimaryFixedVariant(),"2025",e)}inversePrimary(){const e=y.fromPalette({name:"inverse_primary",palette:t=>t.primaryPalette,tone:t=>ie(t.primaryPalette),background:t=>this.inverseSurface(),contrastCurve:t=>t.platform==="phone"?X(6):X(7)});return S(super.inversePrimary(),"2025",e)}secondary(){const e=y.fromPalette({name:"secondary",palette:t=>t.secondaryPalette,tone:t=>t.platform==="watch"?t.variant===f.NEUTRAL?90:ii(t.secondaryPalette,90):t.variant===f.NEUTRAL?t.isDark?zt(t.secondaryPalette,0,98):ie(t.secondaryPalette):t.variant===f.VIBRANT?ie(t.secondaryPalette,0,t.isDark?90:98):t.isDark?80:ie(t.secondaryPalette),isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?X(4.5):X(7),toneDeltaPair:t=>t.platform==="phone"?new ee(this.secondaryContainer(),this.secondary(),5,"relative_lighter",!0,"farther"):void 0});return S(super.secondary(),"2025",e)}secondaryDim(){return y.fromPalette({name:"secondary_dim",palette:e=>e.secondaryPalette,tone:e=>e.platform==="watch"?e.variant===f.NEUTRAL?85:ri(e.secondaryPalette,90):e.variant===f.NEUTRAL?85:ie(e.secondaryPalette,0,90),isBackground:!0,background:e=>this.surfaceContainerHigh(),contrastCurve:e=>e.platform==="watch"?new E(4.5,4.5,4.5,4.5):X(4.5),toneDeltaPair:e=>e.platform==="watch"?void 0:new ee(this.secondaryDim(),this.secondary(),5,"darker",!0,"farther")})}onSecondary(){const e=y.fromPalette({name:"on_secondary",palette:t=>t.secondaryPalette,background:t=>t.platform==="phone"?this.secondary():this.secondaryDim(),contrastCurve:t=>t.platform==="phone"?X(6):X(7)});return S(super.onSecondary(),"2025",e)}secondaryContainer(){const e=y.fromPalette({name:"secondary_container",palette:t=>t.secondaryPalette,tone:t=>t.platform==="watch"?30:t.variant===f.VIBRANT?t.isDark?zt(t.secondaryPalette,30,40):ie(t.secondaryPalette,84,90):t.variant===f.EXPRESSIVE?t.isDark?15:ie(t.secondaryPalette,90,95):t.isDark?25:90,isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),toneDeltaPair:t=>t.platform==="watch"?new ee(this.secondaryContainer(),this.secondaryDim(),10,"darker",!0,"farther"):void 0,contrastCurve:t=>t.platform==="phone"?t.contrastLevel>0?X(1.5):void 0:new E(1,1,3,4.5)});return S(super.secondaryContainer(),"2025",e)}onSecondaryContainer(){const e=y.fromPalette({name:"on_secondary_container",palette:t=>t.secondaryPalette,background:t=>this.secondaryContainer(),contrastCurve:t=>t.platform==="phone"?X(6):new E(3,7,7,11)});return S(super.onSecondaryContainer(),"2025",e)}secondaryFixed(){const e=y.fromPalette({name:"secondary_fixed",palette:t=>t.secondaryPalette,tone:t=>{if(t.platform==="watch")return t.variant===f.NEUTRAL?90:ii(t.secondaryPalette,90);let i=Object.assign({},t,{isDark:!1,contrastLevel:0});return this.secondaryContainer().getTone(i)},isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?t.contrastLevel>0?X(1.5):void 0:new E(7,7,7,7)});return S(super.secondaryFixed(),"2025",e)}secondaryFixedDim(){const e=y.fromPalette({name:"secondary_fixed_dim",palette:t=>t.secondaryPalette,tone:t=>t.platform==="watch"?t.variant===f.NEUTRAL?85:ri(t.secondaryPalette,90):this.secondaryFixed().getTone(t),isBackground:!0,background:t=>t.platform==="watch"?this.surfaceContainerHigh():void 0,contrastCurve:t=>t.platform==="watch"?new E(4.5,4.5,4.5,4.5):void 0,toneDeltaPair:t=>t.platform==="watch"?void 0:new ee(this.secondaryFixedDim(),this.secondaryFixed(),5,"darker",!0,"exact")});return S(super.secondaryFixedDim(),"2025",e)}onSecondaryFixed(){const e=y.fromPalette({name:"on_secondary_fixed",palette:t=>t.secondaryPalette,background:t=>this.secondaryFixedDim(),secondBackground:t=>t.platform==="watch"?this.secondaryFixed():void 0,contrastCurve:t=>t.platform==="watch"?new E(4.5,7,11,21):X(7)});return S(super.onSecondaryFixed(),"2025",e)}onSecondaryFixedVariant(){const e=y.fromPalette({name:"on_secondary_fixed_variant",palette:t=>t.secondaryPalette,tone:t=>t.platform==="watch"?30:y.getInitialToneFromBackground(i=>this.secondaryFixedDim())(t),background:t=>this.secondaryFixedDim(),secondBackground:t=>t.platform==="watch"?this.secondaryFixed():void 0,contrastCurve:t=>t.platform==="watch"?new E(3,4.5,7,11):X(4.5)});return S(super.onSecondaryFixedVariant(),"2025",e)}tertiary(){const e=y.fromPalette({name:"tertiary",palette:t=>t.tertiaryPalette,tone:t=>t.platform==="watch"?ii(t.tertiaryPalette,t.variant===f.TONAL_SPOT?90:100):t.variant===f.EXPRESSIVE||t.variant===f.VIBRANT?ie(t.tertiaryPalette,0,B.isCyan(t.tertiaryPalette.hue)?88:t.isDark?98:100):t.isDark?ie(t.tertiaryPalette,0,98):ie(t.tertiaryPalette),isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?X(4.5):X(7),toneDeltaPair:t=>t.platform==="phone"?new ee(this.tertiaryContainer(),this.tertiary(),5,"relative_lighter",!0,"farther"):void 0});return S(super.tertiary(),"2025",e)}tertiaryDim(){return y.fromPalette({name:"tertiary_dim",palette:e=>e.tertiaryPalette,tone:e=>e.platform==="watch"?ri(e.tertiaryPalette,e.variant===f.TONAL_SPOT?90:100):e.variant===f.TONAL_SPOT?ie(e.tertiaryPalette,0,90):ie(e.tertiaryPalette),isBackground:!0,background:e=>this.surfaceContainerHigh(),contrastCurve:e=>e.platform==="watch"?new E(4.5,4.5,4.5,4.5):X(4.5),toneDeltaPair:e=>e.platform==="watch"?void 0:new ee(this.tertiaryDim(),this.tertiary(),5,"darker",!0,"farther")})}onTertiary(){const e=y.fromPalette({name:"on_tertiary",palette:t=>t.tertiaryPalette,background:t=>t.platform==="phone"?this.tertiary():this.tertiaryDim(),contrastCurve:t=>t.platform==="phone"?X(6):X(7)});return S(super.onTertiary(),"2025",e)}tertiaryContainer(){const e=y.fromPalette({name:"tertiary_container",palette:t=>t.tertiaryPalette,tone:t=>t.platform==="watch"?_d(t.tertiaryPalette,t.variant===f.TONAL_SPOT?90:100):t.variant===f.NEUTRAL?t.isDark?ie(t.tertiaryPalette,0,93):ie(t.tertiaryPalette,0,96):t.variant===f.TONAL_SPOT?ie(t.tertiaryPalette,0,t.isDark?93:100):t.variant===f.EXPRESSIVE?ie(t.tertiaryPalette,75,B.isCyan(t.tertiaryPalette.hue)?88:t.isDark?93:100):t.isDark?ie(t.tertiaryPalette,0,93):ie(t.tertiaryPalette,72,100),isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?t.contrastLevel>0?X(1.5):void 0:new E(1,1,3,4.5)});return S(super.tertiaryContainer(),"2025",e)}onTertiaryContainer(){const e=y.fromPalette({name:"on_tertiary_container",palette:t=>t.tertiaryPalette,background:t=>this.tertiaryContainer(),contrastCurve:t=>t.platform==="phone"?X(6):new E(3,7,7,11)});return S(super.onTertiaryContainer(),"2025",e)}tertiaryFixed(){const e=y.fromPalette({name:"tertiary_fixed",palette:t=>t.tertiaryPalette,tone:t=>{if(t.platform==="watch")return ii(t.tertiaryPalette,t.variant===f.TONAL_SPOT?90:100);let i=Object.assign({},t,{isDark:!1,contrastLevel:0});return this.tertiaryContainer().getTone(i)},isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?t.contrastLevel>0?X(1.5):void 0:new E(7,7,7,7)});return S(super.tertiaryFixed(),"2025",e)}tertiaryFixedDim(){const e=y.fromPalette({name:"tertiary_fixed_dim",palette:t=>t.tertiaryPalette,tone:t=>t.platform==="watch"?ri(t.tertiaryPalette,t.variant===f.TONAL_SPOT?90:100):this.tertiaryFixed().getTone(t),isBackground:!0,background:t=>t.platform==="watch"?this.surfaceContainerHigh():void 0,contrastCurve:t=>t.platform==="watch"?new E(4.5,4.5,4.5,4.5):void 0,toneDeltaPair:t=>t.platform==="watch"?void 0:new ee(this.tertiaryFixedDim(),this.tertiaryFixed(),5,"darker",!0,"exact")});return S(super.tertiaryFixedDim(),"2025",e)}onTertiaryFixed(){const e=y.fromPalette({name:"on_tertiary_fixed",palette:t=>t.tertiaryPalette,background:t=>this.tertiaryFixedDim(),secondBackground:t=>t.platform==="watch"?this.tertiaryFixed():void 0,contrastCurve:t=>t.platform==="watch"?new E(4.5,7,11,21):X(7)});return S(super.onTertiaryFixed(),"2025",e)}onTertiaryFixedVariant(){const e=y.fromPalette({name:"on_tertiary_fixed_variant",palette:t=>t.tertiaryPalette,tone:t=>t.platform==="watch"?30:y.getInitialToneFromBackground(i=>this.tertiaryFixedDim())(t),background:t=>this.tertiaryFixedDim(),secondBackground:t=>t.platform==="watch"?this.tertiaryFixed():void 0,contrastCurve:t=>t.platform==="watch"?new E(3,4.5,7,11):X(4.5)});return S(super.onTertiaryFixedVariant(),"2025",e)}error(){const e=y.fromPalette({name:"error",palette:t=>t.errorPalette,tone:t=>{if(t.platform==="phone")return t.isDark?zt(t.errorPalette,0,98):ie(t.errorPalette);{const i=y.foregroundTone(25,7);return rn(t.errorPalette.hue,t.errorPalette.chroma,i,100)}},isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),contrastCurve:t=>t.platform==="phone"?X(4.5):new E(3,7,7,7),toneDeltaPair:t=>t.platform==="phone"?new ee(this.errorContainer(),this.error(),5,"relative_lighter",!0,"farther"):void 0});return S(super.error(),"2025",e)}errorDim(){return y.fromPalette({name:"error_dim",palette:e=>e.errorPalette,tone:e=>zt(e.errorPalette),isBackground:!0,background:e=>this.surfaceContainerHigh(),contrastCurve:e=>X(4.5),toneDeltaPair:e=>new ee(this.errorDim(),this.error(),5,"darker",!0,"farther")})}onError(){const e=y.fromPalette({name:"on_error",palette:t=>t.errorPalette,background:t=>t.platform==="phone"?this.error():this.errorDim(),contrastCurve:t=>t.platform==="phone"?X(6):new E(4.5,7,11,21)});return S(super.onError(),"2025",e)}errorContainer(){const e=y.fromPalette({name:"error_container",palette:t=>t.errorPalette,tone:t=>t.platform==="watch"?30:t.isDark?zt(t.errorPalette,30,93):ie(t.errorPalette,0,90),isBackground:!0,background:t=>t.platform==="phone"?this.highestSurface(t):this.surfaceContainerHigh(),toneDeltaPair:t=>t.platform==="watch"?new ee(this.errorContainer(),this.errorDim(),10,"darker",!0,"farther"):void 0,contrastCurve:t=>t.platform==="phone"?t.contrastLevel>0?X(1.5):void 0:new E(1,1,3,4.5)});return S(super.errorContainer(),"2025",e)}onErrorContainer(){const e=y.fromPalette({name:"on_error_container",palette:t=>t.errorPalette,background:t=>this.errorContainer(),contrastCurve:t=>t.platform==="phone"?X(4.5):new E(3,7,7,11)});return S(super.onErrorContainer(),"2025",e)}surfaceVariant(){const e=Object.assign(this.surfaceContainerHighest().clone(),{name:"surface_variant"});return S(super.surfaceVariant(),"2025",e)}surfaceTint(){const e=Object.assign(this.primary().clone(),{name:"surface_tint"});return S(super.surfaceTint(),"2025",e)}background(){const e=Object.assign(this.surface().clone(),{name:"background"});return S(super.background(),"2025",e)}onBackground(){const e=Object.assign(this.onSurface().clone(),{name:"on_background",tone:t=>t.platform==="watch"?100:this.onSurface().getTone(t)});return S(super.onBackground(),"2025",e)}}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xr(r,e=0,t=100,i=1){let n=sa(r.hue,r.chroma*i,100,!0);return de(e,t,n)}function fn(r,e=0,t=100){let i=sa(r.hue,r.chroma,0,!1);return de(e,t,i)}function sa(r,e,t,i){let n=t,o=B.from(r,e,n);for(;o.chroma<e&&!(t<0||t>100);){t+=i?-1:1;const s=B.from(r,e,t);o.chroma<s.chroma&&(o=s,n=t)}return n}function Q(r){return r===1.5?new E(1.5,1.5,3,5.5):r===3?new E(3,3,4.5,7):r===4.5?new E(4.5,4.5,7,11):r===6?new E(6,6,7,11):r===7?new E(7,7,11,21):r===9?new E(9,9,11,21):r===11?new E(11,11,21,21):r===21?new E(21,21,21,21):new E(r,r,7,21)}class zd extends Nd{surface(){const e=y.fromPalette({name:"surface",palette:t=>t.neutralPalette,tone:t=>t.variant===f.CMF?t.isDark?4:98:0,isBackground:!0});return S(super.surface(),"2026",e)}surfaceDim(){const e=y.fromPalette({name:"surface_dim",palette:t=>t.neutralPalette,tone:t=>t.variant===f.CMF?t.isDark?4:87:0,chromaMultiplier:t=>t.variant===f.CMF?t.isDark?1:1.7:0,isBackground:!0});return S(super.surfaceDim(),"2026",e)}surfaceBright(){const e=y.fromPalette({name:"surface_bright",palette:t=>t.neutralPalette,tone:t=>t.variant===f.CMF?t.isDark?18:98:0,chromaMultiplier:t=>t.variant===f.CMF?t.isDark?1.7:1:0,isBackground:!0});return S(super.surfaceBright(),"2026",e)}surfaceContainerLowest(){const e=y.fromPalette({name:"surface_container_lowest",palette:t=>t.neutralPalette,tone:t=>t.variant===f.CMF?t.isDark?0:100:0,isBackground:!0});return S(super.surfaceContainerLowest(),"2026",e)}surfaceContainerLow(){const e=y.fromPalette({name:"surface_container_low",palette:t=>t.neutralPalette,tone:t=>t.variant===f.CMF?t.isDark?6:96:0,chromaMultiplier:t=>t.variant===f.CMF?1.25:0,isBackground:!0});return S(super.surfaceContainerLow(),"2026",e)}surfaceContainer(){const e=y.fromPalette({name:"surface_container",palette:t=>t.neutralPalette,tone:t=>t.variant===f.CMF?t.isDark?9:94:0,chromaMultiplier:t=>t.variant===f.CMF?1.4:0,isBackground:!0});return S(super.surfaceContainer(),"2026",e)}surfaceContainerHigh(){const e=y.fromPalette({name:"surface_container_high",palette:t=>t.neutralPalette,tone:t=>t.variant===f.CMF?t.isDark?12:92:0,chromaMultiplier:t=>t.variant===f.CMF?1.5:0,isBackground:!0});return S(super.surfaceContainerHigh(),"2026",e)}surfaceContainerHighest(){const e=y.fromPalette({name:"surface_container_highest",palette:t=>t.neutralPalette,tone:t=>t.variant===f.CMF?t.isDark?15:90:0,chromaMultiplier:t=>t.variant===f.CMF?1.7:0,isBackground:!0});return S(super.surfaceContainerHighest(),"2026",e)}onSurface(){const e=y.fromPalette({name:"on_surface",palette:t=>t.neutralPalette,chromaMultiplier:t=>t.variant===f.CMF?1.7:0,background:t=>this.highestSurface(t),contrastCurve:t=>t.isDark?Q(11):Q(9)});return S(super.onSurface(),"2026",e)}onSurfaceVariant(){const e=y.fromPalette({name:"on_surface_variant",palette:t=>t.neutralPalette,chromaMultiplier:t=>t.variant===f.CMF?1.7:0,background:t=>this.highestSurface(t),contrastCurve:t=>t.isDark?Q(6):Q(4.5)});return S(super.onSurfaceVariant(),"2026",e)}outline(){const e=y.fromPalette({name:"outline",palette:t=>t.neutralPalette,chromaMultiplier:t=>t.variant===f.CMF?1.7:0,background:t=>this.highestSurface(t),contrastCurve:t=>Q(3)});return S(super.outline(),"2026",e)}outlineVariant(){const e=y.fromPalette({name:"outline_variant",palette:t=>t.neutralPalette,chromaMultiplier:t=>t.variant===f.CMF?1.7:0,background:t=>this.highestSurface(t),contrastCurve:t=>Q(1.5)});return S(super.outlineVariant(),"2026",e)}inverseSurface(){const e=y.fromPalette({name:"inverse_surface",palette:t=>t.neutralPalette,tone:t=>t.isDark?98:4,chromaMultiplier:t=>t.variant===f.CMF?1.7:0,isBackground:!0});return S(super.inverseSurface(),"2026",e)}inverseOnSurface(){const e=y.fromPalette({name:"inverse_on_surface",palette:t=>t.neutralPalette,background:t=>this.inverseSurface(),contrastCurve:t=>Q(7)});return S(super.inverseOnSurface(),"2026",e)}primary(){const e=y.fromPalette({name:"primary",palette:t=>t.primaryPalette,tone:t=>t.sourceColorHct.chroma<=12?t.isDark?80:40:t.sourceColorHct.tone,isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>Q(4.5),toneDeltaPair:t=>t.platform==="phone"?new ee(this.primaryContainer(),this.primary(),5,"relative_lighter",!0,"farther"):void 0});return S(super.primary(),"2026",e)}onPrimary(){const e=y.fromPalette({name:"on_primary",palette:t=>t.primaryPalette,background:t=>this.primary(),contrastCurve:t=>Q(6)});return S(super.onPrimary(),"2026",e)}primaryContainer(){const e=y.fromPalette({name:"primary_container",palette:t=>t.primaryPalette,tone:t=>!t.isDark&&t.sourceColorHct.chroma<=12?90:t.sourceColorHct.tone>55?de(61,90,t.sourceColorHct.tone):de(30,49,t.sourceColorHct.tone),isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.primaryContainer(),"2026",e)}onPrimaryContainer(){const e=y.fromPalette({name:"on_primary_container",palette:t=>t.primaryPalette,background:t=>this.primaryContainer(),contrastCurve:t=>Q(6)});return S(super.onPrimaryContainer(),"2026",e)}primaryFixed(){const e=y.fromPalette({name:"primary_fixed",palette:t=>t.primaryPalette,tone:t=>{let i=Object.assign({},t,{isDark:!1,contrastLevel:0});return this.primaryContainer().getTone(i)},isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.primaryFixed(),"2026",e)}primaryFixedDim(){const e=y.fromPalette({name:"primary_fixed_dim",palette:t=>t.primaryPalette,tone:t=>this.primaryFixed().getTone(t),isBackground:!0,background:t=>this.highestSurface(t),toneDeltaPair:t=>new ee(this.primaryFixedDim(),this.primaryFixed(),5,"darker",!0,"exact"),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.primaryFixedDim(),"2026",e)}onPrimaryFixed(){const e=y.fromPalette({name:"on_primary_fixed",palette:t=>t.primaryPalette,background:t=>this.primaryFixed().getTone(t)>57?this.primaryFixedDim():this.primaryFixed(),contrastCurve:t=>Q(7)});return S(super.onPrimaryFixed(),"2026",e)}onPrimaryFixedVariant(){const e=y.fromPalette({name:"on_primary_fixed_variant",palette:t=>t.primaryPalette,background:t=>this.primaryFixed().getTone(t)>57?this.primaryFixedDim():this.primaryFixed(),contrastCurve:t=>Q(4.5)});return S(super.onPrimaryFixedVariant(),"2026",e)}inversePrimary(){return super.inversePrimary()}secondary(){const e=y.fromPalette({name:"secondary",palette:t=>t.secondaryPalette,tone:t=>t.isDark?fn(t.secondaryPalette):xr(t.secondaryPalette),isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>Q(4.5),toneDeltaPair:t=>t.platform==="phone"?new ee(this.secondaryContainer(),this.secondary(),5,"relative_lighter",!0,"farther"):void 0});return S(super.secondary(),"2026",e)}onSecondary(){const e=y.fromPalette({name:"on_secondary",palette:t=>t.secondaryPalette,background:t=>this.secondary(),contrastCurve:t=>Q(6)});return S(super.onSecondary(),"2026",e)}secondaryContainer(){const e=y.fromPalette({name:"secondary_container",palette:t=>t.secondaryPalette,tone:t=>t.isDark?fn(t.secondaryPalette,20,49):xr(t.secondaryPalette,61,90),isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.secondaryContainer(),"2026",e)}onSecondaryContainer(){const e=y.fromPalette({name:"on_secondary_container",palette:t=>t.secondaryPalette,background:t=>this.secondaryContainer(),contrastCurve:t=>Q(6)});return S(super.onSecondaryContainer(),"2026",e)}secondaryFixed(){const e=y.fromPalette({name:"secondary_fixed",palette:t=>t.secondaryPalette,tone:t=>{let i=Object.assign({},t,{isDark:!1,contrastLevel:0});return this.secondaryContainer().getTone(i)},isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.secondaryFixed(),"2026",e)}secondaryFixedDim(){const e=y.fromPalette({name:"secondary_fixed_dim",palette:t=>t.secondaryPalette,tone:t=>this.secondaryFixed().getTone(t),isBackground:!0,background:t=>this.highestSurface(t),toneDeltaPair:t=>new ee(this.secondaryFixedDim(),this.secondaryFixed(),5,"darker",!0,"exact"),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.secondaryFixedDim(),"2026",e)}onSecondaryFixed(){const e=y.fromPalette({name:"on_secondary_fixed",palette:t=>t.secondaryPalette,background:t=>this.secondaryFixed().getTone(t)>57?this.secondaryFixedDim():this.secondaryFixed(),contrastCurve:t=>Q(7)});return S(super.onSecondaryFixed(),"2026",e)}onSecondaryFixedVariant(){const e=y.fromPalette({name:"on_secondary_fixed_variant",palette:t=>t.secondaryPalette,background:t=>this.secondaryFixed().getTone(t)>57?this.secondaryFixedDim():this.secondaryFixed(),contrastCurve:t=>Q(4.5)});return S(super.onSecondaryFixedVariant(),"2026",e)}tertiary(){const e=y.fromPalette({name:"tertiary",palette:t=>t.tertiaryPalette,tone:t=>t.sourceColorHcts[1]?.tone??t.sourceColorHct.tone,isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>Q(4.5),toneDeltaPair:t=>t.platform==="phone"?new ee(this.tertiaryContainer(),this.tertiary(),5,"relative_lighter",!0,"farther"):void 0});return S(super.tertiary(),"2026",e)}onTertiary(){const e=y.fromPalette({name:"on_tertiary",palette:t=>t.tertiaryPalette,background:t=>this.tertiary(),contrastCurve:t=>Q(6)});return S(super.onTertiary(),"2026",e)}tertiaryContainer(){const e=y.fromPalette({name:"tertiary_container",palette:t=>t.tertiaryPalette,tone:t=>{const i=t.sourceColorHcts[1]??t.sourceColorHct;return i.tone>55?de(61,90,i.tone):de(20,49,i.tone)},isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.tertiaryContainer(),"2026",e)}onTertiaryContainer(){const e=y.fromPalette({name:"on_tertiary_container",palette:t=>t.tertiaryPalette,background:t=>this.tertiaryContainer(),contrastCurve:t=>Q(6)});return S(super.onTertiaryContainer(),"2026",e)}tertiaryFixed(){const e=y.fromPalette({name:"tertiary_fixed",palette:t=>t.tertiaryPalette,tone:t=>{let i=Object.assign({},t,{isDark:!1,contrastLevel:0});return this.tertiaryContainer().getTone(i)},isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.tertiaryFixed(),"2026",e)}tertiaryFixedDim(){const e=y.fromPalette({name:"tertiary_fixed_dim",palette:t=>t.tertiaryPalette,tone:t=>this.tertiaryFixed().getTone(t),isBackground:!0,background:t=>this.highestSurface(t),toneDeltaPair:t=>new ee(this.tertiaryFixedDim(),this.tertiaryFixed(),5,"darker",!0,"exact"),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.tertiaryFixedDim(),"2026",e)}onTertiaryFixed(){const e=y.fromPalette({name:"on_tertiary_fixed",palette:t=>t.tertiaryPalette,background:t=>this.tertiaryFixed().getTone(t)>57?this.tertiaryFixedDim():this.tertiaryFixed(),contrastCurve:t=>Q(7)});return S(super.onTertiaryFixed(),"2026",e)}onTertiaryFixedVariant(){const e=y.fromPalette({name:"on_tertiary_fixed_variant",palette:t=>t.tertiaryPalette,background:t=>this.tertiaryFixed().getTone(t)>57?this.tertiaryFixedDim():this.tertiaryFixed(),contrastCurve:t=>Q(4.5)});return S(super.onTertiaryFixedVariant(),"2026",e)}error(){const e=y.fromPalette({name:"error",palette:t=>t.errorPalette,tone:t=>xr(t.errorPalette),isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>Q(4.5),toneDeltaPair:t=>t.platform==="phone"?new ee(this.errorContainer(),this.error(),5,"relative_lighter",!0,"farther"):void 0});return S(super.error(),"2026",e)}onError(){const e=y.fromPalette({name:"on_error",palette:t=>t.errorPalette,background:t=>this.error(),contrastCurve:t=>Q(6)});return S(super.onError(),"2026",e)}errorContainer(){const e=y.fromPalette({name:"error_container",palette:t=>t.errorPalette,tone:t=>t.isDark?fn(t.errorPalette):xr(t.errorPalette),isBackground:!0,background:t=>this.highestSurface(t),contrastCurve:t=>t.contrastLevel>0?Q(1.5):void 0});return S(super.errorContainer(),"2026",e)}onErrorContainer(){const e=y.fromPalette({name:"on_error_container",palette:t=>t.errorPalette,background:t=>this.errorContainer(),contrastCurve:t=>Q(6)});return S(super.onErrorContainer(),"2026",e)}primaryDim(){const e=Object.assign(this.primary().clone(),{name:"primary_dim"});return S(super.primaryDim(),"2026",e)}secondaryDim(){const e=Object.assign(this.secondary().clone(),{name:"secondary_dim"});return S(super.secondaryDim(),"2026",e)}tertiaryDim(){const e=Object.assign(this.tertiary().clone(),{name:"tertiary_dim"});return S(super.tertiaryDim(),"2026",e)}errorDim(){const e=Object.assign(this.error().clone(),{name:"error_dim"});return S(super.errorDim(),"2026",e)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b{constructor(){this.allColors=[this.background(),this.onBackground(),this.surface(),this.surfaceDim(),this.surfaceBright(),this.surfaceContainerLowest(),this.surfaceContainerLow(),this.surfaceContainer(),this.surfaceContainerHigh(),this.surfaceContainerHighest(),this.onSurface(),this.onSurfaceVariant(),this.outline(),this.outlineVariant(),this.inverseSurface(),this.inverseOnSurface(),this.primary(),this.primaryDim(),this.onPrimary(),this.primaryContainer(),this.onPrimaryContainer(),this.primaryFixed(),this.primaryFixedDim(),this.onPrimaryFixed(),this.onPrimaryFixedVariant(),this.inversePrimary(),this.secondary(),this.secondaryDim(),this.onSecondary(),this.secondaryContainer(),this.onSecondaryContainer(),this.secondaryFixed(),this.secondaryFixedDim(),this.onSecondaryFixed(),this.onSecondaryFixedVariant(),this.tertiary(),this.tertiaryDim(),this.onTertiary(),this.tertiaryContainer(),this.onTertiaryContainer(),this.tertiaryFixed(),this.tertiaryFixedDim(),this.onTertiaryFixed(),this.onTertiaryFixedVariant(),this.error(),this.errorDim(),this.onError(),this.errorContainer(),this.onErrorContainer()].filter(e=>e!==void 0)}highestSurface(e){return b.colorSpec.highestSurface(e)}primaryPaletteKeyColor(){return b.colorSpec.primaryPaletteKeyColor()}secondaryPaletteKeyColor(){return b.colorSpec.secondaryPaletteKeyColor()}tertiaryPaletteKeyColor(){return b.colorSpec.tertiaryPaletteKeyColor()}neutralPaletteKeyColor(){return b.colorSpec.neutralPaletteKeyColor()}neutralVariantPaletteKeyColor(){return b.colorSpec.neutralVariantPaletteKeyColor()}errorPaletteKeyColor(){return b.colorSpec.errorPaletteKeyColor()}background(){return b.colorSpec.background()}onBackground(){return b.colorSpec.onBackground()}surface(){return b.colorSpec.surface()}surfaceDim(){return b.colorSpec.surfaceDim()}surfaceBright(){return b.colorSpec.surfaceBright()}surfaceContainerLowest(){return b.colorSpec.surfaceContainerLowest()}surfaceContainerLow(){return b.colorSpec.surfaceContainerLow()}surfaceContainer(){return b.colorSpec.surfaceContainer()}surfaceContainerHigh(){return b.colorSpec.surfaceContainerHigh()}surfaceContainerHighest(){return b.colorSpec.surfaceContainerHighest()}onSurface(){return b.colorSpec.onSurface()}surfaceVariant(){return b.colorSpec.surfaceVariant()}onSurfaceVariant(){return b.colorSpec.onSurfaceVariant()}outline(){return b.colorSpec.outline()}outlineVariant(){return b.colorSpec.outlineVariant()}inverseSurface(){return b.colorSpec.inverseSurface()}inverseOnSurface(){return b.colorSpec.inverseOnSurface()}shadow(){return b.colorSpec.shadow()}scrim(){return b.colorSpec.scrim()}surfaceTint(){return b.colorSpec.surfaceTint()}primary(){return b.colorSpec.primary()}primaryDim(){return b.colorSpec.primaryDim()}onPrimary(){return b.colorSpec.onPrimary()}primaryContainer(){return b.colorSpec.primaryContainer()}onPrimaryContainer(){return b.colorSpec.onPrimaryContainer()}inversePrimary(){return b.colorSpec.inversePrimary()}primaryFixed(){return b.colorSpec.primaryFixed()}primaryFixedDim(){return b.colorSpec.primaryFixedDim()}onPrimaryFixed(){return b.colorSpec.onPrimaryFixed()}onPrimaryFixedVariant(){return b.colorSpec.onPrimaryFixedVariant()}secondary(){return b.colorSpec.secondary()}secondaryDim(){return b.colorSpec.secondaryDim()}onSecondary(){return b.colorSpec.onSecondary()}secondaryContainer(){return b.colorSpec.secondaryContainer()}onSecondaryContainer(){return b.colorSpec.onSecondaryContainer()}secondaryFixed(){return b.colorSpec.secondaryFixed()}secondaryFixedDim(){return b.colorSpec.secondaryFixedDim()}onSecondaryFixed(){return b.colorSpec.onSecondaryFixed()}onSecondaryFixedVariant(){return b.colorSpec.onSecondaryFixedVariant()}tertiary(){return b.colorSpec.tertiary()}tertiaryDim(){return b.colorSpec.tertiaryDim()}onTertiary(){return b.colorSpec.onTertiary()}tertiaryContainer(){return b.colorSpec.tertiaryContainer()}onTertiaryContainer(){return b.colorSpec.onTertiaryContainer()}tertiaryFixed(){return b.colorSpec.tertiaryFixed()}tertiaryFixedDim(){return b.colorSpec.tertiaryFixedDim()}onTertiaryFixed(){return b.colorSpec.onTertiaryFixed()}onTertiaryFixedVariant(){return b.colorSpec.onTertiaryFixedVariant()}error(){return b.colorSpec.error()}errorDim(){return b.colorSpec.errorDim()}onError(){return b.colorSpec.onError()}errorContainer(){return b.colorSpec.errorContainer()}onErrorContainer(){return b.colorSpec.onErrorContainer()}static highestSurface(e){return b.colorSpec.highestSurface(e)}}b.contentAccentToneDelta=15;b.colorSpec=new zd;b.primaryPaletteKeyColor=b.colorSpec.primaryPaletteKeyColor();b.secondaryPaletteKeyColor=b.colorSpec.secondaryPaletteKeyColor();b.tertiaryPaletteKeyColor=b.colorSpec.tertiaryPaletteKeyColor();b.neutralPaletteKeyColor=b.colorSpec.neutralPaletteKeyColor();b.neutralVariantPaletteKeyColor=b.colorSpec.neutralVariantPaletteKeyColor();b.background=b.colorSpec.background();b.onBackground=b.colorSpec.onBackground();b.surface=b.colorSpec.surface();b.surfaceDim=b.colorSpec.surfaceDim();b.surfaceBright=b.colorSpec.surfaceBright();b.surfaceContainerLowest=b.colorSpec.surfaceContainerLowest();b.surfaceContainerLow=b.colorSpec.surfaceContainerLow();b.surfaceContainer=b.colorSpec.surfaceContainer();b.surfaceContainerHigh=b.colorSpec.surfaceContainerHigh();b.surfaceContainerHighest=b.colorSpec.surfaceContainerHighest();b.onSurface=b.colorSpec.onSurface();b.surfaceVariant=b.colorSpec.surfaceVariant();b.onSurfaceVariant=b.colorSpec.onSurfaceVariant();b.inverseSurface=b.colorSpec.inverseSurface();b.inverseOnSurface=b.colorSpec.inverseOnSurface();b.outline=b.colorSpec.outline();b.outlineVariant=b.colorSpec.outlineVariant();b.shadow=b.colorSpec.shadow();b.scrim=b.colorSpec.scrim();b.surfaceTint=b.colorSpec.surfaceTint();b.primary=b.colorSpec.primary();b.onPrimary=b.colorSpec.onPrimary();b.primaryContainer=b.colorSpec.primaryContainer();b.onPrimaryContainer=b.colorSpec.onPrimaryContainer();b.inversePrimary=b.colorSpec.inversePrimary();b.secondary=b.colorSpec.secondary();b.onSecondary=b.colorSpec.onSecondary();b.secondaryContainer=b.colorSpec.secondaryContainer();b.onSecondaryContainer=b.colorSpec.onSecondaryContainer();b.tertiary=b.colorSpec.tertiary();b.onTertiary=b.colorSpec.onTertiary();b.tertiaryContainer=b.colorSpec.tertiaryContainer();b.onTertiaryContainer=b.colorSpec.onTertiaryContainer();b.error=b.colorSpec.error();b.onError=b.colorSpec.onError();b.errorContainer=b.colorSpec.errorContainer();b.onErrorContainer=b.colorSpec.onErrorContainer();b.primaryFixed=b.colorSpec.primaryFixed();b.primaryFixedDim=b.colorSpec.primaryFixedDim();b.onPrimaryFixed=b.colorSpec.onPrimaryFixed();b.onPrimaryFixedVariant=b.colorSpec.onPrimaryFixedVariant();b.secondaryFixed=b.colorSpec.secondaryFixed();b.secondaryFixedDim=b.colorSpec.secondaryFixedDim();b.onSecondaryFixed=b.colorSpec.onSecondaryFixed();b.onSecondaryFixedVariant=b.colorSpec.onSecondaryFixedVariant();b.tertiaryFixed=b.colorSpec.tertiaryFixed();b.tertiaryFixedDim=b.colorSpec.tertiaryFixedDim();b.onTertiaryFixed=b.colorSpec.onTertiaryFixed();b.onTertiaryFixedVariant=b.colorSpec.onTertiaryFixedVariant();/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _{static maybeFallbackSpecVersion(e,t,i){return t===f.CMF?e:t===f.EXPRESSIVE||t===f.VIBRANT||t===f.TONAL_SPOT||t===f.NEUTRAL||i==="watch"&&t===f.CONTENT?e==="2026"?"2025":e:"2021"}constructor(e){if(e.sourceColorHcts){if(e.sourceColorHcts.length===0)throw new Error("sourceColorHcts cannot be empty");this.sourceColorHct=e.sourceColorHcts[0],this.sourceColorHcts=e.sourceColorHcts}else if(e.sourceColorHct)this.sourceColorHct=e.sourceColorHct,this.sourceColorHcts=[e.sourceColorHct];else throw new Error("sourceColorHct or sourceColorHcts required");this.sourceColorArgb=this.sourceColorHct.toInt(),this.variant=e.variant,this.contrastLevel=e.contrastLevel,this.isDark=e.isDark,this.platform=e.platform??"phone",this.specVersion=_.maybeFallbackSpecVersion(e.specVersion??"2021",this.variant,this.platform),this.primaryPalette=e.primaryPalette??wi(this.specVersion).getPrimaryPalette(this.variant,this.sourceColorHct,this.isDark,this.platform,this.contrastLevel),this.secondaryPalette=e.secondaryPalette??wi(this.specVersion).getSecondaryPalette(this.variant,this.sourceColorHct,this.isDark,this.platform,this.contrastLevel),this.tertiaryPalette=e.tertiaryPalette??wi(this.specVersion).getTertiaryPalette(this.variant,this.sourceColorHct,this.isDark,this.platform,this.contrastLevel),this.neutralPalette=e.neutralPalette??wi(this.specVersion).getNeutralPalette(this.variant,this.sourceColorHct,this.isDark,this.platform,this.contrastLevel),this.neutralVariantPalette=e.neutralVariantPalette??wi(this.specVersion).getNeutralVariantPalette(this.variant,this.sourceColorHct,this.isDark,this.platform,this.contrastLevel),this.errorPalette=e.errorPalette??wi(this.specVersion).getErrorPalette(this.variant,this.sourceColorHct,this.isDark,this.platform,this.contrastLevel)??A.fromHueAndChroma(25,84),this.colors=new b}toString(){const e=this.sourceColorHcts.length<=1?"":`sourceColorHctList=[${this.sourceColorHcts.map(t=>t.toString()).join(", ")}], `;return`Scheme: variant=${f[this.variant]}, mode=${this.isDark?"dark":"light"}, platform=${this.platform}, contrastLevel=${this.contrastLevel.toFixed(1)}, seed=${this.sourceColorHct.toString()}, `+e+`specVersion=${this.specVersion}`}static getPiecewiseHue(e,t,i){const n=Math.min(t.length-1,i.length),o=e.hue;for(let s=0;s<n;s++)if(o>=t[s]&&o<t[s+1])return ze(i[s]);return o}static getRotatedHue(e,t,i){let n=_.getPiecewiseHue(e,t,i);return Math.min(t.length-1,i.length)<=0&&(n=0),ze(e.hue+n)}getArgb(e){return e.getArgb(this)}getHct(e){return e.getHct(this)}get primaryPaletteKeyColor(){return this.getArgb(this.colors.primaryPaletteKeyColor())}get secondaryPaletteKeyColor(){return this.getArgb(this.colors.secondaryPaletteKeyColor())}get tertiaryPaletteKeyColor(){return this.getArgb(this.colors.tertiaryPaletteKeyColor())}get neutralPaletteKeyColor(){return this.getArgb(this.colors.neutralPaletteKeyColor())}get neutralVariantPaletteKeyColor(){return this.getArgb(this.colors.neutralVariantPaletteKeyColor())}get errorPaletteKeyColor(){return this.getArgb(this.colors.errorPaletteKeyColor())}get background(){return this.getArgb(this.colors.background())}get onBackground(){return this.getArgb(this.colors.onBackground())}get surface(){return this.getArgb(this.colors.surface())}get surfaceDim(){return this.getArgb(this.colors.surfaceDim())}get surfaceBright(){return this.getArgb(this.colors.surfaceBright())}get surfaceContainerLowest(){return this.getArgb(this.colors.surfaceContainerLowest())}get surfaceContainerLow(){return this.getArgb(this.colors.surfaceContainerLow())}get surfaceContainer(){return this.getArgb(this.colors.surfaceContainer())}get surfaceContainerHigh(){return this.getArgb(this.colors.surfaceContainerHigh())}get surfaceContainerHighest(){return this.getArgb(this.colors.surfaceContainerHighest())}get onSurface(){return this.getArgb(this.colors.onSurface())}get surfaceVariant(){return this.getArgb(this.colors.surfaceVariant())}get onSurfaceVariant(){return this.getArgb(this.colors.onSurfaceVariant())}get inverseSurface(){return this.getArgb(this.colors.inverseSurface())}get inverseOnSurface(){return this.getArgb(this.colors.inverseOnSurface())}get outline(){return this.getArgb(this.colors.outline())}get outlineVariant(){return this.getArgb(this.colors.outlineVariant())}get shadow(){return this.getArgb(this.colors.shadow())}get scrim(){return this.getArgb(this.colors.scrim())}get surfaceTint(){return this.getArgb(this.colors.surfaceTint())}get primary(){return this.getArgb(this.colors.primary())}get primaryDim(){const e=this.colors.primaryDim();if(e===void 0)throw new Error("`primaryDim` color is undefined prior to 2025 spec.");return this.getArgb(e)}get onPrimary(){return this.getArgb(this.colors.onPrimary())}get primaryContainer(){return this.getArgb(this.colors.primaryContainer())}get onPrimaryContainer(){return this.getArgb(this.colors.onPrimaryContainer())}get primaryFixed(){return this.getArgb(this.colors.primaryFixed())}get primaryFixedDim(){return this.getArgb(this.colors.primaryFixedDim())}get onPrimaryFixed(){return this.getArgb(this.colors.onPrimaryFixed())}get onPrimaryFixedVariant(){return this.getArgb(this.colors.onPrimaryFixedVariant())}get inversePrimary(){return this.getArgb(this.colors.inversePrimary())}get secondary(){return this.getArgb(this.colors.secondary())}get secondaryDim(){const e=this.colors.secondaryDim();if(e===void 0)throw new Error("`secondaryDim` color is undefined prior to 2025 spec.");return this.getArgb(e)}get onSecondary(){return this.getArgb(this.colors.onSecondary())}get secondaryContainer(){return this.getArgb(this.colors.secondaryContainer())}get onSecondaryContainer(){return this.getArgb(this.colors.onSecondaryContainer())}get secondaryFixed(){return this.getArgb(this.colors.secondaryFixed())}get secondaryFixedDim(){return this.getArgb(this.colors.secondaryFixedDim())}get onSecondaryFixed(){return this.getArgb(this.colors.onSecondaryFixed())}get onSecondaryFixedVariant(){return this.getArgb(this.colors.onSecondaryFixedVariant())}get tertiary(){return this.getArgb(this.colors.tertiary())}get tertiaryDim(){const e=this.colors.tertiaryDim();if(e===void 0)throw new Error("`tertiaryDim` color is undefined prior to 2025 spec.");return this.getArgb(e)}get onTertiary(){return this.getArgb(this.colors.onTertiary())}get tertiaryContainer(){return this.getArgb(this.colors.tertiaryContainer())}get onTertiaryContainer(){return this.getArgb(this.colors.onTertiaryContainer())}get tertiaryFixed(){return this.getArgb(this.colors.tertiaryFixed())}get tertiaryFixedDim(){return this.getArgb(this.colors.tertiaryFixedDim())}get onTertiaryFixed(){return this.getArgb(this.colors.onTertiaryFixed())}get onTertiaryFixedVariant(){return this.getArgb(this.colors.onTertiaryFixedVariant())}get error(){return this.getArgb(this.colors.error())}get errorDim(){const e=this.colors.errorDim();if(e===void 0)throw new Error("`errorDim` color is undefined prior to 2025 spec.");return this.getArgb(e)}get onError(){return this.getArgb(this.colors.onError())}get errorContainer(){return this.getArgb(this.colors.errorContainer())}get onErrorContainer(){return this.getArgb(this.colors.onErrorContainer())}}_.DEFAULT_SPEC_VERSION="2021";_.DEFAULT_PLATFORM="phone";class aa{getPrimaryPalette(e,t,i,n,o){switch(e){case f.CONTENT:case f.FIDELITY:return A.fromHueAndChroma(t.hue,t.chroma);case f.FRUIT_SALAD:return A.fromHueAndChroma(ze(t.hue-50),48);case f.MONOCHROME:return A.fromHueAndChroma(t.hue,0);case f.NEUTRAL:return A.fromHueAndChroma(t.hue,12);case f.RAINBOW:return A.fromHueAndChroma(t.hue,48);case f.TONAL_SPOT:return A.fromHueAndChroma(t.hue,36);case f.EXPRESSIVE:return A.fromHueAndChroma(ze(t.hue+240),40);case f.VIBRANT:return A.fromHueAndChroma(t.hue,200);default:throw new Error(`Unsupported variant: ${e}`)}}getSecondaryPalette(e,t,i,n,o){switch(e){case f.CONTENT:case f.FIDELITY:return A.fromHueAndChroma(t.hue,Math.max(t.chroma-32,t.chroma*.5));case f.FRUIT_SALAD:return A.fromHueAndChroma(ze(t.hue-50),36);case f.MONOCHROME:return A.fromHueAndChroma(t.hue,0);case f.NEUTRAL:return A.fromHueAndChroma(t.hue,8);case f.RAINBOW:return A.fromHueAndChroma(t.hue,16);case f.TONAL_SPOT:return A.fromHueAndChroma(t.hue,16);case f.EXPRESSIVE:return A.fromHueAndChroma(_.getRotatedHue(t,[0,21,51,121,151,191,271,321,360],[45,95,45,20,45,90,45,45,45]),24);case f.VIBRANT:return A.fromHueAndChroma(_.getRotatedHue(t,[0,41,61,101,131,181,251,301,360],[18,15,10,12,15,18,15,12,12]),24);default:throw new Error(`Unsupported variant: ${e}`)}}getTertiaryPalette(e,t,i,n,o){switch(e){case f.CONTENT:return A.fromHct(sr.fixIfDisliked(new Pi(t).analogous(3,6)[2]));case f.FIDELITY:return A.fromHct(sr.fixIfDisliked(new Pi(t).complement));case f.FRUIT_SALAD:return A.fromHueAndChroma(t.hue,36);case f.MONOCHROME:return A.fromHueAndChroma(t.hue,0);case f.NEUTRAL:return A.fromHueAndChroma(t.hue,16);case f.RAINBOW:case f.TONAL_SPOT:return A.fromHueAndChroma(ze(t.hue+60),24);case f.EXPRESSIVE:return A.fromHueAndChroma(_.getRotatedHue(t,[0,21,51,121,151,191,271,321,360],[120,120,20,45,20,15,20,120,120]),32);case f.VIBRANT:return A.fromHueAndChroma(_.getRotatedHue(t,[0,41,61,101,131,181,251,301,360],[35,30,20,25,30,35,30,25,25]),32);default:throw new Error(`Unsupported variant: ${e}`)}}getNeutralPalette(e,t,i,n,o){switch(e){case f.CONTENT:case f.FIDELITY:return A.fromHueAndChroma(t.hue,t.chroma/8);case f.FRUIT_SALAD:return A.fromHueAndChroma(t.hue,10);case f.MONOCHROME:return A.fromHueAndChroma(t.hue,0);case f.NEUTRAL:return A.fromHueAndChroma(t.hue,2);case f.RAINBOW:return A.fromHueAndChroma(t.hue,0);case f.TONAL_SPOT:return A.fromHueAndChroma(t.hue,6);case f.EXPRESSIVE:return A.fromHueAndChroma(ze(t.hue+15),8);case f.VIBRANT:return A.fromHueAndChroma(t.hue,10);default:throw new Error(`Unsupported variant: ${e}`)}}getNeutralVariantPalette(e,t,i,n,o){switch(e){case f.CONTENT:return A.fromHueAndChroma(t.hue,t.chroma/8+4);case f.FIDELITY:return A.fromHueAndChroma(t.hue,t.chroma/8+4);case f.FRUIT_SALAD:return A.fromHueAndChroma(t.hue,16);case f.MONOCHROME:return A.fromHueAndChroma(t.hue,0);case f.NEUTRAL:return A.fromHueAndChroma(t.hue,2);case f.RAINBOW:return A.fromHueAndChroma(t.hue,0);case f.TONAL_SPOT:return A.fromHueAndChroma(t.hue,8);case f.EXPRESSIVE:return A.fromHueAndChroma(ze(t.hue+15),12);case f.VIBRANT:return A.fromHueAndChroma(t.hue,12);default:throw new Error(`Unsupported variant: ${e}`)}}getErrorPalette(e,t,i,n,o){}}class Qe extends aa{getPrimaryPalette(e,t,i,n,o){switch(e){case f.NEUTRAL:return A.fromHueAndChroma(t.hue,n==="phone"?B.isBlue(t.hue)?12:8:Qe.isWatchBlueHue(t)?16:12);case f.TONAL_SPOT:return A.fromHueAndChroma(t.hue,n==="phone"&&i?26:32);case f.EXPRESSIVE:return A.fromHueAndChroma(t.hue,n==="phone"?i?36:48:40);case f.VIBRANT:return A.fromHueAndChroma(t.hue,n==="phone"?74:48);case f.CONTENT:return n==="watch"?A.fromHueAndChroma(t.hue,t.chroma):super.getPrimaryPalette(e,t,i,n,o);default:return super.getPrimaryPalette(e,t,i,n,o)}}getSecondaryPalette(e,t,i,n,o){switch(e){case f.NEUTRAL:return A.fromHueAndChroma(t.hue,n==="phone"?B.isBlue(t.hue)?6:4:Qe.isWatchBlueHue(t)?10:6);case f.TONAL_SPOT:return A.fromHueAndChroma(t.hue,16);case f.EXPRESSIVE:return A.fromHueAndChroma(n==="watch"?_.getRotatedHue(t,[0,21,51,121,151,191,271,321,360],[204,175,155,150,204,260,204,204,204]):_.getRotatedHue(t,[0,105,140,204,253,278,300,333,360],[-160,155,-100,96,-96,-156,-165,-160]),n==="phone"&&i?16:24);case f.VIBRANT:return A.fromHueAndChroma(n==="watch"?_.getRotatedHue(t,[0,41,61,101,131,181,251,301,360],[-14,0,355,357,0,3,10,331,331]):_.getRotatedHue(t,[0,38,105,140,333,360],[-14,10,-14,10,-14]),n==="phone"?56:36);case f.CONTENT:return n==="watch"?A.fromHueAndChroma(t.hue,de(16,36,t.chroma*.5)):super.getSecondaryPalette(e,t,i,n,o);default:return super.getSecondaryPalette(e,t,i,n,o)}}getTertiaryPalette(e,t,i,n,o){switch(e){case f.NEUTRAL:return A.fromHueAndChroma(n==="watch"?_.getRotatedHue(t,[0,41,61,101,131,181,250,270,360],[25,25,26,25,-39,25,28,25,25]):_.getRotatedHue(t,[0,38,105,161,204,278,333,360],[-32,26,10,-39,24,-15,-32]),n==="phone"?20:36);case f.TONAL_SPOT:return A.fromHueAndChroma(n==="watch"?_.getRotatedHue(t,[0,40,101,210,301,360],[-32,32,-32,32,-32,-32]):_.getRotatedHue(t,[0,20,71,161,333,360],[-40,48,-32,40,-32]),n==="phone"?28:32);case f.EXPRESSIVE:return A.fromHueAndChroma(n==="watch"?_.getRotatedHue(t,[0,21,51,121,151,191,271,321,360],[200,200,160,169,200,220,200,200,200]):_.getRotatedHue(t,[0,105,140,204,253,278,300,333,360],[-165,160,-105,101,-101,-160,-170,-165]),48);case f.VIBRANT:return A.fromHueAndChroma(n==="watch"?_.getRotatedHue(t,[0,41,61,101,131,181,251,301,360],[-72,55,45,50,55,50,62,303,303]):_.getRotatedHue(t,[0,38,71,105,140,161,253,333,360],[-72,35,24,-24,62,50,62,-72]),n==="phone"?56:48);case f.CONTENT:return n==="watch"?A.fromHueAndChroma(_.getRotatedHue(t,[0,40,101,210,301,360],[-32,32,-32,32,-32,-32]),t.chroma):super.getTertiaryPalette(e,t,i,n,o);default:return super.getTertiaryPalette(e,t,i,n,o)}}static isWatchBlueHue(e){return 250<=e.hue&&e.hue<=270}static getExpressiveNeutralHue(e,t){return t==="watch"?_.getRotatedHue(e,[0,21,51,121,151,191,271,321,360],[0,0,0,0,0,0,10,0,0]):_.getRotatedHue(e,[0,71,124,253,278,300,360],[10,0,10,0,10,0])}static getExpressiveNeutralChroma(e,t,i){const n=Qe.getExpressiveNeutralHue(e,i);return i==="phone"?t?B.isYellow(n)?6:14:18:12}static getVibrantNeutralHue(e,t){return t==="watch"?_.getRotatedHue(e,[0,41,61,101,131,181,251,301,360],[-14,0,355,357,0,3,10,331,331]):_.getRotatedHue(e,[0,38,105,140,333,360],[-14,10,-14,10,-14])}static getVibrantNeutralChroma(e,t){return t==="phone"||Qe.isWatchBlueHue(e)?28:20}getNeutralPalette(e,t,i,n,o){switch(e){case f.NEUTRAL:return A.fromHueAndChroma(t.hue,n==="phone"?1.4:6);case f.TONAL_SPOT:return A.fromHueAndChroma(t.hue,n==="phone"?5:10);case f.EXPRESSIVE:return A.fromHueAndChroma(Qe.getExpressiveNeutralHue(t,n),Qe.getExpressiveNeutralChroma(t,i,n));case f.VIBRANT:return A.fromHueAndChroma(Qe.getVibrantNeutralHue(t,n),Qe.getVibrantNeutralChroma(t,n));case f.CONTENT:return n==="watch"?A.fromHueAndChroma(t.hue,de(6,20,t.chroma*.333)):super.getNeutralPalette(e,t,i,n,o);default:return super.getNeutralPalette(e,t,i,n,o)}}getNeutralVariantPalette(e,t,i,n,o){if(n==="watch")switch(e){case f.NEUTRAL:case f.TONAL_SPOT:case f.EXPRESSIVE:case f.VIBRANT:case f.CONTENT:return this.getNeutralPalette(e,t,i,n,o);default:return super.getNeutralVariantPalette(e,t,i,n,o)}switch(e){case f.NEUTRAL:return A.fromHueAndChroma(t.hue,(n==="phone"?1.4:6)*2.2);case f.TONAL_SPOT:return A.fromHueAndChroma(t.hue,(n==="phone"?5:10)*1.7);case f.EXPRESSIVE:const s=Qe.getExpressiveNeutralHue(t,n),l=Qe.getExpressiveNeutralChroma(t,i,n);return A.fromHueAndChroma(s,l*(s>=105&&s<125?1.6:2.3));case f.VIBRANT:const c=Qe.getVibrantNeutralHue(t,n),u=Qe.getVibrantNeutralChroma(t,n);return A.fromHueAndChroma(c,u*1.29);default:return super.getNeutralVariantPalette(e,t,i,n,o)}}getErrorPalette(e,t,i,n,o){const s=_.getPiecewiseHue(t,[0,3,13,23,33,43,153,273,360],[12,22,32,12,22,32,22,12]);switch(e){case f.NEUTRAL:return A.fromHueAndChroma(s,n==="phone"?50:40);case f.TONAL_SPOT:return A.fromHueAndChroma(s,n==="phone"?60:48);case f.EXPRESSIVE:return A.fromHueAndChroma(s,n==="phone"?64:48);case f.VIBRANT:return A.fromHueAndChroma(s,n==="phone"?80:48);case f.CONTENT:return n==="watch"?A.fromHueAndChroma(s,Math.max(40,t.chroma)):super.getErrorPalette(e,t,i,n,o);default:return super.getErrorPalette(e,t,i,n,o)}}}const Vd=new aa,Hd=new Qe;function wi(r){return r==="2025"?Hd:Vd}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gn=(()=>{const r=new Float64Array(256);for(let e=0;e<256;e++)r[e]=xt(e);return r})();function vn(r){const e=.008856451679035631,t=24389/27;return r>e?Math.pow(r,1/3):(t*r+16)/116}function Qo(r,e,t){const i=gn[r>>16&255],n=gn[r>>8&255],o=gn[r&255],s=.41233895*i+.35762064*n+.18051042*o,l=.2126*i+.7152*n+.0722*o,c=.01932141*i+.11916382*n+.95034478*o,u=vn(s/95.047),h=vn(l/100),p=vn(c/108.883);e[t]=116*h-16,e[t+1]=500*(u-h),e[t+2]=200*(h-p)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ud=10,Kd=3;class qd{static quantize(e,t,i){const n=new jd(272008);let o=1023,s=new Int32Array(o+1);const l=[],c=[];let u=0;for(let R=0;R<e.length;R++){const I=e[R];let P=es(I,o),V=0;for(;(V=s[P])!==0;){const F=l[V-1];if(F===I||F!==F&&I!==I)break;P=P+1&o}if(V!==0){c[V-1]++;continue}if(l.push(I),c.push(1),u++,s[P]=u,u*2>o){o=o*2+1,s=new Int32Array(o+1);for(let F=0;F<u;F++){let J=es(l[F],o);for(;s[J]!==0;)J=J+1&o;s[J]=F+1}}}const h=new Float64Array(u*3);for(let R=0;R<u;R++)Qo(l[R],h,R*3);let p=Math.min(i,u);if(t.length>0&&(p=Math.min(p,t.length)),!(p>=0)||!Number.isInteger(p))throw u>0&&(t.length===0||Number.isNaN(p))?new TypeError("maxColors must be a positive integer"):new RangeError("maxColors must be a positive integer");if(p===0){if(u>0&&t.length===0)throw new TypeError("maxColors must be a positive integer");return new Map}const g=new Float64Array(Math.max(t.length,p)*3);for(let R=0;R<t.length;R++)Qo(t[R],g,R*3);const w=p-t.length;if(t.length===0&&w>0)for(let R=0;R<w;R++){const I=n.nextDouble()*100,P=n.nextDouble()*201+-100,V=n.nextDouble()*201+-100;g[R*3]=I,g[R*3+1]=P,g[R*3+2]=V}const k=new Int32Array(u);for(let R=0;R<u;R++)k[R]=n.nextInt(p);const C=new Float64Array(p*p).fill(-1),x=new Float64Array(p),T=new Float64Array(p),D=new Float64Array(p),K=new Float64Array(p);for(let R=0;R<Ud;R++){for(let P=0;P<p;P++){const V=g[P*3],F=g[P*3+1],J=g[P*3+2];for(let ne=P+1;ne<p;ne++){const me=V-g[ne*3],z=F-g[ne*3+1],le=J-g[ne*3+2],ce=me*me+z*z+le*le;C[ne*p+P]=ce,C[P*p+ne]=ce}C.subarray(P*p,(P+1)*p).sort()}let I=0;for(let P=0;P<u;P++){const V=h[P*3],F=h[P*3+1],J=h[P*3+2],ne=k[P],me=V-g[ne*3],z=F-g[ne*3+1],le=J-g[ne*3+2],ce=me*me+z*z+le*le,ve=4*ce,Oe=ne*p;let _t=ce,Zt=-1;for(let at=0;at<p&&!(C[Oe+at]>=ve);at++){const gi=V-g[at*3],vi=F-g[at*3+1],Qt=J-g[at*3+2],_i=gi*gi+vi*vi+Qt*Qt;_i<_t&&(_t=_i,Zt=at)}Zt!==-1&&Math.abs(Math.sqrt(_t)-Math.sqrt(ce))>Kd&&(I++,k[P]=Zt)}if(I===0&&R!==0)break;x.fill(0),T.fill(0),D.fill(0),K.fill(0);for(let P=0;P<u;P++){const V=k[P],F=c[P];x[V]+=F,T[V]+=h[P*3]*F,D[V]+=h[P*3+1]*F,K[V]+=h[P*3+2]*F}for(let P=0;P<p;P++){const V=x[P];if(V===0){g[P*3]=0,g[P*3+1]=0,g[P*3+2]=0;continue}g[P*3]=T[P]/V,g[P*3+1]=D[P]/V,g[P*3+2]=K[P]/V}}const G=new Map;for(let R=0;R<p;R++){const I=x[R];if(I===0)continue;const P=$d(g[R*3],g[R*3+1],g[R*3+2]);G.has(P)||G.set(P,I)}return G}}function es(r,e){const t=Math.imul(r|0,2654435761);return(t^t>>>15)&e}class jd{constructor(e){this.lo=e&16777215^15525485,this.hi=e>>>24&16777215^1502}nextBits(e){const t=this.lo*15525485+11,i=Math.floor(t/16777216),n=t%16777216,o=this.hi*15525485+this.lo*1502+i;this.lo=n,this.hi=o&16777215;const s=48-e;return this.hi<<24-s|this.lo>>>s}nextInt(e){if(e<=0)return 0;if((e&-e)===e)return Math.floor(e*this.nextBits(31)/2147483648);let t,i;do t=this.nextBits(31),i=t%e;while(t-i+(e-1)>=2147483648);return i}nextDouble(){return(this.nextBits(26)*134217728+this.nextBits(27))/9007199254740992}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $r=5,ht=33,Hi=35937,_e={RED:"red",GREEN:"green",BLUE:"blue"};class Wd{constructor(e=new Float64Array(0),t=new Float64Array(0),i=new Float64Array(0),n=new Float64Array(0),o=new Float64Array(0),s=[]){this.weights=e,this.momentsR=t,this.momentsG=i,this.momentsB=n,this.moments=o,this.cubes=s}quantize(e,t){this.constructHistogram(e),this.computeMoments();const i=this.createBoxes(t);return this.createResult(i.resultCount)}constructHistogram(e){const t=this.weights=new Float64Array(Hi),i=this.momentsR=new Float64Array(Hi),n=this.momentsG=new Float64Array(Hi),o=this.momentsB=new Float64Array(Hi),s=this.moments=new Float64Array(Hi),l=8-$r;for(let c=0;c<e.length;c++){const u=e[c],h=mr(u),p=fr(u),g=gr(u),w=(h>>l)+1,k=(p>>l)+1,C=(g>>l)+1,x=this.getIndex(w,k,C);t[x]+=1,i[x]+=h,n[x]+=p,o[x]+=g,s[x]+=h*h+p*p+g*g}}computeMoments(){for(let e=1;e<ht;e++){const t=new Float64Array(ht),i=new Float64Array(ht),n=new Float64Array(ht),o=new Float64Array(ht),s=new Float64Array(ht);for(let l=1;l<ht;l++){let c=0,u=0,h=0,p=0,g=0;for(let w=1;w<ht;w++){const k=this.getIndex(e,l,w);c+=this.weights[k],u+=this.momentsR[k],h+=this.momentsG[k],p+=this.momentsB[k],g+=this.moments[k],t[w]+=c,i[w]+=u,n[w]+=h,o[w]+=p,s[w]+=g;const C=this.getIndex(e-1,l,w);this.weights[k]=this.weights[C]+t[w],this.momentsR[k]=this.momentsR[C]+i[w],this.momentsG[k]=this.momentsG[C]+n[w],this.momentsB[k]=this.momentsB[C]+o[w],this.moments[k]=this.moments[C]+s[w]}}}}createBoxes(e){this.cubes=Array.from({length:e}).fill(0).map(()=>new Yd);const t=Array.from({length:e}).fill(0);this.cubes[0].r0=0,this.cubes[0].g0=0,this.cubes[0].b0=0,this.cubes[0].r1=ht-1,this.cubes[0].g1=ht-1,this.cubes[0].b1=ht-1;let i=e,n=0;for(let o=1;o<e;o++){this.cut(this.cubes[n],this.cubes[o])?(t[n]=this.cubes[n].vol>1?this.variance(this.cubes[n]):0,t[o]=this.cubes[o].vol>1?this.variance(this.cubes[o]):0):(t[n]=0,o--),n=0;let s=t[0];for(let l=1;l<=o;l++)t[l]>s&&(s=t[l],n=l);if(s<=0){i=o+1;break}}return new Gd(e,i)}createResult(e){const t=[];for(let i=0;i<e;++i){const n=this.cubes[i],o=this.volume(n,this.weights);if(o>0){const s=Math.trunc(this.volume(n,this.momentsR)/o),l=Math.trunc(this.volume(n,this.momentsG)/o),c=Math.trunc(this.volume(n,this.momentsB)/o),u=255<<24|(s&255)<<16|(l&255)<<8|c&255;t.push(u)}}return t}variance(e){const t=this.volume(e,this.momentsR),i=this.volume(e,this.momentsG),n=this.volume(e,this.momentsB),o=this.moments[this.getIndex(e.r1,e.g1,e.b1)]-this.moments[this.getIndex(e.r1,e.g1,e.b0)]-this.moments[this.getIndex(e.r1,e.g0,e.b1)]+this.moments[this.getIndex(e.r1,e.g0,e.b0)]-this.moments[this.getIndex(e.r0,e.g1,e.b1)]+this.moments[this.getIndex(e.r0,e.g1,e.b0)]+this.moments[this.getIndex(e.r0,e.g0,e.b1)]-this.moments[this.getIndex(e.r0,e.g0,e.b0)],s=t*t+i*i+n*n,l=this.volume(e,this.weights);return o-s/l}cut(e,t){const i=this.volume(e,this.momentsR),n=this.volume(e,this.momentsG),o=this.volume(e,this.momentsB),s=this.volume(e,this.weights),l=this.maximize(e,_e.RED,e.r0+1,e.r1,i,n,o,s),c=this.maximize(e,_e.GREEN,e.g0+1,e.g1,i,n,o,s),u=this.maximize(e,_e.BLUE,e.b0+1,e.b1,i,n,o,s);let h;const p=l.maximum,g=c.maximum,w=u.maximum;if(p>=g&&p>=w){if(l.cutLocation<0)return!1;h=_e.RED}else g>=p&&g>=w?h=_e.GREEN:h=_e.BLUE;switch(t.r1=e.r1,t.g1=e.g1,t.b1=e.b1,h){case _e.RED:e.r1=l.cutLocation,t.r0=e.r1,t.g0=e.g0,t.b0=e.b0;break;case _e.GREEN:e.g1=c.cutLocation,t.r0=e.r0,t.g0=e.g1,t.b0=e.b0;break;case _e.BLUE:e.b1=u.cutLocation,t.r0=e.r0,t.g0=e.g0,t.b0=e.b1;break;default:throw new Error("unexpected direction "+h)}return e.vol=(e.r1-e.r0)*(e.g1-e.g0)*(e.b1-e.b0),t.vol=(t.r1-t.r0)*(t.g1-t.g0)*(t.b1-t.b0),!0}maximize(e,t,i,n,o,s,l,c){const u=this.bottom(e,t,this.momentsR),h=this.bottom(e,t,this.momentsG),p=this.bottom(e,t,this.momentsB),g=this.bottom(e,t,this.weights);let w=0,k=-1,C=0,x=0,T=0,D=0;for(let K=i;K<n;K++){if(C=u+this.top(e,t,K,this.momentsR),x=h+this.top(e,t,K,this.momentsG),T=p+this.top(e,t,K,this.momentsB),D=g+this.top(e,t,K,this.weights),D===0)continue;let G=(C*C+x*x+T*T)*1,R=D*1,I=G/R;C=o-C,x=s-x,T=l-T,D=c-D,D!==0&&(G=(C*C+x*x+T*T)*1,R=D*1,I+=G/R,I>w&&(w=I,k=K))}return new Xd(k,w)}volume(e,t){return t[this.getIndex(e.r1,e.g1,e.b1)]-t[this.getIndex(e.r1,e.g1,e.b0)]-t[this.getIndex(e.r1,e.g0,e.b1)]+t[this.getIndex(e.r1,e.g0,e.b0)]-t[this.getIndex(e.r0,e.g1,e.b1)]+t[this.getIndex(e.r0,e.g1,e.b0)]+t[this.getIndex(e.r0,e.g0,e.b1)]-t[this.getIndex(e.r0,e.g0,e.b0)]}bottom(e,t,i){switch(t){case _e.RED:return-i[this.getIndex(e.r0,e.g1,e.b1)]+i[this.getIndex(e.r0,e.g1,e.b0)]+i[this.getIndex(e.r0,e.g0,e.b1)]-i[this.getIndex(e.r0,e.g0,e.b0)];case _e.GREEN:return-i[this.getIndex(e.r1,e.g0,e.b1)]+i[this.getIndex(e.r1,e.g0,e.b0)]+i[this.getIndex(e.r0,e.g0,e.b1)]-i[this.getIndex(e.r0,e.g0,e.b0)];case _e.BLUE:return-i[this.getIndex(e.r1,e.g1,e.b0)]+i[this.getIndex(e.r1,e.g0,e.b0)]+i[this.getIndex(e.r0,e.g1,e.b0)]-i[this.getIndex(e.r0,e.g0,e.b0)];default:throw new Error("unexpected direction $direction")}}top(e,t,i,n){switch(t){case _e.RED:return n[this.getIndex(i,e.g1,e.b1)]-n[this.getIndex(i,e.g1,e.b0)]-n[this.getIndex(i,e.g0,e.b1)]+n[this.getIndex(i,e.g0,e.b0)];case _e.GREEN:return n[this.getIndex(e.r1,i,e.b1)]-n[this.getIndex(e.r1,i,e.b0)]-n[this.getIndex(e.r0,i,e.b1)]+n[this.getIndex(e.r0,i,e.b0)];case _e.BLUE:return n[this.getIndex(e.r1,e.g1,i)]-n[this.getIndex(e.r1,e.g0,i)]-n[this.getIndex(e.r0,e.g1,i)]+n[this.getIndex(e.r0,e.g0,i)];default:throw new Error("unexpected direction $direction")}}getIndex(e,t,i){return(e<<$r*2)+(e<<$r+1)+e+(t<<$r)+t+i}}class Yd{constructor(e=0,t=0,i=0,n=0,o=0,s=0,l=0){this.r0=e,this.r1=t,this.g0=i,this.g1=n,this.b0=o,this.b1=s,this.vol=l}}class Gd{constructor(e,t){this.requestedCount=e,this.resultCount=t}}class Xd{constructor(e,t){this.cutLocation=e,this.maximum=t}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jd{static quantize(e,t){const i=new Wd,n=[...new Set(i.quantize(e,t))];return qd.quantize(e,n,t)}}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fo extends _{constructor(e,t,i,n="2026",o=_.DEFAULT_PLATFORM){if(n!=="2026")throw new Error("SchemeCmf can only be used with spec version 2026.");const s=Array.isArray(e),l=s?e[0]:e,u=(s?e.slice(1):[])[0]??l,h=A.fromHueAndChroma(l.hue,l.chroma),p=A.fromHueAndChroma(l.hue,l.chroma*.5),g=l.toInt()===u.toInt()?A.fromHueAndChroma(l.hue,l.chroma*.75):A.fromHueAndChroma(u.hue,u.chroma),w=A.fromHueAndChroma(l.hue,l.chroma*.2),k=A.fromHueAndChroma(l.hue,l.chroma*.2),C=A.fromHueAndChroma(fo.getErrorHue(l.hue,u.hue),Math.max(l.chroma,50));super({sourceColorHcts:s?e:[e],variant:f.CMF,contrastLevel:i,isDark:t,platform:o,specVersion:n,primaryPalette:h,secondaryPalette:p,tertiaryPalette:g,neutralPalette:w,neutralVariantPalette:k,errorPalette:C})}static getErrorHue(e,t){return e<=8?t<=24?28:t<=32?16:20:e<=16?t<=24?32:t<=32?20:24:e<=20?t<=28?32:t<=32?24:28:e<=28?t<=24?32:16:e<=32?t<=20?24:t<=28?16:20:e<=40?t>20&&t<=28?16:24:e<=152?t>24&&t<=36?20:32:e<=272?t>20&&t<=28?16:24:t>12&&t<=28?32:16}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zd extends _{constructor(e,t,i,n=_.DEFAULT_SPEC_VERSION,o=_.DEFAULT_PLATFORM){const s=Array.isArray(e)?e:[e];super({sourceColorHcts:s,variant:f.CONTENT,contrastLevel:i,isDark:t,platform:o,specVersion:n,tertiaryPalette:s.length>1&&o==="watch"&&s[0].toInt()!==s[1].toInt()?A.fromHueAndChroma(s[1].hue,s[1].chroma):void 0})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qd extends _{constructor(e,t,i,n=_.DEFAULT_SPEC_VERSION,o=_.DEFAULT_PLATFORM){super({sourceColorHcts:Array.isArray(e)?e:[e],variant:f.EXPRESSIVE,contrastLevel:i,isDark:t,platform:o,specVersion:n})}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eu extends _{constructor(e,t,i,n=_.DEFAULT_SPEC_VERSION,o=_.DEFAULT_PLATFORM){super({sourceColorHcts:Array.isArray(e)?e:[e],variant:f.FIDELITY,contrastLevel:i,isDark:t,platform:o,specVersion:n})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tu extends _{constructor(e,t,i,n=_.DEFAULT_SPEC_VERSION,o=_.DEFAULT_PLATFORM){super({sourceColorHcts:Array.isArray(e)?e:[e],variant:f.FRUIT_SALAD,contrastLevel:i,isDark:t,platform:o,specVersion:n})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iu extends _{constructor(e,t,i,n=_.DEFAULT_SPEC_VERSION,o=_.DEFAULT_PLATFORM){super({sourceColorHcts:Array.isArray(e)?e:[e],variant:f.MONOCHROME,contrastLevel:i,isDark:t,platform:o,specVersion:n})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ru extends _{constructor(e,t,i,n=_.DEFAULT_SPEC_VERSION,o=_.DEFAULT_PLATFORM){super({sourceColorHcts:Array.isArray(e)?e:[e],variant:f.NEUTRAL,contrastLevel:i,isDark:t,platform:o,specVersion:n})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nu extends _{constructor(e,t,i,n=_.DEFAULT_SPEC_VERSION,o=_.DEFAULT_PLATFORM){super({sourceColorHcts:Array.isArray(e)?e:[e],variant:f.RAINBOW,contrastLevel:i,isDark:t,platform:o,specVersion:n})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ou extends _{constructor(e,t,i,n=_.DEFAULT_SPEC_VERSION,o=_.DEFAULT_PLATFORM){super({sourceColorHcts:Array.isArray(e)?e:[e],variant:f.TONAL_SPOT,contrastLevel:i,isDark:t,platform:o,specVersion:n})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class su extends _{constructor(e,t,i,n=_.DEFAULT_SPEC_VERSION,o=_.DEFAULT_PLATFORM){super({sourceColorHcts:Array.isArray(e)?e:[e],variant:f.VIBRANT,contrastLevel:i,isDark:t,platform:o,specVersion:n})}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const au={desired:4,fallbackColorARGB:4282549748,filter:!0};function lu(r,e){return r.score>e.score?-1:r.score<e.score?1:0}class Ne{constructor(){}static score(e,t){const{desired:i,fallbackColorARGB:n,filter:o}={...au,...t},s=[],l=new Array(360).fill(0);let c=0;for(const[w,k]of e.entries()){const C=B.fromInt(w);s.push(C);const x=Math.floor(C.hue);l[x]+=k,c+=k}const u=new Array(360).fill(0);for(let w=0;w<360;w++){const k=l[w]/c;for(let C=w-14;C<w+16;C++){const x=Hr(C);u[x]+=k}}const h=new Array;for(const w of s){const k=Hr(Math.round(w.hue)),C=u[k];if(o&&(w.chroma<Ne.CUTOFF_CHROMA||C<=Ne.CUTOFF_EXCITED_PROPORTION))continue;const x=C*100*Ne.WEIGHT_PROPORTION,T=w.chroma<Ne.TARGET_CHROMA?Ne.WEIGHT_CHROMA_BELOW:Ne.WEIGHT_CHROMA_ABOVE,D=(w.chroma-Ne.TARGET_CHROMA)*T,K=x+D;h.push({hct:w,score:K})}h.sort(lu);const p=[];for(let w=90;w>=15;w--){p.length=0;for(const{hct:k}of h)if(p.find(x=>ia(k.hue,x.hue)<w)||p.push(k),p.length>=i)break;if(p.length>=i)break}const g=[];p.length===0&&g.push(n);for(const w of p)g.push(w.toInt());return g}}Ne.TARGET_CHROMA=48;Ne.WEIGHT_PROPORTION=.7;Ne.WEIGHT_CHROMA_ABOVE=.3;Ne.WEIGHT_CHROMA_BELOW=.1;Ne.CUTOFF_CHROMA=5;Ne.CUTOFF_EXCITED_PROPORTION=.01;async function cu(r,e){const{desired:t=4,filter:i=!0,maxPixels:n,fallbackColor:o="#4285f4"}=e??{};if(!Number.isInteger(t)||t<1)throw new RangeError("desired must be a positive integer");if(n!==void 0&&(!Number.isSafeInteger(n)||n<1))throw new RangeError("maxPixels must be a positive integer");const s=Ur(o),l=v(r)[0];if(!l||l.tagName!=="IMG")throw new TypeError("Expected an image element");await l.decode();const c=l.dataset.area,[u,h,p,g]=c&&/^\d+(\s*,\s*\d+){3}$/.test(c)?c.split(",").map(Number):[0,0,l.naturalWidth,l.naturalHeight],w=Math.min(p,l.naturalWidth-u),k=Math.min(g,l.naturalHeight-h);if(w<=0||k<=0)throw new RangeError("Image area must intersect the image");const C=n?Math.min(1,Math.sqrt(n/(w*k)),n/Math.max(w,k)):1,x=document.createElement("canvas");x.width=Math.max(1,Math.floor(w*C)),x.height=Math.max(1,Math.floor(k*C));const T=x.getContext("2d");if(!T)throw new Error("Could not get canvas context");T.drawImage(l,u,h,w,k,0,0,x.width,x.height);const{data:D}=T.getImageData(0,0,x.width,x.height),K=[];for(let I=0;I<D.length;I+=4)D[I+3]===255&&K.push(tn(D[I],D[I+1],D[I+2]));const G=K.length?Jd.quantize(K,128):new Map,R=Ne.score(G,{desired:t,filter:i,fallbackColorARGB:s}).map(Ad);return e?R:R[0]}const du=()=>{if(!Ln)throw new Error(Gs);return Ln()},uu=(r=document.documentElement)=>{const e=v(r)[0],t=["light","dark","auto"],i="mdui-theme-";return Array.from(e.classList).find(n=>t.map(o=>i+o).includes(n))?.slice(i.length)??"light"},la=r=>{kc(r)},ts=()=>Mt("OK",{id:"functions.prompt.confirmText"}),is=()=>Mt("Cancel",{id:"functions.prompt.cancelText"}),hu=r=>{const e=Object.assign({},{confirmText:ts(),cancelText:is(),onConfirm:Kt,onCancel:Kt,validator:Kt,textFieldOptions:{}},r),t=["headline","description","icon","closeOnEsc","closeOnOverlayClick","stackedActions","queue","onOpen","onOpened","onClose","onClosed","onOverlayClick"],i=new O;return Object.entries(e.textFieldOptions).forEach(([n,o])=>{i[n]=o}),new Promise((n,o)=>{let s=!1;const l=en({...Object.fromEntries(t.filter(c=>!he(e[c])).map(c=>[c,e[c]])),body:i,actions:[{text:e.cancelText,onClick:c=>e.onCancel.call(c,i.value,c)},{text:e.confirmText,onClick:c=>{const u=()=>{const p=e.onConfirm.call(c,i.value,c);return Mi(p)?p.then(()=>{s=!0}):p!==!1&&(s=!0),p};if(i.setCustomValidity(""),!i.reportValidity())return!1;const h=e.validator.call(i,i.value);return ls(h)&&!h?(i.setCustomValidity(" "),!1):ye(h)?(i.setCustomValidity(h),!1):Mi(h)?new Promise((p,g)=>{h.then(p).catch(w=>{i.setCustomValidity(w),g(w)})}):u()}}]});r.confirmText||Ri(l,()=>{v(l).find('[slot="action"]').last().text(ts())}),r.cancelText||Ri(l,()=>{v(l).find('[slot="action"]').first().text(is())}),v(l).on("close",c=>{c.target===l&&(s?n(i.value):o(),si(l))})})},rs={"tonal-spot":ou,expressive:Qd,vibrant:su,neutral:ru,monochrome:iu,fidelity:eu,content:Zd,rainbow:nu,"fruit-salad":tu,cmf:fo},pt=new b,pu=[...pt.allColors,pt.surfaceVariant(),pt.shadow(),pt.scrim(),pt.surfaceTint(),pt.primaryPaletteKeyColor(),pt.secondaryPaletteKeyColor(),pt.tertiaryPaletteKeyColor(),pt.neutralPaletteKeyColor(),pt.neutralVariantPaletteKeyColor(),pt.errorPaletteKeyColor()],ca="mdui-custom-color-scheme-";let mu=0;const ns=r=>{const e=mr(r),t=fr(r),i=gr(r);return[e,t,i].join(", ")},da=r=>{const e=v(r);let t=e.get().map(n=>Array.from(n.classList)).flat();if(t=Bi(t).filter(n=>n.startsWith(ca)),!t.length)return;e.removeClass(t.join(" "));const i=t.filter(n=>v(`.${n}`).length===0);for(const n of i)Le().getElementById(n)?.remove()},fu=(r,{target:e,customColors:t=[],variant:i="tonal-spot",platform:n="phone",specVersion:o="2026",contrastLevel:s=0,secondaryColor:l}={})=>{if(!Object.prototype.hasOwnProperty.call(rs,i))throw new RangeError("Unknown color scheme variant");if(!["2021","2025","2026"].includes(o)||!["phone","watch"].includes(n))throw new RangeError("Unknown color spec version or platform");if(!Number.isFinite(s)||Math.abs(s)>1)throw new RangeError("contrastLevel must be between -1 and 1");const c=[B.fromInt(r)];if(l!==void 0){if(i!=="cmf"&&!(i==="content"&&n==="watch"))throw new RangeError("secondaryColor requires cmf or watch content");c.push(B.fromInt(Ur(l)))}const u=t.map(({name:G,value:R,blend:I=!0})=>{const P=lr(G);if(!/^[\p{L}\p{N}_-]+$/u.test(P))throw new TypeError("Invalid custom color name");const V=Ur(R);return{key:P,seed:B.fromInt(I?mo.harmonize(V,r):V)}}),h=rs[i],p=G=>{const R=new h(c,G,s,o,n),I=new Map;for(const P of pu)I.set(P.name.replace(/_/g,"-"),R.getArgb(P));I.set("surface-tint-color",R.surfaceTint);for(const{key:P,seed:V}of u){const F=new h(V,G,s,o,n);I.set(P,F.primary),I.set(`on-${P}`,F.onPrimary),I.set(`${P}-container`,F.primaryContainer),I.set(`on-${P}-container`,F.onPrimaryContainer)}return I},g=Le(),w=v(e??g.documentElement);if(!w.length)return;const k=p(!1),C=p(!0),x=ca+`${r}-${mu++}`,T=[],D=[];k.forEach((G,R)=>{const I=`--mdui-color-${R}`;T.push(`${I}-light:${ns(G)};`,`${I}-dark:${ns(C.get(R))};`),D.push(`${I}:var(--mdui-use-light,var(${I}-light)) var(--mdui-use-dark,var(${I}-dark));`)});const K=g.createElement("style");K.id=x,K.textContent=`
:root, .mdui-theme-light, .mdui-theme-auto {
  --mdui-use-light: initial;
  --mdui-use-dark: ;
}
.mdui-theme-dark {
  --mdui-use-light: ;
  --mdui-use-dark: initial;
}
@media (prefers-color-scheme: dark) {
  .mdui-theme-auto {
    --mdui-use-light: ;
    --mdui-use-dark: initial;
  }
}
.${x} {
  ${T.join("")}
  color: rgb(var(--mdui-color-on-background));
  background-color: rgb(var(--mdui-color-background));
}
.${x}, .${x} :is(.mdui-theme-light, .mdui-theme-dark, .mdui-theme-auto) {
  ${D.join("")}
}`,da(w),g.head.appendChild(K),w.addClass(x)},gu=(r=document.documentElement)=>{da(r)},vu=(r,e)=>{fu(Ur(r),e)},ua=r=>{if(!Mn)throw new Error(Gs);return Mn(r)},ha=(r,e=document.documentElement)=>{const t=v(e),i=["light","dark","auto"],n="mdui-theme-";t.removeClass(i.map(o=>n+o).join(" ")).addClass(n+r)},os="mdui.functions.snackbar.";let Pr;const yu=r=>{const e=new Te,t=v(e);return Object.entries(r).forEach(([i,n])=>{if(i==="message")e.innerHTML=n;else if(["onClick","onActionClick","onOpen","onOpened","onClose","onClosed"].includes(i)){const o=lr(i.slice(2));t.on(o,s=>{if(s.target===e)if(i==="onActionClick"){const l=(r.onActionClick??Kt).call(e,e);Mi(l)?(e.actionLoading=!0,l.then(()=>{e.open=!1}).finally(()=>{e.actionLoading=!1})):l!==!1&&(e.open=!1)}else n.call(e,e)})}else e[i]=n}),t.appendTo("body").on("closed",i=>{i.target===e&&(t.remove(),r.queue&&(Pr=void 0,ta(os+r.queue)))}),r.queue?Pr?ea(os+r.queue,()=>{e.open=!0,Pr=e}):(setTimeout(()=>{e.open=!0}),Pr=e):setTimeout(()=>{e.open=!0}),e},bu=(r,e=0)=>{const t=Et();let i,n;return function(...o){return i===void 0&&(i=t.setTimeout(()=>{n=r.apply(this,o),i=void 0},e)),n}},wu=Object.freeze(Object.defineProperty({__proto__:null,$:v,get Avatar(){return qt},get Badge(){return er},get BottomAppBar(){return ci},get Button(){return Yt},get ButtonGroup(){return Lt},get ButtonIcon(){return ui},get Card(){return hi},get Checkbox(){return Se},get Chip(){return tt},get CircularProgress(){return Mr},get Collapse(){return mt},get CollapseItem(){return ft},get ColorPicker(){return Pt},get Dialog(){return Ke},get Divider(){return mi},get Dropdown(){return Me},get Fab(){return gt},get FabMenu(){return rt},get Icon(){return Ai},get Layout(){return ir},get LayoutItem(){return Ii},get LayoutMain(){return _r},get LinearProgress(){return rr},get List(){return zr},get ListItem(){return Ae},get ListSubheader(){return Nr},get LoadingIndicator(){return or},get Menu(){return Be},get MenuItem(){return xe},get NavigationBar(){return nt},get NavigationBarItem(){return vt},get NavigationDrawer(){return qe},get NavigationRail(){return je},get NavigationRailItem(){return yt},get Radio(){return it},get RadioGroup(){return ot},get RangeSlider(){return fi},get Ripple(){return Wt},get SegmentedButton(){return St},get SegmentedButtonGroup(){return Ee},get Select(){return ae},get Slider(){return pi},get Snackbar(){return Te},get SplitButton(){return ct},get Switch(){return Fe},get Tab(){return Bt},get TabPanel(){return Di},get Tabs(){return We},get TextField(){return O},get Tooltip(){return Ye},get TopAppBar(){return dt},get TopAppBarTitle(){return Li},alert:yd,breakpoint:Vr,confirm:bd,dialog:en,getColorFromImage:cu,getLocale:du,getTheme:uu,loadLocale:la,observeResize:Ft,prompt:hu,removeColorScheme:gu,setColorScheme:vu,setLocale:ua,setTheme:ha,snackbar:yu,throttle:bu},Symbol.toStringTag,{value:"Module"}));la(()=>ss(()=>import("./zh-cn-DizavUd4.js"),[],import.meta.url));ha(localStorage.getItem("docs-theme")||"light");if(window.frameElement?.hasAttribute("data-example")){const r=window.frameElement;document.documentElement.lang=r.ownerDocument.documentElement.lang,document.documentElement.lang==="zh-cn"&&ua("zh-cn"),window.mdui=wu,document.body.style.cssText="margin:0;padding:24px;text-align:center;box-sizing:border-box;overflow-wrap:anywhere",document.body.innerHTML=r.dataset.example;for(const e of document.querySelectorAll("script")){const t=document.createElement("script");t.type="module",t.textContent=e.textContent.replace(/import\s+(\{[^}]+\})\s+from\s+['"]mdui\/functions\/[^'"]+['"];?/g,"const $1 = window.mdui;"),e.replaceWith(t)}new ResizeObserver(()=>{r.style.height=Math.max(Number(r.dataset.min),document.body.offsetHeight)+"px"}).observe(document.body)}else ss(()=>import("./site-DAHYpRGy.js"),__vite__mapDeps([0,1]),import.meta.url);export{ss as _,ua as a,ha as b,cu as g,gu as r,vu as s};
