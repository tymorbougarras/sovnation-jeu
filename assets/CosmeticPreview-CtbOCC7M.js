import{Ba as e,Fu as t,X as n,Xo as r,Z as i,cc as a,ds as o,fs as s,gs as c,ic as l,ka as u,ms as d,ps as f,va as p,vs as m,ys as h,za as g}from"./index-CQNKHKci.js";import"./CapIcon-LmRmvvQN.js";import"./PlutoniumIcon-g1RHelAH.js";function _(e,t=l()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function v(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?_(e,t):null;if(!e)return null;try{return _(BigInt(e),t)}catch{return null}}var y=class extends d{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=v(this.hard),t=v(this.soft);if(e===null&&t===null)return h``;let n=this.compact,r=n?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,i=n?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,o=n?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return h`
      <div class="${r}">
        ${e===null?``:h`<div
                class="flex items-center gap-1.5"
                title=${a(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${n?12:16}></plutonium-icon>
                <span class="${i}">${e}</span>
              </div>`}
        ${t===null?``:h`<div
                class="flex items-center gap-1.5"
                title=${a(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${n?14:20}
                  style=${n?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${o}">${t}</span>
              </div>`}
      </div>
    `}};r([s({attribute:!1})],y.prototype,`hard`,void 0),r([s({attribute:!1})],y.prototype,`soft`,void 0),r([s({type:Boolean})],y.prototype,`compact`,void 0),y=r([f(`currency-display`)],y);function b(t){let n=t.cosmetic;return n===null?t.type===`crown`||t.type===`flag`?a(`common.none`):a(`territory_patterns.pattern.default`):t.type===`flag`&&t.key===`country:xx`?a(`common.none`):t.type===`pattern`||t.type===`skin`?p(`territory_patterns.pattern`,n.name):t.type===`pack`||t.type===`cosmeticPack`?(n.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):t.type===`subscription`?p(`subscriptions`,n.name):t.type===`effect`?p(`effects`,n.name):t.type===`crown`?p(`crowns`,n.name):e(t.type)?g(t.type,n):p(`flags`,n.name)}function ee(e){let t=b(e),n=e.colorPalette;return n===null||e.cosmetic===null?t:a(`inventory.selected_cosmetic_variant`,{name:t,variant:p(`territory_patterns.color_palette`,n.name)})}function te(e){switch(e.type){case`pattern`:case`skin`:return a(`cosmetics.type_skin`);case`flag`:return a(`cosmetics.type_flag`);case`crown`:return a(`cosmetics.type_crown`);case`effect`:return a(`cosmetics.type_effect`,{type:a(`effects.type.${e.effectType}`)});default:return``}}function x(e){return e.cosmetic?.rarity??`common`}function ne(e){switch(x(e)){case`uncommon`:return a(`cosmetics.uncommon`);case`rare`:return a(`cosmetics.rare`);case`epic`:return a(`cosmetics.epic`);case`legendary`:return a(`cosmetics.legendary`);case`oneofone`:return a(`cosmetics.oneofone`);default:return a(`cosmetics.common`)}}var S={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function re(e){return S[x(e)]??S.common}function ie(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var C=i(`#4ade80`),w=C.toHex(),T=C.darken(.125).toHex(),ae=`#4785b5`,E=`#bedc8a`,oe=.588,D=.588,O=`#ffffff`,se=P(w,.65),ce=P(w,.1),k=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],le=k.map((e,t)=>ve(e,k[(t+2)%4])),A=1.2,ue=.8,de=6,fe=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,pe=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],me=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],he=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ge=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],_e=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],j=1,M=2,N=5;function P(e,t){let n=i(e).toHsv();return i({h:n.h,s:n.s,v:n.v*t}).toHex()}function ve(e,t,n=.5){let r=i(e).toRgb(),a=i(t).toRgb();return i({r:r.r+(a.r-r.r)*n,g:r.g+(a.g-r.g)*n,b:r.b+(a.b-r.b)*n}).toHex()}function ye(e){return e.filter(e=>i(e).isValid()).map(e=>i(e).toHex())}var F=e=>({fill:e,anim:c});function I(e,t,n,r){let i=n.length;if(i===1||t.type===`spiral`)return{paint:F(n[0]),defs:c};if(t.type===`transition`){let e=t.frequency>0?m`<animate
            attributeName="fill"
            values=${[...n,n[0]].join(`;`)}
            dur="${i/t.frequency}s"
            repeatCount="indefinite"
          ></animate>`:c;return{paint:{fill:n[0],anim:e},defs:c}}let a=Math.max(t.colorSize,.001)*i,[o,s,l,u]=r.space===`world`?[0,0,a/2,a/2]:[r.x,r.y,r.size,r.size],d=t.movementSpeed,f=d===0?c:m`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(d)*l} ${Math.sign(d)*u}"
          dur="${Math.min(Math.max(a/Math.abs(d),ue),de)}s"
          repeatCount="indefinite"
        ></animateTransform>`,p=m`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${o}
    y1=${s}
    x2=${o+l}
    y2=${s+u}
  >
    ${n.map((e,t)=>m`<stop offset=${t/i} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${n[0]}></stop>
    ${f}
  </linearGradient>`;return{paint:F(`url(#${e})`),defs:p}}function be(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function L(e,t,n,r){let i=t-Math.floor(e[0].length/2),a=n-Math.floor(e.length/2);return m`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return m`<path d=${be(e,t,i,a)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function R(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function z(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===j?s||=o===0||o===2:e===M?s||=a===0||a===2:e===N&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function xe(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function B(e,t,n){return h`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var V=e=>m`<rect width=${e} height=${e} fill=${ae}></rect>`,H=e=>m`<rect width=${e} height=${e} fill=${E}></rect>
    <rect width=${e} height=${e} fill=${w} fill-opacity=${oe}></rect>`;function Se(e,t,n){let r=[[1,21],[7,16],[12,13],[18,8]],{paint:i,defs:a}=n.length>0?I(e,t,n,{space:`world`}):{paint:F(w),defs:c};return B(24,a,m`${V(24)}
      <path data-trail d=${R(r)} fill=${i.fill} opacity=${D} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${L(pe,18,8,{L:F(w),D:F(T)})}`)}function Ce(e,t,n){let{paint:r,defs:i}=n.length>0?I(e,t,n,{space:`world`}):{paint:F(w),defs:c},a=c;if(t.type===`spiral`&&n.length>0){let e=Math.min(Math.max(Math.round(t.strands),1),8),r=Math.min(Math.max(t.radius,1),8),i=t.rotationSpeed>0?2*Math.PI/t.rotationSpeed:0;a=m`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(t,a)=>{let o=xe(0,17,12.5,r,10,8,a*2*Math.PI/e),s=n[a%n.length],l=-a*i/e,u=e=>i>0?m`<animate attributeName="opacity" values=${e} dur="${i}s" begin="${l}s" repeatCount="indefinite"></animate>`:c;return m`<g data-strand>
          ${u(`1;0.35;1`)}
          <path d=${o} stroke=${s} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${o} stroke=${s} stroke-width="0.9"></path>
          <path d=${o} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${u(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let o=e=>({fill:e[0],anim:m`<animate attributeName="fill" values=${e.join(`;`)} dur="${A}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return B(24,i,m`${V(24)}
      <path data-trail d=${R([[0,12],[17,12]])} fill=${r.fill} opacity=${D} shape-rendering="crispEdges">
        ${r.anim}
      </path>
      ${a}
      ${L(_e,17,12,{L:o(k),M:o(le)})}`)}function we(e,t,n){let{paint:r,defs:i}=n.length>0?I(e,t,n,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:F(se),defs:c},a=.59;return B(1,m`${i}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,m`${H(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${ce}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${r.fill}>${r.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${(1-a)/2} ${(1-a)/2}) scale(${a/24})"
        >
          <path data-glyph d=${fe} fill="#fff"></path>
        </g>
      </g>`)}function Te(e,t,n){let{paint:r,defs:i}=n.length>0?I(e,t,n,{space:`icon`,x:2,y:2,size:11}):{paint:F(w),defs:c};return B(15,i,m`${V(15)}
      ${L(me,7,7,{L:r,D:F(T)})}`)}function Ee(e,t,n){let r=n.length>0?I(e,t,n,{space:`world`}):{paint:F(w),defs:c},i=n.length>0?I(`${e}-dark`,t,n.map(e=>De(e,.6)),{space:`world`}):{paint:F(T),defs:c},a=``;for(let e=0;e<24;e++)a+=z(M,e,11);return B(24,m`${r.defs}${i.defs}`,m`${H(24)}
      <path data-rails d=${a} fill=${O}></path>
      ${[13,15,17].map(e=>L(ge,e,11,{L:r.paint,D:i.paint}))}
      ${L(he,19,11,{D:i.paint})}`)}function De(e,t){let n=i(e).toRgb();return i({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Oe(e,t,n){let{paint:r,defs:i}=n.length>0?I(e,t,n,{space:`world`}):{paint:F(O),defs:c},a=``;for(let e=0;e<15;e++)a+=z(M,e,8);a+=z(N,15,8);for(let e=9;e<24;e++)a+=z(j,15,e);return B(24,i,m`${H(24)}
      <path data-rails d=${a} fill=${r.fill}>${r.anim}</path>`)}var ke=0,U=class extends d{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return h``;let t=ye(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=Se(this.uid,e.attributes,t);break;case`nukeTrail`:n=Ce(this.uid,e.attributes,t);break;case`structures`:n=we(this.uid,e.attributes,t);break;case`warship`:n=Te(this.uid,e.attributes,t);break;case`train`:n=Ee(this.uid,e.attributes,t);break;case`railroad`:n=Oe(this.uid,e.attributes,t);break}return h`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};r([s({attribute:!1})],U.prototype,`effect`,void 0),U=r([f(`effect-scene`)],U);var W=`#9919ff`,G=class extends d{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return h`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};r([s({attribute:!1})],G.prototype,`explosion`,void 0),G=r([f(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends d{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return h`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,r=Math.sqrt(K(t+101))*42;return h`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(n)*r}%;top:${50+Math.sin(n)*r}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};r([s({attribute:!1})],q.prototype,`explosion`,void 0),q=r([f(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends d{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return h`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():c}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(e(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic;return n(e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():h`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():t(e)?e.attributes.type===`sparkles`?h`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:h`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:h`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():h`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,t=e.currency===`hard`,n=t?h`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:h`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,r=t?`text-green-400`:`text-amber-700`,i=t?`cosmetics.hard`:`cosmetics.soft`;return h`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${n}
        <span class="text-lg font-black leading-none ${r}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${a(i)}</span
        >
        ${e.product?.price&&!u()?h`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:c}
        ${e.bonusAmount>0?h`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${a(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:c}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,t=this.size===`detail`,n=t?36:24,r=t?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,i=t?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,o=`self-start text-left ${t?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,s=!e.requiresSteamLicence;return h`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${t?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${n}></plutonium-icon>
            <span class=${r}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${i}
              >${a(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${n}></plutonium-icon>
            <span class=${r}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${i}
              >${a(`cosmetics.per_day`)}</span
            >
          </div>
          ${s?h`<span
                  data-subscription-perk="verified_name"
                  class=${o}
                  ><span class="text-green-400">✓</span> ${a(`cosmetics.verified_name`)}</span
                >`:c}
          ${s&&e.canCreatePublicLobbies?h`<span
                  data-subscription-perk="public_lobbies"
                  class=${o}
                  ><span class="text-green-400">✓</span> ${a(`cosmetics.public_lobbies`)}</span
                >`:c}
        </div>
      </div>`}return h`<img
      src=${this.resolved.cosmetic.url}
      alt=${b(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){return e===`cardBackground`?h`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`:h`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${g(e,t)}
    </div>`}renderPackPreview(e){let t=e.slice(0,4),n=e.length-t.length;return h`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${t.map(e=>h`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${n>0?h`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${a(`cosmetics.pack_more_items`,{count:n})}</span
            >`:c}
    </div>`}renderDefaultPreview(){return h`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${a(`territory_patterns.pattern.default`)}
    </div>`}};r([s({attribute:!1})],$.prototype,`resolved`,void 0),r([s({type:String})],$.prototype,`size`,void 0),r([o()],$.prototype,`near`,void 0),$=r([f(`cosmetic-preview`)],$);export{x as a,ee as c,b as i,te as l,Q as n,re as o,ie as r,ne as s,Ae as t,v as u};