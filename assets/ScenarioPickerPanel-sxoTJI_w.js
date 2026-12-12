import{Au as e,Co as t,Cu as n,Eo as r,Fu as i,Ic as a,Kc as o,Lu as s,Ql as ee,Ru as te,Sr as ne,To as c,Xo as re,_o as l,_u as ie,bo as u,fs as d,fu as f,go as p,hu as m,ii as ae,ju as h,oi as g,pa as _,pu as oe,vo as v,xo as y,yo as b,zu as x}from"./index-CKS0LGCP.js";import"./Difficulties-D1WeSvfc.js";import{t as se}from"./repeat-DS_6AnAV.js";import{n as ce,r as le,t as ue}from"./SovFeatures-DG0-8B71.js";import{a as de,n as fe,o as pe}from"./ScenarioPicker-5X1pLE-0.js";import{f as S,p as me}from"./GameConfigHelpers-DyYfhuIm.js";var he={[f.Easy]:50,[f.Medium]:75,[f.Hard]:100,[f.Impossible]:125},ge=new Set([f.Medium,f.Hard]),C=class extends y{constructor(...e){super(...e),this.difficultyKey=``,this.disabled=!1}createRenderRoot(){return this}render(){if(this.disabled)return t;let e=this.difficultyKey,n=he[e];if(n===void 0)return t;let i=this.difficultyKey.toLowerCase(),a=n===100?d(`difficulty.info_troops_same`):d(`difficulty.info_troops`,{percent:n});return r`<div
      data-difficulty-info
      class="group/difficulty-info pointer-events-none absolute inset-x-2 top-2 z-10 flex justify-end hover:z-20 focus-within:z-20"
      @click=${e=>e.stopPropagation()}
    >
      <button
        type="button"
        aria-label=${d(`difficulty.info_label`)}
        class="pointer-events-auto flex h-6 w-6 cursor-help items-center justify-center rounded-full bg-black/55 text-xs font-black text-white/80 ring-1 ring-white/20 opacity-0 transition-opacity duration-200 hover:bg-black/80 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 group-hover/difficulty-card:opacity-100 pointer-coarse:opacity-100"
      >
        ?
      </button>
      <div
        role="tooltip"
        class="pointer-events-none absolute right-0 top-8 hidden w-max max-w-full flex-col gap-1 whitespace-normal rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-left text-xs normal-case tracking-normal text-white/90 shadow-xl group-hover/difficulty-info:flex group-focus-within/difficulty-info:flex"
      >
        <div>
          ${d(`difficulty.info`,{smarts:d(`difficulty.info_smarts_${i}`),troops:a})}
        </div>
        ${ge.has(e)?r`<div class="text-white/60">
                ${d(`difficulty.info_note_${i}`)}
              </div>`:t}
      </div>
    </div>`}};p([b({type:String})],C.prototype,`difficultyKey`,void 0),p([b({type:Boolean})],C.prototype,`disabled`,void 0),C=p([u(`difficulty-info`)],C);var w=class extends y{constructor(...e){super(...e),this.value=0,this.min=0,this.max=400,this.step=1,this.labelKey=``,this.disabledKey=``,this.defaultValue=void 0,this.defaultLabelKey=``,this.isEditing=!1}createRenderRoot(){return this}dispatchValueChange(){this.dispatchEvent(new CustomEvent(`value-changed`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleSliderInput(e){let t=e.target;this.value=t.valueAsNumber}handleSliderChange(e){let t=e.target;this.value=t.valueAsNumber,this.dispatchValueChange()}handleNumberInput(e){let t=e.target.valueAsNumber;isNaN(t)&&(t=this.min),t<this.min&&(t=this.min),t>this.max&&(t=this.max),this.value=t}handleNumberComplete(){this.dispatchValueChange()}handleNumberKeyDown(e){e.key===`Enter`&&(this.isEditing=!1,this.handleNumberComplete())}enableEditing(){this.isEditing=!0,this.updateComplete.then(()=>this.numberInput?.focus())}render(){let e=this.max===this.min?0:(this.value-this.min)/(this.max-this.min)*100;return r`
      <div
        class="flex flex-col items-center justify-center gap-1 w-full text-center"
      >
        <input
          type="range"
          .min=${this.min}
          .max=${this.max}
          .step=${this.step}
          .valueAsNumber=${this.value}
          style="background: linear-gradient(to right, var(--color-malibu-blue) 0%, var(--color-malibu-blue) ${e}%, rgba(255, 255, 255, 0.15) ${e}%, rgba(255, 255, 255, 0.15) 100%); background-size: 100% 6px; background-repeat: no-repeat; background-position: center; border-radius: 9999px;"
          class="w-full h-6 p-0 m-0 bg-transparent appearance-none cursor-pointer focus:outline-none 
                 [&::-webkit-slider-runnable-track]:w-full [&::-webkit-slider-runnable-track]:h-[6px] [&::-webkit-slider-runnable-track]:cursor-pointer [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:transition-colors
                 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-malibu-blue [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:-mt-[6px] [&::-webkit-slider-thumb]:shadow-[var(--shadow-malibu-blue-ring-sm)] [&::-webkit-slider-thumb]:transition-all active:[&::-webkit-slider-thumb]:scale-110 active:[&::-webkit-slider-thumb]:shadow-[var(--shadow-malibu-blue-ring-lg)]
                 [&::-moz-range-track]:w-full [&::-moz-range-track]:h-[6px] [&::-moz-range-track]:cursor-pointer [&::-moz-range-track]:bg-transparent [&::-moz-range-track]:rounded-full [&::-moz-range-track]:transition-colors
                 [&::-moz-range-thumb]:h-[18px] [&::-moz-range-thumb]:w-[18px] [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-malibu-blue [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-[var(--shadow-malibu-blue-ring-sm)] [&::-moz-range-thumb]:transition-all active:[&::-moz-range-thumb]:scale-110 active:[&::-moz-range-thumb]:shadow-[var(--shadow-malibu-blue-ring-lg)]"
          @input=${this.handleSliderInput}
          @change=${this.handleSliderChange}
        />
        <div
          class="text-xs uppercase font-bold tracking-wider text-center w-full leading-tight mb-1 flex flex-col items-center ${this.value>0?`text-white`:`text-white/60`}"
        >
          <span>${this.labelKey?d(this.labelKey):``}</span>
          ${this.isEditing?r`<input
                  type="number"
                  .min=${this.min}
                  .max=${this.max}
                  .valueAsNumber=${this.value}
                  class="w-[60px] bg-black/60 text-white border border-white/20 text-center rounded text-sm p-1 leading-none font-bold font-inherit mt-1 focus:outline-none focus:border-blue-500"
                  @input=${this.handleNumberInput}
                  @blur=${()=>{this.isEditing=!1,this.handleNumberComplete()}}
                  @keydown=${this.handleNumberKeyDown}
                />`:r`<span
                  class="cursor-pointer min-w-[60px] inline-block text-center text-sm font-bold select-none hover:text-white transition-colors mt-1 ${this.value>0?`text-white`:`text-white/60`}"
                  role="button"
                  tabindex="0"
                  @click=${this.enableEditing}
                  @keydown=${e=>{(e.key===`Enter`||e.key===` `)&&(this.enableEditing(),e.preventDefault())}}
                >
                  ${this.value===0&&this.disabledKey?d(this.disabledKey):this.defaultValue!==void 0&&this.value===this.defaultValue&&this.defaultLabelKey?r`${this.value}
                            <span class="text-white/40 uppercase"
                              >(${d(this.defaultLabelKey)})</span
                            >`:this.value}
                </span>`}
        </div>
      </div>
    `}};p([b({type:Number})],w.prototype,`value`,void 0),p([b({type:Number})],w.prototype,`min`,void 0),p([b({type:Number})],w.prototype,`max`,void 0),p([b({type:Number})],w.prototype,`step`,void 0),p([b({type:String})],w.prototype,`labelKey`,void 0),p([b({type:String})],w.prototype,`disabledKey`,void 0),p([b({type:Number})],w.prototype,`defaultValue`,void 0),p([b({type:String})],w.prototype,`defaultLabelKey`,void 0),p([v()],w.prototype,`isEditing`,void 0),p([l(`input[type='number']`)],w.prototype,`numberInput`,void 0),w=p([u(`fluent-slider`)],w);var _e=1.340264,ve=-.081106,T=893e-6,E=.003796,ye=Math.sqrt(3)/2;function D(e,t){let n=Math.asin(ye*Math.sin(e*Math.PI/180)),r=n*n,i=r*r*r;return[t*Math.PI/180*Math.cos(n)/(ye*(_e+3*ve*r+i*(7*T+9*E*r))),n*(_e+ve*r+i*(T+E*r))]}var O=1e3,k=O/2/D(0,180)[0],A=Math.ceil(2*D(90,0)[1]*k);function be(e,t){let[n,r]=D(e,t);return[O/2+n*k,A/2-r*k]}var j=i.flatMap(e=>{if(e.location===void 0)return[];let[t,n]=be(e.location.lat,e.location.lon);return[{map:e,x:t,y:n,continental:e.categories.includes(`continental`)}]}).sort((e,t)=>Number(t.continental)-Number(e.continental)),M=j.filter(e=>e.continental),xe=new Set(M.filter(e=>M.some(t=>t.y<e.y&&e.y-t.y<30&&Math.abs(t.x-e.x)<60))),N=A/O,P=O/10,F=1.6,I=5,L=null;function Se(){return L??=fetch(_(`images/AtlasMap.svg`)).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.text()}).then(e=>{let t=new DOMParser().parseFromString(e,`image/svg+xml`),n=e=>t.getElementById(e)?.getAttribute(`d`)??``,r={sphere:n(`sphere`),land:n(`land`)};if(!r.sphere||!r.land)throw Error(`AtlasMap.svg is missing the sphere or land path`);return r}).catch(e=>{throw L=null,e}),L}var R=class extends y{constructor(...e){super(...e),this.selectedMap=ue,this.useRandomMap=!1,this.paths={sphere:``,land:``},this.view={x:0,y:0,width:O},this.hovered=null,this.stats=new Map,this.revealDetails=!1,this.pointers=new Map,this.dragDistance=0}createRenderRoot(){return this}updated(e){this.revealDetails&&(e.has(`revealDetails`)||e.has(`stats`))&&this.querySelector(`[role="tooltip"]`)?.scrollIntoView({block:`nearest`})}connectedCallback(){super.connectedCallback(),Se().then(e=>this.paths=e).catch(e=>console.warn(`Failed to load the atlas map:`,e))}get zoomed(){return this.view.width<O}setView(e,t,n){let r=n*N;this.view={x:Math.min(O-n,Math.max(0,e)),y:Math.min(A-r,Math.max(0,t)),width:n}}zoomTo(e,t=.5,n=.5){let{x:r,y:i,width:a}=this.view,o=Math.min(O,Math.max(P,e));this.setView(r+t*(a-o),i+n*(a-o)*N,o)}frameFraction(e,t){let n=this.frame.getBoundingClientRect();return[(e-n.left)/n.width,(t-n.top)/n.height]}handleWheel(e){if(e.deltaY>0&&!this.zoomed||e.deltaY<0&&this.view.width<=P)return;e.preventDefault();let t=e.deltaY*(e.deltaMode===1?16:1);this.zoomTo(this.view.width*Math.exp(Math.max(-100,Math.min(100,t))/250),...this.frameFraction(e.clientX,e.clientY))}handlePointerDown(e){e.pointerType===`mouse`&&e.button!==0||(e.pointerType===`touch`&&!this.isOnPin(e)&&(this.hovered=null),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1&&(this.dragDistance=0))}handlePointerMove(e){let t=this.pointers.get(e.pointerId);if(t===void 0)return;let n=[...this.pointers].filter(([t])=>t!==e.pointerId);if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),n.length===0){let n=e.clientX-t.x,r=e.clientY-t.y;if(this.dragDistance+=Math.abs(n)+Math.abs(r),this.dragDistance<=I)return;this.frame.hasPointerCapture(e.pointerId)||(this.frame.setPointerCapture(e.pointerId),this.hovered=null);let i=this.view.width/this.frame.clientWidth;this.setView(this.view.x-n*i,this.view.y-r*i,this.view.width);return}let r=n[0][1],i=Math.hypot(t.x-r.x,t.y-r.y),a=Math.hypot(e.clientX-r.x,e.clientY-r.y);this.dragDistance=1/0,this.hovered=null,i>0&&a>0&&this.zoomTo(this.view.width*i/a,...this.frameFraction((e.clientX+r.x)/2,(e.clientY+r.y)/2))}handlePointerUp(e){this.pointers.delete(e.pointerId)}isOnPin(e){return e.target.closest(`[data-atlas-pin]`)!==null}hover(e){this.hovered=e,this.revealDetails=!1;let t=e.map.type;this.stats.has(t)||ae(t).then(e=>{this.stats=new Map(this.stats).set(t,S(e))}).catch(e=>console.warn(`Failed to load map stats:`,e))}selectPin(e){this.dragDistance>I||(this.hover(e),this.revealDetails=!0,this.onSelectMap?.(e.map.type))}position(e){return[(e.x-this.view.x)/this.view.width*100,(e.y-this.view.y)/(this.view.width*N)*100]}renderPin(e){let[n,i]=this.position(e);if(n<-2||n>102||i<-2||i>102)return t;let a=!this.useRandomMap&&e.map.type===this.selectedMap,o=d(e.map.translationKey);return r`<button
      type="button"
      tabindex="-1"
      data-atlas-pin=${e.map.id}
      aria-label=${o}
      aria-pressed=${a}
      class="group/pin absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center ${a?`z-10`:``}"
      style="left: ${n}%; top: ${i}%"
      @pointerenter=${()=>this.hover(e)}
      @pointerleave=${t=>{t.pointerType!==`touch`&&this.hovered===e&&(this.hovered=null)}}
      @click=${()=>this.selectPin(e)}
    >
      ${e.continental?r`<span
              class="flex h-4 w-4 items-center justify-center rounded-full border-2 bg-black/40 transition-transform duration-150 group-hover/pin:scale-125 ${a?`border-cyber-yellow shadow-[0_0_10px_rgba(255,215,0,0.7)]`:`border-aquarius`}"
            >
              <span
                class="h-1.5 w-1.5 rounded-full ${a?`bg-cyber-yellow`:`bg-aquarius`}"
              ></span>
            </span>`:r`<span
              class="rounded-full ring-2 ring-black/50 transition-transform duration-150 group-hover/pin:scale-150 ${a?`h-3.5 w-3.5 bg-cyber-yellow shadow-[0_0_10px_rgba(255,215,0,0.8)]`:`h-2.5 w-2.5 bg-emerald-400`}"
            ></span>`}
    </button>`}renderContinentLabel(e){let[n,i]=this.position(e);return n<0||n>100||i<0||i>100?t:r`<span
      class="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap text-[11px] font-bold text-aquarius [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]"
      style="left: ${n}%; ${xe.has(e)?`top: calc(${i}% + 10px)`:`bottom: calc(${100-i}% + 10px)`}"
    >
      ${d(e.map.translationKey)}
    </span>`}renderTooltip(){let e=this.hovered;if(e===null)return t;let[n,i]=this.position(e),a=Math.max(0,Math.min(100,n)),o=Math.max(0,Math.min(100,i));return r`<div
      class="pointer-events-none mt-2 @lg:absolute @lg:inset-y-1 @lg:z-30 @lg:mt-0 @lg:flex @lg:w-56 @lg:flex-col"
      style=${a<50?`left: calc(${a}% + 16px)`:`right: calc(${100-a}% + 16px)`}
    >
      <div style="flex-grow: ${o}"></div>
      <div
        role="tooltip"
        class="flex shrink-0 flex-col gap-1 rounded-lg border border-white/10 bg-zinc-900/95 p-2 text-xs text-white/90 shadow-xl"
      >
        <div class="flex items-center gap-2 @lg:flex-col @lg:items-stretch">
          <img
            src=${g.getMapData(e.map.type).webpPath}
            alt=""
            draggable="false"
            class="aspect-[2/1] w-24 shrink-0 rounded-md bg-black/30 object-contain @lg:mb-1 @lg:w-full"
          />
          <div class="text-sm font-bold uppercase tracking-wider text-white">
            ${d(e.map.translationKey)}
          </div>
        </div>
        ${me(e.map,this.stats.get(e.map.type))}
      </div>
      <div style="flex-grow: ${100-o}"></div>
    </div>`}renderControls(){let e=`flex h-8 w-8 items-center justify-center text-lg font-bold text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent`;return r`<div
      class="absolute right-2 top-2 z-20 flex flex-col overflow-hidden rounded-lg border border-white/10 bg-black/50 backdrop-blur-sm"
      @pointerdown=${e=>e.stopPropagation()}
    >
      <button
        type="button"
        class=${e}
        aria-label=${d(`map_component.zoom_in`)}
        title=${d(`map_component.zoom_in`)}
        ?disabled=${this.view.width<=P}
        @click=${()=>this.zoomTo(this.view.width/F)}
      >
        +
      </button>
      <button
        type="button"
        class=${e}
        aria-label=${d(`map_component.zoom_out`)}
        title=${d(`map_component.zoom_out`)}
        ?disabled=${!this.zoomed}
        @click=${()=>this.zoomTo(this.view.width*F)}
      >
        −
      </button>
      ${this.zoomed?r`<button
              type="button"
              class=${e}
              aria-label=${d(`map_component.atlas_reset`)}
              title=${d(`map_component.atlas_reset`)}
              @click=${()=>this.setView(0,0,O)}
            >
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  fill-rule="evenodd"
                  d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H3.989a.75.75 0 00-.75.75v4.242a.75.75 0 001.5 0v-2.43l.31.31a7 7 0 0011.712-3.138.75.75 0 00-1.449-.39zm1.23-3.723a.75.75 0 00.219-.53V2.929a.75.75 0 00-1.5 0V5.36l-.31-.31A7 7 0 003.239 8.188a.75.75 0 101.448.389A5.5 5.5 0 0113.89 6.11l.311.31h-2.432a.75.75 0 000 1.5h4.243a.75.75 0 00.53-.219z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>`:t}
    </div>`}renderLegend(){return r`<div
      class="pointer-events-none absolute bottom-2 left-2 z-20 flex items-center gap-3 rounded-lg bg-black/50 px-2.5 py-1.5 text-[11px] text-white/70 backdrop-blur-sm"
    >
      <span class="flex items-center gap-1.5">
        <span
          class="h-3 w-3 rounded-full border-2 border-aquarius bg-black/40"
        ></span>
        ${d(`map_component.atlas_continental`)}
      </span>
      <span class="flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
        ${d(`map_component.atlas_regional`)}
      </span>
    </div>`}render(){let{x:e,y:t,width:n}=this.view;return r`<div class="@container relative">
      <div
        data-atlas-frame
        class="relative w-full select-none overflow-hidden rounded-xl border border-white/10 bg-slate-950/60 ${this.zoomed?`cursor-grab active:cursor-grabbing`:``}"
        style="aspect-ratio: ${O} / ${A}; touch-action: ${this.zoomed?`none`:`pan-y`}"
        @wheel=${{handleEvent:e=>this.handleWheel(e),passive:!1}}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @pointerup=${this.handlePointerUp}
        @pointercancel=${this.handlePointerUp}
        @pointerleave=${this.handlePointerUp}
      >
        <svg
          class="absolute inset-0 h-full w-full ${this.paths.land?``:`animate-pulse`}"
          viewBox="${e} ${t} ${n} ${n*N}"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d=${this.paths.sphere}
            vector-effect="non-scaling-stroke"
            stroke-width="0.75"
            class="fill-slate-900/80 stroke-slate-500/30"
          ></path>
          <path
            d=${this.paths.land}
            fill-rule="evenodd"
            vector-effect="non-scaling-stroke"
            stroke-width="0.75"
            class="fill-slate-700/60 stroke-slate-400/30"
          ></path>
        </svg>
        ${M.map(e=>this.renderContinentLabel(e))}
        ${j.map(e=>this.renderPin(e))} ${this.renderControls()}
        ${this.renderLegend()}
      </div>
      ${this.renderTooltip()}
    </div>`}};p([b({type:String})],R.prototype,`selectedMap`,void 0),p([b({type:Boolean})],R.prototype,`useRandomMap`,void 0),p([b({attribute:!1})],R.prototype,`onSelectMap`,void 0),p([v()],R.prototype,`paths`,void 0),p([v()],R.prototype,`view`,void 0),p([v()],R.prototype,`hovered`,void 0),p([v()],R.prototype,`stats`,void 0),p([v()],R.prototype,`revealDetails`,void 0),p([l(`[data-atlas-frame]`)],R.prototype,`frame`,void 0),R=p([u(`atlas-map`)],R);var Ce=`map-favorites`,we=new Set(Object.values(s));function Te(){try{let e=localStorage.getItem(Ce);if(e===null)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>typeof e==`string`&&we.has(e)):[]}catch(e){return console.warn(`Failed to read favorite maps from localStorage:`,e),[]}}function Ee(e){let t=Te(),n=t.indexOf(e);n>=0?t.splice(n,1):t.push(e);try{localStorage.setItem(Ce,JSON.stringify(t))}catch(e){console.warn(`Failed to save favorite maps to localStorage:`,e)}return t}function De(e,t=``){return r`<svg
    viewBox="0 0 24 24"
    class=${t}
    fill=${e?`currentColor`:`none`}
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
    />
  </svg>`}var Oe=`url('data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20data-sov-pixel%3D%221%22%20viewBox%3D%220%200%2024%2024%22%20shape-rendering%3D%22crispEdges%22%3E%3Crect%20x%3D%228%22%20y%3D%220%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%221%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%222%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%222%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%223%22%20width%3D%223%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%223%22%20width%3D%226%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%223%22%20width%3D%223%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%224%22%20width%3D%223%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%224%22%20width%3D%226%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%224%22%20width%3D%223%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%225%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2217%22%20y%3D%225%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%226%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%226%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2217%22%20y%3D%226%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%227%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%227%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2217%22%20y%3D%227%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%228%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%228%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2217%22%20y%3D%228%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%229%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%229%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2217%22%20y%3D%229%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%2210%22%20width%3D%223%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2210%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%2210%22%20width%3D%223%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2211%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%2211%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2212%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%2212%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%2213%22%20width%3D%228%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%2214%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2214%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2215%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2215%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2216%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2216%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2217%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%2217%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2217%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2218%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%2218%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2218%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2219%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%2219%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2219%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2219%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2220%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%2220%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2220%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2220%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2221%22%20width%3D%224%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%2221%22%20width%3D%223%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2222%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2215%22%20y%3D%2222%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2223%22%20width%3D%222%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%2223%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E%0A') no-repeat center / contain`,ke=[f.Easy,f.Medium,f.Hard,f.Impossible],Ae={[f.Easy]:`var(--medal-easy)`,[f.Medium]:`var(--medal-medium)`,[f.Hard]:`var(--medal-hard)`,[f.Impossible]:`var(--medal-impossible)`};function je(e,t=`w-5 h-5`,n=!0){return r`<div
    class="${t} ${n?`opacity-100`:`opacity-25`}"
    style="background-color:${Ae[e]}; mask:${Oe}; -webkit-mask:${Oe};"
    title=${d(`difficulty.${e.toLowerCase()}`)}
  ></div>`}var z=class extends y{constructor(...e){super(...e),this.mapKey=``,this.selected=!1,this.translation=``,this.showMedals=!1,this.favorite=!1,this.wins=new Set,this.mapWebpPath=null,this.mapName=null,this.isLoading=!0,this.hasNations=!0,this.observer=null,this.dataLoaded=!1}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.observer=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&!this.dataLoaded&&(this.dataLoaded=!0,this.loadMapData(),this.observer?.disconnect())},{rootMargin:`200px`}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),this.observer=null,super.disconnectedCallback()}updated(e){let t=e.get(`mapKey`);e.has(`mapKey`)&&t!==void 0&&t!==this.mapKey&&this.dataLoaded&&this.loadMapData()}async loadMapData(){if(this.mapKey)try{this.isLoading=!0,this.stats=void 0;let e=s[this.mapKey];this.mapWebpPath=g.getMapData(e).webpPath;let t=await ae(e);this.mapName=t.name,this.stats=S(t),this.hasNations=Array.isArray(t.nations)&&t.nations.length>0}catch(e){console.warn(`Failed to load map data:`,e)}finally{this.isLoading=!1}}handleKeydown(e){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.target.click())}preventImageDrag(e){e.preventDefault()}handleToggleFavorite(e){e.stopPropagation(),e.preventDefault(),this.onToggleFavorite?.()}renderFavoriteButton(){return this.onToggleFavorite?r`<button
      type="button"
      @click=${this.handleToggleFavorite}
      @keydown=${e=>e.stopPropagation()}
      aria-pressed=${this.favorite}
      aria-label=${d(this.favorite?`map_component.unfavorite`:`map_component.favorite`)}
      title=${d(this.favorite?`map_component.unfavorite`:`map_component.favorite`)}
      class="absolute top-1.5 right-1.5 w-7 h-7 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm transition-all duration-200 active:scale-90 ${this.favorite?`opacity-100 text-cyber-yellow`:`opacity-0 group-hover:opacity-100 text-white hover:text-cyber-yellow`}"
    >
      ${De(this.favorite,`w-4 h-4`)}
    </button>`:null}render(){return r`
      <div
        role="button"
        tabindex="0"
        aria-selected="${this.selected}"
        aria-label="${this.translation??this.mapName??this.mapKey}"
        @keydown="${this.handleKeydown}"
        class="relative w-full h-full p-3 flex flex-col items-center justify-between rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 gap-3 group hover:z-10 focus-within:z-10 ${this.selected?`bg-malibu-blue/20 border-malibu-blue/50 shadow-[var(--shadow-malibu-blue-strong)]`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-105`}"
      >
        ${this.isLoading?r`<div
                class="w-full aspect-[2/1] text-white/40 transition-transform duration-200 rounded-lg bg-black/20 text-xs font-bold uppercase tracking-wider flex items-center justify-center animate-pulse"
              >
                ${d(`common.loading`)}
              </div>`:this.mapWebpPath?r`<div
                  class="w-full aspect-[2/1] relative overflow-hidden rounded-lg bg-black/20"
                >
                  <img
                    src="${this.mapWebpPath}"
                    alt="${this.translation||this.mapName}"
                    draggable="false"
                    @dragstart=${this.preventImageDrag}
                    class="w-full h-full object-cover ${this.selected?`opacity-100`:`opacity-80`} group-hover:opacity-100 transition-opacity duration-200"
                  />
                  ${this.renderFavoriteButton()}
                </div>`:r`<div
                  class="w-full aspect-[2/1] text-red-400 transition-transform duration-200 rounded-lg bg-red-500/10 text-xs font-bold uppercase tracking-wider flex items-center justify-center"
                >
                  ${d(`map_component.error`)}
                </div>`}
        ${this.showMedals&&this.hasNations?r`<div class="flex gap-1 justify-center w-full">
                ${this.renderMedals()}
              </div>`:null}
        <div
          class="text-xs font-bold text-white uppercase tracking-wider text-center leading-tight break-words hyphens-auto"
        >
          ${this.translation||this.mapName}
        </div>
        <map-details
          class="contents"
          .map=${x.find(e=>e.id===this.mapKey)}
          .stats=${this.stats}
        ></map-details>
      </div>
    `}renderMedals(){let e=this.readWins();return ke.map(t=>je(t,`w-5 h-5`,e.has(t)))}readWins(){return this.wins??new Set}};p([b({type:String})],z.prototype,`mapKey`,void 0),p([b({type:Boolean})],z.prototype,`selected`,void 0),p([b({type:String})],z.prototype,`translation`,void 0),p([b({type:Boolean})],z.prototype,`showMedals`,void 0),p([b({type:Boolean})],z.prototype,`favorite`,void 0),p([b({attribute:!1})],z.prototype,`wins`,void 0),p([b({attribute:!1})],z.prototype,`onToggleFavorite`,void 0),p([v()],z.prototype,`mapWebpPath`,void 0),p([v()],z.prototype,`mapName`,void 0),p([v()],z.prototype,`isLoading`,void 0),p([v()],z.prototype,`hasNations`,void 0),p([v()],z.prototype,`stats`,void 0),z=p([u(`map-display`)],z);var Me=_(`images/RandomMap.webp`),B=i.filter(e=>e.categories.includes(`featured`)).sort((e,t)=>(e.featuredRank??2**53-1)-(t.featuredRank??2**53-1));function Ne(e){return i.filter(t=>t.categories.includes(e))}var V=class extends y{constructor(...e){super(...e),this.selectedMap=ue,this.useRandomMap=!1,this.showMedals=!1,this.randomMapDivider=!1,this.searchQuery=``,this.mapWins=new Map,this.activeTab=`featured`,this.expandedCategories=new Set,this.favorites=Te(),this.handleSelectRandomMap=()=>{this.onSelectRandom?.()}}createRenderRoot(){return this}willUpdate(e){e.has(`selectedMap`)&&this.selectedMap===`Custom`&&this.customTab!==void 0&&(this.activeTab=`custom`)}showCustomTab(){this.customTab!==void 0&&(this.activeTab=`custom`)}handleToggleFavorite(e){this.favorites=Ee(e)}handleMapSelection(e){this.onSelectMap?.(e)}toggleCategory(e){let t=new Set(this.expandedCategories);t.has(e)?t.delete(e):t.add(e),this.expandedCategories=t}get allCategories(){return te.filter(e=>e!==`featured`)}toggleExpandAll(){this.expandedCategories=this.expandedCategories.size>0?new Set:new Set(this.allCategories)}preventImageDrag(e){e.preventDefault()}get filteredMaps(){if(!this.searchQuery.trim())return[];let e=this.searchQuery.trim().toLowerCase();return i.filter(t=>{let n=d(t.translationKey).toLowerCase(),r=t.id.toLowerCase();return n.includes(e)||r.includes(e)})}getWins(e){return this.mapWins?.get(e)??new Set}renderMapCard(e){return r`
      <div
        @click=${()=>this.handleMapSelection(e.type)}
        class="cursor-pointer"
      >
        <map-display
          .mapKey=${e.id}
          .selected=${!this.useRandomMap&&this.selectedMap===e.type}
          .showMedals=${this.showMedals}
          .wins=${this.getWins(e.type)}
          .favorite=${this.favorites.includes(e.type)}
          .onToggleFavorite=${()=>this.handleToggleFavorite(e.type)}
          .translation=${d(e.translationKey)}
        ></map-display>
      </div>
    `}renderMapGrid(e){return r`<div
      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
    >
      ${se(e,e=>e.id,e=>this.renderMapCard(e))}
    </div>`}renderSectionHeading(e){return r`<h4
      class="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 pl-2"
    >
      ${e}
    </h4>`}renderCategoryBar(e,t){let n=this.expandedCategories.has(e);return r`<div class="w-full">
      <button
        type="button"
        aria-expanded=${n}
        @click=${()=>this.toggleCategory(e)}
        class="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all duration-200 active:scale-[0.99] ${n?`bg-malibu-blue/20 border-malibu-blue/50`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`}"
      >
        <span
          class="flex items-center gap-3 text-sm font-bold text-white uppercase tracking-wider"
        >
          <svg
            class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${n?`rotate-90`:``}"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M4 2l5 4-5 4z" />
          </svg>
          ${d(`map_categories.${e}`)}
        </span>
        <span class="text-xs font-bold text-white/40">${t.length}</span>
      </button>
      ${n?r`<div class="mt-4">${this.renderMapGrid(t)}</div>`:null}
    </div>`}renderFeaturedTab(){let e=B,t=x.find(e=>e.type===this.selectedMap);return!this.useRandomMap&&t!==void 0&&!B.includes(t)&&(e=[t,...B]),r`<div class="w-full">
      ${this.renderSectionHeading(d(`map_categories.featured`))}
      ${this.renderMapGrid(e)}
    </div>`}renderAllTab(){return r`<div class="space-y-3">
      ${this.allCategories.map(e=>this.renderCategoryBar(e,Ne(e)))}
    </div>`}renderExpandToggle(){let e=this.expandedCategories.size>0;return r`<div
      class="shrink-0 rounded-xl border border-white/10 bg-black/20 p-1"
    >
      <button
        type="button"
        aria-expanded=${e}
        title=${d(e?`common.collapse_all`:`common.expand_all`)}
        @click=${()=>this.toggleExpandAll()}
        class="h-full flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white transition-all active:scale-95"
      >
        <svg
          class="w-3 h-3 shrink-0 transition-transform duration-200 ${e?`rotate-180`:``}"
          viewBox="0 0 12 12"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M2 4l4 5 4-5z" />
        </svg>
        <span class="hidden sm:inline">
          ${d(e?`common.collapse_all`:`common.expand_all`)}
        </span>
      </button>
    </div>`}renderFavoritesTab(){if(this.favorites.length===0)return r`<div
        class="w-full flex flex-col items-center justify-center gap-3 py-12 px-4 text-center rounded-xl border border-dashed border-white/10 bg-black/20"
      >
        <div class="text-white/30">${De(!1,`w-8 h-8`)}</div>
        <p class="text-sm text-white/50 leading-relaxed max-w-xs">
          ${d(`map_component.favorites_empty`)}
        </p>
      </div>`;let e=this.favorites.map(e=>x.find(t=>t.type===e)).filter(e=>e!==void 0);return r`<div class="w-full">
      ${this.renderSectionHeading(d(`map_categories.favorites`))}
      ${this.renderMapGrid(e)}
    </div>`}renderAtlasTab(){return r`<atlas-map
      class="block"
      .selectedMap=${this.selectedMap}
      .useRandomMap=${this.useRandomMap}
      .onSelectMap=${e=>this.handleMapSelection(e)}
    ></atlas-map>`}renderActiveTab(){switch(this.activeTab){case`all`:return this.renderAllTab();case`atlas`:return this.renderAtlasTab();case`favorites`:return this.renderFavoritesTab();case`custom`:return this.customTab===void 0?this.renderFeaturedTab():this.customTab;default:return this.renderFeaturedTab()}}renderSearchResults(){let e=this.filteredMaps;return e.length===0?r`<div
        class="w-full flex flex-col items-center justify-center gap-3 py-12 px-4 text-center rounded-xl border border-dashed border-white/10 bg-black/20"
      >
        <svg
          class="w-8 h-8 text-white/30"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
            clip-rule="evenodd"
          />
        </svg>
        <p class="text-sm text-white/50 leading-relaxed max-w-xs">
          ${d(`map_component.no_results`)}
        </p>
      </div>`:r`<div class="w-full">
      ${this.renderSectionHeading(`${d(`map_component.search_results`)} (${e.length})`)}
      ${this.renderMapGrid(e)}
    </div>`}renderTabButton(e,t){let n=this.activeTab===e;return r`<button
      type="button"
      role="tab"
      aria-selected=${n}
      class="min-w-0 truncate px-1 sm:px-3 py-2 rounded-lg text-xs font-bold uppercase sm:tracking-wider transition-all active:scale-95 ${n?`bg-malibu-blue/20 text-white shadow-[var(--shadow-malibu-blue-soft)]`:`text-white/60 hover:text-white`}"
      @click=${()=>this.activeTab=e}
    >
      ${t}
    </button>`}render(){if(le&&this.activeTab!==`custom`)return this.renderMapGrid(ce.map(e=>x.find(t=>t.type===e)).filter(e=>e!==void 0));let e=this.searchQuery.trim().length>0;return r`
      <div class="space-y-8">
        <div class="w-full flex items-center gap-2">
          ${e?null:r`<div
                    role="tablist"
                    aria-label="${d(`map.map`)}"
                    class="flex-1 grid ${this.customTab===void 0?`grid-cols-4`:`grid-cols-5`} gap-1 sm:gap-2 rounded-xl border border-white/10 bg-black/20 p-1"
                  >
                    ${this.renderTabButton(`featured`,d(`map.featured`))}
                    ${this.renderTabButton(`all`,d(`map.all`))}
                    ${this.renderTabButton(`atlas`,d(`map.atlas`))}
                    ${this.renderTabButton(`favorites`,d(`map.favorites`))}
                    ${this.customTab===void 0?null:this.renderTabButton(`custom`,d(`custom_maps.tab`))}
                  </div>
                  ${this.activeTab===`all`?this.renderExpandToggle():null}`}
        </div>
        ${e?this.renderSearchResults():this.renderActiveTab()}
        <div
          class="w-full ${this.randomMapDivider?`pt-4 border-t border-white/5`:``}"
        >
          ${this.renderSectionHeading(d(`map_categories.special`))}
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <button
              type="button"
              class="w-full h-full p-3 flex flex-col items-center justify-between rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 gap-3 group ${this.useRandomMap?`bg-malibu-blue/20 border-malibu-blue/50 shadow-[var(--shadow-malibu-blue-strong)]`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1`}"
              @click=${this.handleSelectRandomMap}
            >
              <div
                class="w-full aspect-[2/1] relative overflow-hidden rounded-lg bg-black/20"
              >
                <img
                  src=${Me}
                  alt=${d(`map.random`)}
                  draggable="false"
                  @dragstart=${this.preventImageDrag}
                  class="w-full h-full object-cover ${this.useRandomMap?`opacity-100`:`opacity-80`} group-hover:opacity-100 transition-opacity duration-200"
                />
              </div>
              <div
                class="text-xs font-bold text-white uppercase tracking-wider text-center leading-tight break-words hyphens-auto"
              >
                ${d(`map.random`)}
              </div>
            </button>
          </div>
        </div>
      </div>
    `}};p([b({type:String})],V.prototype,`selectedMap`,void 0),p([b({type:Boolean})],V.prototype,`useRandomMap`,void 0),p([b({type:Boolean})],V.prototype,`showMedals`,void 0),p([b({type:Boolean})],V.prototype,`randomMapDivider`,void 0),p([b({type:String})],V.prototype,`searchQuery`,void 0),p([b({attribute:!1})],V.prototype,`mapWins`,void 0),p([b({attribute:!1})],V.prototype,`onSelectMap`,void 0),p([b({attribute:!1})],V.prototype,`onSelectRandom`,void 0),p([b({attribute:!1})],V.prototype,`customTab`,void 0),p([v()],V.prototype,`activeTab`,void 0),p([v()],V.prototype,`expandedCategories`,void 0),p([v()],V.prototype,`favorites`,void 0),V=p([u(`map-picker`)],V);var Pe=`bg-malibu-blue/20 border-malibu-blue/50 shadow-[var(--shadow-malibu-blue)]`,H=`bg-malibu-blue/20 border-malibu-blue/40 sn-on`,U=`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`,Fe=`w-full rounded-xl border transition-all duration-200 opacity-30 grayscale cursor-not-allowed bg-white/5 border-white/5`;function W(e,t=``,n=!1){return`w-full rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 ${t} ${e?n?H:Pe:U}`}var G=`text-xs uppercase font-bold tracking-wider leading-tight break-words hyphens-auto`,Ie=Object.entries(f).filter(([e])=>isNaN(Number(e))),Le=[2,3,4,5,6,7,n,e,oe,ie];function K(e){return e?`text-white`:`text-white/60`}function Re(e,t,n,i){return r`
    <button
      class="${W(t,i,!0)} flex items-center justify-center"
      @click=${n}
    >
      <span class="${G} ${K(t)}">
        ${e}
      </span>
    </button>
  `}function q(e,t,n,i,a,o=`space-y-6`,s){return r`
    <section class=${o}>
      ${Ge(e,t,n,i,s)}
      ${a}
    </section>
  `}var ze=[{type:h.City,translationKey:`unit_type.city`},{type:h.DefensePost,translationKey:`unit_type.defense_post`},{type:h.Port,translationKey:`unit_type.port`},{type:h.Warship,translationKey:`unit_type.warship`},{type:h.TransportShip,translationKey:`unit_type.boat`},{type:h.MissileSilo,translationKey:`unit_type.missile_silo`},{type:h.SAMLauncher,translationKey:`unit_type.sam_launcher`},{type:h.AtomBomb,translationKey:`unit_type.atom_bomb`},{type:h.HydrogenBomb,translationKey:`unit_type.hydrogen_bomb`},{type:h.MIRV,translationKey:`unit_type.mirv`},{type:h.Factory,translationKey:`unit_type.factory`}],Be=c`<path
  d="M21.731 2.269a2.625 2.625 0 00-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 000-3.712zM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 00-1.32 2.214l-.8 2.685a.75.75 0 00.933.933l2.685-.8a5.25 5.25 0 002.214-1.32L19.513 8.2z"
