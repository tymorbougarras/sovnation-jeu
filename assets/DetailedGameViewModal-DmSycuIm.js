import{$c as e,$r as t,Ar as n,Es as r,Eu as i,Fr as a,Io as o,Iu as s,Jo as c,Ju as l,Mr as ee,No as te,Nt as ne,Ou as re,Pr as u,Qc as ie,Qr as ae,Rr as oe,Uu as se,Vo as d,Wc as f,Zr as ce,ei as le,el as ue,hs as de,ii as fe,jo as p,jr as m,ko as h,lo as pe,ni as me,ri as he,rs as ge,ss as _e,zo as g}from"./index-Bu1ed0zT.js";import{n as ve,r as ye}from"./ModalHeader-CiG9nMCT.js";import{t as _}from"./StyledSelect-BsSUE_9e.js";import{t as be}from"./repeat-Chc6MA5D.js";var v=[`ffa`,`teams`,`hvn`],y=[`public`,`hosted`],b=[i,se,s],x=[`2`,`3`,`4`,`5`,`6`,`7`,`8`],xe=[...b,...x],Se=l.map(e=>e.type),S={modes:[],sources:[],maps:[],teamConfigs:[],hideEmpty:!1,minJoined:null,maxJoined:null,minCapacity:null,maxCapacity:null,minTeamSize:null,maxTeamSize:null},Ce={[i]:2,[se]:3,[s]:4};function we(e){let t=e.gameConfig,n=t?.maxPlayers??null,r=t?.playerTeams,i=e.publicGameType===`hosted`?`hosted`:`public`,a=e.numClients??0;if(t?.gameMode!==re.Team)return{mode:`ffa`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};if(r===`Humans Vs Nations`)return{mode:`hvn`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};let o=null,s=null,c=null;if(typeof r==`number`)o=String(r),s=r,c=n!==null&&r>0?Math.floor(n/r):null;else if(typeof r==`string`){let e=Ce[r];e!==void 0&&(o=r,c=e,s=n===null?null:Math.floor(n/e))}return{mode:`teams`,source:i,joined:a,capacity:n,teamConfig:o,teamCount:s,teamSize:c}}function C(e){return e?Object.values(e).flat().filter(e=>e!==void 0):[]}function w(e,t,n){return t===null&&n===null?!0:!(e===null||t!==null&&e<t||n!==null&&e>n)}function Te(e,t){let n=we(e);return!(t.modes.length>0&&!t.modes.includes(n.mode)||t.sources.length>0&&!t.sources.includes(n.source)||t.maps.length>0&&!t.maps.includes(e.gameConfig?.gameMap??``)||t.teamConfigs.length>0&&(n.teamConfig===null||!t.teamConfigs.includes(n.teamConfig))||t.hideEmpty&&n.joined===0||!w(n.joined,t.minJoined,t.maxJoined)||!w(n.capacity,t.minCapacity,t.maxCapacity)||!w(n.teamSize,t.minTeamSize,t.maxTeamSize))}function Ee(e,t){return e.startsAt===void 0&&t.startsAt===void 0?0:e.startsAt===void 0?1:t.startsAt===void 0?-1:e.startsAt-t.startsAt}function De(e,t){return e.filter(e=>Te(e,t)).sort(Ee)}function T(e){let t=f.currentPlayerId();return t===null?e:`${e}:${t}`}function E(){if(f.currentPlayerId()===null)return;let e=T(D);if(localStorage.getItem(e)!==null)return;let t=localStorage.getItem(D);if(t===null)return;let n=localStorage.getItem(O),r=T(O);try{localStorage.setItem(e,t),n!==null&&localStorage.setItem(r,n)}catch(t){throw localStorage.removeItem(e),n!==null&&localStorage.removeItem(r),t}localStorage.removeItem(D),n!==null&&localStorage.removeItem(O)}var D=`detailed-view-filter-profiles`,O=`detailed-view-default-filter-profile`,Oe=32;function k(e,t){return Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))].filter(e=>t.includes(e)).sort((e,n)=>t.indexOf(e)-t.indexOf(n)):[]}function A(e){if(typeof e!=`number`||!Number.isFinite(e))return null;let t=Math.floor(e);return t<0?null:t}function j(e){if(typeof e!=`object`||!e)return{...S};let t=e;return{modes:k(t.modes,v),sources:k(t.sources,y),maps:k(t.maps,Se),teamConfigs:k(t.teamConfigs,xe),hideEmpty:t.hideEmpty===!0,minJoined:A(t.minJoined),maxJoined:A(t.maxJoined),minCapacity:A(t.minCapacity),maxCapacity:A(t.maxCapacity),minTeamSize:A(t.minTeamSize),maxTeamSize:A(t.maxTeamSize)}}function M(){return Object.create(null)}function N(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function P(){let e;try{E();let t=localStorage.getItem(T(D));if(t===null)return M();e=JSON.parse(t)}catch(e){return console.warn(`Failed to read saved lobby filter profiles`,e),M()}if(typeof e!=`object`||!e||Array.isArray(e))return M();let t=M();for(let[n,r]of Object.entries(e))t[n]=j(r);return t}function F(e){try{localStorage.setItem(T(D),JSON.stringify(e))}catch(e){console.warn(`Failed to save lobby filter profiles`,e)}}function ke(e,t){let n=e.trim().slice(0,Oe),r=P();return n===``||!N(r,n)&&Object.keys(r).length>=20?r:(r[n]=j(t),F(r),r)}function Ae(e){let t=P();return N(t,e)?(delete t[e],F(t),I()===e&&R(``),t):t}function I(){try{return E(),localStorage.getItem(T(`detailed-view-default-filter-profile`))??``}catch(e){return console.warn(`Failed to read default lobby filter profile`,e),``}}function L(e){let t=I();return N(e,t)?t:``}function R(e){try{e===``?localStorage.removeItem(T(O)):localStorage.setItem(T(O),e)}catch(e){console.warn(`Failed to save default lobby filter profile`,e)}}var z=[`ffa`,`team`,`special`],B=12,V=`all`,H=`h-40`,je=160,U=20,W=`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors`,G=`bg-malibu-blue text-white border-malibu-blue`,K=`bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white`,Me=`block text-sm font-bold uppercase tracking-widest text-white`,q=`block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5`,J=`px-2 py-1.5 rounded-lg bg-black/30 border border-white/10 text-white text-xs focus:outline-none focus:border-malibu-blue`,Y=`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition-colors`,X=class extends ye{constructor(){super(),this.routerName=`detailed-view`,this.lobbies=null,this.filters={...S},this.showFilters=!1,this.mapQuery=``,this.profiles={},this.selectedProfile=``,this.defaultProfile=``,this.profileName=``,this.desktopUpdateState=null,this.viewerTrusted=!1,this.viewerSignedIn=!1,this.showTrustRequired=!1,this.desktopSessionState=null,this.serverTimeOffset=0,this.countdownTimer=null,this.lobbySocket=new oe(e=>{this.lobbies=e,this.serverTimeOffset=c(e.serverTime);for(let t of C(e.games))le.ensure(t.gameConfig?.gameMap,()=>this.requestUpdate())}),this.appliedForAccount=void 0,this.onDesktopUpdateState=e=>{this.desktopUpdateState=e.detail},this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onDesktopSessionState=e=>{this.desktopSessionState=e.detail},this.slotTops=new Map,this.id=`page-detailed-view`,this.activeTab=V}modalConfig(){return{tabs:[...z.map(e=>({key:e,label:r(`detailed_view.pane_${e}`)})),{key:V,label:r(`detailed_view.tab_all`)}]}}loadAccountProfiles(){this.profiles=P(),this.defaultProfile=L(this.profiles);let e=f.currentPlayerId();this.appliedForAccount!==e&&(this.appliedForAccount=e,this.filters={...S},this.selectedProfile=``,this.profileName=``,this.applyProfile(this.defaultProfile))}onOpen(){this.loadAccountProfiles(),this.lobbySocket.start(),this.countdownTimer??=window.setInterval(()=>this.requestUpdate(),1e3)}onClose(){this.lobbySocket.stop(),this.lobbies=null,this.countdownTimer!==null&&(clearInterval(this.countdownTimer),this.countdownTimer=null)}connectedCallback(){super.connectedCallback(),document.addEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.addEventListener(`userMeResponse`,this.onUserMe);let t=ee();t!==null&&this.applyUserMe(t.response),e()&&(this.desktopUpdateState=ie()),ue()&&(this.desktopSessionState=pe()),document.addEventListener(`desktop-session-state`,this.onDesktopSessionState)}disconnectedCallback(){document.removeEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.removeEventListener(`userMeResponse`,this.onUserMe),document.removeEventListener(`desktop-session-state`,this.onDesktopSessionState),this.onClose(),super.disconnectedCallback()}applyUserMe(e){this.viewerSignedIn=he(e),this.viewerTrusted=fe(e),this.loadAccountProfiles(),d.isOnGamePortal()&&d.getUserProfile().then(e=>{e!==null&&(this.viewerSignedIn=!0)})}slotElements(){return Array.from(this.querySelectorAll(`[data-lobby-slot]`))}willUpdate(e){super.willUpdate(e),this.slotTops=new Map(this.slotElements().map(e=>[e.dataset.lobbySlot??``,e.getBoundingClientRect().top]))}updated(){if(!ne())for(let e of this.slotElements()){let t=this.slotTops.get(e.dataset.lobbySlot??``);if(t===void 0)continue;let n=t-e.getBoundingClientRect().top;Math.abs(n)<1||(e.style.transition=`none`,e.style.transform=`translateY(${n}px)`,requestAnimationFrame(()=>{e.style.transition=`transform ${je}ms ease-out`,e.style.transform=``}))}}createRenderRoot(){return this}renderHeaderSlot(){let e=this.activeFilterCount();return ve({title:r(`detailed_view.title`),onBack:()=>this.close(),ariaLabel:r(`common.back`),rightContent:g`<o-button
        variant=${this.showFilters?`primary`:`secondary`}
        size="sm"
        title=${e>0?r(`detailed_view.filters_with_count`,{count:e}):r(`detailed_view.filters`)}
        @click=${()=>this.showFilters=!this.showFilters}
      ></o-button>`})}renderBody(e){if(this.lobbies===null)return this.renderLoadingSpinner();let t=C(this.lobbies.games),n=De(t,this.filters),i=(e,t)=>e.filter(e=>e.publicGameType===t);return g`
      <div class="custom-scrollbar p-4 lg:p-6 flex flex-col gap-4">
        ${this.showTrustRequired?me(this.viewerSignedIn,()=>this.showTrustRequired=!1):o}
        ${this.showFilters?this.renderFilterPanel():o}
        ${n.length===0?g`<p class="py-12 text-center text-sm text-white/50">
                ${r(`detailed_view.no_lobbies`)}
              </p>`:e===V?g`
                  <!-- One pane per scheduled bucket, cards stacked within it. -->
                  <div
                    class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start"
                  >
                    ${z.map(e=>this.renderPane(r(`detailed_view.pane_${e}`),i(n,e),i(t,e).length))}
                  </div>
                  ${this.renderHostedPane(i(n,`hosted`))}
                `:this.renderTypeTab(i(n,e),i(t,e).length)}
      </div>
    `}renderTypeTab(e,t){let n=Math.max(0,B-t);return e.length===0&&n===0?g`<p class="py-12 text-center text-sm text-white/50">
        ${r(`detailed_view.pane_empty`)}
      </p>`:g`
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderSlots(e,n)}
      </div>
    `}paneHeading(e,t){return r(`detailed_view.pane_heading`,{name:e,count:t})}renderPane(e,t,n){let i=Math.max(0,B-n);return g`
      <section class="flex flex-col gap-2 min-w-0">
        <h3 class="${Me}">
          ${this.paneHeading(e,t.length)}
        </h3>
        <div class="flex flex-col gap-4">
          ${t.length===0&&i===0?g`<p
                  class="py-6 text-center text-xs text-white/30 rounded-xl border border-dashed border-white/10"
                >
                  ${r(`detailed_view.pane_empty`)}
                </p>`:o}
          ${this.renderSlots(t,i)}
        </div>
      </section>
    `}renderSlots(e,t){return g`
      ${be(e,e=>e.gameID,e=>g`<div class="${H}" data-lobby-slot=${e.gameID}>
            ${this.renderCard(e)}
          </div>`)}
      ${Array.from({length:t},()=>this.renderSpawningSlot())}
    `}renderSpawningSlot(){return g`
      <div
        class="${H} flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface border border-white/10"
      >
        <span
          class="w-8 h-8 border-[3px] border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
        ></span>
        <span class="text-xs uppercase tracking-widest text-white/50">
          ${r(`detailed_view.spawning`)}
        </span>
      </div>
    `}renderHostedPane(e){return e.length===0?o:g`
      <section class="flex flex-col gap-2">
        <h3 class="${Me}">
          ${this.paneHeading(r(`detailed_view.pane_hosted`),e.length)}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderSlots(e,0)}
        </div>
      </section>
    `}renderCard(e){let n=e.gameConfig;if(!n)return o;let i=e.startsAt??e.autoStartAt;return t({lobby:e,subtitle:ge(n),timeDisplay:this.timeDisplay(e,i),timeDisplayUppercase:i===void 0,heightClass:`h-full`,blocked:m(this.desktopUpdateState,this.desktopSessionState),viewerTrusted:this.viewerTrusted,onClick:()=>this.join(e),scenario:e.scenario&&{name:u(e.scenario.id,()=>this.requestUpdate())??r(`scenario_picker.lobby_label`),thumbnailUrl:a(e.scenario.id,e.scenario.version)},customMap:e.gameConfig?.customMap&&{name:u(e.gameConfig.customMap.id,()=>this.requestUpdate())??r(`custom_maps.lobby_label`),thumbnailUrl:a(e.gameConfig.customMap.id,e.gameConfig.customMap.version)}})}timeDisplay(e,t){if(t===void 0)return e.publicGameType===`hosted`?r(`public_lobby.waiting_for_players`):r(`detailed_view.queue_position`,{position:((this.lobbies?.games[e.publicGameType]?.filter(e=>e.startsAt===void 0))?.findIndex(t=>t.gameID===e.gameID)??-1)+1});let n=_e(t,this.serverTimeOffset);return n>0?de(n):r(`public_lobby.starting_game`)}renderFilterPanel(){return g`
      <div
        class="flex flex-col gap-4 p-4 rounded-2xl bg-black/20 border border-white/10"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(r(`detailed_view.mode`),v.map(e=>({value:e,label:r(`detailed_view.mode_${e}`),active:this.filters.modes.includes(e)})),e=>this.patchFilters({modes:Z(this.filters.modes,e)}))}
          ${this.renderChipGroup(r(`detailed_view.source`),y.map(e=>({value:e,label:r(`detailed_view.source_${e}`),active:this.filters.sources.includes(e)})),e=>this.patchFilters({sources:Z(this.filters.sources,e)}))}
        </div>

        ${this.renderMapFilter()}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(r(`detailed_view.per_team`),b.map(e=>({value:e,label:r(`detailed_view.layout_${e.toLowerCase()}`),active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
          ${this.renderChipGroup(r(`detailed_view.team_count`),x.map(e=>({value:e,label:e,active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderRange(r(`detailed_view.joined_players`),`minJoined`,`maxJoined`)}
          ${this.renderRange(r(`detailed_view.capacity`),`minCapacity`,`maxCapacity`)}
          ${this.renderRange(r(`detailed_view.team_size`),`minTeamSize`,`maxTeamSize`)}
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
            ${r(`detailed_view.hide_empty`)}
          </label>
          <button @click=${()=>this.resetFilters()} class="${Y}">
            ${r(`detailed_view.reset`)}
          </button>
        </div>

        ${this.renderProfiles()}
      </div>
    `}renderChipGroup(e,t,n){return g`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex flex-wrap gap-1.5">
          ${t.map(e=>g`<button
                @click=${()=>n(e.value)}
                aria-pressed=${e.active?`true`:`false`}
                class="${W} ${e.active?G:K}"
              >
                ${e.label}
              </button>`)}
        </div>
      </div>
    `}renderMapFilter(){let e=this.filters.maps.map(e=>l.find(t=>t.type===e)).filter(e=>e!==void 0).sort((e,t)=>Q(e).localeCompare(Q(t))),t=this.mapQuery.trim().toLowerCase(),n=t===``?[]:Ne(t),i=r(`detailed_view.maps`);return g`
      <div>
        <span class="${q}">${i}</span>
        <div class="flex flex-col gap-2">
          ${e.length>0?g`<div class="flex flex-wrap gap-1.5">
                  ${e.map(e=>this.renderMapChip(e,!0))}
                </div>`:o}
          <input
            type="text"
            class="${J} w-full sm:w-64"
            placeholder=${r(`map_component.search_maps`)}
            aria-label=${i}
            .value=${this.mapQuery}
            @input=${e=>this.mapQuery=e.target.value}
          />
          ${t===``?o:n.length===0?g`<p class="text-xs text-white/40">
                    ${r(`map_component.no_results`)}
                  </p>`:g`<div class="flex flex-wrap items-center gap-1.5">
                    ${n.slice(0,U).map(e=>this.renderMapChip(e,!1))}
                    ${n.length>U?g`<span class="text-xs text-white/40">
                            ${r(`detailed_view.more_maps`,{count:n.length-U})}
                          </span>`:o}
                  </div>`}
        </div>
      </div>
    `}renderMapChip(e,t){let n=this.filters.maps.includes(e.type);return g`<button
      @click=${()=>this.patchFilters({maps:Z(this.filters.maps,e.type)})}
      aria-pressed=${n?`true`:`false`}
      class="${W} ${n?G:K}"
    >
      ${Q(e)}${t?g`<span class="ml-1.5" aria-hidden="true">×</span>`:o}
    </button>`}renderRange(e,t,n){return g`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex items-center gap-2">
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${r(`detailed_view.min`)}"
            placeholder=${r(`detailed_view.min`)}
            .value=${$(this.filters[t])}
            @change=${e=>this.setBound(t,e)}
          />
          <span class="text-xs text-white/30">–</span>
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${r(`detailed_view.max`)}"
            placeholder=${r(`detailed_view.max`)}
            .value=${$(this.filters[n])}
            @change=${e=>this.setBound(n,e)}
          />
        </div>
      </div>
    `}renderProfiles(){let e=Object.keys(this.profiles).sort((e,t)=>e.localeCompare(t));return g`
      <div class="pt-3 border-t border-white/10">
        <span class="${q}"
          >${r(`detailed_view.profiles`)}</span
        >
        <div class="flex flex-wrap items-center gap-2">
          ${_({options:[{value:``,label:r(`detailed_view.no_profile`)},...e.map(e=>({value:e,label:e}))],value:this.selectedProfile,onChange:e=>this.applyProfile(e),ariaLabel:r(`detailed_view.profiles`),className:`flex-1 min-w-[8rem]`})}
          <input
            type="text"
            maxlength="32"
            class="${J} flex-1 min-w-[8rem]"
            placeholder=${r(`detailed_view.profile_name`)}
            aria-label=${r(`detailed_view.profile_name`)}
            .value=${this.profileName}
            @input=${e=>this.profileName=e.target.value}
          />
          <button @click=${()=>this.saveProfile()} class="${Y}">
            ${r(`detailed_view.save_profile`)}
          </button>
          <button
            @click=${()=>this.deleteProfile()}
            ?disabled=${this.selectedProfile===``}
            class="${Y} ${this.selectedProfile===``?`opacity-40 cursor-not-allowed`:``}"
          >
            ${r(`detailed_view.delete_profile`)}
          </button>
        </div>
        <span class="${q} mt-3"
          >${r(`detailed_view.default_profile`)}</span
        >
        ${_({options:[{value:``,label:r(`detailed_view.no_default_profile`)},...e.map(e=>({value:e,label:e}))],value:this.defaultProfile,onChange:e=>this.setDefaultProfile(e),ariaLabel:r(`detailed_view.default_profile`),className:`w-full sm:w-1/2`})}
      </div>
    `}activeFilterCount(){let e=this.filters,t=[e.minJoined,e.maxJoined,e.minCapacity,e.maxCapacity,e.minTeamSize,e.maxTeamSize];return+(e.modes.length>0)+ +(e.sources.length>0)+ +(e.maps.length>0)+ +(e.teamConfigs.length>0)+ +!!e.hideEmpty+t.filter(e=>e!==null).length}toggleTeamConfig(e){this.patchFilters({teamConfigs:Z(this.filters.teamConfigs,e)})}patchFilters(e){this.filters={...this.filters,...e}}setBound(e,t){let n=t.target.value.trim();if(n===``){this.patchFilters({[e]:null});return}let r=Number(n);this.patchFilters({[e]:Number.isFinite(r)&&r>=0?Math.floor(r):null})}resetFilters(){this.filters={...S},this.selectedProfile=``,this.mapQuery=``}applyProfile(e){if(this.selectedProfile=e,e===``)return;let t=N(this.profiles,e)?this.profiles[e]:void 0;t&&(this.filters={...t},this.profileName=e)}saveProfile(){let e=this.profileName.trim();e!==``&&(this.profiles=ke(e,this.filters),this.selectedProfile=N(this.profiles,e)?e:this.selectedProfile)}deleteProfile(){this.selectedProfile!==``&&(this.profiles=Ae(this.selectedProfile),this.selectedProfile=``,this.defaultProfile=L(this.profiles))}setDefaultProfile(e){R(e),this.defaultProfile=L(this.profiles)}canPlay(){let e=document.querySelector(`username-input`);return e?e.canPlay():!0}blockedFromLobbyJoin(){return m(this.desktopUpdateState,this.desktopSessionState)?(n(!1),!0):!1}join(e){if(this.canPlay()&&!this.blockedFromLobbyJoin()){if(!ae(e,this.viewerTrusted)){this.showTrustRequired=!0;return}if(this.close(),e.publicGameType===`hosted`){ce(`join-lobby-modal`,()=>document.querySelector(`join-lobby-modal`)?.open({lobbyId:e.gameID}));return}this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e.gameID,source:`public`,publicLobbyInfo:e},bubbles:!0,composed:!0,cancelable:!0}))}}};h([p()],X.prototype,`lobbies`,void 0),h([p()],X.prototype,`filters`,void 0),h([p()],X.prototype,`showFilters`,void 0),h([p()],X.prototype,`mapQuery`,void 0),h([p()],X.prototype,`profiles`,void 0),h([p()],X.prototype,`selectedProfile`,void 0),h([p()],X.prototype,`defaultProfile`,void 0),h([p()],X.prototype,`profileName`,void 0),h([p()],X.prototype,`desktopUpdateState`,void 0),h([p()],X.prototype,`viewerTrusted`,void 0),h([p()],X.prototype,`viewerSignedIn`,void 0),h([p()],X.prototype,`showTrustRequired`,void 0),h([p()],X.prototype,`desktopSessionState`,void 0),X=h([te(`detailed-view-modal`)],X);function Z(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function Q(e){return r(e.translationKey)}function Ne(e){return l.map(e=>({map:e,name:Q(e)})).filter(({map:t,name:n})=>n.toLowerCase().includes(e)||t.id.toLowerCase().includes(e)).sort((t,n)=>Number(!t.name.toLowerCase().startsWith(e))-Number(!n.name.toLowerCase().startsWith(e))||t.name.localeCompare(n.name)).map(({map:e})=>e)}function $(e){return e===null?``:String(e)}export{X as DetailedGameViewModal};