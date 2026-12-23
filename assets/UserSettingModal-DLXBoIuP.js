import{n as e}from"./rolldown-runtime-BpQH8Ho1.js";import{Bl as t,Co as n,Fr as r,Gt as i,Hl as a,Il as o,Ir as s,Ki as c,Ld as ee,Ll as l,Lr as te,Ml as ne,Pl as u,Pr as re,Ps as ie,Qs as ae,Rl as d,Ul as oe,Xo as f,Yo as se,Zn as ce,as as le,cc as p,ds as m,fs as h,gs as g,jl as _,mc as ue,ml as de,ms as v,ps as y,ss as fe,ti as b,wo as x,ys as S,zl as pe,zr as me}from"./index-CQNKHKci.js";import{n as he,r as ge}from"./ModalHeader-BtDz5Nd0.js";import{c as _e,i as ve,t as ye}from"./BuildCategories-BEjVAJSE.js";import{t as C}from"./render-settings-B5aSKt23.js";import{o as be,s as xe}from"./SunPosition-DCC7cpvR.js";function Se(e,t){return e.mapLayerVisibility?.[t]??!0}function Ce(e,t,n){return e.mapLayerAlpha?.[t]??n??1}function we(e,t,n,r){let i=e.graphicsOverrides(),a=e.mapLayers();for(let e of t)n?.(e.id,a&&Se(i,e.id));for(let e of t)r?.(e.id,Ce(i,e.id,e.alpha))}var w=[{nameKey:`graphics_setting.preset_default`,descKey:`graphics_setting.preset_default_desc`,overrides:{}},{nameKey:`graphics_setting.preset_night`,descKey:`graphics_setting.preset_night_desc`,overrides:{lighting:{ambient:.36}}},{nameKey:`graphics_setting.preset_evans_pick`,descKey:`graphics_setting.preset_evans_pick_desc`,overrides:{name:{hoverFadeAlpha:.4,hoverGlowWidth:8},structure:{classicIcons:!1},mapOverlay:{navalHighlight:!0,highlightFillBrighten:.68,highlightBrighten:.17,highlightThicken:3,territorySaturation:1,territoryAlpha:.54},terrain:{backgroundColor:`#131b25`,oceanColor:`#274963`,plainsColor:`#b3d080`,highlandColor:`#d6c69a`,mountainColor:`#fff5f5`},lighting:{ambient:.76,falloffPower:1}}},{nameKey:`graphics_setting.preset_colorblind`,descKey:`graphics_setting.preset_colorblind_desc`,overrides:{palette:`colorblind`,affiliation:{selfColor:`#0072b2`,allyColor:`#56b4e9`,enemyColor:`#d55e00`},mapOverlay:{friendlyTintColor:`#0072b2`,embargoTintColor:`#d55e00`,friendlyTintRatio:.85,embargoTintRatio:.85}}}].map(e=>({nameKey:e.nameKey,descKey:e.descKey,overrides:oe.parse(e.overrides)}));function T(e){return typeof e!=`object`||!e?JSON.stringify(e):Array.isArray(e)?`[${e.map(T).join(`,`)}]`:`{${Object.entries(e).filter(([,e])=>e!==void 0).sort(([e],[t])=>e<t?-1:1).map(([e,t])=>`${JSON.stringify(e)}:${T(t)}`).join(`,`)}}`}function E(e){return T(w.find(e=>e.nameKey===`graphics_setting.preset_night`)?.overrides)===T(e)}function Te(e,t){let n=E(e.graphicsOverrides());e.setGraphicsOverrides(t),E(t)?xe(`night`):n&&be()===`night`&&xe(`cycle`)}function Ee(e){E(e.graphicsOverrides())&&e.setGraphicsOverrides({})}function De(e){let t;try{t=JSON.parse(e)}catch{return null}let n=oe.safeParse(t);return!n.success||T(n.data)!==T(t)?null:n.data}function D(e){if(e.hasGraphicsPresets())return;let t=e.graphicsOverrides(),n=w.find(e=>e.nameKey===`graphics_setting.preset_colorblind`);t.palette===`colorblind`&&n!==void 0&&(t={...t,affiliation:{...n.overrides.affiliation,...t.affiliation},mapOverlay:{...n.overrides.mapOverlay,...t.mapOverlay}},e.setGraphicsOverrides(t));let r=Object.keys(t).length>0&&!w.some(e=>T(e.overrides)===T(t));e.setGraphicsPresets(r?{[p(`graphics_setting.preset_migrated_name`)]:t}:{})}var O=class extends v{constructor(...e){super(...e),this.label=`Setting`,this.description=``,this.action=``,this.defaultKey=``,this.value=``,this.display=``,this.easter=!1,this.allowModifiers=!1,this.listening=!1}createRenderRoot(){return this}render(){let e=this.value===``?``:this.value||this.defaultKey,t=this.value!==void 0&&this.value!==this.defaultKey,n=this.display||e;return S`
      <div
        class="flex flex-row items-center justify-between w-full p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all gap-4 ${this.easter?`bg-[linear-gradient(270deg,#990033,#996600,#336600,#008080,#1c3f99,#5e0099,#990033)] bg-[length:1400%_1400%] text-white hover:bg-[linear-gradient(270deg,#990033,#996600,#336600,#008080,#1c3f99,#5e0099,#990033)]`:``}"
      >
        <div class="flex flex-col flex-1 min-w-0 mr-4">
          <label class="text-white font-bold text-base block mb-1"
            >${this.label}</label
          >
          <div class="text-white/50 text-sm leading-snug">
            ${this.description}
          </div>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <div
            class="relative h-12 min-w-[80px] px-4 flex items-center justify-center bg-black/60 border border-white/20 rounded-lg text-xl font-bold font-mono shadow-inner hover:border-blue-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all cursor-pointer select-none text-white
            ${this.listening?`border-blue-500 text-blue-400 ring-2 ring-blue-500/50`:``}"
            role="button"
            aria-label="${p(`user_setting.press_a_key`)}"
            tabindex="0"
            @keydown=${this.handleKeydown}
            @click=${this.startListening}
            @blur=${this.handleBlur}
          >
            ${this.listening?`...`:this.displayKey(n)}
          </div>

          <div class="flex flex-col gap-1">
            <button
              class="text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/20 border border-white/10 px-3 py-1 rounded text-white/60 hover:text-white transition-colors ${t?``:`opacity-50 cursor-not-allowed pointer-events-none`}"
              @click=${this.resetToDefault}
              ?disabled=${!t}
            >
              ${p(`user_setting.reset`)}
            </button>
            <button
              class="text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/50 px-3 py-1 rounded text-white/60 hover:text-red-200 transition-colors"
              @click=${this.unbindKey}
            >
              ${p(`user_setting.unbind`)}
            </button>
          </div>
        </div>
      </div>
    `}displayKey(e){return!e||e===`Null`?p(`common.none`):ie(e)}startListening(){this.listening=!0,this.requestUpdate()}handleKeydown(e){if(!this.listening)return;if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),this.listening=!1,this.requestUpdate();return}if(e.key===`Tab`)return;let t=e.code===`ShiftLeft`||e.code===`ShiftRight`||e.code===`ControlLeft`||e.code===`ControlRight`||e.code===`AltLeft`||e.code===`AltRight`||e.code===`MetaLeft`||e.code===`MetaRight`;if(t&&!this.allowModifiers)return;e.preventDefault();let n=t?e.code:e.shiftKey?`Shift+${e.code}`:e.code,r=t?e.code:e.shiftKey?`Shift+${e.key.toUpperCase()}`:e.key,i=this.value;this.value=n;let a=new CustomEvent(`change`,{detail:{action:this.action,value:n,key:r,prevValue:i},bubbles:!0,composed:!0});this.dispatchEvent(a),this.listening=!1,this.requestUpdate()}handleBlur(){this.listening=!1,this.requestUpdate()}resetToDefault(){this.value=this.defaultKey,this.dispatchEvent(new CustomEvent(`change`,{detail:{action:this.action,value:this.defaultKey},bubbles:!0,composed:!0}))}unbindKey(){this.value=`Null`,this.dispatchEvent(new CustomEvent(`change`,{detail:{action:this.action,value:`Null`,key:``},bubbles:!0,composed:!0})),this.requestUpdate()}};f([h()],O.prototype,`label`,void 0),f([h()],O.prototype,`description`,void 0),f([h({type:String,reflect:!0})],O.prototype,`action`,void 0),f([h({type:String})],O.prototype,`defaultKey`,void 0),f([h({type:String})],O.prototype,`value`,void 0),f([h({type:String})],O.prototype,`display`,void 0),f([h({type:Boolean})],O.prototype,`easter`,void 0),f([h({type:Boolean})],O.prototype,`allowModifiers`,void 0),O=f([y(`setting-keybind`)],O);var k=class extends v{constructor(...e){super(...e),this.ccState=c().state(),this.unsubscribe=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.ccState=c().state(),this.unsubscribe=c().onChange(e=>this.ccState=e)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=null}renderStatus(){let e=this.ccState;switch(e.kind){case`unavailable`:return S`<p class="text-white/60 text-sm">
          ${p(`crowd_control.unavailable`)}
        </p>`;case`disconnected`:return S`
          ${e.error===void 0?g:S`<p class="text-red-400 text-sm">
                  ${p(`crowd_control.error`)}
                </p>`}
          <button
            class="self-start px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold"
            @click=${()=>c().connect()}
          >
            ${p(`crowd_control.connect`)}
          </button>
        `;case`connecting`:return S`<p class="text-white/60 text-sm">
          ${p(`crowd_control.connecting`)}
        </p>`;case`awaiting_auth`:return S`
          <p class="text-white/80 text-sm">
            ${p(`crowd_control.sign_in_prompt`)}
          </p>
          <a
            class="self-start px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold"
            href=${e.url}
            target="_blank"
            rel="noopener noreferrer"
            >${p(`crowd_control.sign_in`,{code:e.code})}</a
          >
          ${this.renderDisconnect()}
        `;case`connected`:return S`
          <p class="text-green-400 text-sm">
            ${p(`crowd_control.connected`,{name:e.name})}
          </p>
          ${this.renderDisconnect()}
        `}}renderDisconnect(){return S`<button
      class="self-start px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
      @click=${()=>c().disconnect()}
    >
      ${p(`crowd_control.disconnect`)}
    </button>`}render(){return S`
      <div
        class="flex flex-col gap-3 w-full p-4 bg-white/5 border border-white/10 rounded-xl"
      >
        <div class="text-white font-bold text-base">
          ${p(`crowd_control.title`)}
        </div>
        <p class="text-white/50 text-sm leading-snug">
          ${p(`crowd_control.description`)}
        </p>
        ${this.renderStatus()}
      </div>
    `}};f([m()],k.prototype,`ccState`,void 0),k=f([y(`crowd-control-settings`)],k);var A=class extends v{constructor(...e){super(...e),this.label=`Setting`,this.description=``,this.options=[],this.value=``,this.disabled=!1}createRenderRoot(){return this}handleChange(e){e.stopPropagation();let t=e.target,n=this.options.find(e=>String(e.value)===t.value)?.value??t.value;this.value=String(n),this.dispatchEvent(new CustomEvent(`change`,{detail:{value:n},bubbles:!0,composed:!0}))}render(){return S`
      <div
        class="flex flex-col w-full p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all gap-3"
      >
        <div class="flex flex-col min-w-0">
          <label
            class="text-white font-bold text-base block mb-1"
            for="setting-select-input"
            >${this.label}</label
          >
          <div class="text-white/50 text-sm leading-snug">
            ${this.description}
          </div>
        </div>
        <div class="relative w-full">
          <select
            id="setting-select-input"
            class="w-full appearance-none py-2 pl-3 pr-9 border border-white/20 rounded-lg bg-black/40 text-white font-mono text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            .value=${String(this.value)}
            ?disabled=${this.disabled}
            @change=${this.handleChange}
          >
            ${this.options.map(e=>S`<option
                  value=${String(e.value)}
                  ?selected=${String(e.value)===String(this.value)}
                >
                  ${e.label}
                </option>`)}
          </select>
          <span
            class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/60"
            aria-hidden="true"
          >
            <of-icon name="chevron-down" size="13"></of-icon>
          </span>
        </div>
      </div>
    `}};f([h()],A.prototype,`label`,void 0),f([h()],A.prototype,`description`,void 0),f([h({type:Array})],A.prototype,`options`,void 0),f([h({type:String})],A.prototype,`value`,void 0),f([h({type:Boolean})],A.prototype,`disabled`,void 0),A=f([y(`setting-select`)],A);var j=class extends v{constructor(...e){super(...e),this.label=`Setting`,this.description=``,this.value=0,this.min=0,this.max=100,this.step=1,this.easter=!1,this.unit=`%`}createRenderRoot(){return this}handleInput(e){let t=e.target;this.value=Number(t.value),this.updateSliderStyle(t),this.dispatchEvent(new CustomEvent(`change`,{detail:{value:this.value},bubbles:!0,composed:!0}))}stopNativeChange(e){e.stopPropagation()}updateSliderStyle(e){let t=(this.value-this.min)/(this.max-this.min)*100,n=Math.max(0,Math.min(100,t));e.style.setProperty(`--fill`,`${n}%`)}updated(e){if(!e.has(`value`)&&!e.has(`min`)&&!e.has(`max`))return;let t=this.renderRoot.querySelector(`input[type=range]`);t&&this.updateSliderStyle(t)}firstUpdated(){let e=this.renderRoot.querySelector(`input[type=range]`);e&&this.updateSliderStyle(e)}render(){return S`
      <div
        class="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all gap-3 sm:gap-4 ${this.easter?`bg-[linear-gradient(270deg,#990033,#996600,#336600,#008080,#1c3f99,#5e0099,#990033)] bg-[length:1400%_1400%] text-white hover:bg-[linear-gradient(270deg,#990033,#996600,#336600,#008080,#1c3f99,#5e0099,#990033)]`:``}"
      >
        <div class="flex flex-col flex-1 min-w-0 sm:mr-4">
          <label class="text-white font-bold text-base block mb-1"
            >${this.label}</label
          >
          <div class="text-white/50 text-sm leading-snug">
            ${this.description}
          </div>
        </div>

        <div
          class="flex flex-col items-start sm:items-end gap-2 shrink-0 sm:w-auto sm:w-[200px]"
        >
          <div class="flex items-center gap-2 w-full">
            <span
              class="text-white font-bold text-sm shrink-0 text-right min-w-[3ch]"
              >${this.formatValue?this.formatValue(this.value):`${this.value}${this.unit}`}</span
            >
            <input
              type="range"
              class="flex-1 w-auto appearance-none h-2 bg-transparent rounded outline-none 
              [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded [&::-webkit-slider-runnable-track]:bg-[image:linear-gradient(to_right,var(--color-malibu-blue)_0%,var(--color-malibu-blue)_var(--fill),rgba(255,255,255,0.1)_var(--fill),rgba(255,255,255,0.1)_100%)]
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-malibu-blue [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:-mt-[6px] [&::-webkit-slider-thumb]:shadow-[var(--shadow-malibu-blue-ring-sm)] [&::-webkit-slider-thumb]:transition-all active:[&::-webkit-slider-thumb]:scale-110 active:[&::-webkit-slider-thumb]:shadow-[var(--shadow-malibu-blue-ring-lg)]
              [&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded [&::-moz-range-track]:bg-white/10
              [&::-moz-range-progress]:h-2 [&::-moz-range-progress]:rounded [&::-moz-range-progress]:bg-malibu-blue
              [&::-moz-range-thumb]:h-[18px] [&::-moz-range-thumb]:w-[18px] [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-malibu-blue [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-[var(--shadow-malibu-blue-ring-sm)] [&::-moz-range-thumb]:transition-all active:[&::-moz-range-thumb]:scale-110 active:[&::-moz-range-thumb]:shadow-[var(--shadow-malibu-blue-ring-lg)]"
              min=${this.min}
              max=${this.max}
              step=${this.step}
              .value=${String(this.value)}
              @input=${this.handleInput}
              @change=${this.stopNativeChange}
            />
          </div>
        </div>
      </div>
    `}};f([h()],j.prototype,`label`,void 0),f([h()],j.prototype,`description`,void 0),f([h({type:Number})],j.prototype,`value`,void 0),f([h({type:Number})],j.prototype,`min`,void 0),f([h({type:Number})],j.prototype,`max`,void 0),f([h({type:Number})],j.prototype,`step`,void 0),f([h({type:Boolean})],j.prototype,`easter`,void 0),f([h()],j.prototype,`unit`,void 0),f([h({attribute:!1})],j.prototype,`formatValue`,void 0),j=f([y(`setting-slider`)],j);var M=class extends v{constructor(...e){super(...e),this.label=`Setting`,this.description=``,this.id=``,this.checked=!1,this.easter=!1,this.disabled=!1}createRenderRoot(){return this}handleChange(e){let t=e.target;this.checked=t.checked}render(){let e=this.easter?`bg-[linear-gradient(270deg,#990033,#996600,#336600,#008080,#1c3f99,#5e0099,#990033)] bg-[length:1400%_1400%] text-white hover:bg-[linear-gradient(270deg,#990033,#996600,#336600,#008080,#1c3f99,#5e0099,#990033)]`:``;return S`
      <label
        class="flex flex-row items-center justify-between w-full p-4 bg-white/5 border border-white/10 rounded-xl transition-all gap-4 ${this.disabled?`opacity-50 cursor-not-allowed`:`hover:bg-white/10 cursor-pointer`} ${e}"
      >
        <div class="flex flex-col flex-1 min-w-0 mr-4">
          <div class="text-white font-bold text-base block mb-1">
            ${this.label}
          </div>
          <div class="text-white/50 text-sm leading-snug">
            ${this.description}
          </div>
        </div>

        <div class="relative inline-block w-[52px] h-[28px] shrink-0">
          <input
            type="checkbox"
            class="opacity-0 w-0 h-0 peer"
            id=${this.id}
            .checked=${this.checked}
            ?disabled=${this.disabled}
            @change=${this.handleChange}
          />
          <!-- The art direction draws the switch (styles/da/menus.css). -->
          <span class="da-switch absolute inset-0"></span>
        </div>
      </label>
    `}};f([h()],M.prototype,`label`,void 0),f([h()],M.prototype,`description`,void 0),f([h()],M.prototype,`id`,void 0),f([h({type:Boolean,reflect:!0})],M.prototype,`checked`,void 0),f([h({type:Boolean})],M.prototype,`easter`,void 0),f([h({type:Boolean,reflect:!0})],M.prototype,`disabled`,void 0),M=f([y(`setting-toggle`)],M);var N=`custom`,Oe=class extends v{constructor(...e){super(...e),this.userSettings=new d,this.lastSelected=null,this.onSettingsChanged=()=>this.requestUpdate()}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();for(let e of[_,ne])globalThis.addEventListener(`${l}:${e}`,this.onSettingsChanged)}disconnectedCallback(){for(let e of[_,ne])globalThis.removeEventListener(`${l}:${e}`,this.onSettingsChanged);super.disconnectedCallback()}isActive(e){return T(this.userSettings.graphicsOverrides())===T(e)}overridesForValue(e){let t=e.indexOf(`:`);if(t===-1)return;let n=e.slice(0,t),r=e.slice(t+1);return n===`builtin`?w.find(e=>e.nameKey===r)?.overrides:this.userSettings.graphicsPresets()[r]}selectedValue(){let e=this.lastSelected===null?void 0:this.overridesForValue(this.lastSelected);if(e!==void 0&&this.isActive(e))return this.lastSelected;let t=w.find(e=>this.isActive(e.overrides));if(t!==void 0)return`builtin:${t.nameKey}`;let n=Object.entries(this.userSettings.graphicsPresets()).find(([,e])=>this.isActive(e));return n===void 0?N:`user:${n[0]}`}onSelect(e){let t=e.target.value,n=this.overridesForValue(t);n!==void 0&&(D(this.userSettings),this.lastSelected=t,Te(this.userSettings,n))}async onDelete(){let e=this.selectedValue();if(!e.startsWith(`user:`))return;let t=e.slice(5);if(!await se(p(`graphics_setting.preset_delete_confirm`,{name:t})))return;let n={...this.userSettings.graphicsPresets()};delete n[t],this.userSettings.setGraphicsPresets(n)}render(){let e=this.selectedValue(),t=Object.keys(this.userSettings.graphicsPresets());return S`
      <div class="flex gap-2 items-center">
        <select
          @change=${this.onSelect}
          class="flex-1 min-w-0 px-2 py-1.5 bg-slate-900 border border-slate-500 rounded-sm text-sm text-white cursor-pointer"
        >
          ${e===N?S`<option value=${N} .selected=${!0} disabled>
                  ${p(`graphics_setting.preset_custom`)}
                </option>`:null}
          ${w.map(t=>S`<option
                value=${`builtin:${t.nameKey}`}
                .selected=${e===`builtin:${t.nameKey}`}
              >
                ${p(t.nameKey)}
              </option>`)}
          ${t.map(t=>S`<option
                value=${`user:${t}`}
                .selected=${e===`user:${t}`}
              >
                ${t}
              </option>`)}
        </select>
        ${e.startsWith(`user:`)?S`
                <button
                  class="grid place-items-center px-2 py-1 text-slate-400 hover:text-white"
                  @click=${this.onDelete}
                >
                  <of-icon name="close" size="13"></of-icon>
                </button>
              `:null}
      </div>
    `}};f([m()],Oe.prototype,`lastSelected`,void 0),Oe=f([y(`graphics-preset-selector`)],Oe);var P=class extends v{constructor(...e){super(...e),this.userSettings=new d,this.presetName=``,this.importText=``,this.importError=!1,this.copiedJson=!1}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),D(this.userSettings)}disconnectedCallback(){clearTimeout(this.copyResetTimer),super.disconnectedCallback()}onPresetNameInput(e){this.presetName=e.target.value}onSavePreset(){let e=this.presetName.trim();e&&(this.userSettings.setGraphicsPresets({...this.userSettings.graphicsPresets(),[e]:this.userSettings.graphicsOverrides()}),this.presetName=``)}async onCopyJson(){let e=JSON.stringify(this.userSettings.graphicsOverrides(),null,2);try{await navigator.clipboard.writeText(e)}catch{return}this.copiedJson=!0,clearTimeout(this.copyResetTimer),this.copyResetTimer=setTimeout(()=>this.copiedJson=!1,1500)}onImportTextInput(e){this.importText=e.target.value,this.importError=!1}onImportApply(){try{let e=De(this.importText);if(e===null){this.importError=!0;return}this.userSettings.setGraphicsOverrides(e)}catch{this.importError=!0;return}this.importText=``}render(){return S`
      <div
        class="flex flex-col w-full p-4 bg-white/5 border border-white/10 rounded-xl gap-3"
      >
        <div class="flex gap-3 items-center w-full">
          <input
            type="text"
            id="graphics-preset-name"
            aria-label=${p(`graphics_setting.preset_name_placeholder`)}
            .value=${this.presetName}
            placeholder=${p(`graphics_setting.preset_name_placeholder`)}
            spellcheck="false"
            maxlength="40"
            @input=${this.onPresetNameInput}
            class="flex-1 min-w-0 px-2 py-1.5 bg-black/40 border border-white/20 rounded-lg text-sm text-white"
          />
          <button
            id="graphics-save-preset"
            class="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-sm text-white disabled:opacity-50"
            ?disabled=${this.presetName.trim()===``}
            @click=${this.onSavePreset}
          >
            ${p(`graphics_setting.save_preset_label`)}
          </button>
        </div>
      </div>

      <button
        id="graphics-copy-json"
        class="flex flex-row items-center justify-between w-full p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all gap-4 text-left"
        @click=${this.onCopyJson}
      >
        <div class="flex flex-col flex-1 min-w-0 mr-4">
          <div class="text-white font-bold text-base block mb-1">
            ${p(`graphics_setting.copy_json_label`)}
          </div>
          <div class="text-white/50 text-sm leading-snug">
            ${p(`graphics_setting.copy_json_desc`)}
          </div>
        </div>
        <div class="text-white/50 text-sm shrink-0">
          ${this.copiedJson?p(`common.copied`):``}
        </div>
      </button>

      <div
        class="flex flex-col w-full p-4 bg-white/5 border border-white/10 rounded-xl gap-2"
      >
        <div class="text-white font-bold text-base">
          ${p(`graphics_setting.import_json_label`)}
        </div>
        <div class="text-white/50 text-sm leading-snug">
          ${p(`graphics_setting.import_json_desc`)}
        </div>
        <textarea
          id="graphics-import-json"
          aria-label=${p(`graphics_setting.import_json_label`)}
          rows="3"
          .value=${this.importText}
          spellcheck="false"
          @input=${this.onImportTextInput}
          class="w-full px-2 py-1.5 bg-black/40 border ${this.importError?`border-red-500`:`border-white/20`} rounded-lg text-sm text-white font-mono"
        ></textarea>
        ${this.importError?S`<div id="graphics-import-error" class="text-sm text-red-400">
                ${p(`graphics_setting.import_json_invalid`)}
              </div>`:g}
        <button
          id="graphics-import-apply"
          class="self-start px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-sm text-white disabled:opacity-50"
          ?disabled=${this.importText.trim()===``}
          @click=${this.onImportApply}
        >
          ${p(`graphics_setting.import_json_apply`)}
        </button>
      </div>
    `}};f([m()],P.prototype,`presetName`,void 0),f([m()],P.prototype,`importText`,void 0),f([m()],P.prototype,`importError`,void 0),f([m()],P.prototype,`copiedJson`,void 0),P=f([y(`graphics-preset-tools`)],P);var F=class extends v{constructor(...e){super(...e),this.label=`Setting`,this.description=``,this.value=`#000000`}createRenderRoot(){return this}handleInput(e){let t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent(`change`,{detail:{value:t.value},bubbles:!0,composed:!0}))}render(){return S`
      <div
        class="flex flex-row items-center justify-between w-full p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all gap-4"
      >
        <div class="flex flex-col flex-1 min-w-0 mr-4">
          <div class="text-white font-bold text-base block mb-1">
            ${this.label}
          </div>
          <div class="text-white/50 text-sm leading-snug">
            ${this.description}
          </div>
        </div>
        <input
          type="color"
          aria-label=${this.label}
          .value=${this.value}
          @input=${this.handleInput}
          class="w-12 h-9 shrink-0 bg-transparent border border-white/20 rounded-lg cursor-pointer"
        />
      </div>
    `}};f([h()],F.prototype,`label`,void 0),f([h()],F.prototype,`description`,void 0),f([h()],F.prototype,`value`,void 0),F=f([y(`setting-color`)],F);var I,ke=0,Ae=1,je=.05,Me={everyone:`graphics_setting.cosmetics_show_from_everyone`,teammates:`graphics_setting.cosmetics_show_from_teammates`,self:`graphics_setting.cosmetics_show_from_self`,none:`graphics_setting.cosmetics_show_from_none`},Ne=[{key:`territorySkins`,labelKey:`graphics_setting.cosmetics_territory_skins_label`,descKey:`graphics_setting.cosmetics_territory_skins_desc`},{key:`flags`,labelKey:`graphics_setting.cosmetics_flags_label`,descKey:`graphics_setting.cosmetics_flags_desc`},{key:`crowns`,labelKey:`graphics_setting.cosmetics_crowns_label`,descKey:`graphics_setting.cosmetics_crowns_desc`},{key:`transportShipTrail`,labelKey:`graphics_setting.cosmetics_transport_ship_trails_label`,descKey:`graphics_setting.cosmetics_transport_ship_trails_desc`},{key:`nukeTrail`,labelKey:`graphics_setting.cosmetics_nuke_trails_label`,descKey:`graphics_setting.cosmetics_nuke_trails_desc`},{key:`nukeExplosion`,labelKey:`graphics_setting.cosmetics_nuke_explosions_label`,descKey:`graphics_setting.cosmetics_nuke_explosions_desc`},{key:`structures`,labelKey:`graphics_setting.cosmetics_structures_label`,descKey:`graphics_setting.cosmetics_structures_desc`},{key:`warship`,labelKey:`graphics_setting.cosmetics_warships_label`,descKey:`graphics_setting.cosmetics_warships_desc`},{key:`train`,labelKey:`graphics_setting.cosmetics_trains_label`,descKey:`graphics_setting.cosmetics_trains_desc`},{key:`railroad`,labelKey:`graphics_setting.cosmetics_railroads_label`,descKey:`graphics_setting.cosmetics_railroads_desc`}],Pe=.2,Fe=1.5,Ie=.05,Le=0,Re=.05,ze=.001,Be=0,Ve=1,He=.05,Ue=0,We=8,Ge=.5,Ke=0,qe=1,Je=.05,Ye=40,Xe=70,Ze=5,Qe=0,$e=1,et=.01,tt=0,nt=1,rt=.01,it=0,at=5,ot=1,st=0,ct=1,lt=.01,ut=0,dt=1,ft=.01,pt=0,mt=1,ht=.01,gt=0,_t=1,vt=.01,yt=0,bt=10,xt=.1,St=.5,Ct=3,wt=.1,Tt=0,Et=1,Dt=.01,Ot=0,kt=100,At=5,jt=0,L=10,Mt=1,Nt=.2;function Pt(e){return 1-e/L*(1-Nt)}function Ft(e){let t=(1-e)/(1-Nt)*L;return Math.round(Math.min(L,Math.max(jt,t)))}var It=0,R=10,Lt=1,z=3,Rt=1;function zt(e){return z-e/R*(z-Rt)}function Bt(e){let t=(z-e)/(z-Rt)*R;return Math.round(Math.min(R,Math.max(It,t)))}var Vt=/^#?([0-9a-fA-F]{6})$/;function Ht(e,t,n){let r=e=>Math.round(e*255).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}var Ut=Ht(C.mapOverlay.staleNukeR,C.mapOverlay.staleNukeG,C.mapOverlay.staleNukeB);function B(e){return e.detail?.value}function V(e){let t=B(e);return typeof t==`number`&&Number.isFinite(t)?t:null}var Wt=I=class extends v{constructor(...e){super(...e),this.userSettings=new d,this.mapLayers=[],this.onGraphicsChange=()=>this.requestUpdate()}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),D(this.userSettings),globalThis.addEventListener(`${l}:${_}`,this.onGraphicsChange),globalThis.addEventListener(`${l}:${u}`,this.onGraphicsChange),window.addEventListener(`sov-day-night`,this.onGraphicsChange)}disconnectedCallback(){window.removeEventListener(`sov-day-night`,this.onGraphicsChange),globalThis.removeEventListener(`${l}:${_}`,this.onGraphicsChange),globalThis.removeEventListener(`${l}:${u}`,this.onGraphicsChange),super.disconnectedCallback()}writeOverrides(e){this.userSettings.setGraphicsOverrides(e)}patchName(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,name:{...t.name,...e}}),this.requestUpdate()}patchStructure(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,structure:{...t.structure,...e}}),this.requestUpdate()}patchMapOverlay(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,mapOverlay:{...t.mapOverlay,...e}}),this.requestUpdate()}patchAltView(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,altView:{...t.altView,...e}}),this.requestUpdate()}patchRailroad(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,railroad:{...t.railroad,...e}}),this.requestUpdate()}patchTerrain(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,terrain:{...t.terrain,...e}}),this.requestUpdate()}patchLighting(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,lighting:{...t.lighting,...e}}),this.requestUpdate()}patchPassEnabled(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,passEnabled:{...t.passEnabled,...e}}),this.requestUpdate()}patchSmallPlayerGlow(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,smallPlayerGlow:{...t.smallPlayerGlow,...e}}),this.requestUpdate()}currentAmbientLevel(){return Ft(this.userSettings.graphicsOverrides().lighting?.ambient??C.lighting.ambient)}onAmbientLevelChange(e){let t=V(e);t!==null&&this.patchLighting({ambient:Pt(t)})}currentUnitGlow(){return Bt(this.userSettings.graphicsOverrides().lighting?.falloffPower??C.lighting.falloffPower)}onUnitGlowChange(e){let t=V(e);t!==null&&this.patchLighting({falloffPower:zt(t)})}currentNameScale(){return this.userSettings.graphicsOverrides().name?.nameScaleFactor??C.name.nameScaleFactor}currentNameCull(){return this.userSettings.graphicsOverrides().name?.cullThreshold??C.name.cullThreshold}currentHoverFade(){return this.userSettings.graphicsOverrides().name?.hoverFadeAlpha??C.name.hoverFadeAlpha}currentHoverGlowWidth(){return this.userSettings.graphicsOverrides().name?.hoverGlowWidth??C.name.hoverGlowWidth}currentHoverGlowAlpha(){return this.userSettings.graphicsOverrides().name?.hoverGlowAlpha??C.name.hoverGlowAlpha}currentDarkNames(){return this.userSettings.graphicsOverrides().name?.darkNames??!C.name.fillUsePlayerColor}onNameScaleChange(e){let t=V(e);t!==null&&this.patchName({nameScaleFactor:t})}onNameCullChange(e){let t=V(e);t!==null&&this.patchName({cullThreshold:t})}onHoverFadeChange(e){let t=V(e);t!==null&&this.patchName({hoverFadeAlpha:t})}onHoverGlowWidthChange(e){let t=V(e);t!==null&&this.patchName({hoverGlowWidth:t})}onHoverGlowAlphaChange(e){let t=V(e);t!==null&&this.patchName({hoverGlowAlpha:t})}onToggleNamesColored(){this.patchName({darkNames:!this.currentDarkNames()})}currentIconSize(){return this.userSettings.graphicsOverrides().structure?.iconSize??C.structure.iconSize}onIconSizeChange(e){let t=V(e);t!==null&&this.patchStructure({iconSize:t})}currentClassicIcons(){return this.userSettings.graphicsOverrides().structure?.classicIcons??!0}onToggleClassicIcons(){this.patchStructure({classicIcons:!this.currentClassicIcons()})}currentClassicNumbers(){return this.userSettings.graphicsOverrides().structure?.classicNumbers??!0}onToggleClassicNumbers(){this.patchStructure({classicNumbers:!this.currentClassicNumbers()})}currentShowDots(){return this.userSettings.graphicsOverrides().structure?.showDots??!0}onToggleShowDots(){this.patchStructure({showDots:!this.currentShowDots()})}currentNavalHighlight(){return this.userSettings.graphicsOverrides().mapOverlay?.navalHighlight??C.mapOverlay.navalHighlight}onToggleNavalHighlight(){this.patchMapOverlay({navalHighlight:!this.currentNavalHighlight()})}currentClassicBotColors(){return this.userSettings.graphicsOverrides().classicBotColors??!1}onToggleClassicBotColors(){let e=this.userSettings.graphicsOverrides();this.writeOverrides({...e,classicBotColors:!this.currentClassicBotColors()}),this.requestUpdate()}currentHighlightFill(){return this.userSettings.graphicsOverrides().mapOverlay?.highlightFillBrighten??C.mapOverlay.highlightFillBrighten}currentHighlightBrighten(){return this.userSettings.graphicsOverrides().mapOverlay?.highlightBrighten??C.mapOverlay.highlightBrighten}currentHighlightThicken(){return this.userSettings.graphicsOverrides().mapOverlay?.highlightThicken??C.mapOverlay.highlightThicken}currentTerritorySat(){return this.userSettings.graphicsOverrides().mapOverlay?.territorySaturation??C.mapOverlay.territorySaturation}currentTerritoryAlpha(){return this.userSettings.graphicsOverrides().mapOverlay?.territoryAlpha??C.mapOverlay.territoryAlpha}currentAltViewFillAlpha(){return this.userSettings.graphicsOverrides().altView?.fillAlpha??C.altView.fillAlpha}currentCoordinateGridOpacity(){return this.userSettings.graphicsOverrides().mapOverlay?.coordinateGridOpacity??C.mapOverlay.coordinateGridOpacity}currentRailMinZoom(){return this.userSettings.graphicsOverrides().railroad?.railMinZoom??C.railroad.railMinZoom}currentRailThickness(){return this.userSettings.graphicsOverrides().railroad?.railThickness??C.railroad.railThickness}onHighlightFillChange(e){let t=V(e);t!==null&&this.patchMapOverlay({highlightFillBrighten:t})}onHighlightBrightenChange(e){let t=V(e);t!==null&&this.patchMapOverlay({highlightBrighten:t})}onHighlightThickenChange(e){let t=V(e);t!==null&&this.patchMapOverlay({highlightThicken:t})}onTerritorySatChange(e){let t=V(e);t!==null&&this.patchMapOverlay({territorySaturation:t})}onTerritoryAlphaChange(e){let t=V(e);t!==null&&this.patchMapOverlay({territoryAlpha:t})}onAltViewFillAlphaChange(e){let t=V(e);t!==null&&this.patchAltView({fillAlpha:t})}onCoordinateGridOpacityChange(e){let t=V(e);t!==null&&this.patchMapOverlay({coordinateGridOpacity:t})}onRailDrawDistanceChange(e){let t=V(e);t!==null&&this.patchRailroad({railMinZoom:bt-t})}onRailThicknessChange(e){let t=V(e);t!==null&&this.patchRailroad({railThickness:t})}isLayerVisible(e){return Se(this.userSettings.graphicsOverrides(),e)}layerName(e){let t=`map_layers.${e}`,n=p(t);return n===t?e:n}onToggleLayer(e){let t=this.userSettings.graphicsOverrides(),n={...t.mapLayerVisibility??{},[e]:!this.isLayerVisible(e)};this.writeOverrides({...t,mapLayerVisibility:n}),this.requestUpdate()}getLayerAlpha(e,t){return Ce(this.userSettings.graphicsOverrides(),e,t)}onLayerAlphaSliderChange(e,t){let n=V(t);if(n===null)return;let r=this.userSettings.graphicsOverrides(),i=r.mapLayerAlpha??{};this.writeOverrides({...r,mapLayerAlpha:{...i,[e]:n}}),this.requestUpdate()}currentBackgroundColor(){return this.userSettings.graphicsOverrides().terrain?.backgroundColor??C.terrain.backgroundColor}currentOceanColor(){return this.userSettings.graphicsOverrides().terrain?.oceanColor??C.terrain.oceanColor}currentSandColor(){return this.userSettings.graphicsOverrides().terrain?.sandColor??C.terrain.sandColor}currentPlainsColor(){return this.userSettings.graphicsOverrides().terrain?.plainsColor??C.terrain.plainsColor}currentHighlandColor(){return this.userSettings.graphicsOverrides().terrain?.highlandColor??C.terrain.highlandColor}currentMountainColor(){return this.userSettings.graphicsOverrides().terrain?.mountainColor??C.terrain.mountainColor}currentNukeColor(){return this.userSettings.graphicsOverrides().mapOverlay?.staleNukeColor??Ut}static normalizeHex(e){let t=B(e);if(typeof t!=`string`)return null;let n=Vt.exec(t.trim());return n===null?null:`#${n[1].toLowerCase()}`}onBackgroundColorChange(e){let t=I.normalizeHex(e);t!==null&&this.patchTerrain({backgroundColor:t})}onOceanColorChange(e){let t=I.normalizeHex(e);t!==null&&this.patchTerrain({oceanColor:t})}onSandColorChange(e){let t=I.normalizeHex(e);t!==null&&this.patchTerrain({sandColor:t})}onPlainsColorChange(e){let t=I.normalizeHex(e);t!==null&&this.patchTerrain({plainsColor:t})}onHighlandColorChange(e){let t=I.normalizeHex(e);t!==null&&this.patchTerrain({highlandColor:t})}onMountainColorChange(e){let t=I.normalizeHex(e);t!==null&&this.patchTerrain({mountainColor:t})}onNukeColorChange(e){let t=I.normalizeHex(e);t!==null&&this.patchMapOverlay({staleNukeColor:t})}currentSpecialEffects(){return this.userSettings.graphicsOverrides().passEnabled?.fx??C.passEnabled.fx}onToggleSpecialEffects(){this.patchPassEnabled({fx:!this.currentSpecialEffects()})}currentFallout(){return this.userSettings.graphicsOverrides().passEnabled?.fallout??C.passEnabled.falloutBloom}onToggleFallout(){this.patchPassEnabled({fallout:!this.currentFallout()})}currentGlowStrength(){return this.userSettings.graphicsOverrides().smallPlayerGlow?.strength??C.smallPlayerGlow.strength}onGlowStrengthChange(e){let t=V(e);t!==null&&this.patchSmallPlayerGlow({strength:t/100})}currentCosmetics(){return this.userSettings.graphicsOverrides().cosmetics??{}}patchCosmetics(e){let t=this.userSettings.graphicsOverrides();this.writeOverrides({...t,cosmetics:{...t.cosmetics,...e}}),this.requestUpdate()}onCosmeticsShowFromChange(e){let t=B(e),n=a.find(e=>e===t);n!==void 0&&this.patchCosmetics({showFrom:n})}onToggleCosmeticCategory(e){this.patchCosmetics({[e]:this.currentCosmetics()[e]===!1})}onFlagOpacityChange(e){let t=V(e);t!==null&&this.patchCosmetics({flagOpacity:t})}onResetClick(){Te(this.userSettings,{}),this.requestUpdate()}static section(e){return S`<div
      class="text-white/60 text-xs font-semibold uppercase tracking-wider px-1 pt-3"
    >
      ${p(e)}
    </div>`}renderMapLayers(){if(this.mapLayers.length===0)return g;let e=this.userSettings.mapLayers();return S`
      <div data-map-layers>
        ${I.section(`graphics_setting.section_map_layers`)}
        ${this.mapLayers.map(t=>{let n=this.getLayerAlpha(t.id,t.alpha);return S`
            <div class="flex flex-col gap-2">
              <setting-toggle
                label=${this.layerName(t.id)}
                description=${`${t.placement===`land`?p(`graphics_setting.layer_placement_land`):p(`graphics_setting.layer_placement_water`)}${t.nukeable?` · ${p(`graphics_setting.layer_nukeable`)}`:``}`}
                id=${`map-layer-${t.id}-toggle`}
                .checked=${this.isLayerVisible(t.id)}
                ?disabled=${!e}
                @change=${()=>this.onToggleLayer(t.id)}
              ></setting-toggle>
              ${e&&this.isLayerVisible(t.id)?S`<setting-slider
                      label=${`${this.layerName(t.id)} — ${p(`graphics_setting.layer_alpha_label`)}`}
                      description=""
                      id=${`map-layer-${t.id}-alpha-slider`}
                      min=${Tt}
                      max=${Et}
                      step=${Dt}
                      unit=""
                      .formatValue=${e=>e.toFixed(2)}
                      .value=${n}
                      @change=${e=>this.onLayerAlphaSliderChange(t.id,e)}
                    ></setting-slider>`:g}
            </div>
          `})}
      </div>
    `}renderCosmetics(){let e=this.currentCosmetics(),t=e.showFrom??`everyone`,n=b();return S`
      <!-- 👑 Cosmetics -->
      ${I.section(n?`graphics_setting.cosmetics_flags_label`:`graphics_setting.section_cosmetics`)}
      ${n?g:S`<setting-select
              label=${p(`graphics_setting.cosmetics_show_from_label`)}
              description=${p(`graphics_setting.cosmetics_show_from_desc`)}
              id="cosmetics-show-from-select"
              .options=${a.map(e=>({value:e,label:p(Me[e])}))}
              .value=${t}
              @change=${this.onCosmeticsShowFromChange}
            ></setting-select>`}
      ${Ne.filter(({key:e})=>!n||e===`flags`).map(({key:n,labelKey:r,descKey:i})=>S`
          <setting-toggle
            label=${p(r)}
            description=${p(i)}
            id=${`cosmetics-${n}-toggle`}
            .checked=${e[n]!==!1}
            ?disabled=${t===`self`||t===`none`}
            @change=${()=>this.onToggleCosmeticCategory(n)}
          ></setting-toggle>
        `)}

      <setting-slider
        label=${p(`graphics_setting.cosmetics_flag_opacity_label`)}
        description=${p(`graphics_setting.cosmetics_flag_opacity_desc`)}
        id="flag-opacity-slider"
        min=${ke}
        max=${Ae}
        step=${je}
        unit=""
        .formatValue=${e=>e.toFixed(2)}
        .value=${e.flagOpacity??C.name.flagAlpha}
        @change=${this.onFlagOpacityChange}
      ></setting-slider>
    `}render(){let e=e=>e.toFixed(2),t=e=>e.toFixed(3),n=e=>e.toFixed(1),r=e=>String(Math.round(e));return S`
      <!-- 💡 Lighting -->
      ${I.section(`graphics_setting.section_lighting`)}
      ${be()===`day`?S`<setting-slider
              label=${p(`graphics_setting.lighting_ambient_label`)}
              description=${p(`graphics_setting.lighting_ambient_desc`)}
              id="ambient-light-slider"
              min=${jt}
              max=${L}
              step=${Mt}
              unit=""
              .formatValue=${r}
              .value=${this.currentAmbientLevel()}
              @change=${this.onAmbientLevelChange}
            ></setting-slider>`:g}

      <setting-slider
        label=${p(`graphics_setting.lighting_unit_glow_label`)}
        description=${p(`graphics_setting.lighting_unit_glow_desc`)}
        id="unit-glow-slider"
        min=${It}
        max=${R}
        step=${Lt}
        unit=""
        .formatValue=${r}
        .value=${this.currentUnitGlow()}
        @change=${this.onUnitGlowChange}
      ></setting-slider>

      <!-- 🏷️ Name labels -->
      ${I.section(`graphics_setting.section_name_labels`)}
      <setting-slider
        label=${p(`graphics_setting.name_scale_label`)}
        description=""
        id="name-scale-slider"
        min=${Pe}
        max=${Fe}
        step=${Ie}
        unit=""
        .formatValue=${e}
        .value=${this.currentNameScale()}
        @change=${this.onNameScaleChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.name_cull_label`)}
        description=${p(`graphics_setting.name_cull_desc`)}
        id="name-cull-slider"
        min=${Le}
        max=${Re}
        step=${ze}
        unit=""
        .formatValue=${t}
        .value=${this.currentNameCull()}
        @change=${this.onNameCullChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.hover_fade_label`)}
        description=${p(`graphics_setting.hover_fade_desc`)}
        id="hover-fade-slider"
        min=${Be}
        max=${Ve}
        step=${He}
        unit=""
        .formatValue=${e}
        .value=${this.currentHoverFade()}
        @change=${this.onHoverFadeChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.hover_glow_width_label`)}
        description=${p(`graphics_setting.hover_glow_width_desc`)}
        id="hover-glow-width-slider"
        min=${Ue}
        max=${We}
        step=${Ge}
        unit=""
        .formatValue=${n}
        .value=${this.currentHoverGlowWidth()}
        @change=${this.onHoverGlowWidthChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.hover_glow_alpha_label`)}
        description=${p(`graphics_setting.hover_glow_alpha_desc`)}
        id="hover-glow-alpha-slider"
        min=${Ke}
        max=${qe}
        step=${Je}
        unit=""
        .formatValue=${e}
        .value=${this.currentHoverGlowAlpha()}
        @change=${this.onHoverGlowAlphaChange}
      ></setting-slider>

      <setting-toggle
        label=${p(`graphics_setting.colored_names_label`)}
        description=${p(`graphics_setting.colored_names_desc`)}
        id="colored-names-toggle"
        .checked=${!this.currentDarkNames()}
        @change=${this.onToggleNamesColored}
      ></setting-toggle>

      <!-- 🏰 Structure icons -->
      ${I.section(`graphics_setting.section_structure_icons`)}
      <setting-slider
        label=${p(`graphics_setting.icon_size_label`)}
        description=${p(`graphics_setting.icon_size_desc`)}
        id="icon-size-slider"
        min=${Ye}
        max=${Xe}
        step=${Ze}
        unit=""
        .formatValue=${r}
        .value=${this.currentIconSize()}
        @change=${this.onIconSizeChange}
      ></setting-slider>

      <setting-toggle
        label=${p(`graphics_setting.classic_icons_label`)}
        description=${p(`graphics_setting.classic_icons_desc`)}
        id="classic-icons-toggle"
        .checked=${this.currentClassicIcons()}
        @change=${this.onToggleClassicIcons}
      ></setting-toggle>

      <setting-toggle
        label=${p(`graphics_setting.classic_numbers_label`)}
        description=${p(`graphics_setting.classic_numbers_desc`)}
        id="classic-numbers-toggle"
        .checked=${this.currentClassicNumbers()}
        @change=${this.onToggleClassicNumbers}
      ></setting-toggle>

      <setting-toggle
        label=${p(`graphics_setting.structure_dots_label`)}
        description=${p(`graphics_setting.structure_dots_desc`)}
        id="structure-dots-toggle"
        .checked=${this.currentShowDots()}
        @change=${this.onToggleShowDots}
      ></setting-toggle>

      <!-- 🗺️ Map -->
      ${I.section(`graphics_setting.section_map`)}
      <setting-toggle
        label=${p(`graphics_setting.naval_hover_highlight_label`)}
        description=${p(`graphics_setting.naval_hover_highlight_desc`)}
        id="naval-highlight-toggle"
        .checked=${this.currentNavalHighlight()}
        @change=${this.onToggleNavalHighlight}
      ></setting-toggle>

      <setting-toggle
        label=${p(`graphics_setting.classic_bot_colors_label`)}
        description=${p(`graphics_setting.classic_bot_colors_desc`)}
        id="classic-bot-colors-toggle"
        .checked=${this.currentClassicBotColors()}
        @change=${this.onToggleClassicBotColors}
      ></setting-toggle>

      <setting-slider
        label=${p(`graphics_setting.highlight_fill_label`)}
        description=${p(`graphics_setting.highlight_fill_desc`)}
        id="highlight-fill-slider"
        min=${Qe}
        max=${$e}
        step=${et}
        unit=""
        .formatValue=${e}
        .value=${this.currentHighlightFill()}
        @change=${this.onHighlightFillChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.highlight_brighten_label`)}
        description=${p(`graphics_setting.highlight_brighten_desc`)}
        id="highlight-brighten-slider"
        min=${tt}
        max=${nt}
        step=${rt}
        unit=""
        .formatValue=${e}
        .value=${this.currentHighlightBrighten()}
        @change=${this.onHighlightBrightenChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.highlight_thicken_label`)}
        description=${p(`graphics_setting.highlight_thicken_desc`)}
        id="highlight-thicken-slider"
        min=${it}
        max=${at}
        step=${ot}
        unit=""
        .formatValue=${r}
        .value=${this.currentHighlightThicken()}
        @change=${this.onHighlightThickenChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.territory_sat_label`)}
        description=${p(`graphics_setting.territory_sat_desc`)}
        id="territory-saturation-slider"
        min=${st}
        max=${ct}
        step=${lt}
        unit=""
        .formatValue=${e}
        .value=${this.currentTerritorySat()}
        @change=${this.onTerritorySatChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.territory_alpha_label`)}
        description=${p(`graphics_setting.territory_alpha_desc`)}
        id="territory-alpha-slider"
        min=${ut}
        max=${dt}
        step=${ft}
        unit=""
        .formatValue=${e}
        .value=${this.currentTerritoryAlpha()}
        @change=${this.onTerritoryAlphaChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.alt_view_fill_alpha_label`)}
        description=${p(`graphics_setting.alt_view_fill_alpha_desc`)}
        id="alt-view-fill-alpha-slider"
        min=${pt}
        max=${mt}
        step=${ht}
        unit=""
        .formatValue=${e}
        .value=${this.currentAltViewFillAlpha()}
        @change=${this.onAltViewFillAlphaChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.coordinate_grid_opacity_label`)}
        description=${p(`graphics_setting.coordinate_grid_opacity_desc`)}
        id="coordinate-grid-opacity-slider"
        min=${gt}
        max=${_t}
        step=${vt}
        unit=""
        .formatValue=${e}
        .value=${this.currentCoordinateGridOpacity()}
        @change=${this.onCoordinateGridOpacityChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.rail_distance_label`)}
        description=${p(`graphics_setting.rail_distance_desc`)}
        id="rail-distance-slider"
        min=${yt}
        max=${bt}
        step=${xt}
        unit=""
        .formatValue=${n}
        .value=${bt-this.currentRailMinZoom()}
        @change=${this.onRailDrawDistanceChange}
      ></setting-slider>

      <setting-slider
        label=${p(`graphics_setting.rail_thickness_label`)}
        description=${p(`graphics_setting.rail_thickness_desc`)}
        id="rail-thickness-slider"
        min=${St}
        max=${Ct}
        step=${wt}
        unit=""
        .formatValue=${n}
        .value=${this.currentRailThickness()}
        @change=${this.onRailThicknessChange}
      ></setting-slider>

      ${this.renderMapLayers()}

      <!-- ⛰️ Terrain -->
      ${I.section(`graphics_setting.section_terrain`)}
      <setting-color
        label=${p(`graphics_setting.background_color_label`)}
        description=${p(`graphics_setting.background_color_desc`)}
        id="background-color-picker"
        .value=${this.currentBackgroundColor()}
        @change=${this.onBackgroundColorChange}
      ></setting-color>

      <setting-color
        label=${p(`graphics_setting.ocean_color_label`)}
        description=${p(`graphics_setting.ocean_color_desc`)}
        id="ocean-color-picker"
        .value=${this.currentOceanColor()}
        @change=${this.onOceanColorChange}
      ></setting-color>

      <setting-color
        label=${p(`graphics_setting.sand_color_label`)}
        description=${p(`graphics_setting.sand_color_desc`)}
        id="sand-color-picker"
        .value=${this.currentSandColor()}
        @change=${this.onSandColorChange}
      ></setting-color>

      <setting-color
        label=${p(`graphics_setting.plains_color_label`)}
        description=${p(`graphics_setting.plains_color_desc`)}
        id="plains-color-picker"
        .value=${this.currentPlainsColor()}
        @change=${this.onPlainsColorChange}
      ></setting-color>

      <setting-color
        label=${p(`graphics_setting.highland_color_label`)}
        description=${p(`graphics_setting.highland_color_desc`)}
        id="highland-color-picker"
        .value=${this.currentHighlandColor()}
        @change=${this.onHighlandColorChange}
      ></setting-color>

      <setting-color
        label=${p(`graphics_setting.mountain_color_label`)}
        description=${p(`graphics_setting.mountain_color_desc`)}
        id="mountain-color-picker"
        .value=${this.currentMountainColor()}
        @change=${this.onMountainColorChange}
      ></setting-color>

      <setting-color
        label=${p(`graphics_setting.nuke_color_label`)}
        description=${p(`graphics_setting.nuke_color_desc`)}
        id="nuke-color-picker"
        .value=${this.currentNukeColor()}
        @change=${this.onNukeColorChange}
      ></setting-color>

      <!-- ✨ Effects -->
      ${I.section(`graphics_setting.section_effects`)}
      <setting-toggle
        label=${p(`user_setting.special_effects_label`)}
        description=${p(`user_setting.special_effects_desc`)}
        id="special-effects-toggle"
        .checked=${this.currentSpecialEffects()}
        @change=${this.onToggleSpecialEffects}
      ></setting-toggle>

      <setting-toggle
        label=${p(`graphics_setting.fallout_label`)}
        description=${p(`graphics_setting.fallout_desc`)}
        id="fallout-toggle"
        .checked=${this.currentFallout()}
        @change=${this.onToggleFallout}
      ></setting-toggle>

      <setting-slider
        label=${p(`user_setting.highlight_glow_strength_label`)}
        description=${p(`user_setting.highlight_small_players_desc`)}
        id="glow-strength-slider"
        min=${Ot}
        max=${kt}
        step=${At}
        .value=${Math.round(this.currentGlowStrength()*100)}
        @change=${this.onGlowStrengthChange}
      ></setting-slider>

      ${this.renderCosmetics()}

      <button
        id="graphics-reset"
        class="flex flex-col items-start w-full p-4 mt-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-left"
        @click=${this.onResetClick}
      >
        <div class="text-white font-bold text-base block mb-1">
          ${p(`graphics_setting.reset_label`)}
        </div>
        <div class="text-white/50 text-sm leading-snug">
          ${p(`graphics_setting.reset_desc`)}
        </div>
      </button>
    `}};f([h({attribute:!1})],Wt.prototype,`mapLayers`,void 0),Wt=I=f([y(`graphics-advanced-settings`)],Wt);function Gt(e){return S`
    <setting-slider
      label=${p(`user_setting.hud_opacity_label`)}
      description=${p(`user_setting.hud_opacity_desc`)}
      id="hud-opacity-slider"
      .value=${e.hudOpacity()*100}
      @change=${t=>{let n=t.detail?.value;if(typeof n!=`number`||!Number.isFinite(n)){console.warn(`Slider event missing finite detail.value`);return}e.setHudOpacity(n/100),me(e.hudOpacity())}}
    ></setting-slider>
  `}function Kt(e,t,n,r,i){return S`
    <setting-select
      label=${e}
      description=${t}
      .options=${[{value:`auto`,label:p(`user_setting.hud_scale_auto`)},...n.map(e=>({value:e,label:p(`user_setting.display_ui_scale_option`,{scale:e})}))]}
      .value=${String(r??`auto`)}
      @change=${e=>{let t=e.detail.value;i(typeof t==`number`?t:null)}}
    ></setting-select>
  `}function qt(e){return te()?Kt(p(`user_setting.hud_scale_label`),p(`user_setting.hud_scale_desc`),re,e.hudScale(),t=>{e.setHudScale(t),s(e)}):g}function Jt(e){return te()?Kt(p(`user_setting.notification_scale_label`),p(`user_setting.notification_scale_desc`),r,e.notificationScale(),t=>{e.setNotificationScale(t),s(e)}):g}var Yt=3e3,Xt=8e3,Zt=1500,Qt=40,$t=18,en=1.1,tn=48,nn=6e4,rn=16*6e4,an=1e3,on=class{constructor(e,t,n){this.current=e,this.lowest=t,this.frames=0,this.slowWindows=0,this.fullSince=null,this.trial=null,this.climbWait=nn,this.dropWait=nn,this.noDropBefore=-1/0,this.windowStart=n+Xt,this.lastFrame=n}get level(){return this.current}canDrop(e){return this.current<this.lowest&&e>=this.noDropBefore}frame(e){let t=e-this.lastFrame>an;if(this.lastFrame=e,t)return this.startWindow(e+Zt),!1;if(e<this.windowStart)return!1;this.frames++;let n=e-this.windowStart;if(n<Yt)return!1;let r=this.frames*1e3/n;return this.startWindow(e),this.judge(r,e)}startWindow(e){this.windowStart=e,this.frames=0}judge(e,t){let n=e<Qt,{trial:r}=this;if(this.trial=null,r!==null&&n){if(r.from>this.current)return this.climbWait=Math.min(this.climbWait*4,rn),this.goTo(r.from,t);if(e<r.fps*en)return this.noDropBefore=t+this.dropWait,this.dropWait=Math.min(this.dropWait*4,rn),this.goTo(r.from,t)}return n?(this.fullSince=null,this.slowWindows++,!(this.slowWindows>=2||e<$t)||this.current>=this.lowest||t<this.noDropBefore?!1:(this.trial={from:this.current,fps:e},this.goTo(e<$t?this.lowest:this.current+1,t))):(this.slowWindows=0,e<tn?(this.fullSince=null,!1):(this.fullSince??=t,this.current===0||t-this.fullSince<this.climbWait?!1:(this.trial={from:this.current,fps:e},this.goTo(this.current-1,t))))}goTo(e,t){return this.current=e,this.slowWindows=0,this.fullSince=null,this.startWindow(t+Zt),!0}},H=[`high`,`medium`,`low`],sn={high:{scale:1,lights:!0,effects:`full`},medium:{scale:.75,lights:!0,effects:`light`},low:{scale:.55,lights:!1,effects:`least`}},cn=`sovnation:map-quality`,U=`sovnation:map-quality-auto`,W=`sovnation:map-quality-changed`;function G(e){try{return localStorage.getItem(e)}catch{return null}}function K(e,t){try{localStorage.setItem(e,t)}catch{}}function q(e){return H.includes(e)}function J(){let e=G(cn);return q(e)?e:`auto`}function ln(e){K(cn,e),e===`auto`&&K(U,H[0]),window.dispatchEvent(new CustomEvent(W,{detail:e}))}function un(){let e=J(),t=e===`auto`?G(U):e;return q(t)&&!sn[t].lights}function dn(e){return window.addEventListener(W,e),()=>window.removeEventListener(W,e)}var fn=class{constructor(e){this.view=e,this.auto=null,this.quality=H[0],this.onChanged=e=>{this.choose(e.detail)},this.choose(J()),window.addEventListener(W,this.onChanged)}get current(){return this.quality}canLighten(e){return this.auto?.canDrop(e)===!0}frame(e){this.auto?.frame(e)===!0&&(this.show(H[this.auto.level]),K(U,this.quality))}stop(){window.removeEventListener(W,this.onChanged)}choose(e){if(e!==`auto`){this.auto=null,this.show(e);return}let t=G(U),n=q(t)?t:H[0];this.auto=new on(H.indexOf(n),H.length-1,performance.now()),this.show(n)}show(e){this.quality=e,this.view.setQuality(sn[e])}};function pn(){return S`
    <setting-select
      id="map-quality-select"
      label=${p(`user_setting.map_quality_label`)}
      description=${p(`user_setting.map_quality_desc`)}
      .options=${[`auto`,...H].map(e=>({value:e,label:p(`user_setting.map_quality_${e}`)}))}
      .value=${J()}
      @change=${e=>ln(e.detail.value)}
    ></setting-select>
  `}function mn(e){return S`
    <setting-toggle
      label=${p(`user_setting.reduce_motion_label`)}
      description=${p(`user_setting.reduce_motion_desc`)}
      id="reduce-motion-toggle"
      .checked=${fe()}
      @change=${t=>{e.setReduceMotion(t.target.checked),le(e)}}
    ></setting-toggle>
  `}var Y=class extends ge{constructor(...e){super(...e),this.mapLayers=[],this.userSettings=new d}modalConfig(){return{sidePanel:!0}}renderHeaderSlot(){return S`
      <div
        class="flex items-center justify-between gap-3 p-3 border-b border-(--da-line)"
      >
        <h2 class="text-base font-semibold text-white">
          ${p(`user_setting.tab_graphics`)}
        </h2>
        <button
          type="button"
          class="flex items-center justify-center w-8 h-8 rounded-sm text-(--da-sub) hover:text-(--da-ink) focus-visible:outline-2 focus-visible:outline-blue-400"
          aria-label=${p(`common.close`)}
          @click=${()=>this.close()}
        >
          <of-icon name="close" class="h-5 w-5"></of-icon>
        </button>
      </div>
    `}renderBody(){return this.isOpen()?S`
      <div class="graphics-settings-panel flex flex-col px-4 pb-4">
        ${mn(this.userSettings)} ${pn()}
        ${Gt(this.userSettings)}
        ${qt(this.userSettings)}
        ${Jt(this.userSettings)}
        <graphics-advanced-settings
          class="flex flex-col"
          .mapLayers=${this.mapLayers}
        ></graphics-advanced-settings>
        <div
          class="text-(--da-sub) text-xs font-semibold uppercase tracking-wider pt-4 pb-2"
        >
          ${p(`user_setting.graphics_preset_label`)}
        </div>
        <graphics-preset-selector></graphics-preset-selector>
        <graphics-preset-tools></graphics-preset-tools>
      </div>
    `:S``}onOpen(e){this.onReturn=typeof e?.onReturn==`function`?e.onReturn:void 0}onClose(e){let t=this.onReturn;this.onReturn=void 0,e?.silent||t?.()}};f([h({attribute:!1})],Y.prototype,`mapLayers`,void 0),Y=f([y(`graphics-settings-modal`)],Y);function X(){if(typeof window>`u`)return null;let e=window.openfrontDesktop?.display;return typeof e?.getPrefs!=`function`||typeof e?.setPrefs!=`function`?null:e}function hn(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.x==`number`&&typeof t.y==`number`&&typeof t.width==`number`&&typeof t.height==`number`}function gn(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.id==`number`&&typeof t.label==`string`&&typeof t.primary==`boolean`&&typeof t.scaleFactor==`number`&&hn(t.bounds)}function _n(e){if(typeof e!=`object`||!e)return!1;let t=e;if(typeof t.activeDisplayId!=`number`||typeof t.preferredDisplayPresent!=`boolean`||!Array.isArray(t.displays)||!t.displays.every(gn)||typeof t.prefs!=`object`||t.prefs===null)return!1;let n=t.prefs;return n.mode!==`windowed`&&n.mode!==`borderless`||n.uiScale!==void 0&&(typeof n.uiScale!=`number`||!Number.isFinite(n.uiScale))?!1:n.displayId===null||typeof n.displayId==`number`}var Z=[.75,.9,1,1.1,1.25,1.5];function vn(e){return Z.includes(e)?[...Z]:[...Z,e].sort((e,t)=>e-t)}var yn=2e3;function bn(e){let{displays:t,prefs:n}=e,r=n.displayId??t.find(e=>e.primary)?.id??null;return r!==null&&t.some(e=>e.id===r)?r:e.activeDisplayId}var xn=e({UserSettingModal:()=>$});function Q(){console.warn(`[display] bridge call failed`)}var Sn=[`master`,`music`,`effects`,`alerts`,`ambience`,`interface`],Cn=[`effects`,`alerts`,`interface`],wn=1e4,Tn=new Set([`altKey`,`resetGfx`,`emojiMenuModifier`,`emojiMenu`,`quickChat`,`performanceOverlay`,`requestAlliance`,`breakAlliance`,`targetPlayer`,`donateTroops`,`donateGold`,`zoomOutMinus`,`zoomOutNumpad`,`zoomInEqual`,`zoomInNumpad`,`moveUpArrow`,`moveLeftArrow`,`moveDownArrow`,`moveRightArrow`]);function En(){return document.body.dataset.halloweenSeason!==void 0}var $=class extends ge{constructor(...e){super(...e),this.keyboardLayout=new ue(this),this.routerName=`settings`,this.mapLayers=[],this.onLayerVisibilityChange=null,this.onLayerAlphaChange=null,this.userSettings=new d,this.defaultKeybinds=pe(x.isMac),this.graphicsAdvancedOpen=!1,this.userKeybinds={},this.display=null,this.displayBusy=!1,this.displayUnsubscribe=null,this.displayRequestId=0,this.handleKeyboardDetected=()=>{this.requestUpdate()},this.onGraphicsChanged=()=>{we(this.userSettings,this.mapLayers,this.onLayerVisibilityChange,this.onLayerAlphaChange)},this.onPerformanceOverlayChanged=()=>{this.requestUpdate()},this.previewing=new Set,this.handleDisplayModeChange=e=>{let t=e.detail?.value;t!==`windowed`&&t!==`borderless`||this.applyDisplayPatch({mode:t})},this.handleUiScaleChange=e=>{let t=Number(e.detail?.value),n=this.currentUiScale,r=n===void 0?Z:vn(n);!Number.isFinite(t)||!r.includes(t)||this.applyDisplayPatch({uiScale:t})},this.handleDisplayMonitorChange=e=>{let t=e.detail?.value,n=typeof t==`number`?t:Number(t);if(!Number.isInteger(n))return;let r=this.display?.displays.find(e=>e.id===n);r!==void 0&&this.applyDisplayPatch({displayId:r.primary?null:r.id})}}connectedCallback(){super.connectedCallback(),this.inline||(this.routerName=void 0),this.loadKeybindsFromStorage(),window.addEventListener(n,this.handleKeyboardDetected),globalThis.addEventListener(`${l}:${_}`,this.onGraphicsChanged),globalThis.addEventListener(`${l}:${u}`,this.onGraphicsChanged),globalThis.addEventListener(`${l}:${o}`,this.onPerformanceOverlayChanged)}disconnectedCallback(){window.removeEventListener(n,this.handleKeyboardDetected),globalThis.removeEventListener(`${l}:${_}`,this.onGraphicsChanged),globalThis.removeEventListener(`${l}:${u}`,this.onGraphicsChanged),globalThis.removeEventListener(`${l}:${o}`,this.onPerformanceOverlayChanged),this.leaveDisplayTab(),super.disconnectedCallback()}loadKeybindsFromStorage(){let e=this.userSettings.parsedUserKeybinds();if(Object.keys(e).length===0){this.userKeybinds={};return}let t={};for(let[n,r]of Object.entries(e))if(typeof r==`string`)t[n]={value:r,key:r};else if(typeof r==`object`&&r&&!Array.isArray(r)){let e=r.value??`Null`,i=Array.isArray(e)?e.find(e=>typeof e==`string`):e,a=r.key??i,o=Array.isArray(a)?a.find(e=>typeof e==`string`):a;typeof i==`string`&&typeof o==`string`&&(t[n]={value:i,key:o})}this.userKeybinds=t}handleKeybindChange(e){let{action:n,value:r,key:i,prevValue:a}=e.detail,o={...this.defaultKeybinds};for(let[e,t]of Object.entries(this.userKeybinds)){let n=t.value;n===`Null`?delete o[e]:o[e]=n}let s=Object.entries(o).filter(([e,i])=>i===r&&e!==n&&!t(n,e,r)).map(([e])=>e),c=b()?s.filter(e=>Tn.has(e)):[];if(s.length>c.length&&r!==`Null`){let e=ie(r);window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:S`<span>
              ${(()=>{let t=`__KEY__`,[n,r]=p(`user_setting.keybind_conflict_error`,{key:t}).split(t);return S`${n}<kbd class="da-key" translate="no"
                    >${e}</kbd
                  >${r||``}`})()}
            </span>`,color:`red`,duration:3e3}}));let t=this.renderRoot.querySelector(`setting-keybind[action="${n}"]`);t&&(t.value=a??this.defaultKeybinds[n]??``,t.requestUpdate());return}this.userKeybinds={...this.userKeybinds,...Object.fromEntries(c.map(e=>[e,{value:`Null`,key:``}])),[n]:{value:r,key:i}},this.userSettings.setKeybinds(this.userKeybinds)}getKeyValue(e){let t=this.userKeybinds[e];if(!t)return;let n=t.value;return n===`Null`?``:n||void 0}getKeyChar(e){let t=this.userKeybinds[e];return ae(t,this.defaultKeybinds[e]||``,this.keyboardLayout.map)}performanceOverlayDescription(){let e=this.getKeyChar(`performanceOverlay`),t=p(`user_setting.performance_overlay_keybind_desc`);return e?p(`user_setting.performance_overlay_desc`,{description:t,key:e}):t}toggleEmojis(){this.userSettings.toggleEmojis(),console.log(`🤡 Emojis:`,this.userSettings.emojis()?`ON`:`OFF`)}toggleAlertFrame(){this.userSettings.toggleAlertFrame(),console.log(`🚨 Alert frame:`,this.userSettings.alertFrame()?`ON`:`OFF`)}toggleCursorCostLabel(){this.userSettings.toggleCursorCostLabel(),console.log(`💰 Cursor build cost:`,this.userSettings.cursorCostLabel()?`ON`:`OFF`)}toggleSnapBuildPreview(){this.userSettings.toggleSnapBuildPreview(),console.log(`🧲 Snap build preview:`,this.userSettings.snapBuildPreview()?`ON`:`OFF`)}toggleBuildMultiplierCycle(){this.userSettings.toggleBuildMultiplierCycle(),!this.userSettings.buildMultiplierCycle()&&this.uiState&&(this.uiState.upgradeMultiplier=1)}toggleAnonymousNames(){this.userSettings.toggleRandomName(),console.log(`🙈 Anonymous Names:`,this.userSettings.anonymousNames()?`ON`:`OFF`)}toggleLobbyIdVisibility(){this.userSettings.toggleLobbyIdVisibility(),console.log(`👁️ Hidden Lobby IDs:`,this.userSettings.lobbyIdVisibility()?`OFF`:`ON`)}toggleLobbyStartAlerts(e){let t=e.target.checked;if(this.userSettings.setLobbyStartAlerts(t),t&&typeof Notification<`u`&&Notification.permission==="default")try{Notification.requestPermission().catch(e=>{console.warn(`Failed to request game-start notification permission`,e)})}catch(e){console.warn(`Failed to request game-start notification permission`,e)}this.requestUpdate()}toggleReplayViewer(e){this.userSettings.setReplayViewer(e.target.checked)}toggleSteamLobbyLinks(){this.userSettings.setSteamLobbyLinks(this.userSettings.steamLobbyLinks()===`steam`?`browser`:`steam`)}toggleLeftClickOpensMenu(){this.userSettings.toggleLeftClickOpenMenu(),console.log(`🖱️ Left Click Opens Menu:`,this.userSettings.leftClickOpensMenu()?`ON`:`OFF`),this.requestUpdate()}toggleTabAttention(){this.userSettings.toggleTabAttention(),console.log(`🔔 Tab Attention:`,this.userSettings.tabAttention()?`ON`:`OFF`),this.requestUpdate()}currentAttackRatio(){return this.uiState?.attackRatio??this.userSettings.attackRatio()}sliderAttackRatio(e){let t=e.detail?.value;if(typeof t==`number`){let e=t/100;this.userSettings.setAttackRatio(e),this.requestUpdate()}else console.warn(`Slider event missing detail.value`,e)}changeAttackRatioIncrement(e){let t=e.detail?.value,n=typeof t==`number`?t:parseInt(String(t),10);if(!Number.isFinite(n)){console.warn(`Select event missing detail.value`,e);return}this.userSettings.setAttackRatioIncrement(Math.round(n)),this.requestUpdate()}sliderNukeAllianceSafetyDuration(e){let t=e.detail?.value;if(typeof t!=`number`){console.warn(`Slider event missing detail.value`,e);return}this.userSettings.setNukeAllianceSafetyDuration(t),this.requestUpdate()}toggleGoToPlayer(){this.userSettings.toggleGoToPlayer(),console.log(`🔍 Go to player:`,this.userSettings.goToPlayer()?`ON`:`OFF`)}toggleHalloweenTheme(){this.userSettings.toggleHalloweenTheme(),document.body.classList.toggle(`halloween-theme`,En()&&this.userSettings.halloweenTheme())}togglePerformanceOverlay(){this.userSettings.togglePerformanceOverlay()}toggleMapLayers(){this.userSettings.toggleMapLayers()}toggleHelpMessages(){this.userSettings.toggleHelpMessages(),console.log(`Help messages:`,this.userSettings.helpMessages()?`ON`:`OFF`)}toggleAttackingTroopsOverlay(){this.userSettings.toggleAttackingTroopsOverlay(),console.log(`Attacking troops overlay:`,this.userSettings.attackingTroopsOverlay()?`ON`:`OFF`)}sliderAudio(e,t){let n=t.detail?.value;if(typeof n!=`number`){console.warn(`Slider event missing detail.value`,t);return}this.userSettings.setAudioVolume(e,n/100),this.requestUpdate()}resetAudio(){this.userSettings.resetAudio(),this.requestUpdate()}toggleMuteOnBlur(e){this.userSettings.setMuteOnBlur(e.target.checked),this.requestUpdate()}toggleAlertsWhenUnfocused(e){this.userSettings.setAlertsWhenUnfocused(e.target.checked),this.requestUpdate()}async playTestCue(e){let t=i();if(t===null||this.previewing.has(e))return;this.previewing=new Set([...this.previewing,e]);let n;try{await Promise.race([t.previewCue(e),new Promise(e=>{n=setTimeout(e,wn)})])}catch(e){console.warn(`Failed to play audio preview`,e)}finally{n!==void 0&&clearTimeout(n);let t=new Set(this.previewing);t.delete(e),this.previewing=t}}renderTestButton(e,t){let n=!e.isAudible(`master`),r=n||!e.isAudible(t),i=n?`user_setting.audio_test_master_muted`:`user_setting.audio_test_muted`,a=this.previewing.has(t);return S`
      <button
        id="audio-${t}-test"
        class="self-end px-3 py-1 text-sm font-medium rounded-lg border border-white/10 text-white transition-colors ${r||a?`opacity-40 cursor-not-allowed`:`bg-white/5 hover:bg-white/15`}"
        data-sound="none"
        ?disabled=${r||a}
        title=${r?p(i):``}
        @click=${()=>this.playTestCue(t)}
      >
        ${p(`user_setting.audio_test`)}
      </button>
    `}renderVolumeSlider(e){let t=i();return S`
      <div class="flex flex-col gap-2">
        <setting-slider
          label="${p(`user_setting.audio_${e}`)}"
          description="${p(`user_setting.audio_${e}_desc`)}"
          id="audio-${e}-slider"
          min="0"
          max="100"
          unit=""
          .value=${Math.round(this.userSettings.audioVolume(e)*100)}
          @change=${t=>this.sliderAudio(e,t)}
        ></setting-slider>
        ${t!==null&&Cn.includes(e)?S`<div class="flex justify-end">
                ${this.renderTestButton(t,e)}
              </div>`:``}
      </div>
    `}renderAudioSettings(){let e=this.userSettings.muteOnBlur();return S`
      ${Sn.map(e=>this.renderVolumeSlider(e))}

      <setting-toggle
        label="${p(`user_setting.audio_mute_on_blur`)}"
        description="${p(`user_setting.audio_mute_on_blur_desc`)}"
        id="audio-mute-on-blur-toggle"
        .checked=${e}
        @change=${this.toggleMuteOnBlur}
      ></setting-toggle>

      <!-- Dependent on the row above: meaningless when nothing is muted. -->
      <div class="pl-6">
        <setting-toggle
          label="${p(`user_setting.audio_alerts_when_unfocused`)}"
          description="${p(`user_setting.audio_alerts_when_unfocused_desc`)}"
          id="audio-alerts-when-unfocused-toggle"
          .checked=${this.userSettings.alertsWhenUnfocused()}
          ?disabled=${!e}
          @change=${this.toggleAlertsWhenUnfocused}
        ></setting-toggle>
      </div>

      <div class="flex justify-end pt-2">
        <button
          id="audio-reset"
          class="px-3 py-1 text-sm font-medium rounded-lg border border-white/10 text-white bg-white/5 hover:bg-white/15 transition-colors"
          @click=${this.resetAudio}
        >
          ${p(`user_setting.audio_reset`)}
        </button>
      </div>
    `}modalConfig(){return{tabs:[{key:`gameplay`,label:p(`user_setting.tab_gameplay`)},{key:`graphics`,label:p(`user_setting.tab_graphics`)},...de()&&X()!==null?[{key:`display`,label:p(`user_setting.tab_display`)}]:[],{key:`audio`,label:p(`user_setting.tab_audio`)},...x.isTouch&&!x.hasKeyboard?[]:[{key:`keybinds`,label:p(`user_setting.tab_keybinds`)}],...b()?[]:[{key:`crowd_control`,label:p(`user_setting.tab_crowd_control`)}]]}}renderHeaderSlot(){return he({title:p(`user_setting.title`),onBack:()=>this.close(),ariaLabel:p(`common.back`),showDivider:!0})}render(){return S`${super.render()}
    ${this.inline?g:S`<graphics-settings-modal
            .mapLayers=${this.mapLayers}
          ></graphics-settings-modal>`}`}isGraphicsPanelOpen(){return this.querySelector(`graphics-settings-modal`)?.isOpen()===!0}openGraphicsPanel(e){if(this.inline)return this.graphicsAdvancedOpen=!this.graphicsAdvancedOpen,!0;let t=this.querySelector(`graphics-settings-modal`);if(!t)return!1;if(t.isOpen())return!0;if(t.mapLayers=this.mapLayers,this.isOpen()){let e=this.onReturn;this.onReturn=void 0,this.close(),t.open({onReturn:()=>this.open({tab:`graphics`,onReturn:e})})}else t.open({onReturn:e});return!0}renderBody(e){let t;switch(e){case`keybinds`:t=this.renderKeybindSettings();break;case`audio`:t=this.renderAudioSettings();break;case`graphics`:t=this.renderGraphicsSettings();break;case`display`:t=this.renderDisplaySettings();break;case`crowd_control`:t=S`<crowd-control-settings></crowd-control-settings>`;break;default:t=this.renderGameplaySettings()}return S`
      <div class="flex flex-col gap-2 p-4 lg:p-[1.4rem]">${t}</div>
    `}updated(){this.syncDisplayControls()}onTabEnter(e){e===`display`?this.enterDisplayTab():this.leaveDisplayTab()}onClose(){this.graphicsAdvancedOpen=!1,this.querySelector(`graphics-settings-modal`)?.close({silent:!0}),this.leaveDisplayTab();let e=this.onReturn;this.onReturn=void 0,e?.()}enterDisplayTab(){let e=X();if(e===null)return;this.leaveDisplayTab();let t=this.displayRequestId;if(this.readDisplaySnapshot(t),typeof e.subscribe==`function`)try{this.displayUnsubscribe=e.subscribe(e=>{_n(e)&&(this.displayRequestId++,this.adoptDisplaySnapshot(e),this.settleDisplayWrite())})}catch{this.displayUnsubscribe=null,Q()}}leaveDisplayTab(){let e=this.displayUnsubscribe;this.displayUnsubscribe=null;try{e?.()}catch{Q()}this.clearDisplaySettleTimer(),this.displayBusy=!1,this.displayRequestId++}async readDisplaySnapshot(e){let t=X();if(t!==null)try{let n=await t.getPrefs();if(e!==this.displayRequestId)return;this.adoptDisplaySnapshot(n)}catch{Q()}}adoptDisplaySnapshot(e){_n(e)&&(this.display=e)}applyDisplayPatch(e){let t=X();if(t===null||this.displayBusy)return;this.displayBusy=!0,this.displayRequestId++;let n=this.displayRequestId;this.clearDisplaySettleTimer(),this.displaySettleTimer=setTimeout(()=>{this.displaySettleTimer=void 0,this.displayBusy=!1,this.readDisplaySnapshot(n)},yn);let r;try{r=t.setPrefs(e)}catch{Q(),this.settleDisplayWrite();return}r.then(e=>{n===this.displayRequestId&&(this.adoptDisplaySnapshot(e),this.settleDisplayWrite())},()=>{Q(),n===this.displayRequestId&&this.settleDisplayWrite()})}settleDisplayWrite(){this.clearDisplaySettleTimer(),this.displayBusy=!1}syncDisplayControls(){let e=this.display;if(e===null||this.displayBusy||this.activeTab!==`display`)return;let t=this.querySelector(`#display-mode-select`);t&&t.value!==e.prefs.mode&&(t.value=e.prefs.mode);let n=this.querySelector(`#display-ui-scale-select`),r=e.prefs.uiScale;this.currentUiScale=r,n&&r!==void 0&&n.value!==String(r)&&(n.value=String(r));let i=this.querySelector(`#display-monitor-select`);if(i===null)return;let a=String(bn(e));i.value!==a&&(i.value=a)}clearDisplaySettleTimer(){this.displaySettleTimer!==void 0&&(clearTimeout(this.displaySettleTimer),this.displaySettleTimer=void 0)}displayOptionLabel(e,t){let n=e.label.trim(),r=n===``?p(`user_setting.display_unnamed`,{index:t+1}):n;return e.primary?`${r} (${p(`user_setting.display_primary`)})`:r}renderDisplaySettings(){let e=this.display,t=x.isMac?null:S`
          <div
            id="display-f11-hint"
            class="flex items-center gap-2 px-3 py-2 mb-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300/70 text-xs"
          >
            ${p(`user_setting.display_f11_hint`)}
          </div>
        `;if(e===null)return S`${t}`;let n=e.displays,r=bn(e),i=e.prefs.uiScale;return S`
      ${t} ${e.preferredDisplayPresent?null:S`
          <div
            id="display-missing-note"
            class="flex items-center gap-2 px-3 py-2 mb-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200/80 text-xs"
          >
            ${p(`user_setting.display_missing`)}
          </div>
        `}

      <setting-select
        id="display-mode-select"
        label=${p(`user_setting.display_mode_label`)}
        description=${p(`user_setting.display_mode_desc`)}
        .value=${e.prefs.mode}
        ?disabled=${this.displayBusy}
        .options=${[{value:`windowed`,label:p(`user_setting.display_mode_windowed`)},{value:`borderless`,label:p(`user_setting.display_mode_borderless`)}]}
        @change=${this.handleDisplayModeChange}
      ></setting-select>

      ${i===void 0?null:S`
              <setting-select
                id="display-ui-scale-select"
                label=${p(`user_setting.display_ui_scale_label`)}
                description=${p(`user_setting.display_ui_scale_desc`)}
                .value=${String(i)}
                ?disabled=${this.displayBusy}
                .options=${vn(i).map(e=>({value:e,label:p(`user_setting.display_ui_scale_option`,{scale:e})}))}
                @change=${this.handleUiScaleChange}
              ></setting-select>
            `}
      ${n.length>1?S`
              <setting-select
                id="display-monitor-select"
                label=${p(`user_setting.display_monitor_label`)}
                description=${p(`user_setting.display_monitor_desc`)}
                .value=${String(r)}
                ?disabled=${this.displayBusy}
                .options=${n.map((e,t)=>({value:e.id,label:this.displayOptionLabel(e,t)}))}
                @change=${this.handleDisplayMonitorChange}
              ></setting-select>
            `:null}
    `}renderBuildKeys(){let e=ve(ee.City),t=ye[e].items.findIndex(e=>e.type===ee.City);return S`<section class="sov-build-keys">
      <p>
        ${p(`user_setting.build_keys_rule`,{menu:e+1,line:t+1})}
      </p>
      <div>
        ${ye.map((e,t)=>S`<div>
              <b
                ><kbd>${t+1}</kbd> ${p(`build_category.${e.key}`)}</b
              >
              <ul>
                ${_e(e).map((e,n)=>S`<li>
                      <kbd>${t+1}</kbd><kbd>${n+1}</kbd> ${e.name}
                    </li>`)}
              </ul>
            </div>`)}
      </div>
    </section>`}renderKeybindSettings(){return S`
      <div
        class="flex items-center gap-2 px-3 py-2 mb-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300/70 text-xs"
      >
        <of-icon name="info" class="h-4 w-4 opacity-70"></of-icon>
        ${p(`user_setting.keybinds_hint`)}
      </div>

      <h2
        class="text-blue-200 text-xl font-bold mt-4 mb-3 border-b border-white/10 pb-2"
      >
        ${p(`user_setting.view_options`)}
      </h2>

      <setting-keybind
        action="toggleView"
        label=${p(`user_setting.toggle_view`)}
        description=${p(`user_setting.toggle_view_desc`)}
        defaultKey=${this.defaultKeybinds.toggleView}
        .value=${this.getKeyValue(`toggleView`)}
        .display=${this.getKeyChar(`toggleView`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="coordinateGrid"
        label=${p(`user_setting.coordinate_grid_label`)}
        description=${p(`user_setting.coordinate_grid_desc`)}
        defaultKey=${this.defaultKeybinds.coordinateGrid}
        .value=${this.getKeyValue(`coordinateGrid`)}
        .display=${this.getKeyChar(`coordinateGrid`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<setting-keybind
              action="altKey"
              .allowModifiers=${!0}
              label=${p(`user_setting.graphics_refresh_modifier`)}
              description=${p(`user_setting.graphics_refresh_modifier_desc`,{key:this.getKeyChar(`resetGfx`).toUpperCase()})}
              .defaultKey=${this.defaultKeybinds.altKey}
              .value=${this.getKeyValue(`altKey`)}
              .display=${this.getKeyChar(`altKey`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}
      ${b()?g:S`<setting-keybind
              action="resetGfx"
              label=${p(`help_modal.action_reset_gfx`)}
              description=${p(`user_setting.reset_gfx_desc`)}
              .defaultKey=${this.defaultKeybinds.resetGfx}
              .value=${this.getKeyValue(`resetGfx`)}
              .display=${this.getKeyChar(`resetGfx`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}

      <h2
        class="text-blue-200 text-xl font-bold mt-8 mb-3 border-b border-white/10 pb-2"
      >
        ${p(`user_setting.build_controls`)}
      </h2>

      <setting-keybind
        action="preventStacking"
        label=${p(`user_setting.prevent_stacking`)}
        description=${p(`user_setting.prevent_stacking_desc`)}
        defaultKey=${this.defaultKeybinds.preventStacking}
        .value=${this.getKeyValue(`preventStacking`)}
        .display=${this.getKeyChar(`preventStacking`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${this.renderBuildKeys()}

      <setting-keybind
        action="buildScrollModifier"
        .allowModifiers=${!0}
        label=${p(`user_setting.build_scroll_modifier`)}
        description=${p(`user_setting.build_scroll_modifier_desc`)}
        .defaultKey=${this.defaultKeybinds.buildScrollModifier}
        .value=${this.getKeyValue(`buildScrollModifier`)}
        .display=${this.getKeyChar(`buildScrollModifier`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <h2
        class="text-blue-200 text-xl font-bold mt-8 mb-3 border-b border-white/10 pb-2"
      >
        ${p(`user_setting.menu_shortcuts`)}
      </h2>

      <setting-keybind
        action="buildMenuModifier"
        .allowModifiers=${!0}
        label=${p(`user_setting.build_menu_modifier`)}
        description=${p(`user_setting.build_menu_modifier_desc`)}
        .defaultKey=${this.defaultKeybinds.buildMenuModifier}
        .value=${this.getKeyValue(`buildMenuModifier`)}
        .display=${this.getKeyChar(`buildMenuModifier`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<setting-keybind
              action="emojiMenuModifier"
              .allowModifiers=${!0}
              label=${p(`user_setting.emoji_menu_modifier`)}
              description=${p(`user_setting.emoji_menu_modifier_desc`)}
              .defaultKey=${this.defaultKeybinds.emojiMenuModifier}
              .value=${this.getKeyValue(`emojiMenuModifier`)}
              .display=${this.getKeyChar(`emojiMenuModifier`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}
      ${b()?g:S`<setting-keybind
              action="emojiMenu"
              label=${p(`user_setting.emoji_menu`)}
              description=${p(`user_setting.emoji_menu_desc`)}
              defaultKey=${this.defaultKeybinds.emojiMenu}
              .value=${this.getKeyValue(`emojiMenu`)}
              .display=${this.getKeyChar(`emojiMenu`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}
      ${b()?g:S`<setting-keybind
              action="quickChat"
              label=${p(`user_setting.quick_chat`)}
              description=${p(`user_setting.quick_chat_desc`)}
              defaultKey=${this.defaultKeybinds.quickChat}
              .value=${this.getKeyValue(`quickChat`)}
              .display=${this.getKeyChar(`quickChat`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}

      <setting-keybind
        action="playerPanel"
        label=${p(`user_setting.player_panel`)}
        description=${p(`user_setting.player_panel_desc`)}
        defaultKey=${this.defaultKeybinds.playerPanel}
        .value=${this.getKeyValue(`playerPanel`)}
        .display=${this.getKeyChar(`playerPanel`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="pauseGame"
        label=${p(`user_setting.pause_game`)}
        description=${p(`user_setting.pause_game_desc`)}
        .defaultKey=${this.defaultKeybinds.pauseGame}
        .value=${this.getKeyValue(`pauseGame`)}
        .display=${this.getKeyChar(`pauseGame`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="gameSpeedUp"
        label=${p(`user_setting.game_speed_up`)}
        description=${p(`user_setting.game_speed_up_desc`)}
        .defaultKey=${this.defaultKeybinds.gameSpeedUp}
        .value=${this.getKeyValue(`gameSpeedUp`)}
        .display=${this.getKeyChar(`gameSpeedUp`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="gameSpeedDown"
        label=${p(`user_setting.game_speed_down`)}
        description=${p(`user_setting.game_speed_down_desc`)}
        .defaultKey=${this.defaultKeybinds.gameSpeedDown}
        .value=${this.getKeyValue(`gameSpeedDown`)}
        .display=${this.getKeyChar(`gameSpeedDown`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<setting-keybind
              action="performanceOverlay"
              label=${p(`user_setting.performance_overlay_label`)}
              description=${p(`user_setting.performance_overlay_keybind_desc`)}
              defaultKey=${this.defaultKeybinds.performanceOverlay}
              .value=${this.getKeyValue(`performanceOverlay`)}
              .display=${this.getKeyChar(`performanceOverlay`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}

      <h2
        class="text-blue-200 text-xl font-bold mt-8 mb-3 border-b border-white/10 pb-2"
      >
        ${p(`user_setting.attack_ratio_controls`)}
      </h2>

      <setting-keybind
        action="attackRatioDown"
        label=${p(`user_setting.attack_ratio_down`)}
        description=${p(`user_setting.attack_ratio_down_desc`,{amount:this.userSettings.attackRatioIncrement()})}
        defaultKey=${this.defaultKeybinds.attackRatioDown}
        .value=${this.getKeyValue(`attackRatioDown`)}
        .display=${this.getKeyChar(`attackRatioDown`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="attackRatioUp"
        label=${p(`user_setting.attack_ratio_up`)}
        description=${p(`user_setting.attack_ratio_up_desc`,{amount:this.userSettings.attackRatioIncrement()})}
        defaultKey=${this.defaultKeybinds.attackRatioUp}
        .value=${this.getKeyValue(`attackRatioUp`)}
        .display=${this.getKeyChar(`attackRatioUp`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <h2
        class="text-blue-200 text-xl font-bold mt-8 mb-3 border-b border-white/10 pb-2"
      >
        ${p(`user_setting.attack_keybinds`)}
      </h2>

      <setting-keybind
        action="boatAttack"
        label=${p(`user_setting.boat_attack`)}
        description=${p(`user_setting.boat_attack_desc`)}
        defaultKey=${this.defaultKeybinds.boatAttack}
        .value=${this.getKeyValue(`boatAttack`)}
        .display=${this.getKeyChar(`boatAttack`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="groundAttack"
        label=${p(`user_setting.ground_attack`)}
        description=${p(`user_setting.ground_attack_desc2`)}
        defaultKey=${this.defaultKeybinds.groundAttack}
        .value=${this.getKeyValue(`groundAttack`)}
        .display=${this.getKeyChar(`groundAttack`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="spreadArmy"
        label=${p(`user_setting.spread_army`)}
        description=${p(`user_setting.spread_army_desc`)}
        defaultKey=${this.defaultKeybinds.spreadArmy}
        .value=${this.getKeyValue(`spreadArmy`)}
        .display=${this.getKeyChar(`spreadArmy`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="operations"
        label=${p(`user_setting.operations`)}
        description=${p(`user_setting.operations_desc`)}
        defaultKey=${this.defaultKeybinds.operations}
        .value=${this.getKeyValue(`operations`)}
        .display=${this.getKeyChar(`operations`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="retaliateAttack"
        label=${p(`user_setting.retaliate_attack`)}
        description=${p(`user_setting.retaliate_attack_desc`)}
        defaultKey=${this.defaultKeybinds.retaliateAttack}
        .value=${this.getKeyValue(`retaliateAttack`)}
        .display=${this.getKeyChar(`retaliateAttack`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="swapDirection"
        label=${p(`user_setting.swap_direction`)}
        description=${p(`user_setting.swap_direction_desc`)}
        .defaultKey=${this.defaultKeybinds.swapDirection}
        .value=${this.getKeyValue(`swapDirection`)}
        .display=${this.getKeyChar(`swapDirection`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="boxSelectWarships"
        .allowModifiers=${!0}
        label=${p(`user_setting.box_select_warships`)}
        description=${p(`user_setting.box_select_warships_desc`)}
        .defaultKey=${this.defaultKeybinds.boxSelectWarships}
        .value=${this.getKeyValue(`boxSelectWarships`)}
        .display=${this.getKeyChar(`boxSelectWarships`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="selectAllWarships"
        label=${p(`user_setting.select_all_warships`)}
        description=${p(`user_setting.select_all_warships_desc`)}
        .defaultKey=${this.defaultKeybinds.selectAllWarships}
        .value=${this.getKeyValue(`selectAllWarships`)}
        .display=${this.getKeyChar(`selectAllWarships`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<h2
                class="text-blue-200 text-xl font-bold mt-8 mb-3 border-b border-white/10 pb-2"
              >
                ${p(`user_setting.ally_keybinds`)}
              </h2>

              <setting-keybind
                action="requestAlliance"
                label=${p(`user_setting.request_alliance`)}
                description=${p(`user_setting.request_alliance_desc`)}
                defaultKey=${this.defaultKeybinds.requestAlliance}
                .value=${this.getKeyValue(`requestAlliance`)}
                .display=${this.getKeyChar(`requestAlliance`)}
                @change=${this.handleKeybindChange}
              ></setting-keybind>

              <setting-keybind
                action="breakAlliance"
                label=${p(`user_setting.break_alliance`)}
                description=${p(`user_setting.break_alliance_desc`)}
                defaultKey=${this.defaultKeybinds.breakAlliance}
                .value=${this.getKeyValue(`breakAlliance`)}
                .display=${this.getKeyChar(`breakAlliance`)}
                @change=${this.handleKeybindChange}
              ></setting-keybind>

              <setting-keybind
                action="targetPlayer"
                label=${p(`user_setting.target_player`)}
                description=${p(`user_setting.target_player_desc`)}
                defaultKey=${this.defaultKeybinds.targetPlayer}
                .value=${this.getKeyValue(`targetPlayer`)}
                .display=${this.getKeyChar(`targetPlayer`)}
                @change=${this.handleKeybindChange}
              ></setting-keybind>

              <setting-keybind
                action="donateTroops"
                label=${p(`user_setting.donate_troops`)}
                description=${p(`user_setting.donate_troops_desc`)}
                defaultKey=${this.defaultKeybinds.donateTroops}
                .value=${this.getKeyValue(`donateTroops`)}
                .display=${this.getKeyChar(`donateTroops`)}
                @change=${this.handleKeybindChange}
              ></setting-keybind>

              <setting-keybind
                action="donateGold"
                label=${p(`user_setting.donate_gold`)}
                description=${p(`user_setting.donate_gold_desc`)}
                defaultKey=${this.defaultKeybinds.donateGold}
                .value=${this.getKeyValue(`donateGold`)}
                .display=${this.getKeyChar(`donateGold`)}
                @change=${this.handleKeybindChange}
              ></setting-keybind> `}

      <h2
        class="text-blue-200 text-xl font-bold mt-8 mb-3 border-b border-white/10 pb-2"
      >
        ${p(`user_setting.zoom_controls`)}
      </h2>

      <setting-keybind
        action="zoomOut"
        label=${p(`user_setting.zoom_out`)}
        description=${p(`user_setting.zoom_out_desc`)}
        defaultKey=${this.defaultKeybinds.zoomOut}
        .value=${this.getKeyValue(`zoomOut`)}
        .display=${this.getKeyChar(`zoomOut`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<setting-keybind
                action="zoomOutMinus"
                label=${p(`user_setting.zoom_out`)}
                description=${p(`user_setting.zoom_out_desc`)}
                defaultKey=${this.defaultKeybinds.zoomOutMinus}
                .value=${this.getKeyValue(`zoomOutMinus`)}
                .display=${this.getKeyChar(`zoomOutMinus`)}
                @change=${this.handleKeybindChange}
              ></setting-keybind>

              <setting-keybind
                action="zoomOutNumpad"
                label=${p(`user_setting.zoom_out`)}
                description=${p(`user_setting.zoom_out_desc`)}
                defaultKey=${this.defaultKeybinds.zoomOutNumpad}
                .value=${this.getKeyValue(`zoomOutNumpad`)}
                .display=${this.getKeyChar(`zoomOutNumpad`)}
                @change=${this.handleKeybindChange}
              ></setting-keybind> `}

      <setting-keybind
        action="zoomIn"
        label=${p(`user_setting.zoom_in`)}
        description=${p(`user_setting.zoom_in_desc`)}
        defaultKey=${this.defaultKeybinds.zoomIn}
        .value=${this.getKeyValue(`zoomIn`)}
        .display=${this.getKeyChar(`zoomIn`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<setting-keybind
                action="zoomInEqual"
                label=${p(`user_setting.zoom_in`)}
                description=${p(`user_setting.zoom_in_desc`)}
                defaultKey=${this.defaultKeybinds.zoomInEqual}
                .value=${this.getKeyValue(`zoomInEqual`)}
                .display=${this.getKeyChar(`zoomInEqual`)}
                @change=${this.handleKeybindChange}
              ></setting-keybind>

              <setting-keybind
                action="zoomInNumpad"
                label=${p(`user_setting.zoom_in`)}
                description=${p(`user_setting.zoom_in_desc`)}
                defaultKey=${this.defaultKeybinds.zoomInNumpad}
                .value=${this.getKeyValue(`zoomInNumpad`)}
                .display=${this.getKeyChar(`zoomInNumpad`)}
                @change=${this.handleKeybindChange}
              ></setting-keybind> `}

      <h2
        class="text-blue-200 text-xl font-bold mt-8 mb-3 border-b border-white/10 pb-2"
      >
        ${p(`user_setting.camera_movement`)}
      </h2>

      <setting-keybind
        action="centerCamera"
        label=${p(`user_setting.center_camera`)}
        description=${p(`user_setting.center_camera_desc`)}
        defaultKey=${this.defaultKeybinds.centerCamera}
        .value=${this.getKeyValue(`centerCamera`)}
        .display=${this.getKeyChar(`centerCamera`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      <setting-keybind
        action="moveUp"
        label=${p(`user_setting.move_up`)}
        description=${p(`user_setting.move_up_desc`)}
        defaultKey=${this.defaultKeybinds.moveUp}
        .value=${this.getKeyValue(`moveUp`)}
        .display=${this.getKeyChar(`moveUp`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<setting-keybind
              action="moveUpArrow"
              label=${p(`user_setting.move_up`)}
              description=${p(`user_setting.move_up_desc`)}
              defaultKey=${this.defaultKeybinds.moveUpArrow}
              .value=${this.getKeyValue(`moveUpArrow`)}
              .display=${this.getKeyChar(`moveUpArrow`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}

      <setting-keybind
        action="moveLeft"
        label=${p(`user_setting.move_left`)}
        description=${p(`user_setting.move_left_desc`)}
        defaultKey=${this.defaultKeybinds.moveLeft}
        .value=${this.getKeyValue(`moveLeft`)}
        .display=${this.getKeyChar(`moveLeft`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<setting-keybind
              action="moveLeftArrow"
              label=${p(`user_setting.move_left`)}
              description=${p(`user_setting.move_left_desc`)}
              defaultKey=${this.defaultKeybinds.moveLeftArrow}
              .value=${this.getKeyValue(`moveLeftArrow`)}
              .display=${this.getKeyChar(`moveLeftArrow`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}

      <setting-keybind
        action="moveDown"
        label=${p(`user_setting.move_down`)}
        description=${p(`user_setting.move_down_desc`)}
        defaultKey=${this.defaultKeybinds.moveDown}
        .value=${this.getKeyValue(`moveDown`)}
        .display=${this.getKeyChar(`moveDown`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<setting-keybind
              action="moveDownArrow"
              label=${p(`user_setting.move_down`)}
              description=${p(`user_setting.move_down_desc`)}
              defaultKey=${this.defaultKeybinds.moveDownArrow}
              .value=${this.getKeyValue(`moveDownArrow`)}
              .display=${this.getKeyChar(`moveDownArrow`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}

      <setting-keybind
        action="moveRight"
        label=${p(`user_setting.move_right`)}
        description=${p(`user_setting.move_right_desc`)}
        defaultKey=${this.defaultKeybinds.moveRight}
        .value=${this.getKeyValue(`moveRight`)}
        .display=${this.getKeyChar(`moveRight`)}
        @change=${this.handleKeybindChange}
      ></setting-keybind>

      ${b()?g:S`<setting-keybind
              action="moveRightArrow"
              label=${p(`user_setting.move_right`)}
              description=${p(`user_setting.move_right_desc`)}
              defaultKey=${this.defaultKeybinds.moveRightArrow}
              .value=${this.getKeyValue(`moveRightArrow`)}
              .display=${this.getKeyChar(`moveRightArrow`)}
              @change=${this.handleKeybindChange}
            ></setting-keybind> `}
    `}renderGraphicsSettings(){return S`
      ${mn(this.userSettings)} ${pn()}
      ${Gt(this.userSettings)}
      ${qt(this.userSettings)}
      ${Jt(this.userSettings)}
      <!-- 🎨 Graphics preset -->
      <div
        class="graphics-preset-card flex flex-col w-full p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all gap-3"
      >
        <div class="flex flex-col min-w-0">
          <div class="text-white font-bold text-base block mb-1">
            ${p(`user_setting.graphics_preset_label`)}
          </div>
          <div class="text-white/50 text-sm leading-snug">
            ${p(`user_setting.graphics_preset_desc`)}
          </div>
        </div>
        <graphics-preset-selector></graphics-preset-selector>
      </div>

      <!-- 💾 Save / share the whole configuration. Top level, not inside
           Advanced: a player who never expands the fold should still find it. -->
      <graphics-preset-tools></graphics-preset-tools>

      <!-- 😊 Emojis -->
      ${b()?g:S`<setting-toggle
              label="${p(`user_setting.emojis_label`)}"
              description="${p(`user_setting.emojis_desc`)}"
              id="emoji-toggle"
              .checked=${this.userSettings.emojis()}
              @change=${this.toggleEmojis}
            ></setting-toggle> `}

      <!-- 📱 Performance Overlay -->
      <setting-toggle
        label="${p(`user_setting.performance_overlay_label`)}"
        description="${this.performanceOverlayDescription()}"
        id="performance-overlay-toggle"
        .checked=${this.userSettings.performanceOverlay()}
        @change=${this.togglePerformanceOverlay}
      ></setting-toggle>

      <!-- 🗺️ Map Layers -->
      <setting-toggle
        label="${p(`user_setting.map_layers_label`)}"
        description="${p(`user_setting.map_layers_desc`)}"
        id="map-layers-toggle"
        .checked=${this.userSettings.mapLayers()}
        @change=${this.toggleMapLayers}
      ></setting-toggle>
      <button
        type="button"
        data-open-graphics-panel
        aria-expanded=${this.inline?String(this.graphicsAdvancedOpen):g}
        aria-controls=${this.inline?`graphics-advanced-inline`:g}
        class="w-full p-4 text-left text-white font-bold bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
        @click=${()=>this.openGraphicsPanel()}
      >
        <span class="block"
          >${p(`graphics_setting.advanced_label`)}</span
        >
        <span class="block text-white/50 text-sm font-normal mt-1">
          ${p(`graphics_setting.advanced_desc`)}
        </span>
      </button>
      ${this.inline&&this.graphicsAdvancedOpen?S`<graphics-advanced-settings
              id="graphics-advanced-inline"
              class="flex flex-col gap-2"
              .mapLayers=${this.mapLayers}
            ></graphics-advanced-settings>`:g}
    `}renderGameplaySettings(){return S`
      <!-- The interface's art direction (Da.ts). -->
      <sov-da-setting></sov-da-setting>

      <!-- 🚨 Alert frame -->
      <setting-toggle
        label="${p(`user_setting.alert_frame_label`)}"
        description="${p(`user_setting.alert_frame_desc`)}"
        id="alert-frame-toggle"
        .checked=${this.userSettings.alertFrame()}
        @change=${this.toggleAlertFrame}
      ></setting-toggle>

      <!-- 💰 Cursor Price Pill -->
      <setting-toggle
        label="${p(`user_setting.cursor_cost_label_label`)}"
        description="${p(`user_setting.cursor_cost_label_desc`)}"
        id="cursor_cost_label-toggle"
        .checked=${this.userSettings.cursorCostLabel()}
        @change=${this.toggleCursorCostLabel}
      ></setting-toggle>

      <!-- 🧲 Snap Build Preview -->
      <setting-toggle
        label="${p(`user_setting.snap_build_preview_label`)}"
        description="${p(`user_setting.snap_build_preview_desc`)}"
        id="snap-build-preview-toggle"
        .checked=${this.userSettings.snapBuildPreview()}
        @change=${this.toggleSnapBuildPreview}
      ></setting-toggle>

      ${b()?g:S`<!-- 🔢 Build Multiplier Cycle -->
              <setting-toggle
                label="${p(`user_setting.build_multiplier_cycle_label`)}"
                description="${p(`user_setting.build_multiplier_cycle_desc`)}"
                id="build-multiplier-cycle-toggle"
                .checked=${this.userSettings.buildMultiplierCycle()}
                @change=${this.toggleBuildMultiplierCycle}
              ></setting-toggle> `}

      <!-- 🖱️ Left Click Menu -->
      <setting-toggle
        label="${p(`user_setting.left_click_label`)}"
        description="${p(`user_setting.left_click_desc`)}"
        id="left-click-toggle"
        .checked=${this.userSettings.leftClickOpensMenu()}
        @change=${this.toggleLeftClickOpensMenu}
      ></setting-toggle>

      ${b()?g:S`<setting-select
                id="random-name-style-select"
                label=${p(`user_setting.random_name_style_label`)}
                description=${p(`user_setting.random_name_style_desc`)}
                .options=${[{value:`tribe`,label:p(`user_setting.random_name_tribe`)},{value:`anon`,label:p(`user_setting.random_name_anon`)}]}
                .value=${this.userSettings.randomNameStyle()}
                @change=${e=>{let t=e.detail?.value;t!==void 0&&(this.userSettings.setRandomNameStyle(t===`tribe`?`tribe`:`anon`),this.requestUpdate())}}
              ></setting-select>

              <setting-select
                id="anonymize-cosmetics-mode-select"
                label=${p(`user_setting.anonymize_cosmetics_mode_label`)}
                description=${p(`user_setting.anonymize_cosmetics_mode_desc`)}
                .options=${[{value:`unchanged`,label:p(`user_setting.anonymize_cosmetics_unchanged`)},{value:`disable`,label:p(`user_setting.anonymize_cosmetics_disable`)},{value:`random_cosmetics`,label:p(`user_setting.anonymize_cosmetics_random`)},{value:`random_loadouts`,label:p(`user_setting.anonymize_cosmetics_random_loadouts`)}]}
                .value=${this.userSettings.anonymizeCosmeticsMode()}
                @change=${e=>{let t=e.detail?.value;t!==void 0&&(this.userSettings.setAnonymizeCosmeticsMode(t),this.requestUpdate())}}
              ></setting-select>

              <setting-toggle
                label="${p(`user_setting.anonymize_hide_clan_tag_teams_label`)}"
                description="${p(`user_setting.anonymize_hide_clan_tag_teams_desc`)}"
                id="anonymize-hide-clan-tag-teams-toggle"
                .checked=${this.userSettings.anonymizeHideClanTagInTeams()}
                @change=${e=>{this.userSettings.setAnonymizeHideClanTagInTeams(e.target.checked),this.requestUpdate()}}
              ></setting-toggle>

              <!-- 🙈 Anonymous Names -->
              <setting-toggle
                label="${p(`user_setting.anonymous_names_label`)}"
                description="${p(`user_setting.anonymous_names_desc`)}"
                id="anonymous-names-toggle"
                .checked=${this.userSettings.anonymousNames()}
                @change=${this.toggleAnonymousNames}
              ></setting-toggle>

              <!-- 👁️ Hidden Lobby IDs -->
              <setting-toggle
                label="${p(`user_setting.lobby_id_visibility_label`)}"
                description="${p(`user_setting.lobby_id_visibility_desc`)}"
                id="lobby-id-visibility-toggle"
                .checked=${!this.userSettings.lobbyIdVisibility()}
                @change=${this.toggleLobbyIdVisibility}
              ></setting-toggle>

              <!-- 🔔 Lobby start alerts -->
              <setting-toggle
                label="${p(`user_setting.lobby_start_alerts_label`)}"
                description="${p(`user_setting.lobby_start_alerts_desc`)}"
                id="lobby-start-alerts-toggle"
                .checked=${this.userSettings.lobbyStartAlerts()}
                @change=${this.toggleLobbyStartAlerts}
              ></setting-toggle>

              <!-- 🔔 Tab Attention -->
              <setting-toggle
                label="${p(`user_setting.tab_attention_label`)}"
                description="${p(`user_setting.tab_attention_desc`)}"
                id="tab-attention-toggle"
                .checked=${this.userSettings.tabAttention()}
                @change=${this.toggleTabAttention}
              ></setting-toggle>

              <!-- 🎬 New replay viewer (on by default) -->
              <setting-toggle
                label="${p(`user_setting.replay_viewer_label`)}"
                description="${p(`user_setting.replay_viewer_desc`)}"
                id="replay-viewer-toggle"
                .checked=${this.userSettings.replayViewer()}
                @change=${this.toggleReplayViewer}
              ></setting-toggle>

              ${ce()?S`<setting-toggle
                      label="${p(`user_setting.steam_lobby_links_label`)}"
                      description="${p(`user_setting.steam_lobby_links_desc`)}"
                      id="steam-lobby-links-toggle"
                      .checked=${this.userSettings.steamLobbyLinks()===`steam`}
                      @change=${this.toggleSteamLobbyLinks}
                    ></setting-toggle>`:null} `}

      <!-- 🔍 Go to player -->
      <setting-toggle
        label="${p(`user_setting.go_to_player_label`)}"
        description="${p(`user_setting.go_to_player_desc`)}"
        id="go-to-player-toggle"
        .checked=${this.userSettings.goToPlayer()}
        @change=${this.toggleGoToPlayer}
      ></setting-toggle>

      ${En()?S`<setting-toggle
              label="${p(`user_setting.halloween_theme_label`)}"
              description="${p(`user_setting.halloween_theme_desc`)}"
              id="halloween-theme-toggle"
              .checked=${this.userSettings.halloweenTheme()}
              @change=${this.toggleHalloweenTheme}
            ></setting-toggle>`:null}

      <!-- Help messages (moved here from the in-game menu) -->
      <setting-toggle
        label="${p(`user_setting.help_messages_label`)}"
        description="${p(`user_setting.help_messages_desc`)}"
        id="help-messages-toggle"
        .checked=${this.userSettings.helpMessages()}
        @change=${this.toggleHelpMessages}
      ></setting-toggle>

      <!-- Attacking troops overlay (moved here from the in-game menu) -->
      <setting-toggle
        label="${p(`user_setting.attacking_troops_overlay_label`)}"
        description="${p(`user_setting.attacking_troops_overlay_desc`)}"
        id="attacking-troops-overlay-toggle"
        .checked=${this.userSettings.attackingTroopsOverlay()}
        @change=${this.toggleAttackingTroopsOverlay}
      ></setting-toggle>

      <!-- ⚔️ Attack Ratio -->
      <setting-slider
        label="${p(`user_setting.attack_ratio_label`)}"
        description="${p(`user_setting.attack_ratio_desc`)}"
        id="attack-ratio-slider"
        min="1"
        max="100"
        .value=${Math.round(this.currentAttackRatio()*100)}
        @change=${this.sliderAttackRatio}
      ></setting-slider>

      <!-- ⚔️ Attack Ratio Increment -->
      <setting-select
        label=${p(`user_setting.attack_ratio_increment_label`)}
        description=${p(`user_setting.attack_ratio_increment_desc`)}
        .options=${[{value:1,label:`1%`},{value:2,label:`2%`},{value:5,label:`5%`},{value:10,label:`10%`},{value:20,label:`20%`}]}
        .value=${String(this.userSettings.attackRatioIncrement())}
        @change=${this.changeAttackRatioIncrement}
      ></setting-select>

      ${b()?g:S`<setting-slider
              label="${p(`user_setting.nuke_alliance_safety_label`)}"
              description="${p(`user_setting.nuke_alliance_safety_desc`)}"
              min="0"
              max="30"
              .value=${this.userSettings.nukeAllianceSafetyDuration()}
              .formatValue=${e=>e>0?p(`user_setting.nuke_alliance_safety_duration`,{count:e,seconds:(e/10).toFixed(1)}):p(`user_setting.off`)}
              @change=${this.sliderNukeAllianceSafetyDuration}
            ></setting-slider> `}
    `}onOpen(e){this.loadKeybindsFromStorage(),typeof e?.onReturn==`function`&&(this.onReturn=e.onReturn)}};f([m()],$.prototype,`graphicsAdvancedOpen`,void 0),f([m()],$.prototype,`userKeybinds`,void 0),f([m()],$.prototype,`display`,void 0),f([m()],$.prototype,`displayBusy`,void 0),f([m()],$.prototype,`previewing`,void 0),$=f([y(`user-setting`)],$);export{Ee as a,dn as i,fn as n,D as o,un as r,we as s,xn as t};