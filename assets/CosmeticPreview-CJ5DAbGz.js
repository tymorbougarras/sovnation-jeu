import{Co as e,Eo as t,O as n,Pl as r,Qi as i,To as a,Vi as o,bo as s,ca as c,cs as l,fs as u,go as d,k as f,la as p,vo as m,xo as h,yo as g}from"./index-CuzJZcOD.js";import"./CapIcon-Bd1AKQdK.js";import"./PlutoniumIcon-DdM3j59o.js";function _(e,t=l()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function v(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?_(e,t):null;if(!e)return null;try{return _(BigInt(e),t)}catch{return null}}var y=class extends h{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=v(this.hard),n=v(this.soft);if(e===null&&n===null)return t``;let r=this.compact,i=r?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,a=r?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,o=r?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return t`
      <div class="${i}">
        ${e===null?``:t`<div
                class="flex items-center gap-1.5"
                title=${u(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${r?12:16}></plutonium-icon>
                <span class="${a}">${e}</span>
              </div>`}
        ${n===null?``:t`<div
                class="flex items-center gap-1.5"
                title=${u(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${r?14:20}
                  style=${r?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${o}">${n}</span>
              </div>`}
      </div>
    `}};d([g({attribute:!1})],y.prototype,`hard`,void 0),d([g({attribute:!1})],y.prototype,`soft`,void 0),d([g({type:Boolean})],y.prototype,`compact`,void 0),y=d([s(`currency-display`)],y);function b(e){let t=e.cosmetic;return t===null?e.type===`crown`||e.type===`flag`?u(`common.none`):u(`territory_patterns.pattern.default`):e.type===`flag`&&e.key===`country:xx`?u(`common.none`):e.type===`pattern`||e.type===`skin`?o(`territory_patterns.pattern`,t.name):e.type===`pack`||e.type===`cosmeticPack`?(t.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):e.type===`subscription`?o(`subscriptions`,t.name):e.type===`effect`?o(`effects`,t.name):e.type===`crown`?o(`crowns`,t.name):p(e.type)?c(e.type,t):o(`flags`,t.name)}function ee(e){let t=b(e),n=e.colorPalette;return n===null||e.cosmetic===null?t:u(`inventory.selected_cosmetic_variant`,{name:t,variant:o(`territory_patterns.color_palette`,n.name)})}function te(e){switch(e.type){case`pattern`:case`skin`:return u(`cosmetics.type_skin`);case`flag`:return u(`cosmetics.type_flag`);case`crown`:return u(`cosmetics.type_crown`);case`effect`:return u(`cosmetics.type_effect`,{type:u(`effects.type.${e.effectType}`)});default:return``}}function x(e){return e.cosmetic?.rarity??`common`}function ne(e){switch(x(e)){case`uncommon`:return u(`cosmetics.uncommon`);case`rare`:return u(`cosmetics.rare`);case`epic`:return u(`cosmetics.epic`);case`legendary`:return u(`cosmetics.legendary`);case`oneofone`:return u(`cosmetics.oneofone`);default:return u(`cosmetics.common`)}}var S={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function re(e){return S[x(e)]??S.common}function ie(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var C=f(`#4ade80`),w=C.toHex(),T=C.darken(.125).toHex(),ae=`#4785b5`,E=`#bedc8a`,oe=.588,D=.588,O=`#ffffff`,se=P(w,.65),ce=P(w,.1),k=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],le=k.map((e,t)=>ve(e,k[(t+2)%4])),A=1.2,ue=.8,de=6,fe=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,pe=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],me=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],he=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ge=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],_e=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],j=1,M=2,N=5;function P(e,t){let n=f(e).toHsv();return f({h:n.h,s:n.s,v:n.v*t}).toHex()}function ve(e,t,n=.5){let r=f(e).toRgb(),i=f(t).toRgb();return f({r:r.r+(i.r-r.r)*n,g:r.g+(i.g-r.g)*n,b:r.b+(i.b-r.b)*n}).toHex()}function ye(e){return e.filter(e=>f(e).isValid()).map(e=>f(e).toHex())}var F=t=>({fill:t,anim:e});function I(t,n,r,i){let o=r.length;if(o===1||n.type===`spiral`)return{paint:F(r[0]),defs:e};if(n.type===`transition`){let t=n.frequency>0?a`<animate
            attributeName="fill"
            values=${[...r,r[0]].join(`;`)}
            dur="${o/n.frequency}s"
            repeatCount="indefinite"
          ></animate>`:e;return{paint:{fill:r[0],anim:t},defs:e}}let s=Math.max(n.colorSize,.001)*o,[c,l,u,d]=i.space===`world`?[0,0,s/2,s/2]:[i.x,i.y,i.size,i.size],f=n.movementSpeed,p=f===0?e:a`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(f)*u} ${Math.sign(f)*d}"
          dur="${Math.min(Math.max(s/Math.abs(f),ue),de)}s"
          repeatCount="indefinite"
        ></animateTransform>`,m=a`<linearGradient
    id=${t}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${c}
    y1=${l}
    x2=${c+u}
    y2=${l+d}
  >
    ${r.map((e,t)=>a`<stop offset=${t/o} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${r[0]}></stop>
    ${p}
  </linearGradient>`;return{paint:F(`url(#${t})`),defs:m}}function be(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function L(e,t,n,r){let i=t-Math.floor(e[0].length/2),o=n-Math.floor(e.length/2);return a`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return a`<path d=${be(e,t,i,o)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function R(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function z(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===j?s||=o===0||o===2:e===M?s||=a===0||a===2:e===N&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function xe(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function B(e,n,r){return t`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${n}</defs>
    ${r}
  </svg>`}var V=e=>a`<rect width=${e} height=${e} fill=${ae}></rect>`,H=e=>a`<rect width=${e} height=${e} fill=${E}></rect>
    <rect width=${e} height=${e} fill=${w} fill-opacity=${oe}></rect>`;function Se(t,n,r){let i=[[1,21],[7,16],[12,13],[18,8]],{paint:o,defs:s}=r.length>0?I(t,n,r,{space:`world`}):{paint:F(w),defs:e};return B(24,s,a`${V(24)}
      <path data-trail d=${R(i)} fill=${o.fill} opacity=${D} shape-rendering="crispEdges">
        ${o.anim}
      </path>
      ${L(pe,18,8,{L:F(w),D:F(T)})}`)}function Ce(t,n,r){let{paint:i,defs:o}=r.length>0?I(t,n,r,{space:`world`}):{paint:F(w),defs:e},s=e;if(n.type===`spiral`&&r.length>0){let t=Math.min(Math.max(Math.round(n.strands),1),8),i=Math.min(Math.max(n.radius,1),8),o=n.rotationSpeed>0?2*Math.PI/n.rotationSpeed:0;s=a`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:t},(n,s)=>{let c=xe(0,17,12.5,i,10,8,s*2*Math.PI/t),l=r[s%r.length],u=-s*o/t,d=t=>o>0?a`<animate attributeName="opacity" values=${t} dur="${o}s" begin="${u}s" repeatCount="indefinite"></animate>`:e;return a`<g data-strand>
          ${d(`1;0.35;1`)}
          <path d=${c} stroke=${l} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${c} stroke=${l} stroke-width="0.9"></path>
          <path d=${c} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${d(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let c=e=>({fill:e[0],anim:a`<animate attributeName="fill" values=${e.join(`;`)} dur="${A}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return B(24,o,a`${V(24)}
      <path data-trail d=${R([[0,12],[17,12]])} fill=${i.fill} opacity=${D} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${s}
      ${L(_e,17,12,{L:c(k),M:c(le)})}`)}function we(t,n,r){let{paint:i,defs:o}=r.length>0?I(t,n,r,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:F(se),defs:e},s=.59;return B(1,a`${o}
      <clipPath id="${t}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,a`${H(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${ce}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${i.fill}>${i.anim}</circle>
      <g clip-path="url(#${t}-fill)">
        <g
          transform="translate(${(1-s)/2} ${(1-s)/2}) scale(${s/24})"
        >
          <path data-glyph d=${fe} fill="#fff"></path>
        </g>
      </g>`)}function Te(t,n,r){let{paint:i,defs:o}=r.length>0?I(t,n,r,{space:`icon`,x:2,y:2,size:11}):{paint:F(w),defs:e};return B(15,o,a`${V(15)}
      ${L(me,7,7,{L:i,D:F(T)})}`)}function Ee(t,n,r){let i=r.length>0?I(t,n,r,{space:`world`}):{paint:F(w),defs:e},o=r.length>0?I(`${t}-dark`,n,r.map(e=>De(e,.6)),{space:`world`}):{paint:F(T),defs:e},s=``;for(let e=0;e<24;e++)s+=z(M,e,11);return B(24,a`${i.defs}${o.defs}`,a`${H(24)}
      <path data-rails d=${s} fill=${O}></path>
      ${[13,15,17].map(e=>L(ge,e,11,{L:i.paint,D:o.paint}))}
      ${L(he,19,11,{D:o.paint})}`)}function De(e,t){let n=f(e).toRgb();return f({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Oe(t,n,r){let{paint:i,defs:o}=r.length>0?I(t,n,r,{space:`world`}):{paint:F(O),defs:e},s=``;for(let e=0;e<15;e++)s+=z(M,e,8);s+=z(N,15,8);for(let e=9;e<24;e++)s+=z(j,15,e);return B(24,o,a`${H(24)}
      <path data-rails d=${s} fill=${i.fill}>${i.anim}</path>`)}var ke=0,U=class extends h{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return t``;let n=ye(e.attributes.colors),r;switch(e.effectType){case`transportShipTrail`:r=Se(this.uid,e.attributes,n);break;case`nukeTrail`:r=Ce(this.uid,e.attributes,n);break;case`structures`:r=we(this.uid,e.attributes,n);break;case`warship`:r=Te(this.uid,e.attributes,n);break;case`train`:r=Ee(this.uid,e.attributes,n);break;case`railroad`:r=Oe(this.uid,e.attributes,n);break}return t`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${r}
    </div>`}};d([g({attribute:!1})],U.prototype,`effect`,void 0),U=d([s(`effect-scene`)],U);var W=`#9919ff`,G=class extends h{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return t`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};d([g({attribute:!1})],G.prototype,`explosion`,void 0),G=d([s(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends h{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return t`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,n)=>{let r=K(n)*2*Math.PI,i=Math.sqrt(K(n+101))*42;return t`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(r)*i}%;top:${50+Math.sin(r)*i}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};d([g({attribute:!1})],q.prototype,`explosion`,void 0),q=d([s(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends h{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return t`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():e}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(p(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic;return n(e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():t`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():r(e)?e.attributes.type===`sparkles`?t`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:t`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:t`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():t`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let n=this.resolved.cosmetic,r=n.currency===`hard`,a=r?t`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:t`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,o=r?`text-green-400`:`text-amber-700`,s=r?`cosmetics.hard`:`cosmetics.soft`;return t`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${a}
        <span class="text-lg font-black leading-none ${o}"
          >${n.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${u(s)}</span
        >
        ${n.product?.price&&!i()?t`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${n.product.price}</span
              >`:e}
        ${n.bonusAmount>0?t`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${u(`cosmetics.free`,{numFree:n.bonusAmount.toLocaleString()})}
              </div>`:e}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let n=this.resolved.cosmetic,r=this.size===`detail`,i=r?36:24,a=r?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,o=r?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,s=`self-start text-left ${r?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,c=!n.requiresSteamLicence;return t`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${r?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${i}></plutonium-icon>
            <span class=${a}
              >${n.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${o}
              >${u(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${i}></plutonium-icon>
            <span class=${a}
              >${n.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${o}
              >${u(`cosmetics.per_day`)}</span
            >
          </div>
          ${c?t`<span
                  data-subscription-perk="verified_name"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${u(`cosmetics.verified_name`)}</span
                >`:e}
          ${c&&n.canCreatePublicLobbies?t`<span
                  data-subscription-perk="public_lobbies"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${u(`cosmetics.public_lobbies`)}</span
                >`:e}
        </div>
      </div>`}return t`<img
      src=${this.resolved.cosmetic.url}
      alt=${b(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,n){return e===`cardBackground`?t`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${n.url}")`}
      ></div>`:t`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?n.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${c(e,n)}
    </div>`}renderPackPreview(n){let r=n.slice(0,4),i=n.length-r.length;return t`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${r.map(e=>t`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${i>0?t`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${u(`cosmetics.pack_more_items`,{count:i})}</span
            >`:e}
    </div>`}renderDefaultPreview(){return t`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${u(`territory_patterns.pattern.default`)}
    </div>`}};d([g({attribute:!1})],$.prototype,`resolved`,void 0),d([g({type:String})],$.prototype,`size`,void 0),d([m()],$.prototype,`near`,void 0),$=d([s(`cosmetic-preview`)],$);export{x as a,ee as c,b as i,te as l,Q as n,re as o,ie as r,ne as s,Ae as t,v as u};