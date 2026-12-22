import{Au as e,Bo as t,Co as n,Cs as r,Ds as i,Fo as a,Gc as o,Gu as s,Ho as c,Io as l,Iu as u,Lo as d,Mo as f,Mu as p,No as m,Oa as h,Oo as g,Or as _,Ou as ee,Po as v,ai as y,bs as te,bu as ne,ci as re,di as ie,es as ae,gl as oe,gs as se,h as ce,ii as le,it as ue,jo as b,l as de,li as fe,oi as pe,os as me,ri as he,si as ge,ss as _e,ti as ve,ui as ye,vl as be,vr as xe,ws as Se}from"./index-3kFF5ItG.js";import{n as x,t as S}from"./Format-Dhp90E0J.js";import{H as C,It as w,U as Ce,W as T}from"./PlayerPalette-BUks5J8Z.js";import{$ as we,At as E,D,E as Te,G as Ee,O as De,S as Oe,U as ke,W as Ae,c as je,it as Me,k as Ne,l as Pe,on as Fe,rn as Ie,u as Le,v as Re}from"./gl-BkqZTZtQ.js";import{r as ze}from"./UserSettingModal-A5HK3mQ7.js";import{t as O}from"./Sounds-CQUwlutH.js";import{a as Be,i as Ve}from"./BrowserGzip-D19hkXb_.js";import{t as k}from"./repeat-DnlGvuHp.js";import{t as He}from"./purify.es-CxDY9pjW.js";var Ue=class{constructor(e,t,n,r,i,a,o){this.view=e,this.gameMap=t,this.userSettings=n,this.gameMapType=r,this.gameMapSize=i,this.mapLoader=a,this.abortSignal=o}init(){this.gameMap.layers?.length&&We(this.gameMapType,this.gameMapSize,this.mapLoader,this.gameMap.layers).then(e=>{this.abortSignal.aborted||(this.view.setMapLayers(this.gameMap.layers,e),ze(this.userSettings,this.gameMap.layers,(e,t)=>this.view.setLayerVisible(e,t),(e,t)=>this.view.setLayerAlpha(e,t)))}).catch(e=>console.warn(`[MapLayerController] Failed to load layer images:`,e))}};async function We(e,t,n,r){let i=n.getMapData(e),a=t===ee.Compact,o=new Map;return await Promise.all(r.map(async t=>{try{o.set(t.id,await i.layerImage(t.id,a))}catch(n){console.warn(`[MapLoader] Failed to load layer "${t.id}" for map ${e}: ${n}`)}})),o}var Ge=class{constructor(e,t){this.eventBus=e,this.view=t}init(){this.eventBus.on(E,e=>this.view.setAltView(e.alternateView)),this.eventBus.on(Ie,e=>this.view.setGridView(e.enabled))}};function A(e){return e/10}function Ke(e,t,n){return n-(t-1-e)}var j=null;function M(e){let t=e.code===`Space`||e.key===` `;if(!t&&e.key!==`Enter`)return;let n=e.currentTarget;if(t&&e.type===`keyup`){let e=j!==null&&j===n;if(j=null,!e)return}else t&&!e.repeat&&(j=n,n?.addEventListener(`focusout`,()=>{j===n&&(j=null)},{once:!0}));e.stopPropagation()}function qe(e){e.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}var Je=`pointer-events-none absolute bottom-0 start-0 h-0.5 w-(--time-left) motion-reduce:hidden`,Ye=`bg-yellow-400 transition-[width] duration-100 ease-linear`;function Xe(e,n=Ye){let r=Math.min(Math.max(e,0),1);return t`<span
    aria-hidden="true"
    data-time-left=${r}
    class="${Je} ${n}"
    style=${`--time-left: ${r*100}%`}
  ></span>`}var Ze=`pointer-events-none absolute inset-0 bg-linear-to-l from-current/40 via-current/10 via-55% to-transparent opacity-50 animate-event-arrive motion-reduce:animate-none`;function Qe(e){return He.sanitize(e,{ALLOWED_TAGS:[`span`,`img`],ALLOWED_ATTR:[`src`,`alt`,`class`,`style`],ALLOWED_URI_REGEXP:/^https:\/\/cdn\.jsdelivr\.net\/gh\/twitter\/twemoji/,ADD_ATTR:[`style`]})}function $e(e,t){let n=C[e];if(n.radius===0)return null;if(e===Ce.ResourceBoom){let e=Be[Math.floor(t/16)];return e===void 0?null:Ve[e].regions[t%16]?.name??null}return n.regions[t]?.name??null}function et(e){return C[e].positive===!0}var tt=``,nt=``,rt=``,it=/[-]/g,at=/([][^-]*)/;function ot(e,t){let n=Se(t)?r():`en`;try{return new Intl.ListFormat(n,{type:`conjunction`}).format(e)}catch{return e.join(`, `)}}function st(e,t,n,r){let a=(e,t)=>t+e.replace(it,``)+nt,o={};for(let[i,s]of Object.entries(t)){let t=i===r?rt:n.includes(i)?tt:void 0;if(typeof s==`number`)o[i]=s;else if(typeof s==`string`)o[i]=t?a(s,t):s;else{let n=s.values.map(e=>t?a(e,t):e);o[i]=ot(s.rest===void 0?n:[...n,s.rest],e)}}return i(e,o).split(at).map((e,t)=>{if(t%2==0)return{text:e,strong:!1};let n=e.slice(1);return e[0]===rt?{text:n,strong:!1,emoji:!0}:{text:n,strong:!0}}).filter(e=>e.text!==``)}var ct=3,lt=new Set([`events_display.attack_troops_marching`,`events_display.attack_reinforcements_coming`]),ut=.01,dt=1200,ft={"events_display.atom_bomb_inbound":`events_display.atom_bomb_inbound_count`,"events_display.hydrogen_bomb_inbound":`events_display.hydrogen_bomb_inbound_count`,"events_display.mirv_inbound_alarm":`events_display.mirv_inbound_alarm_count`},pt=new Set([p.NUKE_INBOUND,p.HYDROGEN_BOMB_INBOUND,p.MIRV_INBOUND,p.NUKE_DETONATED,p.NAVAL_INVASION_INBOUND,p.ATTACK_REQUEST,p.ALLIANCE_ACCEPTED,p.ALLIANCE_REJECTED,p.ALLIANCE_BROKEN,p.RENEW_ALLIANCE,p.CONQUERED_PLAYER,p.CHAT,p.DONATION_RECEIVED,p.WORLD_EVENT,p.UNDER_ATTACK]),N=e=>pt.has(e.type)&&!e.minor,P=(e,t)=>e.createdAt-t.createdAt,mt=e=>e.filter(e=>!N(e)).sort(P).slice(-4);function F(e,t,n,r){let i=st(e,t,n,r);return{description:i.map(e=>e.text).join(``),parts:i}}var ht={[p.ATTACK_FAILED]:`sword`,[p.ATTACK_CANCELLED]:`sword`,[p.ATTACK_REQUEST]:`target`,[p.CONQUERED_PLAYER]:`sword`,[p.MIRV_INBOUND]:`mirv`,[p.NUKE_INBOUND]:`atom-bomb`,[p.NUKE_DETONATED]:`atom-bomb`,[p.HYDROGEN_BOMB_INBOUND]:`hydrogen-bomb`,[p.NAVAL_INVASION_INBOUND]:`boat`,[p.SAM_MISS]:`sam-launcher`,[p.SAM_HIT]:`sam-launcher`,[p.CAPTURED_ENEMY_UNIT]:`sword`,[p.UNIT_DESTROYED]:`explosion`,[p.ALLIANCE_ACCEPTED]:`alliance`,[p.ALLIANCE_REJECTED]:`alliance`,[p.ALLIANCE_REQUEST]:`alliance-request`,[p.ALLIANCE_BROKEN]:`break-alliance`,[p.ALLIANCE_EXPIRED]:`alliance`,[p.DONATION_SENT]:`donate-gold`,[p.DONATION_RECEIVED]:`donate-gold`,[p.CHAT]:`chat`,[p.RENEW_ALLIANCE]:`alliance`,[p.WORLD_EVENT]:`warning`,[p.UNDER_ATTACK]:`sword`},gt=new Set([p.CONQUERED_PLAYER,p.DONATION_RECEIVED]),_t=`hud-panel rounded-lg sm:max-lg:landscape:rounded-l-none overflow-x-hidden overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,vt=`grid grid-rows-[minmax(0,1fr)] gap-1 min-h-0`,yt=`max-h-[calc(12vh/var(--hud-zoom,1))] lg:max-h-[calc(22vh/var(--hud-zoom,1))]`,bt=`max-h-[calc(30vh/var(--hud-zoom,1))] lg:max-h-[calc(40vh/var(--hud-zoom,1))]`,xt=`relative overflow-clip not-first:shadow-[inset_0_1px_var(--color-hud-line)]`,St=`grid animate-event-out`,I=`relative grid w-full grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 ps-2 pe-2.5 text-start animate-hud-rise motion-reduce:animate-none`,Ct=I.replace(`grid-cols-[1.25rem_minmax(0,1fr)]`,`grid-cols-[1.25rem_minmax(0,1fr)_auto]`),wt=`pointer-fine:hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Tt=`flex items-center justify-center`,Et=`sov-see-it ms-auto shrink-0 self-center inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px]/4 font-semibold`,Dt=`min-w-0 wrap-anywhere`,Ot={important:{body:`py-1.5`,icon:`h-5 lg:h-6`,iconSize:16,text:`text-[15px]/5 lg:text-base/6 text-white/80`,strong:`font-bold text-white`},routine:{body:`py-1`,icon:`h-4 lg:h-5`,iconSize:14,text:`text-[13px]/4 lg:text-sm/5 text-white/70`,strong:`font-semibold text-white`}},kt=`text-[13px]/5 lg:text-sm/6 text-white/80`,At=`inline-block text-[1.33em] leading-[0] translate-y-[0.1em] text-white`,jt=`text-yellow-400`,Mt=`col-start-3 row-start-1 min-w-[3ch] text-end font-semibold tabular-nums`,Nt={[p.NUKE_INBOUND]:`text-yellow-300`,[p.HYDROGEN_BOMB_INBOUND]:`text-yellow-300`,[p.NUKE_DETONATED]:`text-red-500`,[p.UNDER_ATTACK]:`text-red-400`,[p.NAVAL_INVASION_INBOUND]:`text-orange-300`},Pt=`pointer-events-none absolute inset-0 border-s-3 border-current bg-linear-to-r rtl:bg-linear-to-l from-current/30 via-current/10 via-70% to-current/6`,Ft=`text-[15px]/5 lg:text-base/6 text-white`,It=`pointer-events-none absolute inset-0 bg-hud-alarm bg-linear-to-l from-red-600/55 via-red-700/28 via-60% to-red-700/18 shadow-hud-alarm animate-event-alarm motion-reduce:animate-none`,Lt=`text-[15px]/5 lg:text-base/6 font-bold text-white`,Rt=`text-yellow-300`,zt=`items-center gap-1 text-yellow-300`,Bt=`hud-sheet:not-first:hidden animate-event-alarm-sign motion-reduce:animate-none`,L=e=>e.type===p.MIRV_INBOUND,R=class extends a{updated(e){super.updated(e),this.keepBlocksAtBottom();let t=[this._eventsContainer,this._importantEventsContainer].filter(e=>!!e);if(typeof ResizeObserver<`u`&&(t.length!==this.resizedBlocks.length||t.some((e,t)=>e!==this.resizedBlocks[t]))){this.blockResize??=new ResizeObserver(()=>this.keepBlocksAtBottom()),this.blockResize.disconnect();for(let e of t)this.blockResize.observe(e);this.resizedBlocks=t}}disconnectedCallback(){super.disconnectedCallback(),this.blockResize?.disconnect(),this.resizedBlocks=[]}keepBlocksAtBottom(){this._eventsContainer&&this._shouldScrollToBottom&&this.pinToBottom(this._eventsContainer),this._importantEventsContainer&&this._shouldScrollImportantToBottom&&this.pinToBottom(this._importantEventsContainer)}pinToBottom(e){e.scrollTop=e.scrollHeight,this.pinnedAt.set(e,e.scrollTop)}constructor(){super(),this.active=!1,this.events=[],this.leaving=[],this.drawn=new Set,this.nextEventID=0,this.userSettings=new o,this._isVisible=!1,this._shouldScrollToBottom=!0,this._shouldScrollImportantToBottom=!0,this.blockResize=null,this.resizedBlocks=[],this.pinnedAt=new WeakMap,this.onBlockScroll=e=>{let t=e.currentTarget;if(this.pinnedAt.get(t)===t.scrollTop)return;this.pinnedAt.delete(t);let n=t.scrollHeight-t.scrollTop-t.clientHeight<5;t===this._eventsContainer?this._shouldScrollToBottom=n:t===this._importantEventsContainer&&(this._shouldScrollImportantToBottom=n)},this.updateMap=[[w.DisplayEvent,this.onDisplayMessageEvent.bind(this)],[w.DisplayChatEvent,this.onDisplayChatEvent.bind(this)],[w.AllianceRequest,this.onAllianceRequestEvent.bind(this)],[w.AllianceRequestReply,this.onAllianceRequestReplyEvent.bind(this)],[w.BrokeAlliance,this.onBrokeAllianceEvent.bind(this)],[w.TargetPlayer,this.onTargetPlayerEvent.bind(this)],[w.Emoji,this.onEmojiMessageEvent.bind(this)],[w.UnitIncoming,this.onUnitIncomingEvent.bind(this)],[w.AllianceExpired,this.onAllianceExpiredEvent.bind(this)],[w.DonateEvent,this.onDonateEvent.bind(this)],[w.WorldEvent,this.onWorldEvent.bind(this)]],this.initGeneration=0,this.allianceConfirmationUnsub=null,this.onAllianceRequestSentConfirmationBound=this.onAllianceRequestSentConfirmation.bind(this),this.massingSince=new Map,this.worldEventsShown=new Set,this.seenAttacks=new Set,this.lastAttackAlert=new Map,this.events=[]}unsubscribeBus(){this.allianceConfirmationUnsub?.(),this.allianceConfirmationUnsub=null}init(){this.unsubscribeBus();let e=++this.initGeneration,t=this.eventBus;return t&&(t.on(Me,this.onAllianceRequestSentConfirmationBound),this.allianceConfirmationUnsub=()=>t.off?.(Me,this.onAllianceRequestSentConfirmationBound)),()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.unsubscribeBus(),this.events=[],this.seenAttacks.clear(),this.lastAttackAlert.clear(),this.leaving=[],this.drawn.clear(),this.active=!1,this._isVisible=!1,this.requestUpdate()}onAllianceRequestSentConfirmation(e){let t=this.game.myPlayer();!t||e.requestor.id()!==t.id()||e.recipient.isRequestingAllianceWith(e.requestor)||this.addEvent({...F(`events_display.alliance_request_sent`,{name:e.recipient.displayName()},[`name`]),type:p.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipient.smallID()})}tick(){if(this.active=!0,this._eventsContainer){let e=this._eventsContainer;this._shouldScrollToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollToBottom=!0;if(this._importantEventsContainer){let e=this._importantEventsContainer;this._shouldScrollImportantToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollImportantToBottom=!0;!this._isVisible&&!this.game.inSpawnPhase()&&(this._isVisible=!0,this.requestUpdate());let e=this.game.myPlayer();if(!e||!e.isAlive()){this._isVisible&&(this._isVisible=!1,this.leaving=[],this.requestUpdate());return}let t=this.nextEventID,n=this.game.updatesSinceLastTick();if(n)for(let[e,t]of this.updateMap)n[e]?.forEach(t);this.watchIncomingAttacks(e);let r=this._isVisible&&!this.game.config().isReplay()&&!this.game.isCatchingUp();for(let e of this.events)r&&(e.id>=t||e.joined)&&N(e)&&(e.spoken=e.description,e.spokenAt=this.game.ticks()),e.joined=!1;let i=this.events.filter(e=>{let t=this.game.ticks()-e.createdAt,n=t>=80||t<0;if(e.missileGroup)return this.keepMissileGroup(e,n);if(e.requestedAt!==void 0)return t>=0&&this.isRequestOpen(e);let r=(e.type===p.NUKE_INBOUND||e.type===p.HYDROGEN_BOMB_INBOUND||e.type===p.MIRV_INBOUND||e.type===p.NAVAL_INVASION_INBOUND)&&e.unitView!==void 0&&!e.unitView.isActive(),i=!n&&!r;return!i&&e.onDelete&&e.onDelete(),i}),a=i.filter(e=>e.requestedAt===void 0).sort(P);if(a.length>30){let e=new Set(a.slice(0,-30));i=i.filter(t=>!e.has(t))}this.events.length!==i.length&&(this.foldAway(this.events.filter(e=>!i.includes(e))),this.events=i,this.requestUpdate());let o=this.game.ticks();this.leaving=this.leaving.filter(e=>e.createdAt<=o),this.requestUpdate()}foldAway(e){if(!this._isVisible||document.hidden||g())return;let t=mt(this.events),n=this.game.ticks();this.leaving=[...this.leaving,...e.filter(e=>e.createdAt<=n&&this.drawn.has(e)&&(N(e)||t.includes(e)))]}endLeaving(e,t){e.target===e.currentTarget&&(this.leaving=this.leaving.filter(e=>e!==t),this.requestUpdate())}addEvent(e){this.events=[...this.events,{...e,id:this.nextEventID++}],this.requestUpdate()}keepMissileGroup(e,t){let n=e.missileGroup,r=n.units.length;return n.units=n.units.filter(e=>e.isActive()),!t&&n.units.length>0?(n.units.length!==r&&(e.unitView=n.units[0],Object.assign(e,this.missileGroupSentence(n))),!0):(e.onDelete?.(),!1)}isRequestOpen(e){let t=this.game.playerBySmallID(e.focusID);return this.requestTicksLeft(e.requestedAt)>=0&&t.isAlive()&&this.game.myPlayer()?.isRequestingAllianceWith(t)===!0}requestTicksLeft(e){return Ke(e,this.game.ticks(),this.game.config().allianceRequestDuration())}missileGroupSentence(e){return e.units.length===1?F(e.messageKey,{name:e.senderName},[`name`]):F(e.countKey,{name:e.senderName,count:e.units.length},[`name`])}addInboundMissile(e,t,n,r){let i=e.owner(),a=i.smallID(),o=this.events.find(e=>e.type===r&&e.missileGroup?.senderID===a);if(o){let t=o.missileGroup;t.units.some(t=>t.id()===e.id())||(t.units.push(e),o.joined=L(o)),Object.assign(o,this.missileGroupSentence(t)),o.createdAt=this.game.ticks(),this.events=[...this.events],this.requestUpdate();return}let s={senderID:a,senderName:i.displayName(),messageKey:t,countKey:n,units:[e]};this.addEvent({...this.missileGroupSentence(s),type:r,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:e,missileGroup:s})}addCapturedShip(e,t){let n=this.game.ticks(),r=this.events.find(e=>{let t=n-e.createdAt;return e.captureGroup!==void 0&&t>=0&&t<80}),i=r?.captureGroup??{count:0,capturers:new Map};i.count++,i.capturers.set(e,(i.capturers.get(e)??0)+1);let a={...this.capturedShipsSentence(i),createdAt:n,focusID:e,unitView:t};if(r){Object.assign(r,a),this.events=[...this.events],this.requestUpdate();return}this.addEvent({...a,type:p.UNIT_DESTROYED,highlight:!0,captureGroup:i})}capturedShipsSentence(e){let t=[...e.capturers.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>this.game.playerBySmallID(e).displayName());if(e.count===1)return F(`events_display.trade_ship_captured`,{name:t[0]},[`name`]);let n=t.length<=ct?t:t.slice(0,ct-1),r=n.length<t.length?i(`events_display.other_players_count`,{count:t.length-n.length}).replace(/ /g,`\xA0`):void 0;return F(`events_display.trade_ships_captured`,{count:e.count,names:{values:n,rest:r}},[`names`])}resolveParams(e){let t=e.params??{};if((e.message===`events_display.missile_intercepted`||e.message===`events_display.unit_destroyed`)&&typeof t.unit==`string`&&t.unit.startsWith(`unit_type.`)&&(t={...t,unit:i(t.unit)}),t.name===void 0||e.focusPlayerID===void 0)return t;let n=this.game.playerBySmallID(e.focusPlayerID);return n.isPlayer()?{...t,name:n.displayName()}:t}isNewMassing(e){let t=this.game.ticks(),n=this.massingSince.get(e);return this.massingSince.set(e,t),n!==void 0&&t>=n&&t-n<dt?!1:!(this.game.myPlayer()?.incomingAttacks()??[]).some(t=>t.attackerID===e)}onDisplayMessageEvent(e){let t=this.game.myPlayer();if(e.playerID!==null&&(!t||t.smallID()!==e.playerID)||e.message===`events_display.received_gold_from_captured_ship`)return;if(e.message===`events_display.trade_ship_captured`&&e.focusPlayerID!==void 0){this.addCapturedShip(e.focusPlayerID,e.unitID===void 0?void 0:this.game.unit(e.unitID));return}if(e.message===`events_display.army_massing`&&e.focusPlayerID!==void 0&&!this.isNewMassing(e.focusPlayerID))return;let n={description:e.message};if(e.message.startsWith(`events_display.`)){let t=this.resolveParams(e),r=Object.keys(t).filter(e=>typeof t[e]==`string`);n=F(e.message,t,r)}let r=lt.has(e.message);if(r){let e=this.game.ticks(),t=this.events.find(t=>t.marching&&t.createdAt<=e&&e-t.createdAt<80);if(t!==void 0){Object.assign(t,n,{createdAt:e}),this.events=[...this.events],this.requestUpdate();return}}let i=e.unitID===void 0?void 0:this.game.unit(e.unitID);this.addEvent({...n,marching:r,createdAt:this.game.ticks(),highlight:!0,type:e.messageType,unsafeDescription:!0,unitView:i,focusID:e.focusPlayerID,focusTile:e.focusTile})}onDisplayChatEvent(e){let t=this.game.myPlayer();if(e.playerID===null||!t||t.smallID()!==e.playerID)return;let n=i(`chat.${e.category}.${e.key}`),r=n;if(e.target)try{let t=this.game.player(e.target)?.displayName()??e.target;r=n.replace(`[P1]`,t)}catch(t){console.warn(`Failed to resolve player for target ID '${e.target}'`,t);return}let a=``,o;if(e.recipient!==null){let t=this.game.player(e.recipient);a=t?t.displayName():``,o=t?.smallID()}let s=!e.isFrom;this.addEvent({...F(s?`chat.to`:`chat.from`,{user:a,msg:r},[`user`]),createdAt:this.game.ticks(),highlight:!s,minor:s,type:p.CHAT,unsafeDescription:!1,focusID:o}),s||this.eventBus.emit(new O(`message`))}onAllianceRequestEvent(e){let t=this.game.myPlayer();if(!t||e.requestorID!==t.smallID())return;let n=this.events.find(t=>t.type===p.ALLIANCE_REQUEST&&t.focusID===e.recipientID&&t.requestedAt===void 0);if(n){n.requestedAt=e.createdAt,this.requestUpdate();return}let r=this.game.playerBySmallID(e.recipientID);this.addEvent({...F(`events_display.alliance_request_sent`,{name:r.displayName()},[`name`]),type:p.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipientID,requestedAt:e.createdAt})}onAllianceRequestReplyEvent(e){let t=this.game.myPlayer();if(!t||e.request.requestorID!==t.smallID())return;this.events=this.events.filter(t=>t.requestedAt===void 0||t.focusID!==e.request.recipientID);let n=this.game.playerBySmallID(e.request.recipientID);this.addEvent({...F(`events_display.alliance_request_status`,{name:n.displayName(),status:e.accepted?i(`events_display.alliance_accepted`):i(`events_display.alliance_rejected`)},[`name`]),type:e.accepted?p.ALLIANCE_ACCEPTED:p.ALLIANCE_REJECTED,highlight:!0,createdAt:this.game.ticks(),focusID:e.request.recipientID}),this.eventBus.emit(new O(e.accepted?`alliance-accepted`:`alliance-declined`))}onBrokeAllianceEvent(e){let t=this.game.myPlayer();if(!t)return;let n=this.game.playerBySmallID(e.betrayedID),r=this.game.playerBySmallID(e.traitorID);if(!n.isDisconnected())if(!n.isTraitor()&&r===t){this.eventBus.emit(new O(`alliance-broken`));let t=Math.round((1-this.game.config().traitorDefenseDebuff())*100),r=Math.floor(A(this.game.config().traitorDuration())),a=r===1?i(`events_display.duration_second`):i(`events_display.duration_seconds_plural`,{seconds:r});this.addEvent({...F(`events_display.betrayal_description`,{name:n.displayName(),malusPercent:t,durationText:a},[`name`]),type:p.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.betrayedID})}else n===t&&(this.eventBus.emit(new O(`alliance-broken`)),this.addEvent({...F(`events_display.betrayed_you`,{name:r.displayName()},[`name`]),type:p.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.traitorID}))}onAllianceExpiredEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.player1ID===t.smallID()?e.player2ID:e.player2ID===t.smallID()?e.player1ID:null;if(n===null)return;let r=this.game.playerBySmallID(n);!r||!t.isAlive()||!r.isAlive()||this.addEvent({...F(`events_display.alliance_expired`,{name:r.displayName()},[`name`]),type:p.ALLIANCE_EXPIRED,highlight:!0,createdAt:this.game.ticks(),focusID:n})}onWorldEvent(e){let t=e.kind,n=C[t];if(n===void 0||e.phase===T.Strike)return;if(e.phase===T.End){if(!this.worldEventsShown.delete(e.id))return}else{if(!this.worldEventTouchesMe(e))return;this.worldEventsShown.add(e.id)}let r=$e(t,e.region),a=i(r===null?`world_event.everywhere`:`world_region.${r}`),o=e.phase===T.End;this.addEvent({...F(`world_event.${n.key}.${o?`ended`:`warning`}`,{region:a},[`region`]),type:p.WORLD_EVENT,icon:et(t)?`gold`:`warning`,highlight:!o,minor:o,createdAt:this.game.ticks(),focusTile:e.radius>0?e.tile:void 0})}worldEventTouchesMe(e){if(e.radius<=0)return!0;let t=this.game.myPlayer();if(t===null||!t.isAlive())return!1;let n=e.radius+6,r=this.game.x(e.tile),i=this.game.y(e.tile),a=n*n;for(let e of t.units()){let t=e.tile(),n=this.game.x(t)-r,o=this.game.y(t)-i;if(n*n+o*o<=a)return!0}let o=t.smallID(),s=this.game.width(),c=this.game.height();for(let e=Math.max(0,i-n);e<=Math.min(c-1,i+n);e+=2)for(let t=Math.max(0,r-n);t<=Math.min(s-1,r+n);t+=2){let n=t-r,s=e-i;if(!(n*n+s*s>a)&&this.game.ownerID(this.game.ref(t,e))===o)return!0}return!1}onDonateEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.recipientId===t.id(),r=e.senderId===t.id();if(!n&&!r)return;let i=n?this.game.player(e.senderId):this.game.player(e.recipientId),a=e.donationType===`gold`,o=n?a?`events_display.received_gold_from_player`:`events_display.received_troops_from_player`:a?`events_display.sent_gold_to_player`:`events_display.sent_troops_to_player`,s={name:i.displayName(),[a?`gold`:`troops`]:a?S(e.amount):x(Number(e.amount))};this.addEvent({...F(o,s,[`name`,`gold`,`troops`]),type:n?p.DONATION_RECEIVED:p.DONATION_SENT,icon:a?`donate-gold`:`donate-troops`,highlight:!0,createdAt:this.game.ticks(),focusID:i.smallID()})}onTargetPlayerEvent(e){let t=this.game.playerBySmallID(e.playerID),n=this.game.myPlayer();if(!n||!n.isFriendly(t))return;let r=this.game.playerBySmallID(e.targetID);this.addEvent({...F(`events_display.attack_request`,{name:t.displayName(),target:r.displayName()},[`name`,`target`]),type:p.ATTACK_REQUEST,highlight:!0,createdAt:this.game.ticks(),focusID:e.targetID})}emitGoToPlayerEvent(e){let t=this.game.playerBySmallID(e);t&&this.eventBus.emit(new ke(t))}emitGoToUnitEvent(e){this.eventBus.emit(new Ee(e))}onEmojiMessageEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.emoji.recipientID===`AllPlayers`?ne:this.game.playerBySmallID(e.emoji.recipientID),r=this.game.playerBySmallID(e.emoji.senderID);if(n===t){if(!this.userSettings.emojis())return;let t=r.displayName();this.addEvent({description:`${t}: ${e.emoji.message}`,parts:[{text:t,strong:!0},{text:`: `,strong:!1},{text:e.emoji.message,strong:!1,emoji:!0}],type:p.CHAT,icon:`emoji`,highlight:!0,createdAt:this.game.ticks(),focusID:e.emoji.senderID})}else r===t&&n!==`AllPlayers`?this.addEvent({...F(`events_display.sent_emoji`,{name:n.displayName(),emoji:e.emoji.message},[`name`],`emoji`),type:p.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks(),focusID:n.smallID()}):r===t&&this.addEvent({...F(`events_display.sent_emoji_all`,{emoji:e.emoji.message},[],`emoji`),type:p.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks()})}watchIncomingAttacks(e){let t=new Set;for(let n of e.incomingAttacks()){if(t.add(n.id),this.seenAttacks.has(n.id)||n.retreating)continue;if(n.troops<e.troops()*ut){t.delete(n.id);continue}let r=this.game.playerBySmallID(n.attackerID);if(!r.isPlayer())continue;let i=r,a=this.lastAttackAlert.get(n.attackerID);a!==void 0&&this.game.ticks()-a<150||(this.lastAttackAlert.set(n.attackerID,this.game.ticks()),this.addEvent({...F(`events_display.under_attack`,{name:i.displayName(),troops:x(n.troops)},[`name`,`troops`]),createdAt:this.game.ticks(),highlight:!0,type:p.UNDER_ATTACK,unsafeDescription:!1,goTo:()=>void this.goToAttack(i,n.id)}),this.eventBus.emit(new O(`message`)))}this.seenAttacks=t}async goToAttack(e,t){let n=(await e.attackClusteredPositions(t))[0]?.positions[0];n?this.eventBus.emit(new Ae(n.x,n.y)):this.emitGoToPlayerEvent(e.smallID())}onUnitIncomingEvent(e){let t=this.game.myPlayer();if(!t||t.smallID()!==e.playerID)return;let n=this.game.unit(e.unitID),r=ft[e.message];if(n&&r){this.addInboundMissile(n,e.message,r,e.messageType);return}let i={description:e.message};if(e.message.startsWith(`events_display.`)&&n){let t={name:n.owner().displayName()};e.messageType===p.NAVAL_INVASION_INBOUND&&(t.troops=x(n.troops())),i=F(e.message,t,[`name`,`troops`])}this.addEvent({...i,type:e.messageType,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:n})}getEventDescription(e){return e.unsafeDescription?ue(Qe(e.description)):e.description}renderBetrayalDebuffTimer(){let e=this.game.myPlayer();if(!e||!e.isTraitor())return t``;let n=e.getTraitorRemainingTicks(),r=Math.ceil(A(n));if(r<=0)return t``;let a=Ot.important;return t`
      <li data-betrayal-debuff class=${xt}>
        <div class="${I} ${a.body}">
          <span class="${Tt} ${a.icon} ${jt}">
            <of-icon name="traitor" size=${a.iconSize}></of-icon>
          </span>
          <span class="${Dt} ${a.text}">
            ${i(`events_display.betrayal_debuff_ends`,{time:r})}
          </span>
        </div>
        ${Xe(n/this.game.config().traitorDuration())}
      </li>
    `}renderEventRow(e,n){let r=Ot[n],a=this.leaving.includes(e),o=n===`important`&&gt.has(e.type),s=_e(e.type),c=Object.keys(te).find(e=>te[e]===s),l=L(e),u=n===`important`?Nt[e.type]:void 0,d=n===`important`&&c!==`info`&&!l&&!u,f=l?Rt:u??s,p=l?Lt:u?Ft:o?kt:r.text,m=n=>Re(e.createdAt,t`<span class="${n} ${zt} ${r.icon}">
          <of-icon
            name="warning"
            size=${r.iconSize}
            class=${Bt}
          ></of-icon>
          <of-icon
            name="warning"
            size=${r.iconSize}
            class=${Bt}
          ></of-icon>
        </span>`),h=t`
      <span class="${Tt} ${r.icon} ${f}">
        <of-icon
          name=${e.icon??ht[e.type]}
          size=${r.iconSize}
        ></of-icon>
      </span>
      <span class="${Dt} ${p}">
        ${l?t`${m(`float-end ms-2 flex`)}${m(`me-1 inline-flex align-top`)}`:``}
        ${e.parts?e.parts.map(e=>e.strong?t`<strong dir="auto" class=${r.strong}
                      >${e.text}</strong
                    >`:e.emoji?t`<span data-emoji class=${At}>${e.text}</span>`:e.text):this.getEventDescription(e)}
      </span>
      ${e.requestedAt===void 0?``:t`<span
              data-row-seconds
              aria-hidden="true"
              class="${Mt} ${r.text}"
              >${se(Math.ceil(A(this.requestTicksLeft(e.requestedAt))))}</span
            >`}
    `,{focusID:g,focusTile:_,unitView:ee}=e,v=e.goTo??(_===void 0?g?()=>this.emitGoToPlayerEvent(g):ee?()=>this.emitGoToUnitEvent(ee):void 0:()=>this.eventBus.emit(new Ae(this.game.x(_),this.game.y(_)))),y=v!==void 0&&u!==void 0?t`<span data-see-it aria-hidden="true" class="${Et}"
            ><of-icon name="target" size="14"></of-icon
            >${i(`events_display.see_where`)}</span
          >`:``;return t`
      <li
        data-event-row
        data-tier=${n}
        data-tone=${c}
        ?data-quiet=${o}
        ?data-request-pending=${e.requestedAt!==void 0}
        ?data-alarm=${l}
        ?data-threat=${u!==void 0}
        ?data-leaving=${a}
        ?inert=${a}
        class="${xt} ${a?St:``}"
        @animationend=${t=>this.endLeaving(t,e)}
        @animationcancel=${t=>this.endLeaving(t,e)}
      >
        ${d?t`<span data-tint class="${Ze} ${s}"></span>`:``}
        ${u?t`<span
                data-threat-mark
                class="${Pt} ${u}"
              ></span>`:``}
        ${l?Re(e.createdAt,t`<span data-alarm-fill class=${It}></span>`):``}
        ${v?t`<button
                type="button"
                class="${y?Ct:I} ${r.body} ${wt}"
                @mousedown=${qe}
                @click=${v}
              >
                ${h}${y}
              </button>`:t`<div class="${I} ${r.body}">${h}</div>`}
      </li>
    `}render(){if(!this.active||!this._isVisible)return this.drawn.clear(),t``;let e=this.game.myPlayer(),n=!!(e&&e.isTraitor()&&e.getTraitorRemainingTicks()>0),r=[...this.events,...this.leaving].filter(N).sort(P),a=[...mt(this.events),...this.leaving.filter(e=>!N(e))].sort(P);this.drawn=new Set([...r,...a]);let o=this.events.filter(e=>e.spoken!==void 0);return t`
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
          ${k(o.filter(e=>!L(e)),e=>e.id,e=>t`<p>${e.spoken}</p>`)}
        </div>
        <div aria-live="assertive" class="sr-only">
          ${k(o.filter(L),e=>`${e.id}-${e.spokenAt}`,e=>t`<p>${e.spoken}</p>`)}
        </div>
        ${a.length>0?t`
                <div
                  class="${_t} ${yt} events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${k(a,e=>e.id,e=>this.renderEventRow(e,`routine`))}
                  </ul>
                </div>
              `:``}
        ${r.length>0||n?t`
                <div
                  class="${_t} ${bt} important-events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${k(r,e=>e.id,e=>this.renderEventRow(e,`important`))}
                    ${n?this.renderBetrayalDebuffTimer():``}
                  </ul>
                </div>
              `:``}
      </div>
    `}createRenderRoot(){return this}};n([f()],R.prototype,`_isVisible`,void 0),n([b(`.events-container`)],R.prototype,`_eventsContainer`,void 0),n([b(`.important-events-container`)],R.prototype,`_importantEventsContainer`,void 0),R=n([v(`events-display`)],R);var Vt={playerType:`leaderboard.desc_playerType`,tiles:`leaderboard.desc_owned`,goldIncomePerMin:`leaderboard.desc_goldIncomePerMin`,shipTradeGoldPerMin:`leaderboard.desc_shipTradeGoldPerMin`,piracyGoldPerMin:`leaderboard.desc_piracyGoldPerMin`,trainTradeGoldPerMin:`leaderboard.desc_trainTradeGoldPerMin`,maxtroops:`leaderboard.desc_maxtroops`},Ht=`fixed z-9400 hud-modal rounded-lg max-w-62 px-2.5 py-1.5 pointer-events-none text-white`,Ut=`text-[13px] font-bold`,Wt=`text-xs text-white/70`,Gt=`mt-1 border-t border-white/12 pt-1 text-[11px] text-white/55`,Kt=6,z=8,B=class extends a{constructor(...e){super(...e),this.column=null,this.anchor=null,this.hint=!1,this.tooltipId=``,this.portal=null}createRenderRoot(){return this}disconnectedCallback(){this.removePortal(),super.disconnectedCallback()}updated(){let e=this.column,n=this.anchor;if(e===null||n===null||!n.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal));let r=Vt[e.id];l(t`<div
        id=${this.tooltipId}
        class=${Ht}
        role="tooltip"
        data-column-tooltip
      >
        <div class=${Ut}>${i(e.labelKey)}</div>
        ${r===void 0?d:t`<div class=${Wt}>${i(r)}</div>`}
        ${this.hint?t`<div class=${Gt}>
                ${i(`leaderboard.columns_hint`)}
              </div>`:d}
      </div>`,this.portal);let a=xe(this.portal,n),o=this.portal.firstElementChild,s=n.getBoundingClientRect(),c=o.offsetWidth*a,u=o.offsetHeight*a,f=Math.max(z,Math.min(s.left+(s.width-c)/2,window.innerWidth-z-c)),p=s.bottom+Kt,m=p+u+z<=window.innerHeight?p:s.top-Kt-u;o.style.left=`${f/a}px`,o.style.top=`${m/a}px`}removePortal(){this.portal?.remove(),this.portal=null}};n([m({attribute:!1})],B.prototype,`column`,void 0),n([m({attribute:!1})],B.prototype,`anchor`,void 0),n([m({type:Boolean})],B.prototype,`hint`,void 0),n([m({attribute:!1})],B.prototype,`tooltipId`,void 0),B=n([v(`column-tooltip`)],B);var qt=600,Jt=2*qt,Yt=240,V=new class{constructor(){this.history=new Map}record(e,t,n){let r=this.history.get(e);(!r||r.length>0&&r[r.length-1].tick>n)&&(r=[],this.history.set(e,r)),r.push({...t,tick:n});let i=n-Jt;for(;r.length>0&&r[0].tick<i;)r.shift();r.length>Yt&&r.splice(0,r.length-Yt)}forget(e){this.history.delete(e)}resetAll(){this.history.clear()}goldIncomePerMin(e){return this.rate(e,e=>e.income)}shipTradeGoldPerMin(e){return this.rate(e,e=>e.trade)}trainTradeGoldPerMin(e){return this.rate(e,e=>e.train)}piracyGoldPerMin(e){return this.rate(e,e=>e.piracy)}rate(e,t){let n=this.history.get(e);if(!n||n.length<2)return 0;let r=n[0],i=n[n.length-1],a=(i.tick-r.tick)/qt;return a<=0?0:(t(i)-t(r))/a}};function H(e){return{width:`auto`,widest:()=>[`88.8M`],align:`end`,kinds:[`player`,`team`],isHideable:!0,...e,isOrderable:e.value!==void 0}}function U(e,t,n,r){return H({id:e,labelKey:t,headerVisual:{kind:`icon`,icon:r},widest:()=>[`888`],align:`center`,value:e=>e.totalUnitLevels(n),cell:e=>S(e.value)})}var Xt={kind:`icon`,icon:`troops`},Zt=[H({id:`rank`,labelKey:`leaderboard.rank`,headerVisual:{kind:`text`,text:`#`},width:`44px`,widest:()=>[],align:`center`,isHideable:!1,cell:e=>String(e.position)}),H({id:`clan`,labelKey:`leaderboard.clan`,headerVisual:{kind:`icon`,icon:`clan`},width:`66px`,widest:()=>[],align:`center`,kinds:[`player`],cell:e=>e.clanTag??``}),H({id:`player`,labelKey:`leaderboard.player`,headerVisual:{kind:`icon`,icon:`player`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`player`],isHideable:!1,cell:e=>e.name}),H({id:`playerType`,labelKey:`leaderboard.playerType`,headerVisual:{kind:`text`,text:`leaderboard.type`},menuIcon:`player-type`,kinds:[`player`],widest:()=>[i(`player_type.player`),i(`player_type.nation`),i(`player_type.bot`)],align:`center`,value:e=>{switch(e.type()){case u.Human:return 0;case u.Nation:return 1;case u.Bot:return 2;default:return 3}},cell:e=>{switch(e.value){case 0:return i(`player_type.player`);case 1:return i(`player_type.nation`);case 2:return i(`player_type.bot`);default:return`?`}}}),H({id:`team`,labelKey:`leaderboard.team`,headerVisual:{kind:`icon`,icon:`team`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`team`],isHideable:!1,cell:e=>e.name}),H({id:`tiles`,labelKey:`leaderboard.owned`,headerVisual:{kind:`icon`,icon:`land`},widest:()=>[`99.9%`],value:e=>e.numTilesOwned(),cell:(e,t)=>{let n=t.numLandTiles()-t.numTilesWithFallout(),r=n>0?e.value/n*100:0;return`${r.toFixed(r<9.995?2:1)}%`}}),H({id:`gold`,labelKey:`leaderboard.gold`,headerVisual:{kind:`icon`,icon:`gold`},headerAlign:`center`,widest:()=>[`888.8M`],value:e=>Number(e.gold()),cell:e=>S(e.value)}),H({id:`goldIncomePerMin`,labelKey:`leaderboard.goldIncomePerMin`,headerVisual:{kind:`icon`,icon:`gold`,superscript:{text:`/m`}},value:e=>V.goldIncomePerMin(e.smallID()),cell:e=>S(e.value)}),H({id:`shipTradeGoldPerMin`,labelKey:`leaderboard.shipTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`port`,superscript:{text:`/m`}},value:e=>V.shipTradeGoldPerMin(e.smallID()),cell:e=>S(e.value)}),H({id:`piracyGoldPerMin`,labelKey:`leaderboard.piracyGoldPerMin`,headerVisual:{kind:`icon`,icon:`warship`,superscript:{text:`/m`}},value:e=>V.piracyGoldPerMin(e.smallID()),cell:e=>S(e.value)}),H({id:`trainTradeGoldPerMin`,labelKey:`leaderboard.trainTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`factory`,superscript:{text:`/m`}},value:e=>V.trainTradeGoldPerMin(e.smallID()),cell:e=>S(e.value)}),H({id:`troops`,labelKey:`leaderboard.troops`,headerVisual:Xt,value:e=>e.troops(),cell:e=>x(e.value)}),H({id:`maxtroops`,labelKey:`leaderboard.maxtroops`,headerVisual:{...Xt,superscript:{icon:`max`}},headerAlign:`center`,value:(e,t)=>t.config().maxTroops(e),cell:e=>x(e.value)}),U(`cities`,`leaderboard.cities`,s.City,`city`),U(`ports`,`leaderboard.ports`,s.Port,`port`),U(`factories`,`leaderboard.factories`,s.Factory,`factory`),U(`silos`,`leaderboard.launchers`,s.MissileSilo,`missile-silo`),U(`sams`,`leaderboard.sams`,s.SAMLauncher,`sam-launcher`),U(`warships`,`leaderboard.warships`,s.Warship,`warship`),H({id:`allies`,labelKey:`leaderboard.allies`,headerVisual:{kind:`icon`,icon:`alliance`,color:`text-green-400`},widest:()=>[`88`],align:`center`,value:e=>e.allies().length,cell:e=>S(e.value)}),H({id:`betrayals`,labelKey:`leaderboard.betrayals`,headerVisual:{kind:`icon`,icon:`traitor`,color:`text-red-400`},widest:()=>[`88`],align:`center`,value:e=>e.betrayals(),cell:e=>S(e.value)})];function W(e){return Zt.filter(t=>t.kinds.includes(e))}function Qt(e){for(let t of e.playerViews()){if(!t.isAlive()){V.forget(t.smallID());continue}V.record(t.smallID(),{income:t.goldEarned(),trade:t.tradeGold(),train:t.trainGold(),piracy:t.piracyGold()},e.ticks())}}function $t(e,t,n){let r=new Map;for(let i of n)i.value!==void 0&&r.set(i.id,i.value(e,t));return r}new Map(Zt.map(e=>[e.id,e]));function en(e,t){if(e.length===0)return null;let n=Math.min(e.length-1,Math.max(0,Math.ceil(t.share*e.length)-1));return Math.max(t.min,Math.min(t.max,e[n]))}var tn=.5,G;function nn(e,t,n){return G===void 0&&(G=typeof OffscreenCanvas>`u`?null:new OffscreenCanvas(1,1).getContext(`2d`)),G===null?[...e].length*tn*n:(G.font=t,G.measureText(e).width)}var rn=300,an=50,on=600,sn=class{constructor(e){this.last=null,this.jumpTicks=e}next(e,t,n){let r=this.last;return this.last={sort:e,tick:t,speed:n},r!==null&&r.sort===e&&t>=r.tick&&t-r.tick<=this.jumpTicks*Math.max(n,r.speed)}forget(){this.last=null}},cn=class{constructor(){this.index=new Map,this.moves=new Map}note(e){let t=new Map;this.moves=new Map,e.forEach((e,n)=>{t.set(e,n);let r=this.index.get(e);r!==void 0&&r!==n&&this.moves.set(e,{from:r,to:n})}),this.index=t}take(){let e=this.moves;return this.moves=new Map,e}drop(){this.moves=new Map}forget(){this.index=new Map,this.moves=new Map}},ln=class{constructor(){this.history=[],this.trends=new Map}note(e,t){let n=t.ticks();if(this.history[this.history.length-1]?.tick===n)return;for(this.history.push({tick:n,ranks:e});this.history.length>1&&this.history[1].tick<=n-rn;)this.history.shift();this.trends=new Map;let[r]=this.history,i=this.history.filter(e=>e.tick>n-an);if(!(r.tick>n-rn||t.ticksSinceStart()<on))for(let[e,t]of r.ranks){let n=i.map(t=>t.ranks.get(e));n.every(e=>e!==void 0&&e<t)?this.trends.set(e,`up`):n.every(e=>e!==void 0&&e>t)&&this.trends.set(e,`down`)}}shown(e){return e.filter(e=>this.trends.has(e)).length*2>e.length?new Map:this.trends}forget(){this.history=[],this.trends=new Map}},un=24,dn=180,fn=4,pn=4,mn=7,hn=`[--stats-room:50dvh] [--stats-floor:1] max-lg:landscape:[--stats-room:calc(100dvh-(4.625rem+var(--game-health-offset,0px))*var(--hud-zoom,1))]`,gn=4,_n=3,vn={duration:160,easing:`cubic-bezier(0.22, 1, 0.36, 1)`},yn=3e3,bn=300,xn={up:`leaderboard.trend_up`,down:`leaderboard.trend_down`},Sn={player:`leaderboard.players_table`,team:`leaderboard.teams_table`},Cn=.8,wn=.95,Tn=`relative mt-1 text-xs md:text-[13px] text-white max-[360px]:[--stats-chip:0px] [--stats-name:min(var(--stats-name-fit,100px),100px)] lg:[--stats-name:min(var(--stats-name-fit,140px),140px)] 2xl:[--stats-name:var(--stats-name-fit,10rem)]`,En=5,Dn={few:{share:.99,min:72,max:153},many:{share:.9,min:72,max:120}},On=14,kn=500,An=7,jn=15,Mn=11,Nn=4,Pn=`[scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,Fn=`h-5.5 md:h-6 lg:h-6.5 border-b border-white/15 font-bold`,In=`min-w-0 whitespace-nowrap`,Ln=`flex h-full w-full items-center gap-0.5`,K=`px-0.75`,Rn=`group cursor-pointer pointer-fine:hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,zn={sorted:`text-white`,other:`text-white/85`},Bn=15,Vn=`shrink-0 transition-transform duration-120 motion-reduce:transition-none`,Hn=9,Un={start:{button:K,chevron:``},center:{button:`relative px-2.25`,chevron:`absolute end-0 top-1/2 -translate-y-1/2`},end:{button:K,chevron:`order-first`}},Wn={none:`rotate-90 opacity-0 pointer-fine:group-hover:opacity-60`,desc:`rotate-90 text-aquarius`,asc:`-rotate-90 text-aquarius`},Gn=`h-6 md:h-7 pb-px not-last:border-b not-last:border-white/5`,Kn={me:`bg-hud-held bg-linear-to-r from-malibu-blue/25 to-malibu-blue/25 hud-backdrop font-bold text-white`,mate:`font-bold text-white`,other:``},qn=`data-climbing:z-1 data-climbing:bg-hud-panel`,Jn=`data-climbing:bg-hud-panel`,Yn={me:`pointer-fine:hover:from-malibu-blue/35 pointer-fine:hover:to-malibu-blue/35`,mate:`pointer-fine:hover:bg-white/6`,other:`pointer-fine:hover:bg-white/6`},Xn=`border-s-2 border-aquarius`,Zn=`sticky z-2`,Qn=[`top-0`,`top-(--stats-row)`,`top-[calc(2*var(--stats-row))]`],$n=[`bottom-0`,`bottom-(--stats-row)`,`bottom-[calc(2*var(--stats-row))]`],er=`bg-hud-held hud-backdrop`,tr=`pointer-fine:hover:bg-linear-to-r pointer-fine:hover:from-white/6 pointer-fine:hover:to-white/6`,nr={bottom:`before:absolute before:inset-x-1 before:top-0 before:border-t before:border-dashed before:border-white/30`,top:`after:absolute after:inset-x-1 after:bottom-0 after:border-b after:border-dashed after:border-white/30`},rr=`flex min-w-0 items-center px-0.75 tabular-nums`,ir={start:`justify-start text-start`,center:`justify-center text-center`,end:`justify-end text-end`},ar={rank:`text-[11px] md:text-xs`,clan:`text-[11px]`,player:`md:text-sm`,team:`md:text-sm`},or=`font-medium text-white`,sr=`me-1 size-2 shrink-0 rounded-xs inset-ring inset-ring-black/40 max-[360px]:hidden`,cr=`relative ms-auto shrink-0 ps-1 text-[11px]`,lr=`text-white/65`,ur={rank:`text-white/65`,player:or,team:or},dr=`font-medium text-white/85`,fr=`text-white/45`,pr={attack:{icon:`sword`,tone:`text-red-400`,label:`leaderboard.mark_attacking_you`},traitor:{icon:`traitor`,tone:`text-orange-400`,label:`leaderboard.mark_traitor`},ally:{icon:`alliance`,tone:`text-green-400`,label:`leaderboard.mark_ally`},embargo:{icon:`embargo`,tone:`text-amber-400`,label:`leaderboard.mark_embargo`},offline:{icon:`disconnected`,tone:`text-white/50`,label:`leaderboard.mark_disconnected`}},mr=`ms-1 flex shrink-0`,hr=11,gr=`border-s border-white/8`,_r=`border-s border-white/12`,vr=`absolute inset-x-0.75 bottom-px md:bottom-0.5 h-[3px] overflow-hidden rounded-full bg-black/40 max-[360px]:hidden`,yr={ok:`bg-malibu-blue`,high:`bg-amber-400`,full:`bg-red-500`},br=`grid col-span-full h-0 overflow-hidden invisible`,xr=`flex flex-col px-0.75 font-bold tabular-nums whitespace-nowrap`,Sr=`me-px h-1 w-1.25 shrink-0 [&+span]:shrink-0`,Cr={up:`bg-green-400 [clip-path:polygon(50%_0,100%_100%,0_100%)]`,down:`bg-red-400 [clip-path:polygon(0_0,100%_0,50%_100%)]`},wr=`inline-flex items-baseline gap-px`,Tr=`w-3 text-[10px] font-bold leading-0 text-white/75`,Er=`-ms-1 text-white/75`;function Dr(e,n){let r=e.headerVisual;if(r===void 0)return t`<span>${i(e.labelKey)}</span>`;if(r.kind===`text`)return t`<span>${i(r.text)}</span>`;let a=r.superscript;return t`<span class=${wr}>
    <of-icon
      class=${r.color??d}
      name=${r.icon}
      size=${n}
    ></of-icon>
    ${a===void 0?d:`icon`in a?t`<of-icon
              class=${Er}
              name=${a.icon}
              size=${n-5}
            ></of-icon>`:t`<span class=${Tr}>${i(a.text)}</span>`}
  </span>`}function Or(e){let n=e>=wn?`full`:e>=Cn?`high`:`ok`;return t`<div
    class=${vr}
    aria-hidden="true"
    data-gauge
    data-gauge-level=${n}
  >
    <div
      class="h-full ${yr[n]}"
      style="width: ${e*100}%"
    ></div>
  </div>`}var q=class extends a{constructor(...e){super(...e),this.game=null,this.speed=1,this.visible=!1,this.short=!1,this.userSettings=new o,this.rows=[],this.pointerMovedAt=null,this.sortKey=null,this.sortOrder=`desc`,this.scrollOffsetPx=0,this.tip=null,this.rowHeightPx=un,this.viewportHeightPx=dn,this.sizes=null,this.sizedScroller=null,this.sizedRow=null,this.clock=new sn(bn),this.moves=new cn,this.trends=new ln,this.nameWidths=new Map,this.namesAscending=[],this.glides=new Set,this.latestGlide=new WeakMap,this.leaving=[],this.folding=new WeakSet}createRenderRoot(){return this}willUpdate(e){e.has(`visible`)&&!this.visible&&(this.tip=null,this.leaving=[]);let t=this.tip;t&&!this.visibleColumns().some(e=>e.id===t.column.id)&&(this.tip=null),e.has(`visible`)&&!this.visible&&this.clock.forget(),e.has(`visible`)&&!this.visible&&(this.pointerMovedAt=null),e.has(`visible`)&&this.visible&&(this.scrollOffsetPx=0,this.updateStats())}disconnectedCallback(){super.disconnectedCallback(),this.sizes?.disconnect(),this.sizes=null,this.sizedScroller=null,this.sizedRow=null}updated(){let e=this.querySelector(`.stats-table-scroll`);e instanceof HTMLElement&&(this.watchSizes(e),this.foldLeavingRows(e),this.glideMovedRows(e))}watchSizes(e){let t=e.querySelector(`.stats-table-row:not([data-leaving])`);if(typeof ResizeObserver>`u`){this.takeSizes(e,t);return}this.sizes??=new ResizeObserver(()=>{this.sizedScroller?.isConnected===!0&&this.takeSizes(this.sizedScroller,this.sizedRow?.isConnected===!0?this.sizedRow:null)}),e!==this.sizedScroller&&(this.sizedScroller!==null&&this.sizes.unobserve(this.sizedScroller),this.sizedScroller=e,this.sizes.observe(e)),t!==null&&this.sizedRow?.isConnected!==!0&&(this.sizedRow!==null&&this.sizes.unobserve(this.sizedRow),this.sizedRow=t,this.sizes.observe(t))}takeSizes(e,t){let n=t?.offsetHeight??0,r=e.clientHeight,i=!1;n>0&&n!==this.rowHeightPx&&(this.rowHeightPx=n,i=!0),r>0&&r!==this.viewportHeightPx&&(this.viewportHeightPx=r,i=!0),i&&this.requestUpdate()}glideMovedRows(e){let t=this.moves.take();if(t.size===0||!(`animate`in e)||g())return;let n=[...e.querySelectorAll(`.stats-table-row`)].flatMap(e=>{let n=t.get(e.dataset.key??``);return n===void 0?[]:[{row:e,...n}]}),r=this.scrollOffsetPx-this.rowHeightPx,i=this.scrollOffsetPx+this.viewportHeightPx;if(n.filter(({to:e})=>{let t=e*this.rowHeightPx;return t>=r&&t<i}).length>gn)return;let a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)).edge!==null;for(let{row:e,from:t,to:r}of n){if((e.hasAttribute(`data-me`)||e.hasAttribute(`data-near`))&&(a||this.outOfView(t)||this.outOfView(r)))continue;let n=Math.max(-3,Math.min(_n,t-r)),i=e.animate([{transform:`translateY(${n*this.rowHeightPx}px)`},{transform:`none`}],vn);e.toggleAttribute(`data-climbing`,r<t),this.glides.add(i),this.latestGlide.set(e,i);let o=()=>{this.glides.delete(i),this.latestGlide.get(e)===i&&e.removeAttribute(`data-climbing`)};i.finished.then(o,o)}}stopGlides(){for(let e of this.glides)e.cancel();this.glides.clear()}outOfView(e){let t=e*this.rowHeightPx;return t<this.scrollOffsetPx||t+this.rowHeightPx>this.scrollOffsetPx+this.viewportHeightPx}onScroll(e){this.scrollOffsetPx=e.target.scrollTop}refresh(){this.visible&&this.updateStats()}seeked(){this.clock.forget()}visibleColumns(){let e=this.userSettings.statsColumns(this.tableKind);return W(this.tableKind).filter(t=>!t.isHideable||e.includes(t.id))}setSort(e){this.sortKey===e?this.sortOrder=this.sortOrder===`asc`?`desc`:`asc`:(this.sortKey=e,this.sortOrder=`desc`),this.updateStats(!1)}tooltipId(){return`${this.tableKind}-column-tooltip`}hideTip(e){this.tip?.column.id===e.id&&(this.tip=null)}hideMouseTip(e){if(this.tip?.column.id!==e.id)return;this.tip=null;let t=document.activeElement;if(!(t instanceof HTMLElement)||!this.contains(t)||!t.matches(`:focus-visible`))return;let n=t.closest(`[role="columnheader"]`)?.dataset.column,r=this.visibleColumns().find(e=>e.id===n);r&&(this.tip={column:r,anchor:t,hint:!1})}onContextMenu(e){e.preventDefault();let t=e.target;!(t instanceof Element)||!t.closest(`.stats-table-header`)||this.dispatchEvent(new CustomEvent(`columns-menu`,{detail:{x:e.clientX,y:e.clientY,header:t.closest(`[role="columnheader"]`)},bubbles:!0}))}onListPointerMove(e){e.pointerType===`mouse`&&(this.pointerMovedAt=performance.now())}onListPointerLeave(){this.pointerMovedAt!==null&&(this.pointerMovedAt=null,this.updateStats())}holdingOrder(){return this.pointerMovedAt!==null&&performance.now()-this.pointerMovedAt<yn}inDrawnOrder(e){let t=this.rows.length,n=new Map(this.rows.map(({row:e},t)=>[e.key,t]));return e.sort((e,r)=>(n.get(e.row.key)??t)-(n.get(r.row.key)??t))}updateStats(e=this.holdingOrder()){if(this.game===null)return;let t=this.visibleColumns(),n=t.filter(e=>e.isOrderable);n.length>0&&!n.some(e=>e.id===this.sortKey)&&(this.sortKey=(n.find(e=>e.id===`tiles`)??n.find(e=>e.id!==`playerType`)??n[0]).id,this.sortOrder=`desc`);let r=this.sortKey,i=this.buildRows(this.game,t),a=this.sortOrder===`asc`?1:-1,o=this.rows,s=(n.length===0||r===null?i:i.sort((e,t)=>a*((e.values.get(r)??0)-(t.values.get(r)??0)))).map((e,t)=>({row:e,position:t+1}));this.rows=e?this.inDrawnOrder(s):s,this.measureNames(i);let c=this.clock.next(`${r} ${this.sortOrder}`,this.game.ticks(),this.speed);c||(this.stopGlides(),this.moves.forget(),this.trends.forget()),this.moves.note(this.rows.map(({row:e})=>e.key)),this.noteTrends(this.game),this.leaving=this.findLeavingRows(o,c),this.leaving.length>0&&this.moves.drop(),this.requestUpdate()}measureNames(e){let t=e=>e.alive===void 0?e.name:`${e.name} ${e.alive.total}/${e.alive.total}`,n=e.filter(e=>this.nameWidths.get(e.key)?.label!==t(e));if(n.length===0)return;let r=getComputedStyle(this).fontFamily||`sans-serif`,i=e=>`${kn} ${e}px ${r}`;for(let e of n){let n=e.alive===void 0?jn:Nn+nn(`${e.alive.total}/${e.alive.total}`,i(Mn),Mn);this.nameWidths.set(e.key,{label:t(e),width:nn(e.name,i(On),On)+n})}this.namesAscending=[...this.nameWidths.values()].map(({width:e})=>e).sort((e,t)=>e-t)}nameColumnWidth(e){let t=e.filter(e=>e.isHideable).length>=En,n=en(this.namesAscending,Dn[t?`many`:`few`]);return n===null?null:Math.ceil(n)+An}get rowsShown(){return Math.round(this.viewportHeightPx/this.rowHeightPx)}heldBlock(e){if(e<0)return{from:0,to:0,edge:null,apart:!1};let t=this.rowsShown,n=e>=t,r=n&&this.userSettings.leaderboardNeighbours(),i=r&&t>=pn?e-1:e,a=r&&t>=mn?Math.min(e+2,this.rows.length):e+1,o=i*this.rowHeightPx,s=a*this.rowHeightPx,c=null;return o<this.scrollOffsetPx?c=`top`:s>this.scrollOffsetPx+this.viewportHeightPx&&(c=`bottom`),{from:i,to:a,edge:c,apart:n}}noteTrends(e){this.trends.note(new Map(this.rows.map(({row:e,position:t})=>[e.key,t])),e)}shownTrends(e){return this.trends.shown(e.flatMap(e=>`placed`in e?[e.placed.row.key]:[]))}findLeavingRows(e,t){if(!t||g()||typeof Element.prototype.animate!=`function`)return[];let n=new Set(this.rows.map(({row:e})=>e.key)),r=Math.floor(this.scrollOffsetPx/this.rowHeightPx),i=(this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx,a=[],o=0;return e.forEach(({row:e,position:t},s)=>{n.has(e.key)||(s>=r&&s<i&&a.push({placed:{row:{...e,marks:void 0,troopFill:void 0,onClick:void 0},position:t,leaving:!0},at:s-o}),o++)}),o===0?this.leaving.filter(({placed:e})=>!n.has(e.row.key)):a}placeLeavingRows(e){let t=e=>`placed`in e&&!e.placed.leaving?e.index:-1;for(let{placed:n,at:r}of this.leaving){let i=e.findIndex(e=>t(e)===r),a=e.findIndex(e=>t(e)===r-1);if(i>=0)e.splice(i,0,{placed:n,index:r});else if(a>=0){let t=a+1;for(;t<e.length;t++){let n=e[t];if(!(`placed`in n)||!n.placed.leaving)break}e.splice(t,0,{placed:n,index:r})}}}foldLeavingRows(e){let t=new Set;for(let n of e.querySelectorAll(`[data-leaving]`)){let e=n.dataset.leaving;if(t.add(e),this.folding.has(n))continue;this.folding.add(n);let r=()=>{this.leaving=this.leaving.filter(({placed:t})=>t.row.key!==e),this.requestUpdate()};n.animate({height:`0px`,paddingBottom:`0px`,borderBottomWidth:`0px`,opacity:0},{duration:140,easing:`ease-in`,fill:`forwards`}).finished.then(r,r)}t.size<this.leaving.length&&(this.leaving=this.leaving.filter(({placed:e})=>t.has(e.row.key)))}renderHeaderCell(e,n){let r=i(e.labelKey),a=Dr(e,Bn),o=this.sortKey===e.id,s=e.headerAlign??e.align,c=`${Ln} ${ir[s]} ${zn[o?`sorted`:`other`]}`,l=Un[s];return t`
      <div
        class="stats-table-header-cell ${In} ${n>0?_r:``}"
        role="columnheader"
        aria-label=${e.isOrderable?d:r}
        data-column=${e.id}
        data-align=${s}
        ?data-rule=${n>0}
        aria-sort=${e.isOrderable?o?this.sortOrder===`asc`?`ascending`:`descending`:`none`:d}
        @pointerenter=${t=>{if(t.pointerType===`mouse`){let n=t.currentTarget;this.tip={column:e,anchor:n,hint:!0}}}}
        @pointerleave=${()=>this.hideMouseTip(e)}
        @contextmenu=${()=>this.hideMouseTip(e)}
      >
        ${e.isOrderable?t`<button
                type="button"
                class="${c} ${l.button} ${Rn}"
                aria-label=${r}
                aria-describedby=${this.tip?.column.id===e.id&&Vt[e.id]!==void 0?this.tooltipId():d}
                @mousedown=${e=>{e.preventDefault()}}
                @click=${()=>this.setSort(e.id)}
                @focus=${t=>{let n=t.currentTarget;n.matches(`:focus-visible`)&&(this.tip={column:e,anchor:n,hint:!1})}}
                @blur=${()=>this.hideTip(e)}
                @keydown=${M}
                @keyup=${M}
              >
                ${a}
                <of-icon
                  class="${Vn} ${l.chevron} ${Wn[o?this.sortOrder:`none`]}"
                  name="chevron-right"
                  size=${Hn}
                ></of-icon>
              </button>`:t`<span class="${c} ${K}">${a}</span>`}
      </div>
    `}renderCell(e,n,r,i,a,o,s,c,l,u=[]){let f=e.id===`clan`&&r===``,p=f||e.value!==void 0&&e.id!==`playerType`&&i===0,m=a===`other`?ur[e.id]??dr:``;p&&(m=fr);let h=e.id===`player`||e.id===`team`,g=c!==void 0;return t`
      <div
        class="stats-table-cell ${rr} ${g?`relative`:``} ${ir[e.align]} ${ar[e.id]??``} ${m} ${n>0?gr:``} ${n===0&&a===`me`?Xn:``}"
        role="cell"
        data-column=${e.id}
        data-align=${e.align}
        ?data-rule=${n>0}
        ?data-zero=${p}
      >
        ${h&&o!==void 0?t`<span
                class=${sr}
                style="background: ${o}"
                aria-hidden="true"
                data-chip
              ></span>`:d}
        ${g?Or(c):d}
        ${e.id===`rank`?this.renderTrend(l):d}
        <span
          class="min-w-0 truncate"
          dir=${h?`auto`:d}
          title=${h?r:d}
          >${f?`–`:r}</span
        >${u.map(e=>this.renderMark(e))}
        ${h&&s!==void 0?this.renderAlive(s):d}
      </div>
    `}renderAlive({count:e,total:n}){let r=i(`leaderboard.players_alive`);return t`<span
      class="${cr} ${e===0?fr:lr}"
      title="${r} ${e}/${n}"
      data-alive
      ?data-zero=${e===0}
      ><span class="sr-only">${r} </span>${e}/${n}</span
    >`}renderMark(e){let{icon:n,tone:r,label:a}=pr[e],o=i(a);return t`<span
      class="${mr} ${r}"
      role="img"
      aria-label=${o}
      title=${o}
      data-mark=${e}
      ><of-icon name=${n} size=${hr}></of-icon
    ></span>`}renderTrend(e){if(e===void 0)return d;let n=i(xn[e]);return t`<span
      class="${Sr} ${Cr[e]}"
      role="img"
      aria-label=${n}
      title=${n}
      data-trend=${e}
    ></span>`}renderRow(e,n,{row:r,position:i,leaving:a=!1},o,s,c){let l=r.pinned?`me`:r.emphasized?`mate`:`other`,u=n.some(e=>e.id===`troops`)?`troops`:`maxtroops`,f=!a&&o>=s.from&&o<s.to,p=f&&!r.pinned,m=p&&s.edge!==null,h=s.edge===`bottom`?s.from:s.to-1,g=f&&s.apart&&o===h?s.edge:null;return t`
      <div
        class="stats-table-row grid col-span-full ${Gn} ${f?Jn:qn} ${Kn[l]} ${f?`${Zn} ${Qn[o-s.from]} ${$n[s.to-1-o]}`:``} ${m?er:``} ${g===null?``:nr[g]} ${r.onClick?`cursor-pointer ${m?tr:Yn[l]}`:``} ${a?`overflow-hidden`:``}"
        style="grid-template-columns: subgrid; grid-column: 1 / -1;"
        role="row"
        aria-rowindex=${a?d:i+1}
        aria-hidden=${a?`true`:d}
        data-leaving=${a?r.key:d}
        translate="no"
        data-key=${r.key}
        ?data-me=${l===`me`}
        ?data-mate=${l===`mate`}
        ?data-near=${p}
        ?data-gap=${g!==null}
        @click=${r.onClick??d}
      >
        ${k(n,e=>e.id,(t,n)=>{let o=r.values.get(t.id)??0;return this.renderCell(t,n,a&&t.id===`rank`?``:t.cell({...r,position:i,value:o},e),o,l,r.color,r.alive,t.id===u?r.troopFill:void 0,c,t.id===`player`?r.marks:void 0)})}
        <div aria-hidden="true"></div>
      </div>
    `}render(){let e=this.game;if(!this.visible||e===null)return t``;let n=this.visibleColumns(),r=Math.max(0,Math.floor(this.scrollOffsetPx/this.rowHeightPx)-fn),a=Math.min(this.rows.length,Math.ceil((this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx)+fn),o=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)),s=this.userSettings.leaderboardRows(),c=[],l=0,u=e=>{e>l&&c.push({spacer:(e-l)*this.rowHeightPx,from:l})},f=e=>{u(e),c.push({placed:this.rows[e],index:e}),l=e+1};for(let e=o.from;e<o.to;e++)e<r&&f(e);for(let e=r;e<a;e++)f(e);for(let e=o.from;e<o.to;e++)e>=a&&f(e);u(this.rows.length);let p=this.shownTrends(c);this.placeLeavingRows(c);let m=[...n.map(e=>e.width),`minmax(0px, max-content)`].join(` `),h=this.nameColumnWidth(n);return t`
      <div
        class="stats-table ${Tn}"
        style=${h===null?d:`--stats-name-fit: ${h}px`}
        data-name-fit=${h??d}
      >
        <!-- The room a host leaves at the table's end for a button over the
             header row (--stats-end-track) is kept outside the sideways
             scroll: it stays at the visible end, over no column. -->
        <div
          class="overflow-x-auto me-(--stats-end-track) ${Pn}"
          @contextmenu=${this.onContextMenu}
        >
          <div
            class="stats-table-content grid w-max min-w-full"
            style="grid-template-columns: ${m};"
            role="table"
            aria-label=${i(Sn[this.tableKind])}
            aria-rowcount=${this.rows.length+1}
          >
            <div
              class="stats-table-header grid col-span-full ${Fn}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              role="row"
              aria-rowindex="1"
            >
              ${k(n,e=>e.id,(e,t)=>this.renderHeaderCell(e,t))}
            </div>

            <div
              class=${br}
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              aria-hidden="true"
              data-sizer
            >
              ${n.map((e,n)=>t`<div
                    class="${xr} ${n>0?gr:``}"
                  >
                    ${e.widest().map(e=>t`<span>${e}</span>`)}
                  </div>`)}
            </div>

            <div
              class="stats-table-scroll stats-rows grid col-span-full overflow-y-scroll overflow-x-hidden [overflow-anchor:none] ${Pn} ${this.short?`[--stats-max-rows:5]`:``} ${s===null?``:hn}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;${s===null?``:` --stats-rows: ${s};`}"
              data-rows=${s??d}
              role="rowgroup"
              @scroll=${this.onScroll}
              @pointerenter=${this.onListPointerMove}
              @pointermove=${this.onListPointerMove}
              @pointerleave=${this.onListPointerLeave}
            >
              ${k(c,e=>`spacer`in e?`spacer-${e.from}`:`${e.placed.leaving?`leaving`:`row`}-${e.placed.row.key}`,r=>`spacer`in r?t`<div
                        class="stats-table-spacer col-span-full"
                        style="height: ${r.spacer}px"
                        aria-hidden="true"
                      ></div>`:this.renderRow(e,n,r.placed,r.index,o,r.placed.leaving?void 0:p.get(r.placed.row.key)))}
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
    `}};n([m({type:Boolean})],q.prototype,`visible`,void 0),n([m({type:Boolean})],q.prototype,`short`,void 0),n([f()],q.prototype,`sortKey`,void 0),n([f()],q.prototype,`sortOrder`,void 0),n([f()],q.prototype,`scrollOffsetPx`,void 0),n([f()],q.prototype,`tip`,void 0);var kr=`group ms-auto grid h-6 shrink-0 self-start place-items-center rounded-md px-2 text-[11px] leading-4 tabular-nums text-white/70 cursor-copy select-all transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Ar=`col-start-1 row-start-1 transition-opacity duration-150 motion-reduce:transition-none group-data-copied:opacity-0`,jr=`col-start-1 row-start-1 inline-flex items-center gap-1 font-semibold text-aquarius opacity-0 group-data-copied:animate-hud-copied motion-reduce:group-data-copied:animate-hud-copied-swap`;function Mr(e,n=``){return t`
    <button
      type="button"
      class="${kr} ${n}"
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
      <span class=${Ar}>${e}</span>
      <span class=${jr}>
        <of-icon name="check" size="12"></of-icon>
        ${i(`common.copied`)}
      </span>
    </button>
    <span class="sr-only" role="status" data-game-id-status></span>
  `}var Nr=`fixed left-(--menu-x) top-(--menu-y) z-9500 hud-modal rounded-xl p-1 flex flex-col w-max max-w-[calc(100vw/var(--hud-zoom,1)-1rem)] max-h-[calc(100dvh/var(--hud-zoom,1)-1rem)] text-white whitespace-nowrap animate-hud-rise motion-reduce:animate-none hud-sheet:inset-x-0 hud-sheet:top-auto hud-sheet:bottom-0 hud-sheet:w-auto hud-sheet:max-w-none hud-sheet:max-h-[calc(85dvh/var(--hud-zoom,1))] hud-sheet:rounded-b-none hud-sheet:pb-[calc(0.25rem+env(safe-area-inset-bottom))] hud-sheet:pl-[calc(0.25rem+env(safe-area-inset-left))] hud-sheet:pr-[calc(0.25rem+env(safe-area-inset-right))]`,Pr=`fixed inset-0 z-9500 hidden bg-black/50 hud-sheet:block`,Fr=`flex shrink-0 items-center gap-2 ps-2`,Ir=`min-h-0 overflow-y-auto overscroll-contain`,Lr=`not-first:mt-1 not-first:border-t not-first:border-white/12`,Rr=`px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-aquarius`,zr=`grid grid-cols-[repeat(2,minmax(0,auto))] gap-x-1 hud-sheet:flex hud-sheet:flex-wrap hud-sheet:landscape:block hud-sheet:landscape:columns-3`,Br=`flex min-w-0 flex-col hud-sheet:grow hud-sheet:basis-0 hud-sheet:min-w-min hud-sheet:landscape:break-inside-avoid`,Vr=`col-span-2 grid grid-cols-subgrid hud-sheet:flex hud-sheet:w-full hud-sheet:flex-wrap hud-sheet:gap-x-1 hud-sheet:[&>label]:grow hud-sheet:[&>label]:basis-0 hud-sheet:[&>label]:min-w-min hud-sheet:landscape:break-inside-avoid`,Hr=`col-span-full px-2 pt-1.5 pb-0.5 text-[11px] leading-4 font-semibold uppercase tracking-[0.08em] text-white/45 hud-sheet:w-full`,Ur=`relative flex h-7 cursor-pointer items-center gap-2 rounded-lg px-2 text-[13px] text-white/70 transition-colors hover:bg-white/10 active:bg-white/15 has-checked:text-white has-disabled:cursor-default has-disabled:opacity-60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-aquarius hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,Wr=`flex w-8 shrink-0 items-center justify-end`,J=16,Gr=`min-w-0 flex-1 truncate hud-sheet:whitespace-normal`,Kr=`ms-2 shrink-0 text-aquarius invisible peer-checked:visible`,qr=`col-span-2 flex min-w-0 flex-col hud-sheet:w-full hud-sheet:landscape:break-inside-avoid`,Jr=`flex h-7 items-center gap-2 rounded-lg px-2 text-[13px] text-white hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,Yr=`ms-auto flex shrink-0 items-center`,Xr=`grid size-6 hud-sheet:size-9 place-items-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15 disabled:pointer-events-none disabled:opacity-35`,Zr=`min-w-10 rounded-sm px-1 text-center font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-aquarius`,Qr=`ms-2 shrink-0`,Y=[null,...Array.from({length:8},(e,t)=>3+t)],$r=`mt-1 hidden max-sm:side-bar:flex shrink-0 items-center gap-2 border-t border-white/12 pt-1 ps-2`,ei=`text-[11px] text-white/55`,X=8,ti=[[{title:`leaderboard.group_identity`,columns:[`clan`,`playerType`]}],[{title:`leaderboard.group_economy`,columns:[`tiles`,`gold`,`goldIncomePerMin`,`shipTradeGoldPerMin`,`piracyGoldPerMin`,`trainTradeGoldPerMin`]},{title:`leaderboard.group_units`,columns:[`cities`,`ports`,`factories`,`silos`,`sams`,`warships`]}],[{title:`leaderboard.group_military`,columns:[`troops`,`maxtroops`]}],[{title:`leaderboard.group_diplomacy`,columns:[`allies`,`betrayals`]}]],ni=new Set(ti.flat().flatMap(e=>e.columns)),Z=class extends a{constructor(...e){super(...e),this.tables=[],this.gameId=``,this.open=!1,this.anchor=null,this.menuButton=null,this.returnFocus=null,this.returnRow=null,this.closedByHeaderPress=!1,this.portal=null,this.menuResize=typeof ResizeObserver>`u`?null:new ResizeObserver(([e])=>{this.anchor!==null&&this.place(e.target,this.anchor)}),this.userSettings=new o,this.onDocumentPointerDown=e=>{this.closedByHeaderPress=!1;let t=e.target;if(!this.open||this.portal?.contains(t))return;let n=t instanceof Element?t:null;if(n?.closest(`[data-column-menu-button]`))return;let r=n!==null&&n.closest(`.stats-table-header`)!==null;if(e.button===2&&r){e.preventDefault();return}this.closedByHeaderPress=r,this.close()},this.onDocumentPointerUp=()=>{this.closedByHeaderPress=!1},this.onFocusOut=e=>{let t=e.relatedTarget;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.close()},this.onKeyDown=e=>{e.key===`Escape`&&(e.stopPropagation(),this.closeAndReturnFocus())},this.onViewportChange=e=>{let t=e.target;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.renderPortal()},this.onRowsKeyDown=e=>{let t=this.rowStep(),n={ArrowUp:t+1,ArrowRight:t+1,ArrowDown:t-1,ArrowLeft:t-1,Home:0,End:Y.length-1}[e.key];n!==void 0&&(e.preventDefault(),e.stopPropagation(),this.setRowStep(n))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.addEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.addEventListener(`resize`,this.onViewportChange),window.addEventListener(`scroll`,this.onViewportChange,!0)}disconnectedCallback(){document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.removeEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.removeEventListener(`resize`,this.onViewportChange),window.removeEventListener(`scroll`,this.onViewportChange,!0),this.close(),this.removePortal(),super.disconnectedCallback()}updated(e){this.renderPortal(),e.has(`open`)&&this.open&&this.portal?.querySelector(this.returnFocus===null?`[data-column-menu]`:this.returnRow===null?`[data-rows-value], input:enabled`:`[data-column-section] input:enabled`)?.focus()}openFrom(e){if(this.open){this.closeAndReturnFocus();return}this.show(e,e)}toggleAt(e,t,n=null){if(this.closedByHeaderPress){this.closedByHeaderPress=!1;return}if(this.open){this.close();return}this.show({x:e,y:t},n)}show(e,t){let n=document.activeElement;this.returnFocus=n instanceof HTMLElement&&n.matches(`:focus-visible`)&&t!==null&&t.contains(n)?n:null,this.returnRow=this.returnFocus?.closest(`.stats-table-header`)??null,this.anchor=e,this.menuButton=this.getRootNode().querySelector(`[data-column-menu-button]`),this.menuButton?.setAttribute(`aria-expanded`,`true`),this.open=!0}close(){this.menuButton?.setAttribute(`aria-expanded`,`false`),this.menuButton=null,this.anchor=null,this.returnFocus=null,this.returnRow=null,this.open=!1}closeAndReturnFocus(){let e=this.focusToReturn();this.close(),e?.focus()}focusToReturn(){let e=this.returnFocus;return e===null||e.isConnected?e:(this.returnRow?.isConnected?this.returnRow:null)?.querySelector(`button`)??this.menuButton}toggle(e,t){let n=this.userSettings.statsColumns(e),r=n.includes(t);if(r&&n.length===1)return;let i=W(e).map(e=>e.id).filter(e=>e===t?!r:n.includes(e));this.userSettings.setStatsColumns(e,i),this.changed()}changed(){this.requestUpdate(),this.dispatchEvent(new Event(`columns-changed`,{bubbles:!0,composed:!0}))}rowStep(){return Y.indexOf(this.userSettings.leaderboardRows())}setRowStep(e){let t=Math.max(0,Math.min(Y.length-1,e));t!==this.rowStep()&&(this.userSettings.setLeaderboardRows(Y[t]),this.changed())}keepSpaceForGame(e){e.target.matches(`:focus-visible`)||this.portal?.querySelector(`[data-column-menu]`)?.focus()}renderRowSettings(){let e=i(`leaderboard.group_rows`),n=i(`leaderboard.rows`),r=i(`leaderboard.fewer_rows`),a=i(`leaderboard.more_rows`),o=i(`leaderboard.show_neighbours`),s=this.rowStep(),c=Y[s],l=c===null?i(`leaderboard.rows_auto`):`${c}`,u=this.userSettings.leaderboardNeighbours();return t`
      <div class=${Lr} role="group" aria-label=${e} data-row-settings>
        <div class=${zr}>
          <div class=${qr}>
            <div class=${Hr} aria-hidden="true">${e}</div>
            <div class=${Jr} data-rows-setting>
              <span class=${Wr} aria-hidden="true">
                <of-icon name="leaderboard" size=${J}></of-icon>
              </span>
              <span class=${Gr} id="leaderboard-rows-label">${n}</span>
              <span class=${Yr}>
                <button
                  type="button"
                  class=${Xr}
                  tabindex="-1"
                  aria-label=${r}
                  title=${r}
                  ?disabled=${s===0}
                  data-rows-step="-1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(s-1)}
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
                  aria-valuenow=${c??d}
                  aria-valuetext=${l}
                  data-rows-value=${c??`auto`}
                  @keydown=${this.onRowsKeyDown}
                  >${l}</span
                >
                <button
                  type="button"
                  class=${Xr}
                  tabindex="-1"
                  aria-label=${a}
                  title=${a}
                  ?disabled=${s===Y.length-1}
                  data-rows-step="1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(s+1)}
                >
                  <of-icon name="plus" size="14"></of-icon>
                </button>
              </span>
            </div>
            <label class=${Ur} data-neighbours-setting>
              <input
                type="checkbox"
                role="switch"
                class="peer sr-only"
                .checked=${u}
                @change=${e=>{this.userSettings.setLeaderboardNeighbours(!u),this.changed(),this.keepSpaceForGame(e)}}
              />
              <span class=${Wr} aria-hidden="true">
                <of-icon name="focus" size=${J}></of-icon>
              </span>
              <span class=${Gr} title=${o}>${o}</span>
              <span class=${Qr} aria-hidden="true"
                >${Ne(u)}</span
              >
            </label>
          </div>
        </div>
      </div>
    `}renderSection(e){let n=this.userSettings.statsColumns(e),r=W(e).filter(e=>e.isHideable),a=i(Sn[e]),o=ti.map((e,t)=>e.map((e,n)=>({title:e.title,columns:r.filter(r=>e.columns.includes(r.id)||t===0&&n===0&&!ni.has(r.id))})).filter(e=>e.columns.length>0)).filter(e=>e.length>0);return t`
      <div
        class=${Lr}
        role="group"
        aria-label=${a}
        data-column-section=${e}
      >
        ${this.tables.length>1?t`<div class=${Rr} aria-hidden="true">${a}</div>`:d}
        <div class=${zr}>
          ${o.map(t=>t.map(r=>this.renderGroup(e,r,n,t.length===1)))}
        </div>
      </div>
    `}renderGroup(e,n,r,a){let o=i(n.title);return t`
      <div class=${a?Vr:Br} role="group" aria-label=${o}>
        <div class=${Hr} aria-hidden="true">${o}</div>
        ${n.columns.map(t=>this.renderItem(e,t,r))}
      </div>
    `}renderItem(e,n,r){let a=r.includes(n.id),o=i(n.labelKey);return t`
      <label class=${Ur} data-column=${n.id}>
        <input
          type="checkbox"
          class="peer sr-only"
          .checked=${a}
          ?disabled=${a&&r.length===1}
          @change=${t=>{this.toggle(e,n.id),this.keepSpaceForGame(t)}}
        />
        <span class=${Wr} aria-hidden="true">
          ${n.menuIcon===void 0?Dr(n,J):t`<of-icon
                  name=${n.menuIcon}
                  size=${J}
                ></of-icon>`}
        </span>
        <span class=${Gr} title=${o}>${o}</span>
        <of-icon class=${Kr} name="check" size="14"></of-icon>
      </label>
    `}renderPortal(){let e=this.anchor;if(!this.open||e===null||!this.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),this.portal.className=`column-picker-portal`,document.body.appendChild(this.portal));let n=i(`leaderboard.settings`),r=i(`common.close`);l(t`
        <!--
          Closed once the press ends, not as it starts: gone any sooner, the
          release and a right-click's context menu would land on the map.
          Until then the press keeps focus in the menu.
        -->
        <div
          class=${Pr}
          data-column-scrim
          @pointerdown=${e=>e.preventDefault()}
          @click=${()=>this.close()}
          @contextmenu=${e=>{e.preventDefault(),this.close()}}
        ></div>
        <div
          class="column-picker-popover ${Nr}"
          role="dialog"
          aria-label=${n}
          tabindex="-1"
          data-column-menu
          @keydown=${this.onKeyDown}
          @focusout=${this.onFocusOut}
        >
          <div class=${Fr}>
            <span class="${D} hud-caps">${n}</span>
            <button
              type="button"
              class="${Te} ms-auto"
              aria-label=${r}
              title=${r}
              @mousedown=${e=>e.preventDefault()}
              @keydown=${M}
              @keyup=${M}
              @click=${()=>this.closeAndReturnFocus()}
            >
              <of-icon name="close" size="14"></of-icon>
            </button>
          </div>
          <div class=${Ir}>
            ${this.renderRowSettings()}
            <!--
              Keyed: the player table opens above the team table when the
              spawn phase ends, and a focused box must stay its table's.
            -->
            ${k(this.tables,e=>e,e=>this.renderSection(e))}
          </div>
          ${this.gameId?t`
                  <div class=${$r} data-menu-game-id>
                    <span class=${ei} aria-hidden="true">
                      ${i(`help_modal.game_id_tooltip`)}
                    </span>
                    ${Mr(this.gameId)}
                  </div>
                `:d}
        </div>
      `,this.portal);let a=this.portal.lastElementChild;xe(this.portal,this.parentElement),this.place(a,e),this.menuResize?.observe(a)}place(e,t){let{width:n,height:r}=e.getBoundingClientRect(),i,a,o;if(t instanceof HTMLElement){let e=t.getBoundingClientRect();i=e.left,a=e.bottom+4,o=e.top-4-r}else i=t.x,a=t.y,o=t.y-r;let s=window.innerWidth-X-n,c=window.innerHeight-X-r,l=a>c&&o>=X?o:a,u=e.currentCSSZoom??1,d=Math.max(X,Math.min(i,s))/u,f=Math.max(X,Math.min(l,c))/u;e.style.setProperty(`--menu-x`,`${d}px`),e.style.setProperty(`--menu-y`,`${f}px`)}removePortal(){this.menuResize?.disconnect(),this.portal?.remove(),this.portal=null}render(){return null}};n([m({attribute:!1})],Z.prototype,`tables`,void 0),n([m({attribute:!1})],Z.prototype,`gameId`,void 0),n([f()],Z.prototype,`open`,void 0),Z=n([v(`column-picker`)],Z);var ri=class extends q{constructor(...e){super(...e),this.eventBus=null,this.tableKind=`player`}refresh(){this.game!==null&&Qt(this.game),super.refresh()}buildRows(e,t){let n=e.myPlayer(),r=new Set((n?.incomingAttacks()??[]).filter(e=>!e.retreating).map(e=>e.attackerID)),i=t.some(e=>e.id===`troops`||e.id===`maxtroops`);return e.playerViews().filter(e=>e.isAlive()).map(a=>{let o=$t(a,e,t);return{key:a.id(),name:a.name(),clanTag:a.clanTag(),color:a.territoryColor().toRgbString(),values:o,emphasized:n!==null&&(a===n||a.isOnSameTeam(n)),pinned:a===n,marks:this.marks(a,n,r),troopFill:i?this.troopFill(a,e,o):void 0,onClick:()=>{this.eventBus!==null&&this.eventBus.emit(new ke(a))}}})}troopFill(e,t,n){let r=n.get(`troops`)??e.troops(),i=n.get(`maxtroops`)??t.config().maxTroops(e);return Math.min(1,r/Math.max(i,1))}marks(e,t,n){if(e===t)return[];let r=[];return n.has(e.smallID())&&r.push(`attack`),e.isTraitor()&&r.push(`traitor`),t?.isAlive()&&(e.isAlliedWith(t)?r.push(`ally`):e.hasEmbargoAgainst(t)&&r.push(`embargo`)),e.isDisconnected()&&r.push(`offline`),r.slice(0,2)}};ri=n([v(`player-stats`)],ri);var ii={cycle:`cycle`,real:`clock`,day:`sun`,night:`moon`},ai=class extends a{constructor(...e){super(...e),this.mode=Pe()}createRenderRoot(){return this}pick(e){this.mode=e,Le(e)}render(){return t`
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
          ${je.map(e=>t`
              <button
                type="button"
                role="radio"
                class="sn-daynight-key"
                aria-checked=${this.mode===e?`true`:`false`}
                @click=${()=>this.pick(e)}
              >
                <of-icon name=${ii[e]} size="16"></of-icon>
                <span>${i(`sovnation.day_night_${e}`)}</span>
              </button>
            `)}
        </div>
      </div>
    `}};n([f()],ai.prototype,`mode`,void 0),ai=n([v(`sov-day-night`)],ai);function oi(t){let n=t.config().gameConfig();return n.gameType===e.Singleplayer&&n.tutorial!==!0&&n.gameMap!==`Custom`&&!t.config().isReplay()}async function si(e){let t=await e.worker.snapshot(oe.gitCommit()),n=e.config().gameConfig().gameMap;return{snapshot:t,meta:{name:ci(me(n)??n,new Date),map:n,tick:e.ticks()}}}function ci(e,t){let n=e=>String(e).padStart(2,`0`),r=`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`,i=`${n(t.getHours())}:${n(t.getMinutes())}`;return`${e.slice(0,47)} ${r} ${i}`}var li=`flex min-h-12 w-full items-center gap-3 rounded-lg px-2 py-1 text-start transition-colors disabled:opacity-60 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Q=`${li} text-white hover:bg-white/6 active:bg-white/10`,ui=`${li} text-red-400 hover:bg-red-500/15 active:bg-red-500/25`,di=class{constructor(e=!0,t=!1,n=!1){this.isVisible=e,this.shouldPause=t,this.isPaused=n}};function fi(){try{return oe.env()===be.Dev}catch{return!1}}var $=class extends a{constructor(...e){super(...e),this.isVisible=!1,this.alternateView=!1,this.shouldPause=!1,this.wasPausedWhenOpened=!1,this.gameConfig=null,this.mapNationCount=null,this.game=null,this.saveStatus=null,this.isDesktopQuery=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(min-width: 640px)`):null,this.handleMediaChange=()=>{this.isAnimating=!1;let e=this.renderRoot?.querySelector(`details[data-game-modifiers]`);if(e){e.classList.remove(`is-closing`),e.open=this.isDesktop;let t=e.querySelector(`.details-grid-wrapper`);t&&(t.style.transition=`none`,t.style.gridTemplateRows=``,t.offsetHeight,t.style.transition=``)}this.requestUpdate()},this.handleOutsideClick=e=>{this.isVisible&&this.modalOverlay&&e.target===this.modalOverlay&&this.closeModal()},this.handleKeyDown=e=>{this.isVisible&&e.key===`Escape`&&this.closeModal()},this.isAnimating=!1,this.onSummaryClick=e=>{let t=e.currentTarget?.closest(`details`);if(!t||this.isAnimating){e.preventDefault();return}!t.open||g()||(e.preventDefault(),this.isAnimating=!0,t.classList.add(`is-closing`))},this.onTransitionEnd=e=>{if(e.propertyName!==`grid-template-rows`)return;let t=e.currentTarget.closest(`details`);t?.classList.contains(`is-closing`)&&(t.classList.remove(`is-closing`),t.open=this.isDesktop),this.isAnimating=!1}}init(){this.eventBus.on(E,e=>{this.alternateView=e.alternateView,this.requestUpdate()}),this.eventBus.on(di,e=>{let t=document.getElementById(`game-settings`);e.isVisible&&t?.isGraphicsPanelOpen?.()||(this.isVisible=e.isVisible,this.shouldPause=e.shouldPause,this.wasPausedWhenOpened=e.isPaused,this.saveStatus!==`saving`&&(this.saveStatus=null),this.pauseGame(!0))})}get isDesktop(){return this.isDesktopQuery?.matches??!0}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`click`,this.handleOutsideClick,!0),window.addEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){window.removeEventListener(`click`,this.handleOutsideClick,!0),window.removeEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.removeEventListener(`change`,this.handleMediaChange),super.disconnectedCallback()}get open(){return this.isVisible}openModal(){this.isVisible=!0,this.requestUpdate()}closeModal({keepPause:e=!1}={}){this.isVisible&&Oe(this.querySelector(`.hud-modal`)),this.isVisible=!1,this.requestUpdate(),e||this.pauseGame(!1)}pauseGame(e){e?c.gameplayStop():this.wasPausedWhenOpened||c.gameplayStart(),this.shouldPause&&!this.wasPausedWhenOpened&&this.eventBus.emit(new we(e))}onTerrainButtonClick(){this.alternateView=!this.alternateView,this.eventBus.emit(new E(this.alternateView)),this.requestUpdate()}onOpenSettingsButtonClick(){let e=document.getElementById(`game-settings`);if(e===null||typeof e.open!=`function`){console.warn(`In-game settings modal (#game-settings) not found`);return}this.closeModal({keepPause:!0}),e.open({tab:`gameplay`,onReturn:()=>this.openModal()})}onRenderDebugGuiButtonClick(){this.eventBus.emit(new Fe),this.closeModal()}onOpenGraphicsButtonClick(){document.getElementById(`game-settings`)?.openGraphicsPanel(()=>this.openModal())&&this.closeModal({keepPause:!0})}canSave(){return this.game!==null&&oi(this.game)}savesToAccount(){return h(_()?.response??!1)}async onSaveButtonClick(){let e=this.game;if(!(e===null||this.saveStatus===`saving`)){this.saveStatus=`saving`;try{let{snapshot:t,meta:n}=await si(e),r=this.savesToAccount()?await ce(t,n):await de.save(t,n);this.saveStatus=typeof r==`string`?r:`saved`}catch(e){console.warn(`Failed to save the game`,e),this.saveStatus=`request_failed`}}}renderSaveRow(){if(!this.canSave())return null;let e=this.saveStatus,n=i(e===null?this.savesToAccount()?`saved_games.save_desc`:`saved_games.save_desc_local`:`saved_games.save_status.${e}`);return t`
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
            ${n}
          </div>
        </div>
      </button>
    `}onExitButtonClick(){ae()}renderHeaderBadges(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return null;let n=this.visibleAt;return t`
      <div
        class="flex flex-wrap items-center gap-2 px-2 pt-1"
        data-header-badges
      >
        <span class="border rounded-md ${he}"
          >${pe(e)}</span
        >
        <span class="border rounded-md ${le}"
          >${ge(e.gameType,n)}</span
        >
      </div>
    `}getModifierData(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return{c:null,settings:[],cheats:[],hasModifiers:!1,isSplitView:!1};let t=ie(e,this.mapNationCount),n=(e.disabledUnits?.length??0)>0,r=fe(e),i=r.length>0;return{c:e,settings:t,cheats:r,hasModifiers:t.length>0||n||i,isSplitView:n||i||t.length>=5}}renderMobileSummary(e){return t`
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
        <of-icon
          name="chevron-right"
          size="12"
          class="text-white/55 transition-transform duration-120 rotate-180 group-open:rotate-90 group-[.is-closing]:rotate-180"
        ></of-icon>
      </summary>
    `}renderAccordionStyles(){return t`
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
    `}renderModifierContent(e,n,r){let a=i(`public_lobby.custom_default_settings`);return t`
      <div class="flex flex-col gap-3 ${r?``:`pt-2 sm:pt-0`}">
        <div>
          <div
            class="${r?``:`hidden sm:block `}mb-1 px-2 ${D}"
          >
            ${i(`user_setting.modifiers`)}
          </div>
          ${n.length>0?t`<div
                  class="flex flex-wrap gap-1.5 px-2"
                  data-modifier-tags
                >
                  ${n.map(e=>t`<span class=${ve}
                        >${ye(e)}</span
                      >`)}
                </div>`:t`<div
                  class="px-2 text-sm text-white/70"
                  data-standard-settings
                >
                  ${a}
                </div>`}
        </div>
        ${y(e,`px-2`,`flat`)}
        ${re(e,`px-2`,`flat`)}
      </div>
    `}renderModifiers(){let{c:e,settings:n,cheats:r,hasModifiers:i,isSplitView:a}=this.getModifierData();if(!i||e===null)return null;if(!a)return t`
        <div data-game-modifiers>
          ${this.renderModifierContent(e,n,!0)}
        </div>
      `;let o=n.length+(e.disabledUnits?.length??0)+r.length;return t`
      ${this.renderAccordionStyles()}
      <details class="group" data-game-modifiers ?open=${this.isDesktop}>
        ${this.renderMobileSummary(o)}
        <div
          class="details-grid-wrapper"
          @transitionend=${this.onTransitionEnd}
          @transitioncancel=${this.onTransitionEnd}
        >
          <div class="details-grid-inner">
            ${this.renderModifierContent(e,n,!1)}
          </div>
        </div>
      </details>
    `}renderGameInfo(e){let n=this.renderHeaderBadges(),r=this.renderModifiers();return n===null&&r===null?null:t`
      <div
        class="mt-2 flex flex-col gap-3 border-t border-white/10 pt-2 ${e?`sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:border-t-0 sm:border-e sm:pe-6 sm:pt-0`:``}"
      >
        ${n} ${r}
      </div>
    `}renderTopActions(){return t`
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
    `}renderBottomActions(){return t`
      ${fi()?this.renderDevTools():d}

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
    `}renderDevTools(){return t`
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
    `}render(){if(!this.isVisible)return null;let{isSplitView:e}=this.getModifierData();return t`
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
    `}};n([f()],$.prototype,`isVisible`,void 0),n([f()],$.prototype,`alternateView`,void 0),n([b(`.modal-overlay`)],$.prototype,`modalOverlay`,void 0),n([m({type:Boolean})],$.prototype,`shouldPause`,void 0),n([m({type:Boolean})],$.prototype,`wasPausedWhenOpened`,void 0),n([m({attribute:!1})],$.prototype,`gameConfig`,void 0),n([m({attribute:!1})],$.prototype,`mapNationCount`,void 0),n([m({type:Number})],$.prototype,`visibleAt`,void 0),n([m({attribute:!1})],$.prototype,`game`,void 0),n([f()],$.prototype,`saveStatus`,void 0),$=n([v(`settings-modal`)],$);export{Ue as _,Mr as a,R as c,Xe as d,M as f,Ge as g,A as h,si as i,Qe as l,Ke as m,di as n,q as o,qe as p,oi as r,V as s,$ as t,Ze as u};