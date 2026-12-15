import{Ao as e,Bc as t,Br as n,Ct as r,Go as i,Gr as a,Hr as o,Io as s,Kr as c,Lu as l,Mu as u,Oo as d,Or as ee,Qa as te,So as ne,Sr as re,To as f,Tr as p,Tu as m,Ur as ie,Vc as ae,Vr as oe,Yo as se,_u as ce,bo as h,br as le,hu as g,jc as _,ms as v,qr as ue,rs as de,vo as y,wr as fe,xr as pe,zc as me}from"./index-DNTPSstb.js";import{n as he,r as ge}from"./ModalHeader-Cv_l-S2t.js";import{t as b}from"./StyledSelect-BcV7OCwL.js";import{t as _e}from"./repeat-DRYoPOIj.js";var x=[`ffa`,`teams`,`hvn`],S=[`public`,`hosted`],C=[g,u,m],w=[`2`,`3`,`4`,`5`,`6`,`7`,`8`],ve=[...C,...w],ye=l.map(e=>e.type),T={modes:[],sources:[],maps:[],teamConfigs:[],hideEmpty:!1,minJoined:null,maxJoined:null,minCapacity:null,maxCapacity:null,minTeamSize:null,maxTeamSize:null},be={[g]:2,[u]:3,[m]:4};function xe(e){let t=e.gameConfig,n=t?.maxPlayers??null,r=t?.playerTeams,i=e.publicGameType===`hosted`?`hosted`:`public`,a=e.numClients??0;if(t?.gameMode!==ce.Team)return{mode:`ffa`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};if(r===`Humans Vs Nations`)return{mode:`hvn`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};let o=null,s=null,c=null;if(typeof r==`number`)o=String(r),s=r,c=n!==null&&r>0?Math.floor(n/r):null;else if(typeof r==`string`){let e=be[r];e!==void 0&&(o=r,c=e,s=n===null?null:Math.floor(n/e))}return{mode:`teams`,source:i,joined:a,capacity:n,teamConfig:o,teamCount:s,teamSize:c}}function E(e){return e?Object.values(e).flat().filter(e=>e!==void 0):[]}function D(e,t,n){return t===null&&n===null?!0:!(e===null||t!==null&&e<t||n!==null&&e>n)}function Se(e,t){let n=xe(e);return!(t.modes.length>0&&!t.modes.includes(n.mode)||t.sources.length>0&&!t.sources.includes(n.source)||t.maps.length>0&&!t.maps.includes(e.gameConfig?.gameMap??``)||t.teamConfigs.length>0&&(n.teamConfig===null||!t.teamConfigs.includes(n.teamConfig))||t.hideEmpty&&n.joined===0||!D(n.joined,t.minJoined,t.maxJoined)||!D(n.capacity,t.minCapacity,t.maxCapacity)||!D(n.teamSize,t.minTeamSize,t.maxTeamSize))}function Ce(e,t){return e.startsAt===void 0&&t.startsAt===void 0?0:e.startsAt===void 0?1:t.startsAt===void 0?-1:e.startsAt-t.startsAt}function we(e,t){return e.filter(e=>Se(e,t)).sort(Ce)}function O(e){let t=_.currentPlayerId();return t===null?e:`${e}:${t}`}function k(){if(_.currentPlayerId()===null)return;let e=O(A);if(localStorage.getItem(e)!==null)return;let t=localStorage.getItem(A);if(t===null)return;let n=localStorage.getItem(j),r=O(j);try{localStorage.setItem(e,t),n!==null&&localStorage.setItem(r,n)}catch(t){throw localStorage.removeItem(e),n!==null&&localStorage.removeItem(r),t}localStorage.removeItem(A),n!==null&&localStorage.removeItem(j)}var A=`detailed-view-filter-profiles`,j=`detailed-view-default-filter-profile`,Te=32;function M(e,t){return Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))].filter(e=>t.includes(e)).sort((e,n)=>t.indexOf(e)-t.indexOf(n)):[]}function N(e){if(typeof e!=`number`||!Number.isFinite(e))return null;let t=Math.floor(e);return t<0?null:t}function Ee(e){if(typeof e!=`object`||!e)return{...T};let t=e;return{modes:M(t.modes,x),sources:M(t.sources,S),maps:M(t.maps,ye),teamConfigs:M(t.teamConfigs,ve),hideEmpty:t.hideEmpty===!0,minJoined:N(t.minJoined),maxJoined:N(t.maxJoined),minCapacity:N(t.minCapacity),maxCapacity:N(t.maxCapacity),minTeamSize:N(t.minTeamSize),maxTeamSize:N(t.maxTeamSize)}}function P(){return Object.create(null)}function F(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function I(){let e;try{k();let t=localStorage.getItem(O(A));if(t===null)return P();e=JSON.parse(t)}catch(e){return console.warn(`Failed to read saved lobby filter profiles`,e),P()}if(typeof e!=`object`||!e||Array.isArray(e))return P();let t=P();for(let[n,r]of Object.entries(e))t[n]=Ee(r);return t}function L(e){try{localStorage.setItem(O(A),JSON.stringify(e))}catch(e){console.warn(`Failed to save lobby filter profiles`,e)}}function De(e,t){let n=e.trim().slice(0,Te),r=I();return n===``||!F(r,n)&&Object.keys(r).length>=20?r:(r[n]=Ee(t),L(r),r)}function Oe(e){let t=I();return F(t,e)?(delete t[e],L(t),R()===e&&B(``),t):t}function R(){try{return k(),localStorage.getItem(O(`detailed-view-default-filter-profile`))??``}catch(e){return console.warn(`Failed to read default lobby filter profile`,e),``}}function z(e){let t=R();return F(e,t)?t:``}function B(e){try{e===``?localStorage.removeItem(O(j)):localStorage.setItem(O(j),e)}catch(e){console.warn(`Failed to save default lobby filter profile`,e)}}var V=[`ffa`,`team`,`special`],H=12,U=`all`,W=`h-40`,ke=160,G=20,K=`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors`,q=`bg-malibu-blue text-white border-malibu-blue`,Ae=`bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white`,je=`block text-sm font-bold uppercase tracking-widest text-white`,J=`block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5`,Y=`px-2 py-1.5 rounded-lg bg-black/30 border border-white/10 text-white text-xs focus:outline-none focus:border-malibu-blue`,X=`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition-colors`,Z=class extends ge{constructor(){super(),this.routerName=`detailed-view`,this.lobbies=null,this.filters={...T},this.showFilters=!1,this.mapQuery=``,this.profiles={},this.selectedProfile=``,this.defaultProfile=``,this.profileName=``,this.desktopUpdateState=null,this.viewerTrusted=!1,this.viewerSignedIn=!1,this.showTrustRequired=!1,this.desktopSessionState=null,this.serverTimeOffset=0,this.countdownTimer=null,this.lobbySocket=new ee(e=>{this.lobbies=e,this.serverTimeOffset=s(e.serverTime);for(let t of E(e.games))ie.ensure(t.gameConfig?.gameMap,()=>this.requestUpdate())}),this.appliedForAccount=void 0,this.onDesktopUpdateState=e=>{this.desktopUpdateState=e.detail},this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onDesktopSessionState=e=>{this.desktopSessionState=e.detail},this.slotTops=new Map,this.id=`page-detailed-view`,this.activeTab=U}modalConfig(){return{tabs:[...V.map(e=>({key:e,label:v(`detailed_view.pane_${e}`)})),{key:U,label:v(`detailed_view.tab_all`)}]}}loadAccountProfiles(){this.profiles=I(),this.defaultProfile=z(this.profiles);let e=_.currentPlayerId();this.appliedForAccount!==e&&(this.appliedForAccount=e,this.filters={...T},this.selectedProfile=``,this.profileName=``,this.applyProfile(this.defaultProfile))}onOpen(){this.loadAccountProfiles(),this.lobbySocket.start(),this.countdownTimer??=window.setInterval(()=>this.requestUpdate(),1e3)}onClose(){this.lobbySocket.stop(),this.lobbies=null,this.countdownTimer!==null&&(clearInterval(this.countdownTimer),this.countdownTimer=null)}connectedCallback(){super.connectedCallback(),document.addEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.addEventListener(`userMeResponse`,this.onUserMe);let e=re();e!==null&&this.applyUserMe(e.response),t()&&(this.desktopUpdateState=me()),ae()&&(this.desktopSessionState=te()),document.addEventListener(`desktop-session-state`,this.onDesktopSessionState)}disconnectedCallback(){document.removeEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.removeEventListener(`userMeResponse`,this.onUserMe),document.removeEventListener(`desktop-session-state`,this.onDesktopSessionState),this.onClose(),super.disconnectedCallback()}applyUserMe(t){this.viewerSignedIn=c(t),this.viewerTrusted=ue(t),this.loadAccountProfiles(),e.isOnGamePortal()&&e.getUserProfile().then(e=>{e!==null&&(this.viewerSignedIn=!0)})}slotElements(){return Array.from(this.querySelectorAll(`[data-lobby-slot]`))}willUpdate(e){super.willUpdate(e),this.slotTops=new Map(this.slotElements().map(e=>[e.dataset.lobbySlot??``,e.getBoundingClientRect().top]))}updated(){if(!r())for(let e of this.slotElements()){let t=this.slotTops.get(e.dataset.lobbySlot??``);if(t===void 0)continue;let n=t-e.getBoundingClientRect().top;Math.abs(n)<1||(e.style.transition=`none`,e.style.transform=`translateY(${n}px)`,requestAnimationFrame(()=>{e.style.transition=`transform ${ke}ms ease-out`,e.style.transform=``}))}}createRenderRoot(){return this}renderHeaderSlot(){let e=this.activeFilterCount();return he({title:v(`detailed_view.title`),onBack:()=>this.close(),ariaLabel:v(`common.back`),rightContent:d`<o-button
        variant=${this.showFilters?`primary`:`secondary`}
        size="sm"
        title=${e>0?v(`detailed_view.filters_with_count`,{count:e}):v(`detailed_view.filters`)}
        @click=${()=>this.showFilters=!this.showFilters}
      ></o-button>`})}renderBody(e){if(this.lobbies===null)return this.renderLoadingSpinner();let t=E(this.lobbies.games),n=we(t,this.filters),r=(e,t)=>e.filter(e=>e.publicGameType===t);return d`
      <div class="custom-scrollbar p-4 lg:p-6 flex flex-col gap-4">
        ${this.showTrustRequired?a(this.viewerSignedIn,()=>this.showTrustRequired=!1):f}
        ${this.showFilters?this.renderFilterPanel():f}
        ${n.length===0?d`<p class="py-12 text-center text-sm text-white/50">
                ${v(`detailed_view.no_lobbies`)}
              </p>`:e===U?d`
                  <!-- One pane per scheduled bucket, cards stacked within it. -->
                  <div
                    class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start"
                  >
                    ${V.map(e=>this.renderPane(v(`detailed_view.pane_${e}`),r(n,e),r(t,e).length))}
                  </div>
                  ${this.renderHostedPane(r(n,`hosted`))}
                `:this.renderTypeTab(r(n,e),r(t,e).length)}
      </div>
    `}renderTypeTab(e,t){let n=Math.max(0,H-t);return e.length===0&&n===0?d`<p class="py-12 text-center text-sm text-white/50">
        ${v(`detailed_view.pane_empty`)}
      </p>`:d`
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderSlots(e,n)}
      </div>
    `}paneHeading(e,t){return v(`detailed_view.pane_heading`,{name:e,count:t})}renderPane(e,t,n){let r=Math.max(0,H-n);return d`
      <section class="flex flex-col gap-2 min-w-0">
        <h3 class="${je}">
          ${this.paneHeading(e,t.length)}
        </h3>
        <div class="flex flex-col gap-4">
          ${t.length===0&&r===0?d`<p
                  class="py-6 text-center text-xs text-white/30 rounded-xl border border-dashed border-white/10"
                >
                  ${v(`detailed_view.pane_empty`)}
                </p>`:f}
          ${this.renderSlots(t,r)}
        </div>
      </section>
    `}renderSlots(e,t){return d`
      ${_e(e,e=>e.gameID,e=>d`<div class="${W}" data-lobby-slot=${e.gameID}>
            ${this.renderCard(e)}
          </div>`)}
      ${Array.from({length:t},()=>this.renderSpawningSlot())}
    `}renderSpawningSlot(){return d`
      <div
        class="${W} flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface border border-white/10"
      >
        <span
          class="w-8 h-8 border-[3px] border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
        ></span>
        <span class="text-xs uppercase tracking-widest text-white/50">
          ${v(`detailed_view.spawning`)}
        </span>
      </div>
    `}renderHostedPane(e){return e.length===0?f:d`
      <section class="flex flex-col gap-2">
        <h3 class="${je}">
          ${this.paneHeading(v(`detailed_view.pane_hosted`),e.length)}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderSlots(e,0)}
        </div>
      </section>
    `}renderCard(e){let t=e.gameConfig;if(!t)return f;let n=e.startsAt??e.autoStartAt;return o({lobby:e,subtitle:i(t),timeDisplay:this.timeDisplay(e,n),timeDisplayUppercase:n===void 0,heightClass:`h-full`,blocked:pe(this.desktopUpdateState,this.desktopSessionState),viewerTrusted:this.viewerTrusted,onClick:()=>this.join(e),scenario:e.scenario&&{name:fe(e.scenario.id,()=>this.requestUpdate())??v(`scenario_picker.lobby_label`),thumbnailUrl:p(e.scenario.id,e.scenario.version)},customMap:e.gameConfig?.customMap&&{name:fe(e.gameConfig.customMap.id,()=>this.requestUpdate())??v(`custom_maps.lobby_label`),thumbnailUrl:p(e.gameConfig.customMap.id,e.gameConfig.customMap.version)}})}timeDisplay(e,t){if(t===void 0)return e.publicGameType===`hosted`?v(`public_lobby.waiting_for_players`):v(`detailed_view.queue_position`,{position:((this.lobbies?.games[e.publicGameType]?.filter(e=>e.startsAt===void 0))?.findIndex(t=>t.gameID===e.gameID)??-1)+1});let n=se(t,this.serverTimeOffset);return n>0?de(n):v(`public_lobby.starting_game`)}renderFilterPanel(){return d`
      <div
        class="flex flex-col gap-4 p-4 rounded-2xl bg-black/20 border border-white/10"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(v(`detailed_view.mode`),x.map(e=>({value:e,label:v(`detailed_view.mode_${e}`),active:this.filters.modes.includes(e)})),e=>this.patchFilters({modes:Q(this.filters.modes,e)}))}
          ${this.renderChipGroup(v(`detailed_view.source`),S.map(e=>({value:e,label:v(`detailed_view.source_${e}`),active:this.filters.sources.includes(e)})),e=>this.patchFilters({sources:Q(this.filters.sources,e)}))}
        </div>

        ${this.renderMapFilter()}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(v(`detailed_view.per_team`),C.map(e=>({value:e,label:v(`detailed_view.layout_${e.toLowerCase()}`),active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
          ${this.renderChipGroup(v(`detailed_view.team_count`),w.map(e=>({value:e,label:e,active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderRange(v(`detailed_view.joined_players`),`minJoined`,`maxJoined`)}
          ${this.renderRange(v(`detailed_view.capacity`),`minCapacity`,`maxCapacity`)}
          ${this.renderRange(v(`detailed_view.team_size`),`minTeamSize`,`maxTeamSize`)}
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
            ${v(`detailed_view.hide_empty`)}
          </label>
          <button @click=${()=>this.resetFilters()} class="${X}">
            ${v(`detailed_view.reset`)}
          </button>
        </div>

        ${this.renderProfiles()}
      </div>
    `}renderChipGroup(e,t,n){return d`
      <div>
        <span class="${J}">${e}</span>
        <div class="flex flex-wrap gap-1.5">
          ${t.map(e=>d`<button
                @click=${()=>n(e.value)}
                aria-pressed=${e.active?`true`:`false`}
                class="${K} ${e.active?q:Ae}"
              >
                ${e.label}
              </button>`)}
        </div>
      </div>
    `}renderMapFilter(){let e=this.filters.maps.map(e=>l.find(t=>t.type===e)).filter(e=>e!==void 0).sort((e,t)=>$(e).localeCompare($(t))),t=this.mapQuery.trim().toLowerCase(),n=t===``?[]:Me(t),r=v(`detailed_view.maps`);return d`
      <div>
        <span class="${J}">${r}</span>
        <div class="flex flex-col gap-2">
          ${e.length>0?d`<div class="flex flex-wrap gap-1.5">
                  ${e.map(e=>this.renderMapChip(e,!0))}
                </div>`:f}
          <input
            type="text"
            class="${Y} w-full sm:w-64"
            placeholder=${v(`map_component.search_maps`)}
            aria-label=${r}
            .value=${this.mapQuery}
            @input=${e=>this.mapQuery=e.target.value}
          />
          ${t===``?f:n.length===0?d`<p class="text-xs text-white/40">
                    ${v(`map_component.no_results`)}
                  </p>`:d`<div class="flex flex-wrap items-center gap-1.5">
                    ${n.slice(0,G).map(e=>this.renderMapChip(e,!1))}
                    ${n.length>G?d`<span class="text-xs text-white/40">
                            ${v(`detailed_view.more_maps`,{count:n.length-G})}
                          </span>`:f}
                  </div>`}
        </div>
      </div>
    `}renderMapChip(e,t){let n=this.filters.maps.includes(e.type);return d`<button
      @click=${()=>this.patchFilters({maps:Q(this.filters.maps,e.type)})}
      aria-pressed=${n?`true`:`false`}
      class="${K} ${n?q:Ae}"
    >
      ${$(e)}${t?d`<span class="ml-1.5" aria-hidden="true">×</span>`:f}
    </button>`}renderRange(e,t,n){return d`
      <div>
        <span class="${J}">${e}</span>
        <div class="flex items-center gap-2">
          <input
            type="number"
            min="0"
            class="${Y} w-full min-w-0 text-center"
            aria-label="${e} ${v(`detailed_view.min`)}"
            placeholder=${v(`detailed_view.min`)}
            .value=${Ne(this.filters[t])}
            @change=${e=>this.setBound(t,e)}
          />
          <span class="text-xs text-white/30">–</span>
          <input
            type="number"
            min="0"
            class="${Y} w-full min-w-0 text-center"
            aria-label="${e} ${v(`detailed_view.max`)}"
            placeholder=${v(`detailed_view.max`)}
            .value=${Ne(this.filters[n])}
            @change=${e=>this.setBound(n,e)}
          />
        </div>
      </div>
    `}renderProfiles(){let e=Object.keys(this.profiles).sort((e,t)=>e.localeCompare(t));return d`
      <div class="pt-3 border-t border-white/10">
        <span class="${J}"
          >${v(`detailed_view.profiles`)}</span
        >
        <div class="flex flex-wrap items-center gap-2">
          ${b({options:[{value:``,label:v(`detailed_view.no_profile`)},...e.map(e=>({value:e,label:e}))],value:this.selectedProfile,onChange:e=>this.applyProfile(e),ariaLabel:v(`detailed_view.profiles`),className:`flex-1 min-w-[8rem]`})}
          <input
            type="text"
            maxlength="32"
            class="${Y} flex-1 min-w-[8rem]"
            placeholder=${v(`detailed_view.profile_name`)}
            aria-label=${v(`detailed_view.profile_name`)}
            .value=${this.profileName}
            @input=${e=>this.profileName=e.target.value}
          />
          <button @click=${()=>this.saveProfile()} class="${X}">
            ${v(`detailed_view.save_profile`)}
          </button>
          <button
            @click=${()=>this.deleteProfile()}
            ?disabled=${this.selectedProfile===``}
            class="${X} ${this.selectedProfile===``?`opacity-40 cursor-not-allowed`:``}"
          >
            ${v(`detailed_view.delete_profile`)}
          </button>
        </div>
        <span class="${J} mt-3"
          >${v(`detailed_view.default_profile`)}</span
        >
        ${b({options:[{value:``,label:v(`detailed_view.no_default_profile`)},...e.map(e=>({value:e,label:e}))],value:this.defaultProfile,onChange:e=>this.setDefaultProfile(e),ariaLabel:v(`detailed_view.default_profile`),className:`w-full sm:w-1/2`})}
      </div>
    `}activeFilterCount(){let e=this.filters,t=[e.minJoined,e.maxJoined,e.minCapacity,e.maxCapacity,e.minTeamSize,e.maxTeamSize];return+(e.modes.length>0)+ +(e.sources.length>0)+ +(e.maps.length>0)+ +(e.teamConfigs.length>0)+ +!!e.hideEmpty+t.filter(e=>e!==null).length}toggleTeamConfig(e){this.patchFilters({teamConfigs:Q(this.filters.teamConfigs,e)})}patchFilters(e){this.filters={...this.filters,...e}}setBound(e,t){let n=t.target.value.trim();if(n===``){this.patchFilters({[e]:null});return}let r=Number(n);this.patchFilters({[e]:Number.isFinite(r)&&r>=0?Math.floor(r):null})}resetFilters(){this.filters={...T},this.selectedProfile=``,this.mapQuery=``}applyProfile(e){if(this.selectedProfile=e,e===``)return;let t=F(this.profiles,e)?this.profiles[e]:void 0;t&&(this.filters={...t},this.profileName=e)}saveProfile(){let e=this.profileName.trim();e!==``&&(this.profiles=De(e,this.filters),this.selectedProfile=F(this.profiles,e)?e:this.selectedProfile)}deleteProfile(){this.selectedProfile!==``&&(this.profiles=Oe(this.selectedProfile),this.selectedProfile=``,this.defaultProfile=z(this.profiles))}setDefaultProfile(e){B(e),this.defaultProfile=z(this.profiles)}canPlay(){let e=document.querySelector(`username-input`);return e?e.canPlay():!0}blockedFromLobbyJoin(){return pe(this.desktopUpdateState,this.desktopSessionState)?(le(!1),!0):!1}join(e){if(this.canPlay()&&!this.blockedFromLobbyJoin()){if(!oe(e,this.viewerTrusted)){this.showTrustRequired=!0;return}if(this.close(),e.publicGameType===`hosted`){n(`join-lobby-modal`,()=>document.querySelector(`join-lobby-modal`)?.open({lobbyId:e.gameID}));return}this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e.gameID,source:`public`,publicLobbyInfo:e},bubbles:!0,composed:!0,cancelable:!0}))}}};y([h()],Z.prototype,`lobbies`,void 0),y([h()],Z.prototype,`filters`,void 0),y([h()],Z.prototype,`showFilters`,void 0),y([h()],Z.prototype,`mapQuery`,void 0),y([h()],Z.prototype,`profiles`,void 0),y([h()],Z.prototype,`selectedProfile`,void 0),y([h()],Z.prototype,`defaultProfile`,void 0),y([h()],Z.prototype,`profileName`,void 0),y([h()],Z.prototype,`desktopUpdateState`,void 0),y([h()],Z.prototype,`viewerTrusted`,void 0),y([h()],Z.prototype,`viewerSignedIn`,void 0),y([h()],Z.prototype,`showTrustRequired`,void 0),y([h()],Z.prototype,`desktopSessionState`,void 0),Z=y([ne(`detailed-view-modal`)],Z);function Q(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function $(e){return v(e.translationKey)}function Me(e){return l.map(e=>({map:e,name:$(e)})).filter(({map:t,name:n})=>n.toLowerCase().includes(e)||t.id.toLowerCase().includes(e)).sort((t,n)=>Number(!t.name.toLowerCase().startsWith(e))-Number(!n.name.toLowerCase().startsWith(e))||t.name.localeCompare(n.name)).map(({map:e})=>e)}function Ne(e){return e===null?``:String(e)}export{Z as DetailedGameViewModal};