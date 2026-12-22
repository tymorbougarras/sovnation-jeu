const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WorkerClient-B-WY5afT.js","./index-Bu1ed0zT.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-BOUPJa07.css","./ScenarioStart-DMdOAMIR.js","./ScenariosApi-DTmu-ZE8.js","./BrowserGzip-pSbLpn8_.js"])))=>i.map(i=>d[i]);
import{Da as e,Do as t,Du as n,Es as r,Ho as i,Io as a,Ju as o,Lr as s,Mo as c,Mr as l,No as u,Oi as d,Oo as ee,Ou as f,Pa as p,Po as te,Ra as m,Ri as ne,Tu as h,Uo as re,Vo as ie,Wc as g,Wi as _,Wu as v,Xo as ae,Xu as y,Zr as oe,al as se,as as ce,bi as b,bs as x,d as le,f as ue,h as S,hl as de,hs as fe,jo as C,ko as w,kr as T,ku as E,m as pe,ol as me,p as he,r as ge,ta as D,u as O,wu as k,za as A,zo as j,zr as M}from"./index-Bu1ed0zT.js";import{n as _e,r as ve}from"./ModalHeader-CiG9nMCT.js";import{t as N}from"./SovCountry-BNeSDt00.js";import{n as ye,t as P}from"./SovFeatures-59owc0Cs.js";import{m as be,y as F}from"./ScenariosApi-DTmu-ZE8.js";import{a as xe,i as I,t as Se}from"./ScenarioPicker-BG4LnzCm.js";import{a as Ce,i as we}from"./ScenarioPickerPanel-DOs3QOQ2.js";import{a as Te,c as L,i as Ee,l as R,n as De,o as z,r as Oe,s as B,t as ke,u as V}from"./GameConfigHelpers-CNzbSD3s.js";var H=/^[A-Za-z0-9_-]{1,64}$/;function U(e){let t=e.trim();if(H.test(t))return t;try{let e=new URL(t),n=new URLSearchParams(e.hash.slice(1)).get(`save`);return n!==null&&H.test(n)?n:null}catch{return null}}function Ae(e){return`${de.shareOrigin()}/#modal=single-player&save=${encodeURIComponent(e)}`}var W=class extends te{constructor(...e){super(...e),this.signedIn=!1,this.sharedId=null,this.busy=!1,this.expanded=!1,this.saves=`loading`,this.shared=null,this.renamingId=null,this.renameValue=``,this.pendingId=null,this.rowError=null,this.codeValue=``,this.codeInvalid=!1}createRenderRoot(){return this}willUpdate(e){e.has(`signedIn`)&&e.get(`signedIn`)!==void 0&&this.refresh(),e.has(`sharedId`)&&(this.sharedId!==null&&this.expand(),this.loadShared())}expand(){this.expanded||(this.expanded=!0,this.refresh())}toggle(){this.expanded?this.expanded=!1:this.expand()}async refresh(){if(!this.expanded)return;this.saves=`loading`;let e=this.signedIn,t=e?await pe():await O.list();this.signedIn===e&&(this.saves=t===!1?`error`:t)}async loadShared(){let e=this.sharedId;if(e===null){this.shared=null;return}this.shared=`loading`;let t=await he(e);this.sharedId===e&&(this.shared=t)}load(e,t){this.dispatchEvent(new CustomEvent(`load-saved-game`,{detail:t||this.signedIn?{id:e,shared:t}:{id:e,shared:t,local:!0},bubbles:!0,composed:!0}))}openCode(e){e?.preventDefault();let t=U(this.codeValue);if(this.codeInvalid=t===null,t!==null){if(this.codeValue=``,t===this.sharedId){this.loadShared();return}this.dispatchEvent(new CustomEvent(`open-shared-save`,{detail:t,bubbles:!0,composed:!0}))}}async pasteCode(){try{this.codeValue=(await navigator.clipboard.readText()).trim(),this.codeInvalid=!1}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}replace(e){Array.isArray(this.saves)&&(this.saves=this.saves.map(t=>t.id===e.id?e:t))}errorText(e,t){return r(e===`rejected`?t?`saved_games.error.name_not_shareable`:`saved_games.error.name_invalid`:e===`not_found`?`saved_games.error.not_found`:`saved_games.error.request_failed`)}async run(e,t,n){this.pendingId=e.id,this.rowError=null;try{let r=await t();return typeof r==`string`?(this.rowError={id:e.id,message:this.errorText(r,n)},!1):(this.replace(r),!0)}finally{this.pendingId=null}}async toggleShared(e){let t=!e.public;await this.run(e,()=>S(e.id,{public:t}),t)&&t&&await this.copyLink(e.id)}async copyLink(e){try{await ae(Ae(e)),x(r(`saved_games.link_copied`),`green`)}catch{x(r(`saved_games.error.copy_failed`),`red`)}}startRename(e){this.renamingId=e.id,this.renameValue=e.name,this.rowError=null}async submitRename(e){let t=this.renameValue.trim();if(t===``||t===e.name){this.renamingId=null;return}await this.run(e,()=>this.signedIn?S(e.id,{name:t}):O.rename(e.id,t),e.public)&&(this.renamingId=null)}async deleteSave(e){if(await ee(r(`saved_games.delete_confirm`,{name:e.name}))){this.pendingId=e.id,this.rowError=null;try{let t=await(this.signedIn?le(e.id):O.remove(e.id));if(t===!0||t===`not_found`){Array.isArray(this.saves)&&(this.saves=this.saves.filter(t=>t.id!==e.id));return}this.rowError={id:e.id,message:this.errorText(t,!1)}}finally{this.pendingId=null}}}details(e){return[ce(e.map)??e.map,fe(e.tick/10),new Date(e.createdAt).toLocaleDateString()].join(` · `)}button(e,t,n={}){return j`<button
      type="button"
      class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${n.primary?`bg-blue-600 hover:bg-blue-500 text-[#fff]`:`bg-white/5 hover:bg-white/10 text-white/80 border border-white/10`}"
      data-action=${n.attr??``}
      ?disabled=${n.disabled??!1}
      @click=${t}
    >
      ${e}
    </button>`}renderCodeForm(){return j`<form class="flex flex-col gap-1" @submit=${this.openCode}>
      <div class="flex gap-2">
        <input
          type="text"
          class="flex-1 min-w-0 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
          placeholder=${r(`saved_games.code_placeholder`)}
          aria-label=${r(`saved_games.code_placeholder`)}
          data-save-code
          aria-invalid=${this.codeInvalid?`true`:`false`}
          aria-errormessage=${this.codeInvalid?`saved-game-code-error`:a}
          .value=${this.codeValue}
          @input=${e=>{this.codeValue=e.target.value,this.codeInvalid=!1}}
        />
        ${this.button(r(`common.paste`),()=>void this.pasteCode(),{attr:`paste-code`})}
        ${this.button(r(`saved_games.open`),()=>this.openCode(),{primary:!0,disabled:this.codeValue.trim()===``,attr:`open-code`})}
      </div>
      ${this.codeInvalid?j`<div
              id="saved-game-code-error"
              class="text-xs text-red-400"
              data-code-error
            >
              ${r(`saved_games.error.code_invalid`)}
            </div>`:null}
    </form>`}renderShared(){let e=this.shared;if(e===null)return null;let t;return t=e===`loading`?j`<div class="text-sm text-white/50">
        ${r(`saved_games.loading`)}
      </div>`:typeof e==`string`?j`<div class="text-sm text-red-400" data-shared-error>
        ${r(e===`not_found`?`saved_games.error.shared_not_found`:`saved_games.error.request_failed`)}
      </div>`:j`<div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${e.name}</div>
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(r(`saved_games.play`),()=>this.load(e.id,!0),{primary:!0,disabled:this.busy,attr:`play-shared`})}
      </div>`,j`<div
      class="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4"
      data-shared-save
    >
      <div
        class="mb-2 text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
      >
        ${r(`saved_games.shared_title`)}
      </div>
      ${t}
    </div>`}renderRow(e){let t=this.pendingId===e.id,n=this.renamingId===e.id,i=this.rowError?.id===e.id?this.rowError.message:null;return j`<li
      class="flex flex-col gap-2 rounded-lg bg-white/5 border border-white/10 p-3"
      data-save-id=${e.id}
    >
      <div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          ${n?j`<input
                  class="w-full rounded-md bg-black/30 border border-white/20 px-2 py-1 text-sm text-white"
                  maxlength="64"
                  aria-label=${r(`saved_games.rename`)}
                  .value=${this.renameValue}
                  @input=${e=>this.renameValue=e.target.value}
                  @keydown=${t=>{t.key===`Enter`&&this.submitRename(e),t.key===`Escape`&&(t.stopPropagation(),this.renamingId=null)}}
                />`:j`<div class="flex items-center gap-2">
                  <span class="font-semibold text-white truncate"
                    >${e.name}</span
                  >
                  ${`auto`in e&&e.auto?j`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/70"
                          data-auto-save
                          >${r(`saved_games.auto_badge`)}</span
                        >`:null}
                  ${e.public?j`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-300"
                          >${r(`saved_games.shared_badge`)}</span
                        >`:null}
                </div>`}
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(r(`saved_games.play`),()=>this.load(e.id,!1),{primary:!0,disabled:this.busy||t,attr:`play`})}
      </div>
      <div class="flex flex-wrap gap-2">
        ${n?j`${this.button(r(`saved_games.rename_save`),()=>void this.submitRename(e),{disabled:t,attr:`rename-save`})}
              ${this.button(r(`common.cancel`),()=>this.renamingId=null,{disabled:t})}`:this.button(r(`saved_games.rename`),()=>this.startRename(e),{disabled:t,attr:`rename`})}
        ${this.signedIn?this.button(r(e.public?`saved_games.unshare`:`saved_games.share`),()=>void this.toggleShared(e),{disabled:t,attr:`toggle-share`}):null}
        ${e.public?this.button(r(`saved_games.copy_link`),()=>void this.copyLink(e.id),{attr:`copy-link`}):null}
        ${this.button(r(`saved_games.delete`),()=>void this.deleteSave(e),{disabled:t,attr:`delete`})}
      </div>
      ${i===null?null:j`<div class="text-xs text-red-400" data-row-error>
              ${i}
            </div>`}
    </li>`}renderOwn(){let e=this.saves,t;return t=e===`loading`?j`<div class="text-sm text-white/50">
        ${r(`saved_games.loading`)}
      </div>`:e===`error`?j`<div class="text-sm text-red-400">
        ${r(`saved_games.error.list_failed`)}
      </div>`:e.length===0?j`<div class="text-sm text-white/50" data-saves-empty>
        ${r(`saved_games.empty`)}
      </div>`:j`<ul class="flex flex-col gap-2">
        ${e.map(e=>this.renderRow(e))}
      </ul>`,j`<div data-own-saves>${t}</div>`}render(){let e=this.expanded;return j`<div class="w-full">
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
        ${r(`saved_games.title`)}
      </button>
      ${e?j`<div class="mt-4 flex flex-col gap-4">
              ${M()?null:this.renderCodeForm()}${this.renderShared()}${this.renderOwn()}
            </div>`:null}
    </div>`}};w([c({type:Boolean})],W.prototype,`signedIn`,void 0),w([c({attribute:!1})],W.prototype,`sharedId`,void 0),w([c({type:Boolean})],W.prototype,`busy`,void 0),w([C()],W.prototype,`expanded`,void 0),w([C()],W.prototype,`saves`,void 0),w([C()],W.prototype,`shared`,void 0),w([C()],W.prototype,`renamingId`,void 0),w([C()],W.prototype,`renameValue`,void 0),w([C()],W.prototype,`pendingId`,void 0),w([C()],W.prototype,`rowError`,void 0),w([C()],W.prototype,`codeValue`,void 0),w([C()],W.prototype,`codeInvalid`,void 0),W=w([u(`saved-games-panel`)],W);var G=15e3,K=6e4;function q(e,t,n){let r,i=new Promise(e=>{r=setTimeout(()=>e(n()),t)});return Promise.race([e,i]).finally(()=>clearTimeout(r))}var J=class extends Error{constructor(e){super(e),this.messageKey=e}},je=[v.City,v.DefensePost,v.Factory,v.SAMLauncher,v.HydrogenBomb,v.MIRV],Me=125e3,Y={selectedMap:P,selectedDifficulty:h.Medium,bots:0,infiniteGold:!1,infiniteTroops:!1,compactMap:!1,maxTimer:!1,maxTimerValue:void 0,instantBuild:!1,randomSpawn:!1,crowdControl:!1,useRandomMap:!1,gameMode:f.FFA,teamCount:2,goldMultiplier:!1,goldMultiplierValue:void 0,startingGold:!1,startingGoldValue:void 0,disabledUnits:[],customAlliances:!1,customAllianceMinutes:void 0,waterNukes:!1,worldEvents:!1,doomsdayClock:!1,doomsdayClockSpeed:`normal`,overtime:!0,overtimeStartMinutes:50};function X(){return new g().tutorialDismissed()?Y.selectedDifficulty:h.Easy}var Z=null,Q=null;async function Ne(){return Z||(Q??=(async()=>{let e=new Set,t=!1;return await Promise.all(o.map(async n=>{try{(await b.getMapData(n.type).manifest()).nations.length>0&&e.add(n.type)}catch{t=!0}})),t?(Q=null,null):(Z=e,e)})(),Q)}var $=class extends ve{constructor(...e){super(...e),this.routerName=`single-player`,this.selectedMap=Y.selectedMap,this.selectedDifficulty=X(),this.nations=0,this.defaultNationCount=0,this.bots=Y.bots,this.infiniteGold=Y.infiniteGold,this.infiniteTroops=Y.infiniteTroops,this.compactMap=Y.compactMap,this.maxTimer=Y.maxTimer,this.maxTimerValue=Y.maxTimerValue,this.instantBuild=Y.instantBuild,this.randomSpawn=Y.randomSpawn,this.crowdControl=Y.crowdControl,this.crowdControlConnected=d().isConnected(),this.stopWatchingCrowdControl=null,this.useRandomMap=Y.useRandomMap,this.gameMode=Y.gameMode,this.teamCount=Y.teamCount,this.showAchievements=!1,this.mapWins=new Map,this.eligibleMaps=null,this.userMeResponse=!1,this.goldMultiplier=Y.goldMultiplier,this.goldMultiplierValue=Y.goldMultiplierValue,this.startingGold=Y.startingGold,this.startingGoldValue=Y.startingGoldValue,this.disabledUnits=[...Y.disabledUnits],this.customAlliances=Y.customAlliances,this.customAllianceMinutes=Y.customAllianceMinutes,this.waterNukes=Y.waterNukes,this.worldEvents=Y.worldEvents,this.doomsdayClock=Y.doomsdayClock,this.doomsdayClockSpeed=Y.doomsdayClockSpeed,this.overtime=Y.overtime,this.overtimeStartMinutes=Y.overtimeStartMinutes,this.starting=!1,this.sharedSaveId=null,this.scenarioSelection=null,this.customMap=null,this.customMapPick=0,this.startAttempt=0,this.overlayAttempt=0,this.mapLoader=b,this.userSettings=new g,this.lobbyPresets=[],this.selectedPresetName=``,this.toggleAchievements=()=>{this.showAchievements=!this.showAchievements,this.showAchievements&&this.ensureEligibleMaps()},this.handleUserMeResponse=e=>{this.userMeResponse=e.detail,I(e.detail)||(this.scenarioSelection=null,this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount())),this.applyAchievements(e.detail)},this.handlePresetSelect=e=>{this.selectedPresetName=e.detail},this.handlePresetLoad=async e=>{let t=e.detail,n=this.lobbyPresets.find(e=>e.name.toLowerCase()===t.toLowerCase());n&&(await this.importPresetConfig(n.config),this.selectedPresetName=n.name,x(r(`lobby_config.preset.loaded`),`green`))},this.handlePresetSave=e=>{if(this.customMap!==null){x(r(`lobby_config.preset.no_custom_map`),`red`);return}let t=e.detail,n=me(t,this.exportPresetConfig(),this.userSettings);if(!n){x(r(`lobby_config.preset.save_failed`),`red`);return}this.lobbyPresets=n;let i=n.find(e=>e.name.toLowerCase()===t.trim().toLowerCase());this.selectedPresetName=i?i.name:t.trim(),x(r(`lobby_config.preset.saved`),`green`)},this.handlePresetDelete=e=>{let t=e.detail,n=se(t,this.userSettings);if(!n){x(r(`lobby_config.preset.delete_failed`),`red`);return}this.lobbyPresets=n,this.selectedPresetName.toLowerCase()===t.toLowerCase()&&(this.selectedPresetName=``),x(r(`lobby_config.preset.deleted`),`green`)},this.handleConfigRandomMapSelected=()=>{this.handleSelectRandomMap()},this.closeCount=0,this.openBrowser=e=>{let t=e.detail,n=this.closeCount;oe(`scenario-browser-modal`,()=>{n===this.closeCount&&this.querySelector(`scenario-browser-picker`)?.open({tab:t})})},this.handleBrowserPick=e=>{e.detail.kind===`map`&&this.querySelector(`game-config-settings`)?.showCustomMap(),this.applyBrowserPick(e.detail)},this.handleCustomMapPick=e=>this.pickCustomMap(e.detail),this.handleConfigMapSelected=e=>{let t=e;this.handleMapSelection(t.detail.map)},this.handleConfigDifficultySelected=e=>{let t=e;this.handleDifficultySelection(t.detail.difficulty)},this.handleConfigDoomsdayClockSpeedSelected=e=>{let t=e;this.doomsdayClockSpeed=t.detail.speed},this.handleConfigGameModeSelected=e=>{let t=e;this.handleGameModeSelection(t.detail.mode)},this.handleConfigTeamCountSelected=e=>{let t=e;this.handleTeamCountSelection(t.detail.count)},this.handleConfigOptionToggleChanged=e=>{let{labelKey:t,checked:n}=e.detail;switch(t){case`game_settings.instant_build`:this.instantBuild=n;break;case`game_settings.random_spawn`:this.randomSpawn=n;break;case`game_settings.crowd_control`:this.crowdControl=n;break;case`game_settings.infinite_gold`:this.infiniteGold=n;break;case`game_settings.infinite_troops`:this.infiniteTroops=n;break;case`game_settings.compact_map`:this.handleCompactMapChange(n);break;case`game_settings.water_nukes`:this.waterNukes=n;break;case`game_settings.world_events`:this.worldEvents=n;break;case`game_settings.doomsday_clock`:this.doomsdayClock=n;break;default:break}},this.handleConfigUnitToggleChanged=e=>{let{unit:t,checked:n}=e.detail;this.disabledUnits=Ee(this.disabledUnits,t,n)},this.handleBotsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>1e3||(this.bots=t)},this.handleNationsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>400||(this.nations=t)},this.handleMaxTimerToggle=(e,t)=>{this.maxTimer=e,this.maxTimerValue=V(t)},this.handleGoldMultiplierToggle=(e,t)=>{this.goldMultiplier=e,this.goldMultiplierValue=V(t)},this.handleStartingGoldToggle=(e,t)=>{this.startingGold=e,this.startingGoldValue=V(t)},this.handleCustomAlliancesToggle=(e,t)=>{this.customAlliances=e,this.customAllianceMinutes=V(t)},this.handleOvertimeToggle=(e,t)=>{this.overtime=e,this.overtimeStartMinutes=V(t)},this.handleOvertimeMinutesKeyDown=e=>{L(e,[`-`,`+`,`e`])},this.handleOvertimeMinutesInput=e=>{let t=e.target,n=B(t,{min:1,max:120,stripPattern:/[e+-]/gi});n!==void 0&&(this.overtimeStartMinutes=n)},this.handleCustomAllianceMinutesKeyDown=e=>{L(e,[`-`,`+`,`e`])},this.handleCustomAllianceMinutesInput=e=>{let t=e.target,n=B(t,{min:0,max:15});n!==void 0&&(this.customAllianceMinutes=n)},this.handleMaxTimerValueKeyDown=e=>{L(e,[`-`,`+`,`e`])},this.handleMaxTimerValueChanges=e=>{let t=e.target,n=B(t,{min:1,max:120,stripPattern:/[e+-]/gi});this.maxTimerValue=n},this.handleGoldMultiplierValueKeyDown=e=>{L(e,[`+`,`-`,`e`,`E`])},this.handleGoldMultiplierValueChanges=e=>{let t=e.target,n=z(t,{min:.1,max:1e3});n===void 0?(this.goldMultiplierValue=void 0,t.value=``):this.goldMultiplierValue=n},this.handleStartingGoldValueKeyDown=e=>{L(e,[`-`,`+`,`e`,`E`])},this.handleStartingGoldValueChanges=e=>{let t=e.target,n=z(t,{min:.1,max:1e3});n===void 0?(this.startingGoldValue=void 0,t.value=``):this.startingGoldValue=n},this.handleLoadSavedGame=e=>{let{id:t,shared:n,local:r}=e.detail;this.startSavedGame(t,n,r)},this.handleScenarioSelection=e=>{e.currentTarget.isConnected&&(this.scenarioSelection=e.detail,this.scenarioSelection!==null&&this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount()))},this.handleStart=()=>{let e=this.scenarioSelection;e!==`pending`&&(e===null?this.startGame():this.startScenario(e.bundle,e.nationID))}}connectedCallback(){super.connectedCallback(),this.stopWatchingCrowdControl=d().onChange(()=>{this.crowdControlConnected=d().isConnected()}),this.lobbyPresets=this.userSettings.getLobbyPresets(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse);let e=l();e!==null&&(this.userMeResponse=e.response,this.applyAchievements(e.response)),this.loadNationCount()}disconnectedCallback(){this.stopWatchingCrowdControl?.(),this.stopWatchingCrowdControl=null,document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}async ensureEligibleMaps(){if(this.eligibleMaps)return;let e=await Ne();e&&(this.eligibleMaps=e)}medalCounts(){let e={[h.Easy]:0,[h.Medium]:0,[h.Hard]:0,[h.Impossible]:0};if(!this.eligibleMaps)return e;for(let[t,n]of this.mapWins)if(this.eligibleMaps.has(t))for(let t of n)e[t]++;return e}renderNotLoggedInBanner(){return j``}applyAchievements(e){if(!e){this.mapWins=new Map;return}let t=e.player.achievements.singleplayerMap,n=new Map;for(let e of t){let{mapName:t,difficulty:r}=e??{},i=typeof t==`string`&&Object.values(y).includes(t),a=typeof r==`string`&&Object.values(h).includes(r);if(!i||!a)continue;let o=t,s=n.get(o)??new Set;s.add(r),n.set(o,s)}this.mapWins=n}renderHeaderSlot(){let t=p(this.userMeResponse);return _e({title:r(`main.solo`)||`Solo`,onBack:()=>this.close(),ariaLabel:r(`common.back`),rightContent:j`<div class="flex flex-wrap items-center gap-2">
          ${M()?a:j`<lobby-preset-controls
                  .presets=${this.lobbyPresets}
                  .selectedName=${this.selectedPresetName}
                  @preset-select=${this.handlePresetSelect}
                  @preset-load=${this.handlePresetLoad}
                  @preset-save=${this.handlePresetSave}
                  @preset-delete=${this.handlePresetDelete}
                ></lobby-preset-controls>`}
          ${t?j`<button
                  @click=${this.toggleAchievements}
                  class="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all shrink-0 ${this.showAchievements?`bg-yellow-500/10 border-yellow-500/30 text-yellow-400`:`text-white/60`}"
                >
                  <img
                    src=${e(`images/MedalIconWhite.svg`)}
                    class="w-4 h-4 opacity-80 shrink-0"
                    style="${this.showAchievements?``:`filter: grayscale(1);`}"
                  />
                  <span
                    class="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                    >${r(`single_modal.toggle_achievements`)}</span
                  >
                </button>`:this.renderNotLoggedInBanner()}
        </div>
        ${t&&this.showAchievements?this.renderMedalOverview():null}`})}renderMedalOverview(){let e=this.medalCounts(),t=this.eligibleMaps?.size??null;return j`<div class="basis-full w-full">
      <div
        class="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 rounded-xl border border-yellow-500/20 bg-yellow-500/5"
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-yellow-400/80 shrink-0"
        >
          ${r(`single_modal.medals_earned`)}
        </span>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          ${we.map(t=>this.renderMedalStat(t,e[t]))}
        </div>
        <span
          class="ml-auto text-[11px] font-semibold uppercase tracking-wider text-white/40 shrink-0"
        >
          ${r(`single_modal.medals_of_maps`,{total:t??`…`})}
        </span>
      </div>
    </div>`}renderMedalStat(e,t){return j`<div
      class="flex items-center gap-1.5"
      title=${r(`difficulty.${e.toLowerCase()}`)}
    >
      ${Ce(e,`w-4 h-4`)}
      <span class="text-xs font-medium text-white/50 hidden sm:inline"
        >${r(`difficulty.${e.toLowerCase()}`)}</span
      >
      <span class="text-sm font-bold text-white tabular-nums">${t}</span>
    </div>`}render(){return j`${super.render()}
      <scenario-browser-picker
        @browser-pick=${this.handleBrowserPick}
      ></scenario-browser-picker>`}renderBody(){let e=M(),t=j`<toggle-input-card
      .labelKey=${`game_settings.max_timer`}
      .checked=${this.maxTimer}
      .inputId=${`end-timer-value`}
      .inputMin=${1}
      .inputMax=${120}
      .inputValue=${this.maxTimerValue}
      .inputAriaLabel=${r(`game_settings.max_timer`)}
      .inputPlaceholder=${r(`game_settings.mins_placeholder`)}
      .defaultInputValue=${30}
      .minValidOnEnable=${1}
      .onToggle=${this.handleMaxTimerToggle}
      .onInput=${this.handleMaxTimerValueChanges}
      .onKeyDown=${this.handleMaxTimerValueKeyDown}
    ></toggle-input-card>`,n=[...e?[]:[t],j`<toggle-input-card
        .labelKey=${`game_settings.gold_multiplier`}
        .checked=${this.goldMultiplier}
        .inputId=${`gold-multiplier-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.goldMultiplierValue}
        .inputAriaLabel=${r(`game_settings.gold_multiplier`)}
        .inputPlaceholder=${`2.0x`}
        .defaultInputValue=${2}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleGoldMultiplierToggle}
        .onChange=${this.handleGoldMultiplierValueChanges}
        .onKeyDown=${this.handleGoldMultiplierValueKeyDown}
      ></toggle-input-card>`,j`<toggle-input-card
        .labelKey=${`game_settings.starting_gold`}
        .checked=${this.startingGold}
        .inputId=${`starting-gold-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.startingGoldValue}
        .inputAriaLabel=${r(`game_settings.starting_gold`)}
        .inputPlaceholder=${`5`}
        .defaultInputValue=${5}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleStartingGoldToggle}
        .onChange=${this.handleStartingGoldValueChanges}
        .onKeyDown=${this.handleStartingGoldValueKeyDown}
      ></toggle-input-card>`,j`<toggle-input-card
        .labelKey=${`game_settings.overtime`}
        .checked=${this.overtime}
        .inputMin=${1}
        .inputMax=${120}
        .inputStep=${1}
        .inputValue=${this.overtimeStartMinutes}
        .inputAriaLabel=${r(`game_settings.overtime`)}
        .inputPlaceholder=${r(`game_settings.mins_placeholder`)}
        .defaultInputValue=${30}
        .minValidOnEnable=${1}
        .onToggle=${this.handleOvertimeToggle}
        .onInput=${this.handleOvertimeMinutesInput}
        .onKeyDown=${this.handleOvertimeMinutesKeyDown}
      ></toggle-input-card>`];return j`
      <div class="flex flex-col h-full">
        <div
          class="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-6 pt-4 pb-6 mx-auto w-full max-w-5xl"
        >
          <saved-games-panel
            class="block mb-6"
            .signedIn=${p(this.userMeResponse)}
            .sharedId=${this.sharedSaveId}
            .busy=${this.starting}
            @load-saved-game=${this.handleLoadSavedGame}
            @open-shared-save=${e=>this.sharedSaveId=e.detail}
          ></saved-games-panel>
          ${I(this.userMeResponse)?j`<scenario-picker-panel
                  class="block mb-6"
                  .busy=${this.starting}
                  @scenario-selection=${this.handleScenarioSelection}
                  @open-scenario-browser=${this.openBrowser}
                ></scenario-picker-panel>`:null}
          <game-config-settings
            class="block"
            .sectionGapClass=${`space-y-6`}
            .settings=${{map:{selected:this.customMap===null?this.selectedMap:k,useRandom:this.useRandomMap,showMedals:this.showAchievements,mapWins:this.mapWins,customTab:I(this.userMeResponse)?j`<custom-map-list
                      .busy=${this.starting}
                      .selected=${this.customMap}
                      @custom-map-pick=${this.handleCustomMapPick}
                      @open-scenario-browser=${this.openBrowser}
                    ></custom-map-list>`:void 0},difficulty:{selected:this.selectedDifficulty,disabled:this.nations===0},gameMode:{selected:this.gameMode,hidden:e},teamCount:{selected:this.teamCount},options:{bots:{value:this.bots,labelKey:`game_settings.bots`,disabledKey:`common.disabled`},nations:{value:this.nations,defaultValue:this.defaultNationCount,labelKey:`game_settings.nations`,disabledKey:`common.disabled`},toggles:[{labelKey:`game_settings.instant_build`,checked:this.instantBuild},{labelKey:`game_settings.random_spawn`,checked:this.randomSpawn},...this.crowdControlConnected?[{labelKey:`game_settings.crowd_control`,checked:this.crowdControl}]:[],{labelKey:`game_settings.infinite_gold`,checked:this.infiniteGold},{labelKey:`game_settings.infinite_troops`,checked:this.infiniteTroops},...e?[]:[{labelKey:`game_settings.compact_map`,checked:this.compactMap},{labelKey:`game_settings.water_nukes`,checked:this.waterNukes}],...e?[]:[{labelKey:`game_settings.world_events`,checked:this.worldEvents},{labelKey:`game_settings.doomsday_clock`,checked:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed}]],inputCards:n},unitTypes:e?void 0:{titleKey:`game_settings.disable_units`,disabledUnits:this.disabledUnits}}}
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
          ${p(this.userMeResponse)&&this.scenarioSelection===null&&this.hasOptionsChanged()?j`<div
                  class="mb-4 px-4 py-3 rounded-xl bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-wider text-center"
                >
                  ${r(`single_modal.options_changed_no_achievements`)}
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
    `}hasOptionsChanged(){return this.nations!==this.defaultNationCount||this.bots!==Y.bots||this.infiniteGold!==Y.infiniteGold||this.infiniteTroops!==Y.infiniteTroops||this.compactMap!==Y.compactMap||this.maxTimer!==Y.maxTimer||this.instantBuild!==Y.instantBuild||this.randomSpawn!==Y.randomSpawn||this.crowdControl!==Y.crowdControl||this.gameMode!==Y.gameMode||this.goldMultiplier!==Y.goldMultiplier||this.startingGold!==Y.startingGold||this.customAlliances!==Y.customAlliances||this.customAllianceMinutes!==Y.customAllianceMinutes||this.waterNukes!==Y.waterNukes||this.worldEvents!==Y.worldEvents||this.doomsdayClock!==Y.doomsdayClock||this.doomsdayClock&&this.doomsdayClockSpeed!==Y.doomsdayClockSpeed||this.overtime!==Y.overtime||this.disabledUnits.length>0}onClose(){if(this.closeCount++,this.startAttempt++,this.overlayAttempt!==0){this.overlayAttempt=0;let e=document.querySelector(`game-starting-modal`);e instanceof T&&e.hide()}this.sharedSaveId=null,this.scenarioSelection=null;let e=this.querySelector(`scenario-browser-picker`);e?.isOpen?.()&&e.close(),this.querySelector(`scenario-picker-panel`)?.reset(),this.resetOptions()}async startTutorial(){_(),!this.starting&&await this.launch(async({resolvedName:e,cosmetics:t},r)=>{let i=A();return{gameID:i,gameStartInfo:{gameID:i,players:[{clientID:m(),username:this.playedName(e,t.flag),clanTag:this.resolveClanTag(r,f.FFA),cosmetics:t,nation:N(t.flag)}],config:{gameMap:y.Tutorial,gameMapSize:n.Normal,gameType:E.Singleplayer,gameMode:f.FFA,difficulty:h.Easy,bots:0,nations:`default`,infiniteGold:!1,donateGold:!1,donateTroops:!1,infiniteTroops:!1,instantBuild:!1,randomSpawn:!1,disableAlliances:!0,disabledUnits:je,startingGold:75e4,tutorial:!0},lobbyCreatedAt:Date.now()},source:`singleplayer`}})}async startSoloWithGuide(){_(),this.resetOptions(),this.selectedDifficulty=h.Easy,await this.loadNationCount(),new g().setTutorialDismissed(!1),await this.startGame()}resetOptions(){this.starting=!1,this.selectedPresetName=``,this.selectedMap=Y.selectedMap,this.clearCustomMap(),this.selectedDifficulty=X(),this.gameMode=Y.gameMode,this.useRandomMap=Y.useRandomMap,this.bots=Y.bots,this.nations=0,this.defaultNationCount=0,this.infiniteGold=Y.infiniteGold,this.infiniteTroops=Y.infiniteTroops,this.compactMap=Y.compactMap,this.maxTimer=Y.maxTimer,this.maxTimerValue=Y.maxTimerValue,this.instantBuild=Y.instantBuild,this.randomSpawn=Y.randomSpawn,this.crowdControl=Y.crowdControl,this.teamCount=Y.teamCount,this.disabledUnits=[...Y.disabledUnits],this.goldMultiplier=Y.goldMultiplier,this.goldMultiplierValue=Y.goldMultiplierValue,this.startingGold=Y.startingGold,this.startingGoldValue=Y.startingGoldValue,this.customAlliances=Y.customAlliances,this.customAllianceMinutes=Y.customAllianceMinutes,this.waterNukes=Y.waterNukes,this.worldEvents=Y.worldEvents,this.doomsdayClock=Y.doomsdayClock,this.doomsdayClockSpeed=Y.doomsdayClockSpeed,this.overtime=Y.overtime,this.overtimeStartMinutes=Y.overtimeStartMinutes}onOpen(e){this.crowdControlConnected=d().isConnected(),this.lobbyPresets=this.userSettings.getLobbyPresets();let t=e?.save;this.sharedSaveId=typeof t==`string`?U(t):null,this.querySelector(`saved-games-panel`)?.refresh(),this.loadNationCount();let n=s(e);n!==null&&this.applyBrowserPick(n),_()}exportPresetConfig(){return{gameMap:this.selectedMap,useRandomMap:this.useRandomMap,compactMap:this.compactMap,difficulty:this.selectedDifficulty,gameMode:this.gameMode,teamCount:this.teamCount,bots:this.bots,nations:R(this.nations,this.defaultNationCount),infiniteGold:this.infiniteGold,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,maxTimer:this.maxTimer,maxTimerValue:this.maxTimerValue,disabledUnits:[...this.disabledUnits],goldMultiplier:this.goldMultiplier,goldMultiplierValue:this.goldMultiplierValue,startingGold:this.startingGold,startingGoldValue:this.startingGoldValue,customAlliances:this.customAlliances,customAllianceMinutes:this.customAllianceMinutes,waterNukes:this.waterNukes,worldEvents:this.worldEvents,doomsdayClock:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed,overtime:this.overtime,overtimeStartMinutes:this.overtimeStartMinutes}}async importPresetConfig(e){this.clearCustomMap(),this.useRandomMap=!1,this.selectedMap=ye.includes(e.gameMap)?e.gameMap:P,this.compactMap=e.compactMap??!1,this.selectedDifficulty=e.difficulty,this.gameMode=e.gameMode,this.teamCount=e.teamCount,this.bots=e.bots,this.infiniteGold=e.infiniteGold??!1,this.infiniteTroops=e.infiniteTroops??!1,this.instantBuild=e.instantBuild??!1,this.randomSpawn=e.randomSpawn??!1,this.maxTimer=e.maxTimer??!1,this.maxTimerValue=e.maxTimerValue,this.disabledUnits=e.disabledUnits?[...e.disabledUnits]:[],this.goldMultiplier=e.goldMultiplier??!1,this.goldMultiplierValue=e.goldMultiplierValue,this.startingGold=e.startingGold??!1,this.startingGoldValue=e.startingGoldValue,this.customAlliances=e.customAlliances??!1,this.customAllianceMinutes=e.customAllianceMinutes,this.waterNukes=e.waterNukes??!1,this.worldEvents=e.worldEvents??Y.worldEvents,this.doomsdayClock=e.doomsdayClock??!1,this.doomsdayClockSpeed=e.doomsdayClockSpeed??`normal`,this.overtime=e.overtime??Y.overtime,this.overtimeStartMinutes=e.overtimeStartMinutes,await this.loadNationCount(),e.nations!==void 0&&(this.nations=Te(e.nations,this.defaultNationCount))}handleSelectRandomMap(){this.clearCustomMap(),this.useRandomMap=!0,this.selectedMap=Oe(),this.loadNationCount()}handleMapSelection(e){this.clearCustomMap(),this.selectedMap=e,this.useRandomMap=!1,this.loadNationCount()}clearCustomMap(){this.customMapPick++,this.customMap=null}customMapReady(){return this.customMap===null||typeof this.customMap.download!=`string`}applyBrowserPick(e){e.kind===`map`?this.pickCustomMap(e.entry):this.updateComplete.then(()=>this.querySelector(`scenario-picker-panel`)?.preselect(e.entry))}async pickCustomMap(e){if(this.starting)return;let t=++this.customMapPick;this.querySelector(`scenario-picker-panel`)?.reset(),this.useRandomMap=!1,this.customMap={entry:e,download:`loading`};let n=await Se(e.id);t===this.customMapPick&&(this.customMap={entry:e,download:n},typeof n!=`string`&&this.setNationCount(n.bundle.files.manifest.nations.length))}handleDifficultySelection(e){this.selectedDifficulty=e}handleCompactMapChange(e){this.compactMap=e,this.bots=ke(this.bots,e),this.nations=De(this.nations,this.defaultNationCount,e)}getEndTimerInput(){return this.renderRoot.querySelector(`#end-timer-value`)??this.querySelector(`#end-timer-value`)}handleGameModeSelection(e){this.gameMode=e}handleTeamCountSelection(e){this.teamCount=e}async resolveNameAndCosmetics(e){let t=()=>e?.resolvedName()??i();return await q((async()=>{await e?.whenSeeded();let t=e?.rerollIfAnonymized()??i(),n=new g().anonymizeToggle();return{resolvedName:t,cosmetics:await ne({verified:t.verified,anonymized:n})}})(),G,()=>{console.warn(`Start preparation exceeded its deadline; starting on defaults`);let e=t();return{resolvedName:e,cosmetics:e.verified?{verified:!0}:{}}})}awaitMidgameAd(){return q(ie.requestMidgameAd(),K,()=>{console.warn(`Midgame ad never signalled completion; starting anyway`)})}playedName(e,t){return(e.source===`generated`||re(e.name)?ge(N(t)):null)??e.name}resolveClanTag(e,t){return this.userSettings.anonymizeToggle()&&(t===f.FFA||this.userSettings.anonymizeHideClanTagInTeams())?null:e?.getClanTag()??null}async startGame(){if(this.starting)return;let e;if(this.maxTimer){if(!this.maxTimerValue||this.maxTimerValue<=0){console.error(`Max timer is enabled but no valid value is set`),await t(r(`single_modal.max_timer_invalid`)||`Please enter a valid max timer value (1-120 minutes)`);let e=this.getEndTimerInput();e&&(e.focus(),e.select());return}e=Math.max(1,Math.min(120,this.maxTimerValue))}let i=this.customMap?.download,a=i===void 0||typeof i==`string`?null:i,o=a===null?void 0:()=>F(a.bundle);await this.launch(async({resolvedName:t,cosmetics:r},i)=>{console.log(a===null?`Starting single player game with map: ${y[this.selectedMap]}${this.useRandomMap?` (Randomly selected)`:``}`:`Starting single player game on custom map ${a.customMap.id} v${a.customMap.version}`);let o=m(),s=A();return{gameID:s,gameStartInfo:{gameID:s,players:[{clientID:o,username:this.playedName(t,r.flag),clanTag:this.resolveClanTag(i,this.gameMode),cosmetics:r,nation:N(r.flag)}],config:{...a===null?{gameMap:this.selectedMap}:{gameMap:k,customMap:a.customMap},gameMapSize:this.compactMap?n.Compact:n.Normal,gameType:E.Singleplayer,gameMode:this.gameMode,playerTeams:this.teamCount,difficulty:this.selectedDifficulty,maxTimerValue:e,bots:this.bots,infiniteGold:this.infiniteGold,donateGold:this.gameMode===f.Team,donateTroops:this.gameMode===f.Team,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,...this.crowdControl?{crowdControl:!0}:{},disabledUnits:this.disabledUnits.filter(e=>Object.values(v).includes(e)),nations:R(this.nations,this.defaultNationCount),...this.goldMultiplier&&this.goldMultiplierValue?{goldMultiplier:this.goldMultiplierValue}:{},...this.startingGold&&this.startingGoldValue!==void 0?{startingGold:Math.round(this.startingGoldValue*1e6)}:{humanStartingGold:Me},...this.customAlliances?{customAllianceDuration:this.customAllianceMinutes??0}:{},...this.waterNukes?{waterNukes:!0}:{},...this.worldEvents?{}:{worldEvents:!1},...this.doomsdayClock?{doomsdayClock:{enabled:!0,speed:this.doomsdayClockSpeed}}:{},overtime:this.overtime?{enabled:!0,startMinutes:this.overtimeStartMinutes??50}:{enabled:!1},winThresholdTenths:250},lobbyCreatedAt:Date.now()},source:`singleplayer`}},o)}resumeLocalSave(e){return this.startSavedGame(e,!1,!0)}async startSavedGame(e,n,i=!1){if(!this.starting)try{await this.launch(async({resolvedName:t,cosmetics:r},a)=>{let o=i?await O.load(e):await ue(e,n);if(typeof o==`string`)throw new J(o===`not_found`?`saved_games.error.not_found`:`saved_games.error.download_failed`);let s=i&&(await O.find(e))?.auto?e:void 0,{readSnapshotHeader:c}=await D(async()=>{let{readSnapshotHeader:e}=await import(`./WorkerClient-B-WY5afT.js`).then(e=>e.r);return{readSnapshotHeader:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),l;try{l=await c(o)}catch(e){throw console.warn(`Saved game is not a snapshot this build reads`,e),new J(`saved_games.error.unreadable`)}let u=l.humans[0];if(l.gameConfig.gameType!==E.Singleplayer||l.humans.length!==1)throw new J(`saved_games.error.not_singleplayer`);console.log(`Resuming saved game ${e} on ${l.gameConfig.gameMap} at tick ${l.tick}`);let d=A();return{gameID:d,gameStartInfo:{gameID:d,players:[{clientID:u.clientID,username:this.playedName(t,r.flag),clanTag:this.resolveClanTag(a,l.gameConfig.gameMode),cosmetics:r}],config:l.gameConfig,lobbyCreatedAt:Date.now()},snapshot:o,autosaveID:s,source:`singleplayer`}})}catch(e){e instanceof J||console.error(`Failed to start the saved game`,e),await t(r(e instanceof J?e.messageKey:`saved_games.error.load_failed`))}}async startScenario(e,n){if(this.starting)return;let i=this.startAttempt+1;try{await this.launch(async({resolvedName:t,cosmetics:r},i)=>{let{scenarioBundleGameStart:a}=await D(async()=>{let{scenarioBundleGameStart:e}=await import(`./ScenarioStart-DMdOAMIR.js`);return{scenarioBundleGameStart:e}},__vite__mapDeps([5,1,2,3,4,6,7,0]),import.meta.url);return a(e,n,{username:this.playedName(t,r.flag),clanTag:this.resolveClanTag(i,f.FFA),cosmetics:r})},()=>F(e))}catch(e){if(console.error(`Failed to start the scenario`,e),i!==this.startAttempt)return;await t(r(e instanceof be?xe(e.problem):`scenario_picker.error.start_failed`))}}async launch(e,t){this.starting=!0;let n=++this.startAttempt,r=document.querySelector(`game-starting-modal`),i=r instanceof T?r:null;this.overlayAttempt=n,i?.show();try{let r=document.querySelector(`username-input`),i=await this.resolveNameAndCosmetics(r);if(n!==this.startAttempt)return;let a=await e(i,r);if(n!==this.startAttempt||(await this.awaitMidgameAd(),n!==this.startAttempt))return;t?.(),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:a,bubbles:!0,composed:!0,cancelable:!0})),this.overlayAttempt=0,this.close()}finally{n===this.startAttempt&&(this.starting=!1),this.overlayAttempt===n&&(this.overlayAttempt=0,i?.hide())}}async loadNationCount(){let e=this.selectedMap;try{let t=await this.mapLoader.getMapData(e).manifest();this.selectedMap===e&&this.customMap===null&&this.setNationCount(t.nations.length)}catch(e){console.warn(`Failed to load nation count`,e)}}setNationCount(e){this.defaultNationCount=e,this.nations=this.compactMap?Math.max(0,Math.floor(e*.25)):e}};w([C()],$.prototype,`selectedMap`,void 0),w([C()],$.prototype,`selectedDifficulty`,void 0),w([C()],$.prototype,`nations`,void 0),w([C()],$.prototype,`defaultNationCount`,void 0),w([C()],$.prototype,`bots`,void 0),w([C()],$.prototype,`infiniteGold`,void 0),w([C()],$.prototype,`infiniteTroops`,void 0),w([C()],$.prototype,`compactMap`,void 0),w([C()],$.prototype,`maxTimer`,void 0),w([C()],$.prototype,`maxTimerValue`,void 0),w([C()],$.prototype,`instantBuild`,void 0),w([C()],$.prototype,`randomSpawn`,void 0),w([C()],$.prototype,`crowdControl`,void 0),w([C()],$.prototype,`crowdControlConnected`,void 0),w([C()],$.prototype,`useRandomMap`,void 0),w([C()],$.prototype,`gameMode`,void 0),w([C()],$.prototype,`teamCount`,void 0),w([C()],$.prototype,`showAchievements`,void 0),w([C()],$.prototype,`mapWins`,void 0),w([C()],$.prototype,`eligibleMaps`,void 0),w([C()],$.prototype,`userMeResponse`,void 0),w([C()],$.prototype,`goldMultiplier`,void 0),w([C()],$.prototype,`goldMultiplierValue`,void 0),w([C()],$.prototype,`startingGold`,void 0),w([C()],$.prototype,`startingGoldValue`,void 0),w([C()],$.prototype,`disabledUnits`,void 0),w([C()],$.prototype,`customAlliances`,void 0),w([C()],$.prototype,`customAllianceMinutes`,void 0),w([C()],$.prototype,`waterNukes`,void 0),w([C()],$.prototype,`worldEvents`,void 0),w([C()],$.prototype,`doomsdayClock`,void 0),w([C()],$.prototype,`doomsdayClockSpeed`,void 0),w([C()],$.prototype,`overtime`,void 0),w([C()],$.prototype,`overtimeStartMinutes`,void 0),w([C()],$.prototype,`starting`,void 0),w([C()],$.prototype,`sharedSaveId`,void 0),w([C()],$.prototype,`scenarioSelection`,void 0),w([C()],$.prototype,`customMap`,void 0),w([C()],$.prototype,`lobbyPresets`,void 0),w([C()],$.prototype,`selectedPresetName`,void 0),$=w([u(`single-player-modal`)],$);export{K as MIDGAME_AD_DEADLINE_MS,G as START_PREPARE_DEADLINE_MS,$ as SinglePlayerModal};