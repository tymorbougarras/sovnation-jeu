import{$r as e,Bo as t,Dr as n,Fo as r,Fr as i,Fu as a,Go as o,Jr as s,Lo as c,Mr as l,Ms as u,Nu as d,Or as f,Qo as ee,To as p,Uo as m,Uu as te,Xr as ne,Xu as re,Yr as ie,Zc as h,Zr as ae,al as oe,ao as se,bs as ce,ds as le,ei as ue,jo as de,jr as g,kr as fe,ol as pe,sl as me,ss as he,td as _,ti as ge}from"./index-BXkuUgMe.js";import{n as _e,r as ve}from"./ModalHeader-uZLpX97G.js";import{t as v}from"./StyledSelect-CorY7Bli.js";import{t as ye}from"./repeat-ByOFL4Cj.js";var y=[`ffa`,`teams`,`hvn`],b=[`public`,`hosted`],x=[d,re,te],S=[`2`,`3`,`4`,`5`,`6`,`7`,`8`],be=[...x,...S],xe=_.map(e=>e.type),C={modes:[],sources:[],maps:[],teamConfigs:[],hideEmpty:!1,minJoined:null,maxJoined:null,minCapacity:null,maxCapacity:null,minTeamSize:null,maxTeamSize:null},Se={[d]:2,[re]:3,[te]:4};function Ce(e){let t=e.gameConfig,n=t?.maxPlayers??null,r=t?.playerTeams,i=e.publicGameType===`hosted`?`hosted`:`public`,o=e.numClients??0;if(t?.gameMode!==a.Team)return{mode:`ffa`,source:i,joined:o,capacity:n,teamConfig:null,teamCount:null,teamSize:null};if(r===`Humans Vs Nations`)return{mode:`hvn`,source:i,joined:o,capacity:n,teamConfig:null,teamCount:null,teamSize:null};let s=null,c=null,l=null;if(typeof r==`number`)s=String(r),c=r,l=n!==null&&r>0?Math.floor(n/r):null;else if(typeof r==`string`){let e=Se[r];e!==void 0&&(s=r,l=e,c=n===null?null:Math.floor(n/e))}return{mode:`teams`,source:i,joined:o,capacity:n,teamConfig:s,teamCount:c,teamSize:l}}function w(e){return e?Object.values(e).flat().filter(e=>e!==void 0):[]}function T(e,t,n){return t===null&&n===null?!0:!(e===null||t!==null&&e<t||n!==null&&e>n)}function we(e,t){let n=Ce(e);return!(t.modes.length>0&&!t.modes.includes(n.mode)||t.sources.length>0&&!t.sources.includes(n.source)||t.maps.length>0&&!t.maps.includes(e.gameConfig?.gameMap??``)||t.teamConfigs.length>0&&(n.teamConfig===null||!t.teamConfigs.includes(n.teamConfig))||t.hideEmpty&&n.joined===0||!T(n.joined,t.minJoined,t.maxJoined)||!T(n.capacity,t.minCapacity,t.maxCapacity)||!T(n.teamSize,t.minTeamSize,t.maxTeamSize))}function Te(e,t){return e.startsAt===void 0&&t.startsAt===void 0?0:e.startsAt===void 0?1:t.startsAt===void 0?-1:e.startsAt-t.startsAt}function Ee(e,t){return e.filter(e=>we(e,t)).sort(Te)}function E(e){let t=h.currentPlayerId();return t===null?e:`${e}:${t}`}function D(){if(h.currentPlayerId()===null)return;let e=E(O);if(localStorage.getItem(e)!==null)return;let t=localStorage.getItem(O);if(t===null)return;let n=localStorage.getItem(k),r=E(k);try{localStorage.setItem(e,t),n!==null&&localStorage.setItem(r,n)}catch(t){throw localStorage.removeItem(e),n!==null&&localStorage.removeItem(r),t}localStorage.removeItem(O),n!==null&&localStorage.removeItem(k)}var O=`detailed-view-filter-profiles`,k=`detailed-view-default-filter-profile`,De=32;function A(e,t){return Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))].filter(e=>t.includes(e)).sort((e,n)=>t.indexOf(e)-t.indexOf(n)):[]}function j(e){if(typeof e!=`number`||!Number.isFinite(e))return null;let t=Math.floor(e);return t<0?null:t}function M(e){if(typeof e!=`object`||!e)return{...C};let t=e;return{modes:A(t.modes,y),sources:A(t.sources,b),maps:A(t.maps,xe),teamConfigs:A(t.teamConfigs,be),hideEmpty:t.hideEmpty===!0,minJoined:j(t.minJoined),maxJoined:j(t.maxJoined),minCapacity:j(t.minCapacity),maxCapacity:j(t.maxCapacity),minTeamSize:j(t.minTeamSize),maxTeamSize:j(t.maxTeamSize)}}function N(){return Object.create(null)}function P(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function F(){let e;try{D();let t=localStorage.getItem(E(O));if(t===null)return N();e=JSON.parse(t)}catch(e){return console.warn(`Failed to read saved lobby filter profiles`,e),N()}if(typeof e!=`object`||!e||Array.isArray(e))return N();let t=N();for(let[n,r]of Object.entries(e))t[n]=M(r);return t}function I(e){try{localStorage.setItem(E(O),JSON.stringify(e))}catch(e){console.warn(`Failed to save lobby filter profiles`,e)}}function Oe(e,t){let n=e.trim().slice(0,De),r=F();return n===``||!P(r,n)&&Object.keys(r).length>=20?r:(r[n]=M(t),I(r),r)}function ke(e){let t=F();return P(t,e)?(delete t[e],I(t),L()===e&&z(``),t):t}function L(){try{return D(),localStorage.getItem(E(`detailed-view-default-filter-profile`))??``}catch(e){return console.warn(`Failed to read default lobby filter profile`,e),``}}function R(e){let t=L();return P(e,t)?t:``}function z(e){try{e===``?localStorage.removeItem(E(k)):localStorage.setItem(E(k),e)}catch(e){console.warn(`Failed to save default lobby filter profile`,e)}}var B=[`ffa`,`team`,`special`],V=12,H=`all`,U=`h-40`,Ae=160,W=20,G=`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors`,K=`bg-malibu-blue text-white border-malibu-blue`,je=`bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white`,Me=`block text-sm font-bold uppercase tracking-widest text-white`,q=`block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5`,J=`px-2 py-1.5 rounded-lg bg-black/30 border border-white/10 text-white text-xs focus:outline-none focus:border-malibu-blue`,Y=`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition-colors`,X=class extends ve{constructor(){super(),this.routerName=`detailed-view`,this.lobbies=null,this.filters={...C},this.showFilters=!1,this.mapQuery=``,this.profiles={},this.selectedProfile=``,this.defaultProfile=``,this.profileName=``,this.desktopUpdateState=null,this.viewerTrusted=!1,this.viewerSignedIn=!1,this.showTrustRequired=!1,this.desktopSessionState=null,this.serverTimeOffset=0,this.countdownTimer=null,this.lobbySocket=new i(e=>{this.lobbies=e,this.serverTimeOffset=ee(e.serverTime);for(let t of w(e.games))ae.ensure(t.gameConfig?.gameMap,()=>this.requestUpdate())}),this.appliedForAccount=void 0,this.onDesktopUpdateState=e=>{this.desktopUpdateState=e.detail},this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onDesktopSessionState=e=>{this.desktopSessionState=e.detail},this.slotTops=new Map,this.id=`page-detailed-view`,this.activeTab=H}modalConfig(){return{tabs:[...B.map(e=>({key:e,label:u(`detailed_view.pane_${e}`)})),{key:H,label:u(`detailed_view.tab_all`)}]}}loadAccountProfiles(){this.profiles=F(),this.defaultProfile=R(this.profiles);let e=h.currentPlayerId();this.appliedForAccount!==e&&(this.appliedForAccount=e,this.filters={...C},this.selectedProfile=``,this.profileName=``,this.applyProfile(this.defaultProfile))}onOpen(){this.loadAccountProfiles(),this.lobbySocket.start(),this.countdownTimer??=window.setInterval(()=>this.requestUpdate(),1e3)}onClose(){this.lobbySocket.stop(),this.lobbies=null,this.countdownTimer!==null&&(clearInterval(this.countdownTimer),this.countdownTimer=null)}connectedCallback(){super.connectedCallback(),document.addEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.addEventListener(`userMeResponse`,this.onUserMe);let e=fe();e!==null&&this.applyUserMe(e.response),pe()&&(this.desktopUpdateState=oe()),me()&&(this.desktopSessionState=se()),document.addEventListener(`desktop-session-state`,this.onDesktopSessionState)}disconnectedCallback(){document.removeEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.removeEventListener(`userMeResponse`,this.onUserMe),document.removeEventListener(`desktop-session-state`,this.onDesktopSessionState),this.onClose(),super.disconnectedCallback()}applyUserMe(e){this.viewerSignedIn=ue(e),this.viewerTrusted=ge(e),this.loadAccountProfiles(),o.isOnGamePortal()&&o.getUserProfile().then(e=>{e!==null&&(this.viewerSignedIn=!0)})}slotElements(){return Array.from(this.querySelectorAll(`[data-lobby-slot]`))}willUpdate(e){super.willUpdate(e),this.slotTops=new Map(this.slotElements().map(e=>[e.dataset.lobbySlot??``,e.getBoundingClientRect().top]))}updated(){if(!de())for(let e of this.slotElements()){let t=this.slotTops.get(e.dataset.lobbySlot??``);if(t===void 0)continue;let n=t-e.getBoundingClientRect().top;Math.abs(n)<1||(e.style.transition=`none`,e.style.transform=`translateY(${n}px)`,requestAnimationFrame(()=>{e.style.transition=`transform ${Ae}ms ease-out`,e.style.transform=``}))}}createRenderRoot(){return this}renderHeaderSlot(){let e=this.activeFilterCount();return _e({title:u(`detailed_view.title`),onBack:()=>this.close(),ariaLabel:u(`common.back`),rightContent:m`<o-button
        variant=${this.showFilters?`primary`:`secondary`}
        size="sm"
        title=${e>0?u(`detailed_view.filters_with_count`,{count:e}):u(`detailed_view.filters`)}
        @click=${()=>this.showFilters=!this.showFilters}
      ></o-button>`})}renderBody(n){if(this.lobbies===null)return this.renderLoadingSpinner();let r=w(this.lobbies.games),i=Ee(r,this.filters),a=(e,t)=>e.filter(e=>e.publicGameType===t);return m`
      <div class="custom-scrollbar p-4 lg:p-6 flex flex-col gap-4">
        ${this.showTrustRequired?e(this.viewerSignedIn,()=>this.showTrustRequired=!1):t}
        ${this.showFilters?this.renderFilterPanel():t}
        ${i.length===0?m`<p class="py-12 text-center text-sm text-white/50">
                ${u(`detailed_view.no_lobbies`)}
              </p>`:n===H?m`
                  <!-- One pane per scheduled bucket, cards stacked within it. -->
                  <div
                    class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start"
                  >
                    ${B.map(e=>this.renderPane(u(`detailed_view.pane_${e}`),a(i,e),a(r,e).length))}
                  </div>
                  ${this.renderHostedPane(a(i,`hosted`))}
                `:this.renderTypeTab(a(i,n),a(r,n).length)}
      </div>
    `}renderTypeTab(e,t){let n=Math.max(0,V-t);return e.length===0&&n===0?m`<p class="py-12 text-center text-sm text-white/50">
        ${u(`detailed_view.pane_empty`)}
      </p>`:m`
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderSlots(e,n)}
      </div>
    `}paneHeading(e,t){return u(`detailed_view.pane_heading`,{name:e,count:t})}renderPane(e,n,r){let i=Math.max(0,V-r);return m`
      <section class="flex flex-col gap-2 min-w-0">
        <h3 class="${Me}">
          ${this.paneHeading(e,n.length)}
        </h3>
        <div class="flex flex-col gap-4">
          ${n.length===0&&i===0?m`<p
                  class="py-6 text-center text-xs text-white/30 rounded-xl border border-dashed border-white/10"
                >
                  ${u(`detailed_view.pane_empty`)}
                </p>`:t}
          ${this.renderSlots(n,i)}
        </div>
      </section>
    `}renderSlots(e,t){return m`
      ${ye(e,e=>e.gameID,e=>m`<div class="${U}" data-lobby-slot=${e.gameID}>
            ${this.renderCard(e)}
          </div>`)}
      ${Array.from({length:t},()=>this.renderSpawningSlot())}
    `}renderSpawningSlot(){return m`
      <div
        class="${U} flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface border border-white/10"
      >
        <span
          class="w-8 h-8 border-[3px] border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
        ></span>
        <span class="text-xs uppercase tracking-widest text-white/50">
          ${u(`detailed_view.spawning`)}
        </span>
      </div>
    `}renderHostedPane(e){return e.length===0?t:m`
      <section class="flex flex-col gap-2">
        <h3 class="${Me}">
          ${this.paneHeading(u(`detailed_view.pane_hosted`),e.length)}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderSlots(e,0)}
        </div>
      </section>
    `}renderCard(e){let n=e.gameConfig;if(!n)return t;let r=e.startsAt??e.autoStartAt;return ne({lobby:e,subtitle:he(n),timeDisplay:this.timeDisplay(e,r),timeDisplayUppercase:r===void 0,heightClass:`h-full`,blocked:f(this.desktopUpdateState,this.desktopSessionState),viewerTrusted:this.viewerTrusted,onClick:()=>this.join(e),scenario:e.scenario&&{name:g(e.scenario.id,()=>this.requestUpdate())??u(`scenario_picker.lobby_label`),thumbnailUrl:l(e.scenario.id,e.scenario.version)},customMap:e.gameConfig?.customMap&&{name:g(e.gameConfig.customMap.id,()=>this.requestUpdate())??u(`custom_maps.lobby_label`),thumbnailUrl:l(e.gameConfig.customMap.id,e.gameConfig.customMap.version)}})}timeDisplay(e,t){if(t===void 0)return e.publicGameType===`hosted`?u(`public_lobby.waiting_for_players`):u(`detailed_view.queue_position`,{position:((this.lobbies?.games[e.publicGameType]?.filter(e=>e.startsAt===void 0))?.findIndex(t=>t.gameID===e.gameID)??-1)+1});let n=le(t,this.serverTimeOffset);return n>0?ce(n):u(`public_lobby.starting_game`)}renderFilterPanel(){return m`
      <div
        class="flex flex-col gap-4 p-4 rounded-2xl bg-black/20 border border-white/10"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(u(`detailed_view.mode`),y.map(e=>({value:e,label:u(`detailed_view.mode_${e}`),active:this.filters.modes.includes(e)})),e=>this.patchFilters({modes:Z(this.filters.modes,e)}))}
          ${this.renderChipGroup(u(`detailed_view.source`),b.map(e=>({value:e,label:u(`detailed_view.source_${e}`),active:this.filters.sources.includes(e)})),e=>this.patchFilters({sources:Z(this.filters.sources,e)}))}
        </div>

        ${this.renderMapFilter()}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(u(`detailed_view.per_team`),x.map(e=>({value:e,label:u(`detailed_view.layout_${e.toLowerCase()}`),active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
          ${this.renderChipGroup(u(`detailed_view.team_count`),S.map(e=>({value:e,label:e,active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderRange(u(`detailed_view.joined_players`),`minJoined`,`maxJoined`)}
          ${this.renderRange(u(`detailed_view.capacity`),`minCapacity`,`maxCapacity`)}
          ${this.renderRange(u(`detailed_view.team_size`),`minTeamSize`,`maxTeamSize`)}
        </div>

        <div class="flex items-center justify-between gap-3 flex-wrap">
          <label
            class="flex items-center gap-2 text-xs text-white/70 cursor-pointer"
          >
            <input
              type="checkbox"
              class="w-4 h-4 accent-malibu-blue"
              .checked=${this.filters.hideEmpty}
              @change=${e=>this.patchFilters({hideEmpty:e.target.checked})}
            />
            ${u(`detailed_view.hide_empty`)}
          </label>
          <button @click=${()=>this.resetFilters()} class="${Y}">
            ${u(`detailed_view.reset`)}
          </button>
        </div>

        ${this.renderProfiles()}
      </div>
    `}renderChipGroup(e,t,n){return m`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex flex-wrap gap-1.5">
          ${t.map(e=>m`<button
                @click=${()=>n(e.value)}
                aria-pressed=${e.active?`true`:`false`}
                class="${G} ${e.active?K:je}"
              >
                ${e.label}
              </button>`)}
        </div>
      </div>
    `}renderMapFilter(){let e=this.filters.maps.map(e=>_.find(t=>t.type===e)).filter(e=>e!==void 0).sort((e,t)=>Q(e).localeCompare(Q(t))),n=this.mapQuery.trim().toLowerCase(),r=n===``?[]:Ne(n),i=u(`detailed_view.maps`);return m`
      <div>
        <span class="${q}">${i}</span>
        <div class="flex flex-col gap-2">
          ${e.length>0?m`<div class="flex flex-wrap gap-1.5">
                  ${e.map(e=>this.renderMapChip(e,!0))}
                </div>`:t}
          <input
            type="text"
            class="${J} w-full sm:w-64"
            placeholder=${u(`map_component.search_maps`)}
            aria-label=${i}
            .value=${this.mapQuery}
            @input=${e=>this.mapQuery=e.target.value}
          />
          ${n===``?t:r.length===0?m`<p class="text-xs text-white/40">
                    ${u(`map_component.no_results`)}
                  </p>`:m`<div class="flex flex-wrap items-center gap-1.5">
                    ${r.slice(0,W).map(e=>this.renderMapChip(e,!1))}
                    ${r.length>W?m`<span class="text-xs text-white/40">
                            ${u(`detailed_view.more_maps`,{count:r.length-W})}
                          </span>`:t}
                  </div>`}
        </div>
      </div>
    `}renderMapChip(e,n){let r=this.filters.maps.includes(e.type);return m`<button
      @click=${()=>this.patchFilters({maps:Z(this.filters.maps,e.type)})}
      aria-pressed=${r?`true`:`false`}
      class="${G} ${r?K:je}"
    >
      ${Q(e)}${n?m`<span class="ml-1.5" aria-hidden="true">×</span>`:t}
    </button>`}renderRange(e,t,n){return m`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex items-center gap-2">
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${u(`detailed_view.min`)}"
            placeholder=${u(`detailed_view.min`)}
            .value=${$(this.filters[t])}
            @change=${e=>this.setBound(t,e)}
          />
          <span class="text-xs text-white/30">–</span>
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${u(`detailed_view.max`)}"
            placeholder=${u(`detailed_view.max`)}
            .value=${$(this.filters[n])}
            @change=${e=>this.setBound(n,e)}
          />
        </div>
      </div>
    `}renderProfiles(){let e=Object.keys(this.profiles).sort((e,t)=>e.localeCompare(t));return m`
      <div class="pt-3 border-t border-white/10">
        <span class="${q}"
          >${u(`detailed_view.profiles`)}</span
        >
        <div class="flex flex-wrap items-center gap-2">
          ${v({options:[{value:``,label:u(`detailed_view.no_profile`)},...e.map(e=>({value:e,label:e}))],value:this.selectedProfile,onChange:e=>this.applyProfile(e),ariaLabel:u(`detailed_view.profiles`),className:`flex-1 min-w-[8rem]`})}
          <input
            type="text"
            maxlength="32"
            class="${J} flex-1 min-w-[8rem]"
            placeholder=${u(`detailed_view.profile_name`)}
            aria-label=${u(`detailed_view.profile_name`)}
            .value=${this.profileName}
            @input=${e=>this.profileName=e.target.value}
          />
          <button @click=${()=>this.saveProfile()} class="${Y}">
            ${u(`detailed_view.save_profile`)}
          </button>
          <button
            @click=${()=>this.deleteProfile()}
            ?disabled=${this.selectedProfile===``}
            class="${Y} ${this.selectedProfile===``?`opacity-40 cursor-not-allowed`:``}"
          >
            ${u(`detailed_view.delete_profile`)}
          </button>
        </div>
        <span class="${q} mt-3"
          >${u(`detailed_view.default_profile`)}</span
        >
        ${v({options:[{value:``,label:u(`detailed_view.no_default_profile`)},...e.map(e=>({value:e,label:e}))],value:this.defaultProfile,onChange:e=>this.setDefaultProfile(e),ariaLabel:u(`detailed_view.default_profile`),className:`w-full sm:w-1/2`})}
      </div>
    `}activeFilterCount(){let e=this.filters,t=[e.minJoined,e.maxJoined,e.minCapacity,e.maxCapacity,e.minTeamSize,e.maxTeamSize];return+(e.modes.length>0)+ +(e.sources.length>0)+ +(e.maps.length>0)+ +(e.teamConfigs.length>0)+ +!!e.hideEmpty+t.filter(e=>e!==null).length}toggleTeamConfig(e){this.patchFilters({teamConfigs:Z(this.filters.teamConfigs,e)})}patchFilters(e){this.filters={...this.filters,...e}}setBound(e,t){let n=t.target.value.trim();if(n===``){this.patchFilters({[e]:null});return}let r=Number(n);this.patchFilters({[e]:Number.isFinite(r)&&r>=0?Math.floor(r):null})}resetFilters(){this.filters={...C},this.selectedProfile=``,this.mapQuery=``}applyProfile(e){if(this.selectedProfile=e,e===``)return;let t=P(this.profiles,e)?this.profiles[e]:void 0;t&&(this.filters={...t},this.profileName=e)}saveProfile(){let e=this.profileName.trim();e!==``&&(this.profiles=Oe(e,this.filters),this.selectedProfile=P(this.profiles,e)?e:this.selectedProfile)}deleteProfile(){this.selectedProfile!==``&&(this.profiles=ke(this.selectedProfile),this.selectedProfile=``,this.defaultProfile=R(this.profiles))}setDefaultProfile(e){z(e),this.defaultProfile=R(this.profiles)}canPlay(){let e=document.querySelector(`username-input`);return e?e.canPlay():!0}blockedFromLobbyJoin(){return f(this.desktopUpdateState,this.desktopSessionState)?(n(!1),!0):!1}join(e){if(this.canPlay()&&!this.blockedFromLobbyJoin()){if(!ie(e,this.viewerTrusted)){this.showTrustRequired=!0;return}if(this.close(),e.publicGameType===`hosted`){s(`join-lobby-modal`,()=>document.querySelector(`join-lobby-modal`)?.open({lobbyId:e.gameID}));return}this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e.gameID,source:`public`,publicLobbyInfo:e},bubbles:!0,composed:!0,cancelable:!0}))}}};p([r()],X.prototype,`lobbies`,void 0),p([r()],X.prototype,`filters`,void 0),p([r()],X.prototype,`showFilters`,void 0),p([r()],X.prototype,`mapQuery`,void 0),p([r()],X.prototype,`profiles`,void 0),p([r()],X.prototype,`selectedProfile`,void 0),p([r()],X.prototype,`defaultProfile`,void 0),p([r()],X.prototype,`profileName`,void 0),p([r()],X.prototype,`desktopUpdateState`,void 0),p([r()],X.prototype,`viewerTrusted`,void 0),p([r()],X.prototype,`viewerSignedIn`,void 0),p([r()],X.prototype,`showTrustRequired`,void 0),p([r()],X.prototype,`desktopSessionState`,void 0),X=p([c(`detailed-view-modal`)],X);function Z(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function Q(e){return u(e.translationKey)}function Ne(e){return _.map(e=>({map:e,name:Q(e)})).filter(({map:t,name:n})=>n.toLowerCase().includes(e)||t.id.toLowerCase().includes(e)).sort((t,n)=>Number(!t.name.toLowerCase().startsWith(e))-Number(!n.name.toLowerCase().startsWith(e))||t.name.localeCompare(n.name)).map(({map:e})=>e)}function $(e){return e===null?``:String(e)}export{X as DetailedGameViewModal};