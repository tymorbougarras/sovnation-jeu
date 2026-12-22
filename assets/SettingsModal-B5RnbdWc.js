import{Aa as e,Bo as t,Eu as n,Fo as r,Go as i,Hu as a,Io as o,Iu as s,Lo as c,Ms as l,Os as u,Po as d,Pu as f,Ro as p,Ru as m,Sl as h,To as g,Ts as ee,Uo as _,Zc as v,Zu as y,ai as b,at as te,bs as ne,ci as re,di as ie,fi as ae,g as oe,ii as se,jo as x,kr as ce,ks as le,li as ue,ls as de,ni as fe,oi as pe,rs as me,si as he,u as ge,ui as _e,us as ve,wl as ye,xs as be,yr as xe,zo as Se}from"./index-BXkuUgMe.js";import{n as S,t as C}from"./Format-Dhp90E0J.js";import{en as w,nt as Ce,rt as we,tt as T}from"./PlayerPalette-BpaGcsOx.js";import{R as E,St as Te,d as Ee,o as De,vt as Oe}from"./Transport-DvZJQntg.js";import{i as ke}from"./UserSettingModal-9VDWqNgB.js";import{t as D}from"./Sounds-DJgwj_94.js";import{a as Ae,i as je}from"./BrowserGzip-yBdhIeN4.js";import{D as O,E as Me,G as Ne,K as Pe,O as Fe,S as Ie,c as Le,k as Re,l as ze,q as Be,u as Ve,v as He}from"./gl-CyaOZg93.js";import{a as Ue,r as We,s as Ge}from"./StrikeRules-DxhLdXNS.js";import{t as k}from"./repeat-ByOFL4Cj.js";import{t as Ke}from"./purify.es-DT2KnmW-.js";var qe=class{constructor(e,t,n,r,i,a,o){this.view=e,this.gameMap=t,this.userSettings=n,this.gameMapType=r,this.gameMapSize=i,this.mapLoader=a,this.abortSignal=o}init(){this.gameMap.layers?.length&&Je(this.gameMapType,this.gameMapSize,this.mapLoader,this.gameMap.layers).then(e=>{this.abortSignal.aborted||(this.view.setMapLayers(this.gameMap.layers,e),ke(this.userSettings,this.gameMap.layers,(e,t)=>this.view.setLayerVisible(e,t),(e,t)=>this.view.setLayerAlpha(e,t)))}).catch(e=>console.warn(`[MapLayerController] Failed to load layer images:`,e))}};async function Je(e,t,n,r){let i=n.getMapData(e),a=t===f.Compact,o=new Map;return await Promise.all(r.map(async t=>{try{o.set(t.id,await i.layerImage(t.id,a))}catch(n){console.warn(`[MapLoader] Failed to load layer "${t.id}" for map ${e}: ${n}`)}})),o}var Ye=class{constructor(e,t){this.eventBus=e,this.view=t}init(){this.eventBus.on(E,e=>this.view.setAltView(e.alternateView)),this.eventBus.on(Oe,e=>this.view.setGridView(e.enabled))}};function A(e){return e/10}function Xe(e,t,n){return n-(t-1-e)}var j=null;function M(e){let t=e.code===`Space`||e.key===` `;if(!t&&e.key!==`Enter`)return;let n=e.currentTarget;if(t&&e.type===`keyup`){let e=j!==null&&j===n;if(j=null,!e)return}else t&&!e.repeat&&(j=n,n?.addEventListener(`focusout`,()=>{j===n&&(j=null)},{once:!0}));e.stopPropagation()}function Ze(e){e.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}var Qe=`pointer-events-none absolute bottom-0 start-0 h-0.5 w-(--time-left) motion-reduce:hidden`,$e=`bg-yellow-400 transition-[width] duration-100 ease-linear`;function et(e,t=$e){let n=Math.min(Math.max(e,0),1);return _`<span
    aria-hidden="true"
    data-time-left=${n}
    class="${Qe} ${t}"
    style=${`--time-left: ${n*100}%`}
  ></span>`}var tt=`pointer-events-none absolute inset-0 bg-linear-to-l from-current/40 via-current/10 via-55% to-transparent opacity-50 animate-event-arrive motion-reduce:animate-none`;function nt(e){return Ke.sanitize(e,{ALLOWED_TAGS:[`span`,`img`],ALLOWED_ATTR:[`src`,`alt`,`class`,`style`],ALLOWED_URI_REGEXP:/^https:\/\/cdn\.jsdelivr\.net\/gh\/twitter\/twemoji/,ADD_ATTR:[`style`]})}function rt(e,t){let n=T[e];if(n.radius===0)return null;if(e===Ce.ResourceBoom){let e=Ae[Math.floor(t/16)];return e===void 0?null:je[e].regions[t%16]?.name??null}return n.regions[t]?.name??null}function it(e){return T[e].positive===!0}var at=``,ot=``,st=``,ct=/[-]/g,lt=/([][^-]*)/;function ut(e,t){let n=le(t)?u():`en`;try{return new Intl.ListFormat(n,{type:`conjunction`}).format(e)}catch{return e.join(`, `)}}function dt(e,t,n,r){let i=(e,t)=>t+e.replace(ct,``)+ot,a={};for(let[o,s]of Object.entries(t)){let t=o===r?st:n.includes(o)?at:void 0;if(typeof s==`number`)a[o]=s;else if(typeof s==`string`)a[o]=t?i(s,t):s;else{let n=s.values.map(e=>t?i(e,t):e);a[o]=ut(s.rest===void 0?n:[...n,s.rest],e)}}return l(e,a).split(lt).map((e,t)=>{if(t%2==0)return{text:e,strong:!1};let n=e.slice(1);return e[0]===st?{text:n,strong:!1,emoji:!0}:{text:n,strong:!0}}).filter(e=>e.text!==``)}var ft={"events_display.salvo_report":`events_display.salvo_report_none`,"events_display.salvo_suffered":`events_display.salvo_suffered_none`,"events_display.bomb_report":`events_display.bomb_report_none`,"events_display.bomb_suffered":`events_display.bomb_suffered_none`},pt=3,mt=new Set([`events_display.attack_troops_marching`,`events_display.attack_reinforcements_coming`]),ht=.01,gt=1200,_t={"events_display.atom_bomb_inbound":`events_display.atom_bomb_inbound_count`,"events_display.hydrogen_bomb_inbound":`events_display.hydrogen_bomb_inbound_count`,"events_display.mirv_inbound_alarm":`events_display.mirv_inbound_alarm_count`},vt=new Set([m.NUKE_INBOUND,m.HYDROGEN_BOMB_INBOUND,m.MIRV_INBOUND,m.NUKE_DETONATED,m.NAVAL_INVASION_INBOUND,m.ATTACK_REQUEST,m.ALLIANCE_ACCEPTED,m.ALLIANCE_REJECTED,m.ALLIANCE_BROKEN,m.RENEW_ALLIANCE,m.CONQUERED_PLAYER,m.CHAT,m.DONATION_RECEIVED,m.WORLD_EVENT,m.UNDER_ATTACK]),N=e=>vt.has(e.type)&&!e.minor,P=(e,t)=>e.createdAt-t.createdAt,yt=e=>e.filter(e=>!N(e)).sort(P).slice(-4);function F(e,t,n,r){let i=dt(e,t,n,r);return{description:i.map(e=>e.text).join(``),parts:i}}var bt={[m.ATTACK_FAILED]:`sword`,[m.ATTACK_CANCELLED]:`sword`,[m.ATTACK_REQUEST]:`target`,[m.CONQUERED_PLAYER]:`sword`,[m.MIRV_INBOUND]:`mirv`,[m.NUKE_INBOUND]:`atom-bomb`,[m.NUKE_DETONATED]:`atom-bomb`,[m.HYDROGEN_BOMB_INBOUND]:`hydrogen-bomb`,[m.NAVAL_INVASION_INBOUND]:`boat`,[m.SAM_MISS]:`sam-launcher`,[m.SAM_HIT]:`sam-launcher`,[m.CAPTURED_ENEMY_UNIT]:`sword`,[m.UNIT_DESTROYED]:`explosion`,[m.ALLIANCE_ACCEPTED]:`alliance`,[m.ALLIANCE_REJECTED]:`alliance`,[m.ALLIANCE_REQUEST]:`alliance-request`,[m.ALLIANCE_BROKEN]:`break-alliance`,[m.ALLIANCE_EXPIRED]:`alliance`,[m.DONATION_SENT]:`donate-gold`,[m.DONATION_RECEIVED]:`donate-gold`,[m.CHAT]:`chat`,[m.RENEW_ALLIANCE]:`alliance`,[m.WORLD_EVENT]:`warning`,[m.UNDER_ATTACK]:`sword`},xt=new Set([m.CONQUERED_PLAYER,m.DONATION_RECEIVED]),St=`hud-panel rounded-lg sm:max-lg:landscape:rounded-l-none overflow-x-hidden overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,Ct=`grid grid-rows-[minmax(0,1fr)] gap-1 min-h-0`,wt=`max-h-[calc(12vh/var(--hud-zoom,1))] lg:max-h-[calc(22vh/var(--hud-zoom,1))]`,Tt=`max-h-[calc(30vh/var(--hud-zoom,1))] lg:max-h-[calc(40vh/var(--hud-zoom,1))]`,Et=`relative overflow-clip not-first:shadow-[inset_0_1px_var(--color-hud-line)]`,Dt=`grid animate-event-out`,I=`relative grid w-full grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 ps-2 pe-2.5 text-start animate-hud-rise motion-reduce:animate-none`,Ot=I.replace(`grid-cols-[1.25rem_minmax(0,1fr)]`,`grid-cols-[1.25rem_minmax(0,1fr)_auto]`),kt=`pointer-fine:hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,At=`flex items-center justify-center`,jt=`sov-see-it ms-auto shrink-0 self-center inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px]/4 font-semibold`,Mt=`min-w-0 wrap-anywhere`,Nt={important:{body:`py-1.5`,icon:`h-5 lg:h-6`,iconSize:16,text:`text-[15px]/5 lg:text-base/6 text-white/80`,strong:`font-bold text-white`},routine:{body:`py-1`,icon:`h-4 lg:h-5`,iconSize:14,text:`text-[13px]/4 lg:text-sm/5 text-white/70`,strong:`font-semibold text-white`}},Pt=`text-[13px]/5 lg:text-sm/6 text-white/80`,Ft=`inline-block text-[1.33em] leading-[0] translate-y-[0.1em] text-white`,It=`text-yellow-400`,Lt=`col-start-3 row-start-1 min-w-[3ch] text-end font-semibold tabular-nums`,Rt={[m.NUKE_INBOUND]:`text-yellow-300`,[m.HYDROGEN_BOMB_INBOUND]:`text-yellow-300`,[m.NUKE_DETONATED]:`text-red-500`,[m.UNDER_ATTACK]:`text-red-400`,[m.NAVAL_INVASION_INBOUND]:`text-orange-300`},zt=`pointer-events-none absolute inset-0 border-s-3 border-current bg-linear-to-r rtl:bg-linear-to-l from-current/30 via-current/10 via-70% to-current/6`,Bt=`text-[15px]/5 lg:text-base/6 text-white`,Vt=`pointer-events-none absolute inset-0 bg-hud-alarm bg-linear-to-l from-red-600/55 via-red-700/28 via-60% to-red-700/18 shadow-hud-alarm animate-event-alarm motion-reduce:animate-none`,Ht=`text-[15px]/5 lg:text-base/6 font-bold text-white`,Ut=`text-yellow-300`,Wt=`items-center gap-1 text-yellow-300`,Gt=`hud-sheet:not-first:hidden animate-event-alarm-sign motion-reduce:animate-none`,L=e=>e.type===m.MIRV_INBOUND,R=class extends p{updated(e){super.updated(e),this.keepBlocksAtBottom();let t=[this._eventsContainer,this._importantEventsContainer].filter(e=>!!e);if(typeof ResizeObserver<`u`&&(t.length!==this.resizedBlocks.length||t.some((e,t)=>e!==this.resizedBlocks[t]))){this.blockResize??=new ResizeObserver(()=>this.keepBlocksAtBottom()),this.blockResize.disconnect();for(let e of t)this.blockResize.observe(e);this.resizedBlocks=t}}disconnectedCallback(){super.disconnectedCallback(),this.blockResize?.disconnect(),this.resizedBlocks=[]}keepBlocksAtBottom(){this._eventsContainer&&this._shouldScrollToBottom&&this.pinToBottom(this._eventsContainer),this._importantEventsContainer&&this._shouldScrollImportantToBottom&&this.pinToBottom(this._importantEventsContainer)}pinToBottom(e){e.scrollTop=e.scrollHeight,this.pinnedAt.set(e,e.scrollTop),this.markCut(e)}markCut(e){e.toggleAttribute(`data-cut`,e.scrollTop>2)}constructor(){super(),this.active=!1,this.events=[],this.leaving=[],this.drawn=new Set,this.nextEventID=0,this.userSettings=new v,this._isVisible=!1,this._shouldScrollToBottom=!0,this._shouldScrollImportantToBottom=!0,this.blockResize=null,this.resizedBlocks=[],this.pinnedAt=new WeakMap,this.onBlockScroll=e=>{let t=e.currentTarget;if(this.markCut(t),this.pinnedAt.get(t)===t.scrollTop)return;this.pinnedAt.delete(t);let n=t.scrollHeight-t.scrollTop-t.clientHeight<5;t===this._eventsContainer?this._shouldScrollToBottom=n:t===this._importantEventsContainer&&(this._shouldScrollImportantToBottom=n)},this.updateMap=[[w.DisplayEvent,this.onDisplayMessageEvent.bind(this)],[w.DisplayChatEvent,this.onDisplayChatEvent.bind(this)],[w.AllianceRequest,this.onAllianceRequestEvent.bind(this)],[w.AllianceRequestReply,this.onAllianceRequestReplyEvent.bind(this)],[w.BrokeAlliance,this.onBrokeAllianceEvent.bind(this)],[w.TargetPlayer,this.onTargetPlayerEvent.bind(this)],[w.Emoji,this.onEmojiMessageEvent.bind(this)],[w.UnitIncoming,this.onUnitIncomingEvent.bind(this)],[w.AllianceExpired,this.onAllianceExpiredEvent.bind(this)],[w.DonateEvent,this.onDonateEvent.bind(this)],[w.WorldEvent,this.onWorldEvent.bind(this)]],this.initGeneration=0,this.allianceConfirmationUnsub=null,this.onAllianceRequestSentConfirmationBound=this.onAllianceRequestSentConfirmation.bind(this),this.massingSince=new Map,this.worldEventsShown=new Set,this.seenAttacks=new Set,this.lastAttackAlert=new Map,this.events=[]}unsubscribeBus(){this.allianceConfirmationUnsub?.(),this.allianceConfirmationUnsub=null}init(){this.unsubscribeBus();let e=++this.initGeneration,t=this.eventBus;return t&&(t.on(Ee,this.onAllianceRequestSentConfirmationBound),this.allianceConfirmationUnsub=()=>t.off?.(Ee,this.onAllianceRequestSentConfirmationBound)),()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.unsubscribeBus(),this.events=[],this.seenAttacks.clear(),this.lastAttackAlert.clear(),this.leaving=[],this.drawn.clear(),this.active=!1,this._isVisible=!1,this.requestUpdate()}onAllianceRequestSentConfirmation(e){let t=this.game.myPlayer();!t||e.requestor.id()!==t.id()||e.recipient.isRequestingAllianceWith(e.requestor)||this.addEvent({...F(`events_display.alliance_request_sent`,{name:e.recipient.displayName()},[`name`]),type:m.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipient.smallID()})}tick(){if(this.active=!0,this._eventsContainer){let e=this._eventsContainer;this._shouldScrollToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollToBottom=!0;if(this._importantEventsContainer){let e=this._importantEventsContainer;this._shouldScrollImportantToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollImportantToBottom=!0;!this._isVisible&&!this.game.inSpawnPhase()&&(this._isVisible=!0,this.requestUpdate());let e=this.game.myPlayer();if(!e||!e.isAlive()){this._isVisible&&(this._isVisible=!1,this.leaving=[],this.requestUpdate());return}let t=this.nextEventID,n=this.game.updatesSinceLastTick();if(n)for(let[e,t]of this.updateMap)n[e]?.forEach(t);this.watchIncomingAttacks(e);let r=this._isVisible&&!this.game.config().isReplay()&&!this.game.isCatchingUp();for(let e of this.events)r&&(e.id>=t||e.joined)&&N(e)&&(e.spoken=e.description,e.spokenAt=this.game.ticks()),e.joined=!1;let i=this.events.filter(e=>{let t=this.game.ticks()-e.createdAt,n=t>=80||t<0;if(e.missileGroup)return this.keepMissileGroup(e,n);if(e.requestedAt!==void 0)return t>=0&&this.isRequestOpen(e);let r=(e.type===m.NUKE_INBOUND||e.type===m.HYDROGEN_BOMB_INBOUND||e.type===m.MIRV_INBOUND||e.type===m.NAVAL_INVASION_INBOUND)&&e.unitView!==void 0&&!e.unitView.isActive(),i=!n&&!r;return!i&&e.onDelete&&e.onDelete(),i}),a=i.filter(e=>e.requestedAt===void 0).sort(P);if(a.length>30){let e=new Set(a.slice(0,-30));i=i.filter(t=>!e.has(t))}this.events.length!==i.length&&(this.foldAway(this.events.filter(e=>!i.includes(e))),this.events=i,this.requestUpdate());let o=this.game.ticks();this.leaving=this.leaving.filter(e=>e.createdAt<=o),this.requestUpdate()}foldAway(e){if(!this._isVisible||document.hidden||x())return;let t=yt(this.events),n=this.game.ticks();this.leaving=[...this.leaving,...e.filter(e=>e.createdAt<=n&&this.drawn.has(e)&&(N(e)||t.includes(e)))]}endLeaving(e,t){e.target===e.currentTarget&&(this.leaving=this.leaving.filter(e=>e!==t),this.requestUpdate())}addEvent(e){this.events=[...this.events,{...e,id:this.nextEventID++}],this.requestUpdate()}keepMissileGroup(e,t){let n=e.missileGroup,r=n.units.length;return n.units=n.units.filter(e=>e.isActive()),!t&&n.units.length>0?(n.units.length!==r&&(e.unitView=n.units[0],Object.assign(e,this.missileGroupSentence(n))),!0):(e.onDelete?.(),!1)}isRequestOpen(e){let t=this.game.playerBySmallID(e.focusID);return this.requestTicksLeft(e.requestedAt)>=0&&t.isAlive()&&this.game.myPlayer()?.isRequestingAllianceWith(t)===!0}requestTicksLeft(e){return Xe(e,this.game.ticks(),this.game.config().allianceRequestDuration())}missileGroupSentence(e){return e.units.length===1?F(e.messageKey,{name:e.senderName},[`name`]):F(e.countKey,{name:e.senderName,count:e.units.length},[`name`])}addInboundMissile(e,t,n,r){let i=e.owner(),a=i.smallID(),o=this.events.find(e=>e.type===r&&e.missileGroup?.senderID===a);if(o){let t=o.missileGroup;t.units.some(t=>t.id()===e.id())||(t.units.push(e),o.joined=L(o)),Object.assign(o,this.missileGroupSentence(t)),o.createdAt=this.game.ticks(),this.events=[...this.events],this.requestUpdate();return}let s={senderID:a,senderName:i.displayName(),messageKey:t,countKey:n,units:[e]};this.addEvent({...this.missileGroupSentence(s),type:r,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:e,missileGroup:s})}addCapturedShip(e,t){let n=this.game.ticks(),r=this.events.find(e=>{let t=n-e.createdAt;return e.captureGroup!==void 0&&t>=0&&t<80}),i=r?.captureGroup??{count:0,capturers:new Map};i.count++,i.capturers.set(e,(i.capturers.get(e)??0)+1);let a={...this.capturedShipsSentence(i),createdAt:n,focusID:e,unitView:t};if(r){Object.assign(r,a),this.events=[...this.events],this.requestUpdate();return}this.addEvent({...a,type:m.UNIT_DESTROYED,highlight:!0,captureGroup:i})}addStrikeReport(e){let t=this.game.ticks(),n=this.events.find(n=>{let r=t-n.createdAt;return n.strikeReport?.key===e.message&&n.focusID===e.focusPlayerID&&r>=0&&r<80}),{name:r,hits:i,lost:a}=this.resolveParams(e),o=n?.strikeReport??{key:e.message,hits:new Map,lost:0};for(let[e,t]of Ge(String(i)))We(o.hits,e,t);o.lost+=Number(a);let s=Math.floor(o.lost/10),c={...o.hits.size+s===0?F(ft[e.message],{name:r},[`name`]):F(e.message,{name:r,...Ue(o.hits),soldiers:s,troops:S(o.lost)},[`name`,`troops`]),createdAt:t,focusTile:e.focusTile};if(n){Object.assign(n,c),this.events=[...this.events],this.requestUpdate();return}this.addEvent({...c,type:e.messageType,highlight:!0,focusID:e.focusPlayerID,strikeReport:o})}capturedShipsSentence(e){let t=[...e.capturers.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>this.game.playerBySmallID(e).displayName());if(e.count===1)return F(`events_display.trade_ship_captured`,{name:t[0]},[`name`]);let n=t.length<=pt?t:t.slice(0,pt-1),r=n.length<t.length?l(`events_display.other_players_count`,{count:t.length-n.length}).replace(/ /g,`\xA0`):void 0;return F(`events_display.trade_ships_captured`,{count:e.count,names:{values:n,rest:r}},[`names`])}resolveParams(e){let t=e.params??{};if((e.message===`events_display.missile_intercepted`||e.message===`events_display.unit_destroyed`)&&typeof t.unit==`string`&&t.unit.startsWith(`unit_type.`)&&(t={...t,unit:l(t.unit)}),t.name===void 0||e.focusPlayerID===void 0)return t;let n=this.game.playerBySmallID(e.focusPlayerID);return n.isPlayer()?{...t,name:n.displayName()}:t}isNewMassing(e){let t=this.game.ticks(),n=this.massingSince.get(e);return this.massingSince.set(e,t),n!==void 0&&t>=n&&t-n<gt?!1:!(this.game.myPlayer()?.incomingAttacks()??[]).some(t=>t.attackerID===e)}onDisplayMessageEvent(e){let t=this.game.myPlayer();if(e.playerID!==null&&(!t||t.smallID()!==e.playerID)||e.message===`events_display.received_gold_from_captured_ship`)return;if(e.message===`events_display.trade_ship_captured`&&e.focusPlayerID!==void 0){this.addCapturedShip(e.focusPlayerID,e.unitID===void 0?void 0:this.game.unit(e.unitID));return}if(e.message in ft){this.addStrikeReport(e);return}if(e.message===`events_display.army_massing`&&e.focusPlayerID!==void 0&&!this.isNewMassing(e.focusPlayerID))return;let n={description:e.message};if(e.message.startsWith(`events_display.`)){let t=this.resolveParams(e),r=Object.keys(t).filter(e=>typeof t[e]==`string`);n=F(e.message,t,r)}let r=mt.has(e.message);if(r){let e=this.game.ticks(),t=this.events.find(t=>t.marching&&t.createdAt<=e&&e-t.createdAt<80);if(t!==void 0){Object.assign(t,n,{createdAt:e}),this.events=[...this.events],this.requestUpdate();return}}let i=e.unitID===void 0?void 0:this.game.unit(e.unitID);this.addEvent({...n,marching:r,createdAt:this.game.ticks(),highlight:!0,type:e.messageType,unsafeDescription:!0,unitView:i,focusID:e.focusPlayerID,focusTile:e.focusTile})}onDisplayChatEvent(e){let t=this.game.myPlayer();if(e.playerID===null||!t||t.smallID()!==e.playerID)return;let n=l(`chat.${e.category}.${e.key}`),r=n;if(e.target)try{let t=this.game.player(e.target)?.displayName()??e.target;r=n.replace(`[P1]`,t)}catch(t){console.warn(`Failed to resolve player for target ID '${e.target}'`,t);return}let i=``,a;if(e.recipient!==null){let t=this.game.player(e.recipient);i=t?t.displayName():``,a=t?.smallID()}let o=!e.isFrom;this.addEvent({...F(o?`chat.to`:`chat.from`,{user:i,msg:r},[`user`]),createdAt:this.game.ticks(),highlight:!o,minor:o,type:m.CHAT,unsafeDescription:!1,focusID:a}),o||this.eventBus.emit(new D(`message`))}onAllianceRequestEvent(e){let t=this.game.myPlayer();if(!t||e.requestorID!==t.smallID())return;let n=this.events.find(t=>t.type===m.ALLIANCE_REQUEST&&t.focusID===e.recipientID&&t.requestedAt===void 0);if(n){n.requestedAt=e.createdAt,this.requestUpdate();return}let r=this.game.playerBySmallID(e.recipientID);this.addEvent({...F(`events_display.alliance_request_sent`,{name:r.displayName()},[`name`]),type:m.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipientID,requestedAt:e.createdAt})}onAllianceRequestReplyEvent(e){let t=this.game.myPlayer();if(!t||e.request.requestorID!==t.smallID())return;this.events=this.events.filter(t=>t.requestedAt===void 0||t.focusID!==e.request.recipientID);let n=this.game.playerBySmallID(e.request.recipientID);this.addEvent({...F(`events_display.alliance_request_status`,{name:n.displayName(),status:e.accepted?l(`events_display.alliance_accepted`):l(`events_display.alliance_rejected`)},[`name`]),type:e.accepted?m.ALLIANCE_ACCEPTED:m.ALLIANCE_REJECTED,highlight:!0,createdAt:this.game.ticks(),focusID:e.request.recipientID}),this.eventBus.emit(new D(e.accepted?`alliance-accepted`:`alliance-declined`))}onBrokeAllianceEvent(e){let t=this.game.myPlayer();if(!t)return;let n=this.game.playerBySmallID(e.betrayedID),r=this.game.playerBySmallID(e.traitorID);if(!n.isDisconnected())if(!n.isTraitor()&&r===t){this.eventBus.emit(new D(`alliance-broken`));let t=Math.round((1-this.game.config().traitorDefenseDebuff())*100),r=Math.floor(A(this.game.config().traitorDuration())),i=r===1?l(`events_display.duration_second`):l(`events_display.duration_seconds_plural`,{seconds:r});this.addEvent({...F(`events_display.betrayal_description`,{name:n.displayName(),malusPercent:t,durationText:i},[`name`]),type:m.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.betrayedID})}else n===t&&(this.eventBus.emit(new D(`alliance-broken`)),this.addEvent({...F(`events_display.betrayed_you`,{name:r.displayName()},[`name`]),type:m.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.traitorID}))}onAllianceExpiredEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.player1ID===t.smallID()?e.player2ID:e.player2ID===t.smallID()?e.player1ID:null;if(n===null)return;let r=this.game.playerBySmallID(n);!r||!t.isAlive()||!r.isAlive()||this.addEvent({...F(`events_display.alliance_expired`,{name:r.displayName()},[`name`]),type:m.ALLIANCE_EXPIRED,highlight:!0,createdAt:this.game.ticks(),focusID:n})}onWorldEvent(e){let t=e.kind,n=T[t];if(n===void 0||e.phase===we.Strike)return;if(e.phase===we.End){if(!this.worldEventsShown.delete(e.id))return}else{if(!this.worldEventTouchesMe(e))return;this.worldEventsShown.add(e.id)}let r=rt(t,e.region),i=l(r===null?`world_event.everywhere`:`world_region.${r}`),a=e.phase===we.End;this.addEvent({...F(`world_event.${n.key}.${a?`ended`:`warning`}`,{region:i},[`region`]),type:m.WORLD_EVENT,icon:it(t)?`gold`:`warning`,highlight:!a,minor:a,createdAt:this.game.ticks(),focusTile:e.radius>0?e.tile:void 0})}worldEventTouchesMe(e){if(e.radius<=0)return!0;let t=this.game.myPlayer();if(t===null||!t.isAlive())return!1;let n=e.radius+6,r=this.game.x(e.tile),i=this.game.y(e.tile),a=n*n;for(let e of t.units()){let t=e.tile(),n=this.game.x(t)-r,o=this.game.y(t)-i;if(n*n+o*o<=a)return!0}let o=t.smallID(),s=this.game.width(),c=this.game.height();for(let e=Math.max(0,i-n);e<=Math.min(c-1,i+n);e+=2)for(let t=Math.max(0,r-n);t<=Math.min(s-1,r+n);t+=2){let n=t-r,s=e-i;if(!(n*n+s*s>a)&&this.game.ownerID(this.game.ref(t,e))===o)return!0}return!1}onDonateEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.recipientId===t.id(),r=e.senderId===t.id();if(!n&&!r)return;let i=n?this.game.player(e.senderId):this.game.player(e.recipientId),a=e.donationType===`gold`,o=n?a?`events_display.received_gold_from_player`:`events_display.received_troops_from_player`:a?`events_display.sent_gold_to_player`:`events_display.sent_troops_to_player`,s={name:i.displayName(),[a?`gold`:`troops`]:a?C(e.amount):S(Number(e.amount))};this.addEvent({...F(o,s,[`name`,`gold`,`troops`]),type:n?m.DONATION_RECEIVED:m.DONATION_SENT,icon:a?`donate-gold`:`donate-troops`,highlight:!0,createdAt:this.game.ticks(),focusID:i.smallID()})}onTargetPlayerEvent(e){let t=this.game.playerBySmallID(e.playerID),n=this.game.myPlayer();if(!n||!n.isFriendly(t))return;let r=this.game.playerBySmallID(e.targetID);this.addEvent({...F(`events_display.attack_request`,{name:t.displayName(),target:r.displayName()},[`name`,`target`]),type:m.ATTACK_REQUEST,highlight:!0,createdAt:this.game.ticks(),focusID:e.targetID})}emitGoToPlayerEvent(e){let t=this.game.playerBySmallID(e);t&&this.eventBus.emit(new Ne(t))}emitGoToUnitEvent(e){this.eventBus.emit(new Be(e))}onEmojiMessageEvent(e){let t=this.game.myPlayer();if(!t)return;let r=e.emoji.recipientID===`AllPlayers`?n:this.game.playerBySmallID(e.emoji.recipientID),i=this.game.playerBySmallID(e.emoji.senderID);if(r===t){if(!this.userSettings.emojis())return;let t=i.displayName();this.addEvent({description:`${t}: ${e.emoji.message}`,parts:[{text:t,strong:!0},{text:`: `,strong:!1},{text:e.emoji.message,strong:!1,emoji:!0}],type:m.CHAT,icon:`emoji`,highlight:!0,createdAt:this.game.ticks(),focusID:e.emoji.senderID})}else i===t&&r!==`AllPlayers`?this.addEvent({...F(`events_display.sent_emoji`,{name:r.displayName(),emoji:e.emoji.message},[`name`],`emoji`),type:m.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks(),focusID:r.smallID()}):i===t&&this.addEvent({...F(`events_display.sent_emoji_all`,{emoji:e.emoji.message},[],`emoji`),type:m.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks()})}watchIncomingAttacks(e){let t=new Set;for(let n of e.incomingAttacks()){if(t.add(n.id),this.seenAttacks.has(n.id)||n.retreating)continue;if(n.troops<e.troops()*ht){t.delete(n.id);continue}let r=this.game.playerBySmallID(n.attackerID);if(!r.isPlayer())continue;let i=r,a=this.lastAttackAlert.get(n.attackerID);a!==void 0&&this.game.ticks()-a<150||(this.lastAttackAlert.set(n.attackerID,this.game.ticks()),this.addEvent({...F(`events_display.under_attack`,{name:i.displayName(),troops:S(n.troops)},[`name`,`troops`]),createdAt:this.game.ticks(),highlight:!0,type:m.UNDER_ATTACK,unsafeDescription:!1,goTo:()=>void this.goToAttack(i,n.id)}),this.eventBus.emit(new D(`message`)))}this.seenAttacks=t}async goToAttack(e,t){let n=(await e.attackClusteredPositions(t))[0]?.positions[0];n?this.eventBus.emit(new Pe(n.x,n.y)):this.emitGoToPlayerEvent(e.smallID())}onUnitIncomingEvent(e){let t=this.game.myPlayer();if(!t||t.smallID()!==e.playerID)return;let n=this.game.unit(e.unitID),r=_t[e.message];if(n&&r){this.addInboundMissile(n,e.message,r,e.messageType);return}let i={description:e.message};if(e.message.startsWith(`events_display.`)&&n){let t={name:n.owner().displayName()};e.messageType===m.NAVAL_INVASION_INBOUND&&(t.troops=S(n.troops())),i=F(e.message,t,[`name`,`troops`])}this.addEvent({...i,type:e.messageType,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:n})}getEventDescription(e){return e.unsafeDescription?te(nt(e.description)):e.description}renderBetrayalDebuffTimer(){let e=this.game.myPlayer();if(!e||!e.isTraitor())return _``;let t=e.getTraitorRemainingTicks(),n=Math.ceil(A(t));if(n<=0)return _``;let r=Nt.important;return _`
      <li data-betrayal-debuff class=${Et}>
        <div class="${I} ${r.body}">
          <span class="${At} ${r.icon} ${It}">
            <of-icon name="traitor" size=${r.iconSize}></of-icon>
          </span>
          <span class="${Mt} ${r.text}">
            ${l(`events_display.betrayal_debuff_ends`,{time:n})}
          </span>
        </div>
        ${et(t/this.game.config().traitorDuration())}
      </li>
    `}renderEventRow(e,t){let n=Nt[t],r=this.leaving.includes(e),i=t===`important`&&xt.has(e.type),a=ve(e.type),o=Object.keys(ee).find(e=>ee[e]===a),s=L(e),c=t===`important`?Rt[e.type]:void 0,u=t===`important`&&o!==`info`&&!s&&!c,d=s?Ut:c??a,f=s?Ht:c?Bt:i?Pt:n.text,p=t=>He(e.createdAt,_`<span class="${t} ${Wt} ${n.icon}">
          <of-icon
            name="warning"
            size=${n.iconSize}
            class=${Gt}
          ></of-icon>
          <of-icon
            name="warning"
            size=${n.iconSize}
            class=${Gt}
          ></of-icon>
        </span>`),m=_`
      <span class="${At} ${n.icon} ${d}">
        <of-icon
          name=${e.icon??bt[e.type]}
          size=${n.iconSize}
        ></of-icon>
      </span>
      <span class="${Mt} ${f}">
        ${s?_`${p(`float-end ms-2 flex`)}${p(`me-1 inline-flex align-top`)}`:``}
        ${e.parts?e.parts.map(e=>e.strong?_`<strong dir="auto" class=${n.strong}
                      >${e.text}</strong
                    >`:e.emoji?_`<span data-emoji class=${Ft}>${e.text}</span>`:e.text):this.getEventDescription(e)}
      </span>
      ${e.requestedAt===void 0?``:_`<span
              data-row-seconds
              aria-hidden="true"
              class="${Lt} ${n.text}"
              >${ne(Math.ceil(A(this.requestTicksLeft(e.requestedAt))))}</span
            >`}
    `,{focusID:h,focusTile:g,unitView:v}=e,y=e.goTo??(g===void 0?v&&(c!==void 0||!h)?()=>this.emitGoToUnitEvent(v):h?()=>this.emitGoToPlayerEvent(h):void 0:()=>this.eventBus.emit(new Pe(this.game.x(g),this.game.y(g)))),b=y!==void 0&&c!==void 0?_`<span data-see-it aria-hidden="true" class="${jt}"
            ><of-icon name="target" size="14"></of-icon
            >${l(`events_display.see_where`)}</span
          >`:``;return _`
      <li
        data-event-row
        data-tier=${t}
        data-tone=${o}
        ?data-quiet=${i}
        ?data-request-pending=${e.requestedAt!==void 0}
        ?data-alarm=${s}
        ?data-threat=${c!==void 0}
        ?data-leaving=${r}
        ?inert=${r}
        class="${Et} ${r?Dt:``}"
        @animationend=${t=>this.endLeaving(t,e)}
        @animationcancel=${t=>this.endLeaving(t,e)}
      >
        ${u?_`<span data-tint class="${tt} ${a}"></span>`:``}
        ${c?_`<span
                data-threat-mark
                class="${zt} ${c}"
              ></span>`:``}
        ${s?He(e.createdAt,_`<span data-alarm-fill class=${Vt}></span>`):``}
        ${y?_`<button
                type="button"
                class="${b?Ot:I} ${n.body} ${kt}"
                @mousedown=${Ze}
                @click=${y}
              >
                ${m}${b}
              </button>`:_`<div class="${I} ${n.body}">${m}</div>`}
      </li>
    `}render(){if(!this.active||!this._isVisible)return this.drawn.clear(),_``;let e=this.game.myPlayer(),t=!!(e&&e.isTraitor()&&e.getTraitorRemainingTicks()>0),n=[...this.events,...this.leaving].filter(N).sort(P),r=[...yt(this.events),...this.leaving.filter(e=>!N(e))].sort(P);this.drawn=new Set([...n,...r]);let i=this.events.filter(e=>e.spoken!==void 0);return _`
      <div
        class="${Ct} w-full min-[1200px]:w-96 max-w-full"
        @keydown=${M}
        @keyup=${M}
      >
        <div
          role="log"
          aria-relevant="additions"
          aria-label=${l(`events_display.log_label`)}
          class="sr-only"
        >
          ${k(i.filter(e=>!L(e)),e=>e.id,e=>_`<p>${e.spoken}</p>`)}
        </div>
        <div aria-live="assertive" class="sr-only">
          ${k(i.filter(L),e=>`${e.id}-${e.spokenAt}`,e=>_`<p>${e.spoken}</p>`)}
        </div>
        ${r.length>0?_`
                <div
                  class="${St} ${wt} events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${k(r,e=>e.id,e=>this.renderEventRow(e,`routine`))}
                  </ul>
                </div>
              `:``}
        ${n.length>0||t?_`
                <div
                  class="${St} ${Tt} important-events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${k(n,e=>e.id,e=>this.renderEventRow(e,`important`))}
                    ${t?this.renderBetrayalDebuffTimer():``}
                  </ul>
                </div>
              `:``}
      </div>
    `}createRenderRoot(){return this}};g([r()],R.prototype,`_isVisible`,void 0),g([d(`.events-container`)],R.prototype,`_eventsContainer`,void 0),g([d(`.important-events-container`)],R.prototype,`_importantEventsContainer`,void 0),R=g([c(`events-display`)],R);var Kt={playerType:`leaderboard.desc_playerType`,tiles:`leaderboard.desc_owned`,goldIncomePerMin:`leaderboard.desc_goldIncomePerMin`,shipTradeGoldPerMin:`leaderboard.desc_shipTradeGoldPerMin`,piracyGoldPerMin:`leaderboard.desc_piracyGoldPerMin`,trainTradeGoldPerMin:`leaderboard.desc_trainTradeGoldPerMin`,maxtroops:`leaderboard.desc_maxtroops`},qt=`fixed z-9400 hud-modal rounded-lg max-w-62 px-2.5 py-1.5 pointer-events-none text-white`,Jt=`text-[13px] font-bold`,Yt=`text-xs text-white/70`,Xt=`mt-1 border-t border-white/12 pt-1 text-[11px] text-white/55`,Zt=6,z=8,B=class extends p{constructor(...e){super(...e),this.column=null,this.anchor=null,this.hint=!1,this.tooltipId=``,this.portal=null}createRenderRoot(){return this}disconnectedCallback(){this.removePortal(),super.disconnectedCallback()}updated(){let e=this.column,n=this.anchor;if(e===null||n===null||!n.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal));let r=Kt[e.id];Se(_`<div
        id=${this.tooltipId}
        class=${qt}
        role="tooltip"
        data-column-tooltip
      >
        <div class=${Jt}>${l(e.labelKey)}</div>
        ${r===void 0?t:_`<div class=${Yt}>${l(r)}</div>`}
        ${this.hint?_`<div class=${Xt}>
                ${l(`leaderboard.columns_hint`)}
              </div>`:t}
      </div>`,this.portal);let i=xe(this.portal,n),a=this.portal.firstElementChild,o=n.getBoundingClientRect(),s=a.offsetWidth*i,c=a.offsetHeight*i,u=Math.max(z,Math.min(o.left+(o.width-s)/2,window.innerWidth-z-s)),d=o.bottom+Zt,f=d+c+z<=window.innerHeight?d:o.top-Zt-c;a.style.left=`${u/i}px`,a.style.top=`${f/i}px`}removePortal(){this.portal?.remove(),this.portal=null}};g([o({attribute:!1})],B.prototype,`column`,void 0),g([o({attribute:!1})],B.prototype,`anchor`,void 0),g([o({type:Boolean})],B.prototype,`hint`,void 0),g([o({attribute:!1})],B.prototype,`tooltipId`,void 0),B=g([c(`column-tooltip`)],B);var Qt=600,$t=2*Qt,en=240,V=new class{constructor(){this.history=new Map}record(e,t,n){let r=this.history.get(e);(!r||r.length>0&&r[r.length-1].tick>n)&&(r=[],this.history.set(e,r)),r.push({...t,tick:n});let i=n-$t;for(;r.length>0&&r[0].tick<i;)r.shift();r.length>en&&r.splice(0,r.length-en)}forget(e){this.history.delete(e)}resetAll(){this.history.clear()}goldIncomePerMin(e){return this.rate(e,e=>e.income)}shipTradeGoldPerMin(e){return this.rate(e,e=>e.trade)}trainTradeGoldPerMin(e){return this.rate(e,e=>e.train)}piracyGoldPerMin(e){return this.rate(e,e=>e.piracy)}rate(e,t){let n=this.history.get(e);if(!n||n.length<2)return 0;let r=n[0],i=n[n.length-1],a=(i.tick-r.tick)/Qt;return a<=0?0:(t(i)-t(r))/a}};function H(e){return{width:`auto`,widest:()=>[`88.8M`],align:`end`,kinds:[`player`,`team`],isHideable:!0,...e,isOrderable:e.value!==void 0}}function U(e,t,n,r){return H({id:e,labelKey:t,headerVisual:{kind:`icon`,icon:r},widest:()=>[`888`],align:`center`,value:e=>e.totalUnitLevels(n),cell:e=>C(e.value)})}var tn={kind:`icon`,icon:`troops`},nn=[H({id:`rank`,labelKey:`leaderboard.rank`,headerVisual:{kind:`text`,text:`#`},width:`44px`,widest:()=>[],align:`center`,isHideable:!1,cell:e=>String(e.position)}),H({id:`clan`,labelKey:`leaderboard.clan`,headerVisual:{kind:`icon`,icon:`clan`},width:`66px`,widest:()=>[],align:`center`,kinds:[`player`],cell:e=>e.clanTag??``}),H({id:`player`,labelKey:`leaderboard.player`,headerVisual:{kind:`icon`,icon:`player`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`player`],isHideable:!1,cell:e=>e.name}),H({id:`playerType`,labelKey:`leaderboard.playerType`,headerVisual:{kind:`text`,text:`leaderboard.type`},menuIcon:`player-type`,kinds:[`player`],widest:()=>[l(`player_type.player`),l(`player_type.nation`),l(`player_type.bot`)],align:`center`,value:e=>{switch(e.type()){case a.Human:return 0;case a.Nation:return 1;case a.Bot:return 2;default:return 3}},cell:e=>{switch(e.value){case 0:return l(`player_type.player`);case 1:return l(`player_type.nation`);case 2:return l(`player_type.bot`);default:return`?`}}}),H({id:`team`,labelKey:`leaderboard.team`,headerVisual:{kind:`icon`,icon:`team`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`team`],isHideable:!1,cell:e=>e.name}),H({id:`tiles`,labelKey:`leaderboard.owned`,headerVisual:{kind:`icon`,icon:`land`},widest:()=>[be(99.9,1)],value:e=>e.numTilesOwned(),cell:(e,t)=>{let n=t.numLandTiles()-t.numTilesWithFallout(),r=n>0?e.value/n*100:0;return be(r,r<9.995?2:1)}}),H({id:`gold`,labelKey:`leaderboard.gold`,headerVisual:{kind:`icon`,icon:`gold`},headerAlign:`center`,widest:()=>[`888.8M`],value:e=>Number(e.gold()),cell:e=>C(e.value)}),H({id:`goldIncomePerMin`,labelKey:`leaderboard.goldIncomePerMin`,headerVisual:{kind:`icon`,icon:`gold`,superscript:{text:`/m`}},value:e=>V.goldIncomePerMin(e.smallID()),cell:e=>C(e.value)}),H({id:`shipTradeGoldPerMin`,labelKey:`leaderboard.shipTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`port`,superscript:{text:`/m`}},value:e=>V.shipTradeGoldPerMin(e.smallID()),cell:e=>C(e.value)}),H({id:`piracyGoldPerMin`,labelKey:`leaderboard.piracyGoldPerMin`,headerVisual:{kind:`icon`,icon:`warship`,superscript:{text:`/m`}},value:e=>V.piracyGoldPerMin(e.smallID()),cell:e=>C(e.value)}),H({id:`trainTradeGoldPerMin`,labelKey:`leaderboard.trainTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`factory`,superscript:{text:`/m`}},value:e=>V.trainTradeGoldPerMin(e.smallID()),cell:e=>C(e.value)}),H({id:`troops`,labelKey:`leaderboard.troops`,headerVisual:tn,value:e=>e.troops(),cell:e=>S(e.value)}),H({id:`maxtroops`,labelKey:`leaderboard.maxtroops`,headerVisual:{...tn,superscript:{icon:`max`}},headerAlign:`center`,value:(e,t)=>t.config().maxTroops(e),cell:e=>S(e.value)}),U(`cities`,`leaderboard.cities`,y.City,`city`),U(`ports`,`leaderboard.ports`,y.Port,`port`),U(`factories`,`leaderboard.factories`,y.Factory,`factory`),U(`silos`,`leaderboard.launchers`,y.MissileSilo,`missile-silo`),U(`sams`,`leaderboard.sams`,y.SAMLauncher,`sam-launcher`),U(`warships`,`leaderboard.warships`,y.Warship,`warship`),H({id:`allies`,labelKey:`leaderboard.allies`,headerVisual:{kind:`icon`,icon:`alliance`,color:`text-green-400`},widest:()=>[`88`],align:`center`,value:e=>e.allies().length,cell:e=>C(e.value)}),H({id:`betrayals`,labelKey:`leaderboard.betrayals`,headerVisual:{kind:`icon`,icon:`traitor`,color:`text-red-400`},widest:()=>[`88`],align:`center`,value:e=>e.betrayals(),cell:e=>C(e.value)})];function W(e){return nn.filter(t=>t.kinds.includes(e))}function rn(e){for(let t of e.playerViews()){if(!t.isAlive()){V.forget(t.smallID());continue}V.record(t.smallID(),{income:t.goldEarned(),trade:t.tradeGold(),train:t.trainGold(),piracy:t.piracyGold()},e.ticks())}}function an(e,t,n){let r=new Map;for(let i of n)i.value!==void 0&&r.set(i.id,i.value(e,t));return r}new Map(nn.map(e=>[e.id,e]));function on(e,t){if(e.length===0)return null;let n=Math.min(e.length-1,Math.max(0,Math.ceil(t.share*e.length)-1));return Math.max(t.min,Math.min(t.max,e[n]))}var sn=.5,G;function cn(e,t,n){return G===void 0&&(G=typeof OffscreenCanvas>`u`?null:new OffscreenCanvas(1,1).getContext(`2d`)),G===null?[...e].length*sn*n:(G.font=t,G.measureText(e).width)}var ln=300,un=50,dn=600,fn=class{constructor(e){this.last=null,this.jumpTicks=e}next(e,t,n){let r=this.last;return this.last={sort:e,tick:t,speed:n},r!==null&&r.sort===e&&t>=r.tick&&t-r.tick<=this.jumpTicks*Math.max(n,r.speed)}forget(){this.last=null}},pn=class{constructor(){this.index=new Map,this.moves=new Map}note(e){let t=new Map;this.moves=new Map,e.forEach((e,n)=>{t.set(e,n);let r=this.index.get(e);r!==void 0&&r!==n&&this.moves.set(e,{from:r,to:n})}),this.index=t}take(){let e=this.moves;return this.moves=new Map,e}drop(){this.moves=new Map}forget(){this.index=new Map,this.moves=new Map}},mn=class{constructor(){this.history=[],this.trends=new Map}note(e,t){let n=t.ticks();if(this.history[this.history.length-1]?.tick===n)return;for(this.history.push({tick:n,ranks:e});this.history.length>1&&this.history[1].tick<=n-ln;)this.history.shift();this.trends=new Map;let[r]=this.history,i=this.history.filter(e=>e.tick>n-un);if(!(r.tick>n-ln||t.ticksSinceStart()<dn))for(let[e,t]of r.ranks){let n=i.map(t=>t.ranks.get(e));n.every(e=>e!==void 0&&e<t)?this.trends.set(e,`up`):n.every(e=>e!==void 0&&e>t)&&this.trends.set(e,`down`)}}shown(e){return e.filter(e=>this.trends.has(e)).length*2>e.length?new Map:this.trends}forget(){this.history=[],this.trends=new Map}},hn=24,gn=180,_n=4,vn=4,yn=7,bn=`[--stats-room:50dvh] [--stats-floor:1] max-lg:landscape:[--stats-room:calc(100dvh-(4.625rem+var(--game-health-offset,0px))*var(--hud-zoom,1))]`,xn=4,Sn=3,Cn={duration:160,easing:`cubic-bezier(0.22, 1, 0.36, 1)`},wn=3e3,Tn=300,En={up:`leaderboard.trend_up`,down:`leaderboard.trend_down`},Dn={player:`leaderboard.players_table`,team:`leaderboard.teams_table`},On=.8,kn=.95,An=`relative mt-1 text-xs md:text-[13px] text-white max-[360px]:[--stats-chip:0px] [--stats-name:min(var(--stats-name-fit,100px),100px)] lg:[--stats-name:min(var(--stats-name-fit,140px),140px)] 2xl:[--stats-name:var(--stats-name-fit,10rem)]`,jn=5,Mn={few:{share:.99,min:72,max:153},many:{share:.9,min:72,max:120}},Nn=14,Pn=500,Fn=7,In=15,Ln=11,Rn=4,zn=`[scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,Bn=`h-5.5 md:h-6 lg:h-6.5 border-b border-white/15 font-bold`,Vn=`min-w-0 whitespace-nowrap`,Hn=`flex h-full w-full items-center gap-0.5`,Un=`px-0.75`,Wn=`group cursor-pointer pointer-fine:hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Gn={sorted:`text-white`,other:`text-white/85`},Kn=15,qn=`shrink-0 transition-transform duration-120 motion-reduce:transition-none`,Jn=9,Yn={start:{button:Un,chevron:``},center:{button:`relative px-2.25`,chevron:`absolute end-0 top-1/2 -translate-y-1/2`},end:{button:Un,chevron:`order-first`}},Xn={none:`rotate-90 opacity-0 pointer-fine:group-hover:opacity-60`,desc:`rotate-90 text-aquarius`,asc:`-rotate-90 text-aquarius`},Zn=`h-6 md:h-7 pb-px not-last:border-b not-last:border-white/5`,Qn={me:`bg-hud-held bg-linear-to-r from-malibu-blue/25 to-malibu-blue/25 hud-backdrop font-bold text-white`,mate:`font-bold text-white`,other:``},$n=`data-climbing:z-1 data-climbing:bg-hud-panel`,er=`data-climbing:bg-hud-panel`,tr={me:`pointer-fine:hover:from-malibu-blue/35 pointer-fine:hover:to-malibu-blue/35`,mate:`pointer-fine:hover:bg-white/6`,other:`pointer-fine:hover:bg-white/6`},nr=`border-s-2 border-aquarius`,rr=`sticky z-2`,ir=[`top-0`,`top-(--stats-row)`,`top-[calc(2*var(--stats-row))]`],ar=[`bottom-0`,`bottom-(--stats-row)`,`bottom-[calc(2*var(--stats-row))]`],or=`bg-hud-held hud-backdrop`,sr=`pointer-fine:hover:bg-linear-to-r pointer-fine:hover:from-white/6 pointer-fine:hover:to-white/6`,cr={bottom:`before:absolute before:inset-x-1 before:top-0 before:border-t before:border-dashed before:border-white/30`,top:`after:absolute after:inset-x-1 after:bottom-0 after:border-b after:border-dashed after:border-white/30`},lr=`flex min-w-0 items-center px-0.75 tabular-nums`,ur={start:`justify-start text-start`,center:`justify-center text-center`,end:`justify-end text-end`},dr={rank:`text-[11px] md:text-xs`,clan:`text-[11px]`,player:`md:text-sm`,team:`md:text-sm`},fr=`font-medium text-white`,pr=`me-1 size-2 shrink-0 rounded-xs inset-ring inset-ring-black/40 max-[360px]:hidden`,mr=`relative ms-auto shrink-0 ps-1 text-[11px]`,hr=`text-white/65`,gr={rank:`text-white/65`,player:fr,team:fr},_r=`font-medium text-white/85`,vr=`text-white/45`,yr={attack:{icon:`sword`,tone:`text-red-400`,label:`leaderboard.mark_attacking_you`},traitor:{icon:`traitor`,tone:`text-orange-400`,label:`leaderboard.mark_traitor`},ally:{icon:`alliance`,tone:`text-green-400`,label:`leaderboard.mark_ally`},embargo:{icon:`embargo`,tone:`text-amber-400`,label:`leaderboard.mark_embargo`},offline:{icon:`disconnected`,tone:`text-white/50`,label:`leaderboard.mark_disconnected`}},br=`ms-1 flex shrink-0`,xr=11,Sr=`border-s border-white/8`,Cr=`border-s border-white/12`,wr=`absolute inset-x-0.75 bottom-px md:bottom-0.5 h-[3px] overflow-hidden rounded-full bg-black/40 max-[360px]:hidden`,Tr={ok:`bg-malibu-blue`,high:`bg-amber-400`,full:`bg-red-500`},Er=`grid col-span-full h-0 overflow-hidden invisible`,Dr=`flex flex-col px-0.75 font-bold tabular-nums whitespace-nowrap`,Or=`me-px h-1 w-1.25 shrink-0 [&+span]:shrink-0`,kr={up:`bg-green-400 [clip-path:polygon(50%_0,100%_100%,0_100%)]`,down:`bg-red-400 [clip-path:polygon(0_0,100%_0,50%_100%)]`},Ar=`inline-flex items-baseline gap-px`,jr=`w-3 text-[10px] font-bold leading-0 text-white/75`,Mr=`-ms-1 text-white/75`;function Nr(e,n){let r=e.headerVisual;if(r===void 0)return _`<span>${l(e.labelKey)}</span>`;if(r.kind===`text`)return _`<span>${l(r.text)}</span>`;let i=r.superscript;return _`<span class=${Ar}>
    <of-icon
      class=${r.color??t}
      name=${r.icon}
      size=${n}
    ></of-icon>
    ${i===void 0?t:`icon`in i?_`<of-icon
              class=${Mr}
              name=${i.icon}
              size=${n-5}
            ></of-icon>`:_`<span class=${jr}>${l(i.text)}</span>`}
  </span>`}function Pr(e){let t=e>=kn?`full`:e>=On?`high`:`ok`;return _`<div
    class=${wr}
    aria-hidden="true"
    data-gauge
    data-gauge-level=${t}
  >
    <div
      class="h-full ${Tr[t]}"
      style="width: ${e*100}%"
    ></div>
  </div>`}var K=class extends p{constructor(...e){super(...e),this.game=null,this.speed=1,this.visible=!1,this.short=!1,this.userSettings=new v,this.rows=[],this.pointerMovedAt=null,this.sortKey=null,this.sortOrder=`desc`,this.scrollOffsetPx=0,this.tip=null,this.rowHeightPx=hn,this.viewportHeightPx=gn,this.sizes=null,this.sizedScroller=null,this.sizedRow=null,this.clock=new fn(Tn),this.moves=new pn,this.trends=new mn,this.nameWidths=new Map,this.namesAscending=[],this.glides=new Set,this.latestGlide=new WeakMap,this.leaving=[],this.folding=new WeakSet}createRenderRoot(){return this}willUpdate(e){e.has(`visible`)&&!this.visible&&(this.tip=null,this.leaving=[]);let t=this.tip;t&&!this.visibleColumns().some(e=>e.id===t.column.id)&&(this.tip=null),e.has(`visible`)&&!this.visible&&this.clock.forget(),e.has(`visible`)&&!this.visible&&(this.pointerMovedAt=null),e.has(`visible`)&&this.visible&&(this.scrollOffsetPx=0,this.updateStats())}disconnectedCallback(){super.disconnectedCallback(),this.sizes?.disconnect(),this.sizes=null,this.sizedScroller=null,this.sizedRow=null}updated(){let e=this.querySelector(`.stats-table-scroll`);e instanceof HTMLElement&&(this.watchSizes(e),this.foldLeavingRows(e),this.glideMovedRows(e))}watchSizes(e){let t=e.querySelector(`.stats-table-row:not([data-leaving])`);if(typeof ResizeObserver>`u`){this.takeSizes(e,t);return}this.sizes??=new ResizeObserver(()=>{this.sizedScroller?.isConnected===!0&&this.takeSizes(this.sizedScroller,this.sizedRow?.isConnected===!0?this.sizedRow:null)}),e!==this.sizedScroller&&(this.sizedScroller!==null&&this.sizes.unobserve(this.sizedScroller),this.sizedScroller=e,this.sizes.observe(e)),t!==null&&this.sizedRow?.isConnected!==!0&&(this.sizedRow!==null&&this.sizes.unobserve(this.sizedRow),this.sizedRow=t,this.sizes.observe(t))}takeSizes(e,t){let n=t?.offsetHeight??0,r=e.clientHeight,i=!1;n>0&&n!==this.rowHeightPx&&(this.rowHeightPx=n,i=!0),r>0&&r!==this.viewportHeightPx&&(this.viewportHeightPx=r,i=!0),i&&this.requestUpdate()}glideMovedRows(e){let t=this.moves.take();if(t.size===0||!(`animate`in e)||x())return;let n=[...e.querySelectorAll(`.stats-table-row`)].flatMap(e=>{let n=t.get(e.dataset.key??``);return n===void 0?[]:[{row:e,...n}]}),r=this.scrollOffsetPx-this.rowHeightPx,i=this.scrollOffsetPx+this.viewportHeightPx;if(n.filter(({to:e})=>{let t=e*this.rowHeightPx;return t>=r&&t<i}).length>xn)return;let a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)).edge!==null;for(let{row:e,from:t,to:r}of n){if((e.hasAttribute(`data-me`)||e.hasAttribute(`data-near`))&&(a||this.outOfView(t)||this.outOfView(r)))continue;let n=Math.max(-3,Math.min(Sn,t-r)),i=e.animate([{transform:`translateY(${n*this.rowHeightPx}px)`},{transform:`none`}],Cn);e.toggleAttribute(`data-climbing`,r<t),this.glides.add(i),this.latestGlide.set(e,i);let o=()=>{this.glides.delete(i),this.latestGlide.get(e)===i&&e.removeAttribute(`data-climbing`)};i.finished.then(o,o)}}stopGlides(){for(let e of this.glides)e.cancel();this.glides.clear()}outOfView(e){let t=e*this.rowHeightPx;return t<this.scrollOffsetPx||t+this.rowHeightPx>this.scrollOffsetPx+this.viewportHeightPx}onScroll(e){this.scrollOffsetPx=e.target.scrollTop}refresh(){this.visible&&this.updateStats()}seeked(){this.clock.forget()}visibleColumns(){let e=this.userSettings.statsColumns(this.tableKind);return W(this.tableKind).filter(t=>!t.isHideable||e.includes(t.id))}setSort(e){this.sortKey===e?this.sortOrder=this.sortOrder===`asc`?`desc`:`asc`:(this.sortKey=e,this.sortOrder=`desc`),this.updateStats(!1)}tooltipId(){return`${this.tableKind}-column-tooltip`}hideTip(e){this.tip?.column.id===e.id&&(this.tip=null)}hideMouseTip(e){if(this.tip?.column.id!==e.id)return;this.tip=null;let t=document.activeElement;if(!(t instanceof HTMLElement)||!this.contains(t)||!t.matches(`:focus-visible`))return;let n=t.closest(`[role="columnheader"]`)?.dataset.column,r=this.visibleColumns().find(e=>e.id===n);r&&(this.tip={column:r,anchor:t,hint:!1})}onContextMenu(e){e.preventDefault();let t=e.target;!(t instanceof Element)||!t.closest(`.stats-table-header`)||this.dispatchEvent(new CustomEvent(`columns-menu`,{detail:{x:e.clientX,y:e.clientY,header:t.closest(`[role="columnheader"]`)},bubbles:!0}))}onListPointerMove(e){e.pointerType===`mouse`&&(this.pointerMovedAt=performance.now())}onListPointerLeave(){this.pointerMovedAt!==null&&(this.pointerMovedAt=null,this.updateStats())}holdingOrder(){return this.pointerMovedAt!==null&&performance.now()-this.pointerMovedAt<wn}inDrawnOrder(e){let t=this.rows.length,n=new Map(this.rows.map(({row:e},t)=>[e.key,t]));return e.sort((e,r)=>(n.get(e.row.key)??t)-(n.get(r.row.key)??t))}updateStats(e=this.holdingOrder()){if(this.game===null)return;let t=this.visibleColumns(),n=t.filter(e=>e.isOrderable);n.length>0&&!n.some(e=>e.id===this.sortKey)&&(this.sortKey=(n.find(e=>e.id===`tiles`)??n.find(e=>e.id!==`playerType`)??n[0]).id,this.sortOrder=`desc`);let r=this.sortKey,i=this.buildRows(this.game,t),a=this.sortOrder===`asc`?1:-1,o=this.rows,s=(n.length===0||r===null?i:i.sort((e,t)=>a*((e.values.get(r)??0)-(t.values.get(r)??0)))).map((e,t)=>({row:e,position:t+1}));this.rows=e?this.inDrawnOrder(s):s,this.measureNames(i);let c=this.clock.next(`${r} ${this.sortOrder}`,this.game.ticks(),this.speed);c||(this.stopGlides(),this.moves.forget(),this.trends.forget()),this.moves.note(this.rows.map(({row:e})=>e.key)),this.noteTrends(this.game),this.leaving=this.findLeavingRows(o,c),this.leaving.length>0&&this.moves.drop(),this.requestUpdate()}measureNames(e){let t=e=>e.alive===void 0?e.name:`${e.name} ${e.alive.total}/${e.alive.total}`,n=e.filter(e=>this.nameWidths.get(e.key)?.label!==t(e));if(n.length===0)return;let r=getComputedStyle(this).fontFamily||`sans-serif`,i=e=>`${Pn} ${e}px ${r}`;for(let e of n){let n=e.alive===void 0?In:Rn+cn(`${e.alive.total}/${e.alive.total}`,i(Ln),Ln);this.nameWidths.set(e.key,{label:t(e),width:cn(e.name,i(Nn),Nn)+n})}this.namesAscending=[...this.nameWidths.values()].map(({width:e})=>e).sort((e,t)=>e-t)}nameColumnWidth(e){let t=e.filter(e=>e.isHideable).length>=jn,n=on(this.namesAscending,Mn[t?`many`:`few`]);return n===null?null:Math.ceil(n)+Fn}get rowsShown(){return Math.round(this.viewportHeightPx/this.rowHeightPx)}heldBlock(e){if(e<0)return{from:0,to:0,edge:null,apart:!1};let t=this.rowsShown,n=e>=t,r=n&&this.userSettings.leaderboardNeighbours(),i=r&&t>=vn?e-1:e,a=r&&t>=yn?Math.min(e+2,this.rows.length):e+1,o=i*this.rowHeightPx,s=a*this.rowHeightPx,c=null;return o<this.scrollOffsetPx?c=`top`:s>this.scrollOffsetPx+this.viewportHeightPx&&(c=`bottom`),{from:i,to:a,edge:c,apart:n}}noteTrends(e){this.trends.note(new Map(this.rows.map(({row:e,position:t})=>[e.key,t])),e)}shownTrends(e){return this.trends.shown(e.flatMap(e=>`placed`in e?[e.placed.row.key]:[]))}findLeavingRows(e,t){if(!t||x()||typeof Element.prototype.animate!=`function`)return[];let n=new Set(this.rows.map(({row:e})=>e.key)),r=Math.floor(this.scrollOffsetPx/this.rowHeightPx),i=(this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx,a=[],o=0;return e.forEach(({row:e,position:t},s)=>{n.has(e.key)||(s>=r&&s<i&&a.push({placed:{row:{...e,marks:void 0,troopFill:void 0,onClick:void 0},position:t,leaving:!0},at:s-o}),o++)}),o===0?this.leaving.filter(({placed:e})=>!n.has(e.row.key)):a}placeLeavingRows(e){let t=e=>`placed`in e&&!e.placed.leaving?e.index:-1;for(let{placed:n,at:r}of this.leaving){let i=e.findIndex(e=>t(e)===r),a=e.findIndex(e=>t(e)===r-1);if(i>=0)e.splice(i,0,{placed:n,index:r});else if(a>=0){let t=a+1;for(;t<e.length;t++){let n=e[t];if(!(`placed`in n)||!n.placed.leaving)break}e.splice(t,0,{placed:n,index:r})}}}foldLeavingRows(e){let t=new Set;for(let n of e.querySelectorAll(`[data-leaving]`)){let e=n.dataset.leaving;if(t.add(e),this.folding.has(n))continue;this.folding.add(n);let r=()=>{this.leaving=this.leaving.filter(({placed:t})=>t.row.key!==e),this.requestUpdate()};n.animate({height:`0px`,paddingBottom:`0px`,borderBottomWidth:`0px`,opacity:0},{duration:140,easing:`ease-in`,fill:`forwards`}).finished.then(r,r)}t.size<this.leaving.length&&(this.leaving=this.leaving.filter(({placed:e})=>t.has(e.row.key)))}renderHeaderCell(e,n){let r=l(e.labelKey),i=Nr(e,Kn),a=this.sortKey===e.id,o=e.headerAlign??e.align,s=`${Hn} ${ur[o]} ${Gn[a?`sorted`:`other`]}`,c=Yn[o];return _`
      <div
        class="stats-table-header-cell ${Vn} ${n>0?Cr:``}"
        role="columnheader"
        aria-label=${e.isOrderable?t:r}
        data-column=${e.id}
        data-align=${o}
        ?data-rule=${n>0}
        aria-sort=${e.isOrderable?a?this.sortOrder===`asc`?`ascending`:`descending`:`none`:t}
        @pointerenter=${t=>{if(t.pointerType===`mouse`){let n=t.currentTarget;this.tip={column:e,anchor:n,hint:!0}}}}
        @pointerleave=${()=>this.hideMouseTip(e)}
        @contextmenu=${()=>this.hideMouseTip(e)}
      >
        ${e.isOrderable?_`<button
                type="button"
                class="${s} ${c.button} ${Wn}"
                aria-label=${r}
                aria-describedby=${this.tip?.column.id===e.id&&Kt[e.id]!==void 0?this.tooltipId():t}
                @mousedown=${e=>{e.preventDefault()}}
                @click=${()=>this.setSort(e.id)}
                @focus=${t=>{let n=t.currentTarget;n.matches(`:focus-visible`)&&(this.tip={column:e,anchor:n,hint:!1})}}
                @blur=${()=>this.hideTip(e)}
                @keydown=${M}
                @keyup=${M}
              >
                ${i}
                <of-icon
                  class="${qn} ${c.chevron} ${Xn[a?this.sortOrder:`none`]}"
                  name="chevron-right"
                  size=${Jn}
                ></of-icon>
              </button>`:_`<span class="${s} ${Un}">${i}</span>`}
      </div>
    `}renderCell(e,n,r,i,a,o,s,c,l,u=[]){let d=e.id===`clan`&&r===``,f=d||e.value!==void 0&&e.id!==`playerType`&&i===0,p=a===`other`?gr[e.id]??_r:``;f&&(p=vr);let m=e.id===`player`||e.id===`team`,h=c!==void 0;return _`
      <div
        class="stats-table-cell ${lr} ${h?`relative`:``} ${ur[e.align]} ${dr[e.id]??``} ${p} ${n>0?Sr:``} ${n===0&&a===`me`?nr:``}"
        role="cell"
        data-column=${e.id}
        data-align=${e.align}
        ?data-rule=${n>0}
        ?data-zero=${f}
      >
        ${m&&o!==void 0?_`<span
                class=${pr}
                style="background: ${o}"
                aria-hidden="true"
                data-chip
              ></span>`:t}
        ${h?Pr(c):t}
        ${e.id===`rank`?this.renderTrend(l):t}
        <span
          class="min-w-0 truncate"
          dir=${m?`auto`:t}
          title=${m?r:t}
          >${d?`–`:r}</span
        >${u.map(e=>this.renderMark(e))}
        ${m&&s!==void 0?this.renderAlive(s):t}
      </div>
    `}renderAlive({count:e,total:t}){let n=l(`leaderboard.players_alive`);return _`<span
      class="${mr} ${e===0?vr:hr}"
      title="${n} ${e}/${t}"
      data-alive
      ?data-zero=${e===0}
      ><span class="sr-only">${n} </span>${e}/${t}</span
    >`}renderMark(e){let{icon:t,tone:n,label:r}=yr[e],i=l(r);return _`<span
      class="${br} ${n}"
      role="img"
      aria-label=${i}
      title=${i}
      data-mark=${e}
      ><of-icon name=${t} size=${xr}></of-icon
    ></span>`}renderTrend(e){if(e===void 0)return t;let n=l(En[e]);return _`<span
      class="${Or} ${kr[e]}"
      role="img"
      aria-label=${n}
      title=${n}
      data-trend=${e}
    ></span>`}renderRow(e,n,{row:r,position:i,leaving:a=!1},o,s,c){let l=r.pinned?`me`:r.emphasized?`mate`:`other`,u=n.some(e=>e.id===`troops`)?`troops`:`maxtroops`,d=!a&&o>=s.from&&o<s.to,f=d&&!r.pinned,p=f&&s.edge!==null,m=s.edge===`bottom`?s.from:s.to-1,h=d&&s.apart&&o===m?s.edge:null;return _`
      <div
        class="stats-table-row grid col-span-full ${Zn} ${d?er:$n} ${Qn[l]} ${d?`${rr} ${ir[o-s.from]} ${ar[s.to-1-o]}`:``} ${p?or:``} ${h===null?``:cr[h]} ${r.onClick?`cursor-pointer ${p?sr:tr[l]}`:``} ${a?`overflow-hidden`:``}"
        style="grid-template-columns: subgrid; grid-column: 1 / -1;"
        role="row"
        aria-rowindex=${a?t:i+1}
        aria-hidden=${a?`true`:t}
        data-leaving=${a?r.key:t}
        translate="no"
        data-key=${r.key}
        ?data-me=${l===`me`}
        ?data-mate=${l===`mate`}
        ?data-near=${f}
        ?data-gap=${h!==null}
        @click=${r.onClick??t}
      >
        ${k(n,e=>e.id,(t,n)=>{let o=r.values.get(t.id)??0;return this.renderCell(t,n,a&&t.id===`rank`?``:t.cell({...r,position:i,value:o},e),o,l,r.color,r.alive,t.id===u?r.troopFill:void 0,c,t.id===`player`?r.marks:void 0)})}
        <div aria-hidden="true"></div>
      </div>
    `}render(){let e=this.game;if(!this.visible||e===null)return _``;let n=this.visibleColumns(),r=Math.max(0,Math.floor(this.scrollOffsetPx/this.rowHeightPx)-_n),i=Math.min(this.rows.length,Math.ceil((this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx)+_n),a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)),o=this.userSettings.leaderboardRows(),s=[],c=0,u=e=>{e>c&&s.push({spacer:(e-c)*this.rowHeightPx,from:c})},d=e=>{u(e),s.push({placed:this.rows[e],index:e}),c=e+1};for(let e=a.from;e<a.to;e++)e<r&&d(e);for(let e=r;e<i;e++)d(e);for(let e=a.from;e<a.to;e++)e>=i&&d(e);u(this.rows.length);let f=this.shownTrends(s);this.placeLeavingRows(s);let p=[...n.map(e=>e.width),`minmax(0px, max-content)`].join(` `),m=this.nameColumnWidth(n);return _`
      <div
        class="stats-table ${An}"
        style=${m===null?t:`--stats-name-fit: ${m}px`}
        data-name-fit=${m??t}
      >
        <!-- The room a host leaves at the table's end for a button over the
             header row (--stats-end-track) is kept outside the sideways
             scroll: it stays at the visible end, over no column. -->
        <div
          class="overflow-x-auto me-(--stats-end-track) ${zn}"
          @contextmenu=${this.onContextMenu}
        >
          <div
            class="stats-table-content grid w-max min-w-full"
            style="grid-template-columns: ${p};"
            role="table"
            aria-label=${l(Dn[this.tableKind])}
            aria-rowcount=${this.rows.length+1}
          >
            <div
              class="stats-table-header grid col-span-full ${Bn}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              role="row"
              aria-rowindex="1"
            >
              ${k(n,e=>e.id,(e,t)=>this.renderHeaderCell(e,t))}
            </div>

            <div
              class=${Er}
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              aria-hidden="true"
              data-sizer
            >
              ${n.map((e,t)=>_`<div
                    class="${Dr} ${t>0?Sr:``}"
                  >
                    ${e.widest().map(e=>_`<span>${e}</span>`)}
                  </div>`)}
            </div>

            <div
              class="stats-table-scroll stats-rows grid col-span-full overflow-y-scroll overflow-x-hidden [overflow-anchor:none] ${zn} ${this.short?`[--stats-max-rows:5]`:``} ${o===null?``:bn}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;${o===null?``:` --stats-rows: ${o};`}"
              data-rows=${o??t}
              role="rowgroup"
              @scroll=${this.onScroll}
              @pointerenter=${this.onListPointerMove}
              @pointermove=${this.onListPointerMove}
              @pointerleave=${this.onListPointerLeave}
            >
              ${k(s,e=>`spacer`in e?`spacer-${e.from}`:`${e.placed.leaving?`leaving`:`row`}-${e.placed.row.key}`,t=>`spacer`in t?_`<div
                        class="stats-table-spacer col-span-full"
                        style="height: ${t.spacer}px"
                        aria-hidden="true"
                      ></div>`:this.renderRow(e,n,t.placed,t.index,a,t.placed.leaving?void 0:f.get(t.placed.row.key)))}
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
    `}};g([o({type:Boolean})],K.prototype,`visible`,void 0),g([o({type:Boolean})],K.prototype,`short`,void 0),g([r()],K.prototype,`sortKey`,void 0),g([r()],K.prototype,`sortOrder`,void 0),g([r()],K.prototype,`scrollOffsetPx`,void 0),g([r()],K.prototype,`tip`,void 0);var Fr=`group ms-auto grid h-6 shrink-0 self-start place-items-center rounded-md px-2 text-[11px] leading-4 tabular-nums text-white/70 cursor-copy select-all transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Ir=`col-start-1 row-start-1 transition-opacity duration-150 motion-reduce:transition-none group-data-copied:opacity-0`,Lr=`col-start-1 row-start-1 inline-flex items-center gap-1 font-semibold text-aquarius opacity-0 group-data-copied:animate-hud-copied motion-reduce:group-data-copied:animate-hud-copied-swap`;function Rr(e,t=``){return _`
    <button
      type="button"
      class="${Fr} ${t}"
      data-game-id
      translate="no"
      title=${l(`common.click_to_copy`)}
      aria-label=${`${l(`help_modal.game_id_tooltip`)} ${e}`}
      @mousedown=${e=>{navigator.clipboard&&e.preventDefault()}}
      @click=${t=>{let n=t.currentTarget;navigator.clipboard?.writeText(e).then(()=>{n.toggleAttribute(`data-copied`,!0),n.nextElementSibling.textContent=l(`common.copied`)},()=>getSelection()?.selectAllChildren(n.firstElementChild))}}
      @animationend=${e=>{let t=e.currentTarget;t.removeAttribute(`data-copied`),t.nextElementSibling.textContent=``}}
      @keydown=${M}
      @keyup=${M}
    >
      <span class=${Ir}>${e}</span>
      <span class=${Lr}>
        <of-icon name="check" size="12"></of-icon>
        ${l(`common.copied`)}
      </span>
    </button>
    <span class="sr-only" role="status" data-game-id-status></span>
  `}var zr=`fixed left-(--menu-x) top-(--menu-y) z-9500 hud-modal rounded-xl p-1 flex flex-col w-max max-w-[calc(100vw/var(--hud-zoom,1)-1rem)] max-h-[calc(100dvh/var(--hud-zoom,1)-1rem)] text-white whitespace-nowrap animate-hud-rise motion-reduce:animate-none hud-sheet:inset-x-0 hud-sheet:top-auto hud-sheet:bottom-0 hud-sheet:w-auto hud-sheet:max-w-none hud-sheet:max-h-[calc(85dvh/var(--hud-zoom,1))] hud-sheet:rounded-b-none hud-sheet:pb-[calc(0.25rem+env(safe-area-inset-bottom))] hud-sheet:pl-[calc(0.25rem+env(safe-area-inset-left))] hud-sheet:pr-[calc(0.25rem+env(safe-area-inset-right))]`,Br=`fixed inset-0 z-9500 hidden bg-black/50 hud-sheet:block`,Vr=`flex shrink-0 items-center gap-2 ps-2`,Hr=`min-h-0 overflow-y-auto overscroll-contain`,Ur=`not-first:mt-1 not-first:border-t not-first:border-white/12`,Wr=`px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-aquarius`,Gr=`grid grid-cols-[repeat(2,minmax(0,auto))] gap-x-1 hud-sheet:flex hud-sheet:flex-wrap hud-sheet:landscape:block hud-sheet:landscape:columns-3`,Kr=`flex min-w-0 flex-col hud-sheet:grow hud-sheet:basis-0 hud-sheet:min-w-min hud-sheet:landscape:break-inside-avoid`,qr=`col-span-2 grid grid-cols-subgrid hud-sheet:flex hud-sheet:w-full hud-sheet:flex-wrap hud-sheet:gap-x-1 hud-sheet:[&>label]:grow hud-sheet:[&>label]:basis-0 hud-sheet:[&>label]:min-w-min hud-sheet:landscape:break-inside-avoid`,Jr=`col-span-full px-2 pt-1.5 pb-0.5 text-[11px] leading-4 font-semibold uppercase tracking-[0.08em] text-white/45 hud-sheet:w-full`,Yr=`relative flex h-7 cursor-pointer items-center gap-2 rounded-lg px-2 text-[13px] text-white/70 transition-colors hover:bg-white/10 active:bg-white/15 has-checked:text-white has-disabled:cursor-default has-disabled:opacity-60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-aquarius hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,Xr=`flex w-8 shrink-0 items-center justify-end`,q=16,Zr=`min-w-0 flex-1 truncate hud-sheet:whitespace-normal`,Qr=`ms-2 shrink-0 text-aquarius invisible peer-checked:visible`,$r=`col-span-2 flex min-w-0 flex-col hud-sheet:w-full hud-sheet:landscape:break-inside-avoid`,ei=`flex h-7 items-center gap-2 rounded-lg px-2 text-[13px] text-white hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,ti=`ms-auto flex shrink-0 items-center`,ni=`grid size-6 hud-sheet:size-9 place-items-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15 disabled:pointer-events-none disabled:opacity-35`,ri=`min-w-10 rounded-sm px-1 text-center font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-aquarius`,ii=`ms-2 shrink-0`,J=[null,...Array.from({length:8},(e,t)=>3+t)],ai=`mt-1 hidden max-sm:side-bar:flex shrink-0 items-center gap-2 border-t border-white/12 pt-1 ps-2`,oi=`text-[11px] text-white/55`,Y=8,si=[[{title:`leaderboard.group_identity`,columns:[`clan`,`playerType`]}],[{title:`leaderboard.group_economy`,columns:[`tiles`,`gold`,`goldIncomePerMin`,`shipTradeGoldPerMin`,`piracyGoldPerMin`,`trainTradeGoldPerMin`]},{title:`leaderboard.group_units`,columns:[`cities`,`ports`,`factories`,`silos`,`sams`,`warships`]}],[{title:`leaderboard.group_military`,columns:[`troops`,`maxtroops`]}],[{title:`leaderboard.group_diplomacy`,columns:[`allies`,`betrayals`]}]],ci=new Set(si.flat().flatMap(e=>e.columns)),X=class extends p{constructor(...e){super(...e),this.tables=[],this.gameId=``,this.open=!1,this.anchor=null,this.menuButton=null,this.returnFocus=null,this.returnRow=null,this.closedByHeaderPress=!1,this.portal=null,this.menuResize=typeof ResizeObserver>`u`?null:new ResizeObserver(([e])=>{this.anchor!==null&&this.place(e.target,this.anchor)}),this.userSettings=new v,this.onDocumentPointerDown=e=>{this.closedByHeaderPress=!1;let t=e.target;if(!this.open||this.portal?.contains(t))return;let n=t instanceof Element?t:null;if(n?.closest(`[data-column-menu-button]`))return;let r=n!==null&&n.closest(`.stats-table-header`)!==null;if(e.button===2&&r){e.preventDefault();return}this.closedByHeaderPress=r,this.close()},this.onDocumentPointerUp=()=>{this.closedByHeaderPress=!1},this.onFocusOut=e=>{let t=e.relatedTarget;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.close()},this.onKeyDown=e=>{e.key===`Escape`&&(e.stopPropagation(),this.closeAndReturnFocus())},this.onViewportChange=e=>{let t=e.target;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.renderPortal()},this.onRowsKeyDown=e=>{let t=this.rowStep(),n={ArrowUp:t+1,ArrowRight:t+1,ArrowDown:t-1,ArrowLeft:t-1,Home:0,End:J.length-1}[e.key];n!==void 0&&(e.preventDefault(),e.stopPropagation(),this.setRowStep(n))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.addEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.addEventListener(`resize`,this.onViewportChange),window.addEventListener(`scroll`,this.onViewportChange,!0)}disconnectedCallback(){document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.removeEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.removeEventListener(`resize`,this.onViewportChange),window.removeEventListener(`scroll`,this.onViewportChange,!0),this.close(),this.removePortal(),super.disconnectedCallback()}updated(e){this.renderPortal(),e.has(`open`)&&this.open&&this.portal?.querySelector(this.returnFocus===null?`[data-column-menu]`:this.returnRow===null?`[data-rows-value], input:enabled`:`[data-column-section] input:enabled`)?.focus()}openFrom(e){if(this.open){this.closeAndReturnFocus();return}this.show(e,e)}toggleAt(e,t,n=null){if(this.closedByHeaderPress){this.closedByHeaderPress=!1;return}if(this.open){this.close();return}this.show({x:e,y:t},n)}show(e,t){let n=document.activeElement;this.returnFocus=n instanceof HTMLElement&&n.matches(`:focus-visible`)&&t!==null&&t.contains(n)?n:null,this.returnRow=this.returnFocus?.closest(`.stats-table-header`)??null,this.anchor=e,this.menuButton=this.getRootNode().querySelector(`[data-column-menu-button]`),this.menuButton?.setAttribute(`aria-expanded`,`true`),this.open=!0}close(){this.menuButton?.setAttribute(`aria-expanded`,`false`),this.menuButton=null,this.anchor=null,this.returnFocus=null,this.returnRow=null,this.open=!1}closeAndReturnFocus(){let e=this.focusToReturn();this.close(),e?.focus()}focusToReturn(){let e=this.returnFocus;return e===null||e.isConnected?e:(this.returnRow?.isConnected?this.returnRow:null)?.querySelector(`button`)??this.menuButton}toggle(e,t){let n=this.userSettings.statsColumns(e),r=n.includes(t);if(r&&n.length===1)return;let i=W(e).map(e=>e.id).filter(e=>e===t?!r:n.includes(e));this.userSettings.setStatsColumns(e,i),this.changed()}changed(){this.requestUpdate(),this.dispatchEvent(new Event(`columns-changed`,{bubbles:!0,composed:!0}))}rowStep(){return J.indexOf(this.userSettings.leaderboardRows())}setRowStep(e){let t=Math.max(0,Math.min(J.length-1,e));t!==this.rowStep()&&(this.userSettings.setLeaderboardRows(J[t]),this.changed())}keepSpaceForGame(e){e.target.matches(`:focus-visible`)||this.portal?.querySelector(`[data-column-menu]`)?.focus()}renderRowSettings(){let e=l(`leaderboard.group_rows`),n=l(`leaderboard.rows`),r=l(`leaderboard.fewer_rows`),i=l(`leaderboard.more_rows`),a=l(`leaderboard.show_neighbours`),o=this.rowStep(),s=J[o],c=s===null?l(`leaderboard.rows_auto`):`${s}`,u=this.userSettings.leaderboardNeighbours();return _`
      <div class=${Ur} role="group" aria-label=${e} data-row-settings>
        <div class=${Gr}>
          <div class=${$r}>
            <div class=${Jr} aria-hidden="true">${e}</div>
            <div class=${ei} data-rows-setting>
              <span class=${Xr} aria-hidden="true">
                <of-icon name="leaderboard" size=${q}></of-icon>
              </span>
              <span class=${Zr} id="leaderboard-rows-label">${n}</span>
              <span class=${ti}>
                <button
                  type="button"
                  class=${ni}
                  tabindex="-1"
                  aria-label=${r}
                  title=${r}
                  ?disabled=${o===0}
                  data-rows-step="-1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(o-1)}
                >
                  <of-icon name="minus" size="14"></of-icon>
                </button>
                <span
                  class=${ri}
                  role="spinbutton"
                  tabindex="0"
                  aria-labelledby="leaderboard-rows-label"
                  aria-valuemin=${3}
                  aria-valuemax=${10}
                  aria-valuenow=${s??t}
                  aria-valuetext=${c}
                  data-rows-value=${s??`auto`}
                  @keydown=${this.onRowsKeyDown}
                  >${c}</span
                >
                <button
                  type="button"
                  class=${ni}
                  tabindex="-1"
                  aria-label=${i}
                  title=${i}
                  ?disabled=${o===J.length-1}
                  data-rows-step="1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(o+1)}
                >
                  <of-icon name="plus" size="14"></of-icon>
                </button>
              </span>
            </div>
            <label class=${Yr} data-neighbours-setting>
              <input
                type="checkbox"
                role="switch"
                class="peer sr-only"
                .checked=${u}
                @change=${e=>{this.userSettings.setLeaderboardNeighbours(!u),this.changed(),this.keepSpaceForGame(e)}}
              />
              <span class=${Xr} aria-hidden="true">
                <of-icon name="focus" size=${q}></of-icon>
              </span>
              <span class=${Zr} title=${a}>${a}</span>
              <span class=${ii} aria-hidden="true"
                >${Re(u)}</span
              >
            </label>
          </div>
        </div>
      </div>
    `}renderSection(e){let n=this.userSettings.statsColumns(e),r=W(e).filter(e=>e.isHideable),i=l(Dn[e]),a=si.map((e,t)=>e.map((e,n)=>({title:e.title,columns:r.filter(r=>e.columns.includes(r.id)||t===0&&n===0&&!ci.has(r.id))})).filter(e=>e.columns.length>0)).filter(e=>e.length>0);return _`
      <div
        class=${Ur}
        role="group"
        aria-label=${i}
        data-column-section=${e}
      >
        ${this.tables.length>1?_`<div class=${Wr} aria-hidden="true">${i}</div>`:t}
        <div class=${Gr}>
          ${a.map(t=>t.map(r=>this.renderGroup(e,r,n,t.length===1)))}
        </div>
      </div>
    `}renderGroup(e,t,n,r){let i=l(t.title);return _`
      <div class=${r?qr:Kr} role="group" aria-label=${i}>
        <div class=${Jr} aria-hidden="true">${i}</div>
        ${t.columns.map(t=>this.renderItem(e,t,n))}
      </div>
    `}renderItem(e,t,n){let r=n.includes(t.id),i=l(t.labelKey);return _`
      <label class=${Yr} data-column=${t.id}>
        <input
          type="checkbox"
          class="peer sr-only"
          .checked=${r}
          ?disabled=${r&&n.length===1}
          @change=${n=>{this.toggle(e,t.id),this.keepSpaceForGame(n)}}
        />
        <span class=${Xr} aria-hidden="true">
          ${t.menuIcon===void 0?Nr(t,q):_`<of-icon
                  name=${t.menuIcon}
                  size=${q}
                ></of-icon>`}
        </span>
        <span class=${Zr} title=${i}>${i}</span>
        <of-icon class=${Qr} name="check" size="14"></of-icon>
      </label>
    `}renderPortal(){let e=this.anchor;if(!this.open||e===null||!this.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),this.portal.className=`column-picker-portal`,document.body.appendChild(this.portal));let n=l(`leaderboard.settings`),r=l(`common.close`);Se(_`
        <!--
          Closed once the press ends, not as it starts: gone any sooner, the
          release and a right-click's context menu would land on the map.
          Until then the press keeps focus in the menu.
        -->
        <div
          class=${Br}
          data-column-scrim
          @pointerdown=${e=>e.preventDefault()}
          @click=${()=>this.close()}
          @contextmenu=${e=>{e.preventDefault(),this.close()}}
        ></div>
        <div
          class="column-picker-popover ${zr}"
          role="dialog"
          aria-label=${n}
          tabindex="-1"
          data-column-menu
          @keydown=${this.onKeyDown}
          @focusout=${this.onFocusOut}
        >
          <div class=${Vr}>
            <span class="${O} hud-caps">${n}</span>
            <button
              type="button"
              class="${Me} ms-auto"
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
          <div class=${Hr}>
            ${this.renderRowSettings()}
            <!--
              Keyed: the player table opens above the team table when the
              spawn phase ends, and a focused box must stay its table's.
            -->
            ${k(this.tables,e=>e,e=>this.renderSection(e))}
          </div>
          ${this.gameId?_`
                  <div class=${ai} data-menu-game-id>
                    <span class=${oi} aria-hidden="true">
                      ${l(`help_modal.game_id_tooltip`)}
                    </span>
                    ${Rr(this.gameId)}
                  </div>
                `:t}
        </div>
      `,this.portal);let i=this.portal.lastElementChild;xe(this.portal,this.parentElement),this.place(i,e),this.menuResize?.observe(i)}place(e,t){let{width:n,height:r}=e.getBoundingClientRect(),i,a,o;if(t instanceof HTMLElement){let e=t.getBoundingClientRect();i=e.left,a=e.bottom+4,o=e.top-4-r}else i=t.x,a=t.y,o=t.y-r;let s=window.innerWidth-Y-n,c=window.innerHeight-Y-r,l=a>c&&o>=Y?o:a,u=e.currentCSSZoom??1,d=Math.max(Y,Math.min(i,s))/u,f=Math.max(Y,Math.min(l,c))/u;e.style.setProperty(`--menu-x`,`${d}px`),e.style.setProperty(`--menu-y`,`${f}px`)}removePortal(){this.menuResize?.disconnect(),this.portal?.remove(),this.portal=null}render(){return null}};g([o({attribute:!1})],X.prototype,`tables`,void 0),g([o({attribute:!1})],X.prototype,`gameId`,void 0),g([r()],X.prototype,`open`,void 0),X=g([c(`column-picker`)],X);var li=class extends K{constructor(...e){super(...e),this.eventBus=null,this.tableKind=`player`}refresh(){this.game!==null&&rn(this.game),super.refresh()}buildRows(e,t){let n=e.myPlayer(),r=new Set((n?.incomingAttacks()??[]).filter(e=>!e.retreating).map(e=>e.attackerID)),i=t.some(e=>e.id===`troops`||e.id===`maxtroops`);return e.playerViews().filter(e=>e.isAlive()).map(a=>{let o=an(a,e,t);return{key:a.id(),name:a.name(),clanTag:a.clanTag(),color:a.territoryColor().toRgbString(),values:o,emphasized:n!==null&&(a===n||a.isOnSameTeam(n)),pinned:a===n,marks:this.marks(a,n,r),troopFill:i?this.troopFill(a,e,o):void 0,onClick:()=>{this.eventBus!==null&&this.eventBus.emit(new Ne(a))}}})}troopFill(e,t,n){let r=n.get(`troops`)??e.troops(),i=n.get(`maxtroops`)??t.config().maxTroops(e);return Math.min(1,r/Math.max(i,1))}marks(e,t,n){if(e===t)return[];let r=[];return n.has(e.smallID())&&r.push(`attack`),e.isTraitor()&&r.push(`traitor`),t?.isAlive()&&(e.isAlliedWith(t)?r.push(`ally`):e.hasEmbargoAgainst(t)&&r.push(`embargo`)),e.isDisconnected()&&r.push(`offline`),r.slice(0,2)}};li=g([c(`player-stats`)],li);var ui={cycle:`cycle`,real:`clock`,day:`sun`,night:`moon`},Z=class extends p{constructor(...e){super(...e),this.mode=ze()}createRenderRoot(){return this}pick(e){this.mode=e,Ve(e)}render(){return _`
      <div class="sn-daynight">
        <div class="sn-daynight-head">
          <span class="sn-daynight-title"
            >${l(`sovnation.day_night`)}</span
          >
          <span class="sn-daynight-desc"
            >${l(`sovnation.day_night_${this.mode}_desc`)}</span
          >
        </div>
        <div class="sn-daynight-keys" role="radiogroup">
          ${Le.map(e=>_`
              <button
                type="button"
                role="radio"
                class="sn-daynight-key"
                aria-checked=${this.mode===e?`true`:`false`}
                @click=${()=>this.pick(e)}
              >
                <of-icon name=${ui[e]} size="16"></of-icon>
                <span>${l(`sovnation.day_night_${e}`)}</span>
              </button>
            `)}
        </div>
      </div>
    `}};g([r()],Z.prototype,`mode`,void 0),Z=g([c(`sov-day-night`)],Z);function di(e){let t=e.config().gameConfig();return t.gameType===s.Singleplayer&&t.tutorial!==!0&&t.gameMap!==`Custom`&&!e.config().isReplay()}async function fi(e){let t=await e.worker.snapshot(h.gitCommit()),n=e.config().gameConfig().gameMap;return{snapshot:t,meta:{name:pi(de(n)??n,new Date),map:n,tick:e.ticks()}}}function pi(e,t){let n=e=>String(e).padStart(2,`0`),r=`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`,i=`${n(t.getHours())}:${n(t.getMinutes())}`;return`${e.slice(0,47)} ${r} ${i}`}var mi=`flex min-h-12 w-full items-center gap-3 rounded-lg px-2 py-1 text-start transition-colors disabled:opacity-60 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Q=`${mi} text-white hover:bg-white/6 active:bg-white/10`,hi=`${mi} text-red-400 hover:bg-red-500/15 active:bg-red-500/25`,gi=class{constructor(e=!0,t=!1,n=!1){this.isVisible=e,this.shouldPause=t,this.isPaused=n}};function _i(){try{return h.env()===ye.Dev}catch{return!1}}var $=class extends p{constructor(...e){super(...e),this.isVisible=!1,this.alternateView=!1,this.shouldPause=!1,this.wasPausedWhenOpened=!1,this.gameConfig=null,this.mapNationCount=null,this.game=null,this.saveStatus=null,this.isDesktopQuery=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(min-width: 640px)`):null,this.handleMediaChange=()=>{this.isAnimating=!1;let e=this.renderRoot?.querySelector(`details[data-game-modifiers]`);if(e){e.classList.remove(`is-closing`),e.open=this.isDesktop;let t=e.querySelector(`.details-grid-wrapper`);t&&(t.style.transition=`none`,t.style.gridTemplateRows=``,t.offsetHeight,t.style.transition=``)}this.requestUpdate()},this.handleOutsideClick=e=>{this.isVisible&&this.modalOverlay&&e.target===this.modalOverlay&&this.closeModal()},this.handleKeyDown=e=>{this.isVisible&&e.key===`Escape`&&this.closeModal()},this.isAnimating=!1,this.onSummaryClick=e=>{let t=e.currentTarget?.closest(`details`);if(!t||this.isAnimating){e.preventDefault();return}!t.open||x()||(e.preventDefault(),this.isAnimating=!0,t.classList.add(`is-closing`))},this.onTransitionEnd=e=>{if(e.propertyName!==`grid-template-rows`)return;let t=e.currentTarget.closest(`details`);t?.classList.contains(`is-closing`)&&(t.classList.remove(`is-closing`),t.open=this.isDesktop),this.isAnimating=!1}}init(){this.eventBus.on(E,e=>{this.alternateView=e.alternateView,this.requestUpdate()}),this.eventBus.on(gi,e=>{let t=document.getElementById(`game-settings`);e.isVisible&&t?.isGraphicsPanelOpen?.()||(this.isVisible=e.isVisible,this.shouldPause=e.shouldPause,this.wasPausedWhenOpened=e.isPaused,this.saveStatus!==`saving`&&(this.saveStatus=null),this.pauseGame(!0))})}get isDesktop(){return this.isDesktopQuery?.matches??!0}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`click`,this.handleOutsideClick,!0),window.addEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){window.removeEventListener(`click`,this.handleOutsideClick,!0),window.removeEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.removeEventListener(`change`,this.handleMediaChange),super.disconnectedCallback()}get open(){return this.isVisible}openModal(){this.isVisible=!0,this.requestUpdate()}closeModal({keepPause:e=!1}={}){this.isVisible&&Ie(this.querySelector(`.hud-modal`)),this.isVisible=!1,this.requestUpdate(),e||this.pauseGame(!1)}pauseGame(e){e?i.gameplayStop():this.wasPausedWhenOpened||i.gameplayStart(),this.shouldPause&&!this.wasPausedWhenOpened&&this.eventBus.emit(new De(e))}onTerrainButtonClick(){this.alternateView=!this.alternateView,this.eventBus.emit(new E(this.alternateView)),this.requestUpdate()}onOpenSettingsButtonClick(){let e=document.getElementById(`game-settings`);if(e===null||typeof e.open!=`function`){console.warn(`In-game settings modal (#game-settings) not found`);return}this.closeModal({keepPause:!0}),e.open({tab:`gameplay`,onReturn:()=>this.openModal()})}onRenderDebugGuiButtonClick(){this.eventBus.emit(new Te),this.closeModal()}onOpenGraphicsButtonClick(){document.getElementById(`game-settings`)?.openGraphicsPanel(()=>this.openModal())&&this.closeModal({keepPause:!0})}canSave(){return this.game!==null&&di(this.game)}savesToAccount(){return e(ce()?.response??!1)}async onSaveButtonClick(){let e=this.game;if(!(e===null||this.saveStatus===`saving`)){this.saveStatus=`saving`;try{let{snapshot:t,meta:n}=await fi(e),r=this.savesToAccount()?await oe(t,n):await ge.save(t,n);this.saveStatus=typeof r==`string`?r:`saved`}catch(e){console.warn(`Failed to save the game`,e),this.saveStatus=`request_failed`}}}renderSaveRow(){if(!this.canSave())return null;let e=this.saveStatus,t=l(e===null?this.savesToAccount()?`saved_games.save_desc`:`saved_games.save_desc_local`:`saved_games.save_status.${e}`);return _`
      <button
        class=${Q}
        data-save-game
        ?disabled=${e===`saving`}
        @click="${this.onSaveButtonClick}"
      >
        <of-icon name="save" size="20" class="text-white/70"></of-icon>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="text-sm font-semibold">
            ${l(`saved_games.save_label`)}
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
    `}onExitButtonClick(){me()}renderHeaderBadges(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return null;let t=this.visibleAt;return _`
      <div
        class="flex flex-wrap items-center gap-2 px-2 pt-1"
        data-header-badges
      >
        <span class="border rounded-md ${se}"
          >${he(e)}</span
        >
        <span class="border rounded-md ${b}"
          >${re(e.gameType,t)}</span
        >
      </div>
    `}getModifierData(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return{c:null,settings:[],cheats:[],hasModifiers:!1,isSplitView:!1};let t=ae(e,this.mapNationCount),n=(e.disabledUnits?.length??0)>0,r=_e(e),i=r.length>0;return{c:e,settings:t,cheats:r,hasModifiers:t.length>0||n||i,isSplitView:n||i||t.length>=5}}renderMobileSummary(e){return _`
      <summary
        @click=${this.onSummaryClick}
        class="flex cursor-pointer list-none items-center justify-between px-2 py-1 select-none ${O} hover:text-white [&::-webkit-details-marker]:hidden sm:hidden"
      >
        <div class="flex items-center gap-2">
          <span>${l(`user_setting.modifiers`)}</span>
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
    `}renderAccordionStyles(){return _`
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
    `}renderModifierContent(e,t,n){let r=l(`public_lobby.custom_default_settings`);return _`
      <div class="flex flex-col gap-3 ${n?``:`pt-2 sm:pt-0`}">
        <div>
          <div
            class="${n?``:`hidden sm:block `}mb-1 px-2 ${O}"
          >
            ${l(`user_setting.modifiers`)}
          </div>
          ${t.length>0?_`<div
                  class="flex flex-wrap gap-1.5 px-2"
                  data-modifier-tags
                >
                  ${t.map(e=>_`<span class=${fe}
                        >${ie(e)}</span
                      >`)}
                </div>`:_`<div
                  class="px-2 text-sm text-white/70"
                  data-standard-settings
                >
                  ${r}
                </div>`}
        </div>
        ${pe(e,`px-2`,`flat`)}
        ${ue(e,`px-2`,`flat`)}
      </div>
    `}renderModifiers(){let{c:e,settings:t,cheats:n,hasModifiers:r,isSplitView:i}=this.getModifierData();if(!r||e===null)return null;if(!i)return _`
        <div data-game-modifiers>
          ${this.renderModifierContent(e,t,!0)}
        </div>
      `;let a=t.length+(e.disabledUnits?.length??0)+n.length;return _`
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
    `}renderGameInfo(e){let t=this.renderHeaderBadges(),n=this.renderModifiers();return t===null&&n===null?null:_`
      <div
        class="mt-2 flex flex-col gap-3 border-t border-white/10 pt-2 ${e?`sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:border-t-0 sm:border-e sm:pe-6 sm:pt-0`:``}"
      >
        ${t} ${n}
      </div>
    `}renderTopActions(){return _`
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
            ${l(`user_setting.tab_graphics`)}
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
            ${l(`user_setting.open_settings_label`)}
          </div>
          <div class="text-xs text-white/55">
            ${l(`user_setting.open_settings_desc`)}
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
            ${l(`user_setting.toggle_terrain`)}
          </div>
          <div class="text-xs text-white/55">
            ${l(`user_setting.toggle_view_desc`)}
          </div>
        </div>
        ${Re(this.alternateView)}
      </button>
    `}renderBottomActions(){return _`
      ${_i()?this.renderDevTools():t}

      <div class="mt-2 border-t border-white/10 pt-2">
        <button class=${hi} @click="${this.onExitButtonClick}">
          <of-icon name="exit" size="20"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${l(`user_setting.exit_game_label`)}
            </div>
            <div class="text-xs text-white/55">
              ${l(`user_setting.exit_game_info`)}
            </div>
          </div>
        </button>
      </div>
    `}renderDevTools(){return _`
      <div class="mt-2 border-t border-white/10 pt-2">
        <div class="px-2 py-1 ${O}">
          ${l(`user_setting.development_only`)}
        </div>

        <button class=${Q} @click="${this.onRenderDebugGuiButtonClick}">
          <of-icon name="debug" size="20" class="text-white/70"></of-icon>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="text-sm font-semibold">
              ${l(`user_setting.render_debug_gui`)}
            </div>
            <div class="text-xs text-white/55">
              ${l(`user_setting.render_debug_gui_desc`)}
            </div>
          </div>
          <of-icon
            name="chevron-right"
            size="16"
            class="text-white/55 rtl:-scale-x-100"
          ></of-icon>
        </button>
      </div>
    `}render(){if(!this.isVisible)return null;let{isSplitView:e}=this.getModifierData();return _`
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
          ${Fe({title:l(`user_setting.game_menu_title`),titleId:`settings-menu-title`,onClose:()=>this.closeModal()})}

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
    `}};g([r()],$.prototype,`isVisible`,void 0),g([r()],$.prototype,`alternateView`,void 0),g([d(`.modal-overlay`)],$.prototype,`modalOverlay`,void 0),g([o({type:Boolean})],$.prototype,`shouldPause`,void 0),g([o({type:Boolean})],$.prototype,`wasPausedWhenOpened`,void 0),g([o({attribute:!1})],$.prototype,`gameConfig`,void 0),g([o({attribute:!1})],$.prototype,`mapNationCount`,void 0),g([o({type:Number})],$.prototype,`visibleAt`,void 0),g([o({attribute:!1})],$.prototype,`game`,void 0),g([r()],$.prototype,`saveStatus`,void 0),$=g([c(`settings-modal`)],$);export{qe as _,Rr as a,R as c,et as d,M as f,Ye as g,A as h,fi as i,nt as l,Xe as m,gi as n,K as o,Ze as p,di as r,V as s,$ as t,tt as u};