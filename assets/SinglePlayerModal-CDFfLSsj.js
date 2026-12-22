const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PcTest-Ckdc9Mz2.js","./index-CGh6BlUe.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-DIlwHk1V.css","./Transport-Bxa8Ns1X.js","./BuildCategories-BDRe3eYw.js","./WorkerClient-BWLntR-0.js","./ScenarioStart-BZKLQOdJ.js","./ScenariosApi-C8sUnUGG.js","./BrowserGzip-CQqn9GSx.js"])))=>i.map(i=>d[i]);
import{$o as e,$u as t,Au as n,Co as r,Cs as i,Du as a,Fi as o,Fo as s,Fr as c,Go as l,Ho as u,Io as d,Ko as ee,Lo as te,Mu as f,Na as p,Nr as ne,Or as re,Ou as m,Pa as h,Po as g,Qi as _,So as v,Ti as y,Tr as b,Vi as x,Wo as ie,Zu as ae,cl as oe,cs as se,d as ce,f as le,gi as S,jo as ue,ju as C,ka as w,ks as T,l as E,ll as de,m as D,p as fe,qc as O,qr as pe,qu as k,r as me,u as he,vl as ge,vs as _e,wo as A,zo as j}from"./index-CGh6BlUe.js";import{n as ve,r as ye}from"./ModalHeader-BQklqFXj.js";import{t as M}from"./SovCountry-BNeSDt00.js";import{n as be,t as N}from"./SovFeatures-DOXoQj71.js";import{m as xe,y as P}from"./ScenariosApi-C8sUnUGG.js";import{a as Se,i as F,t as Ce}from"./ScenarioPicker-D4i1ojZl.js";import{a as we,i as I}from"./ScenarioPickerPanel-Ck7i7biQ.js";import{a as Te,c as L,i as Ee,l as R,n as De,o as z,r as Oe,s as B,t as ke,u as V}from"./GameConfigHelpers-CUvKhYua.js";var H=/^[A-Za-z0-9_-]{1,64}$/;function U(e){let t=e.trim();if(H.test(t))return t;try{let e=new URL(t),n=new URLSearchParams(e.hash.slice(1)).get(`save`);return n!==null&&H.test(n)?n:null}catch{return null}}function Ae(e){return`${ge.shareOrigin()}/#modal=single-player&save=${encodeURIComponent(e)}`}var W=class extends te{constructor(...e){super(...e),this.signedIn=!1,this.sharedId=null,this.busy=!1,this.expanded=!1,this.saves=`loading`,this.shared=null,this.renamingId=null,this.renameValue=``,this.pendingId=null,this.rowError=null,this.codeValue=``,this.codeInvalid=!1}createRenderRoot(){return this}willUpdate(e){e.has(`signedIn`)&&e.get(`signedIn`)!==void 0&&this.refresh(),e.has(`sharedId`)&&(this.sharedId!==null&&this.expand(),this.loadShared())}expand(){this.expanded||(this.expanded=!0,this.refresh())}toggle(){this.expanded?this.expanded=!1:this.expand()}async refresh(){if(!this.expanded)return;this.saves=`loading`;let e=this.signedIn,t=e?await fe():await E.list();this.signedIn===e&&(this.saves=t===!1?`error`:t)}async loadShared(){let e=this.sharedId;if(e===null){this.shared=null;return}this.shared=`loading`;let t=await le(e);this.sharedId===e&&(this.shared=t)}load(e,t){this.dispatchEvent(new CustomEvent(`load-saved-game`,{detail:t||this.signedIn?{id:e,shared:t}:{id:e,shared:t,local:!0},bubbles:!0,composed:!0}))}openCode(e){e?.preventDefault();let t=U(this.codeValue);if(this.codeInvalid=t===null,t!==null){if(this.codeValue=``,t===this.sharedId){this.loadShared();return}this.dispatchEvent(new CustomEvent(`open-shared-save`,{detail:t,bubbles:!0,composed:!0}))}}async pasteCode(){try{this.codeValue=(await navigator.clipboard.readText()).trim(),this.codeInvalid=!1}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}replace(e){Array.isArray(this.saves)&&(this.saves=this.saves.map(t=>t.id===e.id?e:t))}errorText(e,t){return T(e===`rejected`?t?`saved_games.error.name_not_shareable`:`saved_games.error.name_invalid`:e===`not_found`?`saved_games.error.not_found`:`saved_games.error.request_failed`)}async run(e,t,n){this.pendingId=e.id,this.rowError=null;try{let r=await t();return typeof r==`string`?(this.rowError={id:e.id,message:this.errorText(r,n)},!1):(this.replace(r),!0)}finally{this.pendingId=null}}async toggleShared(e){let t=!e.public;await this.run(e,()=>D(e.id,{public:t}),t)&&t&&await this.copyLink(e.id)}async copyLink(t){try{await e(Ae(t)),i(T(`saved_games.link_copied`),`green`)}catch{i(T(`saved_games.error.copy_failed`),`red`)}}startRename(e){this.renamingId=e.id,this.renameValue=e.name,this.rowError=null}async submitRename(e){let t=this.renameValue.trim();if(t===``||t===e.name){this.renamingId=null;return}await this.run(e,()=>this.signedIn?D(e.id,{name:t}):E.rename(e.id,t),e.public)&&(this.renamingId=null)}async deleteSave(e){if(await r(T(`saved_games.delete_confirm`,{name:e.name}))){this.pendingId=e.id,this.rowError=null;try{let t=await(this.signedIn?he(e.id):E.remove(e.id));if(t===!0||t===`not_found`){Array.isArray(this.saves)&&(this.saves=this.saves.filter(t=>t.id!==e.id));return}this.rowError={id:e.id,message:this.errorText(t,!1)}}finally{this.pendingId=null}}}details(e){return[se(e.map)??e.map,_e(e.tick/10),new Date(e.createdAt).toLocaleDateString()].join(` · `)}button(e,t,n={}){return u`<button
      type="button"
      class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${n.primary?`bg-blue-600 hover:bg-blue-500 text-[#fff]`:`bg-white/5 hover:bg-white/10 text-white/80 border border-white/10`}"
      data-action=${n.attr??``}
      ?disabled=${n.disabled??!1}
      @click=${t}
    >
      ${e}
    </button>`}renderCodeForm(){return u`<form class="flex flex-col gap-1" @submit=${this.openCode}>
      <div class="flex gap-2">
        <input
          type="text"
          class="flex-1 min-w-0 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
          placeholder=${T(`saved_games.code_placeholder`)}
          aria-label=${T(`saved_games.code_placeholder`)}
          data-save-code
          aria-invalid=${this.codeInvalid?`true`:`false`}
          aria-errormessage=${this.codeInvalid?`saved-game-code-error`:j}
          .value=${this.codeValue}
          @input=${e=>{this.codeValue=e.target.value,this.codeInvalid=!1}}
        />
        ${this.button(T(`common.paste`),()=>void this.pasteCode(),{attr:`paste-code`})}
        ${this.button(T(`saved_games.open`),()=>this.openCode(),{primary:!0,disabled:this.codeValue.trim()===``,attr:`open-code`})}
      </div>
      ${this.codeInvalid?u`<div
              id="saved-game-code-error"
              class="text-xs text-red-400"
              data-code-error
            >
              ${T(`saved_games.error.code_invalid`)}
            </div>`:null}
    </form>`}renderShared(){let e=this.shared;if(e===null)return null;let t;return t=e===`loading`?u`<div class="text-sm text-white/50">
        ${T(`saved_games.loading`)}
      </div>`:typeof e==`string`?u`<div class="text-sm text-red-400" data-shared-error>
        ${T(e===`not_found`?`saved_games.error.shared_not_found`:`saved_games.error.request_failed`)}
      </div>`:u`<div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${e.name}</div>
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(T(`saved_games.play`),()=>this.load(e.id,!0),{primary:!0,disabled:this.busy,attr:`play-shared`})}
      </div>`,u`<div
      class="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4"
      data-shared-save
    >
      <div
        class="mb-2 text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
      >
        ${T(`saved_games.shared_title`)}
      </div>
      ${t}
    </div>`}renderRow(e){let t=this.pendingId===e.id,n=this.renamingId===e.id,r=this.rowError?.id===e.id?this.rowError.message:null;return u`<li
      class="flex flex-col gap-2 rounded-lg bg-white/5 border border-white/10 p-3"
      data-save-id=${e.id}
    >
      <div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          ${n?u`<input
                  class="w-full rounded-md bg-black/30 border border-white/20 px-2 py-1 text-sm text-white"
                  maxlength="64"
                  aria-label=${T(`saved_games.rename`)}
                  .value=${this.renameValue}
                  @input=${e=>this.renameValue=e.target.value}
                  @keydown=${t=>{t.key===`Enter`&&this.submitRename(e),t.key===`Escape`&&(t.stopPropagation(),this.renamingId=null)}}
                />`:u`<div class="flex items-center gap-2">
                  <span class="font-semibold text-white truncate"
                    >${e.name}</span
                  >
                  ${`auto`in e&&e.auto?u`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/70"
                          data-auto-save
                          >${T(`saved_games.auto_badge`)}</span
                        >`:null}
                  ${e.public?u`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-300"
                          >${T(`saved_games.shared_badge`)}</span
                        >`:null}
                </div>`}
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(T(`saved_games.play`),()=>this.load(e.id,!1),{primary:!0,disabled:this.busy||t,attr:`play`})}
      </div>
      <div class="flex flex-wrap gap-2">
        ${n?u`${this.button(T(`saved_games.rename_save`),()=>void this.submitRename(e),{disabled:t,attr:`rename-save`})}
              ${this.button(T(`common.cancel`),()=>this.renamingId=null,{disabled:t})}`:this.button(T(`saved_games.rename`),()=>this.startRename(e),{disabled:t,attr:`rename`})}
        ${this.signedIn?this.button(T(e.public?`saved_games.unshare`:`saved_games.share`),()=>void this.toggleShared(e),{disabled:t,attr:`toggle-share`}):null}
        ${e.public?this.button(T(`saved_games.copy_link`),()=>void this.copyLink(e.id),{attr:`copy-link`}):null}
        ${this.button(T(`saved_games.delete`),()=>void this.deleteSave(e),{disabled:t,attr:`delete`})}
      </div>
      ${r===null?null:u`<div class="text-xs text-red-400" data-row-error>
              ${r}
            </div>`}
    </li>`}renderOwn(){let e=this.saves,t;return t=e===`loading`?u`<div class="text-sm text-white/50">
        ${T(`saved_games.loading`)}
      </div>`:e===`error`?u`<div class="text-sm text-red-400">
        ${T(`saved_games.error.list_failed`)}
      </div>`:e.length===0?u`<div class="text-sm text-white/50" data-saves-empty>
        ${T(`saved_games.empty`)}
      </div>`:u`<ul class="flex flex-col gap-2">
        ${e.map(e=>this.renderRow(e))}
      </ul>`,u`<div data-own-saves>${t}</div>`}render(){let e=this.expanded;return u`<div class="w-full">
      <button
        type="button"
        aria-expanded=${e}
        data-saved-games-toggle
        @click=${this.toggle}
        class="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 active:scale-[0.99] ${e?`bg-malibu-blue/20 border-malibu-blue/50`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`}"
      >
        <of-icon
          name="chevron-right"
          size="13"
          class="transition-transform duration-200 ${e?`rotate-90`:``}"
        ></of-icon>
        ${T(`saved_games.title`)}
      </button>
      ${e?u`<div class="mt-4 flex flex-col gap-4">
              ${c()?null:this.renderCodeForm()}${this.renderShared()}${this.renderOwn()}
            </div>`:null}
    </div>`}};A([s({type:Boolean})],W.prototype,`signedIn`,void 0),A([s({attribute:!1})],W.prototype,`sharedId`,void 0),A([s({type:Boolean})],W.prototype,`busy`,void 0),A([g()],W.prototype,`expanded`,void 0),A([g()],W.prototype,`saves`,void 0),A([g()],W.prototype,`shared`,void 0),A([g()],W.prototype,`renamingId`,void 0),A([g()],W.prototype,`renameValue`,void 0),A([g()],W.prototype,`pendingId`,void 0),A([g()],W.prototype,`rowError`,void 0),A([g()],W.prototype,`codeValue`,void 0),A([g()],W.prototype,`codeInvalid`,void 0),W=A([d(`saved-games-panel`)],W);var G=15e3,K=6e4;function q(e,t,n){let r,i=new Promise(e=>{r=setTimeout(()=>e(n()),t)});return Promise.race([e,i]).finally(()=>clearTimeout(r))}var J=class extends Error{constructor(e){super(e),this.messageKey=e}},je=[k.City,k.DefensePost,k.Factory,k.SAMLauncher,k.HydrogenBomb,k.MIRV],Me=125e3,Y={selectedMap:N,selectedDifficulty:m.Medium,bots:0,infiniteGold:!1,infiniteTroops:!1,compactMap:!1,maxTimer:!1,maxTimerValue:void 0,instantBuild:!1,randomSpawn:!1,crowdControl:!1,useRandomMap:!1,gameMode:C.FFA,teamCount:2,goldMultiplier:!1,goldMultiplierValue:void 0,startingGold:!1,startingGoldValue:void 0,disabledUnits:[],customAlliances:!1,customAllianceMinutes:void 0,waterNukes:!1,worldEvents:!1,doomsdayClock:!1,doomsdayClockSpeed:`normal`,overtime:!0,overtimeStartMinutes:50};function X(){return new O().tutorialDismissed()?Y.selectedDifficulty:m.Easy}var Z=null,Q=null;async function Ne(){return Z||(Q??=(async()=>{let e=new Set,t=!1;return await Promise.all(ae.map(async n=>{try{(await S.getMapData(n.type).manifest()).nations.length>0&&e.add(n.type)}catch{t=!0}})),t?(Q=null,null):(Z=e,e)})(),Q)}var $=class extends ye{constructor(...e){super(...e),this.routerName=`single-player`,this.selectedMap=Y.selectedMap,this.selectedDifficulty=X(),this.nations=0,this.defaultNationCount=0,this.bots=Y.bots,this.infiniteGold=Y.infiniteGold,this.infiniteTroops=Y.infiniteTroops,this.compactMap=Y.compactMap,this.maxTimer=Y.maxTimer,this.maxTimerValue=Y.maxTimerValue,this.instantBuild=Y.instantBuild,this.randomSpawn=Y.randomSpawn,this.crowdControl=Y.crowdControl,this.crowdControlConnected=y().isConnected(),this.stopWatchingCrowdControl=null,this.useRandomMap=Y.useRandomMap,this.gameMode=Y.gameMode,this.teamCount=Y.teamCount,this.showAchievements=!1,this.mapWins=new Map,this.eligibleMaps=null,this.userMeResponse=!1,this.goldMultiplier=Y.goldMultiplier,this.goldMultiplierValue=Y.goldMultiplierValue,this.startingGold=Y.startingGold,this.startingGoldValue=Y.startingGoldValue,this.disabledUnits=[...Y.disabledUnits],this.customAlliances=Y.customAlliances,this.customAllianceMinutes=Y.customAllianceMinutes,this.waterNukes=Y.waterNukes,this.worldEvents=Y.worldEvents,this.doomsdayClock=Y.doomsdayClock,this.doomsdayClockSpeed=Y.doomsdayClockSpeed,this.overtime=Y.overtime,this.overtimeStartMinutes=Y.overtimeStartMinutes,this.starting=!1,this.sharedSaveId=null,this.scenarioSelection=null,this.customMap=null,this.customMapPick=0,this.startAttempt=0,this.overlayAttempt=0,this.mapLoader=S,this.userSettings=new O,this.lobbyPresets=[],this.selectedPresetName=``,this.toggleAchievements=()=>{this.showAchievements=!this.showAchievements,this.showAchievements&&this.ensureEligibleMaps()},this.handleUserMeResponse=e=>{this.userMeResponse=e.detail,F(e.detail)||(this.scenarioSelection=null,this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount())),this.applyAchievements(e.detail)},this.handlePresetSelect=e=>{this.selectedPresetName=e.detail},this.handlePresetLoad=async e=>{let t=e.detail,n=this.lobbyPresets.find(e=>e.name.toLowerCase()===t.toLowerCase());n&&(await this.importPresetConfig(n.config),this.selectedPresetName=n.name,i(T(`lobby_config.preset.loaded`),`green`))},this.handlePresetSave=e=>{if(this.customMap!==null){i(T(`lobby_config.preset.no_custom_map`),`red`);return}let t=e.detail,n=de(t,this.exportPresetConfig(),this.userSettings);if(!n){i(T(`lobby_config.preset.save_failed`),`red`);return}this.lobbyPresets=n;let r=n.find(e=>e.name.toLowerCase()===t.trim().toLowerCase());this.selectedPresetName=r?r.name:t.trim(),i(T(`lobby_config.preset.saved`),`green`)},this.handlePresetDelete=e=>{let t=e.detail,n=oe(t,this.userSettings);if(!n){i(T(`lobby_config.preset.delete_failed`),`red`);return}this.lobbyPresets=n,this.selectedPresetName.toLowerCase()===t.toLowerCase()&&(this.selectedPresetName=``),i(T(`lobby_config.preset.deleted`),`green`)},this.handleConfigRandomMapSelected=()=>{this.handleSelectRandomMap()},this.closeCount=0,this.openBrowser=e=>{let t=e.detail,n=this.closeCount;pe(`scenario-browser-modal`,()=>{n===this.closeCount&&this.querySelector(`scenario-browser-picker`)?.open({tab:t})})},this.handleBrowserPick=e=>{e.detail.kind===`map`&&this.querySelector(`game-config-settings`)?.showCustomMap(),this.applyBrowserPick(e.detail)},this.handleCustomMapPick=e=>this.pickCustomMap(e.detail),this.handleConfigMapSelected=e=>{let t=e;this.handleMapSelection(t.detail.map)},this.handleConfigDifficultySelected=e=>{let t=e;this.handleDifficultySelection(t.detail.difficulty)},this.handleConfigDoomsdayClockSpeedSelected=e=>{let t=e;this.doomsdayClockSpeed=t.detail.speed},this.handleConfigGameModeSelected=e=>{let t=e;this.handleGameModeSelection(t.detail.mode)},this.handleConfigTeamCountSelected=e=>{let t=e;this.handleTeamCountSelection(t.detail.count)},this.handleConfigOptionToggleChanged=e=>{let{labelKey:t,checked:n}=e.detail;switch(t){case`game_settings.instant_build`:this.instantBuild=n;break;case`game_settings.random_spawn`:this.randomSpawn=n;break;case`game_settings.crowd_control`:this.crowdControl=n;break;case`game_settings.infinite_gold`:this.infiniteGold=n;break;case`game_settings.infinite_troops`:this.infiniteTroops=n;break;case`game_settings.compact_map`:this.handleCompactMapChange(n);break;case`game_settings.water_nukes`:this.waterNukes=n;break;case`game_settings.world_events`:this.worldEvents=n;break;case`game_settings.doomsday_clock`:this.doomsdayClock=n;break;default:break}},this.handleConfigUnitToggleChanged=e=>{let{unit:t,checked:n}=e.detail;this.disabledUnits=Ee(this.disabledUnits,t,n)},this.handleBotsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>1e3||(this.bots=t)},this.handleNationsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>400||(this.nations=t)},this.handleMaxTimerToggle=(e,t)=>{this.maxTimer=e,this.maxTimerValue=V(t)},this.handleGoldMultiplierToggle=(e,t)=>{this.goldMultiplier=e,this.goldMultiplierValue=V(t)},this.handleStartingGoldToggle=(e,t)=>{this.startingGold=e,this.startingGoldValue=V(t)},this.handleCustomAlliancesToggle=(e,t)=>{this.customAlliances=e,this.customAllianceMinutes=V(t)},this.handleOvertimeToggle=(e,t)=>{this.overtime=e,this.overtimeStartMinutes=V(t)},this.handleOvertimeMinutesKeyDown=e=>{L(e,[`-`,`+`,`e`])},this.handleOvertimeMinutesInput=e=>{let t=e.target,n=B(t,{min:1,max:120,stripPattern:/[e+-]/gi});n!==void 0&&(this.overtimeStartMinutes=n)},this.handleCustomAllianceMinutesKeyDown=e=>{L(e,[`-`,`+`,`e`])},this.handleCustomAllianceMinutesInput=e=>{let t=e.target,n=B(t,{min:0,max:15});n!==void 0&&(this.customAllianceMinutes=n)},this.handleMaxTimerValueKeyDown=e=>{L(e,[`-`,`+`,`e`])},this.handleMaxTimerValueChanges=e=>{let t=e.target,n=B(t,{min:1,max:120,stripPattern:/[e+-]/gi});this.maxTimerValue=n},this.handleGoldMultiplierValueKeyDown=e=>{L(e,[`+`,`-`,`e`,`E`])},this.handleGoldMultiplierValueChanges=e=>{let t=e.target,n=z(t,{min:.1,max:1e3});n===void 0?(this.goldMultiplierValue=void 0,t.value=``):this.goldMultiplierValue=n},this.handleStartingGoldValueKeyDown=e=>{L(e,[`-`,`+`,`e`,`E`])},this.handleStartingGoldValueChanges=e=>{let t=e.target,n=z(t,{min:.1,max:1e3});n===void 0?(this.startingGoldValue=void 0,t.value=``):this.startingGoldValue=n},this.handleLoadSavedGame=e=>{let{id:t,shared:n,local:r}=e.detail;this.startSavedGame(t,n,r)},this.handleScenarioSelection=e=>{e.currentTarget.isConnected&&(this.scenarioSelection=e.detail,this.scenarioSelection!==null&&this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount()))},this.handleStart=()=>{let e=this.scenarioSelection;e!==`pending`&&(e===null?this.startGame():this.startScenario(e.bundle,e.nationID))}}connectedCallback(){super.connectedCallback(),this.stopWatchingCrowdControl=y().onChange(()=>{this.crowdControlConnected=y().isConnected()}),this.lobbyPresets=this.userSettings.getLobbyPresets(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse);let e=re();e!==null&&(this.userMeResponse=e.response,this.applyAchievements(e.response)),this.loadNationCount()}disconnectedCallback(){this.stopWatchingCrowdControl?.(),this.stopWatchingCrowdControl=null,document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}async ensureEligibleMaps(){if(this.eligibleMaps)return;let e=await Ne();e&&(this.eligibleMaps=e)}medalCounts(){let e={[m.Easy]:0,[m.Medium]:0,[m.Hard]:0,[m.Impossible]:0};if(!this.eligibleMaps)return e;for(let[t,n]of this.mapWins)if(this.eligibleMaps.has(t))for(let t of n)e[t]++;return e}renderNotLoggedInBanner(){return u``}applyAchievements(e){if(!e){this.mapWins=new Map;return}let n=e.player.achievements.singleplayerMap,r=new Map;for(let e of n){let{mapName:n,difficulty:i}=e??{},a=typeof n==`string`&&Object.values(t).includes(n),o=typeof i==`string`&&Object.values(m).includes(i);if(!a||!o)continue;let s=n,c=r.get(s)??new Set;c.add(i),r.set(s,c)}this.mapWins=r}renderHeaderSlot(){let e=w(this.userMeResponse);return ve({title:T(`main.solo`)||`Solo`,onBack:()=>this.close(),ariaLabel:T(`common.back`),rightContent:u`<div class="flex flex-wrap items-center gap-2">
          ${c()?j:u`<lobby-preset-controls
                  .presets=${this.lobbyPresets}
                  .selectedName=${this.selectedPresetName}
                  @preset-select=${this.handlePresetSelect}
                  @preset-load=${this.handlePresetLoad}
                  @preset-save=${this.handlePresetSave}
                  @preset-delete=${this.handlePresetDelete}
                ></lobby-preset-controls>`}
          ${e?u`<button
                  @click=${this.toggleAchievements}
                  class="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all shrink-0 ${this.showAchievements?`bg-yellow-500/10 border-yellow-500/30 text-yellow-400`:`text-white/60`}"
                >
                  <img
                    src=${ue(`images/MedalIconWhite.svg`)}
                    class="w-4 h-4 opacity-80 shrink-0"
                    style="${this.showAchievements?``:`filter: grayscale(1);`}"
                  />
                  <span
                    class="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                    >${T(`single_modal.toggle_achievements`)}</span
                  >
                </button>`:this.renderNotLoggedInBanner()}
        </div>
        ${e&&this.showAchievements?this.renderMedalOverview():null}`})}renderMedalOverview(){let e=this.medalCounts(),t=this.eligibleMaps?.size??null;return u`<div class="basis-full w-full">
      <div
        class="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 rounded-xl border border-yellow-500/20 bg-yellow-500/5"
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-yellow-400/80 shrink-0"
        >
          ${T(`single_modal.medals_earned`)}
        </span>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          ${I.map(t=>this.renderMedalStat(t,e[t]))}
        </div>
        <span
          class="ml-auto text-[11px] font-semibold uppercase tracking-wider text-white/40 shrink-0"
        >
          ${T(`single_modal.medals_of_maps`,{total:t??`…`})}
        </span>
      </div>
    </div>`}renderMedalStat(e,t){return u`<div
      class="flex items-center gap-1.5"
      title=${T(`difficulty.${e.toLowerCase()}`)}
    >
      ${we(e,`w-4 h-4`)}
      <span class="text-xs font-medium text-white/50 hidden sm:inline"
        >${T(`difficulty.${e.toLowerCase()}`)}</span
      >
      <span class="text-sm font-bold text-white tabular-nums">${t}</span>
    </div>`}render(){return u`${super.render()}
      <scenario-browser-picker
        @browser-pick=${this.handleBrowserPick}
      ></scenario-browser-picker>`}renderBody(){let e=c(),t=u`<toggle-input-card
      .labelKey=${`game_settings.max_timer`}
      .checked=${this.maxTimer}
      .inputId=${`end-timer-value`}
      .inputMin=${1}
      .inputMax=${120}
      .inputValue=${this.maxTimerValue}
      .inputAriaLabel=${T(`game_settings.max_timer`)}
      .inputPlaceholder=${T(`game_settings.mins_placeholder`)}
      .defaultInputValue=${30}
      .minValidOnEnable=${1}
      .onToggle=${this.handleMaxTimerToggle}
      .onInput=${this.handleMaxTimerValueChanges}
      .onKeyDown=${this.handleMaxTimerValueKeyDown}
    ></toggle-input-card>`,n=[...e?[]:[t],u`<toggle-input-card
        .labelKey=${`game_settings.gold_multiplier`}
        .checked=${this.goldMultiplier}
        .inputId=${`gold-multiplier-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.goldMultiplierValue}
        .inputAriaLabel=${T(`game_settings.gold_multiplier`)}
        .inputPlaceholder=${`2.0x`}
        .defaultInputValue=${2}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleGoldMultiplierToggle}
        .onChange=${this.handleGoldMultiplierValueChanges}
        .onKeyDown=${this.handleGoldMultiplierValueKeyDown}
      ></toggle-input-card>`,u`<toggle-input-card
        .labelKey=${`game_settings.starting_gold`}
        .checked=${this.startingGold}
        .inputId=${`starting-gold-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.startingGoldValue}
        .inputAriaLabel=${T(`game_settings.starting_gold`)}
        .inputPlaceholder=${`5`}
        .defaultInputValue=${5}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleStartingGoldToggle}
        .onChange=${this.handleStartingGoldValueChanges}
        .onKeyDown=${this.handleStartingGoldValueKeyDown}
      ></toggle-input-card>`,u`<toggle-input-card
        .labelKey=${`game_settings.overtime`}
        .checked=${this.overtime}
        .inputMin=${1}
        .inputMax=${120}
        .inputStep=${1}
        .inputValue=${this.overtimeStartMinutes}
        .inputAriaLabel=${T(`game_settings.overtime`)}
        .inputPlaceholder=${T(`game_settings.mins_placeholder`)}
        .defaultInputValue=${30}
        .minValidOnEnable=${1}
        .onToggle=${this.handleOvertimeToggle}
        .onInput=${this.handleOvertimeMinutesInput}
        .onKeyDown=${this.handleOvertimeMinutesKeyDown}
      ></toggle-input-card>`];return u`
      <div class="flex flex-col h-full">
        <div
          class="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-6 pt-4 pb-6 mx-auto w-full max-w-5xl"
        >
          <saved-games-panel
            class="block mb-6"
            .signedIn=${w(this.userMeResponse)}
            .sharedId=${this.sharedSaveId}
            .busy=${this.starting}
            @load-saved-game=${this.handleLoadSavedGame}
            @open-shared-save=${e=>this.sharedSaveId=e.detail}
          ></saved-games-panel>
          ${F(this.userMeResponse)?u`<scenario-picker-panel
                  class="block mb-6"
                  .busy=${this.starting}
                  @scenario-selection=${this.handleScenarioSelection}
                  @open-scenario-browser=${this.openBrowser}
                ></scenario-picker-panel>`:null}
          <game-config-settings
            class="block"
            .sectionGapClass=${`space-y-6`}
            .settings=${{map:{selected:this.customMap===null?this.selectedMap:a,useRandom:this.useRandomMap,showMedals:this.showAchievements,mapWins:this.mapWins,customTab:F(this.userMeResponse)?u`<custom-map-list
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
          ${w(this.userMeResponse)&&this.scenarioSelection===null&&this.hasOptionsChanged()?u`<div
                  class="mb-4 px-4 py-3 rounded-xl bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-wider text-center"
                >
                  ${T(`single_modal.options_changed_no_achievements`)}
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
    `}hasOptionsChanged(){return this.nations!==this.defaultNationCount||this.bots!==Y.bots||this.infiniteGold!==Y.infiniteGold||this.infiniteTroops!==Y.infiniteTroops||this.compactMap!==Y.compactMap||this.maxTimer!==Y.maxTimer||this.instantBuild!==Y.instantBuild||this.randomSpawn!==Y.randomSpawn||this.crowdControl!==Y.crowdControl||this.gameMode!==Y.gameMode||this.goldMultiplier!==Y.goldMultiplier||this.startingGold!==Y.startingGold||this.customAlliances!==Y.customAlliances||this.customAllianceMinutes!==Y.customAllianceMinutes||this.waterNukes!==Y.waterNukes||this.worldEvents!==Y.worldEvents||this.doomsdayClock!==Y.doomsdayClock||this.doomsdayClock&&this.doomsdayClockSpeed!==Y.doomsdayClockSpeed||this.overtime!==Y.overtime||this.disabledUnits.length>0}onClose(){if(this.closeCount++,this.startAttempt++,this.overlayAttempt!==0){this.overlayAttempt=0;let e=document.querySelector(`game-starting-modal`);e instanceof b&&e.hide()}this.sharedSaveId=null,this.scenarioSelection=null;let e=this.querySelector(`scenario-browser-picker`);e?.isOpen?.()&&e.close(),this.querySelector(`scenario-picker-panel`)?.reset(),this.resetOptions()}async startTutorial(){x(),!this.starting&&await this.launch(async({resolvedName:e,cosmetics:r},i)=>{let a=h();return{gameID:a,gameStartInfo:{gameID:a,players:[{clientID:p(),username:this.playedName(e,r.flag),clanTag:this.resolveClanTag(i,C.FFA),cosmetics:r,nation:M(r.flag)}],config:{gameMap:t.Tutorial,gameMapSize:n.Normal,gameType:f.Singleplayer,gameMode:C.FFA,difficulty:m.Easy,bots:0,nations:`default`,infiniteGold:!1,donateGold:!1,donateTroops:!1,infiniteTroops:!1,instantBuild:!1,randomSpawn:!1,disableAlliances:!0,disabledUnits:je,startingGold:75e4,tutorial:!0},lobbyCreatedAt:Date.now()},source:`singleplayer`}})}async startSoloWithGuide(){x(),this.resetOptions(),this.selectedDifficulty=m.Easy,await this.loadNationCount(),new O().setTutorialDismissed(!1),await this.startGame()}resetOptions(){this.starting=!1,this.selectedPresetName=``,this.selectedMap=Y.selectedMap,this.clearCustomMap(),this.selectedDifficulty=X(),this.gameMode=Y.gameMode,this.useRandomMap=Y.useRandomMap,this.bots=Y.bots,this.nations=0,this.defaultNationCount=0,this.infiniteGold=Y.infiniteGold,this.infiniteTroops=Y.infiniteTroops,this.compactMap=Y.compactMap,this.maxTimer=Y.maxTimer,this.maxTimerValue=Y.maxTimerValue,this.instantBuild=Y.instantBuild,this.randomSpawn=Y.randomSpawn,this.crowdControl=Y.crowdControl,this.teamCount=Y.teamCount,this.disabledUnits=[...Y.disabledUnits],this.goldMultiplier=Y.goldMultiplier,this.goldMultiplierValue=Y.goldMultiplierValue,this.startingGold=Y.startingGold,this.startingGoldValue=Y.startingGoldValue,this.customAlliances=Y.customAlliances,this.customAllianceMinutes=Y.customAllianceMinutes,this.waterNukes=Y.waterNukes,this.worldEvents=Y.worldEvents,this.doomsdayClock=Y.doomsdayClock,this.doomsdayClockSpeed=Y.doomsdayClockSpeed,this.overtime=Y.overtime,this.overtimeStartMinutes=Y.overtimeStartMinutes}onOpen(e){this.crowdControlConnected=y().isConnected(),this.lobbyPresets=this.userSettings.getLobbyPresets();let t=e?.save;this.sharedSaveId=typeof t==`string`?U(t):null,this.querySelector(`saved-games-panel`)?.refresh(),this.loadNationCount();let n=ne(e);n!==null&&this.applyBrowserPick(n),x()}exportPresetConfig(){return{gameMap:this.selectedMap,useRandomMap:this.useRandomMap,compactMap:this.compactMap,difficulty:this.selectedDifficulty,gameMode:this.gameMode,teamCount:this.teamCount,bots:this.bots,nations:R(this.nations,this.defaultNationCount),infiniteGold:this.infiniteGold,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,maxTimer:this.maxTimer,maxTimerValue:this.maxTimerValue,disabledUnits:[...this.disabledUnits],goldMultiplier:this.goldMultiplier,goldMultiplierValue:this.goldMultiplierValue,startingGold:this.startingGold,startingGoldValue:this.startingGoldValue,customAlliances:this.customAlliances,customAllianceMinutes:this.customAllianceMinutes,waterNukes:this.waterNukes,worldEvents:this.worldEvents,doomsdayClock:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed,overtime:this.overtime,overtimeStartMinutes:this.overtimeStartMinutes}}async importPresetConfig(e){this.clearCustomMap(),this.useRandomMap=!1,this.selectedMap=be.includes(e.gameMap)?e.gameMap:N,this.compactMap=e.compactMap??!1,this.selectedDifficulty=e.difficulty,this.gameMode=e.gameMode,this.teamCount=e.teamCount,this.bots=e.bots,this.infiniteGold=e.infiniteGold??!1,this.infiniteTroops=e.infiniteTroops??!1,this.instantBuild=e.instantBuild??!1,this.randomSpawn=e.randomSpawn??!1,this.maxTimer=e.maxTimer??!1,this.maxTimerValue=e.maxTimerValue,this.disabledUnits=e.disabledUnits?[...e.disabledUnits]:[],this.goldMultiplier=e.goldMultiplier??!1,this.goldMultiplierValue=e.goldMultiplierValue,this.startingGold=e.startingGold??!1,this.startingGoldValue=e.startingGoldValue,this.customAlliances=e.customAlliances??!1,this.customAllianceMinutes=e.customAllianceMinutes,this.waterNukes=e.waterNukes??!1,this.worldEvents=e.worldEvents??Y.worldEvents,this.doomsdayClock=e.doomsdayClock??!1,this.doomsdayClockSpeed=e.doomsdayClockSpeed??`normal`,this.overtime=e.overtime??Y.overtime,this.overtimeStartMinutes=e.overtimeStartMinutes,await this.loadNationCount(),e.nations!==void 0&&(this.nations=Te(e.nations,this.defaultNationCount))}handleSelectRandomMap(){this.clearCustomMap(),this.useRandomMap=!0,this.selectedMap=Oe(),this.loadNationCount()}handleMapSelection(e){this.clearCustomMap(),this.selectedMap=e,this.useRandomMap=!1,this.loadNationCount()}clearCustomMap(){this.customMapPick++,this.customMap=null}customMapReady(){return this.customMap===null||typeof this.customMap.download!=`string`}applyBrowserPick(e){e.kind===`map`?this.pickCustomMap(e.entry):this.updateComplete.then(()=>this.querySelector(`scenario-picker-panel`)?.preselect(e.entry))}async pickCustomMap(e){if(this.starting)return;let t=++this.customMapPick;this.querySelector(`scenario-picker-panel`)?.reset(),this.useRandomMap=!1,this.customMap={entry:e,download:`loading`};let n=await Ce(e.id);t===this.customMapPick&&(this.customMap={entry:e,download:n},typeof n!=`string`&&this.setNationCount(n.bundle.files.manifest.nations.length))}handleDifficultySelection(e){this.selectedDifficulty=e}handleCompactMapChange(e){this.compactMap=e,this.bots=ke(this.bots,e),this.nations=De(this.nations,this.defaultNationCount,e)}getEndTimerInput(){return this.renderRoot.querySelector(`#end-timer-value`)??this.querySelector(`#end-timer-value`)}handleGameModeSelection(e){this.gameMode=e}handleTeamCountSelection(e){this.teamCount=e}async resolveNameAndCosmetics(e){let t=()=>e?.resolvedName()??l();return await q((async()=>{await e?.whenSeeded();let t=e?.rerollIfAnonymized()??l(),n=new O().anonymizeToggle();return{resolvedName:t,cosmetics:await o({verified:t.verified,anonymized:n})}})(),G,()=>{console.warn(`Start preparation exceeded its deadline; starting on defaults`);let e=t();return{resolvedName:e,cosmetics:e.verified?{verified:!0}:{}}})}awaitMidgameAd(){return q(ie.requestMidgameAd(),K,()=>{console.warn(`Midgame ad never signalled completion; starting anyway`)})}playedName(e,t){return(e.source===`generated`||ee(e.name)?me(M(t)):null)??e.name}resolveClanTag(e,t){return this.userSettings.anonymizeToggle()&&(t===C.FFA||this.userSettings.anonymizeHideClanTagInTeams())?null:e?.getClanTag()??null}async startGame(){if(this.starting)return;let e;if(this.maxTimer){if(!this.maxTimerValue||this.maxTimerValue<=0){console.error(`Max timer is enabled but no valid value is set`),await v(T(`single_modal.max_timer_invalid`)||`Please enter a valid max timer value (1-120 minutes)`);let e=this.getEndTimerInput();e&&(e.focus(),e.select());return}e=Math.max(1,Math.min(120,this.maxTimerValue))}let r=this.customMap?.download,i=r===void 0||typeof r==`string`?null:r,o=i===null?void 0:()=>P(i.bundle);await this.launch(async({resolvedName:r,cosmetics:o},s)=>{console.log(i===null?`Starting single player game with map: ${t[this.selectedMap]}${this.useRandomMap?` (Randomly selected)`:``}`:`Starting single player game on custom map ${i.customMap.id} v${i.customMap.version}`);let c=p(),l=h();return{gameID:l,gameStartInfo:{gameID:l,players:[{clientID:c,username:this.playedName(r,o.flag),clanTag:this.resolveClanTag(s,this.gameMode),cosmetics:o,nation:M(o.flag)}],config:{...i===null?{gameMap:this.selectedMap}:{gameMap:a,customMap:i.customMap},gameMapSize:this.compactMap?n.Compact:n.Normal,gameType:f.Singleplayer,gameMode:this.gameMode,playerTeams:this.teamCount,difficulty:this.selectedDifficulty,maxTimerValue:e,bots:this.bots,infiniteGold:this.infiniteGold,donateGold:this.gameMode===C.Team,donateTroops:this.gameMode===C.Team,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,...this.crowdControl?{crowdControl:!0}:{},disabledUnits:this.disabledUnits.filter(e=>Object.values(k).includes(e)),nations:R(this.nations,this.defaultNationCount),...this.goldMultiplier&&this.goldMultiplierValue?{goldMultiplier:this.goldMultiplierValue}:{},...this.startingGold&&this.startingGoldValue!==void 0?{startingGold:Math.round(this.startingGoldValue*1e6)}:{humanStartingGold:Me},...this.customAlliances?{customAllianceDuration:this.customAllianceMinutes??0}:{},...this.waterNukes?{waterNukes:!0}:{},...this.worldEvents?{}:{worldEvents:!1},...this.doomsdayClock?{doomsdayClock:{enabled:!0,speed:this.doomsdayClockSpeed}}:{},overtime:this.overtime?{enabled:!0,startMinutes:this.overtimeStartMinutes??50}:{enabled:!1},winThresholdTenths:250},lobbyCreatedAt:Date.now()},source:`singleplayer`}},o)}resumeLocalSave(e){return this.startSavedGame(e,!1,!0)}startPcTest(){return this.startFromSnapshot(`the PC test`,async()=>{let{loadPcTestGame:e}=await _(async()=>{let{loadPcTestGame:e}=await import(`./PcTest-Ckdc9Mz2.js`);return{loadPcTestGame:e}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url);return{snapshot:await e().catch(e=>{throw console.warn(`Failed to download the test's game`,e),new J(`saved_games.error.download_failed`)}),pcTest:!0}})}startSavedGame(e,t,n=!1){return this.startFromSnapshot(`saved game ${e}`,async()=>{let r=n?await E.load(e):await ce(e,t);if(typeof r==`string`)throw new J(r===`not_found`?`saved_games.error.not_found`:`saved_games.error.download_failed`);return{snapshot:r,autosaveID:n&&(await E.find(e))?.auto?e:void 0}})}async startFromSnapshot(e,t){if(!this.starting)try{await this.launch(async({resolvedName:n,cosmetics:r},i)=>{let a=await t(),{readSnapshotHeader:o}=await _(async()=>{let{readSnapshotHeader:e}=await import(`./WorkerClient-BWLntR-0.js`).then(e=>e.r);return{readSnapshotHeader:e}},__vite__mapDeps([7,1,2,3,4]),import.meta.url),s;try{s=await o(a.snapshot)}catch(e){throw console.warn(`Saved game is not a snapshot this build reads`,e),new J(`saved_games.error.unreadable`)}let c=s.humans[0];if(s.gameConfig.gameType!==f.Singleplayer||s.humans.length!==1)throw new J(`saved_games.error.not_singleplayer`);console.log(`Resuming ${e} on ${s.gameConfig.gameMap} at tick ${s.tick}`);let l=h();return{gameID:l,gameStartInfo:{gameID:l,players:[{clientID:c.clientID,username:this.playedName(n,r.flag),clanTag:this.resolveClanTag(i,s.gameConfig.gameMode),cosmetics:r}],config:s.gameConfig,lobbyCreatedAt:Date.now()},...a,source:`singleplayer`}})}catch(e){e instanceof J||console.error(`Failed to start the saved game`,e),await v(T(e instanceof J?e.messageKey:`saved_games.error.load_failed`))}}async startScenario(e,t){if(this.starting)return;let n=this.startAttempt+1;try{await this.launch(async({resolvedName:n,cosmetics:r},i)=>{let{scenarioBundleGameStart:a}=await _(async()=>{let{scenarioBundleGameStart:e}=await import(`./ScenarioStart-BZKLQOdJ.js`);return{scenarioBundleGameStart:e}},__vite__mapDeps([8,1,2,3,4,9,10,7]),import.meta.url);return a(e,t,{username:this.playedName(n,r.flag),clanTag:this.resolveClanTag(i,C.FFA),cosmetics:r})},()=>P(e))}catch(e){if(console.error(`Failed to start the scenario`,e),n!==this.startAttempt)return;await v(T(e instanceof xe?Se(e.problem):`scenario_picker.error.start_failed`))}}async launch(e,t){this.starting=!0;let n=++this.startAttempt,r=document.querySelector(`game-starting-modal`),i=r instanceof b?r:null;this.overlayAttempt=n,i?.show();try{let r=document.querySelector(`username-input`),i=await this.resolveNameAndCosmetics(r);if(n!==this.startAttempt)return;let a=await e(i,r);if(n!==this.startAttempt||(await this.awaitMidgameAd(),n!==this.startAttempt))return;t?.(),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:a,bubbles:!0,composed:!0,cancelable:!0})),this.overlayAttempt=0,this.close()}finally{n===this.startAttempt&&(this.starting=!1),this.overlayAttempt===n&&(this.overlayAttempt=0,i?.hide())}}async loadNationCount(){let e=this.selectedMap;try{let t=await this.mapLoader.getMapData(e).manifest();this.selectedMap===e&&this.customMap===null&&this.setNationCount(t.nations.length)}catch(e){console.warn(`Failed to load nation count`,e)}}setNationCount(e){this.defaultNationCount=e,this.nations=this.compactMap?Math.max(0,Math.floor(e*.25)):e}};A([g()],$.prototype,`selectedMap`,void 0),A([g()],$.prototype,`selectedDifficulty`,void 0),A([g()],$.prototype,`nations`,void 0),A([g()],$.prototype,`defaultNationCount`,void 0),A([g()],$.prototype,`bots`,void 0),A([g()],$.prototype,`infiniteGold`,void 0),A([g()],$.prototype,`infiniteTroops`,void 0),A([g()],$.prototype,`compactMap`,void 0),A([g()],$.prototype,`maxTimer`,void 0),A([g()],$.prototype,`maxTimerValue`,void 0),A([g()],$.prototype,`instantBuild`,void 0),A([g()],$.prototype,`randomSpawn`,void 0),A([g()],$.prototype,`crowdControl`,void 0),A([g()],$.prototype,`crowdControlConnected`,void 0),A([g()],$.prototype,`useRandomMap`,void 0),A([g()],$.prototype,`gameMode`,void 0),A([g()],$.prototype,`teamCount`,void 0),A([g()],$.prototype,`showAchievements`,void 0),A([g()],$.prototype,`mapWins`,void 0),A([g()],$.prototype,`eligibleMaps`,void 0),A([g()],$.prototype,`userMeResponse`,void 0),A([g()],$.prototype,`goldMultiplier`,void 0),A([g()],$.prototype,`goldMultiplierValue`,void 0),A([g()],$.prototype,`startingGold`,void 0),A([g()],$.prototype,`startingGoldValue`,void 0),A([g()],$.prototype,`disabledUnits`,void 0),A([g()],$.prototype,`customAlliances`,void 0),A([g()],$.prototype,`customAllianceMinutes`,void 0),A([g()],$.prototype,`waterNukes`,void 0),A([g()],$.prototype,`worldEvents`,void 0),A([g()],$.prototype,`doomsdayClock`,void 0),A([g()],$.prototype,`doomsdayClockSpeed`,void 0),A([g()],$.prototype,`overtime`,void 0),A([g()],$.prototype,`overtimeStartMinutes`,void 0),A([g()],$.prototype,`starting`,void 0),A([g()],$.prototype,`sharedSaveId`,void 0),A([g()],$.prototype,`scenarioSelection`,void 0),A([g()],$.prototype,`customMap`,void 0),A([g()],$.prototype,`lobbyPresets`,void 0),A([g()],$.prototype,`selectedPresetName`,void 0),$=A([d(`single-player-modal`)],$);export{K as MIDGAME_AD_DEADLINE_MS,G as START_PREPARE_DEADLINE_MS,$ as SinglePlayerModal};