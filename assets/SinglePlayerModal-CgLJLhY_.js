const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PcTest-BJl77IYO.js","./index-CQNKHKci.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-D5AHQgSg.css","./Transport-DI-6ny-r.js","./BuildCategories-BEjVAJSE.js","./InfluenceRules-lifTNWan.js","./WorkerClient-h2Niobqr.js","./ScenarioStart-BzntwllH.js","./ScenariosApi-CIUIeLAP.js","./BrowserGzip-4I1P4Pk5.js"])))=>i.map(i=>d[i]);
import{$r as e,As as t,Cd as n,Cs as r,Ga as i,Gl as a,Gr as o,Ii as s,Ja as c,Jo as l,Jr as ee,Ka as te,Ki as u,Kl as ne,Ld as d,Rl as f,Sd as p,Ss as m,T as h,Ud as g,Vd as re,Xo as _,Xs as ie,Yo as ae,a as oe,ao as v,b as se,bd as y,ca as b,cc as x,cs as ce,d as le,ds as S,fs as C,gs as w,i as ue,ms as de,na as fe,nc as T,oo as E,pi as pe,ps as D,t as me,ti as O,to as k,tu as he,v as A,w as ge,wd as j,x as _e,xs as ve,y as ye,ya as M,yd as N,ys as P,zs as be}from"./index-CQNKHKci.js";import{n as xe,r as Se}from"./ModalHeader-BtDz5Nd0.js";import{t as F}from"./SovCountry-BNeSDt00.js";import{m as Ce,y as I}from"./ScenariosApi-CIUIeLAP.js";import{a as we,i as L,t as Te}from"./ScenarioPicker-DtAPbohf.js";import{a as Ee,i as De}from"./ScenarioPickerPanel-BsES9ebN.js";import{a as R,c as z,d as B,i as Oe,l as V,n as ke,o as Ae,r as je,s as H,t as Me,u as U}from"./GameConfigHelpers-BVlzyo3H.js";var W=/^[A-Za-z0-9_-]{1,64}$/;function G(e){let t=e.trim();if(W.test(t))return t;try{let e=new URL(t),n=new URLSearchParams(e.hash.slice(1)).get(`save`);return n!==null&&W.test(n)?n:null}catch{return null}}function Ne(e){return`${he.shareOrigin()}/#modal=single-player&save=${encodeURIComponent(e)}`}var K=class extends de{constructor(...e){super(...e),this.signedIn=!1,this.sharedId=null,this.busy=!1,this.expanded=!1,this.saves=`loading`,this.shared=null,this.renamingId=null,this.renameValue=``,this.pendingId=null,this.rowError=null,this.codeValue=``,this.codeInvalid=!1}createRenderRoot(){return this}willUpdate(e){e.has(`signedIn`)&&e.get(`signedIn`)!==void 0&&this.refresh(),e.has(`sharedId`)&&(this.sharedId!==null&&this.expand(),this.loadShared())}expand(){this.expanded||(this.expanded=!0,this.refresh())}toggle(){this.expanded?this.expanded=!1:this.expand()}async refresh(){if(!this.expanded)return;this.saves=`loading`;let e=this.signedIn,t=e?await ge():await A.list();this.signedIn===e&&(this.saves=t===!1?`error`:t)}async loadShared(){let e=this.sharedId;if(e===null){this.shared=null;return}this.shared=`loading`;let t=await _e(e);this.sharedId===e&&(this.shared=t)}load(e,t){this.dispatchEvent(new CustomEvent(`load-saved-game`,{detail:t||this.signedIn?{id:e,shared:t}:{id:e,shared:t,local:!0},bubbles:!0,composed:!0}))}openCode(e){e?.preventDefault();let t=G(this.codeValue);if(this.codeInvalid=t===null,t!==null){if(this.codeValue=``,t===this.sharedId){this.loadShared();return}this.dispatchEvent(new CustomEvent(`open-shared-save`,{detail:t,bubbles:!0,composed:!0}))}}async pasteCode(){try{this.codeValue=(await navigator.clipboard.readText()).trim(),this.codeInvalid=!1}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}replace(e){Array.isArray(this.saves)&&(this.saves=this.saves.map(t=>t.id===e.id?e:t))}errorText(e,t){return x(e===`rejected`?t?`saved_games.error.name_not_shareable`:`saved_games.error.name_invalid`:e===`not_found`?`saved_games.error.not_found`:`saved_games.error.request_failed`)}async run(e,t,n){this.pendingId=e.id,this.rowError=null;try{let r=await t();return typeof r==`string`?(this.rowError={id:e.id,message:this.errorText(r,n)},!1):(this.replace(r),!0)}finally{this.pendingId=null}}async toggleShared(e){let t=!e.public;await this.run(e,()=>h(e.id,{public:t}),t)&&t&&await this.copyLink(e.id)}async copyLink(e){try{await t(Ne(e)),T(x(`saved_games.link_copied`),`green`)}catch{T(x(`saved_games.error.copy_failed`),`red`)}}startRename(e){this.renamingId=e.id,this.renameValue=e.name,this.rowError=null}async submitRename(e){let t=this.renameValue.trim();if(t===``||t===e.name){this.renamingId=null;return}await this.run(e,()=>this.signedIn?h(e.id,{name:t}):A.rename(e.id,t),e.public)&&(this.renamingId=null)}async deleteSave(e){if(await ae(x(`saved_games.delete_confirm`,{name:e.name}))){this.pendingId=e.id,this.rowError=null;try{let t=await(this.signedIn?ye(e.id):A.remove(e.id));if(t===!0||t===`not_found`){Array.isArray(this.saves)&&(this.saves=this.saves.filter(t=>t.id!==e.id));return}this.rowError={id:e.id,message:this.errorText(t,!1)}}finally{this.pendingId=null}}}details(e){return[be(e.map)??e.map,ie(e.tick/10),new Date(e.createdAt).toLocaleDateString()].join(` · `)}button(e,t,n={}){return P`<button
      type="button"
      class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${n.primary?`bg-blue-600 hover:bg-blue-500 text-[#fff]`:`bg-white/5 hover:bg-white/10 text-white/80 border border-white/10`}"
      data-action=${n.attr??``}
      ?disabled=${n.disabled??!1}
      @click=${t}
    >
      ${e}
    </button>`}renderCodeForm(){return P`<form class="flex flex-col gap-1" @submit=${this.openCode}>
      <div class="flex gap-2">
        <input
          type="text"
          class="flex-1 min-w-0 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
          placeholder=${x(`saved_games.code_placeholder`)}
          aria-label=${x(`saved_games.code_placeholder`)}
          data-save-code
          aria-invalid=${this.codeInvalid?`true`:`false`}
          aria-errormessage=${this.codeInvalid?`saved-game-code-error`:w}
          .value=${this.codeValue}
          @input=${e=>{this.codeValue=e.target.value,this.codeInvalid=!1}}
        />
        ${this.button(x(`common.paste`),()=>void this.pasteCode(),{attr:`paste-code`})}
        ${this.button(x(`saved_games.open`),()=>this.openCode(),{primary:!0,disabled:this.codeValue.trim()===``,attr:`open-code`})}
      </div>
      ${this.codeInvalid?P`<div
              id="saved-game-code-error"
              class="text-xs text-red-400"
              data-code-error
            >
              ${x(`saved_games.error.code_invalid`)}
            </div>`:null}
    </form>`}renderShared(){let e=this.shared;if(e===null)return null;let t;return t=e===`loading`?P`<div class="text-sm text-white/50">
        ${x(`saved_games.loading`)}
      </div>`:typeof e==`string`?P`<div class="text-sm text-red-400" data-shared-error>
        ${x(e===`not_found`?`saved_games.error.shared_not_found`:`saved_games.error.request_failed`)}
      </div>`:P`<div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${e.name}</div>
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(x(`saved_games.play`),()=>this.load(e.id,!0),{primary:!0,disabled:this.busy,attr:`play-shared`})}
      </div>`,P`<div
      class="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4"
      data-shared-save
    >
      <div
        class="mb-2 text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
      >
        ${x(`saved_games.shared_title`)}
      </div>
      ${t}
    </div>`}renderRow(e){let t=this.pendingId===e.id,n=this.renamingId===e.id,r=this.rowError?.id===e.id?this.rowError.message:null;return P`<li
      class="flex flex-col gap-2 rounded-lg bg-white/5 border border-white/10 p-3"
      data-save-id=${e.id}
    >
      <div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          ${n?P`<input
                  class="w-full rounded-md bg-black/30 border border-white/20 px-2 py-1 text-sm text-white"
                  maxlength="64"
                  aria-label=${x(`saved_games.rename`)}
                  .value=${this.renameValue}
                  @input=${e=>this.renameValue=e.target.value}
                  @keydown=${t=>{t.key===`Enter`&&this.submitRename(e),t.key===`Escape`&&(t.stopPropagation(),this.renamingId=null)}}
                />`:P`<div class="flex items-center gap-2">
                  <span class="font-semibold text-white truncate"
                    >${e.name}</span
                  >
                  ${`auto`in e&&e.auto?P`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/70"
                          data-auto-save
                          >${x(`saved_games.auto_badge`)}</span
                        >`:null}
                  ${e.public?P`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-300"
                          >${x(`saved_games.shared_badge`)}</span
                        >`:null}
                </div>`}
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(x(`saved_games.play`),()=>this.load(e.id,!1),{primary:!0,disabled:this.busy||t,attr:`play`})}
      </div>
      <div class="flex flex-wrap gap-2">
        ${n?P`${this.button(x(`saved_games.rename_save`),()=>void this.submitRename(e),{disabled:t,attr:`rename-save`})}
              ${this.button(x(`common.cancel`),()=>this.renamingId=null,{disabled:t})}`:this.button(x(`saved_games.rename`),()=>this.startRename(e),{disabled:t,attr:`rename`})}
        ${this.signedIn?this.button(x(e.public?`saved_games.unshare`:`saved_games.share`),()=>void this.toggleShared(e),{disabled:t,attr:`toggle-share`}):null}
        ${e.public?this.button(x(`saved_games.copy_link`),()=>void this.copyLink(e.id),{attr:`copy-link`}):null}
        ${this.button(x(`saved_games.delete`),()=>void this.deleteSave(e),{disabled:t,attr:`delete`})}
      </div>
      ${r===null?null:P`<div class="text-xs text-red-400" data-row-error>
              ${r}
            </div>`}
    </li>`}renderOwn(){let e=this.saves,t;return t=e===`loading`?P`<div class="text-sm text-white/50">
        ${x(`saved_games.loading`)}
      </div>`:e===`error`?P`<div class="text-sm text-red-400">
        ${x(`saved_games.error.list_failed`)}
      </div>`:e.length===0?P`<div class="text-sm text-white/50" data-saves-empty>
        ${x(`saved_games.empty`)}
      </div>`:P`<ul class="flex flex-col gap-2">
        ${e.map(e=>this.renderRow(e))}
      </ul>`,P`<div data-own-saves>${t}</div>`}render(){let e=this.expanded;return P`<div class="w-full">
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
        ${x(`saved_games.title`)}
      </button>
      ${e?P`<div class="mt-4 flex flex-col gap-4">
              ${O()?null:this.renderCodeForm()}${this.renderShared()}${this.renderOwn()}
            </div>`:null}
    </div>`}};_([C({type:Boolean})],K.prototype,`signedIn`,void 0),_([C({attribute:!1})],K.prototype,`sharedId`,void 0),_([C({type:Boolean})],K.prototype,`busy`,void 0),_([S()],K.prototype,`expanded`,void 0),_([S()],K.prototype,`saves`,void 0),_([S()],K.prototype,`shared`,void 0),_([S()],K.prototype,`renamingId`,void 0),_([S()],K.prototype,`renameValue`,void 0),_([S()],K.prototype,`pendingId`,void 0),_([S()],K.prototype,`rowError`,void 0),_([S()],K.prototype,`codeValue`,void 0),_([S()],K.prototype,`codeInvalid`,void 0),K=_([D(`saved-games-panel`)],K);var q=15e3,J=6e4;function Pe(e,t,n){let r,i=new Promise(e=>{r=setTimeout(()=>e(n()),t)});return Promise.race([e,i]).finally(()=>clearTimeout(r))}var Y=class extends Error{constructor(e){super(e),this.messageKey=e}},Fe=[d.City,d.DefensePost,d.Factory,d.SAMLauncher,d.HydrogenBomb,d.MIRV],X=2,Ie=5,Z={selectedMap:oe,selectedDifficulty:y.Medium,bots:0,infiniteGold:!1,infiniteTroops:!1,compactMap:!1,maxTimer:!1,maxTimerValue:void 0,instantBuild:!1,randomSpawn:!1,crowdControl:!1,useRandomMap:!1,gameMode:n.FFA,teamCount:2,goldMultiplier:!1,goldMultiplierValue:void 0,startingGold:!1,startingGoldValue:void 0,disabledUnits:[],customAlliances:!1,customAllianceMinutes:void 0,waterNukes:!1,worldEvents:!1,seasons:!0,doomsdayClock:!1,doomsdayClockSpeed:`normal`,overtime:!0,overtimeStartMinutes:50};function Le(){return new f().tutorialDismissed()?Z.selectedDifficulty:y.Easy}var Re=null,Q=null;async function ze(){return Re||(Q??=(async()=>{let e=new Set,t=!1;return await Promise.all(re.map(async n=>{try{(await s.getMapData(n.type).manifest()).nations.length>0&&e.add(n.type)}catch{t=!0}})),t?(Q=null,null):(Re=e,e)})(),Q)}var $=class extends Se{constructor(...e){super(...e),this.routerName=`single-player`,this.selectedMap=Z.selectedMap,this.selectedDifficulty=Le(),this.nations=0,this.defaultNationCount=0,this.bots=Z.bots,this.infiniteGold=Z.infiniteGold,this.infiniteTroops=Z.infiniteTroops,this.compactMap=Z.compactMap,this.maxTimer=Z.maxTimer,this.maxTimerValue=Z.maxTimerValue,this.instantBuild=Z.instantBuild,this.randomSpawn=Z.randomSpawn,this.crowdControl=Z.crowdControl,this.crowdControlConnected=u().isConnected(),this.stopWatchingCrowdControl=null,this.useRandomMap=Z.useRandomMap,this.gameMode=Z.gameMode,this.teamCount=Z.teamCount,this.showAchievements=!1,this.mapWins=new Map,this.eligibleMaps=null,this.userMeResponse=!1,this.goldMultiplier=Z.goldMultiplier,this.goldMultiplierValue=Z.goldMultiplierValue,this.startingGold=Z.startingGold,this.startingGoldValue=Z.startingGoldValue,this.disabledUnits=[...Z.disabledUnits],this.customAlliances=Z.customAlliances,this.customAllianceMinutes=Z.customAllianceMinutes,this.waterNukes=Z.waterNukes,this.worldEvents=Z.worldEvents,this.seasons=Z.seasons,this.doomsdayClock=Z.doomsdayClock,this.doomsdayClockSpeed=Z.doomsdayClockSpeed,this.overtime=Z.overtime,this.overtimeStartMinutes=Z.overtimeStartMinutes,this.starting=!1,this.sharedSaveId=null,this.scenarioSelection=null,this.customMap=null,this.customMapPick=0,this.startAttempt=0,this.overlayAttempt=0,this.mapLoader=s,this.userSettings=new f,this.lobbyPresets=[],this.selectedPresetName=``,this.toggleAchievements=()=>{this.showAchievements=!this.showAchievements,this.showAchievements&&this.ensureEligibleMaps()},this.handleUserMeResponse=e=>{this.userMeResponse=e.detail,L(e.detail)||(this.scenarioSelection=null,this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount())),this.applyAchievements(e.detail)},this.handlePresetSelect=e=>{this.selectedPresetName=e.detail},this.handlePresetLoad=async e=>{let t=e.detail,n=this.lobbyPresets.find(e=>e.name.toLowerCase()===t.toLowerCase());n&&(await this.importPresetConfig(n.config),this.selectedPresetName=n.name,T(x(`lobby_config.preset.loaded`),`green`))},this.handlePresetSave=e=>{if(this.customMap!==null){T(x(`lobby_config.preset.no_custom_map`),`red`);return}let t=e.detail,n=ne(t,this.exportPresetConfig(),this.userSettings);if(!n){T(x(`lobby_config.preset.save_failed`),`red`);return}this.lobbyPresets=n;let r=n.find(e=>e.name.toLowerCase()===t.trim().toLowerCase());this.selectedPresetName=r?r.name:t.trim(),T(x(`lobby_config.preset.saved`),`green`)},this.handlePresetDelete=e=>{let t=e.detail,n=a(t,this.userSettings);if(!n){T(x(`lobby_config.preset.delete_failed`),`red`);return}this.lobbyPresets=n,this.selectedPresetName.toLowerCase()===t.toLowerCase()&&(this.selectedPresetName=``),T(x(`lobby_config.preset.deleted`),`green`)},this.handleConfigRandomMapSelected=()=>{this.handleSelectRandomMap()},this.closeCount=0,this.openBrowser=e=>{let t=e.detail,n=this.closeCount;pe(`scenario-browser-modal`,()=>{n===this.closeCount&&this.querySelector(`scenario-browser-picker`)?.open({tab:t})})},this.handleBrowserPick=e=>{e.detail.kind===`map`&&this.querySelector(`game-config-settings`)?.showCustomMap(),this.applyBrowserPick(e.detail)},this.handleCustomMapPick=e=>this.pickCustomMap(e.detail),this.handleConfigMapSelected=e=>{let t=e;this.handleMapSelection(t.detail.map)},this.handleConfigDifficultySelected=e=>{let t=e;this.handleDifficultySelection(t.detail.difficulty)},this.handleConfigDoomsdayClockSpeedSelected=e=>{let t=e;this.doomsdayClockSpeed=t.detail.speed},this.handleConfigGameModeSelected=e=>{let t=e;this.handleGameModeSelection(t.detail.mode)},this.handleConfigTeamCountSelected=e=>{let t=e;this.handleTeamCountSelection(t.detail.count)},this.handleConfigOptionToggleChanged=e=>{let{labelKey:t,checked:n}=e.detail;switch(t){case`game_settings.instant_build`:this.instantBuild=n;break;case`game_settings.random_spawn`:this.randomSpawn=n;break;case`game_settings.crowd_control`:this.crowdControl=n;break;case`game_settings.infinite_gold`:this.infiniteGold=n;break;case`game_settings.infinite_troops`:this.infiniteTroops=n;break;case`game_settings.compact_map`:this.handleCompactMapChange(n);break;case`game_settings.water_nukes`:this.waterNukes=n;break;case`game_settings.world_events`:this.worldEvents=n;break;case`game_settings.seasons`:this.seasons=n;break;case`game_settings.doomsday_clock`:this.doomsdayClock=n;break;default:break}},this.handleConfigUnitToggleChanged=e=>{let{unit:t,checked:n}=e.detail;this.disabledUnits=Oe(this.disabledUnits,t,n)},this.handleBotsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>1e3||(this.bots=t)},this.handleNationsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>400||(this.nations=t)},this.handleMaxTimerToggle=(e,t)=>{this.maxTimer=e,this.maxTimerValue=B(t)},this.handleGoldMultiplierToggle=(e,t)=>{this.goldMultiplier=e,this.goldMultiplierValue=B(t)},this.handleStartingGoldToggle=(e,t)=>{this.startingGold=e,this.startingGoldValue=B(t)},this.handleCustomAlliancesToggle=(e,t)=>{this.customAlliances=e,this.customAllianceMinutes=B(t)},this.handleOvertimeToggle=(e,t)=>{this.overtime=e,this.overtimeStartMinutes=B(t)},this.handleOvertimeMinutesKeyDown=e=>{V(e,[`-`,`+`,`e`])},this.handleOvertimeMinutesInput=e=>{let t=e.target,n=z(t,{min:1,max:120,stripPattern:/[e+-]/gi});n!==void 0&&(this.overtimeStartMinutes=n)},this.handleOvertimeMinutesChange=e=>{e.target.value=String(this.overtimeStartMinutes??50)},this.handleCustomAllianceMinutesKeyDown=e=>{V(e,[`-`,`+`,`e`])},this.handleCustomAllianceMinutesInput=e=>{let t=e.target,n=z(t,{min:0,max:15});n!==void 0&&(this.customAllianceMinutes=n)},this.handleMaxTimerValueKeyDown=e=>{V(e,[`-`,`+`,`e`])},this.handleMaxTimerValueChanges=e=>{let t=e.target,n=z(t,{min:1,max:120,stripPattern:/[e+-]/gi});this.maxTimerValue=n},this.handleGoldMultiplierValueKeyDown=e=>{V(e,[`+`,`-`,`e`,`E`])},this.handleGoldMultiplierValueChanges=e=>{let t=e.target,n=H(t,{min:.1,max:1e3});this.goldMultiplierValue=R(t,n,this.goldMultiplierValue??X)},this.handleStartingGoldValueKeyDown=e=>{V(e,[`-`,`+`,`e`,`E`])},this.handleStartingGoldValueChanges=e=>{let t=e.target,n=H(t,{min:.1,max:1e3});this.startingGoldValue=R(t,n,this.startingGoldValue??Ie)},this.handleLoadSavedGame=e=>{let{id:t,shared:n,local:r}=e.detail;this.startSavedGame(t,n,r)},this.handleScenarioSelection=e=>{e.currentTarget.isConnected&&(this.scenarioSelection=e.detail,this.scenarioSelection!==null&&this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount()))},this.handleStart=()=>{let e=this.scenarioSelection;e!==`pending`&&(e===null?this.startGame():this.startScenario(e.bundle,e.nationID))}}connectedCallback(){super.connectedCallback(),this.stopWatchingCrowdControl=u().onChange(()=>{this.crowdControlConnected=u().isConnected()}),this.lobbyPresets=this.userSettings.getLobbyPresets(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse);let e=ee();e!==null&&(this.userMeResponse=e.response,this.applyAchievements(e.response)),this.loadNationCount()}disconnectedCallback(){this.stopWatchingCrowdControl?.(),this.stopWatchingCrowdControl=null,document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}async ensureEligibleMaps(){if(this.eligibleMaps)return;let e=await ze();e&&(this.eligibleMaps=e)}medalCounts(){let e={[y.Easy]:0,[y.Medium]:0,[y.Hard]:0,[y.Impossible]:0};if(!this.eligibleMaps)return e;for(let[t,n]of this.mapWins)if(this.eligibleMaps.has(t))for(let t of n)e[t]++;return e}renderNotLoggedInBanner(){return P``}applyAchievements(e){if(!e){this.mapWins=new Map;return}let t=e.player.achievements.singleplayerMap,n=new Map;for(let e of t){let{mapName:t,difficulty:r}=e??{},i=typeof t==`string`&&Object.values(g).includes(t),a=typeof r==`string`&&Object.values(y).includes(r);if(!i||!a)continue;let o=t,s=n.get(o)??new Set;s.add(r),n.set(o,s)}this.mapWins=n}renderHeaderSlot(){let e=k(this.userMeResponse);return xe({title:x(`main.solo`)||`Solo`,onBack:()=>this.close(),ariaLabel:x(`common.back`),rightContent:P`<div class="flex flex-wrap items-center gap-2">
          ${O()?w:P`<lobby-preset-controls
                  .presets=${this.lobbyPresets}
                  .selectedName=${this.selectedPresetName}
                  @preset-select=${this.handlePresetSelect}
                  @preset-load=${this.handlePresetLoad}
                  @preset-save=${this.handlePresetSave}
                  @preset-delete=${this.handlePresetDelete}
                ></lobby-preset-controls>`}
          ${e?P`<button
                  @click=${this.toggleAchievements}
                  class="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all shrink-0 ${this.showAchievements?`bg-yellow-500/10 border-yellow-500/30 text-yellow-400`:`text-white/60`}"
                >
                  <img
                    src=${ce(`images/MedalIconWhite.svg`)}
                    class="w-4 h-4 opacity-80 shrink-0"
                    style="${this.showAchievements?``:`filter: grayscale(1);`}"
                  />
                  <span
                    class="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                    >${x(`single_modal.toggle_achievements`)}</span
                  >
                </button>`:this.renderNotLoggedInBanner()}
        </div>
        ${e&&this.showAchievements?this.renderMedalOverview():null}`})}renderMedalOverview(){let e=this.medalCounts(),t=this.eligibleMaps?.size??null;return P`<div class="basis-full w-full">
      <div
        class="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 rounded-xl border border-yellow-500/20 bg-yellow-500/5"
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-yellow-400/80 shrink-0"
        >
          ${x(`single_modal.medals_earned`)}
        </span>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          ${De.map(t=>this.renderMedalStat(t,e[t]))}
        </div>
        <span
          class="ml-auto text-[11px] font-semibold uppercase tracking-wider text-white/40 shrink-0"
        >
          ${x(`single_modal.medals_of_maps`,{total:t??`…`})}
        </span>
      </div>
    </div>`}renderMedalStat(e,t){return P`<div
      class="flex items-center gap-1.5"
      title=${x(`difficulty.${e.toLowerCase()}`)}
    >
      ${Ee(e,`w-4 h-4`)}
      <span class="text-xs font-medium text-white/50 hidden sm:inline"
        >${x(`difficulty.${e.toLowerCase()}`)}</span
      >
      <span class="text-sm font-bold text-white tabular-nums">${t}</span>
    </div>`}render(){return P`${super.render()}
      <scenario-browser-picker
        @browser-pick=${this.handleBrowserPick}
      ></scenario-browser-picker>`}renderBody(){let e=O(),t=P`<toggle-input-card
      .labelKey=${`game_settings.max_timer`}
      .checked=${this.maxTimer}
      .inputId=${`end-timer-value`}
      .inputMin=${1}
      .inputMax=${120}
      .inputValue=${this.maxTimerValue}
      .inputAriaLabel=${x(`game_settings.max_timer`)}
      .inputPlaceholder=${x(`game_settings.mins_placeholder`)}
      .defaultInputValue=${30}
      .minValidOnEnable=${1}
      .onToggle=${this.handleMaxTimerToggle}
      .onInput=${this.handleMaxTimerValueChanges}
      .onKeyDown=${this.handleMaxTimerValueKeyDown}
    ></toggle-input-card>`,n=[...e?[]:[t],P`<toggle-input-card
        .labelKey=${`game_settings.gold_multiplier`}
        .checked=${this.goldMultiplier}
        .inputId=${`gold-multiplier-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.goldMultiplierValue}
        .inputAriaLabel=${x(`game_settings.gold_multiplier`)}
        .inputPlaceholder=${`2.0x`}
        .defaultInputValue=${X}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleGoldMultiplierToggle}
        .onChange=${this.handleGoldMultiplierValueChanges}
        .onKeyDown=${this.handleGoldMultiplierValueKeyDown}
      ></toggle-input-card>`,P`<toggle-input-card
        .labelKey=${`game_settings.starting_gold`}
        .checked=${this.startingGold}
        .inputId=${`starting-gold-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.startingGoldValue}
        .inputAriaLabel=${x(`game_settings.starting_gold`)}
        .inputPlaceholder=${`5`}
        .defaultInputValue=${Ie}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleStartingGoldToggle}
        .onChange=${this.handleStartingGoldValueChanges}
        .onKeyDown=${this.handleStartingGoldValueKeyDown}
      ></toggle-input-card>`,P`<toggle-input-card
        .labelKey=${`game_settings.overtime`}
        .checked=${this.overtime}
        .inputMin=${1}
        .inputMax=${120}
        .inputStep=${1}
        .inputValue=${this.overtimeStartMinutes}
        .inputAriaLabel=${x(`game_settings.overtime`)}
        .inputPlaceholder=${x(`game_settings.mins_placeholder`)}
        .defaultInputValue=${50}
        .minValidOnEnable=${1}
        .onToggle=${this.handleOvertimeToggle}
        .onInput=${this.handleOvertimeMinutesInput}
        .onChange=${this.handleOvertimeMinutesChange}
        .onKeyDown=${this.handleOvertimeMinutesKeyDown}
      ></toggle-input-card>`];return P`
      <div class="flex flex-col h-full">
        <div
          class="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-6 pt-4 pb-6 mx-auto w-full max-w-5xl"
        >
          <saved-games-panel
            class="block mb-6"
            .signedIn=${k(this.userMeResponse)}
            .sharedId=${this.sharedSaveId}
            .busy=${this.starting}
            @load-saved-game=${this.handleLoadSavedGame}
            @open-shared-save=${e=>this.sharedSaveId=e.detail}
          ></saved-games-panel>
          ${L(this.userMeResponse)?P`<scenario-picker-panel
                  class="block mb-6"
                  .busy=${this.starting}
                  @scenario-selection=${this.handleScenarioSelection}
                  @open-scenario-browser=${this.openBrowser}
                ></scenario-picker-panel>`:null}
          <game-config-settings
            class="block"
            .sectionGapClass=${`space-y-6`}
            .settings=${{map:{selected:this.customMap===null?this.selectedMap:N,useRandom:this.useRandomMap,showMedals:this.showAchievements,mapWins:this.mapWins,customTab:L(this.userMeResponse)?P`<custom-map-list
                      .busy=${this.starting}
                      .selected=${this.customMap}
                      @custom-map-pick=${this.handleCustomMapPick}
                      @open-scenario-browser=${this.openBrowser}
                    ></custom-map-list>`:void 0},difficulty:{selected:this.selectedDifficulty,disabled:this.nations===0},gameMode:{selected:this.gameMode,hidden:e},teamCount:{selected:this.teamCount},options:{bots:{value:this.bots,labelKey:`game_settings.bots`,disabledKey:`common.disabled`},nations:{value:this.nations,defaultValue:this.defaultNationCount,labelKey:`game_settings.nations`,disabledKey:`common.disabled`},toggles:[{labelKey:`game_settings.instant_build`,checked:this.instantBuild},{labelKey:`game_settings.random_spawn`,checked:this.randomSpawn},...this.crowdControlConnected?[{labelKey:`game_settings.crowd_control`,checked:this.crowdControl}]:[],{labelKey:`game_settings.infinite_gold`,checked:this.infiniteGold},{labelKey:`game_settings.infinite_troops`,checked:this.infiniteTroops},{labelKey:`game_settings.seasons`,checked:this.seasons},...e?[]:[{labelKey:`game_settings.compact_map`,checked:this.compactMap},{labelKey:`game_settings.water_nukes`,checked:this.waterNukes}],...e?[]:[{labelKey:`game_settings.world_events`,checked:this.worldEvents},{labelKey:`game_settings.doomsday_clock`,checked:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed}]],inputCards:n},unitTypes:e?void 0:{titleKey:`game_settings.disable_units`,disabledUnits:this.disabledUnits}}}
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
          ${k(this.userMeResponse)&&this.scenarioSelection===null&&this.hasOptionsChanged()?P`<div
                  class="mb-4 px-4 py-3 rounded-xl bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-wider text-center"
                >
                  ${x(`single_modal.options_changed_no_achievements`)}
                </div>`:null}
          <o-button
            variant="primary"
            width="block"
            size="lg"
            data-sound="confirm"
            translationKey=${this.starting?`game_settings.starting`:`game_settings.start`}
            .disable=${this.starting||this.scenarioSelection===`pending`||this.scenarioSelection===null&&!this.customMapReady()}
            @click=${this.handleStart}
          ></o-button>
        </div>
      </div>
    `}hasOptionsChanged(){return this.nations!==this.defaultNationCount||this.bots!==Z.bots||this.infiniteGold!==Z.infiniteGold||this.infiniteTroops!==Z.infiniteTroops||this.compactMap!==Z.compactMap||this.maxTimer!==Z.maxTimer||this.instantBuild!==Z.instantBuild||this.randomSpawn!==Z.randomSpawn||this.crowdControl!==Z.crowdControl||this.gameMode!==Z.gameMode||this.goldMultiplier!==Z.goldMultiplier||this.startingGold!==Z.startingGold||this.customAlliances!==Z.customAlliances||this.customAllianceMinutes!==Z.customAllianceMinutes||this.waterNukes!==Z.waterNukes||this.worldEvents!==Z.worldEvents||this.seasons!==Z.seasons||this.doomsdayClock!==Z.doomsdayClock||this.doomsdayClock&&this.doomsdayClockSpeed!==Z.doomsdayClockSpeed||this.overtime!==Z.overtime||this.disabledUnits.length>0}onClose(){if(this.closeCount++,this.startAttempt++,this.overlayAttempt!==0){this.overlayAttempt=0;let e=document.querySelector(`game-starting-modal`);e instanceof o&&e.hide()}this.sharedSaveId=null,this.scenarioSelection=null;let e=this.querySelector(`scenario-browser-picker`);e?.isOpen?.()&&e.close(),this.querySelector(`scenario-picker-panel`)?.reset(),this.resetOptions()}async startTutorial(){b(),!this.starting&&await this.launch(async({resolvedName:e,cosmetics:t},r)=>{let i=E();return{gameID:i,gameStartInfo:{gameID:i,players:[{clientID:v(),username:this.playedName(e,t.flag),clanTag:this.resolveClanTag(r,n.FFA),cosmetics:t,nation:F(t.flag)}],config:{gameMap:g.Tutorial,gameMapSize:p.Normal,gameType:j.Singleplayer,gameMode:n.FFA,difficulty:y.Easy,bots:0,nations:`default`,infiniteGold:!1,donateGold:!1,donateTroops:!1,infiniteTroops:!1,instantBuild:!1,randomSpawn:!1,disableAlliances:!0,disabledUnits:Fe,startingGold:75e4,tutorial:!0},lobbyCreatedAt:Date.now()},source:`singleplayer`}})}async startSoloWithGuide(){b(),this.resetOptions(),this.selectedDifficulty=y.Easy,await this.loadNationCount(),new f().setTutorialDismissed(!1),await this.startGame()}resetOptions(){this.starting=!1,this.selectedPresetName=``,this.selectedMap=Z.selectedMap,this.clearCustomMap(),this.selectedDifficulty=Le(),this.gameMode=Z.gameMode,this.useRandomMap=Z.useRandomMap,this.bots=Z.bots,this.nations=0,this.defaultNationCount=0,this.infiniteGold=Z.infiniteGold,this.infiniteTroops=Z.infiniteTroops,this.compactMap=Z.compactMap,this.maxTimer=Z.maxTimer,this.maxTimerValue=Z.maxTimerValue,this.instantBuild=Z.instantBuild,this.randomSpawn=Z.randomSpawn,this.crowdControl=Z.crowdControl,this.teamCount=Z.teamCount,this.disabledUnits=[...Z.disabledUnits],this.goldMultiplier=Z.goldMultiplier,this.goldMultiplierValue=Z.goldMultiplierValue,this.startingGold=Z.startingGold,this.startingGoldValue=Z.startingGoldValue,this.customAlliances=Z.customAlliances,this.customAllianceMinutes=Z.customAllianceMinutes,this.waterNukes=Z.waterNukes,this.worldEvents=Z.worldEvents,this.seasons=Z.seasons,this.doomsdayClock=Z.doomsdayClock,this.doomsdayClockSpeed=Z.doomsdayClockSpeed,this.overtime=Z.overtime,this.overtimeStartMinutes=Z.overtimeStartMinutes}onOpen(t){this.crowdControlConnected=u().isConnected(),this.lobbyPresets=this.userSettings.getLobbyPresets();let n=t?.save;this.sharedSaveId=typeof n==`string`?G(n):null,this.querySelector(`saved-games-panel`)?.refresh(),this.loadNationCount();let r=e(t);r!==null&&this.applyBrowserPick(r),b()}exportPresetConfig(){return{gameMap:this.selectedMap,useRandomMap:this.useRandomMap,compactMap:this.compactMap,difficulty:this.selectedDifficulty,gameMode:this.gameMode,teamCount:this.teamCount,bots:this.bots,nations:U(this.nations,this.defaultNationCount),infiniteGold:this.infiniteGold,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,maxTimer:this.maxTimer,maxTimerValue:this.maxTimerValue,disabledUnits:[...this.disabledUnits],goldMultiplier:this.goldMultiplier,goldMultiplierValue:this.goldMultiplierValue,startingGold:this.startingGold,startingGoldValue:this.startingGoldValue,customAlliances:this.customAlliances,customAllianceMinutes:this.customAllianceMinutes,waterNukes:this.waterNukes,worldEvents:this.worldEvents,seasons:this.seasons,doomsdayClock:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed,overtime:this.overtime,overtimeStartMinutes:this.overtimeStartMinutes}}async importPresetConfig(e){this.clearCustomMap(),this.useRandomMap=!1,this.selectedMap=me.includes(e.gameMap)?e.gameMap:oe,this.compactMap=e.compactMap??!1,this.selectedDifficulty=e.difficulty,this.gameMode=e.gameMode,this.teamCount=e.teamCount,this.bots=e.bots,this.infiniteGold=e.infiniteGold??!1,this.infiniteTroops=e.infiniteTroops??!1,this.instantBuild=e.instantBuild??!1,this.randomSpawn=e.randomSpawn??!1,this.maxTimer=e.maxTimer??!1,this.maxTimerValue=e.maxTimerValue,this.disabledUnits=e.disabledUnits?[...e.disabledUnits]:[],this.goldMultiplier=e.goldMultiplier??!1,this.goldMultiplierValue=e.goldMultiplierValue,this.startingGold=e.startingGold??!1,this.startingGoldValue=e.startingGoldValue,this.customAlliances=e.customAlliances??!1,this.customAllianceMinutes=e.customAllianceMinutes,this.waterNukes=e.waterNukes??!1,this.worldEvents=e.worldEvents??Z.worldEvents,this.seasons=e.seasons??Z.seasons,this.doomsdayClock=e.doomsdayClock??!1,this.doomsdayClockSpeed=e.doomsdayClockSpeed??`normal`,this.overtime=e.overtime??Z.overtime,this.overtimeStartMinutes=e.overtimeStartMinutes,await this.loadNationCount(),e.nations!==void 0&&(this.nations=Ae(e.nations,this.defaultNationCount))}handleSelectRandomMap(){this.clearCustomMap(),this.useRandomMap=!0,this.selectedMap=je(),this.loadNationCount()}handleMapSelection(e){this.clearCustomMap(),this.selectedMap=e,this.useRandomMap=!1,this.loadNationCount()}clearCustomMap(){this.customMapPick++,this.customMap=null}customMapReady(){return this.customMap===null||typeof this.customMap.download!=`string`}applyBrowserPick(e){e.kind===`map`?this.pickCustomMap(e.entry):this.updateComplete.then(()=>this.querySelector(`scenario-picker-panel`)?.preselect(e.entry))}async pickCustomMap(e){if(this.starting)return;let t=++this.customMapPick;this.querySelector(`scenario-picker-panel`)?.reset(),this.useRandomMap=!1,this.customMap={entry:e,download:`loading`};let n=await Te(e.id);t===this.customMapPick&&(this.customMap={entry:e,download:n},typeof n!=`string`&&this.setNationCount(n.bundle.files.manifest.nations.length))}handleDifficultySelection(e){this.selectedDifficulty=e}handleCompactMapChange(e){this.compactMap=e,this.bots=Me(this.bots,e),this.nations=ke(this.nations,this.defaultNationCount,e)}getEndTimerInput(){return this.renderRoot.querySelector(`#end-timer-value`)??this.querySelector(`#end-timer-value`)}handleGameModeSelection(e){this.gameMode=e}handleTeamCountSelection(e){this.teamCount=e}async resolveNameAndCosmetics(e){let t=()=>e?.resolvedName()??m();return await Pe((async()=>{await e?.whenSeeded();let t=e?.rerollIfAnonymized()??m(),n=new f().anonymizeToggle();return{resolvedName:t,cosmetics:await fe({verified:t.verified,anonymized:n})}})(),q,()=>{console.warn(`Start preparation exceeded its deadline; starting on defaults`);let e=t();return{resolvedName:e,cosmetics:e.verified?{verified:!0}:{}}})}awaitMidgameAd(){return Pe(ve.requestMidgameAd(),J,()=>{console.warn(`Midgame ad never signalled completion; starting anyway`)})}playedName(e,t){return(e.source===`generated`||r(e.name)?le(F(t)):null)??e.name}resolveClanTag(e,t){return this.userSettings.anonymizeToggle()&&(t===n.FFA||this.userSettings.anonymizeHideClanTagInTeams())?null:e?.getClanTag()??null}async startGame(){if(this.starting)return;let e;if(this.maxTimer){if(!this.maxTimerValue||this.maxTimerValue<=0){console.error(`Max timer is enabled but no valid value is set`),await l(x(`single_modal.max_timer_invalid`)||`Please enter a valid max timer value (1-120 minutes)`);let e=this.getEndTimerInput();e&&(e.focus(),e.select());return}e=Math.max(1,Math.min(120,this.maxTimerValue))}let t=this.customMap?.download,r=t===void 0||typeof t==`string`?null:t,i=r===null?void 0:()=>I(r.bundle);await this.launch(async({resolvedName:t,cosmetics:i},a)=>{console.log(r===null?`Starting single player game with map: ${g[this.selectedMap]}${this.useRandomMap?` (Randomly selected)`:``}`:`Starting single player game on custom map ${r.customMap.id} v${r.customMap.version}`),this.defaultNationCount===0&&await this.loadNationCount();let o=v(),s=E();return{gameID:s,gameStartInfo:{gameID:s,players:[{clientID:o,username:this.playedName(t,i.flag),clanTag:this.resolveClanTag(a,this.gameMode),cosmetics:i,nation:F(i.flag)}],config:{...r===null?{gameMap:this.selectedMap}:{gameMap:N,customMap:r.customMap},gameMapSize:this.compactMap?p.Compact:p.Normal,gameType:j.Singleplayer,gameMode:this.gameMode,playerTeams:this.teamCount,difficulty:this.selectedDifficulty,maxTimerValue:e,bots:this.bots,infiniteGold:this.infiniteGold,donateGold:this.gameMode===n.Team,donateTroops:this.gameMode===n.Team,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,...this.crowdControl?{crowdControl:!0}:{},disabledUnits:this.disabledUnits.filter(e=>Object.values(d).includes(e)),nations:this.defaultNationCount===0?`default`:U(this.nations,this.defaultNationCount),...this.goldMultiplier&&this.goldMultiplierValue?{goldMultiplier:this.goldMultiplierValue}:{},...this.startingGold&&this.startingGoldValue!==void 0?{startingGold:Math.round(this.startingGoldValue*1e6)}:{humanStartingGold:ue},...this.customAlliances?{customAllianceDuration:this.customAllianceMinutes??0}:{},...this.waterNukes?{waterNukes:!0}:{},...this.worldEvents?{}:{worldEvents:!1},...this.seasons?{}:{seasons:!1},...this.doomsdayClock?{doomsdayClock:{enabled:!0,speed:this.doomsdayClockSpeed}}:{},overtime:this.overtime?{enabled:!0,startMinutes:this.overtimeStartMinutes??50}:{enabled:!1},winThresholdTenths:250},lobbyCreatedAt:Date.now()},source:`singleplayer`}},i)}resumeLocalSave(e){return this.startSavedGame(e,!1,!0)}startPcTest(){return this.startFromSnapshot(`the PC test`,async()=>{let{loadPcTestGame:e}=await M(async()=>{let{loadPcTestGame:e}=await import(`./PcTest-BJl77IYO.js`);return{loadPcTestGame:e}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url);return{snapshot:await e().catch(e=>{throw console.warn(`Failed to download the test's game`,e),new Y(`saved_games.error.download_failed`)}),pcTest:!0}})}startCheatRestart(){return te(),this.startFromSnapshot(`the test panel's game`,async()=>{let{snapshot:e,arrival:t}=await c();return{snapshot:e,autosaveID:t.autosaveID??void 0,cheatArrival:t}})}startSavedGame(e,t,n=!1){return this.startFromSnapshot(`saved game ${e}`,async()=>{let r=n?await A.load(e):await se(e,t);if(typeof r==`string`)throw new Y(r===`not_found`?`saved_games.error.not_found`:`saved_games.error.download_failed`);return{snapshot:r,autosaveID:n&&(await A.find(e))?.auto?e:void 0}})}async startFromSnapshot(e,t){if(!this.starting)try{await this.launch(async({resolvedName:n,cosmetics:r},i)=>{let a=await t(),{readSnapshotHeader:o}=await M(async()=>{let{readSnapshotHeader:e}=await import(`./WorkerClient-h2Niobqr.js`).then(e=>e.r);return{readSnapshotHeader:e}},__vite__mapDeps([8,1,2,3,4]),import.meta.url),s;try{s=await o(a.snapshot)}catch(e){throw console.warn(`Saved game is not a snapshot this build reads`,e),new Y(`saved_games.error.unreadable`)}let c=s.humans[0];if(s.gameConfig.gameType!==j.Singleplayer||s.humans.length!==1)throw new Y(`saved_games.error.not_singleplayer`);console.log(`Resuming ${e} on ${s.gameConfig.gameMap} at tick ${s.tick}`);let l=E();return{gameID:l,gameStartInfo:{gameID:l,players:[{clientID:c.clientID,username:this.playedName(n,r.flag),clanTag:this.resolveClanTag(i,s.gameConfig.gameMode),cosmetics:r}],config:s.gameConfig,lobbyCreatedAt:Date.now()},...a,source:`singleplayer`}})}catch(e){e instanceof Y||console.error(`Failed to start the saved game`,e),i(),await l(x(e instanceof Y?e.messageKey:`saved_games.error.load_failed`))}}async startScenario(e,t){if(this.starting)return;let r=this.startAttempt+1;try{await this.launch(async({resolvedName:r,cosmetics:i},a)=>{let{scenarioBundleGameStart:o}=await M(async()=>{let{scenarioBundleGameStart:e}=await import(`./ScenarioStart-BzntwllH.js`);return{scenarioBundleGameStart:e}},__vite__mapDeps([9,1,2,3,4,10,11,8]),import.meta.url);return o(e,t,{username:this.playedName(r,i.flag),clanTag:this.resolveClanTag(a,n.FFA),cosmetics:i})},()=>I(e))}catch(e){if(console.error(`Failed to start the scenario`,e),r!==this.startAttempt)return;await l(x(e instanceof Ce?we(e.problem):`scenario_picker.error.start_failed`))}}async launch(e,t){this.starting=!0;let n=++this.startAttempt,r=document.querySelector(`game-starting-modal`),i=r instanceof o?r:null;this.overlayAttempt=n,i?.show();try{let r=document.querySelector(`username-input`),i=await this.resolveNameAndCosmetics(r);if(n!==this.startAttempt)return;let a=await e(i,r);if(n!==this.startAttempt||(await this.awaitMidgameAd(),n!==this.startAttempt))return;t?.(),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:a,bubbles:!0,composed:!0,cancelable:!0})),this.overlayAttempt=0,this.close()}finally{n===this.startAttempt&&(this.starting=!1),this.overlayAttempt===n&&(this.overlayAttempt=0,i?.hide())}}async loadNationCount(){let e=this.selectedMap;try{let t=await this.mapLoader.getMapData(e).manifest();this.selectedMap===e&&this.customMap===null&&this.setNationCount(t.nations.length)}catch(e){console.warn(`Failed to load nation count`,e)}}setNationCount(e){this.defaultNationCount=e,this.nations=this.compactMap?Math.max(0,Math.floor(e*.25)):e}};_([S()],$.prototype,`selectedMap`,void 0),_([S()],$.prototype,`selectedDifficulty`,void 0),_([S()],$.prototype,`nations`,void 0),_([S()],$.prototype,`defaultNationCount`,void 0),_([S()],$.prototype,`bots`,void 0),_([S()],$.prototype,`infiniteGold`,void 0),_([S()],$.prototype,`infiniteTroops`,void 0),_([S()],$.prototype,`compactMap`,void 0),_([S()],$.prototype,`maxTimer`,void 0),_([S()],$.prototype,`maxTimerValue`,void 0),_([S()],$.prototype,`instantBuild`,void 0),_([S()],$.prototype,`randomSpawn`,void 0),_([S()],$.prototype,`crowdControl`,void 0),_([S()],$.prototype,`crowdControlConnected`,void 0),_([S()],$.prototype,`useRandomMap`,void 0),_([S()],$.prototype,`gameMode`,void 0),_([S()],$.prototype,`teamCount`,void 0),_([S()],$.prototype,`showAchievements`,void 0),_([S()],$.prototype,`mapWins`,void 0),_([S()],$.prototype,`eligibleMaps`,void 0),_([S()],$.prototype,`userMeResponse`,void 0),_([S()],$.prototype,`goldMultiplier`,void 0),_([S()],$.prototype,`goldMultiplierValue`,void 0),_([S()],$.prototype,`startingGold`,void 0),_([S()],$.prototype,`startingGoldValue`,void 0),_([S()],$.prototype,`disabledUnits`,void 0),_([S()],$.prototype,`customAlliances`,void 0),_([S()],$.prototype,`customAllianceMinutes`,void 0),_([S()],$.prototype,`waterNukes`,void 0),_([S()],$.prototype,`worldEvents`,void 0),_([S()],$.prototype,`seasons`,void 0),_([S()],$.prototype,`doomsdayClock`,void 0),_([S()],$.prototype,`doomsdayClockSpeed`,void 0),_([S()],$.prototype,`overtime`,void 0),_([S()],$.prototype,`overtimeStartMinutes`,void 0),_([S()],$.prototype,`starting`,void 0),_([S()],$.prototype,`sharedSaveId`,void 0),_([S()],$.prototype,`scenarioSelection`,void 0),_([S()],$.prototype,`customMap`,void 0),_([S()],$.prototype,`lobbyPresets`,void 0),_([S()],$.prototype,`selectedPresetName`,void 0),$=_([D(`single-player-modal`)],$);export{J as MIDGAME_AD_DEADLINE_MS,q as START_PREPARE_DEADLINE_MS,$ as SinglePlayerModal};