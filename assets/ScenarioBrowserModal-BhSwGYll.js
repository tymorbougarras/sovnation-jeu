import{Fo as e,Lo as t,Mr as n,Ms as r,Nr as i,To as a,Uo as o,kr as s,mn as c}from"./index-BXkuUgMe.js";import{n as l,r as u}from"./ModalHeader-uZLpX97G.js";import{c as d,f,n as p,o as m,s as h}from"./ScenariosApi-D3WEnERr.js";import{a as g}from"./ScenarioPicker-FzIlTbsh.js";var _=`https://store.steampowered.com/app/5037540/`,v=24,y=300,b={small:{maxTiles:5e5},medium:{minTiles:500001,maxTiles:2e6},large:{minTiles:2000001}},x={few:{maxNations:10},some:{minNations:11,maxNations:40},many:{minNations:41}},S=class extends u{constructor(...e){super(...e),this.routerName=`scenarios`,this.picker=!1,this.search=``,this.size=``,this.nationCount=``,this.sort=`newest`,this.cards=[],this.listState=`loading`,this.detail=null,this.report=`closed`,this.userMe=!1,this.brokenThumbs=new Set,this.nextPage=1,this.generation=0,this.detailLoad=0,this.searchTimer=null,this.onUserMe=e=>{let t=this.userMe===!1?!1:this.userMe.player.publicId;this.userMe=e.detail,t!==(this.userMe===!1?!1:this.userMe.player.publicId)&&this.isModalOpen&&this.tab===`mine`&&(this.closeDetail(),this.reload())}}connectedCallback(){super.connectedCallback(),this.userMe=s()?.response??!1,document.addEventListener(`userMeResponse`,this.onUserMe)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`userMeResponse`,this.onUserMe),this.clearSearchTimer()}modalConfig(){return{tabs:[{key:`scenarios`,label:r(`scenario_browser.tab_scenarios`)},{key:`maps`,label:r(`scenario_browser.tab_maps`)},{key:`mine`,label:r(`scenario_browser.tab_mine`)}]}}onTabEnter(){this.closeDetail(),this.reload()}onClose(){this.clearSearchTimer(),this.closeDetail()}get tab(){return this.activeTab}clearSearchTimer(){this.searchTimer!==null&&clearTimeout(this.searchTimer),this.searchTimer=null}reload(){this.generation++,this.cards=[],this.nextPage=1,this.tab===`mine`?this.loadMine():this.loadPage()}query(){return{...this.tab===`maps`?{kind:`map`}:{},...this.search.trim()===``?{}:{search:this.search},...this.sort===`played`?{sort:`played`}:{},...this.size===``?{}:b[this.size],...this.nationCount===``?{}:x[this.nationCount]}}async loadPage(){let e=this.generation;this.listState=`loading`;let t=await d(this.nextPage,v,this.query());if(e!==this.generation)return;if(typeof t==`string`){this.listState=t;return}let n=new Set(this.cards.map(e=>e.id));this.cards=[...this.cards,...t.filter(e=>!n.has(e.id)).map(e=>({...e,version:e.latestVersion}))],this.nextPage++,this.listState=t.length<v?`done`:`more`}async loadMine(){let e=this.generation;this.listState=`loading`;let t=await h();if(e===this.generation){if(typeof t==`string`){this.listState=t;return}this.cards=t.flatMap(e=>e.latestVersion===null?[]:[{...e,version:e.latestVersion}]),this.listState=`done`}}shown(){let e=this.search.trim().toLowerCase();return this.tab!==`mine`||e===``?this.cards:this.cards.filter(t=>t.name.toLowerCase().includes(e))}onSearchInput(e){this.search=e.target.value,this.tab!==`mine`&&(this.generation++,this.listState=`loading`,this.clearSearchTimer(),this.searchTimer=setTimeout(()=>{this.searchTimer=null,this.reload()},y))}setFilter(e){e(),this.reload()}openDetail(e){let t=++this.detailLoad;if(this.report=`closed`,this.tab!==`mine`){this.detail={card:e,kind:this.tab===`maps`?`map`:`scenario`};return}this.detail={card:e,kind:`loading`},m(e.id).then(n=>{if(t!==this.detailLoad)return;if(typeof n==`string`){this.detail={card:e,kind:n};return}let r=n.versions[n.versions.length-1].kinds??[],i=r.includes(`map`)&&!r.includes(`scenario`)?`map`:`scenario`;this.detail={card:e,kind:i}})}closeDetail(){this.detailLoad++,this.detail=null,this.report=`closed`}choose(e){this.dispatchEvent(new CustomEvent(`browser-pick`,{detail:e,bubbles:!0,composed:!0})),this.close()}play(e,t){document.dispatchEvent(new CustomEvent(i,{detail:{mode:e,pick:t}}))}async sendReport(e,t){let n=this.detailLoad;this.report=`sending`;let r=await f(e.id,t,e.version);n===this.detailLoad&&(this.report=r===!0?`sent`:r===`own_scenario`?`own`:r===`unauthorized`?`sign_in`:`failed`)}renderHeaderSlot(){return l({title:r(`scenario_browser.title`),onBack:()=>this.detail===null?this.close():this.closeDetail(),ariaLabel:r(`common.back`)})}renderBody(){return o`<div class="flex flex-col gap-4 p-4 lg:p-6">
      ${this.detail===null?this.renderBrowse():this.renderDetail()}
    </div>`}renderBrowse(){return o`${this.renderFilters()}
      <div class="flex flex-col gap-3" data-scenario-list>
        ${this.renderCards()} ${this.renderListFooter()}
      </div>`}select(e,t,n,i){return o`<select
      class="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white"
      aria-label=${e}
      .value=${t}
      @change=${e=>i(e.target.value)}
    >
      ${n.map(([e,n])=>o`<option
            class="bg-gray-900"
            value=${e}
            ?selected=${e===t}
          >
            ${r(n)}
          </option>`)}
    </select>`}renderFilters(){let e=r(`scenario_browser.search_placeholder`);return o`<div class="flex flex-wrap gap-2" data-filters>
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
      ${this.tab===`mine`?null:o`${this.select(r(`scenario_browser.size_any`),this.size,[[``,`scenario_browser.size_any`],[`small`,`scenario_browser.size_small`],[`medium`,`scenario_browser.size_medium`],[`large`,`scenario_browser.size_large`]],e=>this.setFilter(()=>this.size=e))}
            ${this.select(r(`scenario_browser.nations_any`),this.nationCount,[[``,`scenario_browser.nations_any`],[`few`,`scenario_browser.nations_few`],[`some`,`scenario_browser.nations_some`],[`many`,`scenario_browser.nations_many`]],e=>this.setFilter(()=>this.nationCount=e))}
            ${this.select(r(`scenario_browser.sort_newest`),this.sort,[[`newest`,`scenario_browser.sort_newest`],[`played`,`scenario_browser.sort_played`]],e=>this.setFilter(()=>this.sort=e))}`}
    </div>`}message(e){return o`<div class="text-sm text-white/50">${r(e)}</div>`}renderCards(){let e=this.shown();return e.length>0?o`<ul
        class="grid gap-3 grid-cols-[repeat(auto-fill,minmax(14rem,1fr))]"
      >
        ${e.map(e=>this.renderCard(e))}
      </ul>`:this.listState===`loading`?this.message(`scenario_picker.loading`):this.listState===`done`?this.message(this.tab===`mine`&&this.cards.length===0?`scenario_picker.mine_empty`:`scenario_browser.empty`):null}renderListFooter(){let e=this.listState;if(e===`done`)return null;let t=e!==`loading`&&e!==`more`;if(!t&&this.cards.length===0)return null;let n=t&&e!==`unauthorized`;return o`${t?o`<div class="text-sm text-red-400" data-scenario-error>
            ${r(g(e))}
          </div>`:null}
    ${t&&!n?null:o`<button
            type="button"
            class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
            data-load-more
            ?disabled=${e===`loading`}
            @click=${()=>this.cards.length===0||this.tab===`mine`?this.reload():void this.loadPage()}
          >
            ${r(e===`loading`?`scenario_picker.loading`:n?`scenario_picker.retry`:`scenario_picker.load_more`)}
          </button>`}`}thumbnail(e,t){let r=`${e.id}:${e.version}`;return this.brokenThumbs.has(r)?o`<div
        class="${t} rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-white/30"
        data-thumbnail-placeholder
      >
        <svg
          class="w-8 h-8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />
        </svg>
      </div>`:o`<img
      class="${t} rounded-md object-cover bg-black/30 border border-white/10"
      src=${n(e.id,e.version)}
      alt=""
      loading="lazy"
      @error=${()=>{this.brokenThumbs=new Set(this.brokenThumbs).add(r)}}
    />`}facts(e){let t=[];return e.mapWidth&&e.mapHeight&&t.push(`${e.mapWidth}×${e.mapHeight}`),typeof e.nations==`number`&&t.push(r(`scenario_browser.nation_count`,{count:e.nations})),typeof e.players==`number`&&t.push(r(`scenario_browser.player_count`,{count:e.players})),e.publishedAt&&t.push(r(`scenario_browser.published`,{date:new Date(e.publishedAt).toLocaleDateString()})),t}badges(e){return(e.kinds??[]).filter(e=>e===`scenario`||e===`map`).map(e=>o`<span
            class="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${e===`map`?`bg-emerald-500/20 text-emerald-300`:`bg-sky-500/20 text-sky-300`}"
            data-kind=${e}
            >${r(`scenario_browser.badge_${e}`)}</span
          >`)}author(e){return e.author===void 0?null:o`<div class="text-xs text-white/60 truncate">
      ${e.author===null?r(`scenario_browser.unknown_author`):r(`scenario_browser.by_author`,{author:e.author})}
    </div>`}renderCard(e){return o`<li>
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
          ${this.facts(e).map(e=>o`<span>${e}</span>`)}
        </div>
      </button>
    </li>`}renderDetail(){let{card:e,kind:t}=this.detail;return o`<div class="flex flex-col gap-4" data-scenario-detail>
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
          ${e.description===``?null:o`<p class="text-sm text-white/70 whitespace-pre-line">
                  ${e.description}
                </p>`}
          <div class="flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/50">
            ${this.facts(e).map(e=>o`<span>${e}</span>`)}
          </div>
        </div>
      </div>
      ${t===`loading`?this.message(`scenario_picker.loading`):t===`scenario`||t===`map`?this.renderPlay(e,t):this.renderLookupError(e,t)}
      ${this.tab===`mine`?null:this.renderReport(e)}
    </div>`}renderLookupError(e,t){return o`<div class="flex flex-wrap items-center gap-3">
      <div class="text-sm text-red-400" data-scenario-error>
        ${r(g(t))}
      </div>
      <button
        type="button"
        class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
        data-retry-detail
        @click=${()=>this.openDetail(e)}
      >
        ${r(`scenario_picker.retry`)}
      </button>
    </div>`}renderPlay(e,t){if(!c(this.userMe))return o`<div
        class="flex flex-wrap items-center gap-3 rounded-lg bg-amber-500/10 border border-amber-500/30 p-3"
        data-dlc-offer
      >
        <div class="flex-1 text-sm text-amber-100">
          ${r(`scenario_browser.dlc_needed`)}
        </div>
        <a
          class="px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider bg-amber-500 hover:bg-amber-400 text-black"
          href=${_}
          target="_blank"
          rel="noopener"
          >${r(`scenario_browser.get_dlc`)}</a
        >
      </div>`;let n={kind:t,entry:{id:e.id,name:e.name,description:e.description,version:e.version}},i=`px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors`;return this.picker?o`<button
        type="button"
        class="${i} self-start bg-blue-600 hover:bg-blue-500 text-white"
        data-select
        @click=${()=>this.choose(n)}
      >
        ${r(`scenario_browser.select`)}
      </button>`:o`<div class="flex flex-wrap gap-2">
      <button
        type="button"
        class="${i} bg-blue-600 hover:bg-blue-500 text-white"
        data-play-solo
        @click=${()=>this.play(`solo`,n)}
      >
        ${r(`scenario_browser.play_solo`)}
      </button>
      <button
        type="button"
        class="${i} bg-white/10 hover:bg-white/20 text-white border border-white/10"
        data-host
        @click=${()=>this.play(`host`,n)}
      >
        ${r(`scenario_browser.host`)}
      </button>
    </div>`}renderReport(e){let t=this.report;return t===`closed`?o`<button
        type="button"
        class="self-start text-xs text-white/50 hover:text-white underline"
        data-report
        @click=${()=>this.report=`open`}
      >
        ${r(`scenario_browser.report`)}
      </button>`:t===`open`||t===`sending`?o`<div class="flex flex-col gap-2" data-report-reasons>
        <div class="text-sm text-white/70">
          ${r(`scenario_browser.report_title`)}
        </div>
        <div class="flex flex-wrap gap-2">
          ${p.map(n=>o`<button
                type="button"
                class="px-3 py-1.5 rounded-lg text-xs transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
                data-reason=${n}
                ?disabled=${t===`sending`}
                @click=${()=>void this.sendReport(e,n)}
              >
                ${r(`scenario_browser.report_reason.${n}`)}
              </button>`)}
          <button
            type="button"
            class="px-3 py-1.5 rounded-lg text-xs text-white/50 hover:text-white"
            ?disabled=${t===`sending`}
            @click=${()=>this.report=`closed`}
          >
            ${r(`common.cancel`)}
          </button>
        </div>
      </div>`:o`<div
      class="text-sm ${t===`sent`?`text-white/70`:`text-red-400`}"
      data-report-result=${t}
    >
      ${r(`scenario_browser.report_${t}`)}
    </div>`}};a([e()],S.prototype,`search`,void 0),a([e()],S.prototype,`size`,void 0),a([e()],S.prototype,`nationCount`,void 0),a([e()],S.prototype,`sort`,void 0),a([e()],S.prototype,`cards`,void 0),a([e()],S.prototype,`listState`,void 0),a([e()],S.prototype,`detail`,void 0),a([e()],S.prototype,`report`,void 0),a([e()],S.prototype,`userMe`,void 0),a([e()],S.prototype,`brokenThumbs`,void 0),S=a([t(`scenario-browser-modal`)],S);var C=class extends S{constructor(...e){super(...e),this.routerName=void 0,this.picker=!0}};C=a([t(`scenario-browser-picker`)],C);export{_ as SCENARIO_DLC_URL,S as ScenarioBrowserModal,C as ScenarioBrowserPicker};