/>`,Ve=c`<path
  fill-rule="evenodd"
  d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
  clip-rule="evenodd"
/>`,He=c`<path
  d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.25a.75.75 0 001 .707A8.237 8.237 0 016 18.75c1.995 0 3.823.707 5.25 1.886V4.533zM12.75 20.636A8.214 8.214 0 0118 18.75c.966 0 1.89.166 2.75.47a.75.75 0 001-.708V4.262a.75.75 0 00-.5-.707A9.735 9.735 0 0018 3a9.707 9.707 0 00-5.25 1.533v16.103z"
/>`,Ue=c`<path
  fill-rule="evenodd"
  d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
  clip-rule="evenodd"
/>`,We=c`<path
  fill-rule="evenodd"
  d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 8.625a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM15.375 12a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zM7.5 10.875a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25z"
  clip-rule="evenodd"
/>`;function Ge(e,t,n,i,a){return r`
    <div
      class="sn-section-head flex items-center gap-4 pb-2 border-b border-white/10"
    >
      <div
        class="sn-section-icon w-8 h-8 rounded-lg flex items-center justify-center ${n} ${t}"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          class="w-5 h-5"
        >
          ${e}
        </svg>
      </div>
      <h3 class="text-lg font-bold text-white uppercase tracking-wider">
        ${d(i)}
      </h3>
      ${a?r`<div class="ml-auto">${a}</div>`:null}
    </div>
  `}var J=class extends y{constructor(...e){super(...e),this.sectionGapClass=`space-y-6`,this.locked=!1,this.mapSearchQuery=``,this.advancedExpanded=!1,this.toggleAdvanced=()=>{this.advancedExpanded=!this.advancedExpanded},this.handleMapSearchInput=e=>{let t=e.target;this.mapSearchQuery=t.value},this.clearMapSearch=()=>{this.mapSearchQuery=``},this.handleSelectMap=e=>{this.emit(`map-selected`,{map:e})},this.handleSelectRandom=()=>{this.emit(`random-map-selected`,{})},this.handleDifficultySelect=e=>{this.emit(`difficulty-selected`,{difficulty:e})},this.handleDoomsdayClockSpeedChange=e=>{let t=e.target.value;this.emit(`doomsday-clock-speed-selected`,{speed:t})},this.handleGameModeSelect=e=>{this.emit(`game-mode-selected`,{mode:e})},this.handleTeamCountSelect=e=>{this.emit(`team-count-selected`,{count:e})},this.handleOptionToggle=e=>{this.emit(`option-toggle-changed`,{labelKey:e.labelKey,checked:!e.checked})},this.handleBotsChanged=e=>{let t=e;this.emit(`bots-changed`,t.detail)},this.handleNationsChanged=e=>{let t=e;this.emit(`nations-changed`,t.detail)},this.handleHostCheatToggle=e=>{this.emit(`host-cheat-toggle-changed`,{labelKey:e.labelKey,checked:!e.checked})},this.handleUnitToggle=(e,t)=>{this.emit(`unit-toggle-changed`,{unit:e,checked:t})}}createRenderRoot(){return this}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}renderAdvancedToggle(){let e=this.advancedExpanded;return r`<button
      type="button"
      aria-expanded=${e}
      data-advanced-settings-toggle
      @click=${this.toggleAdvanced}
      class="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 active:scale-[0.99] ${e?H:U}"
    >
      <svg
        class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${e?`rotate-90`:``}"
        viewBox="0 0 12 12"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M4 2l5 4-5 4z" />
      </svg>
      ${d(`game_settings.advanced_settings`)}
    </button>`}showCustomMap(){this.mapSearchQuery=``,this.querySelector(`map-picker`)?.showCustomTab()}renderOptionToggle(e){return e.hidden?r``:e.doomsdayClockSpeed===void 0?Re(d(e.labelKey),e.checked,()=>this.handleOptionToggle(e),`p-4 text-center`):this.renderDoomsdayClockToggle(e)}renderDoomsdayClockToggle(e){let n=e.doomsdayClockSpeed;return r`
      <div
        class="${W(e.checked,`p-4 flex flex-col items-center justify-center gap-2 text-center`,!0)}"
        @click=${()=>this.handleOptionToggle(e)}
      >
        <span class="${G} ${K(e.checked)}">
          ${d(e.labelKey)}
        </span>
        ${e.checked?r`
                <select
                  class="bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-white text-xs"
                  @click=${e=>e.stopPropagation()}
                  @change=${this.handleDoomsdayClockSpeedChange}
                >
                  ${o.map(e=>r`
                      <option value=${e} ?selected=${n===e}>
                        ${d(`doomsday_clock_speed.${e}`)}
                      </option>
                    `)}
                </select>
              `:t}
      </div>
    `}renderUnitTypeOptions(e){return ze.map(({type:t,translationKey:n})=>{let i=!e.includes(t);return r`
        <button
          class="${W(i,`p-4 text-center`,!0)}"
          aria-pressed=${i}
          @click=${()=>this.handleUnitToggle(t,i)}
        >
          <span class="${G} ${K(i)}">
            ${d(n)}
          </span>
        </button>
      `})}renderMapSearchInput(){return r`<div class="relative ${le?`hidden`:``}">
      <input
        type="text"
        placeholder="${d(`map_component.search_maps`)}"
        .value=${this.mapSearchQuery}
        @input=${this.handleMapSearchInput}
        class="w-48 px-3 py-1.5 pl-8 pr-7 rounded-lg text-sm bg-transparent border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-malibu-blue/50 transition-all"
      />
      <svg
        class="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
          clip-rule="evenodd"
        />
      </svg>
      ${this.mapSearchQuery?r`<button
              type="button"
              @click=${this.clearMapSearch}
              class="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all"
            >
              <svg class="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
                <path
                  d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
                />
              </svg>
            </button>`:null}
    </div>`}render(){if(!this.settings)return t;let e=this.settings,n=`${this.sectionGapClass} ${this.locked?`opacity-60`:``}`;return r`
      <div class=${this.sectionGapClass}>
        <div class=${n} ?inert=${this.locked}>
          ${q(Be,`text-aquarius`,`bg-malibu-blue/20`,`map.map`,r`<map-picker
              .selectedMap=${e.map.selected}
              .useRandomMap=${e.map.useRandom}
              .randomMapDivider=${e.map.randomMapDivider??!1}
              .showMedals=${e.map.showMedals??!1}
              .mapWins=${e.map.mapWins??new Map}
              .onSelectMap=${this.handleSelectMap}
              .onSelectRandom=${this.handleSelectRandom}
              .customTab=${e.map.customTab}
              .searchQuery=${this.mapSearchQuery}
            ></map-picker>`,void 0,this.renderMapSearchInput())}
          ${q(Ve,`text-green-400`,`bg-green-500/20`,`difficulty.difficulty`,r`
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                ${Ie.map(([t,n])=>{let i=e.difficulty.selected===n,a=e.difficulty.disabled;return r`
                    <div class="group/difficulty-card relative">
                      <button
                        ?disabled=${a}
                        @click=${()=>!a&&this.handleDifficultySelect(n)}
                        class="${a?`${Fe} flex flex-col items-center p-4 gap-3 h-full`:W(i,`flex flex-col items-center p-4 gap-3 h-full`)}"
                      >
                        <difficulty-display
                          .difficultyKey=${t}
                          class="transform scale-125 origin-center ${a?`pointer-events-none`:``}"
                        ></difficulty-display>
                        <span
                          class="${G} text-center mt-1 text-white"
                        >
                          ${d(`difficulty.${t.toLowerCase()}`)}
                        </span>
                      </button>
                      <difficulty-info
                        .difficultyKey=${t}
                        .disabled=${a}
                      ></difficulty-info>
                    </div>
                  `})}
              </div>
            `)}
          ${q(He,`text-purple-400`,`bg-purple-500/20`,`host_modal.mode`,r`
              <div class="grid grid-cols-2 gap-4">
                ${[m.FFA,m.Team].map(t=>r`
                    <button
                      class="${W(e.gameMode.selected===t,`py-6 text-center`)}"
                      @click=${()=>this.handleGameModeSelect(t)}
                    >
                      <span
                        class="text-sm font-bold text-white uppercase tracking-widest"
                      >
                        ${t===m.FFA?d(`game_mode.ffa`):d(`game_mode.teams`)}
                      </span>
                    </button>
                  `)}
              </div>
            `)}
          ${e.gameMode.selected===m.FFA?t:r`
                  <section class="space-y-6">
                    <div
                      class="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 pl-2"
                    >
                      ${d(`host_modal.team_count`)}
                    </div>
                    <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
                      ${Le.map(t=>r`
                          <button
                            class="${W(e.teamCount.selected===t,`px-4 py-3 text-center`)}"
                            @click=${()=>this.handleTeamCountSelect(t)}
                          >
                            <span class="${G} text-white">
                              ${typeof t==`string`?d(t===`Humans Vs Nations`?`public_lobby.teams_hvn`:`host_modal.teams_${t}`):d(`public_lobby.teams`,{num:t})}
                            </span>
                          </button>
                        `)}
                    </div>
                  </section>
                `}
        </div>
        ${this.renderAdvancedToggle()}
        ${this.advancedExpanded?r`<div class=${n} ?inert=${this.locked}>
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div
                    class="col-span-2 rounded-xl p-4 flex flex-col justify-center border transition-all duration-200 ${e.options.bots.value>0?H:U}"
                  >
                    <fluent-slider
                      min="0"
                      max=${ee}
                      step="1"
                      .value=${e.options.bots.value}
                      labelKey=${e.options.bots.labelKey}
                      disabledKey=${e.options.bots.disabledKey}
                      @value-changed=${this.handleBotsChanged}
                    ></fluent-slider>
                    <div role="status" aria-live="polite">
                      ${e.options.bots.value>400?r`<p
                              class="mt-2 text-xs text-amber-300 text-center"
                            >
                              ${d(`game_settings.bots_high_warning`)}
                            </p>`:t}
                    </div>
                  </div>

                  ${e.options.nations&&!e.options.nations.hidden?r`<div
                          class="col-span-2 rounded-xl p-4 flex flex-col justify-center border transition-all duration-200 ${e.options.nations.value>0?H:U}"
                        >
                          <fluent-slider
                            min="0"
                            max="400"
                            step="1"
                            .value=${e.options.nations.value}
                            .defaultValue=${e.options.nations.defaultValue}
                            defaultLabelKey="common.map_default"
                            labelKey=${e.options.nations.labelKey}
                            disabledKey=${e.options.nations.disabledKey}
                            @value-changed=${this.handleNationsChanged}
                          ></fluent-slider>
                        </div>`:t}
                  ${e.options.toggles.map(e=>this.renderOptionToggle(e))}
                  ${e.options.inputCards}
                </div>
                ${e.hostCheats?.visible?q(Ue,`text-yellow-400`,`bg-yellow-500/20`,e.hostCheats.titleKey,r`
                          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            ${e.hostCheats.toggles.map(e=>Re(d(e.labelKey),e.checked,()=>this.handleHostCheatToggle(e),`p-4 text-center`))}
                            ${e.hostCheats.inputCards}
                          </div>
                        `):t}
                ${q(We,`text-teal-400`,`bg-teal-500/20`,e.unitTypes.titleKey,r`
                    <div
                      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
                    >
                      ${this.renderUnitTypeOptions(e.unitTypes.disabledUnits)}
                    </div>
                  `,`space-y-6 pb-6`)}
              </div>`:t}
      </div>
    `}};p([b({attribute:!1})],J.prototype,`settings`,void 0),p([b({attribute:!1})],J.prototype,`sectionGapClass`,void 0),p([b({type:Boolean})],J.prototype,`locked`,void 0),p([v()],J.prototype,`mapSearchQuery`,void 0),p([v()],J.prototype,`advancedExpanded`,void 0),J=p([u(`game-config-settings`)],J);var Ke=`bg-malibu-blue/20 border-malibu-blue/40 sn-on`,qe=`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`,Je=`w-full text-center rounded bg-black/60 text-white text-sm font-bold border border-white/20 focus:outline-none focus:border-malibu-blue p-1 my-1`,Ye=`text-xs uppercase font-bold tracking-wider leading-tight break-words hyphens-auto`;function Xe(e,t=``){return`w-full h-full rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 relative overflow-hidden ${t} ${e?Ke:qe}`}var Ze=384,Y=16,X=class extends y{constructor(...e){super(...e),this.presets=[],this.selectedName=``,this.disabled=!1,this.nameInput=``,this.open=!1,this.popoverLeft=0,this.popoverWidth=Ze,this.onResize=()=>{this.open&&this.place()},this.onOutside=e=>{this.contains(e.target)||this.setOpen(!1)},this.onKeyDown=e=>{if(e.key!==`Escape`||!this.open)return;e.preventDefault(),e.stopPropagation();let t=this.contains(document.activeElement);this.setOpen(!1),t&&this.updateComplete.then(()=>this.querySelector(`[data-test-preset-toggle]`)?.focus())}}createRenderRoot(){return this}disconnectedCallback(){this.setOpen(!1),super.disconnectedCallback()}setOpen(e){e&&this.place(),this.open=e,e?(window.addEventListener(`resize`,this.onResize),document.addEventListener(`pointerdown`,this.onOutside,!0),window.addEventListener(`keydown`,this.onKeyDown,!0)):(window.removeEventListener(`resize`,this.onResize),document.removeEventListener(`pointerdown`,this.onOutside,!0),window.removeEventListener(`keydown`,this.onKeyDown,!0))}place(){let e=this.closest(`[slot="header"]`)?.getBoundingClientRect(),t=e?.left??0,n=e?.right??window.innerWidth,r=this.getBoundingClientRect(),i=Math.max(0,Math.min(Ze,n-t-2*Y)),a=Math.max(t+Y,Math.min(r.right-i,n-Y-i));this.popoverLeft=a-r.left,this.popoverWidth=i}willUpdate(e){e.has(`selectedName`)&&!this.selectedName&&(this.nameInput=``)}handleSelectChange(e){let t=e.target.value;this.selectedName=t,t&&(this.nameInput=t),this.dispatchEvent(new CustomEvent(`preset-select`,{detail:t,bubbles:!0,composed:!0}))}handleLoad(){let e=this.selectedName.trim();!e||this.disabled||(this.setOpen(!1),this.dispatchEvent(new CustomEvent(`preset-load`,{detail:e,bubbles:!0,composed:!0})))}handleDelete(){let e=this.selectedName.trim();!e||this.disabled||this.dispatchEvent(new CustomEvent(`preset-delete`,{detail:e,bubbles:!0,composed:!0}))}handleNameInput(e){let t=e.target;this.nameInput=t.value}handleKeyDown(e){e.key===`Enter`&&(e.preventDefault(),this.handleSave())}handleSave(){let e=this.nameInput.trim().slice(0,50);!e||this.disabled||this.dispatchEvent(new CustomEvent(`preset-save`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.open;return r`
      <div class="relative shrink-0">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded=${e}
          data-test-preset-toggle
          @click=${()=>this.setOpen(!this.open)}
          class="flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${e?`bg-malibu-blue/20 border-malibu-blue/50 text-white`:`border-white/10 bg-white/5 hover:bg-white/10 text-white/60`}"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-4 h-4 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z"
            />
            <path
              d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z"
            />
          </svg>
          <span
            class="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
            >${d(`lobby_config.preset.title`)}</span
          >
        </button>

        ${e?r`<div
                role="dialog"
                aria-label=${d(`lobby_config.preset.title`)}
                style="left: ${this.popoverLeft}px; width: ${this.popoverWidth}px"
                class="absolute top-[calc(100%+8px)] z-50 rounded-xl border border-white/15 bg-zinc-900 p-4 shadow-[0_12px_32px_rgba(0,0,0,0.55)] ${this.disabled?`opacity-60`:``}"
              >
                ${this.renderControls()}
              </div>`:null}
      </div>
    `}renderControls(){let e=this.presets.length>0,t=!this.disabled&&!!this.selectedName,n=!this.disabled&&!!this.nameInput.trim();return r`
      <div class="flex flex-col gap-4">
        <!-- Load / Delete Existing Preset -->
        <div class="flex flex-col gap-2">
          <label
            class="text-xs uppercase font-bold tracking-wider text-white/60"
          >
            ${d(`lobby_config.preset.select_label`)}
          </label>
          <div class="flex gap-2 items-center">
            <select
              data-test-preset-select
              class="flex-1 min-w-0 bg-black/60 border border-white/20 rounded-xl px-3 py-2 text-white text-sm font-semibold focus:outline-none focus:border-malibu-blue disabled:opacity-50 transition-colors"
              .value=${this.selectedName}
              @change=${this.handleSelectChange}
              ?disabled=${this.disabled||!e}
            >
              <option value="">
                ${d(e?`lobby_config.preset.select`:`lobby_config.preset.no_presets`)}
              </option>
              ${this.presets.map(e=>r`
                  <option
                    value=${e.name}
                    ?selected=${e.name===this.selectedName}
                  >
                    ${e.name}
                  </option>
                `)}
            </select>
            <o-button
              data-test-preset-load-btn
              title=${d(`lobby_config.preset.load`)}
              variant="primary"
              size="sm"
              ?disable=${!t}
              @click=${this.handleLoad}
            ></o-button>
            <o-button
              data-test-preset-delete-btn
              title=${d(`lobby_config.preset.delete`)}
              variant="danger"
              size="sm"
              ?disable=${!t}
              @click=${this.handleDelete}
            ></o-button>
          </div>
        </div>

        <!-- Save Current Configuration -->
        <div class="flex flex-col gap-2">
          <label
            class="text-xs uppercase font-bold tracking-wider text-white/60"
          >
            ${d(`lobby_config.preset.save_label`)}
          </label>
          <div class="flex gap-2 items-center">
            <input
              data-test-preset-name-input
              type="text"
              maxlength=${50}
              placeholder=${d(`lobby_config.preset.placeholder`)}
              .value=${this.nameInput}
              @input=${this.handleNameInput}
              @keydown=${this.handleKeyDown}
              class="flex-1 min-w-0 bg-black/60 border border-white/20 rounded-xl px-3 py-2 text-white text-sm font-semibold placeholder:text-white/40 focus:outline-none focus:border-malibu-blue disabled:opacity-50 transition-colors"
              ?disabled=${this.disabled}
            />
            <o-button
              data-test-preset-save-btn
              title=${d(`lobby_config.preset.save`)}
              variant="secondary"
              size="sm"
              ?disable=${!n}
              @click=${this.handleSave}
            ></o-button>
          </div>
        </div>
      </div>
    `}};p([b({type:Array})],X.prototype,`presets`,void 0),p([b({type:String})],X.prototype,`selectedName`,void 0),p([b({type:Boolean})],X.prototype,`disabled`,void 0),p([v()],X.prototype,`nameInput`,void 0),p([v()],X.prototype,`open`,void 0),p([v()],X.prototype,`popoverLeft`,void 0),p([v()],X.prototype,`popoverWidth`,void 0),X=p([u(`lobby-preset-controls`)],X);var Z=class extends y{constructor(...e){super(...e),this.labelKey=``,this.checked=!1,this.inputType=`number`,this.handleCardClick=()=>{this.emitToggle()}}createRenderRoot(){return this}updated(e){if(e.has(`checked`)&&e.get(`checked`)===!1&&this.checked){let e=this.querySelector(`input`);e?.focus(),e?.select()}}toOptionalNumber(e){if(typeof e==`number`)return Number.isFinite(e)?e:void 0;if(typeof e==`string`){let t=e.trim();if(!t)return;let n=Number(t);return Number.isFinite(n)?n:void 0}}resolveValueOnEnable(){let e=this.inputValue;if(e==null||e===``)return this.defaultInputValue;if(this.minValidOnEnable===void 0)return e;let t=this.toOptionalNumber(e);return t===void 0||t<this.minValidOnEnable?this.defaultInputValue:t}emitToggle(){let e=!this.checked,t=e?this.resolveValueOnEnable():void 0;this.onToggle?.(e,t)}render(){return r`
      <div class="${Xe(this.checked)}">
        <button
          type="button"
          aria-pressed=${this.checked}
          @click=${this.handleCardClick}
          class="w-full h-full p-3 flex flex-col items-center justify-between gap-2 focus:outline-none"
        >
          <div
            class="w-5 h-5 rounded border flex items-center justify-center transition-colors mt-1 ${this.checked?`bg-blue-500 border-blue-500`:`border-white/20 bg-white/5`}"
          >
            ${this.checked?r`<svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-3 w-3 text-white"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>`:``}
          </div>

          ${this.checked?r`<div class="h-[30px] my-1"></div>`:r`<div class="h-[2px] w-4 rounded my-3 bg-white/10"></div>`}

          <span
            class="${Ye} text-center ${this.checked?`text-white`:`text-white/60`}"
          >
            ${d(this.labelKey)}
          </span>
        </button>

        <!-- Keep the input permanently mounted and just hide it when unchecked.
             Rendering it conditionally (\${checked ? input : nothing}) inserts a
             fresh input on enable, and focusing a just-inserted input forces
             several ms of layout/paint per frame. CSS-hiding an always-present
             input avoids that. -->
        <div
          class="absolute left-3 right-3 top-1/2 -translate-y-1/2 z-10 ${this.checked?``:`hidden`}"
        >
          <input
            type=${this.inputType}
            id=${this.inputId??t}
            min=${this.inputMin??t}
            max=${this.inputMax??t}
            step=${this.inputStep??t}
            .value=${String(this.inputValue??``)}
            class=${Je}
            aria-label=${this.inputAriaLabel??t}
            placeholder=${this.inputPlaceholder??t}
            @input=${this.onInput}
            @change=${this.onChange}
            @keydown=${this.onKeyDown}
          />
          ${this.checked&&this.zeroLabel!==void 0&&this.toOptionalNumber(this.inputValue)===0?r`<div
                  class="pointer-events-none absolute left-0 right-0 top-full mt-0.5 text-center text-[10px] leading-none text-white/70"
                >
                  ${this.zeroLabel}
                </div>`:t}
        </div>
      </div>
    `}};p([b({attribute:!1})],Z.prototype,`labelKey`,void 0),p([b({type:Boolean,attribute:!1})],Z.prototype,`checked`,void 0),p([b({attribute:!1})],Z.prototype,`inputId`,void 0),p([b({attribute:!1})],Z.prototype,`inputType`,void 0),p([b({attribute:!1})],Z.prototype,`inputMin`,void 0),p([b({attribute:!1})],Z.prototype,`inputMax`,void 0),p([b({attribute:!1})],Z.prototype,`inputStep`,void 0),p([b({attribute:!1})],Z.prototype,`inputValue`,void 0),p([b({attribute:!1})],Z.prototype,`inputAriaLabel`,void 0),p([b({attribute:!1})],Z.prototype,`inputPlaceholder`,void 0),p([b({attribute:!1})],Z.prototype,`zeroLabel`,void 0),p([b({attribute:!1})],Z.prototype,`defaultInputValue`,void 0),p([b({attribute:!1})],Z.prototype,`minValidOnEnable`,void 0),p([b({attribute:!1})],Z.prototype,`onToggle`,void 0),p([b({attribute:!1})],Z.prototype,`onInput`,void 0),p([b({attribute:!1})],Z.prototype,`onChange`,void 0),p([b({attribute:!1})],Z.prototype,`onKeyDown`,void 0),Z=p([u(`toggle-input-card`)],Z);var Q=class extends y{constructor(...e){super(...e),this.busy=!1,this.selected=null}createRenderRoot(){return this}browse(){this.dispatchEvent(new CustomEvent(`open-scenario-browser`,{detail:`maps`,bubbles:!0,composed:!0}))}pick(e){this.dispatchEvent(new CustomEvent(`custom-map-pick`,{detail:e,bubbles:!0,composed:!0}))}renderStatus(e){let{entry:t,download:n}=e;return n===`loading`?r`<div class="flex items-center gap-2 text-sm text-white/50">
        <div
          class="size-4 shrink-0 rounded-full border-2 border-white/20 border-t-white animate-spin"
        ></div>
        ${d(`custom_maps.downloading`)}
      </div>`:typeof n==`string`?r`<div class="flex items-center gap-3">
        <div class="flex-1 text-sm text-red-400" data-custom-map-error>
          ${d(de(n))}
        </div>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
          data-retry-custom-map
          ?disabled=${this.busy}
          @click=${()=>this.pick(t)}
        >
          ${d(`scenario_picker.retry`)}
        </button>
      </div>`:null}renderSelected(e){let{entry:t}=e;return r`<div
      class="flex flex-col gap-2 rounded-lg border border-malibu-blue/50 bg-malibu-blue/20 p-3"
      data-custom-map-id=${t.id}
    >
      <div class="flex items-center gap-3">
        <img
          class="w-20 h-14 shrink-0 rounded-md object-cover bg-black/30 border border-white/10"
          src=${ne(t.id,t.version)}
          alt=""
          loading="lazy"
        />
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${t.name}</div>
          ${t.description===``?null:r`<div class="text-xs text-white/50 line-clamp-2">
                  ${t.description}
                </div>`}
        </div>
      </div>
      ${this.renderStatus(e)}
    </div>`}render(){return r`<div class="flex flex-col gap-4 mb-4">
      ${this.selected===null?null:this.renderSelected(this.selected)}
      <button
        type="button"
        class="self-start px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
        data-browse-maps
        ?disabled=${this.busy}
        @click=${this.browse}
      >
        ${d(`custom_maps.browse`)}
      </button>
    </div>`}};p([b({type:Boolean})],Q.prototype,`busy`,void 0),p([b({attribute:!1})],Q.prototype,`selected`,void 0),Q=p([u(`custom-map-list`)],Q);var $=class extends y{constructor(...e){super(...e),this.busy=!1,this.lobby=!1,this.expanded=!1,this.subscribed=null,this.workshop=a(),this.workshopLoad=0,this.selected=null,this.nationID=null,this.brokenThumbs=new Set,this.pick=0,this.generation=0}createRenderRoot(){return this}reset(){this.pick++,this.generation++,this.expanded=!1,this.subscribed=null,this.selected=null,this.nationID=null}hasPick(){return this.selected!==null}preselect(e){this.expanded||this.expand(),this.select(e)}toggle(){if(this.expanded){this.expanded=!1;return}this.expand()}expand(){this.expanded=!0,this.workshop!==null&&this.loadWorkshop(this.workshop)}browse(){this.dispatchEvent(new CustomEvent(`open-scenario-browser`,{detail:`scenarios`,bubbles:!0,composed:!0}))}async loadWorkshop(e){let t=this.generation,n=++this.workshopLoad;this.subscribed=`loading`;let r=await pe(e);t!==this.generation||n!==this.workshopLoad||(this.subscribed=r)}async select(e){let t=++this.pick;this.selected={entry:e,download:`loading`},this.nationID=null;let n=await fe(e.id);t===this.pick&&(this.selected={entry:e,download:n},typeof n!=`string`&&(this.lobby?this.choose(n):n.nations.length===1&&(this.nationID=n.nations[0].id)))}back(){this.pick++,this.selected=null,this.nationID=null}selection(){if(!this.expanded||this.selected===null)return null;let{download:e}=this.selected;return typeof e==`string`||this.nationID===null?`pending`:{bundle:e.bundle,nationID:this.nationID}}updated(e){this.lobby||!e.has(`expanded`)&&!e.has(`selected`)&&!e.has(`nationID`)||this.dispatchEvent(new CustomEvent(`scenario-selection`,{detail:this.selection(),bubbles:!0,composed:!0}))}choose(e){this.dispatchEvent(new CustomEvent(`choose-scenario`,{detail:e,bubbles:!0,composed:!0}))}errorText(e){return r`<div class="text-sm text-red-400" data-scenario-error>
      ${d(de(e))}
    </div>`}message(e){return r`<div class="text-sm text-white/50">${d(e)}</div>`}thumbnail(e,t){let n=`${e.id}:${e.version}`;return this.brokenThumbs.has(n)?r`<div
        class="${t} shrink-0 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-white/30"
        data-thumbnail-placeholder
      >
        <svg
          class="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />
        </svg>
      </div>`:r`<img
      class="${t} shrink-0 rounded-md object-cover bg-black/30 border border-white/10"
      src=${ne(e.id,e.version)}
      alt=""
      loading="lazy"
      @error=${()=>{this.brokenThumbs=new Set(this.brokenThumbs).add(n)}}
    />`}renderEntry(e){return r`<li>
      <button
        type="button"
        class="w-full flex items-center gap-3 rounded-lg bg-white/5 border border-white/10 p-3 text-left transition-colors hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
        data-scenario-id=${e.id}
        ?disabled=${this.busy}
        @click=${()=>void this.select(e)}
      >
        ${this.thumbnail(e,`w-20 h-14`)}
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${e.name}</div>
          ${e.description===``?null:r`<div class="text-xs text-white/50 line-clamp-2">
                  ${e.description}
                </div>`}
        </div>
      </button>
    </li>`}renderList(e,t){return e.length===0?this.message(t):r`<ul class="flex flex-col gap-2">
      ${e.map(e=>this.renderEntry(e))}
    </ul>`}renderWorkshop(e){let t=this.subscribed;return r`<div class="flex flex-col gap-2" data-workshop-scenarios>
      <h4
        class="text-xs font-bold text-white/40 uppercase tracking-widest pl-2"
      >
        ${d(`scenario_picker.workshop`)}
      </h4>
      ${t===null||t===`loading`?this.message(`scenario_picker.loading`):t===`request_failed`?r`${this.errorText(t)}
                <button
                  type="button"
                  class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
                  data-retry-workshop
                  @click=${()=>void this.loadWorkshop(e)}
                >
                  ${d(`scenario_picker.retry`)}
                </button>`:this.renderList(t,`scenario_picker.workshop_empty`)}
      <button
        type="button"
        class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
        data-workshop-browse
        @click=${()=>void e.open()}
      >
        ${d(`scenario_picker.workshop_browse`)}
      </button>
    </div>`}renderNations(e){return r`<div class="flex flex-col gap-3">
      <div
        class="text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
      >
        ${d(`scenario_picker.pick_nation`)}
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
        ${e.nations.map(e=>r`<button
              type="button"
              class="flex items-center gap-2 px-3 py-2 rounded-lg border text-sm text-white text-left transition-colors ${this.nationID===e.id?`bg-blue-600/40 border-blue-400`:`bg-white/5 border-white/10 hover:bg-white/10`}"
              aria-pressed=${this.nationID===e.id}
              data-nation-id=${e.id}
              @click=${()=>this.nationID=e.id}
            >
              ${e.flag===null?null:r`<img
                      class="w-6 h-4 shrink-0 object-cover rounded-sm"
                      src=${_(`flags/${e.flag}.svg`)}
                      alt=""
                    />`}
              <span class="truncate">${e.name}</span>
              ${e.team===null?null:r`<span class="ml-auto shrink-0 text-xs text-white/60">
                      ${re(e.team)}
                    </span>`}
            </button>`)}
      </div>
    </div>`}renderLobbyChoice(e){return r`<div class="text-sm text-white/70">
      ${d(`scenario_picker.playable_nations`,{count:e.nations.length})}
    </div>`}renderSelected(){let e=this.selected;if(e===null)return null;let{entry:t,download:n}=e,i;return i=n===`loading`?r`<div class="flex items-center gap-2 text-sm text-white/50">
        <div
          class="size-4 shrink-0 rounded-full border-2 border-white/20 border-t-white animate-spin"
        ></div>
        ${d(`scenario_picker.downloading`)}
      </div>`:typeof n==`string`?r`<div class="flex items-center gap-3">
        <div class="flex-1">${this.errorText(n)}</div>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
          data-retry-scenario
          @click=${()=>void this.select(t)}
        >
          ${d(`scenario_picker.retry`)}
        </button>
      </div>`:this.lobby?this.renderLobbyChoice(n):this.renderNations(n),r`<div
      class="flex flex-col gap-3 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4"
      data-selected-scenario
    >
      <div class="flex items-start gap-3">
        ${this.thumbnail(t,`w-28 h-20`)}
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white">${t.name}</div>
          <div class="text-xs text-white/60 whitespace-pre-line">
            ${t.description}
          </div>
        </div>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
          data-scenario-back
          ?disabled=${this.busy}
          @click=${this.back}
        >
          ${d(`common.back`)}
        </button>
      </div>
      ${i}
    </div>`}render(){let e=this.expanded;return r`<div class="w-full">
      <button
        type="button"
        aria-expanded=${e}
        data-scenarios-toggle
        @click=${this.toggle}
        class="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 active:scale-[0.99] ${e?`bg-malibu-blue/20 border-malibu-blue/50`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`}"
      >
        <svg
          class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${e?`rotate-90`:``}"
          viewBox="0 0 12 12"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M4 2l5 4-5 4z" />
        </svg>
        ${d(`scenario_picker.title`)}
      </button>
      ${e?r`<div class="mt-4 flex flex-col gap-4">
              ${this.selected===null?r`<button
                        type="button"
                        class="self-start px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        data-browse-scenarios
                        ?disabled=${this.busy}
                        @click=${this.browse}
                      >
                        ${d(`scenario_picker.browse`)}
                      </button>
                      ${this.workshop===null?null:this.renderWorkshop(this.workshop)}`:this.renderSelected()}
            </div>`:null}
    </div>`}};p([b({type:Boolean})],$.prototype,`busy`,void 0),p([b({type:Boolean})],$.prototype,`lobby`,void 0),p([v()],$.prototype,`expanded`,void 0),p([v()],$.prototype,`subscribed`,void 0),p([v()],$.prototype,`selected`,void 0),p([v()],$.prototype,`nationID`,void 0),p([v()],$.prototype,`brokenThumbs`,void 0),$=p([u(`scenario-picker-panel`)],$);export{je as a,ke as i,Je as n,Xe as r,Ye as t};