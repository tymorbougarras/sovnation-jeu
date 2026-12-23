import{Gd as e,Ii as t,Jo as n,Li as r,Pi as i,Pn as a,Sd as o,Xo as s,cc as c,ds as l,gs as u,ps as d,ys as f}from"./index-CQNKHKci.js";import{n as p,r as m}from"./ModalHeader-BtDz5Nd0.js";import{R as h,W as g,b as _,i as v,p as y,s as b,u as x,w as S}from"./ScenariosApi-CIUIeLAP.js";import{a as C,c as w,f as T,n as E,o as D,s as O}from"./ScenarioExport-cf-scd1-.js";C.map(e=>1<<e);function k(e,t,n){let r=new Uint8Array(t*n),i=new Uint8Array(t*n),{pix:a}=e,o=null;if(e.kind===`nrgba8`){o=new Uint8Array(256*256);for(let e=0;e<256;e++)for(let t=0;t<256;t++)o[e*256+t]=Math.floor(t*257*e/255)>>8}let s=e.kind===`rgba64`?8:0;for(let c=0;c<n;c++){let n=c*e.width*4,l=c*t;for(let e=0;e<t;e++,n+=4,l++){let e=a[n+3]>>s,t=a[n]>>s,c=a[n+1]>>s,u=a[n+2]>>s;if(o!==null){let n=e*256;t=o[n+t],c=o[n+c],u=o[n+u]}if(e<20||u===106)continue;if(t===0&&c===0&&u===0){r[l]=159;continue}let d=Math.min(200,Math.max(140,u))-140;i[l]=d,r[l]=128|d+1>>1}}return{terrain:r,elevation:i}}function A(e,t){let n=e=>Math.min(_,e-e%4),r={width:n(e),height:n(t)};return r.width<100||r.height<100?null:r}function j(e,t,n,r){let i=g(e,t,n);return i.terrain.set(k({kind:`nrgba8`,width:t,height:n,pix:r},t,n).terrain),i}function M(e,t,n){let r=new OffscreenCanvas(t,n).getContext(`2d`,{willReadFrequently:!0});if(r===null)throw Error(`no 2d canvas`);r.drawImage(e,0,0);let{data:i}=r.getImageData(0,0,t,n);return new Uint8Array(i.buffer,i.byteOffset,i.length)}function N(e){return createImageBitmap(e,{colorSpaceConversion:`none`,premultiplyAlpha:`none`})}var P=`px-3 py-1.5 rounded-lg text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50`,F=`rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white`,I=e=>f`<summary
    class="flex cursor-pointer list-none items-center gap-2 font-semibold [&::-webkit-details-marker]:hidden"
  >
    <span class="transition-transform group-open:rotate-90">▸</span>
    ${e}
  </summary>`,L=class extends m{constructor(...e){super(...e),this.routerName=`scenario-editor`,this.drafts=[],this.listError=``,this.localDrafts=[],this.moving=null,this.name=``,this.width=D,this.height=D,this.stockMap=``,this.stockSize=null,this.creating=!1,this.createError=``,this.leaving=!1,this.closes=0,this.listing=0}onOpen(){this.leaving=!1,this.createError=``,this.listDrafts()}onClose(){this.leaving=!1,this.creating=!1,this.closes++}renderHeaderSlot(){return p({title:c(`scenario_editor.title`),onBack:()=>this.close(),ariaLabel:c(`common.back`)})}async listDrafts(){let e=++this.listing,[t,n]=await Promise.all([b(),y.list().catch(e=>(console.error(`scenario editor: listing local drafts failed:`,e),[]))]);e===this.listing&&(typeof t==`string`?(this.drafts=[],this.listError=O(t)):(this.drafts=t,this.listError=``),this.localDrafts=n)}async moveDraft(e){if(this.moving===null){this.moving=e;try{let t=await x(e);typeof t==`string`&&n(O(t))}catch(e){console.error(`scenario editor: moving the draft failed:`,e),n(c(`scenario_editor.move_failed`))}finally{this.moving=null}await this.listDrafts()}}openDraft(e){this.leaving=!0,window.location.hash=a(e)}async createBlank(){if(!h(this.width,this.height)||!this.draftNameOk())return;let e=g(this.draftName(),this.width,this.height);await this.create(async()=>({doc:e}))}async createFromStock(){let n=e.find(e=>e.type===this.stockMap);n===void 0||!this.draftNameOk()||await this.create(async()=>T(this.draftName(),await r(t,n.type,o.Normal)))}async create(e){if(this.creating||this.leaving)return;this.creating=!0,this.createError=``;let t=this.closes,n=()=>this.closes!==t;try{let{doc:t,files:r}=await e(),i=await v(t.meta);if(typeof i==`string`){n()||(this.createError=O(i));return}w({id:i.id,doc:t,files:r}),this.isModalOpen&&!n()&&this.openDraft(i.id)}catch(e){console.error(`scenario editor: creating the draft failed:`,e),n()||(this.createError=c(`scenario_editor.create_failed`))}finally{n()||(this.creating=!1)}}draftName(){let e=c(`scenario_editor.untitled`);return this.name.trim()||(E(e)?e:`Untitled scenario`)}draftNameOk(){return this.name.trim()===``||E(this.name.trim())}async pickStockMap(t){this.stockMap=t,this.stockSize=null;let n=e.find(e=>e.type===t);if(n!==void 0)try{let{width:e,height:r}=(await i(n.type)).map;this.stockMap===t&&(this.stockSize={width:e,height:r})}catch(e){console.error(`scenario editor: loading the map's manifest failed:`,e)}}async createFromHeightmap(e){let t=e.files?.[0];if(e.value=``,t===void 0||this.creating||!this.draftNameOk())return;let r=this.draftName(),i=this.closes,a,o=null;try{o=await N(t);let e=A(o.width,o.height);if(e===null){n(c(`scenario_editor.import_heightmap_too_small`,{width:o.width,height:o.height,min:100}));return}let{width:i,height:s}=e;a=j(r,i,s,M(o,i,s))}catch(e){console.error(`scenario editor: reading the heightmap failed:`,e),n(c(`scenario_editor.import_heightmap_failed`));return}finally{o?.close()}!this.isModalOpen||this.closes!==i||this.creating||await this.create(async()=>({doc:a}))}async createFromFile(e){let t=e.files?.[0];if(e.value=``,t===void 0||this.creating||!this.draftNameOk())return;let r=this.draftName(),i=this.closes,a;try{a=S.parse(JSON.parse(await t.text()))}catch(e){console.error(`scenario editor: reading the scenario file failed:`,e),n(c(`scenario_editor.import_file_failed`));return}!this.isModalOpen||this.closes!==i||this.creating||(E(a.meta.name)||(a={...a,meta:{...a.meta,name:r}}),await this.create(async()=>({doc:a})))}renderBody(){return f`<div class="flex flex-col gap-4 p-4 lg:p-6 text-white">
      ${this.listError===``?u:f`<p class="text-sm text-red-400">${this.listError}</p>`}
      ${this.renderNew()} ${this.renderDrafts()} ${this.renderLocalDrafts()}
    </div>`}renderDrafts(){return this.drafts.length===0?u:f`<details class="group" data-drafts>
      ${I(c(`scenario_editor.drafts`))}
      <ul class="mt-2 flex flex-col gap-1">
        ${this.drafts.map(e=>f`
            <li>
              <button
                class="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-left hover:bg-white/10 disabled:opacity-50"
                ?disabled=${this.creating||this.leaving}
                @click=${()=>this.openDraft(e.id)}
              >
                ${e.name}
                <span class="text-sm text-white/50">
                  ${e.latestVersion===null?c(`scenario_editor.unpublished`):c(`scenario_editor.version`,{version:e.latestVersion})}
                </span>
              </button>
            </li>
          `)}
      </ul>
    </details>`}renderLocalDrafts(){return this.localDrafts.length===0?u:f`<section class="flex flex-col gap-2">
      <h2 class="font-semibold">
        ${c(`scenario_editor.local_drafts`)}
      </h2>
      <p class="text-sm text-white/50">
        ${c(`scenario_editor.local_drafts_hint`)}
      </p>
      <ul class="flex flex-col gap-1">
        ${this.localDrafts.map(e=>f`
            <li
              class="flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-3 py-2"
            >
              <span class="min-w-0 flex-1 truncate">${e.name}</span>
              <button
                class=${P}
                ?disabled=${this.moving!==null}
                @click=${()=>void this.moveDraft(e.id)}
              >
                ${c(this.moving===e.id?`scenario_editor.moving`:`scenario_editor.move_to_account`)}
              </button>
            </li>
          `)}
      </ul>
    </section>`}renderNew(){let t=this.stockSize,n=t!==null&&h(t.width,t.height),r=this.draftNameOk(),i=h(this.width,this.height),a=r&&!this.creating&&!this.leaving,o=`${P} ${a?`cursor-pointer`:`pointer-events-none opacity-50`}`,s=e.filter(e=>e.hidden!==!0).map(e=>({type:e.type,name:c(e.translationKey)})).sort((e,t)=>e.name.localeCompare(t.name));return f`<section class="flex flex-col gap-4">
      <h2 class="font-semibold">
        ${c(`scenario_editor.new_scenario`)}
      </h2>
      <label class="flex flex-col gap-1">
        ${c(`scenario_editor.name`)}
        <input
          class=${F}
          maxlength="29"
          .value=${this.name}
          @input=${e=>this.name=e.target.value}
        />
        ${r?u:f`<span class="text-sm text-red-400" data-name-invalid>
                ${c(`scenario_editor.name_invalid`)}
              </span>`}
      </label>
      <div class="flex flex-wrap items-center gap-3">
        <label class="flex items-center gap-1">
          ${c(`scenario_editor.width`)}
          <input
            type="number"
            step="4"
            class="w-24 ${F}"
            .value=${String(this.width)}
            @input=${e=>this.width=Number(e.target.value)}
          />
        </label>
        <label class="flex items-center gap-1">
          ${c(`scenario_editor.height`)}
          <input
            type="number"
            step="4"
            class="w-24 ${F}"
            .value=${String(this.height)}
            @input=${e=>this.height=Number(e.target.value)}
          />
        </label>
        <button
          class=${P}
          ?disabled=${!a||!i}
          @click=${()=>void this.createBlank()}
        >
          ${c(`scenario_editor.create_blank`)}
        </button>
        ${i?u:f`<p class="w-full text-sm text-red-400">
                ${c(`scenario_editor.size_rule`,{max:_.toLocaleString()})}
              </p>`}
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <select
          class=${F}
          .value=${this.stockMap}
          @change=${e=>void this.pickStockMap(e.target.value)}
        >
          <option value="" class="bg-gray-900">
            ${c(`scenario_editor.pick_stock_map`)}
          </option>
          ${s.map(e=>f`<option value=${e.type} class="bg-gray-900">
                ${e.name}
              </option>`)}
        </select>
        <button
          class=${P}
          ?disabled=${!a||!n}
          @click=${()=>void this.createFromStock()}
        >
          ${c(`scenario_editor.create_from_stock`)}
        </button>
        ${t===null?u:f`<p
                class="w-full text-sm ${n?`text-white/70`:`text-red-400`}"
              >
                ${c(n?`scenario_editor.stock_size`:`scenario_editor.stock_too_large`,{width:t.width,height:t.height,max:_.toLocaleString()})}
              </p>`}
      </div>
      <details class="group" data-advanced>
        ${I(c(`scenario_editor.advanced`))}
        <div class="mt-3 flex flex-col gap-4">
          <div class="flex flex-wrap items-center gap-3">
            <label class=${o}>
              ${c(`scenario_editor.create_from_heightmap`)}
              <input
                type="file"
                accept="image/png"
                class="hidden"
                ?disabled=${!a}
                @change=${e=>void this.createFromHeightmap(e.target)}
              />
            </label>
            <p class="w-full text-sm text-white/50">
              ${c(`scenario_editor.heightmap_hint`,{min:100,max:_.toLocaleString()})}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <label class=${o}>
              ${c(`scenario_editor.import_file`)}
              <input
                type="file"
                accept=".json,application/json"
                class="hidden"
                ?disabled=${!a}
                @change=${e=>void this.createFromFile(e.target)}
              />
            </label>
            <p class="w-full text-sm text-white/50">
              ${c(`scenario_editor.import_file_hint`)}
            </p>
          </div>
        </div>
      </details>
      ${this.creating||this.leaving?f`<p class="text-sm text-white/70" data-creating>
              ${c(`scenario_editor.loading`)}
            </p>`:u}
      ${this.createError===``?u:f`<p class="text-sm text-red-400" data-create-error>
              ${this.createError}
            </p>`}
    </section>`}};s([l()],L.prototype,`drafts`,void 0),s([l()],L.prototype,`listError`,void 0),s([l()],L.prototype,`localDrafts`,void 0),s([l()],L.prototype,`moving`,void 0),s([l()],L.prototype,`name`,void 0),s([l()],L.prototype,`width`,void 0),s([l()],L.prototype,`height`,void 0),s([l()],L.prototype,`stockMap`,void 0),s([l()],L.prototype,`stockSize`,void 0),s([l()],L.prototype,`creating`,void 0),s([l()],L.prototype,`createError`,void 0),s([l()],L.prototype,`leaving`,void 0),L=s([d(`scenario-editor-modal`)],L);export{L as ScenarioEditorModal};