import{A as e,Co as t,Do as n,Il as r,Oo as i,So as a,To as o,Ui as s,bo as c,da as l,ea as u,j as d,ms as f,ua as p,us as m,vo as h,xo as g}from"./index-eC81Y9Pz.js";import"./CapIcon-xWWvBxmw.js";import"./PlutoniumIcon-BykgFAzA.js";function _(e,t=m()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function v(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?_(e,t):null;if(!e)return null;try{return _(BigInt(e),t)}catch{return null}}var y=class extends t{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=v(this.hard),t=v(this.soft);if(e===null&&t===null)return i``;let n=this.compact,r=n?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,a=n?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,o=n?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return i`
      <div class="${r}">
        ${e===null?``:i`<div
                class="flex items-center gap-1.5"
                title=${f(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${n?12:16}></plutonium-icon>
                <span class="${a}">${e}</span>
              </div>`}
        ${t===null?``:i`<div
                class="flex items-center gap-1.5"
                title=${f(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${n?14:20}
                  style=${n?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${o}">${t}</span>
              </div>`}
      </div>
    `}};h([g({attribute:!1})],y.prototype,`hard`,void 0),h([g({attribute:!1})],y.prototype,`soft`,void 0),h([g({type:Boolean})],y.prototype,`compact`,void 0),y=h([a(`currency-display`)],y);function b(e){let t=e.cosmetic;return t===null?e.type===`crown`||e.type===`flag`?f(`common.none`):f(`territory_patterns.pattern.default`):e.type===`flag`&&e.key===`country:xx`?f(`common.none`):e.type===`pattern`||e.type===`skin`?s(`territory_patterns.pattern`,t.name):e.type===`pack`||e.type===`cosmeticPack`?(t.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):e.type===`subscription`?s(`subscriptions`,t.name):e.type===`effect`?s(`effects`,t.name):e.type===`crown`?s(`crowns`,t.name):l(e.type)?p(e.type,t):s(`flags`,t.name)}function ee(e){let t=b(e),n=e.colorPalette;return n===null||e.cosmetic===null?t:f(`inventory.selected_cosmetic_variant`,{name:t,variant:s(`territory_patterns.color_palette`,n.name)})}function te(e){switch(e.type){case`pattern`:case`skin`:return f(`cosmetics.type_skin`);case`flag`:return f(`cosmetics.type_flag`);case`crown`:return f(`cosmetics.type_crown`);case`effect`:return f(`cosmetics.type_effect`,{type:f(`effects.type.${e.effectType}`)});default:return``}}function x(e){return e.cosmetic?.rarity??`common`}function ne(e){switch(x(e)){case`uncommon`:return f(`cosmetics.uncommon`);case`rare`:return f(`cosmetics.rare`);case`epic`:return f(`cosmetics.epic`);case`legendary`:return f(`cosmetics.legendary`);case`oneofone`:return f(`cosmetics.oneofone`);default:return f(`cosmetics.common`)}}var S={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function re(e){return S[x(e)]??S.common}function ie(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var C=d(`#4ade80`),w=C.toHex(),T=C.darken(.125).toHex(),ae=`#4785b5`,E=`#bedc8a`,oe=.588,D=.588,O=`#ffffff`,se=P(w,.65),ce=P(w,.1),k=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],le=k.map((e,t)=>ve(e,k[(t+2)%4])),A=1.2,ue=.8,de=6,fe=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,pe=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],me=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],he=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],ge=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],_e=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],j=1,M=2,N=5;function P(e,t){let n=d(e).toHsv();return d({h:n.h,s:n.s,v:n.v*t}).toHex()}function ve(e,t,n=.5){let r=d(e).toRgb(),i=d(t).toRgb();return d({r:r.r+(i.r-r.r)*n,g:r.g+(i.g-r.g)*n,b:r.b+(i.b-r.b)*n}).toHex()}function ye(e){return e.filter(e=>d(e).isValid()).map(e=>d(e).toHex())}var F=e=>({fill:e,anim:o});function I(e,t,r,i){let a=r.length;if(a===1||t.type===`spiral`)return{paint:F(r[0]),defs:o};if(t.type===`transition`){let e=t.frequency>0?n`<animate
            attributeName="fill"
            values=${[...r,r[0]].join(`;`)}
            dur="${a/t.frequency}s"
            repeatCount="indefinite"
          ></animate>`:o;return{paint:{fill:r[0],anim:e},defs:o}}let s=Math.max(t.colorSize,.001)*a,[c,l,u,d]=i.space===`world`?[0,0,s/2,s/2]:[i.x,i.y,i.size,i.size],f=t.movementSpeed,p=f===0?o:n`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(f)*u} ${Math.sign(f)*d}"
          dur="${Math.min(Math.max(s/Math.abs(f),ue),de)}s"
          repeatCount="indefinite"
        ></animateTransform>`,m=n`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${c}
    y1=${l}
    x2=${c+u}
    y2=${l+d}
  >
    ${r.map((e,t)=>n`<stop offset=${t/a} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${r[0]}></stop>
    ${p}
  </linearGradient>`;return{paint:F(`url(#${e})`),defs:m}}function be(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function L(e,t,r,i){let a=t-Math.floor(e[0].length/2),o=r-Math.floor(e.length/2);return n`<g shape-rendering="crispEdges">
    ${Object.keys(i).map(t=>{let r=i[t];return n`<path d=${be(e,t,a,o)} fill=${r.fill}>
        ${r.anim}
      </path>`})}
  </g>`}function R(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,!(r===a&&i===o);){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function z(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===j?s||=o===0||o===2:e===M?s||=a===0||a===2:e===N&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function xe(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function B(e,t,n){return i`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var V=e=>n`<rect width=${e} height=${e} fill=${ae}></rect>`,H=e=>n`<rect width=${e} height=${e} fill=${E}></rect>
    <rect width=${e} height=${e} fill=${w} fill-opacity=${oe}></rect>`;function Se(e,t,r){let i=[[1,21],[7,16],[12,13],[18,8]],{paint:a,defs:s}=r.length>0?I(e,t,r,{space:`world`}):{paint:F(w),defs:o};return B(24,s,n`${V(24)}
      <path data-trail d=${R(i)} fill=${a.fill} opacity=${D} shape-rendering="crispEdges">
        ${a.anim}
      </path>
      ${L(pe,18,8,{L:F(w),D:F(T)})}`)}function Ce(e,t,r){let{paint:i,defs:a}=r.length>0?I(e,t,r,{space:`world`}):{paint:F(w),defs:o},s=o;if(t.type===`spiral`&&r.length>0){let e=Math.min(Math.max(Math.round(t.strands),1),8),i=Math.min(Math.max(t.radius,1),8),a=t.rotationSpeed>0?2*Math.PI/t.rotationSpeed:0;s=n`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(t,s)=>{let c=xe(0,17,12.5,i,10,8,s*2*Math.PI/e),l=r[s%r.length],u=-s*a/e,d=e=>a>0?n`<animate attributeName="opacity" values=${e} dur="${a}s" begin="${u}s" repeatCount="indefinite"></animate>`:o;return n`<g data-strand>
          ${d(`1;0.35;1`)}
          <path d=${c} stroke=${l} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${c} stroke=${l} stroke-width="0.9"></path>
          <path d=${c} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${d(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let c=e=>({fill:e[0],anim:n`<animate attributeName="fill" values=${e.join(`;`)} dur="${A}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return B(24,a,n`${V(24)}
      <path data-trail d=${R([[0,12],[17,12]])} fill=${i.fill} opacity=${D} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${s}
      ${L(_e,17,12,{L:c(k),M:c(le)})}`)}function we(e,t,r){let{paint:i,defs:a}=r.length>0?I(e,t,r,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:F(se),defs:o},s=.59;return B(1,n`${a}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,n`${H(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${ce}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${i.fill}>${i.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${(1-s)/2} ${(1-s)/2}) scale(${s/24})"
        >
          <path data-glyph d=${fe} fill="#fff"></path>
        </g>
      </g>`)}function Te(e,t,r){let{paint:i,defs:a}=r.length>0?I(e,t,r,{space:`icon`,x:2,y:2,size:11}):{paint:F(w),defs:o};return B(15,a,n`${V(15)}
      ${L(me,7,7,{L:i,D:F(T)})}`)}function Ee(e,t,r){let i=r.length>0?I(e,t,r,{space:`world`}):{paint:F(w),defs:o},a=r.length>0?I(`${e}-dark`,t,r.map(e=>De(e,.6)),{space:`world`}):{paint:F(T),defs:o},s=``;for(let e=0;e<24;e++)s+=z(M,e,11);return B(24,n`${i.defs}${a.defs}`,n`${H(24)}
      <path data-rails d=${s} fill=${O}></path>
      ${[13,15,17].map(e=>L(ge,e,11,{L:i.paint,D:a.paint}))}
      ${L(he,19,11,{D:a.paint})}`)}function De(e,t){let n=d(e).toRgb();return d({r:n.r*t,g:n.g*t,b:n.b*t}).toHex()}function Oe(e,t,r){let{paint:i,defs:a}=r.length>0?I(e,t,r,{space:`world`}):{paint:F(O),defs:o},s=``;for(let e=0;e<15;e++)s+=z(M,e,8);s+=z(N,15,8);for(let e=9;e<24;e++)s+=z(j,15,e);return B(24,a,n`${H(24)}
      <path data-rails d=${s} fill=${i.fill}>${i.anim}</path>`)}var ke=0,U=class extends t{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++ke}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return i``;let t=ye(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=Se(this.uid,e.attributes,t);break;case`nukeTrail`:n=Ce(this.uid,e.attributes,t);break;case`structures`:n=we(this.uid,e.attributes,t);break;case`warship`:n=Te(this.uid,e.attributes,t);break;case`train`:n=Ee(this.uid,e.attributes,t);break;case`railroad`:n=Oe(this.uid,e.attributes,t);break}return i`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};h([g({attribute:!1})],U.prototype,`effect`,void 0),U=h([a(`effect-scene`)],U);var W=`#9919ff`,G=class extends t{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return i`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};h([g({attribute:!1})],G.prototype,`explosion`,void 0),G=h([a(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends t{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return i`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,r=Math.sqrt(K(t+101))*42;return i`<div
          data-dot
          class="absolute rounded-full"
          style="left:${50+Math.cos(n)*r}%;top:${50+Math.sin(n)*r}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};h([g({attribute:!1})],q.prototype,`explosion`,void 0),q=h([a(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ae(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends t{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return i`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():o}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(l(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let t=this.resolved.cosmetic;return e(t===null?null:{name:t.name,patternData:t.pattern,colorPalette:this.resolved.colorPalette??void 0},150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():i`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():r(e)?e.attributes.type===`sparkles`?i`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:i`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:i`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():i`<img
        src=${e.url}
        alt=${b(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,t=e.currency===`hard`,n=t?i`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:i`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,r=t?`text-green-400`:`text-amber-700`,a=t?`cosmetics.hard`:`cosmetics.soft`;return i`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${n}
        <span class="text-lg font-black leading-none ${r}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${f(a)}</span
        >
        ${e.product?.price&&!u()?i`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:o}
        ${e.bonusAmount>0?i`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${f(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:o}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,t=this.size===`detail`,n=t?36:24,r=t?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,a=t?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,s=`self-start text-left ${t?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,c=!e.requiresSteamLicence;return i`<div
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
            <span class=${a}
              >${f(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${n}></plutonium-icon>
            <span class=${r}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${a}
              >${f(`cosmetics.per_day`)}</span
            >
          </div>
          ${c?i`<span
                  data-subscription-perk="verified_name"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${f(`cosmetics.verified_name`)}</span
                >`:o}
          ${c&&e.canCreatePublicLobbies?i`<span
                  data-subscription-perk="public_lobbies"
                  class=${s}
                  ><span class="text-green-400">✓</span> ${f(`cosmetics.public_lobbies`)}</span
                >`:o}
        </div>
      </div>`}return i`<img
      src=${this.resolved.cosmetic.url}
      alt=${b(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){return e===`cardBackground`?i`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`:i`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`}`}
    >
      ${p(e,t)}
    </div>`}renderPackPreview(e){let t=e.slice(0,4),n=e.length-t.length;return i`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${t.map(e=>i`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${n>0?i`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${f(`cosmetics.pack_more_items`,{count:n})}</span
            >`:o}
    </div>`}renderDefaultPreview(){return i`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${f(`territory_patterns.pattern.default`)}
    </div>`}};h([g({attribute:!1})],$.prototype,`resolved`,void 0),h([g({type:String})],$.prototype,`size`,void 0),h([c()],$.prototype,`near`,void 0),$=h([a(`cosmetic-preview`)],$);export{x as a,ee as c,b as i,te as l,Q as n,re as o,ie as r,ne as s,Ae as t,v as u};