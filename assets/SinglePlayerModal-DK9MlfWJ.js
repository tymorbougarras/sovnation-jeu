const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PcTest-v0JQZ7uV.js","./index-BXkuUgMe.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-01px1baH.css","./Transport-DvZJQntg.js","./BuildCategories-B_SRgxPy.js","./WorkerClient-DQTfZ8rc.js","./ScenarioStart-bTla3V4f.js","./ScenariosApi-D3WEnERr.js","./BrowserGzip-yBdhIeN4.js"])))=>i.map(i=>d[i]);
import{$i as e,Aa as t,Bo as n,Co as r,Ei as i,Er as a,Es as o,Fa as s,Fo as c,Fu as l,Go as u,Hi as d,Ii as ee,Io as f,Ir as p,Iu as m,Jr as te,Ko as h,Lo as g,Mo as ne,Ms as _,Mu as v,Pa as y,Pr as re,Pu as b,Ro as ie,Sl as ae,To as x,Uo as S,Zc as C,Zu as w,_i as T,bs as oe,d as se,es as ce,f as le,fl as ue,h as E,ju as D,kr as de,ls as O,m as fe,p as pe,pl as me,qo as he,r as ge,rd as k,td as _e,u as A,wo as ve}from"./index-BXkuUgMe.js";import{n as ye,r as be}from"./ModalHeader-uZLpX97G.js";import{t as j}from"./SovCountry-BNeSDt00.js";import{n as M,t as N}from"./SovRules-PQPcQUG2.js";import{t as xe}from"./SovFeatures-DGUvCCVC.js";import{m as Se,y as P}from"./ScenariosApi-D3WEnERr.js";import{a as F,i as I,t as Ce}from"./ScenarioPicker-FzIlTbsh.js";import{a as we,i as Te}from"./ScenarioPickerPanel-B7gx4etf.js";import{a as Ee,c as L,i as De,l as R,n as Oe,o as z,r as ke,s as B,t as Ae,u as V}from"./GameConfigHelpers-BDbxuRv5.js";var H=/^[A-Za-z0-9_-]{1,64}$/;function U(e){let t=e.trim();if(H.test(t))return t;try{let e=new URL(t),n=new URLSearchParams(e.hash.slice(1)).get(`save`);return n!==null&&H.test(n)?n:null}catch{return null}}function je(e){return`${ae.shareOrigin()}/#modal=single-player&save=${encodeURIComponent(e)}`}var W=class extends ie{constructor(...e){super(...e),this.signedIn=!1,this.sharedId=null,this.busy=!1,this.expanded=!1,this.saves=`loading`,this.shared=null,this.renamingId=null,this.renameValue=``,this.pendingId=null,this.rowError=null,this.codeValue=``,this.codeInvalid=!1}createRenderRoot(){return this}willUpdate(e){e.has(`signedIn`)&&e.get(`signedIn`)!==void 0&&this.refresh(),e.has(`sharedId`)&&(this.sharedId!==null&&this.expand(),this.loadShared())}expand(){this.expanded||(this.expanded=!0,this.refresh())}toggle(){this.expanded?this.expanded=!1:this.expand()}async refresh(){if(!this.expanded)return;this.saves=`loading`;let e=this.signedIn,t=e?await fe():await A.list();this.signedIn===e&&(this.saves=t===!1?`error`:t)}async loadShared(){let e=this.sharedId;if(e===null){this.shared=null;return}this.shared=`loading`;let t=await pe(e);this.sharedId===e&&(this.shared=t)}load(e,t){this.dispatchEvent(new CustomEvent(`load-saved-game`,{detail:t||this.signedIn?{id:e,shared:t}:{id:e,shared:t,local:!0},bubbles:!0,composed:!0}))}openCode(e){e?.preventDefault();let t=U(this.codeValue);if(this.codeInvalid=t===null,t!==null){if(this.codeValue=``,t===this.sharedId){this.loadShared();return}this.dispatchEvent(new CustomEvent(`open-shared-save`,{detail:t,bubbles:!0,composed:!0}))}}async pasteCode(){try{this.codeValue=(await navigator.clipboard.readText()).trim(),this.codeInvalid=!1}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}replace(e){Array.isArray(this.saves)&&(this.saves=this.saves.map(t=>t.id===e.id?e:t))}errorText(e,t){return _(e===`rejected`?t?`saved_games.error.name_not_shareable`:`saved_games.error.name_invalid`:e===`not_found`?`saved_games.error.not_found`:`saved_games.error.request_failed`)}async run(e,t,n){this.pendingId=e.id,this.rowError=null;try{let r=await t();return typeof r==`string`?(this.rowError={id:e.id,message:this.errorText(r,n)},!1):(this.replace(r),!0)}finally{this.pendingId=null}}async toggleShared(e){let t=!e.public;await this.run(e,()=>E(e.id,{public:t}),t)&&t&&await this.copyLink(e.id)}async copyLink(e){try{await ce(je(e)),o(_(`saved_games.link_copied`),`green`)}catch{o(_(`saved_games.error.copy_failed`),`red`)}}startRename(e){this.renamingId=e.id,this.renameValue=e.name,this.rowError=null}async submitRename(e){let t=this.renameValue.trim();if(t===``||t===e.name){this.renamingId=null;return}await this.run(e,()=>this.signedIn?E(e.id,{name:t}):A.rename(e.id,t),e.public)&&(this.renamingId=null)}async deleteSave(e){if(await ve(_(`saved_games.delete_confirm`,{name:e.name}))){this.pendingId=e.id,this.rowError=null;try{let t=await(this.signedIn?se(e.id):A.remove(e.id));if(t===!0||t===`not_found`){Array.isArray(this.saves)&&(this.saves=this.saves.filter(t=>t.id!==e.id));return}this.rowError={id:e.id,message:this.errorText(t,!1)}}finally{this.pendingId=null}}}details(e){return[O(e.map)??e.map,oe(e.tick/10),new Date(e.createdAt).toLocaleDateString()].join(` · `)}button(e,t,n={}){return S`<button
      type="button"
      class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${n.primary?`bg-blue-600 hover:bg-blue-500 text-[#fff]`:`bg-white/5 hover:bg-white/10 text-white/80 border border-white/10`}"
      data-action=${n.attr??``}
      ?disabled=${n.disabled??!1}
      @click=${t}
    >
      ${e}
    </button>`}renderCodeForm(){return S`<form class="flex flex-col gap-1" @submit=${this.openCode}>
      <div class="flex gap-2">
        <input
          type="text"
          class="flex-1 min-w-0 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
          placeholder=${_(`saved_games.code_placeholder`)}
          aria-label=${_(`saved_games.code_placeholder`)}
          data-save-code
          aria-invalid=${this.codeInvalid?`true`:`false`}
          aria-errormessage=${this.codeInvalid?`saved-game-code-error`:n}
          .value=${this.codeValue}
          @input=${e=>{this.codeValue=e.target.value,this.codeInvalid=!1}}
        />
        ${this.button(_(`common.paste`),()=>void this.pasteCode(),{attr:`paste-code`})}
        ${this.button(_(`saved_games.open`),()=>this.openCode(),{primary:!0,disabled:this.codeValue.trim()===``,attr:`open-code`})}
      </div>
      ${this.codeInvalid?S`<div
              id="saved-game-code-error"
              class="text-xs text-red-400"
              data-code-error
            >
              ${_(`saved_games.error.code_invalid`)}
            </div>`:null}
    </form>`}renderShared(){let e=this.shared;if(e===null)return null;let t;return t=e===`loading`?S`<div class="text-sm text-white/50">
        ${_(`saved_games.loading`)}
      </div>`:typeof e==`string`?S`<div class="text-sm text-red-400" data-shared-error>
        ${_(e===`not_found`?`saved_games.error.shared_not_found`:`saved_games.error.request_failed`)}
      </div>`:S`<div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${e.name}</div>
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(_(`saved_games.play`),()=>this.load(e.id,!0),{primary:!0,disabled:this.busy,attr:`play-shared`})}
      </div>`,S`<div
      class="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4"
      data-shared-save
    >
      <div
        class="mb-2 text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
      >
        ${_(`saved_games.shared_title`)}
      </div>
      ${t}
    </div>`}renderRow(e){let t=this.pendingId===e.id,n=this.renamingId===e.id,r=this.rowError?.id===e.id?this.rowError.message:null;return S`<li
      class="flex flex-col gap-2 rounded-lg bg-white/5 border border-white/10 p-3"
      data-save-id=${e.id}
    >
      <div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          ${n?S`<input
                  class="w-full rounded-md bg-black/30 border border-white/20 px-2 py-1 text-sm text-white"
                  maxlength="64"
                  aria-label=${_(`saved_games.rename`)}
                  .value=${this.renameValue}
                  @input=${e=>this.renameValue=e.target.value}
                  @keydown=${t=>{t.key===`Enter`&&this.submitRename(e),t.key===`Escape`&&(t.stopPropagation(),this.renamingId=null)}}
                />`:S`<div class="flex items-center gap-2">
                  <span class="font-semibold text-white truncate"
                    >${e.name}</span
                  >
                  ${`auto`in e&&e.auto?S`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/70"
                          data-auto-save
                          >${_(`saved_games.auto_badge`)}</span
                        >`:null}
                  ${e.public?S`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-300"
                          >${_(`saved_games.shared_badge`)}</span
                        >`:null}
                </div>`}
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(_(`saved_games.play`),()=>this.load(e.id,!1),{primary:!0,disabled:this.busy||t,attr:`play`})}
      </div>
      <div class="flex flex-wrap gap-2">
        ${n?S`${this.button(_(`saved_games.rename_save`),()=>void this.submitRename(e),{disabled:t,attr:`rename-save`})}
              ${this.button(_(`common.cancel`),()=>this.renamingId=null,{disabled:t})}`:this.button(_(`saved_games.rename`),()=>this.startRename(e),{disabled:t,attr:`rename`})}
        ${this.signedIn?this.button(_(e.public?`saved_games.unshare`:`saved_games.share`),()=>void this.toggleShared(e),{disabled:t,attr:`toggle-share`}):null}
        ${e.public?this.button(_(`saved_games.copy_link`),()=>void this.copyLink(e.id),{attr:`copy-link`}):null}
        ${this.button(_(`saved_games.delete`),()=>void this.deleteSave(e),{disabled:t,attr:`delete`})}
      </div>
      ${r===null?null:S`<div class="text-xs text-red-400" data-row-error>
              ${r}
            </div>`}
    </li>`}renderOwn(){let e=this.saves,t;return t=e===`loading`?S`<div class="text-sm text-white/50">
        ${_(`saved_games.loading`)}
      </div>`:e===`error`?S`<div class="text-sm text-red-400">
        ${_(`saved_games.error.list_failed`)}
      </div>`:e.length===0?S`<div class="text-sm text-white/50" data-saves-empty>
        ${_(`saved_games.empty`)}
      </div>`:S`<ul class="flex flex-col gap-2">
        ${e.map(e=>this.renderRow(e))}
      </ul>`,S`<div data-own-saves>${t}</div>`}render(){let e=this.expanded;return S`<div class="w-full">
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
        ${_(`saved_games.title`)}
      </button>
      ${e?S`<div class="mt-4 flex flex-col gap-4">
              ${p()?null:this.renderCodeForm()}${this.renderShared()}${this.renderOwn()}
            </div>`:null}
    </div>`}};x([f({type:Boolean})],W.prototype,`signedIn`,void 0),x([f({attribute:!1})],W.prototype,`sharedId`,void 0),x([f({type:Boolean})],W.prototype,`busy`,void 0),x([c()],W.prototype,`expanded`,void 0),x([c()],W.prototype,`saves`,void 0),x([c()],W.prototype,`shared`,void 0),x([c()],W.prototype,`renamingId`,void 0),x([c()],W.prototype,`renameValue`,void 0),x([c()],W.prototype,`pendingId`,void 0),x([c()],W.prototype,`rowError`,void 0),x([c()],W.prototype,`codeValue`,void 0),x([c()],W.prototype,`codeInvalid`,void 0),W=x([g(`saved-games-panel`)],W);var G=15e3,K=6e4;function q(e,t,n){let r,i=new Promise(e=>{r=setTimeout(()=>e(n()),t)});return Promise.race([e,i]).finally(()=>clearTimeout(r))}var J=class extends Error{constructor(e){super(e),this.messageKey=e}},Me=[w.City,w.DefensePost,w.Factory,w.SAMLauncher,w.HydrogenBomb,w.MIRV],Y={selectedMap:M,selectedDifficulty:v.Medium,bots:0,infiniteGold:!1,infiniteTroops:!1,compactMap:!1,maxTimer:!1,maxTimerValue:void 0,instantBuild:!1,randomSpawn:!1,crowdControl:!1,useRandomMap:!1,gameMode:l.FFA,teamCount:2,goldMultiplier:!1,goldMultiplierValue:void 0,startingGold:!1,startingGoldValue:void 0,disabledUnits:[],customAlliances:!1,customAllianceMinutes:void 0,waterNukes:!1,worldEvents:!1,doomsdayClock:!1,doomsdayClockSpeed:`normal`,overtime:!0,overtimeStartMinutes:50};function X(){return new C().tutorialDismissed()?Y.selectedDifficulty:v.Easy}var Z=null,Q=null;async function Ne(){return Z||(Q??=(async()=>{let e=new Set,t=!1;return await Promise.all(_e.map(async n=>{try{(await T.getMapData(n.type).manifest()).nations.length>0&&e.add(n.type)}catch{t=!0}})),t?(Q=null,null):(Z=e,e)})(),Q)}var $=class extends be{constructor(...e){super(...e),this.routerName=`single-player`,this.selectedMap=Y.selectedMap,this.selectedDifficulty=X(),this.nations=0,this.defaultNationCount=0,this.bots=Y.bots,this.infiniteGold=Y.infiniteGold,this.infiniteTroops=Y.infiniteTroops,this.compactMap=Y.compactMap,this.maxTimer=Y.maxTimer,this.maxTimerValue=Y.maxTimerValue,this.instantBuild=Y.instantBuild,this.randomSpawn=Y.randomSpawn,this.crowdControl=Y.crowdControl,this.crowdControlConnected=i().isConnected(),this.stopWatchingCrowdControl=null,this.useRandomMap=Y.useRandomMap,this.gameMode=Y.gameMode,this.teamCount=Y.teamCount,this.showAchievements=!1,this.mapWins=new Map,this.eligibleMaps=null,this.userMeResponse=!1,this.goldMultiplier=Y.goldMultiplier,this.goldMultiplierValue=Y.goldMultiplierValue,this.startingGold=Y.startingGold,this.startingGoldValue=Y.startingGoldValue,this.disabledUnits=[...Y.disabledUnits],this.customAlliances=Y.customAlliances,this.customAllianceMinutes=Y.customAllianceMinutes,this.waterNukes=Y.waterNukes,this.worldEvents=Y.worldEvents,this.doomsdayClock=Y.doomsdayClock,this.doomsdayClockSpeed=Y.doomsdayClockSpeed,this.overtime=Y.overtime,this.overtimeStartMinutes=Y.overtimeStartMinutes,this.starting=!1,this.sharedSaveId=null,this.scenarioSelection=null,this.customMap=null,this.customMapPick=0,this.startAttempt=0,this.overlayAttempt=0,this.mapLoader=T,this.userSettings=new C,this.lobbyPresets=[],this.selectedPresetName=``,this.toggleAchievements=()=>{this.showAchievements=!this.showAchievements,this.showAchievements&&this.ensureEligibleMaps()},this.handleUserMeResponse=e=>{this.userMeResponse=e.detail,I(e.detail)||(this.scenarioSelection=null,this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount())),this.applyAchievements(e.detail)},this.handlePresetSelect=e=>{this.selectedPresetName=e.detail},this.handlePresetLoad=async e=>{let t=e.detail,n=this.lobbyPresets.find(e=>e.name.toLowerCase()===t.toLowerCase());n&&(await this.importPresetConfig(n.config),this.selectedPresetName=n.name,o(_(`lobby_config.preset.loaded`),`green`))},this.handlePresetSave=e=>{if(this.customMap!==null){o(_(`lobby_config.preset.no_custom_map`),`red`);return}let t=e.detail,n=me(t,this.exportPresetConfig(),this.userSettings);if(!n){o(_(`lobby_config.preset.save_failed`),`red`);return}this.lobbyPresets=n;let r=n.find(e=>e.name.toLowerCase()===t.trim().toLowerCase());this.selectedPresetName=r?r.name:t.trim(),o(_(`lobby_config.preset.saved`),`green`)},this.handlePresetDelete=e=>{let t=e.detail,n=ue(t,this.userSettings);if(!n){o(_(`lobby_config.preset.delete_failed`),`red`);return}this.lobbyPresets=n,this.selectedPresetName.toLowerCase()===t.toLowerCase()&&(this.selectedPresetName=``),o(_(`lobby_config.preset.deleted`),`green`)},this.handleConfigRandomMapSelected=()=>{this.handleSelectRandomMap()},this.closeCount=0,this.openBrowser=e=>{let t=e.detail,n=this.closeCount;te(`scenario-browser-modal`,()=>{n===this.closeCount&&this.querySelector(`scenario-browser-picker`)?.open({tab:t})})},this.handleBrowserPick=e=>{e.detail.kind===`map`&&this.querySelector(`game-config-settings`)?.showCustomMap(),this.applyBrowserPick(e.detail)},this.handleCustomMapPick=e=>this.pickCustomMap(e.detail),this.handleConfigMapSelected=e=>{let t=e;this.handleMapSelection(t.detail.map)},this.handleConfigDifficultySelected=e=>{let t=e;this.handleDifficultySelection(t.detail.difficulty)},this.handleConfigDoomsdayClockSpeedSelected=e=>{let t=e;this.doomsdayClockSpeed=t.detail.speed},this.handleConfigGameModeSelected=e=>{let t=e;this.handleGameModeSelection(t.detail.mode)},this.handleConfigTeamCountSelected=e=>{let t=e;this.handleTeamCountSelection(t.detail.count)},this.handleConfigOptionToggleChanged=e=>{let{labelKey:t,checked:n}=e.detail;switch(t){case`game_settings.instant_build`:this.instantBuild=n;break;case`game_settings.random_spawn`:this.randomSpawn=n;break;case`game_settings.crowd_control`:this.crowdControl=n;break;case`game_settings.infinite_gold`:this.infiniteGold=n;break;case`game_settings.infinite_troops`:this.infiniteTroops=n;break;case`game_settings.compact_map`:this.handleCompactMapChange(n);break;case`game_settings.water_nukes`:this.waterNukes=n;break;case`game_settings.world_events`:this.worldEvents=n;break;case`game_settings.doomsday_clock`:this.doomsdayClock=n;break;default:break}},this.handleConfigUnitToggleChanged=e=>{let{unit:t,checked:n}=e.detail;this.disabledUnits=De(this.disabledUnits,t,n)},this.handleBotsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>1e3||(this.bots=t)},this.handleNationsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>400||(this.nations=t)},this.handleMaxTimerToggle=(e,t)=>{this.maxTimer=e,this.maxTimerValue=V(t)},this.handleGoldMultiplierToggle=(e,t)=>{this.goldMultiplier=e,this.goldMultiplierValue=V(t)},this.handleStartingGoldToggle=(e,t)=>{this.startingGold=e,this.startingGoldValue=V(t)},this.handleCustomAlliancesToggle=(e,t)=>{this.customAlliances=e,this.customAllianceMinutes=V(t)},this.handleOvertimeToggle=(e,t)=>{this.overtime=e,this.overtimeStartMinutes=V(t)},this.handleOvertimeMinutesKeyDown=e=>{L(e,[`-`,`+`,`e`])},this.handleOvertimeMinutesInput=e=>{let t=e.target,n=B(t,{min:1,max:120,stripPattern:/[e+-]/gi});n!==void 0&&(this.overtimeStartMinutes=n)},this.handleCustomAllianceMinutesKeyDown=e=>{L(e,[`-`,`+`,`e`])},this.handleCustomAllianceMinutesInput=e=>{let t=e.target,n=B(t,{min:0,max:15});n!==void 0&&(this.customAllianceMinutes=n)},this.handleMaxTimerValueKeyDown=e=>{L(e,[`-`,`+`,`e`])},this.handleMaxTimerValueChanges=e=>{let t=e.target,n=B(t,{min:1,max:120,stripPattern:/[e+-]/gi});this.maxTimerValue=n},this.handleGoldMultiplierValueKeyDown=e=>{L(e,[`+`,`-`,`e`,`E`])},this.handleGoldMultiplierValueChanges=e=>{let t=e.target,n=z(t,{min:.1,max:1e3});n===void 0?(this.goldMultiplierValue=void 0,t.value=``):this.goldMultiplierValue=n},this.handleStartingGoldValueKeyDown=e=>{L(e,[`-`,`+`,`e`,`E`])},this.handleStartingGoldValueChanges=e=>{let t=e.target,n=z(t,{min:.1,max:1e3});n===void 0?(this.startingGoldValue=void 0,t.value=``):this.startingGoldValue=n},this.handleLoadSavedGame=e=>{let{id:t,shared:n,local:r}=e.detail;this.startSavedGame(t,n,r)},this.handleScenarioSelection=e=>{e.currentTarget.isConnected&&(this.scenarioSelection=e.detail,this.scenarioSelection!==null&&this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount()))},this.handleStart=()=>{let e=this.scenarioSelection;e!==`pending`&&(e===null?this.startGame():this.startScenario(e.bundle,e.nationID))}}connectedCallback(){super.connectedCallback(),this.stopWatchingCrowdControl=i().onChange(()=>{this.crowdControlConnected=i().isConnected()}),this.lobbyPresets=this.userSettings.getLobbyPresets(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse);let e=de();e!==null&&(this.userMeResponse=e.response,this.applyAchievements(e.response)),this.loadNationCount()}disconnectedCallback(){this.stopWatchingCrowdControl?.(),this.stopWatchingCrowdControl=null,document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}async ensureEligibleMaps(){if(this.eligibleMaps)return;let e=await Ne();e&&(this.eligibleMaps=e)}medalCounts(){let e={[v.Easy]:0,[v.Medium]:0,[v.Hard]:0,[v.Impossible]:0};if(!this.eligibleMaps)return e;for(let[t,n]of this.mapWins)if(this.eligibleMaps.has(t))for(let t of n)e[t]++;return e}renderNotLoggedInBanner(){return S``}applyAchievements(e){if(!e){this.mapWins=new Map;return}let t=e.player.achievements.singleplayerMap,n=new Map;for(let e of t){let{mapName:t,difficulty:r}=e??{},i=typeof t==`string`&&Object.values(k).includes(t),a=typeof r==`string`&&Object.values(v).includes(r);if(!i||!a)continue;let o=t,s=n.get(o)??new Set;s.add(r),n.set(o,s)}this.mapWins=n}renderHeaderSlot(){let e=t(this.userMeResponse);return ye({title:_(`main.solo`)||`Solo`,onBack:()=>this.close(),ariaLabel:_(`common.back`),rightContent:S`<div class="flex flex-wrap items-center gap-2">
          ${p()?n:S`<lobby-preset-controls
                  .presets=${this.lobbyPresets}
                  .selectedName=${this.selectedPresetName}
                  @preset-select=${this.handlePresetSelect}
                  @preset-load=${this.handlePresetLoad}
                  @preset-save=${this.handlePresetSave}
                  @preset-delete=${this.handlePresetDelete}
                ></lobby-preset-controls>`}
          ${e?S`<button
                  @click=${this.toggleAchievements}
                  class="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all shrink-0 ${this.showAchievements?`bg-yellow-500/10 border-yellow-500/30 text-yellow-400`:`text-white/60`}"
                >
                  <img
                    src=${ne(`images/MedalIconWhite.svg`)}
                    class="w-4 h-4 opacity-80 shrink-0"
                    style="${this.showAchievements?``:`filter: grayscale(1);`}"
                  />
                  <span
                    class="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                    >${_(`single_modal.toggle_achievements`)}</span
                  >
                </button>`:this.renderNotLoggedInBanner()}
        </div>
        ${e&&this.showAchievements?this.renderMedalOverview():null}`})}renderMedalOverview(){let e=this.medalCounts(),t=this.eligibleMaps?.size??null;return S`<div class="basis-full w-full">
      <div
        class="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 rounded-xl border border-yellow-500/20 bg-yellow-500/5"
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-yellow-400/80 shrink-0"
        >
          ${_(`single_modal.medals_earned`)}
        </span>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          ${Te.map(t=>this.renderMedalStat(t,e[t]))}
        </div>
        <span
          class="ml-auto text-[11px] font-semibold uppercase tracking-wider text-white/40 shrink-0"
        >
          ${_(`single_modal.medals_of_maps`,{total:t??`…`})}
        </span>
      </div>
    </div>`}renderMedalStat(e,t){return S`<div
      class="flex items-center gap-1.5"
      title=${_(`difficulty.${e.toLowerCase()}`)}
    >
      ${we(e,`w-4 h-4`)}
      <span class="text-xs font-medium text-white/50 hidden sm:inline"
        >${_(`difficulty.${e.toLowerCase()}`)}</span
      >
      <span class="text-sm font-bold text-white tabular-nums">${t}</span>
    </div>`}render(){return S`${super.render()}
      <scenario-browser-picker
        @browser-pick=${this.handleBrowserPick}
      ></scenario-browser-picker>`}renderBody(){let e=p(),n=S`<toggle-input-card
      .labelKey=${`game_settings.max_timer`}
      .checked=${this.maxTimer}
      .inputId=${`end-timer-value`}
      .inputMin=${1}
      .inputMax=${120}
      .inputValue=${this.maxTimerValue}
      .inputAriaLabel=${_(`game_settings.max_timer`)}
      .inputPlaceholder=${_(`game_settings.mins_placeholder`)}
      .defaultInputValue=${30}
      .minValidOnEnable=${1}
      .onToggle=${this.handleMaxTimerToggle}
      .onInput=${this.handleMaxTimerValueChanges}
      .onKeyDown=${this.handleMaxTimerValueKeyDown}
    ></toggle-input-card>`,r=[...e?[]:[n],S`<toggle-input-card
        .labelKey=${`game_settings.gold_multiplier`}
        .checked=${this.goldMultiplier}
        .inputId=${`gold-multiplier-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.goldMultiplierValue}
        .inputAriaLabel=${_(`game_settings.gold_multiplier`)}
        .inputPlaceholder=${`2.0x`}
        .defaultInputValue=${2}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleGoldMultiplierToggle}
        .onChange=${this.handleGoldMultiplierValueChanges}
        .onKeyDown=${this.handleGoldMultiplierValueKeyDown}
      ></toggle-input-card>`,S`<toggle-input-card
        .labelKey=${`game_settings.starting_gold`}
        .checked=${this.startingGold}
        .inputId=${`starting-gold-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.startingGoldValue}
        .inputAriaLabel=${_(`game_settings.starting_gold`)}
        .inputPlaceholder=${`5`}
        .defaultInputValue=${5}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleStartingGoldToggle}
        .onChange=${this.handleStartingGoldValueChanges}
        .onKeyDown=${this.handleStartingGoldValueKeyDown}
      ></toggle-input-card>`,S`<toggle-input-card
        .labelKey=${`game_settings.overtime`}
        .checked=${this.overtime}
        .inputMin=${1}
        .inputMax=${120}
        .inputStep=${1}
        .inputValue=${this.overtimeStartMinutes}
        .inputAriaLabel=${_(`game_settings.overtime`)}
        .inputPlaceholder=${_(`game_settings.mins_placeholder`)}
        .defaultInputValue=${30}
        .minValidOnEnable=${1}
        .onToggle=${this.handleOvertimeToggle}
        .onInput=${this.handleOvertimeMinutesInput}
        .onKeyDown=${this.handleOvertimeMinutesKeyDown}
      ></toggle-input-card>`];return S`
      <div class="flex flex-col h-full">
        <div
          class="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-6 pt-4 pb-6 mx-auto w-full max-w-5xl"
        >
          <saved-games-panel
            class="block mb-6"
            .signedIn=${t(this.userMeResponse)}
            .sharedId=${this.sharedSaveId}
            .busy=${this.starting}
            @load-saved-game=${this.handleLoadSavedGame}
            @open-shared-save=${e=>this.sharedSaveId=e.detail}
          ></saved-games-panel>
          ${I(this.userMeResponse)?S`<scenario-picker-panel
                  class="block mb-6"
                  .busy=${this.starting}
                  @scenario-selection=${this.handleScenarioSelection}
                  @open-scenario-browser=${this.openBrowser}
                ></scenario-picker-panel>`:null}
          <game-config-settings
            class="block"
            .sectionGapClass=${`space-y-6`}
            .settings=${{map:{selected:this.customMap===null?this.selectedMap:D,useRandom:this.useRandomMap,showMedals:this.showAchievements,mapWins:this.mapWins,customTab:I(this.userMeResponse)?S`<custom-map-list
                      .busy=${this.starting}
                      .selected=${this.customMap}
                      @custom-map-pick=${this.handleCustomMapPick}
                      @open-scenario-browser=${this.openBrowser}
                    ></custom-map-list>`:void 0},difficulty:{selected:this.selectedDifficulty,disabled:this.nations===0},gameMode:{selected:this.gameMode,hidden:e},teamCount:{selected:this.teamCount},options:{bots:{value:this.bots,labelKey:`game_settings.bots`,disabledKey:`common.disabled`},nations:{value:this.nations,defaultValue:this.defaultNationCount,labelKey:`game_settings.nations`,disabledKey:`common.disabled`},toggles:[{labelKey:`game_settings.instant_build`,checked:this.instantBuild},{labelKey:`game_settings.random_spawn`,checked:this.randomSpawn},...this.crowdControlConnected?[{labelKey:`game_settings.crowd_control`,checked:this.crowdControl}]:[],{labelKey:`game_settings.infinite_gold`,checked:this.infiniteGold},{labelKey:`game_settings.infinite_troops`,checked:this.infiniteTroops},...e?[]:[{labelKey:`game_settings.compact_map`,checked:this.compactMap},{labelKey:`game_settings.water_nukes`,checked:this.waterNukes}],...e?[]:[{labelKey:`game_settings.world_events`,checked:this.worldEvents},{labelKey:`game_settings.doomsday_clock`,checked:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed}]],inputCards:r},unitTypes:e?void 0:{titleKey:`game_settings.disable_units`,disabledUnits:this.disabledUnits}}}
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
          ${t(this.userMeResponse)&&this.scenarioSelection===null&&this.hasOptionsChanged()?S`<div
                  class="mb-4 px-4 py-3 rounded-xl bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-wider text-center"
                >
                  ${_(`single_modal.options_changed_no_achievements`)}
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
    `}hasOptionsChanged(){return this.nations!==this.defaultNationCount||this.bots!==Y.bots||this.infiniteGold!==Y.infiniteGold||this.infiniteTroops!==Y.infiniteTroops||this.compactMap!==Y.compactMap||this.maxTimer!==Y.maxTimer||this.instantBuild!==Y.instantBuild||this.randomSpawn!==Y.randomSpawn||this.crowdControl!==Y.crowdControl||this.gameMode!==Y.gameMode||this.goldMultiplier!==Y.goldMultiplier||this.startingGold!==Y.startingGold||this.customAlliances!==Y.customAlliances||this.customAllianceMinutes!==Y.customAllianceMinutes||this.waterNukes!==Y.waterNukes||this.worldEvents!==Y.worldEvents||this.doomsdayClock!==Y.doomsdayClock||this.doomsdayClock&&this.doomsdayClockSpeed!==Y.doomsdayClockSpeed||this.overtime!==Y.overtime||this.disabledUnits.length>0}onClose(){if(this.closeCount++,this.startAttempt++,this.overlayAttempt!==0){this.overlayAttempt=0;let e=document.querySelector(`game-starting-modal`);e instanceof a&&e.hide()}this.sharedSaveId=null,this.scenarioSelection=null;let e=this.querySelector(`scenario-browser-picker`);e?.isOpen?.()&&e.close(),this.querySelector(`scenario-picker-panel`)?.reset(),this.resetOptions()}async startTutorial(){d(),!this.starting&&await this.launch(async({resolvedName:e,cosmetics:t},n)=>{let r=s();return{gameID:r,gameStartInfo:{gameID:r,players:[{clientID:y(),username:this.playedName(e,t.flag),clanTag:this.resolveClanTag(n,l.FFA),cosmetics:t,nation:j(t.flag)}],config:{gameMap:k.Tutorial,gameMapSize:b.Normal,gameType:m.Singleplayer,gameMode:l.FFA,difficulty:v.Easy,bots:0,nations:`default`,infiniteGold:!1,donateGold:!1,donateTroops:!1,infiniteTroops:!1,instantBuild:!1,randomSpawn:!1,disableAlliances:!0,disabledUnits:Me,startingGold:75e4,tutorial:!0},lobbyCreatedAt:Date.now()},source:`singleplayer`}})}async startSoloWithGuide(){d(),this.resetOptions(),this.selectedDifficulty=v.Easy,await this.loadNationCount(),new C().setTutorialDismissed(!1),await this.startGame()}resetOptions(){this.starting=!1,this.selectedPresetName=``,this.selectedMap=Y.selectedMap,this.clearCustomMap(),this.selectedDifficulty=X(),this.gameMode=Y.gameMode,this.useRandomMap=Y.useRandomMap,this.bots=Y.bots,this.nations=0,this.defaultNationCount=0,this.infiniteGold=Y.infiniteGold,this.infiniteTroops=Y.infiniteTroops,this.compactMap=Y.compactMap,this.maxTimer=Y.maxTimer,this.maxTimerValue=Y.maxTimerValue,this.instantBuild=Y.instantBuild,this.randomSpawn=Y.randomSpawn,this.crowdControl=Y.crowdControl,this.teamCount=Y.teamCount,this.disabledUnits=[...Y.disabledUnits],this.goldMultiplier=Y.goldMultiplier,this.goldMultiplierValue=Y.goldMultiplierValue,this.startingGold=Y.startingGold,this.startingGoldValue=Y.startingGoldValue,this.customAlliances=Y.customAlliances,this.customAllianceMinutes=Y.customAllianceMinutes,this.waterNukes=Y.waterNukes,this.worldEvents=Y.worldEvents,this.doomsdayClock=Y.doomsdayClock,this.doomsdayClockSpeed=Y.doomsdayClockSpeed,this.overtime=Y.overtime,this.overtimeStartMinutes=Y.overtimeStartMinutes}onOpen(e){this.crowdControlConnected=i().isConnected(),this.lobbyPresets=this.userSettings.getLobbyPresets();let t=e?.save;this.sharedSaveId=typeof t==`string`?U(t):null,this.querySelector(`saved-games-panel`)?.refresh(),this.loadNationCount();let n=re(e);n!==null&&this.applyBrowserPick(n),d()}exportPresetConfig(){return{gameMap:this.selectedMap,useRandomMap:this.useRandomMap,compactMap:this.compactMap,difficulty:this.selectedDifficulty,gameMode:this.gameMode,teamCount:this.teamCount,bots:this.bots,nations:R(this.nations,this.defaultNationCount),infiniteGold:this.infiniteGold,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,maxTimer:this.maxTimer,maxTimerValue:this.maxTimerValue,disabledUnits:[...this.disabledUnits],goldMultiplier:this.goldMultiplier,goldMultiplierValue:this.goldMultiplierValue,startingGold:this.startingGold,startingGoldValue:this.startingGoldValue,customAlliances:this.customAlliances,customAllianceMinutes:this.customAllianceMinutes,waterNukes:this.waterNukes,worldEvents:this.worldEvents,doomsdayClock:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed,overtime:this.overtime,overtimeStartMinutes:this.overtimeStartMinutes}}async importPresetConfig(e){this.clearCustomMap(),this.useRandomMap=!1,this.selectedMap=xe.includes(e.gameMap)?e.gameMap:M,this.compactMap=e.compactMap??!1,this.selectedDifficulty=e.difficulty,this.gameMode=e.gameMode,this.teamCount=e.teamCount,this.bots=e.bots,this.infiniteGold=e.infiniteGold??!1,this.infiniteTroops=e.infiniteTroops??!1,this.instantBuild=e.instantBuild??!1,this.randomSpawn=e.randomSpawn??!1,this.maxTimer=e.maxTimer??!1,this.maxTimerValue=e.maxTimerValue,this.disabledUnits=e.disabledUnits?[...e.disabledUnits]:[],this.goldMultiplier=e.goldMultiplier??!1,this.goldMultiplierValue=e.goldMultiplierValue,this.startingGold=e.startingGold??!1,this.startingGoldValue=e.startingGoldValue,this.customAlliances=e.customAlliances??!1,this.customAllianceMinutes=e.customAllianceMinutes,this.waterNukes=e.waterNukes??!1,this.worldEvents=e.worldEvents??Y.worldEvents,this.doomsdayClock=e.doomsdayClock??!1,this.doomsdayClockSpeed=e.doomsdayClockSpeed??`normal`,this.overtime=e.overtime??Y.overtime,this.overtimeStartMinutes=e.overtimeStartMinutes,await this.loadNationCount(),e.nations!==void 0&&(this.nations=Ee(e.nations,this.defaultNationCount))}handleSelectRandomMap(){this.clearCustomMap(),this.useRandomMap=!0,this.selectedMap=ke(),this.loadNationCount()}handleMapSelection(e){this.clearCustomMap(),this.selectedMap=e,this.useRandomMap=!1,this.loadNationCount()}clearCustomMap(){this.customMapPick++,this.customMap=null}customMapReady(){return this.customMap===null||typeof this.customMap.download!=`string`}applyBrowserPick(e){e.kind===`map`?this.pickCustomMap(e.entry):this.updateComplete.then(()=>this.querySelector(`scenario-picker-panel`)?.preselect(e.entry))}async pickCustomMap(e){if(this.starting)return;let t=++this.customMapPick;this.querySelector(`scenario-picker-panel`)?.reset(),this.useRandomMap=!1,this.customMap={entry:e,download:`loading`};let n=await Ce(e.id);t===this.customMapPick&&(this.customMap={entry:e,download:n},typeof n!=`string`&&this.setNationCount(n.bundle.files.manifest.nations.length))}handleDifficultySelection(e){this.selectedDifficulty=e}handleCompactMapChange(e){this.compactMap=e,this.bots=Ae(this.bots,e),this.nations=Oe(this.nations,this.defaultNationCount,e)}getEndTimerInput(){return this.renderRoot.querySelector(`#end-timer-value`)??this.querySelector(`#end-timer-value`)}handleGameModeSelection(e){this.gameMode=e}handleTeamCountSelection(e){this.teamCount=e}async resolveNameAndCosmetics(e){let t=()=>e?.resolvedName()??h();return await q((async()=>{await e?.whenSeeded();let t=e?.rerollIfAnonymized()??h(),n=new C().anonymizeToggle();return{resolvedName:t,cosmetics:await ee({verified:t.verified,anonymized:n})}})(),G,()=>{console.warn(`Start preparation exceeded its deadline; starting on defaults`);let e=t();return{resolvedName:e,cosmetics:e.verified?{verified:!0}:{}}})}awaitMidgameAd(){return q(u.requestMidgameAd(),K,()=>{console.warn(`Midgame ad never signalled completion; starting anyway`)})}playedName(e,t){return(e.source===`generated`||he(e.name)?ge(j(t)):null)??e.name}resolveClanTag(e,t){return this.userSettings.anonymizeToggle()&&(t===l.FFA||this.userSettings.anonymizeHideClanTagInTeams())?null:e?.getClanTag()??null}async startGame(){if(this.starting)return;let e;if(this.maxTimer){if(!this.maxTimerValue||this.maxTimerValue<=0){console.error(`Max timer is enabled but no valid value is set`),await r(_(`single_modal.max_timer_invalid`)||`Please enter a valid max timer value (1-120 minutes)`);let e=this.getEndTimerInput();e&&(e.focus(),e.select());return}e=Math.max(1,Math.min(120,this.maxTimerValue))}let t=this.customMap?.download,n=t===void 0||typeof t==`string`?null:t,i=n===null?void 0:()=>P(n.bundle);await this.launch(async({resolvedName:t,cosmetics:r},i)=>{console.log(n===null?`Starting single player game with map: ${k[this.selectedMap]}${this.useRandomMap?` (Randomly selected)`:``}`:`Starting single player game on custom map ${n.customMap.id} v${n.customMap.version}`);let a=y(),o=s();return{gameID:o,gameStartInfo:{gameID:o,players:[{clientID:a,username:this.playedName(t,r.flag),clanTag:this.resolveClanTag(i,this.gameMode),cosmetics:r,nation:j(r.flag)}],config:{...n===null?{gameMap:this.selectedMap}:{gameMap:D,customMap:n.customMap},gameMapSize:this.compactMap?b.Compact:b.Normal,gameType:m.Singleplayer,gameMode:this.gameMode,playerTeams:this.teamCount,difficulty:this.selectedDifficulty,maxTimerValue:e,bots:this.bots,infiniteGold:this.infiniteGold,donateGold:this.gameMode===l.Team,donateTroops:this.gameMode===l.Team,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,...this.crowdControl?{crowdControl:!0}:{},disabledUnits:this.disabledUnits.filter(e=>Object.values(w).includes(e)),nations:R(this.nations,this.defaultNationCount),...this.goldMultiplier&&this.goldMultiplierValue?{goldMultiplier:this.goldMultiplierValue}:{},...this.startingGold&&this.startingGoldValue!==void 0?{startingGold:Math.round(this.startingGoldValue*1e6)}:{humanStartingGold:N},...this.customAlliances?{customAllianceDuration:this.customAllianceMinutes??0}:{},...this.waterNukes?{waterNukes:!0}:{},...this.worldEvents?{}:{worldEvents:!1},...this.doomsdayClock?{doomsdayClock:{enabled:!0,speed:this.doomsdayClockSpeed}}:{},overtime:this.overtime?{enabled:!0,startMinutes:this.overtimeStartMinutes??50}:{enabled:!1},winThresholdTenths:250},lobbyCreatedAt:Date.now()},source:`singleplayer`}},i)}resumeLocalSave(e){return this.startSavedGame(e,!1,!0)}startPcTest(){return this.startFromSnapshot(`the PC test`,async()=>{let{loadPcTestGame:t}=await e(async()=>{let{loadPcTestGame:e}=await import(`./PcTest-v0JQZ7uV.js`);return{loadPcTestGame:e}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url);return{snapshot:await t().catch(e=>{throw console.warn(`Failed to download the test's game`,e),new J(`saved_games.error.download_failed`)}),pcTest:!0}})}startSavedGame(e,t,n=!1){return this.startFromSnapshot(`saved game ${e}`,async()=>{let r=n?await A.load(e):await le(e,t);if(typeof r==`string`)throw new J(r===`not_found`?`saved_games.error.not_found`:`saved_games.error.download_failed`);return{snapshot:r,autosaveID:n&&(await A.find(e))?.auto?e:void 0}})}async startFromSnapshot(t,n){if(!this.starting)try{await this.launch(async({resolvedName:r,cosmetics:i},a)=>{let o=await n(),{readSnapshotHeader:c}=await e(async()=>{let{readSnapshotHeader:e}=await import(`./WorkerClient-DQTfZ8rc.js`).then(e=>e.r);return{readSnapshotHeader:e}},__vite__mapDeps([7,1,2,3,4]),import.meta.url),l;try{l=await c(o.snapshot)}catch(e){throw console.warn(`Saved game is not a snapshot this build reads`,e),new J(`saved_games.error.unreadable`)}let u=l.humans[0];if(l.gameConfig.gameType!==m.Singleplayer||l.humans.length!==1)throw new J(`saved_games.error.not_singleplayer`);console.log(`Resuming ${t} on ${l.gameConfig.gameMap} at tick ${l.tick}`);let d=s();return{gameID:d,gameStartInfo:{gameID:d,players:[{clientID:u.clientID,username:this.playedName(r,i.flag),clanTag:this.resolveClanTag(a,l.gameConfig.gameMode),cosmetics:i}],config:l.gameConfig,lobbyCreatedAt:Date.now()},...o,source:`singleplayer`}})}catch(e){e instanceof J||console.error(`Failed to start the saved game`,e),await r(_(e instanceof J?e.messageKey:`saved_games.error.load_failed`))}}async startScenario(t,n){if(this.starting)return;let i=this.startAttempt+1;try{await this.launch(async({resolvedName:r,cosmetics:i},a)=>{let{scenarioBundleGameStart:o}=await e(async()=>{let{scenarioBundleGameStart:e}=await import(`./ScenarioStart-bTla3V4f.js`);return{scenarioBundleGameStart:e}},__vite__mapDeps([8,1,2,3,4,9,10,7]),import.meta.url);return o(t,n,{username:this.playedName(r,i.flag),clanTag:this.resolveClanTag(a,l.FFA),cosmetics:i})},()=>P(t))}catch(e){if(console.error(`Failed to start the scenario`,e),i!==this.startAttempt)return;await r(_(e instanceof Se?F(e.problem):`scenario_picker.error.start_failed`))}}async launch(e,t){this.starting=!0;let n=++this.startAttempt,r=document.querySelector(`game-starting-modal`),i=r instanceof a?r:null;this.overlayAttempt=n,i?.show();try{let r=document.querySelector(`username-input`),i=await this.resolveNameAndCosmetics(r);if(n!==this.startAttempt)return;let a=await e(i,r);if(n!==this.startAttempt||(await this.awaitMidgameAd(),n!==this.startAttempt))return;t?.(),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:a,bubbles:!0,composed:!0,cancelable:!0})),this.overlayAttempt=0,this.close()}finally{n===this.startAttempt&&(this.starting=!1),this.overlayAttempt===n&&(this.overlayAttempt=0,i?.hide())}}async loadNationCount(){let e=this.selectedMap;try{let t=await this.mapLoader.getMapData(e).manifest();this.selectedMap===e&&this.customMap===null&&this.setNationCount(t.nations.length)}catch(e){console.warn(`Failed to load nation count`,e)}}setNationCount(e){this.defaultNationCount=e,this.nations=this.compactMap?Math.max(0,Math.floor(e*.25)):e}};x([c()],$.prototype,`selectedMap`,void 0),x([c()],$.prototype,`selectedDifficulty`,void 0),x([c()],$.prototype,`nations`,void 0),x([c()],$.prototype,`defaultNationCount`,void 0),x([c()],$.prototype,`bots`,void 0),x([c()],$.prototype,`infiniteGold`,void 0),x([c()],$.prototype,`infiniteTroops`,void 0),x([c()],$.prototype,`compactMap`,void 0),x([c()],$.prototype,`maxTimer`,void 0),x([c()],$.prototype,`maxTimerValue`,void 0),x([c()],$.prototype,`instantBuild`,void 0),x([c()],$.prototype,`randomSpawn`,void 0),x([c()],$.prototype,`crowdControl`,void 0),x([c()],$.prototype,`crowdControlConnected`,void 0),x([c()],$.prototype,`useRandomMap`,void 0),x([c()],$.prototype,`gameMode`,void 0),x([c()],$.prototype,`teamCount`,void 0),x([c()],$.prototype,`showAchievements`,void 0),x([c()],$.prototype,`mapWins`,void 0),x([c()],$.prototype,`eligibleMaps`,void 0),x([c()],$.prototype,`userMeResponse`,void 0),x([c()],$.prototype,`goldMultiplier`,void 0),x([c()],$.prototype,`goldMultiplierValue`,void 0),x([c()],$.prototype,`startingGold`,void 0),x([c()],$.prototype,`startingGoldValue`,void 0),x([c()],$.prototype,`disabledUnits`,void 0),x([c()],$.prototype,`customAlliances`,void 0),x([c()],$.prototype,`customAllianceMinutes`,void 0),x([c()],$.prototype,`waterNukes`,void 0),x([c()],$.prototype,`worldEvents`,void 0),x([c()],$.prototype,`doomsdayClock`,void 0),x([c()],$.prototype,`doomsdayClockSpeed`,void 0),x([c()],$.prototype,`overtime`,void 0),x([c()],$.prototype,`overtimeStartMinutes`,void 0),x([c()],$.prototype,`starting`,void 0),x([c()],$.prototype,`sharedSaveId`,void 0),x([c()],$.prototype,`scenarioSelection`,void 0),x([c()],$.prototype,`customMap`,void 0),x([c()],$.prototype,`lobbyPresets`,void 0),x([c()],$.prototype,`selectedPresetName`,void 0),$=x([g(`single-player-modal`)],$);export{K as MIDGAME_AD_DEADLINE_MS,G as START_PREPARE_DEADLINE_MS,$ as SinglePlayerModal};