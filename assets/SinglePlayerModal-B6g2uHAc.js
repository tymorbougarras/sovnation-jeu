const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WorkerClient-0sMoqbPQ.js","./index-DNTPSstb.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-Dnu43SFF.css","./ScenarioStart-CCwyMDPZ.js","./ScenariosApi-h3GER45e.js","./BrowserGzip-sCVmZgDR.js"])))=>i.map(i=>d[i]);
import{Ao as e,Br as t,Ca as n,Co as r,Da as i,Di as a,Dr as o,Kc as s,Lu as c,Ni as l,Nu as u,Oa as d,Oo as f,Ro as ee,So as p,Sr as te,To as ne,Wi as m,_i as h,_o as re,_u as g,bo as _,cs as v,ga as ie,go as y,gu as b,jc as x,jo as S,li as C,ms as w,mu as T,nl as ae,pu as E,qc as oe,qo as se,rs as ce,vo as D,vu as O,xo as k,yr as A,zu as j}from"./index-DNTPSstb.js";import{n as le,r as ue}from"./ModalHeader-Cv_l-S2t.js";import{a as M,i as de,n as fe,r as pe,t as me}from"./SavedGamesApi-BZsU9Uv6.js";import{n as he,t as N}from"./SovFeatures-qye_5oYd.js";import{m as ge,y as P}from"./ScenariosApi-h3GER45e.js";import{a as _e,i as F,t as ve}from"./ScenarioPicker-DaNxr7jR.js";import{a as ye,i as be}from"./ScenarioPickerPanel-B7tLtu3Y.js";import{a as xe,c as I,i as Se,l as L,n as Ce,o as R,r as we,s as z,t as Te,u as B}from"./GameConfigHelpers-B09UELhE.js";function V(e){if(!e)return;if(e.startsWith(`country:`)){let t=e.slice(8);return t&&t!==`xx`?t:void 0}let t=/\/flags\/([a-zA-Z0-9_-]+)\.svg$/.exec(e);return t&&t[1]!==`xx`?t[1]:void 0}var H=/^[A-Za-z0-9_-]{1,64}$/;function U(e){let t=e.trim();if(H.test(t))return t;try{let e=new URL(t),n=new URLSearchParams(e.hash.slice(1)).get(`save`);return n!==null&&H.test(n)?n:null}catch{return null}}function Ee(e){return`${ae.shareOrigin()}/#modal=single-player&save=${encodeURIComponent(e)}`}var W=class extends r{constructor(...e){super(...e),this.signedIn=!1,this.sharedId=null,this.busy=!1,this.expanded=!1,this.saves=`loading`,this.shared=null,this.renamingId=null,this.renameValue=``,this.pendingId=null,this.rowError=null,this.codeValue=``,this.codeInvalid=!1}createRenderRoot(){return this}willUpdate(e){e.has(`signedIn`)&&e.get(`signedIn`)!==void 0&&this.refresh(),e.has(`sharedId`)&&(this.sharedId!==null&&this.expand(),this.loadShared())}expand(){this.expanded||(this.expanded=!0,this.refresh())}toggle(){this.expanded?this.expanded=!1:this.expand()}async refresh(){if(!this.signedIn||!this.expanded)return;this.saves=`loading`;let e=await de();this.saves=e===!1?`error`:e}async loadShared(){let e=this.sharedId;if(e===null){this.shared=null;return}this.shared=`loading`;let t=await pe(e);this.sharedId===e&&(this.shared=t)}load(e,t){this.dispatchEvent(new CustomEvent(`load-saved-game`,{detail:{id:e,shared:t},bubbles:!0,composed:!0}))}openCode(e){e?.preventDefault();let t=U(this.codeValue);if(this.codeInvalid=t===null,t!==null){if(this.codeValue=``,t===this.sharedId){this.loadShared();return}this.dispatchEvent(new CustomEvent(`open-shared-save`,{detail:t,bubbles:!0,composed:!0}))}}async pasteCode(){try{this.codeValue=(await navigator.clipboard.readText()).trim(),this.codeInvalid=!1}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}replace(e){Array.isArray(this.saves)&&(this.saves=this.saves.map(t=>t.id===e.id?e:t))}errorText(e,t){return w(e===`rejected`?t?`saved_games.error.name_not_shareable`:`saved_games.error.name_invalid`:e===`not_found`?`saved_games.error.not_found`:`saved_games.error.request_failed`)}async run(e,t,n){this.pendingId=e.id,this.rowError=null;try{let r=await t();return typeof r==`string`?(this.rowError={id:e.id,message:this.errorText(r,n)},!1):(this.replace(r),!0)}finally{this.pendingId=null}}async toggleShared(e){let t=!e.public;await this.run(e,()=>M(e.id,{public:t}),t)&&t&&await this.copyLink(e.id)}async copyLink(e){try{await ee(Ee(e)),v(w(`saved_games.link_copied`),`green`)}catch{v(w(`saved_games.error.copy_failed`),`red`)}}startRename(e){this.renamingId=e.id,this.renameValue=e.name,this.rowError=null}async submitRename(e){let t=this.renameValue.trim();if(t===``||t===e.name){this.renamingId=null;return}await this.run(e,()=>M(e.id,{name:t}),e.public)&&(this.renamingId=null)}async deleteSave(e){if(await re(w(`saved_games.delete_confirm`,{name:e.name}))){this.pendingId=e.id,this.rowError=null;try{let t=await me(e.id);if(t===!0||t===`not_found`){Array.isArray(this.saves)&&(this.saves=this.saves.filter(t=>t.id!==e.id));return}this.rowError={id:e.id,message:this.errorText(t,!1)}}finally{this.pendingId=null}}}details(e){return[se(e.map)??e.map,ce(e.tick/10),new Date(e.createdAt).toLocaleDateString()].join(` · `)}button(e,t,n={}){return f`<button
      type="button"
      class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${n.primary?`bg-blue-600 hover:bg-blue-500 text-white`:`bg-white/5 hover:bg-white/10 text-white/80 border border-white/10`}"
      data-action=${n.attr??``}
      ?disabled=${n.disabled??!1}
      @click=${t}
    >
      ${e}
    </button>`}renderCodeForm(){return f`<form class="flex flex-col gap-1" @submit=${this.openCode}>
      <div class="flex gap-2">
        <input
          type="text"
          class="flex-1 min-w-0 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
          placeholder=${w(`saved_games.code_placeholder`)}
          aria-label=${w(`saved_games.code_placeholder`)}
          data-save-code
          aria-invalid=${this.codeInvalid?`true`:`false`}
          aria-errormessage=${this.codeInvalid?`saved-game-code-error`:ne}
          .value=${this.codeValue}
          @input=${e=>{this.codeValue=e.target.value,this.codeInvalid=!1}}
        />
        ${this.button(w(`common.paste`),()=>void this.pasteCode(),{attr:`paste-code`})}
        ${this.button(w(`saved_games.open`),()=>this.openCode(),{primary:!0,disabled:this.codeValue.trim()===``,attr:`open-code`})}
      </div>
      ${this.codeInvalid?f`<div
              id="saved-game-code-error"
              class="text-xs text-red-400"
              data-code-error
            >
              ${w(`saved_games.error.code_invalid`)}
            </div>`:null}
    </form>`}renderShared(){let e=this.shared;if(e===null)return null;let t;return t=e===`loading`?f`<div class="text-sm text-white/50">
        ${w(`saved_games.loading`)}
      </div>`:typeof e==`string`?f`<div class="text-sm text-red-400" data-shared-error>
        ${w(e===`not_found`?`saved_games.error.shared_not_found`:`saved_games.error.request_failed`)}
      </div>`:f`<div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${e.name}</div>
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(w(`saved_games.play`),()=>this.load(e.id,!0),{primary:!0,disabled:this.busy,attr:`play-shared`})}
      </div>`,f`<div
      class="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4"
      data-shared-save
    >
      <div
        class="mb-2 text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
      >
        ${w(`saved_games.shared_title`)}
      </div>
      ${t}
    </div>`}renderRow(e){let t=this.pendingId===e.id,n=this.renamingId===e.id,r=this.rowError?.id===e.id?this.rowError.message:null;return f`<li
      class="flex flex-col gap-2 rounded-lg bg-white/5 border border-white/10 p-3"
      data-save-id=${e.id}
    >
      <div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          ${n?f`<input
                  class="w-full rounded-md bg-black/30 border border-white/20 px-2 py-1 text-sm text-white"
                  maxlength="64"
                  aria-label=${w(`saved_games.rename`)}
                  .value=${this.renameValue}
                  @input=${e=>this.renameValue=e.target.value}
                  @keydown=${t=>{t.key===`Enter`&&this.submitRename(e),t.key===`Escape`&&(t.stopPropagation(),this.renamingId=null)}}
                />`:f`<div class="flex items-center gap-2">
                  <span class="font-semibold text-white truncate"
                    >${e.name}</span
                  >
                  ${e.public?f`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-300"
                          >${w(`saved_games.shared_badge`)}</span
                        >`:null}
                </div>`}
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(w(`saved_games.play`),()=>this.load(e.id,!1),{primary:!0,disabled:this.busy||t,attr:`play`})}
      </div>
      <div class="flex flex-wrap gap-2">
        ${n?f`${this.button(w(`saved_games.rename_save`),()=>void this.submitRename(e),{disabled:t,attr:`rename-save`})}
              ${this.button(w(`common.cancel`),()=>this.renamingId=null,{disabled:t})}`:this.button(w(`saved_games.rename`),()=>this.startRename(e),{disabled:t,attr:`rename`})}
        ${this.button(w(e.public?`saved_games.unshare`:`saved_games.share`),()=>void this.toggleShared(e),{disabled:t,attr:`toggle-share`})}
        ${e.public?this.button(w(`saved_games.copy_link`),()=>void this.copyLink(e.id),{attr:`copy-link`}):null}
        ${this.button(w(`saved_games.delete`),()=>void this.deleteSave(e),{disabled:t,attr:`delete`})}
      </div>
      ${r===null?null:f`<div class="text-xs text-red-400" data-row-error>
              ${r}
            </div>`}
    </li>`}renderOwn(){if(!this.signedIn)return null;let e=this.saves,t;return t=e===`loading`?f`<div class="text-sm text-white/50">
        ${w(`saved_games.loading`)}
      </div>`:e===`error`?f`<div class="text-sm text-red-400">
        ${w(`saved_games.error.list_failed`)}
      </div>`:e.length===0?f`<div class="text-sm text-white/50" data-saves-empty>
        ${w(`saved_games.empty`)}
      </div>`:f`<ul class="flex flex-col gap-2">
        ${e.map(e=>this.renderRow(e))}
      </ul>`,f`<div data-own-saves>${t}</div>`}render(){let e=this.expanded;return f`<div class="w-full">
      <button
        type="button"
        aria-expanded=${e}
        data-saved-games-toggle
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
        ${w(`saved_games.title`)}
      </button>
      ${e?f`<div class="mt-4 flex flex-col gap-4">
              ${this.renderCodeForm()}${this.renderShared()}${this.renderOwn()}
            </div>`:null}
    </div>`}};D([k({type:Boolean})],W.prototype,`signedIn`,void 0),D([k({attribute:!1})],W.prototype,`sharedId`,void 0),D([k({type:Boolean})],W.prototype,`busy`,void 0),D([_()],W.prototype,`expanded`,void 0),D([_()],W.prototype,`saves`,void 0),D([_()],W.prototype,`shared`,void 0),D([_()],W.prototype,`renamingId`,void 0),D([_()],W.prototype,`renameValue`,void 0),D([_()],W.prototype,`pendingId`,void 0),D([_()],W.prototype,`rowError`,void 0),D([_()],W.prototype,`codeValue`,void 0),D([_()],W.prototype,`codeInvalid`,void 0),W=D([p(`saved-games-panel`)],W);var G=15e3,K=6e4;function q(e,t,n){let r,i=new Promise(e=>{r=setTimeout(()=>e(n()),t)});return Promise.race([e,i]).finally(()=>clearTimeout(r))}var J=class extends Error{constructor(e){super(e),this.messageKey=e}},De=[u.City,u.DefensePost,u.Factory,u.SAMLauncher,u.HydrogenBomb,u.MIRV],Y=600,Oe=125e3,X={selectedMap:N,selectedDifficulty:T.Medium,bots:0,infiniteGold:!1,infiniteTroops:!1,compactMap:!1,maxTimer:!1,maxTimerValue:void 0,instantBuild:!1,randomSpawn:!1,crowdControl:!1,useRandomMap:!1,gameMode:g.FFA,teamCount:2,goldMultiplier:!1,goldMultiplierValue:void 0,startingGold:!1,startingGoldValue:void 0,disabledUnits:[],customAlliances:!1,customAllianceMinutes:void 0,waterNukes:!1,worldEvents:!0,doomsdayClock:!1,doomsdayClockSpeed:`normal`,overtime:!0,overtimeStartMinutes:40},Z=null,Q=null;async function ke(){return Z||(Q??=(async()=>{let e=new Set,t=!1;return await Promise.all(c.map(async n=>{try{(await C.getMapData(n.type).manifest()).nations.length>0&&e.add(n.type)}catch{t=!0}})),t?(Q=null,null):(Z=e,e)})(),Q)}var $=class extends ue{constructor(...e){super(...e),this.routerName=`single-player`,this.selectedMap=X.selectedMap,this.selectedDifficulty=X.selectedDifficulty,this.nations=0,this.defaultNationCount=0,this.bots=X.bots,this.infiniteGold=X.infiniteGold,this.infiniteTroops=X.infiniteTroops,this.compactMap=X.compactMap,this.maxTimer=X.maxTimer,this.maxTimerValue=X.maxTimerValue,this.instantBuild=X.instantBuild,this.randomSpawn=X.randomSpawn,this.crowdControl=X.crowdControl,this.crowdControlConnected=h().isConnected(),this.stopWatchingCrowdControl=null,this.useRandomMap=X.useRandomMap,this.gameMode=X.gameMode,this.teamCount=X.teamCount,this.showAchievements=!1,this.mapWins=new Map,this.eligibleMaps=null,this.userMeResponse=!1,this.goldMultiplier=X.goldMultiplier,this.goldMultiplierValue=X.goldMultiplierValue,this.startingGold=X.startingGold,this.startingGoldValue=X.startingGoldValue,this.disabledUnits=[...X.disabledUnits],this.customAlliances=X.customAlliances,this.customAllianceMinutes=X.customAllianceMinutes,this.waterNukes=X.waterNukes,this.worldEvents=X.worldEvents,this.doomsdayClock=X.doomsdayClock,this.doomsdayClockSpeed=X.doomsdayClockSpeed,this.overtime=X.overtime,this.overtimeStartMinutes=X.overtimeStartMinutes,this.starting=!1,this.sharedSaveId=null,this.scenarioSelection=null,this.customMap=null,this.customMapPick=0,this.startAttempt=0,this.overlayAttempt=0,this.mapLoader=C,this.userSettings=new x,this.lobbyPresets=[],this.selectedPresetName=``,this.toggleAchievements=()=>{this.showAchievements=!this.showAchievements,this.showAchievements&&this.ensureEligibleMaps()},this.handleUserMeResponse=e=>{this.userMeResponse=e.detail,F(e.detail)||(this.scenarioSelection=null,this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount())),this.applyAchievements(e.detail)},this.handlePresetSelect=e=>{this.selectedPresetName=e.detail},this.handlePresetLoad=async e=>{let t=e.detail,n=this.lobbyPresets.find(e=>e.name.toLowerCase()===t.toLowerCase());n&&(await this.importPresetConfig(n.config),this.selectedPresetName=n.name,v(w(`lobby_config.preset.loaded`),`green`))},this.handlePresetSave=e=>{if(this.customMap!==null){v(w(`lobby_config.preset.no_custom_map`),`red`);return}let t=e.detail,n=oe(t,this.exportPresetConfig(),this.userSettings);if(!n){v(w(`lobby_config.preset.save_failed`),`red`);return}this.lobbyPresets=n;let r=n.find(e=>e.name.toLowerCase()===t.trim().toLowerCase());this.selectedPresetName=r?r.name:t.trim(),v(w(`lobby_config.preset.saved`),`green`)},this.handlePresetDelete=e=>{let t=e.detail,n=s(t,this.userSettings);if(!n){v(w(`lobby_config.preset.delete_failed`),`red`);return}this.lobbyPresets=n,this.selectedPresetName.toLowerCase()===t.toLowerCase()&&(this.selectedPresetName=``),v(w(`lobby_config.preset.deleted`),`green`)},this.handleConfigRandomMapSelected=()=>{this.handleSelectRandomMap()},this.closeCount=0,this.openBrowser=e=>{let n=e.detail,r=this.closeCount;t(`scenario-browser-modal`,()=>{r===this.closeCount&&this.querySelector(`scenario-browser-picker`)?.open({tab:n})})},this.handleBrowserPick=e=>{e.detail.kind===`map`&&this.querySelector(`game-config-settings`)?.showCustomMap(),this.applyBrowserPick(e.detail)},this.handleCustomMapPick=e=>this.pickCustomMap(e.detail),this.handleConfigMapSelected=e=>{let t=e;this.handleMapSelection(t.detail.map)},this.handleConfigDifficultySelected=e=>{let t=e;this.handleDifficultySelection(t.detail.difficulty)},this.handleConfigDoomsdayClockSpeedSelected=e=>{let t=e;this.doomsdayClockSpeed=t.detail.speed},this.handleConfigGameModeSelected=e=>{let t=e;this.handleGameModeSelection(t.detail.mode)},this.handleConfigTeamCountSelected=e=>{let t=e;this.handleTeamCountSelection(t.detail.count)},this.handleConfigOptionToggleChanged=e=>{let{labelKey:t,checked:n}=e.detail;switch(t){case`game_settings.instant_build`:this.instantBuild=n;break;case`game_settings.random_spawn`:this.randomSpawn=n;break;case`game_settings.crowd_control`:this.crowdControl=n;break;case`game_settings.infinite_gold`:this.infiniteGold=n;break;case`game_settings.infinite_troops`:this.infiniteTroops=n;break;case`game_settings.compact_map`:this.handleCompactMapChange(n);break;case`game_settings.water_nukes`:this.waterNukes=n;break;case`game_settings.world_events`:this.worldEvents=n;break;case`game_settings.doomsday_clock`:this.doomsdayClock=n;break;default:break}},this.handleConfigUnitToggleChanged=e=>{let{unit:t,checked:n}=e.detail;this.disabledUnits=Se(this.disabledUnits,t,n)},this.handleBotsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>1e3||(this.bots=t)},this.handleNationsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>400||(this.nations=t)},this.handleMaxTimerToggle=(e,t)=>{this.maxTimer=e,this.maxTimerValue=B(t)},this.handleGoldMultiplierToggle=(e,t)=>{this.goldMultiplier=e,this.goldMultiplierValue=B(t)},this.handleStartingGoldToggle=(e,t)=>{this.startingGold=e,this.startingGoldValue=B(t)},this.handleCustomAlliancesToggle=(e,t)=>{this.customAlliances=e,this.customAllianceMinutes=B(t)},this.handleOvertimeToggle=(e,t)=>{this.overtime=e,this.overtimeStartMinutes=B(t)},this.handleOvertimeMinutesKeyDown=e=>{I(e,[`-`,`+`,`e`])},this.handleOvertimeMinutesInput=e=>{let t=e.target,n=z(t,{min:1,max:120,stripPattern:/[e+-]/gi});n!==void 0&&(this.overtimeStartMinutes=n)},this.handleCustomAllianceMinutesKeyDown=e=>{I(e,[`-`,`+`,`e`])},this.handleCustomAllianceMinutesInput=e=>{let t=e.target,n=z(t,{min:0,max:15});n!==void 0&&(this.customAllianceMinutes=n)},this.handleMaxTimerValueKeyDown=e=>{I(e,[`-`,`+`,`e`])},this.handleMaxTimerValueChanges=e=>{let t=e.target,n=z(t,{min:1,max:120,stripPattern:/[e+-]/gi});this.maxTimerValue=n},this.handleGoldMultiplierValueKeyDown=e=>{I(e,[`+`,`-`,`e`,`E`])},this.handleGoldMultiplierValueChanges=e=>{let t=e.target,n=R(t,{min:.1,max:1e3});n===void 0?(this.goldMultiplierValue=void 0,t.value=``):this.goldMultiplierValue=n},this.handleStartingGoldValueKeyDown=e=>{I(e,[`-`,`+`,`e`,`E`])},this.handleStartingGoldValueChanges=e=>{let t=e.target,n=R(t,{min:.1,max:1e3});n===void 0?(this.startingGoldValue=void 0,t.value=``):this.startingGoldValue=n},this.handleLoadSavedGame=e=>{let{id:t,shared:n}=e.detail;this.startSavedGame(t,n)},this.handleScenarioSelection=e=>{e.currentTarget.isConnected&&(this.scenarioSelection=e.detail,this.scenarioSelection!==null&&this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount()))},this.handleStart=()=>{let e=this.scenarioSelection;e!==`pending`&&(e===null?this.startGame():this.startScenario(e.bundle,e.nationID))}}connectedCallback(){super.connectedCallback(),this.stopWatchingCrowdControl=h().onChange(()=>{this.crowdControlConnected=h().isConnected()}),this.lobbyPresets=this.userSettings.getLobbyPresets(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse);let e=te();e!==null&&(this.userMeResponse=e.response,this.applyAchievements(e.response)),this.loadNationCount()}disconnectedCallback(){this.stopWatchingCrowdControl?.(),this.stopWatchingCrowdControl=null,document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}async ensureEligibleMaps(){if(this.eligibleMaps)return;let e=await ke();e&&(this.eligibleMaps=e)}medalCounts(){let e={[T.Easy]:0,[T.Medium]:0,[T.Hard]:0,[T.Impossible]:0};if(!this.eligibleMaps)return e;for(let[t,n]of this.mapWins)if(this.eligibleMaps.has(t))for(let t of n)e[t]++;return e}renderNotLoggedInBanner(){return f``}applyAchievements(e){if(!e){this.mapWins=new Map;return}let t=e.player.achievements.singleplayerMap,n=new Map;for(let e of t){let{mapName:t,difficulty:r}=e??{},i=typeof t==`string`&&Object.values(j).includes(t),a=typeof r==`string`&&Object.values(T).includes(r);if(!i||!a)continue;let o=t,s=n.get(o)??new Set;s.add(r),n.set(o,s)}this.mapWins=n}renderHeaderSlot(){let e=n(this.userMeResponse);return le({title:w(`main.solo`)||`Solo`,onBack:()=>this.close(),ariaLabel:w(`common.back`),rightContent:f`<div class="flex flex-wrap items-center gap-2">
          <lobby-preset-controls
            .presets=${this.lobbyPresets}
            .selectedName=${this.selectedPresetName}
            @preset-select=${this.handlePresetSelect}
            @preset-load=${this.handlePresetLoad}
            @preset-save=${this.handlePresetSave}
            @preset-delete=${this.handlePresetDelete}
          ></lobby-preset-controls>
          ${e?f`<button
                  @click=${this.toggleAchievements}
                  class="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all shrink-0 ${this.showAchievements?`bg-yellow-500/10 border-yellow-500/30 text-yellow-400`:`text-white/60`}"
                >
                  <img
                    src=${ie(`images/MedalIconWhite.svg`)}
                    class="w-4 h-4 opacity-80 shrink-0"
                    style="${this.showAchievements?``:`filter: grayscale(1);`}"
                  />
                  <span
                    class="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                    >${w(`single_modal.toggle_achievements`)}</span
                  >
                </button>`:this.renderNotLoggedInBanner()}
        </div>
        ${e&&this.showAchievements?this.renderMedalOverview():null}`})}renderMedalOverview(){let e=this.medalCounts(),t=this.eligibleMaps?.size??null;return f`<div class="basis-full w-full">
      <div
        class="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 rounded-xl border border-yellow-500/20 bg-yellow-500/5"
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-yellow-400/80 shrink-0"
        >
          ${w(`single_modal.medals_earned`)}
        </span>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          ${be.map(t=>this.renderMedalStat(t,e[t]))}
        </div>
        <span
          class="ml-auto text-[11px] font-semibold uppercase tracking-wider text-white/40 shrink-0"
        >
          ${w(`single_modal.medals_of_maps`,{total:t??`…`})}
        </span>
      </div>
    </div>`}renderMedalStat(e,t){return f`<div
      class="flex items-center gap-1.5"
      title=${w(`difficulty.${e.toLowerCase()}`)}
    >
      ${ye(e,`w-4 h-4`)}
      <span class="text-xs font-medium text-white/50 hidden sm:inline"
        >${w(`difficulty.${e.toLowerCase()}`)}</span
      >
      <span class="text-sm font-bold text-white tabular-nums">${t}</span>
    </div>`}render(){return f`${super.render()}
      <scenario-browser-picker
        @browser-pick=${this.handleBrowserPick}
      ></scenario-browser-picker>`}renderBody(){let e=[f`<toggle-input-card
        .labelKey=${`game_settings.max_timer`}
        .checked=${this.maxTimer}
        .inputId=${`end-timer-value`}
        .inputMin=${1}
        .inputMax=${120}
        .inputValue=${this.maxTimerValue}
        .inputAriaLabel=${w(`game_settings.max_timer`)}
        .inputPlaceholder=${w(`game_settings.mins_placeholder`)}
        .defaultInputValue=${30}
        .minValidOnEnable=${1}
        .onToggle=${this.handleMaxTimerToggle}
        .onInput=${this.handleMaxTimerValueChanges}
        .onKeyDown=${this.handleMaxTimerValueKeyDown}
      ></toggle-input-card>`,f`<toggle-input-card
        .labelKey=${`game_settings.gold_multiplier`}
        .checked=${this.goldMultiplier}
        .inputId=${`gold-multiplier-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.goldMultiplierValue}
        .inputAriaLabel=${w(`game_settings.gold_multiplier`)}
        .inputPlaceholder=${`2.0x`}
        .defaultInputValue=${2}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleGoldMultiplierToggle}
        .onChange=${this.handleGoldMultiplierValueChanges}
        .onKeyDown=${this.handleGoldMultiplierValueKeyDown}
      ></toggle-input-card>`,f`<toggle-input-card
        .labelKey=${`game_settings.starting_gold`}
        .checked=${this.startingGold}
        .inputId=${`starting-gold-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.startingGoldValue}
        .inputAriaLabel=${w(`game_settings.starting_gold`)}
        .inputPlaceholder=${`5`}
        .defaultInputValue=${5}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleStartingGoldToggle}
        .onChange=${this.handleStartingGoldValueChanges}
        .onKeyDown=${this.handleStartingGoldValueKeyDown}
      ></toggle-input-card>`,f`<toggle-input-card
        .labelKey=${`game_settings.custom_alliances`}
        .checked=${this.customAlliances}
        .inputMin=${0}
        .inputMax=${15}
        .inputStep=${1}
        .inputValue=${this.customAllianceMinutes}
        .inputAriaLabel=${w(`game_settings.custom_alliances`)}
        .inputPlaceholder=${w(`game_settings.mins_placeholder`)}
        .defaultInputValue=${0}
        .minValidOnEnable=${0}
        .zeroLabel=${`(${w(`public_game_modifier.disable_alliances`)})`}
        .onToggle=${this.handleCustomAlliancesToggle}
        .onInput=${this.handleCustomAllianceMinutesInput}
        .onKeyDown=${this.handleCustomAllianceMinutesKeyDown}
      ></toggle-input-card>`,f`<toggle-input-card
        .labelKey=${`game_settings.overtime`}
        .checked=${this.overtime}
        .inputMin=${1}
        .inputMax=${120}
        .inputStep=${1}
        .inputValue=${this.overtimeStartMinutes}
        .inputAriaLabel=${w(`game_settings.overtime`)}
        .inputPlaceholder=${w(`game_settings.mins_placeholder`)}
        .defaultInputValue=${30}
        .minValidOnEnable=${1}
        .onToggle=${this.handleOvertimeToggle}
        .onInput=${this.handleOvertimeMinutesInput}
        .onKeyDown=${this.handleOvertimeMinutesKeyDown}
      ></toggle-input-card>`];return f`
      <div class="flex flex-col h-full">
        <div
          class="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-6 pt-4 pb-6 mx-auto w-full max-w-5xl"
        >
          <saved-games-panel
            class="block mb-6"
            .signedIn=${n(this.userMeResponse)}
            .sharedId=${this.sharedSaveId}
            .busy=${this.starting}
            @load-saved-game=${this.handleLoadSavedGame}
            @open-shared-save=${e=>this.sharedSaveId=e.detail}
          ></saved-games-panel>
          ${F(this.userMeResponse)?f`<scenario-picker-panel
                  class="block mb-6"
                  .busy=${this.starting}
                  @scenario-selection=${this.handleScenarioSelection}
                  @open-scenario-browser=${this.openBrowser}
                ></scenario-picker-panel>`:null}
          <game-config-settings
            class="block"
            .sectionGapClass=${`space-y-6`}
            .settings=${{map:{selected:this.customMap===null?this.selectedMap:E,useRandom:this.useRandomMap,showMedals:this.showAchievements,mapWins:this.mapWins,customTab:F(this.userMeResponse)?f`<custom-map-list
                      .busy=${this.starting}
                      .selected=${this.customMap}
                      @custom-map-pick=${this.handleCustomMapPick}
                      @open-scenario-browser=${this.openBrowser}
                    ></custom-map-list>`:void 0},difficulty:{selected:this.selectedDifficulty,disabled:this.nations===0},gameMode:{selected:this.gameMode},teamCount:{selected:this.teamCount},options:{bots:{value:this.bots,labelKey:`game_settings.bots`,disabledKey:`common.disabled`},nations:{value:this.nations,defaultValue:this.defaultNationCount,labelKey:`game_settings.nations`,disabledKey:`common.disabled`},toggles:[{labelKey:`game_settings.instant_build`,checked:this.instantBuild},{labelKey:`game_settings.random_spawn`,checked:this.randomSpawn},...this.crowdControlConnected?[{labelKey:`game_settings.crowd_control`,checked:this.crowdControl}]:[],{labelKey:`game_settings.infinite_gold`,checked:this.infiniteGold},{labelKey:`game_settings.infinite_troops`,checked:this.infiniteTroops},{labelKey:`game_settings.compact_map`,checked:this.compactMap},{labelKey:`game_settings.water_nukes`,checked:this.waterNukes},{labelKey:`game_settings.world_events`,checked:this.worldEvents},{labelKey:`game_settings.doomsday_clock`,checked:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed}],inputCards:e},unitTypes:{titleKey:`game_settings.disable_units`,disabledUnits:this.disabledUnits}}}
            @map-selected=${this.handleConfigMapSelected}
            @random-map-selected=${this.handleConfigRandomMapSelected}
            @difficulty-selected=${this.handleConfigDifficultySelected}
            @doomsday-clock-speed-selected=${this.handleConfigDoomsdayClockSpeedSelected}
            @game-mode-selected=${this.handleConfigGameModeSelected}
            @team-count-selected=${this.handleConfigTeamCountSelected}
            @bots-changed=${this.handleBotsChange}
            @nations-changed=${this.handleNationsChange}
            @option-toggle-changed=${this.handleConfigOptionToggleChanged}
            @unit-toggle-changed=${this.handleConfigUnitToggleChanged}
          ></game-config-settings>
        </div>

        <!-- Footer Action -->
        <div
          class="p-6 compact:py-3 border-t border-white/10 bg-black/20 shrink-0"
        >
          ${n(this.userMeResponse)&&this.scenarioSelection===null&&this.hasOptionsChanged()?f`<div
                  class="mb-4 px-4 py-3 rounded-xl bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-wider text-center"
                >
                  ${w(`single_modal.options_changed_no_achievements`)}
                </div>`:null}
          <o-button
            variant="primary"
            width="block"
            size="lg"
            translationKey=${this.starting?`game_settings.starting`:`game_settings.start`}
            .disable=${this.starting||this.scenarioSelection===`pending`||this.scenarioSelection===null&&!this.customMapReady()}
            @click=${this.handleStart}
          ></o-button>
        </div>
      </div>
    `}hasOptionsChanged(){return this.nations!==this.defaultNationCount||this.bots!==X.bots||this.infiniteGold!==X.infiniteGold||this.infiniteTroops!==X.infiniteTroops||this.compactMap!==X.compactMap||this.maxTimer!==X.maxTimer||this.instantBuild!==X.instantBuild||this.randomSpawn!==X.randomSpawn||this.crowdControl!==X.crowdControl||this.gameMode!==X.gameMode||this.goldMultiplier!==X.goldMultiplier||this.startingGold!==X.startingGold||this.customAlliances!==X.customAlliances||this.customAllianceMinutes!==X.customAllianceMinutes||this.waterNukes!==X.waterNukes||this.worldEvents!==X.worldEvents||this.doomsdayClock!==X.doomsdayClock||this.doomsdayClock&&this.doomsdayClockSpeed!==X.doomsdayClockSpeed||this.overtime!==X.overtime||this.disabledUnits.length>0}onClose(){if(this.closeCount++,this.startAttempt++,this.overlayAttempt!==0){this.overlayAttempt=0;let e=document.querySelector(`game-starting-modal`);e instanceof A&&e.hide()}this.sharedSaveId=null,this.scenarioSelection=null;let e=this.querySelector(`scenario-browser-picker`);e?.isOpen?.()&&e.close(),this.querySelector(`scenario-picker-panel`)?.reset(),this.resetOptions()}async startTutorial(){l(),!this.starting&&await this.launch(async({resolvedName:e,cosmetics:t},n)=>{let r=d();return{gameID:r,gameStartInfo:{gameID:r,players:[{clientID:i(),username:e.name,clanTag:this.resolveClanTag(n,g.FFA),cosmetics:t,nation:V(t.flag)}],config:{gameMap:j.Tutorial,gameMapSize:b.Normal,gameType:O.Singleplayer,gameMode:g.FFA,difficulty:T.Easy,bots:0,nations:`default`,infiniteGold:!1,donateGold:!1,donateTroops:!1,infiniteTroops:!1,instantBuild:!1,randomSpawn:!1,disableAlliances:!0,disabledUnits:De,startingGold:75e4,tutorial:!0},lobbyCreatedAt:Date.now()},source:`singleplayer`}})}async startSoloWithGuide(){l(),this.resetOptions(),await this.loadNationCount(),new x().setTutorialDismissed(!1),await this.startGame()}resetOptions(){this.starting=!1,this.selectedPresetName=``,this.selectedMap=X.selectedMap,this.clearCustomMap(),this.selectedDifficulty=X.selectedDifficulty,this.gameMode=X.gameMode,this.useRandomMap=X.useRandomMap,this.bots=X.bots,this.nations=0,this.defaultNationCount=0,this.infiniteGold=X.infiniteGold,this.infiniteTroops=X.infiniteTroops,this.compactMap=X.compactMap,this.maxTimer=X.maxTimer,this.maxTimerValue=X.maxTimerValue,this.instantBuild=X.instantBuild,this.randomSpawn=X.randomSpawn,this.crowdControl=X.crowdControl,this.teamCount=X.teamCount,this.disabledUnits=[...X.disabledUnits],this.goldMultiplier=X.goldMultiplier,this.goldMultiplierValue=X.goldMultiplierValue,this.startingGold=X.startingGold,this.startingGoldValue=X.startingGoldValue,this.customAlliances=X.customAlliances,this.customAllianceMinutes=X.customAllianceMinutes,this.waterNukes=X.waterNukes,this.worldEvents=X.worldEvents,this.doomsdayClock=X.doomsdayClock,this.doomsdayClockSpeed=X.doomsdayClockSpeed,this.overtime=X.overtime,this.overtimeStartMinutes=X.overtimeStartMinutes}onOpen(e){this.crowdControlConnected=h().isConnected(),this.lobbyPresets=this.userSettings.getLobbyPresets();let t=e?.save;this.sharedSaveId=typeof t==`string`?U(t):null,this.querySelector(`saved-games-panel`)?.refresh(),this.loadNationCount();let n=o(e);n!==null&&this.applyBrowserPick(n),l()}exportPresetConfig(){return{gameMap:this.selectedMap,useRandomMap:this.useRandomMap,compactMap:this.compactMap,difficulty:this.selectedDifficulty,gameMode:this.gameMode,teamCount:this.teamCount,bots:this.bots,nations:L(this.nations,this.defaultNationCount),infiniteGold:this.infiniteGold,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,maxTimer:this.maxTimer,maxTimerValue:this.maxTimerValue,disabledUnits:[...this.disabledUnits],goldMultiplier:this.goldMultiplier,goldMultiplierValue:this.goldMultiplierValue,startingGold:this.startingGold,startingGoldValue:this.startingGoldValue,customAlliances:this.customAlliances,customAllianceMinutes:this.customAllianceMinutes,waterNukes:this.waterNukes,worldEvents:this.worldEvents,doomsdayClock:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed,overtime:this.overtime,overtimeStartMinutes:this.overtimeStartMinutes}}async importPresetConfig(e){this.clearCustomMap(),this.useRandomMap=!1,this.selectedMap=he.includes(e.gameMap)?e.gameMap:N,this.compactMap=e.compactMap??!1,this.selectedDifficulty=e.difficulty,this.gameMode=e.gameMode,this.teamCount=e.teamCount,this.bots=e.bots,this.infiniteGold=e.infiniteGold??!1,this.infiniteTroops=e.infiniteTroops??!1,this.instantBuild=e.instantBuild??!1,this.randomSpawn=e.randomSpawn??!1,this.maxTimer=e.maxTimer??!1,this.maxTimerValue=e.maxTimerValue,this.disabledUnits=e.disabledUnits?[...e.disabledUnits]:[],this.goldMultiplier=e.goldMultiplier??!1,this.goldMultiplierValue=e.goldMultiplierValue,this.startingGold=e.startingGold??!1,this.startingGoldValue=e.startingGoldValue,this.customAlliances=e.customAlliances??!1,this.customAllianceMinutes=e.customAllianceMinutes,this.waterNukes=e.waterNukes??!1,this.worldEvents=e.worldEvents??!0,this.doomsdayClock=e.doomsdayClock??!1,this.doomsdayClockSpeed=e.doomsdayClockSpeed??`normal`,this.overtime=e.overtime??X.overtime,this.overtimeStartMinutes=e.overtimeStartMinutes,await this.loadNationCount(),e.nations!==void 0&&(this.nations=xe(e.nations,this.defaultNationCount))}handleSelectRandomMap(){this.clearCustomMap(),this.useRandomMap=!0,this.selectedMap=we(),this.loadNationCount()}handleMapSelection(e){this.clearCustomMap(),this.selectedMap=e,this.useRandomMap=!1,this.loadNationCount()}clearCustomMap(){this.customMapPick++,this.customMap=null}customMapReady(){return this.customMap===null||typeof this.customMap.download!=`string`}applyBrowserPick(e){e.kind===`map`?this.pickCustomMap(e.entry):this.updateComplete.then(()=>this.querySelector(`scenario-picker-panel`)?.preselect(e.entry))}async pickCustomMap(e){if(this.starting)return;let t=++this.customMapPick;this.querySelector(`scenario-picker-panel`)?.reset(),this.useRandomMap=!1,this.customMap={entry:e,download:`loading`};let n=await ve(e.id);t===this.customMapPick&&(this.customMap={entry:e,download:n},typeof n!=`string`&&this.setNationCount(n.bundle.files.manifest.nations.length))}handleDifficultySelection(e){this.selectedDifficulty=e}handleCompactMapChange(e){this.compactMap=e,this.bots=Te(this.bots,e),this.nations=Ce(this.nations,this.defaultNationCount,e)}getEndTimerInput(){return this.renderRoot.querySelector(`#end-timer-value`)??this.querySelector(`#end-timer-value`)}handleGameModeSelection(e){this.gameMode=e}handleTeamCountSelection(e){this.teamCount=e}async resolveNameAndCosmetics(e){let t=()=>e?.resolvedName()??S();return await q((async()=>{await e?.whenSeeded();let t=e?.rerollIfAnonymized()??S(),n=new x().anonymizeToggle();return{resolvedName:t,cosmetics:await a({verified:t.verified,anonymized:n})}})(),G,()=>{console.warn(`Start preparation exceeded its deadline; starting on defaults`);let e=t();return{resolvedName:e,cosmetics:e.verified?{verified:!0}:{}}})}awaitMidgameAd(){return q(e.requestMidgameAd(),K,()=>{console.warn(`Midgame ad never signalled completion; starting anyway`)})}resolveClanTag(e,t){return this.userSettings.anonymizeToggle()&&(t===g.FFA||this.userSettings.anonymizeHideClanTagInTeams())?null:e?.getClanTag()??null}async startGame(){if(this.starting)return;let e;if(this.maxTimer){if(!this.maxTimerValue||this.maxTimerValue<=0){console.error(`Max timer is enabled but no valid value is set`),await y(w(`single_modal.max_timer_invalid`)||`Please enter a valid max timer value (1-120 minutes)`);let e=this.getEndTimerInput();e&&(e.focus(),e.select());return}e=Math.max(1,Math.min(120,this.maxTimerValue))}let t=this.customMap?.download,n=t===void 0||typeof t==`string`?null:t,r=n===null?void 0:()=>P(n.bundle);await this.launch(async({resolvedName:t,cosmetics:r},a)=>{console.log(n===null?`Starting single player game with map: ${j[this.selectedMap]}${this.useRandomMap?` (Randomly selected)`:``}`:`Starting single player game on custom map ${n.customMap.id} v${n.customMap.version}`);let o=i(),s=d();return{gameID:s,gameStartInfo:{gameID:s,players:[{clientID:o,username:t.name,clanTag:this.resolveClanTag(a,this.gameMode),cosmetics:r,nation:V(r.flag)}],config:{...n===null?{gameMap:this.selectedMap}:{gameMap:E,customMap:n.customMap},gameMapSize:this.compactMap?b.Compact:b.Normal,gameType:O.Singleplayer,gameMode:this.gameMode,playerTeams:this.teamCount,difficulty:this.selectedDifficulty,maxTimerValue:e,bots:this.bots,infiniteGold:this.infiniteGold,donateGold:this.gameMode===g.Team,donateTroops:this.gameMode===g.Team,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,...this.crowdControl?{crowdControl:!0}:{},disabledUnits:this.disabledUnits.filter(e=>Object.values(u).includes(e)),nations:L(this.nations,this.defaultNationCount),...this.goldMultiplier&&this.goldMultiplierValue?{goldMultiplier:this.goldMultiplierValue}:{},...this.startingGold&&this.startingGoldValue!==void 0?{startingGold:Math.round(this.startingGoldValue*1e6)}:{humanStartingGold:Oe},...this.customAlliances?{customAllianceDuration:this.customAllianceMinutes??0}:{},...this.waterNukes?{waterNukes:!0}:{},...this.worldEvents?{}:{worldEvents:!1},...this.doomsdayClock?{doomsdayClock:{enabled:!0,speed:this.doomsdayClockSpeed}}:{},overtime:this.overtime?{enabled:!0,startMinutes:this.overtimeStartMinutes??40}:{enabled:!1},winThresholdTenths:Y},lobbyCreatedAt:Date.now()},source:`singleplayer`}},r)}async startSavedGame(e,t){if(!this.starting)try{await this.launch(async({resolvedName:n,cosmetics:r},i)=>{let a=await fe(e,t);if(typeof a==`string`)throw new J(a===`not_found`?`saved_games.error.not_found`:`saved_games.error.download_failed`);let{readSnapshotHeader:o}=await m(async()=>{let{readSnapshotHeader:e}=await import(`./WorkerClient-0sMoqbPQ.js`).then(e=>e.r);return{readSnapshotHeader:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),s;try{s=await o(a)}catch(e){throw console.warn(`Saved game is not a snapshot this build reads`,e),new J(`saved_games.error.unreadable`)}let c=s.humans[0];if(s.gameConfig.gameType!==O.Singleplayer||s.humans.length!==1)throw new J(`saved_games.error.not_singleplayer`);console.log(`Resuming saved game ${e} on ${s.gameConfig.gameMap} at tick ${s.tick}`);let l=d();return{gameID:l,gameStartInfo:{gameID:l,players:[{clientID:c.clientID,username:n.name,clanTag:this.resolveClanTag(i,s.gameConfig.gameMode),cosmetics:r}],config:s.gameConfig,lobbyCreatedAt:Date.now()},snapshot:a,source:`singleplayer`}})}catch(e){e instanceof J||console.error(`Failed to start the saved game`,e),await y(w(e instanceof J?e.messageKey:`saved_games.error.load_failed`))}}async startScenario(e,t){if(this.starting)return;let n=this.startAttempt+1;try{await this.launch(async({resolvedName:n,cosmetics:r},i)=>{let{scenarioBundleGameStart:a}=await m(async()=>{let{scenarioBundleGameStart:e}=await import(`./ScenarioStart-CCwyMDPZ.js`);return{scenarioBundleGameStart:e}},__vite__mapDeps([5,1,2,3,4,6,7,0]),import.meta.url);return a(e,t,{username:n.name,clanTag:this.resolveClanTag(i,g.FFA),cosmetics:r})},()=>P(e))}catch(e){if(console.error(`Failed to start the scenario`,e),n!==this.startAttempt)return;await y(w(e instanceof ge?_e(e.problem):`scenario_picker.error.start_failed`))}}async launch(e,t){this.starting=!0;let n=++this.startAttempt,r=document.querySelector(`game-starting-modal`),i=r instanceof A?r:null;this.overlayAttempt=n,i?.show();try{let r=document.querySelector(`username-input`),i=await this.resolveNameAndCosmetics(r);if(n!==this.startAttempt)return;let a=await e(i,r);if(n!==this.startAttempt||(await this.awaitMidgameAd(),n!==this.startAttempt))return;t?.(),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:a,bubbles:!0,composed:!0,cancelable:!0})),this.overlayAttempt=0,this.close()}finally{n===this.startAttempt&&(this.starting=!1),this.overlayAttempt===n&&(this.overlayAttempt=0,i?.hide())}}async loadNationCount(){let e=this.selectedMap;try{let t=await this.mapLoader.getMapData(e).manifest();this.selectedMap===e&&this.customMap===null&&this.setNationCount(t.nations.length)}catch(e){console.warn(`Failed to load nation count`,e)}}setNationCount(e){this.defaultNationCount=e,this.nations=this.compactMap?Math.max(0,Math.floor(e*.25)):e}};D([_()],$.prototype,`selectedMap`,void 0),D([_()],$.prototype,`selectedDifficulty`,void 0),D([_()],$.prototype,`nations`,void 0),D([_()],$.prototype,`defaultNationCount`,void 0),D([_()],$.prototype,`bots`,void 0),D([_()],$.prototype,`infiniteGold`,void 0),D([_()],$.prototype,`infiniteTroops`,void 0),D([_()],$.prototype,`compactMap`,void 0),D([_()],$.prototype,`maxTimer`,void 0),D([_()],$.prototype,`maxTimerValue`,void 0),D([_()],$.prototype,`instantBuild`,void 0),D([_()],$.prototype,`randomSpawn`,void 0),D([_()],$.prototype,`crowdControl`,void 0),D([_()],$.prototype,`crowdControlConnected`,void 0),D([_()],$.prototype,`useRandomMap`,void 0),D([_()],$.prototype,`gameMode`,void 0),D([_()],$.prototype,`teamCount`,void 0),D([_()],$.prototype,`showAchievements`,void 0),D([_()],$.prototype,`mapWins`,void 0),D([_()],$.prototype,`eligibleMaps`,void 0),D([_()],$.prototype,`userMeResponse`,void 0),D([_()],$.prototype,`goldMultiplier`,void 0),D([_()],$.prototype,`goldMultiplierValue`,void 0),D([_()],$.prototype,`startingGold`,void 0),D([_()],$.prototype,`startingGoldValue`,void 0),D([_()],$.prototype,`disabledUnits`,void 0),D([_()],$.prototype,`customAlliances`,void 0),D([_()],$.prototype,`customAllianceMinutes`,void 0),D([_()],$.prototype,`waterNukes`,void 0),D([_()],$.prototype,`worldEvents`,void 0),D([_()],$.prototype,`doomsdayClock`,void 0),D([_()],$.prototype,`doomsdayClockSpeed`,void 0),D([_()],$.prototype,`overtime`,void 0),D([_()],$.prototype,`overtimeStartMinutes`,void 0),D([_()],$.prototype,`starting`,void 0),D([_()],$.prototype,`sharedSaveId`,void 0),D([_()],$.prototype,`scenarioSelection`,void 0),D([_()],$.prototype,`customMap`,void 0),D([_()],$.prototype,`lobbyPresets`,void 0),D([_()],$.prototype,`selectedPresetName`,void 0),$=D([p(`single-player-modal`)],$);export{K as MIDGAME_AD_DEADLINE_MS,G as START_PREPARE_DEADLINE_MS,$ as SinglePlayerModal};