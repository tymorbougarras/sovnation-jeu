import{B as e,Fo as t,Ho as n,Io as r,Lo as i,Po as a,Ts as o,Vo as s,Xl as c,Zi as l,ca as u,ks as d,va as f,wo as p,ya as m,z as ee,zo as h}from"./index-CGh6BlUe.js";import"./CapIcon-aZ6x37aH.js";import"./PlutoniumIcon-BCaIXOFP.js";function g(e,t=o()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function _(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?g(e,t):null;if(!e)return null;try{return g(BigInt(e),t)}catch{return null}}var v=class extends i{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=_(this.hard),t=_(this.soft);if(e===null&&t===null)return n``;let r=this.compact,i=r?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,a=r?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,o=r?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return n`
      <div class="${i}">
        ${e===null?``:n`<div
                class="flex items-center gap-1.5"
                title=${d(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${r?12:16}></plutonium-icon>
                <span class="${a}">${e}</span>
              </div>`}
        ${t===null?``:n`<div
                class="flex items-center gap-1.5"
                title=${d(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${r?14:20}
                  style=${r?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${o}">${t}</span>
              </div>`}
      </div>
    `}};p([t({attribute:!1})],v.prototype,`hard`,void 0),p([t({attribute:!1})],v.prototype,`soft`,void 0),p([t({type:Boolean})],v.prototype,`compact`,void 0),v=p([r(`currency-display`)],v);function y(e){let t=e.cosmetic;return t===null?e.type===`crown`||e.type===`flag`?d(`common.none`):d(`territory_patterns.pattern.default`):e.type===`flag`&&e.key===`country:xx`?d(`common.none`):e.type===`pattern`||e.type===`skin`?l(`territory_patterns.pattern`,t.name):e.type===`pack`||e.type===`cosmeticPack`?(t.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):e.type===`subscription`?l(`subscriptions`,t.name):e.type===`effect`?l(`effects`,t.name):e.type===`crown`?l(`crowns`,t.name):m(e.type)?f(e.type,t):l(`flags`,t.name)}function te(e){let t=y(e),n=e.colorPalette;return n===null||e.cosmetic===null?t:d(`inventory.selected_cosmetic_variant`,{name:t,variant:l(`territory_patterns.color_palette`,n.name)})}function ne(e){switch(e.type){case`pattern`:case`skin`:return d(`cosmetics.type_skin`);case`flag`:return d(`cosmetics.type_flag`);case`crown`:return d(`cosmetics.type_crown`);case`effect`:return d(`cosmetics.type_effect`,{type:d(`effects.type.${e.effectType}`)});default:return``}}function b(e){return e.cosmetic?.rarity??`common`}function re(e){switch(b(e)){case`uncommon`:return d(`cosmetics.uncommon`);case`rare`:return d(`cosmetics.rare`);case`epic`:return d(`cosmetics.epic`);case`legendary`:return d(`cosmetics.legendary`);case`oneofone`:return d(`cosmetics.oneofone`);default:return d(`cosmetics.common`)}}var x={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function ie(e){return x[b(e)]??x.common}function ae(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var S=e(`#4ade80`),C=S.toHex(),w=S.darken(.125).toHex(),oe=`#4785b5`,se=`#bedc8a`,ce=.588,T=.588,E=`#ffffff`,le=j(C,.65),ue=j(C,.1),D=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],de=D.map((e,t)=>M(e,D[(t+2)%4])),fe=1.2,pe=.8,me=6,he=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,ge=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],_e=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],ve=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ye=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],be=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],O=1,k=2,A=5;function j(t,n){let r=e(t).toHsv();return e({h:r.h,s:r.s,v:r.v*n}).toHex()}function M(t,n,r=.5){let i=e(t).toRgb(),a=e(n).toRgb();return e({r:i.r+(a.r-i.r)*r,g:i.g+(a.g-i.g)*r,b:i.b+(a.b-i.b)*r}).toHex()}function N(t){return t.filter(t=>e(t).isValid()).map(t=>e(t).toHex())}var P=e=>({fill:e,anim:h});function F(e,t,n,r){let i=n.length;if(i===1||t.type===`spiral`)return{paint:P(n[0]),defs:h};if(t.type===`transition`){let e=t.frequency>0?s`<animate
            attributeName="fill"
            values=${[...n,n[0]].join(`;`)}
            dur="${i/t.frequency}s"
            repeatCount="indefinite"
          ></animate>`:h;return{paint:{fill:n[0],anim:e},defs:h}}let a=Math.max(t.colorSize,.001)*i,[o,c,l,u]=r.space===`world`?[0,0,a/2,a/2]:[r.x,r.y,r.size,r.size],d=t.movementSpeed,f=d===0?h:s`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(d)*l} ${Math.sign(d)*u}"
          dur="${Math.min(Math.max(a/Math.abs(d),pe),me)}s"
          repeatCount="indefinite"
        ></animateTransform>`,p=s`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${o}
    y1=${c}
    x2=${o+l}
    y2=${c+u}
  >
    ${n.map((e,t)=>s`<stop offset=${t/i} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${n[0]}></stop>
    ${f}
  </linearGradient>`;return{paint:P(`url(#${e})`),defs:p}}function xe(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function I(e,t,n,r){let i=t-Math.floor(e[0].length/2),a=n-Math.floor(e.length/2);return s`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return s`<path d=${xe(e,t,i,a)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function L(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function R(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===O?s||=o===0||o===2:e===k?s||=a===0||a===2:e===A&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function Se(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function z(e,t,r){return n`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${r}
  </svg>`}var B=e=>s`<rect width=${e} height=${e} fill=${oe}></rect>`,V=e=>s`<rect width=${e} height=${e} fill=${se}></rect>
    <rect width=${e} height=${e} fill=${C} fill-opacity=${ce}></rect>`;function Ce(e,t,n){let r=[[1,21],[7,16],[12,13],[18,8]],{paint:i,defs:a}=n.length>0?F(e,t,n,{space:`world`}):{paint:P(C),defs:h};return z(24,a,s`${B(24)}
      <path data-trail d=${L(r)} fill=${i.fill} opacity=${T} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${I(ge,18,8,{L:P(C),D:P(w)})}`)}function we(e,t,n){let{paint:r,defs:i}=n.length>0?F(e,t,n,{space:`world`}):{paint:P(C),defs:h},a=h;if(t.type===`spiral`&&n.length>0){let e=Math.min(Math.max(Math.round(t.strands),1),8),r=Math.min(Math.max(t.radius,1),8),i=t.rotationSpeed>0?2*Math.PI/t.rotationSpeed:0;a=s`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(t,a)=>{let o=Se(0,17,12.5,r,10,8,a*2*Math.PI/e),c=n[a%n.length],l=-a*i/e,u=e=>i>0?s`<animate attributeName="opacity" values=${e} dur="${i}s" begin="${l}s" repeatCount="indefinite"></animate>`:h;return s`<g data-strand>
          ${u(`1;0.35;1`)}
          <path d=${o} stroke=${c} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${o} stroke=${c} stroke-width="0.9"></path>
          <path d=${o} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${u(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let o=e=>({fill:e[0],anim:s`<animate attributeName="fill" values=${e.join(`;`)} dur="${fe}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return z(24,i,s`${B(24)}
      <path data-trail d=${L([[0,12],[17,12]])} fill=${r.fill} opacity=${T} shape-rendering="crispEdges">
        ${r.anim}
      </path>
      ${a}
      ${I(be,17,12,{L:o(D),M:o(de)})}`)}function H(e,t,n){let{paint:r,defs:i}=n.length>0?F(e,t,n,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:P(le),defs:h},a=.59;return z(1,s`${i}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,s`${V(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${ue}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${r.fill}>${r.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${(1-a)/2} ${(1-a)/2}) scale(${a/24})"
        >
          <path data-glyph d=${he} fill="#fff"></path>
        </g>
      </g>`)}function Te(e,t,n){let{paint:r,defs:i}=n.length>0?F(e,t,n,{space:`icon`,x:2,y:2,size:11}):{paint:P(C),defs:h};return z(15,i,s`${B(15)}
      ${I(_e,7,7,{L:r,D:P(w)})}`)}function Ee(e,t,n){let r=n.length>0?F(e,t,n,{space:`world`}):{paint:P(C),defs:h},i=n.length>0?F(`${e}-dark`,t,n.map(e=>De(e,.6)),{space:`world`}):{paint:P(w),defs:h},a=``;for(let e=0;e<24;e++)a+=R(k,e,11);return z(24,s`${r.defs}${i.defs}`,s`${V(24)}
      <path data-rails d=${a} fill=${E}></path>
      ${[13,15,17].map(e=>I(ye,e,11,{L:r.paint,D:i.paint}))}
      ${I(ve,19,11,{D:i.paint})}`)}function De(t,n){let r=e(t).toRgb();return e({r:r.r*n,g:r.g*n,b:r.b*n}).toHex()}function Oe(e,t,n){let{paint:r,defs:i}=n.length>0?F(e,t,n,{space:`world`}):{paint:P(E),defs:h},a=``;for(let e=0;e<15;e++)a+=R(k,e,8);a+=R(A,15,8);for(let e=9;e<24;e++)a+=R(O,15,e);return z(24,i,s`${V(24)}
      <path data-rails d=${a} fill=${r.fill}>${r.anim}</path>`)}var ke=0,U=class extends i{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return n``;let t=N(e.attributes.colors),r;switch(e.effectType){case`transportShipTrail`:r=Ce(this.uid,e.attributes,t);break;case`nukeTrail`:r=we(this.uid,e.attributes,t);break;case`structures`:r=H(this.uid,e.attributes,t);break;case`warship`:r=Te(this.uid,e.attributes,t);break;case`train`:r=Ee(this.uid,e.attributes,t);break;case`railroad`:r=Oe(this.uid,e.attributes,t);break}return n`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${r}
    </div>`}};p([t({attribute:!1})],U.prototype,`effect`,void 0),U=p([r(`effect-scene`)],U);var W=`#9919ff`,G=class extends i{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return n`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};p([t({attribute:!1})],G.prototype,`explosion`,void 0),G=p([r(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends i{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return n`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let r=K(t)*2*Math.PI,i=Math.sqrt(K(t+101))*42;return n`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(r)*i}%;top:${50+Math.sin(r)*i}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};p([t({attribute:!1})],q.prototype,`explosion`,void 0),q=p([r(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends i{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return n`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():h}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(m(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic;return ee(e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():n`<img
        src=${e.url}
        alt=${y(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():c(e)?e.attributes.type===`sparkles`?n`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:n`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:n`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():n`<img
        src=${e.url}
        alt=${y(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,t=e.currency===`hard`,r=t?n`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:n`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,i=t?`text-green-400`:`text-amber-700`,a=t?`cosmetics.hard`:`cosmetics.soft`;return n`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${r}
        <span class="text-lg font-black leading-none ${i}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${d(a)}</span
        >
        ${e.product?.price&&!u()?n`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:h}
        ${e.bonusAmount>0?n`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${d(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:h}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,t=this.size===`detail`,r=t?36:24,i=t?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,a=t?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,o=`self-start text-left ${t?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,s=!e.requiresSteamLicence;return n`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${t?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${a}
              >${d(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${a}
              >${d(`cosmetics.per_day`)}</span
            >
          </div>
          ${s?n`<span
                  data-subscription-perk="verified_name"
                  class=${o}
                  ><span class="text-green-400">✓</span> ${d(`cosmetics.verified_name`)}</span
                >`:h}
          ${s&&e.canCreatePublicLobbies?n`<span
                  data-subscription-perk="public_lobbies"
                  class=${o}
                  ><span class="text-green-400">✓</span> ${d(`cosmetics.public_lobbies`)}</span
                >`:h}
        </div>
      </div>`}return n`<img
      src=${this.resolved.cosmetic.url}
      alt=${y(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){return e===`cardBackground`?n`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`:n`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${f(e,t)}
    </div>`}renderPackPreview(e){let t=e.slice(0,4),r=e.length-t.length;return n`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${t.map(e=>n`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${r>0?n`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${d(`cosmetics.pack_more_items`,{count:r})}</span
            >`:h}
    </div>`}renderDefaultPreview(){return n`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${d(`territory_patterns.pattern.default`)}
    </div>`}};p([t({attribute:!1})],$.prototype,`resolved`,void 0),p([t({type:String})],$.prototype,`size`,void 0),p([a()],$.prototype,`near`,void 0),$=p([r(`cosmetic-preview`)],$);export{b as a,te as c,y as i,ne as l,Q as n,ie as o,ae as r,re as s,Ae as t,_ as u};