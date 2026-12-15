import{$r as e,Co as t,Eo as n,Go as r,Jr as i,Ko as a,Kr as o,Oo as s,Qr as c,So as l,Su as u,Xr as d,Yr as f,Zr as p,_o as m,as as h,bo as g,br as ee,cs as _,ei as te,el as v,en as ne,fs as y,go as b,gu as re,ht as ie,ju as x,kc as ae,ls as oe,mu as se,ni as ce,nl as le,nn as ue,ou as de,ti as fe,tn as pe,ts as me,ur as he,vo as S,vu as C,xa as ge,xo as w,xt as T,yo as E,zo as _e}from"./index-CuzJZcOD.js";import{n as D,t as O}from"./Format-Dhp90E0J.js";import{H as ve,Rt as k,U as ye,W as be}from"./PlayerPalette-DiKRHGuL.js";import{D as xe,E as A,H as Se,O as Ce,Q as we,T as Te,U as Ee,W as De,an as Oe,c as ke,kt as Ae,l as je,nn as Me,rt as Ne,u as Pe,x as Fe}from"./gl-BlEqQDKc.js";import{r as Ie}from"./UserSettingModal-ClRnFGwW.js";import{t as j}from"./Sounds-DdArsMty.js";import{a as Le,i as Re}from"./BrowserGzip-DmuUXLUY.js";import{t as M}from"./repeat-CKPi3Gc5.js";import{t as ze}from"./purify.es-iT2qYZjd.js";import{o as Be}from"./SavedGamesApi-D7-e9GhI.js";var Ve=class{constructor(e,t,n,r,i,a,o){this.view=e,this.gameMap=t,this.userSettings=n,this.gameMapType=r,this.gameMapSize=i,this.mapLoader=a,this.abortSignal=o}init(){this.gameMap.layers?.length&&He(this.gameMapType,this.gameMapSize,this.mapLoader,this.gameMap.layers).then(e=>{this.abortSignal.aborted||(this.view.setMapLayers(this.gameMap.layers,e),Ie(this.userSettings,this.gameMap.layers,(e,t)=>this.view.setLayerVisible(e,t),(e,t)=>this.view.setLayerAlpha(e,t)))}).catch(e=>console.warn(`[MapLayerController] Failed to load layer images:`,e))}};async function He(e,t,n,r){let i=n.getMapData(e),a=t===se.Compact,o=new Map;return await Promise.all(r.map(async t=>{try{o.set(t.id,await i.layerImage(t.id,a))}catch(n){console.warn(`[MapLoader] Failed to load layer "${t.id}" for map ${e}: ${n}`)}})),o}var Ue=class{constructor(e,t){this.eventBus=e,this.view=t}init(){this.eventBus.on(Ae,e=>this.view.setAltView(e.alternateView)),this.eventBus.on(Me,e=>this.view.setGridView(e.enabled))}};function N(e){return e/10}function We(e,t,n){return n-(t-1-e)}var P=null;function F(e){let t=e.code===`Space`||e.key===` `;if(!t&&e.key!==`Enter`)return;let n=e.currentTarget;if(t&&e.type===`keyup`){let e=P!==null&&P===n;if(P=null,!e)return}else t&&!e.repeat&&(P=n,n?.addEventListener(`focusout`,()=>{P===n&&(P=null)},{once:!0}));e.stopPropagation()}function Ge(e){e.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}var Ke=`pointer-events-none absolute bottom-0 start-0 h-0.5 w-(--time-left) motion-reduce:hidden`,qe=`bg-yellow-400 transition-[width] duration-100 ease-linear`;function Je(e,t=qe){let r=Math.min(Math.max(e,0),1);return n`<span
    aria-hidden="true"
    data-time-left=${r}
    class="${Ke} ${t}"
    style=${`--time-left: ${r*100}%`}
  ></span>`}var Ye=`pointer-events-none absolute inset-0 bg-linear-to-l from-current/40 via-current/10 via-55% to-transparent opacity-50 animate-event-arrive motion-reduce:animate-none`;function Xe(e){return ze.sanitize(e,{ALLOWED_TAGS:[`span`,`img`],ALLOWED_ATTR:[`src`,`alt`,`class`,`style`],ALLOWED_URI_REGEXP:/^https:\/\/cdn\.jsdelivr\.net\/gh\/twitter\/twemoji/,ADD_ATTR:[`style`]})}var Ze=pe(class extends ue{constructor(){super(...arguments),this.key=t}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(ie(e),this.key=t),n}});function Qe(e,t){let n=ve[e];if(n.radius===0)return null;if(e===ye.ResourceBoom){let e=Le[Math.floor(t/16)];return e===void 0?null:Re[e].regions[t%16]?.name??null}return n.regions[t]?.name??null}function $e(e){return ve[e].positive===!0}var et=``,tt=``,nt=``,rt=/[-]/g,it=/([][^-]*)/;function at(e,t){let n=oe(t)?_():`en`;try{return new Intl.ListFormat(n,{type:`conjunction`}).format(e)}catch{return e.join(`, `)}}function ot(e,t,n,r){let i=(e,t)=>t+e.replace(rt,``)+tt,a={};for(let[o,s]of Object.entries(t)){let t=o===r?nt:n.includes(o)?et:void 0;if(typeof s==`number`)a[o]=s;else if(typeof s==`string`)a[o]=t?i(s,t):s;else{let n=s.values.map(e=>t?i(e,t):e);a[o]=at(s.rest===void 0?n:[...n,s.rest],e)}}return y(e,a).split(it).map((e,t)=>{if(t%2==0)return{text:e,strong:!1};let n=e.slice(1);return e[0]===nt?{text:n,strong:!1,emoji:!0}:{text:n,strong:!0}}).filter(e=>e.text!==``)}var st=3,ct={"events_display.atom_bomb_inbound":`events_display.atom_bomb_inbound_count`,"events_display.hydrogen_bomb_inbound":`events_display.hydrogen_bomb_inbound_count`,"events_display.mirv_inbound_alarm":`events_display.mirv_inbound_alarm_count`},lt=new Set([C.NUKE_INBOUND,C.HYDROGEN_BOMB_INBOUND,C.MIRV_INBOUND,C.NUKE_DETONATED,C.NAVAL_INVASION_INBOUND,C.ATTACK_REQUEST,C.ALLIANCE_ACCEPTED,C.ALLIANCE_REJECTED,C.ALLIANCE_BROKEN,C.RENEW_ALLIANCE,C.CONQUERED_PLAYER,C.CHAT,C.DONATION_RECEIVED,C.WORLD_EVENT,C.UNDER_ATTACK]),I=e=>lt.has(e.type)&&!e.minor,L=(e,t)=>e.createdAt-t.createdAt,ut=e=>e.filter(e=>!I(e)).sort(L).slice(-4);function R(e,t,n,r){let i=ot(e,t,n,r);return{description:i.map(e=>e.text).join(``),parts:i}}var dt={[C.ATTACK_FAILED]:`sword`,[C.ATTACK_CANCELLED]:`sword`,[C.ATTACK_REQUEST]:`target`,[C.CONQUERED_PLAYER]:`sword`,[C.MIRV_INBOUND]:`mirv`,[C.NUKE_INBOUND]:`atom-bomb`,[C.NUKE_DETONATED]:`atom-bomb`,[C.HYDROGEN_BOMB_INBOUND]:`hydrogen-bomb`,[C.NAVAL_INVASION_INBOUND]:`boat`,[C.SAM_MISS]:`sam-launcher`,[C.SAM_HIT]:`sam-launcher`,[C.CAPTURED_ENEMY_UNIT]:`sword`,[C.UNIT_DESTROYED]:`explosion`,[C.ALLIANCE_ACCEPTED]:`alliance`,[C.ALLIANCE_REJECTED]:`alliance`,[C.ALLIANCE_REQUEST]:`alliance-request`,[C.ALLIANCE_BROKEN]:`break-alliance`,[C.ALLIANCE_EXPIRED]:`alliance`,[C.DONATION_SENT]:`donate-gold`,[C.DONATION_RECEIVED]:`donate-gold`,[C.CHAT]:`chat`,[C.RENEW_ALLIANCE]:`alliance`,[C.WORLD_EVENT]:`warning`,[C.UNDER_ATTACK]:`sword`},ft=new Set([C.CONQUERED_PLAYER,C.DONATION_RECEIVED]),pt=`hud-panel rounded-lg sm:max-lg:landscape:rounded-l-none overflow-x-hidden overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,mt=`grid grid-rows-[minmax(0,1fr)] gap-1 min-h-0`,ht=`max-h-[calc(12vh/var(--hud-zoom,1))] lg:max-h-[calc(22vh/var(--hud-zoom,1))]`,gt=`max-h-[calc(30vh/var(--hud-zoom,1))] lg:max-h-[calc(40vh/var(--hud-zoom,1))]`,_t=`relative overflow-clip not-first:shadow-[inset_0_1px_var(--color-hud-line)]`,vt=`grid animate-event-out`,z=`relative grid w-full grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 ps-2 pe-2.5 text-start animate-hud-rise motion-reduce:animate-none`,yt=z.replace(`grid-cols-[1.25rem_minmax(0,1fr)]`,`grid-cols-[1.25rem_minmax(0,1fr)_auto]`),bt=`pointer-fine:hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,xt=`flex items-center justify-center`,St=`sov-see-it ms-auto shrink-0 self-center inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px]/4 font-semibold`,Ct=`min-w-0 wrap-anywhere`,wt={important:{body:`py-1.5`,icon:`h-5 lg:h-6`,iconSize:16,text:`text-[15px]/5 lg:text-base/6 text-white/80`,strong:`font-bold text-white`},routine:{body:`py-1`,icon:`h-4 lg:h-5`,iconSize:14,text:`text-[13px]/4 lg:text-sm/5 text-white/70`,strong:`font-semibold text-white`}},Tt=`text-[13px]/5 lg:text-sm/6 text-white/80`,Et=`inline-block text-[1.33em] leading-[0] translate-y-[0.1em] text-white`,Dt=`text-yellow-400`,Ot=`col-start-3 row-start-1 min-w-[3ch] text-end font-semibold tabular-nums`,kt={[C.NUKE_INBOUND]:`text-yellow-300`,[C.HYDROGEN_BOMB_INBOUND]:`text-yellow-300`,[C.NUKE_DETONATED]:`text-red-500`,[C.UNDER_ATTACK]:`text-red-400`,[C.NAVAL_INVASION_INBOUND]:`text-orange-300`},At=`pointer-events-none absolute inset-0 border-s-3 border-current bg-linear-to-r rtl:bg-linear-to-l from-current/30 via-current/10 via-70% to-current/6`,jt=`text-[15px]/5 lg:text-base/6 text-white`,Mt=`pointer-events-none absolute inset-0 bg-hud-alarm bg-linear-to-l from-red-600/55 via-red-700/28 via-60% to-red-700/18 shadow-hud-alarm animate-event-alarm motion-reduce:animate-none`,Nt=`text-[15px]/5 lg:text-base/6 font-bold text-white`,Pt=`text-yellow-300`,Ft=`items-center gap-1 text-yellow-300`,It=`hud-sheet:not-first:hidden animate-event-alarm-sign motion-reduce:animate-none`,B=e=>e.type===C.MIRV_INBOUND,V=class extends w{updated(e){super.updated(e),this.keepBlocksAtBottom();let t=[this._eventsContainer,this._importantEventsContainer].filter(e=>!!e);if(typeof ResizeObserver<`u`&&(t.length!==this.resizedBlocks.length||t.some((e,t)=>e!==this.resizedBlocks[t]))){this.blockResize??=new ResizeObserver(()=>this.keepBlocksAtBottom()),this.blockResize.disconnect();for(let e of t)this.blockResize.observe(e);this.resizedBlocks=t}}disconnectedCallback(){super.disconnectedCallback(),this.blockResize?.disconnect(),this.resizedBlocks=[]}keepBlocksAtBottom(){this._eventsContainer&&this._shouldScrollToBottom&&this.pinToBottom(this._eventsContainer),this._importantEventsContainer&&this._shouldScrollImportantToBottom&&this.pinToBottom(this._importantEventsContainer)}pinToBottom(e){e.scrollTop=e.scrollHeight,this.pinnedAt.set(e,e.scrollTop)}constructor(){super(),this.active=!1,this.events=[],this.leaving=[],this.drawn=new Set,this.nextEventID=0,this.userSettings=new ae,this._isVisible=!1,this._shouldScrollToBottom=!0,this._shouldScrollImportantToBottom=!0,this.blockResize=null,this.resizedBlocks=[],this.pinnedAt=new WeakMap,this.onBlockScroll=e=>{let t=e.currentTarget;if(this.pinnedAt.get(t)===t.scrollTop)return;this.pinnedAt.delete(t);let n=t.scrollHeight-t.scrollTop-t.clientHeight<5;t===this._eventsContainer?this._shouldScrollToBottom=n:t===this._importantEventsContainer&&(this._shouldScrollImportantToBottom=n)},this.updateMap=[[k.DisplayEvent,this.onDisplayMessageEvent.bind(this)],[k.DisplayChatEvent,this.onDisplayChatEvent.bind(this)],[k.AllianceRequest,this.onAllianceRequestEvent.bind(this)],[k.AllianceRequestReply,this.onAllianceRequestReplyEvent.bind(this)],[k.BrokeAlliance,this.onBrokeAllianceEvent.bind(this)],[k.TargetPlayer,this.onTargetPlayerEvent.bind(this)],[k.Emoji,this.onEmojiMessageEvent.bind(this)],[k.UnitIncoming,this.onUnitIncomingEvent.bind(this)],[k.AllianceExpired,this.onAllianceExpiredEvent.bind(this)],[k.DonateEvent,this.onDonateEvent.bind(this)],[k.WorldEvent,this.onWorldEvent.bind(this)]],this.initGeneration=0,this.allianceConfirmationUnsub=null,this.onAllianceRequestSentConfirmationBound=this.onAllianceRequestSentConfirmation.bind(this),this.worldEventsShown=new Set,this.seenAttacks=new Set,this.lastAttackAlert=new Map,this.events=[]}unsubscribeBus(){this.allianceConfirmationUnsub?.(),this.allianceConfirmationUnsub=null}init(){this.unsubscribeBus();let e=++this.initGeneration,t=this.eventBus;return t&&(t.on(Ne,this.onAllianceRequestSentConfirmationBound),this.allianceConfirmationUnsub=()=>t.off?.(Ne,this.onAllianceRequestSentConfirmationBound)),()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.unsubscribeBus(),this.events=[],this.seenAttacks.clear(),this.lastAttackAlert.clear(),this.leaving=[],this.drawn.clear(),this.active=!1,this._isVisible=!1,this.requestUpdate()}onAllianceRequestSentConfirmation(e){let t=this.game.myPlayer();!t||e.requestor.id()!==t.id()||e.recipient.isRequestingAllianceWith(e.requestor)||this.addEvent({...R(`events_display.alliance_request_sent`,{name:e.recipient.displayName()},[`name`]),type:C.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipient.smallID()})}tick(){if(this.active=!0,this._eventsContainer){let e=this._eventsContainer;this._shouldScrollToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollToBottom=!0;if(this._importantEventsContainer){let e=this._importantEventsContainer;this._shouldScrollImportantToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollImportantToBottom=!0;!this._isVisible&&!this.game.inSpawnPhase()&&(this._isVisible=!0,this.requestUpdate());let e=this.game.myPlayer();if(!e||!e.isAlive()){this._isVisible&&(this._isVisible=!1,this.leaving=[],this.requestUpdate());return}let t=this.nextEventID,n=this.game.updatesSinceLastTick();if(n)for(let[e,t]of this.updateMap)n[e]?.forEach(t);this.watchIncomingAttacks(e);let r=this._isVisible&&!this.game.config().isReplay()&&!this.game.isCatchingUp();for(let e of this.events)r&&(e.id>=t||e.joined)&&I(e)&&(e.spoken=e.description,e.spokenAt=this.game.ticks()),e.joined=!1;let i=this.events.filter(e=>{let t=this.game.ticks()-e.createdAt,n=t>=80||t<0;if(e.missileGroup)return this.keepMissileGroup(e,n);if(e.requestedAt!==void 0)return t>=0&&this.isRequestOpen(e);let r=(e.type===C.NUKE_INBOUND||e.type===C.HYDROGEN_BOMB_INBOUND||e.type===C.MIRV_INBOUND||e.type===C.NAVAL_INVASION_INBOUND)&&e.unitView!==void 0&&!e.unitView.isActive(),i=!n&&!r;return!i&&e.onDelete&&e.onDelete(),i}),a=i.filter(e=>e.requestedAt===void 0).sort(L);if(a.length>30){let e=new Set(a.slice(0,-30));i=i.filter(t=>!e.has(t))}this.events.length!==i.length&&(this.foldAway(this.events.filter(e=>!i.includes(e))),this.events=i,this.requestUpdate());let o=this.game.ticks();this.leaving=this.leaving.filter(e=>e.createdAt<=o),this.requestUpdate()}foldAway(e){if(!this._isVisible||document.hidden||T())return;let t=ut(this.events),n=this.game.ticks();this.leaving=[...this.leaving,...e.filter(e=>e.createdAt<=n&&this.drawn.has(e)&&(I(e)||t.includes(e)))]}endLeaving(e,t){e.target===e.currentTarget&&(this.leaving=this.leaving.filter(e=>e!==t),this.requestUpdate())}addEvent(e){this.events=[...this.events,{...e,id:this.nextEventID++}],this.requestUpdate()}keepMissileGroup(e,t){let n=e.missileGroup,r=n.units.length;return n.units=n.units.filter(e=>e.isActive()),!t&&n.units.length>0?(n.units.length!==r&&(e.unitView=n.units[0],Object.assign(e,this.missileGroupSentence(n))),!0):(e.onDelete?.(),!1)}isRequestOpen(e){let t=this.game.playerBySmallID(e.focusID);return this.requestTicksLeft(e.requestedAt)>=0&&t.isAlive()&&this.game.myPlayer()?.isRequestingAllianceWith(t)===!0}requestTicksLeft(e){return We(e,this.game.ticks(),this.game.config().allianceRequestDuration())}missileGroupSentence(e){return e.units.length===1?R(e.messageKey,{name:e.senderName},[`name`]):R(e.countKey,{name:e.senderName,count:e.units.length},[`name`])}addInboundMissile(e,t,n,r){let i=e.owner(),a=i.smallID(),o=this.events.find(e=>e.type===r&&e.missileGroup?.senderID===a);if(o){let t=o.missileGroup;t.units.some(t=>t.id()===e.id())||(t.units.push(e),o.joined=B(o)),Object.assign(o,this.missileGroupSentence(t)),o.createdAt=this.game.ticks(),this.events=[...this.events],this.requestUpdate();return}let s={senderID:a,senderName:i.displayName(),messageKey:t,countKey:n,units:[e]};this.addEvent({...this.missileGroupSentence(s),type:r,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:e,missileGroup:s})}addCapturedShip(e,t){let n=this.game.ticks(),r=this.events.find(e=>{let t=n-e.createdAt;return e.captureGroup!==void 0&&t>=0&&t<80}),i=r?.captureGroup??{count:0,capturers:new Map};i.count++,i.capturers.set(e,(i.capturers.get(e)??0)+1);let a={...this.capturedShipsSentence(i),createdAt:n,focusID:e,unitView:t};if(r){Object.assign(r,a),this.events=[...this.events],this.requestUpdate();return}this.addEvent({...a,type:C.UNIT_DESTROYED,highlight:!0,captureGroup:i})}capturedShipsSentence(e){let t=[...e.capturers.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>this.game.playerBySmallID(e).displayName());if(e.count===1)return R(`events_display.trade_ship_captured`,{name:t[0]},[`name`]);let n=t.length<=st?t:t.slice(0,st-1),r=n.length<t.length?y(`events_display.other_players_count`,{count:t.length-n.length}).replace(/ /g,`\xA0`):void 0;return R(`events_display.trade_ships_captured`,{count:e.count,names:{values:n,rest:r}},[`names`])}resolveParams(e){let t=e.params??{};if((e.message===`events_display.missile_intercepted`||e.message===`events_display.unit_destroyed`)&&typeof t.unit==`string`&&t.unit.startsWith(`unit_type.`)&&(t={...t,unit:y(t.unit)}),t.name===void 0||e.focusPlayerID===void 0)return t;let n=this.game.playerBySmallID(e.focusPlayerID);return n.isPlayer()?{...t,name:n.displayName()}:t}onDisplayMessageEvent(e){let t=this.game.myPlayer();if(e.playerID!==null&&(!t||t.smallID()!==e.playerID)||e.message===`events_display.received_gold_from_captured_ship`)return;if(e.message===`events_display.trade_ship_captured`&&e.focusPlayerID!==void 0){this.addCapturedShip(e.focusPlayerID,e.unitID===void 0?void 0:this.game.unit(e.unitID));return}let n={description:e.message};if(e.message.startsWith(`events_display.`)){let t=this.resolveParams(e),r=Object.keys(t).filter(e=>typeof t[e]==`string`);n=R(e.message,t,r)}let r=e.unitID===void 0?void 0:this.game.unit(e.unitID);this.addEvent({...n,createdAt:this.game.ticks(),highlight:!0,type:e.messageType,unsafeDescription:!0,unitView:r,focusID:e.focusPlayerID,focusTile:e.focusTile})}onDisplayChatEvent(e){let t=this.game.myPlayer();if(e.playerID===null||!t||t.smallID()!==e.playerID)return;let n=y(`chat.${e.category}.${e.key}`),r=n;if(e.target)try{let t=this.game.player(e.target)?.displayName()??e.target;r=n.replace(`[P1]`,t)}catch(t){console.warn(`Failed to resolve player for target ID '${e.target}'`,t);return}let i=``,a;if(e.recipient!==null){let t=this.game.player(e.recipient);i=t?t.displayName():``,a=t?.smallID()}let o=!e.isFrom;this.addEvent({...R(o?`chat.to`:`chat.from`,{user:i,msg:r},[`user`]),createdAt:this.game.ticks(),highlight:!o,minor:o,type:C.CHAT,unsafeDescription:!1,focusID:a}),o||this.eventBus.emit(new j(`message`))}onAllianceRequestEvent(e){let t=this.game.myPlayer();if(!t||e.requestorID!==t.smallID())return;let n=this.events.find(t=>t.type===C.ALLIANCE_REQUEST&&t.focusID===e.recipientID&&t.requestedAt===void 0);if(n){n.requestedAt=e.createdAt,this.requestUpdate();return}let r=this.game.playerBySmallID(e.recipientID);this.addEvent({...R(`events_display.alliance_request_sent`,{name:r.displayName()},[`name`]),type:C.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipientID,requestedAt:e.createdAt})}onAllianceRequestReplyEvent(e){let t=this.game.myPlayer();if(!t||e.request.requestorID!==t.smallID())return;this.events=this.events.filter(t=>t.requestedAt===void 0||t.focusID!==e.request.recipientID);let n=this.game.playerBySmallID(e.request.recipientID);this.addEvent({...R(`events_display.alliance_request_status`,{name:n.displayName(),status:e.accepted?y(`events_display.alliance_accepted`):y(`events_display.alliance_rejected`)},[`name`]),type:e.accepted?C.ALLIANCE_ACCEPTED:C.ALLIANCE_REJECTED,highlight:!0,createdAt:this.game.ticks(),focusID:e.request.recipientID}),this.eventBus.emit(new j(e.accepted?`alliance-accepted`:`alliance-declined`))}onBrokeAllianceEvent(e){let t=this.game.myPlayer();if(!t)return;let n=this.game.playerBySmallID(e.betrayedID),r=this.game.playerBySmallID(e.traitorID);if(!n.isDisconnected())if(!n.isTraitor()&&r===t){this.eventBus.emit(new j(`alliance-broken`));let t=Math.round((1-this.game.config().traitorDefenseDebuff())*100),r=Math.floor(N(this.game.config().traitorDuration())),i=r===1?y(`events_display.duration_second`):y(`events_display.duration_seconds_plural`,{seconds:r});this.addEvent({...R(`events_display.betrayal_description`,{name:n.displayName(),malusPercent:t,durationText:i},[`name`]),type:C.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.betrayedID})}else n===t&&(this.eventBus.emit(new j(`alliance-broken`)),this.addEvent({...R(`events_display.betrayed_you`,{name:r.displayName()},[`name`]),type:C.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.traitorID}))}onAllianceExpiredEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.player1ID===t.smallID()?e.player2ID:e.player2ID===t.smallID()?e.player1ID:null;if(n===null)return;let r=this.game.playerBySmallID(n);!r||!t.isAlive()||!r.isAlive()||this.addEvent({...R(`events_display.alliance_expired`,{name:r.displayName()},[`name`]),type:C.ALLIANCE_EXPIRED,highlight:!0,createdAt:this.game.ticks(),focusID:n})}onWorldEvent(e){let t=e.kind,n=ve[t];if(n===void 0||e.phase===be.Strike)return;if(e.phase===be.End){if(!this.worldEventsShown.delete(e.id))return}else{if(!this.worldEventTouchesMe(e))return;this.worldEventsShown.add(e.id)}let r=Qe(t,e.region),i=y(r===null?`world_event.everywhere`:`world_region.${r}`),a=e.phase===be.End;this.addEvent({...R(`world_event.${n.key}.${a?`ended`:`warning`}`,{region:i},[`region`]),type:C.WORLD_EVENT,icon:$e(t)?`gold`:`warning`,highlight:!a,minor:a,createdAt:this.game.ticks(),focusTile:e.radius>0?e.tile:void 0})}worldEventTouchesMe(e){if(e.radius<=0)return!0;let t=this.game.myPlayer();if(t===null||!t.isAlive())return!1;let n=e.radius+6,r=this.game.x(e.tile),i=this.game.y(e.tile),a=n*n;for(let e of t.units()){let t=e.tile(),n=this.game.x(t)-r,o=this.game.y(t)-i;if(n*n+o*o<=a)return!0}let o=t.smallID(),s=this.game.width(),c=this.game.height();for(let e=Math.max(0,i-n);e<=Math.min(c-1,i+n);e+=2)for(let t=Math.max(0,r-n);t<=Math.min(s-1,r+n);t+=2){let n=t-r,s=e-i;if(!(n*n+s*s>a)&&this.game.ownerID(this.game.ref(t,e))===o)return!0}return!1}onDonateEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.recipientId===t.id(),r=e.senderId===t.id();if(!n&&!r)return;let i=n?this.game.player(e.senderId):this.game.player(e.recipientId),a=e.donationType===`gold`,o=n?a?`events_display.received_gold_from_player`:`events_display.received_troops_from_player`:a?`events_display.sent_gold_to_player`:`events_display.sent_troops_to_player`,s={name:i.displayName(),[a?`gold`:`troops`]:a?O(e.amount):D(Number(e.amount))};this.addEvent({...R(o,s,[`name`,`gold`,`troops`]),type:n?C.DONATION_RECEIVED:C.DONATION_SENT,icon:a?`donate-gold`:`donate-troops`,highlight:!0,createdAt:this.game.ticks(),focusID:i.smallID()})}onTargetPlayerEvent(e){let t=this.game.playerBySmallID(e.playerID),n=this.game.myPlayer();if(!n||!n.isFriendly(t))return;let r=this.game.playerBySmallID(e.targetID);this.addEvent({...R(`events_display.attack_request`,{name:t.displayName(),target:r.displayName()},[`name`,`target`]),type:C.ATTACK_REQUEST,highlight:!0,createdAt:this.game.ticks(),focusID:e.targetID})}emitGoToPlayerEvent(e){let t=this.game.playerBySmallID(e);t&&this.eventBus.emit(new Se(t))}emitGoToUnitEvent(e){this.eventBus.emit(new De(e))}onEmojiMessageEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.emoji.recipientID===`AllPlayers`?de:this.game.playerBySmallID(e.emoji.recipientID),r=this.game.playerBySmallID(e.emoji.senderID);if(n===t){if(!this.userSettings.emojis())return;let t=r.displayName();this.addEvent({description:`${t}: ${e.emoji.message}`,parts:[{text:t,strong:!0},{text:`: `,strong:!1},{text:e.emoji.message,strong:!1,emoji:!0}],type:C.CHAT,icon:`emoji`,highlight:!0,createdAt:this.game.ticks(),focusID:e.emoji.senderID})}else r===t&&n!==`AllPlayers`?this.addEvent({...R(`events_display.sent_emoji`,{name:n.displayName(),emoji:e.emoji.message},[`name`],`emoji`),type:C.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks(),focusID:n.smallID()}):r===t&&this.addEvent({...R(`events_display.sent_emoji_all`,{emoji:e.emoji.message},[],`emoji`),type:C.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks()})}watchIncomingAttacks(e){let t=new Set;for(let n of e.incomingAttacks()){if(t.add(n.id),this.seenAttacks.has(n.id)||n.retreating)continue;let e=this.game.playerBySmallID(n.attackerID);if(!e.isPlayer())continue;let r=e,i=this.lastAttackAlert.get(n.attackerID);i!==void 0&&this.game.ticks()-i<150||(this.lastAttackAlert.set(n.attackerID,this.game.ticks()),this.addEvent({...R(`events_display.under_attack`,{name:r.displayName(),troops:D(n.troops)},[`name`,`troops`]),createdAt:this.game.ticks(),highlight:!0,type:C.UNDER_ATTACK,unsafeDescription:!1,goTo:()=>void this.goToAttack(r,n.id)}),this.eventBus.emit(new j(`message`)))}this.seenAttacks=t}async goToAttack(e,t){let n=(await e.attackClusteredPositions(t))[0]?.positions[0];n?this.eventBus.emit(new Ee(n.x,n.y)):this.emitGoToPlayerEvent(e.smallID())}onUnitIncomingEvent(e){let t=this.game.myPlayer();if(!t||t.smallID()!==e.playerID)return;let n=this.game.unit(e.unitID),r=ct[e.message];if(n&&r){this.addInboundMissile(n,e.message,r,e.messageType);return}let i={description:e.message};if(e.message.startsWith(`events_display.`)&&n){let t={name:n.owner().displayName()};e.messageType===C.NAVAL_INVASION_INBOUND&&(t.troops=D(n.troops())),i=R(e.message,t,[`name`,`troops`])}this.addEvent({...i,type:e.messageType,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:n})}getEventDescription(e){return e.unsafeDescription?ne(Xe(e.description)):e.description}renderBetrayalDebuffTimer(){let e=this.game.myPlayer();if(!e||!e.isTraitor())return n``;let t=e.getTraitorRemainingTicks(),r=Math.ceil(N(t));if(r<=0)return n``;let i=wt.important;return n`
      <li data-betrayal-debuff class=${_t}>
        <div class="${z} ${i.body}">
          <span class="${xt} ${i.icon} ${Dt}">
            <of-icon name="traitor" size=${i.iconSize}></of-icon>
          </span>
          <span class="${Ct} ${i.text}">
            ${y(`events_display.betrayal_debuff_ends`,{time:r})}
          </span>
        </div>
        ${Je(t/this.game.config().traitorDuration())}
      </li>
    `}renderEventRow(e,t){let r=wt[t],i=this.leaving.includes(e),o=t===`important`&&ft.has(e.type),s=a(e.type),c=Object.keys(h).find(e=>h[e]===s),l=B(e),u=t===`important`?kt[e.type]:void 0,d=t===`important`&&c!==`info`&&!l&&!u,f=l?Pt:u??s,p=l?Nt:u?jt:o?Tt:r.text,m=t=>Ze(e.createdAt,n`<span class="${t} ${Ft} ${r.icon}">
          <of-icon
            name="warning"
            size=${r.iconSize}
            class=${It}
          ></of-icon>
          <of-icon
            name="warning"
            size=${r.iconSize}
            class=${It}
          ></of-icon>
        </span>`),g=n`
      <span class="${xt} ${r.icon} ${f}">
        <of-icon
          name=${e.icon??dt[e.type]}
          size=${r.iconSize}
        ></of-icon>
      </span>
      <span class="${Ct} ${p}">
        ${l?n`${m(`float-end ms-2 flex`)}${m(`me-1 inline-flex align-top`)}`:``}
        ${e.parts?e.parts.map(e=>e.strong?n`<strong dir="auto" class=${r.strong}
                      >${e.text}</strong
                    >`:e.emoji?n`<span data-emoji class=${Et}>${e.text}</span>`:e.text):this.getEventDescription(e)}
      </span>
      ${e.requestedAt===void 0?``:n`<span
              data-row-seconds
              aria-hidden="true"
              class="${Ot} ${r.text}"
              >${me(Math.ceil(N(this.requestTicksLeft(e.requestedAt))))}</span
            >`}
    `,{focusID:ee,focusTile:_,unitView:te}=e,v=e.goTo??(_===void 0?ee?()=>this.emitGoToPlayerEvent(ee):te?()=>this.emitGoToUnitEvent(te):void 0:()=>this.eventBus.emit(new Ee(this.game.x(_),this.game.y(_)))),ne=v!==void 0&&u!==void 0?n`<span data-see-it aria-hidden="true" class="${St}"
            ><of-icon name="target" size="14"></of-icon
            >${y(`events_display.see_where`)}</span
          >`:``;return n`
      <li
        data-event-row
        data-tier=${t}
        data-tone=${c}
        ?data-quiet=${o}
        ?data-request-pending=${e.requestedAt!==void 0}
        ?data-alarm=${l}
        ?data-threat=${u!==void 0}
        ?data-leaving=${i}
        ?inert=${i}
        class="${_t} ${i?vt:``}"
        @animationend=${t=>this.endLeaving(t,e)}
        @animationcancel=${t=>this.endLeaving(t,e)}
      >
        ${d?n`<span data-tint class="${Ye} ${s}"></span>`:``}
        ${u?n`<span
                data-threat-mark
                class="${At} ${u}"
              ></span>`:``}
        ${l?Ze(e.createdAt,n`<span data-alarm-fill class=${Mt}></span>`):``}
        ${v?n`<button
                type="button"
                class="${ne?yt:z} ${r.body} ${bt}"
                @mousedown=${Ge}
                @click=${v}
              >
                ${g}${ne}
              </button>`:n`<div class="${z} ${r.body}">${g}</div>`}
      </li>
    `}render(){if(!this.active||!this._isVisible)return this.drawn.clear(),n``;let e=this.game.myPlayer(),t=!!(e&&e.isTraitor()&&e.getTraitorRemainingTicks()>0),r=[...this.events,...this.leaving].filter(I).sort(L),i=[...ut(this.events),...this.leaving.filter(e=>!I(e))].sort(L);this.drawn=new Set([...r,...i]);let a=this.events.filter(e=>e.spoken!==void 0);return n`
      <div
        class="${mt} w-full min-[1200px]:w-96 max-w-full"
        @keydown=${F}
        @keyup=${F}
      >
        <div
          role="log"
          aria-relevant="additions"
          aria-label=${y(`events_display.log_label`)}
          class="sr-only"
        >
          ${M(a.filter(e=>!B(e)),e=>e.id,e=>n`<p>${e.spoken}</p>`)}
        </div>
        <div aria-live="assertive" class="sr-only">
          ${M(a.filter(B),e=>`${e.id}-${e.spokenAt}`,e=>n`<p>${e.spoken}</p>`)}
        </div>
        ${i.length>0?n`
                <div
                  class="${pt} ${ht} events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${M(i,e=>e.id,e=>this.renderEventRow(e,`routine`))}
                  </ul>
                </div>
              `:``}
        ${r.length>0||t?n`
                <div
                  class="${pt} ${gt} important-events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${M(r,e=>e.id,e=>this.renderEventRow(e,`important`))}
                    ${t?this.renderBetrayalDebuffTimer():``}
                  </ul>
                </div>
              `:``}
      </div>
    `}createRenderRoot(){return this}};b([S()],V.prototype,`_isVisible`,void 0),b([m(`.events-container`)],V.prototype,`_eventsContainer`,void 0),b([m(`.important-events-container`)],V.prototype,`_importantEventsContainer`,void 0),V=b([g(`events-display`)],V);var Lt={playerType:`leaderboard.desc_playerType`,tiles:`leaderboard.desc_owned`,goldIncomePerMin:`leaderboard.desc_goldIncomePerMin`,shipTradeGoldPerMin:`leaderboard.desc_shipTradeGoldPerMin`,piracyGoldPerMin:`leaderboard.desc_piracyGoldPerMin`,trainTradeGoldPerMin:`leaderboard.desc_trainTradeGoldPerMin`,maxtroops:`leaderboard.desc_maxtroops`},Rt=`fixed z-9400 hud-modal rounded-lg max-w-62 px-2.5 py-1.5 pointer-events-none text-white`,zt=`text-[13px] font-bold`,Bt=`text-xs text-white/70`,Vt=`mt-1 border-t border-white/12 pt-1 text-[11px] text-white/55`,Ht=6,Ut=8,H=class extends w{constructor(...e){super(...e),this.column=null,this.anchor=null,this.hint=!1,this.tooltipId=``,this.portal=null}createRenderRoot(){return this}disconnectedCallback(){this.removePortal(),super.disconnectedCallback()}updated(){let e=this.column,r=this.anchor;if(e===null||r===null||!r.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal));let i=Lt[e.id];l(n`<div
        id=${this.tooltipId}
        class=${Rt}
        role="tooltip"
        data-column-tooltip
      >
        <div class=${zt}>${y(e.labelKey)}</div>
        ${i===void 0?t:n`<div class=${Bt}>${y(i)}</div>`}
        ${this.hint?n`<div class=${Vt}>
                ${y(`leaderboard.columns_hint`)}
              </div>`:t}
      </div>`,this.portal);let a=he(this.portal,r),o=this.portal.firstElementChild,s=r.getBoundingClientRect(),c=o.offsetWidth*a,u=o.offsetHeight*a,d=Math.max(Ut,Math.min(s.left+(s.width-c)/2,window.innerWidth-Ut-c)),f=s.bottom+Ht,p=f+u+Ut<=window.innerHeight?f:s.top-Ht-u;o.style.left=`${d/a}px`,o.style.top=`${p/a}px`}removePortal(){this.portal?.remove(),this.portal=null}};b([E({attribute:!1})],H.prototype,`column`,void 0),b([E({attribute:!1})],H.prototype,`anchor`,void 0),b([E({type:Boolean})],H.prototype,`hint`,void 0),b([E({attribute:!1})],H.prototype,`tooltipId`,void 0),H=b([g(`column-tooltip`)],H);var Wt=600,Gt=2*Wt,Kt=240,U=new class{constructor(){this.history=new Map}record(e,t,n){let r=this.history.get(e);(!r||r.length>0&&r[r.length-1].tick>n)&&(r=[],this.history.set(e,r)),r.push({...t,tick:n});let i=n-Gt;for(;r.length>0&&r[0].tick<i;)r.shift();r.length>Kt&&r.splice(0,r.length-Kt)}forget(e){this.history.delete(e)}resetAll(){this.history.clear()}goldIncomePerMin(e){return this.rate(e,e=>e.income)}shipTradeGoldPerMin(e){return this.rate(e,e=>e.trade)}trainTradeGoldPerMin(e){return this.rate(e,e=>e.train)}piracyGoldPerMin(e){return this.rate(e,e=>e.piracy)}rate(e,t){let n=this.history.get(e);if(!n||n.length<2)return 0;let r=n[0],i=n[n.length-1],a=(i.tick-r.tick)/Wt;return a<=0?0:(t(i)-t(r))/a}};function W(e){return{width:`auto`,widest:()=>[`88.8M`],align:`end`,kinds:[`player`,`team`],isHideable:!0,...e,isOrderable:e.value!==void 0}}function G(e,t,n,r){return W({id:e,labelKey:t,headerVisual:{kind:`icon`,icon:r},widest:()=>[`888`],align:`center`,value:e=>e.totalUnitLevels(n),cell:e=>O(e.value)})}var qt={kind:`icon`,icon:`troops`},Jt=[W({id:`rank`,labelKey:`leaderboard.rank`,headerVisual:{kind:`text`,text:`#`},width:`44px`,widest:()=>[],align:`center`,isHideable:!1,cell:e=>String(e.position)}),W({id:`clan`,labelKey:`leaderboard.clan`,headerVisual:{kind:`icon`,icon:`clan`},width:`66px`,widest:()=>[],align:`center`,kinds:[`player`],cell:e=>e.clanTag??``}),W({id:`player`,labelKey:`leaderboard.player`,headerVisual:{kind:`icon`,icon:`player`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`player`],isHideable:!1,cell:e=>e.name}),W({id:`playerType`,labelKey:`leaderboard.playerType`,headerVisual:{kind:`text`,text:`leaderboard.type`},menuIcon:`player-type`,kinds:[`player`],widest:()=>[y(`player_type.player`),y(`player_type.nation`),y(`player_type.bot`)],align:`center`,value:e=>{switch(e.type()){case u.Human:return 0;case u.Nation:return 1;case u.Bot:return 2;default:return 3}},cell:e=>{switch(e.value){case 0:return y(`player_type.player`);case 1:return y(`player_type.nation`);case 2:return y(`player_type.bot`);default:return`?`}}}),W({id:`team`,labelKey:`leaderboard.team`,headerVisual:{kind:`icon`,icon:`team`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`team`],isHideable:!1,cell:e=>e.name}),W({id:`tiles`,labelKey:`leaderboard.owned`,headerVisual:{kind:`icon`,icon:`land`},widest:()=>[`99.9%`],value:e=>e.numTilesOwned(),cell:(e,t)=>{let n=t.numLandTiles()-t.numTilesWithFallout(),r=n>0?e.value/n*100:0;return`${r.toFixed(r<9.995?2:1)}%`}}),W({id:`gold`,labelKey:`leaderboard.gold`,headerVisual:{kind:`icon`,icon:`gold`},headerAlign:`center`,widest:()=>[`888.8M`],value:e=>Number(e.gold()),cell:e=>O(e.value)}),W({id:`goldIncomePerMin`,labelKey:`leaderboard.goldIncomePerMin`,headerVisual:{kind:`icon`,icon:`gold`,superscript:{text:`/m`}},value:e=>U.goldIncomePerMin(e.smallID()),cell:e=>O(e.value)}),W({id:`shipTradeGoldPerMin`,labelKey:`leaderboard.shipTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`port`,superscript:{text:`/m`}},value:e=>U.shipTradeGoldPerMin(e.smallID()),cell:e=>O(e.value)}),W({id:`piracyGoldPerMin`,labelKey:`leaderboard.piracyGoldPerMin`,headerVisual:{kind:`icon`,icon:`warship`,superscript:{text:`/m`}},value:e=>U.piracyGoldPerMin(e.smallID()),cell:e=>O(e.value)}),W({id:`trainTradeGoldPerMin`,labelKey:`leaderboard.trainTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`factory`,superscript:{text:`/m`}},value:e=>U.trainTradeGoldPerMin(e.smallID()),cell:e=>O(e.value)}),W({id:`troops`,labelKey:`leaderboard.troops`,headerVisual:qt,value:e=>e.troops(),cell:e=>D(e.value)}),W({id:`maxtroops`,labelKey:`leaderboard.maxtroops`,headerVisual:{...qt,superscript:{icon:`max`}},headerAlign:`center`,value:(e,t)=>t.config().maxTroops(e),cell:e=>D(e.value)}),G(`cities`,`leaderboard.cities`,x.City,`city`),G(`ports`,`leaderboard.ports`,x.Port,`port`),G(`factories`,`leaderboard.factories`,x.Factory,`factory`),G(`silos`,`leaderboard.launchers`,x.MissileSilo,`missile-silo`),G(`sams`,`leaderboard.sams`,x.SAMLauncher,`sam-launcher`),G(`warships`,`leaderboard.warships`,x.Warship,`warship`),W({id:`allies`,labelKey:`leaderboard.allies`,headerVisual:{kind:`icon`,icon:`alliance`,color:`text-green-400`},widest:()=>[`88`],align:`center`,value:e=>e.allies().length,cell:e=>O(e.value)}),W({id:`betrayals`,labelKey:`leaderboard.betrayals`,headerVisual:{kind:`icon`,icon:`traitor`,color:`text-red-400`},widest:()=>[`88`],align:`center`,value:e=>e.betrayals(),cell:e=>O(e.value)})];function Yt(e){return Jt.filter(t=>t.kinds.includes(e))}function Xt(e){for(let t of e.playerViews()){if(!t.isAlive()){U.forget(t.smallID());continue}U.record(t.smallID(),{income:t.goldEarned(),trade:t.tradeGold(),train:t.trainGold(),piracy:t.piracyGold()},e.ticks())}}function Zt(e,t,n){let r=new Map;for(let i of n)i.value!==void 0&&r.set(i.id,i.value(e,t));return r}new Map(Jt.map(e=>[e.id,e]));function Qt(e,t){if(e.length===0)return null;let n=Math.min(e.length-1,Math.max(0,Math.ceil(t.share*e.length)-1));return Math.max(t.min,Math.min(t.max,e[n]))}var $t=.5,K;function en(e,t,n){return K===void 0&&(K=typeof OffscreenCanvas>`u`?null:new OffscreenCanvas(1,1).getContext(`2d`)),K===null?[...e].length*$t*n:(K.font=t,K.measureText(e).width)}var tn=300,nn=50,rn=600,an=class{constructor(e){this.last=null,this.jumpTicks=e}next(e,t,n){let r=this.last;return this.last={sort:e,tick:t,speed:n},r!==null&&r.sort===e&&t>=r.tick&&t-r.tick<=this.jumpTicks*Math.max(n,r.speed)}forget(){this.last=null}},on=class{constructor(){this.index=new Map,this.moves=new Map}note(e){let t=new Map;this.moves=new Map,e.forEach((e,n)=>{t.set(e,n);let r=this.index.get(e);r!==void 0&&r!==n&&this.moves.set(e,{from:r,to:n})}),this.index=t}take(){let e=this.moves;return this.moves=new Map,e}drop(){this.moves=new Map}forget(){this.index=new Map,this.moves=new Map}},sn=class{constructor(){this.history=[],this.trends=new Map}note(e,t){let n=t.ticks();if(this.history[this.history.length-1]?.tick===n)return;for(this.history.push({tick:n,ranks:e});this.history.length>1&&this.history[1].tick<=n-tn;)this.history.shift();this.trends=new Map;let[r]=this.history,i=this.history.filter(e=>e.tick>n-nn);if(!(r.tick>n-tn||t.ticksSinceStart()<rn))for(let[e,t]of r.ranks){let n=i.map(t=>t.ranks.get(e));n.every(e=>e!==void 0&&e<t)?this.trends.set(e,`up`):n.every(e=>e!==void 0&&e>t)&&this.trends.set(e,`down`)}}shown(e){return e.filter(e=>this.trends.has(e)).length*2>e.length?new Map:this.trends}forget(){this.history=[],this.trends=new Map}},cn=24,ln=180,un=4,dn=4,fn=7,pn=`[--stats-room:50dvh] [--stats-floor:1] max-lg:landscape:[--stats-room:calc(100dvh-(4.625rem+var(--game-health-offset,0px))*var(--hud-zoom,1))]`,mn=4,hn=3,gn={duration:160,easing:`cubic-bezier(0.22, 1, 0.36, 1)`},_n=3e3,vn=300,yn={up:`leaderboard.trend_up`,down:`leaderboard.trend_down`},bn={player:`leaderboard.players_table`,team:`leaderboard.teams_table`},xn=.8,Sn=.95,Cn=`relative mt-1 text-xs md:text-[13px] text-white max-[360px]:[--stats-chip:0px] [--stats-name:min(var(--stats-name-fit,100px),100px)] lg:[--stats-name:min(var(--stats-name-fit,140px),140px)] 2xl:[--stats-name:var(--stats-name-fit,10rem)]`,wn=5,Tn={few:{share:.99,min:72,max:153},many:{share:.9,min:72,max:120}},En=14,Dn=500,On=7,kn=15,An=11,jn=4,Mn=`[scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,Nn=`h-5.5 md:h-6 lg:h-6.5 border-b border-white/15 font-bold`,Pn=`min-w-0 whitespace-nowrap`,Fn=`flex h-full w-full items-center gap-0.5`,In=`px-0.75`,Ln=`group cursor-pointer pointer-fine:hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Rn={sorted:`text-white`,other:`text-white/85`},zn=15,Bn=`shrink-0 transition-transform duration-120 motion-reduce:transition-none`,Vn=9,Hn={start:{button:In,chevron:``},center:{button:`relative px-2.25`,chevron:`absolute end-0 top-1/2 -translate-y-1/2`},end:{button:In,chevron:`order-first`}},Un={none:`rotate-90 opacity-0 pointer-fine:group-hover:opacity-60`,desc:`rotate-90 text-aquarius`,asc:`-rotate-90 text-aquarius`},Wn=`h-6 md:h-7 pb-px not-last:border-b not-last:border-white/5`,Gn={me:`bg-hud-held bg-linear-to-r from-malibu-blue/25 to-malibu-blue/25 hud-backdrop font-bold text-white`,mate:`font-bold text-white`,other:``},Kn=`data-climbing:z-1 data-climbing:bg-hud-panel`,qn=`data-climbing:bg-hud-panel`,Jn={me:`pointer-fine:hover:from-malibu-blue/35 pointer-fine:hover:to-malibu-blue/35`,mate:`pointer-fine:hover:bg-white/6`,other:`pointer-fine:hover:bg-white/6`},Yn=`border-s-2 border-aquarius`,Xn=`sticky z-2`,Zn=[`top-0`,`top-(--stats-row)`,`top-[calc(2*var(--stats-row))]`],Qn=[`bottom-0`,`bottom-(--stats-row)`,`bottom-[calc(2*var(--stats-row))]`],$n=`bg-hud-held hud-backdrop`,er=`pointer-fine:hover:bg-linear-to-r pointer-fine:hover:from-white/6 pointer-fine:hover:to-white/6`,tr={bottom:`before:absolute before:inset-x-1 before:top-0 before:border-t before:border-dashed before:border-white/30`,top:`after:absolute after:inset-x-1 after:bottom-0 after:border-b after:border-dashed after:border-white/30`},nr=`flex min-w-0 items-center px-0.75 tabular-nums`,rr={start:`justify-start text-start`,center:`justify-center text-center`,end:`justify-end text-end`},ir={rank:`text-[11px] md:text-xs`,clan:`text-[11px]`,player:`md:text-sm`,team:`md:text-sm`},ar=`font-medium text-white`,or=`me-1 size-2 shrink-0 rounded-xs inset-ring inset-ring-black/40 max-[360px]:hidden`,sr=`relative ms-auto shrink-0 ps-1 text-[11px]`,cr=`text-white/65`,lr={rank:`text-white/65`,player:ar,team:ar},ur=`font-medium text-white/85`,dr=`text-white/45`,fr={attack:{icon:`sword`,tone:`text-red-400`,label:`leaderboard.mark_attacking_you`},traitor:{icon:`traitor`,tone:`text-orange-400`,label:`leaderboard.mark_traitor`},ally:{icon:`alliance`,tone:`text-green-400`,label:`leaderboard.mark_ally`},embargo:{icon:`embargo`,tone:`text-amber-400`,label:`leaderboard.mark_embargo`},offline:{icon:`disconnected`,tone:`text-white/50`,label:`leaderboard.mark_disconnected`}},pr=`ms-1 flex shrink-0`,mr=11,hr=`border-s border-white/8`,gr=`border-s border-white/12`,_r=`absolute inset-x-0.75 bottom-px md:bottom-0.5 h-[3px] overflow-hidden rounded-full bg-black/40 max-[360px]:hidden`,vr={ok:`bg-malibu-blue`,high:`bg-amber-400`,full:`bg-red-500`},yr=`grid col-span-full h-0 overflow-hidden invisible`,br=`flex flex-col px-0.75 font-bold tabular-nums whitespace-nowrap`,xr=`me-px h-1 w-1.25 shrink-0 [&+span]:shrink-0`,Sr={up:`bg-green-400 [clip-path:polygon(50%_0,100%_100%,0_100%)]`,down:`bg-red-400 [clip-path:polygon(0_0,100%_0,50%_100%)]`},Cr=`inline-flex items-baseline gap-px`,wr=`w-3 text-[10px] font-bold leading-0 text-white/75`,Tr=`-ms-1 text-white/75`;function Er(e,r){let i=e.headerVisual;if(i===void 0)return n`<span>${y(e.labelKey)}</span>`;if(i.kind===`text`)return n`<span>${y(i.text)}</span>`;let a=i.superscript;return n`<span class=${Cr}>
    <of-icon
      class=${i.color??t}
      name=${i.icon}
      size=${r}
    ></of-icon>
    ${a===void 0?t:`icon`in a?n`<of-icon
              class=${Tr}
              name=${a.icon}
              size=${r-5}
            ></of-icon>`:n`<span class=${wr}>${y(a.text)}</span>`}
  </span>`}function Dr(e){let t=e>=Sn?`full`:e>=xn?`high`:`ok`;return n`<div
    class=${_r}
    aria-hidden="true"
    data-gauge
    data-gauge-level=${t}
  >
    <div
      class="h-full ${vr[t]}"
      style="width: ${e*100}%"
    ></div>
  </div>`}var q=class extends w{constructor(...e){super(...e),this.game=null,this.speed=1,this.visible=!1,this.short=!1,this.userSettings=new ae,this.rows=[],this.pointerMovedAt=null,this.sortKey=null,this.sortOrder=`desc`,this.scrollOffsetPx=0,this.tip=null,this.rowHeightPx=cn,this.viewportHeightPx=ln,this.sizes=null,this.sizedScroller=null,this.sizedRow=null,this.clock=new an(vn),this.moves=new on,this.trends=new sn,this.nameWidths=new Map,this.namesAscending=[],this.glides=new Set,this.latestGlide=new WeakMap,this.leaving=[],this.folding=new WeakSet}createRenderRoot(){return this}willUpdate(e){e.has(`visible`)&&!this.visible&&(this.tip=null,this.leaving=[]);let t=this.tip;t&&!this.visibleColumns().some(e=>e.id===t.column.id)&&(this.tip=null),e.has(`visible`)&&!this.visible&&this.clock.forget(),e.has(`visible`)&&!this.visible&&(this.pointerMovedAt=null),e.has(`visible`)&&this.visible&&(this.scrollOffsetPx=0,this.updateStats())}disconnectedCallback(){super.disconnectedCallback(),this.sizes?.disconnect(),this.sizes=null,this.sizedScroller=null,this.sizedRow=null}updated(){let e=this.querySelector(`.stats-table-scroll`);e instanceof HTMLElement&&(this.watchSizes(e),this.foldLeavingRows(e),this.glideMovedRows(e))}watchSizes(e){let t=e.querySelector(`.stats-table-row:not([data-leaving])`);if(typeof ResizeObserver>`u`){this.takeSizes(e,t);return}this.sizes??=new ResizeObserver(()=>{this.sizedScroller?.isConnected===!0&&this.takeSizes(this.sizedScroller,this.sizedRow?.isConnected===!0?this.sizedRow:null)}),e!==this.sizedScroller&&(this.sizedScroller!==null&&this.sizes.unobserve(this.sizedScroller),this.sizedScroller=e,this.sizes.observe(e)),t!==null&&this.sizedRow?.isConnected!==!0&&(this.sizedRow!==null&&this.sizes.unobserve(this.sizedRow),this.sizedRow=t,this.sizes.observe(t))}takeSizes(e,t){let n=t?.offsetHeight??0,r=e.clientHeight,i=!1;n>0&&n!==this.rowHeightPx&&(this.rowHeightPx=n,i=!0),r>0&&r!==this.viewportHeightPx&&(this.viewportHeightPx=r,i=!0),i&&this.requestUpdate()}glideMovedRows(e){let t=this.moves.take();if(t.size===0||!(`animate`in e)||T())return;let n=[...e.querySelectorAll(`.stats-table-row`)].flatMap(e=>{let n=t.get(e.dataset.key??``);return n===void 0?[]:[{row:e,...n}]}),r=this.scrollOffsetPx-this.rowHeightPx,i=this.scrollOffsetPx+this.viewportHeightPx;if(n.filter(({to:e})=>{let t=e*this.rowHeightPx;return t>=r&&t<i}).length>mn)return;let a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)).edge!==null;for(let{row:e,from:t,to:r}of n){if((e.hasAttribute(`data-me`)||e.hasAttribute(`data-near`))&&(a||this.outOfView(t)||this.outOfView(r)))continue;let n=Math.max(-3,Math.min(hn,t-r)),i=e.animate([{transform:`translateY(${n*this.rowHeightPx}px)`},{transform:`none`}],gn);e.toggleAttribute(`data-climbing`,r<t),this.glides.add(i),this.latestGlide.set(e,i);let o=()=>{this.glides.delete(i),this.latestGlide.get(e)===i&&e.removeAttribute(`data-climbing`)};i.finished.then(o,o)}}stopGlides(){for(let e of this.glides)e.cancel();this.glides.clear()}outOfView(e){let t=e*this.rowHeightPx;return t<this.scrollOffsetPx||t+this.rowHeightPx>this.scrollOffsetPx+this.viewportHeightPx}onScroll(e){this.scrollOffsetPx=e.target.scrollTop}refresh(){this.visible&&this.updateStats()}seeked(){this.clock.forget()}visibleColumns(){let e=this.userSettings.statsColumns(this.tableKind);return Yt(this.tableKind).filter(t=>!t.isHideable||e.includes(t.id))}setSort(e){this.sortKey===e?this.sortOrder=this.sortOrder===`asc`?`desc`:`asc`:(this.sortKey=e,this.sortOrder=`desc`),this.updateStats(!1)}tooltipId(){return`${this.tableKind}-column-tooltip`}hideTip(e){this.tip?.column.id===e.id&&(this.tip=null)}hideMouseTip(e){if(this.tip?.column.id!==e.id)return;this.tip=null;let t=document.activeElement;if(!(t instanceof HTMLElement)||!this.contains(t)||!t.matches(`:focus-visible`))return;let n=t.closest(`[role="columnheader"]`)?.dataset.column,r=this.visibleColumns().find(e=>e.id===n);r&&(this.tip={column:r,anchor:t,hint:!1})}onContextMenu(e){e.preventDefault();let t=e.target;!(t instanceof Element)||!t.closest(`.stats-table-header`)||this.dispatchEvent(new CustomEvent(`columns-menu`,{detail:{x:e.clientX,y:e.clientY,header:t.closest(`[role="columnheader"]`)},bubbles:!0}))}onListPointerMove(e){e.pointerType===`mouse`&&(this.pointerMovedAt=performance.now())}onListPointerLeave(){this.pointerMovedAt!==null&&(this.pointerMovedAt=null,this.updateStats())}holdingOrder(){return this.pointerMovedAt!==null&&performance.now()-this.pointerMovedAt<_n}inDrawnOrder(e){let t=this.rows.length,n=new Map(this.rows.map(({row:e},t)=>[e.key,t]));return e.sort((e,r)=>(n.get(e.row.key)??t)-(n.get(r.row.key)??t))}updateStats(e=this.holdingOrder()){if(this.game===null)return;let t=this.visibleColumns(),n=t.filter(e=>e.isOrderable);n.length>0&&!n.some(e=>e.id===this.sortKey)&&(this.sortKey=(n.find(e=>e.id===`tiles`)??n.find(e=>e.id!==`playerType`)??n[0]).id,this.sortOrder=`desc`);let r=this.sortKey,i=this.buildRows(this.game,t),a=this.sortOrder===`asc`?1:-1,o=this.rows,s=(n.length===0||r===null?i:i.sort((e,t)=>a*((e.values.get(r)??0)-(t.values.get(r)??0)))).map((e,t)=>({row:e,position:t+1}));this.rows=e?this.inDrawnOrder(s):s,this.measureNames(i);let c=this.clock.next(`${r} ${this.sortOrder}`,this.game.ticks(),this.speed);c||(this.stopGlides(),this.moves.forget(),this.trends.forget()),this.moves.note(this.rows.map(({row:e})=>e.key)),this.noteTrends(this.game),this.leaving=this.findLeavingRows(o,c),this.leaving.length>0&&this.moves.drop(),this.requestUpdate()}measureNames(e){let t=e=>e.alive===void 0?e.name:`${e.name} ${e.alive.total}/${e.alive.total}`,n=e.filter(e=>this.nameWidths.get(e.key)?.label!==t(e));if(n.length===0)return;let r=getComputedStyle(this).fontFamily||`sans-serif`,i=e=>`${Dn} ${e}px ${r}`;for(let e of n){let n=e.alive===void 0?kn:jn+en(`${e.alive.total}/${e.alive.total}`,i(An),An);this.nameWidths.set(e.key,{label:t(e),width:en(e.name,i(En),En)+n})}this.namesAscending=[...this.nameWidths.values()].map(({width:e})=>e).sort((e,t)=>e-t)}nameColumnWidth(e){let t=e.filter(e=>e.isHideable).length>=wn,n=Qt(this.namesAscending,Tn[t?`many`:`few`]);return n===null?null:Math.ceil(n)+On}get rowsShown(){return Math.round(this.viewportHeightPx/this.rowHeightPx)}heldBlock(e){if(e<0)return{from:0,to:0,edge:null,apart:!1};let t=this.rowsShown,n=e>=t,r=n&&this.userSettings.leaderboardNeighbours(),i=r&&t>=dn?e-1:e,a=r&&t>=fn?Math.min(e+2,this.rows.length):e+1,o=i*this.rowHeightPx,s=a*this.rowHeightPx,c=null;return o<this.scrollOffsetPx?c=`top`:s>this.scrollOffsetPx+this.viewportHeightPx&&(c=`bottom`),{from:i,to:a,edge:c,apart:n}}noteTrends(e){this.trends.note(new Map(this.rows.map(({row:e,position:t})=>[e.key,t])),e)}shownTrends(e){return this.trends.shown(e.flatMap(e=>`placed`in e?[e.placed.row.key]:[]))}findLeavingRows(e,t){if(!t||T()||typeof Element.prototype.animate!=`function`)return[];let n=new Set(this.rows.map(({row:e})=>e.key)),r=Math.floor(this.scrollOffsetPx/this.rowHeightPx),i=(this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx,a=[],o=0;return e.forEach(({row:e,position:t},s)=>{n.has(e.key)||(s>=r&&s<i&&a.push({placed:{row:{...e,marks:void 0,troopFill:void 0,onClick:void 0},position:t,leaving:!0},at:s-o}),o++)}),o===0?this.leaving.filter(({placed:e})=>!n.has(e.row.key)):a}placeLeavingRows(e){let t=e=>`placed`in e&&!e.placed.leaving?e.index:-1;for(let{placed:n,at:r}of this.leaving){let i=e.findIndex(e=>t(e)===r),a=e.findIndex(e=>t(e)===r-1);if(i>=0)e.splice(i,0,{placed:n,index:r});else if(a>=0){let t=a+1;for(;t<e.length;t++){let n=e[t];if(!(`placed`in n)||!n.placed.leaving)break}e.splice(t,0,{placed:n,index:r})}}}foldLeavingRows(e){let t=new Set;for(let n of e.querySelectorAll(`[data-leaving]`)){let e=n.dataset.leaving;if(t.add(e),this.folding.has(n))continue;this.folding.add(n);let r=()=>{this.leaving=this.leaving.filter(({placed:t})=>t.row.key!==e),this.requestUpdate()};n.animate({height:`0px`,paddingBottom:`0px`,borderBottomWidth:`0px`,opacity:0},{duration:140,easing:`ease-in`,fill:`forwards`}).finished.then(r,r)}t.size<this.leaving.length&&(this.leaving=this.leaving.filter(({placed:e})=>t.has(e.row.key)))}renderHeaderCell(e,r){let i=y(e.labelKey),a=Er(e,zn),o=this.sortKey===e.id,s=e.headerAlign??e.align,c=`${Fn} ${rr[s]} ${Rn[o?`sorted`:`other`]}`,l=Hn[s];return n`
      <div
        class="stats-table-header-cell ${Pn} ${r>0?gr:``}"
        role="columnheader"
        aria-label=${e.isOrderable?t:i}
        data-column=${e.id}
        data-align=${s}
        ?data-rule=${r>0}
        aria-sort=${e.isOrderable?o?this.sortOrder===`asc`?`ascending`:`descending`:`none`:t}
        @pointerenter=${t=>{if(t.pointerType===`mouse`){let n=t.currentTarget;this.tip={column:e,anchor:n,hint:!0}}}}
        @pointerleave=${()=>this.hideMouseTip(e)}
        @contextmenu=${()=>this.hideMouseTip(e)}
      >
        ${e.isOrderable?n`<button
                type="button"
                class="${c} ${l.button} ${Ln}"
                aria-label=${i}
                aria-describedby=${this.tip?.column.id===e.id&&Lt[e.id]!==void 0?this.tooltipId():t}
                @mousedown=${e=>{e.preventDefault()}}
                @click=${()=>this.setSort(e.id)}
                @focus=${t=>{let n=t.currentTarget;n.matches(`:focus-visible`)&&(this.tip={column:e,anchor:n,hint:!1})}}
                @blur=${()=>this.hideTip(e)}
                @keydown=${F}
                @keyup=${F}
              >
                ${a}
                <of-icon
                  class="${Bn} ${l.chevron} ${Un[o?this.sortOrder:`none`]}"
                  name="chevron-right"
                  size=${Vn}
                ></of-icon>
              </button>`:n`<span class="${c} ${In}">${a}</span>`}
      </div>
    `}renderCell(e,r,i,a,o,s,c,l,u,d=[]){let f=e.id===`clan`&&i===``,p=f||e.value!==void 0&&e.id!==`playerType`&&a===0,m=o===`other`?lr[e.id]??ur:``;p&&(m=dr);let h=e.id===`player`||e.id===`team`,g=l!==void 0;return n`
      <div
        class="stats-table-cell ${nr} ${g?`relative`:``} ${rr[e.align]} ${ir[e.id]??``} ${m} ${r>0?hr:``} ${r===0&&o===`me`?Yn:``}"
        role="cell"
        data-column=${e.id}
        data-align=${e.align}
        ?data-rule=${r>0}
        ?data-zero=${p}
      >
        ${h&&s!==void 0?n`<span
                class=${or}
                style="background: ${s}"
                aria-hidden="true"
                data-chip
              ></span>`:t}
        ${g?Dr(l):t}
        ${e.id===`rank`?this.renderTrend(u):t}
        <span
          class="min-w-0 truncate"
          dir=${h?`auto`:t}
          title=${h?i:t}
          >${f?`–`:i}</span
        >${d.map(e=>this.renderMark(e))}
        ${h&&c!==void 0?this.renderAlive(c):t}
      </div>
    `}renderAlive({count:e,total:t}){let r=y(`leaderboard.players_alive`);return n`<span
      class="${sr} ${e===0?dr:cr}"
      title="${r} ${e}/${t}"
      data-alive
      ?data-zero=${e===0}
      ><span class="sr-only">${r} </span>${e}/${t}</span
    >`}renderMark(e){let{icon:t,tone:r,label:i}=fr[e],a=y(i);return n`<span
      class="${pr} ${r}"
      role="img"
      aria-label=${a}
      title=${a}
      data-mark=${e}
      ><of-icon name=${t} size=${mr}></of-icon
    ></span>`}renderTrend(e){if(e===void 0)return t;let r=y(yn[e]);return n`<span
      class="${xr} ${Sr[e]}"
      role="img"
      aria-label=${r}
      title=${r}
      data-trend=${e}
    ></span>`}renderRow(e,r,{row:i,position:a,leaving:o=!1},s,c,l){let u=i.pinned?`me`:i.emphasized?`mate`:`other`,d=r.some(e=>e.id===`troops`)?`troops`:`maxtroops`,f=!o&&s>=c.from&&s<c.to,p=f&&!i.pinned,m=p&&c.edge!==null,h=c.edge===`bottom`?c.from:c.to-1,g=f&&c.apart&&s===h?c.edge:null;return n`
      <div
        class="stats-table-row grid col-span-full ${Wn} ${f?qn:Kn} ${Gn[u]} ${f?`${Xn} ${Zn[s-c.from]} ${Qn[c.to-1-s]}`:``} ${m?$n:``} ${g===null?``:tr[g]} ${i.onClick?`cursor-pointer ${m?er:Jn[u]}`:``} ${o?`overflow-hidden`:``}"
        style="grid-template-columns: subgrid; grid-column: 1 / -1;"
        role="row"
        aria-rowindex=${o?t:a+1}
        aria-hidden=${o?`true`:t}
        data-leaving=${o?i.key:t}
        translate="no"
        data-key=${i.key}
        ?data-me=${u===`me`}
        ?data-mate=${u===`mate`}
        ?data-near=${p}
        ?data-gap=${g!==null}
        @click=${i.onClick??t}
      >
        ${M(r,e=>e.id,(t,n)=>{let r=i.values.get(t.id)??0;return this.renderCell(t,n,o&&t.id===`rank`?``:t.cell({...i,position:a,value:r},e),r,u,i.color,i.alive,t.id===d?i.troopFill:void 0,l,t.id===`player`?i.marks:void 0)})}
        <div aria-hidden="true"></div>
      </div>
    `}render(){let e=this.game;if(!this.visible||e===null)return n``;let r=this.visibleColumns(),i=Math.max(0,Math.floor(this.scrollOffsetPx/this.rowHeightPx)-un),a=Math.min(this.rows.length,Math.ceil((this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx)+un),o=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)),s=this.userSettings.leaderboardRows(),c=[],l=0,u=e=>{e>l&&c.push({spacer:(e-l)*this.rowHeightPx,from:l})},d=e=>{u(e),c.push({placed:this.rows[e],index:e}),l=e+1};for(let e=o.from;e<o.to;e++)e<i&&d(e);for(let e=i;e<a;e++)d(e);for(let e=o.from;e<o.to;e++)e>=a&&d(e);u(this.rows.length);let f=this.shownTrends(c);this.placeLeavingRows(c);let p=[...r.map(e=>e.width),`minmax(0px, max-content)`].join(` `),m=this.nameColumnWidth(r);return n`
      <div
        class="stats-table ${Cn}"
        style=${m===null?t:`--stats-name-fit: ${m}px`}
        data-name-fit=${m??t}
      >
        <!-- The room a host leaves at the table's end for a button over the
             header row (--stats-end-track) is kept outside the sideways
             scroll: it stays at the visible end, over no column. -->
        <div
          class="overflow-x-auto me-(--stats-end-track) ${Mn}"
          @contextmenu=${this.onContextMenu}
        >
          <div
            class="stats-table-content grid w-max min-w-full"
            style="grid-template-columns: ${p};"
            role="table"
            aria-label=${y(bn[this.tableKind])}
            aria-rowcount=${this.rows.length+1}
          >
            <div
              class="stats-table-header grid col-span-full ${Nn}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              role="row"
              aria-rowindex="1"
            >
              ${M(r,e=>e.id,(e,t)=>this.renderHeaderCell(e,t))}
            </div>

            <div
              class=${yr}
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              aria-hidden="true"
              data-sizer
            >
              ${r.map((e,t)=>n`<div
                    class="${br} ${t>0?hr:``}"
                  >
                    ${e.widest().map(e=>n`<span>${e}</span>`)}
                  </div>`)}
            </div>

            <div
              class="stats-table-scroll stats-rows grid col-span-full overflow-y-scroll overflow-x-hidden [overflow-anchor:none] ${Mn} ${this.short?`[--stats-max-rows:5]`:``} ${s===null?``:pn}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;${s===null?``:` --stats-rows: ${s};`}"
              data-rows=${s??t}
              role="rowgroup"
              @scroll=${this.onScroll}
              @pointerenter=${this.onListPointerMove}
              @pointermove=${this.onListPointerMove}
              @pointerleave=${this.onListPointerLeave}
            >
              ${M(c,e=>`spacer`in e?`spacer-${e.from}`:`${e.placed.leaving?`leaving`:`row`}-${e.placed.row.key}`,t=>`spacer`in t?n`<div
                        class="stats-table-spacer col-span-full"
                        style="height: ${t.spacer}px"
                        aria-hidden="true"
                      ></div>`:this.renderRow(e,r,t.placed,t.index,o,t.placed.leaving?void 0:f.get(t.placed.row.key)))}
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
    `}};b([E({type:Boolean})],q.prototype,`visible`,void 0),b([E({type:Boolean})],q.prototype,`short`,void 0),b([S()],q.prototype,`sortKey`,void 0),b([S()],q.prototype,`sortOrder`,void 0),b([S()],q.prototype,`scrollOffsetPx`,void 0),b([S()],q.prototype,`tip`,void 0);var Or=`group ms-auto grid h-6 shrink-0 self-start place-items-center rounded-md px-2 text-[11px] leading-4 tabular-nums text-white/70 cursor-copy select-all transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,kr=`col-start-1 row-start-1 transition-opacity duration-150 motion-reduce:transition-none group-data-copied:opacity-0`,Ar=`col-start-1 row-start-1 inline-flex items-center gap-1 font-semibold text-aquarius opacity-0 group-data-copied:animate-hud-copied motion-reduce:group-data-copied:animate-hud-copied-swap`;function jr(e,t=``){return n`
    <button
      type="button"
      class="${Or} ${t}"
      data-game-id
      translate="no"
      title=${y(`common.click_to_copy`)}
      aria-label=${`${y(`help_modal.game_id_tooltip`)} ${e}`}
      @mousedown=${e=>{navigator.clipboard&&e.preventDefault()}}
      @click=${t=>{let n=t.currentTarget;navigator.clipboard?.writeText(e).then(()=>{n.toggleAttribute(`data-copied`,!0),n.nextElementSibling.textContent=y(`common.copied`)},()=>getSelection()?.selectAllChildren(n.firstElementChild))}}
      @animationend=${e=>{let t=e.currentTarget;t.removeAttribute(`data-copied`),t.nextElementSibling.textContent=``}}
      @keydown=${F}
      @keyup=${F}
    >
      <span class=${kr}>${e}</span>
      <span class=${Ar}>
        <of-icon name="check" size="12"></of-icon>
        ${y(`common.copied`)}
      </span>
    </button>
    <span class="sr-only" role="status" data-game-id-status></span>
  `}var Mr=`fixed left-(--menu-x) top-(--menu-y) z-9500 hud-modal rounded-xl p-1 flex flex-col w-max max-w-[calc(100vw/var(--hud-zoom,1)-1rem)] max-h-[calc(100dvh/var(--hud-zoom,1)-1rem)] text-white whitespace-nowrap animate-hud-rise motion-reduce:animate-none hud-sheet:inset-x-0 hud-sheet:top-auto hud-sheet:bottom-0 hud-sheet:w-auto hud-sheet:max-w-none hud-sheet:max-h-[calc(85dvh/var(--hud-zoom,1))] hud-sheet:rounded-b-none hud-sheet:pb-[calc(0.25rem+env(safe-area-inset-bottom))] hud-sheet:pl-[calc(0.25rem+env(safe-area-inset-left))] hud-sheet:pr-[calc(0.25rem+env(safe-area-inset-right))]`,Nr=`fixed inset-0 z-9500 hidden bg-black/50 hud-sheet:block`,Pr=`flex shrink-0 items-center gap-2 ps-2`,Fr=`min-h-0 overflow-y-auto overscroll-contain`,Ir=`not-first:mt-1 not-first:border-t not-first:border-white/12`,Lr=`px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-aquarius`,Rr=`grid grid-cols-[repeat(2,minmax(0,auto))] gap-x-1 hud-sheet:flex hud-sheet:flex-wrap hud-sheet:landscape:block hud-sheet:landscape:columns-3`,zr=`flex min-w-0 flex-col hud-sheet:grow hud-sheet:basis-0 hud-sheet:min-w-min hud-sheet:landscape:break-inside-avoid`,Br=`col-span-2 grid grid-cols-subgrid hud-sheet:flex hud-sheet:w-full hud-sheet:flex-wrap hud-sheet:gap-x-1 hud-sheet:[&>label]:grow hud-sheet:[&>label]:basis-0 hud-sheet:[&>label]:min-w-min hud-sheet:landscape:break-inside-avoid`,Vr=`col-span-full px-2 pt-1.5 pb-0.5 text-[11px] leading-4 font-semibold uppercase tracking-[0.08em] text-white/45 hud-sheet:w-full`,Hr=`relative flex h-7 cursor-pointer items-center gap-2 rounded-lg px-2 text-[13px] text-white/70 transition-colors hover:bg-white/10 active:bg-white/15 has-checked:text-white has-disabled:cursor-default has-disabled:opacity-60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-aquarius hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,Ur=`flex w-8 shrink-0 items-center justify-end`,J=16,Wr=`min-w-0 flex-1 truncate hud-sheet:whitespace-normal`,Gr=`ms-2 shrink-0 text-aquarius invisible peer-checked:visible`,Kr=`col-span-2 flex min-w-0 flex-col hud-sheet:w-full hud-sheet:landscape:break-inside-avoid`,qr=`flex h-7 items-center gap-2 rounded-lg px-2 text-[13px] text-white hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,Jr=`ms-auto flex shrink-0 items-center`,Yr=`grid size-6 hud-sheet:size-9 place-items-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15 disabled:pointer-events-none disabled:opacity-35`,Xr=`min-w-10 rounded-sm px-1 text-center font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-aquarius`,Zr=`ms-2 shrink-0`,Y=[null,...Array.from({length:8},(e,t)=>3+t)],Qr=`mt-1 hidden max-sm:side-bar:flex shrink-0 items-center gap-2 border-t border-white/12 pt-1 ps-2`,$r=`text-[11px] text-white/55`,X=8,ei=[[{title:`leaderboard.group_identity`,columns:[`clan`,`playerType`]}],[{title:`leaderboard.group_economy`,columns:[`tiles`,`gold`,`goldIncomePerMin`,`shipTradeGoldPerMin`,`piracyGoldPerMin`,`trainTradeGoldPerMin`]},{title:`leaderboard.group_units`,columns:[`cities`,`ports`,`factories`,`silos`,`sams`,`warships`]}],[{title:`leaderboard.group_military`,columns:[`troops`,`maxtroops`]}],[{title:`leaderboard.group_diplomacy`,columns:[`allies`,`betrayals`]}]],ti=new Set(ei.flat().flatMap(e=>e.columns)),Z=class extends w{constructor(...e){super(...e),this.tables=[],this.gameId=``,this.open=!1,this.anchor=null,this.menuButton=null,this.returnFocus=null,this.returnRow=null,this.closedByHeaderPress=!1,this.portal=null,this.menuResize=typeof ResizeObserver>`u`?null:new ResizeObserver(([e])=>{this.anchor!==null&&this.place(e.target,this.anchor)}),this.userSettings=new ae,this.onDocumentPointerDown=e=>{this.closedByHeaderPress=!1;let t=e.target;if(!this.open||this.portal?.contains(t))return;let n=t instanceof Element?t:null;if(n?.closest(`[data-column-menu-button]`))return;let r=n!==null&&n.closest(`.stats-table-header`)!==null;if(e.button===2&&r){e.preventDefault();return}this.closedByHeaderPress=r,this.close()},this.onDocumentPointerUp=()=>{this.closedByHeaderPress=!1},this.onFocusOut=e=>{let t=e.relatedTarget;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.close()},this.onKeyDown=e=>{e.key===`Escape`&&(e.stopPropagation(),this.closeAndReturnFocus())},this.onViewportChange=e=>{let t=e.target;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.renderPortal()},this.onRowsKeyDown=e=>{let t=this.rowStep(),n={ArrowUp:t+1,ArrowRight:t+1,ArrowDown:t-1,ArrowLeft:t-1,Home:0,End:Y.length-1}[e.key];n!==void 0&&(e.preventDefault(),e.stopPropagation(),this.setRowStep(n))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.addEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.addEventListener(`resize`,this.onViewportChange),window.addEventListener(`scroll`,this.onViewportChange,!0)}disconnectedCallback(){document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.removeEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.removeEventListener(`resize`,this.onViewportChange),window.removeEventListener(`scroll`,this.onViewportChange,!0),this.close(),this.removePortal(),super.disconnectedCallback()}updated(e){this.renderPortal(),e.has(`open`)&&this.open&&this.portal?.querySelector(this.returnFocus===null?`[data-column-menu]`:this.returnRow===null?`[data-rows-value], input:enabled`:`[data-column-section] input:enabled`)?.focus()}openFrom(e){if(this.open){this.closeAndReturnFocus();return}this.show(e,e)}toggleAt(e,t,n=null){if(this.closedByHeaderPress){this.closedByHeaderPress=!1;return}if(this.open){this.close();return}this.show({x:e,y:t},n)}show(e,t){let n=document.activeElement;this.returnFocus=n instanceof HTMLElement&&n.matches(`:focus-visible`)&&t!==null&&t.contains(n)?n:null,this.returnRow=this.returnFocus?.closest(`.stats-table-header`)??null,this.anchor=e,this.menuButton=this.getRootNode().querySelector(`[data-column-menu-button]`),this.menuButton?.setAttribute(`aria-expanded`,`true`),this.open=!0}close(){this.menuButton?.setAttribute(`aria-expanded`,`false`),this.menuButton=null,this.anchor=null,this.returnFocus=null,this.returnRow=null,this.open=!1}closeAndReturnFocus(){let e=this.focusToReturn();this.close(),e?.focus()}focusToReturn(){let e=this.returnFocus;return e===null||e.isConnected?e:(this.returnRow?.isConnected?this.returnRow:null)?.querySelector(`button`)??this.menuButton}toggle(e,t){let n=this.userSettings.statsColumns(e),r=n.includes(t);if(r&&n.length===1)return;let i=Yt(e).map(e=>e.id).filter(e=>e===t?!r:n.includes(e));this.userSettings.setStatsColumns(e,i),this.changed()}changed(){this.requestUpdate(),this.dispatchEvent(new Event(`columns-changed`,{bubbles:!0,composed:!0}))}rowStep(){return Y.indexOf(this.userSettings.leaderboardRows())}setRowStep(e){let t=Math.max(0,Math.min(Y.length-1,e));t!==this.rowStep()&&(this.userSettings.setLeaderboardRows(Y[t]),this.changed())}keepSpaceForGame(e){e.target.matches(`:focus-visible`)||this.portal?.querySelector(`[data-column-menu]`)?.focus()}renderRowSettings(){let e=y(`leaderboard.group_rows`),r=y(`leaderboard.rows`),i=y(`leaderboard.fewer_rows`),a=y(`leaderboard.more_rows`),o=y(`leaderboard.show_neighbours`),s=this.rowStep(),c=Y[s],l=c===null?y(`leaderboard.rows_auto`):`${c}`,u=this.userSettings.leaderboardNeighbours();return n`
      <div class=${Ir} role="group" aria-label=${e} data-row-settings>
        <div class=${Rr}>
          <div class=${Kr}>
            <div class=${Vr} aria-hidden="true">${e}</div>
            <div class=${qr} data-rows-setting>
              <span class=${Ur} aria-hidden="true">
                <of-icon name="leaderboard" size=${J}></of-icon>
              </span>
              <span class=${Wr} id="leaderboard-rows-label">${r}</span>
              <span class=${Jr}>
                <button
                  type="button"
                  class=${Yr}
                  tabindex="-1"
                  aria-label=${i}
                  title=${i}
                  ?disabled=${s===0}
                  data-rows-step="-1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(s-1)}
                >
                  <of-icon name="minus" size="14"></of-icon>
                </button>
                <span
                  class=${Xr}
                  role="spinbutton"
                  tabindex="0"
                  aria-labelledby="leaderboard-rows-label"
                  aria-valuemin=${3}
                  aria-valuemax=${10}
                  aria-valuenow=${c??t}
                  aria-valuetext=${l}
                  data-rows-value=${c??`auto`}
                  @keydown=${this.onRowsKeyDown}
                  >${l}</span
                >
                <button
                  type="button"
                  class=${Yr}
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
            <label class=${Hr} data-neighbours-setting>
              <input
                type="checkbox"
                role="switch"
                class="peer sr-only"
                .checked=${u}
                @change=${e=>{this.userSettings.setLeaderboardNeighbours(!u),this.changed(),this.keepSpaceForGame(e)}}
              />
              <span class=${Ur} aria-hidden="true">
                <of-icon name="focus" size=${J}></of-icon>
              </span>
              <span class=${Wr} title=${o}>${o}</span>
              <span class=${Zr} aria-hidden="true"
                >${Ce(u)}</span
              >
            </label>
          </div>
        </div>
      </div>
    `}renderSection(e){let r=this.userSettings.statsColumns(e),i=Yt(e).filter(e=>e.isHideable),a=y(bn[e]),o=ei.map((e,t)=>e.map((e,n)=>({title:e.title,columns:i.filter(r=>e.columns.includes(r.id)||t===0&&n===0&&!ti.has(r.id))})).filter(e=>e.columns.length>0)).filter(e=>e.length>0);return n`
      <div
        class=${Ir}
        role="group"
        aria-label=${a}
        data-column-section=${e}
      >
        ${this.tables.length>1?n`<div class=${Lr} aria-hidden="true">${a}</div>`:t}
        <div class=${Rr}>
          ${o.map(t=>t.map(n=>this.renderGroup(e,n,r,t.length===1)))}
        </div>
      </div>
    `}renderGroup(e,t,r,i){let a=y(t.title);return n`
      <div class=${i?Br:zr} role="group" aria-label=${a}>
        <div class=${Vr} aria-hidden="true">${a}</div>
        ${t.columns.map(t=>this.renderItem(e,t,r))}
      </div>
    `}renderItem(e,t,r){let i=r.includes(t.id),a=y(t.labelKey);return n`
      <label class=${Hr} data-column=${t.id}>
        <input
          type="checkbox"
          class="peer sr-only"
          .checked=${i}
          ?disabled=${i&&r.length===1}
          @change=${n=>{this.toggle(e,t.id),this.keepSpaceForGame(n)}}
        />
        <span class=${Ur} aria-hidden="true">
          ${t.menuIcon===void 0?Er(t,J):n`<of-icon
                  name=${t.menuIcon}
                  size=${J}
                ></of-icon>`}
        </span>
        <span class=${Wr} title=${a}>${a}</span>
        <of-icon class=${Gr} name="check" size="14"></of-icon>
      </label>
    `}renderPortal(){let e=this.anchor;if(!this.open||e===null||!this.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),this.portal.className=`column-picker-portal`,document.body.appendChild(this.portal));let r=y(`leaderboard.settings`),i=y(`common.close`);l(n`
        <!--
          Closed once the press ends, not as it starts: gone any sooner, the
          release and a right-click's context menu would land on the map.
          Until then the press keeps focus in the menu.
        -->
        <div
          class=${Nr}
          data-column-scrim
          @pointerdown=${e=>e.preventDefault()}
          @click=${()=>this.close()}
          @contextmenu=${e=>{e.preventDefault(),this.close()}}
        ></div>
        <div
          class="column-picker-popover ${Mr}"
          role="dialog"
          aria-label=${r}
          tabindex="-1"
          data-column-menu
          @keydown=${this.onKeyDown}
          @focusout=${this.onFocusOut}
        >
          <div class=${Pr}>
            <span class="${A} hud-caps">${r}</span>
            <button
              type="button"
              class="${Te} ms-auto"
              aria-label=${i}
              title=${i}
              @mousedown=${e=>e.preventDefault()}
              @keydown=${F}
              @keyup=${F}
              @click=${()=>this.closeAndReturnFocus()}
            >
              <of-icon name="close" size="14"></of-icon>
            </button>
          </div>
          <div class=${Fr}>
            ${this.renderRowSettings()}
            <!--
              Keyed: the player table opens above the team table when the
              spawn phase ends, and a focused box must stay its table's.
            -->
            ${M(this.tables,e=>e,e=>this.renderSection(e))}
          </div>
          ${this.gameId?n`
                  <div class=${Qr} data-menu-game-id>
                    <span class=${$r} aria-hidden="true">
                      ${y(`help_modal.game_id_tooltip`)}
                    </span>
                    ${jr(this.gameId)}
                  </div>
                `:t}
        </div>
      `,this.portal);let a=this.portal.lastElementChild;he(this.portal,this.parentElement),this.place(a,e),this.menuResize?.observe(a)}place(e,t){let{width:n,height:r}=e.getBoundingClientRect(),i,a,o;if(t instanceof HTMLElement){let e=t.getBoundingClientRect();i=e.left,a=e.bottom+4,o=e.top-4-r}else i=t.x,a=t.y,o=t.y-r;let s=window.innerWidth-X-n,c=window.innerHeight-X-r,l=a>c&&o>=X?o:a,u=e.currentCSSZoom??1,d=Math.max(X,Math.min(i,s))/u,f=Math.max(X,Math.min(l,c))/u;e.style.setProperty(`--menu-x`,`${d}px`),e.style.setProperty(`--menu-y`,`${f}px`)}removePortal(){this.menuResize?.disconnect(),this.portal?.remove(),this.portal=null}render(){return null}};b([E({attribute:!1})],Z.prototype,`tables`,void 0),b([E({attribute:!1})],Z.prototype,`gameId`,void 0),b([S()],Z.prototype,`open`,void 0),Z=b([g(`column-picker`)],Z);var ni=class extends q{constructor(...e){super(...e),this.eventBus=null,this.tableKind=`player`}refresh(){this.game!==null&&Xt(this.game),super.refresh()}buildRows(e,t){let n=e.myPlayer(),r=new Set((n?.incomingAttacks()??[]).filter(e=>!e.retreating).map(e=>e.attackerID)),i=t.some(e=>e.id===`troops`||e.id===`maxtroops`);return e.playerViews().filter(e=>e.isAlive()).map(a=>{let o=Zt(a,e,t);return{key:a.id(),name:a.name(),clanTag:a.clanTag(),color:a.territoryColor().toRgbString(),values:o,emphasized:n!==null&&(a===n||a.isOnSameTeam(n)),pinned:a===n,marks:this.marks(a,n,r),troopFill:i?this.troopFill(a,e,o):void 0,onClick:()=>{this.eventBus!==null&&this.eventBus.emit(new Se(a))}}})}troopFill(e,t,n){let r=n.get(`troops`)??e.troops(),i=n.get(`maxtroops`)??t.config().maxTroops(e);return Math.min(1,r/Math.max(i,1))}marks(e,t,n){if(e===t)return[];let r=[];return n.has(e.smallID())&&r.push(`attack`),e.isTraitor()&&r.push(`traitor`),t?.isAlive()&&(e.isAlliedWith(t)?r.push(`ally`):e.hasEmbargoAgainst(t)&&r.push(`embargo`)),e.isDisconnected()&&r.push(`offline`),r.slice(0,2)}};ni=b([g(`player-stats`)],ni);var ri={cycle:`◐`,real:`●`,day:`☀`,night:`☾`},ii=class extends w{constructor(...e){super(...e),this.mode=je()}createRenderRoot(){return this}pick(e){this.mode=e,Pe(e)}render(){return n`
      <div class="sn-daynight">
        <div class="sn-daynight-head">
          <span class="sn-daynight-title"
            >${y(`sovnation.day_night`)}</span
          >
          <span class="sn-daynight-desc"
            >${y(`sovnation.day_night_${this.mode}_desc`)}</span
          >
        </div>
        <div class="sn-daynight-keys" role="radiogroup">
          ${ke.map(e=>n`
              <button
                type="button"
                role="radio"
                class="sn-daynight-key"
                aria-checked=${this.mode===e?`true`:`false`}
                @click=${()=>this.pick(e)}
              >
                <span class="sn-daynight-glyph" aria-hidden="true"
                  >${ri[e]}</span
                >
                ${y(`sovnation.day_night_${e}`)}
              </button>
            `)}
        </div>
      </div>
    `}};b([S()],ii.prototype,`mode`,void 0),ii=b([g(`sov-day-night`)],ii);var ai=`flex min-h-12 w-full items-center gap-3 rounded-lg px-2 py-1 text-start transition-colors disabled:opacity-60 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Q=`${ai} text-white hover:bg-white/6 active:bg-white/10`,oi=`${ai} text-red-400 hover:bg-red-500/15 active:bg-red-500/25`,si=class{constructor(e=!0,t=!1,n=!1){this.isVisible=e,this.shouldPause=t,this.isPaused=n}};function ci(){try{return v.env()===le.Dev}catch{return!1}}var $=class extends w{constructor(...e){super(...e),this.isVisible=!1,this.alternateView=!1,this.shouldPause=!1,this.wasPausedWhenOpened=!1,this.gameConfig=null,this.mapNationCount=null,this.game=null,this.saveStatus=null,this.isDesktopQuery=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(min-width: 640px)`):null,this.handleMediaChange=()=>{this.isAnimating=!1;let e=this.renderRoot?.querySelector(`details[data-game-modifiers]`);if(e){e.classList.remove(`is-closing`),e.open=this.isDesktop;let t=e.querySelector(`.details-grid-wrapper`);t&&(t.style.transition=`none`,t.style.gridTemplateRows=``,t.offsetHeight,t.style.transition=``)}this.requestUpdate()},this.handleOutsideClick=e=>{this.isVisible&&this.modalOverlay&&e.target===this.modalOverlay&&this.closeModal()},this.handleKeyDown=e=>{this.isVisible&&e.key===`Escape`&&this.closeModal()},this.isAnimating=!1,this.onSummaryClick=e=>{let t=e.currentTarget?.closest(`details`);if(!t||this.isAnimating){e.preventDefault();return}!t.open||T()||(e.preventDefault(),this.isAnimating=!0,t.classList.add(`is-closing`))},this.onTransitionEnd=e=>{if(e.propertyName!==`grid-template-rows`)return;let t=e.currentTarget.closest(`details`);t?.classList.contains(`is-closing`)&&(t.classList.remove(`is-closing`),t.open=this.isDesktop),this.isAnimating=!1}}init(){this.eventBus.on(Ae,e=>{this.alternateView=e.alternateView,this.requestUpdate()}),this.eventBus.on(si,e=>{let t=document.getElementById(`game-settings`);e.isVisible&&t?.isGraphicsPanelOpen?.()||(this.isVisible=e.isVisible,this.shouldPause=e.shouldPause,this.wasPausedWhenOpened=e.isPaused,this.saveStatus!==`saving`&&(this.saveStatus=null),this.pauseGame(!0))})}get isDesktop(){return this.isDesktopQuery?.matches??!0}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`click`,this.handleOutsideClick,!0),window.addEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){window.removeEventListener(`click`,this.handleOutsideClick,!0),window.removeEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.removeEventListener(`change`,this.handleMediaChange),super.disconnectedCallback()}get open(){return this.isVisible}openModal(){this.isVisible=!0,this.requestUpdate()}closeModal({keepPause:e=!1}={}){this.isVisible&&Fe(this.querySelector(`.hud-modal`)),this.isVisible=!1,this.requestUpdate(),e||this.pauseGame(!1)}pauseGame(e){e?s.gameplayStop():this.wasPausedWhenOpened||s.gameplayStart(),this.shouldPause&&!this.wasPausedWhenOpened&&this.eventBus.emit(new we(e))}onTerrainButtonClick(){this.alternateView=!this.alternateView,this.eventBus.emit(new Ae(this.alternateView)),this.requestUpdate()}onOpenSettingsButtonClick(){let e=document.getElementById(`game-settings`);if(e===null||typeof e.open!=`function`){console.warn(`In-game settings modal (#game-settings) not found`);return}this.closeModal({keepPause:!0}),e.open({tab:`gameplay`,onReturn:()=>this.openModal()})}onRenderDebugGuiButtonClick(){this.eventBus.emit(new Oe),this.closeModal()}onOpenGraphicsButtonClick(){document.getElementById(`game-settings`)?.openGraphicsPanel(()=>this.openModal())&&this.closeModal({keepPause:!0})}canSave(){let e=this.game;return e!==null&&e.config().gameConfig().gameType===re.Singleplayer&&e.config().gameConfig().tutorial!==!0&&e.config().gameConfig().gameMap!==`Custom`&&!e.config().isReplay()&&ge(ee()?.response??!1)}async onSaveButtonClick(){let e=this.game;if(!(e===null||this.saveStatus===`saving`)){this.saveStatus=`saving`;try{let t=await e.worker.snapshot(v.gitCommit()),n=e.config().gameConfig().gameMap,i=await Be(t,{name:li(r(n)??n,new Date),map:n,tick:e.ticks()});this.saveStatus=typeof i==`string`?i:`saved`}catch(e){console.warn(`Failed to save the game`,e),this.saveStatus=`request_failed`}}}renderSaveRow(){if(!this.canSave())return null;let e=this.saveStatus,t=y(e===null?`saved_games.save_desc`:`saved_games.save_status.${e}`);return n`
      <button
        class=${Q}
        data-save-game
        ?disabled=${e===`saving`}
        @click="${this.onSaveButtonClick}"
      >
        <of-icon name="save" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${y(`saved_games.save_label`)}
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
    `}onExitButtonClick(){_e()}renderHeaderBadges(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return null;let t=this.visibleAt;return n`
      <div
        class="flex flex-wrap items-center gap-2 px-2 pt-1"
        data-header-badges
      >
        <span class="border rounded-md ${i}"
          >${p(e)}</span
        >
        <span class="border rounded-md ${f}"
          >${c(e.gameType,t)}</span
        >
      </div>
    `}getModifierData(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return{c:null,settings:[],cheats:[],hasModifiers:!1,isSplitView:!1};let t=ce(e,this.mapNationCount),n=(e.disabledUnits?.length??0)>0,r=te(e),i=r.length>0;return{c:e,settings:t,cheats:r,hasModifiers:t.length>0||n||i,isSplitView:n||i||t.length>=5}}renderMobileSummary(e){return n`
      <summary
        @click=${this.onSummaryClick}
        class="flex cursor-pointer list-none items-center justify-between px-2 py-1 select-none ${A} hover:text-white [&::-webkit-details-marker]:hidden sm:hidden"
      >
        <div class="flex items-center gap-2">
          <span>${y(`user_setting.modifiers`)}</span>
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
    `}renderAccordionStyles(){return n`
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
    `}renderModifierContent(t,r,i){let a=y(`public_lobby.custom_default_settings`);return n`
      <div class="flex flex-col gap-3 ${i?``:`pt-2 sm:pt-0`}">
        <div>
          <div
            class="${i?``:`hidden sm:block `}mb-1 px-2 ${A}"
          >
            ${y(`user_setting.modifiers`)}
          </div>
          ${r.length>0?n`<div
                  class="flex flex-wrap gap-1.5 px-2"
                  data-modifier-tags
                >
                  ${r.map(e=>n`<span class=${o}
                        >${fe(e)}</span
                      >`)}
                </div>`:n`<div
                  class="px-2 text-sm text-white/70"
                  data-standard-settings
                >
                  ${a}
                </div>`}
        </div>
        ${d(t,`px-2`,`flat`)}
        ${e(t,`px-2`,`flat`)}
      </div>
    `}renderModifiers(){let{c:e,settings:t,cheats:r,hasModifiers:i,isSplitView:a}=this.getModifierData();if(!i||e===null)return null;if(!a)return n`
        <div data-game-modifiers>
          ${this.renderModifierContent(e,t,!0)}
        </div>
      `;let o=t.length+(e.disabledUnits?.length??0)+r.length;return n`
      ${this.renderAccordionStyles()}
      <details class="group" data-game-modifiers ?open=${this.isDesktop}>
        ${this.renderMobileSummary(o)}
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
    `}renderGameInfo(e){let t=this.renderHeaderBadges(),r=this.renderModifiers();return t===null&&r===null?null:n`
      <div
        class="mt-2 flex flex-col gap-3 border-t border-white/10 pt-2 ${e?`sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:border-t-0 sm:border-e sm:pe-6 sm:pt-0`:``}"
      >
        ${t} ${r}
      </div>
    `}renderTopActions(){return n`
      ${this.renderSaveRow()}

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
            ${y(`user_setting.tab_graphics`)}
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
            ${y(`user_setting.open_settings_label`)}
          </div>
          <div class="text-xs text-white/55">
            ${y(`user_setting.open_settings_desc`)}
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
            ${y(`user_setting.toggle_terrain`)}
          </div>
          <div class="text-xs text-white/55">
            ${y(`user_setting.toggle_view_desc`)}
          </div>
        </div>
        ${Ce(this.alternateView)}
      </button>
    `}renderBottomActions(){return n`
      ${ci()?this.renderDevTools():t}

      <div class="mt-2 border-t border-white/10 pt-2">
        <button class=${oi} @click="${this.onExitButtonClick}">
          <of-icon name="exit" size="20"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${y(`user_setting.exit_game_label`)}
            </div>
            <div class="text-xs text-white/55">
              ${y(`user_setting.exit_game_info`)}
            </div>
          </div>
        </button>
      </div>
    `}renderDevTools(){return n`
      <div class="mt-2 border-t border-white/10 pt-2">
        <div class="px-2 py-1 ${A}">
          ${y(`user_setting.development_only`)}
        </div>

        <button class=${Q} @click="${this.onRenderDebugGuiButtonClick}">
          <of-icon name="debug" size="20" class="text-white/70"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${y(`user_setting.render_debug_gui`)}
            </div>
            <div class="text-xs text-white/55">
              ${y(`user_setting.render_debug_gui_desc`)}
            </div>
          </div>
          <of-icon
            name="chevron-right"
            size="16"
            class="text-white/55 rtl:-scale-x-100"
          ></of-icon>
        </button>
      </div>
    `}render(){if(!this.isVisible)return null;let{isSplitView:e}=this.getModifierData();return n`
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
          ${xe({title:y(`user_setting.game_menu_title`),titleId:`settings-menu-title`,onClose:()=>this.closeModal()})}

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
    `}};b([S()],$.prototype,`isVisible`,void 0),b([S()],$.prototype,`alternateView`,void 0),b([m(`.modal-overlay`)],$.prototype,`modalOverlay`,void 0),b([E({type:Boolean})],$.prototype,`shouldPause`,void 0),b([E({type:Boolean})],$.prototype,`wasPausedWhenOpened`,void 0),b([E({attribute:!1})],$.prototype,`gameConfig`,void 0),b([E({attribute:!1})],$.prototype,`mapNationCount`,void 0),b([E({type:Number})],$.prototype,`visibleAt`,void 0),b([E({attribute:!1})],$.prototype,`game`,void 0),b([S()],$.prototype,`saveStatus`,void 0),$=b([g(`settings-modal`)],$);function li(e,t){let n=e=>String(e).padStart(2,`0`),r=`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`,i=`${n(t.getHours())}:${n(t.getMinutes())}`;return`${e.slice(0,47)} ${r} ${i}`}export{U as a,Xe as c,F as d,Ge as f,Ve as g,Ue as h,q as i,Ye as l,N as m,si as n,V as o,We as p,jr as r,Ze as s,$ as t,Je as u};