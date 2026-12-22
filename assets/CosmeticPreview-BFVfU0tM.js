import{B as e,Es as t,Io as n,Mo as r,No as i,Po as a,Ro as o,Sa as s,Ss as c,V as l,da as u,ea as d,jo as f,ko as p,ql as m,xa as h,zo as g}from"./index-Bu1ed0zT.js";import"./CapIcon-TWhvkFRv.js";import"./PlutoniumIcon-Bfl0igz_.js";function _(e,t=c()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function v(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?_(e,t):null;if(!e)return null;try{return _(BigInt(e),t)}catch{return null}}var y=class extends a{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=v(this.hard),n=v(this.soft);if(e===null&&n===null)return g``;let r=this.compact,i=r?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,a=r?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,o=r?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return g`
      <div class="${i}">
        ${e===null?``:g`<div
                class="flex items-center gap-1.5"
                title=${t(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${r?12:16}></plutonium-icon>
                <span class="${a}">${e}</span>
              </div>`}
        ${n===null?``:g`<div
                class="flex items-center gap-1.5"
                title=${t(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${r?14:20}
                  style=${r?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${o}">${n}</span>
              </div>`}
      </div>
    `}};p([r({attribute:!1})],y.prototype,`hard`,void 0),p([r({attribute:!1})],y.prototype,`soft`,void 0),p([r({type:Boolean})],y.prototype,`compact`,void 0),y=p([i(`currency-display`)],y);function b(e){let n=e.cosmetic;return n===null?e.type===`crown`||e.type===`flag`?t(`common.none`):t(`territory_patterns.pattern.default`):e.type===`flag`&&e.key===`country:xx`?t(`common.none`):e.type===`pattern`||e.type===`skin`?d(`territory_patterns.pattern`,n.name):e.type===`pack`||e.type===`cosmeticPack`?(n.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):e.type===`subscription`?d(`subscriptions`,n.name):e.type===`effect`?d(`effects`,n.name):e.type===`crown`?d(`crowns`,n.name):s(e.type)?h(e.type,n):d(`flags`,n.name)}function ee(e){let n=b(e),r=e.colorPalette;return r===null||e.cosmetic===null?n:t(`inventory.selected_cosmetic_variant`,{name:n,variant:d(`territory_patterns.color_palette`,r.name)})}function te(e){switch(e.type){case`pattern`:case`skin`:return t(`cosmetics.type_skin`);case`flag`:return t(`cosmetics.type_flag`);case`crown`:return t(`cosmetics.type_crown`);case`effect`:return t(`cosmetics.type_effect`,{type:t(`effects.type.${e.effectType}`)});default:return``}}function x(e){return e.cosmetic?.rarity??`common`}function ne(e){switch(x(e)){case`uncommon`:return t(`cosmetics.uncommon`);case`rare`:return t(`cosmetics.rare`);case`epic`:return t(`cosmetics.epic`);case`legendary`:return t(`cosmetics.legendary`);case`oneofone`:return t(`cosmetics.oneofone`);default:return t(`cosmetics.common`)}}var S={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function re(e){return S[x(e)]??S.common}function ie(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var C=l(`#4ade80`),w=C.toHex(),T=C.darken(.125).toHex(),ae=`#4785b5`,oe=`#bedc8a`,se=.588,E=.588,D=`#ffffff`,ce=M(w,.65),le=M(w,.1),O=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],ue=O.map((e,t)=>N(e,O[(t+2)%4])),de=1.2,fe=.8,pe=6,me=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,he=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],ge=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],_e=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ve=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],ye=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],k=1,A=2,j=5;function M(e,t){let n=l(e).toHsv();return l({h:n.h,s:n.s,v:n.v*t}).toHex()}function N(e,t,n=.5){let r=l(e).toRgb(),i=l(t).toRgb();return l({r:r.r+(i.r-r.r)*n,g:r.g+(i.g-r.g)*n,b:r.b+(i.b-r.b)*n}).toHex()}function be(e){return e.filter(e=>l(e).isValid()).map(e=>l(e).toHex())}var P=e=>({fill:e,anim:n});function F(e,t,r,i){let a=r.length;if(a===1||t.type===`spiral`)return{paint:P(r[0]),defs:n};if(t.type===`transition`){let e=t.frequency>0?o`<animate
            attributeName="fill"
            values=${[...r,r[0]].join(`;`)}
            dur="${a/t.frequency}s"
            repeatCount="indefinite"
          ></animate>`:n;return{paint:{fill:r[0],anim:e},defs:n}}let s=Math.max(t.colorSize,.001)*a,[c,l,u,d]=i.space===`world`?[0,0,s/2,s/2]:[i.x,i.y,i.size,i.size],f=t.movementSpeed,p=f===0?n:o`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(f)*u} ${Math.sign(f)*d}"
          dur="${Math.min(Math.max(s/Math.abs(f),fe),pe)}s"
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
  </linearGradient>`;return{paint:P(`url(#${e})`),defs:m}}function xe(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function I(e,t,n,r){let i=t-Math.floor(e[0].length/2),a=n-Math.floor(e.length/2);return o`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return o`<path d=${xe(e,t,i,a)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function L(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function R(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===k?s||=o===0||o===2:e===A?s||=a===0||a===2:e===j&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function Se(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function z(e,t,n){return g`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var B=e=>o`<rect width=${e} height=${e} fill=${ae}></rect>`,V=e=>o`<rect width=${e} height=${e} fill=${oe}></rect>
    <rect width=${e} height=${e} fill=${w} fill-opacity=${se}></rect>`;function Ce(e,t,r){let i=[[1,21],[7,16],[12,13],[18,8]],{paint:a,defs:s}=r.length>0?F(e,t,r,{space:`world`}):{paint:P(w),defs:n};return z(24,s,o`${B(24)}
      <path data-trail d=${L(i)} fill=${a.fill} opacity=${E} shape-rendering="crispEdges">
        ${a.anim}
      </path>
      ${I(he,18,8,{L:P(w),D:P(T)})}`)}function we(e,t,r){let{paint:i,defs:a}=r.length>0?F(e,t,r,{space:`world`}):{paint:P(w),defs:n},s=n;if(t.type===`spiral`&&r.length>0){let e=Math.min(Math.max(Math.round(t.strands),1),8),i=Math.min(Math.max(t.radius,1),8),a=t.rotationSpeed>0?2*Math.PI/t.rotationSpeed:0;s=o`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(t,s)=>{let c=Se(0,17,12.5,i,10,8,s*2*Math.PI/e),l=r[s%r.length],u=-s*a/e,d=e=>a>0?o`<animate attributeName="opacity" values=${e} dur="${a}s" begin="${u}s" repeatCount="indefinite"></animate>`:n;return o`<g data-strand>
          ${d(`1;0.35;1`)}
          <path d=${c} stroke=${l} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${c} stroke=${l} stroke-width="0.9"></path>
          <path d=${c} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${d(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let c=e=>({fill:e[0],anim:o`<animate attributeName="fill" values=${e.join(`;`)} dur="${de}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return z(24,a,o`${B(24)}
      <path data-trail d=${L([[0,12],[17,12]])} fill=${i.fill} opacity=${E} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${s}
      ${I(ye,17,12,{L:c(O),M:c(ue)})}`)}function Te(e,t,r){let{paint:i,defs:a}=r.length>0?F(e,t,r,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:P(ce),defs:n},s=.59;return z(1,o`${a}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,o`${V(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${le}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${i.fill}>${i.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${(1-s)/2} ${(1-s)/2}) scale(${s/24})"
        >
          <path data-glyph d=${me} fill="#fff"></path>
        </g>
      </g>`)}function H(e,t,r){let{paint:i,defs:a}=r.length>0?F(e,t,r,{space:`icon`,x:2,y:2,size:11}):{paint:P(w),defs:n};return z(15,a,o`${B(15)}
      ${I(ge,7,7,{L:i,D:P(T)})}`)}function Ee(e,t,r){let i=r.length>0?F(e,t,r,{space:`world`}):{paint:P(w),defs:n},a=r.length>0?F(`${e}-dark`,t,r.map(e=>De(e,.6)),{space:`world`}):{paint:P(T),defs:n},s=``;for(let e=0;e<24;e++)s+=R(A,e,11);return z(24,o`${i.defs}${a.defs}`,o`${V(24)}
      <path data-rails d=${s} fill=${D}></path>
      ${[13,15,17].map(e=>I(ve,e,11,{L:i.paint,D:a.paint}))}
      ${I(_e,19,11,{D:a.paint})}`)}function De(e,t){let n=l(e).toRgb();return l({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Oe(e,t,r){let{paint:i,defs:a}=r.length>0?F(e,t,r,{space:`world`}):{paint:P(D),defs:n},s=``;for(let e=0;e<15;e++)s+=R(A,e,8);s+=R(j,15,8);for(let e=9;e<24;e++)s+=R(k,15,e);return z(24,a,o`${V(24)}
      <path data-rails d=${s} fill=${i.fill}>${i.anim}</path>`)}var ke=0,U=class extends a{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return g``;let t=be(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=Ce(this.uid,e.attributes,t);break;case`nukeTrail`:n=we(this.uid,e.attributes,t);break;case`structures`:n=Te(this.uid,e.attributes,t);break;case`warship`:n=H(this.uid,e.attributes,t);break;case`train`:n=Ee(this.uid,e.attributes,t);break;case`railroad`:n=Oe(this.uid,e.attributes,t);break}return g`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};p([r({attribute:!1})],U.prototype,`effect`,void 0),U=p([i(`effect-scene`)],U);var W=`#9919ff`,G=class extends a{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return g`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};p([r({attribute:!1})],G.prototype,`explosion`,void 0),G=p([i(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends a{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return g`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,r=Math.sqrt(K(t+101))*42;return g`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(n)*r}%;top:${50+Math.sin(n)*r}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};p([r({attribute:!1})],q.prototype,`explosion`,void 0),q=p([i(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends a{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return g`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():n}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(s(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let t=this.resolved.cosmetic;return e(t===null?null:{name:t.name,patternData:t.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():g`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():m(e)?e.attributes.type===`sparkles`?g`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:g`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:g`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():g`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,r=e.currency===`hard`,i=r?g`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:g`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,a=r?`text-green-400`:`text-amber-700`,o=r?`cosmetics.hard`:`cosmetics.soft`;return g`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${i}
        <span class="text-lg font-black leading-none ${a}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${t(o)}</span
        >
        ${e.product?.price&&!u()?g`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:n}
        ${e.bonusAmount>0?g`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${t(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:n}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,r=this.size===`detail`,i=r?36:24,a=r?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,o=r?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,s=`self-start text-left ${r?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,c=!e.requiresSteamLicence;return g`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${r?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${i}></plutonium-icon>
            <span class=${a}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${o}
              >${t(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${i}></plutonium-icon>
            <span class=${a}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${o}
              >${t(`cosmetics.per_day`)}</span
            >
          </div>
          ${c?g`<span
                  data-subscription-perk="verified_name"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${t(`cosmetics.verified_name`)}</span
                >`:n}
          ${c&&e.canCreatePublicLobbies?g`<span
                  data-subscription-perk="public_lobbies"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${t(`cosmetics.public_lobbies`)}</span
                >`:n}
        </div>
      </div>`}return g`<img
      src=${this.resolved.cosmetic.url}
      alt=${b(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){return e===`cardBackground`?g`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`:g`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${h(e,t)}
    </div>`}renderPackPreview(e){let r=e.slice(0,4),i=e.length-r.length;return g`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${r.map(e=>g`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${i>0?g`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${t(`cosmetics.pack_more_items`,{count:i})}</span
            >`:n}
    </div>`}renderDefaultPreview(){return g`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${t(`territory_patterns.pattern.default`)}
    </div>`}};p([r({attribute:!1})],$.prototype,`resolved`,void 0),p([r({type:String})],$.prototype,`size`,void 0),p([f()],$.prototype,`near`,void 0),$=p([i(`cosmetic-preview`)],$);export{x as a,ee as c,b as i,te as l,Q as n,re as o,ie as r,ne as s,Ae as t,v as u};