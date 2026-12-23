import{$u as e,Ad as t,Cd as n,Gd as r,Id as i,Ii as a,Ld as o,Pi as ee,Td as te,Ud as s,Us as ne,Vd as c,Wd as re,Xo as l,Zr as u,a as d,bd as f,cc as p,cs as m,ds as h,fl as ie,fs as g,gs as _,ms as v,n as y,ps as b,ql as ae,t as oe,us as x,xd as se,ys as S}from"./index-CQNKHKci.js";import"./Difficulties-D-CXtJUF.js";import{t as ce}from"./repeat-DnX0c3Up.js";import{a as le,n as ue,o as de}from"./ScenarioPicker-DtAPbohf.js";import{m as fe,p as pe}from"./GameConfigHelpers-BVlzyo3H.js";var me={[f.Easy]:50,[f.Medium]:75,[f.Hard]:100,[f.Impossible]:125},C=class extends v{constructor(...e){super(...e),this.difficultyKey=``}createRenderRoot(){return this}render(){let e=this.difficultyKey;return me[e]===void 0?_:S`<p data-difficulty-info class="sov-diff-desc">
      ${p(`difficulty.desc_${e.toLowerCase()}`)}
    </p>`}};l([g({type:String})],C.prototype,`difficultyKey`,void 0),C=l([b(`difficulty-info`)],C);var w=class extends v{constructor(...e){super(...e),this.value=0,this.min=0,this.max=400,this.step=1,this.labelKey=``,this.disabledKey=``,this.defaultValue=void 0,this.defaultLabelKey=``,this.isEditing=!1}createRenderRoot(){return this}dispatchValueChange(){this.dispatchEvent(new CustomEvent(`value-changed`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleSliderInput(e){let t=e.target;this.value=t.valueAsNumber}handleSliderChange(e){let t=e.target;this.value=t.valueAsNumber,this.dispatchValueChange()}handleNumberInput(e){let t=e.target.valueAsNumber;isNaN(t)&&(t=this.min),t<this.min&&(t=this.min),t>this.max&&(t=this.max),this.value=t}handleNumberComplete(){this.dispatchValueChange()}handleNumberKeyDown(e){e.key===`Enter`&&(this.isEditing=!1,this.handleNumberComplete())}enableEditing(){this.isEditing=!0,this.updateComplete.then(()=>this.numberInput?.focus())}render(){let e=this.max===this.min?0:(this.value-this.min)/(this.max-this.min)*100;return S`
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
          <span>${this.labelKey?p(this.labelKey):``}</span>
          ${this.isEditing?S`<input
                  type="number"
                  .min=${this.min}
                  .max=${this.max}
                  .valueAsNumber=${this.value}
                  class="w-[60px] bg-black/60 text-white border border-white/20 text-center rounded text-sm p-1 leading-none font-bold font-inherit mt-1 focus:outline-none focus:border-blue-500"
                  @input=${this.handleNumberInput}
                  @blur=${()=>{this.isEditing=!1,this.handleNumberComplete()}}
                  @keydown=${this.handleNumberKeyDown}
                />`:S`<span
                  class="cursor-pointer min-w-[60px] inline-block text-center text-sm font-bold select-none hover:text-white transition-colors mt-1 ${this.value>0?`text-white`:`text-white/60`}"
                  role="button"
                  tabindex="0"
                  @click=${this.enableEditing}
                  @keydown=${e=>{(e.key===`Enter`||e.key===` `)&&(this.enableEditing(),e.preventDefault())}}
                >
                  ${this.value===0&&this.disabledKey?p(this.disabledKey):this.defaultValue!==void 0&&this.value===this.defaultValue&&this.defaultLabelKey?S`${this.value}
                            <span class="text-white/40 uppercase"
                              >(${p(this.defaultLabelKey)})</span
                            >`:this.value}
                </span>`}
        </div>
      </div>
    `}};l([g({type:Number})],w.prototype,`value`,void 0),l([g({type:Number})],w.prototype,`min`,void 0),l([g({type:Number})],w.prototype,`max`,void 0),l([g({type:Number})],w.prototype,`step`,void 0),l([g({type:String})],w.prototype,`labelKey`,void 0),l([g({type:String})],w.prototype,`disabledKey`,void 0),l([g({type:Number})],w.prototype,`defaultValue`,void 0),l([g({type:String})],w.prototype,`defaultLabelKey`,void 0),l([h()],w.prototype,`isEditing`,void 0),l([x(`input[type='number']`)],w.prototype,`numberInput`,void 0),w=l([b(`fluent-slider`)],w);var he=1.340264,ge=-.081106,_e=893e-6,ve=.003796,T=Math.sqrt(3)/2;function E(e,t){let n=Math.asin(T*Math.sin(e*Math.PI/180)),r=n*n,i=r*r*r;return[t*Math.PI/180*Math.cos(n)/(T*(he+3*ge*r+i*(7*_e+9*ve*r))),n*(he+ge*r+i*(_e+ve*r))]}var D=1e3,O=D/2/E(0,180)[0],k=Math.ceil(2*E(90,0)[1]*O);function ye(e,t){let[n,r]=E(e,t);return[D/2+n*O,k/2-r*O]}var A=c.flatMap(e=>{if(e.location===void 0)return[];let[t,n]=ye(e.location.lat,e.location.lon);return[{map:e,x:t,y:n,continental:e.categories.includes(`continental`)}]}).sort((e,t)=>Number(t.continental)-Number(e.continental)),j=A.filter(e=>e.continental),be=new Set(j.filter(e=>j.some(t=>t.y<e.y&&e.y-t.y<30&&Math.abs(t.x-e.x)<60))),M=k/D,N=D/10,P=1.6,F=5,I=null;function xe(){return I??=fetch(m(`images/AtlasMap.svg`)).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.text()}).then(e=>{let t=new DOMParser().parseFromString(e,`image/svg+xml`),n=e=>t.getElementById(e)?.getAttribute(`d`)??``,r={sphere:n(`sphere`),land:n(`land`)};if(!r.sphere||!r.land)throw Error(`AtlasMap.svg is missing the sphere or land path`);return r}).catch(e=>{throw I=null,e}),I}var L=class extends v{constructor(...e){super(...e),this.selectedMap=d,this.useRandomMap=!1,this.paths={sphere:``,land:``},this.view={x:0,y:0,width:D},this.hovered=null,this.stats=new Map,this.revealDetails=!1,this.pointers=new Map,this.dragDistance=0}createRenderRoot(){return this}updated(e){this.revealDetails&&(e.has(`revealDetails`)||e.has(`stats`))&&this.querySelector(`[role="tooltip"]`)?.scrollIntoView({block:`nearest`})}connectedCallback(){super.connectedCallback(),xe().then(e=>this.paths=e).catch(e=>console.warn(`Failed to load the atlas map:`,e))}get zoomed(){return this.view.width<D}setView(e,t,n){let r=n*M;this.view={x:Math.min(D-n,Math.max(0,e)),y:Math.min(k-r,Math.max(0,t)),width:n}}zoomTo(e,t=.5,n=.5){let{x:r,y:i,width:a}=this.view,o=Math.min(D,Math.max(N,e));this.setView(r+t*(a-o),i+n*(a-o)*M,o)}frameFraction(e,t){let n=this.frame.getBoundingClientRect();return[(e-n.left)/n.width,(t-n.top)/n.height]}handleWheel(e){if(e.deltaY>0&&!this.zoomed||e.deltaY<0&&this.view.width<=N)return;e.preventDefault();let t=e.deltaY*(e.deltaMode===1?16:1);this.zoomTo(this.view.width*Math.exp(Math.max(-100,Math.min(100,t))/250),...this.frameFraction(e.clientX,e.clientY))}handlePointerDown(e){e.pointerType===`mouse`&&e.button!==0||(e.pointerType===`touch`&&!this.isOnPin(e)&&(this.hovered=null),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1&&(this.dragDistance=0))}handlePointerMove(e){let t=this.pointers.get(e.pointerId);if(t===void 0)return;let n=[...this.pointers].filter(([t])=>t!==e.pointerId);if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),n.length===0){let n=e.clientX-t.x,r=e.clientY-t.y;if(this.dragDistance+=Math.abs(n)+Math.abs(r),this.dragDistance<=F)return;this.frame.hasPointerCapture(e.pointerId)||(this.frame.setPointerCapture(e.pointerId),this.hovered=null);let i=this.view.width/this.frame.clientWidth;this.setView(this.view.x-n*i,this.view.y-r*i,this.view.width);return}let r=n[0][1],i=Math.hypot(t.x-r.x,t.y-r.y),a=Math.hypot(e.clientX-r.x,e.clientY-r.y);this.dragDistance=1/0,this.hovered=null,i>0&&a>0&&this.zoomTo(this.view.width*i/a,...this.frameFraction((e.clientX+r.x)/2,(e.clientY+r.y)/2))}handlePointerUp(e){this.pointers.delete(e.pointerId)}isOnPin(e){return e.target.closest(`[data-atlas-pin]`)!==null}hover(e){this.hovered=e,this.revealDetails=!1;let t=e.map.type;this.stats.has(t)||ee(t).then(e=>{this.stats=new Map(this.stats).set(t,pe(e))}).catch(e=>console.warn(`Failed to load map stats:`,e))}selectPin(e){this.dragDistance>F||(this.hover(e),this.revealDetails=!0,this.onSelectMap?.(e.map.type))}position(e){return[(e.x-this.view.x)/this.view.width*100,(e.y-this.view.y)/(this.view.width*M)*100]}renderPin(e){let[t,n]=this.position(e);if(t<-2||t>102||n<-2||n>102)return _;let r=!this.useRandomMap&&e.map.type===this.selectedMap,i=p(e.map.translationKey);return S`<button
      type="button"
      tabindex="-1"
      data-atlas-pin=${e.map.id}
      aria-label=${i}
      aria-pressed=${r}
      class="group/pin absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center ${r?`z-10`:``}"
      style="left: ${t}%; top: ${n}%"
      @pointerenter=${()=>this.hover(e)}
      @pointerleave=${t=>{t.pointerType!==`touch`&&this.hovered===e&&(this.hovered=null)}}
      @click=${()=>this.selectPin(e)}
    >
      ${e.continental?S`<span
              class="flex h-4 w-4 items-center justify-center rounded-full border-2 bg-black/40 transition-transform duration-150 group-hover/pin:scale-125 ${r?`border-cyber-yellow shadow-[0_0_10px_rgba(255,215,0,0.7)]`:`border-aquarius`}"
            >
              <span
                class="h-1.5 w-1.5 rounded-full ${r?`bg-cyber-yellow`:`bg-aquarius`}"
              ></span>
            </span>`:S`<span
              class="rounded-full ring-2 ring-black/50 transition-transform duration-150 group-hover/pin:scale-150 ${r?`h-3.5 w-3.5 bg-cyber-yellow shadow-[0_0_10px_rgba(255,215,0,0.8)]`:`h-2.5 w-2.5 bg-emerald-400`}"
            ></span>`}
    </button>`}renderContinentLabel(e){let[t,n]=this.position(e);return t<0||t>100||n<0||n>100?_:S`<span
      class="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap text-[11px] font-bold text-aquarius [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]"
      style="left: ${t}%; ${be.has(e)?`top: calc(${n}% + 10px)`:`bottom: calc(${100-n}% + 10px)`}"
    >
      ${p(e.map.translationKey)}
    </span>`}renderTooltip(){let e=this.hovered;if(e===null)return _;let[t,n]=this.position(e),r=Math.max(0,Math.min(100,t)),i=Math.max(0,Math.min(100,n));return S`<div
      class="pointer-events-none mt-2 @lg:absolute @lg:inset-y-1 @lg:z-30 @lg:mt-0 @lg:flex @lg:w-56 @lg:flex-col"
      style=${r<50?`left: calc(${r}% + 16px)`:`right: calc(${100-r}% + 16px)`}
    >
      <div style="flex-grow: ${i}"></div>
      <div
        role="tooltip"
        class="flex shrink-0 flex-col gap-1 rounded-lg border border-white/10 bg-zinc-900/95 p-2 text-xs text-white/90 shadow-xl"
      >
        <div class="flex items-center gap-2 @lg:flex-col @lg:items-stretch">
          <img
            src=${a.getMapData(e.map.type).webpPath}
            alt=""
            draggable="false"
            class="aspect-[2/1] w-24 shrink-0 rounded-md bg-black/30 object-contain @lg:mb-1 @lg:w-full"
          />
          <div class="text-sm font-bold uppercase tracking-wider text-white">
            ${p(e.map.translationKey)}
          </div>
        </div>
        ${fe(e.map,this.stats.get(e.map.type))}
      </div>
      <div style="flex-grow: ${100-i}"></div>
    </div>`}renderControls(){let e=`flex h-8 w-8 items-center justify-center text-lg font-bold text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent`;return S`<div
      class="absolute right-2 top-2 z-20 flex flex-col overflow-hidden rounded-lg border border-white/10 bg-black/50 backdrop-blur-sm"
      @pointerdown=${e=>e.stopPropagation()}
    >
      <button
        type="button"
        class=${e}
        aria-label=${p(`map_component.zoom_in`)}
        title=${p(`map_component.zoom_in`)}
        ?disabled=${this.view.width<=N}
        @click=${()=>this.zoomTo(this.view.width/P)}
      >
        +
      </button>
      <button
        type="button"
        class=${e}
        aria-label=${p(`map_component.zoom_out`)}
        title=${p(`map_component.zoom_out`)}
        ?disabled=${!this.zoomed}
        @click=${()=>this.zoomTo(this.view.width*P)}
      >
        −
      </button>
      ${this.zoomed?S`<button
              type="button"
              class=${e}
              aria-label=${p(`map_component.atlas_reset`)}
              title=${p(`map_component.atlas_reset`)}
              @click=${()=>this.setView(0,0,D)}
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
            </button>`:_}
    </div>`}renderLegend(){return S`<div
      class="pointer-events-none absolute bottom-2 left-2 z-20 flex items-center gap-3 rounded-lg bg-black/50 px-2.5 py-1.5 text-[11px] text-white/70 backdrop-blur-sm"
    >
      <span class="flex items-center gap-1.5">
        <span
          class="h-3 w-3 rounded-full border-2 border-aquarius bg-black/40"
        ></span>
        ${p(`map_component.atlas_continental`)}
      </span>
      <span class="flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
        ${p(`map_component.atlas_regional`)}
      </span>
    </div>`}render(){let{x:e,y:t,width:n}=this.view;return S`<div class="@container relative">
      <div
        data-atlas-frame
        class="relative w-full select-none overflow-hidden rounded-xl border border-white/10 bg-slate-950/60 ${this.zoomed?`cursor-grab active:cursor-grabbing`:``}"
        style="aspect-ratio: ${D} / ${k}; touch-action: ${this.zoomed?`none`:`pan-y`}"
        @wheel=${{handleEvent:e=>this.handleWheel(e),passive:!1}}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @pointerup=${this.handlePointerUp}
        @pointercancel=${this.handlePointerUp}
        @pointerleave=${this.handlePointerUp}
      >
        <svg
          class="absolute inset-0 h-full w-full ${this.paths.land?``:`animate-pulse`}"
          viewBox="${e} ${t} ${n} ${n*M}"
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
        ${j.map(e=>this.renderContinentLabel(e))}
        ${A.map(e=>this.renderPin(e))} ${this.renderControls()}
        ${this.renderLegend()}
      </div>
      ${this.renderTooltip()}
    </div>`}};l([g({type:String})],L.prototype,`selectedMap`,void 0),l([g({type:Boolean})],L.prototype,`useRandomMap`,void 0),l([g({attribute:!1})],L.prototype,`onSelectMap`,void 0),l([h()],L.prototype,`paths`,void 0),l([h()],L.prototype,`view`,void 0),l([h()],L.prototype,`hovered`,void 0),l([h()],L.prototype,`stats`,void 0),l([h()],L.prototype,`revealDetails`,void 0),l([x(`[data-atlas-frame]`)],L.prototype,`frame`,void 0),L=l([b(`atlas-map`)],L);var Se=`map-favorites`,Ce=new Set(Object.values(s));function we(){try{let e=localStorage.getItem(Se);if(e===null)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>typeof e==`string`&&Ce.has(e)):[]}catch(e){return console.warn(`Failed to read favorite maps from localStorage:`,e),[]}}function Te(e){let t=we(),n=t.indexOf(e);n>=0?t.splice(n,1):t.push(e);try{localStorage.setItem(Se,JSON.stringify(t))}catch(e){console.warn(`Failed to save favorite maps to localStorage:`,e)}return t}function Ee(e,t=``){return S`<svg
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
  </svg>`}var De=`url('data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20480%22%20width%3D%2248%22%20height%3D%2248%22%3E%3Cpath%20fill%3D%22%23fff%22%20fill-rule%3D%22evenodd%22%20d%3D%22M116%2035l-3%201-2%201-2%203-2%203%200%202-1%203%201%203%200%202%2067%20115%2053-89-23-39-3-3-4-2-2-1-3%200-72%200zM373%2053l1-4%200-3-1-2-1-3-2-2-2-2-2-2-4-1-2%200-72%200-4%200-4%202-2%202-2%203-73%20122%207-2%208-1%2011-2%2011%200%2011%200%2010%201%208%202%2011%202%2011%203%2013%206%2068-117zM372%20305l-1-9-1-7-3-10-2-8-3-7-4-9-3-7-5-7-6-8-4-6-6-6-7-7-7-5-6-4-8-6-8-4-7-3-9-3-8-3-8-1-9-2-8-1-9%200-9%200-8%201-8%201-10%203-7%202-8%203-9%204-7%203-7%205-8%206-6%205-6%205-7%207-4%206-5%207-6%208-3%207-4%208-3%209-2%207-2%209-2%209-1%209%200%208%200%209%201%209%201%207%203%2010%202%208%203%207%204%209%203%207%205%207%206%208%205%206%205%206%207%207%207%205%206%204%208%206%207%203%208%204%209%203%207%202%209%202%209%202%209%201%208%200%209%200%208-1%208-1%2010-3%208-2%207-3%209-4%207-3%207-5%208-6%206-4%206-6%207-7%205-7%204-6%206-8%204-8%203-7%203-9%203-8%201-8%202-9%201-9%200-8zM260%20291l41%203%202%201%202%202%200%202-1%202-32%2028%209%2040%200%201%200%202-1%201-2%201-1%200-1-1-36-21-36%2021-2%201-2-1-1-2%200-2%209-40-32-28%200-1-1-1%200-2%201-1%201-1%202-1%2041-3%2016-39%202-1%202-1%202%201%202%201z%22%2F%3E%3C%2Fsvg%3E%0A') no-repeat center / contain`,Oe=[f.Easy,f.Medium,f.Hard,f.Impossible],ke={[f.Easy]:`var(--medal-easy)`,[f.Medium]:`var(--medal-medium)`,[f.Hard]:`var(--medal-hard)`,[f.Impossible]:`var(--medal-impossible)`};function Ae(e,t=`w-5 h-5`,n=!0){return S`<div
    class="${t} ${n?`opacity-100`:`opacity-25`}"
    style="background-color:${ke[e]}; mask:${De}; -webkit-mask:${De};"
    title=${p(`difficulty.${e.toLowerCase()}`)}
  ></div>`}var R=class extends v{constructor(...e){super(...e),this.mapKey=``,this.selected=!1,this.translation=``,this.showMedals=!1,this.favorite=!1,this.wins=new Set,this.mapWebpPath=null,this.mapName=null,this.isLoading=!0,this.hasNations=!0,this.observer=null,this.dataLoaded=!1}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.observer=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&!this.dataLoaded&&(this.dataLoaded=!0,this.loadMapData(),this.observer?.disconnect())},{rootMargin:`200px`}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),this.observer=null,super.disconnectedCallback()}updated(e){let t=e.get(`mapKey`);e.has(`mapKey`)&&t!==void 0&&t!==this.mapKey&&this.dataLoaded&&this.loadMapData()}async loadMapData(){if(this.mapKey)try{this.isLoading=!0,this.stats=void 0;let e=s[this.mapKey];this.mapWebpPath=a.getMapData(e).webpPath;let t=await ee(e);this.mapName=t.name,this.stats=pe(t),this.hasNations=Array.isArray(t.nations)&&t.nations.length>0}catch(e){console.warn(`Failed to load map data:`,e)}finally{this.isLoading=!1}}handleKeydown(e){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.target.click())}preventImageDrag(e){e.preventDefault()}handleToggleFavorite(e){e.stopPropagation(),e.preventDefault(),this.onToggleFavorite?.()}renderFavoriteButton(){return this.onToggleFavorite?S`<button
      type="button"
      @click=${this.handleToggleFavorite}
      @keydown=${e=>e.stopPropagation()}
      aria-pressed=${this.favorite}
      aria-label=${p(this.favorite?`map_component.unfavorite`:`map_component.favorite`)}
      title=${p(this.favorite?`map_component.unfavorite`:`map_component.favorite`)}
      class="absolute top-1.5 right-1.5 w-7 h-7 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm transition-all duration-200 active:scale-90 ${this.favorite?`opacity-100 text-cyber-yellow`:`opacity-0 group-hover:opacity-100 text-white hover:text-cyber-yellow`}"
    >
      ${Ee(this.favorite,`w-4 h-4`)}
    </button>`:null}render(){return S`
      <div
        role="button"
        tabindex="0"
        aria-selected="${this.selected}"
        aria-label="${this.translation??this.mapName??this.mapKey}"
        @keydown="${this.handleKeydown}"
        class="relative w-full h-full p-3 flex flex-col items-center justify-between cursor-pointer gap-3 group hover:z-10 focus-within:z-10 da-card ${this.selected?`is-sel`:``}"
      >
        ${this.isLoading?S`<div
                class="w-full aspect-[2/1] text-white/40 transition-transform duration-200 rounded-lg bg-black/20 text-xs font-bold uppercase tracking-wider flex items-center justify-center animate-pulse"
              >
                ${p(`common.loading`)}
              </div>`:this.mapWebpPath?S`<div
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
                </div>`:S`<div
                  class="w-full aspect-[2/1] text-red-400 transition-transform duration-200 rounded-lg bg-red-500/10 text-xs font-bold uppercase tracking-wider flex items-center justify-center"
                >
                  ${p(`map_component.error`)}
                </div>`}
        ${this.showMedals&&this.hasNations?S`<div class="flex gap-1 justify-center w-full">
                ${this.renderMedals()}
              </div>`:null}
        <div
          class="text-xs font-bold text-white uppercase tracking-wider text-center leading-tight break-words hyphens-auto"
        >
          ${this.translation||this.mapName}
        </div>
        <map-details
          class="contents"
          .map=${r.find(e=>e.id===this.mapKey)}
          .stats=${this.stats}
        ></map-details>
      </div>
    `}renderMedals(){let e=this.readWins();return Oe.map(t=>Ae(t,`w-5 h-5`,e.has(t)))}readWins(){return this.wins??new Set}};l([g({type:String})],R.prototype,`mapKey`,void 0),l([g({type:Boolean})],R.prototype,`selected`,void 0),l([g({type:String})],R.prototype,`translation`,void 0),l([g({type:Boolean})],R.prototype,`showMedals`,void 0),l([g({type:Boolean})],R.prototype,`favorite`,void 0),l([g({attribute:!1})],R.prototype,`wins`,void 0),l([g({attribute:!1})],R.prototype,`onToggleFavorite`,void 0),l([h()],R.prototype,`mapWebpPath`,void 0),l([h()],R.prototype,`mapName`,void 0),l([h()],R.prototype,`isLoading`,void 0),l([h()],R.prototype,`hasNations`,void 0),l([h()],R.prototype,`stats`,void 0),R=l([b(`map-display`)],R);var je=m(`images/RandomMap.webp`),z=c.filter(e=>e.categories.includes(`featured`)).sort((e,t)=>(e.featuredRank??2**53-1)-(t.featuredRank??2**53-1));function Me(e){return c.filter(t=>t.categories.includes(e))}var B=class extends v{constructor(...e){super(...e),this.selectedMap=d,this.useRandomMap=!1,this.showMedals=!1,this.randomMapDivider=!1,this.searchQuery=``,this.mapWins=new Map,this.activeTab=`featured`,this.expandedCategories=new Set,this.favorites=we(),this.handleSelectRandomMap=()=>{this.onSelectRandom?.()}}createRenderRoot(){return this}willUpdate(e){e.has(`selectedMap`)&&this.selectedMap===`Custom`&&this.customTab!==void 0&&(this.activeTab=`custom`)}showCustomTab(){this.customTab!==void 0&&(this.activeTab=`custom`)}handleToggleFavorite(e){this.favorites=Te(e)}handleMapSelection(e){this.onSelectMap?.(e)}toggleCategory(e){let t=new Set(this.expandedCategories);t.has(e)?t.delete(e):t.add(e),this.expandedCategories=t}get allCategories(){return re.filter(e=>e!==`featured`)}toggleExpandAll(){this.expandedCategories=this.expandedCategories.size>0?new Set:new Set(this.allCategories)}preventImageDrag(e){e.preventDefault()}get filteredMaps(){if(!this.searchQuery.trim())return[];let e=this.searchQuery.trim().toLowerCase();return c.filter(t=>{let n=p(t.translationKey).toLowerCase(),r=t.id.toLowerCase();return n.includes(e)||r.includes(e)})}getWins(e){return this.mapWins?.get(e)??new Set}renderMapCard(e){return S`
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
          .translation=${p(e.translationKey)}
        ></map-display>
      </div>
    `}renderMapGrid(e){return S`<div
      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
    >
      ${ce(e,e=>e.id,e=>this.renderMapCard(e))}
    </div>`}renderSectionHeading(e){return S`<h4
      class="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 pl-2"
    >
      ${e}
    </h4>`}renderCategoryBar(e,t){let n=this.expandedCategories.has(e);return S`<div class="w-full">
      <button
        type="button"
        aria-expanded=${n}
        @click=${()=>this.toggleCategory(e)}
        class="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all duration-200 active:scale-[0.99] ${n?`bg-malibu-blue/20 border-malibu-blue/50`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`}"
      >
        <span
          class="flex items-center gap-3 text-sm font-bold text-white uppercase tracking-wider"
        >
          <of-icon
            name="chevron-right"
            class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${n?`rotate-90`:``}"
          ></of-icon>
          ${p(`map_categories.${e}`)}
        </span>
        <span class="text-xs font-bold text-white/40">${t.length}</span>
      </button>
      ${n?S`<div class="mt-4">${this.renderMapGrid(t)}</div>`:null}
    </div>`}renderFeaturedTab(){let e=z,t=r.find(e=>e.type===this.selectedMap);return!this.useRandomMap&&t!==void 0&&!z.includes(t)&&(e=[t,...z]),S`<div class="w-full">
      ${this.renderSectionHeading(p(`map_categories.featured`))}
      ${this.renderMapGrid(e)}
    </div>`}renderAllTab(){return S`<div class="space-y-3">
      ${this.allCategories.map(e=>this.renderCategoryBar(e,Me(e)))}
    </div>`}renderExpandToggle(){let e=this.expandedCategories.size>0;return S`<div
      class="shrink-0 rounded-xl border border-white/10 bg-black/20 p-1"
    >
      <button
        type="button"
        aria-expanded=${e}
        title=${p(e?`common.collapse_all`:`common.expand_all`)}
        @click=${()=>this.toggleExpandAll()}
        class="h-full flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white transition-all active:scale-95"
      >
        <of-icon
          name="chevron-down"
          class="w-3 h-3 shrink-0 transition-transform duration-200 ${e?`rotate-180`:``}"
        ></of-icon>
        <span class="hidden sm:inline">
          ${p(e?`common.collapse_all`:`common.expand_all`)}
        </span>
      </button>
    </div>`}renderFavoritesTab(){if(this.favorites.length===0)return S`<div
        class="w-full flex flex-col items-center justify-center gap-3 py-12 px-4 text-center rounded-xl border border-dashed border-white/10 bg-black/20"
      >
        <div class="text-white/30">${Ee(!1,`w-8 h-8`)}</div>
        <p class="text-sm text-white/50 leading-relaxed max-w-xs">
          ${p(`map_component.favorites_empty`)}
        </p>
      </div>`;let e=this.favorites.map(e=>r.find(t=>t.type===e)).filter(e=>e!==void 0);return S`<div class="w-full">
      ${this.renderSectionHeading(p(`map_categories.favorites`))}
      ${this.renderMapGrid(e)}
    </div>`}renderAtlasTab(){return S`<atlas-map
      class="block"
      .selectedMap=${this.selectedMap}
      .useRandomMap=${this.useRandomMap}
      .onSelectMap=${e=>this.handleMapSelection(e)}
    ></atlas-map>`}renderActiveTab(){switch(this.activeTab){case`all`:return this.renderAllTab();case`atlas`:return this.renderAtlasTab();case`favorites`:return this.renderFavoritesTab();case`custom`:return this.customTab===void 0?this.renderFeaturedTab():this.customTab;default:return this.renderFeaturedTab()}}renderSearchResults(){let e=this.filteredMaps;return e.length===0?S`<div
        class="w-full flex flex-col items-center justify-center gap-3 py-12 px-4 text-center rounded-xl border border-dashed border-white/10 bg-black/20"
      >
        <of-icon name="search" class="w-8 h-8 text-white/30"></of-icon>
        <p class="text-sm text-white/50 leading-relaxed max-w-xs">
          ${p(`map_component.no_results`)}
        </p>
      </div>`:S`<div class="w-full">
      ${this.renderSectionHeading(`${p(`map_component.search_results`)} (${e.length})`)}
      ${this.renderMapGrid(e)}
    </div>`}renderTabButton(e,t){let n=this.activeTab===e;return S`<button
      type="button"
      role="tab"
      aria-selected=${n}
      class="min-w-0 truncate px-1 sm:px-3 py-2 rounded-lg text-xs font-bold uppercase sm:tracking-wider transition-all active:scale-95 ${n?`bg-malibu-blue/20 text-white shadow-[var(--shadow-malibu-blue-soft)]`:`text-white/60 hover:text-white`}"
      @click=${()=>this.activeTab=e}
    >
      ${t}
    </button>`}render(){if(y&&this.activeTab!==`custom`)return this.renderMapGrid(oe.map(e=>r.find(t=>t.type===e)).filter(e=>e!==void 0));let e=this.searchQuery.trim().length>0;return S`
      <div class="space-y-8">
        <div class="w-full flex items-center gap-2">
          ${e?null:S`<div
                    role="tablist"
                    aria-label="${p(`map.map`)}"
                    class="flex-1 grid ${this.customTab===void 0?`grid-cols-4`:`grid-cols-5`} gap-1 sm:gap-2 rounded-xl border border-white/10 bg-black/20 p-1"
                  >
                    ${this.renderTabButton(`featured`,p(`map.featured`))}
                    ${this.renderTabButton(`all`,p(`map.all`))}
                    ${this.renderTabButton(`atlas`,p(`map.atlas`))}
                    ${this.renderTabButton(`favorites`,p(`map.favorites`))}
                    ${this.customTab===void 0?null:this.renderTabButton(`custom`,p(`custom_maps.tab`))}
                  </div>
                  ${this.activeTab===`all`?this.renderExpandToggle():null}`}
        </div>
        ${e?this.renderSearchResults():this.renderActiveTab()}
        <div
          class="w-full ${this.randomMapDivider?`pt-4 border-t border-white/5`:``}"
        >
          ${this.renderSectionHeading(p(`map_categories.special`))}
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
                  src=${je}
                  alt=${p(`map.random`)}
                  draggable="false"
                  @dragstart=${this.preventImageDrag}
                  class="w-full h-full object-cover ${this.useRandomMap?`opacity-100`:`opacity-80`} group-hover:opacity-100 transition-opacity duration-200"
                />
              </div>
              <div
                class="text-xs font-bold text-white uppercase tracking-wider text-center leading-tight break-words hyphens-auto"
              >
                ${p(`map.random`)}
              </div>
            </button>
          </div>
        </div>
      </div>
    `}};l([g({type:String})],B.prototype,`selectedMap`,void 0),l([g({type:Boolean})],B.prototype,`useRandomMap`,void 0),l([g({type:Boolean})],B.prototype,`showMedals`,void 0),l([g({type:Boolean})],B.prototype,`randomMapDivider`,void 0),l([g({type:String})],B.prototype,`searchQuery`,void 0),l([g({attribute:!1})],B.prototype,`mapWins`,void 0),l([g({attribute:!1})],B.prototype,`onSelectMap`,void 0),l([g({attribute:!1})],B.prototype,`onSelectRandom`,void 0),l([g({attribute:!1})],B.prototype,`customTab`,void 0),l([h()],B.prototype,`activeTab`,void 0),l([h()],B.prototype,`expandedCategories`,void 0),l([h()],B.prototype,`favorites`,void 0),B=l([b(`map-picker`)],B);var Ne=`da-card is-sel`,V=`da-card is-on`,H=`da-card`,Pe=`w-full da-card is-disabled`;function U(e,t=``,n=!1){return`w-full cursor-pointer ${t} ${e?n?V:Ne:H}`}var W=`text-xs uppercase font-bold tracking-wider leading-tight break-words hyphens-auto`,Fe=Object.entries(f).filter(([e])=>isNaN(Number(e))),Ie=[2,3,4,5,6,7,t,i,se,te];function G(e){return e?`text-white`:`text-white/60`}function Le(e,t,n,r){return S`
    <button
      class="${U(t,r,!0)} flex items-center justify-center"
      @click=${n}
    >
      <span class="${W} ${G(t)}">
        ${e}
      </span>
    </button>
  `}function K(e,t,n,r,i,a=`space-y-6`,o){return S`
    <section class=${a}>
      ${ze(e,t,n,r,o)}
      ${i}
    </section>
  `}var Re=[{type:o.City,translationKey:`unit_type.city`},{type:o.DefensePost,translationKey:`unit_type.defense_post`},{type:o.Port,translationKey:`unit_type.port`},{type:o.Warship,translationKey:`unit_type.warship`},{type:o.TransportShip,translationKey:`unit_type.boat`},{type:o.MissileSilo,translationKey:`unit_type.missile_silo`},{type:o.SAMLauncher,translationKey:`unit_type.sam_launcher`},{type:o.AtomBomb,translationKey:`unit_type.atom_bomb`},{type:o.HydrogenBomb,translationKey:`unit_type.hydrogen_bomb`},{type:o.MIRV,translationKey:`unit_type.mirv`},{type:o.EmpMissile,translationKey:`unit_type.emp_missile`},{type:o.MilitaryBridge,translationKey:`unit_type.military_bridge`},{type:o.Factory,translationKey:`unit_type.factory`}];function ze(e,t,n,r,i){return S`
    <div
      class="sn-section-head flex items-center gap-4 pb-2 border-b border-white/10"
    >
      <div
        class="sn-section-icon w-8 h-8 rounded-lg flex items-center justify-center ${n} ${t}"
      >
        <of-icon name=${e} size="16"></of-icon>
      </div>
      <h3 class="text-lg font-bold text-white uppercase tracking-wider">
        ${p(r)}
      </h3>
      ${i?S`<div class="ml-auto">${i}</div>`:null}
    </div>
  `}var q=class extends v{constructor(...e){super(...e),this.sectionGapClass=`space-y-6`,this.locked=!1,this.mapSearchQuery=``,this.advancedExpanded=!1,this.toggleAdvanced=()=>{this.advancedExpanded=!this.advancedExpanded},this.handleMapSearchInput=e=>{let t=e.target;this.mapSearchQuery=t.value},this.clearMapSearch=()=>{this.mapSearchQuery=``},this.handleSelectMap=e=>{this.emit(`map-selected`,{map:e})},this.handleSelectRandom=()=>{this.emit(`random-map-selected`,{})},this.handleDifficultySelect=e=>{this.emit(`difficulty-selected`,{difficulty:e})},this.handleDoomsdayClockSpeedChange=e=>{let t=e.target.value;this.emit(`doomsday-clock-speed-selected`,{speed:t})},this.handleGameModeSelect=e=>{this.emit(`game-mode-selected`,{mode:e})},this.handleTeamCountSelect=e=>{this.emit(`team-count-selected`,{count:e})},this.handleOptionToggle=e=>{this.emit(`option-toggle-changed`,{labelKey:e.labelKey,checked:!e.checked})},this.handleBotsChanged=e=>{let t=e;this.emit(`bots-changed`,t.detail)},this.handleNationsChanged=e=>{let t=e;this.emit(`nations-changed`,t.detail)},this.handleHostCheatToggle=e=>{this.emit(`host-cheat-toggle-changed`,{labelKey:e.labelKey,checked:!e.checked})},this.handleUnitToggle=(e,t)=>{this.emit(`unit-toggle-changed`,{unit:e,checked:t})}}createRenderRoot(){return this}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}renderAdvancedToggle(){let e=this.advancedExpanded;return S`<button
      type="button"
      aria-expanded=${e}
      data-advanced-settings-toggle
      @click=${this.toggleAdvanced}
      class="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 active:scale-[0.99] ${e?V:H}"
    >
      <of-icon
        name="chevron-right"
        size="13"
        class="transition-transform duration-200 ${e?`rotate-90`:``}"
      ></of-icon>
      ${p(`game_settings.advanced_settings`)}
    </button>`}showCustomMap(){this.mapSearchQuery=``,this.querySelector(`map-picker`)?.showCustomTab()}maxNations(e){return e!==void 0&&e>0?e:400}renderOptionToggle(e){return e.hidden?S``:e.doomsdayClockSpeed===void 0?Le(p(e.labelKey),e.checked,()=>this.handleOptionToggle(e),`p-4 text-center`):this.renderDoomsdayClockToggle(e)}renderDoomsdayClockToggle(e){let t=e.doomsdayClockSpeed;return S`
      <div
        class="${U(e.checked,`p-4 flex flex-col items-center justify-center gap-2 text-center`,!0)}"
        @click=${()=>this.handleOptionToggle(e)}
      >
        <span class="${W} ${G(e.checked)}">
          ${p(e.labelKey)}
        </span>
        ${e.checked?S`
                <select
                  class="bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-white text-xs"
                  @click=${e=>e.stopPropagation()}
                  @change=${this.handleDoomsdayClockSpeedChange}
                >
                  ${ae.map(e=>S`
                      <option value=${e} ?selected=${t===e}>
                        ${p(`doomsday_clock_speed.${e}`)}
                      </option>
                    `)}
                </select>
              `:_}
      </div>
    `}renderUnitTypeOptions(e){return Re.map(({type:t,translationKey:n})=>{let r=!e.includes(t);return S`
        <button
          class="${U(r,`p-4 text-center`,!0)}"
          aria-pressed=${r}
          @click=${()=>this.handleUnitToggle(t,r)}
        >
          <span class="${W} ${G(r)}">
            ${p(n)}
          </span>
        </button>
      `})}renderMapSearchInput(){return S`<div class="relative ${y?`hidden`:``}">
      <input
        type="text"
        placeholder="${p(`map_component.search_maps`)}"
        .value=${this.mapSearchQuery}
        @input=${this.handleMapSearchInput}
        class="w-48 px-3 py-1.5 pl-8 pr-7 rounded-lg text-sm bg-transparent border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-malibu-blue/50 transition-all"
      />
      <of-icon
        name="search"
        class="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40"
      ></of-icon>
      ${this.mapSearchQuery?S`<button
              type="button"
              @click=${this.clearMapSearch}
              class="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all"
            >
              <of-icon name="close" class="w-3 h-3"></of-icon>
            </button>`:null}
    </div>`}render(){if(!this.settings)return _;let t=this.settings,r=`${this.sectionGapClass} ${this.locked?`opacity-60`:``}`;return S`
      <div class=${this.sectionGapClass}>
        <div class=${r} ?inert=${this.locked}>
          ${K(`map`,`text-aquarius`,`bg-malibu-blue/20`,`map.map`,S`<map-picker
              .selectedMap=${t.map.selected}
              .useRandomMap=${t.map.useRandom}
              .randomMapDivider=${t.map.randomMapDivider??!1}
              .showMedals=${t.map.showMedals??!1}
              .mapWins=${t.map.mapWins??new Map}
              .onSelectMap=${this.handleSelectMap}
              .onSelectRandom=${this.handleSelectRandom}
              .customTab=${t.map.customTab}
              .searchQuery=${this.mapSearchQuery}
            ></map-picker>`,void 0,this.renderMapSearchInput())}
          ${K(`gauge`,`text-green-400`,`bg-green-500/20`,`difficulty.difficulty`,S`
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                ${Fe.map(([e,n])=>{let r=t.difficulty.selected===n,i=t.difficulty.disabled;return S`
                    <div class="group/difficulty-card relative">
                      <button
                        ?disabled=${i}
                        @click=${()=>!i&&this.handleDifficultySelect(n)}
                        class="${i?`${Pe} flex flex-col items-center p-4 gap-3 h-full`:U(r,`flex flex-col items-center p-4 gap-3 h-full`)}"
                      >
                        <difficulty-display
                          .difficultyKey=${e}
                          class="transform scale-125 origin-center ${i?`pointer-events-none`:``}"
                        ></difficulty-display>
                        <span
                          class="${W} text-center mt-1 text-white"
                        >
                          ${p(`difficulty.${e.toLowerCase()}`)}
                        </span>
                        <difficulty-info
                          .difficultyKey=${e}
                        ></difficulty-info>
                      </button>
                    </div>
                  `})}
              </div>
            `)}
          ${t.gameMode.hidden?_:K(`team`,`text-purple-400`,`bg-purple-500/20`,`host_modal.mode`,S`
                    <div class="grid grid-cols-2 gap-4">
                      ${[n.FFA,n.Team].map(e=>S`
                          <button
                            class="${U(t.gameMode.selected===e,`py-6 text-center`)}"
                            @click=${()=>this.handleGameModeSelect(e)}
                          >
                            <span
                              class="text-sm font-bold text-white uppercase tracking-widest"
                            >
                              ${e===n.FFA?p(`game_mode.ffa`):p(`game_mode.teams`)}
                            </span>
                          </button>
                        `)}
                    </div>
                  `)}
          ${t.gameMode.selected===n.FFA?_:S`
                  <section class="space-y-6">
                    <div
                      class="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 pl-2"
                    >
                      ${p(`host_modal.team_count`)}
                    </div>
                    <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
                      ${Ie.map(e=>S`
                          <button
                            class="${U(t.teamCount.selected===e,`px-4 py-3 text-center`)}"
                            @click=${()=>this.handleTeamCountSelect(e)}
                          >
                            <span class="${W} text-white">
                              ${typeof e==`string`?p(e===`Humans Vs Nations`?`public_lobby.teams_hvn`:`host_modal.teams_${e}`):p(`public_lobby.teams`,{num:e})}
                            </span>
                          </button>
                        `)}
                    </div>
                  </section>
                `}
        </div>
        ${this.renderAdvancedToggle()}
        ${this.advancedExpanded?S`<div class=${r} ?inert=${this.locked}>
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div
                    class="col-span-2 rounded-xl p-4 flex flex-col justify-center border transition-all duration-200 ${t.options.bots.value>0?V:H}"
                  >
                    <fluent-slider
                      min="0"
                      max=${e}
                      step="1"
                      .value=${t.options.bots.value}
                      labelKey=${t.options.bots.labelKey}
                      disabledKey=${t.options.bots.disabledKey}
                      @value-changed=${this.handleBotsChanged}
                    ></fluent-slider>
                    <div role="status" aria-live="polite">
                      ${t.options.bots.value>400?S`<p
                              class="mt-2 text-xs text-amber-300 text-center"
                            >
                              ${p(`game_settings.bots_high_warning`)}
                            </p>`:_}
                    </div>
                  </div>

                  ${t.options.nations&&!t.options.nations.hidden?S`<div
                          class="col-span-2 rounded-xl p-4 flex flex-col justify-center border transition-all duration-200 ${t.options.nations.value>0?V:H}"
                        >
                          <fluent-slider
                            min="0"
                            max=${this.maxNations(t.options.nations.defaultValue)}
                            step="1"
                            .value=${t.options.nations.value}
                            .defaultValue=${t.options.nations.defaultValue}
                            defaultLabelKey="common.map_default"
                            labelKey=${t.options.nations.labelKey}
                            disabledKey=${t.options.nations.disabledKey}
                            @value-changed=${this.handleNationsChanged}
                          ></fluent-slider>
                        </div>`:_}
                  ${t.options.toggles.map(e=>this.renderOptionToggle(e))}
                  ${t.options.inputCards}
                </div>
                ${t.hostCheats?.visible?K(`build`,`text-yellow-400`,`bg-yellow-500/20`,t.hostCheats.titleKey,S`
                          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            ${t.hostCheats.toggles.map(e=>Le(p(e.labelKey),e.checked,()=>this.handleHostCheatToggle(e),`p-4 text-center`))}
                            ${t.hostCheats.inputCards}
                          </div>
                        `):_}
                ${t.unitTypes===void 0?_:K(`columns`,`text-teal-400`,`bg-teal-500/20`,t.unitTypes.titleKey,S`
                          <div
                            class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
                          >
                            ${this.renderUnitTypeOptions(t.unitTypes.disabledUnits)}
                          </div>
                        `,`space-y-6 pb-6`)}
              </div>`:_}
      </div>
    `}};l([g({attribute:!1})],q.prototype,`settings`,void 0),l([g({attribute:!1})],q.prototype,`sectionGapClass`,void 0),l([g({type:Boolean})],q.prototype,`locked`,void 0),l([h()],q.prototype,`mapSearchQuery`,void 0),l([h()],q.prototype,`advancedExpanded`,void 0),q=l([b(`game-config-settings`)],q);var Be=`da-card is-on`,Ve=`da-card`,He=`w-full text-center rounded bg-black/60 text-white text-sm font-bold border border-white/20 focus:outline-none focus:border-malibu-blue p-1 my-1`,J=`text-xs uppercase font-bold tracking-wider leading-tight break-words hyphens-auto`;function Ue(e,t=``){return`w-full h-full cursor-pointer relative overflow-hidden ${t} ${e?Be:Ve}`}var We=384,Y=16,X=class extends v{constructor(...e){super(...e),this.presets=[],this.selectedName=``,this.disabled=!1,this.nameInput=``,this.open=!1,this.popoverLeft=0,this.popoverWidth=We,this.onResize=()=>{this.open&&this.place()},this.onOutside=e=>{this.contains(e.target)||this.setOpen(!1)},this.onKeyDown=e=>{if(e.key!==`Escape`||!this.open)return;e.preventDefault(),e.stopPropagation();let t=this.contains(document.activeElement);this.setOpen(!1),t&&this.updateComplete.then(()=>this.querySelector(`[data-test-preset-toggle]`)?.focus())}}createRenderRoot(){return this}disconnectedCallback(){this.setOpen(!1),super.disconnectedCallback()}setOpen(e){e&&this.place(),this.open=e,e?(window.addEventListener(`resize`,this.onResize),document.addEventListener(`pointerdown`,this.onOutside,!0),window.addEventListener(`keydown`,this.onKeyDown,!0)):(window.removeEventListener(`resize`,this.onResize),document.removeEventListener(`pointerdown`,this.onOutside,!0),window.removeEventListener(`keydown`,this.onKeyDown,!0))}place(){let e=this.closest(`[slot="header"]`)?.getBoundingClientRect(),t=e?.left??0,n=e?.right??window.innerWidth,r=this.getBoundingClientRect(),i=Math.max(0,Math.min(We,n-t-2*Y)),a=Math.max(t+Y,Math.min(r.right-i,n-Y-i));this.popoverLeft=a-r.left,this.popoverWidth=i}willUpdate(e){e.has(`selectedName`)&&!this.selectedName&&(this.nameInput=``)}handleSelectChange(e){let t=e.target.value;this.selectedName=t,t&&(this.nameInput=t),this.dispatchEvent(new CustomEvent(`preset-select`,{detail:t,bubbles:!0,composed:!0}))}handleLoad(){let e=this.selectedName.trim();!e||this.disabled||(this.setOpen(!1),this.dispatchEvent(new CustomEvent(`preset-load`,{detail:e,bubbles:!0,composed:!0})))}handleDelete(){let e=this.selectedName.trim();!e||this.disabled||this.dispatchEvent(new CustomEvent(`preset-delete`,{detail:e,bubbles:!0,composed:!0}))}handleNameInput(e){let t=e.target;this.nameInput=t.value}handleKeyDown(e){e.key===`Enter`&&(e.preventDefault(),this.handleSave())}handleSave(){let e=this.nameInput.trim().slice(0,50);!e||this.disabled||this.dispatchEvent(new CustomEvent(`preset-save`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.open;return S`
      <div class="relative shrink-0">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded=${e}
          data-test-preset-toggle
          @click=${()=>this.setOpen(!this.open)}
          class="flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${e?`bg-malibu-blue/20 border-malibu-blue/50 text-white`:`border-white/10 bg-white/5 hover:bg-white/10 text-white/60`}"
        >
          <of-icon name="file" size="14"></of-icon>
          <span
            class="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
            >${p(`lobby_config.preset.title`)}</span
          >
        </button>

        ${e?S`<div
                role="dialog"
                aria-label=${p(`lobby_config.preset.title`)}
                style="left: ${this.popoverLeft}px; width: ${this.popoverWidth}px"
                class="absolute top-[calc(100%+8px)] z-50 rounded-xl border border-white/15 bg-zinc-900 p-4 shadow-[0_12px_32px_rgba(0,0,0,0.55)] ${this.disabled?`opacity-60`:``}"
              >
                ${this.renderControls()}
              </div>`:null}
      </div>
    `}renderControls(){let e=this.presets.length>0,t=!this.disabled&&!!this.selectedName,n=!this.disabled&&!!this.nameInput.trim();return S`
      <div class="flex flex-col gap-4">
        <!-- Load / Delete Existing Preset -->
        <div class="flex flex-col gap-2">
          <label
            class="text-xs uppercase font-bold tracking-wider text-white/60"
          >
            ${p(`lobby_config.preset.select_label`)}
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
                ${p(e?`lobby_config.preset.select`:`lobby_config.preset.no_presets`)}
              </option>
              ${this.presets.map(e=>S`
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
              title=${p(`lobby_config.preset.load`)}
              variant="primary"
              size="sm"
              ?disable=${!t}
              @click=${this.handleLoad}
            ></o-button>
            <o-button
              data-test-preset-delete-btn
              title=${p(`lobby_config.preset.delete`)}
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
            ${p(`lobby_config.preset.save_label`)}
          </label>
          <div class="flex gap-2 items-center">
            <input
              data-test-preset-name-input
              type="text"
              maxlength=${50}
              placeholder=${p(`lobby_config.preset.placeholder`)}
              .value=${this.nameInput}
              @input=${this.handleNameInput}
              @keydown=${this.handleKeyDown}
              class="flex-1 min-w-0 bg-black/60 border border-white/20 rounded-xl px-3 py-2 text-white text-sm font-semibold placeholder:text-white/40 focus:outline-none focus:border-malibu-blue disabled:opacity-50 transition-colors"
              ?disabled=${this.disabled}
            />
            <o-button
              data-test-preset-save-btn
              title=${p(`lobby_config.preset.save`)}
              variant="secondary"
              size="sm"
              ?disable=${!n}
              @click=${this.handleSave}
            ></o-button>
          </div>
        </div>
      </div>
    `}};l([g({type:Array})],X.prototype,`presets`,void 0),l([g({type:String})],X.prototype,`selectedName`,void 0),l([g({type:Boolean})],X.prototype,`disabled`,void 0),l([h()],X.prototype,`nameInput`,void 0),l([h()],X.prototype,`open`,void 0),l([h()],X.prototype,`popoverLeft`,void 0),l([h()],X.prototype,`popoverWidth`,void 0),X=l([b(`lobby-preset-controls`)],X);var Z=class extends v{constructor(...e){super(...e),this.labelKey=``,this.checked=!1,this.inputType=`number`,this.handleCardClick=()=>{this.emitToggle()}}createRenderRoot(){return this}updated(e){if(e.has(`checked`)&&e.get(`checked`)===!1&&this.checked){let e=this.querySelector(`input`);e?.focus(),e?.select()}}toOptionalNumber(e){if(typeof e==`number`)return Number.isFinite(e)?e:void 0;if(typeof e==`string`){let t=e.trim();if(!t)return;let n=Number(t);return Number.isFinite(n)?n:void 0}}resolveValueOnEnable(){let e=this.inputValue;if(e==null||e===``)return this.defaultInputValue;if(this.minValidOnEnable===void 0)return e;let t=this.toOptionalNumber(e);return t===void 0||t<this.minValidOnEnable?this.defaultInputValue:t}emitToggle(){let e=!this.checked,t=e?this.resolveValueOnEnable():void 0;this.onToggle?.(e,t)}render(){return S`
      <div class="${Ue(this.checked)}">
        <button
          type="button"
          aria-pressed=${this.checked}
          @click=${this.handleCardClick}
          class="w-full h-full p-3 flex flex-col items-center justify-between gap-2 focus:outline-none"
        >
          <div class="da-check mt-1 ${this.checked?`is-on`:``}">
            ${this.checked?S`<of-icon name="check" class="h-3.5 w-3.5"></of-icon>`:``}
          </div>

          ${this.checked?S`<div class="h-[30px] my-1"></div>`:S`<div class="h-[2px] w-4 rounded my-3 bg-white/10"></div>`}

          <span
            class="${J} text-center ${this.checked?`text-white`:`text-white/60`}"
          >
            ${p(this.labelKey)}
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
            id=${this.inputId??_}
            min=${this.inputMin??_}
            max=${this.inputMax??_}
            step=${this.inputStep??_}
            .value=${String(this.inputValue??``)}
            class=${He}
            aria-label=${this.inputAriaLabel??_}
            placeholder=${this.inputPlaceholder??_}
            @input=${this.onInput}
            @change=${this.onChange}
            @keydown=${this.onKeyDown}
          />
          ${this.checked&&this.zeroLabel!==void 0&&this.toOptionalNumber(this.inputValue)===0?S`<div
                  class="pointer-events-none absolute left-0 right-0 top-full mt-0.5 text-center text-[10px] leading-none text-white/70"
                >
                  ${this.zeroLabel}
                </div>`:_}
        </div>
      </div>
    `}};l([g({attribute:!1})],Z.prototype,`labelKey`,void 0),l([g({type:Boolean,attribute:!1})],Z.prototype,`checked`,void 0),l([g({attribute:!1})],Z.prototype,`inputId`,void 0),l([g({attribute:!1})],Z.prototype,`inputType`,void 0),l([g({attribute:!1})],Z.prototype,`inputMin`,void 0),l([g({attribute:!1})],Z.prototype,`inputMax`,void 0),l([g({attribute:!1})],Z.prototype,`inputStep`,void 0),l([g({attribute:!1})],Z.prototype,`inputValue`,void 0),l([g({attribute:!1})],Z.prototype,`inputAriaLabel`,void 0),l([g({attribute:!1})],Z.prototype,`inputPlaceholder`,void 0),l([g({attribute:!1})],Z.prototype,`zeroLabel`,void 0),l([g({attribute:!1})],Z.prototype,`defaultInputValue`,void 0),l([g({attribute:!1})],Z.prototype,`minValidOnEnable`,void 0),l([g({attribute:!1})],Z.prototype,`onToggle`,void 0),l([g({attribute:!1})],Z.prototype,`onInput`,void 0),l([g({attribute:!1})],Z.prototype,`onChange`,void 0),l([g({attribute:!1})],Z.prototype,`onKeyDown`,void 0),Z=l([b(`toggle-input-card`)],Z);var Q=class extends v{constructor(...e){super(...e),this.busy=!1,this.selected=null}createRenderRoot(){return this}browse(){this.dispatchEvent(new CustomEvent(`open-scenario-browser`,{detail:`maps`,bubbles:!0,composed:!0}))}pick(e){this.dispatchEvent(new CustomEvent(`custom-map-pick`,{detail:e,bubbles:!0,composed:!0}))}renderStatus(e){let{entry:t,download:n}=e;return n===`loading`?S`<div class="flex items-center gap-2 text-sm text-white/50">
        <div
          class="size-4 shrink-0 rounded-full border-2 border-white/20 border-t-white animate-spin"
        ></div>
        ${p(`custom_maps.downloading`)}
      </div>`:typeof n==`string`?S`<div class="flex items-center gap-3">
        <div class="flex-1 text-sm text-red-400" data-custom-map-error>
          ${p(le(n))}
        </div>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
          data-retry-custom-map
          ?disabled=${this.busy}
          @click=${()=>this.pick(t)}
        >
          ${p(`scenario_picker.retry`)}
        </button>
      </div>`:null}renderSelected(e){let{entry:t}=e;return S`<div
      class="flex flex-col gap-2 rounded-lg border border-malibu-blue/50 bg-malibu-blue/20 p-3"
      data-custom-map-id=${t.id}
    >
      <div class="flex items-center gap-3">
        <img
          class="w-20 h-14 shrink-0 rounded-md object-cover bg-black/30 border border-white/10"
          src=${u(t.id,t.version)}
          alt=""
          loading="lazy"
        />
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${t.name}</div>
          ${t.description===``?null:S`<div class="text-xs text-white/50 line-clamp-2">
                  ${t.description}
                </div>`}
        </div>
      </div>
      ${this.renderStatus(e)}
    </div>`}render(){return S`<div class="flex flex-col gap-4 mb-4">
      ${this.selected===null?null:this.renderSelected(this.selected)}
      <button
        type="button"
        class="self-start px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
        data-browse-maps
        ?disabled=${this.busy}
        @click=${this.browse}
      >
        ${p(`custom_maps.browse`)}
      </button>
    </div>`}};l([g({type:Boolean})],Q.prototype,`busy`,void 0),l([g({attribute:!1})],Q.prototype,`selected`,void 0),Q=l([b(`custom-map-list`)],Q);var $=class extends v{constructor(...e){super(...e),this.busy=!1,this.lobby=!1,this.expanded=!1,this.subscribed=null,this.workshop=ie(),this.workshopLoad=0,this.selected=null,this.nationID=null,this.brokenThumbs=new Set,this.pick=0,this.generation=0}createRenderRoot(){return this}reset(){this.pick++,this.generation++,this.expanded=!1,this.subscribed=null,this.selected=null,this.nationID=null}hasPick(){return this.selected!==null}preselect(e){this.expanded||this.expand(),this.select(e)}toggle(){if(this.expanded){this.expanded=!1;return}this.expand()}expand(){this.expanded=!0,this.workshop!==null&&this.loadWorkshop(this.workshop)}browse(){this.dispatchEvent(new CustomEvent(`open-scenario-browser`,{detail:`scenarios`,bubbles:!0,composed:!0}))}async loadWorkshop(e){let t=this.generation,n=++this.workshopLoad;this.subscribed=`loading`;let r=await de(e);t!==this.generation||n!==this.workshopLoad||(this.subscribed=r)}async select(e){let t=++this.pick;this.selected={entry:e,download:`loading`},this.nationID=null;let n=await ue(e.id);t===this.pick&&(this.selected={entry:e,download:n},typeof n!=`string`&&(this.lobby?this.choose(n):n.nations.length===1&&(this.nationID=n.nations[0].id)))}back(){this.pick++,this.selected=null,this.nationID=null}selection(){if(!this.expanded||this.selected===null)return null;let{download:e}=this.selected;return typeof e==`string`||this.nationID===null?`pending`:{bundle:e.bundle,nationID:this.nationID}}updated(e){this.lobby||!e.has(`expanded`)&&!e.has(`selected`)&&!e.has(`nationID`)||this.dispatchEvent(new CustomEvent(`scenario-selection`,{detail:this.selection(),bubbles:!0,composed:!0}))}choose(e){this.dispatchEvent(new CustomEvent(`choose-scenario`,{detail:e,bubbles:!0,composed:!0}))}errorText(e){return S`<div class="text-sm text-red-400" data-scenario-error>
      ${p(le(e))}
    </div>`}message(e){return S`<div class="text-sm text-white/50">${p(e)}</div>`}thumbnail(e,t){let n=`${e.id}:${e.version}`;return this.brokenThumbs.has(n)?S`<div
        class="${t} shrink-0 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-white/30"
        data-thumbnail-placeholder
      >
        <of-icon name="map" class="w-6 h-6"></of-icon>
      </div>`:S`<img
      class="${t} shrink-0 rounded-md object-cover bg-black/30 border border-white/10"
      src=${u(e.id,e.version)}
      alt=""
      loading="lazy"
      @error=${()=>{this.brokenThumbs=new Set(this.brokenThumbs).add(n)}}
    />`}renderEntry(e){return S`<li>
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
          ${e.description===``?null:S`<div class="text-xs text-white/50 line-clamp-2">
                  ${e.description}
                </div>`}
        </div>
      </button>
    </li>`}renderList(e,t){return e.length===0?this.message(t):S`<ul class="flex flex-col gap-2">
      ${e.map(e=>this.renderEntry(e))}
    </ul>`}renderWorkshop(e){let t=this.subscribed;return S`<div class="flex flex-col gap-2" data-workshop-scenarios>
      <h4
        class="text-xs font-bold text-white/40 uppercase tracking-widest pl-2"
      >
        ${p(`scenario_picker.workshop`)}
      </h4>
      ${t===null||t===`loading`?this.message(`scenario_picker.loading`):t===`request_failed`?S`${this.errorText(t)}
                <button
                  type="button"
                  class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
                  data-retry-workshop
                  @click=${()=>void this.loadWorkshop(e)}
                >
                  ${p(`scenario_picker.retry`)}
                </button>`:this.renderList(t,`scenario_picker.workshop_empty`)}
      <button
        type="button"
        class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
        data-workshop-browse
        @click=${()=>void e.open()}
      >
        ${p(`scenario_picker.workshop_browse`)}
      </button>
    </div>`}renderNations(e){return S`<div class="flex flex-col gap-3">
      <div
        class="text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
      >
        ${p(`scenario_picker.pick_nation`)}
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
        ${e.nations.map(e=>S`<button
              type="button"
              class="flex items-center gap-2 px-3 py-2 rounded-lg border text-sm text-white text-left transition-colors ${this.nationID===e.id?`bg-blue-600/40 border-blue-400`:`bg-white/5 border-white/10 hover:bg-white/10`}"
              aria-pressed=${this.nationID===e.id}
              data-nation-id=${e.id}
              @click=${()=>this.nationID=e.id}
            >
              ${e.flag===null?null:S`<img
                      class="w-6 h-4 shrink-0 object-cover rounded-sm"
                      src=${m(`flags/${e.flag}.svg`)}
                      alt=""
                    />`}
              <span class="truncate">${e.name}</span>
              ${e.team===null?null:S`<span class="ml-auto shrink-0 text-xs text-white/60">
                      ${ne(e.team)}
                    </span>`}
            </button>`)}
      </div>
    </div>`}renderLobbyChoice(e){return S`<div class="text-sm text-white/70">
      ${p(`scenario_picker.playable_nations`,{count:e.nations.length})}
    </div>`}renderSelected(){let e=this.selected;if(e===null)return null;let{entry:t,download:n}=e,r;return r=n===`loading`?S`<div class="flex items-center gap-2 text-sm text-white/50">
        <div
          class="size-4 shrink-0 rounded-full border-2 border-white/20 border-t-white animate-spin"
        ></div>
        ${p(`scenario_picker.downloading`)}
      </div>`:typeof n==`string`?S`<div class="flex items-center gap-3">
        <div class="flex-1">${this.errorText(n)}</div>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
          data-retry-scenario
          @click=${()=>void this.select(t)}
        >
          ${p(`scenario_picker.retry`)}
        </button>
      </div>`:this.lobby?this.renderLobbyChoice(n):this.renderNations(n),S`<div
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
          ${p(`common.back`)}
        </button>
      </div>
      ${r}
    </div>`}render(){let e=this.expanded;return S`<div class="w-full">
      <button
        type="button"
        aria-expanded=${e}
        data-scenarios-toggle
        @click=${this.toggle}
        class="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 active:scale-[0.99] ${e?`bg-malibu-blue/20 border-malibu-blue/50`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`}"
      >
        <of-icon
          name="chevron-right"
          class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${e?`rotate-90`:``}"
        ></of-icon>
        ${p(`scenario_picker.title`)}
      </button>
      ${e?S`<div class="mt-4 flex flex-col gap-4">
              ${this.selected===null?S`<button
                        type="button"
                        class="self-start px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        data-browse-scenarios
                        ?disabled=${this.busy}
                        @click=${this.browse}
                      >
                        ${p(`scenario_picker.browse`)}
                      </button>
                      ${this.workshop===null?null:this.renderWorkshop(this.workshop)}`:this.renderSelected()}
            </div>`:null}
    </div>`}};l([g({type:Boolean})],$.prototype,`busy`,void 0),l([g({type:Boolean})],$.prototype,`lobby`,void 0),l([h()],$.prototype,`expanded`,void 0),l([h()],$.prototype,`subscribed`,void 0),l([h()],$.prototype,`selected`,void 0),l([h()],$.prototype,`nationID`,void 0),l([h()],$.prototype,`brokenThumbs`,void 0),$=l([b(`scenario-picker-panel`)],$);export{Ae as a,Oe as i,He as n,Ue as r,J as t};