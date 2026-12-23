import{Dl as e,Fi as t,Fn as n,Ii as r,Li as i,Ll as a,Ln as o,Ri as s,Rl as c,Rn as l,Ws as u,Xo as d,Z as f,Zs as p,ao as m,bd as h,cc as g,co as _,cs as v,dd as y,ds as b,ea as x,fo as S,fs as C,gs as w,io as ee,ja as te,jl as ne,kd as T,ls as re,ml as ie,ms as E,nc as D,nr as ae,oo as oe,ps as O,xs as se,ya as ce,ys as k,zi as le,zn as ue}from"./index-CQNKHKci.js";import{n as de}from"./Format-Dhp90E0J.js";import{t as A}from"./GameUpdates-DwnimSel.js";import{M as fe}from"./Harvest-5dI4pjIY.js";import{A as pe,I as me,L as he,R as j,n as ge,r as _e,t as ve}from"./gl-B7NIbP8V.js";import{ct as ye,o as be}from"./Transport-DI-6ny-r.js";import"./UserSettingModal-DLXBoIuP.js";import{B as xe,F as M,G as N,J as Se,K as Ce,M as we,R as Te,Tt as Ee,W as P,X as De,Y as F,Z as Oe,a as ke,i as Ae,n as je,q as I,t as Me}from"./InfluenceFrames-Bi6FF7Fm.js";import{C as Ne,b as Pe,k as Fe,o as Ie,v as Le}from"./BinaryReader-jQGOqI5z.js";import{n as Re}from"./BrowserGzip-4I1P4Pk5.js";import{t as ze}from"./types-DSeljKX7.js";import{n as Be,t as Ve}from"./RenderSettings-B9QQDZWx.js";import{a as He,o as L}from"./StillCardBackdrop-BlfccKS8.js";import{i as R}from"./WorkerClient-h2Niobqr.js";import{a as Ue,c as z,i as We,l as Ge,n as Ke,o as qe,r as Je,s as Ye,t as Xe}from"./ReplayExport-CUYgmQtd.js";import{n as Ze,r as Qe,t as $e}from"./ReplayCamera-CJfWgnDZ.js";function B(e){let t=new Uint8Array(e.width()*e.height());for(let n=0;n<t.length;n++)t[n]=e.terrainByte(n);return t}var et=[.5,1,2,4,8,16,32];function V(e){let t=Math.floor(Math.max(0,e)/10),n=t%60,r=Math.floor(t/60)%60,i=Math.floor(t/3600),a=e=>String(e).padStart(2,`0`);return i>0?`${i}:${a(r)}:${a(n)}`:`${r}:${a(n)}`}function tt(e,t,n){return n&&t!==null?Math.max(e,t):e}function H(e,t,n,r=!1){return k`<button
    class="p-1 rounded-md cursor-pointer hover:bg-white/10 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed"
    title=${t}
    aria-label=${t}
    ?disabled=${r}
    @click=${n}
  >
    <of-icon name=${e} size="16"></of-icon>
  </button>`}function U(){return H(`exit`,g(`user_setting.exit_game_label`),()=>window.location.href=u())}var W=class extends E{constructor(...e){super(...e),this.frame=0,this.tick=0,this.loaded=0,this.total=0,this.playing=!1,this.speed=1,this.exporting=!1,this.canContinue=!0,this.speedMenuOpen=!1,this.exportMenuOpen=!1,this.isFullscreen=document.fullscreenElement!==null,this.showFullscreen=document.fullscreenEnabled&&!se.isOnGamePortal()&&!ie(),this.abort=new AbortController}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`fullscreenchange`,()=>this.isFullscreen=document.fullscreenElement!==null,{signal:this.abort.signal})}disconnectedCallback(){super.disconnectedCallback(),this.abort.abort()}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0}))}onTimelineInput(e){if(this.exporting)return;let t=e.target,n=Math.min(Number(t.value),this.loaded-1);n!==Number(t.value)&&(t.value=String(n)),this.emit(`replay-seek`,n)}toggleSpeedMenu(){this.exporting||(this.exportMenuOpen=!1,this.speedMenuOpen=!this.speedMenuOpen)}toggleExportMenu(){if(this.exporting){this.emit(`replay-cancel-export`);return}this.speedMenuOpen=!1,this.exportMenuOpen=!this.exportMenuOpen}setSpeed(e){this.exporting||(this.speedMenuOpen=!1,this.emit(`replay-speed`,e))}selectExportFormat(e){this.exporting||(this.exportMenuOpen=!1,this.emit(`replay-export`,e))}openMenu(){this.exporting||(this.speedMenuOpen=!1,this.exportMenuOpen=!1,this.emit(`replay-menu`))}toggleFullscreen(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(e=>console.warn(`replay viewer: fullscreen`,e))}render(){let e=Math.max(0,this.frame),t=Math.max(1,this.total-1),n=Math.min(100,Math.max(0,this.loaded-1)/t*100),r=Math.min(100,e/t*100),i=this.tick+(this.total-1-e);return k`
      <div
        class="absolute left-0 right-0 bottom-0 flex items-center gap-4 px-4 py-2 hud-panel"
        @contextmenu=${e=>e.preventDefault()}
      >
        <div class="relative flex-1 h-4 flex items-center">
          <div
            class="absolute inset-x-0 h-1.5 rounded-full bg-white/10 overflow-hidden pointer-events-none"
          >
            <div
              class="absolute inset-y-0 left-0 bg-zinc-400/60 transition-[width] duration-700 ease-out"
              style=${`width: ${n}%`}
            ></div>
            <div
              class="absolute inset-y-0 left-0 bg-sky-400"
              style=${`width: ${r}%`}
            ></div>
          </div>
          <input
            type="range"
            class="relative w-full h-4 m-0 appearance-none bg-transparent cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed [&::-webkit-slider-runnable-track]:bg-transparent [&::-moz-range-track]:bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-sky-400 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-sky-400"
            min="0"
            max=${Math.max(0,this.total-1)}
            .value=${String(e)}
            aria-label=${g(`replay_viewer.timeline`)}
            ?disabled=${this.exporting}
            @input=${this.onTimelineInput}
          />
        </div>
        <span class="tabular-nums text-sm text-white/80">
          ${V(this.tick)} / ${V(i)}
        </span>
        <div class="relative flex items-center gap-3">
          ${H(this.playing?`pause`:`play`,g(this.playing?`replay_viewer.pause`:`replay_viewer.play`),()=>this.emit(`replay-toggle-play`),this.exporting)}
          ${H(`speed`,g(`replay_panel.replay_speed`),()=>this.toggleSpeedMenu(),this.exporting)}
          ${H(`export`,g(this.exporting?`replay_viewer.export_cancel`:`replay_viewer.export`),()=>this.toggleExportMenu())}
          ${this.canContinue?H(`sword`,g(`replay_viewer.continue_from_here`),()=>{this.exporting||this.emit(`replay-continue`)},this.exporting):w}
          ${H(`settings`,g(`user_setting.game_menu_title`),()=>this.openMenu(),this.exporting)}
          ${this.showFullscreen?H(this.isFullscreen?`fullscreen-exit`:`fullscreen`,g(this.isFullscreen?`fullscreen.exit`:`fullscreen.enter`),()=>this.toggleFullscreen()):w}
          ${U()}
          ${this.speedMenuOpen?this.renderSpeedMenu():w}
          ${this.exportMenuOpen?this.renderExportMenu():w}
        </div>
      </div>
    `}renderSpeedMenu(){return k`
      <div class="absolute bottom-full right-0 mb-4 p-2 hud-panel rounded-lg">
        <div class="mb-2 text-white" translate="no">
          ${g(`replay_panel.replay_speed`)}
        </div>
        <div class="grid grid-cols-4 gap-2">
          ${et.map(e=>k`<button
                class="py-0.5 px-1 text-sm text-white rounded-sm border transition border-gray-500 hover:border-gray-200 ${e===this.speed?`bg-malibu-blue`:``}"
                @click=${()=>this.setSpeed(e)}
              >
                ×${e}
              </button>`)}
        </div>
      </div>
    `}renderExportMenu(){return k`
      <div
        class="absolute bottom-full right-0 mb-4 p-2 min-w-48 hud-panel rounded-lg"
      >
        <div class="mb-2 text-white" translate="no">
          ${g(`replay_viewer.export`)}
        </div>
        <div class="flex flex-col gap-1.5">
          ${Xe.map(e=>k`<button
                data-export-format=${e}
                class="py-1 px-2 text-left text-sm text-white rounded-sm border transition border-gray-500 hover:border-gray-200 cursor-pointer"
                ?disabled=${this.exporting}
                @click=${()=>this.selectExportFormat(e)}
              >
                ${g(`replay_viewer.export_${e}`)}
              </button>`)}
        </div>
      </div>
    `}};d([C({type:Number})],W.prototype,`frame`,void 0),d([C({type:Number})],W.prototype,`tick`,void 0),d([C({type:Number})],W.prototype,`loaded`,void 0),d([C({type:Number})],W.prototype,`total`,void 0),d([C({type:Boolean})],W.prototype,`playing`,void 0),d([C({type:Number})],W.prototype,`speed`,void 0),d([C({type:Boolean})],W.prototype,`exporting`,void 0),d([C({type:Boolean})],W.prototype,`canContinue`,void 0),d([b()],W.prototype,`speedMenuOpen`,void 0),d([b()],W.prototype,`exportMenuOpen`,void 0),d([b()],W.prototype,`isFullscreen`,void 0),W=d([O(`replay-controls`)],W);var G=class extends E{constructor(...e){super(...e),this.tick=0,this.players=[],this.initialPlayerID=``,this.open=!1,this.selectedPlayerID=``,this.selectedDifficulty=h.Medium,this.searchQuery=``,this.loading=!1,this.error=``}createRenderRoot(){return this}willUpdate(e){if(e.has(`open`)?this.open?this.initialPlayerID&&(this.selectedPlayerID=this.initialPlayerID):this.searchQuery=``:e.has(`initialPlayerID`)&&this.initialPlayerID&&(this.selectedPlayerID=this.initialPlayerID),this.players.length===0)this.selectedPlayerID=``;else if(!this.selectedPlayerID||!this.players.some(e=>e.id===this.selectedPlayerID)){let e=this.players.find(e=>e.id===this.initialPlayerID);this.selectedPlayerID=e?e.id:this.players[0].id}}renderFlag(e){return e?e.includes(`/`)||e.includes(`.svg`)?k`<img
        src=${v(e)}
        alt=""
        class="w-5 h-3.5 object-cover rounded-xs shrink-0"
      />`:k`<span class="text-base shrink-0">${e}</span>`:w}close(){this.open=!1,this.loading=!1,this.error=``,this.searchQuery=``,this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}async handleConfirm(){!this.selectedPlayerID||this.loading||(this.loading=!0,this.error=``,this.dispatchEvent(new CustomEvent(`continue`,{detail:{playerID:this.selectedPlayerID,difficulty:this.selectedDifficulty},bubbles:!0,composed:!0})))}setLoading(e,t=``){this.loading=e,this.error=t}render(){if(!this.open)return w;let e=V(this.tick);return k`
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
        @click=${e=>{e.target===e.currentTarget&&this.close()}}
      >
        <div
          class="relative w-full max-w-lg bg-gray-900 border border-white/10 rounded-2xl shadow-2xl p-6 flex flex-col gap-5 text-white"
        >
          <!-- Header -->
          <div
            class="flex items-center justify-between border-b border-white/10 pb-4"
          >
            <div>
              <h2 class="text-xl font-bold tracking-tight text-white">
                ${g(`replay_viewer.continue_modal_title`)}
              </h2>
              <p class="text-xs text-zinc-400 mt-1">
                ${g(`replay_viewer.continue_modal_desc`)}
              </p>
            </div>
            <button
              class="grid place-items-center text-zinc-400 hover:text-white transition p-1.5 rounded-lg hover:bg-white/10"
              @click=${this.close}
              aria-label=${g(`common.close`)}
            >
              <of-icon name="close" size="14"></of-icon>
            </button>
          </div>

          <!-- Time Info -->
          <div
            class="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-sm"
          >
            <span class="text-zinc-400">
              ${g(`replay_viewer.game_time`)}
            </span>
            <span
              class="font-mono text-xs px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 border border-sky-500/30"
            >
              ${e}
            </span>
          </div>

          <!-- Player Selection -->
          <div class="flex flex-col gap-2">
            <div class="flex items-center justify-between">
              <label class="text-sm font-semibold text-zinc-200">
                ${g(`replay_viewer.select_player`)}
              </label>
              ${this.players.length>5?k`
                      <input
                        type="text"
                        class="px-2.5 py-1 text-xs bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-hidden focus:border-sky-400"
                        placeholder=${g(`replay_viewer.search_players`)}
                        .value=${this.searchQuery}
                        @input=${e=>this.searchQuery=e.target.value}
                      />
                    `:w}
            </div>

            <div
              class="max-h-56 overflow-y-auto space-y-1.5 pr-1 border border-white/5 rounded-xl p-1 bg-black/20"
            >
              ${(()=>{let e=this.searchQuery.trim().toLowerCase(),t=e?this.players.filter(t=>t.name.toLowerCase().includes(e)):this.players;return t.length===0?k`
                    <div class="text-xs text-zinc-400 text-center py-4">
                      ${g(`replay_viewer.no_players_found`)}
                    </div>
                  `:t.map(e=>k`
                    <button
                      type="button"
                      class="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-left transition border ${e.id===this.selectedPlayerID?`bg-sky-500/20 border-sky-400 text-white`:`bg-white/5 border-transparent text-zinc-300 hover:bg-white/10`}"
                      @click=${()=>this.selectedPlayerID=e.id}
                      ?disabled=${this.loading}
                    >
                      <div class="flex items-center gap-2.5 truncate">
                        ${this.renderFlag(e.flag)}
                        <span class="font-medium truncate">${e.name}</span>
                      </div>
                      <div
                        class="text-xs text-zinc-400 flex items-center gap-3 shrink-0"
                      >
                        <span>
                          ${g(`replay_viewer.player_stats_troops`,{troops:de(e.troops)})}
                        </span>
                        <span>
                          ${g(`replay_viewer.player_stats_control`,{percent:p(e.controlPercent??0,1)})}
                        </span>
                      </div>
                    </button>
                  `)})()}
            </div>
          </div>

          <!-- Bot Difficulty Selection -->
          <div class="flex flex-col gap-2">
            <label class="text-sm font-semibold text-zinc-200">
              ${g(`replay_viewer.bot_difficulty`)}
            </label>
            <div class="grid grid-cols-4 gap-2">
              ${[h.Easy,h.Medium,h.Hard,h.Impossible].map(e=>k`
                  <button
                    type="button"
                    class="py-1.5 px-2 text-xs font-medium rounded-lg border transition text-center ${this.selectedDifficulty===e?`bg-sky-500 border-sky-400 text-white`:`bg-white/5 border-transparent text-zinc-400 hover:bg-white/10 hover:text-white`}"
                    @click=${()=>this.selectedDifficulty=e}
                    ?disabled=${this.loading}
                  >
                    ${g(`difficulty.${e.toLowerCase()}`)}
                  </button>
                `)}
            </div>
          </div>

          ${this.error?k`<div
                  class="text-xs text-red-400 bg-red-500/10 border border-red-500/20 p-2.5 rounded-lg"
                >
                  ${this.error}
                </div>`:w}

          <!-- Actions -->
          <div class="flex items-center justify-end gap-3 pt-2">
            <button
              class="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition rounded-xl hover:bg-white/10"
              @click=${this.close}
            >
              ${g(`replay_viewer.cancel`)}
            </button>
            <button
              class="px-5 py-2 text-sm font-semibold text-white bg-sky-500 hover:bg-sky-400 active:bg-sky-600 transition rounded-xl shadow-lg shadow-sky-500/20 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              @click=${this.handleConfirm}
              ?disabled=${this.loading||!this.selectedPlayerID}
            >
              ${this.loading?k`
                      <div
                        class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                      ></div>
                      <span
                        >${g(`replay_viewer.preparing_game`)}</span
                      >
                    `:k`<span
                      >${g(`replay_viewer.play_now`)}</span
                    >`}
            </button>
          </div>
        </div>
      </div>
    `}};d([C({type:Number})],G.prototype,`tick`,void 0),d([C({type:Array})],G.prototype,`players`,void 0),d([C({type:String})],G.prototype,`initialPlayerID`,void 0),d([C({type:Boolean})],G.prototype,`open`,void 0),d([b()],G.prototype,`selectedPlayerID`,void 0),d([b()],G.prototype,`selectedDifficulty`,void 0),d([b()],G.prototype,`searchQuery`,void 0),d([b()],G.prototype,`loading`,void 0),d([b()],G.prototype,`error`,void 0),G=d([O(`continue-game-modal`)],G);function nt(t){return _(e.parse(t.info))}async function rt(){let{default:e}=await ce(async()=>{let{default:e}=await import(`./ReplayProcessor.worker-GaL2Sm66.js`);return{default:e}},[],import.meta.url);return new e}function it(e,t,n=rt,r=R){let i=[],a=!1,o=()=>{a=!0;for(let e of i)e.terminate();i=[]},s=e=>{a||(o(),t.onError(e,!1))},c=async e=>{let t=await e();return a?t.terminate():i.push(t),t};return Promise.all([c(n),c(r)]).then(([n,r])=>{if(a)return;n.addEventListener(`message`,e=>{if(a)return;let n=e.data;switch(n.type){case`progress`:t.onProgress(n.percent);break;case`start`:t.onStart(n.base);break;case`append`:t.onAppend(n.append);break;case`done`:o(),t.onDone();break;case`error`:o(),t.onError(n.message,n.desync);break}}),n.addEventListener(`error`,e=>s(e.message||`the replay worker failed`)),r.addEventListener(`error`,e=>s(e.message||`the engine worker failed`));let i=new MessageChannel,c={type:`connect`,port:i.port1};r.postMessage(c,[i.port1]);let l={record:e,cdnBase:re(),engine:i.port2};n.postMessage(l,[i.port2])},e=>s(e instanceof Error?e.message:String(e))),{cancel:o}}async function at(e,t,n,r,a,o=R,c,l){if(c?.aborted)throw c.reason??new DOMException(`The operation was aborted.`,`AbortError`);if(!e.info||!(`config`in e.info))throw Error(`Game record is missing start configuration`);let u=ee({...e}).turns,d=nt(e),f=await i(l??new le(e=>v(`maps/${e}`)),d.config.gameMap,d.config.gameMapSize);if(c?.aborted)throw c.reason??new DOMException(`The operation was aborted.`,`AbortError`);let p=await o();if(c?.aborted)throw p.terminate(),c.reason??new DOMException(`The operation was aborted.`,`AbortError`);return new Promise((e,i)=>{let o=()=>{p.terminate(),i(c?.reason??new DOMException(`The operation was aborted.`,`AbortError`))};c?.addEventListener(`abort`,o,{once:!0});let l=()=>{c?.removeEventListener(`abort`,o)};p.addEventListener(`message`,t=>{let n=t.data;n.type===`extract_snapshot_result`?(l(),p.terminate(),e({snapshot:n.snapshot,gameStartInfo:n.gameStartInfo,tick:n.tick})):n.type===`extract_snapshot_error`&&(l(),p.terminate(),i(Error(n.error)))}),p.addEventListener(`error`,e=>{l(),p.terminate(),i(Error(e.message||`the worker failed`))});let m={type:`extract_snapshot`,gameStartInfo:d,turns:u,map:f,targetTick:t,chosenPlayerID:n,localClientID:r,difficulty:a,newGameID:oe()};p.postMessage(m,s(f))})}function ot(e,t,n,r,i){let a=new Float32Array(I*8*6*4);for(let e of n){let n=e.clientID===null?void 0:r.get(e.clientID)?.effects;Oe(a,e.smallID,e=>Se(i,n,e),t)}e.updateEffectPalette(a)}function st(e,t){return new Map([...e].map(([e,n])=>[e,he(n,t,`other`)]))}function ct(e,t=new Map,n=new He(Be(`default`))){let r=new Float32Array(I*2*4),i=new Float32Array(I*4),a=new Uint8Array(I*1024),o=new Map,s=[];F(r,we,P,N);for(let c of e){let e=(c.clientID===null?void 0:t.get(c.clientID))??{},l=y(c.id),{territory:u,border:d}=me(n,l?P:n.territoryColor({id:()=>c.id,type:()=>j(c.playerType),team:()=>c.team}),e,c.team,!1,l?N:null);F(r,c.smallID,u,d),l?Ce(i,a,c.smallID):De(i,a,c.smallID,e.pattern),e.skin?.url!==void 0&&o.set(c.smallID,v(e.skin.url));let f=e.flag??c.flag;s.push({...c,flag:f===void 0?void 0:v(f),crown:e.crown===void 0?void 0:v(e.crown.url),verified:e.verified===!0,color:u.toHex()})}return{palette:r,patternMeta:i,patternData:a,players:s,skins:o}}var lt=class{constructor(e,t,n,r){this.players=e,this.userSettings=n,this.spirals=r,this.cosmetics=new Map,this.drawn=0,this.view=null,this.equipped=new Map((t.players??[]).flatMap(e=>e.cosmetics===void 0?[]:[[e.clientID,e.cosmetics]])),this.resolve()}get palette(){return this._palette}attach(e){this.view=e,e.initSkinAtlas([...this.skinUrls()]);let t=this._palette;e.addPlayers(t.players,t.palette,t.patternMeta,t.patternData),this.drawn=this.players.length,this.applySkins(),this.applyEffects(),x().then(()=>this.applyEffects(),()=>{})}addAppended(e){let t=this.view;if(t===null||this.players.length===this.drawn)return;this.resolve();let n=this._palette.players.slice(this.drawn);this.drawn=this.players.length;let r=this._palette;t.addPlayers(n,r.palette,r.patternMeta,r.patternData),this.applySkins(),this.applyEffects(),e.addPlayers(n)}restyle(e){let t=this.view;if(t===null)return;this.resolve();let n=this._palette;t.updatePlayerCosmetics(n.players,n.palette,n.patternMeta,n.patternData),this.applySkins(),this.applyEffects(),e.restyle(n.players)}resolve(){this.cosmetics=st(this.equipped,this.userSettings.graphicsOverrides().cosmetics??{}),L.reset(),this._palette=ct(this.players,this.cosmetics,L.current())}skinUrls(){return new Set([...this.equipped.values()].flatMap(e=>e.skin?.url===void 0?[]:[v(e.skin.url)]))}applySkins(){let e=this.view;for(let t of this.players)t.clientID===null||!this.equipped.get(t.clientID)?.skin?.url||e.setPlayerSkin(t.smallID,this._palette.skins.get(t.smallID)??null)}applyEffects(){let e=te();e===null||this.view===null||ot(this.view,this.spirals,this.players,this.cosmetics,e)}},K=class{constructor(e,t){this.state=e,this.game=t}id(){return this.state.id}owner(){return this.game.playerBySmallID(this.state.ownerID)}type(){return this.state.unitType}level(){return this.state.level}troops(){return this.state.troops}hasHealth(){return this.state.health!==null}health(){return this.state.health??0}targetUnitId(){return this.state.targetUnitId??void 0}targetTile(){return this.state.targetTile??void 0}isActive(){return this.state.isActive}isUnderConstruction(){return this.state.underConstruction}secondsOff(){let e=Math.max(this.state.conversionEnd??0,this.state.disabledEnd??0);return Math.max(0,Math.ceil((e-this.game.ticks())/10))}missileTimerQueue(){return this.state.missileTimerQueue}tile(){return this.state.pos}},ut=class{constructor(e,t){this.game=e,this.info=t,this.ownUnits=[]}get state(){return this.game.sync(),this.current}id(){return this.info.id}smallID(){return this.info.smallID}clientID(){return this.info.clientID}name(){return this.info.name}displayName(){return this.info.displayName}clanTag(){return this.info.clanTag}isLobbyCreator(){return this.info.isLobbyCreator}type(){return j(this.info.playerType)}team(){return this.info.team}flag(){return this.info.flag}territoryColor(){return f(this.info.color??`#808080`)}nameLocation(){let e=this.game.nameOf(this.info.id);return e===void 0||e.size===0?void 0:e}get cosmetics(){return{...this.info.flag===void 0?{}:{flag:this.info.flag},...this.info.crown===void 0?{}:{crown:{url:this.info.crown}}}}isPlayer(){return!0}isAlive(){return this.state?.isAlive??!1}hasSpawned(){return this.state?.hasSpawned??!1}isTraitor(){return this.state?.isTraitor??!1}getTraitorRemainingTicks(){return this.state?.traitorRemainingTicks??0}isDisconnected(){return this.state?.isDisconnected??!1}inDoomsdayClock(){return this.state?.inDoomsdayClock??!1}isDecaying(){return this.state?.isDecaying??!1}markedDoomsdayClockTick(){return this.state?.markedDoomsdayClockTick??0}isRequestingAllianceWith(e){return(this.state?.outgoingAllianceRequests??[]).includes(e.id())}hasEmbargoAgainst(e){return(this.state?.embargoes??[]).includes(e.smallID())}hasEmbargo(e){return this.hasEmbargoAgainst(e)||e.hasEmbargoAgainst(this)}outgoingEmojis(){return this.game.showEmojis()?this.state?.outgoingEmojis??[]:[]}outgoingAttacks(){return this.state?.outgoingAttacks??[]}incomingAttacks(){return this.state?.incomingAttacks??[]}alliances(){return this.state?.alliances??[]}targets(){return(this.state?.targets??[]).flatMap(e=>{let t=this.game.playerBySmallID(e);return t===void 0?[]:[t]})}transitiveTargets(){return[this,...this.allies()].flatMap(e=>e.targets())}numTilesOwned(){return this.state?.tilesOwned??0}gold(){return BigInt(Math.round(this.state?.gold??0))}shownGold(){return this.gold()}goldEarned(){return this.state?.goldEarned??0}tradeGold(){return this.state?.tradeGold??0}trainGold(){return this.state?.trainGold??0}piracyGold(){return this.state?.piracyGold??0}troops(){return this.state?.troops??0}betrayals(){return this.state?.betrayals??0}influence(){return this.state?.influence??null}influenceOf(e){return this.influence()?.on.find(t=>t.kind===e)??null}levied(){return this.influenceOf(`mobilization`)?.troops??null}bounty(){return this.influenceOf(`bounty`)?.pot??0}isMercenary(){return y(this.id())}totalUnitLevels(e){return this.units(e).filter(e=>!e.isUnderConstruction()).reduce((e,t)=>e+t.level(),0)}units(...e){return this.game.sync(),e.length===0?this.ownUnits:this.ownUnits.filter(t=>e.includes(t.type()))}allies(){return(this.state?.allies??[]).flatMap(e=>{let t=this.game.playerBySmallID(e);return t===void 0?[]:[t]})}isAlliedWith(e){return(this.state?.allies??[]).includes(e.smallID())}isOnSameTeam(e){return this.info.team!==null&&this.info.team===e.team()}isFriendly(e){return this.isAlliedWith(e)||this.isOnSameTeam(e)}profile(){return Promise.resolve({relations:{},alliances:[...this.state?.allies??[]]})}},dt=class{constructor(e,t,n,r,i,a){this._config=t,this.mapWidth=n,this.mapHeight=r,this.startLandTiles=i,this.terrain=a,this.bySmallID=new Map,this.order=[],this.frame=null,this.stale=!1,this.spawnPhase=!0,this.focus=null,this.showEmojis=()=>!0,this.startTick=()=>null,this.pending=new Map,this.landTiles=i,this.addPlayers(e)}addPlayers(e){for(let t of e){if(this.bySmallID.has(t.smallID))continue;let e=new ut(this,t);this.bySmallID.set(t.smallID,e),this.order.push(e)}this.stale=!0}update(e,t,n,r,i=!1){this.frame=e,this.terrain=t,this.landTiles=this.startLandTiles+n,this.spawnPhase=r,this.stale=!0,i&&this.pending.clear();for(let[t,n]of Object.entries(e.miscUpdates??{})){if(n.length===0)continue;let e=A[t];if(typeof e!=`number`)continue;let r=this.pending.get(e);r===void 0?this.pending.set(e,[...n]):r.push(...n)}}sync(){let e=this.frame;if(!(!this.stale||e===null)){this.stale=!1;for(let t of this.order)t.current=e.players.get(t.smallID()),t.ownUnits=[];for(let t of e.units.values()){if(!t.isActive)continue;let e=this.bySmallID.get(t.ownerID);e!==void 0&&e.ownUnits.push(new K(t,this))}}}restyle(e){for(let t of e){let e=this.bySmallID.get(t.smallID);e!==void 0&&(e.info=t)}}nameOf(e){return this.frame?.names.get(e)}config(){return this._config}ticks(){return this.frame?.tick??0}myPlayer(){return this.focus}myClientID(){return this.focus?.clientID()??null}playerCardOf(e){return{card:void 0}}inSpawnPhase(){return this.spawnPhase}ticksSinceStart(){let e=this.startTick();return this.spawnPhase||e===null?0:Math.max(0,this.ticks()-e)}unit(e){let t=this.frame?.units.get(e);return t===void 0?void 0:new K(t,this)}updatesSinceLastTick(){let e={};for(let t of Object.values(A))typeof t==`number`&&(e[t]=[]);for(let[t,n]of this.pending)e[t]=n;return this.pending.clear(),e}endHudTick(){this.pending.clear()}playerViews(){return this.armyViews().filter(e=>!e.isMercenary())}armyViews(){return this.order}playerBySmallID(e){return this.bySmallID.get(e)}player(e){return this.order.find(t=>t.id()===e)}units(...e){this.sync();let t=this.order.flatMap(e=>e.ownUnits);return e.length===0?t:t.filter(t=>e.includes(t.type()))}numTilesWithFallout(){return this.frame?.falloutTiles??0}numLandTiles(){return this.landTiles}teamClanTag(e){let t=new Set(this.order.filter(t=>t.team()===e&&t.clanTag()!==null).map(e=>e.clanTag()));return t.size===1?[...t][0]:null}width(){return this.mapWidth}height(){return this.mapHeight}x(e){return e%this.mapWidth}y(e){return Math.floor(e/this.mapWidth)}ref(e,t){return t*this.mapWidth+e}isValidCoord(e,t){return e>=0&&t>=0&&e<this.mapWidth&&t<this.mapHeight}isLand(e){return(this.terrain[e]&128)!=0}owner(e){let t=(this.frame?.tileState[e]??0)&Ee;return(t===0?void 0:this.bySmallID.get(t))??{isPlayer:()=>!1}}asGameView(){return this}},ft=class{constructor(e,t,n,r){this.impacts=n,this.sink=r,this.applied=-1,this.layers=e.filter(e=>e.nukeable===!0),this.masks=this.layers.map(()=>new Uint8Array(t))}advance(e){if(this.layers.length===0)return;let t=this.firstAt(e),n=this.firstAt(e+1);this.mark(t,n),this.applied=n}seek(e){if(this.layers.length===0)return;let t=this.firstAt(e+1);this.applied>=0&&t>=this.applied?this.mark(this.applied,t):this.layers.forEach((e,n)=>{let r=this.masks[n];r.fill(0);for(let n=0;n<t;n++)for(let t of q(e,this.impacts[n]))r[t]=1;this.sink.setLayerDestroyedMask(e.id,r)}),this.applied=t}mark(e,t){for(let n=e;n<t;n++)for(let e of this.layers){let t=q(e,this.impacts[n]);t.length>0&&this.sink.markLayerTilesDestroyed(e.id,t)}}firstAt(e){let t=0,n=this.impacts.length;for(;t<n;){let r=t+n>>>1;this.impacts[r].tick<e?t=r+1:n=r}return t}};function q(e,t){return e.placement===`water`?t.water:t.land}var J=class extends E{constructor(...e){super(...e),this.gameID=``,this.status=`loading`,this.progress={phase:`fetching`,percent:0},this.error=``,this.classicFallback=!1}createRenderRoot(){return this}render(){return k`
      <div
        class="absolute inset-0 flex items-center justify-center p-4 pointer-events-none"
      >
        <div
          class="pointer-events-auto w-full max-w-sm flex flex-col items-center gap-4 p-6 rounded-2xl border border-white/10 bg-black/70 backdrop-blur-xl shadow-2xl text-center text-white"
        >
          ${this.status===`loading`?k`${Y()}
                  <h2 class="text-lg font-bold text-white">
                    ${g(`replay_viewer.loading`)}
                  </h2>`:w}
          ${this.status===`processing`?this.renderProgress():w}
          ${this.status===`error`?this.renderError():w}
          ${this.classicFallback?k`<div class="w-full flex flex-col gap-2 pt-2">
                  <o-button
                    width="block"
                    size="sm"
                    translationKey="replay_viewer.watch_classic"
                    @click=${()=>window.location.assign(n(this.gameID))}
                  ></o-button>
                </div>`:w}
        </div>
      </div>
      <div class="absolute bottom-0 right-0 p-2 hud-panel rounded-tl-lg">
        ${U()}
      </div>
    `}renderProgress(){let{phase:e,percent:t}=this.progress,n=e===`fetching`?g(`replay_viewer.processing_fetching`):g(`replay_viewer.processing_simulating`,{percent:String(Math.round(t))});return k`
      ${Y()}
      <h2 class="text-lg font-bold text-white">
        ${g(`replay_viewer.processing`)}
      </h2>
      <div class="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          class="h-full rounded-full bg-malibu-blue shadow-malibu-blue-pill transition-[width] duration-500 ease-out"
          style=${`width: ${e===`simulating`?t:0}%`}
        ></div>
      </div>
      <p class="text-sm text-white/60 tabular-nums">${n}</p>
    `}renderError(){return k`
      <div
        class="w-14 h-14 rounded-full border border-red-500/50 bg-red-500/10 flex items-center justify-center text-2xl font-bold text-red-300"
        aria-hidden="true"
      >
        !
      </div>
      <p role="alert" class="text-sm font-medium text-red-300">${this.error}</p>
    `}};d([C()],J.prototype,`gameID`,void 0),d([C()],J.prototype,`status`,void 0),d([C({attribute:!1})],J.prototype,`progress`,void 0),d([C()],J.prototype,`error`,void 0),d([C({type:Boolean})],J.prototype,`classicFallback`,void 0),J=d([O(`replay-status`)],J);function Y(){return k`
    <div
      class="w-14 h-14 rounded-full border border-malibu-blue/40 bg-malibu-blue/10 flex items-center justify-center"
    >
      <div
        class="w-7 h-7 border-[3px] border-white/20 border-t-white rounded-full animate-spin"
      ></div>
    </div>
  `}var X=128,pt=class{constructor(e){this.base=e,this.landChange=0,this.touched=new Set,this.bytes=e.slice()}set(e,t){this.landChange+=((t&X)>>7)-((this.bytes[e]&X)>>7),this.bytes[e]=t}apply(e){if(e.changedTerrain!==null){for(let t of e.changedTerrain)this.set(t,e.terrain.get(t)),this.touched.add(t);return e.changedTerrain}let t=new Set;for(let n of this.touched){let r=e.terrain.get(n)??this.base[n];this.bytes[n]!==r&&(this.set(n,r),t.add(n))}this.touched.clear();for(let[n,r]of e.terrain)this.touched.add(n),this.bytes[n]!==r&&(this.set(n,r),t.add(n));return[...t]}},mt=1.0015,ht=[`player`];function Z(e){let t=Ve();return ke(t,e.graphicsOverrides()),t}async function gt(e,t){let n=e.base.gameStartInfo,r=new fe(n.config,!0,!1,!0);return{config:r,playback:await Ge.open(e,Re,{allianceDuration:r.allianceDuration(),doomsdayClockWarnTicks:r.doomsdayClockConfig().warnSeconds*10})}}var Q=class extends Error{constructor(e){super(`the replay could not be read`),this.reason=e}},$=class extends E{constructor(...e){super(...e),this.gameID=``,this.follow=null,this.status=`loading`,this.error=``,this.progress={phase:`fetching`,percent:0},this.classicFallback=!1,this.growing=!1,this.partial=!1,this.gameLength=null,this.stoppedEarly=``,this.continueModalOpen=!1,this.continuePlayers=[],this.continueInitialPlayerID=``,this.continueRequestCount=0,this.continueAbortController=null,this.record=null,this.unverified=!1,this.unverifiedNotice=!1,this.processing=null,this.base=null,this.fromStore=!1,this.applying=Promise.resolve(),this.adapter=null,this.addAppendedPlayers=null,this.hudTimer=null,this.hudBus=new S,this.focusName=``,this.frame=0,this.tick=0,this.playing=!1,this.speed=1,this.exporting=!1,this.exportAbort=null,this.playback=null,this.appearance=null,this.drawNow=null,this.view=null,this.camera=null,this.gestures=null,this.rafId=null,this.abort=new AbortController}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,e=>this.onKey(e),{signal:this.abort.signal}),this.open()}disconnectedCallback(){super.disconnectedCallback(),this.continueAbortController?.abort(),this.continueAbortController=null,this.abort.abort(),this.cancelExport(),this.processing?.cancel(),this.rafId!==null&&cancelAnimationFrame(this.rafId),this.hudTimer!==null&&clearInterval(this.hudTimer),this.playback?.pause(),this.view?.dispose()}async open(){this.partial=!1;let e=await z.get(this.gameID);if(this.abort.signal.aborted)return;if(e!==void 0){if(this.fromStore=!0,await this.load(e)!==`unreadable`)return;this.fromStore=!1,z.remove(this.gameID)}this.status=`processing`,this.progress={phase:`fetching`,percent:0};let t=await l(this.gameID);if(this.abort.signal.aborted)return;switch(t.kind){case`not_found`:this.fail(g(`replay_viewer.unavailable_not_found`));return;case`unreachable`:this.fail(g(`replay_viewer.unavailable_unreachable`));return;case`other_build`:{let e=await o(this.gameID);if(this.abort.signal.aborted)return;if(e!==null){window.location.assign(e);return}this.fail(g(`replay_viewer.unavailable_other_build`));return}case`record`:break}let n=t.record;this.record=n,this.gameLength=n.info.num_turns,this.unverified=!ue(n),this.unverifiedNotice=this.unverified,this.progress={phase:`simulating`,percent:0},this.processing=it(n,{onProgress:e=>{this.progress={phase:`simulating`,percent:e}},onStart:e=>{this.base=e},onAppend:e=>this.receive(e),onDone:()=>{this.processing=null,this.receive(`done`)},onError:(e,t)=>{this.processing=null,console.error(`replay viewer: processing failed:`,e),this.stopProcessing(g(t?`replay_viewer.unavailable_desync`:`replay_viewer.unavailable_failed`))}})}receive(e){this.applying=this.applying.then(async()=>{if(this.abort.signal.aborted||this.status===`error`)return;if(e!==`done`)if(this.playback===null){let t={base:this.base,append:e};if(await this.load(t)!==`ready`)return}else try{this.playback.append(e),this.addAppendedPlayers?.()}catch(e){this.reportError(e);return}let t=e===`done`;this.growing=!t,this.playback!==null&&(this.playback.live=!t,t&&!this.unverified&&this.store(this.playback)),this.requestUpdate()})}stopProcessing(e){this.applying=this.applying.then(()=>{if(!(this.abort.signal.aborted||this.status===`error`)){if(this.playback===null||this.status!==`ready`){this.fail(e);return}this.growing=!1,this.partial=!0,this.playback.live=!1,this.stoppedEarly=e}})}store(e){return z.put(this.gameID,e.data())}fail(e){this.growing=!1,this.playback!==null&&(this.playback.live=!1),this.playback?.pause(),this.playing=!1,this.status=`error`,this.error=e,this.classicFallback=!0,this.processing?.cancel(),this.processing=null}async load(e){this.status=`loading`,this.classicFallback=!1,this.error=``;try{await this.start(e)}catch(e){return this.fromStore&&e instanceof Q?(console.warn(`replay viewer: stored replay unreadable:`,e.reason),`unreadable`):(this.reportError(e),`failed`)}return this.error===``?(this.status=`ready`,`ready`):`failed`}reportError(e,t=!1){console.error(`replay viewer:`,e),t&&this.fromStore&&z.remove(this.gameID),this.fail(g(`replay_viewer.load_failed`))}async start(e){let n=new c,{config:i,playback:o}=await gt(e,n).catch(e=>{throw new Q(e)});if(this.abort.signal.aborted)return;let s=o.header,l=s.gameStartInfo,[u]=await Promise.all([t(l.config.gameMap,l.config.gameMapSize),_e()]);if(this.abort.signal.aborted)return;let d=u.gameMap;if(d.width()!==s.mapWidth||d.height()!==s.mapHeight)throw new Q(Error(`map ${l.config.gameMap} is ${d.width()}x${d.height()}, the replay ${s.mapWidth}x${s.mapHeight}`));let f=new lt(s.players,l,n,o.frameBuilder);this.appearance=f;let p=new pt(B(d)),m=new dt(f.palette.players,i,s.mapWidth,s.mapHeight,s.numLandTiles,p.bytes);this.adapter=m;let h=()=>n.emojis();if(m.showEmojis=h,m.startTick=()=>s.spawnPhaseEnd?.startTick??null,o.frameBuilder.showEmojis=h,o.frameBuilder.baseTerrain=B(d),await this.updateComplete,this.abort.signal.aborted)return;let g=this.querySelector(`canvas`),{view:_,draw:v}=this.createRenderer(g,s,p,f.palette,i,n);new Fe(_,u,n,l.config.gameMap,l.config.gameMapSize,r,this.abort.signal).init();let y=document.getElementById(`game-settings`);if(y!==null){let e=u.layers??[],t=(e,t)=>_.setLayerVisible(e,t),n=(e,t)=>_.setLayerAlpha(e,t);y.mapLayers=e,y.onLayerVisibilityChange=t,y.onLayerAlphaChange=n,this.abort.signal.addEventListener(`abort`,()=>{y.mapLayers===e&&(y.mapLayers=[]),y.onLayerVisibilityChange===t&&(y.onLayerVisibilityChange=null),y.onLayerAlphaChange===n&&(y.onLayerAlphaChange=null)})}f.attach(_),this.view=_,this.addAppendedPlayers=()=>f.addAppended(m),globalThis.addEventListener(`${a}:${ne}`,()=>{ve(_.getSettings(),Z(n)),_.rebuildTerrain(),f.restyle(m)},{signal:this.abort.signal});let b=new Ze(s.mapWidth,s.mapHeight);b.fit(g.clientWidth,g.clientHeight),this.camera=b,this.gestures=new $e(b);let x=new ft(u.layers??[],s.mapWidth*s.mapHeight,s.nukeImpacts,_);if(this.bindPlayback(o,_,p,x,m),this.playback=o,_.onContextRestored=()=>{f.attach(_),o.refresh()},await o.seek(0),this.abort.signal.aborted)return;let S=null;this.drawNow=()=>{_.flushTileDrip(),_.setCameraState(b.x,b.y,b.zoom*M()),v(performance.now())};let C=e=>{b.step(S===null?0:e-S),S=e,this.exporting||(o.tick(e),_.setCameraState(b.x,b.y,b.zoom*M()),v(e)),this.rafId=requestAnimationFrame(C)};this.rafId=requestAnimationFrame(C),this.attachHud(m,g,b,_,u.nations.length,l.visibleAt)}bindPlayback(e,t,n,r,i){let a=e.header.mapWidth,o=new Me;e.onFrame=(e,s,c)=>{let l=n.apply(c);if(l.length>0){let{rects:e,bytes:r}=Ae(l,a,e=>n.bytes[e]);t.applyTerrainRects(e,r)}s?r.seek(e.tick):r.advance(e.tick),je(t,e),s&&(o.clear(),t.setInfluences([]));let u=o.follow({tick:e.tick,players:e.players.values(),news:c.miscUpdates?.Influence??[],own:[]});u!==null&&t.setInfluences(u),s&&t.updateNames(e.names,e.players,!0,e.playerStatus),s&&this.querySelector(`player-stats`)?.seeked(),this.tick=e.tick,i.update(c,n.bytes,n.landChange,e.inSpawnPhase,s)},e.onChange=()=>{this.frame=e.frame,this.playing=e.playing,this.speed=e.speed},e.onError=(e,t)=>this.reportError(e,t)}createRenderer(e,t,n,r,i,a){let o=null,s;try{s=new ge(e,{mapWidth:t.mapWidth,mapHeight:t.mapHeight,unitTypes:[...ze],players:[],maxPlayers:1024},()=>n.bytes.slice(),r.palette,i,Z(a),e=>(o=e,0),()=>{o=null})}catch(e){throw e instanceof Te&&xe(e.glStatus),e}return{view:s,draw:e=>{let t=o;o=null,t?.(e)}}}attachHud(e,t,n,r,i,a){new Pe(this.hudBus,r).init(),this.hudBus.on(be,e=>{this.exporting&&!e.paused||(e.paused?this.playback?.pause():this.playback?.play())});let o=this.querySelector(`settings-modal`);o!==null&&(o.eventBus=this.hudBus,o.gameConfig=e.config().gameConfig(),o.mapNationCount=i,o.visibleAt=a,o.init());let s=Qe(t,n);e.focus=ae(e.playerViews(),this.follow,e=>e.type()===T.Human),this.focusName=e.focus?.displayName()??``;let c=this.follow!==null&&e.focus?.clientID()===this.follow,l=()=>{if(!c)return;let t=e.focus?.nameLocation();t!==void 0&&(c=!1,n.goTo(t.x,t.y))};this.hudBus.on(Ne,t=>{let r=e.player(t.player.id());if(r===void 0)return;c=!1,e.focus=r,this.focusName=r.displayName();let i=r.nameLocation();i!==void 0&&n.goTo(i.x,i.y)});let u=this.querySelector(`events-display`);u!==null&&(u.game=e.asGameView(),u.eventBus=this.hudBus,u.init());let d=this.querySelector(`player-info-overlay`);d!==null&&(d.game=e.asGameView(),d.eventBus=this.hudBus,d.transform=s,d.init()),l(),this.hudTimer=window.setInterval(()=>{l(),this.querySelector(`player-stats`)?.refresh(),d?.tick(),u?.tick(),e.endHudTick()},1e3)}onKey(e){if(this.continueModalOpen||this.settingsOpen())return;if(e.key===`Escape`&&this.exporting){e.preventDefault(),this.cancelExport();return}let t=this.playback;if(t===null||this.status!==`ready`||this.exporting)return;let n=e.target;(n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement)&&n.closest(`replay-controls`)===null||(e.code===`Space`?(e.preventDefault(),this.togglePlay()):e.code===`ArrowRight`?(e.preventDefault(),t.seek(t.frame+(e.shiftKey?100:1))):e.code===`ArrowLeft`&&(e.preventDefault(),t.seek(t.frame-(e.shiftKey?100:1))))}settingsOpen(){if(this.querySelector(`settings-modal`)?.open)return!0;let e=document.getElementById(`game-settings`);return e?.isOpen?.()===!0||e?.isGraphicsPanelOpen?.()===!0}onPointerDown(e){if(this.exporting)return;let t=e.currentTarget;t.setPointerCapture(e.pointerId);let n=t.getBoundingClientRect();this.gestures?.down(e.pointerId,e.clientX-n.left,e.clientY-n.top)}onPointerMove(e){if(this.exporting)return;let t=this.gestures;this.status===`ready`&&t?.active===!1&&this.hudBus.emit(new ye(e.clientX,e.clientY));let n=e.currentTarget.getBoundingClientRect();t?.move(e.pointerId,e.clientX-n.left,e.clientY-n.top,n.width,n.height)}onPointerUp(e){this.gestures?.up(e.pointerId)}onWheel(e){if(e.preventDefault(),this.exporting)return;let t=e.currentTarget.getBoundingClientRect();this.camera?.zoomAt(e.clientX-t.left,e.clientY-t.top,mt**+-e.deltaY,t.width,t.height)}onDoubleClick(e){if(this.exporting)return;let t=e.currentTarget;this.camera?.fit(t.clientWidth,t.clientHeight)}togglePlay(){let e=this.playback;e===null||this.exporting||(e.playing?e.pause():e.play())}openMenu(){this.exporting||this.hudBus.emit(new Ie(!0,!0,!this.playing))}cancelExport(){this.exportAbort!==null&&(this.exportAbort.abort(),this.exportAbort=null)}async exportReplay(e){let t=this.playback;if(t===null||this.exporting)return;if(this.growing||this.partial){D(g(`replay_viewer.export_incomplete`),`red`);return}this.exporting=!0;let n=new AbortController;this.exportAbort=n;let r=()=>n.abort();this.abort.signal.addEventListener(`abort`,r,{once:!0}),(e===`mp4`||e===`webm`)&&D(g(`replay_viewer.export_tab_warning`),`green`,5e3);let i=this.tick;try{let r,a;switch(e){case`png`:{let e=this.querySelector(`canvas`);if(e===null)throw Error(`missing replay canvas`);r=await qe(e,()=>this.drawNow?.());break}case`mp4`:case`webm`:{let i=this.querySelector(`canvas`);if(i===null)throw Error(`missing replay canvas`);let o=t.playing,s=Math.max(0,t.frame);t.pause();try{let o=e===`mp4`,s=await Ye({canvas:i,totalFrames:t.totalFrames,maxFrames:o?null:120,fps:o?10:30,preferredFormat:o?`mp4`:`webm`,signal:n.signal,seekAndDraw:async e=>{if(await t.seek(e),t.frame!==e)throw Error(`failed to seek to frame ${e} (at ${t.frame})`);this.view?.flushTileDrip(),this.drawNow?.()}});r=s.blob,a=s.ext}finally{this.abort.signal.aborted||(await t.seek(s),this.drawNow?.(),o&&!this.settingsOpen()&&!this.continueModalOpen&&t.play())}break}case`json`:r=await Ue(this.gameID,t.data());break;case`csv`:r=await We(t.data(),Re,{players:this.appearance?.palette.players??t.header.players,signal:n.signal});break}!this.abort.signal.aborted&&!n.signal.aborted&&Ke(r,Je(this.gameID,e,i,a))}catch(e){if(this.abort.signal.aborted||n.signal.aborted)return;console.error(`replay viewer: export failed:`,e),D(g(`replay_viewer.export_failed`),`red`)}finally{this.abort.signal.removeEventListener(`abort`,r),this.exportAbort===n&&(this.exportAbort=null),this.exporting=!1}}openContinueModal(){if(this.exporting)return;let e=this.playback;e!==null&&e.playing&&e.pause();let t=this.adapter,n=[];if(t){t.sync();let e=t.inSpawnPhase(),r=t.numLandTiles();n=t.playerViews().filter(t=>(e||t.isAlive())&&t.type()!==T.Bot).map(e=>{let t=e.numTilesOwned(),n=r>0?t/r*100:0;return{id:e.id(),name:e.displayName()||e.name(),smallID:e.smallID(),flag:e.flag(),troops:e.troops(),tiles:t,controlPercent:n}})}this.continuePlayers=n;let r=t?.focus?.id();this.continueInitialPlayerID=n.find(e=>e.id===r)?.id??n[0]?.id??``,this.continueAbortController?.abort(),this.continueAbortController=null,this.continueRequestCount++,this.continueModalOpen=!0}closeContinueModal(){this.continueAbortController?.abort(),this.continueAbortController=null,this.continueRequestCount++,this.continueModalOpen=!1}async handleContinueGame(e){let t=new AbortController;this.continueAbortController=t;let n=this.continueRequestCount,r=this.querySelector(`continue-game-modal`);r?.setLoading(!0);try{let i=this.record;if(!i){let e=await l(this.gameID);if(this.continueRequestCount!==n)return;if(e.kind===`record`)this.record=e.record,i=e.record;else{r?.setLoading(!1,g(`replay_viewer.unavailable_failed`));return}}let a=m(),{snapshot:o,gameStartInfo:s}=await at(i,this.tick,e.detail.playerID,a,e.detail.difficulty,void 0,t.signal);if(this.continueRequestCount!==n)return;let c=new CustomEvent(`join-lobby`,{detail:{gameID:s.gameID,gameStartInfo:s,source:`singleplayer`,snapshot:o},bubbles:!0,composed:!0,cancelable:!0});if(document.dispatchEvent(c),c.defaultPrevented){r?.setLoading(!1,g(`replay_viewer.continue_failed`));return}this.closeContinueModal(),this.remove()}catch(e){if(this.continueRequestCount!==n)return;console.error(`replay viewer: continue game failed:`,e),r?.setLoading(!1,g(`replay_viewer.continue_failed`))}}render(){let e=this.playback?.totalFrames??0;return k`
      <!-- Stays below the game's modals (z-[9999] and up) like the game
        does, so the settings menu shows on top. -->
      <div class="fixed inset-0 z-[9000] bg-black text-white select-none">
        <canvas class="absolute inset-0 w-full h-full"></canvas>
        <div
          class="absolute inset-0 touch-none cursor-grab active:cursor-grabbing"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerUp}
          @pointercancel=${this.onPointerUp}
          @wheel=${this.onWheel}
          @dblclick=${this.onDoubleClick}
        ></div>
        ${this.status===`ready`?this.renderStats():w}
        ${this.status===`ready`&&this.stoppedEarly!==``?this.renderStoppedEarly(e):w}
        ${this.status===`ready`&&this.stoppedEarly===``&&this.unverifiedNotice?this.renderUnverified():w}
        <player-info-overlay></player-info-overlay>
        <!-- Always in the DOM, like the overlay: attachHud wires it up while
          the replay is still loading. Its content is w-96 from 1200px up,
          so it widens with it there instead of spilling off the right. -->
        <events-display
          class="absolute right-3 bottom-20 w-80 max-w-[40vw] min-[1200px]:w-96 ${this.status===`ready`?``:`hidden`}"
        ></events-display>
        ${this.status===`ready`?k`<replay-controls
                .frame=${this.frame}
                .tick=${this.tick}
                .loaded=${e}
                .total=${tt(e,this.gameLength,this.growing)}
                .playing=${this.playing}
                .speed=${this.speed}
                .exporting=${this.exporting}
                .canContinue=${!this.exporting}
                @replay-toggle-play=${()=>this.togglePlay()}
                @replay-seek=${e=>{this.exporting||this.playback?.seek(e.detail)}}
                @replay-speed=${e=>{this.exporting||this.playback?.setSpeed(e.detail)}}
                @replay-export=${e=>void this.exportReplay(e.detail)}
                @replay-cancel-export=${()=>this.cancelExport()}
                @replay-menu=${()=>this.openMenu()}
                @replay-continue=${()=>this.openContinueModal()}
              ></replay-controls>`:k`<replay-status
                .gameID=${this.gameID}
                .status=${this.status}
                .progress=${this.progress}
                .error=${this.error}
                .classicFallback=${this.classicFallback}
              ></replay-status>`}
        <settings-modal></settings-modal>
        <continue-game-modal
          .open=${this.continueModalOpen}
          .tick=${this.tick}
          .players=${this.continuePlayers}
          .initialPlayerID=${this.continueInitialPlayerID}
          @close=${()=>this.closeContinueModal()}
          @continue=${e=>void this.handleContinueGame(e)}
        ></continue-game-modal>
      </div>
    `}renderStoppedEarly(e){let t=this.tick+(e-1-this.frame);return k`
      <div
        class="absolute top-3 left-1/2 -translate-x-1/2 w-[min(28rem,calc(100vw-2rem))] flex items-start gap-3 p-3 rounded-xl border border-red-500/40 bg-black/75 backdrop-blur-sm text-sm"
      >
        <div class="flex-1 flex flex-col gap-2">
          <p role="alert" class="font-medium text-red-300">
            ${this.stoppedEarly}
          </p>
          <p class="text-white/70">
            ${g(`replay_viewer.partial`,{time:V(t)})}
          </p>
          <o-button
            width="block"
            size="sm"
            translationKey="replay_viewer.watch_classic"
            @click=${()=>window.location.assign(n(this.gameID))}
          ></o-button>
        </div>
        <button
          class="grid place-items-center px-1 text-white/60 hover:text-white cursor-pointer"
          aria-label=${g(`common.close`)}
          @click=${()=>this.stoppedEarly=``}
        >
          <of-icon name="close" size="13"></of-icon>
        </button>
      </div>
    `}renderUnverified(){return k`
      <div
        class="absolute top-3 left-1/2 -translate-x-1/2 w-[min(28rem,calc(100vw-2rem))] flex items-start gap-3 p-3 rounded-xl border border-amber-400/40 bg-black/75 backdrop-blur-sm text-sm"
      >
        <p role="status" class="flex-1 text-amber-200">
          ${g(`replay_viewer.unverified`)}
        </p>
        <button
          class="grid place-items-center px-1 text-white/60 hover:text-white cursor-pointer"
          aria-label=${g(`common.close`)}
          @click=${()=>this.unverifiedNotice=!1}
        >
          <of-icon name="close" size="13"></of-icon>
        </button>
      </div>
    `}renderStats(){let e=g(`leaderboard.settings`),t=()=>this.querySelector(`column-picker`);return k`
      <aside
        class="absolute top-0 left-0 flex flex-col gap-2 max-h-[calc(100vh-80px)] overflow-y-auto p-2 hud-panel rounded-br-lg text-white max-[400px]:w-full max-[400px]:rounded-none"
        @columns-menu=${e=>t()?.toggleAt(e.detail.x,e.detail.y,e.detail.header)}
        @columns-changed=${()=>this.querySelector(`player-stats`)?.refresh()}
      >
        <div class="flex justify-end">
          <button
            type="button"
            class="${pe} aria-expanded:bg-white/15 aria-expanded:text-white"
            data-column-menu-button
            aria-haspopup="dialog"
            aria-expanded="false"
            aria-label=${e}
            title=${e}
            @mousedown=${e=>e.preventDefault()}
            @click=${e=>t()?.openFrom(e.currentTarget)}
            @keydown=${Le}
            @keyup=${Le}
          >
            <of-icon name="columns" size="20"></of-icon>
          </button>
        </div>
        <column-picker class="hidden" .tables=${ht}></column-picker>
        <player-stats
          class="block min-w-0"
          .game=${this.adapter?.asGameView()??null}
          .visible=${!0}
          .speed=${this.speed}
          .eventBus=${this.hudBus}
        ></player-stats>
        ${this.focusName===``?w:k`<span class="text-xs text-white/70"
                >${g(`replay_viewer.following`,{name:this.focusName})}</span
              >`}
      </aside>
    `}};d([C()],$.prototype,`gameID`,void 0),d([C({attribute:!1})],$.prototype,`follow`,void 0),d([b()],$.prototype,`status`,void 0),d([b()],$.prototype,`error`,void 0),d([b()],$.prototype,`progress`,void 0),d([b()],$.prototype,`classicFallback`,void 0),d([b()],$.prototype,`growing`,void 0),d([b()],$.prototype,`gameLength`,void 0),d([b()],$.prototype,`stoppedEarly`,void 0),d([b()],$.prototype,`continueModalOpen`,void 0),d([b()],$.prototype,`continuePlayers`,void 0),d([b()],$.prototype,`continueInitialPlayerID`,void 0),d([b()],$.prototype,`unverifiedNotice`,void 0),d([b()],$.prototype,`focusName`,void 0),d([b()],$.prototype,`frame`,void 0),d([b()],$.prototype,`tick`,void 0),d([b()],$.prototype,`playing`,void 0),d([b()],$.prototype,`speed`,void 0),d([b()],$.prototype,`exporting`,void 0),$=d([O(`replay-viewer`)],$);export{$ as ReplayViewer};