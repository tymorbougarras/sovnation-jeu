import{$o as e,Ao as t,Cs as n,Du as r,Es as i,Fo as a,Fu as o,Io as s,Mo as c,Mr as l,No as u,Nt as d,Pa as f,Po as p,Sr as m,Ss as h,Vo as g,Wc as _,Wu as v,_l as ee,ai as te,as as ne,ci as re,di as ie,fi as ae,fn as oe,g as se,hi as ce,hl as le,hs as ue,jo as y,ju as b,ko as x,ku as de,li as fe,mi as pe,os as me,pi as he,si as ge,u as _e,ui as ve,ys as ye,yu as be,zo as S}from"./index-Bu1ed0zT.js";import{n as C,t as w}from"./Format-Dhp90E0J.js";import{H as xe,It as T,U as Se,W as Ce}from"./PlayerPalette-DYYfr5C2.js";import"./OfIcon-BSkKY_Fd.js";import{$ as we,At as E,D,E as Te,G as Ee,O as De,S as Oe,U as ke,W as Ae,c as je,it as Me,k as Ne,l as Pe,on as Fe,rn as Ie,u as Le,v as Re}from"./gl-C0Ug8Zyp.js";import{r as ze}from"./UserSettingModal-DbZKKjES.js";import{t as O}from"./Sounds-C8NRZtlk.js";import{a as Be,i as Ve}from"./BrowserGzip-pSbLpn8_.js";import{t as k}from"./repeat-Chc6MA5D.js";import{t as He}from"./purify.es-BSPbaayp.js";var Ue=class{constructor(e,t,n,r,i,a,o){this.view=e,this.gameMap=t,this.userSettings=n,this.gameMapType=r,this.gameMapSize=i,this.mapLoader=a,this.abortSignal=o}init(){this.gameMap.layers?.length&&We(this.gameMapType,this.gameMapSize,this.mapLoader,this.gameMap.layers).then(e=>{this.abortSignal.aborted||(this.view.setMapLayers(this.gameMap.layers,e),ze(this.userSettings,this.gameMap.layers,(e,t)=>this.view.setLayerVisible(e,t),(e,t)=>this.view.setLayerAlpha(e,t)))}).catch(e=>console.warn(`[MapLayerController] Failed to load layer images:`,e))}};async function We(e,t,n,i){let a=n.getMapData(e),o=t===r.Compact,s=new Map;return await Promise.all(i.map(async t=>{try{s.set(t.id,await a.layerImage(t.id,o))}catch(n){console.warn(`[MapLoader] Failed to load layer "${t.id}" for map ${e}: ${n}`)}})),s}var Ge=class{constructor(e,t){this.eventBus=e,this.view=t}init(){this.eventBus.on(E,e=>this.view.setAltView(e.alternateView)),this.eventBus.on(Ie,e=>this.view.setGridView(e.enabled))}};function A(e){return e/10}function Ke(e,t,n){return n-(t-1-e)}var j=null;function M(e){let t=e.code===`Space`||e.key===` `;if(!t&&e.key!==`Enter`)return;let n=e.currentTarget;if(t&&e.type===`keyup`){let e=j!==null&&j===n;if(j=null,!e)return}else t&&!e.repeat&&(j=n,n?.addEventListener(`focusout`,()=>{j===n&&(j=null)},{once:!0}));e.stopPropagation()}function qe(e){e.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}var Je=`pointer-events-none absolute bottom-0 start-0 h-0.5 w-(--time-left) motion-reduce:hidden`,Ye=`bg-yellow-400 transition-[width] duration-100 ease-linear`;function Xe(e,t=Ye){let n=Math.min(Math.max(e,0),1);return S`<span
    aria-hidden="true"
    data-time-left=${n}
    class="${Je} ${t}"
    style=${`--time-left: ${n*100}%`}
  ></span>`}var Ze=`pointer-events-none absolute inset-0 bg-linear-to-l from-current/40 via-current/10 via-55% to-transparent opacity-50 animate-event-arrive motion-reduce:animate-none`;function Qe(e){return He.sanitize(e,{ALLOWED_TAGS:[`span`,`img`],ALLOWED_ATTR:[`src`,`alt`,`class`,`style`],ALLOWED_URI_REGEXP:/^https:\/\/cdn\.jsdelivr\.net\/gh\/twitter\/twemoji/,ADD_ATTR:[`style`]})}function $e(e,t){let n=xe[e];if(n.radius===0)return null;if(e===Se.ResourceBoom){let e=Be[Math.floor(t/16)];return e===void 0?null:Ve[e].regions[t%16]?.name??null}return n.regions[t]?.name??null}function et(e){return xe[e].positive===!0}var tt=``,nt=``,rt=``,it=/[-]/g,at=/([][^-]*)/;function ot(e,t){let r=n(t)?h():`en`;try{return new Intl.ListFormat(r,{type:`conjunction`}).format(e)}catch{return e.join(`, `)}}function st(e,t,n,r){let a=(e,t)=>t+e.replace(it,``)+nt,o={};for(let[i,s]of Object.entries(t)){let t=i===r?rt:n.includes(i)?tt:void 0;if(typeof s==`number`)o[i]=s;else if(typeof s==`string`)o[i]=t?a(s,t):s;else{let n=s.values.map(e=>t?a(e,t):e);o[i]=ot(s.rest===void 0?n:[...n,s.rest],e)}}return i(e,o).split(at).map((e,t)=>{if(t%2==0)return{text:e,strong:!1};let n=e.slice(1);return e[0]===rt?{text:n,strong:!1,emoji:!0}:{text:n,strong:!0}}).filter(e=>e.text!==``)}var ct=3,lt=new Set([`events_display.attack_troops_marching`,`events_display.attack_reinforcements_coming`]),ut=.01,dt=1200,ft={"events_display.atom_bomb_inbound":`events_display.atom_bomb_inbound_count`,"events_display.hydrogen_bomb_inbound":`events_display.hydrogen_bomb_inbound_count`,"events_display.mirv_inbound_alarm":`events_display.mirv_inbound_alarm_count`},pt=new Set([b.NUKE_INBOUND,b.HYDROGEN_BOMB_INBOUND,b.MIRV_INBOUND,b.NUKE_DETONATED,b.NAVAL_INVASION_INBOUND,b.ATTACK_REQUEST,b.ALLIANCE_ACCEPTED,b.ALLIANCE_REJECTED,b.ALLIANCE_BROKEN,b.RENEW_ALLIANCE,b.CONQUERED_PLAYER,b.CHAT,b.DONATION_RECEIVED,b.WORLD_EVENT,b.UNDER_ATTACK]),N=e=>pt.has(e.type)&&!e.minor,P=(e,t)=>e.createdAt-t.createdAt,mt=e=>e.filter(e=>!N(e)).sort(P).slice(-4);function F(e,t,n,r){let i=st(e,t,n,r);return{description:i.map(e=>e.text).join(``),parts:i}}var ht={[b.ATTACK_FAILED]:`sword`,[b.ATTACK_CANCELLED]:`sword`,[b.ATTACK_REQUEST]:`target`,[b.CONQUERED_PLAYER]:`sword`,[b.MIRV_INBOUND]:`mirv`,[b.NUKE_INBOUND]:`atom-bomb`,[b.NUKE_DETONATED]:`atom-bomb`,[b.HYDROGEN_BOMB_INBOUND]:`hydrogen-bomb`,[b.NAVAL_INVASION_INBOUND]:`boat`,[b.SAM_MISS]:`sam-launcher`,[b.SAM_HIT]:`sam-launcher`,[b.CAPTURED_ENEMY_UNIT]:`sword`,[b.UNIT_DESTROYED]:`explosion`,[b.ALLIANCE_ACCEPTED]:`alliance`,[b.ALLIANCE_REJECTED]:`alliance`,[b.ALLIANCE_REQUEST]:`alliance-request`,[b.ALLIANCE_BROKEN]:`break-alliance`,[b.ALLIANCE_EXPIRED]:`alliance`,[b.DONATION_SENT]:`donate-gold`,[b.DONATION_RECEIVED]:`donate-gold`,[b.CHAT]:`chat`,[b.RENEW_ALLIANCE]:`alliance`,[b.WORLD_EVENT]:`warning`,[b.UNDER_ATTACK]:`sword`},gt=new Set([b.CONQUERED_PLAYER,b.DONATION_RECEIVED]),_t=`hud-panel rounded-lg sm:max-lg:landscape:rounded-l-none overflow-x-hidden overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,vt=`grid grid-rows-[minmax(0,1fr)] gap-1 min-h-0`,yt=`max-h-[calc(12vh/var(--hud-zoom,1))] lg:max-h-[calc(22vh/var(--hud-zoom,1))]`,bt=`max-h-[calc(30vh/var(--hud-zoom,1))] lg:max-h-[calc(40vh/var(--hud-zoom,1))]`,xt=`relative overflow-clip not-first:shadow-[inset_0_1px_var(--color-hud-line)]`,St=`grid animate-event-out`,I=`relative grid w-full grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 ps-2 pe-2.5 text-start animate-hud-rise motion-reduce:animate-none`,Ct=I.replace(`grid-cols-[1.25rem_minmax(0,1fr)]`,`grid-cols-[1.25rem_minmax(0,1fr)_auto]`),wt=`pointer-fine:hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Tt=`flex items-center justify-center`,Et=`sov-see-it ms-auto shrink-0 self-center inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px]/4 font-semibold`,Dt=`min-w-0 wrap-anywhere`,Ot={important:{body:`py-1.5`,icon:`h-5 lg:h-6`,iconSize:16,text:`text-[15px]/5 lg:text-base/6 text-white/80`,strong:`font-bold text-white`},routine:{body:`py-1`,icon:`h-4 lg:h-5`,iconSize:14,text:`text-[13px]/4 lg:text-sm/5 text-white/70`,strong:`font-semibold text-white`}},kt=`text-[13px]/5 lg:text-sm/6 text-white/80`,At=`inline-block text-[1.33em] leading-[0] translate-y-[0.1em] text-white`,jt=`text-yellow-400`,Mt=`col-start-3 row-start-1 min-w-[3ch] text-end font-semibold tabular-nums`,Nt={[b.NUKE_INBOUND]:`text-yellow-300`,[b.HYDROGEN_BOMB_INBOUND]:`text-yellow-300`,[b.NUKE_DETONATED]:`text-red-500`,[b.UNDER_ATTACK]:`text-red-400`,[b.NAVAL_INVASION_INBOUND]:`text-orange-300`},Pt=`pointer-events-none absolute inset-0 border-s-3 border-current bg-linear-to-r rtl:bg-linear-to-l from-current/30 via-current/10 via-70% to-current/6`,Ft=`text-[15px]/5 lg:text-base/6 text-white`,It=`pointer-events-none absolute inset-0 bg-hud-alarm bg-linear-to-l from-red-600/55 via-red-700/28 via-60% to-red-700/18 shadow-hud-alarm animate-event-alarm motion-reduce:animate-none`,Lt=`text-[15px]/5 lg:text-base/6 font-bold text-white`,Rt=`text-yellow-300`,zt=`items-center gap-1 text-yellow-300`,Bt=`hud-sheet:not-first:hidden animate-event-alarm-sign motion-reduce:animate-none`,L=e=>e.type===b.MIRV_INBOUND,R=class extends p{updated(e){super.updated(e),this.keepBlocksAtBottom();let t=[this._eventsContainer,this._importantEventsContainer].filter(e=>!!e);if(typeof ResizeObserver<`u`&&(t.length!==this.resizedBlocks.length||t.some((e,t)=>e!==this.resizedBlocks[t]))){this.blockResize??=new ResizeObserver(()=>this.keepBlocksAtBottom()),this.blockResize.disconnect();for(let e of t)this.blockResize.observe(e);this.resizedBlocks=t}}disconnectedCallback(){super.disconnectedCallback(),this.blockResize?.disconnect(),this.resizedBlocks=[]}keepBlocksAtBottom(){this._eventsContainer&&this._shouldScrollToBottom&&this.pinToBottom(this._eventsContainer),this._importantEventsContainer&&this._shouldScrollImportantToBottom&&this.pinToBottom(this._importantEventsContainer)}pinToBottom(e){e.scrollTop=e.scrollHeight,this.pinnedAt.set(e,e.scrollTop)}constructor(){super(),this.active=!1,this.events=[],this.leaving=[],this.drawn=new Set,this.nextEventID=0,this.userSettings=new _,this._isVisible=!1,this._shouldScrollToBottom=!0,this._shouldScrollImportantToBottom=!0,this.blockResize=null,this.resizedBlocks=[],this.pinnedAt=new WeakMap,this.onBlockScroll=e=>{let t=e.currentTarget;if(this.pinnedAt.get(t)===t.scrollTop)return;this.pinnedAt.delete(t);let n=t.scrollHeight-t.scrollTop-t.clientHeight<5;t===this._eventsContainer?this._shouldScrollToBottom=n:t===this._importantEventsContainer&&(this._shouldScrollImportantToBottom=n)},this.updateMap=[[T.DisplayEvent,this.onDisplayMessageEvent.bind(this)],[T.DisplayChatEvent,this.onDisplayChatEvent.bind(this)],[T.AllianceRequest,this.onAllianceRequestEvent.bind(this)],[T.AllianceRequestReply,this.onAllianceRequestReplyEvent.bind(this)],[T.BrokeAlliance,this.onBrokeAllianceEvent.bind(this)],[T.TargetPlayer,this.onTargetPlayerEvent.bind(this)],[T.Emoji,this.onEmojiMessageEvent.bind(this)],[T.UnitIncoming,this.onUnitIncomingEvent.bind(this)],[T.AllianceExpired,this.onAllianceExpiredEvent.bind(this)],[T.DonateEvent,this.onDonateEvent.bind(this)],[T.WorldEvent,this.onWorldEvent.bind(this)]],this.initGeneration=0,this.allianceConfirmationUnsub=null,this.onAllianceRequestSentConfirmationBound=this.onAllianceRequestSentConfirmation.bind(this),this.massingSince=new Map,this.worldEventsShown=new Set,this.seenAttacks=new Set,this.lastAttackAlert=new Map,this.events=[]}unsubscribeBus(){this.allianceConfirmationUnsub?.(),this.allianceConfirmationUnsub=null}init(){this.unsubscribeBus();let e=++this.initGeneration,t=this.eventBus;return t&&(t.on(Me,this.onAllianceRequestSentConfirmationBound),this.allianceConfirmationUnsub=()=>t.off?.(Me,this.onAllianceRequestSentConfirmationBound)),()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.unsubscribeBus(),this.events=[],this.seenAttacks.clear(),this.lastAttackAlert.clear(),this.leaving=[],this.drawn.clear(),this.active=!1,this._isVisible=!1,this.requestUpdate()}onAllianceRequestSentConfirmation(e){let t=this.game.myPlayer();!t||e.requestor.id()!==t.id()||e.recipient.isRequestingAllianceWith(e.requestor)||this.addEvent({...F(`events_display.alliance_request_sent`,{name:e.recipient.displayName()},[`name`]),type:b.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipient.smallID()})}tick(){if(this.active=!0,this._eventsContainer){let e=this._eventsContainer;this._shouldScrollToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollToBottom=!0;if(this._importantEventsContainer){let e=this._importantEventsContainer;this._shouldScrollImportantToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollImportantToBottom=!0;!this._isVisible&&!this.game.inSpawnPhase()&&(this._isVisible=!0,this.requestUpdate());let e=this.game.myPlayer();if(!e||!e.isAlive()){this._isVisible&&(this._isVisible=!1,this.leaving=[],this.requestUpdate());return}let t=this.nextEventID,n=this.game.updatesSinceLastTick();if(n)for(let[e,t]of this.updateMap)n[e]?.forEach(t);this.watchIncomingAttacks(e);let r=this._isVisible&&!this.game.config().isReplay()&&!this.game.isCatchingUp();for(let e of this.events)r&&(e.id>=t||e.joined)&&N(e)&&(e.spoken=e.description,e.spokenAt=this.game.ticks()),e.joined=!1;let i=this.events.filter(e=>{let t=this.game.ticks()-e.createdAt,n=t>=80||t<0;if(e.missileGroup)return this.keepMissileGroup(e,n);if(e.requestedAt!==void 0)return t>=0&&this.isRequestOpen(e);let r=(e.type===b.NUKE_INBOUND||e.type===b.HYDROGEN_BOMB_INBOUND||e.type===b.MIRV_INBOUND||e.type===b.NAVAL_INVASION_INBOUND)&&e.unitView!==void 0&&!e.unitView.isActive(),i=!n&&!r;return!i&&e.onDelete&&e.onDelete(),i}),a=i.filter(e=>e.requestedAt===void 0).sort(P);if(a.length>30){let e=new Set(a.slice(0,-30));i=i.filter(t=>!e.has(t))}this.events.length!==i.length&&(this.foldAway(this.events.filter(e=>!i.includes(e))),this.events=i,this.requestUpdate());let o=this.game.ticks();this.leaving=this.leaving.filter(e=>e.createdAt<=o),this.requestUpdate()}foldAway(e){if(!this._isVisible||document.hidden||d())return;let t=mt(this.events),n=this.game.ticks();this.leaving=[...this.leaving,...e.filter(e=>e.createdAt<=n&&this.drawn.has(e)&&(N(e)||t.includes(e)))]}endLeaving(e,t){e.target===e.currentTarget&&(this.leaving=this.leaving.filter(e=>e!==t),this.requestUpdate())}addEvent(e){this.events=[...this.events,{...e,id:this.nextEventID++}],this.requestUpdate()}keepMissileGroup(e,t){let n=e.missileGroup,r=n.units.length;return n.units=n.units.filter(e=>e.isActive()),!t&&n.units.length>0?(n.units.length!==r&&(e.unitView=n.units[0],Object.assign(e,this.missileGroupSentence(n))),!0):(e.onDelete?.(),!1)}isRequestOpen(e){let t=this.game.playerBySmallID(e.focusID);return this.requestTicksLeft(e.requestedAt)>=0&&t.isAlive()&&this.game.myPlayer()?.isRequestingAllianceWith(t)===!0}requestTicksLeft(e){return Ke(e,this.game.ticks(),this.game.config().allianceRequestDuration())}missileGroupSentence(e){return e.units.length===1?F(e.messageKey,{name:e.senderName},[`name`]):F(e.countKey,{name:e.senderName,count:e.units.length},[`name`])}addInboundMissile(e,t,n,r){let i=e.owner(),a=i.smallID(),o=this.events.find(e=>e.type===r&&e.missileGroup?.senderID===a);if(o){let t=o.missileGroup;t.units.some(t=>t.id()===e.id())||(t.units.push(e),o.joined=L(o)),Object.assign(o,this.missileGroupSentence(t)),o.createdAt=this.game.ticks(),this.events=[...this.events],this.requestUpdate();return}let s={senderID:a,senderName:i.displayName(),messageKey:t,countKey:n,units:[e]};this.addEvent({...this.missileGroupSentence(s),type:r,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:e,missileGroup:s})}addCapturedShip(e,t){let n=this.game.ticks(),r=this.events.find(e=>{let t=n-e.createdAt;return e.captureGroup!==void 0&&t>=0&&t<80}),i=r?.captureGroup??{count:0,capturers:new Map};i.count++,i.capturers.set(e,(i.capturers.get(e)??0)+1);let a={...this.capturedShipsSentence(i),createdAt:n,focusID:e,unitView:t};if(r){Object.assign(r,a),this.events=[...this.events],this.requestUpdate();return}this.addEvent({...a,type:b.UNIT_DESTROYED,highlight:!0,captureGroup:i})}capturedShipsSentence(e){let t=[...e.capturers.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>this.game.playerBySmallID(e).displayName());if(e.count===1)return F(`events_display.trade_ship_captured`,{name:t[0]},[`name`]);let n=t.length<=ct?t:t.slice(0,ct-1),r=n.length<t.length?i(`events_display.other_players_count`,{count:t.length-n.length}).replace(/ /g,`\xA0`):void 0;return F(`events_display.trade_ships_captured`,{count:e.count,names:{values:n,rest:r}},[`names`])}resolveParams(e){let t=e.params??{};if((e.message===`events_display.missile_intercepted`||e.message===`events_display.unit_destroyed`)&&typeof t.unit==`string`&&t.unit.startsWith(`unit_type.`)&&(t={...t,unit:i(t.unit)}),t.name===void 0||e.focusPlayerID===void 0)return t;let n=this.game.playerBySmallID(e.focusPlayerID);return n.isPlayer()?{...t,name:n.displayName()}:t}isNewMassing(e){let t=this.game.ticks(),n=this.massingSince.get(e);return this.massingSince.set(e,t),n!==void 0&&t>=n&&t-n<dt?!1:!(this.game.myPlayer()?.incomingAttacks()??[]).some(t=>t.attackerID===e)}onDisplayMessageEvent(e){let t=this.game.myPlayer();if(e.playerID!==null&&(!t||t.smallID()!==e.playerID)||e.message===`events_display.received_gold_from_captured_ship`)return;if(e.message===`events_display.trade_ship_captured`&&e.focusPlayerID!==void 0){this.addCapturedShip(e.focusPlayerID,e.unitID===void 0?void 0:this.game.unit(e.unitID));return}if(e.message===`events_display.army_massing`&&e.focusPlayerID!==void 0&&!this.isNewMassing(e.focusPlayerID))return;let n={description:e.message};if(e.message.startsWith(`events_display.`)){let t=this.resolveParams(e),r=Object.keys(t).filter(e=>typeof t[e]==`string`);n=F(e.message,t,r)}let r=lt.has(e.message);if(r){let e=this.game.ticks(),t=this.events.find(t=>t.marching&&t.createdAt<=e&&e-t.createdAt<80);if(t!==void 0){Object.assign(t,n,{createdAt:e}),this.events=[...this.events],this.requestUpdate();return}}let i=e.unitID===void 0?void 0:this.game.unit(e.unitID);this.addEvent({...n,marching:r,createdAt:this.game.ticks(),highlight:!0,type:e.messageType,unsafeDescription:!0,unitView:i,focusID:e.focusPlayerID,focusTile:e.focusTile})}onDisplayChatEvent(e){let t=this.game.myPlayer();if(e.playerID===null||!t||t.smallID()!==e.playerID)return;let n=i(`chat.${e.category}.${e.key}`),r=n;if(e.target)try{let t=this.game.player(e.target)?.displayName()??e.target;r=n.replace(`[P1]`,t)}catch(t){console.warn(`Failed to resolve player for target ID '${e.target}'`,t);return}let a=``,o;if(e.recipient!==null){let t=this.game.player(e.recipient);a=t?t.displayName():``,o=t?.smallID()}let s=!e.isFrom;this.addEvent({...F(s?`chat.to`:`chat.from`,{user:a,msg:r},[`user`]),createdAt:this.game.ticks(),highlight:!s,minor:s,type:b.CHAT,unsafeDescription:!1,focusID:o}),s||this.eventBus.emit(new O(`message`))}onAllianceRequestEvent(e){let t=this.game.myPlayer();if(!t||e.requestorID!==t.smallID())return;let n=this.events.find(t=>t.type===b.ALLIANCE_REQUEST&&t.focusID===e.recipientID&&t.requestedAt===void 0);if(n){n.requestedAt=e.createdAt,this.requestUpdate();return}let r=this.game.playerBySmallID(e.recipientID);this.addEvent({...F(`events_display.alliance_request_sent`,{name:r.displayName()},[`name`]),type:b.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipientID,requestedAt:e.createdAt})}onAllianceRequestReplyEvent(e){let t=this.game.myPlayer();if(!t||e.request.requestorID!==t.smallID())return;this.events=this.events.filter(t=>t.requestedAt===void 0||t.focusID!==e.request.recipientID);let n=this.game.playerBySmallID(e.request.recipientID);this.addEvent({...F(`events_display.alliance_request_status`,{name:n.displayName(),status:e.accepted?i(`events_display.alliance_accepted`):i(`events_display.alliance_rejected`)},[`name`]),type:e.accepted?b.ALLIANCE_ACCEPTED:b.ALLIANCE_REJECTED,highlight:!0,createdAt:this.game.ticks(),focusID:e.request.recipientID}),this.eventBus.emit(new O(e.accepted?`alliance-accepted`:`alliance-declined`))}onBrokeAllianceEvent(e){let t=this.game.myPlayer();if(!t)return;let n=this.game.playerBySmallID(e.betrayedID),r=this.game.playerBySmallID(e.traitorID);if(!n.isDisconnected())if(!n.isTraitor()&&r===t){this.eventBus.emit(new O(`alliance-broken`));let t=Math.round((1-this.game.config().traitorDefenseDebuff())*100),r=Math.floor(A(this.game.config().traitorDuration())),a=r===1?i(`events_display.duration_second`):i(`events_display.duration_seconds_plural`,{seconds:r});this.addEvent({...F(`events_display.betrayal_description`,{name:n.displayName(),malusPercent:t,durationText:a},[`name`]),type:b.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.betrayedID})}else n===t&&(this.eventBus.emit(new O(`alliance-broken`)),this.addEvent({...F(`events_display.betrayed_you`,{name:r.displayName()},[`name`]),type:b.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.traitorID}))}onAllianceExpiredEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.player1ID===t.smallID()?e.player2ID:e.player2ID===t.smallID()?e.player1ID:null;if(n===null)return;let r=this.game.playerBySmallID(n);!r||!t.isAlive()||!r.isAlive()||this.addEvent({...F(`events_display.alliance_expired`,{name:r.displayName()},[`name`]),type:b.ALLIANCE_EXPIRED,highlight:!0,createdAt:this.game.ticks(),focusID:n})}onWorldEvent(e){let t=e.kind,n=xe[t];if(n===void 0||e.phase===Ce.Strike)return;if(e.phase===Ce.End){if(!this.worldEventsShown.delete(e.id))return}else{if(!this.worldEventTouchesMe(e))return;this.worldEventsShown.add(e.id)}let r=$e(t,e.region),a=i(r===null?`world_event.everywhere`:`world_region.${r}`),o=e.phase===Ce.End;this.addEvent({...F(`world_event.${n.key}.${o?`ended`:`warning`}`,{region:a},[`region`]),type:b.WORLD_EVENT,icon:et(t)?`gold`:`warning`,highlight:!o,minor:o,createdAt:this.game.ticks(),focusTile:e.radius>0?e.tile:void 0})}worldEventTouchesMe(e){if(e.radius<=0)return!0;let t=this.game.myPlayer();if(t===null||!t.isAlive())return!1;let n=e.radius+6,r=this.game.x(e.tile),i=this.game.y(e.tile),a=n*n;for(let e of t.units()){let t=e.tile(),n=this.game.x(t)-r,o=this.game.y(t)-i;if(n*n+o*o<=a)return!0}let o=t.smallID(),s=this.game.width(),c=this.game.height();for(let e=Math.max(0,i-n);e<=Math.min(c-1,i+n);e+=2)for(let t=Math.max(0,r-n);t<=Math.min(s-1,r+n);t+=2){let n=t-r,s=e-i;if(!(n*n+s*s>a)&&this.game.ownerID(this.game.ref(t,e))===o)return!0}return!1}onDonateEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.recipientId===t.id(),r=e.senderId===t.id();if(!n&&!r)return;let i=n?this.game.player(e.senderId):this.game.player(e.recipientId),a=e.donationType===`gold`,o=n?a?`events_display.received_gold_from_player`:`events_display.received_troops_from_player`:a?`events_display.sent_gold_to_player`:`events_display.sent_troops_to_player`,s={name:i.displayName(),[a?`gold`:`troops`]:a?w(e.amount):C(Number(e.amount))};this.addEvent({...F(o,s,[`name`,`gold`,`troops`]),type:n?b.DONATION_RECEIVED:b.DONATION_SENT,icon:a?`donate-gold`:`donate-troops`,highlight:!0,createdAt:this.game.ticks(),focusID:i.smallID()})}onTargetPlayerEvent(e){let t=this.game.playerBySmallID(e.playerID),n=this.game.myPlayer();if(!n||!n.isFriendly(t))return;let r=this.game.playerBySmallID(e.targetID);this.addEvent({...F(`events_display.attack_request`,{name:t.displayName(),target:r.displayName()},[`name`,`target`]),type:b.ATTACK_REQUEST,highlight:!0,createdAt:this.game.ticks(),focusID:e.targetID})}emitGoToPlayerEvent(e){let t=this.game.playerBySmallID(e);t&&this.eventBus.emit(new ke(t))}emitGoToUnitEvent(e){this.eventBus.emit(new Ee(e))}onEmojiMessageEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.emoji.recipientID===`AllPlayers`?be:this.game.playerBySmallID(e.emoji.recipientID),r=this.game.playerBySmallID(e.emoji.senderID);if(n===t){if(!this.userSettings.emojis())return;let t=r.displayName();this.addEvent({description:`${t}: ${e.emoji.message}`,parts:[{text:t,strong:!0},{text:`: `,strong:!1},{text:e.emoji.message,strong:!1,emoji:!0}],type:b.CHAT,icon:`emoji`,highlight:!0,createdAt:this.game.ticks(),focusID:e.emoji.senderID})}else r===t&&n!==`AllPlayers`?this.addEvent({...F(`events_display.sent_emoji`,{name:n.displayName(),emoji:e.emoji.message},[`name`],`emoji`),type:b.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks(),focusID:n.smallID()}):r===t&&this.addEvent({...F(`events_display.sent_emoji_all`,{emoji:e.emoji.message},[],`emoji`),type:b.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks()})}watchIncomingAttacks(e){let t=new Set;for(let n of e.incomingAttacks()){if(t.add(n.id),this.seenAttacks.has(n.id)||n.retreating)continue;if(n.troops<e.troops()*ut){t.delete(n.id);continue}let r=this.game.playerBySmallID(n.attackerID);if(!r.isPlayer())continue;let i=r,a=this.lastAttackAlert.get(n.attackerID);a!==void 0&&this.game.ticks()-a<150||(this.lastAttackAlert.set(n.attackerID,this.game.ticks()),this.addEvent({...F(`events_display.under_attack`,{name:i.displayName(),troops:C(n.troops)},[`name`,`troops`]),createdAt:this.game.ticks(),highlight:!0,type:b.UNDER_ATTACK,unsafeDescription:!1,goTo:()=>void this.goToAttack(i,n.id)}),this.eventBus.emit(new O(`message`)))}this.seenAttacks=t}async goToAttack(e,t){let n=(await e.attackClusteredPositions(t))[0]?.positions[0];n?this.eventBus.emit(new Ae(n.x,n.y)):this.emitGoToPlayerEvent(e.smallID())}onUnitIncomingEvent(e){let t=this.game.myPlayer();if(!t||t.smallID()!==e.playerID)return;let n=this.game.unit(e.unitID),r=ft[e.message];if(n&&r){this.addInboundMissile(n,e.message,r,e.messageType);return}let i={description:e.message};if(e.message.startsWith(`events_display.`)&&n){let t={name:n.owner().displayName()};e.messageType===b.NAVAL_INVASION_INBOUND&&(t.troops=C(n.troops())),i=F(e.message,t,[`name`,`troops`])}this.addEvent({...i,type:e.messageType,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:n})}getEventDescription(e){return e.unsafeDescription?oe(Qe(e.description)):e.description}renderBetrayalDebuffTimer(){let e=this.game.myPlayer();if(!e||!e.isTraitor())return S``;let t=e.getTraitorRemainingTicks(),n=Math.ceil(A(t));if(n<=0)return S``;let r=Ot.important;return S`
      <li data-betrayal-debuff class=${xt}>
        <div class="${I} ${r.body}">
          <span class="${Tt} ${r.icon} ${jt}">
            <of-icon name="traitor" size=${r.iconSize}></of-icon>
          </span>
          <span class="${Dt} ${r.text}">
            ${i(`events_display.betrayal_debuff_ends`,{time:n})}
          </span>
        </div>
        ${Xe(t/this.game.config().traitorDuration())}
      </li>
    `}renderEventRow(e,t){let n=Ot[t],r=this.leaving.includes(e),a=t===`important`&&gt.has(e.type),o=me(e.type),s=Object.keys(ye).find(e=>ye[e]===o),c=L(e),l=t===`important`?Nt[e.type]:void 0,u=t===`important`&&s!==`info`&&!c&&!l,d=c?Rt:l??o,f=c?Lt:l?Ft:a?kt:n.text,p=t=>Re(e.createdAt,S`<span class="${t} ${zt} ${n.icon}">
          <of-icon
            name="warning"
            size=${n.iconSize}
            class=${Bt}
          ></of-icon>
          <of-icon
            name="warning"
            size=${n.iconSize}
            class=${Bt}
          ></of-icon>
        </span>`),m=S`
      <span class="${Tt} ${n.icon} ${d}">
        <of-icon
          name=${e.icon??ht[e.type]}
          size=${n.iconSize}
        ></of-icon>
      </span>
      <span class="${Dt} ${f}">
        ${c?S`${p(`float-end ms-2 flex`)}${p(`me-1 inline-flex align-top`)}`:``}
        ${e.parts?e.parts.map(e=>e.strong?S`<strong dir="auto" class=${n.strong}
                      >${e.text}</strong
                    >`:e.emoji?S`<span data-emoji class=${At}>${e.text}</span>`:e.text):this.getEventDescription(e)}
      </span>
      ${e.requestedAt===void 0?``:S`<span
              data-row-seconds
              aria-hidden="true"
              class="${Mt} ${n.text}"
              >${ue(Math.ceil(A(this.requestTicksLeft(e.requestedAt))))}</span
            >`}
    `,{focusID:h,focusTile:g,unitView:_}=e,v=e.goTo??(g===void 0?h?()=>this.emitGoToPlayerEvent(h):_?()=>this.emitGoToUnitEvent(_):void 0:()=>this.eventBus.emit(new Ae(this.game.x(g),this.game.y(g)))),ee=v!==void 0&&l!==void 0?S`<span data-see-it aria-hidden="true" class="${Et}"
            ><of-icon name="target" size="14"></of-icon
            >${i(`events_display.see_where`)}</span
          >`:``;return S`
      <li
        data-event-row
        data-tier=${t}
        data-tone=${s}
        ?data-quiet=${a}
        ?data-request-pending=${e.requestedAt!==void 0}
        ?data-alarm=${c}
        ?data-threat=${l!==void 0}
        ?data-leaving=${r}
        ?inert=${r}
        class="${xt} ${r?St:``}"
        @animationend=${t=>this.endLeaving(t,e)}
        @animationcancel=${t=>this.endLeaving(t,e)}
      >
        ${u?S`<span data-tint class="${Ze} ${o}"></span>`:``}
        ${l?S`<span
                data-threat-mark
                class="${Pt} ${l}"
              ></span>`:``}
        ${c?Re(e.createdAt,S`<span data-alarm-fill class=${It}></span>`):``}
        ${v?S`<button
                type="button"
                class="${ee?Ct:I} ${n.body} ${wt}"
                @mousedown=${qe}
                @click=${v}
              >
                ${m}${ee}
              </button>`:S`<div class="${I} ${n.body}">${m}</div>`}
      </li>
    `}render(){if(!this.active||!this._isVisible)return this.drawn.clear(),S``;let e=this.game.myPlayer(),t=!!(e&&e.isTraitor()&&e.getTraitorRemainingTicks()>0),n=[...this.events,...this.leaving].filter(N).sort(P),r=[...mt(this.events),...this.leaving.filter(e=>!N(e))].sort(P);this.drawn=new Set([...n,...r]);let a=this.events.filter(e=>e.spoken!==void 0);return S`
      <div
        class="${vt} w-full min-[1200px]:w-96 max-w-full"
        @keydown=${M}
        @keyup=${M}
      >
        <div
          role="log"
          aria-relevant="additions"
          aria-label=${i(`events_display.log_label`)}
          class="sr-only"
        >
          ${k(a.filter(e=>!L(e)),e=>e.id,e=>S`<p>${e.spoken}</p>`)}
        </div>
        <div aria-live="assertive" class="sr-only">
          ${k(a.filter(L),e=>`${e.id}-${e.spokenAt}`,e=>S`<p>${e.spoken}</p>`)}
        </div>
        ${r.length>0?S`
                <div
                  class="${_t} ${yt} events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${k(r,e=>e.id,e=>this.renderEventRow(e,`routine`))}
                  </ul>
                </div>
              `:``}
        ${n.length>0||t?S`
                <div
                  class="${_t} ${bt} important-events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${k(n,e=>e.id,e=>this.renderEventRow(e,`important`))}
                    ${t?this.renderBetrayalDebuffTimer():``}
                  </ul>
                </div>
              `:``}
      </div>
    `}createRenderRoot(){return this}};x([y()],R.prototype,`_isVisible`,void 0),x([t(`.events-container`)],R.prototype,`_eventsContainer`,void 0),x([t(`.important-events-container`)],R.prototype,`_importantEventsContainer`,void 0),R=x([u(`events-display`)],R);var Vt={playerType:`leaderboard.desc_playerType`,tiles:`leaderboard.desc_owned`,goldIncomePerMin:`leaderboard.desc_goldIncomePerMin`,shipTradeGoldPerMin:`leaderboard.desc_shipTradeGoldPerMin`,piracyGoldPerMin:`leaderboard.desc_piracyGoldPerMin`,trainTradeGoldPerMin:`leaderboard.desc_trainTradeGoldPerMin`,maxtroops:`leaderboard.desc_maxtroops`},Ht=`fixed z-9400 hud-modal rounded-lg max-w-62 px-2.5 py-1.5 pointer-events-none text-white`,Ut=`text-[13px] font-bold`,Wt=`text-xs text-white/70`,Gt=`mt-1 border-t border-white/12 pt-1 text-[11px] text-white/55`,Kt=6,qt=8,z=class extends p{constructor(...e){super(...e),this.column=null,this.anchor=null,this.hint=!1,this.tooltipId=``,this.portal=null}createRenderRoot(){return this}disconnectedCallback(){this.removePortal(),super.disconnectedCallback()}updated(){let e=this.column,t=this.anchor;if(e===null||t===null||!t.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal));let n=Vt[e.id];a(S`<div
        id=${this.tooltipId}
        class=${Ht}
        role="tooltip"
        data-column-tooltip
      >
        <div class=${Ut}>${i(e.labelKey)}</div>
        ${n===void 0?s:S`<div class=${Wt}>${i(n)}</div>`}
        ${this.hint?S`<div class=${Gt}>
                ${i(`leaderboard.columns_hint`)}
              </div>`:s}
      </div>`,this.portal);let r=m(this.portal,t),o=this.portal.firstElementChild,c=t.getBoundingClientRect(),l=o.offsetWidth*r,u=o.offsetHeight*r,d=Math.max(qt,Math.min(c.left+(c.width-l)/2,window.innerWidth-qt-l)),f=c.bottom+Kt,p=f+u+qt<=window.innerHeight?f:c.top-Kt-u;o.style.left=`${d/r}px`,o.style.top=`${p/r}px`}removePortal(){this.portal?.remove(),this.portal=null}};x([c({attribute:!1})],z.prototype,`column`,void 0),x([c({attribute:!1})],z.prototype,`anchor`,void 0),x([c({type:Boolean})],z.prototype,`hint`,void 0),x([c({attribute:!1})],z.prototype,`tooltipId`,void 0),z=x([u(`column-tooltip`)],z);var Jt=600,Yt=2*Jt,Xt=240,B=new class{constructor(){this.history=new Map}record(e,t,n){let r=this.history.get(e);(!r||r.length>0&&r[r.length-1].tick>n)&&(r=[],this.history.set(e,r)),r.push({...t,tick:n});let i=n-Yt;for(;r.length>0&&r[0].tick<i;)r.shift();r.length>Xt&&r.splice(0,r.length-Xt)}forget(e){this.history.delete(e)}resetAll(){this.history.clear()}goldIncomePerMin(e){return this.rate(e,e=>e.income)}shipTradeGoldPerMin(e){return this.rate(e,e=>e.trade)}trainTradeGoldPerMin(e){return this.rate(e,e=>e.train)}piracyGoldPerMin(e){return this.rate(e,e=>e.piracy)}rate(e,t){let n=this.history.get(e);if(!n||n.length<2)return 0;let r=n[0],i=n[n.length-1],a=(i.tick-r.tick)/Jt;return a<=0?0:(t(i)-t(r))/a}};function V(e){return{width:`auto`,widest:()=>[`88.8M`],align:`end`,kinds:[`player`,`team`],isHideable:!0,...e,isOrderable:e.value!==void 0}}function H(e,t,n,r){return V({id:e,labelKey:t,headerVisual:{kind:`icon`,icon:r},widest:()=>[`888`],align:`center`,value:e=>e.totalUnitLevels(n),cell:e=>w(e.value)})}var Zt={kind:`icon`,icon:`troops`},Qt=[V({id:`rank`,labelKey:`leaderboard.rank`,headerVisual:{kind:`text`,text:`#`},width:`44px`,widest:()=>[],align:`center`,isHideable:!1,cell:e=>String(e.position)}),V({id:`clan`,labelKey:`leaderboard.clan`,headerVisual:{kind:`icon`,icon:`clan`},width:`66px`,widest:()=>[],align:`center`,kinds:[`player`],cell:e=>e.clanTag??``}),V({id:`player`,labelKey:`leaderboard.player`,headerVisual:{kind:`icon`,icon:`player`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`player`],isHideable:!1,cell:e=>e.name}),V({id:`playerType`,labelKey:`leaderboard.playerType`,headerVisual:{kind:`text`,text:`leaderboard.type`},menuIcon:`player-type`,kinds:[`player`],widest:()=>[i(`player_type.player`),i(`player_type.nation`),i(`player_type.bot`)],align:`center`,value:e=>{switch(e.type()){case o.Human:return 0;case o.Nation:return 1;case o.Bot:return 2;default:return 3}},cell:e=>{switch(e.value){case 0:return i(`player_type.player`);case 1:return i(`player_type.nation`);case 2:return i(`player_type.bot`);default:return`?`}}}),V({id:`team`,labelKey:`leaderboard.team`,headerVisual:{kind:`icon`,icon:`team`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`team`],isHideable:!1,cell:e=>e.name}),V({id:`tiles`,labelKey:`leaderboard.owned`,headerVisual:{kind:`icon`,icon:`land`},widest:()=>[`99.9%`],value:e=>e.numTilesOwned(),cell:(e,t)=>{let n=t.numLandTiles()-t.numTilesWithFallout(),r=n>0?e.value/n*100:0;return`${r.toFixed(r<9.995?2:1)}%`}}),V({id:`gold`,labelKey:`leaderboard.gold`,headerVisual:{kind:`icon`,icon:`gold`},headerAlign:`center`,widest:()=>[`888.8M`],value:e=>Number(e.gold()),cell:e=>w(e.value)}),V({id:`goldIncomePerMin`,labelKey:`leaderboard.goldIncomePerMin`,headerVisual:{kind:`icon`,icon:`gold`,superscript:{text:`/m`}},value:e=>B.goldIncomePerMin(e.smallID()),cell:e=>w(e.value)}),V({id:`shipTradeGoldPerMin`,labelKey:`leaderboard.shipTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`port`,superscript:{text:`/m`}},value:e=>B.shipTradeGoldPerMin(e.smallID()),cell:e=>w(e.value)}),V({id:`piracyGoldPerMin`,labelKey:`leaderboard.piracyGoldPerMin`,headerVisual:{kind:`icon`,icon:`warship`,superscript:{text:`/m`}},value:e=>B.piracyGoldPerMin(e.smallID()),cell:e=>w(e.value)}),V({id:`trainTradeGoldPerMin`,labelKey:`leaderboard.trainTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`factory`,superscript:{text:`/m`}},value:e=>B.trainTradeGoldPerMin(e.smallID()),cell:e=>w(e.value)}),V({id:`troops`,labelKey:`leaderboard.troops`,headerVisual:Zt,value:e=>e.troops(),cell:e=>C(e.value)}),V({id:`maxtroops`,labelKey:`leaderboard.maxtroops`,headerVisual:{...Zt,superscript:{icon:`max`}},headerAlign:`center`,value:(e,t)=>t.config().maxTroops(e),cell:e=>C(e.value)}),H(`cities`,`leaderboard.cities`,v.City,`city`),H(`ports`,`leaderboard.ports`,v.Port,`port`),H(`factories`,`leaderboard.factories`,v.Factory,`factory`),H(`silos`,`leaderboard.launchers`,v.MissileSilo,`missile-silo`),H(`sams`,`leaderboard.sams`,v.SAMLauncher,`sam-launcher`),H(`warships`,`leaderboard.warships`,v.Warship,`warship`),V({id:`allies`,labelKey:`leaderboard.allies`,headerVisual:{kind:`icon`,icon:`alliance`,color:`text-green-400`},widest:()=>[`88`],align:`center`,value:e=>e.allies().length,cell:e=>w(e.value)}),V({id:`betrayals`,labelKey:`leaderboard.betrayals`,headerVisual:{kind:`icon`,icon:`traitor`,color:`text-red-400`},widest:()=>[`88`],align:`center`,value:e=>e.betrayals(),cell:e=>w(e.value)})];function $t(e){return Qt.filter(t=>t.kinds.includes(e))}function en(e){for(let t of e.playerViews()){if(!t.isAlive()){B.forget(t.smallID());continue}B.record(t.smallID(),{income:t.goldEarned(),trade:t.tradeGold(),train:t.trainGold(),piracy:t.piracyGold()},e.ticks())}}function tn(e,t,n){let r=new Map;for(let i of n)i.value!==void 0&&r.set(i.id,i.value(e,t));return r}new Map(Qt.map(e=>[e.id,e]));function nn(e,t){if(e.length===0)return null;let n=Math.min(e.length-1,Math.max(0,Math.ceil(t.share*e.length)-1));return Math.max(t.min,Math.min(t.max,e[n]))}var rn=.5,U;function an(e,t,n){return U===void 0&&(U=typeof OffscreenCanvas>`u`?null:new OffscreenCanvas(1,1).getContext(`2d`)),U===null?[...e].length*rn*n:(U.font=t,U.measureText(e).width)}var on=300,sn=50,cn=600,ln=class{constructor(e){this.last=null,this.jumpTicks=e}next(e,t,n){let r=this.last;return this.last={sort:e,tick:t,speed:n},r!==null&&r.sort===e&&t>=r.tick&&t-r.tick<=this.jumpTicks*Math.max(n,r.speed)}forget(){this.last=null}},un=class{constructor(){this.index=new Map,this.moves=new Map}note(e){let t=new Map;this.moves=new Map,e.forEach((e,n)=>{t.set(e,n);let r=this.index.get(e);r!==void 0&&r!==n&&this.moves.set(e,{from:r,to:n})}),this.index=t}take(){let e=this.moves;return this.moves=new Map,e}drop(){this.moves=new Map}forget(){this.index=new Map,this.moves=new Map}},dn=class{constructor(){this.history=[],this.trends=new Map}note(e,t){let n=t.ticks();if(this.history[this.history.length-1]?.tick===n)return;for(this.history.push({tick:n,ranks:e});this.history.length>1&&this.history[1].tick<=n-on;)this.history.shift();this.trends=new Map;let[r]=this.history,i=this.history.filter(e=>e.tick>n-sn);if(!(r.tick>n-on||t.ticksSinceStart()<cn))for(let[e,t]of r.ranks){let n=i.map(t=>t.ranks.get(e));n.every(e=>e!==void 0&&e<t)?this.trends.set(e,`up`):n.every(e=>e!==void 0&&e>t)&&this.trends.set(e,`down`)}}shown(e){return e.filter(e=>this.trends.has(e)).length*2>e.length?new Map:this.trends}forget(){this.history=[],this.trends=new Map}},fn=24,pn=180,mn=4,hn=4,gn=7,_n=`[--stats-room:50dvh] [--stats-floor:1] max-lg:landscape:[--stats-room:calc(100dvh-(4.625rem+var(--game-health-offset,0px))*var(--hud-zoom,1))]`,vn=4,yn=3,bn={duration:160,easing:`cubic-bezier(0.22, 1, 0.36, 1)`},xn=3e3,Sn=300,Cn={up:`leaderboard.trend_up`,down:`leaderboard.trend_down`},wn={player:`leaderboard.players_table`,team:`leaderboard.teams_table`},Tn=.8,En=.95,Dn=`relative mt-1 text-xs md:text-[13px] text-white max-[360px]:[--stats-chip:0px] [--stats-name:min(var(--stats-name-fit,100px),100px)] lg:[--stats-name:min(var(--stats-name-fit,140px),140px)] 2xl:[--stats-name:var(--stats-name-fit,10rem)]`,On=5,kn={few:{share:.99,min:72,max:153},many:{share:.9,min:72,max:120}},An=14,jn=500,Mn=7,Nn=15,Pn=11,Fn=4,In=`[scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,Ln=`h-5.5 md:h-6 lg:h-6.5 border-b border-white/15 font-bold`,Rn=`min-w-0 whitespace-nowrap`,zn=`flex h-full w-full items-center gap-0.5`,W=`px-0.75`,Bn=`group cursor-pointer pointer-fine:hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Vn={sorted:`text-white`,other:`text-white/85`},Hn=15,Un=`shrink-0 transition-transform duration-120 motion-reduce:transition-none`,Wn=9,Gn={start:{button:W,chevron:``},center:{button:`relative px-2.25`,chevron:`absolute end-0 top-1/2 -translate-y-1/2`},end:{button:W,chevron:`order-first`}},Kn={none:`rotate-90 opacity-0 pointer-fine:group-hover:opacity-60`,desc:`rotate-90 text-aquarius`,asc:`-rotate-90 text-aquarius`},qn=`h-6 md:h-7 pb-px not-last:border-b not-last:border-white/5`,Jn={me:`bg-hud-held bg-linear-to-r from-malibu-blue/25 to-malibu-blue/25 hud-backdrop font-bold text-white`,mate:`font-bold text-white`,other:``},Yn=`data-climbing:z-1 data-climbing:bg-hud-panel`,Xn=`data-climbing:bg-hud-panel`,Zn={me:`pointer-fine:hover:from-malibu-blue/35 pointer-fine:hover:to-malibu-blue/35`,mate:`pointer-fine:hover:bg-white/6`,other:`pointer-fine:hover:bg-white/6`},Qn=`border-s-2 border-aquarius`,$n=`sticky z-2`,er=[`top-0`,`top-(--stats-row)`,`top-[calc(2*var(--stats-row))]`],tr=[`bottom-0`,`bottom-(--stats-row)`,`bottom-[calc(2*var(--stats-row))]`],nr=`bg-hud-held hud-backdrop`,rr=`pointer-fine:hover:bg-linear-to-r pointer-fine:hover:from-white/6 pointer-fine:hover:to-white/6`,ir={bottom:`before:absolute before:inset-x-1 before:top-0 before:border-t before:border-dashed before:border-white/30`,top:`after:absolute after:inset-x-1 after:bottom-0 after:border-b after:border-dashed after:border-white/30`},ar=`flex min-w-0 items-center px-0.75 tabular-nums`,or={start:`justify-start text-start`,center:`justify-center text-center`,end:`justify-end text-end`},sr={rank:`text-[11px] md:text-xs`,clan:`text-[11px]`,player:`md:text-sm`,team:`md:text-sm`},cr=`font-medium text-white`,lr=`me-1 size-2 shrink-0 rounded-xs inset-ring inset-ring-black/40 max-[360px]:hidden`,ur=`relative ms-auto shrink-0 ps-1 text-[11px]`,dr=`text-white/65`,fr={rank:`text-white/65`,player:cr,team:cr},pr=`font-medium text-white/85`,mr=`text-white/45`,hr={attack:{icon:`sword`,tone:`text-red-400`,label:`leaderboard.mark_attacking_you`},traitor:{icon:`traitor`,tone:`text-orange-400`,label:`leaderboard.mark_traitor`},ally:{icon:`alliance`,tone:`text-green-400`,label:`leaderboard.mark_ally`},embargo:{icon:`embargo`,tone:`text-amber-400`,label:`leaderboard.mark_embargo`},offline:{icon:`disconnected`,tone:`text-white/50`,label:`leaderboard.mark_disconnected`}},gr=`ms-1 flex shrink-0`,_r=11,vr=`border-s border-white/8`,yr=`border-s border-white/12`,br=`absolute inset-x-0.75 bottom-px md:bottom-0.5 h-[3px] overflow-hidden rounded-full bg-black/40 max-[360px]:hidden`,xr={ok:`bg-malibu-blue`,high:`bg-amber-400`,full:`bg-red-500`},Sr=`grid col-span-full h-0 overflow-hidden invisible`,Cr=`flex flex-col px-0.75 font-bold tabular-nums whitespace-nowrap`,wr=`me-px h-1 w-1.25 shrink-0 [&+span]:shrink-0`,Tr={up:`bg-green-400 [clip-path:polygon(50%_0,100%_100%,0_100%)]`,down:`bg-red-400 [clip-path:polygon(0_0,100%_0,50%_100%)]`},Er=`inline-flex items-baseline gap-px`,Dr=`w-3 text-[10px] font-bold leading-0 text-white/75`,Or=`-ms-1 text-white/75`;function kr(e,t){let n=e.headerVisual;if(n===void 0)return S`<span>${i(e.labelKey)}</span>`;if(n.kind===`text`)return S`<span>${i(n.text)}</span>`;let r=n.superscript;return S`<span class=${Er}>
    <of-icon
      class=${n.color??s}
      name=${n.icon}
      size=${t}
    ></of-icon>
    ${r===void 0?s:`icon`in r?S`<of-icon
              class=${Or}
              name=${r.icon}
              size=${t-5}
            ></of-icon>`:S`<span class=${Dr}>${i(r.text)}</span>`}
  </span>`}function Ar(e){let t=e>=En?`full`:e>=Tn?`high`:`ok`;return S`<div
    class=${br}
    aria-hidden="true"
    data-gauge
    data-gauge-level=${t}
  >
    <div
      class="h-full ${xr[t]}"
      style="width: ${e*100}%"
    ></div>
  </div>`}var G=class extends p{constructor(...e){super(...e),this.game=null,this.speed=1,this.visible=!1,this.short=!1,this.userSettings=new _,this.rows=[],this.pointerMovedAt=null,this.sortKey=null,this.sortOrder=`desc`,this.scrollOffsetPx=0,this.tip=null,this.rowHeightPx=fn,this.viewportHeightPx=pn,this.sizes=null,this.sizedScroller=null,this.sizedRow=null,this.clock=new ln(Sn),this.moves=new un,this.trends=new dn,this.nameWidths=new Map,this.namesAscending=[],this.glides=new Set,this.latestGlide=new WeakMap,this.leaving=[],this.folding=new WeakSet}createRenderRoot(){return this}willUpdate(e){e.has(`visible`)&&!this.visible&&(this.tip=null,this.leaving=[]);let t=this.tip;t&&!this.visibleColumns().some(e=>e.id===t.column.id)&&(this.tip=null),e.has(`visible`)&&!this.visible&&this.clock.forget(),e.has(`visible`)&&!this.visible&&(this.pointerMovedAt=null),e.has(`visible`)&&this.visible&&(this.scrollOffsetPx=0,this.updateStats())}disconnectedCallback(){super.disconnectedCallback(),this.sizes?.disconnect(),this.sizes=null,this.sizedScroller=null,this.sizedRow=null}updated(){let e=this.querySelector(`.stats-table-scroll`);e instanceof HTMLElement&&(this.watchSizes(e),this.foldLeavingRows(e),this.glideMovedRows(e))}watchSizes(e){let t=e.querySelector(`.stats-table-row:not([data-leaving])`);if(typeof ResizeObserver>`u`){this.takeSizes(e,t);return}this.sizes??=new ResizeObserver(()=>{this.sizedScroller?.isConnected===!0&&this.takeSizes(this.sizedScroller,this.sizedRow?.isConnected===!0?this.sizedRow:null)}),e!==this.sizedScroller&&(this.sizedScroller!==null&&this.sizes.unobserve(this.sizedScroller),this.sizedScroller=e,this.sizes.observe(e)),t!==null&&this.sizedRow?.isConnected!==!0&&(this.sizedRow!==null&&this.sizes.unobserve(this.sizedRow),this.sizedRow=t,this.sizes.observe(t))}takeSizes(e,t){let n=t?.offsetHeight??0,r=e.clientHeight,i=!1;n>0&&n!==this.rowHeightPx&&(this.rowHeightPx=n,i=!0),r>0&&r!==this.viewportHeightPx&&(this.viewportHeightPx=r,i=!0),i&&this.requestUpdate()}glideMovedRows(e){let t=this.moves.take();if(t.size===0||!(`animate`in e)||d())return;let n=[...e.querySelectorAll(`.stats-table-row`)].flatMap(e=>{let n=t.get(e.dataset.key??``);return n===void 0?[]:[{row:e,...n}]}),r=this.scrollOffsetPx-this.rowHeightPx,i=this.scrollOffsetPx+this.viewportHeightPx;if(n.filter(({to:e})=>{let t=e*this.rowHeightPx;return t>=r&&t<i}).length>vn)return;let a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)).edge!==null;for(let{row:e,from:t,to:r}of n){if((e.hasAttribute(`data-me`)||e.hasAttribute(`data-near`))&&(a||this.outOfView(t)||this.outOfView(r)))continue;let n=Math.max(-3,Math.min(yn,t-r)),i=e.animate([{transform:`translateY(${n*this.rowHeightPx}px)`},{transform:`none`}],bn);e.toggleAttribute(`data-climbing`,r<t),this.glides.add(i),this.latestGlide.set(e,i);let o=()=>{this.glides.delete(i),this.latestGlide.get(e)===i&&e.removeAttribute(`data-climbing`)};i.finished.then(o,o)}}stopGlides(){for(let e of this.glides)e.cancel();this.glides.clear()}outOfView(e){let t=e*this.rowHeightPx;return t<this.scrollOffsetPx||t+this.rowHeightPx>this.scrollOffsetPx+this.viewportHeightPx}onScroll(e){this.scrollOffsetPx=e.target.scrollTop}refresh(){this.visible&&this.updateStats()}seeked(){this.clock.forget()}visibleColumns(){let e=this.userSettings.statsColumns(this.tableKind);return $t(this.tableKind).filter(t=>!t.isHideable||e.includes(t.id))}setSort(e){this.sortKey===e?this.sortOrder=this.sortOrder===`asc`?`desc`:`asc`:(this.sortKey=e,this.sortOrder=`desc`),this.updateStats(!1)}tooltipId(){return`${this.tableKind}-column-tooltip`}hideTip(e){this.tip?.column.id===e.id&&(this.tip=null)}hideMouseTip(e){if(this.tip?.column.id!==e.id)return;this.tip=null;let t=document.activeElement;if(!(t instanceof HTMLElement)||!this.contains(t)||!t.matches(`:focus-visible`))return;let n=t.closest(`[role="columnheader"]`)?.dataset.column,r=this.visibleColumns().find(e=>e.id===n);r&&(this.tip={column:r,anchor:t,hint:!1})}onContextMenu(e){e.preventDefault();let t=e.target;!(t instanceof Element)||!t.closest(`.stats-table-header`)||this.dispatchEvent(new CustomEvent(`columns-menu`,{detail:{x:e.clientX,y:e.clientY,header:t.closest(`[role="columnheader"]`)},bubbles:!0}))}onListPointerMove(e){e.pointerType===`mouse`&&(this.pointerMovedAt=performance.now())}onListPointerLeave(){this.pointerMovedAt!==null&&(this.pointerMovedAt=null,this.updateStats())}holdingOrder(){return this.pointerMovedAt!==null&&performance.now()-this.pointerMovedAt<xn}inDrawnOrder(e){let t=this.rows.length,n=new Map(this.rows.map(({row:e},t)=>[e.key,t]));return e.sort((e,r)=>(n.get(e.row.key)??t)-(n.get(r.row.key)??t))}updateStats(e=this.holdingOrder()){if(this.game===null)return;let t=this.visibleColumns(),n=t.filter(e=>e.isOrderable);n.length>0&&!n.some(e=>e.id===this.sortKey)&&(this.sortKey=(n.find(e=>e.id===`tiles`)??n.find(e=>e.id!==`playerType`)??n[0]).id,this.sortOrder=`desc`);let r=this.sortKey,i=this.buildRows(this.game,t),a=this.sortOrder===`asc`?1:-1,o=this.rows,s=(n.length===0||r===null?i:i.sort((e,t)=>a*((e.values.get(r)??0)-(t.values.get(r)??0)))).map((e,t)=>({row:e,position:t+1}));this.rows=e?this.inDrawnOrder(s):s,this.measureNames(i);let c=this.clock.next(`${r} ${this.sortOrder}`,this.game.ticks(),this.speed);c||(this.stopGlides(),this.moves.forget(),this.trends.forget()),this.moves.note(this.rows.map(({row:e})=>e.key)),this.noteTrends(this.game),this.leaving=this.findLeavingRows(o,c),this.leaving.length>0&&this.moves.drop(),this.requestUpdate()}measureNames(e){let t=e=>e.alive===void 0?e.name:`${e.name} ${e.alive.total}/${e.alive.total}`,n=e.filter(e=>this.nameWidths.get(e.key)?.label!==t(e));if(n.length===0)return;let r=getComputedStyle(this).fontFamily||`sans-serif`,i=e=>`${jn} ${e}px ${r}`;for(let e of n){let n=e.alive===void 0?Nn:Fn+an(`${e.alive.total}/${e.alive.total}`,i(Pn),Pn);this.nameWidths.set(e.key,{label:t(e),width:an(e.name,i(An),An)+n})}this.namesAscending=[...this.nameWidths.values()].map(({width:e})=>e).sort((e,t)=>e-t)}nameColumnWidth(e){let t=e.filter(e=>e.isHideable).length>=On,n=nn(this.namesAscending,kn[t?`many`:`few`]);return n===null?null:Math.ceil(n)+Mn}get rowsShown(){return Math.round(this.viewportHeightPx/this.rowHeightPx)}heldBlock(e){if(e<0)return{from:0,to:0,edge:null,apart:!1};let t=this.rowsShown,n=e>=t,r=n&&this.userSettings.leaderboardNeighbours(),i=r&&t>=hn?e-1:e,a=r&&t>=gn?Math.min(e+2,this.rows.length):e+1,o=i*this.rowHeightPx,s=a*this.rowHeightPx,c=null;return o<this.scrollOffsetPx?c=`top`:s>this.scrollOffsetPx+this.viewportHeightPx&&(c=`bottom`),{from:i,to:a,edge:c,apart:n}}noteTrends(e){this.trends.note(new Map(this.rows.map(({row:e,position:t})=>[e.key,t])),e)}shownTrends(e){return this.trends.shown(e.flatMap(e=>`placed`in e?[e.placed.row.key]:[]))}findLeavingRows(e,t){if(!t||d()||typeof Element.prototype.animate!=`function`)return[];let n=new Set(this.rows.map(({row:e})=>e.key)),r=Math.floor(this.scrollOffsetPx/this.rowHeightPx),i=(this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx,a=[],o=0;return e.forEach(({row:e,position:t},s)=>{n.has(e.key)||(s>=r&&s<i&&a.push({placed:{row:{...e,marks:void 0,troopFill:void 0,onClick:void 0},position:t,leaving:!0},at:s-o}),o++)}),o===0?this.leaving.filter(({placed:e})=>!n.has(e.row.key)):a}placeLeavingRows(e){let t=e=>`placed`in e&&!e.placed.leaving?e.index:-1;for(let{placed:n,at:r}of this.leaving){let i=e.findIndex(e=>t(e)===r),a=e.findIndex(e=>t(e)===r-1);if(i>=0)e.splice(i,0,{placed:n,index:r});else if(a>=0){let t=a+1;for(;t<e.length;t++){let n=e[t];if(!(`placed`in n)||!n.placed.leaving)break}e.splice(t,0,{placed:n,index:r})}}}foldLeavingRows(e){let t=new Set;for(let n of e.querySelectorAll(`[data-leaving]`)){let e=n.dataset.leaving;if(t.add(e),this.folding.has(n))continue;this.folding.add(n);let r=()=>{this.leaving=this.leaving.filter(({placed:t})=>t.row.key!==e),this.requestUpdate()};n.animate({height:`0px`,paddingBottom:`0px`,borderBottomWidth:`0px`,opacity:0},{duration:140,easing:`ease-in`,fill:`forwards`}).finished.then(r,r)}t.size<this.leaving.length&&(this.leaving=this.leaving.filter(({placed:e})=>t.has(e.row.key)))}renderHeaderCell(e,t){let n=i(e.labelKey),r=kr(e,Hn),a=this.sortKey===e.id,o=e.headerAlign??e.align,c=`${zn} ${or[o]} ${Vn[a?`sorted`:`other`]}`,l=Gn[o];return S`
      <div
        class="stats-table-header-cell ${Rn} ${t>0?yr:``}"
        role="columnheader"
        aria-label=${e.isOrderable?s:n}
        data-column=${e.id}
        data-align=${o}
        ?data-rule=${t>0}
        aria-sort=${e.isOrderable?a?this.sortOrder===`asc`?`ascending`:`descending`:`none`:s}
        @pointerenter=${t=>{if(t.pointerType===`mouse`){let n=t.currentTarget;this.tip={column:e,anchor:n,hint:!0}}}}
        @pointerleave=${()=>this.hideMouseTip(e)}
        @contextmenu=${()=>this.hideMouseTip(e)}
      >
        ${e.isOrderable?S`<button
                type="button"
                class="${c} ${l.button} ${Bn}"
                aria-label=${n}
                aria-describedby=${this.tip?.column.id===e.id&&Vt[e.id]!==void 0?this.tooltipId():s}
                @mousedown=${e=>{e.preventDefault()}}
                @click=${()=>this.setSort(e.id)}
                @focus=${t=>{let n=t.currentTarget;n.matches(`:focus-visible`)&&(this.tip={column:e,anchor:n,hint:!1})}}
                @blur=${()=>this.hideTip(e)}
                @keydown=${M}
                @keyup=${M}
              >
                ${r}
                <of-icon
                  class="${Un} ${l.chevron} ${Kn[a?this.sortOrder:`none`]}"
                  name="chevron-right"
                  size=${Wn}
                ></of-icon>
              </button>`:S`<span class="${c} ${W}">${r}</span>`}
      </div>
    `}renderCell(e,t,n,r,i,a,o,c,l,u=[]){let d=e.id===`clan`&&n===``,f=d||e.value!==void 0&&e.id!==`playerType`&&r===0,p=i===`other`?fr[e.id]??pr:``;f&&(p=mr);let m=e.id===`player`||e.id===`team`,h=c!==void 0;return S`
      <div
        class="stats-table-cell ${ar} ${h?`relative`:``} ${or[e.align]} ${sr[e.id]??``} ${p} ${t>0?vr:``} ${t===0&&i===`me`?Qn:``}"
        role="cell"
        data-column=${e.id}
        data-align=${e.align}
        ?data-rule=${t>0}
        ?data-zero=${f}
      >
        ${m&&a!==void 0?S`<span
                class=${lr}
                style="background: ${a}"
                aria-hidden="true"
                data-chip
              ></span>`:s}
        ${h?Ar(c):s}
        ${e.id===`rank`?this.renderTrend(l):s}
        <span
          class="min-w-0 truncate"
          dir=${m?`auto`:s}
          title=${m?n:s}
          >${d?`–`:n}</span
        >${u.map(e=>this.renderMark(e))}
        ${m&&o!==void 0?this.renderAlive(o):s}
      </div>
    `}renderAlive({count:e,total:t}){let n=i(`leaderboard.players_alive`);return S`<span
      class="${ur} ${e===0?mr:dr}"
      title="${n} ${e}/${t}"
      data-alive
      ?data-zero=${e===0}
      ><span class="sr-only">${n} </span>${e}/${t}</span
    >`}renderMark(e){let{icon:t,tone:n,label:r}=hr[e],a=i(r);return S`<span
      class="${gr} ${n}"
      role="img"
      aria-label=${a}
      title=${a}
      data-mark=${e}
      ><of-icon name=${t} size=${_r}></of-icon
    ></span>`}renderTrend(e){if(e===void 0)return s;let t=i(Cn[e]);return S`<span
      class="${wr} ${Tr[e]}"
      role="img"
      aria-label=${t}
      title=${t}
      data-trend=${e}
    ></span>`}renderRow(e,t,{row:n,position:r,leaving:i=!1},a,o,c){let l=n.pinned?`me`:n.emphasized?`mate`:`other`,u=t.some(e=>e.id===`troops`)?`troops`:`maxtroops`,d=!i&&a>=o.from&&a<o.to,f=d&&!n.pinned,p=f&&o.edge!==null,m=o.edge===`bottom`?o.from:o.to-1,h=d&&o.apart&&a===m?o.edge:null;return S`
      <div
        class="stats-table-row grid col-span-full ${qn} ${d?Xn:Yn} ${Jn[l]} ${d?`${$n} ${er[a-o.from]} ${tr[o.to-1-a]}`:``} ${p?nr:``} ${h===null?``:ir[h]} ${n.onClick?`cursor-pointer ${p?rr:Zn[l]}`:``} ${i?`overflow-hidden`:``}"
        style="grid-template-columns: subgrid; grid-column: 1 / -1;"
        role="row"
        aria-rowindex=${i?s:r+1}
        aria-hidden=${i?`true`:s}
        data-leaving=${i?n.key:s}
        translate="no"
        data-key=${n.key}
        ?data-me=${l===`me`}
        ?data-mate=${l===`mate`}
        ?data-near=${f}
        ?data-gap=${h!==null}
        @click=${n.onClick??s}
      >
        ${k(t,e=>e.id,(t,a)=>{let o=n.values.get(t.id)??0;return this.renderCell(t,a,i&&t.id===`rank`?``:t.cell({...n,position:r,value:o},e),o,l,n.color,n.alive,t.id===u?n.troopFill:void 0,c,t.id===`player`?n.marks:void 0)})}
        <div aria-hidden="true"></div>
      </div>
    `}render(){let e=this.game;if(!this.visible||e===null)return S``;let t=this.visibleColumns(),n=Math.max(0,Math.floor(this.scrollOffsetPx/this.rowHeightPx)-mn),r=Math.min(this.rows.length,Math.ceil((this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx)+mn),a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)),o=this.userSettings.leaderboardRows(),c=[],l=0,u=e=>{e>l&&c.push({spacer:(e-l)*this.rowHeightPx,from:l})},d=e=>{u(e),c.push({placed:this.rows[e],index:e}),l=e+1};for(let e=a.from;e<a.to;e++)e<n&&d(e);for(let e=n;e<r;e++)d(e);for(let e=a.from;e<a.to;e++)e>=r&&d(e);u(this.rows.length);let f=this.shownTrends(c);this.placeLeavingRows(c);let p=[...t.map(e=>e.width),`minmax(0px, max-content)`].join(` `),m=this.nameColumnWidth(t);return S`
      <div
        class="stats-table ${Dn}"
        style=${m===null?s:`--stats-name-fit: ${m}px`}
        data-name-fit=${m??s}
      >
        <!-- The room a host leaves at the table's end for a button over the
             header row (--stats-end-track) is kept outside the sideways
             scroll: it stays at the visible end, over no column. -->
        <div
          class="overflow-x-auto me-(--stats-end-track) ${In}"
          @contextmenu=${this.onContextMenu}
        >
          <div
            class="stats-table-content grid w-max min-w-full"
            style="grid-template-columns: ${p};"
            role="table"
            aria-label=${i(wn[this.tableKind])}
            aria-rowcount=${this.rows.length+1}
          >
            <div
              class="stats-table-header grid col-span-full ${Ln}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              role="row"
              aria-rowindex="1"
            >
              ${k(t,e=>e.id,(e,t)=>this.renderHeaderCell(e,t))}
            </div>

            <div
              class=${Sr}
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              aria-hidden="true"
              data-sizer
            >
              ${t.map((e,t)=>S`<div
                    class="${Cr} ${t>0?vr:``}"
                  >
                    ${e.widest().map(e=>S`<span>${e}</span>`)}
                  </div>`)}
            </div>

            <div
              class="stats-table-scroll stats-rows grid col-span-full overflow-y-scroll overflow-x-hidden [overflow-anchor:none] ${In} ${this.short?`[--stats-max-rows:5]`:``} ${o===null?``:_n}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;${o===null?``:` --stats-rows: ${o};`}"
              data-rows=${o??s}
              role="rowgroup"
              @scroll=${this.onScroll}
              @pointerenter=${this.onListPointerMove}
              @pointermove=${this.onListPointerMove}
              @pointerleave=${this.onListPointerLeave}
            >
              ${k(c,e=>`spacer`in e?`spacer-${e.from}`:`${e.placed.leaving?`leaving`:`row`}-${e.placed.row.key}`,n=>`spacer`in n?S`<div
                        class="stats-table-spacer col-span-full"
                        style="height: ${n.spacer}px"
                        aria-hidden="true"
                      ></div>`:this.renderRow(e,t,n.placed,n.index,a,n.placed.leaving?void 0:f.get(n.placed.row.key)))}
            </div>
          </div>
        </div>
        <column-tooltip
          .column=${this.tip?.column??null}
          .anchor=${this.tip?.anchor??null}
          .hint=${this.tip?.hint??!1}
          .tooltipId=${this.tooltipId()}
        ></column-tooltip>
      </div>
    `}};x([c({type:Boolean})],G.prototype,`visible`,void 0),x([c({type:Boolean})],G.prototype,`short`,void 0),x([y()],G.prototype,`sortKey`,void 0),x([y()],G.prototype,`sortOrder`,void 0),x([y()],G.prototype,`scrollOffsetPx`,void 0),x([y()],G.prototype,`tip`,void 0);var jr=`group ms-auto grid h-6 shrink-0 self-start place-items-center rounded-md px-2 text-[11px] leading-4 tabular-nums text-white/70 cursor-copy select-all transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Mr=`col-start-1 row-start-1 transition-opacity duration-150 motion-reduce:transition-none group-data-copied:opacity-0`,Nr=`col-start-1 row-start-1 inline-flex items-center gap-1 font-semibold text-aquarius opacity-0 group-data-copied:animate-hud-copied motion-reduce:group-data-copied:animate-hud-copied-swap`;function Pr(e,t=``){return S`
    <button
      type="button"
      class="${jr} ${t}"
      data-game-id
      translate="no"
      title=${i(`common.click_to_copy`)}
      aria-label=${`${i(`help_modal.game_id_tooltip`)} ${e}`}
      @mousedown=${e=>{navigator.clipboard&&e.preventDefault()}}
      @click=${t=>{let n=t.currentTarget;navigator.clipboard?.writeText(e).then(()=>{n.toggleAttribute(`data-copied`,!0),n.nextElementSibling.textContent=i(`common.copied`)},()=>getSelection()?.selectAllChildren(n.firstElementChild))}}
      @animationend=${e=>{let t=e.currentTarget;t.removeAttribute(`data-copied`),t.nextElementSibling.textContent=``}}
      @keydown=${M}
      @keyup=${M}
    >
      <span class=${Mr}>${e}</span>
      <span class=${Nr}>
        <of-icon name="check" size="12"></of-icon>
        ${i(`common.copied`)}
      </span>
    </button>
    <span class="sr-only" role="status" data-game-id-status></span>
  `}var Fr=`fixed left-(--menu-x) top-(--menu-y) z-9500 hud-modal rounded-xl p-1 flex flex-col w-max max-w-[calc(100vw/var(--hud-zoom,1)-1rem)] max-h-[calc(100dvh/var(--hud-zoom,1)-1rem)] text-white whitespace-nowrap animate-hud-rise motion-reduce:animate-none hud-sheet:inset-x-0 hud-sheet:top-auto hud-sheet:bottom-0 hud-sheet:w-auto hud-sheet:max-w-none hud-sheet:max-h-[calc(85dvh/var(--hud-zoom,1))] hud-sheet:rounded-b-none hud-sheet:pb-[calc(0.25rem+env(safe-area-inset-bottom))] hud-sheet:pl-[calc(0.25rem+env(safe-area-inset-left))] hud-sheet:pr-[calc(0.25rem+env(safe-area-inset-right))]`,Ir=`fixed inset-0 z-9500 hidden bg-black/50 hud-sheet:block`,Lr=`flex shrink-0 items-center gap-2 ps-2`,Rr=`min-h-0 overflow-y-auto overscroll-contain`,zr=`not-first:mt-1 not-first:border-t not-first:border-white/12`,Br=`px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-aquarius`,Vr=`grid grid-cols-[repeat(2,minmax(0,auto))] gap-x-1 hud-sheet:flex hud-sheet:flex-wrap hud-sheet:landscape:block hud-sheet:landscape:columns-3`,Hr=`flex min-w-0 flex-col hud-sheet:grow hud-sheet:basis-0 hud-sheet:min-w-min hud-sheet:landscape:break-inside-avoid`,Ur=`col-span-2 grid grid-cols-subgrid hud-sheet:flex hud-sheet:w-full hud-sheet:flex-wrap hud-sheet:gap-x-1 hud-sheet:[&>label]:grow hud-sheet:[&>label]:basis-0 hud-sheet:[&>label]:min-w-min hud-sheet:landscape:break-inside-avoid`,Wr=`col-span-full px-2 pt-1.5 pb-0.5 text-[11px] leading-4 font-semibold uppercase tracking-[0.08em] text-white/45 hud-sheet:w-full`,Gr=`relative flex h-7 cursor-pointer items-center gap-2 rounded-lg px-2 text-[13px] text-white/70 transition-colors hover:bg-white/10 active:bg-white/15 has-checked:text-white has-disabled:cursor-default has-disabled:opacity-60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-aquarius hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,K=`flex w-8 shrink-0 items-center justify-end`,q=16,J=`min-w-0 flex-1 truncate hud-sheet:whitespace-normal`,Kr=`ms-2 shrink-0 text-aquarius invisible peer-checked:visible`,qr=`col-span-2 flex min-w-0 flex-col hud-sheet:w-full hud-sheet:landscape:break-inside-avoid`,Jr=`flex h-7 items-center gap-2 rounded-lg px-2 text-[13px] text-white hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,Yr=`ms-auto flex shrink-0 items-center`,Xr=`grid size-6 hud-sheet:size-9 place-items-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15 disabled:pointer-events-none disabled:opacity-35`,Zr=`min-w-10 rounded-sm px-1 text-center font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-aquarius`,Qr=`ms-2 shrink-0`,Y=[null,...Array.from({length:8},(e,t)=>3+t)],$r=`mt-1 hidden max-sm:side-bar:flex shrink-0 items-center gap-2 border-t border-white/12 pt-1 ps-2`,ei=`text-[11px] text-white/55`,X=8,ti=[[{title:`leaderboard.group_identity`,columns:[`clan`,`playerType`]}],[{title:`leaderboard.group_economy`,columns:[`tiles`,`gold`,`goldIncomePerMin`,`shipTradeGoldPerMin`,`piracyGoldPerMin`,`trainTradeGoldPerMin`]},{title:`leaderboard.group_units`,columns:[`cities`,`ports`,`factories`,`silos`,`sams`,`warships`]}],[{title:`leaderboard.group_military`,columns:[`troops`,`maxtroops`]}],[{title:`leaderboard.group_diplomacy`,columns:[`allies`,`betrayals`]}]],ni=new Set(ti.flat().flatMap(e=>e.columns)),Z=class extends p{constructor(...e){super(...e),this.tables=[],this.gameId=``,this.open=!1,this.anchor=null,this.menuButton=null,this.returnFocus=null,this.returnRow=null,this.closedByHeaderPress=!1,this.portal=null,this.menuResize=typeof ResizeObserver>`u`?null:new ResizeObserver(([e])=>{this.anchor!==null&&this.place(e.target,this.anchor)}),this.userSettings=new _,this.onDocumentPointerDown=e=>{this.closedByHeaderPress=!1;let t=e.target;if(!this.open||this.portal?.contains(t))return;let n=t instanceof Element?t:null;if(n?.closest(`[data-column-menu-button]`))return;let r=n!==null&&n.closest(`.stats-table-header`)!==null;if(e.button===2&&r){e.preventDefault();return}this.closedByHeaderPress=r,this.close()},this.onDocumentPointerUp=()=>{this.closedByHeaderPress=!1},this.onFocusOut=e=>{let t=e.relatedTarget;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.close()},this.onKeyDown=e=>{e.key===`Escape`&&(e.stopPropagation(),this.closeAndReturnFocus())},this.onViewportChange=e=>{let t=e.target;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.renderPortal()},this.onRowsKeyDown=e=>{let t=this.rowStep(),n={ArrowUp:t+1,ArrowRight:t+1,ArrowDown:t-1,ArrowLeft:t-1,Home:0,End:Y.length-1}[e.key];n!==void 0&&(e.preventDefault(),e.stopPropagation(),this.setRowStep(n))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.addEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.addEventListener(`resize`,this.onViewportChange),window.addEventListener(`scroll`,this.onViewportChange,!0)}disconnectedCallback(){document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.removeEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.removeEventListener(`resize`,this.onViewportChange),window.removeEventListener(`scroll`,this.onViewportChange,!0),this.close(),this.removePortal(),super.disconnectedCallback()}updated(e){this.renderPortal(),e.has(`open`)&&this.open&&this.portal?.querySelector(this.returnFocus===null?`[data-column-menu]`:this.returnRow===null?`[data-rows-value], input:enabled`:`[data-column-section] input:enabled`)?.focus()}openFrom(e){if(this.open){this.closeAndReturnFocus();return}this.show(e,e)}toggleAt(e,t,n=null){if(this.closedByHeaderPress){this.closedByHeaderPress=!1;return}if(this.open){this.close();return}this.show({x:e,y:t},n)}show(e,t){let n=document.activeElement;this.returnFocus=n instanceof HTMLElement&&n.matches(`:focus-visible`)&&t!==null&&t.contains(n)?n:null,this.returnRow=this.returnFocus?.closest(`.stats-table-header`)??null,this.anchor=e,this.menuButton=this.getRootNode().querySelector(`[data-column-menu-button]`),this.menuButton?.setAttribute(`aria-expanded`,`true`),this.open=!0}close(){this.menuButton?.setAttribute(`aria-expanded`,`false`),this.menuButton=null,this.anchor=null,this.returnFocus=null,this.returnRow=null,this.open=!1}closeAndReturnFocus(){let e=this.focusToReturn();this.close(),e?.focus()}focusToReturn(){let e=this.returnFocus;return e===null||e.isConnected?e:(this.returnRow?.isConnected?this.returnRow:null)?.querySelector(`button`)??this.menuButton}toggle(e,t){let n=this.userSettings.statsColumns(e),r=n.includes(t);if(r&&n.length===1)return;let i=$t(e).map(e=>e.id).filter(e=>e===t?!r:n.includes(e));this.userSettings.setStatsColumns(e,i),this.changed()}changed(){this.requestUpdate(),this.dispatchEvent(new Event(`columns-changed`,{bubbles:!0,composed:!0}))}rowStep(){return Y.indexOf(this.userSettings.leaderboardRows())}setRowStep(e){let t=Math.max(0,Math.min(Y.length-1,e));t!==this.rowStep()&&(this.userSettings.setLeaderboardRows(Y[t]),this.changed())}keepSpaceForGame(e){e.target.matches(`:focus-visible`)||this.portal?.querySelector(`[data-column-menu]`)?.focus()}renderRowSettings(){let e=i(`leaderboard.group_rows`),t=i(`leaderboard.rows`),n=i(`leaderboard.fewer_rows`),r=i(`leaderboard.more_rows`),a=i(`leaderboard.show_neighbours`),o=this.rowStep(),c=Y[o],l=c===null?i(`leaderboard.rows_auto`):`${c}`,u=this.userSettings.leaderboardNeighbours();return S`
      <div class=${zr} role="group" aria-label=${e} data-row-settings>
        <div class=${Vr}>
          <div class=${qr}>
            <div class=${Wr} aria-hidden="true">${e}</div>
            <div class=${Jr} data-rows-setting>
              <span class=${K} aria-hidden="true">
                <of-icon name="leaderboard" size=${q}></of-icon>
              </span>
              <span class=${J} id="leaderboard-rows-label">${t}</span>
              <span class=${Yr}>
                <button
                  type="button"
                  class=${Xr}
                  tabindex="-1"
                  aria-label=${n}
                  title=${n}
                  ?disabled=${o===0}
                  data-rows-step="-1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(o-1)}
                >
                  <of-icon name="minus" size="14"></of-icon>
                </button>
                <span
                  class=${Zr}
                  role="spinbutton"
                  tabindex="0"
                  aria-labelledby="leaderboard-rows-label"
                  aria-valuemin=${3}
                  aria-valuemax=${10}
                  aria-valuenow=${c??s}
                  aria-valuetext=${l}
                  data-rows-value=${c??`auto`}
                  @keydown=${this.onRowsKeyDown}
                  >${l}</span
                >
                <button
                  type="button"
                  class=${Xr}
                  tabindex="-1"
                  aria-label=${r}
                  title=${r}
                  ?disabled=${o===Y.length-1}
                  data-rows-step="1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(o+1)}
                >
                  <of-icon name="plus" size="14"></of-icon>
                </button>
              </span>
            </div>
            <label class=${Gr} data-neighbours-setting>
              <input
                type="checkbox"
                role="switch"
                class="peer sr-only"
                .checked=${u}
                @change=${e=>{this.userSettings.setLeaderboardNeighbours(!u),this.changed(),this.keepSpaceForGame(e)}}
              />
              <span class=${K} aria-hidden="true">
                <of-icon name="focus" size=${q}></of-icon>
              </span>
              <span class=${J} title=${a}>${a}</span>
              <span class=${Qr} aria-hidden="true"
                >${Ne(u)}</span
              >
            </label>
          </div>
        </div>
      </div>
    `}renderSection(e){let t=this.userSettings.statsColumns(e),n=$t(e).filter(e=>e.isHideable),r=i(wn[e]),a=ti.map((e,t)=>e.map((e,r)=>({title:e.title,columns:n.filter(n=>e.columns.includes(n.id)||t===0&&r===0&&!ni.has(n.id))})).filter(e=>e.columns.length>0)).filter(e=>e.length>0);return S`
      <div
        class=${zr}
        role="group"
        aria-label=${r}
        data-column-section=${e}
      >
        ${this.tables.length>1?S`<div class=${Br} aria-hidden="true">${r}</div>`:s}
        <div class=${Vr}>
          ${a.map(n=>n.map(r=>this.renderGroup(e,r,t,n.length===1)))}
        </div>
      </div>
    `}renderGroup(e,t,n,r){let a=i(t.title);return S`
      <div class=${r?Ur:Hr} role="group" aria-label=${a}>
        <div class=${Wr} aria-hidden="true">${a}</div>
        ${t.columns.map(t=>this.renderItem(e,t,n))}
      </div>
    `}renderItem(e,t,n){let r=n.includes(t.id),a=i(t.labelKey);return S`
      <label class=${Gr} data-column=${t.id}>
        <input
          type="checkbox"
          class="peer sr-only"
          .checked=${r}
          ?disabled=${r&&n.length===1}
          @change=${n=>{this.toggle(e,t.id),this.keepSpaceForGame(n)}}
        />
        <span class=${K} aria-hidden="true">
          ${t.menuIcon===void 0?kr(t,q):S`<of-icon
                  name=${t.menuIcon}
                  size=${q}
                ></of-icon>`}
        </span>
        <span class=${J} title=${a}>${a}</span>
        <of-icon class=${Kr} name="check" size="14"></of-icon>
      </label>
    `}renderPortal(){let e=this.anchor;if(!this.open||e===null||!this.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),this.portal.className=`column-picker-portal`,document.body.appendChild(this.portal));let t=i(`leaderboard.settings`),n=i(`common.close`);a(S`
        <!--
          Closed once the press ends, not as it starts: gone any sooner, the
          release and a right-click's context menu would land on the map.
          Until then the press keeps focus in the menu.
        -->
        <div
          class=${Ir}
          data-column-scrim
          @pointerdown=${e=>e.preventDefault()}
          @click=${()=>this.close()}
          @contextmenu=${e=>{e.preventDefault(),this.close()}}
        ></div>
        <div
          class="column-picker-popover ${Fr}"
          role="dialog"
          aria-label=${t}
          tabindex="-1"
          data-column-menu
          @keydown=${this.onKeyDown}
          @focusout=${this.onFocusOut}
        >
          <div class=${Lr}>
            <span class="${D} hud-caps">${t}</span>
            <button
              type="button"
              class="${Te} ms-auto"
              aria-label=${n}
              title=${n}
              @mousedown=${e=>e.preventDefault()}
              @keydown=${M}
              @keyup=${M}
              @click=${()=>this.closeAndReturnFocus()}
            >
              <of-icon name="close" size="14"></of-icon>
            </button>
          </div>
          <div class=${Rr}>
            ${this.renderRowSettings()}
            <!--
              Keyed: the player table opens above the team table when the
              spawn phase ends, and a focused box must stay its table's.
            -->
            ${k(this.tables,e=>e,e=>this.renderSection(e))}
          </div>
          ${this.gameId?S`
                  <div class=${$r} data-menu-game-id>
                    <span class=${ei} aria-hidden="true">
                      ${i(`help_modal.game_id_tooltip`)}
                    </span>
                    ${Pr(this.gameId)}
                  </div>
                `:s}
        </div>
      `,this.portal);let r=this.portal.lastElementChild;m(this.portal,this.parentElement),this.place(r,e),this.menuResize?.observe(r)}place(e,t){let{width:n,height:r}=e.getBoundingClientRect(),i,a,o;if(t instanceof HTMLElement){let e=t.getBoundingClientRect();i=e.left,a=e.bottom+4,o=e.top-4-r}else i=t.x,a=t.y,o=t.y-r;let s=window.innerWidth-X-n,c=window.innerHeight-X-r,l=a>c&&o>=X?o:a,u=e.currentCSSZoom??1,d=Math.max(X,Math.min(i,s))/u,f=Math.max(X,Math.min(l,c))/u;e.style.setProperty(`--menu-x`,`${d}px`),e.style.setProperty(`--menu-y`,`${f}px`)}removePortal(){this.menuResize?.disconnect(),this.portal?.remove(),this.portal=null}render(){return null}};x([c({attribute:!1})],Z.prototype,`tables`,void 0),x([c({attribute:!1})],Z.prototype,`gameId`,void 0),x([y()],Z.prototype,`open`,void 0),Z=x([u(`column-picker`)],Z);var ri=class extends G{constructor(...e){super(...e),this.eventBus=null,this.tableKind=`player`}refresh(){this.game!==null&&en(this.game),super.refresh()}buildRows(e,t){let n=e.myPlayer(),r=new Set((n?.incomingAttacks()??[]).filter(e=>!e.retreating).map(e=>e.attackerID)),i=t.some(e=>e.id===`troops`||e.id===`maxtroops`);return e.playerViews().filter(e=>e.isAlive()).map(a=>{let o=tn(a,e,t);return{key:a.id(),name:a.name(),clanTag:a.clanTag(),color:a.territoryColor().toRgbString(),values:o,emphasized:n!==null&&(a===n||a.isOnSameTeam(n)),pinned:a===n,marks:this.marks(a,n,r),troopFill:i?this.troopFill(a,e,o):void 0,onClick:()=>{this.eventBus!==null&&this.eventBus.emit(new ke(a))}}})}troopFill(e,t,n){let r=n.get(`troops`)??e.troops(),i=n.get(`maxtroops`)??t.config().maxTroops(e);return Math.min(1,r/Math.max(i,1))}marks(e,t,n){if(e===t)return[];let r=[];return n.has(e.smallID())&&r.push(`attack`),e.isTraitor()&&r.push(`traitor`),t?.isAlive()&&(e.isAlliedWith(t)?r.push(`ally`):e.hasEmbargoAgainst(t)&&r.push(`embargo`)),e.isDisconnected()&&r.push(`offline`),r.slice(0,2)}};ri=x([u(`player-stats`)],ri);var ii={cycle:`◐`,real:`●`,day:`☀`,night:`☾`},ai=class extends p{constructor(...e){super(...e),this.mode=Pe()}createRenderRoot(){return this}pick(e){this.mode=e,Le(e)}render(){return S`
      <div class="sn-daynight">
        <div class="sn-daynight-head">
          <span class="sn-daynight-title"
            >${i(`sovnation.day_night`)}</span
          >
          <span class="sn-daynight-desc"
            >${i(`sovnation.day_night_${this.mode}_desc`)}</span
          >
        </div>
        <div class="sn-daynight-keys" role="radiogroup">
          ${je.map(e=>S`
              <button
                type="button"
                role="radio"
                class="sn-daynight-key"
                aria-checked=${this.mode===e?`true`:`false`}
                @click=${()=>this.pick(e)}
              >
                <span class="sn-daynight-glyph" aria-hidden="true"
                  >${ii[e]}</span
                >
                ${i(`sovnation.day_night_${e}`)}
              </button>
            `)}
        </div>
      </div>
    `}};x([y()],ai.prototype,`mode`,void 0),ai=x([u(`sov-day-night`)],ai);function oi(e){let t=e.config().gameConfig();return t.gameType===de.Singleplayer&&t.tutorial!==!0&&t.gameMap!==`Custom`&&!e.config().isReplay()}async function si(e){let t=await e.worker.snapshot(le.gitCommit()),n=e.config().gameConfig().gameMap;return{snapshot:t,meta:{name:ci(ne(n)??n,new Date),map:n,tick:e.ticks()}}}function ci(e,t){let n=e=>String(e).padStart(2,`0`),r=`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`,i=`${n(t.getHours())}:${n(t.getMinutes())}`;return`${e.slice(0,47)} ${r} ${i}`}var li=`flex min-h-12 w-full items-center gap-3 rounded-lg px-2 py-1 text-start transition-colors disabled:opacity-60 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Q=`${li} text-white hover:bg-white/6 active:bg-white/10`,ui=`${li} text-red-400 hover:bg-red-500/15 active:bg-red-500/25`,di=class{constructor(e=!0,t=!1,n=!1){this.isVisible=e,this.shouldPause=t,this.isPaused=n}};function fi(){try{return le.env()===ee.Dev}catch{return!1}}var $=class extends p{constructor(...e){super(...e),this.isVisible=!1,this.alternateView=!1,this.shouldPause=!1,this.wasPausedWhenOpened=!1,this.gameConfig=null,this.mapNationCount=null,this.game=null,this.saveStatus=null,this.isDesktopQuery=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(min-width: 640px)`):null,this.handleMediaChange=()=>{this.isAnimating=!1;let e=this.renderRoot?.querySelector(`details[data-game-modifiers]`);if(e){e.classList.remove(`is-closing`),e.open=this.isDesktop;let t=e.querySelector(`.details-grid-wrapper`);t&&(t.style.transition=`none`,t.style.gridTemplateRows=``,t.offsetHeight,t.style.transition=``)}this.requestUpdate()},this.handleOutsideClick=e=>{this.isVisible&&this.modalOverlay&&e.target===this.modalOverlay&&this.closeModal()},this.handleKeyDown=e=>{this.isVisible&&e.key===`Escape`&&this.closeModal()},this.isAnimating=!1,this.onSummaryClick=e=>{let t=e.currentTarget?.closest(`details`);if(!t||this.isAnimating){e.preventDefault();return}!t.open||d()||(e.preventDefault(),this.isAnimating=!0,t.classList.add(`is-closing`))},this.onTransitionEnd=e=>{if(e.propertyName!==`grid-template-rows`)return;let t=e.currentTarget.closest(`details`);t?.classList.contains(`is-closing`)&&(t.classList.remove(`is-closing`),t.open=this.isDesktop),this.isAnimating=!1}}init(){this.eventBus.on(E,e=>{this.alternateView=e.alternateView,this.requestUpdate()}),this.eventBus.on(di,e=>{let t=document.getElementById(`game-settings`);e.isVisible&&t?.isGraphicsPanelOpen?.()||(this.isVisible=e.isVisible,this.shouldPause=e.shouldPause,this.wasPausedWhenOpened=e.isPaused,this.saveStatus!==`saving`&&(this.saveStatus=null),this.pauseGame(!0))})}get isDesktop(){return this.isDesktopQuery?.matches??!0}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`click`,this.handleOutsideClick,!0),window.addEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){window.removeEventListener(`click`,this.handleOutsideClick,!0),window.removeEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.removeEventListener(`change`,this.handleMediaChange),super.disconnectedCallback()}get open(){return this.isVisible}openModal(){this.isVisible=!0,this.requestUpdate()}closeModal({keepPause:e=!1}={}){this.isVisible&&Oe(this.querySelector(`.hud-modal`)),this.isVisible=!1,this.requestUpdate(),e||this.pauseGame(!1)}pauseGame(e){e?g.gameplayStop():this.wasPausedWhenOpened||g.gameplayStart(),this.shouldPause&&!this.wasPausedWhenOpened&&this.eventBus.emit(new we(e))}onTerrainButtonClick(){this.alternateView=!this.alternateView,this.eventBus.emit(new E(this.alternateView)),this.requestUpdate()}onOpenSettingsButtonClick(){let e=document.getElementById(`game-settings`);if(e===null||typeof e.open!=`function`){console.warn(`In-game settings modal (#game-settings) not found`);return}this.closeModal({keepPause:!0}),e.open({tab:`gameplay`,onReturn:()=>this.openModal()})}onRenderDebugGuiButtonClick(){this.eventBus.emit(new Fe),this.closeModal()}onOpenGraphicsButtonClick(){document.getElementById(`game-settings`)?.openGraphicsPanel(()=>this.openModal())&&this.closeModal({keepPause:!0})}canSave(){return this.game!==null&&oi(this.game)}savesToAccount(){return f(l()?.response??!1)}async onSaveButtonClick(){let e=this.game;if(!(e===null||this.saveStatus===`saving`)){this.saveStatus=`saving`;try{let{snapshot:t,meta:n}=await si(e),r=this.savesToAccount()?await se(t,n):await _e.save(t,n);this.saveStatus=typeof r==`string`?r:`saved`}catch(e){console.warn(`Failed to save the game`,e),this.saveStatus=`request_failed`}}}renderSaveRow(){if(!this.canSave())return null;let e=this.saveStatus,t=i(e===null?this.savesToAccount()?`saved_games.save_desc`:`saved_games.save_desc_local`:`saved_games.save_status.${e}`);return S`
      <button
        class=${Q}
        data-save-game
        ?disabled=${e===`saving`}
        @click="${this.onSaveButtonClick}"
      >
        <of-icon name="save" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${i(`saved_games.save_label`)}
          </div>
          <div
            class="text-xs text-white/55"
            data-save-status
            aria-live="polite"
          >
            ${t}
          </div>
        </div>
      </button>
    `}onExitButtonClick(){e()}renderHeaderBadges(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return null;let t=this.visibleAt;return S`
      <div
        class="flex flex-wrap items-center gap-2 px-2 pt-1"
        data-header-badges
      >
        <span class="border rounded-md ${ge}"
          >${ve(e)}</span
        >
        <span class="border rounded-md ${re}"
          >${ie(e.gameType,t)}</span
        >
      </div>
    `}getModifierData(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return{c:null,settings:[],cheats:[],hasModifiers:!1,isSplitView:!1};let t=ce(e,this.mapNationCount),n=(e.disabledUnits?.length??0)>0,r=he(e),i=r.length>0;return{c:e,settings:t,cheats:r,hasModifiers:t.length>0||n||i,isSplitView:n||i||t.length>=5}}renderMobileSummary(e){return S`
      <summary
        @click=${this.onSummaryClick}
        class="flex cursor-pointer list-none items-center justify-between px-2 py-1 select-none ${D} hover:text-white [&::-webkit-details-marker]:hidden sm:hidden"
      >
        <div class="flex items-center gap-2">
          <span>${i(`user_setting.modifiers`)}</span>
          <span
            class="rounded-full border border-white/10 bg-white/6 px-2 py-0.5 text-[10px] font-bold tracking-normal text-white/70"
          >
            ${e}
          </span>
        </div>
        <svg
          class="size-3.5 shrink-0 text-white/55 transition-transform duration-120 group-open:-rotate-90 group-[.is-closing]:rotate-0"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M9.78 12.78a.75.75 0 0 1-1.06 0L4.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 1.06L6.06 8l3.72 3.72a.75.75 0 0 1 0 1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </summary>
    `}renderAccordionStyles(){return S`
      <style>
        @media (max-width: 639px) {
          details[data-game-modifiers] > .details-grid-wrapper {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.16s ease-out;
          }

          details[data-game-modifiers][open] > .details-grid-wrapper {
            grid-template-rows: 1fr;
          }

          details[data-game-modifiers].is-closing > .details-grid-wrapper {
            grid-template-rows: 0fr;
          }

          details[data-game-modifiers]
            > .details-grid-wrapper
            > .details-grid-inner {
            overflow: hidden;
          }
        }

        @media (min-width: 640px) {
          details[data-game-modifiers] > .details-grid-wrapper {
            display: block;
          }
        }

        :where(:root.reduce-motion)
          details[data-game-modifiers]
          > .details-grid-wrapper {
          transition: none !important;
        }
      </style>
    `}renderModifierContent(e,t,n){let r=i(`public_lobby.custom_default_settings`);return S`
      <div class="flex flex-col gap-3 ${n?``:`pt-2 sm:pt-0`}">
        <div>
          <div
            class="${n?``:`hidden sm:block `}mb-1 px-2 ${D}"
          >
            ${i(`user_setting.modifiers`)}
          </div>
          ${t.length>0?S`<div
                  class="flex flex-wrap gap-1.5 px-2"
                  data-modifier-tags
                >
                  ${t.map(e=>S`<span class=${te}
                        >${pe(e)}</span
                      >`)}
                </div>`:S`<div
                  class="px-2 text-sm text-white/70"
                  data-standard-settings
                >
                  ${r}
                </div>`}
        </div>
        ${fe(e,`px-2`,`flat`)}
        ${ae(e,`px-2`,`flat`)}
      </div>
    `}renderModifiers(){let{c:e,settings:t,cheats:n,hasModifiers:r,isSplitView:i}=this.getModifierData();if(!r||e===null)return null;if(!i)return S`
        <div data-game-modifiers>
          ${this.renderModifierContent(e,t,!0)}
        </div>
      `;let a=t.length+(e.disabledUnits?.length??0)+n.length;return S`
      ${this.renderAccordionStyles()}
      <details class="group" data-game-modifiers ?open=${this.isDesktop}>
        ${this.renderMobileSummary(a)}
        <div
          class="details-grid-wrapper"
          @transitionend=${this.onTransitionEnd}
          @transitioncancel=${this.onTransitionEnd}
        >
          <div class="details-grid-inner">
            ${this.renderModifierContent(e,t,!1)}
          </div>
        </div>
      </details>
    `}renderGameInfo(e){let t=this.renderHeaderBadges(),n=this.renderModifiers();return t===null&&n===null?null:S`
      <div
        class="mt-2 flex flex-col gap-3 border-t border-white/10 pt-2 ${e?`sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:border-t-0 sm:border-e sm:pe-6 sm:pt-0`:``}"
      >
        ${t} ${n}
      </div>
    `}renderTopActions(){return S`
      ${this.renderSaveRow()}

      <sov-da-setting></sov-da-setting>

      <sov-day-night></sov-day-night>

      <button
        type="button"
        data-open-graphics
        class=${Q}
        @click=${this.onOpenGraphicsButtonClick}
      >
        <of-icon name="graphics" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${i(`user_setting.tab_graphics`)}
          </div>
        </div>
        <of-icon
          name="chevron-right"
          size="16"
          class="text-white/55 rtl:-scale-x-100"
        ></of-icon>
      </button>

      <button
        class=${Q}
        data-open-settings
        @click="${this.onOpenSettingsButtonClick}"
      >
        <of-icon name="settings" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${i(`user_setting.open_settings_label`)}
          </div>
          <div class="text-xs text-white/55">
            ${i(`user_setting.open_settings_desc`)}
          </div>
        </div>
        <of-icon
          name="chevron-right"
          size="16"
          class="text-white/55 rtl:-scale-x-100"
        ></of-icon>
      </button>

      <button
        class=${Q}
        role="switch"
        aria-checked=${this.alternateView}
        data-toggle-terrain
        @click="${this.onTerrainButtonClick}"
      >
        <of-icon name="terrain" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${i(`user_setting.toggle_terrain`)}
          </div>
          <div class="text-xs text-white/55">
            ${i(`user_setting.toggle_view_desc`)}
          </div>
        </div>
        ${Ne(this.alternateView)}
      </button>
    `}renderBottomActions(){return S`
      ${fi()?this.renderDevTools():s}

      <div class="mt-2 border-t border-white/10 pt-2">
        <button class=${ui} @click="${this.onExitButtonClick}">
          <of-icon name="exit" size="20"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${i(`user_setting.exit_game_label`)}
            </div>
            <div class="text-xs text-white/55">
              ${i(`user_setting.exit_game_info`)}
            </div>
          </div>
        </button>
      </div>
    `}renderDevTools(){return S`
      <div class="mt-2 border-t border-white/10 pt-2">
        <div class="px-2 py-1 ${D}">
          ${i(`user_setting.development_only`)}
        </div>

        <button class=${Q} @click="${this.onRenderDebugGuiButtonClick}">
          <of-icon name="debug" size="20" class="text-white/70"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${i(`user_setting.render_debug_gui`)}
            </div>
            <div class="text-xs text-white/55">
              ${i(`user_setting.render_debug_gui_desc`)}
            </div>
          </div>
          <of-icon
            name="chevron-right"
            size="16"
            class="text-white/55 rtl:-scale-x-100"
          ></of-icon>
        </button>
      </div>
    `}render(){if(!this.isVisible)return null;let{isSplitView:e}=this.getModifierData();return S`
      <div
        class="modal-overlay fixed inset-0 z-2000 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs"
        @contextmenu=${e=>e.preventDefault()}
      >
        <div
          class="hud-modal flex max-h-[calc(86dvh/var(--hud-zoom,1))] w-full ${e?`max-w-[420px] sm:max-w-3xl`:`max-w-[420px]`} flex-col overflow-hidden text-white animate-hud-rise motion-reduce:animate-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-menu-title"
        >
          ${De({title:i(`user_setting.game_menu_title`),titleId:`settings-menu-title`,onClose:()=>this.closeModal()})}

          <div class="overflow-y-auto p-3">
            <div
              class="${e?`grid grid-cols-1 sm:grid-cols-[1fr_360px] sm:gap-x-6`:`flex flex-col`}"
            >
              <div
                class="flex flex-col ${e?`sm:col-start-2 sm:row-start-1`:``}"
              >
                ${this.renderTopActions()}
              </div>

              ${this.renderGameInfo(e)}

              <div
                class="flex flex-col ${e?`sm:col-start-2 sm:row-start-2`:``}"
              >
                ${this.renderBottomActions()}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}};x([y()],$.prototype,`isVisible`,void 0),x([y()],$.prototype,`alternateView`,void 0),x([t(`.modal-overlay`)],$.prototype,`modalOverlay`,void 0),x([c({type:Boolean})],$.prototype,`shouldPause`,void 0),x([c({type:Boolean})],$.prototype,`wasPausedWhenOpened`,void 0),x([c({attribute:!1})],$.prototype,`gameConfig`,void 0),x([c({attribute:!1})],$.prototype,`mapNationCount`,void 0),x([c({type:Number})],$.prototype,`visibleAt`,void 0),x([c({attribute:!1})],$.prototype,`game`,void 0),x([y()],$.prototype,`saveStatus`,void 0),$=x([u(`settings-modal`)],$);export{Ue as _,Pr as a,R as c,Xe as d,M as f,Ge as g,A as h,si as i,Qe as l,Ke as m,di as n,G as o,qe as p,oi as r,B as s,$ as t,Ze as u};