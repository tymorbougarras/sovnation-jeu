import{Jr as e,Nn as t,Qr as n,Xo as r,Zr as i,cc as a,ds as o,ps as s,ys as c}from"./index-CQNKHKci.js";import{n as l,r as u}from"./ModalHeader-BtDz5Nd0.js";import{c as d,f,n as p,o as m,s as h}from"./ScenariosApi-CIUIeLAP.js";import{a as g}from"./ScenarioPicker-DtAPbohf.js";var _=`https://store.steampowered.com/app/5037540/`,v=24,y=300,b={small:{maxTiles:5e5},medium:{minTiles:500001,maxTiles:2e6},large:{minTiles:2000001}},x={few:{maxNations:10},some:{minNations:11,maxNations:40},many:{minNations:41}},S=class extends u{constructor(...e){super(...e),this.routerName=`scenarios`,this.picker=!1,this.search=``,this.size=``,this.nationCount=``,this.sort=`newest`,this.cards=[],this.listState=`loading`,this.detail=null,this.report=`closed`,this.userMe=!1,this.brokenThumbs=new Set,this.nextPage=1,this.generation=0,this.detailLoad=0,this.searchTimer=null,this.onUserMe=e=>{let t=this.userMe===!1?!1:this.userMe.player.publicId;this.userMe=e.detail,t!==(this.userMe===!1?!1:this.userMe.player.publicId)&&this.isModalOpen&&this.tab===`mine`&&(this.closeDetail(),this.reload())}}connectedCallback(){super.connectedCallback(),this.userMe=e()?.response??!1,document.addEventListener(`userMeResponse`,this.onUserMe)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`userMeResponse`,this.onUserMe),this.clearSearchTimer()}modalConfig(){return{tabs:[{key:`scenarios`,label:a(`scenario_browser.tab_scenarios`)},{key:`maps`,label:a(`scenario_browser.tab_maps`)},{key:`mine`,label:a(`scenario_browser.tab_mine`)}]}}onTabEnter(){this.closeDetail(),this.reload()}onClose(){this.clearSearchTimer(),this.closeDetail()}get tab(){return this.activeTab}clearSearchTimer(){this.searchTimer!==null&&clearTimeout(this.searchTimer),this.searchTimer=null}reload(){this.generation++,this.cards=[],this.nextPage=1,this.tab===`mine`?this.loadMine():this.loadPage()}query(){return{...this.tab===`maps`?{kind:`map`}:{},...this.search.trim()===``?{}:{search:this.search},...this.sort===`played`?{sort:`played`}:{},...this.size===``?{}:b[this.size],...this.nationCount===``?{}:x[this.nationCount]}}async loadPage(){let e=this.generation;this.listState=`loading`;let t=await d(this.nextPage,v,this.query());if(e!==this.generation)return;if(typeof t==`string`){this.listState=t;return}let n=new Set(this.cards.map(e=>e.id));this.cards=[...this.cards,...t.filter(e=>!n.has(e.id)).map(e=>({...e,version:e.latestVersion}))],this.nextPage++,this.listState=t.length<v?`done`:`more`}async loadMine(){let e=this.generation;this.listState=`loading`;let t=await h();if(e===this.generation){if(typeof t==`string`){this.listState=t;return}this.cards=t.flatMap(e=>e.latestVersion===null?[]:[{...e,version:e.latestVersion}]),this.listState=`done`}}shown(){let e=this.search.trim().toLowerCase();return this.tab!==`mine`||e===``?this.cards:this.cards.filter(t=>t.name.toLowerCase().includes(e))}onSearchInput(e){this.search=e.target.value,this.tab!==`mine`&&(this.generation++,this.listState=`loading`,this.clearSearchTimer(),this.searchTimer=setTimeout(()=>{this.searchTimer=null,this.reload()},y))}setFilter(e){e(),this.reload()}openDetail(e){let t=++this.detailLoad;if(this.report=`closed`,this.tab!==`mine`){this.detail={card:e,kind:this.tab===`maps`?`map`:`scenario`};return}this.detail={card:e,kind:`loading`},m(e.id).then(n=>{if(t!==this.detailLoad)return;if(typeof n==`string`){this.detail={card:e,kind:n};return}let r=n.versions[n.versions.length-1].kinds??[],i=r.includes(`map`)&&!r.includes(`scenario`)?`map`:`scenario`;this.detail={card:e,kind:i}})}closeDetail(){this.detailLoad++,this.detail=null,this.report=`closed`}choose(e){this.dispatchEvent(new CustomEvent(`browser-pick`,{detail:e,bubbles:!0,composed:!0})),this.close()}play(e,t){document.dispatchEvent(new CustomEvent(n,{detail:{mode:e,pick:t}}))}async sendReport(e,t){let n=this.detailLoad;this.report=`sending`;let r=await f(e.id,t,e.version);n===this.detailLoad&&(this.report=r===!0?`sent`:r===`own_scenario`?`own`:r===`unauthorized`?`sign_in`:`failed`)}renderHeaderSlot(){return l({title:a(`scenario_browser.title`),onBack:()=>this.detail===null?this.close():this.closeDetail(),ariaLabel:a(`common.back`)})}renderBody(){return c`<div class="flex flex-col gap-4 p-4 lg:p-6">
      ${this.detail===null?this.renderBrowse():this.renderDetail()}
    </div>`}renderBrowse(){return c`${this.renderFilters()}
      <div class="flex flex-col gap-3" data-scenario-list>
        ${this.renderCards()} ${this.renderListFooter()}
      </div>`}select(e,t,n,r){return c`<select
      class="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white"
      aria-label=${e}
      .value=${t}
      @change=${e=>r(e.target.value)}
    >
      ${n.map(([e,n])=>c`<option
            class="bg-gray-900"
            value=${e}
            ?selected=${e===t}
          >
            ${a(n)}
          </option>`)}
    </select>`}renderFilters(){let e=a(`scenario_browser.search_placeholder`);return c`<div class="flex flex-wrap gap-2" data-filters>
      <input
        type="search"
        class="flex-1 min-w-48 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder-white/40"
        placeholder=${e}
        aria-label=${e}
        maxlength="64"
        .value=${this.search}
        @input=${e=>this.onSearchInput(e)}
        data-search
      />
      ${this.tab===`mine`?null:c`${this.select(a(`scenario_browser.size_any`),this.size,[[``,`scenario_browser.size_any`],[`small`,`scenario_browser.size_small`],[`medium`,`scenario_browser.size_medium`],[`large`,`scenario_browser.size_large`]],e=>this.setFilter(()=>this.size=e))}
            ${this.select(a(`scenario_browser.nations_any`),this.nationCount,[[``,`scenario_browser.nations_any`],[`few`,`scenario_browser.nations_few`],[`some`,`scenario_browser.nations_some`],[`many`,`scenario_browser.nations_many`]],e=>this.setFilter(()=>this.nationCount=e))}
            ${this.select(a(`scenario_browser.sort_newest`),this.sort,[[`newest`,`scenario_browser.sort_newest`],[`played`,`scenario_browser.sort_played`]],e=>this.setFilter(()=>this.sort=e))}`}
    </div>`}message(e){return c`<div class="text-sm text-white/50">${a(e)}</div>`}renderCards(){let e=this.shown();return e.length>0?c`<ul
        class="grid gap-3 grid-cols-[repeat(auto-fill,minmax(14rem,1fr))]"
      >
        ${e.map(e=>this.renderCard(e))}
      </ul>`:this.listState===`loading`?this.message(`scenario_picker.loading`):this.listState===`done`?this.message(this.tab===`mine`&&this.cards.length===0?`scenario_picker.mine_empty`:`scenario_browser.empty`):null}renderListFooter(){let e=this.listState;if(e===`done`)return null;let t=e!==`loading`&&e!==`more`;if(!t&&this.cards.length===0)return null;let n=t&&e!==`unauthorized`;return c`${t?c`<div class="text-sm text-red-400" data-scenario-error>
            ${a(g(e))}
          </div>`:null}
    ${t&&!n?null:c`<button
            type="button"
            class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
            data-load-more
            ?disabled=${e===`loading`}
            @click=${()=>this.cards.length===0||this.tab===`mine`?this.reload():void this.loadPage()}
          >
            ${a(e===`loading`?`scenario_picker.loading`:n?`scenario_picker.retry`:`scenario_picker.load_more`)}
          </button>`}`}thumbnail(e,t){let n=`${e.id}:${e.version}`;return this.brokenThumbs.has(n)?c`<div
        class="${t} rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-white/30"
        data-thumbnail-placeholder
      >
        <of-icon name="map" class="w-8 h-8"></of-icon>
      </div>`:c`<img
      class="${t} rounded-md object-cover bg-black/30 border border-white/10"
      src=${i(e.id,e.version)}
      alt=""
      loading="lazy"
      @error=${()=>{this.brokenThumbs=new Set(this.brokenThumbs).add(n)}}
    />`}facts(e){let t=[];return e.mapWidth&&e.mapHeight&&t.push(`${e.mapWidth}×${e.mapHeight}`),typeof e.nations==`number`&&t.push(a(`scenario_browser.nation_count`,{count:e.nations})),typeof e.players==`number`&&t.push(a(`scenario_browser.player_count`,{count:e.players})),e.publishedAt&&t.push(a(`scenario_browser.published`,{date:new Date(e.publishedAt).toLocaleDateString()})),t}badges(e){return(e.kinds??[]).filter(e=>e===`scenario`||e===`map`).map(e=>c`<span
            class="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${e===`map`?`bg-emerald-500/20 text-emerald-300`:`bg-sky-500/20 text-sky-300`}"
            data-kind=${e}
            >${a(`scenario_browser.badge_${e}`)}</span
          >`)}author(e){return e.author===void 0?null:c`<div class="text-xs text-white/60 truncate">
      ${e.author===null?a(`scenario_browser.unknown_author`):a(`scenario_browser.by_author`,{author:e.author})}
    </div>`}renderCard(e){return c`<li>
      <button
        type="button"
        class="w-full h-full flex flex-col gap-2 rounded-lg bg-white/5 border border-white/10 p-3 text-left transition-colors hover:bg-white/10"
        data-scenario-id=${e.id}
        @click=${()=>this.openDetail(e)}
      >
        ${this.thumbnail(e,`w-full aspect-[16/9]`)}
        <div class="flex items-center gap-2 min-w-0">
          <div class="flex-1 font-semibold text-white truncate">
            ${e.name}
          </div>
          ${this.badges(e)}
        </div>
        ${this.author(e)}
        <div class="flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/50">
          ${this.facts(e).map(e=>c`<span>${e}</span>`)}
        </div>
      </button>
    </li>`}renderDetail(){let{card:e,kind:t}=this.detail;return c`<div class="flex flex-col gap-4" data-scenario-detail>
      <div class="flex flex-col lg:flex-row gap-4">
        ${this.thumbnail(e,`w-full lg:w-96 aspect-[16/9] shrink-0`)}
        <div class="flex flex-col gap-2 min-w-0">
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-bold text-white break-words">
              ${e.name}
            </h2>
            ${this.badges(e)}
          </div>
          ${this.author(e)}
          ${e.description===``?null:c`<p class="text-sm text-white/70 whitespace-pre-line">
                  ${e.description}
                </p>`}
          <div class="flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/50">
            ${this.facts(e).map(e=>c`<span>${e}</span>`)}
          </div>
        </div>
      </div>
      ${t===`loading`?this.message(`scenario_picker.loading`):t===`scenario`||t===`map`?this.renderPlay(e,t):this.renderLookupError(e,t)}
      ${this.tab===`mine`?null:this.renderReport(e)}
    </div>`}renderLookupError(e,t){return c`<div class="flex flex-wrap items-center gap-3">
      <div class="text-sm text-red-400" data-scenario-error>
        ${a(g(t))}
      </div>
      <button
        type="button"
        class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
        data-retry-detail
        @click=${()=>this.openDetail(e)}
      >
        ${a(`scenario_picker.retry`)}
      </button>
    </div>`}renderPlay(e,n){if(!t(this.userMe))return c`<div
        class="flex flex-wrap items-center gap-3 rounded-lg bg-amber-500/10 border border-amber-500/30 p-3"
        data-dlc-offer
      >
        <div class="flex-1 text-sm text-amber-100">
          ${a(`scenario_browser.dlc_needed`)}
        </div>
        <a
          class="px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider bg-amber-500 hover:bg-amber-400 text-black"
          href=${_}
          target="_blank"
          rel="noopener"
          >${a(`scenario_browser.get_dlc`)}</a
        >
      </div>`;let r={kind:n,entry:{id:e.id,name:e.name,description:e.description,version:e.version}},i=`px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors`;return this.picker?c`<button
        type="button"
        class="${i} self-start bg-blue-600 hover:bg-blue-500 text-white"
        data-select
        @click=${()=>this.choose(r)}
      >
        ${a(`scenario_browser.select`)}
      </button>`:c`<div class="flex flex-wrap gap-2">
      <button
        type="button"
        class="${i} bg-blue-600 hover:bg-blue-500 text-white"
        data-play-solo
        @click=${()=>this.play(`solo`,r)}
      >
        ${a(`scenario_browser.play_solo`)}
      </button>
      <button
        type="button"
        class="${i} bg-white/10 hover:bg-white/20 text-white border border-white/10"
        data-host
        @click=${()=>this.play(`host`,r)}
      >
        ${a(`scenario_browser.host`)}
      </button>
    </div>`}renderReport(e){let t=this.report;return t===`closed`?c`<button
        type="button"
        class="self-start text-xs text-white/50 hover:text-white underline"
        data-report
        @click=${()=>this.report=`open`}
      >
        ${a(`scenario_browser.report`)}
      </button>`:t===`open`||t===`sending`?c`<div class="flex flex-col gap-2" data-report-reasons>
        <div class="text-sm text-white/70">
          ${a(`scenario_browser.report_title`)}
        </div>
        <div class="flex flex-wrap gap-2">
          ${p.map(n=>c`<button
                type="button"
                class="px-3 py-1.5 rounded-lg text-xs transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
                data-reason=${n}
                ?disabled=${t===`sending`}
                @click=${()=>void this.sendReport(e,n)}
              >
                ${a(`scenario_browser.report_reason.${n}`)}
              </button>`)}
          <button
            type="button"
            class="px-3 py-1.5 rounded-lg text-xs text-white/50 hover:text-white"
            ?disabled=${t===`sending`}
            @click=${()=>this.report=`closed`}
          >
            ${a(`common.cancel`)}
          </button>
        </div>
      </div>`:c`<div
      class="text-sm ${t===`sent`?`text-white/70`:`text-red-400`}"
      data-report-result=${t}
    >
      ${a(`scenario_browser.report_${t}`)}
    </div>`}};r([o()],S.prototype,`search`,void 0),r([o()],S.prototype,`size`,void 0),r([o()],S.prototype,`nationCount`,void 0),r([o()],S.prototype,`sort`,void 0),r([o()],S.prototype,`cards`,void 0),r([o()],S.prototype,`listState`,void 0),r([o()],S.prototype,`detail`,void 0),r([o()],S.prototype,`report`,void 0),r([o()],S.prototype,`userMe`,void 0),r([o()],S.prototype,`brokenThumbs`,void 0),S=r([s(`scenario-browser-modal`)],S);var C=class extends S{constructor(...e){super(...e),this.routerName=void 0,this.picker=!0}};C=r([s(`scenario-browser-picker`)],C);export{_ as SCENARIO_DLC_URL,S as ScenarioBrowserModal,C as ScenarioBrowserPicker};