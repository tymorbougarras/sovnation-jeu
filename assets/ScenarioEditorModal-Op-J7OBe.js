import{Do as e,Du as t,Es as n,Io as r,No as i,Qu as a,bi as o,jo as s,ko as c,vi as l,vn as u,xi as d,zo as f}from"./index-Bu1ed0zT.js";import{n as p,r as m}from"./ModalHeader-CiG9nMCT.js";import{R as h,W as g,b as _,i as v,p as y,s as b,u as x,w as S}from"./ScenariosApi-DTmu-ZE8.js";import{a as C,c as w,f as T,n as E,o as D,s as O}from"./ScenarioExport-C7MsT4y0.js";C.map(e=>1<<e);function k(e,t,n){let r=new Uint8Array(t*n),i=new Uint8Array(t*n),{pix:a}=e,o=null;if(e.kind===`nrgba8`){o=new Uint8Array(256*256);for(let e=0;e<256;e++)for(let t=0;t<256;t++)o[e*256+t]=Math.floor(t*257*e/255)>>8}let s=e.kind===`rgba64`?8:0;for(let c=0;c<n;c++){let n=c*e.width*4,l=c*t;for(let e=0;e<t;e++,n+=4,l++){let e=a[n+3]>>s,t=a[n]>>s,c=a[n+1]>>s,u=a[n+2]>>s;if(o!==null){let n=e*256;t=o[n+t],c=o[n+c],u=o[n+u]}if(e<20||u===106)continue;if(t===0&&c===0&&u===0){r[l]=159;continue}let d=Math.min(200,Math.max(140,u))-140;i[l]=d,r[l]=128|d+1>>1}}return{terrain:r,elevation:i}}function A(e,t){let n=e=>Math.min(_,e-e%4),r={width:n(e),height:n(t)};return r.width<100||r.height<100?null:r}function j(e,t,n,r){let i=g(e,t,n);return i.terrain.set(k({kind:`nrgba8`,width:t,height:n,pix:r},t,n).terrain),i}function M(e,t,n){let r=new OffscreenCanvas(t,n).getContext(`2d`,{willReadFrequently:!0});if(r===null)throw Error(`no 2d canvas`);r.drawImage(e,0,0);let{data:i}=r.getImageData(0,0,t,n);return new Uint8Array(i.buffer,i.byteOffset,i.length)}function N(e){return createImageBitmap(e,{colorSpaceConversion:`none`,premultiplyAlpha:`none`})}var P=`px-3 py-1.5 rounded-lg text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50`,F=`rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white`,I=e=>f`<summary
    class="flex cursor-pointer list-none items-center gap-2 font-semibold [&::-webkit-details-marker]:hidden"
  >
    <span class="transition-transform group-open:rotate-90">▸</span>
    ${e}
  </summary>`,L=class extends m{constructor(...e){super(...e),this.routerName=`scenario-editor`,this.drafts=[],this.listError=``,this.localDrafts=[],this.moving=null,this.name=``,this.width=D,this.height=D,this.stockMap=``,this.stockSize=null,this.creating=!1,this.createError=``,this.leaving=!1,this.closes=0,this.listing=0}onOpen(){this.leaving=!1,this.createError=``,this.listDrafts()}onClose(){this.leaving=!1,this.creating=!1,this.closes++}renderHeaderSlot(){return p({title:n(`scenario_editor.title`),onBack:()=>this.close(),ariaLabel:n(`common.back`)})}async listDrafts(){let e=++this.listing,[t,n]=await Promise.all([b(),y.list().catch(e=>(console.error(`scenario editor: listing local drafts failed:`,e),[]))]);e===this.listing&&(typeof t==`string`?(this.drafts=[],this.listError=O(t)):(this.drafts=t,this.listError=``),this.localDrafts=n)}async moveDraft(t){if(this.moving===null){this.moving=t;try{let n=await x(t);typeof n==`string`&&e(O(n))}catch(t){console.error(`scenario editor: moving the draft failed:`,t),e(n(`scenario_editor.move_failed`))}finally{this.moving=null}await this.listDrafts()}}openDraft(e){this.leaving=!0,window.location.hash=u(e)}async createBlank(){if(!h(this.width,this.height)||!this.draftNameOk())return;let e=g(this.draftName(),this.width,this.height);await this.create(async()=>({doc:e}))}async createFromStock(){let e=a.find(e=>e.type===this.stockMap);e===void 0||!this.draftNameOk()||await this.create(async()=>T(this.draftName(),await d(o,e.type,t.Normal)))}async create(e){if(this.creating||this.leaving)return;this.creating=!0,this.createError=``;let t=this.closes,r=()=>this.closes!==t;try{let{doc:t,files:n}=await e(),i=await v(t.meta);if(typeof i==`string`){r()||(this.createError=O(i));return}w({id:i.id,doc:t,files:n}),this.isModalOpen&&!r()&&this.openDraft(i.id)}catch(e){console.error(`scenario editor: creating the draft failed:`,e),r()||(this.createError=n(`scenario_editor.create_failed`))}finally{r()||(this.creating=!1)}}draftName(){let e=n(`scenario_editor.untitled`);return this.name.trim()||(E(e)?e:`Untitled scenario`)}draftNameOk(){return this.name.trim()===``||E(this.name.trim())}async pickStockMap(e){this.stockMap=e,this.stockSize=null;let t=a.find(t=>t.type===e);if(t!==void 0)try{let{width:n,height:r}=(await l(t.type)).map;this.stockMap===e&&(this.stockSize={width:n,height:r})}catch(e){console.error(`scenario editor: loading the map's manifest failed:`,e)}}async createFromHeightmap(t){let r=t.files?.[0];if(t.value=``,r===void 0||this.creating||!this.draftNameOk())return;let i=this.draftName(),a=this.closes,o,s=null;try{s=await N(r);let t=A(s.width,s.height);if(t===null){e(n(`scenario_editor.import_heightmap_too_small`,{width:s.width,height:s.height,min:100}));return}let{width:a,height:c}=t;o=j(i,a,c,M(s,a,c))}catch(t){console.error(`scenario editor: reading the heightmap failed:`,t),e(n(`scenario_editor.import_heightmap_failed`));return}finally{s?.close()}!this.isModalOpen||this.closes!==a||this.creating||await this.create(async()=>({doc:o}))}async createFromFile(t){let r=t.files?.[0];if(t.value=``,r===void 0||this.creating||!this.draftNameOk())return;let i=this.draftName(),a=this.closes,o;try{o=S.parse(JSON.parse(await r.text()))}catch(t){console.error(`scenario editor: reading the scenario file failed:`,t),e(n(`scenario_editor.import_file_failed`));return}!this.isModalOpen||this.closes!==a||this.creating||(E(o.meta.name)||(o={...o,meta:{...o.meta,name:i}}),await this.create(async()=>({doc:o})))}renderBody(){return f`<div class="flex flex-col gap-4 p-4 lg:p-6 text-white">
      ${this.listError===``?r:f`<p class="text-sm text-red-400">${this.listError}</p>`}
      ${this.renderNew()} ${this.renderDrafts()} ${this.renderLocalDrafts()}
    </div>`}renderDrafts(){return this.drafts.length===0?r:f`<details class="group" data-drafts>
      ${I(n(`scenario_editor.drafts`))}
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
                  ${e.latestVersion===null?n(`scenario_editor.unpublished`):n(`scenario_editor.version`,{version:e.latestVersion})}
                </span>
              </button>
            </li>
          `)}
      </ul>
    </details>`}renderLocalDrafts(){return this.localDrafts.length===0?r:f`<section class="flex flex-col gap-2">
      <h2 class="font-semibold">
        ${n(`scenario_editor.local_drafts`)}
      </h2>
      <p class="text-sm text-white/50">
        ${n(`scenario_editor.local_drafts_hint`)}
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
                ${n(this.moving===e.id?`scenario_editor.moving`:`scenario_editor.move_to_account`)}
              </button>
            </li>
          `)}
      </ul>
    </section>`}renderNew(){let e=this.stockSize,t=e!==null&&h(e.width,e.height),i=this.draftNameOk(),o=h(this.width,this.height),s=i&&!this.creating&&!this.leaving,c=`${P} ${s?`cursor-pointer`:`pointer-events-none opacity-50`}`,l=a.filter(e=>e.hidden!==!0).map(e=>({type:e.type,name:n(e.translationKey)})).sort((e,t)=>e.name.localeCompare(t.name));return f`<section class="flex flex-col gap-4">
      <h2 class="font-semibold">
        ${n(`scenario_editor.new_scenario`)}
      </h2>
      <label class="flex flex-col gap-1">
        ${n(`scenario_editor.name`)}
        <input
          class=${F}
          maxlength="29"
          .value=${this.name}
          @input=${e=>this.name=e.target.value}
        />
        ${i?r:f`<span class="text-sm text-red-400" data-name-invalid>
                ${n(`scenario_editor.name_invalid`)}
              </span>`}
      </label>
      <div class="flex flex-wrap items-center gap-3">
        <label class="flex items-center gap-1">
          ${n(`scenario_editor.width`)}
          <input
            type="number"
            step="4"
            class="w-24 ${F}"
            .value=${String(this.width)}
            @input=${e=>this.width=Number(e.target.value)}
          />
        </label>
        <label class="flex items-center gap-1">
          ${n(`scenario_editor.height`)}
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
          ?disabled=${!s||!o}
          @click=${()=>void this.createBlank()}
        >
          ${n(`scenario_editor.create_blank`)}
        </button>
        ${o?r:f`<p class="w-full text-sm text-red-400">
                ${n(`scenario_editor.size_rule`,{max:_.toLocaleString()})}
              </p>`}
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <select
          class=${F}
          .value=${this.stockMap}
          @change=${e=>void this.pickStockMap(e.target.value)}
        >
          <option value="" class="bg-gray-900">
            ${n(`scenario_editor.pick_stock_map`)}
          </option>
          ${l.map(e=>f`<option value=${e.type} class="bg-gray-900">
                ${e.name}
              </option>`)}
        </select>
        <button
          class=${P}
          ?disabled=${!s||!t}
          @click=${()=>void this.createFromStock()}
        >
          ${n(`scenario_editor.create_from_stock`)}
        </button>
        ${e===null?r:f`<p
                class="w-full text-sm ${t?`text-white/70`:`text-red-400`}"
              >
                ${n(t?`scenario_editor.stock_size`:`scenario_editor.stock_too_large`,{width:e.width,height:e.height,max:_.toLocaleString()})}
              </p>`}
      </div>
      <details class="group" data-advanced>
        ${I(n(`scenario_editor.advanced`))}
        <div class="mt-3 flex flex-col gap-4">
          <div class="flex flex-wrap items-center gap-3">
            <label class=${c}>
              ${n(`scenario_editor.create_from_heightmap`)}
              <input
                type="file"
                accept="image/png"
                class="hidden"
                ?disabled=${!s}
                @change=${e=>void this.createFromHeightmap(e.target)}
              />
            </label>
            <p class="w-full text-sm text-white/50">
              ${n(`scenario_editor.heightmap_hint`,{min:100,max:_.toLocaleString()})}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <label class=${c}>
              ${n(`scenario_editor.import_file`)}
              <input
                type="file"
                accept=".json,application/json"
                class="hidden"
                ?disabled=${!s}
                @change=${e=>void this.createFromFile(e.target)}
              />
            </label>
            <p class="w-full text-sm text-white/50">
              ${n(`scenario_editor.import_file_hint`)}
            </p>
          </div>
        </div>
      </details>
      ${this.creating||this.leaving?f`<p class="text-sm text-white/70" data-creating>
              ${n(`scenario_editor.loading`)}
            </p>`:r}
      ${this.createError===``?r:f`<p class="text-sm text-red-400" data-create-error>
              ${this.createError}
            </p>`}
    </section>`}};c([s()],L.prototype,`drafts`,void 0),c([s()],L.prototype,`listError`,void 0),c([s()],L.prototype,`localDrafts`,void 0),c([s()],L.prototype,`moving`,void 0),c([s()],L.prototype,`name`,void 0),c([s()],L.prototype,`width`,void 0),c([s()],L.prototype,`height`,void 0),c([s()],L.prototype,`stockMap`,void 0),c([s()],L.prototype,`stockSize`,void 0),c([s()],L.prototype,`creating`,void 0),c([s()],L.prototype,`createError`,void 0),c([s()],L.prototype,`leaving`,void 0),L=c([i(`scenario-editor-modal`)],L);export{L as ScenarioEditorModal};