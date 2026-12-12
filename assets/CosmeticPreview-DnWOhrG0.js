import{Bi as e,Co as t,D as n,Eo as r,O as i,Pl as a,To as o,Zi as s,bo as c,ca as l,cs as u,fs as d,go as f,sa as p,vo as m,xo as h,yo as g}from"./index-DLsXRUlw.js";import"./CapIcon-BdUPiJH_.js";import"./PlutoniumIcon-CbyOB7Ft.js";function _(e,t=u()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function v(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?_(e,t):null;if(!e)return null;try{return _(BigInt(e),t)}catch{return null}}var y=class extends h{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=v(this.hard),t=v(this.soft);if(e===null&&t===null)return r``;let n=this.compact,i=n?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,a=n?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,o=n?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return r`
      <div class="${i}">
        ${e===null?``:r`<div
                class="flex items-center gap-1.5"
                title=${d(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${n?12:16}></plutonium-icon>
                <span class="${a}">${e}</span>
              </div>`}
        ${t===null?``:r`<div
                class="flex items-center gap-1.5"
                title=${d(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${n?14:20}
                  style=${n?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${o}">${t}</span>
              </div>`}
      </div>
    `}};f([g({attribute:!1})],y.prototype,`hard`,void 0),f([g({attribute:!1})],y.prototype,`soft`,void 0),f([g({type:Boolean})],y.prototype,`compact`,void 0),y=f([c(`currency-display`)],y);function b(t){let n=t.cosmetic;return n===null?t.type===`crown`||t.type===`flag`?d(`common.none`):d(`territory_patterns.pattern.default`):t.type===`flag`&&t.key===`country:xx`?d(`common.none`):t.type===`pattern`||t.type===`skin`?e(`territory_patterns.pattern`,n.name):t.type===`pack`||t.type===`cosmeticPack`?(n.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):t.type===`subscription`?e(`subscriptions`,n.name):t.type===`effect`?e(`effects`,n.name):t.type===`crown`?e(`crowns`,n.name):l(t.type)?p(t.type,n):e(`flags`,n.name)}function ee(t){let n=b(t),r=t.colorPalette;return r===null||t.cosmetic===null?n:d(`inventory.selected_cosmetic_variant`,{name:n,variant:e(`territory_patterns.color_palette`,r.name)})}function te(e){switch(e.type){case`pattern`:case`skin`:return d(`cosmetics.type_skin`);case`flag`:return d(`cosmetics.type_flag`);case`crown`:return d(`cosmetics.type_crown`);case`effect`:return d(`cosmetics.type_effect`,{type:d(`effects.type.${e.effectType}`)});default:return``}}function x(e){return e.cosmetic?.rarity??`common`}function ne(e){switch(x(e)){case`uncommon`:return d(`cosmetics.uncommon`);case`rare`:return d(`cosmetics.rare`);case`epic`:return d(`cosmetics.epic`);case`legendary`:return d(`cosmetics.legendary`);case`oneofone`:return d(`cosmetics.oneofone`);default:return d(`cosmetics.common`)}}var S={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function re(e){return S[x(e)]??S.common}function ie(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var C=i(`#4ade80`),w=C.toHex(),T=C.darken(.125).toHex(),ae=`#4785b5`,E=`#bedc8a`,oe=.588,D=.588,O=`#ffffff`,se=P(w,.65),ce=P(w,.1),k=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],le=k.map((e,t)=>ve(e,k[(t+2)%4])),A=1.2,ue=.8,de=6,fe=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,pe=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],me=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],he=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ge=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],_e=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],j=1,M=2,N=5;function P(e,t){let n=i(e).toHsv();return i({h:n.h,s:n.s,v:n.v*t}).toHex()}function ve(e,t,n=.5){let r=i(e).toRgb(),a=i(t).toRgb();return i({r:r.r+(a.r-r.r)*n,g:r.g+(a.g-r.g)*n,b:r.b+(a.b-r.b)*n}).toHex()}function ye(e){return e.filter(e=>i(e).isValid()).map(e=>i(e).toHex())}var F=e=>({fill:e,anim:t});function I(e,n,r,i){let a=r.length;if(a===1||n.type===`spiral`)return{paint:F(r[0]),defs:t};if(n.type===`transition`){let e=n.frequency>0?o`<animate
            attributeName="fill"
            values=${[...r,r[0]].join(`;`)}
            dur="${a/n.frequency}s"
            repeatCount="indefinite"
          ></animate>`:t;return{paint:{fill:r[0],anim:e},defs:t}}let s=Math.max(n.colorSize,.001)*a,[c,l,u,d]=i.space===`world`?[0,0,s/2,s/2]:[i.x,i.y,i.size,i.size],f=n.movementSpeed,p=f===0?t:o`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(f)*u} ${Math.sign(f)*d}"
          dur="${Math.min(Math.max(s/Math.abs(f),ue),de)}s"
          repeatCount="indefinite"
        ></animateTransform>`,m=o`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${c}
    y1=${l}
    x2=${c+u}
    y2=${l+d}
  >
    ${r.map((e,t)=>o`<stop offset=${t/a} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${r[0]}></stop>
    ${p}
  </linearGradient>`;return{paint:F(`url(#${e})`),defs:m}}function be(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function L(e,t,n,r){let i=t-Math.floor(e[0].length/2),a=n-Math.floor(e.length/2);return o`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return o`<path d=${be(e,t,i,a)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function R(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function z(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===j?s||=o===0||o===2:e===M?s||=a===0||a===2:e===N&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function xe(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function B(e,t,n){return r`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var V=e=>o`<rect width=${e} height=${e} fill=${ae}></rect>`,H=e=>o`<rect width=${e} height=${e} fill=${E}></rect>
    <rect width=${e} height=${e} fill=${w} fill-opacity=${oe}></rect>`;function Se(e,n,r){let i=[[1,21],[7,16],[12,13],[18,8]],{paint:a,defs:s}=r.length>0?I(e,n,r,{space:`world`}):{paint:F(w),defs:t};return B(24,s,o`${V(24)}
      <path data-trail d=${R(i)} fill=${a.fill} opacity=${D} shape-rendering="crispEdges">
        ${a.anim}
      </path>
      ${L(pe,18,8,{L:F(w),D:F(T)})}`)}function Ce(e,n,r){let{paint:i,defs:a}=r.length>0?I(e,n,r,{space:`world`}):{paint:F(w),defs:t},s=t;if(n.type===`spiral`&&r.length>0){let e=Math.min(Math.max(Math.round(n.strands),1),8),i=Math.min(Math.max(n.radius,1),8),a=n.rotationSpeed>0?2*Math.PI/n.rotationSpeed:0;s=o`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(n,s)=>{let c=xe(0,17,12.5,i,10,8,s*2*Math.PI/e),l=r[s%r.length],u=-s*a/e,d=e=>a>0?o`<animate attributeName="opacity" values=${e} dur="${a}s" begin="${u}s" repeatCount="indefinite"></animate>`:t;return o`<g data-strand>
          ${d(`1;0.35;1`)}
          <path d=${c} stroke=${l} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${c} stroke=${l} stroke-width="0.9"></path>
          <path d=${c} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${d(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let c=e=>({fill:e[0],anim:o`<animate attributeName="fill" values=${e.join(`;`)} dur="${A}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return B(24,a,o`${V(24)}
      <path data-trail d=${R([[0,12],[17,12]])} fill=${i.fill} opacity=${D} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${s}
      ${L(_e,17,12,{L:c(k),M:c(le)})}`)}function we(e,n,r){let{paint:i,defs:a}=r.length>0?I(e,n,r,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:F(se),defs:t},s=.59;return B(1,o`${a}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,o`${H(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${ce}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${i.fill}>${i.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${(1-s)/2} ${(1-s)/2}) scale(${s/24})"
        >
          <path data-glyph d=${fe} fill="#fff"></path>
        </g>
      </g>`)}function Te(e,n,r){let{paint:i,defs:a}=r.length>0?I(e,n,r,{space:`icon`,x:2,y:2,size:11}):{paint:F(w),defs:t};return B(15,a,o`${V(15)}
      ${L(me,7,7,{L:i,D:F(T)})}`)}function Ee(e,n,r){let i=r.length>0?I(e,n,r,{space:`world`}):{paint:F(w),defs:t},a=r.length>0?I(`${e}-dark`,n,r.map(e=>De(e,.6)),{space:`world`}):{paint:F(T),defs:t},s=``;for(let e=0;e<24;e++)s+=z(M,e,11);return B(24,o`${i.defs}${a.defs}`,o`${H(24)}
      <path data-rails d=${s} fill=${O}></path>
      ${[13,15,17].map(e=>L(ge,e,11,{L:i.paint,D:a.paint}))}
      ${L(he,19,11,{D:a.paint})}`)}function De(e,t){let n=i(e).toRgb();return i({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Oe(e,n,r){let{paint:i,defs:a}=r.length>0?I(e,n,r,{space:`world`}):{paint:F(O),defs:t},s=``;for(let e=0;e<15;e++)s+=z(M,e,8);s+=z(N,15,8);for(let e=9;e<24;e++)s+=z(j,15,e);return B(24,a,o`${H(24)}
      <path data-rails d=${s} fill=${i.fill}>${i.anim}</path>`)}var ke=0,U=class extends h{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return r``;let t=ye(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=Se(this.uid,e.attributes,t);break;case`nukeTrail`:n=Ce(this.uid,e.attributes,t);break;case`structures`:n=we(this.uid,e.attributes,t);break;case`warship`:n=Te(this.uid,e.attributes,t);break;case`train`:n=Ee(this.uid,e.attributes,t);break;case`railroad`:n=Oe(this.uid,e.attributes,t);break}return r`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};f([g({attribute:!1})],U.prototype,`effect`,void 0),U=f([c(`effect-scene`)],U);var W=`#9919ff`,G=class extends h{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return r`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};f([g({attribute:!1})],G.prototype,`explosion`,void 0),G=f([c(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends h{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return r`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,i=Math.sqrt(K(t+101))*42;return r`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(n)*i}%;top:${50+Math.sin(n)*i}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};f([g({attribute:!1})],q.prototype,`explosion`,void 0),q=f([c(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends h{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return r`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():t}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(l(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic;return n(e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():r`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():a(e)?e.attributes.type===`sparkles`?r`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:r`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:r`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():r`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,n=e.currency===`hard`,i=n?r`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:r`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,a=n?`text-green-400`:`text-amber-700`,o=n?`cosmetics.hard`:`cosmetics.soft`;return r`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${i}
        <span class="text-lg font-black leading-none ${a}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${d(o)}</span
        >
        ${e.product?.price&&!s()?r`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:t}
        ${e.bonusAmount>0?r`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${d(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:t}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,n=this.size===`detail`,i=n?36:24,a=n?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,o=n?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,s=`self-start text-left ${n?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,c=!e.requiresSteamLicence;return r`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${n?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${i}></plutonium-icon>
            <span class=${a}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${o}
              >${d(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${i}></plutonium-icon>
            <span class=${a}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${o}
              >${d(`cosmetics.per_day`)}</span
            >
          </div>
          ${c?r`<span
                  data-subscription-perk="verified_name"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${d(`cosmetics.verified_name`)}</span
                >`:t}
          ${c&&e.canCreatePublicLobbies?r`<span
                  data-subscription-perk="public_lobbies"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${d(`cosmetics.public_lobbies`)}</span
                >`:t}
        </div>
      </div>`}return r`<img
      src=${this.resolved.cosmetic.url}
      alt=${b(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){return e===`cardBackground`?r`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`:r`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${p(e,t)}
    </div>`}renderPackPreview(e){let n=e.slice(0,4),i=e.length-n.length;return r`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${n.map(e=>r`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${i>0?r`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${d(`cosmetics.pack_more_items`,{count:i})}</span
            >`:t}
    </div>`}renderDefaultPreview(){return r`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${d(`territory_patterns.pattern.default`)}
    </div>`}};f([g({attribute:!1})],$.prototype,`resolved`,void 0),f([g({type:String})],$.prototype,`size`,void 0),f([m()],$.prototype,`near`,void 0),$=f([c(`cosmetic-preview`)],$);export{x as a,ee as c,b as i,te as l,Q as n,re as o,ie as r,ne as s,Ae as t,v as u};