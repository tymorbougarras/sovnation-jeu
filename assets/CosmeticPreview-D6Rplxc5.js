import{B as e,Bo as t,Fo as n,Ho as r,Io as i,Lo as a,Ms as o,Os as s,Qi as c,Ro as l,To as u,Uo as d,V as f,ba as p,eu as m,la as ee,ya as h}from"./index-BXkuUgMe.js";import"./CapIcon-BwvfkscQ.js";import"./PlutoniumIcon-1Cv-eeQ9.js";function g(e,t=s()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function _(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?g(e,t):null;if(!e)return null;try{return g(BigInt(e),t)}catch{return null}}var v=class extends l{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=_(this.hard),t=_(this.soft);if(e===null&&t===null)return d``;let n=this.compact,r=n?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,i=n?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,a=n?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return d`
      <div class="${r}">
        ${e===null?``:d`<div
                class="flex items-center gap-1.5"
                title=${o(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${n?12:16}></plutonium-icon>
                <span class="${i}">${e}</span>
              </div>`}
        ${t===null?``:d`<div
                class="flex items-center gap-1.5"
                title=${o(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${n?14:20}
                  style=${n?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${a}">${t}</span>
              </div>`}
      </div>
    `}};u([i({attribute:!1})],v.prototype,`hard`,void 0),u([i({attribute:!1})],v.prototype,`soft`,void 0),u([i({type:Boolean})],v.prototype,`compact`,void 0),v=u([a(`currency-display`)],v);function y(e){let t=e.cosmetic;return t===null?e.type===`crown`||e.type===`flag`?o(`common.none`):o(`territory_patterns.pattern.default`):e.type===`flag`&&e.key===`country:xx`?o(`common.none`):e.type===`pattern`||e.type===`skin`?c(`territory_patterns.pattern`,t.name):e.type===`pack`||e.type===`cosmeticPack`?(t.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):e.type===`subscription`?c(`subscriptions`,t.name):e.type===`effect`?c(`effects`,t.name):e.type===`crown`?c(`crowns`,t.name):p(e.type)?h(e.type,t):c(`flags`,t.name)}function te(e){let t=y(e),n=e.colorPalette;return n===null||e.cosmetic===null?t:o(`inventory.selected_cosmetic_variant`,{name:t,variant:c(`territory_patterns.color_palette`,n.name)})}function ne(e){switch(e.type){case`pattern`:case`skin`:return o(`cosmetics.type_skin`);case`flag`:return o(`cosmetics.type_flag`);case`crown`:return o(`cosmetics.type_crown`);case`effect`:return o(`cosmetics.type_effect`,{type:o(`effects.type.${e.effectType}`)});default:return``}}function b(e){return e.cosmetic?.rarity??`common`}function re(e){switch(b(e)){case`uncommon`:return o(`cosmetics.uncommon`);case`rare`:return o(`cosmetics.rare`);case`epic`:return o(`cosmetics.epic`);case`legendary`:return o(`cosmetics.legendary`);case`oneofone`:return o(`cosmetics.oneofone`);default:return o(`cosmetics.common`)}}var x={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function ie(e){return x[b(e)]??x.common}function ae(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var S=f(`#4ade80`),C=S.toHex(),w=S.darken(.125).toHex(),oe=`#4785b5`,se=`#bedc8a`,ce=.588,T=.588,E=`#ffffff`,le=j(C,.65),ue=j(C,.1),D=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],de=D.map((e,t)=>M(e,D[(t+2)%4])),fe=1.2,pe=.8,me=6,he=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,ge=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],_e=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],ve=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ye=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],be=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],O=1,k=2,A=5;function j(e,t){let n=f(e).toHsv();return f({h:n.h,s:n.s,v:n.v*t}).toHex()}function M(e,t,n=.5){let r=f(e).toRgb(),i=f(t).toRgb();return f({r:r.r+(i.r-r.r)*n,g:r.g+(i.g-r.g)*n,b:r.b+(i.b-r.b)*n}).toHex()}function N(e){return e.filter(e=>f(e).isValid()).map(e=>f(e).toHex())}var P=e=>({fill:e,anim:t});function F(e,n,i,a){let o=i.length;if(o===1||n.type===`spiral`)return{paint:P(i[0]),defs:t};if(n.type===`transition`){let e=n.frequency>0?r`<animate
            attributeName="fill"
            values=${[...i,i[0]].join(`;`)}
            dur="${o/n.frequency}s"
            repeatCount="indefinite"
          ></animate>`:t;return{paint:{fill:i[0],anim:e},defs:t}}let s=Math.max(n.colorSize,.001)*o,[c,l,u,d]=a.space===`world`?[0,0,s/2,s/2]:[a.x,a.y,a.size,a.size],f=n.movementSpeed,p=f===0?t:r`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(f)*u} ${Math.sign(f)*d}"
          dur="${Math.min(Math.max(s/Math.abs(f),pe),me)}s"
          repeatCount="indefinite"
        ></animateTransform>`,m=r`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${c}
    y1=${l}
    x2=${c+u}
    y2=${l+d}
  >
    ${i.map((e,t)=>r`<stop offset=${t/o} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${i[0]}></stop>
    ${p}
  </linearGradient>`;return{paint:P(`url(#${e})`),defs:m}}function xe(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function I(e,t,n,i){let a=t-Math.floor(e[0].length/2),o=n-Math.floor(e.length/2);return r`<g shape-rendering="crispEdges">
    ${Object.keys(i).map(t=>{let n=i[t];return r`<path d=${xe(e,t,a,o)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function L(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function R(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===O?s||=o===0||o===2:e===k?s||=a===0||a===2:e===A&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function z(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function B(e,t,n){return d`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var V=e=>r`<rect width=${e} height=${e} fill=${oe}></rect>`,H=e=>r`<rect width=${e} height=${e} fill=${se}></rect>
    <rect width=${e} height=${e} fill=${C} fill-opacity=${ce}></rect>`;function Se(e,n,i){let a=[[1,21],[7,16],[12,13],[18,8]],{paint:o,defs:s}=i.length>0?F(e,n,i,{space:`world`}):{paint:P(C),defs:t};return B(24,s,r`${V(24)}
      <path data-trail d=${L(a)} fill=${o.fill} opacity=${T} shape-rendering="crispEdges">
        ${o.anim}
      </path>
      ${I(ge,18,8,{L:P(C),D:P(w)})}`)}function Ce(e,n,i){let{paint:a,defs:o}=i.length>0?F(e,n,i,{space:`world`}):{paint:P(C),defs:t},s=t;if(n.type===`spiral`&&i.length>0){let e=Math.min(Math.max(Math.round(n.strands),1),8),a=Math.min(Math.max(n.radius,1),8),o=n.rotationSpeed>0?2*Math.PI/n.rotationSpeed:0;s=r`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(n,s)=>{let c=z(0,17,12.5,a,10,8,s*2*Math.PI/e),l=i[s%i.length],u=-s*o/e,d=e=>o>0?r`<animate attributeName="opacity" values=${e} dur="${o}s" begin="${u}s" repeatCount="indefinite"></animate>`:t;return r`<g data-strand>
          ${d(`1;0.35;1`)}
          <path d=${c} stroke=${l} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${c} stroke=${l} stroke-width="0.9"></path>
          <path d=${c} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${d(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let c=e=>({fill:e[0],anim:r`<animate attributeName="fill" values=${e.join(`;`)} dur="${fe}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return B(24,o,r`${V(24)}
      <path data-trail d=${L([[0,12],[17,12]])} fill=${a.fill} opacity=${T} shape-rendering="crispEdges">
        ${a.anim}
      </path>
      ${s}
      ${I(be,17,12,{L:c(D),M:c(de)})}`)}function we(e,n,i){let{paint:a,defs:o}=i.length>0?F(e,n,i,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:P(le),defs:t},s=.59;return B(1,r`${o}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,r`${H(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${ue}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${a.fill}>${a.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${(1-s)/2} ${(1-s)/2}) scale(${s/24})"
        >
          <path data-glyph d=${he} fill="#fff"></path>
        </g>
      </g>`)}function Te(e,n,i){let{paint:a,defs:o}=i.length>0?F(e,n,i,{space:`icon`,x:2,y:2,size:11}):{paint:P(C),defs:t};return B(15,o,r`${V(15)}
      ${I(_e,7,7,{L:a,D:P(w)})}`)}function Ee(e,n,i){let a=i.length>0?F(e,n,i,{space:`world`}):{paint:P(C),defs:t},o=i.length>0?F(`${e}-dark`,n,i.map(e=>De(e,.6)),{space:`world`}):{paint:P(w),defs:t},s=``;for(let e=0;e<24;e++)s+=R(k,e,11);return B(24,r`${a.defs}${o.defs}`,r`${H(24)}
      <path data-rails d=${s} fill=${E}></path>
      ${[13,15,17].map(e=>I(ye,e,11,{L:a.paint,D:o.paint}))}
      ${I(ve,19,11,{D:o.paint})}`)}function De(e,t){let n=f(e).toRgb();return f({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Oe(e,n,i){let{paint:a,defs:o}=i.length>0?F(e,n,i,{space:`world`}):{paint:P(E),defs:t},s=``;for(let e=0;e<15;e++)s+=R(k,e,8);s+=R(A,15,8);for(let e=9;e<24;e++)s+=R(O,15,e);return B(24,o,r`${H(24)}
      <path data-rails d=${s} fill=${a.fill}>${a.anim}</path>`)}var ke=0,U=class extends l{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return d``;let t=N(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=Se(this.uid,e.attributes,t);break;case`nukeTrail`:n=Ce(this.uid,e.attributes,t);break;case`structures`:n=we(this.uid,e.attributes,t);break;case`warship`:n=Te(this.uid,e.attributes,t);break;case`train`:n=Ee(this.uid,e.attributes,t);break;case`railroad`:n=Oe(this.uid,e.attributes,t);break}return d`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};u([i({attribute:!1})],U.prototype,`effect`,void 0),U=u([a(`effect-scene`)],U);var W=`#9919ff`,G=class extends l{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return d`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};u([i({attribute:!1})],G.prototype,`explosion`,void 0),G=u([a(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends l{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return d`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,r=Math.sqrt(K(t+101))*42;return d`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(n)*r}%;top:${50+Math.sin(n)*r}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};u([i({attribute:!1})],q.prototype,`explosion`,void 0),q=u([a(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends l{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return d`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():t}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(p(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let t=this.resolved.cosmetic;return e(t===null?null:{name:t.name,patternData:t.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():d`<img
        src=${e.url}
        alt=${y(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():m(e)?e.attributes.type===`sparkles`?d`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:d`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:d`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():d`<img
        src=${e.url}
        alt=${y(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,n=e.currency===`hard`,r=n?d`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:d`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,i=n?`text-green-400`:`text-amber-700`,a=n?`cosmetics.hard`:`cosmetics.soft`;return d`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${r}
        <span class="text-lg font-black leading-none ${i}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${o(a)}</span
        >
        ${e.product?.price&&!ee()?d`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:t}
        ${e.bonusAmount>0?d`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${o(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:t}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,n=this.size===`detail`,r=n?36:24,i=n?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,a=n?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,s=`self-start text-left ${n?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,c=!e.requiresSteamLicence;return d`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${n?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${a}
              >${o(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${r}></plutonium-icon>
            <span class=${i}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${a}
              >${o(`cosmetics.per_day`)}</span
            >
          </div>
          ${c?d`<span
                  data-subscription-perk="verified_name"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${o(`cosmetics.verified_name`)}</span
                >`:t}
          ${c&&e.canCreatePublicLobbies?d`<span
                  data-subscription-perk="public_lobbies"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${o(`cosmetics.public_lobbies`)}</span
                >`:t}
        </div>
      </div>`}return d`<img
      src=${this.resolved.cosmetic.url}
      alt=${y(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){return e===`cardBackground`?d`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`:d`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${h(e,t)}
    </div>`}renderPackPreview(e){let n=e.slice(0,4),r=e.length-n.length;return d`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${n.map(e=>d`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${r>0?d`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${o(`cosmetics.pack_more_items`,{count:r})}</span
            >`:t}
    </div>`}renderDefaultPreview(){return d`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${o(`territory_patterns.pattern.default`)}
    </div>`}};u([i({attribute:!1})],$.prototype,`resolved`,void 0),u([i({type:String})],$.prototype,`size`,void 0),u([n()],$.prototype,`near`,void 0),$=u([a(`cosmetic-preview`)],$);export{b as a,te as c,y as i,ne as l,Q as n,ie as o,ae as r,re as s,Ae as t,_ as u};