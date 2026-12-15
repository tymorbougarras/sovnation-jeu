import{j as e}from"./vendor-D71FA9ib.js";import{$a as t,Ac as n,Ar as r,Au as i,Bc as a,Co as o,Ct as s,Du as c,Ea as l,Ec as u,Fr as d,Fu as f,Ho as p,Ir as m,Jl as h,Ka as g,Lr as _,Ml as v,Mr as y,Nr as b,Nu as x,Oo as S,Pr as C,Qo as w,Rr as T,So as E,Su as D,Ta as O,Ti as k,To as A,Uo as ee,Vo as te,Za as ne,Zo as re,_c as ie,_o as ae,_t as oe,_u as se,al as ce,ar as le,as as ue,bo as j,cu as de,ds as fe,du as pe,el as me,eo as he,fr as ge,ft as _e,ga as M,hn as ve,in as ye,ir as be,j as xe,jc as Se,jr as Ce,ju as we,ka as Te,kr as Ee,ll as De,mi as Oe,ms as N,mu as ke,na as Ae,nl as je,nr as Me,or as Ne,rl as Pe,rn as Fe,rr as Ie,rs as Le,ru as Re,s as ze,sr as Be,su as Ve,t as He,vo as P,vu as Ue,wa as We,wu as F,xo as Ge,zl as Ke}from"./index-eC81Y9Pz.js";import{n as qe,t as Je}from"./Format-Dhp90E0J.js";import{$ as Ye,B as Xe,C as Ze,D as Qe,Dt as $e,E as et,Et as tt,F as nt,Ft as I,G as rt,I as L,It as it,K as at,L as R,Lt as ot,M as st,Mt as ct,N as lt,O as ut,Ot as dt,P as z,Q as ft,R as pt,Rt as mt,S as ht,St as gt,T as _t,Tt as vt,V as B,X as yt,Y as bt,Z as xt,_ as St,_t as Ct,at as wt,b as Tt,bt as Et,ct as Dt,dt as Ot,et as kt,f as At,ft as jt,g as Mt,gt as Nt,h as Pt,ht as Ft,it as It,j as Lt,jt as V,kt as Rt,lt as zt,m as Bt,mt as Vt,nt as Ht,ot as Ut,p as Wt,pt as Gt,rt as Kt,st as qt,tt as Jt,ut as Yt,v as Xt,vt as Zt,w as Qt,xt as $t,y as en,yt as tn,z as nn}from"./PlayerPalette-DcY7sa4R.js";import{t as rn}from"./Sounds-CJerrDTO.js";import{i as an,n as on,o as sn,t as cn}from"./StillCardBackdrop-CMeGz5j9.js";var ln=.6,un=.8,dn=.88,fn=6e3,pn=new Set([x.MissileSilo,x.AtomBomb,x.HydrogenBomb,x.MIRV,x.Submarine,x.Airport,x.AircraftCarrier]);function mn(e){return e.units(x.UraniumMine).some(e=>e.isActive()&&!e.isUnderConstruction())}function hn(e,t=30,n=20){return(mn(e)?Math.min(n,t):t)*60}var gn=50,_n=1800,vn={enabled:!1,speed:`normal`,warnSeconds:30,drainStartPercent:2,drainMaxPercent:5,drainRampSeconds:90,drainFloorPercent:5,floorStartPercent:40,floorDecaySeconds:90,rotDeathSeconds:150,rotGrainSeconds:10,rotSpecklePercent:15,warshipDrainStartPercent:1,warshipDrainMaxPercent:50,warshipDrainCurveExponent:8},yn=80,bn={enabled:!1,startMinutes:50,dropPercentPerMinute:2},xn=720*60*60*10;function Sn(e){return e>1440*60*10}var Cn=class{constructor(e,t,n=!1,r=!1){this._gameConfig=e,this._isReplay=t,this.listed=n,this._spectator=r,this.unitInfoCache=new Map}isReplay(){return this._isReplay}isIntentionalSpectator(){return this._spectator}traitorDefenseDebuff(){return .5}traitorDuration(){return 600}doomsdayClockConfig(){let e=this._gameConfig.doomsdayClock,t=vn;return{enabled:e?.enabled??t.enabled,speed:e?.speed??t.speed,warnSeconds:t.warnSeconds,drainStartPercent:t.drainStartPercent,drainMaxPercent:t.drainMaxPercent,drainRampSeconds:t.drainRampSeconds,drainFloorPercent:t.drainFloorPercent,floorStartPercent:t.floorStartPercent,floorDecaySeconds:t.floorDecaySeconds,rotDeathSeconds:t.rotDeathSeconds,rotGrainSeconds:t.rotGrainSeconds,rotSpecklePercent:t.rotSpecklePercent,warshipDrainStartPercent:t.warshipDrainStartPercent,warshipDrainMaxPercent:t.warshipDrainMaxPercent,warshipDrainCurveExponent:t.warshipDrainCurveExponent}}overtimeConfig(){let e=this._gameConfig.overtime,t=bn;return{enabled:e?.enabled??t.enabled,startMinutes:e?.startMinutes??t.startMinutes,dropPercentPerMinute:t.dropPercentPerMinute}}spawnImmunityDuration(){return this._gameConfig.spawnImmunityDuration??_n}nationSpawnImmunityDuration(){return this._gameConfig.spawnImmunityDuration??_n}hasExtendedSpawnImmunity(){return this.spawnImmunityDuration()>gn}gameConfig(){return this._gameConfig}cityTroopIncrease(){return 25e4}msPerTick(){return 100}SAMCooldown(){return 90}SiloCooldown(){return 300}defensePostRange(){return 30}isUnitDisabled(e){return this._gameConfig.disabledUnits?.includes(e)??!1}instantBuild(){return this._gameConfig.instantBuild}disableAlliances(){return this._gameConfig.customAllianceDuration===0||(this._gameConfig.disableAlliances??!1)}isRandomSpawn(){return this._gameConfig.randomSpawn}infiniteTroops(){return this._gameConfig.infiniteTroops}donateTroops(){return this._gameConfig.donateTroops}trainStationMaxRange(){return 110}unitInfo(e){let t=this.unitInfoCache.get(e);if(t!==void 0)return t;let n;switch(e){case x.Warship:n={maxHealth:1e3};break;case x.AircraftCarrier:n={maxHealth:fn};break;case x.Submarine:n={maxHealth:600};break;case x.Airport:n={constructionDuration:this.instantBuild()?0:80,upgradable:!0};break;case x.Shell:n={damage:250};break;case x.Port:n={constructionDuration:this.instantBuild()?0:50,upgradable:!0};break;case x.MissileSilo:n={constructionDuration:this.instantBuild()?0:100,upgradable:!0};break;case x.DefensePost:n={constructionDuration:this.instantBuild()?0:50};break;case x.OilWell:case x.GoldMine:case x.UraniumMine:case x.Plantation:case x.Fishery:case x.RareEarthMine:case x.GasField:case x.GrainFields:case x.LumberCamp:n={constructionDuration:this.instantBuild()?0:80};break;case x.CoastalBattery:n={constructionDuration:this.instantBuild()?0:60,upgradable:!0};break;case x.SAMLauncher:n={constructionDuration:this.instantBuild()?0:300,upgradable:!0};break;case x.City:case x.Factory:case x.Farm:n={constructionDuration:this.instantBuild()?0:20,upgradable:!0};break;case x.TransportShip:case x.SAMMissile:case x.AtomBomb:case x.HydrogenBomb:case x.MIRV:case x.MIRVWarhead:case x.TradeShip:case x.Train:case x.Army:case x.CargoPlane:case x.FighterJet:case x.TransportPlane:n={};break;default:ce(e)}return this.unitInfoCache.set(e,n),n}hasInfiniteTroopsFor(e){return this.infiniteTroops()?!0:(this._gameConfig.hostCheats?.infiniteTroops??!1)&&this.isCheatHolder(e)}isCheatHolder(e){return e.isLobbyCreator()||this._gameConfig.gameType===Ue.Singleplayer&&e.type()===F.Human}applySoloCheat(e){let t={...this._gameConfig.hostCheats};switch(e){case`gold`:return;case`troops`:t.infiniteTroops=!0;break;case`unlock`:t.unlockEndgame=!0;break;case`instant`:this._gameConfig={...this._gameConfig,instantBuild:!0},this.clearUnitInfoCache();return;default:ce(e)}this._gameConfig={...this._gameConfig,hostCheats:t}}clearUnitInfoCache(){this.unitInfoCache.clear()}isEndgameLocked(e,t,n){return pn.has(e)&&n<this.endgameOpensAtSeconds(t)}endgameOpensAtSeconds(e){return this._gameConfig.tutorial||(this._gameConfig.hostCheats?.unlockEndgame??!1)&&this.isCheatHolder(e)?0:hn(e,this.endgameMinute(),20)}endgameMinute(){return this._gameConfig.endgameMinute??30}deletionMarkDuration(){return 300}deleteUnitCooldown(){return 300}polarClimate(){return it(this._gameConfig.gameMap)}resourceRegions(){return it(this._gameConfig.gameMap)}worldEvents(){return this._gameConfig.worldEvents!==!1&&it(this._gameConfig.gameMap)}allianceRequestDuration(){return 200}allianceDuration(){let e=this._gameConfig.customAllianceDuration;return typeof e==`number`&&e>0?e*60*10:xn}percentageTilesOwnedToWinTenths(e){let t=this._gameConfig.winThresholdTenths??yn*10,n=this.overtimeConfig();if(!n.enabled)return t;let r=Math.floor(e)-n.startMinutes*60;return r<=0?t:Math.max(0,t-Math.floor(r*n.dropPercentPerMinute/60)*10)}percentageTilesOwnedToWin(e){return this.percentageTilesOwnedToWinTenths(e)/10}armyLimitWarningThreshold(){return .8}numSpawnPhaseTurns(){return this._gameConfig.gameType===Ue.Singleplayer?100:this.isRandomSpawn()?150:200}maxTroops(e){return this.troopCap(e,!0)}maxTroopsWithoutCities(e){return this.troopCap(e,!1)}troopCap(e,t){let n=t?e.units(x.City).filter(e=>!e.isUnderConstruction()).map(e=>e.level()).reduce((e,t)=>e+t,0)*this.cityTroopIncrease():0,r=e.type()===F.Human&&this.hasInfiniteTroopsFor(e)?1e9:2*(De(e.numTilesOwned(),.6)*1e3+5e4)+n;if(this._gameConfig.tutorial&&e.type()!==F.Human)return r*.1;if(e.type()===F.Bot)return r/3;if(e.type()===F.Human)return r;switch(this._gameConfig.difficulty){case ke.Easy:return r*.5;case ke.Medium:return r*.75;case ke.Hard:return r*1;case ke.Impossible:return r*1.25;default:ce(this._gameConfig.difficulty)}}heldTroops(e){return e.troops()}troopIncreaseRate(e){let t=this.maxTroops(e),n=this.heldTroops(e),r=this._gameConfig.tutorial?1:ln,i=(10+De(n,.73)/4)*r,a=1-n/t;if(i*=a,e.type()===F.Bot&&(i*=.5),e.type()===F.Nation)switch(this._gameConfig.difficulty){case ke.Easy:i*=.9;break;case ke.Medium:i*=.95;break;case ke.Hard:i*=1;break;case ke.Impossible:i*=1.05;break;default:ce(this._gameConfig.difficulty)}return i*=this.farmRegenMultiplier(e),Math.max(Math.min(n+i,t)-n,-e.troops())}farmRegenMultiplier(e){let t=0;for(let n of e.units(x.Farm))n.isUnderConstruction()||(t+=n.level());return t===0?1:1+un*(1-De(dn,t))}nukeMagnitudes(e){switch(e){case x.MIRVWarhead:return{inner:12,outer:18};case x.AtomBomb:return this._gameConfig.tutorial?{inner:8,outer:16}:{inner:12,outer:30};case x.HydrogenBomb:return{inner:80,outer:100}}throw Error(`Unknown nuke type: ${e}`)}nukeAllianceBreakThreshold(e){return e===x.HydrogenBomb?1e3:150}samRange(e){return this.maxSamRange()-480/(e+5)}maxSamRange(){return 150}structureMinDist(){return 6}warshipVeterancyHealthBonus(){return 20}allianceExtensionPromptOffset(){return 300}},wn=[{title:`emoji_table.faces`,emojis:[`😀`,`😊`,`🥰`,`😇`,`😎`,`😞`,`🥺`,`😭`,`😱`,`😡`,`😈`,`🤡`,`🥱`,`🫡`,`🤦‍♂️`]},{title:`emoji_table.gestures`,emojis:[`👍`,`👎`,`👋`,`👏`,`✋`,`🙏`,`💪`,`🫴`,`🤌`,`🖕`]},{title:`emoji_table.diplomacy`,emojis:[`🤝`,`🆘`,`🕊️`,`🏳️`,`⏳`,`⚠️`,`❓`,`❤️`,`💔`]},{title:`emoji_table.things`,emojis:[`🔥`,`💥`,`💀`,`☢️`,`🛡️`,`⚓`,`⛵`,`💰`,`🏡`,`🏭`,`🚂`,`🐔`,`🐀`]},{title:`emoji_table.directions`,emojis:[`↖️`,`⬆️`,`↗️`,`⬅️`,`🎯`,`➡️`,`↙️`,`⬇️`,`↘️`],columns:3},{title:`emoji_table.ranks`,emojis:[`👑`,`🥇`,`🥈`,`🥉`],columns:2}],Tn=`qweasd`;function En(e){return Tn[e]}function Dn(e){if(e.shiftKey||e.ctrlKey||e.metaKey||e.altKey||!/^Key[A-Z]$/.test(e.code))return null;let t=Tn.indexOf(e.code[3].toLowerCase());return t===-1?null:t}function On(e,t,n){let r=[...e],i=r.indexOf(t);return i!==-1&&(r[i]=r[n]??null),r[n]=t,r}var H=(e,t,n,r=!0)=>({kind:`unit`,type:e,icon:t,key:n,counted:r}),kn=[{key:`economy`,icon:`cat-economy`,items:[H(x.City,`city`,`city`),H(x.Farm,`farm`,`farm`),H(x.Factory,`factory`,`factory`),H(x.Port,`port`,`port`),H(x.Airport,`airport`,`airport`)]},{key:`defense`,icon:`cat-defense`,items:[H(x.DefensePost,`shield`,`defense_post`),H(x.SAMLauncher,`sam-launcher`,`sam_launcher`),H(x.CoastalBattery,`coastal-battery`,`coastal_battery`)]},{key:`forces`,icon:`cat-forces`,items:[H(x.Warship,`warship`,`warship`),H(x.AircraftCarrier,`carrier`,`aircraft_carrier`)]},{key:`nuclear`,icon:`cat-nuclear`,items:[H(x.Submarine,`submarine`,`submarine`),H(x.MissileSilo,`missile-silo`,`missile_silo`),H(x.AtomBomb,`atom-bomb`,`atom_bomb`,!1),H(x.HydrogenBomb,`hydrogen-bomb`,`hydrogen_bomb`,!1),H(x.MIRV,`mirv`,`mirv`,!1)]},{key:`resources`,icon:`cat-resources`,items:[H(x.OilWell,`oil-well`,`oil_well`),H(x.GasField,`gas-field`,`gas_field`),H(x.GoldMine,`gold-mine`,`gold_mine`),H(x.GrainFields,`grain-fields`,`grain_fields`),H(x.Plantation,`plantation`,`plantation`),H(x.Fishery,`fishery`,`fishery`),H(x.RareEarthMine,`rare-earth-mine`,`rare_earth_mine`),H(x.LumberCamp,`lumber-camp`,`lumber_camp`),H(x.UraniumMine,`uranium-mine`,`uranium_mine`)]}],An={warships:[x.Warship],carriers:[x.AircraftCarrier],submarines:[x.Submarine],all:[x.Warship,x.AircraftCarrier,x.Submarine]};function jn(e,t,n){if(e.length===0||t<=0)return[];let r=Math.max(1,Math.min(e.length,Math.round(e.length*t/100)));return[...e].map(e=>({ship:e,d:n(e)})).sort((e,t)=>e.d-t.d).slice(0,r).map(e=>e.ship)}function Mn(e){return kn.findIndex(t=>t.items.some(t=>t.kind===`unit`&&t.type===e))}function Nn(e){let t=/^(?:Digit|Numpad)([0-9])$/.exec(e);if(t===null)return null;let n=Number(t[1]);return n===0?null:n}function Pn(e){switch(e){case x.Warship:case x.AircraftCarrier:case x.Submarine:case x.AtomBomb:case x.City:case x.Farm:case x.Factory:case x.Port:case x.Airport:case x.SAMLauncher:case x.MissileSilo:case x.CoastalBattery:return!0;default:return!1}}var Fn=class{},In=class{constructor(e,t){this.x=e,this.y=t}},Ln=class{constructor(e,t){this.x=e,this.y=t}},Rn=class{constructor(e,t){this.x=e,this.y=t}},zn=class{constructor(e,t,n=[]){this.unit=e,this.isSelected=t,this.units=n}},Bn=class{constructor(e,t){this.x=e,this.y=t}},Vn=class{constructor(e,t){this.x=e,this.y=t}},Hn=class{constructor(e,t){this.x=e,this.y=t}},Un=class{constructor(e,t,n){this.x=e,this.y=t,this.delta=n}},Wn=class{constructor(e,t){this.deltaX=e,this.deltaY=t}},Gn=class{constructor(e){this.alternateView=e}},Kn=class{},qn=`forwardedFromRadialOverlay`,Jn=`forwardedTouchFromRadialOverlay`;function Yn(e){return e[qn]===!0}function Xn(e){return e[Jn]===!0}var Zn=class{},Qn=class{},$n=class{},er=class{constructor(e){this.structureTypes=e}};function tr(e){switch(e){case x.AtomBomb:case x.HydrogenBomb:return[x.MissileSilo,x.SAMLauncher];case x.Warship:case x.AircraftCarrier:case x.Submarine:return[x.Port];case x.MIRV:return[x.MissileSilo];default:return[e]}}var nr=class{constructor(e=!1){this.endsPlacement=e}},rr=class{constructor(e,t){this.x=e,this.y=t}},ir=class{},ar=class{constructor(e,t){this.x=e,this.y=t}},or=class{constructor(e,t){this.x=e,this.y=t,this.handled=!1}},sr=class{constructor(e){this.rocketDirectionUp=e}},cr=class{constructor(e,t,n,r){this.startX=e,this.startY=t,this.endX=n,this.endY=r}},lr=class{constructor(e,t,n,r){this.startX=e,this.startY=t,this.endX=n,this.endY=r}},ur=class{},dr=class{},fr=class{constructor(e,t){this.x=e,this.y=t}},pr=class{constructor(e,t){this.x=e,this.y=t}},mr=class{constructor(e,t){this.x=e,this.y=t}},hr=class{constructor(e,t){this.x=e,this.y=t}},gr=class{constructor(e,t){this.x=e,this.y=t}},_r=class{constructor(e,t){this.x=e,this.y=t}},vr=class{constructor(e,t){this.x=e,this.y=t}},yr=class{constructor(e){this.visible=e}},br=class{constructor(e){this.slot=e}},xr=class{constructor(e){this.tile=e}},Sr=class{constructor(e){this.down=e}},Cr=class{},wr=class{},Tr=class{constructor(e,t){this.tile=e,this.playerID=t}},Er=class{constructor(e,t){this.tile=e,this.playerID=t}},Dr=class{constructor(e,t){this.tile=e,this.playerID=t}},Or=class{constructor(e){this.attackRatio=e}},kr=class{constructor(e){this.replaySpeedMultiplier=e}},Ar=class{},jr=class{},Mr=class{},Nr=class{constructor(){}},Pr=class{constructor(e,t){this.x=e,this.y=t}},Fr=class{constructor(e){this.enabled=e}},Ir=class{constructor(e,t){this.tickExecutionDuration=e,this.tickDelay=t}},Lr=class{constructor(e,t,n,r){this.gameView=e,this.uiState=t,this.canvas=n,this.eventBus=r,this.lastPointerX=0,this.lastPointerY=0,this.lastMouseX=null,this.lastMouseY=null,this.emojiTableOpen=!1,this.emojiKeysDown=new Set,this.lastPointerDownX=0,this.lastPointerDownY=0,this.pointers=new Map,this.passThroughPointers=new Map,this.lastPinchDistance=0,this.lastGestureScale=null,this.pointerDown=!1,this.lastPointerType=null,this.alternateView=!1,this.selectionBoxActive=!1,this.multiSelectionActive=!1,this.unitSelectionActive=!1,this.longPressTimer=null,this.longPressActive=!1,this.suppressNextTap=!1,this.touchPlacementDragState=`idle`,this.LONG_PRESS_MS=800,this.moveInterval=null,this.listenerAbort=null,this.activeKeys=new Set,this.zoomKeysHeldBeforeControl=new Set,this.shiftHeld=!1,this.keybinds={},this.keybindAndEvent=[],this.armyHeld=!1,this.coordinateGridEnabled=!1,this.PAN_SPEED=5,this.ZOOM_SPEED=10,this.DRAG_THRESHOLD_PX=10,this.userSettings=new Se,this.onEmojiTableVisible=e=>{if(this.emojiTableOpen=e.visible,this.emojiKeysDown.clear(),e.visible)for(let e of this.activeKeys)Dn(this.unmodifiedKey(e))!==null&&this.activeKeys.delete(e)},this.onUnitSelection=e=>{this.unitSelectionActive=e.isSelected&&(e.unit!==null||(e.units??[]).length>0),e.isSelected&&(e.units??[]).length>0?(this.multiSelectionActive=!0,this.canvas.style.cursor=`crosshair`):e.isSelected?(this.multiSelectionActive=!1,this.canvas.style.cursor=`crosshair`):(this.multiSelectionActive=!1,this.selectionBoxActive||(this.canvas.style.cursor=``))},this.onKeybindsChanged=()=>{this.buildKeybindTable()},this.onPassThroughPointerDown=e=>{this.isGameInputPassThrough(e)&&(e.button===0&&this.passThroughPointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.onPointerDown(e))},this.onPointerCancel=e=>{if(this.passThroughPointers.has(e.pointerId)){this.cancelPassThroughDrag(e.pointerId);return}this.onPointerUp(e)},this.bulkLimit=()=>1}initialize(){this.buildKeybindTable(),globalThis.addEventListener(`${n}:${u}`,this.onKeybindsChanged),this.eventBus.off(zn,this.onUnitSelection),this.eventBus.on(zn,this.onUnitSelection),this.eventBus.off(yr,this.onEmojiTableVisible),this.eventBus.on(yr,this.onEmojiTableVisible),this.initializePointerAndKeyboardEvents()}unmodifiedKey(e){return{code:e,shiftKey:!1,ctrlKey:!1,metaKey:!1,altKey:!1}}resetPointerState(){this.pointerDown=!1,this.pointers.clear(),this.passThroughPointers.clear(),this.lastGestureScale=null,this.longPressTimer!==null&&(clearTimeout(this.longPressTimer),this.longPressTimer=null),this.longPressActive=!1,this.suppressNextTap=!1,this.touchPlacementDragState=`idle`,this.selectionBoxActive=!1,this.multiSelectionActive=!1}clearReleasedModifiers(e){e.metaKey||this.releaseKeys([`MetaLeft`,`MetaRight`]),e.ctrlKey||this.releaseKeys([`ControlLeft`,`ControlRight`]),e.altKey||this.releaseKeys([`AltLeft`]),!e.altKey&&!e.getModifierState?.(`AltGraph`)&&this.releaseKeys([`AltRight`]),e.shiftKey||(this.releaseKeys([`ShiftLeft`,`ShiftRight`]),this.shiftHeld=!1,this.parseKeybind(this.keybinds.preventStacking).shift&&(this.uiState.preventStacking=!1)),this.activeKeys.has(this.keybinds.boxSelectWarships)||this.selectionBoxActive||this.unitSelectionActive||this.multiSelectionActive||this.longPressActive||(this.canvas.style.cursor=``)}releaseKeys(e){for(let t of e)this.activeKeys.delete(t)}buildKeybindTable(){this.uiState.preventStacking=!1,this.keybinds=this.userSettings.keybinds(g.isMac),this.keybindAndEvent=[],this.addKeybindAndEvent(this.keybinds.boatAttack,()=>{this.eventBus.emit(new xr)}),this.addKeybindAndEvent(this.keybinds.spreadArmy,()=>{this.eventBus.emit(new Cr)}),this.addKeybindAndEvent(this.keybinds.retaliateAttack,()=>{this.eventBus.emit(new wr)}),this.addKeybindAndEvent(this.keybinds.centerCamera,()=>{this.eventBus.emit(new Nr)}),this.addKeybindAndEvent(this.keybinds.selectAllWarships,()=>{this.eventBus.emit(new dr)}),this.addKeybindAndEvent(this.keybinds.requestAlliance,()=>{this.eventBus.emit(new Tr)}),this.addKeybindAndEvent(this.keybinds.breakAlliance,()=>{this.eventBus.emit(new Er)}),this.addKeybindAndEvent(this.keybinds.targetPlayer,()=>{this.eventBus.emit(new Dr)}),this.addKeybindAndEvent(this.keybinds.donateTroops,()=>{this.lastMouseX===null||this.lastMouseY===null||this.eventBus.emit(new _r(this.lastMouseX,this.lastMouseY))}),this.addKeybindAndEvent(this.keybinds.donateGold,()=>{this.lastMouseX===null||this.lastMouseY===null||this.eventBus.emit(new vr(this.lastMouseX,this.lastMouseY))}),this.addKeybindAndEvent(this.keybinds.quickChat,()=>{this.eventBus.emit(new hr(this.lastMouseX??0,this.lastMouseY??0))},e=>!e.altKey&&!e.ctrlKey&&!e.metaKey&&!this.resetGfxModifierHeld(e)),this.addKeybindAndEvent(this.keybinds.playerPanel,()=>{this.eventBus.emit(new gr(this.lastMouseX,this.lastMouseY))},e=>!e.altKey&&!e.ctrlKey&&!e.metaKey),this.addKeybindAndEvent(this.keybinds.pauseGame,()=>{this.eventBus.emit(new Ar)},e=>!e.repeat),this.addKeybindAndEvent(this.keybinds.gameSpeedUp,()=>{this.eventBus.emit(new jr)},e=>!e.repeat),this.addKeybindAndEvent(this.keybinds.gameSpeedDown,()=>{this.eventBus.emit(new Mr)},e=>!e.repeat),this.addKeybindAndEvent(this.keybinds.attackRatioDown,()=>{let e=this.userSettings.attackRatioIncrement();this.eventBus.emit(new Or(-e))}),this.addKeybindAndEvent(this.keybinds.attackRatioUp,()=>{let e=this.userSettings.attackRatioIncrement();this.eventBus.emit(new Or(e))}),this.addKeybindAndEvent(this.keybinds.swapDirection,()=>{let e=!this.uiState.rocketDirectionUp;this.eventBus.emit(new sr(e))}),this.addKeybindAndEvent(this.keybinds.performanceOverlay,()=>{this.eventBus.emit(new $n)}),this.addKeybindAndEvent(this.keybinds.toggleView,()=>{this.alternateView=!1,this.eventBus.emit(new Gn(!1))});let e=this.keybinds.resetGfx??`KeyR`,t=this.keybinds.altKey===`ShiftLeft`||this.keybinds.altKey===`ShiftRight`;this.addKeybindAndEvent(e,()=>{this.eventBus.emit(new Zn)},e=>this.resetGfxModifierHeld(e),{ignoreShift:t});let n=[`buildCity`,`buildFactory`,`buildPort`,`buildDefensePost`,`buildMissileSilo`,`buildSamLauncher`,`buildAtomBomb`,`buildHydrogenBomb`,`buildWarship`,`buildMIRV`];n=n.map(e=>this.keybinds[e]),n.push(`Numpad0`,`Numpad1`,`Numpad2`,`Numpad3`,`Numpad4`,`Numpad5`,`Numpad6`,`Numpad7`,`Numpad8`,`Numpad9`,`Digit0`,`Digit1`,`Digit2`,`Digit3`,`Digit4`,`Digit5`,`Digit6`,`Digit7`,`Digit8`,`Digit9`),n.push(...n.map(e=>`Shift+`+e)),n=[...new Set(n)].filter(e=>!!e);for(let e of n)this.addKeybindAndEvent(e,e=>{let t=Nn(e.code);if(t!==null&&!e.shiftKey){this.onBuildDigit(t);return}let n=this.resolveBuildKeybind(e.code,e.shiftKey);n!==null&&this.setGhostStructure(n)},()=>this.canUseBuildKeybinds(),e=>Nn(e.code)!==null&&!e.shiftKey||this.resolveBuildKeybind(e.code,e.shiftKey)!==null)}initializePointerAndKeyboardEvents(){this.listenerAbort?.abort(),this.moveInterval!==null&&(clearInterval(this.moveInterval),this.moveInterval=null),this.resetPointerState(),this.listenerAbort=new AbortController;let{signal:e}=this.listenerAbort;this.canvas.addEventListener(`pointerdown`,e=>this.onPointerDown(e),{signal:e}),window.addEventListener(`pointerdown`,this.onPassThroughPointerDown,{signal:e}),window.addEventListener(`pointerup`,e=>this.onPointerUp(e),{signal:e}),window.addEventListener(`pointercancel`,this.onPointerCancel,{signal:e}),this.canvas.addEventListener(`touchend`,e=>e.preventDefault(),{passive:!1,signal:e}),this.canvas.addEventListener(`wheel`,e=>{this.onScroll(e),e.preventDefault()},{passive:!1,signal:e}),this.canvas.addEventListener(`gesturestart`,e=>{e.preventDefault(),this.lastGestureScale=e.scale},{passive:!1,signal:e}),this.canvas.addEventListener(`gesturechange`,e=>{e.preventDefault(),this.onGestureChange(e)},{passive:!1,signal:e}),this.canvas.addEventListener(`gestureend`,e=>{e.preventDefault(),this.lastGestureScale=null},{passive:!1,signal:e}),window.addEventListener(`pointermove`,this.onPointerMove.bind(this),{signal:e}),this.canvas.addEventListener(`contextmenu`,e=>this.onContextMenu(e),{signal:e}),window.addEventListener(`mousemove`,e=>{this.lastMouseX=e.clientX,this.lastMouseY=e.clientY},{signal:e}),window.addEventListener(`blur`,()=>{this.activeKeys.clear(),this.uiState.preventStacking=!1,this.armyHeld&&(this.armyHeld=!1,this.eventBus.emit(new Sr(!1))),this.zoomKeysHeldBeforeControl.clear(),this.shiftHeld=!1,this.alternateView&&(this.alternateView=!1,this.eventBus.emit(new Gn(!1)));let e=this.selectionBoxActive||this.multiSelectionActive;this.resetPointerState(),e&&this.eventBus.emit(new ur),this.canvas.style.cursor=``},{signal:e}),this.pointers.clear(),this.moveInterval=setInterval(()=>{let e=0,t=0;if(this.selectionBoxActive||this.keybinds.boxSelectWarships!==`ShiftLeft`&&this.keybinds.boxSelectWarships!==`ShiftRight`&&this.activeKeys.has(this.keybinds.boxSelectWarships))return;(this.isContinuousActionActive(this.keybinds.moveUp)||this.isContinuousActionActive(this.keybinds.moveUpArrow))&&(t+=this.PAN_SPEED),(this.isContinuousActionActive(this.keybinds.moveDown)||this.isContinuousActionActive(this.keybinds.moveDownArrow))&&(t-=this.PAN_SPEED),(this.isContinuousActionActive(this.keybinds.moveLeft)||this.isContinuousActionActive(this.keybinds.moveLeftArrow))&&(e+=this.PAN_SPEED),(this.isContinuousActionActive(this.keybinds.moveRight)||this.isContinuousActionActive(this.keybinds.moveRightArrow))&&(e-=this.PAN_SPEED),(e||t)&&this.eventBus.emit(new Wn(e,t));let n=window.innerWidth/2,r=window.innerHeight/2;(this.isContinuousActionActive(this.keybinds.zoomOut)||this.isContinuousActionActive(this.keybinds.zoomOutMinus)||this.isContinuousActionActive(this.keybinds.zoomOutNumpad))&&this.eventBus.emit(new Un(n,r,this.ZOOM_SPEED)),(this.isContinuousActionActive(this.keybinds.zoomIn)||this.isContinuousActionActive(this.keybinds.zoomInEqual)||this.isContinuousActionActive(this.keybinds.zoomInNumpad))&&this.eventBus.emit(new Un(n,r,-this.ZOOM_SPEED))},1),window.addEventListener(`keydown`,e=>{if(this.clearReleasedModifiers(e),this.isTextInputTarget(e.target)&&e.code!==`Escape`)return;if(this.keybindMatchesEvent(e,this.keybinds.emojiMenu)&&!e.repeat){e.preventDefault(),this.emojiTableOpen?this.eventBus.emit(new Kn):this.eventBus.emit(new mr(this.lastMouseX??0,this.lastMouseY??0));return}if(this.emojiTableOpen&&Dn(e)!==null){e.preventDefault(),this.emojiKeysDown.add(e.code);return}if(e.code===`AltLeft`&&e.preventDefault(),this.keybindMatchesEvent(e,this.keybinds.preventStacking)&&(this.uiState.preventStacking=!0),this.keybindMatchesEvent(e,this.keybinds.groundAttack)&&!e.repeat&&!this.armyHeld&&(this.armyHeld=!0,this.eventBus.emit(new Sr(!0))),this.keybindMatchesEvent(e,this.keybinds.toggleView)&&(e.preventDefault(),this.alternateView||(this.alternateView=!0,this.eventBus.emit(new Gn(!0)))),this.keybindMatchesEvent(e,this.keybinds.coordinateGrid)&&!e.repeat&&(e.preventDefault(),this.coordinateGridEnabled=!this.coordinateGridEnabled,this.eventBus.emit(new Fr(this.coordinateGridEnabled))),e.code===`Escape`){e.preventDefault();let t=!1;this.uiState.ghostStructure===null?this.uiState.airliftArmed||this.uiState.fleetArmed||this.uiState.marchArmed?(this.uiState.airliftArmed=!1,this.uiState.fleetArmed=!1,this.uiState.marchArmed=!1,this.eventBus.emit(new Fn),t=!0):this.uiState.buildCategory!==void 0&&this.uiState.buildCategory!==null&&(this.uiState.buildCategory=null,this.eventBus.emit(new Fn),t=!0):(this.setGhostStructure(null),t=!0),this.selectionBoxActive&&(this.selectionBoxActive=!1,this.eventBus.emit(new ur),t=!0),this.eventBus.emit(new Kn),!t&&(this.unitSelectionActive||this.multiSelectionActive)&&this.eventBus.emit(new zn(null,!1))}(e.code===`Enter`||e.code===`NumpadEnter`)&&this.uiState.ghostStructure!==null&&(e.preventDefault(),this.eventBus.emit(new nr));let t=(e.metaKey||e.ctrlKey)&&(e.code===`Minus`||e.code===`Equal`||e.code===`NumpadAdd`||e.code===`NumpadSubtract`);if((e.code===`ControlLeft`||e.code===`ControlRight`)&&!this.activeKeys.has(`ControlLeft`)&&!this.activeKeys.has(`ControlRight`)){let e=this.getZoomPhysicalCodes();this.zoomKeysHeldBeforeControl=new Set(e.filter(e=>this.activeKeys.has(e)))}let n=this.getContinuousBindings(),r=Object.values(this.keybinds).some(t=>this.keybindMatchesEvent(e,t))||this.keybindAndEvent.some(([t,n])=>this.keybindMatchesEvent(e,t,n.ignoreShift))||n.some(t=>this.keybindMatchesEvent(e,t)),i=(e.metaKey||e.ctrlKey)&&e.altKey&&e.code===`KeyI`;r&&!t&&!i&&e.preventDefault(),this.shiftHeld=e.shiftKey;let a=n.map(e=>this.parseKeybind(e).code);!t&&(a.includes(e.code)||[`ShiftLeft`,`ShiftRight`,`ControlLeft`,`ControlRight`,`AltLeft`,`AltRight`,`MetaLeft`,`MetaRight`,this.keybinds.boxSelectWarships,this.keybinds.emojiMenuModifier,this.keybinds.buildMenuModifier,this.keybinds.buildScrollModifier,this.keybinds.altKey].includes(e.code))&&this.activeKeys.add(e.code),e.code===this.keybinds.boxSelectWarships&&(this.uiState.ghostStructure!==null&&this.setGhostStructure(null),this.canvas.style.cursor=`crosshair`)},{signal:e}),window.addEventListener(`keyup`,e=>{this.armyHeld&&e.code===this.parseKeybind(this.keybinds.groundAttack).code&&(this.armyHeld=!1,this.eventBus.emit(new Sr(!1)));let t=this.parseKeybind(this.keybinds.preventStacking);if((e.code===t.code||t.shift&&!e.shiftKey||e.code===`MetaLeft`||e.code===`MetaRight`)&&(this.uiState.preventStacking=!1),!(this.isTextInputTarget(e.target)&&!this.activeKeys.has(e.code))){if(e.code===`AltLeft`&&e.preventDefault(),this.shiftHeld=e.shiftKey,(e.code===`MetaLeft`||e.code===`MetaRight`)&&!(e.code===`MetaLeft`&&this.activeKeys.has(`MetaRight`)||e.code===`MetaRight`&&this.activeKeys.has(`MetaLeft`)))for(let e of this.getZoomPhysicalCodes())this.activeKeys.delete(e);if((e.code===`ControlLeft`||e.code===`ControlRight`)&&!(e.code===`ControlLeft`&&this.activeKeys.has(`ControlRight`)||e.code===`ControlRight`&&this.activeKeys.has(`ControlLeft`))){for(let e of this.getZoomPhysicalCodes())this.zoomKeysHeldBeforeControl.has(e)||this.activeKeys.delete(e);this.zoomKeysHeldBeforeControl.clear()}if(this.emojiTableOpen){let t=Dn(e);if(t!==null){e.preventDefault(),this.zoomKeysHeldBeforeControl.delete(e.code),this.activeKeys.delete(e.code),this.emojiKeysDown.delete(e.code)&&this.eventBus.emit(new br(t));return}}outerLoop:for(let t of this.keybindAndEvent)if(this.keybindMatchesEvent(e,t[0],t[1].ignoreShift)){for(let n of t[1].conditions)if(!n(e))continue outerLoop;e.preventDefault(),t[1].handler(e)}this.zoomKeysHeldBeforeControl.delete(e.code),this.activeKeys.delete(e.code),e.code===this.keybinds.boxSelectWarships&&!this.selectionBoxActive&&!this.multiSelectionActive&&(this.canvas.style.cursor=``)}},{signal:e})}onPointerDown(e){if(this.lastPointerType=e.pointerType,this.clearReleasedModifiers(e),e.button===1){e.preventDefault(),this.eventBus.emit(new Pr(e.clientX,e.clientY));return}if(!(e.button>0))if(this.pointerDown=!0,this.pointers.set(e.pointerId,e),this.pointers.size===1){if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.lastPointerDownX=e.clientX,this.lastPointerDownY=e.clientY,this.suppressNextTap=!1,this.eventBus.emit(new Bn(e.clientX,e.clientY)),this.touchPlacementDragState=`idle`,e.pointerType===`touch`&&this.uiState.ghostStructure!==null){let t=new or(e.clientX,e.clientY);this.eventBus.emit(t),t.handled&&(this.touchPlacementDragState=`candidate`)}e.pointerType===`touch`&&this.uiState.ghostStructure===null&&(this.longPressActive=!1,this.longPressTimer!==null&&(clearTimeout(this.longPressTimer),this.longPressTimer=null),this.longPressTimer=setTimeout(()=>{this.longPressTimer=null,this.longPressActive=!0,this.canvas.style.cursor=`crosshair`,this.eventBus.emit(new fr(this.lastPointerDownX,this.lastPointerDownY))},this.LONG_PRESS_MS))}else this.pointers.size===2&&(this.longPressTimer!==null&&(clearTimeout(this.longPressTimer),this.longPressTimer=null),this.longPressActive&&(this.longPressActive=!1,this.canvas.style.cursor=``),this.touchPlacementDragState=`idle`,this.suppressNextTap=!0,this.lastPinchDistance=this.getPinchDistance())}isGameInputPassThrough(e){return e.composedPath?.().some(e=>e instanceof HTMLElement&&e.hasAttribute(`data-game-input-pass-through`))??!1}cancelPassThroughDrag(e){this.passThroughPointers.delete(e);let t=this.pointers.keys().next().value===e;if(this.pointers.delete(e)){if(this.pointerDown=this.pointers.size>0,this.pointerDown){if(t){let e=this.pointers.values().next().value;e&&(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.lastPointerDownX=e.clientX,this.lastPointerDownY=e.clientY)}this.lastPinchDistance=this.pointers.size>=2?this.getPinchDistance():0;return}this.longPressTimer!==null&&(clearTimeout(this.longPressTimer),this.longPressTimer=null),this.longPressActive&&(this.canvas.style.cursor=``),this.longPressActive=!1,this.suppressNextTap=!1}}onPointerUp(e){if(e.button===1){e.preventDefault();return}if(e.button>0)return;if(this.passThroughPointers.has(e.pointerId)&&this.pointers.size>1){this.cancelPassThroughDrag(e.pointerId);return}if(this.passThroughPointers.delete(e.pointerId),!this.pointerDown||!this.pointers.has(e.pointerId))return;this.pointerDown=!1,this.pointers.clear(),this.longPressTimer!==null&&(clearTimeout(this.longPressTimer),this.longPressTimer=null);let t=this.longPressActive;this.longPressActive=!1;let n=this.touchPlacementDragState===`active`;if(this.touchPlacementDragState=`idle`,n){e.type===`pointerup`?this.eventBus.emit(new ar(e.clientX,e.clientY)):this.suppressNextTap=!1,e.preventDefault();return}if(e.type===`pointercancel`){this.suppressNextTap=!1,this.canvas.style.cursor=``,this.selectionBoxActive&&(this.selectionBoxActive=!1,this.eventBus.emit(new ur)),e.preventDefault();return}if(t&&(this.canvas.style.cursor=``,this.selectionBoxActive||(this.suppressNextTap=!0)),this.selectionBoxActive)if(this.selectionBoxActive=!1,Math.abs(e.clientX-this.lastPointerDownX)+Math.abs(e.clientY-this.lastPointerDownY)>=this.DRAG_THRESHOLD_PX){this.eventBus.emit(new lr(this.lastPointerDownX,this.lastPointerDownY,e.clientX,e.clientY)),this.clearReleasedModifiers(e);return}else this.eventBus.emit(new ur);if(this.clearReleasedModifiers(e),g.isMac&&e.ctrlKey&&!this.gameView.inSpawnPhase()){this.suppressNextTap=!1;return}if(this.activeKeys.has(this.keybinds.buildMenuModifier)){this.suppressNextTap=!1,this.eventBus.emit(new pr(e.clientX,e.clientY));return}if(this.activeKeys.has(this.keybinds.emojiMenuModifier)){this.suppressNextTap=!1,this.eventBus.emit(new mr(e.clientX,e.clientY));return}if(Math.abs(e.x-this.lastPointerDownX)+Math.abs(e.y-this.lastPointerDownY)<this.DRAG_THRESHOLD_PX){if(e.pointerType===`touch`){if(this.suppressNextTap){this.suppressNextTap=!1,e.preventDefault();return}this.uiState.ghostStructure===null?this.eventBus.emit(new Rn(e.x,e.y)):this.eventBus.emit(new rr(e.x,e.y)),e.preventDefault();return}!this.userSettings.leftClickOpensMenu()||e.shiftKey||this.gameView.inSpawnPhase()||this.uiState.ghostStructure!==null||this.gameView.config().gameConfig().tutorial===!0?this.eventBus.emit(new In(e.x,e.y)):this.eventBus.emit(new Hn(e.clientX,e.clientY));return}this.suppressNextTap=!1}onScroll(e){let t=e.deltaY===0?e.deltaX:e.deltaY;if(e.shiftKey){let e=this.userSettings.attackRatioIncrement(),n=t>0?-e:e;this.eventBus.emit(new Or(n));return}if(this.activeKeys.has(this.keybinds.buildScrollModifier)){Math.abs(t)>2&&this.setGhostStructure(this.uiState.ghostStructure,t>0?`decrease`:`increase`);return}if(e.altKey)return;let n=this.activeKeys.has(`ControlLeft`)||this.activeKeys.has(`ControlRight`);if(e.ctrlKey){n||Math.abs(e.deltaY)<=10&&this.eventBus.emit(new Un(e.x,e.y,e.deltaY*10));return}Math.abs(e.deltaY)<2||this.eventBus.emit(new Un(e.x,e.y,e.deltaY))}onGestureChange(e){if(this.lastGestureScale===null)return;let t=e.scale/this.lastGestureScale;if(!Number.isFinite(t)||t<=0||(this.lastGestureScale=e.scale,this.pointers.size>=2))return;let n=600*(1/t-1);n!==0&&this.eventBus.emit(new Un(e.clientX,e.clientY,n))}onPointerMove(e){if(this.clearReleasedModifiers(e),e.pointerType!==`touch`&&(this.lastMouseX=e.clientX,this.lastMouseY=e.clientY,(e.movementX||e.movementY)&&this.eventBus.emit(new Vn(e.clientX,e.clientY))),e.button===1){e.preventDefault();return}if(e.button>0)return;if(!this.pointerDown){this.eventBus.emit(new Ln(e.clientX,e.clientY));return}if(!this.pointers.has(e.pointerId))return;let t=this.passThroughPointers.get(e.pointerId);if(t){Math.abs(e.clientX-t.x)+Math.abs(e.clientY-t.y)>=this.DRAG_THRESHOLD_PX&&this.cancelPassThroughDrag(e.pointerId);return}if(this.pointers.set(e.pointerId,e),this.pointers.size===1){let t=e.clientX-this.lastPointerX,n=e.clientY-this.lastPointerY,r=Math.abs(e.clientX-this.lastPointerDownX)+Math.abs(e.clientY-this.lastPointerDownY);this.touchPlacementDragState===`candidate`&&r>=this.DRAG_THRESHOLD_PX&&(this.touchPlacementDragState=`active`),this.longPressTimer!==null&&r>=this.DRAG_THRESHOLD_PX&&(clearTimeout(this.longPressTimer),this.longPressTimer=null),this.touchPlacementDragState===`active`?this.eventBus.emit(new ar(e.clientX,e.clientY)):this.touchPlacementDragState===`candidate`||(this.selectionBoxActive||this.activeKeys.has(this.keybinds.boxSelectWarships)||this.longPressActive?(this.selectionBoxActive=!0,this.eventBus.emit(new cr(this.lastPointerDownX,this.lastPointerDownY,e.clientX,e.clientY))):this.eventBus.emit(new Wn(t,n))),this.lastPointerX=e.clientX,this.lastPointerY=e.clientY}else if(this.pointers.size===2){let e=this.getPinchDistance(),t=e-this.lastPinchDistance;if(Math.abs(t)>1){let n=this.getPinchCenter();this.eventBus.emit(new Un(n.x,n.y,-t*2)),this.lastPinchDistance=e}}}onContextMenu(e){if(e.preventDefault(),!(this.lastPointerType===`touch`&&this.uiState.ghostStructure!==null)&&!this.gameView.inSpawnPhase()){if(this.uiState.ghostStructure!==null){this.setGhostStructure(null);return}if(this.unitSelectionActive){this.eventBus.emit(new zn(null,!1));return}this.eventBus.emit(new Hn(e.clientX,e.clientY))}}setGhostStructure(e,t=`hotkey`){let n=this.uiState.ghostStructure;if(t===`GUIclick`&&n!==e&&this.eventBus.emit(new Kn),n!==null&&e===null&&this.eventBus.emit(new er(null)),this.uiState.ghostStructure===e&&e!==null){if(t===`hotkey`&&(this.gameView.updatesSinceLastTick?.()===null||this.gameView.isCatchingUp?.()||this.gameView.isPaused?.()))return;let e=this.uiState.upgradeMultiplier??1;switch(t){case`GUIclick`:case`hotkey`:if(!this.userSettings.buildMultiplierCycle())return;this.uiState.upgradeMultiplier=e===1?5:e+5,this.uiState.upgradeMultiplier>50&&(this.uiState.upgradeMultiplier=1);break;case`increase`:this.uiState.upgradeMultiplier=e+1,this.uiState.upgradeMultiplier>50&&(this.uiState.upgradeMultiplier=50);break;case`decrease`:this.uiState.upgradeMultiplier=e>1?e-1:1;break}}else this.uiState.upgradeMultiplier=1,this.uiState.ghostStructure=e}parseKeybind(e){return e?.startsWith(`Shift+`)?{shift:!0,code:e.slice(6)}:{shift:!1,code:e}}keybindMatchesEvent(e,t,n=!1){let r=this.parseKeybind(t);return e.code===r.code&&(n||e.shiftKey===r.shift)}isShiftHeld(){return this.shiftHeld}isContinuousActionActive(e){if(!e||e===`Null`)return!1;let{shift:t,code:n}=this.parseKeybind(e);if(!this.activeKeys.has(n))return!1;let r=this.isShiftHeld();return t?r:!r}getContinuousBindings(){return[this.keybinds.moveUp,this.keybinds.moveUpArrow,this.keybinds.moveDown,this.keybinds.moveDownArrow,this.keybinds.moveLeft,this.keybinds.moveLeftArrow,this.keybinds.moveRight,this.keybinds.moveRightArrow,this.keybinds.zoomOut,this.keybinds.zoomOutMinus,this.keybinds.zoomOutNumpad,this.keybinds.zoomIn,this.keybinds.zoomInEqual,this.keybinds.zoomInNumpad,this.keybinds.attackRatioDown,this.keybinds.attackRatioUp,this.keybinds.centerCamera].filter(e=>typeof e==`string`&&e!==``&&e!==`Null`)}getZoomPhysicalCodes(){return[`Minus`,`Equal`,`NumpadAdd`,`NumpadSubtract`,...[this.keybinds.zoomIn,this.keybinds.zoomOut].filter(e=>!!e&&e!==`Null`).map(e=>this.parseKeybind(e).code)]}resetGfxModifierHeld(e){return this.keybinds.altKey===`AltLeft`||this.keybinds.altKey===`AltRight`?e.altKey&&!e.ctrlKey:this.keybinds.altKey===`ControlLeft`||this.keybinds.altKey===`ControlRight`?e.ctrlKey:this.keybinds.altKey===`ShiftLeft`||this.keybinds.altKey===`ShiftRight`?e.shiftKey:this.keybinds.altKey===`MetaLeft`||this.keybinds.altKey===`MetaRight`?e.metaKey:this.activeKeys.has(this.keybinds.altKey)}addKeybindAndEvent(e,t,...n){let r,i=[];for(let e of n)typeof e==`function`?i.push(e):e&&typeof e==`object`&&(r=e.ignoreShift);let a={handler:t,conditions:i,ignoreShift:r};this.keybindAndEvent.push([e,a])}resolveBuildKeybind(e,t){let n=[{key:`buildCity`,type:x.City},{key:`buildFactory`,type:x.Factory},{key:`buildPort`,type:x.Port},{key:`buildDefensePost`,type:x.DefensePost},{key:`buildMissileSilo`,type:x.MissileSilo},{key:`buildSamLauncher`,type:x.SAMLauncher},{key:`buildAtomBomb`,type:x.AtomBomb},{key:`buildHydrogenBomb`,type:x.HydrogenBomb},{key:`buildWarship`,type:x.Warship},{key:`buildMIRV`,type:x.MIRV}],r=Nn(e);if(r!==null&&!t)return null;for(let{key:r,type:i}of n)if(this.keybindMatchesEvent({code:e,shiftKey:t},this.keybinds[r]))return i;if(r!==null){let i=e.startsWith(`Numpad`)?`Digit${r%10}`:`Numpad${r%10}`;for(let{key:e,type:r}of n)if(this.keybindMatchesEvent({code:i,shiftKey:t},this.keybinds[e]))return r}return null}setBulkLimit(e){this.bulkLimit=e}onBuildDigit(e){let t=this.uiState;if(this.gameView.config().gameConfig().tutorial){e===1&&this.setGhostStructure(x.AtomBomb);return}let n=t.buildCategory??null;if(n===null){e<=kn.length&&(t.buildCategory=e-1,this.eventBus.emit(new Fn));return}let r=kn[n]?.items[e-1];if(r!==void 0){if(r.kind===`airlift`){this.setGhostStructure(null),t.fleetArmed=!1,t.airliftArmed=!(t.airliftArmed??!1),this.eventBus.emit(new Fn);return}if(r.kind===`fleet`){this.setGhostStructure(null),t.airliftArmed=!1,t.fleetArmed=!(t.fleetArmed??!1),this.eventBus.emit(new Fn);return}if(t.airliftArmed=!1,t.fleetArmed=!1,!this.gameView.config().isUnitDisabled(r.type)){if(t.ghostStructure===r.type){if(Pn(r.type)){let e=Math.max(1,this.bulkLimit(r.type));t.upgradeMultiplier=(t.upgradeMultiplier??1)>=e?1:(t.upgradeMultiplier??1)+1}}else this.setGhostStructure(r.type);this.eventBus.emit(new Fn)}}}canUseBuildKeybinds(){return!this.gameView.inSpawnPhase()}getPinchDistance(){let e=Array.from(this.pointers.values()),t=e[0].clientX-e[1].clientX,n=e[0].clientY-e[1].clientY;return Math.sqrt(t*t+n*n)}getPinchCenter(){let e=Array.from(this.pointers.values());return{x:(e[0].clientX+e[1].clientX)/2,y:(e[0].clientY+e[1].clientY)/2}}isTextInputTarget(e){let t=e;return t?typeof t.closest==`function`&&t.closest(`setting-keybind`)!==null||t.tagName===`TEXTAREA`||t.isContentEditable?!0:t.tagName===`INPUT`?t.type!==`range`:!1:!1}destroy(){this.moveInterval!==null&&(clearInterval(this.moveInterval),this.moveInterval=null),globalThis.removeEventListener(`${n}:${u}`,this.onKeybindsChanged),this.listenerAbort?.abort(),this.listenerAbort=null,this.eventBus.off(yr,this.onEmojiTableVisible),this.eventBus.off(zn,this.onUnitSelection),this.resetPointerState(),this.activeKeys.clear(),this.uiState.preventStacking=!1,this.zoomKeysHeldBeforeControl.clear(),this.shiftHeld=!1,this.emojiTableOpen=!1,this.emojiKeysDown.clear(),this.keybindAndEvent=[],this.keybinds={}}},Rr=6e4;function zr(e){let t=()=>{try{let t=`${je.gameHttpBase(e)}/${je.gameWorkerPath(e)}/api/singleplayer/${e}/heartbeat`;fetch(t,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({platform:Ce()})}).catch(()=>{})}catch{}};t();let n=setInterval(t,Rr);return()=>clearInterval(n)}var Br=function(e){return e[e.slow=2]=`slow`,e[e.normal=1]=`normal`,e[e.fast=.5]=`fast`,e[e.fastest=0]=`fastest`,e}({}),Vr=[Br.slow,Br.normal,Br.fast,Br.fastest],Hr=60,Ur=class{constructor(e,t,n){this.lobbyConfig=e,this.isReplay=t,this.eventBus=n,this.replayTurns=[],this.turns=[],this.intents=[],this.paused=!1,this.replaySpeedMultiplier=1,this.winner=null,this.allPlayersStats={},this.archived=!1,this.archiveInFlight=!1,this.turnsExecuted=0,this.turnStartTime=0,this.stopHeartbeat=null}updateCallback(e,t){this.clientConnect=e,this.clientMessage=t}start(){if(console.log(`local server starting`),this.turnCheckInterval=setInterval(()=>{let e=je.turnIntervalMs()*this.replaySpeedMultiplier,t=Math.max(0,this.turns.length-this.turnsExecuted),n=this.replaySpeedMultiplier===Br.fastest&&this.lobbyConfig.gameRecord!==void 0?Hr:0;(t===0||n>0&&t<n)&&Date.now()>this.turnStartTime+e&&(this.turnStartTime=Date.now(),this.endTurn())},5),this.eventBus.on(kr,e=>{this.replaySpeedMultiplier=e.replaySpeedMultiplier}),this.isReplay||(this.eventBus.on(jr,()=>{let e=Vr.indexOf(this.replaySpeedMultiplier);e<0||e>=Vr.length-1||(this.replaySpeedMultiplier=Vr[e+1],this.eventBus.emit(new kr(this.replaySpeedMultiplier)))}),this.eventBus.on(Mr,()=>{let e=Vr.indexOf(this.replaySpeedMultiplier);e<=0||(this.replaySpeedMultiplier=Vr[e-1],this.eventBus.emit(new kr(this.replaySpeedMultiplier)))})),this.startedAt=Date.now(),this.clientConnect(),this.lobbyConfig.gameRecord&&(this.replayTurns=l(this.lobbyConfig.gameRecord).turns),this.lobbyConfig.gameStartInfo===void 0)throw Error(`missing gameStartInfo`);if(this.clientID=this.lobbyConfig.gameStartInfo.players[0]?.clientID,!this.clientID)throw Error(`missing clientID`);this.clientMessage({type:`start`,gameStartInfo:this.lobbyConfig.gameStartInfo,turns:[],lobbyCreatedAt:this.lobbyConfig.gameStartInfo.lobbyCreatedAt,myClientID:this.lobbyConfig.gameRecord?void 0:this.clientID}),this.lobbyConfig.snapshot!==void 0&&this.onMessage({type:`intent`,intent:{type:`toggle_pause`,paused:!0}}),this.isReplay||(this.stopHeartbeat=zr(this.lobbyConfig.gameStartInfo.gameID))}onMessage(e){if(e.type===`rejoin`){if(!this.clientID)throw Error(`missing clientID`);this.clientMessage({type:`start`,gameStartInfo:this.lobbyConfig.gameStartInfo,turns:this.turns,lobbyCreatedAt:this.lobbyConfig.gameStartInfo.lobbyCreatedAt,myClientID:this.lobbyConfig.gameRecord?void 0:this.clientID})}if(e.type===`intent`){let t={...e.intent,clientID:this.clientID};if(t.type===`toggle_pause`){t.paused?(this.intents.push(t),this.endTurn(),this.paused=!0):(this.paused=!1,this.intents.unshift(t),this.endTurn());return}if(this.lobbyConfig.gameRecord)return;this.intents.push(t)}if(e.type===`hash`){if(!this.lobbyConfig.gameRecord){if(e.turnNumber%100==0){let t=this.turns[e.turnNumber];t&&(t.hash=e.hash)}return}let t=this.replayTurns[e.turnNumber].hash;if(!t){console.warn(`no archived hash found for turn ${e.turnNumber}, client hash: ${e.hash}`);return}t===e.hash?console.log(`hash verified on turn ${e.turnNumber}, client hash: ${e.hash}, server hash: ${t}`):(console.error(`desync detected on turn ${e.turnNumber}, client hash: ${e.hash}, server hash: ${t}`),this.clientMessage({type:`desync`,turn:e.turnNumber,correctHash:t,clientsWithCorrectHash:0,totalActiveClients:1,yourHash:e.hash}))}e.type===`winner`&&(this.winner=e,this.allPlayersStats=e.allPlayersStats,this.isReplay||this.archiveGameRecord(!1))}turnComplete(){this.turnsExecuted++}endTurn(){if(this.paused)return;if(this.replayTurns.length>0){if(this.turns.length>=this.replayTurns.length){this.endGame();return}this.intents=this.replayTurns[this.turns.length].intents}let e={turnNumber:this.turns.length,intents:this.intents};this.turns.push(e),this.intents=[],this.clientMessage({type:`turn`,turn:e})}endGame(){console.log(`local server ending game`),clearInterval(this.turnCheckInterval),this.stopHeartbeat?.(),this.stopHeartbeat=null,!this.isReplay&&this.archiveGameRecord(!0)}archiveGameRecord(n){if(this.archived||this.archiveInFlight||this.lobbyConfig.snapshot!==void 0)return;if(this.lobbyConfig.gameStartInfo===void 0)throw Error(`missing gameStartInfo`);if(this.lobbyConfig.gameStartInfo.config.customMap!==void 0)return;let r=this.lobbyConfig.gameStartInfo.players[0],i=[{persistentID:t(),username:r?.username??this.lobbyConfig.playerName,clanTag:r?r.clanTag??null:this.lobbyConfig.playerClanTag??null,clientID:this.clientID,stats:this.allPlayersStats[this.clientID],cosmetics:r?.cosmetics}],a=We(this.lobbyConfig.gameStartInfo.gameID,this.lobbyConfig.gameStartInfo.config,i,this.turns,this.startedAt,Date.now(),this.winner?.winner),o=ie.safeParse(a);if(!o.success){let t=e(o.error);console.error(`Error parsing game record`,t);return}this.archiveGame(o.data,n)}async archiveGame(e,t){this.archiveInFlight=!0;try{let n=await ne();if(n===``)return;let r=await Wr(JSON.stringify({...e,gitCommit:je.gitCommit()},Te)),i=await fetch(`${me()}/archive_singleplayer_game`,{method:`POST`,headers:{"Content-Type":`application/json`,"Content-Encoding":`gzip`,Authorization:n},body:r,keepalive:t});i.ok?this.archived=!0:console.error(`Failed to archive singleplayer game: ${i.status}`)}catch(e){console.warn(`Failed to archive singleplayer game:`,e)}finally{this.archiveInFlight=!1}}};async function Wr(e){let t=new CompressionStream(`gzip`),n=t.writable.getWriter(),r=t.readable.getReader();n.write(new TextEncoder().encode(e)),n.close();let i=[],a=!1;for(;!a;){let{value:e,done:t}=await r.read();a=t,e&&i.push(e)}let o=i.reduce((e,t)=>e+t.length,0),s=new Uint8Array(o),c=0;for(let e of i)s.set(e,c),c+=e.length;return s.buffer}var Gr=class{constructor(e){this.paused=e}},Kr=class{constructor(e,t){this.requestor=e,this.recipient=t}},qr=class{constructor(e,t){this.requestor=e,this.recipient=t}},Jr=class{constructor(e,t,n=1){this.unitId=e,this.unitType=t,this.amount=n}},Yr=class{constructor(e){this.requestor=e}},Xr=class{constructor(e){this.recipient=e}},Zr=class{constructor(e){this.gate=e}},Qr=class{constructor(e){this.tile=e}},$r=class{constructor(e,t,n=null){this.targetID=e,this.troops=t,this.frontTile=n}},ei=class{constructor(e,t){this.troops=e,this.tile=t}},ti=class{constructor(e){this.troops=e}},ni=class{constructor(e){this.cheat=e}},ri=class{constructor(e,t,n=!1,r=!0,i=0,a=!1){this.troops=e,this.tile=t,this.follow=n,this.mark=r,this.grab=i,this.release=a}};function ii(e,t){return Number.isFinite(e)?Math.min(e,t):t}var ai=class{constructor(e,t){this.dst=e,this.troops=t}},oi=class{constructor(e,t,n,r,i){this.unit=e,this.tile=t,this.rocketDirectionUp=n,this.amount=r,this.allowBetrayal=i}},si=class{constructor(e){this.targetID=e}},ci=class{constructor(e,t){this.recipient=e,this.emoji=t}},li=class{constructor(e,t){this.recipient=e,this.gold=t}},ui=class{constructor(e,t){this.recipient=e,this.troops=t}},di=class{constructor(e,t,n){this.recipient=e,this.quickChatKey=t,this.target=n}},fi=class{constructor(e,t){this.target=e,this.action=t}},pi=class{constructor(e){this.action=e}},mi=class{constructor(e){this.unitId=e}},hi=class{constructor(e,t,n){this.effect=e,this.durationSec=t,this.stop=n}},gi=class{constructor(e){this.attackID=e}},_i=class{constructor(e){this.unitID=e}},vi=class{constructor(e,t){this.winner=e,this.allPlayersStats=t}},yi=class{constructor(e){this.stats=e}},bi=class{constructor(e,t){this.reported=e,this.reason=t}},xi=class{constructor(e){this.reported=e}},Si=class{constructor(e,t){this.tick=e,this.hash=t}},Ci=class{constructor(e){this.gameID=e}},wi=class{constructor(e,t){this.unitIds=e,this.tile=t}},Ti=e=>`pool-redirect:${e}`,Ei=`pool-redirect-from`,Di=class e{static{this.RECONNECT_MAX_ATTEMPTS=10}static{this.RECONNECT_BASE_DELAY_MS=1e3}static{this.RECONNECT_MAX_DELAY_MS=15e3}constructor(e,t){this.lobbyConfig=e,this.eventBus=t,this.socket=null,this.buffer=[],this.pingInterval=null,this.reconnectTimeout=null,this.reconnectAttempts=0,this.connectionRefused=!1,this.retriedWithTurnstile=!1,this.isRetryingTurnstile=!1,this.hasBeenAdmitted=!1,this.fallbackCreatorToken=void 0,this.turnstileRetryAbort=null,this.isSessionReady=!1,this.zbinCtx=null,this.intentGate=null,this.unsubscribers=[],this.isLocal=this.lobbyConfig.gameRecord!==void 0||this.lobbyConfig.gameStartInfo?.config.gameType===Ue.Singleplayer,this.subscribe(Kr,e=>this.onSendAllianceRequest(e)),this.subscribe(Yr,e=>this.onAllianceRejectUIEvent(e)),this.subscribe(Xr,e=>this.onSendAllianceExtensionIntent(e)),this.subscribe(qr,e=>this.onBreakAllianceRequestUIEvent(e)),this.subscribe(Zr,e=>this.intentGate=e.gate),this.subscribe(Qr,e=>this.onSendSpawnIntentEvent(e)),this.subscribe($r,e=>this.onSendAttackIntent(e)),this.subscribe(ri,e=>this.onSendArmyIntent(e)),this.subscribe(ni,e=>this.sendIntent({type:`cheat`,cheat:e.cheat})),this.subscribe(ti,e=>this.onSendGarrisonIntent(e)),this.subscribe(ei,e=>this.onSendAirliftIntent(e)),this.subscribe(Jr,e=>this.onSendUpgradeStructureIntent(e)),this.subscribe(ai,e=>this.onSendBoatAttackIntent(e)),this.subscribe(si,e=>this.onSendTargetPlayerIntent(e)),this.subscribe(ci,e=>this.onSendEmojiIntent(e)),this.subscribe(li,e=>this.onSendDonateGoldIntent(e)),this.subscribe(ui,e=>this.onSendDonateTroopIntent(e)),this.subscribe(di,e=>this.onSendQuickChatIntent(e)),this.subscribe(fi,e=>this.onSendEmbargoIntent(e)),this.subscribe(pi,e=>this.onSendEmbargoAllIntent(e)),this.subscribe(oi,e=>this.onBuildUnitIntent(e)),this.subscribe(Gr,e=>this.onPauseGameIntent(e)),this.subscribe(vi,e=>this.onSendWinnerEvent(e)),this.subscribe(yi,e=>this.onSendLiveStatsEvent(e)),this.subscribe(bi,e=>this.onSendPlayerReportEvent(e)),this.subscribe(Si,e=>this.onSendHashEvent(e)),this.subscribe(gi,e=>this.onCancelAttackIntentEvent(e)),this.subscribe(_i,e=>this.onCancelBoatIntentEvent(e)),this.subscribe(wi,e=>{this.onMoveWarshipEvent(e)}),this.subscribe(mi,e=>this.onSendDeleteUnitIntent(e)),this.subscribe(hi,e=>this.sendIntent({type:`crowd_control`,effect:e.effect,seed:Math.floor(Math.random()*4294967296),durationSec:e.durationSec,stop:e.stop})),this.subscribe(Me,e=>this.onSendKickPlayerIntent(e)),this.subscribe(Be,e=>this.onSendUpdateGameConfigIntent(e)),this.subscribe(Ne,e=>this.onSendToggleGameStartTimer(e)),this.subscribe(be,e=>this.sendIntent({type:`set_lobby_scenario`,scenario:e.scenario})),this.subscribe(Ie,e=>this.sendIntent({type:`set_lobby_map`,customMap:e.customMap})),this.subscribe(le,e=>{this.lobbyConfig.spectator=e.spectator,this.sendMsg({type:`spectate`,spectator:e.spectator})})}subscribe(e,t){this.eventBus.on(e,t),this.unsubscribers.push(()=>this.eventBus.off(e,t))}startPing(){this.isLocal||(this.pingInterval??=window.setInterval(()=>{this.socket!==null&&this.socket.readyState===WebSocket.OPEN&&this.sendMsg({type:`ping`,sentAt:Math.floor(performance.now())})},5*1e3))}stopPing(){this.pingInterval&&=(window.clearInterval(this.pingInterval),null)}connect(e,t){this.isLocal?this.connectLocal(e,t):this.connectRemote(e,t)}updateCallback(e,t){this.isLocal?this.localServer.updateCallback(e,t):(this.onconnect=e,this.onmessage=t)}connectLocal(e,t){this.localServer=new Ur(this.lobbyConfig,this.lobbyConfig.gameRecord!==void 0,this.eventBus),this.localServer.updateCallback(e,t),this.localServer.start()}connectRemote(e,t){if(this.connectionRefused)return;this.isSessionReady=!1,this.startPing(),this.killExistingSocket();let n;try{n=je.gameWorkerPath(this.lobbyConfig.gameID)}catch(e){if(!(e instanceof Pe))throw e;console.warn(`No server for game`,this.lobbyConfig.gameID,e),this.handleConnectionRefused(m.Unknown);return}let r=new WebSocket(`${je.gameWsBase(this.lobbyConfig.gameID)}/${n}`);this.socket=r;let i=null;this.socket.binaryType=`arraybuffer`,this.onconnect=e,this.onmessage=t,this.socket.onopen=()=>{if(i=Date.now(),console.log(`Connected to game server!`),this.socket===null){console.error(`socket is null`);return}e()},this.socket.onmessage=e=>{this.reconnectAttempts=0,this.cancelReconnect();try{let t=b(new Uint8Array(e.data),this.zbinCtx??void 0);if(t.type===`redirect`){this.handlePoolRedirect(t.gameID);return}if(t.type===`start`&&(this.zbinCtx=y(t.gameStartInfo.players)),t.type===`lobby_info`||t.type===`start`){this.hasBeenAdmitted=!0,this.fallbackCreatorToken=void 0,delete this.lobbyConfig.creatorToken;let e=sessionStorage.getItem(Ei);e!==null&&(sessionStorage.removeItem(Ti(e)),sessionStorage.removeItem(Ei))}this.isSessionReady=!0,this.flushBuffer(),this.onmessage(t)}catch(t){let n=e.data instanceof ArrayBuffer?`${e.data.byteLength} bytes`:typeof e.data;console.error(`Error in onmessage handler:`,t,`frame:`,n);return}},this.socket.onerror=()=>{this.socket!==null&&this.socket.close()},this.socket.onclose=e=>{this.isSessionReady=!1;let t=Ee(r.url,e,i);if(e.code===d.Normal)console.log(`Game socket ${t}`);else{let n=T(e.code)?`not retrying`:`reconnecting`;console.warn(`Game socket ${t}; ${n}`)}if(T(e.code)){e.code===d.Normal?(this.fallbackCreatorToken=void 0,this.connectionRefused=!0,this.stopPing()):this.shouldAttemptTurnstileFallback(e)?this.retryWithFreshTurnstileToken(e.reason):(this.fallbackCreatorToken=void 0,this.handleConnectionRefused(e.reason));return}this.fallbackCreatorToken=void 0,this.scheduleReconnect()}}shouldAttemptTurnstileFallback(e){return e.code===d.Unauthorized&&(e.reason===m.TurnstilePassRequired||e.reason===m.TurnstileFailed)&&!this.hasBeenAdmitted&&!this.connectionRefused&&this.lobbyConfig.turnstileToken===null&&!this.retriedWithTurnstile&&this.lobbyConfig.refreshTurnstileToken!==void 0}async retryWithFreshTurnstileToken(e){this.retriedWithTurnstile=!0,this.isRetryingTurnstile=!0,this.stopPing(),this.cancelReconnect(),this.killExistingSocket();let t=this.lobbyConfig.refreshTurnstileToken;if(!t){this.isRetryingTurnstile=!1,this.handleConnectionRefused(e);return}let n=new AbortController;this.turnstileRetryAbort=n;try{let r=await t(n.signal);if(this.turnstileRetryAbort===n&&(this.turnstileRetryAbort=null),this.isRetryingTurnstile=!1,this.connectionRefused||n.signal.aborted)return;if(!r){this.fallbackCreatorToken=void 0,this.handleConnectionRefused(e);return}this.lobbyConfig.turnstileToken=r,this.fallbackCreatorToken!==void 0&&(this.lobbyConfig.creatorToken=this.fallbackCreatorToken,this.fallbackCreatorToken=void 0),this.reconnectAttempts=0,this.onconnect&&this.onmessage?this.connectRemote(this.onconnect,this.onmessage):this.handleConnectionRefused(e)}catch(t){if(this.turnstileRetryAbort===n&&(this.turnstileRetryAbort=null),this.isRetryingTurnstile=!1,this.connectionRefused||n.signal.aborted||t instanceof ve&&t.code===`cancelled`){this.fallbackCreatorToken=void 0,this.connectionRefused=!0;return}this.handleConnectionRefused(e)}}handlePoolRedirect(e){let t=this.lobbyConfig.gameID,n=Ti(t);if(sessionStorage.getItem(n)!==null){this.handleConnectionRefused(m.PoolRedirect);return}sessionStorage.setItem(n,`1`),sessionStorage.setItem(Ei,t),window.location.href=je.gamePath(e)}handleConnectionRefused(e){if(this.connectionRefused)return;if(this.connectionRefused=!0,this.stopPing(),e===m.WrongWorker&&!a()){let e=this.lobbyConfig.gameID,t=`wrong-worker-redirect:${e}`;if(sessionStorage.getItem(t)===null){sessionStorage.setItem(t,`1`),window.location.href=`${je.gameNavigateBase(e)}/game/${e}${window.location.search}`;return}}let t=_(e)?e:m.Unknown;this.showTerminalDialog(N(`error_modal.connection_refused`,{reason:N(t)}))}showTerminalDialog(e){ae(e,{variant:`warning`,confirmText:N(`win_modal.exit`),cancelText:N(`common.close`)}).then(e=>{e&&te()})}reconnect(){if(this.isLocal){this.connect(this.onconnect,this.onmessage);return}this.scheduleReconnect()}scheduleReconnect(){if(this.connectionRefused||this.isRetryingTurnstile||this.reconnectTimeout!==null||this.socket?.readyState===WebSocket.CONNECTING)return;if(this.reconnectAttempts>=e.RECONNECT_MAX_ATTEMPTS){console.warn(`giving up after ${this.reconnectAttempts} reconnect attempts`),this.connectionRefused=!0,this.stopPing(),this.showTerminalDialog(N(`error_modal.connection_lost`));return}this.reconnectAttempts++;let t=e.reconnectDelay(this.reconnectAttempts);console.log(`reconnect attempt ${this.reconnectAttempts}/${e.RECONNECT_MAX_ATTEMPTS} in ${t} ms`),this.reconnectTimeout=window.setTimeout(()=>{this.reconnectTimeout=null,this.connectRemote(this.onconnect,this.onmessage)},t)}static reconnectDelay(t){if(t<=1)return 0;let n=Math.min(e.RECONNECT_MAX_DELAY_MS,e.RECONNECT_BASE_DELAY_MS*2**(t-2));return Math.round(n*(.75+Math.random()*.5))}cancelReconnect(){this.reconnectTimeout!==null&&(window.clearTimeout(this.reconnectTimeout),this.reconnectTimeout=null)}acceptsIntents(){return!this.connectionRefused}turnComplete(){this.isLocal&&this.localServer.turnComplete()}async joinGame(){let e=this.lobbyConfig.creatorToken;delete this.lobbyConfig.creatorToken,this.fallbackCreatorToken=e;let t=e??await he();this.sendMsg({type:`join`,gameID:this.lobbyConfig.gameID,username:this.lobbyConfig.playerName,clanTag:this.lobbyConfig.playerClanTag??null,cosmetics:this.lobbyConfig.anonymize?{...this.lobbyConfig.cosmetics,anonymize:this.lobbyConfig.anonymize}:this.lobbyConfig.cosmetics,turnstileToken:this.lobbyConfig.turnstileToken,token:t,spectator:this.lobbyConfig.spectator,gitCommit:je.gitCommit(),platform:Ce(),device:r()})}async rejoinGame(e){this.sendMsg({type:`rejoin`,gameID:this.lobbyConfig.gameID,lastTurn:e,token:await he(),gitCommit:je.gitCommit()})}leaveGame(){for(let e of this.unsubscribers.splice(0))e();if(this.isLocal){this.localServer.endGame();return}this.connectionRefused=!0,this.fallbackCreatorToken=void 0,this.turnstileRetryAbort?.abort(),this.turnstileRetryAbort=null,this.isRetryingTurnstile=!1,this.stopPing(),this.cancelReconnect(),this.socket!==null&&(this.socket.readyState===WebSocket.OPEN?console.log(`on stop: leaving game`):console.log(`WebSocket is not open. Current state:`,this.socket.readyState),this.killExistingSocket())}onSendAllianceRequest(e){this.sendIntent({type:`allianceRequest`,recipient:e.recipient.id()})}onAllianceRejectUIEvent(e){this.sendIntent({type:`allianceReject`,requestor:e.requestor.id()})}onBreakAllianceRequestUIEvent(e){this.sendIntent({type:`breakAlliance`,recipient:e.recipient.id()})}onSendAllianceExtensionIntent(e){this.sendIntent({type:`allianceExtension`,recipient:e.recipient.id()})}onSendSpawnIntentEvent(e){this.sendIntent({type:`spawn`,tile:e.tile})}onSendAttackIntent(e){this.isSendableTroops(`attack`,e.troops)&&this.sendIntent({type:`attack`,targetID:e.targetID,troops:e.troops,...e.frontTile===null?{}:{frontTile:e.frontTile}})}onSendArmyIntent(e){this.isSendableTroops(`army`,e.troops)&&this.sendIntent({type:`army`,troops:e.troops,tile:e.tile,...e.follow?{follow:!0}:{},...e.grab>0?{grab:Math.round(e.grab)}:{},...e.release?{release:!0}:{}})}onSendGarrisonIntent(e){this.isSendableTroops(`garrison`,e.troops)&&this.sendIntent({type:`garrison`,troops:e.troops})}onSendAirliftIntent(e){this.isSendableTroops(`airlift`,e.troops)&&this.sendIntent({type:`airlift`,troops:e.troops,tile:e.tile})}onSendBoatAttackIntent(e){this.isSendableTroops(`boat`,e.troops)&&this.sendIntent({type:`boat`,troops:e.troops,dst:e.dst})}onSendUpgradeStructureIntent(e){this.sendIntent({type:`upgrade_structure`,unit:e.unitType,unitId:e.unitId,amount:e.amount})}onSendTargetPlayerIntent(e){this.sendIntent({type:`targetPlayer`,target:e.targetID})}onSendEmojiIntent(e){this.sendIntent({type:`emoji`,recipient:e.recipient===`AllPlayers`?de:e.recipient.id(),emoji:e.emoji})}onSendDonateGoldIntent(e){this.sendIntent({type:`donate_gold`,recipient:e.recipient.id(),gold:e.gold?Number(e.gold):null})}onSendDonateTroopIntent(e){this.sendIntent({type:`donate_troops`,recipient:e.recipient.id(),troops:e.troops})}onSendQuickChatIntent(e){this.sendIntent({type:`quick_chat`,recipient:e.recipient.id(),quickChatKey:e.quickChatKey,target:e.target})}onSendEmbargoIntent(e){this.sendIntent({type:`embargo`,targetID:e.target.id(),action:e.action})}onSendEmbargoAllIntent(e){this.sendIntent({type:`embargo_all`,action:e.action})}onBuildUnitIntent(e){this.sendIntent({type:`build_unit`,unit:e.unit,tile:e.tile,rocketDirectionUp:e.rocketDirectionUp,amount:e.amount,allowBetrayal:e.allowBetrayal})}onPauseGameIntent(e){this.sendIntent({type:`toggle_pause`,paused:e.paused})}onSendWinnerEvent(e){this.isLocal||this.socket?.readyState===WebSocket.OPEN?this.sendMsg({type:`winner`,winner:e.winner,allPlayersStats:e.allPlayersStats}):console.log(`WebSocket is not open. Current state:`,this.socket?.readyState)}onSendLiveStatsEvent(e){(this.isLocal||this.socket?.readyState===WebSocket.OPEN)&&this.sendMsg({type:`live_stats`,stats:e.stats})}onSendPlayerReportEvent(e){if(!this.isLocal){if(this.socket?.readyState!==WebSocket.OPEN){console.log(`WebSocket is not open, dropping report. Current state:`,this.socket?.readyState);return}this.sendMsg({type:`report`,reported:e.reported,reason:e.reason}),this.eventBus.emit(new xi(e.reported))}}onSendHashEvent(e){this.isLocal||this.socket?.readyState===WebSocket.OPEN?this.sendMsg({type:`hash`,turnNumber:e.tick,hash:e.hash}):console.log(`WebSocket is not open. Current state:`,this.socket?.readyState)}onCancelAttackIntentEvent(e){this.sendIntent({type:`cancel_attack`,attackID:e.attackID})}onCancelBoatIntentEvent(e){this.sendIntent({type:`cancel_boat`,unitID:e.unitID})}onMoveWarshipEvent(e){this.sendIntent({type:`move_warship`,unitIds:e.unitIds,tile:e.tile})}onSendDeleteUnitIntent(e){this.sendIntent({type:`delete_unit`,unitId:e.unitId})}onSendKickPlayerIntent(e){this.sendIntent({type:`kick_player`,targetClientID:e.target})}onSendUpdateGameConfigIntent(e){this.sendIntent({type:`update_game_config`,config:e.config})}onSendToggleGameStartTimer(e){this.sendIntent({type:`toggle_game_start_timer`})}isSendableTroops(e,t){return Number.isFinite(t)&&t>=0?!0:(console.error(Error(`Dropped ${e} intent with invalid troops: ${t}`)),!1)}sendIntent(e){if(this.intentGate!==null&&!this.intentGate(e))return;let t={type:`intent`,intent:e};this.sendMsg(t)}flushBuffer(){if(!(this.socket===null||this.socket.readyState!==WebSocket.OPEN))for(;this.buffer.length>0;){console.log(`sending dropped message`);let e=this.buffer.shift();if(e===void 0){console.warn(`msg is undefined`);continue}this.socket.send(C(e,this.zbinCtx??void 0))}}sendMsg(e){if(this.connectionRefused)return;if(this.isLocal){this.localServer.onMessage(e);return}else if(this.socket===null)return;let t=e.type===`join`||e.type===`rejoin`||e.type===`ping`;this.socket.readyState===WebSocket.OPEN?!t&&(!this.isSessionReady||this.buffer.length>0)?this.buffer.push(e):this.socket.send(C(e,this.zbinCtx??void 0)):(console.warn(`socket not ready, buffering and reconnecting`),this.buffer.push(e),this.scheduleReconnect())}killExistingSocket(){if(this.isSessionReady=!1,this.socket!==null){this.socket.onmessage=null,this.socket.onopen=null,this.socket.onclose=null,this.socket.onerror=null;try{(this.socket.readyState===WebSocket.OPEN||this.socket.readyState===WebSocket.CONNECTING)&&this.socket.close()}catch(e){console.warn(`Error while closing WebSocket:`,e)}this.socket=null}}},Oi=50,ki=150,Ai=ki*ki,ji=32,Mi=150,Ni=480,Pi=5,Fi=.75;function Ii(e){return Mi-Ni/(e+Pi)}function Li(e,t,n){return e<t?t:e>n?n:e}function Ri(e,t,n,r,i,a){let o=n-e,s=r-t,c=Math.sqrt(o*o+s*s),l=Math.max(c/3,Oi),u=a?-1:1;return{p0x:e,p0y:t,p1x:e+o/4,p1y:Li(t+s/4+u*l,0,i-1),p2x:e+o*3/4,p2y:Li(t+s*3/4+u*l,0,i-1),p3x:n,p3y:r}}function zi(e,t,n,r,i,a,o,s,c,l,u,d,f,p){let m=!1;for(let h=0;h<10;h++){let h=(d+f)*.5,g=((e*h+t)*h+n)*h+r+.5|0,_=((i*h+a)*h+o)*h+s+.5|0,v=g-c,y=_-l,b=v*v+y*y<=u;b&&(m=!0),(p?b:!b)?d=h:f=h}if(!p&&!m){let d=((e*f+t)*f+n)*f+r+.5|0,p=((i*f+a)*f+o)*f+s+.5|0,m=d-c,h=p-l;if(m*m+h*h>u)return 1}return(d+f)*.5}function Bi(e,t,n,r,i,a){let o=-1,s=-1,c=1,l=1/ji,u=3*(e.p1x-e.p0x),d=3*(e.p2x-2*e.p1x+e.p0x),f=r-3*e.p2x+3*e.p1x-e.p0x,p=e.p0x,m=3*(e.p1y-e.p0y),h=3*(e.p2y-2*e.p1y+e.p0y),g=i-3*e.p2y+3*e.p1y-e.p0y,_=e.p0y,v=r-t,y=i-n,b=v*v+y*y>4*Ai,x=a.length,S=e.p0x+.5|0,C=e.p0y+.5|0;for(let e=1;e<=ji;e++){let v=e*l,y=v-l,w=((f*v+d)*v+u)*v+p+.5|0,T=((g*v+h)*v+m)*v+_+.5|0,E=!1;if(b){if(o<0){let e=w-t,a=T-n;if(e*e+a*a>Ai){let e=w-r,a=T-i;e*e+a*a>=Ai&&(o=zi(f,d,u,p,g,h,m,_,t,n,Ai,y,v,!0),E=!0)}}else if(s<0){let e=w-r,t=T-i;e*e+t*t<Ai?s=zi(f,d,u,p,g,h,m,_,r,i,Ai,y,v,!1):E=!0}}if(s>=0&&y<s&&v>=s&&x>0){let e=((f*s+d)*s+u)*s+p+.5|0,t=((g*s+h)*s+m)*s+_+.5|0;for(let n=0;n<x;n++){let r=a[n],i=e-r.x,o=t-r.y;if(i*i+o*o<=r.r*r.r){c=s;break}}if(c<1)break}if(!E&&x>0){let e=w-S,t=T-C,n=e*e+t*t,r=n===0?0:1/n,i=Math.sqrt(n)+Mi+Fi,o=i*i;for(let i=0;i<x;i++){let l=a[i],b=l.x-S,x=l.y-C,w=b*b+x*x;if(w>o)continue;let T,E=b*e+x*t;T=E<=0?w:E>=n?w+n-2*E:w-E*E*r;let D=l.r*l.r,O=(l.r+Fi)*(l.r+Fi);if(T<=O){let e=s>=0&&y<s?s:y,t=zi(f,d,u,p,g,h,m,_,l.x,l.y,D,e,v,!1);if(t<1){c=t;break}}}if(c<1)break}S=w,C=T}return{tUntargetableStart:o,tUntargetableEnd:s,tSamIntercept:c}}function Vi(e,t,n,r,i,a,o){let s=Ri(e,t,n,r,i,a),c=Bi(s,e,t,Math.round(n),Math.round(r),o);return{...s,...c}}function Hi(e,t,n,r){return Math.min(e/n,t/r)}var Ui=.92,Wi=.5;function Gi(e,t,n,r,i){let a=Hi(t,n,r,i);if(!(a>0))return 0;let o=(a*Ui-e)/(a*(Ui-Wi)),s=Math.max(0,Math.min(1,o));return s*s*(3-2*s)}function Ki(e,t,n,r){return Hi(e,t,n,r)*Wi}var qi=1.85;function Ji(e,t){if(!(t>0))return 0;let n=(t/2-e)/(t/2)*(Math.PI/2);return Math.max(-1.85,Math.min(qi,n))}var Yi=class{constructor(e,t){this.player=e,this.zoom=t}},Xi=class{constructor(e,t){this.x=e,this.y=t}},Zi=class{constructor(e){this.unit=e}},Qi=.03,$i=class{constructor(e,t,n){this.game=e,this.eventBus=t,this.canvas=n,this.scale=1.8,this.offsetX=-350,this.offsetY=-200,this.lastGoToCallTime=null,this.targetScale=null,this.intervalID=null,this.changed=!1,this._boundingRect=this.canvas.getBoundingClientRect(),this.eventBus.on(Un,e=>this.onZoom(e)),this.eventBus.on(Wn,e=>this.onMove(e)),this.eventBus.on(Yi,e=>this.onGoToPlayer(e)),this.eventBus.on(Xi,e=>this.onGoToPosition(e)),this.eventBus.on(Zi,e=>this.onGoToUnit(e)),this.eventBus.on(Nr,()=>this.centerCamera())}updateCanvasBoundingRect(){this._boundingRect=this.canvas.getBoundingClientRect()}observeCanvasSize(){let e=new ResizeObserver(()=>this.updateCanvasBoundingRect());return e.observe(this.canvas),e}boundingRect(){return this._boundingRect}width(){return this.boundingRect().width}hasChanged(){return this.changed}resetChanged(){this.changed=!1}handleTransform(e){e.imageSmoothingEnabled=!1,e.setTransform(this.scale,0,0,this.scale,this.game.width()/2-this.offsetX*this.scale,this.game.height()/2-this.offsetY*this.scale)}worldToCanvasCoordinates(e){let t=e.x,n=e.y,r=t-this.game.width()/2,i=n-this.game.height()/2;return{x:(r-this.offsetX)*this.scale+this.game.width()/2,y:(i-this.offsetY)*this.scale+this.game.height()/2}}worldToScreenCoordinates(e){let t=this.worldToCanvasCoordinates(e);return this.canvasToScreenCoordinates(t.x,t.y)}screenToWorldCoordinates(e,t){let n=this.screenToWorldCoordinatesFloat(e,t);return new pe(Math.floor(n.x),Math.floor(n.y))}screenToWorldCoordinatesFloat(e,t){let n=this.screenToCanvasCoordinates(e,t);return{x:(n.x-this.game.width()/2)/this.scale+this.offsetX+this.game.width()/2,y:(n.y-this.game.height()/2)/this.scale+this.offsetY+this.game.height()/2}}canvasToScreenCoordinates(e,t){let n=this.boundingRect();return{x:e+n.left,y:t+n.top}}screenToCanvasCoordinates(e,t){let n=this.boundingRect();return{x:e-n.left,y:t-n.top}}screenBoundingRect(){let e=this.boundingRect(),t=e.width,n=e.height,r=-this.game.width()/2/this.scale+this.offsetX,i=-this.game.height()/2/this.scale+this.offsetY,a=r+this.game.width()/2,o=i+this.game.height()/2,s=(t-this.game.width()/2)/this.scale+this.offsetX,c=(n-this.game.height()/2)/this.scale+this.offsetY,l=s+this.game.width()/2,u=c+this.game.height()/2;return[new pe(Math.floor(a),Math.floor(o)),new pe(Math.floor(l),Math.floor(u))]}isOnScreen(e){let[t,n]=this.screenBoundingRect();return e.x>t.x&&e.x<n.x&&e.y>t.y&&e.y<n.y}screenCenter(){let[e,t]=this.screenBoundingRect();return{screenX:e.x+Math.floor((t.x-e.x)/2),screenY:e.y+Math.floor((t.y-e.y)/2)}}onGoToPlayer(e){this.clearTarget();let t=e.player.nameLocation();t&&(this.target=new pe(t.x,t.y),this.targetScale=e.zoom??null,this.intervalID=setInterval(()=>this.goTo(),16))}onGoToPosition(e){this.clearTarget(),this.target=new pe(e.x,e.y),this.intervalID=setInterval(()=>this.goTo(),16)}onGoToUnit(e){this.clearTarget(),this.target=new pe(this.game.x(e.unit.lastTile()),this.game.y(e.unit.lastTile())),this.intervalID=setInterval(()=>this.goTo(),16)}centerCamera(){this.clearTarget();let e=this.game.myPlayer()?.nameLocation();e&&(this.target=new pe(e.x,e.y),this.intervalID=setInterval(()=>this.goTo(),16))}goTo(){let{screenX:e,screenY:t}=this.screenCenter();if(this.target===null)throw Error(`null target`);let n=Math.abs(this.target.x-e)+Math.abs(this.target.y-t)<2,r=this.targetScale===null||Math.abs(this.scale-this.targetScale)<.01;if(n&&r){this.clearTarget();return}let i,a=window.performance.now();i=this.lastGoToCallTime===null?16:a-this.lastGoToCallTime,this.lastGoToCallTime=a;let o=1-Qi**(i/1e3);if(this.offsetX+=Math.max(Math.min((this.target.x-e)*o,15),-15),this.offsetY+=Math.max(Math.min((this.target.y-t)*o,15),-15),this.targetScale!==null){let e=this.scale,t=1-.7**(i/1e3),n=this.targetScale-this.scale,r=n*t,a=Math.sign(n)*Math.min(Math.abs(n),6*i/1e3);this.scale+=Math.abs(r)>=Math.abs(a)?r:a;let{width:o,height:s}=this.boundingRect();this.offsetX+=(o-this.game.width())*(1/(2*e)-1/(2*this.scale)),this.offsetY+=(s-this.game.height())*(1/(2*e)-1/(2*this.scale))}this.changed=!0}onZoom(e){this.clearTarget();let t=this.scale,n=1+(this.globeAmount()>0||this.globeAmountAt(this.scale/(1+e.delta/600))>0?e.delta*.35:e.delta)/600;this.scale/=n,this.scale=Math.max(this.minScale(),Math.min(20,this.scale));let r=this.screenToCanvasCoordinates(e.x,e.y),i=(r.x-this.game.width()/2)/t+this.offsetX,a=(r.y-this.game.height()/2)/t+this.offsetY;this.offsetX=i-(r.x-this.game.width()/2)/this.scale,this.offsetY=a-(r.y-this.game.height()/2)/this.scale,this.clampOffsets(),this.centerForGlobe(),this.changed=!0}minScale(){let{width:e,height:t}=this.boundingRect();return Math.min(.2,Ki(e,t,this.game.width(),this.game.height()))}globeAmount(){return this.globeAmountAt(this.scale)}globeAmountAt(e){let{width:t,height:n}=this.boundingRect();return Gi(e,t,n,this.game.width(),this.game.height())}centerForGlobe(){let e=this.globeAmount();if(e<=0)return;let{width:t,height:n}=this.boundingRect(),r=-(t-this.game.width())/(2*this.scale),i=-(n-this.game.height())/(2*this.scale);this.offsetX+=(r-this.offsetX)*e,this.offsetY+=(i-this.offsetY)*e}clampOffsets(){let e=this.boundingRect(),t=e.width,n=e.height,r=this.game.width(),i=this.game.height(),a=this.scale,o=-r/2+(r-t)/(2*a),s=r/2+(r-t)/(2*a),c=-i/2+(i-n)/(2*a),l=i/2+(i-n)/(2*a);this.offsetX<o?this.offsetX=o:this.offsetX>s&&(this.offsetX=s),this.offsetY<c?this.offsetY=c:this.offsetY>l&&(this.offsetY=l)}onMove(e){this.clearTarget(),this.offsetX-=e.deltaX/this.scale,this.offsetY-=e.deltaY/this.scale,this.clampOffsets(),this.changed=!0}clearTarget(){this.intervalID!==null&&(clearInterval(this.intervalID),this.intervalID=null),this.target=null,this.targetScale=null}override(e=0,t=0,n=1){this.clearTarget(),this.offsetX=e,this.offsetY=t,this.scale=n,this.changed=!0}centerAll(e=1){let t=this.boundingRect().width,n=this.boundingRect().height,r=this.game.width(),i=this.game.height(),a=t/r*e,o=n/i*e,s=Math.min(a,o),c=(r-t)/2/s,l=(i-n)/2/s;this.override(c,l,s)}},ea={close:{file:`XIcon.svg`,crop:!0},back:{file:`BackIconWhite.svg`},check:{file:`CheckIconWhite.svg`},focus:{file:`FocusIconWhite.svg`},"chevron-right":{file:`ChevronRightIconWhite.svg`},plus:{file:`PlusIconWhite.svg`},minus:{file:`MinusIconWhite.svg`},hourglass:{file:`HourglassIconWhite.svg`},settings:{file:`SettingIconWhite.svg`},graphics:{file:`MonitorIconWhite.svg`},terrain:{file:`TreeIconWhite.svg`},debug:{file:`BugIconWhite.svg`},save:{file:`SaveIconWhite.svg`},exit:{file:`ExitIconWhite.svg`},share:{file:`ShareIconWhite.svg`},land:{file:`ClaimIcon.svg`},leaderboard:{file:`LeaderboardIconSolidWhite.svg`},team:{file:`TeamIconSolidWhite.svg`},"leaderboard-outline":{file:`LeaderboardIconRegularWhite.svg`},"team-outline":{file:`TeamIconRegularWhite.svg`},columns:{file:`ColumnsIconWhite.svg`},clan:{file:`GuildIconWhite.svg`},player:{file:`ProfileIcon.svg`},"player-type":{file:`PlayerTypeIconWhite.svg`},gold:{file:`GoldCoinIcon.svg`,multicolor:!0},troops:{file:`SoldierIcon.svg`},max:{file:`UpperLimitIcon.svg`},traitor:{file:`TraitorIcon.svg`},trade:{file:`TradingIconWhite.svg`},embargo:{file:`StopIconWhite.svg`},disconnected:{file:`DisconnectedIcon.svg`},alliance:{file:`AllianceIconWhite.svg`},"alliance-request":{file:`AllianceRequestWhiteIcon.svg`},"break-alliance":{file:`TraitorIconWhite.svg`},chat:{file:`ChatIconWhite.svg`},emoji:{file:`EmojiIconWhite.svg`},target:{file:`TargetIconWhite.svg`},"donate-troops":{file:`DonateTroopIconWhite.svg`},"donate-gold":{file:`DonateGoldIconWhite.svg`},report:{file:`SirenIconWhite.svg`},shield:{file:`ShieldIconWhite.svg`},nation:{file:`CityIconWhite.svg`},tribe:{file:`SwordIconWhite.svg`},swap:{file:`SwapIconWhite.svg`},sword:{file:`SwordIconWhite.svg`},explosion:{file:`ExplosionIconWhite.svg`},info:{file:`InfoIconRegularWhite.svg`},warning:{file:`WarningIconWhite.svg`},lock:{file:`LockIconWhite.svg`},city:{file:`CityIconWhite.svg`},factory:{file:`FactoryIconWhite.svg`},port:{file:`PortIcon.svg`},"missile-silo":{file:`MissileSiloIconWhite.svg`},"sam-launcher":{file:`SamLauncherIconWhite.svg`},warship:{file:`BattleshipIconWhite.svg`},"trade-ship":{file:`TradeShipIconWhite.svg`},boat:{file:`BoatIconWhite.svg`},"atom-bomb":{file:`NukeIconWhite.svg`},"hydrogen-bomb":{file:`MushroomCloudIconWhite.svg`},mirv:{file:`MIRVIcon.svg`},farm:{file:`sov/farm.svg`},airport:{file:`sov/airport.svg`},carrier:{file:`sov/carrier.svg`},submarine:{file:`sov/submarine.svg`},"coastal-battery":{file:`sov/coastal-battery.svg`},airlift:{file:`sov/airlift.svg`},"fleet-order":{file:`sov/fleet-order.svg`},army:{file:`sov/army.svg`},"oil-well":{file:`sov/oil-well.svg`},"gas-field":{file:`sov/gas-field.svg`},"gold-mine":{file:`sov/gold-mine.svg`},"grain-fields":{file:`sov/grain-fields.svg`},plantation:{file:`sov/plantation.svg`},fishery:{file:`sov/fishery.svg`},"rare-earth-mine":{file:`sov/rare-earth-mine.svg`},"lumber-camp":{file:`sov/lumber-camp.svg`},"uranium-mine":{file:`sov/uranium-mine.svg`},"cat-economy":{file:`sov/cat-economy.svg`},"cat-defense":{file:`sov/cat-defense.svg`},"cat-forces":{file:`sov/cat-forces.svg`},"cat-nuclear":{file:`sov/cat-nuclear.svg`},"cat-resources":{file:`sov/cat-resources.svg`}},ta=class extends o{constructor(...e){super(...e),this.size=16}createRenderRoot(){return this}get px(){return Math.max(20,Math.round(this.size*1.4))}render(){let e=this.px,t=ea[this.name];if(t===void 0)return S``;let n=M(`images/${t.file}`);if(t.multicolor)return S`<img
        src=${n}
        width=${e}
        height=${e}
        alt=""
        aria-hidden="true"
        draggable="false"
        class="block"
      />`;let r=`url('${n}') ${t.crop?`top / 100% 125%`:`center / contain`} no-repeat`;return S`<span
      aria-hidden="true"
      class="block bg-current"
      style="width:${e}px; height:${e}px; mask:${r}; -webkit-mask:${r};"
    ></span>`}};P([Ge()],ta.prototype,`name`,void 0),P([Ge({type:Number})],ta.prototype,`size`,void 0),ta=P([E(`of-icon`)],ta);function na(e){let t=`changedTouches`in e?e.changedTouches[0]:e;return{time:performance.now(),x:t?.clientX??0,y:t?.clientY??0}}function ra(e,t){if(e===null)return!1;let n=na(t),r=n.x-e.x,i=n.y-e.y;return n.time-e.time<500&&r*r+i*i<=256}function ia(e){if(e.length<1)return[];let t=e[0]>>>0,n=[],r=1;for(let i=0;i<t&&r+1<e.length;i++){let t=e[r]>>>0,i=e[r+1]>>>0;if(i<2||r+i>e.length)break;switch(t){case 1:{if(i<7)break;let t=e[r+2]>>>0,a=e[r+3]>>>0,o=e[r+4]>>>0,s=e[r+5]>>>0,c=e[r+6]>>>0;if(7+c!==i)break;let l=r+7,u=l+c,d=e.slice(l,u);n.push({kind:`grid`,unitId:t,planId:a,startTick:o,ticksPerStep:s,path:d});break}case 2:{if(i<9)break;let t=e[r+2]>>>0,a=e[r+3]>>>0,o=e[r+4]>>>0,s=e[r+5]>>>0,c=e[r+6]>>>0,l=e[r+7]>>>0,u=e[r+8]>>>0;if(9+l+u!==i)break;let d=r+9,f=d+l,p=f,m=p+u,h=e.slice(d,f),g=e.slice(p,m);n.push({kind:`train`,engineUnitId:t,carUnitIds:h,planId:a,startTick:o,speed:s,spacing:c,path:g});break}default:break}r+=i}return n}var aa=[x.TransportShip,x.Warship,x.Shell,x.SAMMissile,x.Port,x.AtomBomb,x.HydrogenBomb,x.TradeShip,x.MissileSilo,x.DefensePost,x.SAMLauncher,x.City,x.MIRV,x.MIRVWarhead,x.Train,x.Factory,x.Army,x.Airport,x.CargoPlane,x.FighterJet,x.TransportPlane,x.AircraftCarrier,x.Farm,x.Submarine,x.CoastalBattery,x.OilWell,x.GoldMine,x.UraniumMine,x.Plantation,x.Fishery,x.RareEarthMine,x.GasField,x.GrainFields,x.LumberCamp];new Map(aa.map((e,t)=>[e,t+1]));var oa=e=>{let t=aa[e-1];if(!t)throw Error(`Unknown packed unit type int: ${e}`);return t},sa=e=>{switch(e){case 1:return we.Engine;case 2:return we.TailEngine;case 3:return we.Carriage;default:return}},ca=e=>e&4095,la=e=>{let t=e>>12&4095;return t===4095?void 0:t},ua=e=>oa(e>>>24&127),da=e=>(e&256)!=0,fa=e=>(e&512)!=0,pa=e=>(e&1024)!=0,ma=e=>(e&2048)!=0,ha=e=>(e&4096)!=0,ga=e=>{let t=e>>13&3;if(t!==0)return t===2},_a=e=>sa(e>>15&3),va=e=>(e&1<<17)!=0,ya=e=>{let t=e>>18&3;return t===0?`patrolling`:t===1?`retreating`:`docked`},ba=e=>(e&1<<20)!=0,xa=e=>e>>21&63,Sa=e=>(e&1<<27)!=0,Ca=e=>(e&1<<28)!=0,wa=e=>(e&1<<29)!=0,Ta=e=>(e&1<<30)!=0,Ea=e=>(e&1<<31)!=0,Da=class{constructor(e,t){this.buffer=e,this.offset=t}get id(){return this.buffer[this.offset+0]}get pos(){return this.buffer[this.offset+1]}get lastPos(){return this.buffer[this.offset+2]}get troops(){return this.buffer[this.offset+3]}get health(){let e=this.buffer[this.offset+4];return Number.isNaN(e)?void 0:e}get targetTile(){let e=this.buffer[this.offset+5];return Number.isNaN(e)?void 0:e}get targetUnitId(){let e=this.buffer[this.offset+6];return Number.isNaN(e)?void 0:e}get markedForDeletion(){let e=this.buffer[this.offset+7];return Number.isNaN(e)?!1:e}get ownerID(){return ca(this.buffer[this.offset+18])}get lastOwnerID(){return la(this.buffer[this.offset+18])}get unitType(){return ua(this.buffer[this.offset+18])}get level(){return this.buffer[this.offset+20]}get conversion(){let e=this.buffer[this.offset+22];if(!Number.isNaN(e))return{start:this.buffer[this.offset+21],end:e}}get isActive(){return da(this.buffer[this.offset+19])}get reachedTarget(){return fa(this.buffer[this.offset+19])}get targetable(){return pa(this.buffer[this.offset+19])}get underConstruction(){return ma(this.buffer[this.offset+19])}get hasTrainStation(){return ha(this.buffer[this.offset+19])}get loaded(){return ga(this.buffer[this.offset+19])}get trainType(){return _a(this.buffer[this.offset+19])}get hasWarshipState(){return va(this.buffer[this.offset+19])}get warshipStateState(){return ya(this.buffer[this.offset+19])}get warshipIsInCombat(){return ba(this.buffer[this.offset+19])}get warshipVeterancy(){return xa(this.buffer[this.offset+19])}get warshipVeterancyProgress(){return this.buffer[this.offset+11]}get warshipLastCombatTick(){return this.buffer[this.offset+8]}get warshipPatrolTile(){let e=this.buffer[this.offset+9];return Number.isNaN(e)?void 0:e}get warshipRetreatPort(){let e=this.buffer[this.offset+10];return Number.isNaN(e)?void 0:e}get hasTransportShipState(){return Sa(this.buffer[this.offset+19])}get transportIsRetreating(){return Ca(this.buffer[this.offset+19])}get transportTroops(){return this.buffer[this.offset+16]}get hasNukeState(){return wa(this.buffer[this.offset+19])}get nukeTargetedBySam(){return Ta(this.buffer[this.offset+19])}get nukeWaitTicks(){return this.buffer[this.offset+17]}get hasSamUpgrade(){return Ea(this.buffer[this.offset+19])}get samUpgradeStartTick(){let e=this.buffer[this.offset+12];return Number.isNaN(e)?void 0:e}get samUpgradeDuration(){return this.buffer[this.offset+13]}get samUpgradeStartRange(){return this.buffer[this.offset+14]}get samUpgradeTargetLevel(){return this.buffer[this.offset+15]}toUnitUpdate(){let e;this.hasWarshipState&&(e={state:this.warshipStateState,patrolTile:this.warshipPatrolTile,retreatPort:this.warshipRetreatPort,isInCombat:this.warshipIsInCombat,lastCombatTick:this.warshipLastCombatTick,veterancy:this.warshipVeterancy,veterancyProgress:this.warshipVeterancyProgress});let t;this.hasTransportShipState&&(t={isRetreating:this.transportIsRetreating,troops:this.transportTroops});let n;this.hasNukeState&&(n={targetedBySam:this.nukeTargetedBySam,waitTicks:this.nukeWaitTicks});let r;return this.hasSamUpgrade&&(r={upgradeStartTick:this.samUpgradeStartTick,startRange:this.samUpgradeStartRange,targetLevel:this.samUpgradeTargetLevel,duration:this.samUpgradeDuration}),{type:mt.Unit,unitType:this.unitType,troops:this.troops,id:this.id,ownerID:this.ownerID,lastOwnerID:this.lastOwnerID,pos:this.pos,lastPos:this.lastPos,isActive:this.isActive,reachedTarget:this.reachedTarget,warshipState:e,transportShipState:t,nukeState:n,targetable:this.targetable,markedForDeletion:this.markedForDeletion,targetUnitId:this.targetUnitId,targetTile:this.targetTile,health:this.health,underConstruction:this.underConstruction,conversion:this.conversion,level:this.level,hasTrainStation:this.hasTrainStation,trainType:this.trainType,loaded:this.loaded,samUpgrade:r,missileTimerQueue:[]}}};function Oa(e,t){if(!e||e.length===0)return[];let n=new Map;if(t){let e=0;for(;e<t.length;){let r=t[e++],i=t[e++],a=[];for(let n=0;n<i;n++)a.push(t[e++]);n.set(r,a)}}let r=[];for(let t=0;t<e.length;t+=23){let i=new Da(e,t).toUnitUpdate();i.missileTimerQueue=n.get(i.id)??[],r.push(i)}return r}var ka=class{constructor(){}smallID(){return 0}clientID(){return`TERRA_NULLIUS_CLIENT_ID`}id(){return null}isPlayer(){return!1}},Aa=class{constructor(e){this.gm=e,this.cellSize=100,this.grid=Array(Math.ceil(e.height()/this.cellSize)).fill(null).map(()=>Array(Math.ceil(e.width()/this.cellSize)).fill(null).map(()=>new Map))}snapshot(e){let t=[];for(let n of this.grid)for(let r of n){let n=[];for(let[t,i]of r)n.push([t,[...i].map(t=>e(t))]);t.push(n)}return t}restoreSnapshot(e,t){let n=this.grid[0]?.length??0;if(e.length!==this.grid.length*n)throw new Oe(`unit grid has ${e.length} cells`);e.forEach((e,r)=>{let[i,a]=[r%n,Math.floor(r/n)],o=this.grid[a][i];for(let[n,r]of e){let e=r.map(t).filter(e=>e!==null),s=new Set(e);for(let e of s){let t=e.tile(),[r,o]=this.getGridCoords(this.gm.x(t),this.gm.y(t));if(e.type()!==n||r!==i||o!==a)throw new Oe(`unit grid misplaces a ${e.type()}`)}if(o.has(n)||s.size!==e.length)throw new Oe(`unit grid lists a unit twice`);o.set(n,s)}})}getGridCoords(e,t){return[Math.floor(e/this.cellSize),Math.floor(t/this.cellSize)]}addUnit(e){let t=e.tile(),[n,r]=this.getGridCoords(this.gm.x(t),this.gm.y(t));if(this.isValidCell(n,r)){let t=this.grid[r][n].get(e.type());t===void 0?this.grid[r][n].set(e.type(),new Set([e])):t.add(e)}}removeUnit(e){let t=e.tile();this.removeUnitByTile(e,t)}removeUnitByTile(e,t){let[n,r]=this.getGridCoords(this.gm.x(t),this.gm.y(t));if(this.isValidCell(n,r)){let t=this.grid[r][n].get(e.type());t!==void 0&&t.delete(e)}}updateUnitCell(e){let t=e.tile(),n=e.lastTile();if(t===n)return;let r=this.cellSize,i=Math.floor(this.gm.x(n)/r),a=Math.floor(this.gm.y(n)/r),o=Math.floor(this.gm.x(t)/r),s=Math.floor(this.gm.y(t)/r);(i!==o||a!==s)&&(this.removeUnitByTile(e,n),this.addUnit(e))}isValidCell(e,t){return e>=0&&e<this.grid[0].length&&t>=0&&t<this.grid.length}getCellsInRange(e,t){let n=this.gm.x(e),r=this.gm.y(e),i=this.cellSize,[a,o]=this.getGridCoords(n,r);return{startGridX:Math.max(0,a-Math.ceil((t-n%i)/i)),endGridX:Math.min(this.grid[0].length-1,a+Math.ceil((t-(i-n%i))/i)),startGridY:Math.max(0,o-Math.ceil((t-r%i)/i)),endGridY:Math.min(this.grid.length-1,o+Math.ceil((t-(i-r%i))/i))}}squaredDistanceFromTile(e,t){let n=this.gm.x(t),r=this.gm.y(t),i=this.gm.x(e.tile()),a=this.gm.y(e.tile()),o=i-n,s=a-r;return o*o+s*s}nearbyUnits(e,t,n,r,i=!1){let a=[],o=this.gm,s=o.x(e),c=o.y(e),{startGridX:l,endGridX:u,startGridY:d,endGridY:f}=this.getCellsInRange(e,t),p=t*t;if(Array.isArray(n)){for(let e=d;e<=f;e++)for(let t=l;t<=u;t++){let l=this.grid[e][t];for(let e of n){let t=l.get(e);if(t!==void 0)for(let e of t){if(!e.isActive()||!i&&e.isUnderConstruction())continue;let t=e.tile(),n=o.x(t)-s,l=o.y(t)-c,u=n*n+l*l;if(u>p)continue;let d={unit:e,distSquared:u};r!==void 0&&!r(d)||a.push(d)}}}return a}let m=n;for(let e=d;e<=f;e++)for(let t=l;t<=u;t++){let n=this.grid[e][t].get(m);if(n!==void 0)for(let e of n){if(!e.isActive()||!i&&e.isUnderConstruction())continue;let t=e.tile(),n=o.x(t)-s,l=o.y(t)-c,u=n*n+l*l;if(u>p)continue;let d={unit:e,distSquared:u};r!==void 0&&!r(d)||a.push(d)}}return a}unitIsInRange(e,t,n,r,i=!1){return!e.isActive()||!i&&e.isUnderConstruction()||r!==void 0&&e.owner().id()!==r?!1:this.squaredDistanceFromTile(e,t)<=n}hasUnitNearby(e,t,n,r,i=!1){let{startGridX:a,endGridX:o,startGridY:s,endGridY:c}=this.getCellsInRange(e,t),l=t*t;for(let t=s;t<=c;t++)for(let s=a;s<=o;s++){let a=this.grid[t][s].get(n);if(a!==void 0){for(let t of a)if(this.unitIsInRange(t,e,l,r,i))return!0}}return!1}anyUnitNearby(e,t,n,r,i,a=!1){let{startGridX:o,endGridX:s,startGridY:c,endGridY:l}=this.getCellsInRange(e,t),u=t*t;for(let t=c;t<=l;t++)for(let c=o;c<=s;c++)for(let o of n){let n=this.grid[t][c].get(o);if(n!==void 0){for(let t of n)if(this.unitIsInRange(t,e,u,i,a)&&r(t))return!0}}return!1}};function ja(e){let t=new Map;function n(e){for(;t.get(e)!==e;){let n=t.get(e);t.set(e,t.get(n)),e=n}return e}function r(e,r){let i=n(e),a=n(r);i!==a&&t.set(a,i)}for(let n of e.values())n.smallID>0&&t.set(n.smallID,n.smallID);for(let n of e.values())if(!(!n.allies||n.smallID<=0))for(let e of n.allies)t.has(e)&&r(n.smallID,e);let i=new Map;for(let e of t.keys())i.set(e,n(e));return i}function Ma(e,t,n){let r=[];for(let i of e.values()){if(i.unitType!==`Transport`||i.targetTile===null||!i.isActive||i.retreating||i.ownerID!==n)continue;let e=i.targetTile;r.push({x:e%t,y:(e-e%t)/t,unitId:i.id})}return r}var Na=1;function Pa(e,t,n,r){return t<=0?2:e===t?0:n&&e>0&&e<r&&t<r&&n[t*r+e]===Na?1:2}function Fa(e,t,n=0,r,i=0,a,o=0){let s=[];for(let c of e.values()){if(c.targetTile===null||!c.isActive||c.waitTicks>0)continue;let e=a?.get(c.id);if(e&&e.startTick>o)continue;let l=bt[c.unitType];l&&s.push({x:c.targetTile%t,y:(c.targetTile-c.targetTile%t)/t,innerRadius:l.inner,outerRadius:l.outer,relation:Pa(c.ownerID,n,r,i)})}return s}var Ia=new Set([...yt,Nt]),La=4095;function Ra(e,t,n={}){let r=new Map,i=n.localPlayerSmallID??0,a=n.localPlayerID??``,o=i>0?e.get(i):void 0,s=n.tileState,c=-1,l=0;for(let t of e.values())t.isAlive&&t.tilesOwned>l&&(l=t.tilesOwned,c=t.smallID);let u=new Set,d=new Set;for(let e of t.values())!e.isActive||!Ia.has(e.unitType)||(u.add(e.ownerID),i>0&&s!==void 0&&e.targetTile!==null&&(s[e.targetTile]&La)===i&&d.add(e.ownerID));for(let t of e.values()){if(!t.isAlive)continue;let e=t.smallID,s=e===c,l=t.isTraitor,f=t.isDisconnected,p=t.inDoomsdayClock,m=(n.tick??0)-t.markedDoomsdayClockTick,h=n.doomsdayClockWarnTicks??0,g=p&&m>=h,_=p&&t.isDecaying,v=p&&h>0?Math.max(0,Math.min(1,m/h)):0,y=t.traitorRemainingTicks,b=u.has(e),x=d.has(e),S=!1,C=!1,w=!1,T=!1,E=0,D=0;if(o!==void 0&&e!==i&&(S=o.allies.includes(e),T=t.outgoingAllianceRequests.includes(a),C=n.isTransitiveTarget?n.isTransitiveTarget(e):o.targets.includes(e),w=o.embargoes.includes(e)||t.embargoes.includes(i),S&&n.tick!==void 0&&n.allianceDuration!==void 0&&n.localPlayerID)){let e=t.alliances.find(e=>e.other===n.localPlayerID);if(e){let t=Math.max(0,e.expiresAt-n.tick);E=Math.max(0,Math.min(1,t/Math.max(1,n.allianceDuration))),D=t}}(s||l||f||p||y>0||b||S||T||C||w||x)&&r.set(e,{crown:s,traitor:l,disconnected:f,inDoomsdayClock:p,doomsdayClockDraining:g,doomsdayClockDecaying:_,doomsdayClockWarnProgress:v,alliance:S,allianceReq:T,target:C,embargo:w,nukeActive:b,nukeTargetsMe:x,traitorRemainingTicks:y,allianceFraction:E,allianceRemainingTicks:D})}return r}var U=1024,za=0,Ba=1,Va=2,Ha=new Uint8Array(U*U);function Ua(e,t){if(Ha.fill(za),t&&t.size>0){let e=new Map;for(let[n,r]of t){if(n<=0||n>=U)continue;let t=e.get(r);t||(t=[],e.set(r,t)),t.push(n)}for(let t of e.values())for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let r=t[e],i=t[n];Ha[r*U+i]=Ba,Ha[i*U+r]=Ba}}for(let t of e.values()){let e=t.smallID;if(!(e<=0||e>=U)){if(t.allies){for(let n of t.allies)if(n>0&&n<U){let t=e*U+n,r=n*U+e;Ha[t]<Ba&&(Ha[t]=Ba),Ha[r]<Ba&&(Ha[r]=Ba)}}if(t.embargoes)for(let n of t.embargoes)n>0&&n<U&&(Ha[e*U+n]=Va,Ha[n*U+e]=Va)}}return{matrix:Ha,size:U}}var Wa=4096,Ga=class{constructor(e,t){this.unitTrails=new Map,this._dirtyRowMin=1/0,this._dirtyRowMax=-1,this._changedTiles=[],this.mapW=e,this.trailState=new Uint16Array(e*t),this.trailCounts=new Uint16Array(e*t)}getTrailState(){return this.trailState}get dirtyRowMin(){return this._dirtyRowMin}get dirtyRowMax(){return this._dirtyRowMax}get changedTiles(){return this._changedTiles}clearDirtyRows(){this._dirtyRowMin=1/0,this._dirtyRowMax=-1,this._changedTiles.length=0}reset(){this.unitTrails.clear(),this.trailState.fill(0),this.trailCounts.fill(0),this._dirtyRowMin=1/0,this._dirtyRowMax=-1,this._changedTiles.length=0}update(e,t){this.clearDeadUnits(e);for(let n of t){let t=e.get(n);if(!t)continue;let r=xt.has(t.unitType),i=this.unitTrails.get(n);i||(i={value:t.ownerID|(r?Wa:0),tiles:new Set,lastPosStamped:-1},this.unitTrails.set(n,i));let a=r?t.lastPos:t.pos;i.lastPosStamped===-1?(this.claim(a,i),i.lastPosStamped=a):i.lastPosStamped!==a&&(this.bresenham(i.lastPosStamped,a,i),i.lastPosStamped=a)}}clearDeadUnits(e){for(let[t,n]of this.unitTrails)if(!e.has(t)){this.unitTrails.delete(t);for(let e of n.tiles)--this.trailCounts[e]===0&&this.stamp(e,0)}}claim(e,t){t.tiles.has(e)||(t.tiles.add(e),this.trailCounts[e]++),this.stamp(e,t.value)}stamp(e,t){if(this.trailState[e]===t)return;this.trailState[e]=t,this._changedTiles.push(e);let n=e/this.mapW|0;n<this._dirtyRowMin&&(this._dirtyRowMin=n),n>this._dirtyRowMax&&(this._dirtyRowMax=n)}bresenham(e,t,n){let r=this.mapW,i=e%r,a=(e-i)/r,o=t%r,s=(t-o)/r,c=Math.abs(o-i),l=-Math.abs(s-a),u=i<o?1:-1,d=a<s?1:-1,f=c+l;for(;;){let e=a*r+i;if(this.claim(e,n),i===o&&a===s)break;let t=2*f;t>=l&&(f+=l,i+=u),t<=c&&(f+=c,a+=d)}}};function Ka(e){switch(e){case we.Engine:return ct.Engine;case we.TailEngine:return ct.TailEngine;case we.Carriage:return ct.Carriage;default:return null}}function qa(e){return{id:e.id,unitType:e.unitType,ownerID:e.ownerID,lastOwnerID:e.lastOwnerID??null,pos:e.pos,lastPos:e.lastPos,isActive:e.isActive,reachedTarget:e.reachedTarget,retreating:(e.transportShipState?.isRetreating??!1)||e.warshipState?.state===`retreating`,targetable:e.targetable,waitTicks:e.nukeState?.waitTicks??0,markedForDeletion:e.markedForDeletion,health:e.health??null,underConstruction:e.underConstruction??!1,conversionStart:e.conversion?.start??null,conversionEnd:e.conversion?.end??null,targetUnitId:e.targetUnitId??null,targetTile:e.targetTile??null,troops:e.troops,missileTimerQueue:e.missileTimerQueue,level:e.level,veterancy:e.warshipState?.veterancy??0,hasTrainStation:e.hasTrainStation,trainType:Ka(e.trainType),loaded:e.loaded??null,constructionStartTick:null,samUpgradeStartTick:e.samUpgrade?.upgradeStartTick??null,samUpgradeStartRange:e.samUpgrade?.startRange??null,samUpgradeTargetLevel:e.samUpgrade?.targetLevel??null,samUpgradeDuration:e.samUpgrade?.duration??null}}function Ja(e,t){e.ownerID=t.ownerID,e.unitType=t.unitType,e.lastOwnerID=t.lastOwnerID??null,e.pos=t.pos,e.lastPos=t.lastPos,e.isActive=t.isActive,e.reachedTarget=t.reachedTarget,e.retreating=(t.transportShipState?.isRetreating??!1)||t.warshipState?.state===`retreating`,e.targetable=t.targetable,e.waitTicks=t.nukeState?.waitTicks??0,e.markedForDeletion=t.markedForDeletion,e.health=t.health??null,e.underConstruction=t.underConstruction??!1,e.conversionStart=t.conversion?.start??null,e.conversionEnd=t.conversion?.end??null,e.targetUnitId=t.targetUnitId??null,e.targetTile=t.targetTile??null,e.troops=t.troops,e.missileTimerQueue=t.missileTimerQueue,e.level=t.level,e.veterancy=t.warshipState?.veterancy??0,e.hasTrainStation=t.hasTrainStation,e.trainType=Ka(t.trainType),e.loaded=t.loaded??null,e.samUpgradeStartTick=t.samUpgrade?.upgradeStartTick??null,e.samUpgradeStartRange=t.samUpgrade?.startRange??null,e.samUpgradeTargetLevel=t.samUpgrade?.targetLevel??null,e.samUpgradeDuration=t.samUpgrade?.duration??null}function Ya(e){switch(e){case F.Human:return V.Human;case F.Bot:return V.Bot;case F.Nation:return V.Nation;default:return V.Bot}}function Xa(e){switch(e){case V.Human:return F.Human;case V.Nation:return F.Nation;default:return F.Bot}}function Za(e){return{smallID:e.smallID,id:e.id,name:e.name,displayName:e.displayName,clanTag:e.clanTag??null,clientID:e.clientID??null,playerType:Ya(e.playerType),team:e.team??null,isLobbyCreator:e.isLobbyCreator}}function Qa(e){return{smallID:e.smallID,isAlive:e.isAlive,isDisconnected:e.isDisconnected,killedBy:e.killedBy??null,deathPosition:e.deathPosition??null,tilesOwned:e.tilesOwned,gold:Number(e.gold),tradeGold:Number(e.tradeGold??0n),trainGold:Number(e.trainGold??0n),piracyGold:Number(e.piracyGold??0n),goldEarned:Number(e.goldEarned??0n),troops:e.troops,isTraitor:e.isTraitor,traitorRemainingTicks:Math.max(0,e.traitorRemainingTicks??0),inDoomsdayClock:e.inDoomsdayClock??!1,isDecaying:e.isDecaying??!1,markedDoomsdayClockTick:e.markedDoomsdayClockTick??-1,betrayals:e.betrayals,hasSpawned:e.hasSpawned,spawnTile:e.spawnTile,lastDeleteUnitTick:e.lastDeleteUnitTick,allies:e.allies.slice(),embargoes:[],targets:e.targets.slice(),outgoingAttacks:e.outgoingAttacks,incomingAttacks:e.incomingAttacks,outgoingAllianceRequests:e.outgoingAllianceRequests.slice(),alliances:e.alliances,outgoingEmojis:e.outgoingEmojis}}function $a(e,t){let n=[];for(let r of e){let e=t(r);e!==void 0&&n.push(e)}return n}function eo(e,t,n){if(e!==void 0)for(let r=0;r+4<e.length;r+=5){let i=t(e[r]);i!==void 0&&(i.tilesOwned=e[r+1],i.gold=e[r+2],i.troops=e[r+3],i.goldEarned=e[r+4],n?.(e[r]))}}function to(e,t,n={}){if(e!==void 0)for(let r=0;r+3<e.length;r+=4){let i=t(e[r]);if(i===void 0)continue;let a=e[r+1]===0?i.outgoingAttacks:i.incomingAttacks,o=e[r+2],s=a[o];s!==void 0&&(n.copy?a[o]={...s,troops:e[r+3]}:s.troops=e[r+3]),n.applied?.(e[r])}}var no=e=>e instanceof Uint32Array?e:Uint32Array.from(e),ro=class{constructor(){this.grid=new Map,this.trains=new Map,this.trainUnitToEngine=new Map,this.idsCache=[],this.idsDirty=!0}gridPlans(){return this.grid}hasGridPlan(e){return this.grid.has(e)}plannedUnitIds(){if(this.idsDirty){this.idsDirty=!1;let e=this.idsCache;e.length=0;for(let t of this.grid.keys())e.push(t);for(let[t,n]of this.trains){e.push(t);for(let t of n.carUnitIds)t!==0&&e.push(t)}}return this.idsCache}applyRecords(e){for(let t of e){if(t.kind===`grid`){if(t.ticksPerStep<1||t.path.length<1)continue;let e=this.grid.get(t.unitId);if(e&&t.planId<=e.planId)continue;this.grid.set(t.unitId,{planId:t.planId,startTick:t.startTick,ticksPerStep:t.ticksPerStep,path:no(t.path)})}else{if(t.speed<1||t.path.length<1)continue;let e=this.trains.get(t.engineUnitId);if(e&&t.planId<=e.planId)continue;e&&this.clearTrainPlan(t.engineUnitId);let n=no(t.carUnitIds);this.trains.set(t.engineUnitId,{planId:t.planId,speed:t.speed,spacing:t.spacing,carUnitIds:n,path:no(t.path),cursor:0,usedTilesBuf:new Uint32Array(Math.max(0,n.length*t.spacing+3)),usedHead:0,usedLen:0,lastAdvancedTick:t.startTick}),this.trainUnitToEngine.set(t.engineUnitId,t.engineUnitId);for(let e of n)e!==0&&this.trainUnitToEngine.set(e,t.engineUnitId)}this.idsDirty=!0}}unitRemoved(e){this.grid.delete(e)&&(this.idsDirty=!0),this.clearTrainPlan(e)}clearTrainPlan(e){let t=this.trainUnitToEngine.get(e)??(this.trains.has(e)?e:null);if(t===null)return;this.trainUnitToEngine.delete(e);let n=this.trains.get(t);if(n!==void 0){this.trains.delete(t),this.idsDirty=!0,this.trainUnitToEngine.delete(t);for(let e of n.carUnitIds)e!==0&&this.trainUnitToEngine.delete(e)}}advance(e,t){this.advanceGrid(e,t),this.advanceTrains(e,t)}advanceGrid(e,t){for(let[n,r]of this.grid){let i=t.tileOf(n);if(i===void 0){this.grid.delete(n),this.idsDirty=!0;continue}let a=e-r.startTick,o=a<=0?0:Math.floor(a/Math.max(1,r.ticksPerStep)),s=r.path.length-1,c=r.path[Math.max(0,Math.min(s,o))];if(c!==i){t.move(n,c);continue}t.rest(n),a>0&&o>=s&&(this.grid.delete(n),this.idsDirty=!0)}}advanceTrains(e,t){let n=[];for(let[r,i]of this.trains){if(t.tileOf(r)===void 0){n.push(r);continue}let a=e-i.lastAdvancedTick;if(a<=0)continue;let{path:o}=i,s=o.length-1,c=i.usedTilesBuf.length,l=e=>{c!==0&&(i.usedLen<c?(i.usedTilesBuf[(i.usedHead+i.usedLen)%c]=e,i.usedLen++):(i.usedTilesBuf[i.usedHead]=e,i.usedHead=(i.usedHead+1)%c))},u=e=>e<0||e>=i.usedLen||c===0?null:i.usedTilesBuf[(i.usedHead+e)%c],d=!1;for(let e=0;e<a;e++){let e=i.cursor;if(e>=s)break;for(let t=0;t<i.speed&&e+t<o.length;t++)l(o[e+t]);i.cursor=Math.min(s,e+i.speed);for(let e=i.carUnitIds.length-1;e>=0;--e){let n=i.carUnitIds[e];if(n===0)continue;let r=t.tileOf(n);if(r===void 0)continue;let a=u((e+1)*i.spacing+2);a!==null&&a!==r&&(t.move(n,a),d=!0)}let n=o[i.cursor];n!==t.tileOf(r)&&(t.move(r,n),d=!0)}i.lastAdvancedTick=e,!d&&i.cursor>=s&&n.push(r)}for(let e of n)this.clearTrainPlan(e)}};function io(e,t,n){let r=t.showFrom??`everyone`;if(r===`none`)return{verified:e.verified};if(n===`self`)return e;if(r===`self`||r===`teammates`&&n!==`teammate`)return{verified:e.verified};let i={...e};return t.territorySkins===!1&&(delete i.pattern,delete i.skin),t.flags===!1&&delete i.flag,t.crowns===!1&&delete i.crown,e.effects!==void 0&&(i.effects=Object.fromEntries(Object.entries(e.effects).filter(([e])=>{let n=v(e);return n===void 0||t[n]!==!1}))),i}function ao(e,t,n,r,i,a=null){let o=a??e.borderColor(t),s=n.pattern?n.pattern.colorPalette??{primaryColor:t.toHex(),secondaryColor:o.toHex()}:void 0,c=r===null?xe(n.color?.color??s?.primaryColor??t.toHex()):t,l=n.color?.color;return{territory:c,border:xe(s?.secondaryColor??(l===void 0?(i?e.focusedBorderColor():o).toHex():(a??e.borderColor(xe(l))).toHex()))}}function oo(e,t){t.isAlive!==void 0&&(e.isAlive=t.isAlive),t.isDisconnected!==void 0&&(e.isDisconnected=t.isDisconnected),t.killedBy!==void 0&&(e.killedBy=t.killedBy),t.deathPosition!==void 0&&(e.deathPosition=t.deathPosition),t.tilesOwned!==void 0&&(e.tilesOwned=t.tilesOwned),t.gold!==void 0&&(e.gold=Number(t.gold)),t.tradeGold!==void 0&&(e.tradeGold=Number(t.tradeGold)),t.trainGold!==void 0&&(e.trainGold=Number(t.trainGold)),t.piracyGold!==void 0&&(e.piracyGold=Number(t.piracyGold)),t.goldEarned!==void 0&&(e.goldEarned=Number(t.goldEarned)),t.troops!==void 0&&(e.troops=t.troops),t.isTraitor!==void 0&&(e.isTraitor=t.isTraitor),t.traitorRemainingTicks!==void 0&&(e.traitorRemainingTicks=Math.max(0,t.traitorRemainingTicks)),t.inDoomsdayClock!==void 0&&(e.inDoomsdayClock=t.inDoomsdayClock),t.markedDoomsdayClockTick!==void 0&&(e.markedDoomsdayClockTick=t.markedDoomsdayClockTick),t.isDecaying!==void 0&&(e.isDecaying=t.isDecaying),t.betrayals!==void 0&&(e.betrayals=t.betrayals),t.hasSpawned!==void 0&&(e.hasSpawned=t.hasSpawned),t.spawnTile!==void 0&&(e.spawnTile=t.spawnTile),t.lastDeleteUnitTick!==void 0&&(e.lastDeleteUnitTick=t.lastDeleteUnitTick),t.allies!==void 0&&(e.allies=t.allies.slice()),t.targets!==void 0&&(e.targets=t.targets.slice()),t.outgoingAllianceRequests!==void 0&&(e.outgoingAllianceRequests=t.outgoingAllianceRequests.slice()),t.outgoingAttacks!==void 0&&(e.outgoingAttacks=t.outgoingAttacks),t.incomingAttacks!==void 0&&(e.incomingAttacks=t.incomingAttacks),t.alliances!==void 0&&(e.alliances=t.alliances),t.outgoingEmojis!==void 0&&(e.outgoingEmojis=t.outgoingEmojis)}var so=new Se,co={r:0,g:255,b:0,a:1},lo={r:255,g:0,b:0,a:1},W=.35,uo=class{constructor(e,t,n,r){this.game=e,this.nameData=n,this.equippedCosmetics=r,this.anonymousName=null,this.state=Qa(t),so.emojis()||(this.state.outgoingEmojis=[]),this.static=Za(t),t.clientID===e.myClientID()?this.anonymousName=t.name:this.anonymousName=O(t.name,t.playerType),this.refreshCosmetics()}refreshCosmetics(){this.cosmetics=io(this.equippedCosmetics,this.game.cosmeticVisibility(),this.cosmeticOwner()),this.computeColors();let e=this.cosmetics.pattern;this.decoder=e===void 0?void 0:new Ke(e,h)}cosmeticOwner(){if(this.static.clientID!==null&&this.static.clientID===this.game.myClientID())return`self`;let e=this.game.myPlayer()?.team()??null;return e!==null&&this.team()===e?`teammate`:`other`}computeColors(){let e=sn.current(),t=this.cosmetics.pattern,n=ao(e,e.territoryColor(this),this.cosmetics,this.team(),this.game.myClientID()===this.static.clientID,e.secondaryColor(this));this._territoryColor=n.territory,this._borderColor=n.border,this._structureColors=e.structureColors(this._territoryColor,e.secondaryColor(this));let r=t?(this._territoryColor.brightness()+this._borderColor.brightness())/2:this._territoryColor.brightness();this._railColor=r>.8?xe(`rgb(0,0,0)`):e.focusedBorderColor();let i=this._borderColor.toRgb();this._borderColorNeutral=this._borderColor,this._borderColorFriendly=xe({r:Math.round(i.r*(1-W)+co.r*W),g:Math.round(i.g*(1-W)+co.g*W),b:Math.round(i.b*(1-W)+co.b*W),a:i.a}),this._borderColorEmbargo=xe({r:Math.round(i.r*(1-W)+lo.r*W),g:Math.round(i.g*(1-W)+lo.g*W),b:Math.round(i.b*(1-W)+lo.b*W),a:i.a}),this._borderColorDefendedNeutral=e.defendedBorderColors(this._borderColorNeutral),this._borderColorDefendedFriendly=e.defendedBorderColors(this._borderColorFriendly),this._borderColorDefendedEmbargo=e.defendedBorderColors(this._borderColorEmbargo)}refreshColors(){this.computeColors()}applyUpdate(e){oo(this.state,e),so.emojis()||(this.state.outgoingEmojis=[])}setEmbargoSmallIDs(e){this.state.embargoes=e}territoryColor(e){return e===void 0||this.decoder===void 0||this.decoder.isPrimary(this.game.x(e),this.game.y(e))?this._territoryColor:this._borderColor}structureColors(){return this._structureColors}railColor(){return this._railColor}borderColor(e,t=!1){if(e===void 0)return this._borderColor;let{hasEmbargo:n,hasFriendly:r}=this.borderRelationFlags(e),i,a;if(n?(i=this._borderColorEmbargo,a=this._borderColorDefendedEmbargo):r?(i=this._borderColorFriendly,a=this._borderColorDefendedFriendly):(i=this._borderColorNeutral,a=this._borderColorDefendedNeutral),!t)return i;let o=this.game.x(e),s=this.game.y(e);return o%2==0&&s%2==0||s%2==1&&o%2==1?a.light:a.dark}borderRelationFlags(e){let t=this.smallID(),n=!1,r=!1;for(let i of this.game.neighbors(e)){if(!this.game.hasOwner(i))continue;let e=this.game.owner(i);if(!(!e.isPlayer()||e.smallID()===t)){if(this.hasEmbargo(e)){n=!0;break}(this.isFriendly(e)||e.isFriendly(this))&&(r=!0)}}return{hasEmbargo:n,hasFriendly:r}}async actions(e,t){return this.game.worker.playerInteraction(this.id(),e&&this.game.x(e),e&&this.game.y(e),t)}async buildables(e,t,n=!1){return this.game.worker.playerBuildables(this.id(),e&&this.game.x(e),e&&this.game.y(e),t,n)}async borderTiles(){return this.game.worker.playerBorderTiles(this.id())}outgoingAttacks(){return this.state.outgoingAttacks}incomingAttacks(){return this.state.incomingAttacks}async attackClusteredPositions(e){return this.game.worker.attackClusteredPositions(this.smallID(),e)}units(...e){let t=this.game.unitsOwnedBy(this.smallID());return e.length===0?[...t]:t.filter(t=>e.includes(t.type()))}readyMissileCount(){return this.units(x.MissileSilo).reduce((e,t)=>t.isUnderConstruction()?e:e+Math.max(0,t.level()-t.missileTimerQueue().length),0)}nameLocation(){return this.nameData}smallID(){return this.state.smallID}name(){return this.anonymousName!==null&&so.anonymousNames()?this.anonymousName:this.static.playerType===V.Nation?He(this.static.name):this.static.name}displayName(){return this.anonymousName!==null&&so.anonymousNames()?this.anonymousName:this.static.playerType===V.Nation?He(this.static.displayName):this.static.displayName}clanTag(){return this.anonymousName!==null&&so.anonymousNames()?null:this.static.clanTag}clientID(){return this.static.clientID}id(){return this.static.id}team(){return this.static.team}type(){switch(this.static.playerType){case V.Human:return F.Human;case V.Bot:return F.Bot;case V.Nation:return F.Nation;default:return F.Bot}}isAlive(){return this.state.isAlive}killedBy(){return this.state.killedBy}deathPosition(){return this.state.deathPosition}isPlayer(){return!0}numTilesOwned(){return this.state.tilesOwned}allies(){return this.state.allies.map(e=>this.game.playerBySmallID(e))}targets(){return this.state.targets.map(e=>this.game.playerBySmallID(e))}gold(){return BigInt(this.state.gold)}tradeGold(){return this.state.tradeGold}trainGold(){return this.state.trainGold}piracyGold(){return this.state.piracyGold}goldEarned(){return this.state.goldEarned}troops(){return this.state.troops}totalUnitLevels(e){return this.units(e).filter(e=>!e.isUnderConstruction()).map(e=>e.level()).reduce((e,t)=>e+t,0)}isMe(){return this.smallID()===this.game.myPlayer()?.smallID()}isLobbyCreator(){return this.static.isLobbyCreator}isAlliedWith(e){return this.state.allies.some(t=>e.smallID()===t)}isOnSameTeam(e){return this.static.team!==null&&this.static.team===e.static.team}isFriendly(e){return this.isAlliedWith(e)||this.isOnSameTeam(e)}isRequestingAllianceWith(e){return this.state.outgoingAllianceRequests.some(t=>e.id()===t)}alliances(){return this.state.alliances}hasEmbargoAgainst(e){return this.state.embargoes.includes(e.smallID())}hasEmbargo(e){return this.hasEmbargoAgainst(e)||e.hasEmbargoAgainst(this)}profile(){return this.game.worker.playerProfile(this.smallID())}bestTransportShipSpawn(e){return this.game.worker.transportShipSpawn(this.id(),e)}transitiveTargets(){let e=[];for(let t of this.state.targets)e.push(this.game.playerBySmallID(t));for(let t of this.state.allies){let n=this.game.playerBySmallID(t);for(let t of n.state.targets)e.push(this.game.playerBySmallID(t))}let t=this.static.team;if(t!==null){for(let n of this.game.playerViews())if(n!==this&&n.static.team===t)for(let t of n.state.targets)e.push(this.game.playerBySmallID(t))}return e}hasTransitiveTarget(e){if(this.state.targets.includes(e))return!0;for(let t of this.state.allies){let n=this.game.playerBySmallID(t);if(n&&n.state.targets.includes(e))return!0}let t=this.static.team;if(t!==null){for(let n of this.game.playerViews())if(n!==this&&n.static.team===t&&n.state.targets.includes(e))return!0}return!1}isTraitor(){return this.state.isTraitor}getTraitorRemainingTicks(){return this.state.traitorRemainingTicks}inDoomsdayClock(){return this.state.inDoomsdayClock}isDecaying(){return this.state.isDecaying}doomsdayClockTicks(){return this.inDoomsdayClock()?this.game.ticks()-this.state.markedDoomsdayClockTick:0}betrayals(){return this.state.betrayals}outgoingEmojis(){return this.state.outgoingEmojis}hasSpawned(){return this.state.hasSpawned}isDisconnected(){return this.state.isDisconnected}lastDeleteUnitTick(){return this.state.lastDeleteUnitTick}deleteUnitCooldown(){return Math.max(0,this.game.config().deleteUnitCooldown()-(this.game.ticks()+1-this.lastDeleteUnitTick()))/10}};function fo(e){switch(e){case ct.Engine:return we.Engine;case ct.TailEngine:return we.TailEngine;case ct.Carriage:return we.Carriage;default:return}}var po=class{constructor(e,t){this.gameView=e,this._wasUpdated=!0,this.lastPos=[],this.state=qa(t),this._warshipState=t.warshipState,this._transportShipState=t.transportShipState,this._nukeState=t.nukeState,this.lastPos.push(t.pos),this._createdAt=this.gameView.ticks(),this.state.underConstruction&&(this.state.constructionStartTick=this._createdAt)}createdAt(){return this._createdAt}wasUpdated(){return this._wasUpdated}lastTiles(){return this.lastPos}lastTile(){return this.lastPos.length===0?this.state.pos:this.lastPos[0]}update(e){this.lastPos.push(e.pos),this._wasUpdated=!0;let t=this.state.underConstruction;Ja(this.state,e),this._warshipState=e.warshipState,this._transportShipState=e.transportShipState,this._nukeState=e.nukeState,this.state.underConstruction&&!t?this.state.constructionStartTick=this.gameView.ticks():this.state.underConstruction||(this.state.constructionStartTick=null)}applyDerivedPosition(e){let t=this.state.pos;this.lastPos.push(e),this._wasUpdated=!0,this.state.lastPos=t,this.state.pos=e}applyDerivedRest(){this.state.lastPos=this.state.pos}id(){return this.state.id}targetable(){return this.state.targetable}markedForDeletion(){return this.state.markedForDeletion}type(){return this.state.unitType}troops(){return this.state.troops}warshipState(){if(this._warshipState===void 0)throw Error(`warshipState called on non-warship unit`);return this._warshipState}updateWarshipState(e){throw Error(`updateWarshipState is not supported on UnitView`)}isInCombat(){return this._warshipState?.isInCombat??!1}touch(){throw Error(`touch is not supported on UnitView`)}transportShipState(){return this._transportShipState??{isRetreating:!1,troops:0}}updateTransportShipState(e){throw Error(`updateTransportShipState is not supported on UnitView`)}nukeState(){if(this._nukeState===void 0)throw Error(`nukeState called on non-nuke unit`);return this._nukeState}updateNukeState(e){throw Error(`updateNukeState is not supported on UnitView`)}tile(){return this.state.pos}owner(){return this.gameView.playerBySmallID(this.state.ownerID)}isActive(){return this.state.isActive}reachedTarget(){return this.state.reachedTarget}hasHealth(){return this.state.health!==null}health(){return this.state.health??0}veterancy(){return this.state.veterancy}recordKill(e){throw Error(`recordKill is not supported on UnitView`)}recordTradeCapture(){throw Error(`recordTradeCapture is not supported on UnitView`)}isUnderConstruction(){return this.state.underConstruction||this.isConverting()}isConverting(){let e=this.state.conversionEnd??null;return e!==null&&e>this.gameView.ticks()}conversionProgress(){let e=this.state.conversionStart??null,t=this.state.conversionEnd??null;return e===null||t===null||t<=e?1:Math.min(1,Math.max(0,(this.gameView.ticks()-e)/(t-e)))}isInCooldown(){return this.state.missileTimerQueue.length===this.state.level}targetUnitId(){return this.state.targetUnitId??void 0}targetTile(){return this.state.targetTile??void 0}missileReadinesss(){let e=this.state.level,t=this.state.missileTimerQueue.length;if(t===0)return 1;let n=e-t;if(n===0&&e>1)return 0;let r=n/e,i=this.state.unitType===x.SAMLauncher?this.gameView.config().SAMCooldown():this.gameView.config().SiloCooldown();for(let t of this.state.missileTimerQueue){let n=(this.gameView.ticks()-t)/i/e;r+=n}return r}level(){return this.state.level}hasTrainStation(){return this.state.hasTrainStation}trainType(){return fo(this.state.trainType)}isLoaded(){return this.state.loaded??void 0}missileTimerQueue(){return this.state.missileTimerQueue}};function mo(){return new Se().graphicsOverrides().cosmetics??{}}var ho=class{constructor(e,t,n,r,i,a,o,s,c=!1,l=!1){this.worker=e,this._config=t,this._mapData=n,this._myClientID=r,this._myUsername=i,this._myClanTag=a,this._gameID=o,this._resumedFromSave=c,this._startedFromScenario=l,this.startTick=null,this.smallIDToID=new Map,this._players=new Map,this._units=new Map,this._playerStates=new Map,this._unitStates=new Map,this._teams=new Map,this._teamClanTags=null,this.updatedTiles=[],this.updatedTerrainTiles=[],this.nukeImpactTiles=[],this._unitsByOwner=new Map,this._unitsByOwnerStale=!0,this._names=new Map,this._trailIdsScratch=[],this._structuresDirty=!1,this._firstPopulate=!0,this._myPlayer=null,this._wasInSpawnPhase=!0,this._namesDirty=!0,this._relationsDirty=!0,this._clustersDirty=!0,this.motion=new ro,this.plannedUnits={tileOf:e=>{let t=this._units.get(e);return t?.isActive()?t.tile():void 0},move:(e,t)=>{let n=this._units.get(e);n.applyDerivedPosition(t),this.unitGrid.updateUnitCell(n)},rest:e=>this._units.get(e).applyDerivedRest()},this.toDelete=new Set,this._cosmetics=new Map,this._cards=new Map,this._cosmeticVisibility=mo(),this._gameOver=!1,this._markedPlayers=null,this._ownSpawnRing=!1,this._map=this._mapData.gameMap,this.lastUpdate=null,this.unitGrid=new Aa(this._map),this._cosmetics=new Map(s.map(e=>[e.clientID,e.cosmetics??{}]));for(let e of s)e.card!==void 0&&this._cards.set(e.clientID,e.card);let u=this._map.width(),d=this._map.height();this.trailManager=new Ga(u,d),this.spiralTrails=new rt(u),this.railroadCache=new at(u,d),this._frame={tick:0,inSpawnPhase:!0,namesSnap:!1,tileState:this._map.tileStateBuffer(),trailState:this.trailManager.getTrailState(),spiralRibbons:this.spiralTrails.getRibbons(),railroadState:this.railroadCache.railroadState,units:this._unitStates,players:this._playerStates,names:this._names,events:{deadUnits:[],conquestEvents:[],bonusEvents:[]},changedTiles:null,railroadDirty:!1,revealedRailTiles:this.railroadCache.revealedRailTiles,trailDirtyRowMin:0,trailDirtyRowMax:-1,playerStatus:new Map,relationMatrix:new Uint8Array,relationSize:0,relationsDirty:!1,allianceClusters:new Map,nukeTelegraphs:[],attackRings:[],structuresDirty:!1}}isOnEdgeOfMap(e){return this._map.isOnEdgeOfMap(e)}updatesSinceLastTick(){return this.lastUpdate?.updates??null}isPaused(){let e=this.lastUpdate?.updates[mt.GamePaused];return e?.[e.length-1]?.paused??!1}motionPlans(){return this.motion.gridPlans()}motionPlannedUnitIds(){return this.motion.plannedUnitIds()}isCatchingUp(){return(this.lastUpdate?.pendingTurns??0)>1}update(e){this._unitsByOwnerStale=!0,this.toDelete.forEach(e=>{this._units.delete(e),this._unitStates.delete(e)}),this.toDelete.clear(),this.lastUpdate=e,this.updatedTiles=[],this.updatedTerrainTiles=[];let t=this.lastUpdate.packedTileUpdates;for(let e=0;e+1<t.length;e+=2){let n=t[e],r=t[e+1],i=this.updateTile(n,r);this.updatedTiles.push(n),i&&this.updatedTerrainTiles.push(n)}let n=e.packedNukeImpacts;if(this.nukeImpactTiles=n?Array.from(n):[],e.packedMotionPlans&&this.motion.applyRecords(ia(e.packedMotionPlans)),e.updates===null)throw Error(`lastUpdate.updates not initialized`);let r=e.updates[mt.SpawnPhaseEnd][0];r&&(this.startTick=r.startTick),e.updates[mt.Win].length>0&&(this._gameOver=!0);let i=f(this._myUsername,this._myClanTag);if(e.playerNameViewData!==void 0){for(let t in e.playerNameViewData){let n=this._players.get(t);n!==void 0&&n.state.isAlive&&(n.nameData=e.playerNameViewData[t])}this._namesDirty=!0}e.updates[mt.Player].forEach(t=>{let n=this._players.get(t.id);if(t.clientID!==void 0&&t.clientID===this._myClientID&&(t.name=this._myUsername,t.displayName=i,t.clanTag=this._myClanTag),t.smallID!==void 0&&this.smallIDToID.set(t.smallID,t.id),t.allies!==void 0&&(this._relationsDirty=!0,this._clustersDirty=!0),t.embargoes!==void 0&&(this._relationsDirty=!0),n!==void 0){n.applyUpdate(t);let r=e.playerNameViewData?.[t.id];r!==void 0&&(n.nameData=r)}else{let n=new uo(this,t,e.playerNameViewData?.[t.id],this._cosmetics.get(t.clientID??``)??(t.playerType===F.Nation&&t.nationFlag?{flag:`/flags/${t.nationFlag}.svg`}:void 0)??{});this._players.set(t.id,n),this._playerStates.set(t.smallID,n.state);let r=n.team();r!==null&&this._teams.set(t.smallID,r),this._namesDirty=!0,this._relationsDirty=!0,this._clustersDirty=!0,this._teamClanTags=null}}),e.updates[mt.Player].forEach(e=>{if(e.embargoes===void 0)return;let t=this._players.get(e.id);if(t===void 0)return;let n=$a(e.embargoes,e=>this._players.get(e)?.smallID());t.setEmbargoSmallIDs(n)});let a=e=>this._playerStates.get(e);eo(e.packedPlayerUpdates,a),to(e.packedAttackUpdates,a),this._myClientID&&(this._myPlayer??=this.playerByClientID(this._myClientID));for(let e of this._units.values())e._wasUpdated=!1,e.lastPos.length>1&&(e.lastPos=e.lastPos.slice(-1));let o=e.packedUnitUpdates?Oa(e.packedUnitUpdates,e.packedMissileTimers):e.updates[mt.Unit]??[];e.packedUnitUpdates&&(e.updates[mt.Unit]=o),o.forEach(e=>{let t=this._units.get(e.id),n=ft.has(e.unitType);if(t!==void 0){n&&(t.state.ownerID!==e.ownerID||t.state.level!==e.level||t.state.isActive!==e.isActive||t.state.underConstruction&&!(e.underConstruction??!1))&&(this._structuresDirty=!0);let r=this.motion.hasGridPlan(e.id),i=t.state.pos,a=t.state.lastPos;t.update(e),r&&(t.state.pos=i,t.state.lastPos=a,t.lastPos.pop())}else t=new po(this,e),this._units.set(e.id,t),this._unitStates.set(e.id,t.state),this.unitGrid.addUnit(t),n&&(this._structuresDirty=!0);e.isActive?t.tile()!==t.lastTile()&&this.unitGrid.updateUnitCell(t):this.unitGrid.removeUnit(t),t.isActive()||(this.toDelete.add(t.id()),this.motion.unitRemoved(t.id()))}),this.motion.advance(e.tick,this.plannedUnits),this.populateFrame(e)}populateFrame(e){this.trailManager.clearDirtyRows(),this.railroadCache.apply(e),this._trailIdsScratch.length=0;for(let e of this._units.values())e.isActive()&&Ye.has(e.type())&&this._trailIdsScratch.push(e.id());if(this.trailManager.update(this._unitStates,this._trailIdsScratch),this.spiralTrails.update(this._unitStates,this._trailIdsScratch),this._namesDirty){this._namesDirty=!1,this._names.clear();for(let e of this._players.values())this._names.set(e.id(),{playerID:e.id(),x:e.nameData?.x??0,y:e.nameData?.y??0,size:e.nameData?.size??0})}this.buildFrameEvents(e);let t=this._frame,n=this.startTick===null;if(t.namesSnap=this._wasInSpawnPhase&&!n,this._wasInSpawnPhase=n,t.tick=e.tick,t.inSpawnPhase=n,t.railroadDirty=this.railroadCache.railroadDirty,t.trailDirtyRowMin=this.trailManager.dirtyRowMin,t.trailDirtyRowMax=this.trailManager.dirtyRowMax,t.changedTrailTiles=this.trailManager.changedTiles,t.playerStatus=Ra(this._playerStates,this._unitStates,{localPlayerSmallID:this._myPlayer?.smallID()??0,localPlayerID:this._myPlayer?.id()??``,tileState:this._map.tileStateBuffer(),tick:e.tick,allianceDuration:this._config.allianceDuration(),isTransitiveTarget:e=>(this._markedPlayers?.has(e)??!1)||(this._myPlayer?.hasTransitiveTarget(e)??!1),doomsdayClockWarnTicks:this._config.doomsdayClockConfig().warnSeconds*10}),this._relationsDirty){this._relationsDirty=!1;let e=Ua(this._playerStates,this._teams);t.relationMatrix=e.matrix,t.relationSize=e.size,t.relationsDirty=!0}else t.relationsDirty=!1;this._clustersDirty&&(this._clustersDirty=!1,t.allianceClusters=ja(this._playerStates)),t.nukeTelegraphs=Fa(this._unitStates,this._map.width(),this._myPlayer?.smallID()??0,t.relationMatrix,t.relationSize,this.motion.gridPlans(),e.tick),t.attackRings=this._myPlayer?Ma(this._unitStates,this._map.width(),this._myPlayer.smallID()):[],t.structuresDirty=this._structuresDirty,this._firstPopulate?(t.changedTiles=null,t.structuresDirty=!0,this._firstPopulate=!1):t.changedTiles=this.updatedTiles,this.railroadCache.clearDirty(),this._structuresDirty=!1}buildFrameEvents(e){let t=this._frame.events;if(t.deadUnits.length=0,t.conquestEvents.length=0,t.bonusEvents.length=0,e.packedUnitUpdates)for(let n=0;n<e.packedUnitUpdates.length;n+=23){let r=new Da(e.packedUnitUpdates,n);r.isActive||t.deadUnits.push({unitType:r.unitType,pos:r.pos,reachedTarget:r.reachedTarget,ownerSmallID:r.ownerID})}else{let n=e.updates[mt.Unit]??[];for(let e of n)e.isActive||t.deadUnits.push({unitType:e.unitType,pos:e.pos,reachedTarget:e.reachedTarget,ownerSmallID:e.ownerID})}let n=this._myPlayer?.id();for(let r of e.updates[mt.ConquestEvent]??[]){if(r.conquerorId!==n)continue;let e=this._players.get(r.conqueredId);if(e===void 0)continue;let i=e.nameLocation();i!==void 0&&t.conquestEvents.push({x:i.x,y:i.y,gold:Number(r.gold)})}for(let n of e.updates[mt.BonusEvent]??[]){let e=this._players.get(n.player);e!==void 0&&t.bonusEvents.push({playerID:n.player,smallID:e.smallID(),tile:n.tile,gold:Number(n.gold),troops:n.troops})}}frameData(){return this._frame}setNukeTrailSpiral(e,t){this.spiralTrails.setParams(e,t)}clearNukeTrailSpiral(e){this.spiralTrails.clearParams(e)}recentlyUpdatedTiles(){return this.updatedTiles}recentlyUpdatedTerrainTiles(){return this.updatedTerrainTiles}recentlyNukedTiles(){return this.nukeImpactTiles}nearbyUnits(e,t,n,r){return this.unitGrid.nearbyUnits(e,t,n,r)}hasUnitNearby(e,t,n,r,i){return this.unitGrid.hasUnitNearby(e,t,n,r,i)}anyUnitNearby(e,t,n,r,i,a){return this.unitGrid.anyUnitNearby(e,t,n,r,i,a)}myClientID(){return this._myClientID}myPlayer(){return this._myPlayer}player(e){let t=this._players.get(e);if(t===void 0)throw Error(`player id ${e} not found`);return t}players(){return Array.from(this._players.values())}teamClanTag(e){if(!e)return null;if(this._teamClanTags===null){if(this._players.size===0)return null;this._teamClanTags=this.initTeamClanTags()}return this._teamClanTags.get(e)??null}invalidateTeamClanTags(){this._teamClanTags=null}initTeamClanTags(){let e=new Map;for(let t of this._players.values()){let n=t.team();if(n){let r=e.get(n);r||(r=[],e.set(n,r)),r.push(t)}}let t=new Map;for(let[n,r]of e.entries())t.set(n,ue(r));return t}refreshPlayerColors(){for(let e of this._players.values())e.refreshColors()}cosmeticVisibility(){return this._cosmeticVisibility}refreshPlayerCosmetics(){this._cosmeticVisibility=mo();for(let e of this._players.values())e.refreshCosmetics()}playerBySmallID(e){if(e===0)return new ka;let t=this.smallIDToID.get(e);if(t===void 0)throw Error(`small id ${e} not found`);return this.player(t)}playerByClientID(e){let t=Array.from(this._players.values()).filter(t=>t.clientID()===e)[0]??null;return t===null?null:t}hasPlayer(e){return!1}playerViews(){return Array.from(this._players.values())}owner(e){return this.playerBySmallID(this.ownerID(e))}ticks(){return this.lastUpdate===null?0:this.lastUpdate.tick}gameOver(){return this._gameOver}inSpawnPhase(){return this.startTick===null}isSpawnImmunityActive(){return this.inSpawnPhase()||this.ticksSinceStart()<this._config.spawnImmunityDuration()}isNationSpawnImmunityActive(){return this.inSpawnPhase()||this.ticksSinceStart()<this._config.nationSpawnImmunityDuration()}elapsedGameSeconds(){return this.ticksSinceStart()/10}ticksSinceStart(){return this.inSpawnPhase()?0:Math.max(0,this.ticks()-this.startTick)}config(){return this._config}isSpectator(){return!this.myPlayer()?.isAlive()||this._config.isReplay()}units(...e){return e.length===0?Array.from(this._units.values()).filter(e=>e.isActive()):Array.from(this._units.values()).filter(t=>t.isActive()&&e.includes(t.type()))}unitsOwnedBy(e){if(this._unitsByOwnerStale){this._unitsByOwnerStale=!1,this._unitsByOwner.clear();for(let e of this._units.values()){if(!e.isActive())continue;let t=e.state.ownerID,n=this._unitsByOwner.get(t);n===void 0?this._unitsByOwner.set(t,[e]):n.push(e)}}return this._unitsByOwner.get(e)??[]}unit(e){return this._units.get(e)}unitInfo(e){return this._config.unitInfo(e)}unitStates(){return this._unitStates}playerStates(){return this._playerStates}ref(e,t){return this._map.ref(e,t)}isValidRef(e){return this._map.isValidRef(e)}x(e){return this._map.x(e)}y(e){return this._map.y(e)}cell(e){return this._map.cell(e)}width(){return this._map.width()}height(){return this._map.height()}playerCardOf(e){return{card:this._cards.get(e)}}numLandTiles(){return this._map.numLandTiles()}waterVersion(){return this._map.waterVersion()}terrainVersion(){return this._map.terrainVersion()}layers(){return this._mapData.layers??[]}mapNationCount(){return this._mapData.nations.length}isValidCoord(e,t){return this._map.isValidCoord(e,t)}isLand(e){return this._map.isLand(e)}isImpassable(e){return this._map.isImpassable(e)}isOceanShore(e){return this._map.isOceanShore(e)}isOcean(e){return this._map.isOcean(e)}isShoreline(e){return this._map.isShoreline(e)}magnitude(e){return this._map.magnitude(e)}terrainByte(e){return this._map.terrainByte(e)}setWater(e){this._map.setWater(e)}setShorelineBit(e){this._map.setShorelineBit(e)}clearShorelineBit(e){this._map.clearShorelineBit(e)}setOcean(e){this._map.setOcean(e)}setMagnitude(e,t){this._map.setMagnitude(e,t)}setTerrainByte(e,t){this._map.setTerrainByte(e,t)}ownerID(e){return this._map.ownerID(e)}hasOwner(e){return this._map.hasOwner(e)}setOwnerID(e,t){return this._map.setOwnerID(e,t)}hasFallout(e){return this._map.hasFallout(e)}setFallout(e,t){return this._map.setFallout(e,t)}isBorder(e){return this._map.isBorder(e)}neighbors(e){return this._map.neighbors(e)}forEachNeighbor(e,t){this._map.forEachNeighbor(e,t)}neighbors4(e,t){return this._map.neighbors4(e,t)}neighbors8(e,t){return this._map.neighbors8(e,t)}forEachNeighborWithDiag(e,t){this._map.forEachNeighborWithDiag(e,t)}isWater(e){return this._map.isWater(e)}isShore(e){return this._map.isShore(e)}cost(e){return this._map.cost(e)}terrainType(e){return this._map.terrainType(e)}forEachTile(e){return this._map.forEachTile(e)}manhattanDist(e,t){return this._map.manhattanDist(e,t)}euclideanDistSquared(e,t){return this._map.euclideanDistSquared(e,t)}forEachTileInCircle(e,t,n){this._map.forEachTileInCircle(e,t,n)}circleSearch(e,t,n){return this._map.circleSearch(e,t,n)}bfsSearch(e,t,n){return this._map.bfsSearch(e,t,n)}bfs(e,t){return this._map.bfs(e,t)}tileState(e){return this._map.tileState(e)}tileStateBuffer(){return this._map.tileStateBuffer()}updateTile(e,t){return this._map.updateTile(e,t)}numTilesWithFallout(){return this._map.numTilesWithFallout()}gameID(){return this._gameID}resumedFromSave(){return this._resumedFromSave}startedFromScenario(){return this._startedFromScenario}focusedPlayer(){return this.myPlayer()}setMarkedPlayers(e){this._markedPlayers=e}markedPlayers(){return this._markedPlayers}setOwnSpawnRing(e){this._ownSpawnRing=e}ownSpawnRing(){return this._ownSpawnRing}},go=`text-[11px] font-bold uppercase tracking-[0.12em] text-white/70`,_o=`grid size-8 shrink-0 place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius`,vo=`sn-hud-btn inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border px-4 text-center text-sm font-bold uppercase tracking-widest text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius disabled:opacity-50`,yo=`${vo} border-aquarius/50 bg-malibu-blue hover:bg-aquarius`,bo=`${vo} border-white/15 bg-white/5 hover:bg-white/10`;function xo(e){let t=N(`common.close`);return S`
    <div
      class="flex h-12 shrink-0 items-center gap-2 border-b border-white/10 ps-4 pe-2"
    >
      <h2
        id=${e.titleId}
        class="hud-caps m-0 min-w-0 truncate text-sm font-bold uppercase tracking-[0.12em] text-white"
      >
        ${e.title}
      </h2>
      ${e.subtitle?S`
              <span
                class="min-w-0 shrink-[1000] truncate text-sm text-white/70"
              >
                ${e.subtitle}
              </span>
            `:``}
      <span class="ms-auto flex shrink-0 items-center gap-1">
        ${e.actions}
        ${e.onClose?S`
                <button
                  type="button"
                  class=${_o}
                  aria-label=${t}
                  title=${t}
                  @click=${e.onClose}
                >
                  <of-icon name="close" size="16"></of-icon>
                </button>
              `:``}
      </span>
    </div>
  `}function So(e){return S`
    <span
      class="relative inline-block h-4.5 w-8 rounded-full transition-colors ${e?`bg-malibu-blue`:`bg-white/15`}"
    >
      <span
        class="absolute start-0.5 top-0.5 size-3.5 rounded-full bg-white transition-transform motion-reduce:transition-none ${e?`translate-x-3.5 rtl:-translate-x-3.5`:``}"
      ></span>
    </span>
  `}var Co=170;function wo(){return document.documentElement.classList.contains(`reduce-motion`)||s()}function To(e){let t=e.cloneNode(!0),n=[...e.querySelectorAll(`*`)],r=[...t.querySelectorAll(`*`)];for(let e=0;e<n.length&&e<r.length;e++)n[e].localName.includes(`-`)&&r[e].replaceWith(Eo(n[e],r[e]));return e.localName.includes(`-`)?Eo(e,t):t}function Eo(e,t){let n=getComputedStyle(e),r=document.createElement(n.display.startsWith(`inline`)?`span`:`div`);for(let e of t.attributes)r.setAttribute(e.name,e.value);return r.style.display=n.display,r.style.width=n.width,r.style.height=n.height,r.append(...t.childNodes),r}function Do(e){if(!(e instanceof HTMLElement)||!e.isConnected||wo()||typeof e.animate!=`function`)return;let t=e.getBoundingClientRect();if(t.width<4||t.height<4)return;let n=To(e);for(let e of[n,...n.querySelectorAll(`[id]`)])e.removeAttribute(`id`);n.setAttribute(`aria-hidden`,`true`),n.inert=!0;let r=ge(n,e)||1;Object.assign(n.style,{position:`fixed`,left:`${t.left/r}px`,top:`${t.top/r}px`,width:`${t.width/r}px`,height:`${t.height/r}px`,right:`auto`,bottom:`auto`,margin:`0`,translate:`none`,transform:`none`,animation:`none`,pointerEvents:`none`,zIndex:`10050`}),document.body.appendChild(n);let i=e.querySelectorAll(`*`),a=n.querySelectorAll(`*`);for(let e=0;e<i.length&&e<a.length;e++)i[e].scrollTop>0&&(a[e].scrollTop=i[e].scrollTop);n.animate([{opacity:1,transform:`none`},{opacity:0,transform:`translateY(8px) scale(0.97)`}],{duration:Co,easing:`cubic-bezier(0.4, 0, 1, 1)`,fill:`forwards`}).finished.catch(()=>{}).finally(()=>n.remove())}var Oo=new WeakMap;async function ko(e,t,n,r){if(!(t instanceof HTMLElement)||wo()||typeof t.animate!=`function`){r();return}let i=(Oo.get(t)??0)+1;Oo.set(t,i);for(let e of t.getAnimations({subtree:!0}))e.cancel();let a=t.currentCSSZoom||1;if(!n){let e=[...t.children].slice(1).map(e=>e.animate([{opacity:1,transform:`none`},{opacity:0,transform:`translateY(-4px)`}],{duration:110,easing:`cubic-bezier(0.4, 0, 1, 1)`,fill:`forwards`}));if(await Promise.all(e.map(e=>e.finished.catch(()=>{}))),Oo.get(t)!==i)return}let o=t.getBoundingClientRect();r(),await e.updateComplete;let s=t.getBoundingClientRect();if(Math.abs(s.height-o.height)<2&&Math.abs(s.width-o.width)<2)return;let c=t.style.overflow;t.style.overflow=`hidden`;let l=t.animate([{height:`${o.height/a}px`,width:`${o.width/a}px`},{height:`${s.height/a}px`,width:`${s.width/a}px`}],{duration:240,easing:`cubic-bezier(0.22, 1, 0.36, 1)`});s.height>o.height&&[...t.children].slice(1).forEach((e,t)=>e.animate([{opacity:0,transform:`translateY(-4px)`},{opacity:1,transform:`none`}],{duration:200,delay:40+t*22,easing:`cubic-bezier(0.22, 1, 0.36, 1)`,fill:`backwards`})),l.finished.catch(()=>{}).finally(()=>{t.style.overflow=c})}var Ao=Ve,jo=class{constructor(e){this.player=e}},Mo=`[P1]`,No=new Set([`help.troops`,`help.gold`,`help.alliance`,`help.no_attack`,`help.sorry_attack`,`help.help_defend`,`attack.attack`,`attack.mirv`,`attack.crown`,`defend.defend`,`defend.dont_attack`,`greet.hello`,`greet.good_luck`,`greet.gg`,`greet.thanks`,`greet.oops`,`misc.go`,`misc.team_up`,`warnings.betrayed`,`warnings.mirv_ready`,`warnings.renew_or_nuke`]),Po={"greet.oops":`misc`,"misc.team_up":`attack`},Fo=Object.entries(Ao).flatMap(([e,t])=>t.map(t=>({category:e,phrase:t}))),Io=(e,t)=>`${e}.${t.key}`,Lo=new Map(Fo.map(e=>[Io(e.category,e.phrase),e])),Ro=`quick-chat-recent`,zo=10;function Bo(){try{let e=JSON.parse(localStorage.getItem(Ro)??`[]`);return Array.isArray(e)?e.filter(e=>typeof e==`string`&&Lo.has(e)).slice(0,zo):[]}catch(e){return console.warn(`Failed to read recent quick chats from localStorage:`,e),[]}}var Vo=class extends o{constructor(...e){super(...e),this.isOpen=!1,this.pending=null,this.search=``,this.phraseSearch=``,this.showAll=!1,this.recent=Bo(),this.categories=[{id:`help`},{id:`attack`},{id:`defend`},{id:`greet`},{id:`misc`},{id:`warnings`}]}createRenderRoot(){return this}render(){return this.isOpen?S`
      <div
        class="fixed inset-0 z-10002 flex items-start justify-center bg-black/15 pt-4 sm:items-center sm:pt-0"
        @click=${e=>e.target===e.currentTarget&&this.close()}
      >
        <div
          class="hud-modal flex max-h-[calc(100dvh/var(--hud-zoom,1)-48px)] w-[min(44rem,calc(100vw/var(--hud-zoom,1)-24px))] flex-col overflow-hidden text-white"
          role="dialog"
          aria-labelledby="quick-chat-title"
          @contextmenu=${e=>e.preventDefault()}
          @wheel=${e=>e.stopPropagation()}
        >
          ${xo({title:N(`chat.title`),titleId:`quick-chat-title`,subtitle:this.recipient?.displayName(),actions:this.pending?null:this.renderAllPhrasesSwitch(),onClose:()=>this.close()})}
          <div class="flex flex-col gap-3 overflow-y-auto p-4">
            ${this.pending?this.renderPlayerPicker():this.renderPhrases()}
          </div>
        </div>
      </div>
    `:null}renderAllPhrasesSwitch(){return S`
      <button
        class="flex shrink-0 items-center gap-2 rounded-sm text-xs text-white/70 hover:text-white cursor-pointer
               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius"
        role="switch"
        aria-checked=${this.showAll}
        @click=${()=>this.showAll=!this.showAll}
      >
        ${N(`chat.all_phrases`)} ${So(this.showAll)}
      </button>
    `}renderPhrases(){let e=this.sections(),t=this.phraseQuery();return S`
      ${this.showAll?S`<input
              class="h-8 shrink-0 rounded-lg px-3 text-sm text-white bg-white/6 ring-1 ring-inset ring-white/15 outline-none placeholder:text-white/55 focus:ring-aquarius"
              type="text"
              placeholder=${N(`chat.search_phrases`)}
              .value=${this.phraseSearch}
              @input=${e=>this.phraseSearch=e.target.value}
              @keydown=${n=>{let r=e[0]?.phrases[0];n.key===`Enter`&&!n.isComposing&&t&&r&&this.pickPhrase(r.category,r.phrase)}}
            />`:null}
      ${e.length===0?S`<p class="text-sm text-white/70">
              ${N(`chat.no_phrases`)}
            </p>`:e.map(({id:e,phrases:t})=>S`
                <section>
                  <h3 class="mb-2 ${go}">
                    ${N(`chat.cat.${e}`)}
                  </h3>
                  <div class="flex flex-wrap gap-1">
                    ${t.map(e=>this.renderChip(e))}
                  </div>
                </section>
              `)}
    `}phraseQuery(){return this.showAll?this.phraseSearch.trim().toLowerCase():``}sections(){let e=this.phraseQuery(),t=this.categories.map(({id:t})=>({id:t,phrases:Fo.filter(n=>{let r=Io(n.category,n.phrase);return(Po[r]??n.category)===t&&(this.showAll||No.has(r))&&(!e||this.matchesQuery(n,e))}).sort((e,n)=>Number(!No.has(Io(e.category,e.phrase)))-Number(!No.has(Io(n.category,n.phrase)))||Number(e.category!==t)-Number(n.category!==t))}));return e||t.unshift({id:`recent`,phrases:this.recent.flatMap(e=>Lo.get(e)??[])}),t.filter(({phrases:e})=>e.length>0)}matchesQuery({category:e,phrase:t},n){let r=N(`chat.${e}.${t.key}`);return[r,this.chipLabel(e,t.key,r)].some(e=>e.replace(Mo,``).toLowerCase().includes(n))}renderChip({category:e,phrase:t}){let n=N(`chat.${e}.${t.key}`);return S`
      <button
        class="max-w-[15rem] truncate rounded-lg px-3 py-1 text-start text-sm text-white
               bg-white/8 ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/15 hover:ring-white/35
               active:bg-malibu-blue cursor-pointer
               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius"
        title=${n.replace(Mo,`___`)}
        @click=${()=>this.pickPhrase(e,t)}
      >
        ${this.renderWithBlank(this.chipLabel(e,t.key,n))}
      </button>
    `}chipLabel(e,t,n){let r=`chat.short.${e}.${t}`;return fe(r)?N(r):n}renderWithBlank(e){let[t,...n]=e.split(Mo);return n.length===0?e:S`${t}<span
        class="inline-block w-6 mx-0.5 translate-y-0.5 border-b-[1.5px] border-white/80 align-baseline"
      ></span
      >${n.join(Mo)}`}renderPlayerPicker(){let{category:e,phrase:t}=this.pending,n=this.targetChoices();return S`
      <div class="flex items-center gap-2">
        <button
          class=${_o}
          aria-label=${N(`common.back`)}
          @click=${()=>this.pending=null}
        >
          <of-icon name="back" size="16"></of-icon>
        </button>
        <span class="font-medium">
          ${this.renderWithBlank(N(`chat.${e}.${t.key}`))}
        </span>
      </div>
      <input
        class="h-8 shrink-0 rounded-lg px-3 text-sm text-white bg-white/6 ring-1 ring-inset ring-white/15 outline-none placeholder:text-white/55 focus:ring-aquarius"
        type="text"
        placeholder=${N(`chat.search`)}
        .value=${this.search}
        @input=${e=>this.search=e.target.value}
        @keydown=${e=>{e.key===`Enter`&&!e.isComposing&&n.length>0&&this.sendPending(n[0])}}
      />
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-1">
        ${n.map(e=>S`
            <button
              class="flex min-w-0 items-center gap-2 rounded-lg px-3 py-1.5 text-start text-sm
                     bg-white/6 ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/10 cursor-pointer
                     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius"
              @click=${()=>this.sendPending(e)}
            >
              <span
                class="size-2.5 shrink-0 rounded-xs ring-1 ring-black/40"
                style="background: ${e.territoryColor().toHex()}"
              ></span>
              <span class="truncate">${e.displayName()}</span>
            </button>
          `)}
      </div>
    `}targetChoices(){let e=new Set;for(let t of[this.sender,this.recipient])for(let n of[...t.incomingAttacks(),...t.outgoingAttacks()])e.add(n.attackerID),e.add(n.targetID);e.delete(this.sender.smallID()),e.delete(this.recipient.smallID());let t=this.search.trim().toLowerCase();return this.g.players().filter(e=>e.isAlive()&&e.type()!==F.Bot&&e.displayName().toLowerCase().includes(t)).sort((t,n)=>Number(e.has(n.smallID()))-Number(e.has(t.smallID()))||n.numTilesOwned()-t.numTilesOwned())}updated(){if(this.pending){let e=this.querySelector(`input`);e&&document.activeElement!==e&&e.focus()}}initEventBus(e){this.eventBus=e,e.on(Kn,()=>{this.isOpen&&this.close()}),e.on(hr,e=>{if(this.isOpen){this.close();return}let t=this.g.myPlayer();if(!t?.isAlive())return;let n=this.transformHandler.screenToWorldCoordinates(e.x,e.y);if(!this.g.isValidCoord(n.x,n.y))return;let r=this.g.owner(this.g.ref(n.x,n.y));!r.isPlayer()||r===t||this.open(t,r)}),e.on(jo,e=>{let t=this.g.myPlayer();t?.isAlive()&&this.open(t,e.player)})}remember(e){this.recent=[e,...this.recent.filter(t=>t!==e)].slice(0,zo);try{localStorage.setItem(Ro,JSON.stringify(this.recent))}catch(e){console.warn(`Failed to save recent quick chats to localStorage:`,e)}}pickPhrase(e,t){if(t.requiresPlayer){this.search=``,this.pending={category:e,phrase:t};return}this.send(`${e}.${t.key}`)}sendPending(e){let{category:t,phrase:n}=this.pending;this.send(`${t}.${n.key}`,e)}send(e,t){this.sender&&this.recipient&&(this.eventBus.emit(new di(this.recipient,e,t?.id())),this.remember(e)),this.close()}open(e,t){e&&t&&(this.recipient=t,this.sender=e),this.pending=null,this.search=``,this.phraseSearch=``,this.isOpen=!0}close(){this.isOpen&&Do(this.querySelector(`.hud-modal`)),this.isOpen=!1,this.pending=null,this.search=``,this.phraseSearch=``}setRecipient(e){this.recipient=e}setSender(e){this.sender=e}openWithSelection(e,t,n,r){this.open(n,r);let i=Ao[e]?.find(e=>e.key===t);i&&this.pickPhrase(e,i)}};P([j()],Vo.prototype,`isOpen`,void 0),P([j()],Vo.prototype,`pending`,void 0),P([j()],Vo.prototype,`search`,void 0),P([j()],Vo.prototype,`phraseSearch`,void 0),P([j()],Vo.prototype,`showAll`,void 0),P([j()],Vo.prototype,`recent`,void 0),Vo=P([E(`chat-modal`)],Vo);var Ho=Fe(class extends ye{constructor(){super(...arguments),this.key=A}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(oe(e),this.key=t),n}}),Uo=class{constructor(){this.shown=null,this.gliding=!1}next(e){let t=this.shown;if(t!==null&&this.gliding)return{lengths:t,glide:!0};let n=t!==null&&e.some((e,n)=>Math.abs(e-t[n])>=1);return this.shown=e,this.gliding=n,{lengths:e,glide:n}}check(e,{ended:t=!1}={}){if(!this.gliding)return!1;let n=!1;for(let r of e){if(n=!0,typeof r.getAnimations!=`function`)return t&&this.settle();if(r.getAnimations().length>0)return!1}return n?this.settle():(this.forget(),!1)}settle(){let e=this.gliding;return this.gliding=!1,e}forget(){this.shown=null,this.gliding=!1}},Wo=class{constructor(e){this.player=e}},Go=class extends o{constructor(...e){super(...e),this.isVisible=!1,this.eventBus=null,this.userSettings=new Se,this.favorites=[],this.dragOverSlot=null,this.dragged=null,this.onEmojiClicked=()=>{},this.handleBackdropClick=e=>{e.target===e.currentTarget&&this.hideTable()},this.dragOverElsewhere=e=>{this.dragged&&this.dragged.fromSlot!==null&&e.preventDefault()},this.dropElsewhere=e=>{if(!this.dragged||this.dragged.fromSlot===null)return;e.preventDefault();let t=[...this.favorites];t[this.dragged.fromSlot]=null,this.saveFavorites(t),this.dragged=null,this.dragOverSlot=null},this.endDrag=()=>{this.dragged=null,this.dragOverSlot=null}}initEventBus(e){this.eventBus=e,e.on(mr,t=>{let n=this.transformHandler.screenToWorldCoordinates(t.x,t.y);if(!this.game.isValidCoord(n.x,n.y))return;let r=this.game.ref(n.x,n.y);if(!this.game.hasOwner(r))return;let i=this.game.owner(r);i instanceof ka||this.showForPlayer(e,i)}),e.on(Wo,t=>this.showForPlayer(e,t.player)),e.on(br,e=>{let t=this.favorites[e.slot];this.isVisible&&t&&this.onEmojiClicked(t)}),e.on(Kn,()=>{this.hidden||this.hideTable()})}showForPlayer(e,t){this.isVisible||t!==this.game.myPlayer()&&t.type()!==F.Human||this.showTable(n=>{let r=t===this.game.myPlayer()?de:t;e.emit(new ci(r,Re.indexOf(n))),this.hideTable()})}render(){return this.isVisible?S`
      <div
        class="fixed inset-0 z-10002 flex items-start justify-center bg-black/15 pt-4 backdrop-brightness-110 sm:items-center sm:pt-0"
        @click=${this.handleBackdropClick}
        @dragover=${this.dragOverElsewhere}
        @drop=${this.dropElsewhere}
      >
        <div
          role="dialog"
          aria-labelledby="emoji-table-title"
          class="hud-modal flex max-h-[calc(100dvh/var(--hud-zoom,1)-48px)] max-w-[calc(100vw/var(--hud-zoom,1)-24px)] flex-col overflow-hidden text-white"
          @contextmenu=${e=>e.preventDefault()}
          @wheel=${e=>e.stopPropagation()}
        >
          ${xo({title:N(`emoji_table.title`),titleId:`emoji-table-title`,onClose:()=>this.hideTable()})}
          <div class="flex flex-col gap-3 overflow-y-auto p-4">
            ${this.renderFavorites()}
            ${wn.filter(e=>!e.columns).map(e=>this.renderSection(e))}
            <!-- Fixed-column sections are small, so they share a row. -->
            <div class="flex gap-6">
              ${wn.filter(e=>e.columns).map(e=>this.renderSection(e))}
            </div>
          </div>
        </div>
      </div>
    `:null}renderFavorites(){let e=this.favorites.every(e=>e===null),t=!g.isTouch,n=N(t?`emoji_table.favorites_hint`:`emoji_table.favorites_hint_touch`);return S`
      <section class="hidden sm:block">
        <h3 class="mb-1 ${go}">
          ${N(`emoji_table.favorites`)}
        </h3>
        <div class="group flex gap-2" ?data-dragging=${this.dragged!==null}>
          ${this.favorites.map((e,r)=>{let i=`bg-white/6 ring-1 ring-white/12 text-white/30`;return e&&(i=`cursor-pointer bg-white/10 ring-1 ring-white/20 hover:bg-white/15`),this.dragOverSlot===r?i=`bg-malibu-blue/30 ring-2 ring-aquarius`:i+=` group-data-dragging:bg-malibu-blue/15 group-data-dragging:ring-aquarius/60`,S`
              <button
                class="relative flex size-14 items-center justify-center rounded-lg text-3xl ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius ${i}"
                draggable=${e?`true`:`false`}
                title=${e?N(`emoji_table.favorite_remove_hint`):n}
                aria-label=${e?A:n}
                @click=${()=>e&&this.onEmojiClicked(e)}
                @dragstart=${t=>e&&this.startDrag(t,e,r)}
                @dragend=${this.endDrag}
                @dragover=${e=>this.dragOver(e,r)}
                @dragleave=${()=>this.dragOverSlot=null}
                @drop=${e=>this.drop(e,r)}
              >
                <!-- Raised to leave room for the key label. Like the label, it
                     ignores the pointer, or dragging over it would fire a
                     dragleave on the slot. -->
                <span
                  class="pointer-events-none ${t?`-translate-y-2.5`:``}"
                >
                  ${e??S`<of-icon name="plus" size="18"></of-icon>`}
                </span>
                ${t?S`<span
                        class="pointer-events-none absolute bottom-1 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 rounded-sm bg-white/10 px-1 text-[11px] font-bold uppercase leading-4 text-white/70"
                        translate="no"
                        >${En(r)}</span
                      >`:null}
              </button>
            `})}
        </div>
        ${e?S`<p class="mt-2 text-xs text-white/55">${n}</p>`:null}
      </section>
    `}startDrag(e,t,n){this.dragged={emoji:t,fromSlot:n},e.dataTransfer?.setData(`text/plain`,t)}dragOver(e,t){this.dragged&&(e.preventDefault(),this.dragOverSlot=t)}drop(e,t){e.preventDefault(),this.dragged&&this.saveFavorites(On(this.favorites,this.dragged.emoji,t)),this.dragged=null,this.dragOverSlot=null}saveFavorites(e){this.favorites=e,this.userSettings.setFavoriteEmojis(e)}renderSection(e){let t=`grid-cols-[repeat(5,auto)] sm:grid-cols-[repeat(8,auto)] lg:grid-cols-[repeat(10,auto)]`;return e.columns===2&&(t=`grid-cols-[repeat(2,auto)]`),e.columns===3&&(t=`grid-cols-[repeat(3,auto)]`),S`
      <section>
        <h3 class="mb-1 ${go}">${N(e.title)}</h3>
        <div class="grid ${t} gap-1">
          ${e.emojis.map(e=>S`
              <button
                class="flex items-center justify-center cursor-pointer size-12 sm:size-14 rounded-lg
                       text-3xl sm:text-4xl hover:bg-white/10 active:bg-white/20 transition-colors
                       focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius"
                draggable="true"
                @click=${()=>this.onEmojiClicked(e)}
                @dragstart=${t=>this.startDrag(t,e,null)}
                @dragend=${this.endDrag}
              >
                ${e}
              </button>
            `)}
        </div>
      </section>
    `}hideTable(){this.dragged=null,this.dragOverSlot=null,this.isVisible&&Do(this.querySelector(`.hud-modal`)),this.isVisible=!1,this.eventBus?.emit(new yr(!1)),this.requestUpdate()}showTable(e){this.onEmojiClicked=e;let t=this.userSettings.favoriteEmojis();this.favorites=Array.from({length:6},(e,n)=>t[n]??null),this.isVisible=!0,this.eventBus?.emit(new yr(!0)),this.requestUpdate()}createRenderRoot(){return this}};P([j()],Go.prototype,`isVisible`,void 0),P([j()],Go.prototype,`favorites`,void 0),P([j()],Go.prototype,`dragOverSlot`,void 0),P([j()],Go.prototype,`dragged`,void 0),Go=P([E(`emoji-table`)],Go);var Ko=class{constructor(e){this.visible=e}},qo=class extends o{constructor(...e){super(...e),this.isVisible=!1,this._barVisible=null,this.isActive=!1,this.progressRatio=0,this.initGeneration=0}createRenderRoot(){return this.style.position=`fixed`,this.style.top=`0`,this.style.left=`0`,this.style.width=`100%`,this.style.height=`7px`,this.style.zIndex=`1000`,this.style.pointerEvents=`none`,this}init(){let e=++this.initGeneration;return this.isVisible=!0,this._barVisible=null,this.isActive=!1,this.progressRatio=0,this.style.top=`0px`,this.requestUpdate(),()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.isVisible=!1,this._barVisible=null,this.isActive=!1,this.progressRatio=0,this.style.top=`0px`,this.requestUpdate()}tick(){if(!this.game||!this.isVisible)return;let e=this.game.config().gameConfig().gameMode===se.Team&&!this.game.inSpawnPhase();this.style.top=e?`7px`:`0px`;let t=this.game.config().spawnImmunityDuration(),n=this.game.config().numSpawnPhaseTurns();if(!this.game.config().hasExtendedSpawnImmunity()||this.game.inSpawnPhase())this.setInactive();else{let e=n+t,r=this.game.ticks();if(r>=e||r<n)this.setInactive();else{let e=Math.max(0,r-n);this.progressRatio=Math.min(1,Math.max(0,e/t)),this.isActive=!0,this.requestUpdate()}}this.emitBarVisibility()}setInactive(){this.isActive&&(this.isActive=!1,this.requestUpdate())}emitBarVisibility(){let e=this.isVisible&&this.isActive;e!==this._barVisible&&(this._barVisible=e,this.eventBus?.emit(new Ko(this._barVisible)))}render(){return!this.isVisible||!this.isActive?S``:S`
      <div class="w-full h-full flex z-999">
        <div
          class="h-full transition-all duration-100 ease-in-out"
          style="width: ${this.progressRatio*100}%; background: var(--da-acc, rgb(255 165 0 / 0.9)); box-shadow: 0 0 8px rgb(var(--da-acc-rgb, 255 165 0) / 0.6);"
        ></div>
      </div>
    `}};qo=P([E(`immunity-timer`)],qo);var Jo=class{constructor(e){this.visible=e}},Yo=class extends o{constructor(...e){super(...e),this.ratios=[0],this._barVisible=null,this.teams=[],this.colors=[`rgb(from var(--color-bright-blue) r g b / 0.85)`,`rgba(0, 0, 0, 0.5)`],this.isVisible=!1,this.initGeneration=0,this.hoveredIndex=null}createRenderRoot(){return this.style.position=`fixed`,this.style.top=`0`,this.style.left=`0`,this.style.width=`100%`,this.style.height=`9px`,this.style.zIndex=`1000`,this.style.pointerEvents=`none`,this}init(){let e=++this.initGeneration;return this.isVisible=!0,this._barVisible=null,this.ratios=[],this.teams=[],this.colors=[],this.hoveredIndex=null,()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.isVisible=!1,this._barVisible=null,this.ratios=[],this.teams=[],this.colors=[],this.hoveredIndex=null,this.requestUpdate()}tick(){if(!(!this.game||!this.isVisible)){if(this.game.config().gameConfig().gameType===Ue.Singleplayer&&this.game.inSpawnPhase()){this.ratios=[],this.teams=[],this.colors=[],this.requestUpdate(),this.emitBarVisibility();return}if(this.game.inSpawnPhase())this.ratios=[this.game.ticks()/this.game.config().numSpawnPhaseTurns()],this.teams=[],this.colors=[`rgb(from var(--color-bright-blue) r g b / 0.85)`];else if(this.ratios=[],this.teams=[],this.colors=[],this.game.config().gameConfig().gameMode===se.Team){let e=new Map;for(let t of this.game.players()){let n=t.team();if(n===null)continue;let r=e.get(n)??0;e.set(n,r+t.numTilesOwned())}let t=sn.current(),n=Xo(e.values());if(n>0)for(let[r,i]of e){let e=i/n;this.ratios.push(e),this.teams.push(r),this.colors.push(t.teamColor(r).toRgbString())}}this.requestUpdate(),this.emitBarVisibility()}}emitBarVisibility(){let e=this.isVisible&&this.ratios.length>0;e!==this._barVisible&&(this._barVisible=e,this.eventBus?.emit(new Jo(this._barVisible)))}render(){return!this.isVisible||this.ratios.length===0||this.colors.length===0||!this.game.inSpawnPhase()&&this.game.config().gameConfig().gameMode!==se.Team?S``:S`
      <div class="relative w-full h-full flex z-999">
        ${this.ratios.map((e,t)=>{let n=this.colors[t]||`rgba(0, 0, 0, 0.5)`;return S`
            <div
              class="h-full pointer-events-auto transition-all duration-100 ease-in-out w-(--width) bg-(--bg) border-b-3 border-r-2 border-black"
              style="--width: ${e*100}%; --bg: ${n};"
              @mouseenter=${()=>this.hoveredIndex=t}
              @mouseleave=${()=>this.hoveredIndex=null}
            ></div>
          `})}
        ${this.renderTooltip()}
      </div>
    `}renderTooltip(){let e=this.hoveredIndex,t=e===null?void 0:this.teams[e];if(e===null||t===void 0)return A;let n=0,r=0;for(let t=0;t<=e;t++)r=(n+this.ratios[t]/2)*100,n+=this.ratios[t];let i=`clamp(64px, ${r}%, calc(100% - 64px))`,a=`team_colors.${t.toLowerCase()}`,o=N(a);return S`
      <div
        class="absolute top-3.5 -translate-x-1/2 z-999 px-2 py-1 rounded hud-modal text-white text-xs text-center break-words pointer-events-none"
        style="left: ${i}; max-width: 128px"
      >
        ${N(`spawn_timer.team_percent_tooltip`,{team:o===a?t:o,percent:ee(this.ratios[e])})}
      </div>
    `}};P([j()],Yo.prototype,`hoveredIndex`,void 0),Yo=P([E(`spawn-timer`)],Yo);function Xo(e){let t=0;for(let n of e)t+=n;return t}var Zo=[`cycle`,`real`,`day`,`night`],Qo=Math.PI/180,$o=23.44*Qo;function es(e){let t=Date.UTC(e.getUTCFullYear(),0,0),n=(e.getTime()-t)/864e5;return-$o*Math.cos(2*Math.PI/365*(n+10))}function ts(e){return ns(-(e.getUTCHours()+e.getUTCMinutes()/60+e.getUTCSeconds()/3600-12)*15*Qo)}function ns(e){return((e+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI}function rs(e,t,n){switch(e){case`day`:return{mode:`off`};case`night`:return{mode:`night`};case`real`:return{mode:`sun`,longitude:ts(t),declination:es(t)};case`cycle`:return{mode:`sun`,longitude:ns(-20*Qo-2*Math.PI*n/480),declination:is}}}var is=23.44*Qo,as=`sovnation:day-night`;function os(){try{let e=localStorage.getItem(as);if(e&&Zo.includes(e))return e}catch{}return`cycle`}function ss(e){try{localStorage.setItem(as,e)}catch{}window.dispatchEvent(new CustomEvent(`sov-day-night`,{detail:e}))}function cs(e,t,n){if(t.type()!==F.Human)return;let r=t.clientID();if(r===null||n&&r!==e.myClientID())return;let{card:i}=e.playerCardOf(r);return i===void 0?void 0:{clientID:r,card:i}}var ls={value:()=>{}};function us(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+``)||r in n||/[\s.]/.test(r))throw Error(`illegal type: `+r);n[r]=[]}return new ds(n)}function ds(e){this._=e}function fs(e,t){return e.trim().split(/^|\s+/).map(function(e){var n=``,r=e.indexOf(`.`);if(r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),e&&!t.hasOwnProperty(e))throw Error(`unknown type: `+e);return{type:e,name:n}})}ds.prototype=us.prototype={constructor:ds,on:function(e,t){var n=this._,r=fs(e+``,n),i,a=-1,o=r.length;if(arguments.length<2){for(;++a<o;)if((i=(e=r[a]).type)&&(i=ps(n[i],e.name)))return i;return}if(t!=null&&typeof t!=`function`)throw Error(`invalid callback: `+t);for(;++a<o;)if(i=(e=r[a]).type)n[i]=ms(n[i],e.name,t);else if(t==null)for(i in n)n[i]=ms(n[i],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new ds(e)},call:function(e,t){if((i=arguments.length-2)>0)for(var n=Array(i),r=0,i,a;r<i;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(a=this._[e],r=0,i=a.length;r<i;++r)a[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(var r=this._[e],i=0,a=r.length;i<a;++i)r[i].value.apply(t,n)}};function ps(e,t){for(var n=0,r=e.length,i;n<r;++n)if((i=e[n]).name===t)return i.value}function ms(e,t,n){for(var r=0,i=e.length;r<i;++r)if(e[r].name===t){e[r]=ls,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var hs={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`};function gs(e){var t=e+=``,n=t.indexOf(`:`);return n>=0&&(t=e.slice(0,n))!==`xmlns`&&(e=e.slice(n+1)),hs.hasOwnProperty(t)?{space:hs[t],local:e}:e}function _s(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===`http://www.w3.org/1999/xhtml`&&t.documentElement.namespaceURI===`http://www.w3.org/1999/xhtml`?t.createElement(e):t.createElementNS(n,e)}}function vs(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function ys(e){var t=gs(e);return(t.local?vs:_s)(t)}function bs(){}function xs(e){return e==null?bs:function(){return this.querySelector(e)}}function Ss(e){typeof e!=`function`&&(e=xs(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=Array(o),c,l,u=0;u<o;++u)(c=a[u])&&(l=e.call(c,c.__data__,u,a))&&(`__data__`in c&&(l.__data__=c.__data__),s[u]=l);return new G(r,this._parents)}function Cs(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function ws(){return[]}function Ts(e){return e==null?ws:function(){return this.querySelectorAll(e)}}function Es(e){return function(){return Cs(e.apply(this,arguments))}}function Ds(e){e=typeof e==`function`?Es(e):Ts(e);for(var t=this._groups,n=t.length,r=[],i=[],a=0;a<n;++a)for(var o=t[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&(r.push(e.call(c,c.__data__,l,o)),i.push(c));return new G(r,i)}function Os(e){return function(){return this.matches(e)}}function ks(e){return function(t){return t.matches(e)}}var As=Array.prototype.find;function js(e){return function(){return As.call(this.children,e)}}function Ms(){return this.firstElementChild}function Ns(e){return this.select(e==null?Ms:js(typeof e==`function`?e:ks(e)))}var Ps=Array.prototype.filter;function Fs(){return Array.from(this.children)}function Is(e){return function(){return Ps.call(this.children,e)}}function Ls(e){return this.selectAll(e==null?Fs:Is(typeof e==`function`?e:ks(e)))}function Rs(e){typeof e!=`function`&&(e=Os(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new G(r,this._parents)}function zs(e){return Array(e.length)}function Bs(){return new G(this._enter||this._groups.map(zs),this._parents)}function Vs(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Vs.prototype={constructor:Vs,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Hs(e){return function(){return e}}function Us(e,t,n,r,i,a){for(var o=0,s,c=t.length,l=a.length;o<l;++o)(s=t[o])?(s.__data__=a[o],r[o]=s):n[o]=new Vs(e,a[o]);for(;o<c;++o)(s=t[o])&&(i[o]=s)}function Ws(e,t,n,r,i,a,o){var s,c,l=new Map,u=t.length,d=a.length,f=Array(u),p;for(s=0;s<u;++s)(c=t[s])&&(f[s]=p=o.call(c,c.__data__,s,t)+``,l.has(p)?i[s]=c:l.set(p,c));for(s=0;s<d;++s)p=o.call(e,a[s],s,a)+``,(c=l.get(p))?(r[s]=c,c.__data__=a[s],l.delete(p)):n[s]=new Vs(e,a[s]);for(s=0;s<u;++s)(c=t[s])&&l.get(f[s])===c&&(i[s]=c)}function Gs(e){return e.__data__}function Ks(e,t){if(!arguments.length)return Array.from(this,Gs);var n=t?Ws:Us,r=this._parents,i=this._groups;typeof e!=`function`&&(e=Hs(e));for(var a=i.length,o=Array(a),s=Array(a),c=Array(a),l=0;l<a;++l){var u=r[l],d=i[l],f=d.length,p=qs(e.call(u,u&&u.__data__,l,r)),m=p.length,h=s[l]=Array(m),g=o[l]=Array(m);n(u,d,h,g,c[l]=Array(f),p,t);for(var _=0,v=0,y,b;_<m;++_)if(y=h[_]){for(_>=v&&(v=_+1);!(b=g[v])&&++v<m;);y._next=b||null}}return o=new G(o,r),o._enter=s,o._exit=c,o}function qs(e){return typeof e==`object`&&`length`in e?e:Array.from(e)}function Js(){return new G(this._exit||this._groups.map(zs),this._parents)}function Ys(e,t,n){var r=this.enter(),i=this,a=this.exit();return typeof e==`function`?(r=e(r),r&&=r.selection()):r=r.append(e+``),t!=null&&(i=t(i),i&&=i.selection()),n==null?a.remove():n(a),r&&i?r.merge(i).order():i}function Xs(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,i=n.length,a=r.length,o=Math.min(i,a),s=Array(i),c=0;c<o;++c)for(var l=n[c],u=r[c],d=l.length,f=s[c]=Array(d),p,m=0;m<d;++m)(p=l[m]||u[m])&&(f[m]=p);for(;c<i;++c)s[c]=n[c];return new G(s,this._parents)}function Zs(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],i=r.length-1,a=r[i],o;--i>=0;)(o=r[i])&&(a&&o.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(o,a),a=o);return this}function Qs(e){e||=$s;function t(t,n){return t&&n?e(t.__data__,n.__data__):!t-!n}for(var n=this._groups,r=n.length,i=Array(r),a=0;a<r;++a){for(var o=n[a],s=o.length,c=i[a]=Array(s),l,u=0;u<s;++u)(l=o[u])&&(c[u]=l);c.sort(t)}return new G(i,this._parents).order()}function $s(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function ec(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function tc(){return Array.from(this)}function nc(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length;i<a;++i){var o=r[i];if(o)return o}return null}function rc(){let e=0;for(let t of this)++e;return e}function ic(){return!this.node()}function ac(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var i=t[n],a=0,o=i.length,s;a<o;++a)(s=i[a])&&e.call(s,s.__data__,a,i);return this}function oc(e){return function(){this.removeAttribute(e)}}function sc(e){return function(){this.removeAttributeNS(e.space,e.local)}}function cc(e,t){return function(){this.setAttribute(e,t)}}function lc(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function uc(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function dc(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function fc(e,t){var n=gs(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?sc:oc:typeof t==`function`?n.local?dc:uc:n.local?lc:cc)(n,t))}function pc(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function mc(e){return function(){this.style.removeProperty(e)}}function hc(e,t,n){return function(){this.style.setProperty(e,t,n)}}function gc(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function _c(e,t,n){return arguments.length>1?this.each((t==null?mc:typeof t==`function`?gc:hc)(e,t,n??``)):vc(this.node(),e)}function vc(e,t){return e.style.getPropertyValue(t)||pc(e).getComputedStyle(e,null).getPropertyValue(t)}function yc(e){return function(){delete this[e]}}function bc(e,t){return function(){this[e]=t}}function xc(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Sc(e,t){return arguments.length>1?this.each((t==null?yc:typeof t==`function`?xc:bc)(e,t)):this.node()[e]}function Cc(e){return e.trim().split(/^|\s+/)}function wc(e){return e.classList||new Tc(e)}function Tc(e){this._node=e,this._names=Cc(e.getAttribute(`class`)||``)}Tc.prototype={add:function(e){this._names.indexOf(e)<0&&(this._names.push(e),this._node.setAttribute(`class`,this._names.join(` `)))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute(`class`,this._names.join(` `)))},contains:function(e){return this._names.indexOf(e)>=0}};function Ec(e,t){for(var n=wc(e),r=-1,i=t.length;++r<i;)n.add(t[r])}function Dc(e,t){for(var n=wc(e),r=-1,i=t.length;++r<i;)n.remove(t[r])}function Oc(e){return function(){Ec(this,e)}}function kc(e){return function(){Dc(this,e)}}function Ac(e,t){return function(){(t.apply(this,arguments)?Ec:Dc)(this,e)}}function jc(e,t){var n=Cc(e+``);if(arguments.length<2){for(var r=wc(this.node()),i=-1,a=n.length;++i<a;)if(!r.contains(n[i]))return!1;return!0}return this.each((typeof t==`function`?Ac:t?Oc:kc)(n,t))}function Mc(){this.textContent=``}function Nc(e){return function(){this.textContent=e}}function Pc(e){return function(){var t=e.apply(this,arguments);this.textContent=t??``}}function Fc(e){return arguments.length?this.each(e==null?Mc:(typeof e==`function`?Pc:Nc)(e)):this.node().textContent}function Ic(){this.innerHTML=``}function Lc(e){return function(){this.innerHTML=e}}function Rc(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??``}}function zc(e){return arguments.length?this.each(e==null?Ic:(typeof e==`function`?Rc:Lc)(e)):this.node().innerHTML}function Bc(){this.nextSibling&&this.parentNode.appendChild(this)}function Vc(){return this.each(Bc)}function Hc(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Uc(){return this.each(Hc)}function Wc(e){var t=typeof e==`function`?e:ys(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Gc(){return null}function Kc(e,t){var n=typeof e==`function`?e:ys(e),r=t==null?Gc:typeof t==`function`?t:xs(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function qc(){var e=this.parentNode;e&&e.removeChild(this)}function Jc(){return this.each(qc)}function Yc(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Xc(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Zc(e){return this.select(e?Xc:Yc)}function Qc(e){return arguments.length?this.property(`__data__`,e):this.node().__data__}function $c(e){return function(t){e.call(this,t,this.__data__)}}function el(e){return e.trim().split(/^|\s+/).map(function(e){var t=``,n=e.indexOf(`.`);return n>=0&&(t=e.slice(n+1),e=e.slice(0,n)),{type:e,name:t}})}function tl(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,i=t.length,a;n<i;++n)a=t[n],(!e.type||a.type===e.type)&&a.name===e.name?this.removeEventListener(a.type,a.listener,a.options):t[++r]=a;++r?t.length=r:delete this.__on}}}function nl(e,t,n){return function(){var r=this.__on,i,a=$c(t);if(r){for(var o=0,s=r.length;o<s;++o)if((i=r[o]).type===e.type&&i.name===e.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=a,i.options=n),i.value=t;return}}this.addEventListener(e.type,a,n),i={type:e.type,name:e.name,value:t,listener:a,options:n},r?r.push(i):this.__on=[i]}}function rl(e,t,n){var r=el(e+``),i,a=r.length,o;if(arguments.length<2){var s=this.node().__on;if(s){for(var c=0,l=s.length,u;c<l;++c)for(i=0,u=s[c];i<a;++i)if((o=r[i]).type===u.type&&o.name===u.name)return u.value}return}for(s=t?nl:tl,i=0;i<a;++i)this.each(s(r[i],t,n));return this}function il(e,t,n){var r=pc(e),i=r.CustomEvent;typeof i==`function`?i=new i(t,n):(i=r.document.createEvent(`Event`),n?(i.initEvent(t,n.bubbles,n.cancelable),i.detail=n.detail):i.initEvent(t,!1,!1)),e.dispatchEvent(i)}function al(e,t){return function(){return il(this,e,t)}}function ol(e,t){return function(){return il(this,e,t.apply(this,arguments))}}function sl(e,t){return this.each((typeof t==`function`?ol:al)(e,t))}function*cl(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length,o;i<a;++i)(o=r[i])&&(yield o)}var ll=[null];function G(e,t){this._groups=e,this._parents=t}function ul(){return new G([[document.documentElement]],ll)}function dl(){return this}G.prototype=ul.prototype={constructor:G,select:Ss,selectAll:Ds,selectChild:Ns,selectChildren:Ls,filter:Rs,data:Ks,enter:Bs,exit:Js,join:Ys,merge:Xs,selection:dl,order:Zs,sort:Qs,call:ec,nodes:tc,node:nc,size:rc,empty:ic,each:ac,attr:fc,style:_c,property:Sc,classed:jc,text:Fc,html:zc,raise:Vc,lower:Uc,append:Wc,insert:Kc,remove:Jc,clone:Zc,datum:Qc,on:rl,dispatch:sl,[Symbol.iterator]:cl};function fl(e){return typeof e==`string`?new G([[document.querySelector(e)]],[document.documentElement]):new G([[e]],ll)}function pl(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function ml(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function hl(){}var gl=.7,_l=1/gl,vl=`\\s*([+-]?\\d+)\\s*`,yl=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`,bl=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`,xl=/^#([0-9a-f]{3,8})$/,Sl=RegExp(`^rgb\\(${vl},${vl},${vl}\\)$`),Cl=RegExp(`^rgb\\(${bl},${bl},${bl}\\)$`),wl=RegExp(`^rgba\\(${vl},${vl},${vl},${yl}\\)$`),Tl=RegExp(`^rgba\\(${bl},${bl},${bl},${yl}\\)$`),El=RegExp(`^hsl\\(${yl},${bl},${bl}\\)$`),Dl=RegExp(`^hsla\\(${yl},${bl},${bl},${yl}\\)$`),Ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};pl(hl,K,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:kl,formatHex:kl,formatHex8:Al,formatHsl:jl,formatRgb:Ml,toString:Ml});function kl(){return this.rgb().formatHex()}function Al(){return this.rgb().formatHex8()}function jl(){return Wl(this).formatHsl()}function Ml(){return this.rgb().formatRgb()}function K(e){var t,n;return e=(e+``).trim().toLowerCase(),(t=xl.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Nl(t):n===3?new q(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Pl(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Pl(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Sl.exec(e))?new q(t[1],t[2],t[3],1):(t=Cl.exec(e))?new q(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=wl.exec(e))?Pl(t[1],t[2],t[3],t[4]):(t=Tl.exec(e))?Pl(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=El.exec(e))?Ul(t[1],t[2]/100,t[3]/100,1):(t=Dl.exec(e))?Ul(t[1],t[2]/100,t[3]/100,t[4]):Ol.hasOwnProperty(e)?Nl(Ol[e]):e===`transparent`?new q(NaN,NaN,NaN,0):null}function Nl(e){return new q(e>>16&255,e>>8&255,e&255,1)}function Pl(e,t,n,r){return r<=0&&(e=t=n=NaN),new q(e,t,n,r)}function Fl(e){return e instanceof hl||(e=K(e)),e?(e=e.rgb(),new q(e.r,e.g,e.b,e.opacity)):new q}function Il(e,t,n,r){return arguments.length===1?Fl(e):new q(e,t,n,r??1)}function q(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}pl(q,Il,ml(hl,{brighter(e){return e=e==null?_l:_l**+e,new q(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?gl:gl**+e,new q(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new q(Vl(this.r),Vl(this.g),Vl(this.b),Bl(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ll,formatHex:Ll,formatHex8:Rl,formatRgb:zl,toString:zl}));function Ll(){return`#${Hl(this.r)}${Hl(this.g)}${Hl(this.b)}`}function Rl(){return`#${Hl(this.r)}${Hl(this.g)}${Hl(this.b)}${Hl((isNaN(this.opacity)?1:this.opacity)*255)}`}function zl(){let e=Bl(this.opacity);return`${e===1?`rgb(`:`rgba(`}${Vl(this.r)}, ${Vl(this.g)}, ${Vl(this.b)}${e===1?`)`:`, ${e})`}`}function Bl(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Vl(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Hl(e){return e=Vl(e),(e<16?`0`:``)+e.toString(16)}function Ul(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new J(e,t,n,r)}function Wl(e){if(e instanceof J)return new J(e.h,e.s,e.l,e.opacity);if(e instanceof hl||(e=K(e)),!e)return new J;if(e instanceof J)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,i=Math.min(t,n,r),a=Math.max(t,n,r),o=NaN,s=a-i,c=(a+i)/2;return s?(o=t===a?(n-r)/s+(n<r)*6:n===a?(r-t)/s+2:(t-n)/s+4,s/=c<.5?a+i:2-a-i,o*=60):s=c>0&&c<1?0:o,new J(o,s,c,e.opacity)}function Gl(e,t,n,r){return arguments.length===1?Wl(e):new J(e,t,n,r??1)}function J(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}pl(J,Gl,ml(hl,{brighter(e){return e=e==null?_l:_l**+e,new J(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?gl:gl**+e,new J(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,i=2*n-r;return new q(Jl(e>=240?e-240:e+120,i,r),Jl(e,i,r),Jl(e<120?e+240:e-120,i,r),this.opacity)},clamp(){return new J(Kl(this.h),ql(this.s),ql(this.l),Bl(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Bl(this.opacity);return`${e===1?`hsl(`:`hsla(`}${Kl(this.h)}, ${ql(this.s)*100}%, ${ql(this.l)*100}%${e===1?`)`:`, ${e})`}`}}));function Kl(e){return e=(e||0)%360,e<0?e+360:e}function ql(e){return Math.max(0,Math.min(1,e||0))}function Jl(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var Yl=e=>()=>e;function Xl(e,t){return function(n){return e+n*t}}function Zl(e,t,n){return e**=+n,t=t**+n-e,n=1/n,function(r){return(e+r*t)**+n}}function Ql(e){return(e=+e)==1?$l:function(t,n){return n-t?Zl(t,n,e):Yl(isNaN(t)?n:t)}}function $l(e,t){var n=t-e;return n?Xl(e,n):Yl(isNaN(e)?t:e)}var eu=(function e(t){var n=Ql(t);function r(e,t){var r=n((e=Il(e)).r,(t=Il(t)).r),i=n(e.g,t.g),a=n(e.b,t.b),o=$l(e.opacity,t.opacity);return function(t){return e.r=r(t),e.g=i(t),e.b=a(t),e.opacity=o(t),e+``}}return r.gamma=e,r})(1);function tu(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}var nu=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,ru=new RegExp(nu.source,`g`);function iu(e){return function(){return e}}function au(e){return function(t){return e(t)+``}}function ou(e,t){var n=nu.lastIndex=ru.lastIndex=0,r,i,a,o=-1,s=[],c=[];for(e+=``,t+=``;(r=nu.exec(e))&&(i=ru.exec(t));)(a=i.index)>n&&(a=t.slice(n,a),s[o]?s[o]+=a:s[++o]=a),(r=r[0])===(i=i[0])?s[o]?s[o]+=i:s[++o]=i:(s[++o]=null,c.push({i:o,x:tu(r,i)})),n=ru.lastIndex;return n<t.length&&(a=t.slice(n),s[o]?s[o]+=a:s[++o]=a),s.length<2?c[0]?au(c[0].x):iu(t):(t=c.length,function(e){for(var n=0,r;n<t;++n)s[(r=c[n]).i]=r.x(e);return s.join(``)})}var su=180/Math.PI,cu={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function lu(e,t,n,r,i,a){var o,s,c;return(o=Math.sqrt(e*e+t*t))&&(e/=o,t/=o),(c=e*n+t*r)&&(n-=e*c,r-=t*c),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,c/=s),e*r<t*n&&(e=-e,t=-t,c=-c,o=-o),{translateX:i,translateY:a,rotate:Math.atan2(t,e)*su,skewX:Math.atan(c)*su,scaleX:o,scaleY:s}}var uu;function du(e){let t=new(typeof DOMMatrix==`function`?DOMMatrix:WebKitCSSMatrix)(e+``);return t.isIdentity?cu:lu(t.a,t.b,t.c,t.d,t.e,t.f)}function fu(e){return e==null||(uu||=document.createElementNS(`http://www.w3.org/2000/svg`,`g`),uu.setAttribute(`transform`,e),!(e=uu.transform.baseVal.consolidate()))?cu:(e=e.matrix,lu(e.a,e.b,e.c,e.d,e.e,e.f))}function pu(e,t,n,r){function i(e){return e.length?e.pop()+` `:``}function a(e,r,i,a,o,s){if(e!==i||r!==a){var c=o.push(`translate(`,null,t,null,n);s.push({i:c-4,x:tu(e,i)},{i:c-2,x:tu(r,a)})}else (i||a)&&o.push(`translate(`+i+t+a+n)}function o(e,t,n,a){e===t?t&&n.push(i(n)+`rotate(`+t+r):(e-t>180?t+=360:t-e>180&&(e+=360),a.push({i:n.push(i(n)+`rotate(`,null,r)-2,x:tu(e,t)}))}function s(e,t,n,a){e===t?t&&n.push(i(n)+`skewX(`+t+r):a.push({i:n.push(i(n)+`skewX(`,null,r)-2,x:tu(e,t)})}function c(e,t,n,r,a,o){if(e!==n||t!==r){var s=a.push(i(a)+`scale(`,null,`,`,null,`)`);o.push({i:s-4,x:tu(e,n)},{i:s-2,x:tu(t,r)})}else (n!==1||r!==1)&&a.push(i(a)+`scale(`+n+`,`+r+`)`)}return function(t,n){var r=[],i=[];return t=e(t),n=e(n),a(t.translateX,t.translateY,n.translateX,n.translateY,r,i),o(t.rotate,n.rotate,r,i),s(t.skewX,n.skewX,r,i),c(t.scaleX,t.scaleY,n.scaleX,n.scaleY,r,i),t=n=null,function(e){for(var t=-1,n=i.length,a;++t<n;)r[(a=i[t]).i]=a.x(e);return r.join(``)}}}var mu=pu(du,`px, `,`px)`,`deg)`),hu=pu(fu,`, `,`)`,`)`),gu=0,_u=0,vu=0,yu=1e3,bu,xu,Su=0,Cu=0,wu=0,Tu=typeof performance==`object`&&performance.now?performance:Date,Eu=typeof window==`object`&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Du(){return Cu||=(Eu(Ou),Tu.now()+wu)}function Ou(){Cu=0}function ku(){this._call=this._time=this._next=null}ku.prototype=Au.prototype={constructor:ku,restart:function(e,t,n){if(typeof e!=`function`)throw TypeError(`callback is not a function`);n=(n==null?Du():+n)+(t==null?0:+t),!this._next&&xu!==this&&(xu?xu._next=this:bu=this,xu=this),this._call=e,this._time=n,Fu()},stop:function(){this._call&&(this._call=null,this._time=1/0,Fu())}};function Au(e,t,n){var r=new ku;return r.restart(e,t,n),r}function ju(){Du(),++gu;for(var e=bu,t;e;)(t=Cu-e._time)>=0&&e._call.call(void 0,t),e=e._next;--gu}function Mu(){Cu=(Su=Tu.now())+wu,gu=_u=0;try{ju()}finally{gu=0,Pu(),Cu=0}}function Nu(){var e=Tu.now(),t=e-Su;t>yu&&(wu-=t,Su=e)}function Pu(){for(var e,t=bu,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:bu=n);xu=e,Fu(r)}function Fu(e){gu||(_u&&=clearTimeout(_u),e-Cu>24?(e<1/0&&(_u=setTimeout(Mu,e-Tu.now()-wu)),vu&&=clearInterval(vu)):(vu||=(Su=Tu.now(),setInterval(Nu,yu)),gu=1,Eu(Mu)))}function Iu(e,t,n){var r=new ku;return t=t==null?0:+t,r.restart(n=>{r.stop(),e(n+t)},t,n),r}var Lu=us(`start`,`end`,`cancel`,`interrupt`),Ru=[];function zu(e,t,n,r,i,a){var o=e.__transition;if(!o)e.__transition={};else if(n in o)return;Hu(e,n,{name:t,index:r,group:i,on:Lu,tween:Ru,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:0})}function Bu(e,t){var n=Y(e,t);if(n.state>0)throw Error(`too late; already scheduled`);return n}function Vu(e,t){var n=Y(e,t);if(n.state>3)throw Error(`too late; already running`);return n}function Y(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw Error(`transition not found`);return n}function Hu(e,t,n){var r=e.__transition,i;r[t]=n,n.timer=Au(a,0,n.time);function a(e){n.state=1,n.timer.restart(o,n.delay,n.time),n.delay<=e&&o(e-n.delay)}function o(a){var l,u,d,f;if(n.state!==1)return c();for(l in r)if(f=r[l],f.name===n.name){if(f.state===3)return Iu(o);f.state===4?(f.state=6,f.timer.stop(),f.on.call(`interrupt`,e,e.__data__,f.index,f.group),delete r[l]):+l<t&&(f.state=6,f.timer.stop(),f.on.call(`cancel`,e,e.__data__,f.index,f.group),delete r[l])}if(Iu(function(){n.state===3&&(n.state=4,n.timer.restart(s,n.delay,n.time),s(a))}),n.state=2,n.on.call(`start`,e,e.__data__,n.index,n.group),n.state===2){for(n.state=3,i=Array(d=n.tween.length),l=0,u=-1;l<d;++l)(f=n.tween[l].value.call(e,e.__data__,n.index,n.group))&&(i[++u]=f);i.length=u+1}}function s(t){for(var r=t<n.duration?n.ease.call(null,t/n.duration):(n.timer.restart(c),n.state=5,1),a=-1,o=i.length;++a<o;)i[a].call(e,r);n.state===5&&(n.on.call(`end`,e,e.__data__,n.index,n.group),c())}function c(){for(var i in n.state=6,n.timer.stop(),delete r[t],r)return;delete e.__transition}}function Uu(e,t){var n=e.__transition,r,i,a=!0,o;if(n){for(o in t=t==null?null:t+``,n){if((r=n[o]).name!==t){a=!1;continue}i=r.state>2&&r.state<5,r.state=6,r.timer.stop(),r.on.call(i?`interrupt`:`cancel`,e,e.__data__,r.index,r.group),delete n[o]}a&&delete e.__transition}}function Wu(e){return this.each(function(){Uu(this,e)})}function Gu(e,t){var n,r;return function(){var i=Vu(this,e),a=i.tween;if(a!==n){r=n=a;for(var o=0,s=r.length;o<s;++o)if(r[o].name===t){r=r.slice(),r.splice(o,1);break}}i.tween=r}}function Ku(e,t,n){var r,i;if(typeof n!=`function`)throw Error();return function(){var a=Vu(this,e),o=a.tween;if(o!==r){i=(r=o).slice();for(var s={name:t,value:n},c=0,l=i.length;c<l;++c)if(i[c].name===t){i[c]=s;break}c===l&&i.push(s)}a.tween=i}}function qu(e,t){var n=this._id;if(e+=``,arguments.length<2){for(var r=Y(this.node(),n).tween,i=0,a=r.length,o;i<a;++i)if((o=r[i]).name===e)return o.value;return null}return this.each((t==null?Gu:Ku)(n,e,t))}function Ju(e,t,n){var r=e._id;return e.each(function(){var e=Vu(this,r);(e.value||={})[t]=n.apply(this,arguments)}),function(e){return Y(e,r).value[t]}}function Yu(e,t){var n;return(typeof t==`number`?tu:t instanceof K?eu:(n=K(t))?(t=n,eu):ou)(e,t)}function Xu(e){return function(){this.removeAttribute(e)}}function Zu(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Qu(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttribute(e);return o===i?null:o===r?a:a=t(r=o,n)}}function $u(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttributeNS(e.space,e.local);return o===i?null:o===r?a:a=t(r=o,n)}}function ed(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttribute(e):(o=this.getAttribute(e),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function td(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttributeNS(e.space,e.local):(o=this.getAttributeNS(e.space,e.local),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function nd(e,t){var n=gs(e),r=n===`transform`?hu:Yu;return this.attrTween(e,typeof t==`function`?(n.local?td:ed)(n,r,Ju(this,`attr.`+e,t)):t==null?(n.local?Zu:Xu)(n):(n.local?$u:Qu)(n,r,t))}function rd(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function id(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function ad(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&id(e,i)),n}return i._value=t,i}function od(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&rd(e,i)),n}return i._value=t,i}function sd(e,t){var n=`attr.`+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!=`function`)throw Error();var r=gs(e);return this.tween(n,(r.local?ad:od)(r,t))}function cd(e,t){return function(){Bu(this,e).delay=+t.apply(this,arguments)}}function ld(e,t){return t=+t,function(){Bu(this,e).delay=t}}function ud(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?cd:ld)(t,e)):Y(this.node(),t).delay}function dd(e,t){return function(){Vu(this,e).duration=+t.apply(this,arguments)}}function fd(e,t){return t=+t,function(){Vu(this,e).duration=t}}function pd(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?dd:fd)(t,e)):Y(this.node(),t).duration}function md(e,t){if(typeof t!=`function`)throw Error();return function(){Vu(this,e).ease=t}}function hd(e){var t=this._id;return arguments.length?this.each(md(t,e)):Y(this.node(),t).ease}function gd(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!=`function`)throw Error();Vu(this,e).ease=n}}function _d(e){if(typeof e!=`function`)throw Error();return this.each(gd(this._id,e))}function vd(e){typeof e!=`function`&&(e=Os(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new qd(r,this._parents,this._name,this._id)}function yd(e){if(e._id!==this._id)throw Error();for(var t=this._groups,n=e._groups,r=t.length,i=n.length,a=Math.min(r,i),o=Array(r),s=0;s<a;++s)for(var c=t[s],l=n[s],u=c.length,d=o[s]=Array(u),f,p=0;p<u;++p)(f=c[p]||l[p])&&(d[p]=f);for(;s<r;++s)o[s]=t[s];return new qd(o,this._parents,this._name,this._id)}function bd(e){return(e+``).trim().split(/^|\s+/).every(function(e){var t=e.indexOf(`.`);return t>=0&&(e=e.slice(0,t)),!e||e===`start`})}function xd(e,t,n){var r,i,a=bd(t)?Bu:Vu;return function(){var o=a(this,e),s=o.on;s!==r&&(i=(r=s).copy()).on(t,n),o.on=i}}function Sd(e,t){var n=this._id;return arguments.length<2?Y(this.node(),n).on.on(e):this.each(xd(n,e,t))}function Cd(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function wd(){return this.on(`end.remove`,Cd(this._id))}function Td(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=xs(e));for(var r=this._groups,i=r.length,a=Array(i),o=0;o<i;++o)for(var s=r[o],c=s.length,l=a[o]=Array(c),u,d,f=0;f<c;++f)(u=s[f])&&(d=e.call(u,u.__data__,f,s))&&(`__data__`in u&&(d.__data__=u.__data__),l[f]=d,zu(l[f],t,n,f,l,Y(u,n)));return new qd(a,this._parents,t,n)}function Ed(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=Ts(e));for(var r=this._groups,i=r.length,a=[],o=[],s=0;s<i;++s)for(var c=r[s],l=c.length,u,d=0;d<l;++d)if(u=c[d]){for(var f=e.call(u,u.__data__,d,c),p,m=Y(u,n),h=0,g=f.length;h<g;++h)(p=f[h])&&zu(p,t,n,h,f,m);a.push(f),o.push(u)}return new qd(a,o,t,n)}var Dd=ul.prototype.constructor;function Od(){return new Dd(this._groups,this._parents)}function kd(e,t){var n,r,i;return function(){var a=vc(this,e),o=(this.style.removeProperty(e),vc(this,e));return a===o?null:a===n&&o===r?i:i=t(n=a,r=o)}}function Ad(e){return function(){this.style.removeProperty(e)}}function jd(e,t,n){var r,i=n+``,a;return function(){var o=vc(this,e);return o===i?null:o===r?a:a=t(r=o,n)}}function Md(e,t,n){var r,i,a;return function(){var o=vc(this,e),s=n(this),c=s+``;return s??(c=s=(this.style.removeProperty(e),vc(this,e))),o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s))}}function Nd(e,t){var n,r,i,a=`style.`+t,o=`end.`+a,s;return function(){var c=Vu(this,e),l=c.on,u=c.value[a]==null?s||=Ad(t):void 0;(l!==n||i!==u)&&(r=(n=l).copy()).on(o,i=u),c.on=r}}function Pd(e,t,n){var r=(e+=``)==`transform`?mu:Yu;return t==null?this.styleTween(e,kd(e,r)).on(`end.style.`+e,Ad(e)):typeof t==`function`?this.styleTween(e,Md(e,r,Ju(this,`style.`+e,t))).each(Nd(this._id,e)):this.styleTween(e,jd(e,r,t),n).on(`end.style.`+e,null)}function Fd(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function Id(e,t,n){var r,i;function a(){var a=t.apply(this,arguments);return a!==i&&(r=(i=a)&&Fd(e,a,n)),r}return a._value=t,a}function Ld(e,t,n){var r=`style.`+(e+=``);if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!=`function`)throw Error();return this.tween(r,Id(e,t,n??``))}function Rd(e){return function(){this.textContent=e}}function zd(e){return function(){var t=e(this);this.textContent=t??``}}function Bd(e){return this.tween(`text`,typeof e==`function`?zd(Ju(this,`text`,e)):Rd(e==null?``:e+``))}function Vd(e){return function(t){this.textContent=e.call(this,t)}}function Hd(e){var t,n;function r(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Vd(r)),t}return r._value=e,r}function Ud(e){var t=`text`;if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!=`function`)throw Error();return this.tween(t,Hd(e))}function Wd(){for(var e=this._name,t=this._id,n=Yd(),r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)if(c=o[l]){var u=Y(c,t);zu(c,e,n,l,o,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new qd(r,this._parents,e,n)}function Gd(){var e,t,n=this,r=n._id,i=n.size();return new Promise(function(a,o){var s={value:o},c={value:function(){--i===0&&a()}};n.each(function(){var n=Vu(this,r),i=n.on;i!==e&&(t=(e=i).copy(),t._.cancel.push(s),t._.interrupt.push(s),t._.end.push(c)),n.on=t}),i===0&&a()})}var Kd=0;function qd(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function Jd(e){return ul().transition(e)}function Yd(){return++Kd}var Xd=ul.prototype;qd.prototype=Jd.prototype={constructor:qd,select:Td,selectAll:Ed,selectChild:Xd.selectChild,selectChildren:Xd.selectChildren,filter:vd,merge:yd,selection:Od,transition:Wd,call:Xd.call,nodes:Xd.nodes,node:Xd.node,size:Xd.size,empty:Xd.empty,each:Xd.each,on:Sd,attr:nd,attrTween:sd,style:Pd,styleTween:Ld,text:Bd,textTween:Ud,remove:wd,tween:qu,delay:ud,duration:pd,ease:hd,easeVarying:_d,end:Gd,[Symbol.iterator]:Xd[Symbol.iterator]};function Zd(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Qd={time:null,delay:0,duration:250,ease:Zd};function $d(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw Error(`transition ${t} not found`);return n}function ef(e){var t,n;e instanceof qd?(t=e._id,e=e._name):(t=Yd(),(n=Qd).time=Du(),e=e==null?null:e+``);for(var r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&zu(c,e,t,l,o,n||$d(c,t));return new qd(r,this._parents,e,t)}ul.prototype.interrupt=Wu,ul.prototype.transition=ef;var{abs:tf,max:nf,min:rf}=Math;[`w`,`e`].map(af),[`n`,`s`].map(af),[`n`,`w`,`e`,`s`,`nw`,`ne`,`sw`,`se`].map(af);function af(e){return{type:e}}var of=Math.PI,sf=2*of,cf=1e-6,lf=sf-cf;function uf(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function df(e){let t=Math.floor(e);if(!(t>=0))throw Error(`invalid digits: ${e}`);if(t>15)return uf;let n=10**t;return function(e){this._+=e[0];for(let t=1,r=e.length;t<r;++t)this._+=Math.round(arguments[t]*n)/n+e[t]}}var ff=class{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._=``,this._append=e==null?uf:df(e)}moveTo(e,t){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+t}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,t){this._append`L${this._x1=+e},${this._y1=+t}`}quadraticCurveTo(e,t,n,r){this._append`Q${+e},${+t},${this._x1=+n},${this._y1=+r}`}bezierCurveTo(e,t,n,r,i,a){this._append`C${+e},${+t},${+n},${+r},${this._x1=+i},${this._y1=+a}`}arcTo(e,t,n,r,i){if(e=+e,t=+t,n=+n,r=+r,i=+i,i<0)throw Error(`negative radius: ${i}`);let a=this._x1,o=this._y1,s=n-e,c=r-t,l=a-e,u=o-t,d=l*l+u*u;if(this._x1===null)this._append`M${this._x1=e},${this._y1=t}`;else if(d>cf)if(!(Math.abs(u*s-c*l)>cf)||!i)this._append`L${this._x1=e},${this._y1=t}`;else{let f=n-a,p=r-o,m=s*s+c*c,h=f*f+p*p,g=Math.sqrt(m),_=Math.sqrt(d),v=i*Math.tan((of-Math.acos((m+d-h)/(2*g*_)))/2),y=v/_,b=v/g;Math.abs(y-1)>cf&&this._append`L${e+y*l},${t+y*u}`,this._append`A${i},${i},0,0,${+(u*f>l*p)},${this._x1=e+b*s},${this._y1=t+b*c}`}}arc(e,t,n,r,i,a){if(e=+e,t=+t,n=+n,a=!!a,n<0)throw Error(`negative radius: ${n}`);let o=n*Math.cos(r),s=n*Math.sin(r),c=e+o,l=t+s,u=1^a,d=a?r-i:i-r;this._x1===null?this._append`M${c},${l}`:(Math.abs(this._x1-c)>cf||Math.abs(this._y1-l)>cf)&&this._append`L${c},${l}`,n&&(d<0&&(d=d%sf+sf),d>lf?this._append`A${n},${n},0,1,${u},${e-o},${t-s}A${n},${n},0,1,${u},${this._x1=c},${this._y1=l}`:d>cf&&this._append`A${n},${n},0,${+(d>=of)},${u},${this._x1=e+n*Math.cos(i)},${this._y1=t+n*Math.sin(i)}`)}rect(e,t,n,r){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+t}h${n=+n}v${+r}h${-n}Z`}toString(){return this._}};function pf(){return new ff}pf.prototype=ff.prototype;function X(e){return function(){return e}}var mf=Math.abs,Z=Math.atan2,hf=Math.cos,gf=Math.max,_f=Math.min,vf=Math.sin,yf=Math.sqrt,bf=Math.PI,xf=bf/2,Sf=2*bf;function Cf(e){return e>1?0:e<-1?bf:Math.acos(e)}function wf(e){return e>=1?xf:e<=-1?-xf:Math.asin(e)}function Tf(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{let e=Math.floor(n);if(!(e>=0))throw RangeError(`invalid digits: ${n}`);t=e}return e},()=>new ff(t)}function Ef(e){return e.innerRadius}function Df(e){return e.outerRadius}function Of(e){return e.startAngle}function kf(e){return e.endAngle}function Af(e){return e&&e.padAngle}function jf(e,t,n,r,i,a,o,s){var c=n-e,l=r-t,u=o-i,d=s-a,f=d*c-u*l;if(!(f*f<1e-12))return f=(u*(t-a)-d*(e-i))/f,[e+f*c,t+f*l]}function Mf(e,t,n,r,i,a,o){var s=e-n,c=t-r,l=(o?a:-a)/yf(s*s+c*c),u=l*c,d=-l*s,f=e+u,p=t+d,m=n+u,h=r+d,g=(f+m)/2,_=(p+h)/2,v=m-f,y=h-p,b=v*v+y*y,x=i-a,S=f*h-m*p,C=(y<0?-1:1)*yf(gf(0,x*x*b-S*S)),w=(S*y-v*C)/b,T=(-S*v-y*C)/b,E=(S*y+v*C)/b,D=(-S*v+y*C)/b,O=w-g,k=T-_,A=E-g,ee=D-_;return O*O+k*k>A*A+ee*ee&&(w=E,T=D),{cx:w,cy:T,x01:-u,y01:-d,x11:w*(i/x-1),y11:T*(i/x-1)}}function Nf(){var e=Ef,t=Df,n=X(0),r=null,i=Of,a=kf,o=Af,s=null,c=Tf(l);function l(){var l,u,d=+e.apply(this,arguments),f=+t.apply(this,arguments),p=i.apply(this,arguments)-xf,m=a.apply(this,arguments)-xf,h=mf(m-p),g=m>p;if(s||=l=c(),f<d&&(u=f,f=d,d=u),!(f>1e-12))s.moveTo(0,0);else if(h>Sf-1e-12)s.moveTo(f*hf(p),f*vf(p)),s.arc(0,0,f,p,m,!g),d>1e-12&&(s.moveTo(d*hf(m),d*vf(m)),s.arc(0,0,d,m,p,g));else{var _=p,v=m,y=p,b=m,x=h,S=h,C=o.apply(this,arguments)/2,w=C>1e-12&&(r?+r.apply(this,arguments):yf(d*d+f*f)),T=_f(mf(f-d)/2,+n.apply(this,arguments)),E=T,D=T,O,k;if(w>1e-12){var A=wf(w/d*vf(C)),ee=wf(w/f*vf(C));(x-=A*2)>1e-12?(A*=g?1:-1,y+=A,b-=A):(x=0,y=b=(p+m)/2),(S-=ee*2)>1e-12?(ee*=g?1:-1,_+=ee,v-=ee):(S=0,_=v=(p+m)/2)}var te=f*hf(_),ne=f*vf(_),re=d*hf(b),ie=d*vf(b);if(T>1e-12){var ae=f*hf(v),oe=f*vf(v),se=d*hf(y),ce=d*vf(y),le;if(h<bf)if(le=jf(te,ne,se,ce,ae,oe,re,ie)){var ue=te-le[0],j=ne-le[1],de=ae-le[0],fe=oe-le[1],pe=1/vf(Cf((ue*de+j*fe)/(yf(ue*ue+j*j)*yf(de*de+fe*fe)))/2),me=yf(le[0]*le[0]+le[1]*le[1]);E=_f(T,(d-me)/(pe-1)),D=_f(T,(f-me)/(pe+1))}else E=D=0}S>1e-12?D>1e-12?(O=Mf(se,ce,te,ne,f,D,g),k=Mf(ae,oe,re,ie,f,D,g),s.moveTo(O.cx+O.x01,O.cy+O.y01),D<T?s.arc(O.cx,O.cy,D,Z(O.y01,O.x01),Z(k.y01,k.x01),!g):(s.arc(O.cx,O.cy,D,Z(O.y01,O.x01),Z(O.y11,O.x11),!g),s.arc(0,0,f,Z(O.cy+O.y11,O.cx+O.x11),Z(k.cy+k.y11,k.cx+k.x11),!g),s.arc(k.cx,k.cy,D,Z(k.y11,k.x11),Z(k.y01,k.x01),!g))):(s.moveTo(te,ne),s.arc(0,0,f,_,v,!g)):s.moveTo(te,ne),!(d>1e-12)||!(x>1e-12)?s.lineTo(re,ie):E>1e-12?(O=Mf(re,ie,ae,oe,d,-E,g),k=Mf(te,ne,se,ce,d,-E,g),s.lineTo(O.cx+O.x01,O.cy+O.y01),E<T?s.arc(O.cx,O.cy,E,Z(O.y01,O.x01),Z(k.y01,k.x01),!g):(s.arc(O.cx,O.cy,E,Z(O.y01,O.x01),Z(O.y11,O.x11),!g),s.arc(0,0,d,Z(O.cy+O.y11,O.cx+O.x11),Z(k.cy+k.y11,k.cx+k.x11),g),s.arc(k.cx,k.cy,E,Z(k.y11,k.x11),Z(k.y01,k.x01),!g))):s.arc(0,0,d,b,y,g)}if(s.closePath(),l)return s=null,l+``||null}return l.centroid=function(){var n=(+e.apply(this,arguments)+ +t.apply(this,arguments))/2,r=(+i.apply(this,arguments)+ +a.apply(this,arguments))/2-bf/2;return[hf(r)*n,vf(r)*n]},l.innerRadius=function(t){return arguments.length?(e=typeof t==`function`?t:X(+t),l):e},l.outerRadius=function(e){return arguments.length?(t=typeof e==`function`?e:X(+e),l):t},l.cornerRadius=function(e){return arguments.length?(n=typeof e==`function`?e:X(+e),l):n},l.padRadius=function(e){return arguments.length?(r=e==null?null:typeof e==`function`?e:X(+e),l):r},l.startAngle=function(e){return arguments.length?(i=typeof e==`function`?e:X(+e),l):i},l.endAngle=function(e){return arguments.length?(a=typeof e==`function`?e:X(+e),l):a},l.padAngle=function(e){return arguments.length?(o=typeof e==`function`?e:X(+e),l):o},l.context=function(e){return arguments.length?(s=e??null,l):s},l}Array.prototype.slice;function Pf(e){return typeof e==`object`&&`length`in e?e:Array.from(e)}function Ff(e,t){return t<e?-1:t>e?1:t>=e?0:NaN}function If(e){return e}function Lf(){var e=If,t=Ff,n=null,r=X(0),i=X(Sf),a=X(0);function o(o){var s,c=(o=Pf(o)).length,l,u,d=0,f=Array(c),p=Array(c),m=+r.apply(this,arguments),h=Math.min(Sf,Math.max(-Sf,i.apply(this,arguments)-m)),g,_=Math.min(Math.abs(h)/c,a.apply(this,arguments)),v=_*(h<0?-1:1),y;for(s=0;s<c;++s)(y=p[f[s]=s]=+e(o[s],s,o))>0&&(d+=y);for(t==null?n!=null&&f.sort(function(e,t){return n(o[e],o[t])}):f.sort(function(e,n){return t(p[e],p[n])}),s=0,u=d?(h-c*v)/d:0;s<c;++s,m=g)l=f[s],y=p[l],g=m+(y>0?y*u:0)+v,p[l]={data:o[l],index:s,value:y,startAngle:m,endAngle:g,padAngle:_};return p}return o.value=function(t){return arguments.length?(e=typeof t==`function`?t:X(+t),o):e},o.sortValues=function(e){return arguments.length?(t=e,n=null,o):t},o.sort=function(e){return arguments.length?(n=e,t=null,o):n},o.startAngle=function(e){return arguments.length?(r=typeof e==`function`?e:X(+e),o):r},o.endAngle=function(e){return arguments.length?(i=typeof e==`function`?e:X(+e),o):i},o.padAngle=function(e){return arguments.length?(a=typeof e==`function`?e:X(+e),o):a},o}function Rf(e,t,n){this.k=e,this.x=t,this.y=n}Rf.prototype={constructor:Rf,scale:function(e){return e===1?this:new Rf(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Rf(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return`translate(`+this.x+`,`+this.y+`) scale(`+this.k+`)`}};var zf=new Rf(1,0,0);Bf.prototype=Rf.prototype;function Bf(e){for(;!e.__zoom;)if(!(e=e.parentNode))return zf;return e.__zoom}var Vf={"#a9822f":`gold`,"#2b1f3a":`dark`,"#2f5d8a":`blue`,"#5b5266":`grey`,"#4a4256":`grey`,"#999999":`grey`,"#3c8a66":`green`,"#8e1a3c":`red`,"#a3243f":`red`,"#a8652a":`orange`,"#4a3a5c":`info`,"#5a4a6a":`info`,"#2f7a80":`teal`,"#6b3fa8":`purple`,"#2a1838":`centre`,"#1e3a5f":`dark`,"#333333":`dark`,"#6366f1":`blue`,"#22c55e":`green`,"#ef4444":`red`,"#3b82f6":`blue`,"#f97316":`orange`,"#a855f7":`purple`,"#fbbf24":`gold`},Hf={atlas:{gold:`#ff9f0a`,dark:`#3a4a63`,blue:`#0a84ff`,grey:`#8e8e93`,green:`#30b85a`,red:`#ff3b30`,orange:`#ff8a00`,info:`#5856d6`,teal:`#1aa7c0`,purple:`#af52de`,centre:`#1c2a40`},dossier:{gold:`#a87b22`,dark:`#3d2e1f`,blue:`#2c4a6e`,grey:`#7d715e`,green:`#4f6b3a`,red:`#7a1c2c`,orange:`#9a5a22`,info:`#5a4636`,teal:`#2f5d5a`,purple:`#5c3a5a`,centre:`#2a1f15`},crise:{gold:`#c98a1f`,dark:`#1a2130`,blue:`#2a6db5`,grey:`#4a5363`,green:`#23845e`,red:`#b8352d`,orange:`#b8631e`,info:`#2d3a50`,teal:`#2a7f86`,purple:`#6a4fa8`,centre:`#0d1119`}};function Q(e){if(e===void 0)return;let t=Vf[e.toLowerCase()];return t===void 0?e:(Hf[ze()]??Hf.atlas)[t]}var Uf=M(`images/BackIconWhite.svg`);function Wf(e,t){return typeof e.color==`function`?t?Q(e.color(t)):void 0:Q(e.color)}var Gf=class{constructor(){}},Kf=`[data-radial-click-through]`;function qf(e,t=null){let n=document.elementFromPoint(e.clientX,e.clientY);if(!n?.closest(Kf))return;let r=new MouseEvent(`click`,{bubbles:!0,cancelable:!0,clientX:e.clientX,clientY:e.clientY});r[qn]=!0,t===`touch`&&(r[Jn]=!0),n.dispatchEvent(r)}var Jf=class{constructor(e,t,n,r={}){this.eventBus=e,this.rootMenu=t,this.centerButtonElement=n,this.tooltipElement=null,this.tooltipStyleElement=null,this.isVisible=!1,this.lastPointerType=null,this.pressedSinceShown=!1,this.currentLevel=0,this.menuStack=[],this.currentMenuItems=[],this.centerButtonState=`default`,this.isTransitioning=!1,this.lastHideTime=0,this.reopenCooldownMs=300,this.anchorX=0,this.anchorY=0,this.menuGroups=new Map,this.menuPaths=new Map,this.menuIcons=new Map,this.selectedItemId=null,this.submenuOpenedBy=null,this.submenuHoverTimeout=null,this.backButtonHoverTimeout=null,this.originalCenterButtonIcon=``,this.defaultCenterButtonColor=`#2a1838`,this.params=null,this.onCloseView=()=>this.hideRadialMenu(),this.onLeaveLobby=()=>{this.destroy()},this.handleResize=()=>{this.isVisible&&this.clampAndSetMenuPositionForLevel(this.currentLevel)},this.config={menuSize:r.menuSize??190,submenuScale:r.submenuScale??1.5,centerButtonSize:r.centerButtonSize??30,iconSize:r.iconSize??32,centerIconSize:r.centerIconSize??48,disabledColor:r.disabledColor??`#4a4256`,menuTransitionDuration:r.menuTransitionDuration??120,mainMenuInnerRadius:r.mainMenuInnerRadius??40,centerButtonIcon:r.centerButtonIcon??``,maxNestedLevels:r.maxNestedLevels??3,innerRadiusIncrement:r.innerRadiusIncrement??20,tooltipStyle:r.tooltipStyle??``},this.originalCenterButtonIcon=this.config.centerButtonIcon,this.backIconSize=this.config.centerIconSize*.8,this.centerButtonColor=this.defaultCenterButtonColor,this.centerButtonIconSize=this.config.centerIconSize}init(){this.createMenuElement(),this.createTooltipElement(),this.eventBus.on(Kn,this.onCloseView),document.addEventListener(`leave-lobby`,this.onLeaveLobby)}destroy(){document.removeEventListener(`leave-lobby`,this.onLeaveLobby),window.removeEventListener(`resize`,this.handleResize),this.eventBus.off(Kn,this.onCloseView),this.isVisible=!1,this.menuElement?.remove(),this.tooltipElement?.remove(),this.tooltipStyleElement?.remove()}createMenuElement(){this.menuElement=fl(document.body).append(`div`).attr(`class`,`radial-menu-container`).style(`position`,`fixed`).style(`display`,`none`).style(`z-index`,`9999`).style(`touch-action`,`none`).style(`top`,`0`).style(`left`,`0`).style(`width`,`100vw`).style(`height`,`100vh`).on(`click`,e=>{this.hideRadialMenu(),qf(e,this.lastPointerType),this.lastPointerType=null}).on(`pointerdown`,e=>{this.lastPointerType=e.pointerType}).on(`pointercancel`,()=>{this.lastPointerType=null}).on(`contextmenu`,e=>{e.preventDefault(),this.hideRadialMenu()}),this.ignoreClicksFromBeforeShow(this.menuElement.node());let e=this.config.menuSize*this.config.submenuScale**(this.config.maxNestedLevels-1),t=this.menuElement.append(`svg`).attr(`width`,e).attr(`height`,e).style(`position`,`absolute`).style(`top`,`50%`).style(`left`,`50%`).style(`transform`,`translate(-50%, -50%)`).style(`pointer-events`,`all`).on(`click`,e=>this.hideRadialMenu()),n=t.append(`g`).attr(`class`,`menu-container`).attr(`transform`,`translate(${e/2},${e/2})`),r=t.append(`defs`).append(`filter`).attr(`id`,`glow`);r.append(`feGaussianBlur`).attr(`stdDeviation`,`2`).attr(`result`,`coloredBlur`);let i=r.append(`feMerge`);i.append(`feMergeNode`).attr(`in`,`coloredBlur`),i.append(`feMergeNode`).attr(`in`,`SourceGraphic`);let a=n.append(`g`).attr(`class`,`center-button`);a.append(`circle`).attr(`class`,`center-button-hitbox`).attr(`r`,this.config.centerButtonSize).attr(`fill`,`transparent`).style(`cursor`,`pointer`).on(`click`,e=>{e.stopPropagation(),this.handleCenterButtonClick()}).on(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),this.handleCenterButtonClick()}).on(`mouseover`,()=>this.onCenterButtonHover(!0)).on(`mouseout`,()=>this.onCenterButtonHover(!1)),a.append(`circle`).attr(`class`,`center-button-visible`).attr(`r`,this.config.centerButtonSize).attr(`fill`,Q(this.centerButtonColor)).style(`pointer-events`,`none`),a.append(`image`).attr(`class`,`center-button-icon`).attr(`xlink:href`,this.config.centerButtonIcon).attr(`width`,this.centerButtonIconSize).attr(`height`,this.centerButtonIconSize).attr(`x`,-this.centerButtonIconSize/2).attr(`y`,-this.centerButtonIconSize/2).style(`pointer-events`,`none`)}ignoreClicksFromBeforeShow(e){e.addEventListener(`pointerdown`,()=>{this.pressedSinceShown=!0},!0),e.addEventListener(`click`,e=>{this.pressedSinceShown||(e.stopImmediatePropagation(),e.preventDefault())},!0)}createTooltipElement(){this.tooltipElement=document.createElement(`div`),this.tooltipElement.className=`radial-tooltip`,this.tooltipElement.style.position=`absolute`,this.tooltipElement.style.pointerEvents=`none`,this.tooltipElement.style.background=`var(--da-surface-solid, rgba(12, 35, 64, 0.88))`,this.tooltipElement.style.color=`var(--da-ink, white)`,this.tooltipElement.style.fontFamily=`var(--da-font, inherit)`,this.tooltipElement.style.boxShadow=`var(--da-surface-shadow, none)`,this.tooltipElement.style.padding=`6px 10px`,this.tooltipElement.style.borderRadius=`var(--da-radius-sm, 6px)`,this.tooltipElement.style.fontSize=`12px`,this.tooltipElement.style.zIndex=`10000`,this.tooltipElement.style.maxWidth=`250px`,this.tooltipElement.style.display=`none`,document.body.appendChild(this.tooltipElement);let e=document.createElement(`style`);e.textContent=`
      .radial-tooltip .title {
        font-weight: bold;
        font-size: 16px;
        margin-bottom: 4px;
      }

      ${this.config.tooltipStyle}
    `,this.tooltipStyleElement=e,document.head.appendChild(e)}getInnerRadiusForLevel(e){return e===0?40:75}getOuterRadiusForLevel(e){let t=this.getInnerRadiusForLevel(e),n=55;return e!==0&&(n=65),t+n}renderMenuItems(e,t){let n=this.menuElement.select(`.menu-container`);n.selectAll(`.menu-level-${t}`).remove();let r=n.append(`g`).attr(`class`,`menu-level-${t}`);t===0?r.style(`opacity`,1).style(`transform`,`scale(1)`):r.style(`opacity`,0).style(`transform`,`scale(0.5)`),this.menuGroups.set(t,r);let i=-Math.PI/e.length,a=Lf().value(()=>1).padAngle(.03).startAngle(i).endAngle(2*Math.PI+i),o=this.getInnerRadiusForLevel(t),s=this.getOuterRadiusForLevel(t),c=Nf().innerRadius(o).outerRadius(s),l=r.selectAll(`.menu-item`).data(a(e)).enter().append(`g`).attr(`class`,`menu-item-group`);return this.renderPaths(l,c,t),this.setupEventHandlers(l,t),this.renderIconsAndText(l,c),this.setupAnimations(r),r}renderPaths(e,t,n){e.append(`path`).attr(`class`,`menu-item-path`).attr(`d`,t).attr(`fill`,e=>{let t=this.params===null||e.data.disabled(this.params),r=t?Q(this.config.disabledColor):Wf(e.data,this.params)??Q(`#1e3a5f`),i=t?.4:.92;return e.data.id===this.selectedItemId&&this.currentLevel>n?r:K(r)?.copy({opacity:i})?.toString()??r}).style(`stroke`,`var(--da-radial-line, rgb(241 220 166 / 0.28))`).attr(`stroke-width`,1.5).style(`cursor`,e=>this.params===null||e.data.disabled(this.params)?`not-allowed`:`pointer`).style(`opacity`,e=>this.params===null||e.data.disabled(this.params)?.5:1).style(`transition`,`filter ${this.config.menuTransitionDuration/2}ms, fill ${this.config.menuTransitionDuration/2}ms`).attr(`data-id`,e=>e.data.id),e.each(e=>{if(e.data.timerFraction&&this.params){let t=e.data.timerFraction(this.params),n=this.params===null||e.data.disabled(this.params),r=n?Q(this.config.disabledColor):Wf(e.data,this.params)??Q(`#1e3a5f`),i=n?.4:.92,a=K(r)?.copy({opacity:i})?.toString()??r,o=K(eu(r,`white`)(.4))?.copy({opacity:i})?.toString()??a,s=`timer-gradient-${e.data.id}`,c=this.menuElement.select(`defs`);c.select(`#${s}`).remove();let l=1-t,u=c.append(`linearGradient`).attr(`id`,s).attr(`x1`,0).attr(`y1`,0).attr(`x2`,0).attr(`y2`,1);u.append(`stop`).attr(`class`,`timer-stop-faded`).attr(`offset`,l).attr(`stop-color`,o),u.append(`stop`).attr(`class`,`timer-stop-normal`).attr(`offset`,l).attr(`stop-color`,a),fl(`path[data-id="${e.data.id}"]`).attr(`fill`,`url(#${s})`)}}),e.each(e=>{let t=e.data.id,r=fl(`path[data-id="${t}"]`);if(this.menuPaths.set(t,r),t===this.selectedItemId&&n===0&&this.currentLevel>0){r.attr(`filter`,`url(#glow)`);let t=this.params===null||e.data.disabled(this.params)?Q(this.config.disabledColor):Wf(e.data,this.params)??Q(`#1e3a5f`);r.attr(`fill`,t)}}),this.menuGroups.forEach((e,t)=>{t<this.currentLevel?e.selectAll(`path`).each(function(){fl(this).style(`pointer-events`,`none`)}):t===this.currentLevel&&e.selectAll(`path`).style(`pointer-events`,`auto`)})}setupEventHandlers(e,t){let n=(e,n)=>{let r=this.params===null||e.data.disabled(this.params);e.data.tooltipItems&&e.data.tooltipItems.length>0?this.showTooltip(e.data.tooltipItems):e.data.tooltipKeys&&e.data.tooltipKeys.length>0&&this.showTooltip(e.data.tooltipKeys),!(r||this.currentLevel>0&&this.currentLevel!==t)&&n.style(`filter`,`brightness(1.5)`)},r=(e,n)=>{let r=this.params===null||e.data.disabled(this.params);if(this.submenuHoverTimeout!==null&&(window.clearTimeout(this.submenuHoverTimeout),this.submenuHoverTimeout=null),this.hideTooltip(),r||this.currentLevel>0&&t===0&&e.data.id===this.selectedItemId)return;n.style(`filter`,null);let i=r?Q(this.config.disabledColor):Wf(e.data,this.params)??Q(`#333333`),a=r?.4:.92;e.data.timerFraction?n.attr(`fill`,`url(#timer-gradient-${e.data.id})`):n.attr(`fill`,K(i)?.copy({opacity:a})?.toString()??i)},i=(e,n)=>{if(n.stopPropagation(),this.params===null||e.data.disabled(this.params)||t!==this.currentLevel||this.isSecondClickOfOpening(t,n))return;this.eventBus.emit(new rn(`click`));let r=e.data.subMenu?.(this.params);r&&r.length>0?(this.selectedItemId=e.data.id,this.navigateToSubMenu(r),this.updateCenterButtonState(`back`),this.submenuOpenedBy={level:this.currentLevel,at:na(n)}):(e.data.action?.(this.params),this.isTransitioning=!1,this.hideRadialMenu())};function a(e){let t=document.querySelector(`.radial-tooltip`);t&&t.style.display!==`none`&&(t.style.left=e.pageX+10+`px`,t.style.top=e.pageY+10+`px`)}e.each(e=>{let t=e.data.id,o=fl(`path[data-id="${t}"]`);o.on(`mouseover`,function(){n(e,o)}),o.on(`mouseout`,function(){r(e,o)}),o.on(`mousemove`,function(e){a(e)}),o.on(`click`,function(t){i(e,t)}),o.on(`touchstart`,function(t){t.preventDefault(),t.stopPropagation(),i(e,t)})})}isItemDisabled(e){return this.params===null||this.params.game.inSpawnPhase()||e.disabled(this.params)}renderIconsAndText(e,t){e.append(`g`).attr(`class`,`menu-item-content`).style(`pointer-events`,`none`).attr(`data-id`,e=>e.data.id).attr(`data-cx`,e=>t.centroid(e)[0].toString()).attr(`data-cy`,e=>t.centroid(e)[1].toString()).each(e=>{let n=e.data.id,r=fl(`g[data-id="${n}"]`),i=this.isItemDisabled(e.data);if(e.data.renderType&&this.params){let n=this.getStateKeyByType(e.data.renderType,i,this.params);n&&r.attr(`data-prev-state`,n),e.data.renderType===`allyExtend`&&this.renderAllyExtendIcon(r.node(),t.centroid(e)[0],t.centroid(e)[1],this.config.iconSize,i,this.params,e.data.icon)}else if(e.data.text)r.append(`text`).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).attr(`x`,t.centroid(e)[0]).attr(`y`,t.centroid(e)[1]).attr(`fill`,`white`).attr(`font-size`,e.data.fontSize??`12px`).attr(`font-family`,`Arial, sans-serif`).style(`opacity`,i?.5:1).text(e.data.text);else{let n=r.append(`image`).attr(`xlink:href`,e.data.icon).attr(`width`,this.config.iconSize).attr(`height`,this.config.iconSize).attr(`x`,t.centroid(e)[0]-this.config.iconSize/2).attr(`y`,t.centroid(e)[1]-this.config.iconSize/2).attr(`opacity`,i?.5:1);if(re(e.data.icon).then(r=>{if(!r||r===1)return;let i=this.config.iconSize,a=this.config.iconSize,o=Math.round(i*r);r>1?i=o:a=o,n.attr(`width`,i).attr(`height`,a).attr(`x`,t.centroid(e)[0]-i/2).attr(`y`,t.centroid(e)[1]-a/2)}),this.params&&e.data.cooldown?.(this.params)){let n=Math.ceil(e.data.cooldown?.(this.params));r.append(`text`).attr(`class`,`cooldown-text`).text(n+`s`).attr(`fill`,`white`).attr(`opacity`,i?.5:1).attr(`font-size`,`14px`).attr(`font-weight`,`bold`).attr(`x`,t.centroid(e)[0]-this.config.iconSize/4).attr(`y`,t.centroid(e)[1]+this.config.iconSize/2+7)}}this.menuIcons.set(n,r)})}isSecondClickOfOpening(e,t){let n=this.submenuOpenedBy;return n?.level===e&&ra(n.at,t)}transitionMs(){return s()?0:this.config.menuTransitionDuration}setupAnimations(e){e.transition().duration(this.transitionMs()*.8).style(`opacity`,1).style(`transform`,`scale(1)`).on(`start`,()=>{this.isTransitioning=!0}).on(`end`,()=>{this.isTransitioning=!1})}navigateToSubMenu(e){this.isTransitioning=!0,this.menuStack.push(this.currentMenuItems),this.currentMenuItems=e,this.currentLevel++,this.clampAndSetMenuPositionForLevel(this.currentLevel),this.renderMenuItems(this.currentMenuItems,this.currentLevel),this.updateMenuGroupVisibility(),this.animatePreviousMenu()}updateMenuGroupVisibility(){this.updateMenuVisibility(`forward`)}updateMenuVisibility(e=`backward`){this.menuGroups.forEach((t,n)=>{n===this.currentLevel?(t.style(`display`,`block`),t.transition().duration(this.transitionMs()*.8).style(`transform`,`scale(1)`).style(`opacity`,1),t.selectAll(`path`).style(`pointer-events`,`auto`)):n===this.currentLevel-1&&this.currentLevel>0?(t.style(`display`,`block`),t.transition().duration(this.transitionMs()*.8).style(`transform`,`scale(${this.currentLevel===1?`0.65`:`0.5`})`).style(`opacity`,.8),e===`forward`&&t.selectAll(`path`).each(function(){fl(this).style(`pointer-events`,`none`)})):n!==this.currentLevel+1&&t.transition().duration(this.transitionMs()*.5).style(`transform`,`scale(0.5)`).style(`opacity`,0).on(`end`,function(){fl(this).style(`display`,`none`)})})}animatePreviousMenu(){this.menuElement.select(`.menu-container`).select(`.menu-level-${this.currentLevel-1}`).transition().duration(this.transitionMs()*.8).style(`transform`,`scale(${this.currentLevel===1?`0.65`:`0.5`})`).style(`opacity`,.8)}navigateBack(){this.menuStack.length!==0&&(this.isTransitioning=!0,this.updateMenuLevels(),this.clampAndSetMenuPositionForLevel(this.currentLevel),this.clearSelectedItemHoverState(),this.updateMenuVisibility(`backward`),this.animateMenuTransitions())}updateMenuLevels(){let e=this.menuStack.pop(),t=this.currentLevel-1;this.currentLevel=t,t===0&&(this.selectedItemId=null),this.currentMenuItems=e??[],this.currentLevel===0&&this.updateCenterButtonState(`default`)}clearSelectedItemHoverState(){if(this.selectedItemId){let e=this.menuPaths.get(this.selectedItemId);e&&e.attr(`filter`,null)}this.refresh()}animateMenuTransitions(){let e=this.menuElement.select(`.menu-container`),t=e.select(`.menu-level-${this.currentLevel+1}`),n=e.select(`.menu-level-${this.currentLevel}`);t.transition().duration(this.transitionMs()*.8).style(`transform`,`scale(0.5)`).style(`opacity`,0).on(`end`,function(){fl(this).remove()}),n.empty()?this.renderAndAnimateNewMenu():this.animateExistingMenu(n)}renderAndAnimateNewMenu(){this.renderMenuItems(this.currentMenuItems,this.currentLevel).style(`transform`,`scale(0.8)`).style(`opacity`,.3).transition().duration(this.transitionMs()*.8).style(`transform`,`scale(1)`).style(`opacity`,1).on(`end`,()=>{this.isTransitioning=!1})}animateExistingMenu(e){e.transition().duration(this.transitionMs()*.8).style(`transform`,`scale(1)`).style(`opacity`,1).on(`end`,()=>{this.isTransitioning=!1}),e.selectAll(`path`).style(`pointer-events`,`auto`)}showRadialMenu(e,t){this.isReopeningAllowed()&&(this.resetMenu(),this.isTransitioning=!1,this.selectedItemId=null,this.anchorX=e,this.anchorY=t,this.menuElement.style(`display`,`block`),this.clampAndSetMenuPositionForLevel(this.currentLevel),this.isVisible=!0,this.pressedSinceShown=!1,this.renderMenuItems(this.currentMenuItems,this.currentLevel),this.onCenterButtonHover(!0,!1),window.addEventListener(`resize`,this.handleResize))}hideRadialMenu(){this.isVisible&&(this.isTransitioning=!1,this.menuElement.style(`display`,`none`),this.isVisible=!1,this.selectedItemId=null,this.hideTooltip(),this.resetMenu(),this.isTransitioning=!1,this.menuGroups.clear(),this.menuPaths.clear(),this.menuIcons.clear(),this.lastHideTime=Date.now(),window.removeEventListener(`resize`,this.handleResize),this.eventBus.emit(new Gf))}handleCenterButtonClick(){if(this.centerButtonState==="default"){this.params&&this.isCenterButtonEnabled()&&this.centerButtonElement?.action(this.params);return}if(this.centerButtonState===`back`){this.navigateBack();return}}disableAllButtons(){this.updateCenterButtonState(`default`),this.refresh()}updateCenterButtonState(e){if(this.centerButtonState=e,e===`back`){let e=this.config.centerButtonSize*.8;this.menuElement.select(`.center-button-hitbox`).transition().duration(0).attr(`r`,e),this.menuElement.select(`.center-button-visible`).transition().duration(0).attr(`r`,e),this.menuElement.select(`.center-button-icon`).attr(`xlink:href`,Uf).attr(`width`,this.backIconSize).attr(`height`,this.backIconSize).attr(`x`,-this.backIconSize/2).attr(`y`,-this.backIconSize/2)}e==="default"&&(this.menuElement.select(`.center-button-hitbox`).transition().duration(0).attr(`r`,this.config.centerButtonSize),this.menuElement.select(`.center-button-visible`).transition().duration(0).attr(`r`,this.config.centerButtonSize),this.menuElement.select(`.center-button-icon`).attr(`xlink:href`,this.originalCenterButtonIcon).attr(`width`,this.centerButtonIconSize).attr(`height`,this.centerButtonIconSize).attr(`x`,-this.centerButtonIconSize/2).attr(`y`,-this.centerButtonIconSize/2));let t=this.menuElement.select(`.center-button`),n=this.isCenterButtonEnabled();t.select(`.center-button-hitbox`).style(`cursor`,n?`pointer`:`not-allowed`);let r=e===`back`?this.defaultCenterButtonColor:this.centerButtonColor;t.select(`.center-button-visible`).attr(`fill`,Q(n?r:`#999999`)),t.select(`.center-button-icon`).style(`opacity`,n?1:.5)}isCenterButtonEnabled(){return this.currentLevel>0?!0:this.params&&this.centerButtonElement?!this.centerButtonElement.disabled(this.params):!1}onCenterButtonHover(e,t=!s()){if(!this.isCenterButtonEnabled())return;let n=this.config.centerButtonSize*(e?1.2:1),r=this.menuElement.selectAll(`.center-button-hitbox, .center-button-visible`);t?r.transition().duration(200).attr(`r`,n):r.interrupt().attr(`r`,n)}isMenuVisible(){return this.isVisible}getCurrentLevel(){return this.currentLevel}setParams(e){this.params=e}getDefaultCenterIconSize(){return this.config.centerIconSize}setCenterButtonAppearance(e,t,n){this.originalCenterButtonIcon=e,this.centerButtonColor=t??this.defaultCenterButtonColor,this.centerButtonIconSize=n??this.config.centerIconSize,this.menuElement&&(this.menuElement.select(`.center-button-icon`).attr(`xlink:href`,e).attr(`width`,this.centerButtonIconSize).attr(`height`,this.centerButtonIconSize).attr(`x`,-this.centerButtonIconSize/2).attr(`y`,-this.centerButtonIconSize/2),this.menuElement.select(`.center-button-visible`).attr(`fill`,Q(this.isCenterButtonEnabled()?this.centerButtonColor:`#999999`)),this.updateCenterButtonState(this.centerButtonState))}findMenuItem(e){return this.currentMenuItems.find(t=>t.id===e)}resetMenu(){this.currentLevel=0,this.menuStack=[],this.submenuOpenedBy=null,this.currentMenuItems=this.rootMenu.subMenu(this.params),this.menuGroups.clear(),this.menuPaths.clear(),this.menuIcons.clear();let e=this.menuElement?.select(`.menu-container`);e&&e.selectAll(`[class^='menu-level-']`).remove(),this.updateCenterButtonState(`default`),this.submenuHoverTimeout!==null&&(window.clearTimeout(this.submenuHoverTimeout),this.submenuHoverTimeout=null),this.backButtonHoverTimeout!==null&&(window.clearTimeout(this.backButtonHoverTimeout),this.backButtonHoverTimeout=null)}refreshMenu(){this.isVisible&&this.renderMenuItems(this.currentMenuItems,this.currentLevel)}refresh(){!this.isVisible||!this.params||(this.menuPaths.forEach((e,t)=>{let n=this.findMenuItem(t);if(n){let r=this.isItemDisabled(n),i=r?Q(this.config.disabledColor):Wf(n,this.params)??Q(`#333333`),a=r?.4:.92;n.timerFraction||e.attr(`fill`,K(i)?.copy({opacity:a})?.toString()??i),e.style(`opacity`,r?.5:1),e.style(`cursor`,r?`not-allowed`:`pointer`);let o=this.menuIcons.get(t);if(o){if(n.renderType===`allyExtend`&&this.params)this.refreshAllyExtendIcon(n,r,o);else{let e=o.select(`text`);e.empty()||e.style(`opacity`,r?.5:1);let t=o.select(`image`);t.empty()||t.attr(`opacity`,r?.5:1);let i=o.select(`.cooldown-text`);if(this.params&&!i.empty()&&n.cooldown){let e=Math.ceil(n.cooldown(this.params));e<=0?i.remove():i.text(e+`s`)}}this.maybeUpdateTimerGradient(n,i,a)}}}),this.updateCenterButtonState(this.centerButtonState))}refreshAllyExtendIcon(e,t,n){if(e.renderType!==`allyExtend`||!this.params)return;let r=this.getStateKeyByType(e.renderType,t,this.params),i=n.attr(`data-prev-state`);if(!(r&&r===i)){let i=parseFloat(n.attr(`data-cx`)||`0`),a=parseFloat(n.attr(`data-cy`)||`0`);r?n.attr(`data-prev-state`,r):n.selectAll(`*`).remove(),this.renderAllyExtendIcon(n.node(),i,a,this.config.iconSize,t,this.params,e.icon,!0)}}maybeUpdateTimerGradient(e,t,n){if(!e.timerFraction||!this.params)return;let r=e.timerFraction(this.params),i=this.menuElement.select(`#timer-gradient-${e.id}`);if(!i.empty()){let e=1-r,a=K(t)?.copy({opacity:n})?.toString()??t,o=K(eu(t,`white`)(.4))?.copy({opacity:n})?.toString()??a;i.select(`.timer-stop-faded`).attr(`offset`,e).attr(`stop-color`,o),i.select(`.timer-stop-normal`).attr(`offset`,e).attr(`stop-color`,a)}}getStateKeyByType(e,t,n){switch(e){case`allyExtend`:return this.getAllyExtendStateKey(t,n);default:return null}}getAllyExtendStateKey(e,t){let n=t.playerActions?.interaction;return`${e}:${n?.allianceInfo?.myPlayerAgreedToExtend??!1}:${n?.allianceInfo?.otherAgreedToExtend??!1}`}renderAllyExtendIcon(e,t,n,r,i,a,o,c){if(c)for(;e.firstChild;)e.removeChild(e.firstChild);let l=a.playerActions?.interaction,u=l?.allianceInfo?.myPlayerAgreedToExtend??!1,d=l?.allianceInfo?.otherAgreedToExtend??!1,f=`http://www.w3.org/2000/svg`,p=r*.8,m=o??``,h=e=>{if(s()){e.setAttribute(`opacity`,i?`0.25`:`0.5`);return}let t=document.createElementNS(f,`animate`);t.setAttribute(`attributeName`,`opacity`),t.setAttribute(`values`,i?`0.5;0.1;0.5`:`1;0.2;1`),t.setAttribute(`dur`,`1.5s`),t.setAttribute(`repeatCount`,`indefinite`),e.appendChild(t)};re(m).then(r=>{let a=p*(r??1),o=a*2+2,s=document.createElementNS(f,`image`);s.setAttribute(`href`,m),s.setAttribute(`width`,a.toString()),s.setAttribute(`height`,p.toString()),s.setAttribute(`x`,(t-o/2).toString()),s.setAttribute(`y`,(n-p/2).toString()),s.setAttribute(`opacity`,i?`0.5`:`1`),u||h(s),e.appendChild(s);let c=document.createElementNS(f,`image`);c.setAttribute(`href`,m),c.setAttribute(`width`,a.toString()),c.setAttribute(`height`,p.toString()),c.setAttribute(`x`,(t-o/2+a+2).toString()),c.setAttribute(`y`,(n-p/2).toString()),c.setAttribute(`opacity`,i?`0.5`:`1`),d||h(c),e.appendChild(c)})}isReopeningAllowed(){return Date.now()-this.lastHideTime>=this.reopenCooldownMs}showTooltip(e){if(this.tooltipElement){this.tooltipElement.innerHTML=``;for(let t of e){let e=document.createElement(`div`);e.className=t.className,`key`in t?e.textContent=N(t.key,t.params):e.textContent=t.text,this.tooltipElement.appendChild(e)}this.tooltipElement.style.display=`block`}}hideTooltip(){this.tooltipElement&&(this.tooltipElement.style.display=`none`)}clampAndSetMenuPositionForLevel(e){let t=this.getOuterRadiusForLevel(e),n=Math.max(t,this.config.centerButtonSize)+10,r=window.innerWidth,i=window.innerHeight,a=2*n>r?r/2:Math.min(Math.max(this.anchorX,n),r-n),o=2*n>i?i/2:Math.min(Math.max(this.anchorY,n),i-n);this.menuElement.select(`svg`).style(`top`,`${o}px`).style(`left`,`${a}px`)}},Yf=M(`images/AllianceRequestBlackIcon.svg`),Xf=M(`images/AllianceRequestWhiteIcon.svg`),Zf=M(`images/CrownIcon.svg`),Qf=M(`images/DisconnectedIcon.svg`),$f=M(`images/EmbargoBlackIcon.svg`),ep=M(`images/EmbargoWhiteIcon.svg`),tp=M(`images/NukeIconRed.svg`),np=M(`images/NukeIconWhite.svg`),rp=M(`images/TargetIcon.svg`),ip=M(`images/DoomsdayClockSkull.svg`),ap=`doomsday-clock`,op=`crown`,sp=`disconnected`,cp=`alliance-request`,lp=`target`,up=`emoji`,dp=`embargo`,fp=`nuke`,pp=`image`,mp=`emoji`;function hp(e){let t=e.playerViews().sort((e,t)=>t.numTilesOwned()-e.numTilesOwned());return t.length>0?t[0]:null}function gp(e){let{game:t,player:n,firstPlace:r,darkMode:i,transitiveTargets:a}=e,o=t.myPlayer(),s=i??!1,c=[];if(n===r){let e=n.cosmetics.crown?.url;c.push({id:op,kind:pp,src:e?M(e):Zf})}if(n.inDoomsdayClock()&&c.push({id:ap,kind:pp,src:ip}),n.isDisconnected()&&c.push({id:sp,kind:pp,src:Qf}),o!==null&&n.isRequestingAllianceWith(o)){let e=s?Yf:Xf;c.push({id:cp,kind:pp,src:e})}(a??o?.transitiveTargets()??[]).includes(n)&&c.push({id:lp,kind:pp,src:rp,center:!0});let l=n.outgoingEmojis().find(e=>e.recipientID===`AllPlayers`||e.recipientID===o?.smallID());if(l&&c.push({id:up,kind:mp,text:l.message}),o?.hasEmbargo(n)){let e=s?$f:ep;c.push({id:dp,kind:pp,src:e})}if(!o||n.id()!==o.id()){let e=!1,r=!1,i=n.units(...D.types);for(let n of i)if(n.isActive()){e=!0;let i=n.targetTile(),a=i?t.owner(i):void 0;if(o&&a?.isPlayer()&&a.id()===o.id()){r=!0;break}}if(e){let e=r?tp:np;c.push({id:fp,kind:pp,src:e})}}return c}var _p={[c.Hostile]:{color:`#ef4444`,eyeCy:7.5,mouth:`M5 12 Q8 9 11 12`,brows:[`M4 5.5 L6.5 7`,`M12 5.5 L9.5 7`]},[c.Distrustful]:{color:`#f97316`,eyeCy:6.8,mouth:`M5.5 11 Q8 9.2 10.5 11`},[c.Friendly]:{color:`#22c55e`,eyeCy:6.5,mouth:`M5 10 Q8 13 11 10`}},vp=class extends o{constructor(...e){super(...e),this.relation=c.Neutral}createRenderRoot(){return this}render(){let e=_p[this.relation];if(!e)return S``;let{color:t,eyeCy:n,mouth:r,brows:i}=e;return S`<svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      style="flex-shrink:0"
      aria-hidden="true"
    >
      <circle
        cx="8"
        cy="8"
        r="6.5"
        stroke="${t}"
        stroke-width="1.4"
        fill="none"
      />
      ${i?.map(e=>S`<path
            d="${e}"
            stroke="${t}"
            stroke-width="1.4"
            stroke-linecap="round"
          />`)}
      <circle cx="5.8" cy="${n}" r="0.9" fill="${t}" />
      <circle cx="10.2" cy="${n}" r="0.9" fill="${t}" />
      <path
        d="${r}"
        stroke="${t}"
        stroke-width="1.4"
        fill="none"
        stroke-linecap="round"
      />
    </svg>`}};P([Ge({type:Number})],vp.prototype,`relation`,void 0),vp=P([E(`relation-smiley`)],vp);var yp,bp=M(`images/SoldierIconAquarius.svg`),xp=M(`images/AllianceIcon.svg`),Sp={atWar:`is-bad`,vengeful:`is-bad`,watching:`is-warn`,afraid:`is-good`,tired:`is-good`,calm:``},Cp=M(`images/TraitorIcon.svg`),wp=M(`images/BattleshipIconWhite.svg`),Tp=M(`images/EmojiIconWhite.svg`),Ep=M(`images/ChatIconWhite.svg`),Dp=M(`images/AllianceIconWhite.svg`),Op=M(`images/TraitorIconWhite.svg`),kp=M(`images/TargetIconWhite.svg`),Ap=M(`images/BoatIconWhite.svg`),jp=M(`images/CityIconWhite.svg`),Mp=M(`images/FactoryIconWhite.svg`),Np=M(`images/GoldCoinIcon.svg`),Pp=M(`images/MissileSiloIconWhite.svg`),Fp=M(`images/PortIcon.svg`),Ip=M(`images/SamLauncherIconWhite.svg`),Lp=M(`images/SoldierIcon.svg`);function Rp(e,t,n){let r=n.x(t),i=n.y(t),a=e.x-r,o=e.y-i;return Math.sqrt(a*a+o*o)}function zp(e,t){return(n,r)=>Rp(e,n.tile(),t)-Rp(e,r.tile(),t)}var Bp=[x.Warship,x.AircraftCarrier,x.Submarine,x.TradeShip,x.TransportShip],Vp=[...Bp,x.FighterJet,x.CargoPlane,x.TransportPlane,x.Army],Hp={[x.Warship]:`warship`,[x.AircraftCarrier]:`aircraft_carrier`,[x.Submarine]:`submarine`,[x.TradeShip]:`trade_ship`,[x.TransportShip]:`boat`,[x.FighterJet]:`fighter_jet`,[x.CargoPlane]:`cargo_plane`,[x.TransportPlane]:`transport_plane`,[x.Army]:`army`},Up={[x.Warship]:`warship`,[x.AircraftCarrier]:`carrier`,[x.Submarine]:`submarine`,[x.TradeShip]:`trade-ship`,[x.TransportShip]:`boat`,[x.FighterJet]:`airport`,[x.CargoPlane]:`airport`,[x.TransportPlane]:`airlift`,[x.Army]:`army`},$=yp=class extends o{constructor(...e){super(...e),this.player=null,this.tile=null,this.playerActions=null,this.playerActionsFor=null,this.playerActionsFetchedAt=0,this.playerActionsVersion=0,this.playerProfile=null,this.playerProfileFor=null,this.playerProfileAt=0,this.unit=null,this._isInfoVisible=!1,this.spawnBarVisible=!1,this.immunityBarVisible=!1,this._isActive=!1,this.troopGlide=new Uo,this.troopBarPlayer=null,this.userSettings=new Se,this.lastMouseUpdate=0,this.anchor=null,this.anchorKey=null,this.initGeneration=0,this.eventUnsubscribers=[],this.pointerOnPanel=!1,this.onPanelEnter=()=>this.pointerOnPanel=!0,this.onPanelLeave=()=>this.pointerOnPanel=!1,this.cursor={x:0,y:0},this.followAt={x:0,y:0},this.followSnap=!0,this.followRaf=0,this.followLast=0,this.followTrail=null,this.lastFollowContent=null,this.followStep=e=>{if(this.followRaf=0,!this.isConnected)return;let t=this.querySelector(`.sov-hc`),n=t?.firstElementChild;if(!t||!n)return;if(!this._isInfoVisible){this.followSnap=!0;return}let r=t.currentCSSZoom??1,i=n.offsetWidth*r,a=n.offsetHeight*r,{x:o,y:s}=this.cursor,c=o+22;c+i>innerWidth-12&&(c=o-22-i);let l=s+22;if(l+a>innerHeight-110&&(l=s-22-a),c=Math.max(12,Math.min(innerWidth-12-i,c)),l=Math.max(76,Math.min(innerHeight-12-a,l)),this.followSnap)this.followAt={x:c,y:l},this.followSnap=!1;else{let t=Math.min(64,Math.max(0,e-this.followLast)),n=1-Math.exp(-t/55);this.followAt={x:this.followAt.x+(c-this.followAt.x)*n,y:this.followAt.y+(l-this.followAt.y)*n}}this.followLast=e,t.style.transform=`translate3d(${(this.followAt.x/r).toFixed(1)}px, ${(this.followAt.y/r).toFixed(1)}px, 0)`,(Math.abs(c-this.followAt.x)>.3||Math.abs(l-this.followAt.y)>.3)&&(this.followRaf=requestAnimationFrame(this.followStep))},this.terrainNote=null,this.onArtLoaded=()=>this.requestUpdate(),this.catalogueRequest=new an(()=>k(),()=>this.requestUpdate()),this.onTroopGlideEnd=e=>{e.target.hasAttribute(`data-troop-fill`)&&this.troopGlide.check(this.troopFills(),{ended:!0})&&this.requestUpdate()}}showShortcutButtons(){return window.innerWidth>=1200&&!g.isTouch&&!this.game.config().isReplay()}get barOffset(){return(this.spawnBarVisible?7:0)+(this.immunityBarVisible?7:0)}onBus(e,t){let n=this.eventBus;n?.on(e,t),this.eventUnsubscribers.push(()=>n?.off?.(e,t))}unsubscribeBus(){for(let e of this.eventUnsubscribers)e();this.eventUnsubscribers=[]}init(){this.unsubscribeBus();let e=++this.initGeneration;this.onBus(Vn,e=>this.onMouseEvent(e)),this.onBus(Hn,e=>{yp.followMode()?this.hide():this.maybeShow(e.x,e.y)}),this.onBus(Rn,e=>this.maybeShow(e.x,e.y)),this.onBus(Gf,()=>this.hide());let t=e=>{e.relatedTarget===null&&this.hide()},n=()=>this.hide();return document.addEventListener(`mouseout`,t),window.addEventListener(`blur`,n),this.eventUnsubscribers.push(()=>{document.removeEventListener(`mouseout`,t),window.removeEventListener(`blur`,n)}),this.onBus(Jo,e=>{this.spawnBarVisible=e.visible}),this.onBus(Ko,e=>{this.immunityBarVisible=e.visible}),this.onBus(Tr,e=>this.markActionTaken(e.tile,`requestAlliance`)),this.onBus(Er,e=>this.markActionTaken(e.tile,`breakAlliance`)),this.onBus(Dr,e=>this.markActionTaken(e.tile,`target`)),this._isActive=!0,()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.unsubscribeBus(),this.playerActionsVersion++,this.playerActionsFor=null,this.pointerOnPanel=!1,this.spawnBarVisible=!1,this.immunityBarVisible=!1,this.player=null,this.tile=null,this.playerActions=null,this.playerProfile=null,this.playerProfileFor=null,this.unit=null,this._isInfoVisible=!1,this._isActive=!1,this.requestUpdate()}markActionTaken(e,t){let n=this.playerActions;!n||n.player!==this.player||(e===void 0?this._isInfoVisible&&!this.pointerOnPanel:e===this.tile)&&(this.playerActionsVersion++,this.playerActionsFetchedAt=Date.now(),this.playerActions={...n,[t]:!1})}onMouseEvent(e){if(yp.followMode()){this.onFollowMove(e.x,e.y);return}if(this.pointerOnPanel)return;let t=Date.now();t-this.lastMouseUpdate<100||(this.lastMouseUpdate=t,this.maybeShow(e.x,e.y))}static followMode(){return yp.wide()&&!g.isTouch&&matchMedia(`(pointer: fine)`).matches}static overMap(e,t){let n=document.elementFromPoint(e,t);return n===null||n.id===`game-input-overlay`||n instanceof HTMLCanvasElement}onFollowMove(e,t){if(this.cursor={x:e,y:t},!yp.overMap(e,t)){this.followTrail!==null&&clearTimeout(this.followTrail),this.followTrail=null,this._isInfoVisible&&this.hide();return}this.kickFollow();let n=Date.now(),r=60-(n-this.lastMouseUpdate);if(r>0){this.followTrail??=window.setTimeout(()=>{this.followTrail=null,this.lastMouseUpdate=Date.now(),yp.overMap(this.cursor.x,this.cursor.y)&&this.maybeShow(this.cursor.x,this.cursor.y)},r);return}this.lastMouseUpdate=n,this.maybeShow(e,t)}kickFollow(){this.followRaf===0&&(this.followLast=performance.now(),this.followRaf=requestAnimationFrame(this.followStep))}hide(){this.pointerOnPanel=!1,this.setVisible(!1),this.unit=null,this.player=null,this.terrainNote=null}terrainNoteAt(e){if(!this.game.isLand(e))return null;let t=ot(this.game,e,this.game.config().resourceRegions()),n=this.game.terrainType(e);return t&&n===i.Mountain?`terrain_note.frozen_mountains`:t?`terrain_note.frozen`:n===i.Mountain?`terrain_note.mountains`:n===i.Highland?`terrain_note.highland`:null}hiddenSub(e){if(e.type()!==x.Submarine||e.targetable())return!1;let t=this.game.myPlayer();return t===null||e.owner()!==t&&!t.isFriendly(e.owner())}maybeShow(e,t){let n=this._isInfoVisible?this.targetKey():null;n===null&&(this.followSnap=!0),this.hide(),this.placeAt(e,t,n);let r=this.transform.screenToWorldCoordinates(e,t);if(!this.game.isValidCoord(r.x,r.y))return;let i=this.game.ref(r.x,r.y);if(!i)return;let a=this.game.owner(i);this.terrainNote=this.terrainNoteAt(i);let o=Math.max(1.5,18/Math.max(this.transform.scale,.001)),s=this.game.units(...Vp).filter(e=>e.isActive()&&!this.hiddenSub(e)&&Rp(r,e.tile(),this.game)<o).sort(zp(r,this.game));if(s.length>0){this.unit=s[0],this.setVisible(!0);return}if(a&&a.isPlayer())this.player=a,this.tile=i,(this.playerProfileFor!==this.player||Date.now()-this.playerProfileAt>400)&&this.fetchProfile(this.player),this.refreshPlayerActions(this.player,i),this.setVisible(!0);else if(this.game.isLand(i))this.terrainNote!==null&&this.setVisible(!0);else{let e=this.game.units(...Bp).filter(e=>!this.hiddenSub(e)&&Rp(r,e.tile(),this.game)<50).sort(zp(r,this.game));e.length>0&&(this.unit=e[0],this.setVisible(!0))}}refreshPlayerActions(e,t){let n=this.game.myPlayer();if(!n||e===n||!this.showShortcutButtons())return;if(this.game.inSpawnPhase()||this.game.owner(t)!==e){this.playerActionsVersion++,this.playerActionsFor=null,this.playerActions=null;return}let r=Date.now();if(this.playerActionsFor===e&&r-this.playerActionsFetchedAt<1e3)return;this.playerActionsFor=e,this.playerActionsFetchedAt=r;let i=++this.playerActionsVersion;n.actions(t,[x.TransportShip]).then(t=>{if(i!==this.playerActionsVersion)return;let n=t.interaction;this.playerActions={player:e,requestAlliance:n?.canSendAllianceRequest??!1,breakAlliance:n?.canBreakAlliance??!1,target:n?.canTarget??!1,boat:t.buildableUnits.some(e=>e.type===x.TransportShip&&e.canBuild!==!1)}}).catch(e=>{console.warn(`Failed to check player actions:`,e)})}fetchProfile(e){this.playerProfileAt=Date.now(),e.profile().then(t=>{!this._isActive||this.player!==e||(this.playerProfile=t,this.playerProfileFor=e)})}nationStance(e){let t=this.game.myPlayer();if(!t||e===t||e.type()!==F.Nation)return null;let n=this.playerProfileFor===e?this.playerProfile?.stance:void 0;return n===void 0?null:{mood:n.moods[t.smallID()]??`calm`,temperament:n.temperament}}tick(){if(this._isInfoVisible&&this.player?.isAlive?.()===!1){this.hide();return}this._isInfoVisible&&this.player?.type()===F.Nation&&Date.now()-this.playerProfileAt>1e3&&this.fetchProfile(this.player),this._isInfoVisible&&this.player&&this.tile!==null&&this.refreshPlayerActions(this.player,this.tile),this.requestUpdate()}setVisible(e){this._isInfoVisible=e,this.requestUpdate(),e&&yp.followMode()&&this.kickFollow()}targetKey(){return this.unit===null?this.player===null?this.terrainNote===null?null:`t${this.terrainNote}`:`p${this.player.smallID()}`:`u${this.unit.id()}`}placeAt(e,t,n){queueMicrotask(()=>{if(!this._isInfoVisible)return;let r=this.targetKey(),i=this.anchor!==null&&Math.hypot(e-this.anchor.x,t-this.anchor.y)>320;(r!==n||this.anchor===null||i)&&(this.anchor={x:e,y:t},this.anchorKey=r,this.requestUpdate())})}static wide(){return typeof matchMedia==`function`&&matchMedia(`(min-width: 64rem)`).matches}positionCard(){let e=this.firstElementChild;if(e===null||e.classList.contains(`sov-hc`))return;if(!yp.wide()||this.anchor===null){e.style.removeProperty(`left`),e.style.removeProperty(`top`);return}let t=e.currentCSSZoom??1,n=e.offsetWidth*t,r=e.offsetHeight*t,{x:i,y:a}=this.anchor,o=i+18;o+n>innerWidth-8&&(o=Math.max(8,i-18-n));let s=a+18;s+r>innerHeight-170&&(s=Math.max(64,a-18-r)),e.style.left=`${o/t}px`,e.style.top=`${s/t}px`}getPlayerNameColor(e){return e?`text-green-500`:`text-white`}getRelationSmiley(e,t){if(!t||t===e||e.type()!==F.Nation)return``;let n=this.nationStance(e);if(n!==null)return S`<span
        class="sov-mood-word is-${n.mood} text-xs font-sans font-semibold whitespace-nowrap shrink-0"
        title=${N(`sovnation.stance.why_${n.mood}`)}
        >${N(`sovnation.stance.mood_${n.mood}`)}</span
      >`;let r=this.playerProfile?.relations[t.smallID()]??c.Neutral;return r===c.Neutral?``:S`<relation-smiley .relation=${r}></relation-smiley>`}getRelationName(e){switch(e){case c.Hostile:return N(`relation.hostile`);case c.Distrustful:return N(`relation.distrustful`);case c.Neutral:return N(`relation.neutral`);case c.Friendly:return N(`relation.friendly`);default:return N(`relation.default`)}}displayUnitCount(e,t,n){if(this.game.config().isUnitDisabled(t))return``;let r=e.totalUnitLevels(t);return r===0?``:S`<div
      class="flex items-center justify-center gap-0.5 lg:gap-1 p-0.5 lg:p-1 border rounded-md border-gray-500 text-[10px] lg:text-xs w-9 lg:w-12 h-6 lg:h-7"
      translate="no"
    >
      <img src=${n} class="w-3 h-3 lg:w-4 lg:h-4 object-contain shrink-0" />
      <span>${r}</span>
    </div>`}allianceExpirationText(e){let{expiresAt:t}=e,n=t-this.game.ticks();if(Sn(n))return``;let r=0;return n>0&&(r=Math.max(0,Math.floor(n/10))),Le(r)}renderPlayerNameIcons(e){return e.length===0?S``:S`<span class="flex items-center gap-1 shrink-0">
      ${e.map(e=>e.kind===`emoji`&&e.text?S`<span class="h-4 w-4 font-mono text-sm shrink-0" translate="no"
              >${e.text}</span
            >`:e.kind===`image`&&e.src?S`<img src=${e.src} alt="" class="w-4 h-4 shrink-0" />`:S``)}
    </span>`}getNameFontSize(e){let{nameLength:t,iconCount:n,hasFlag:r,hasBetrayal:i,hasAlliance:a,typeAndTeamLen:o}=e,s={perIcon:2,icon:.5,flag:3.5,betrayal:4.2,alliance:6.7,allianceWrapped:3.9},c={perIcon:2.2,icon:.5,flag:4.2,betrayal:4.6,alliance:8.6,allianceWrapped:4.8},l=window.innerWidth,u=l>=1024,d=u?s:c,f=(u?12/18*o+8/10.8:12/14*o+4/8.4)+n*d.perIcon+(n?d.icon:0)+(r?d.flag:0)+(i?d.betrayal:0),p;p=l<640?28.1+(Math.max(360,l)-360)*.119:l<768?44.8:l<1024?41:31.1;let m=!1,h=a?d.alliance:0,g=(p-(f+h))/t;a&&g<.85&&(m=!0,h=d.allianceWrapped,g=(p-(f+h))/t);let _=u?`lg`:`sm`;return{fontSize:`clamp(var(--text-${_}) * .65, var(--text-${_}) * ${g.toFixed(3)}, var(--text-${_}))`,isAllianceWrapped:m}}renderShortcutButton(e,t,n,r){let i=n?p(n):``;return S`<button
      class="relative flex items-center justify-center size-6.5 border rounded-md border-gray-500 hover:bg-white/10 cursor-pointer"
      title=${t}
      @click=${e=>{e.stopPropagation(),r(),this.hide()}}
    >
      <img src=${e} alt="" class="size-5 object-contain" />
      ${i?S`<span
              class="pointer-events-none absolute -bottom-1 -right-1 px-0.5 rounded-sm bg-gray-800 text-[9px] leading-tight font-mono text-gray-300"
              translate="no"
              >${i}</span
            >`:``}
    </button>`}renderPlayerInfo(e){let t=this.game.myPlayer(),n=t?.isFriendly(e),r=t?.isAlliedWith(e),i=e.getTraitorRemainingTicks(),a=null,o=null,s=hp(this.game),c=gp({game:this.game,player:e,firstPlace:s}),l=this.game.config().maxTroops(e),u=e.outgoingAttacks().map(e=>e.troops).reduce((e,t)=>e+t,0),d=e.troops(),f=``;switch(e.type()){case F.Bot:f=N(`player_type.bot`);break;case F.Nation:f=N(`player_type.nation`);break;case F.Human:f=N(`player_type.player`);break}let p=this.game.teamClanTag(e.team()),m=w(e.team(),p),h=f.length,_=m!==``&&e.type()!==F.Bot?(p??m).length+2:0,v=Math.max(h,_),{fontSize:y,isAllianceWrapped:b}=this.getNameFontSize({nameLength:e.displayName().length,iconCount:c.length,hasFlag:!!e.cosmetics.flag,hasBetrayal:i>0,hasAlliance:r??!1,typeAndTeamLen:v});if(r){let n=t?.alliances().find(t=>t.other===e.id());n!==void 0&&(a=b?S`<div
              class="${i===0?`ml-auto`:``} flex flex-col items-center gap-0 text-xs font-bold leading-none shrink-0"
            >
              <img
                src=${xp}
                width="14"
                height="14"
                class="shrink-0"
              />
              <span class="text-[10px] leading-tight"
                >${this.allianceExpirationText(n)}</span
              >
            </div>`:S`<div
              class="${i===0?`ml-auto`:``} flex items-center mr-0 gap-1 text-xs font-bold leading-tight shrink-0"
            >
              <img
                src=${xp}
                width="18"
                height="18"
                class="shrink-0"
              />
              <span>${this.allianceExpirationText(n)}</span>
            </div>`)}i>0&&(o=S`<span class="flex ml-auto items-center shrink-0 "
        ><img src=${Cp} alt="" class="w-4 h-4 shrink-0" />
        <span
          class="text-sm text-red-900 
          drop-shadow-[-.2px_-.2px_.8px_rgba(0,0,0,.7),.2px_.2px_.8px_rgba(0,0,0,.7)]"
        >
          ${Le(Math.floor(i/10))} </span
        ><span></span
      ></span>`);let C=this.userSettings.keybinds(g.isMac),T=this.cardBackdropFor(e);return S`
      <div
        class="flex items-start gap-1 lg:gap-2 lg:flex-wrap p-1 lg:p-1.5${T===void 0?``:` sm:[background-image:var(--card-backdrop)] bg-cover bg-center`}"
        style=${_e(T===void 0?void 0:`--card-backdrop: ${T}`)}
      >
        ${t&&this.showShortcutButtons()?S`<div class="flex flex-col gap-1 self-center shrink-0">
                ${e===t?``:this.renderShortcutButton(Ep,N(`player_panel.chat`),C.quickChat,()=>this.eventBus.emit(new jo(e)))}
                ${e===t||e.type()===F.Human?this.renderShortcutButton(Tp,N(`player_panel.emotes`),C.emojiMenu,()=>this.eventBus.emit(new Wo(e))):``}
              </div>`:``}
        <!-- From lg the top row can squeeze the card (a big HUD size, a wide
             leaderboard), so it wraps rather than cut: below 460px here (the
             troops and the six unit counts side by side) the counts drop to
             a line of their own, then the name goes below the troops, then
             the side buttons wrap. -->
        <div
          class="flex flex-1 items-start self-stretch gap-1 lg:gap-2 lg:flex-wrap lg:@container lg:min-w-[min(9rem,100%)]"
        >
          <!-- Left: Gold & Troop bar -->
          <div class="flex flex-col gap-1 shrink-0 w-28 md:w-36 max-w-full">
            <div class="flex items-center gap-1">
              <div
                class="flex items-center justify-center px-1 py-0.5 border rounded-md border-yellow-400 font-bold text-yellow-400 text-sm lg:gap-1"
                translate="no"
              >
                <img src=${Np} width="13" height="13" />
                <span class="px-0.5">${Je(e.gold())}</span>
              </div>
              <div
                class="flex flex-1 flex-col items-center justify-center text-xs font-bold ${u>0?`text-aquarius`:`text-white/40`} drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]"
                translate="no"
              >
                <span class="flex items-center gap-px leading-none text-xs"
                  ><img
                    class="w-2.5 h-2.5 inline-block ${u>0?``:`brightness-0 invert opacity-40`}"
                    src=${u>0?bp:Lp}
                    alt=""
                    aria-hidden="true"
                  />↑</span
                >
                <span class="tabular-nums leading-none text-sm mt-0.5"
                  >${qe(u)}</span
                >
              </div>
            </div>
            <div translate="no">
              ${this.renderTroopBar(e,d,u,l)}
            </div>
          </div>
          <!-- Right: Player identity + Units below -->
          <div
            class="flex flex-col flex-1 justify-between self-stretch lg:@max-[460px]:contents"
          >
            <div
              class="flex items-center gap-1 lg:gap-2 lg:@max-[460px]:flex-1 lg:@max-[460px]:flex-wrap lg:@max-[460px]:self-center lg:@max-[460px]:min-w-24 font-bold text-sm lg:text-lg ${this.getPlayerNameColor(n??!1)}"
            >
              ${e.cosmetics.flag?S`<img
                      class="h-6 object-contain shrink-0"
                      src=${M(e.cosmetics.flag)}
                    />`:S``}
              <div class="shrink min-w-0">
                <span
                  class="font-mono inline-block leading-[1.2] wrap-anywhere"
                  style="font-size: ${y}"
                  >${e.displayName()}</span
                >
              </div>
              ${this.getRelationSmiley(e,t)}
              ${m!==``&&e.type()!==F.Bot?S`<div
                      class="flex flex-col items-center leading-tight shrink-0"
                    >
                      <span
                        class="text-gray-400 text-xs font-mono font-normal whitespace-nowrap"
                        >${f}</span
                      >
                      <span
                        class="text-xs font-mono font-normal text-gray-400 whitespace-nowrap"
                        >[<span
                          style="color: ${sn.current().teamColor(e.team()).toHex()}"
                          >${p??m}</span
                        >]</span
                      >
                    </div>`:S`<span
                      class="text-gray-400 text-xs font-mono font-normal shrink-0 whitespace-nowrap"
                      >${f}</span
                    >`}
              ${this.renderPlayerNameIcons(c)} ${o??``}
              ${a??``}
            </div>
            <!-- The six counts take 308px in a row; short of that, two rows
                 of three. -->
            <div
              class="flex gap-0.5 lg:gap-1 items-center mt-0.5 lg:@max-[460px]:basis-full lg:@max-[460px]:flex-wrap lg:@max-[308px]:max-w-38"
            >
              ${this.displayUnitCount(e,x.City,jp)}
              ${this.displayUnitCount(e,x.Factory,Mp)}
              ${this.displayUnitCount(e,x.Port,Fp)}
              ${this.displayUnitCount(e,x.MissileSilo,Pp)}
              ${this.displayUnitCount(e,x.SAMLauncher,Ip)}
              ${this.displayUnitCount(e,x.Warship,wp)}
            </div>
          </div>
        </div>
        ${t&&this.showShortcutButtons()?this.renderActionButtons(e,t,C):``}
      </div>
    `}cardBackdropFor(e){let t=cs(this.game,e,this.userSettings.anonymousNames());if(t?.card.background===void 0)return;let n=Ae();if(n===null){this.requestCosmetics();return}let r=cn(t.card.background,n,this.onArtLoaded);return r===null?void 0:on(r)}requestCosmetics(){this.catalogueRequest.request()}renderActionButtons(e,t,n){let r=e!==t&&this.playerActions?.player===e?this.playerActions:null,i=this.tile??void 0,a=[];return r?.requestAlliance?a.push(this.renderShortcutButton(Dp,N(`player_panel.send_alliance`),n.requestAlliance,()=>this.eventBus.emit(new Tr(i,e.id())))):r?.breakAlliance&&a.push(this.renderShortcutButton(Op,N(`player_panel.break_alliance`),n.breakAlliance,()=>this.eventBus.emit(new Er(i,e.id())))),r?.target&&a.push(this.renderShortcutButton(kp,N(`player_panel.target`),n.targetPlayer,()=>this.eventBus.emit(new Dr(i,e.id())))),r?.boat&&a.push(this.renderShortcutButton(Ap,N(`user_setting.boat_attack`),n.boatAttack,()=>this.eventBus.emit(new xr(i)))),S`<div
      class="grid grid-rows-2 grid-flow-col auto-cols-max justify-end gap-1 self-center shrink-0 w-14 ms-auto"
    >
      ${a}
    </div>`}troopFills(){return this.querySelectorAll(`[data-troop-fill]`)}updated(){this.troopGlide.check(this.troopFills())&&this.requestUpdate(),this.positionCard()}renderTroopBar(e,t,n,r){let i=Math.max(r,1),a=t/i*100,o=n/i*100,s=Math.max(0,Math.min(100,a)),c=Math.max(0,Math.min(100-s,o));e!==this.troopBarPlayer&&(this.troopGlide.forget(),this.troopBarPlayer=e);let{lengths:[l,u],glide:d}=this.troopGlide.next([s,c]),f=`absolute inset-y-0 left-0 w-full origin-left ${d?`transition-transform duration-200 ease-out`:``}`;return S`
      <div
        class="w-full h-5 lg:h-6 border border-gray-600 rounded-md bg-gray-900/60 overflow-hidden relative"
      >
        <div
          class="relative h-full"
          ?data-gliding=${d}
          @transitionend=${this.onTroopGlideEnd}
          @transitioncancel=${this.onTroopGlideEnd}
        >
          <div
            data-troop-fill
            class="${f} bg-sky-700"
            style="transform: scaleX(${l/100});"
          ></div>
          <div
            data-troop-fill
            class="${f} bg-malibu-blue"
            style="transform: translateX(${l}%) scaleX(${u/100});"
          ></div>
        </div>
        <div
          class="absolute inset-0 flex items-center justify-between px-1.5 text-sm font-bold leading-none pointer-events-none"
          translate="no"
        >
          <span class="text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]"
            >${qe(t)}</span
          >
          <span class="text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]"
            >${qe(r)}</span
          >
        </div>
        <img
          src=${Lp}
          alt=""
          aria-hidden="true"
          width="14"
          height="14"
          class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 brightness-0 invert drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] pointer-events-none"
        />
      </div>
    `}renderUnitInfo(e){let t=this.game.myPlayer(),n=e.owner(),r=n===t?`you`:t!==null&&t.isFriendly(n)?`ally`:`other`,i=e.hasHealth()?this.game.config().unitInfo(e.type()).maxHealth??0:0,a=i>0?Math.max(0,Math.min(1,e.health()/i)):0,o=e.type()===x.TransportShip||e.type()===x.TransportPlane||e.type()===x.Army,s=this.unitHeading(e),c=Up[e.type()];return S`
      <div class="sov-unit-card" data-relation=${r}>
        <div
          class="sov-unit-badge"
          style="--owner:${n.territoryColor().toRgbString()}"
        >
          ${c===void 0?``:S`<of-icon name=${c} size="22"></of-icon>`}
        </div>
        <div class="sov-unit-main">
          <div class="sov-unit-title">
            ${N(`unit_type.`+Hp[e.type()])}
          </div>
          <div class="sov-unit-owner">
            <span
              class="sov-unit-swatch"
              style="background:${n.territoryColor().toRgbString()}"
            ></span>
            <span class="sov-unit-name">${n.displayName()}</span>
            ${r===`other`?``:S`<span class="sov-unit-tag"
                    >${N(`unit_info.${r}`)}</span
                  >`}
          </div>
          ${i>0?S`<div
                  class="sov-unit-hp"
                  title=${N(`unit_info.health`)}
                >
                  <span class="sov-unit-health"
                    ><span
                      class="sov-unit-health-fill"
                      data-low=${a<.35}
                      style="width:${Math.round(a*100)}%"
                    ></span
                  ></span>
                  <span class="sov-unit-hp-n">${e.health()}</span>
                </div>`:``}
          ${o||s!==null?S`<div class="sov-unit-facts">
                  ${o?S`<span
                          ><of-icon name="troops" size="12"></of-icon
                          >${qe(e.troops())}</span
                        >`:``}
                  ${s===null?``:S`<span
                          ><of-icon name="chevron-right" size="12"></of-icon
                          ><span
                            class="sov-unit-swatch"
                            style="background:${s.territoryColor().toRgbString()}"
                          ></span
                          >${s.displayName()}</span
                        >`}
                </div>`:``}
        </div>
      </div>
    `}unitHeading(e){let t=e.targetUnitId();if(t!==void 0){let n=this.game.unit(t)?.owner();if(n!==void 0&&n!==e.owner())return n}let n=e.targetTile();if(n===void 0)return null;let r=this.game.owner(n);return r instanceof uo&&r!==e.owner()?r:null}render(){if(!this._isActive||this.game.config().gameConfig().tutorial===!0)return this.troopGlide.forget(),S``;if(yp.followMode())return this.renderFollowCard();let e=this._isInfoVisible?`opacity-100 visible pointer-events-auto`:`opacity-0 invisible pointer-events-none`;return S`
      <div
        class="sov-hover-card max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:right-0 sm:max-lg:left-1/2 sm:max-lg:right-auto sm:max-lg:-translate-x-1/2 max-lg:z-[1001] lg:fixed lg:z-[1001]"
        style="margin-top: calc(${this.barOffset}px / var(--hud-zoom, 1) + var(--game-health-offset, 0px));"
        @click=${()=>this.hide()}
        @contextmenu=${e=>e.preventDefault()}
      >
        <div
          class="hud-panel min-[1200px]:rounded-lg sm:rounded-b-lg text-white text-lg lg:text-base w-full ${this.unit!==null&&this.player===null?`sm:w-[340px]`:this.showShortcutButtons()?`sm:w-[598px]`:`sm:w-[500px]`} lg:max-w-full overflow-hidden ${e}"
          @mouseenter=${this.onPanelEnter}
          @mouseleave=${this.onPanelLeave}
        >
          ${this.player?this.renderPlayerInfo(this.player):``}
          ${this.unit?this.renderUnitInfo(this.unit):``}
          ${this.renderTerrainNote()}
        </div>
      </div>
    `}renderFollowCard(){let e=null;return this._isInfoVisible?(e=S`${Ho(this.targetKey()??`none`,S`<div class="sov-hc-body">
          ${this.player?this.renderDaPlayer(this.player):``}
          ${this.unit?this.renderUnitInfo(this.unit):``}
          ${this.renderTerrainNote()}
        </div>`)}`,this.lastFollowContent=e):e=this.lastFollowContent,S`<div
      class="sov-hc"
      aria-hidden=${this._isInfoVisible?`false`:`true`}
    >
      <div
        class="sov-hc-card ${this._isInfoVisible?`is-on`:``} ${this.unit!==null&&this.player===null?`is-unit`:``}"
      >
        ${e??``}
      </div>
    </div>`}renderDaPlayer(e){let t=this.game.myPlayer(),n=t!==null&&e===t,r=!n&&(t?.isAlliedWith(e)??!1),i=!n&&(t?.isFriendly(e)??!1),a=e.getTraitorRemainingTicks(),o=Math.max(1,this.game.config().maxTroops(e)),s=e.troops(),l=e.outgoingAttacks().map(e=>e.troops).reduce((e,t)=>e+t,0),u=Math.max(1,this.game.numLandTiles()-this.game.numTilesWithFallout()),d=e.numTilesOwned()/u*100,f=``;switch(e.type()){case F.Bot:f=N(`player_type.bot`);break;case F.Nation:f=N(`player_type.nation`);break;case F.Human:f=N(`player_type.player`);break}let m=this.game.teamClanTag(e.team()),h=e.type()===F.Bot?``:m??w(e.team(),m),_=n?null:this.nationStance(e),v=``;if(n)v=S`<span class="sov-hc-tag is-me"
        >${N(`unit_info.you`)}</span
      >`;else if(r){let n=t?.alliances().find(t=>t.other===e.id()),r=n?this.allianceExpirationText(n):``;v=S`<span class="sov-hc-tag is-ally"
        ><of-icon name="alliance" size="12"></of-icon>${N(`unit_info.ally`)}${r?S` · ${r}`:``}</span
      >`}else if(_!==null)v=S`<span class="sov-hc-tag ${Sp[_.mood]}"
        >${N(`sovnation.stance.mood_${_.mood}`)}</span
      >`;else if(t&&e.type()===F.Nation){let e=this.playerProfile?.relations[t.smallID()]??c.Neutral;e!==c.Neutral&&(v=S`<span class="sov-hc-tag ${e===c.Hostile||e===c.Distrustful?`is-bad`:`is-good`}"
          >${this.getRelationName(e)}</span
        >`)}let y=[[x.City,`city`],[x.Factory,`factory`],[x.Port,`port`],[x.MissileSilo,`missile-silo`],[x.SAMLauncher,`sam-launcher`],[x.Warship,`warship`]].filter(([e])=>!this.game.config().isUnitDisabled(e)).map(([t,n])=>[e.totalUnitLevels(t),n]).filter(([e])=>e>0),b=this.userSettings.keybinds(g.isMac),C=t&&!n&&this.playerActions?.player===e?this.playerActions:null,T=[];C?.requestAlliance?T.push([b.requestAlliance,N(`player_panel.send_alliance`)]):C?.breakAlliance&&T.push([b.breakAlliance,N(`player_panel.break_alliance`)]),C?.target&&T.push([b.targetPlayer,N(`player_panel.target`)]),C?.boat&&T.push([b.boatAttack,N(`user_setting.boat_attack`)]);let E=e.cosmetics.flag;return S`
      <div
        class="sov-hc-player ${i?`is-friend`:``}"
        style="--nation:${e.territoryColor().toRgbString()}"
      >
        <div class="sov-hc-head">
          <span class="sov-hc-avatar"
            >${E?S`<img src=${M(E)} alt="" />`:S`<i></i>`}</span
          >
          <span class="sov-hc-who">
            <b dir="auto">${e.displayName()}</b>
            <span class="sov-hc-meta"
              >${f}${_?S` ·
                    ${N(`sovnation.stance.temper_${_.temperament}`)}`:``}${h?S` · ${h}`:``}</span
            >
          </span>
          ${v}
        </div>
        ${_?S`<div class="sov-hc-mood ${Sp[_.mood]}">
                ${N(`sovnation.stance.why_${_.mood}`)}
              </div>`:``}
        ${a>0?S`<div class="sov-hc-traitor">
                <of-icon name="traitor" size="13"></of-icon>
                ${N(`sovnation.hud.traitor_for`,{time:Le(Math.floor(a/10))})}
              </div>`:``}
        <div class="sov-hc-stats" translate="no">
          <span class="sov-hc-stat is-troops">
            <of-icon name="troops" size="14"></of-icon>
            <b class="da-num">${qe(s)}</b>
            <small>/ ${qe(o)}</small>
            ${l>0?S`<small class="sov-hc-out">↑ ${qe(l)}</small>`:``}
          </span>
          <span class="sov-hc-stat is-gold">
            <of-icon name="gold" size="14"></of-icon>
            <b class="da-num">${Je(e.gold())}</b>
          </span>
          <span class="sov-hc-stat is-land">
            <of-icon name="land" size="14"></of-icon>
            <b class="da-num"
              >${d.toLocaleString(document.documentElement.lang||`en`,{minimumFractionDigits:+(d<10),maximumFractionDigits:+(d<10)})}
              %</b
            >
          </span>
        </div>
        <div class="sov-hc-bar" aria-hidden="true">
          <i style="width:${Math.min(100,s/o*100)}%"></i>
          <i
            class="is-out"
            style="width:${Math.min(100,l/o*100)}%"
          ></i>
        </div>
        ${y.length>0?S`<div class="sov-hc-units" translate="no">
                ${y.map(([e,t])=>S`<span
                      ><of-icon name=${t} size="13"></of-icon>${e}</span
                    >`)}
              </div>`:``}
        ${T.length>0?S`<div class="sov-hc-keys">
                ${T.map(([e,t])=>S`<span
                      >${e?S`<kbd class="da-key" translate="no"
                              >${p(e)}</kbd
                            >`:``}${t}</span
                    >`)}
              </div>`:``}
      </div>
    `}renderTerrainNote(){return this.terrainNote===null||this.unit!==null?``:S`<div
      data-terrain-note
      class="flex items-center gap-2 px-3 py-1.5 text-sm text-sky-200 border-t border-white/10"
    >
      <of-icon name="warning" size="14"></of-icon>
      <span>${N(this.terrainNote)}</span>
    </div>`}createRenderRoot(){return this}};P([Ge({type:Object})],$.prototype,`game`,void 0),P([Ge({type:Object})],$.prototype,`eventBus`,void 0),P([Ge({type:Object})],$.prototype,`transform`,void 0),P([j()],$.prototype,`player`,void 0),P([j()],$.prototype,`playerActions`,void 0),P([j()],$.prototype,`playerProfile`,void 0),P([j()],$.prototype,`unit`,void 0),P([j()],$.prototype,`_isInfoVisible`,void 0),P([j()],$.prototype,`spawnBarVisible`,void 0),P([j()],$.prototype,`immunityBarVisible`,void 0),$=yp=P([E(`player-info-overlay`)],$);var Wp=class{constructor(e,t,n){this.cell=n,this.version=0,this.mine=0,this.focusOn=!1,this.focusFrom=0,this.focusAt=0,this.stepTick=-1,this.stepTicks=5,this.lastTick=-1,this.lastTickAt=0,this.tickMs=100,this.cw=Math.ceil(e/n),this.ch=Math.ceil(t/n);let r=this.cw*this.ch;this.ownerA=new Uint16Array(r),this.ownerB=new Uint16Array(r),this.prevA=new Uint8Array(r),this.nextA=new Uint8Array(r),this.prevB=new Uint8Array(r),this.nextB=new Uint8Array(r),this.texelData=new Uint16Array(r*4)}applyStep(e,t,n,r,i){this.prevA.set(this.nextA),this.prevB.set(this.nextB);for(let e=0;e<r.length;e++){let t=r[e],a=n[e],o=i[e];if(!(t<0||t>=this.ownerA.length)){if(this.ownerA[t]===a)this.nextA[t]=o;else if(this.ownerB[t]===a)this.nextB[t]=o;else if(o>0){let e=this.prevA[t]===0&&this.nextA[t]===0,n=this.prevB[t]===0&&this.nextB[t]===0;e||!n&&this.nextA[t]<=this.nextB[t]?(this.ownerA[t]=a,this.prevA[t]=0,this.nextA[t]=o):(this.ownerB[t]=a,this.prevB[t]=0,this.nextB[t]=o)}}}let a=this.texelData;for(let e=0;e<this.ownerA.length;e++){this.prevA[e]===0&&this.nextA[e]===0&&(this.ownerA[e]=0),this.prevB[e]===0&&this.nextB[e]===0&&(this.ownerB[e]=0);let t=e*4;a[t]=this.ownerA[e],a[t+1]=this.prevA[e]<<8|this.nextA[e],a[t+2]=this.ownerB[e],a[t+3]=this.prevB[e]<<8|this.nextB[e]}this.stepTick=e,this.stepTicks=Math.max(1,t),this.version++}onTick(e,t){if(e!==this.lastTick){if(this.lastTick>=0&&e===this.lastTick+1){let e=t-this.lastTickAt;e>0&&e<1e3&&(this.tickMs=this.tickMs*.8+e*.2)}this.lastTick=e,this.lastTickAt=t}}alpha(e){if(this.stepTick<0)return 1;let t=Math.min(1,Math.max(0,(e-this.lastTickAt)/this.tickMs)),n=(this.lastTick+t-this.stepTick)/this.stepTicks;return Math.min(1,Math.max(0,n))}setFocus(e,t,n){this.mine=e,t!==this.focusOn&&(this.focusFrom=this.focus(n),this.focusOn=t,this.focusAt=n)}focus(e){let t=Math.min(1,Math.max(0,(e-this.focusAt)/160)),n=t*t*(3-2*t),r=+!!this.focusOn;return this.focusFrom+(r-this.focusFrom)*n}texels(){return this.texelData}darkness(e,t,n){let r=(e,t)=>e+(t-e)*n;return this.ownerA[e]===t?r(this.prevA[e],this.nextA[e]):this.ownerB[e]===t?r(this.prevB[e],this.nextB[e]):0}},Gp=.4,Kp=`#version 300 es
precision highp float;
precision highp usampler2D;

// SovNation living army: a country's troops darken its own colour where
// they stand. The engine's troop field (cells of CELL tiles) is blended
// between cells (no squares) and between two field steps (uAlpha follows
// game ticks, so a paused game stands still). Pixel-art finish: an ordered
// dither turns the darkness into a few steps of darker pixels, more of them
// where the mass is denser. Black at most uMax opaque over the colour: the
// country's own hue, at most that much darker, never black. Other
// countries' armies read a little lighter than mine; while G is held
// (uFocus), mine glows champagne and the others fade.

uniform usampler2D uTiles; // R16UI, owner in the low bits
uniform usampler2D uField; // RGBA16UI: ownerA, prevA<<8|nextA, ownerB, prevB<<8|nextB
uniform float uAlpha;
uniform float uCell;
uniform float uMax;
uniform uint uMine;   // my smallID (0: none)
uniform float uFocus; // 0..1: G held, my army lights up

in vec2 vTile;
out vec4 fragColor;

const uint OWNER = uint(OWNER_MASK);

// Whether \`owner\` holds the middle tile of cell \`c\`.
bool ownsCell(ivec2 c, uint owner) {
  ivec2 t = ivec2((vec2(c) + 0.5) * uCell);
  ivec2 size = textureSize(uTiles, 0);
  t = clamp(t, ivec2(0), size - 1);
  return (texelFetch(uTiles, t, 0).r & OWNER) == owner;
}

// Darkness 0..1 of \`owner\` in cell \`c\`: 0 where it holds the land but has
// no troops, -1 where the cell is someone else's (or the sea).
float cellValue(ivec2 c, uint owner) {
  ivec2 size = textureSize(uField, 0);
  if (c.x < 0 || c.y < 0 || c.x >= size.x || c.y >= size.y) return -1.0;
  uvec4 v = texelFetch(uField, c, 0);
  uint pn;
  if (v.r == owner) pn = v.g;
  else if (v.b == owner) pn = v.a;
  else return ownsCell(c, owner) ? 0.0 : -1.0;
  float prev = float(pn >> 8u) / 255.0;
  float next = float(pn & 255u) / 255.0;
  return mix(prev, next, uAlpha);
}

float bayer4(ivec2 p) {
  int x = p.x & 3;
  int y = p.y & 3;
  int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
  return (float(m[y * 4 + x]) + 0.5) / 16.0;
}

void main() {
  ivec2 t = ivec2(floor(vTile));
  ivec2 size = textureSize(uTiles, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  uint owner = texelFetch(uTiles, t, 0).r & OWNER;
  if (owner == 0u) discard;

  // Bilinear over the four nearest cell centres; a cell where this owner
  // has nothing (another country, the sea) borrows this pixel's own cell,
  // so the shade runs right up to the border instead of fading out.
  vec2 p = (vec2(t) + 0.5) / uCell - 0.5;
  ivec2 c0 = ivec2(floor(p));
  vec2 f = fract(p);
  float own = max(0.0, cellValue(ivec2(floor((vec2(t) + 0.5) / uCell)), owner));
  float v00 = cellValue(c0, owner);
  float v10 = cellValue(c0 + ivec2(1, 0), owner);
  float v01 = cellValue(c0 + ivec2(0, 1), owner);
  float v11 = cellValue(c0 + ivec2(1, 1), owner);
  v00 = v00 < 0.0 ? own : v00;
  v10 = v10 < 0.0 ? own : v10;
  v01 = v01 < 0.0 ? own : v01;
  v11 = v11 < 0.0 ? own : v11;
  float d = mix(mix(v00, v10, f.x), mix(v01, v11, f.x), f.y);
  if (d <= 0.004) discard;

  // Contrast: a country spread thin stays light, a packed army reads dark;
  // then 5 dithered steps.
  bool mine = uMine != 0u && owner == uMine;
  float g = smoothstep(mine ? 0.02 : 0.04, 0.7, d);
  float q = floor(g * 4.0 + bayer4(t)) / 4.0;
  if (q <= 0.0) discard;
  if (mine) {
    // Champagne light over my army while G is held, dark otherwise.
    vec3 lit = vec3(0.95, 0.86, 0.62);
    fragColor = vec4(lit * uFocus, uMax * q * (1.0 + 0.4 * uFocus));
    return;
  }
  fragColor = vec4(0.0, 0.0, 0.0, uMax * q * (0.8 - 0.5 * uFocus));
}
`,qp=`#version 300 es
precision highp float;

// One quad over the whole map, in tile coordinates.
layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec2 uMapSize;

out vec2 vTile;

void main() {
  vTile = aPos * uMapSize;
  vec3 clip = uCamera * vec3(vTile, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Jp=class{constructor(e,t,n,r){this.gl=e,this.tileTex=t,this.mapW=n,this.mapH=r,this.fieldTex=null,this.state=null,this.uploaded=-1,this.program=z(e,qp,R(Kp,{OWNER_MASK:I.OWNER_MASK}),`ArmyTintPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uTiles=e.getUniformLocation(this.program,`uTiles`),this.uField=e.getUniformLocation(this.program,`uField`),this.uAlpha=e.getUniformLocation(this.program,`uAlpha`),this.uCell=e.getUniformLocation(this.program,`uCell`),this.uMax=e.getUniformLocation(this.program,`uMax`),this.uMine=e.getUniformLocation(this.program,`uMine`),this.uFocus=e.getUniformLocation(this.program,`uFocus`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}setState(e){this.state=e,this.uploaded=-1}upload(){let e=this.state;if(e===null||e.version===this.uploaded)return;let t=this.gl;this.fieldTex===null?this.fieldTex=L(t,{width:e.cw,height:e.ch,internalFormat:t.RGBA16UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_SHORT,data:e.texels(),filter:t.NEAREST}):(t.bindTexture(t.TEXTURE_2D,this.fieldTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,e.cw,e.ch,t.RGBA_INTEGER,t.UNSIGNED_SHORT,e.texels())),this.uploaded=e.version}draw(e,t){let n=this.state;if(n===null||n.version===0||(this.upload(),this.fieldTex===null))return;let r=this.gl;r.useProgram(this.program),r.uniformMatrix3fv(this.uCamera,!1,e),r.uniform2f(this.uMapSize,this.mapW,this.mapH),r.uniform1f(this.uAlpha,n.alpha(t)),r.uniform1f(this.uCell,n.cell),r.uniform1f(this.uMax,Gp),r.uniform1ui(this.uMine,n.mine),r.uniform1f(this.uFocus,n.focus(t)),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.tileTex),r.uniform1i(this.uTiles,0),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,this.fieldTex),r.uniform1i(this.uField,1),r.bindVertexArray(this.vao),r.drawArrays(r.TRIANGLES,0,6),r.bindVertexArray(null),r.activeTexture(r.TEXTURE0)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.quad),this.fieldTex!==null&&this.gl.deleteTexture(this.fieldTex)}};function Yp(e,t,n){return t<=0?e:e+Math.floor(e*t*n/100)}var Xp=`#version 300 es
precision highp float;

uniform vec2 uBarSize;
uniform float uBorderWidth;
uniform vec3 uThresholds;
uniform vec3 uColorRed;
uniform vec3 uColorOrange;
uniform vec3 uColorYellow;
uniform vec3 uColorGreen;
uniform float uSolid;       // 1.0 = veterancy pip: fill solid with uSolidColor
uniform vec3 uSolidColor;

in vec2 vLocalPos;
flat in float vProgress;

out vec4 fragColor;

void main() {
  // Veterancy pips are simple solid-filled rectangles (no border/threshold).
  if (uSolid > 0.5) {
    fragColor = vec4(uSolidColor, 1.0);
    return;
  }

  float x = vLocalPos.x;
  float y = vLocalPos.y;
  float w = uBarSize.x;
  float h = uBarSize.y;

  // Border on each side
  float bw = uBorderWidth;
  bool inBorder = x < bw || x > w - bw || y < bw || y > h - bw;

  // Colored fill region
  float fillWidth = vProgress * (w - 2.0 * bw);
  bool inFill = !inBorder && (x - bw) < fillWidth;

  if (inFill) {
    vec3 color;
    if (vProgress < uThresholds.x) color = uColorRed;
    else if (vProgress < uThresholds.y) color = uColorOrange;
    else if (vProgress < uThresholds.z) color = uColorYellow;
    else color = uColorGreen;
    fragColor = vec4(color, 1.0);
  } else {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
  }
}
`,Zp=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;        // unit quad [0,1]x[0,1]
layout(location = 1) in vec3 aInstData;   // x, y, progress

uniform mat3 uCamera;
uniform vec2 uBarSize;     // (width, height) in world tiles
uniform vec2 uBarOffset;   // offset from unit center in tiles
uniform float uSolid;      // 1.0 = veterancy pip mode (aInstData.z is a stack slot)
uniform float uPipStride;  // vertical spacing between stacked pips, in tiles

out vec2 vLocalPos;        // [0, barWidth] x [0, barHeight]
flat out float vProgress;

void main() {
  float worldX = aInstData.x;
  float worldY = aInstData.y;
  vProgress = aInstData.z;

  vec2 center = vec2(worldX + 0.5, worldY + 0.5);
  vec2 offset = uBarOffset;
  // In pip mode each instance is one stacked rank bar; raise it by its slot.
  offset.y -= uSolid * aInstData.z * uPipStride;
  vec2 barOrigin = center + offset;
  vec2 worldPos = barOrigin + aPos * uBarSize;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  vLocalPos = aPos * uBarSize;
}
`,Qp=3,$p=Qp*4,em=class{constructor(e,t,n,r){this.config=r,this.maxBars=2048,this.healthCount=0,this.progressCount=0,this.veterancyCount=0,this.gl=e,this.settings=n,this.mapW=t.mapWidth,this.warshipMaxHealth=r.unitInfo(x.Warship).maxHealth??0,this.veterancyHealthBonus=r.warshipVeterancyHealthBonus(),this.program=z(e,Zp,Xp,`BarPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uBarSize=e.getUniformLocation(this.program,`uBarSize`),this.uBarOffset=e.getUniformLocation(this.program,`uBarOffset`),this.uBorderWidth=e.getUniformLocation(this.program,`uBorderWidth`),this.uThresholds=e.getUniformLocation(this.program,`uThresholds`),this.uColorRed=e.getUniformLocation(this.program,`uColorRed`),this.uColorOrange=e.getUniformLocation(this.program,`uColorOrange`),this.uColorYellow=e.getUniformLocation(this.program,`uColorYellow`),this.uColorGreen=e.getUniformLocation(this.program,`uColorGreen`),this.uSolid=e.getUniformLocation(this.program,`uSolid`),this.uSolidColor=e.getUniformLocation(this.program,`uSolidColor`),this.uPipStride=e.getUniformLocation(this.program,`uPipStride`),this.healthData=new Float32Array(this.maxBars*Qp),this.progressData=new Float32Array(this.maxBars*Qp),this.veterancyData=new Float32Array(this.maxBars*Qp),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instanceBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf),e.bufferData(e.ARRAY_BUFFER,this.maxBars*$p,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,$p,0),e.vertexAttribDivisor(1,1),e.bindVertexArray(null)}updateBars(e,t,n){this.healthCount=0,this.progressCount=0,this.veterancyCount=0;for(let t of e.values()){if(t.health===null||t.health<=0)continue;let e=Yp(this.warshipMaxHealth,t.veterancy,this.veterancyHealthBonus);t.health<e&&this.pushHealth(t,t.health/e),t.veterancy>0&&this.pushVeterancy(t)}for(let e of t.values()){if(!e.isActive)continue;let t=this.computeStructureProgress(e,n);t!==null&&this.pushProgress(e,t)}}draw(e){if(this.healthCount===0&&this.progressCount===0&&this.veterancyCount===0)return;let t=this.gl,n=this.settings.bar;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1f(this.uSolid,0),t.uniform1f(this.uBorderWidth,n.borderWidth),t.uniform3f(this.uThresholds,n.threshold1,n.threshold2,n.threshold3),t.uniform3f(this.uColorRed,n.colorRedR,n.colorRedG,n.colorRedB),t.uniform3f(this.uColorOrange,n.colorOrangeR,n.colorOrangeG,n.colorOrangeB),t.uniform3f(this.uColorYellow,n.colorYellowR,n.colorYellowG,n.colorYellowB),t.uniform3f(this.uColorGreen,n.colorGreenR,n.colorGreenG,n.colorGreenB),t.bindVertexArray(this.vao),this.healthCount>0&&(t.uniform2f(this.uBarSize,n.healthBarW,n.healthBarH),t.uniform2f(this.uBarOffset,-n.healthBarW/2,n.healthBarOffsetY),t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.healthData.subarray(0,this.healthCount*Qp)),t.drawArraysInstanced(t.TRIANGLES,0,6,this.healthCount)),this.progressCount>0&&(t.uniform2f(this.uBarSize,n.progressBarW,n.progressBarH),t.uniform2f(this.uBarOffset,-n.progressBarW/2,n.progressBarOffsetY),t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.progressData.subarray(0,this.progressCount*Qp)),t.drawArraysInstanced(t.TRIANGLES,0,6,this.progressCount)),this.veterancyCount>0&&(t.uniform1f(this.uSolid,1),t.uniform3f(this.uSolidColor,n.veterancyR,n.veterancyG,n.veterancyB),t.uniform1f(this.uPipStride,n.veterancyPipH+n.veterancyPipGap),t.uniform2f(this.uBarSize,n.veterancyPipW,n.veterancyPipH),t.uniform2f(this.uBarOffset,n.veterancyPipOffsetX,n.veterancyPipOffsetY),t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.veterancyData.subarray(0,this.veterancyCount*Qp)),t.drawArraysInstanced(t.TRIANGLES,0,6,this.veterancyCount)),t.bindVertexArray(null)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteBuffer(this.instanceBuf),this.gl.deleteVertexArray(this.vao)}pushHealth(e,t){if(this.healthCount>=this.maxBars)return;let n=this.healthCount*Qp;this.healthData[n]=e.pos%this.mapW,this.healthData[n+1]=(e.pos-this.healthData[n])/this.mapW,this.healthData[n+2]=t,this.healthCount++}pushVeterancy(e){let t=e.pos%this.mapW,n=(e.pos-t)/this.mapW;for(let r=0;r<e.veterancy;r++){if(this.veterancyCount>=this.maxBars)return;let e=this.veterancyCount*Qp;this.veterancyData[e]=t,this.veterancyData[e+1]=n,this.veterancyData[e+2]=r,this.veterancyCount++}}pushProgress(e,t){if(this.progressCount>=this.maxBars)return;let n=this.progressCount*Qp,r=e.pos%this.mapW;this.progressData[n]=r,this.progressData[n+1]=(e.pos-r)/this.mapW,this.progressData[n+2]=t,this.progressCount++}computeStructureProgress(e,t){if(e.markedForDeletion!==!1){let n=e.markedForDeletion-t;return Math.max(0,Math.min(1,n/this.config.deletionMarkDuration()))}if(e.underConstruction&&e.constructionStartTick!==null){let n=this.config.unitInfo(e.unitType).constructionDuration??50,r=t-e.constructionStartTick;return Math.min(1,Math.max(0,r/n))}if(e.unitType===`Missile Silo`||e.unitType===`SAM Launcher`){let n=this.missileReadiness(e,t);if(n<1)return n}return null}missileReadiness(e,t){let n=e.level,r=e.missileTimerQueue.length;if(r===0)return 1;let i=n-r,a=e.unitType===`SAM Launcher`?this.config.SAMCooldown():this.config.SiloCooldown(),o=i/n;for(let r of e.missileTimerQueue){let e=t-r;o+=e/a/n}return Math.max(0,Math.min(1,o))}},tm=`#version 300 es
precision highp float;
precision highp usampler2D;

uniform usampler2D uTileTex;   // R16UI — tile state per cell
uniform usampler2D uRelationTex; // R8UI — relationship matrix (ownerA × ownerB)
uniform vec2 uMapSize;
uniform uint uHighlightOwner;
uniform int uHighlightThicken; // Chebyshev radius for highlight expansion

out vec4 fragColor;

uint getOwner(ivec2 c) {
  if (c.x < 0 || c.y < 0 || c.x >= int(uMapSize.x) || c.y >= int(uMapSize.y))
    return 0u;
  return texelFetch(uTileTex, c, 0).r & uint(OWNER_MASK);
}

void main() {
  ivec2 tc = ivec2(gl_FragCoord.xy);
  if (tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y)) discard;

  uint raw = texelFetch(uTileTex, tc, 0).r;
  uint owner = raw & uint(OWNER_MASK);

  // --- Border detection ---
  float borderType = 0.0; // 0=interior, ~0.5=normal border, ~1.0=highlight border
  uint maxRel = 0u;       // 0=neutral, 1=friendly, 2=embargo

  if (owner != 0u) {
    // Cardinal neighbor check (standard border)
    uint n = getOwner(tc + ivec2( 0, -1));
    uint s = getOwner(tc + ivec2( 0,  1));
    uint w = getOwner(tc + ivec2(-1,  0));
    uint e = getOwner(tc + ivec2( 1,  0));

    bool isBorder = (n != owner) || (s != owner) || (w != owner) || (e != owner);

    if (isBorder) {
      borderType = 0.5; // normal border

      // Relationship lookup for each cardinal neighbor with different owner
      if (n != owner && n != 0u) maxRel = max(maxRel, texelFetch(uRelationTex, ivec2(owner, n), 0).r);
      if (s != owner && s != 0u) maxRel = max(maxRel, texelFetch(uRelationTex, ivec2(owner, s), 0).r);
      if (w != owner && w != 0u) maxRel = max(maxRel, texelFetch(uRelationTex, ivec2(owner, w), 0).r);
      if (e != owner && e != 0u) maxRel = max(maxRel, texelFetch(uRelationTex, ivec2(owner, e), 0).r);
    }

    // Highlight: N-tile Chebyshev expansion
    if (uHighlightOwner != 0u && owner == uHighlightOwner) {
      if (isBorder) {
        borderType = 1.0; // upgrade to highlight border
      } else {
        // Check expanding rings for any tile with different owner
        for (int d = 1; d <= 10; d++) {
          if (d > uHighlightThicken) break;
          bool found = false;
          // Check all tiles at Chebyshev distance d
          for (int i = -d; i <= d; i++) {
            // Top/bottom edges
            if (getOwner(tc + ivec2(i, -d)) != owner) { found = true; break; }
            if (getOwner(tc + ivec2(i,  d)) != owner) { found = true; break; }
          }
          if (!found) {
            for (int i = -d + 1; i <= d - 1; i++) {
              // Left/right edges (excluding corners already checked)
              if (getOwner(tc + ivec2(-d, i)) != owner) { found = true; break; }
              if (getOwner(tc + ivec2( d, i)) != owner) { found = true; break; }
            }
          }
          if (found) {
            borderType = 1.0; // highlight border
            break;
          }
        }
      }
    }
  }

  // A = relationship: 0.0=neutral, 0.5=friendly, 1.0=embargo
  float relation = float(maxRel) * 0.5;
  // G channel is unused (formerly emberIntensity; ember is now computed in
  // FalloutBloomPass and FalloutLightPass). B channel is unused (defense post
  // proximity is now computed per-tile by DefenseCoveragePass).
  fragColor = vec4(borderType, 0.0, 0.0, relation);
}
`,nm=`#version 300 es
layout(location = 0) in vec2 aPos;
void main() {
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}
`,rm=`#version 300 es
precision highp float;
precision highp int;

// Per-patch tile coord (integer in [0, mapW) × [0, mapH))
layout(location = 0) in vec2 aPos;

uniform vec2 uMapSize;

void main() {
  // Position the point at the center of the target pixel so a 1×1 point
  // rasterizes into exactly that texel. Same trick as TileScatterPass.
  vec2 ndc = ((aPos + 0.5) / uMapSize) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`,im=2,am=4096,om=class{constructor(e,t,n,r,i,a,o){this.highlightOwner=0,this.patchCount=0,this.patchCapacity=am,this.gpuCapacityBytes=0,this.gl=e,this.mapW=t,this.mapH=n,this.settings=o,this.tileTex=i,this.relationTex=a,this.program=z(e,rm,R(tm,{...I}),`BorderScatterPass`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uHighlightOwner=e.getUniformLocation(this.program,`uHighlightOwner`),this.uHighlightThicken=e.getUniformLocation(this.program,`uHighlightThicken`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uRelationTex`),1),this.fbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.vbo=e.createBuffer(),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,im*4,0),e.bindVertexArray(null),this.patchData=new Float32Array(am*im)}push(e,t){this.patchCount>=this.patchCapacity&&this.grow();let n=this.patchCount*im;this.patchData[n]=e,this.patchData[n+1]=t,this.patchCount++}pushWithNeighbors(e,t,n,r){if(!(this.highlightOwner!==0&&(n===this.highlightOwner||r===this.highlightOwner))){this.push(e,t),e>0&&this.push(e-1,t),e<this.mapW-1&&this.push(e+1,t),t>0&&this.push(e,t-1),t<this.mapH-1&&this.push(e,t+1);return}let i=Math.max(1,Math.floor(this.settings.mapOverlay.highlightThicken)),a=Math.max(0,e-i),o=Math.min(this.mapW-1,e+i),s=Math.max(0,t-i),c=Math.min(this.mapH-1,t+i);for(let e=s;e<=c;e++)for(let t=a;t<=o;t++)this.push(t,e)}get count(){return this.patchCount}clear(){this.patchCount=0}setHighlightOwner(e){this.highlightOwner=e}flush(){if(this.patchCount===0)return;let e=this.gl,t=this.patchCount*im,n=t*4,r=this.patchData.subarray(0,t);e.bindBuffer(e.ARRAY_BUFFER,this.vbo),n>this.gpuCapacityBytes?(e.bufferData(e.ARRAY_BUFFER,r,e.STREAM_DRAW),this.gpuCapacityBytes=n):e.bufferSubData(e.ARRAY_BUFFER,0,r);let i=this.settings.mapOverlay;e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.BLEND),e.useProgram(this.program),e.uniform2f(this.uMapSize,this.mapW,this.mapH),e.uniform1ui(this.uHighlightOwner,this.highlightOwner),e.uniform1i(this.uHighlightThicken,Math.floor(i.highlightThicken)),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.tileTex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.relationTex),e.bindVertexArray(this.vao),e.drawArrays(e.POINTS,0,this.patchCount),e.bindFramebuffer(e.FRAMEBUFFER,null),this.patchCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteFramebuffer(this.fbo),e.deleteBuffer(this.vbo),e.deleteVertexArray(this.vao)}grow(){let e=this.patchCapacity*2,t=new Float32Array(e*im);t.set(this.patchData),this.patchData=t,this.patchCapacity=e}},sm=1024,cm=class{constructor(e,t,n,r,i){this.highlightOwner=0,this.globalDirty=!0,this.gl=e,this.settings=i,this.mapW=t,this.mapH=n,this.program=z(e,nm,R(tm,{...I}),`BorderComputePass`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uHighlightOwner=e.getUniformLocation(this.program,`uHighlightOwner`),this.uHighlightThicken=e.getUniformLocation(this.program,`uHighlightThicken`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uRelationTex`),1),this.relationTex=L(e,{width:sm,height:sm,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.borderTex=L(e,{width:t,height:n,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.borderFbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.borderFbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.borderTex,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.vao=st(e),this._tileTex=r,this.scatter=new om(e,t,n,this.borderTex,r,this.relationTex,i)}setHighlightOwner(e){if(e===this.highlightOwner)return;this.highlightOwner=e;let t=this.mapW*this.mapH>4e7;this.scatter.setHighlightOwner(t?0:e),t||(this.globalDirty=!0)}updateRelations(e,t){let n=this.gl,r=Math.min(t,sm);n.bindTexture(n.TEXTURE_2D,this.relationTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,r,r,n.RED_INTEGER,n.UNSIGNED_BYTE,e),this.globalDirty=!0}markGlobalDirty(){this.globalDirty=!0}patchTile(e,t,n,r){if(this.globalDirty)return;let i=Math.min(32768,Math.max(2048,Math.floor(this.mapW*this.mapH/1e3)));if(this.scatter.count>i){this.globalDirty=!0,this.scatter.clear();return}this.scatter.pushWithNeighbors(e,t,n,r)}getBorderTex(){return this.borderTex}draw(){if(this.globalDirty){this.globalDirty=!1,this.scatter.clear();let e=this.gl,t=this.settings.mapOverlay;e.bindFramebuffer(e.FRAMEBUFFER,this.borderFbo),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.BLEND),e.useProgram(this.program),e.uniform2f(this.uMapSize,this.mapW,this.mapH);let n=this.mapW*this.mapH>4e7;e.uniform1ui(this.uHighlightOwner,n?0:this.highlightOwner),e.uniform1i(this.uHighlightThicken,Math.floor(t.highlightThicken)),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tileTex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.relationTex),e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLES,0,6),e.bindFramebuffer(e.FRAMEBUFFER,null)}else this.scatter.count>0&&this.scatter.flush()}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.borderTex),e.deleteTexture(this.relationTex),e.deleteFramebuffer(this.borderFbo),this.scatter.dispose()}},lm=`#version 300 es
precision highp float;
precision highp usampler2D;

uniform usampler2D uTileTex;
uniform sampler2D uPalette;
uniform sampler2D uBorderTex;     // RGBA8 — border flags from BorderComputePass
uniform sampler2D uDefenseCoverageTex; // R8 — 1.0 = defended by same-owner post
uniform sampler2D uAffiliation;   // 256×2 RGBA8 — affiliation colors (row 0 = border)
uniform vec2 uMapSize;
uniform int uAltView;
uniform uint uHighlightOwner;
uniform float uHighlightBrighten;
uniform float uDefenseCheckerDarken;
uniform float uEmbargoTintRatio;
uniform float uFriendlyTintRatio;
uniform vec3 uEmbargoTint;
uniform vec3 uFriendlyTint;

in vec2 vWorldPos;
out vec4 fragColor;

void main() {
  ivec2 tc = ivec2(floor(vWorldPos));
  if (tc.x < 0 || tc.y < 0 || tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y)) discard;

  uint raw = texelFetch(uTileTex, tc, 0).r;
  uint owner = raw & uint(OWNER_MASK);

  // Read pre-computed border flags from BorderComputePass
  vec4 borderData = texelFetch(uBorderTex, tc, 0);
  float borderType = borderData.r;      // 0=interior, ~0.5=normal, ~1.0=highlight
  bool defense = texelFetch(uDefenseCoverageTex, tc, 0).r > 0.5; // same-owner defense post nearby
  float relation = borderData.a;        // 0.0=neutral, ~0.5=friendly, ~1.0=embargo

  bool isBorder = borderType > 0.25;
  bool isHighlightBorder = borderType > 0.75 || (uHighlightOwner != 0u && owner == uHighlightOwner);

  // --- Border stamp: full-brightness border color ---
  if (isBorder && owner != 0u) {
    vec3 bc;
    if (uAltView != 0) {
      // Alt-view: pure affiliation color from palette row 0
      bc = texelFetch(uAffiliation, ivec2(int(owner), 0), 0).rgb;
    } else {
      float u = (float(owner) + 0.5) / float(PALETTE_SIZE);
      bc = texture(uPalette, vec2(u, 0.75)).rgb;
      if (isHighlightBorder) {
        bc = mix(bc, vec3(1.0), uHighlightBrighten);
      }
      // Relationship tint (applied BEFORE defense checkerboard, matching game)
      if (relation > 0.75) {
        bc = mix(bc, uEmbargoTint, uEmbargoTintRatio);
      } else if (relation > 0.25) {
        bc = mix(bc, uFriendlyTint, uFriendlyTintRatio);
      }
      // Defense bonus: checkerboard darken (applied AFTER tint, matching game)
      if (defense) {
        bool checker = ((tc.x + tc.y) & 1) == 1;
        if (checker) bc *= uDefenseCheckerDarken;
      }
    }
    fragColor = vec4(bc, 1.0);
    return;
  }

  discard;
}
`,um=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
uniform mat3 uCamera;
out vec2 vWorldPos;
void main() {
  vec3 clip = uCamera * vec3(aPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vWorldPos = aPos;
}
`,dm=class{constructor(e,t,n,r,i,a,o){this.defenseCoverageTex=null,this.affiliationTex=null,this.altView=!1,this.highlightOwner=0,this.gl=e,this.settings=o,this.mapW=t,this.mapH=n,this.tileTex=r,this.paletteTex=i,this.borderTex=a,this.program=z(e,um,R(lm,{PALETTE_SIZE:Xe(),...I}),`BorderStampPass`),this.uCam=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uHighlightBrighten=e.getUniformLocation(this.program,`uHighlightBrighten`),this.uDefenseCheckerDarken=e.getUniformLocation(this.program,`uDefenseCheckerDarken`),this.uEmbargoTintRatio=e.getUniformLocation(this.program,`uEmbargoTintRatio`),this.uFriendlyTintRatio=e.getUniformLocation(this.program,`uFriendlyTintRatio`),this.uEmbargoTint=e.getUniformLocation(this.program,`uEmbargoTint`),this.uFriendlyTint=e.getUniformLocation(this.program,`uFriendlyTint`),this.uAltView=e.getUniformLocation(this.program,`uAltView`),this.uHighlightOwner=e.getUniformLocation(this.program,`uHighlightOwner`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),1),e.uniform1i(e.getUniformLocation(this.program,`uBorderTex`),2),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),3),e.uniform1i(e.getUniformLocation(this.program,`uDefenseCoverageTex`),4),this.vao=lt(e,t,n)}setAltView(e){this.altView=e}setAffiliationTex(e){this.affiliationTex=e}setDefenseCoverageTex(e){this.defenseCoverageTex=e}setHighlightOwner(e){this.highlightOwner=e}draw(e){let t=this.gl,n=this.settings.mapOverlay;t.useProgram(this.program),t.uniformMatrix3fv(this.uCam,!1,e),t.uniform2f(this.uMapSize,this.mapW,this.mapH),t.uniform1ui(this.uHighlightOwner,this.highlightOwner),t.uniform1f(this.uHighlightBrighten,n.highlightBrighten),t.uniform1f(this.uDefenseCheckerDarken,n.defenseCheckerDarken),t.uniform1f(this.uEmbargoTintRatio,n.embargoTintRatio),t.uniform1f(this.uFriendlyTintRatio,n.friendlyTintRatio),t.uniform3f(this.uEmbargoTint,n.embargoTintR,n.embargoTintG,n.embargoTintB),t.uniform3f(this.uFriendlyTint,n.friendlyTintR,n.friendlyTintG,n.friendlyTintB),t.uniform1i(this.uAltView,+!!this.altView),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tileTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.paletteTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.borderTex),this.affiliationTex&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.affiliationTex)),this.defenseCoverageTex&&(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.defenseCoverageTex)),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},fm=`#version 300 es
precision highp float;
precision highp usampler2D;

// SovNation built land: what a structure does to the ground around it, on
// its owner's land only. Towns lay out a street grid of small blocks that
// thins toward the edge; farms a patchwork of ploughed fields; airports a
// runway with its centre line. When a structure is placed, its footprint
// spreads out from the centre and a gold ring with dust rolls outward.

uniform usampler2D uTiles; // R16UI, owner in the low bits
uniform float uNow;

in vec2 vTile;
flat in vec4 vSite;  // x, y, radius, kind
flat in uint vOwner;
flat in float vAge;
out vec4 fragColor;

const uint OWNER = uint(OWNER_MASK);
const float KIND_TOWN = 0.0;
const float KIND_FIELDS = 1.0;
const float KIND_AIRPORT = 2.0;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 c = vSite.xy + 0.5;
  float radius = vSite.z;
  float kind = vSite.w;
  ivec2 t = ivec2(floor(vTile));
  ivec2 size = textureSize(uTiles, 0);
  bool inside = t.x >= 0 && t.y >= 0 && t.x < size.x && t.y < size.y;
  bool mine = inside && (texelFetch(uTiles, t, 0).r & OWNER) == vOwner;
  float d = distance(vTile, c);

  vec4 col = vec4(0.0);

  // Footprint grows out from the centre over 0.9 s once placed.
  float grow = clamp(vAge / 0.9, 0.0, 1.0);
  grow = 1.0 - (1.0 - grow) * (1.0 - grow);
  float reach = radius * grow;

  if (mine && d <= reach) {
    float edge = 1.0 - smoothstep(radius * 0.7, radius, d);
    vec2 cell = floor(vTile);
    if (kind == KIND_TOWN) {
      // Streets every third tile, blocks between them; blocks thin out.
      vec2 g = mod(cell - floor(c), 3.0);
      bool street = g.x == 0.0 || g.y == 0.0;
      float h = hash(floor((cell - floor(c)) / 3.0) + vSite.xy);
      if (street) {
        col = vec4(0.58, 0.54, 0.52, 0.34 * edge);
      } else if (h > 0.9) {
        col = vec4(0.40, 0.58, 0.32, 0.30 * edge); // a park
      } else if (h < 0.3 + 0.6 * edge) {
        // A block: lit roof edge on the top-left, shade bottom-right.
        vec2 f = fract(vTile);
        float lit = (f.x < 0.2 || f.y < 0.2) ? 0.12 : 0.0;
        float shade = (f.x > 0.8 || f.y > 0.8) ? -0.1 : 0.0;
        vec3 roof = mix(vec3(0.86, 0.80, 0.72), vec3(0.70, 0.40, 0.34),
                        hash(cell));
        col = vec4(roof + lit + shade, 0.42 * (0.4 + 0.6 * edge));
      }
    } else if (kind == KIND_FIELDS) {
      // Fields of 4x3 tiles, each its own crop and furrow direction.
      vec2 plot = floor((vTile - c) / vec2(4.0, 3.0));
      float h = hash(plot + vSite.xy);
      vec3 crop = h < 0.33 ? vec3(0.86, 0.74, 0.38)
                : h < 0.66 ? vec3(0.52, 0.66, 0.32)
                           : vec3(0.62, 0.48, 0.30);
      vec2 local = (vTile - c) * 3.0;
      float furrow = h > 0.5 ? fract(local.x) : fract(local.y);
      float line = step(0.6, furrow) * 0.12;
      vec2 pf = fract((vTile - c) / vec2(4.0, 3.0));
      bool hedge = pf.x < 0.06 || pf.y < 0.08;
      col = hedge ? vec4(0.22, 0.30, 0.16, 0.40 * edge)
                  : vec4(crop - line, 0.38 * edge);
    } else if (kind == KIND_AIRPORT) {
      vec2 p = vTile - c;
      float halfLen = radius * 0.9;
      if (abs(p.y) < 1.4 && abs(p.x) < halfLen) {
        bool centre = abs(p.y) < 0.2 && fract(p.x * 0.4) < 0.5;
        bool ends = abs(p.x) > halfLen - 1.2 && fract(p.y * 2.5) < 0.5;
        vec3 tarmac = vec3(0.24, 0.23, 0.26);
        col = vec4((centre || ends) ? vec3(0.95, 0.93, 0.86) : tarmac, 0.75);
      } else if (p.y > 1.4 && p.y < 5.0 && abs(p.x) < 4.0) {
        col = vec4(0.40, 0.38, 0.40, 0.45); // apron
      } else {
        col = vec4(0.55, 0.62, 0.40, 0.2 * edge); // mown grass
      }
    }
    // A soft rim where the footprint is still spreading.
    if (grow < 1.0) {
      float rim = 1.0 - smoothstep(0.0, 1.2, reach - d);
      vec3 base = col.a > 0.0 ? col.rgb : vec3(0.84, 0.71, 0.42);
      col = vec4(mix(base, vec3(0.84, 0.71, 0.42), rim * 0.7),
                 mix(col.a, 0.6, rim * 0.7));
    }
  }

  // Placement burst: a gold ring and a puff of dust rolling outward.
  if (vAge < 1.6) {
    float k = vAge / 1.6;
    float ringR = 1.5 + (radius * 0.9 + 3.0) * (1.0 - (1.0 - k) * (1.0 - k));
    float ring = 1.0 - smoothstep(0.0, 0.9, abs(d - ringR));
    float fade = 1.0 - k;
    vec4 burst = vec4(0.95, 0.80, 0.45, ring * fade * 0.85);
    float speck = hash(floor(vTile * 2.0) + floor(vAge * 12.0));
    if (speck > 0.93 && d < ringR && d > ringR * 0.4) {
      burst = max(burst, vec4(0.92, 0.86, 0.74, 0.55 * fade));
    }
    // Flash at the centre the moment it lands.
    float flash = (1.0 - smoothstep(0.0, 2.5, d)) * (1.0 - smoothstep(0.0, 0.35, vAge));
    burst = max(burst, vec4(1.0, 0.95, 0.8, flash * 0.8));
    // Over bare ground the burst keeps its own colour (no darkening).
    float over = col.a > 0.0 ? burst.a : 1.0;
    col = vec4(mix(col.rgb, burst.rgb, over), max(col.a, burst.a));
  }

  if (col.a <= 0.004) discard;
  fragColor = col;
}
`,pm=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
// Per instance: x, y, radius (tiles), kind
layout(location = 1) in vec4 aSite;
// Per instance: owner small id, birth time (ms, same clock as uNow)
layout(location = 2) in vec2 aMeta;

uniform mat3 uCamera;
uniform float uNow;

out vec2 vTile;
flat out vec4 vSite;
flat out uint vOwner;
flat out float vAge;

void main() {
  float age = (uNow - aMeta.y) / 1000.0;
  // The placement ring reaches past the footprint for its first second.
  float reach = aSite.z + 1.0 + (age < 1.6 ? aSite.z * 0.9 + 3.0 : 0.0);
  vec2 lo = aSite.xy + 0.5 - vec2(reach);
  vec2 hi = aSite.xy + 0.5 + vec2(reach);
  vTile = mix(lo, hi, aPos);
  vSite = aSite;
  vOwner = uint(aMeta.x + 0.5);
  vAge = age;
  vec3 clip = uCamera * vec3(vTile, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,mm=0,hm=1,gm=2;function _m(e,t){let n=Math.max(1,t);switch(e){case`City`:return{kind:mm,radius:Math.min(18,7+n*2)};case`Port`:case`Factory`:return{kind:mm,radius:Math.min(12,6+n)};case`Farm`:return{kind:hm,radius:Math.min(16,7+n*2)};case`Grain Fields`:case`Plantation`:return{kind:hm,radius:9};case`Airport`:return{kind:gm,radius:12};default:return null}}var vm=6,ym=-1e7,bm=class{constructor(e,t){this.gl=e,this.tileTex=t,this.data=new Float32Array,this.count=0,this.born=new Map,this.synced=!1,this.t0=performance.now(),this.program=z(e,pm,R(fm,{OWNER_MASK:I.OWNER_MASK}),`BuiltLandPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTiles=e.getUniformLocation(this.program,`uTiles`),this.uNow=e.getUniformLocation(this.program,`uNow`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,vm*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,vm*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}now(){return performance.now()-this.t0}update(e,t){let n=this.now(),r=[],i=new Set;for(let a of e.values()){if(!a.isActive)continue;let e=_m(a.unitType,a.level);if(e===null)continue;i.add(a.id);let o=this.born.get(a.id);o===void 0&&(o=this.synced?n:ym,this.born.set(a.id,o));let s=a.pos%t,c=(a.pos-s)/t;r.push(s,c,e.radius,e.kind,a.ownerID,o)}for(let e of this.born.keys())i.has(e)||this.born.delete(e);this.synced=!0,this.count=r.length/vm,this.data.length<r.length&&(this.data=new Float32Array(Math.max(r.length,this.data.length*2))),this.data.set(r);let a=this.gl;a.bindBuffer(a.ARRAY_BUFFER,this.instBuf),a.bufferData(a.ARRAY_BUFFER,this.data.subarray(0,r.length),a.DYNAMIC_DRAW)}draw(e){if(this.count===0)return;let t=this.gl;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1f(this.uNow,this.now()),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tileTex),t.uniform1i(this.uTiles,0),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,6,this.count),t.bindVertexArray(null)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.instBuf)}},xm=`#version 300 es
precision highp float;
precision highp usampler2D;

// SovNation coastal battery: the rampart along its owner's shore inside the
// battery's zone, drawn as a stone wall with a lit top, a shaded face toward
// the sea and crenels; and the zone's edge as a faint dashed ring.

uniform sampler2D uTerrain; // RGBA8, alpha = kind/height tag
uniform usampler2D uTiles;  // R16UI, owner in the low bits
uniform vec3 uBattery;      // x, y, radius in tiles
uniform uint uOwner;        // small id of the battery's owner
uniform vec3 uColor;        // owner's tone
uniform float uTime;        // seconds, for the raise-up when built
uniform float uAge;         // seconds since the wall was first drawn

in vec2 vTile;
out vec4 fragColor;

const float TAG_LAND = 128.0;
const uint OWNER = uint(OWNER_MASK);

bool isLandAt(ivec2 t) {
  ivec2 size = textureSize(uTerrain, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) return true;
  return texelFetch(uTerrain, t, 0).a * 255.0 + 0.5 >= TAG_LAND;
}

bool mineAt(ivec2 t) {
  return (texelFetch(uTiles, t, 0).r & OWNER) == uOwner;
}

void main() {
  ivec2 t = ivec2(floor(vTile));
  vec2 local = fract(vTile);
  float d = distance(vec2(t) + 0.5, uBattery.xy + 0.5);

  // The zone's edge: a dashed ring in the owner's tone.
  float ring = abs(distance(vTile, uBattery.xy + 0.5) - uBattery.z);
  float ang = atan(vTile.y - uBattery.y, vTile.x - uBattery.x);
  float dash = step(0.5, fract(ang * uBattery.z / 6.2832 / 3.0));
  vec4 outColor = vec4(0.0);
  if (ring < 0.35 && dash > 0.5) {
    outColor = vec4(mix(uColor, vec3(0.95, 0.9, 0.8), 0.4), 0.45);
  }

  if (d <= uBattery.z && isLandAt(t) && mineAt(t)) {
    bool w = !isLandAt(t + ivec2(-1, 0));
    bool e = !isLandAt(t + ivec2(1, 0));
    bool n = !isLandAt(t + ivec2(0, -1));
    bool s = !isLandAt(t + ivec2(0, 1));
    // The wall is two tiles thick: the shore and the row behind it (the
    // walk on top, lit, with no face).
    bool behind =
      !isLandAt(t + ivec2(-2, 0)) || !isLandAt(t + ivec2(2, 0)) ||
      !isLandAt(t + ivec2(0, -2)) || !isLandAt(t + ivec2(0, 2)) ||
      !isLandAt(t + ivec2(-1, -1)) || !isLandAt(t + ivec2(1, 1)) ||
      !isLandAt(t + ivec2(1, -1)) || !isLandAt(t + ivec2(-1, 1));
    if (!(w || e || n || s) && behind) {
      float rise = clamp(uAge, 0.0, 1.0);
      vec3 walk = mix(vec3(0.9, 0.85, 0.74), uColor, 0.18) * 1.04;
      walk *= 1.0 - 0.06 * step(0.9, max(local.x, local.y));
      outColor = vec4(walk, 0.9 * rise);
    } else if (w || e || n || s) {
      // Rises from the ground over its first second.
      float rise = clamp(uAge, 0.0, 1.0);
      vec3 stone = mix(vec3(0.83, 0.77, 0.66), uColor, 0.22);
      // Crenels: every other tile along the shore stands a step higher.
      bool merlon = ((t.x + t.y) & 1) == 0;
      vec3 c = stone * (merlon ? 1.08 : 0.92);
      // The face toward the sea, in shade: the wall stands up off the map.
      float face = 0.0;
      if (w) face = max(face, step(local.x, 0.32));
      if (e) face = max(face, step(0.68, local.x));
      if (n) face = max(face, step(local.y, 0.32));
      if (s) face = max(face, step(0.68, local.y));
      c *= 1.0 - face * 0.38;
      // A lit top edge and a thin mortar line.
      c += vec3(0.08) * step(0.82, 1.0 - abs(local.y - 0.5) * 2.0) * (1.0 - face);
      float mortar = step(0.94, max(local.x, local.y));
      c *= 1.0 - mortar * 0.25;
      outColor = vec4(c, 0.95 * rise);
    }
  }
  if (outColor.a <= 0.0) discard;
  fragColor = outColor;
}
`,Sm=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec3 uBattery; // x, y, radius in tiles

out vec2 vTile;

void main() {
  vec2 lo = uBattery.xy - vec2(uBattery.z + 2.0);
  vec2 hi = uBattery.xy + vec2(uBattery.z + 3.0);
  vTile = mix(lo, hi, aPos);
  vec3 clip = uCamera * vec3(vTile, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Cm=class{constructor(e,t,n){this.gl=e,this.terrainTex=t,this.tileTex=n,this.batteries=[],this.firstSeen=new Map,this.u={},this.program=z(e,Sm,R(xm,{OWNER_MASK:I.OWNER_MASK}),`CoastalWallPass`);for(let t of[`uCamera`,`uBattery`,`uTerrain`,`uTiles`,`uOwner`,`uColor`,`uTime`,`uAge`])this.u[t]=e.getUniformLocation(this.program,t);this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}setBatteries(e){this.batteries=e;let t=performance.now(),n=new Set(e.map(e=>e.id));for(let n of e)this.firstSeen.has(n.id)||this.firstSeen.set(n.id,t);for(let e of this.firstSeen.keys())n.has(e)||this.firstSeen.delete(e)}draw(e){if(this.batteries.length===0)return;let t=this.gl,n=performance.now();t.useProgram(this.program),t.uniformMatrix3fv(this.u.uCamera,!1,e),t.uniform1f(this.u.uTime,n/1e3),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.terrainTex()),t.uniform1i(this.u.uTerrain,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.tileTex),t.uniform1i(this.u.uTiles,1),t.bindVertexArray(this.vao);for(let e of this.batteries){t.uniform3f(this.u.uBattery,e.x,e.y,e.radius),t.uniform1ui(this.u.uOwner,e.owner),t.uniform3f(this.u.uColor,e.color[0],e.color[1],e.color[2]);let r=this.firstSeen.get(e.id)??n;t.uniform1f(this.u.uAge,(n-r)/1e3),t.drawArrays(t.TRIANGLES,0,6)}t.bindVertexArray(null),t.activeTexture(t.TEXTURE0)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao)}},wm=`#version 300 es
precision highp float;

uniform vec2 uMapSize;
uniform float uCellSize;
uniform float uZoom;
uniform float uFontSize;
uniform sampler2D uGlyphTex;
uniform float uOpacity;

in vec2 vWorldPos;
out vec4 fragColor;

const float GLYPH_COUNT = 36.0;  // 0-9, A-Z

void main() {
  vec2 wp = vWorldPos;
  if (wp.x < 0.0 || wp.y < 0.0 || wp.x >= uMapSize.x || wp.y >= uMapSize.y)
    discard;

  float cs = uCellSize;
  float px = 1.0 / uZoom;       // 1 screen pixel in world units
  float lineW = px * 1.25;

  // Grid cell index + position within cell
  int cellCol = int(floor(wp.x / cs));
  int cellRow = int(floor(wp.y / cs));
  float localX = wp.x - float(cellCol) * cs;
  float localY = wp.y - float(cellRow) * cs;

  // --- Grid lines (at cell boundaries) ---
  if (localX < lineW || localY < lineW) {
    fragColor = vec4(1.0, 1.0, 1.0, uOpacity);
    return;
  }

  // --- Labels (only when cells are large enough on screen) ---
  float cellScreenPx = cs * uZoom;
  if (cellScreenPx < 60.0) discard;

  float fontSize = clamp(uFontSize + (uZoom - 1.0) * 1.2, uFontSize * 0.9, uFontSize * 1.6);
  float gw = fontSize * 0.6 * px;   // glyph width in world units
  float gh = fontSize * px;          // glyph height
  float pad = 8.0 * px;              // padding from cell corner

  float lx = localX - pad;
  float ly = localY - pad;

  // Compute label characters: row alpha + col digits
  // Atlas indices: 0-9 = digits '0'-'9', 10-35 = letters 'A'-'Z'
  int c0, c1 = -1, c2 = -1, c3 = -1;
  int nc;

  // Row part (A, B, ..., Z, AA, AB, ...)
  if (cellRow < 26) {
    c0 = cellRow + 10;
    nc = 1;
  } else {
    c0 = (cellRow / 26 - 1) + 10;
    c1 = (cellRow % 26) + 10;
    nc = 2;
  }

  // Col part (1-indexed: 1, 2, ..., 50)
  int colNum = cellCol + 1;
  if (nc == 1) {
    if (colNum < 10) { c1 = colNum; nc = 2; }
    else { c1 = colNum / 10; c2 = colNum % 10; nc = 3; }
  } else {
    if (colNum < 10) { c2 = colNum; nc = 3; }
    else { c2 = colNum / 10; c3 = colNum % 10; nc = 4; }
  }

  float totalW = float(nc) * gw;

  // Check if on actual glyph
  if (lx < 0.0 || ly < 0.0 || lx >= totalW || ly >= gh) {
    discard;
  }

  int ci = int(floor(lx / gw));
  if (ci < nc) {
    int g;
    if (ci == 0) g = c0;
    else if (ci == 1) g = c1;
    else if (ci == 2) g = c2;
    else g = c3;

    float cu = fract(lx / gw);
    float cv = ly / gh;
    float au = (float(g) + cu) / GLYPH_COUNT;
    vec4 gColor = texture(uGlyphTex, vec2(au, cv));
    fragColor = gColor.a * vec4(gColor.rgb, uOpacity);
    return;
  }
}
`,Tm=10,Em=50,Dm=2,Om=24,km=36,Am=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ`,jm=class{constructor(e,t,n,r){this.gl=e,this.mapW=t,this.mapH=n,this.cellSize=Mm(t,n),this.settings=r,this.glyphTex=this.createGlyphAtlas(),this.program=z(e,Qt,wm,`CoordinateGridPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uCellSize=e.getUniformLocation(this.program,`uCellSize`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uFontSize=e.getUniformLocation(this.program,`uFontSize`),this.uOpacity=e.getUniformLocation(this.program,`uOpacity`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uGlyphTex`),0),this.vao=lt(e,t,n)}draw(e,t){let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform2f(this.uMapSize,this.mapW,this.mapH),n.uniform1f(this.uCellSize,this.cellSize),n.uniform1f(this.uZoom,t),n.uniform1f(this.uFontSize,this.settings.altView.gridFontSize),n.uniform1f(this.uOpacity,this.settings.mapOverlay.coordinateGridOpacity),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.glyphTex),n.bindVertexArray(this.vao),n.drawArrays(n.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao),e.deleteTexture(this.glyphTex)}createGlyphAtlas(){let e=document.createElement(`canvas`);e.width=36*Om,e.height=km;let t=e.getContext(`2d`);t.clearRect(0,0,e.width,e.height),t.strokeStyle=`black`,t.lineWidth=4,t.fillStyle=`white`,t.font=`bold ${km-8}px monospace`,t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<36;e++)t.strokeText(Am[e],e*Om+Om/2,km/2),t.fillText(Am[e],e*Om+Om/2,km/2);let n=this.gl,r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}};function Mm(e,t){let n=Math.min(e,t)/Tm,r=Math.max(1,Math.round(t/n)),i=Math.max(1,Math.round(e/n));if(i>Em){let n=Math.floor(Em*t/e);r=Math.max(Dm,Math.min(r,n)),i=Em}return Math.min(e/i,t/r)}var Nm=`#version 300 es
precision highp float;

in vec2 vLocal; // [-1, +1]

uniform vec3 uColor;
uniform float uIsDiagonal;
uniform float uAlpha;

uniform sampler2D uStatusAtlas;
uniform float uHasAtlas;

out vec4 fragColor;

const float LINE_HALF_W = 0.08; // line half-width (normalized to quad)
const float GAP = 0.15;         // center gap radius (normalized)
const float AA = 0.02;          // anti-alias width

const vec3 OUTLINE_BLACK = vec3(0.0);
const vec3 ALLIANCE_GREEN = vec3(0.0, 0.9, 0.2); // Official Alliance Green

// 8 unit directions for the outline dilation sample ring (matching status-icon.frag.glsl)
const vec2 kRing[8] = vec2[8](
  vec2(1.0, 0.0), vec2(-1.0, 0.0), vec2(0.0, 1.0), vec2(0.0, -1.0),
  vec2(0.707, 0.707), vec2(-0.707, 0.707),
  vec2(0.707, -0.707), vec2(-0.707, -0.707)
);

void main() {
  if (uIsDiagonal > 0.5) {
    // 1. Calculate Diagonal X with black outline
    float d1 = abs(vLocal.x - vLocal.y) * 0.7071;
    float d2 = abs(vLocal.x + vLocal.y) * 0.7071;
    float minD = min(d1, d2);
    float circleMask = 1.0 - smoothstep(0.85, 0.98, length(vLocal));
    float lineAlpha = (1.0 - smoothstep(0.08, 0.16, minD)) * circleMask;
    float outlineAlpha = (1.0 - smoothstep(0.20, 0.30, minD)) * circleMask;
    float blend = outlineAlpha > 0.01 ? lineAlpha / outlineAlpha : 1.0;
    vec3 xCol = mix(OUTLINE_BLACK, uColor, blend);
    float xAlpha = outlineAlpha;

    // 2. Alliance Handshake Icon with 8-ring dark outline (matching status-icon.frag.glsl)
    vec4 iconTexel = vec4(0.0);
    if (uHasAtlas > 0.5) {
      // Map vLocal [-1.10, +1.10] to icon UV [0, 1] (Y flipped for WebGL)
      vec2 iconUV = vec2(
        (vLocal.x / 1.50) + 0.5,
        1.0 - ((vLocal.y / 1.50) + 0.5)
      );

      if (iconUV.x >= 0.0 && iconUV.x <= 1.0 && iconUV.y >= 0.0 && iconUV.y <= 1.0) {
        // Handshake Icon UV in status-atlas.png (col 0, row 1, cell 256x256, 16px pad)
        // mix(16/768, 240/768, iconUV.x) and mix(272/1024, 496/1024, iconUV.y)
        vec2 atlasUV = vec2(
          mix(0.0208333, 0.3125, iconUV.x),
          mix(0.265625, 0.484375, iconUV.y)
        );
        iconTexel = texture(uStatusAtlas, atlasUV);

        // 8-ring dark outline dilation (matching status-icon.frag.glsl)
        float uStatusOutlinePx = 4.0; // 4px outline radius
        vec2 uStatusTexel = vec2(1.0 / 768.0, 1.0 / 1024.0);
        vec2 sampleStep = uStatusTexel * uStatusOutlinePx;
        float ring = 0.0;
        for (int i = 0; i < 8; i++) {
          ring = max(ring, texture(uStatusAtlas, atlasUV + kRing[i] * sampleStep).a);
        }
        float outlineA = ring * (1.0 - iconTexel.a);
        iconTexel = vec4(mix(OUTLINE_BLACK, iconTexel.rgb, iconTexel.a), max(iconTexel.a, outlineA));
      }
    }

    // 3. Composite Alliance Handshake OVER the Red X reticle
    vec3 finalCol = mix(xCol, iconTexel.rgb, iconTexel.a);
    float finalAlpha = max(xAlpha, iconTexel.a);

    if (finalAlpha < 0.01) discard;
    fragColor = vec4(finalCol, finalAlpha * uAlpha);
  } else {
    float ax = abs(vLocal.x);
    float ay = abs(vLocal.y);

    // Horizontal arm: |y| < lineWidth, |x| > gap
    float hMask = smoothstep(LINE_HALF_W + AA, LINE_HALF_W - AA, ay)
                * smoothstep(GAP - AA, GAP + AA, ax)
                * (1.0 - smoothstep(1.0 - AA, 1.0, ax));

    // Vertical arm: |x| < lineWidth, |y| > gap
    float vMask = smoothstep(LINE_HALF_W + AA, LINE_HALF_W - AA, ax)
                * smoothstep(GAP - AA, GAP + AA, ay)
                * (1.0 - smoothstep(1.0 - AA, 1.0, ay));

    float mask = max(hMask, vMask);
    if (mask < 0.01) discard;

    fragColor = vec4(uColor, mask * 0.9);
  }
}
`,Pm=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos; // [0,1] quad

uniform mat3 uCamera;
uniform vec2 uCenter;    // world tile coords
uniform float uHalfSize; // half-size in pixels (screen space)
uniform vec2 uViewport;  // canvas width, height in pixels

out vec2 vLocal; // [-1, +1]

void main() {
  vLocal = aPos * 2.0 - 1.0;

  // Project center to clip space
  vec3 clip = uCamera * vec3(uCenter + 0.5, 1.0);

  // Offset in screen pixels → NDC
  vec2 pixelToNDC = 2.0 / uViewport;
  gl_Position = vec4(clip.xy + vLocal * uHalfSize * pixelToNDC, 0.0, 1.0);
}
`,Fm=M(`atlases/status-atlas.png`),Im=20,Lm=new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),Rm=class{constructor(e){this.statusAtlasTex=null,this.disposed=!1,this.active=!1,this.centerX=0,this.centerY=0,this.canBuild=!1,this.blockedXTile=null,this.gl=e,this.program=z(e,Pm,Nm,`CrosshairPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uCenter=e.getUniformLocation(this.program,`uCenter`),this.uHalfSize=e.getUniformLocation(this.program,`uHalfSize`),this.uViewport=e.getUniformLocation(this.program,`uViewport`),this.uColor=e.getUniformLocation(this.program,`uColor`),this.uIsDiagonal=e.getUniformLocation(this.program,`uIsDiagonal`),this.uAlpha=e.getUniformLocation(this.program,`uAlpha`),this.uStatusAtlas=e.getUniformLocation(this.program,`uStatusAtlas`),this.uHasAtlas=e.getUniformLocation(this.program,`uHasAtlas`);let t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{if(!this.gl||this.disposed)return;let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),this.statusAtlasTex=n},t.src=Fm,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,Lm,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}updateGhostPreview(e){e&&(e.ghostType===`Warship`||e.ghostType===`MIRV`)?(this.active=!0,this.centerX=e.tileX,this.centerY=e.tileY,this.canBuild=e.canBuild||e.canUpgrade):this.active=!1}triggerBlockedFlash(e,t){this.blockedXTile={x:e,y:t,startTime:Date.now(),duration:600}}draw(e){let t=this.gl,n=Date.now();if(this.blockedXTile){let r=n-this.blockedXTile.startTime;if(r<this.blockedXTile.duration){let n=r/this.blockedXTile.duration,i=1-(1-n)*(1-n),a=this.blockedXTile.y-i*2,o=Math.max(0,1-i*i);t.useProgram(this.program),this.statusAtlasTex?(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.statusAtlasTex),t.uniform1i(this.uStatusAtlas,1),t.uniform1f(this.uHasAtlas,1)):t.uniform1f(this.uHasAtlas,0),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uCenter,this.blockedXTile.x,a),t.uniform1f(this.uHalfSize,Im*2.2),t.uniform2f(this.uViewport,t.drawingBufferWidth,t.drawingBufferHeight),t.uniform3f(this.uColor,1,.05,.05),t.uniform1f(this.uIsDiagonal,1),t.uniform1f(this.uAlpha,o),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6)}else this.blockedXTile=null}this.active&&(t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uCenter,this.centerX,this.centerY),t.uniform1f(this.uHalfSize,Im),t.uniform2f(this.uViewport,t.drawingBufferWidth,t.drawingBufferHeight),t.uniform1f(this.uIsDiagonal,0),t.uniform1f(this.uAlpha,1),this.canBuild?t.uniform3f(this.uColor,.9,.15,.15):t.uniform3f(this.uColor,.4,.1,.1),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6))}dispose(){this.disposed=!0;let e=this.gl;this.statusAtlasTex&&=(e.deleteTexture(this.statusAtlasTex),null),e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},zm=`#version 300 es
precision highp float;
precision highp usampler2D;

// Writes 1.0 into the coverage texture for every tile within \`uRange\` of the
// post being stamped AND owned by that post's owner. The texture is cleared to
// 0 first, so a tile no post touches stays 0. Overlapping circles from the same
// owner compose as a boolean union (1.0 over 1.0 is still 1.0 — no blending);
// circles from other owners discard at this tile and leave it untouched.

uniform usampler2D uTileTex;  // R16UI — tile state per cell
uniform vec2 uMapSize;
uniform float uRange;

flat in vec2 vPostCenter;
flat in float vOwner;

out vec4 fragColor;

void main() {
  ivec2 tc = ivec2(gl_FragCoord.xy);
  if (tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y)) discard;

  // Circle test in tile-integer space (matches the old per-fragment loop).
  float dx = float(tc.x) - vPostCenter.x;
  float dy = float(tc.y) - vPostCenter.y;
  if (dx * dx + dy * dy > uRange * uRange) discard;

  // Same-owner test: only the tile's own owner's posts defend it.
  uint owner = texelFetch(uTileTex, tc, 0).r & uint(OWNER_MASK);
  if (owner != uint(vOwner)) discard;

  fragColor = vec4(1.0);
}
`,Bm=`#version 300 es
precision highp float;

// One instanced quad per defense post. The quad is a box centered on the post,
// sized to cover the post's range; the fragment shader trims it to a circle and
// filters by tile owner. See DefenseCoveragePass.

layout(location = 0) in vec2 aCorner;  // unit quad corner, [0,1]²
layout(location = 1) in vec3 aPost;     // (tileX, tileY, ownerID)

uniform vec2 uMapSize;
uniform float uRange;

flat out vec2 vPostCenter;
flat out float vOwner;

void main() {
  vPostCenter = aPost.xy;
  vOwner = aPost.z;

  // Box spanning [center - range, center + range] in tile coords, plus a
  // 1-tile margin so the boundary tiles at exactly \`range\` are rasterized
  // (their pixel centers sit just past the un-padded edge).
  vec2 tilePos = aPost.xy + (aCorner * 2.0 - 1.0) * (uRange + 1.0);

  // Tile-resolution FBO (viewport = map size), so map straight to clip space.
  vec2 ndc = (tilePos / uMapSize) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
}
`,Vm=3,Hm=128,Um=class{constructor(e,t,n,r,i){this.count=0,this.fullDirty=!0,this.dirtyList=[],this.gl=e,this.settings=i,this.mapW=t,this.mapH=n,this.tileTex=r,this.blocksX=Math.ceil(t/Hm),this.blocksY=Math.ceil(n/Hm),this.dirtyBlock=new Uint8Array(this.blocksX*this.blocksY),this.fullFallback=Math.floor(this.blocksX*this.blocksY/2),this.program=z(e,Bm,R(zm,{OWNER_MASK:I.OWNER_MASK}),`DefenseCoveragePass`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uRange=e.getUniformLocation(this.program,`uRange`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),this.coverageTex=L(e,{width:t,height:n,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.fbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.coverageTex,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.quadBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quadBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW);let a=e.createBuffer();this.instanceBuf=new Ze(e,a,256,Vm),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.quadBuf),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,Vm*4,0),e.vertexAttribDivisor(1,1),e.bindVertexArray(null)}updateDefensePosts(e){this.count=e.length,this.instanceBuf.ensureCapacity(e.length);let t=this.instanceBuf.float32;for(let n=0;n<e.length;n++){let r=e[n],i=n*Vm;t[i]=r.x,t[i+1]=r.y,t[i+2]=r.ownerID}if(e.length>0){let t=this.gl;t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf.buffer),t.bufferSubData(t.ARRAY_BUFFER,0,this.instanceBuf.float32,0,e.length*Vm)}this.fullDirty=!0}markTileDirty(e,t){let n=e/Hm|0,r=(t/Hm|0)*this.blocksX+n;this.dirtyBlock[r]===0&&(this.dirtyBlock[r]=1,this.dirtyList.push(r))}markDirty(){this.fullDirty=!0}getCoverageTex(){return this.coverageTex}draw(){if(!this.fullDirty&&this.dirtyList.length===0)return;if(this.count===0){if(this.fullDirty){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.SCISSOR_TEST),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),this.fullDirty=!1}for(let e of this.dirtyList)this.dirtyBlock[e]=0;this.dirtyList.length=0;return}let e=this.gl;if(e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.useProgram(this.program),e.uniform2f(this.uMapSize,this.mapW,this.mapH),e.uniform1f(this.uRange,this.settings.mapOverlay.defensePostRange),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.tileTex),e.bindVertexArray(this.vao),this.fullDirty||this.dirtyList.length>this.fullFallback)e.disable(e.SCISSOR_TEST),e.clear(e.COLOR_BUFFER_BIT),this.count>0&&e.drawArraysInstanced(e.TRIANGLES,0,6,this.count);else{e.enable(e.SCISSOR_TEST);for(let t of this.dirtyList){let n=t%this.blocksX*Hm,r=(t/this.blocksX|0)*Hm,i=Math.min(Hm,this.mapW-n),a=Math.min(Hm,this.mapH-r);e.scissor(n,r,i,a),e.clear(e.COLOR_BUFFER_BIT),this.count>0&&e.drawArraysInstanced(e.TRIANGLES,0,6,this.count)}e.disable(e.SCISSOR_TEST)}for(let e of this.dirtyList)this.dirtyBlock[e]=0;this.dirtyList.length=0,this.fullDirty=!1,e.bindFramebuffer(e.FRAMEBUFFER,null)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.coverageTex),e.deleteFramebuffer(this.fbo),e.deleteBuffer(this.quadBuf),e.deleteVertexArray(this.vao),this.instanceBuf.dispose()}},Wm=`#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform float uBloomCoverage;
in vec2 vUV;
out vec4 fragColor;
void main() {
  vec4 bloom = texture(uTex, vUV);
  fragColor = bloom * uBloomCoverage;
}
`,Gm=`#version 300 es
precision highp float;
precision highp usampler2D;
uniform usampler2D uTileTex;
uniform vec2 uMapSize;
uniform float uTick;
uniform float uTileScale;

uniform float uBroilSpeedCold;
uniform float uBroilSpeedHot;
uniform float uNoiseFreq1;
uniform float uNoiseFreq2;
uniform float uContrastLoCold;
uniform float uContrastLoHot;
uniform float uContrastHiCold;
uniform float uContrastHiHot;
uniform float uMetaFreq;
uniform float uIntensityCold;
uniform float uIntensityHot;
uniform float uMetaInfluenceCold;
uniform float uMetaInfluenceHot;
uniform float uOpacityFadeEnd;
uniform vec3 uBloomColor;
uniform vec3 uParticleColorDark;
uniform vec3 uParticleColorBright;
uniform float uParticleThresholdUnowned;
uniform float uParticleThresholdOwned;
uniform float uParticleFlickerSpeed;
uniform float uParticleStrength;
uniform float uParticleFreshScale;

uniform sampler2D uHeatTex;

out vec4 fragColor;

float hash3(vec3 p) {
  return fract(sin(dot(mod(p, 6.2831853), vec3(127.1, 311.7, 74.7))) * 43758.5453);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash3(i);
  float n100 = hash3(i + vec3(1, 0, 0));
  float n010 = hash3(i + vec3(0, 1, 0));
  float n110 = hash3(i + vec3(1, 1, 0));
  float n001 = hash3(i + vec3(0, 0, 1));
  float n101 = hash3(i + vec3(1, 0, 1));
  float n011 = hash3(i + vec3(0, 1, 1));
  float n111 = hash3(i + vec3(1, 1, 1));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z);
}

void main() {
  // Bloom FBO is mapW/uTileScale × mapH/uTileScale; each output pixel maps
  // to the center tile of its uTileScale×uTileScale block. Still deterministic
  // and camera-independent — just sparser than 1:1.
  ivec2 tc = ivec2(gl_FragCoord.xy * uTileScale);
  if (tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y)) discard;

  uint raw = texelFetch(uTileTex, tc, 0).r;
  if ((raw & (1u << FALLOUT_BIT)) == 0u) discard;
  uint owner = raw & uint(OWNER_MASK);

  float heat = texelFetch(uHeatTex, tc, 0).r;
  vec2 tileCenter = vec2(tc) + 0.5;

  float speed = mix(uBroilSpeedCold, uBroilSpeedHot, heat);
  float t = uTick * speed;

  float n1 = vnoise3(vec3(tileCenter * uNoiseFreq1, t));
  float n2 = vnoise3(vec3(tileCenter * uNoiseFreq2, t * 1.3));
  float broil = n1 * 0.6 + n2 * 0.4;

  float lo = mix(uContrastLoCold, uContrastLoHot, heat);
  float hi = mix(uContrastHiCold, uContrastHiHot, heat);
  broil = smoothstep(lo, hi, broil);

  float meta = vnoise3(vec3(tileCenter * uMetaFreq, t * 0.5));

  float baseIntensity = mix(uIntensityCold, uIntensityHot, heat);
  float metaInfluence = mix(uMetaInfluenceCold, uMetaInfluenceHot, heat);
  float intensity = baseIntensity * mix(1.0, meta, metaInfluence);

  float opacity = smoothstep(0.0, uOpacityFadeEnd, heat);

  fragColor = vec4(uBloomColor, 1.0) * broil * intensity * opacity;

  // Particle dots — sharper per-tile flicker gated by a stochastic hash.
  // (Relocated here from BorderStampPass; this is fallout-domain logic.)
  vec2 tcMod = mod(vec2(tc), 6.2831853);
  float h1 = fract(sin(tcMod.x * 12.9898 + tcMod.y * 78.233) * 43758.5453);
  float h2 = fract(sin(tcMod.x * 63.7 + tcMod.y * 157.3) * 23421.631);
  float pThresh = (owner == 0u) ? uParticleThresholdUnowned : uParticleThresholdOwned;
  if (h2 > pThresh) {
    // Per-tile rate variation breaks the global rhythm so tiles don't all
    // pulse at the same frequency. h1 spans [0,1] → rate spans 0.4×–1.6× base.
    float tileRate = uParticleFlickerSpeed * (0.4 + h1 * 1.2);
    float flick = max(0.0, sin(mod(uTick * tileRate, 6.2831853) + h1 * 12.0) * 0.8 + 0.2);
    flick *= flick;
    // Dampen when fresh (high heat); ramp to full as heat decays.
    flick *= mix(uParticleFreshScale, 1.0, 1.0 - heat);
    // Fade dots out with the glow. Heat decays to 0, but the fallout bit is
    // permanent on tiles that stay unowned, so without this the dots flicker
    // forever once the bloom is gone.
    flick *= opacity;
    vec3 pc = mix(uParticleColorDark, uParticleColorBright, h1) * flick * uParticleStrength;
    float pa = max(pc.r, max(pc.g, pc.b));
    fragColor += vec4(pc, pa);
  }
}
`,Km=`#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uDir;
in vec2 vUV;
out vec4 fragColor;
const float w[3] = float[3](0.375, 0.25, 0.0625);
void main() {
  vec4 result = texture(uTex, vUV) * w[0];
  for (int i = 1; i < 3; i++) {
    vec2 off = uDir * float(i);
    result += texture(uTex, vUV + off) * w[i];
    result += texture(uTex, vUV - off) * w[i];
  }
  fragColor = result;
}
`,qm=`#version 300 es
precision highp float;
// Camera-projected map quad -> tile-space UV. Shared by the bloom/glow
// composites so they sample an offscreen map-sized texture in world space.
layout(location = 0) in vec2 aPos;
uniform mat3 uCamera;
uniform vec2 uMapSize;
out vec2 vUV;
void main() {
  vec3 clip = uCamera * vec3(aPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vUV = aPos / uMapSize;
}
`,Jm=8,Ym=class{constructor(e,t,n,r,i,a){this.gl=e,this.settings=a,this.mapW=t,this.mapH=n,this.tileTex=r,this.heatManager=i,this.extractProg=z(e,nm,R(Gm,I),`FalloutBloomPass.extractProg`),this.uExtractMapSize=e.getUniformLocation(this.extractProg,`uMapSize`),this.uExtractTick=e.getUniformLocation(this.extractProg,`uTick`),this.uExtractTileScale=e.getUniformLocation(this.extractProg,`uTileScale`),this.uBroilSpeedCold=e.getUniformLocation(this.extractProg,`uBroilSpeedCold`),this.uBroilSpeedHot=e.getUniformLocation(this.extractProg,`uBroilSpeedHot`),this.uNoiseFreq1=e.getUniformLocation(this.extractProg,`uNoiseFreq1`),this.uNoiseFreq2=e.getUniformLocation(this.extractProg,`uNoiseFreq2`),this.uContrastLoCold=e.getUniformLocation(this.extractProg,`uContrastLoCold`),this.uContrastLoHot=e.getUniformLocation(this.extractProg,`uContrastLoHot`),this.uContrastHiCold=e.getUniformLocation(this.extractProg,`uContrastHiCold`),this.uContrastHiHot=e.getUniformLocation(this.extractProg,`uContrastHiHot`),this.uMetaFreq=e.getUniformLocation(this.extractProg,`uMetaFreq`),this.uIntensityCold=e.getUniformLocation(this.extractProg,`uIntensityCold`),this.uIntensityHot=e.getUniformLocation(this.extractProg,`uIntensityHot`),this.uMetaInfluenceCold=e.getUniformLocation(this.extractProg,`uMetaInfluenceCold`),this.uMetaInfluenceHot=e.getUniformLocation(this.extractProg,`uMetaInfluenceHot`),this.uOpacityFadeEnd=e.getUniformLocation(this.extractProg,`uOpacityFadeEnd`),this.uBloomColor=e.getUniformLocation(this.extractProg,`uBloomColor`),this.uParticleColorDark=e.getUniformLocation(this.extractProg,`uParticleColorDark`),this.uParticleColorBright=e.getUniformLocation(this.extractProg,`uParticleColorBright`),this.uParticleThresholdUnowned=e.getUniformLocation(this.extractProg,`uParticleThresholdUnowned`),this.uParticleThresholdOwned=e.getUniformLocation(this.extractProg,`uParticleThresholdOwned`),this.uParticleFlickerSpeed=e.getUniformLocation(this.extractProg,`uParticleFlickerSpeed`),this.uParticleStrength=e.getUniformLocation(this.extractProg,`uParticleStrength`),this.uParticleFreshScale=e.getUniformLocation(this.extractProg,`uParticleFreshScale`),e.useProgram(this.extractProg),e.uniform1i(e.getUniformLocation(this.extractProg,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.extractProg,`uHeatTex`),1),this.blurProg=z(e,ht,Km,`FalloutBloomPass.blurProg`),this.uBlurDir=e.getUniformLocation(this.blurProg,`uDir`),e.useProgram(this.blurProg),e.uniform1i(e.getUniformLocation(this.blurProg,`uTex`),0),this.compositeProg=z(e,qm,Wm,`FalloutBloomPass.compositeProg`),this.uCompositeCam=e.getUniformLocation(this.compositeProg,`uCamera`),this.uCompositeMapSize=e.getUniformLocation(this.compositeProg,`uMapSize`),this.uBloomCoverage=e.getUniformLocation(this.compositeProg,`uBloomCoverage`),e.useProgram(this.compositeProg),e.uniform1i(e.getUniformLocation(this.compositeProg,`uTex`),0),this.bloomW=Math.max(1,Math.floor(t/Jm)),this.bloomH=Math.max(1,Math.floor(n/Jm)),this.texA=this.createBloomTex(this.bloomW,this.bloomH),this.texB=this.createBloomTex(this.bloomW,this.bloomH),this.fboA=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fboA),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.texA,0),this.fboB=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fboB),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.texB,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.mapVao=lt(e,t,n),this.quadVao=st(e)}createBloomTex(e,t){let n=this.gl,r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}draw(e,t){if(!this.heatManager.isHeatActive)return;let n=this.gl,r=n.canvas,i=r.width,a=r.height,o=this.mapW,s=this.mapH,c=this.bloomW,l=this.bloomH;n.bindFramebuffer(n.FRAMEBUFFER,this.fboA),n.viewport(0,0,c,l),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.BLEND),n.useProgram(this.extractProg),n.uniform2f(this.uExtractMapSize,o,s),n.uniform1f(this.uExtractTick,t),n.uniform1f(this.uExtractTileScale,Jm);let u=this.settings.falloutBloom;n.uniform1f(this.uBroilSpeedCold,u.broilSpeedCold),n.uniform1f(this.uBroilSpeedHot,u.broilSpeedHot),n.uniform1f(this.uNoiseFreq1,u.noiseFreq1),n.uniform1f(this.uNoiseFreq2,u.noiseFreq2),n.uniform1f(this.uContrastLoCold,u.contrastLoCold),n.uniform1f(this.uContrastLoHot,u.contrastLoHot),n.uniform1f(this.uContrastHiCold,u.contrastHiCold),n.uniform1f(this.uContrastHiHot,u.contrastHiHot),n.uniform1f(this.uMetaFreq,u.metaFreq),n.uniform1f(this.uIntensityCold,u.intensityCold),n.uniform1f(this.uIntensityHot,u.intensityHot),n.uniform1f(this.uMetaInfluenceCold,u.metaInfluenceCold),n.uniform1f(this.uMetaInfluenceHot,u.metaInfluenceHot),n.uniform1f(this.uOpacityFadeEnd,u.opacityFadeEnd),n.uniform3f(this.uBloomColor,u.bloomR,u.bloomG,u.bloomB),n.uniform3f(this.uParticleColorDark,u.particleColorDarkR,u.particleColorDarkG,u.particleColorDarkB),n.uniform3f(this.uParticleColorBright,u.particleColorBrightR,u.particleColorBrightG,u.particleColorBrightB),n.uniform1f(this.uParticleThresholdUnowned,u.particleThresholdUnowned),n.uniform1f(this.uParticleThresholdOwned,u.particleThresholdOwned),n.uniform1f(this.uParticleFlickerSpeed,u.particleFlickerSpeed),n.uniform1f(this.uParticleStrength,u.particleStrength),n.uniform1f(this.uParticleFreshScale,u.particleFreshScale),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.tileTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.heatManager.getHeatTex()),n.bindVertexArray(this.quadVao),n.drawArrays(n.TRIANGLES,0,6),n.useProgram(this.blurProg),n.bindVertexArray(this.quadVao),n.bindFramebuffer(n.FRAMEBUFFER,this.fboB),n.viewport(0,0,c,l),n.clear(n.COLOR_BUFFER_BIT),n.uniform2f(this.uBlurDir,1/c,0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texA),n.drawArrays(n.TRIANGLES,0,6),n.bindFramebuffer(n.FRAMEBUFFER,this.fboA),n.viewport(0,0,c,l),n.clear(n.COLOR_BUFFER_BIT),n.uniform2f(this.uBlurDir,0,1/l),n.bindTexture(n.TEXTURE_2D,this.texB),n.drawArrays(n.TRIANGLES,0,6),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,i,a),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.useProgram(this.compositeProg),n.uniformMatrix3fv(this.uCompositeCam,!1,e),n.uniform2f(this.uCompositeMapSize,o,s),n.uniform1f(this.uBloomCoverage,u.bloomCoverage),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texA),n.bindVertexArray(this.mapVao),n.drawArrays(n.TRIANGLES,0,6),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA)}dispose(){let e=this.gl;e.deleteProgram(this.extractProg),e.deleteProgram(this.blurProg),e.deleteProgram(this.compositeProg),e.deleteFramebuffer(this.fboA),e.deleteFramebuffer(this.fboB),e.deleteTexture(this.texA),e.deleteTexture(this.texB),e.deleteVertexArray(this.mapVao),e.deleteVertexArray(this.quadVao)}},Xm=`#version 300 es
precision highp float;
uniform sampler2D uTex;
in vec2 vUV;
out vec4 fragColor;
void main() {
  fragColor = texture(uTex, vUV);
}
`,Zm=`#version 300 es
precision highp float;
precision highp usampler2D;
uniform sampler2D uHeatTex;
uniform usampler2D uTileTex;
uniform vec2 uMapSize;
uniform float uTick;
uniform float uTileScale;
uniform vec3 uFalloutLightColor;
uniform float uFalloutLightIntensity;
uniform float uFalloutLightThreshold;
uniform vec3 uEmberLightColor;
uniform float uEmberLightIntensity;
uniform float uParticleThresholdUnowned;
uniform float uParticleThresholdOwned;
uniform float uParticleFlickerSpeed;
uniform float uParticleFreshScale;
out vec4 fragColor;
void main() {
  // FBO is mapW/uTileScale × mapH/uTileScale; each output pixel samples one
  // tile near the center of its uTileScale×uTileScale source block.
  ivec2 tc = ivec2(gl_FragCoord.xy * uTileScale);
  if (tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y)) discard;

  uint raw = texelFetch(uTileTex, tc, 0).r;
  bool fallout = (raw & (1u << FALLOUT_BIT)) != 0u;
  if (!fallout) discard;

  uint owner = raw & uint(OWNER_MASK);
  float heat = texelFetch(uHeatTex, tc, 0).r;

  // Green fallout glow
  vec3 light = vec3(0.0);
  if (heat >= uFalloutLightThreshold) {
    float fi = heat * uFalloutLightIntensity;
    light += uFalloutLightColor * fi;
  }

  // Ember light — compute the same flicker as FalloutBloomPass.extract inline.
  vec2 tcMod = mod(vec2(tc), 6.2831853);
  float h1 = fract(sin(tcMod.x * 12.9898 + tcMod.y * 78.233) * 43758.5453);
  float h2 = fract(sin(tcMod.x * 63.7 + tcMod.y * 157.3) * 23421.631);
  float pThresh = (owner == 0u) ? uParticleThresholdUnowned : uParticleThresholdOwned;
  if (h2 > pThresh) {
    float tileRate = uParticleFlickerSpeed * (0.4 + h1 * 1.2);
    float flick = max(0.0, sin(mod(uTick * tileRate, 6.2831853) + h1 * 12.0) * 0.8 + 0.2);
    flick *= flick;
    flick *= mix(uParticleFreshScale, 1.0, 1.0 - heat);
    // Fade embers out with the heat. The fallout bit is permanent on tiles
    // that stay unowned, so without this the ember light flickers forever
    // once the blast has cooled.
    flick *= heat;
    light += uEmberLightColor * flick * uEmberLightIntensity;
  }

  float a = max(light.r, max(light.g, light.b));
  if (a < 0.001) discard;
  fragColor = vec4(light, a);
}
`,Qm=8,$m=class{constructor(e,t,n,r,i,a){this.gl=e,this.settings=a,this.mapW=t,this.mapH=n,this.tileTex=r,this.heatManager=i,this.falloutLightProg=z(e,nm,R(Zm,I),`FalloutLightPass.falloutLightProg`),this.uFalloutMapSize=e.getUniformLocation(this.falloutLightProg,`uMapSize`),this.uFalloutLightColor=e.getUniformLocation(this.falloutLightProg,`uFalloutLightColor`),this.uFalloutLightIntensity=e.getUniformLocation(this.falloutLightProg,`uFalloutLightIntensity`),this.uFalloutLightThreshold=e.getUniformLocation(this.falloutLightProg,`uFalloutLightThreshold`),this.uEmberLightColor=e.getUniformLocation(this.falloutLightProg,`uEmberLightColor`),this.uEmberLightIntensity=e.getUniformLocation(this.falloutLightProg,`uEmberLightIntensity`),this.uFalloutTick=e.getUniformLocation(this.falloutLightProg,`uTick`),this.uFalloutTileScale=e.getUniformLocation(this.falloutLightProg,`uTileScale`),this.uParticleThresholdUnowned=e.getUniformLocation(this.falloutLightProg,`uParticleThresholdUnowned`),this.uParticleThresholdOwned=e.getUniformLocation(this.falloutLightProg,`uParticleThresholdOwned`),this.uParticleFlickerSpeed=e.getUniformLocation(this.falloutLightProg,`uParticleFlickerSpeed`),this.uParticleFreshScale=e.getUniformLocation(this.falloutLightProg,`uParticleFreshScale`),e.useProgram(this.falloutLightProg),e.uniform1i(e.getUniformLocation(this.falloutLightProg,`uHeatTex`),0),e.uniform1i(e.getUniformLocation(this.falloutLightProg,`uTileTex`),1),this.falloutCompositeProg=z(e,qm,Xm,`FalloutLightPass.falloutCompositeProg`),this.uFalloutCompositeCam=e.getUniformLocation(this.falloutCompositeProg,`uCamera`),this.uFalloutCompositeMapSize=e.getUniformLocation(this.falloutCompositeProg,`uMapSize`),e.useProgram(this.falloutCompositeProg),e.uniform1i(e.getUniformLocation(this.falloutCompositeProg,`uTex`),0),this.lightW=Math.max(1,Math.floor(t/Qm)),this.lightH=Math.max(1,Math.floor(n/Qm)),this.falloutTex=this.createRGBA8Tex(this.lightW,this.lightH),this.falloutFbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.falloutFbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.falloutTex,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.quadVao=st(e),this.mapQuadVao=lt(e,t,n)}createRGBA8Tex(e,t){let n=this.gl,r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}draw(e,t,n,r,i){if(!this.heatManager.isHeatActive)return;let a=this.gl,o=this.settings.lighting,s=this.settings.falloutBloom;a.bindFramebuffer(a.FRAMEBUFFER,this.falloutFbo),a.viewport(0,0,this.lightW,this.lightH),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.disable(a.BLEND),a.useProgram(this.falloutLightProg),a.uniform2f(this.uFalloutMapSize,this.mapW,this.mapH),a.uniform1f(this.uFalloutTileScale,Qm),a.uniform3f(this.uFalloutLightColor,o.falloutLightR,o.falloutLightG,o.falloutLightB),a.uniform1f(this.uFalloutLightIntensity,o.falloutLightIntensity),a.uniform1f(this.uFalloutLightThreshold,o.falloutLightThreshold),a.uniform3f(this.uEmberLightColor,o.emberLightR,o.emberLightG,o.emberLightB),a.uniform1f(this.uEmberLightIntensity,o.emberLightIntensity),a.uniform1f(this.uFalloutTick,i),a.uniform1f(this.uParticleThresholdUnowned,s.particleThresholdUnowned),a.uniform1f(this.uParticleThresholdOwned,s.particleThresholdOwned),a.uniform1f(this.uParticleFlickerSpeed,s.particleFlickerSpeed),a.uniform1f(this.uParticleFreshScale,s.particleFreshScale),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.heatManager.getHeatTex()),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.tileTex),a.bindVertexArray(this.quadVao),a.drawArrays(a.TRIANGLES,0,6),a.bindFramebuffer(a.FRAMEBUFFER,t),a.viewport(0,0,n,r),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE),a.useProgram(this.falloutCompositeProg),a.uniformMatrix3fv(this.uFalloutCompositeCam,!1,e),a.uniform2f(this.uFalloutCompositeMapSize,this.mapW,this.mapH),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.falloutTex),a.bindVertexArray(this.mapQuadVao),a.drawArrays(a.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.falloutLightProg),e.deleteProgram(this.falloutCompositeProg),e.deleteFramebuffer(this.falloutFbo),e.deleteTexture(this.falloutTex),e.deleteVertexArray(this.quadVao),e.deleteVertexArray(this.mapQuadVao)}},eh=`#version 300 es
precision highp float;

in vec2 vLocal;
flat in float vKind;
flat in float vAge;
flat in float vSeed;
flat in float vSize;
out vec4 fragColor;

const vec3 LIGHT = vec3(-0.5, 0.62, 0.6); // upper left, toward the viewer

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + 3.7) * 0.3 + noise(p * 4.3 + 7.1) * 0.15;
}

vec4 trail() {
  float life = 1.0 - smoothstep(0.0, 1.6, vAge);
  float across = 1.0 - smoothstep(0.2, 1.0, abs(vLocal.y));
  float puff = smoothstep(0.25, 0.75,
      fbm(vec2(vLocal.x * 5.0 + vSeed * 9.0, vLocal.y * 2.5 + vAge * 1.5)));
  vec3 smoke = mix(vec3(1.0, 0.86, 0.62), vec3(0.9, 0.89, 0.92), smoothstep(0.0, 0.3, vAge));
  return vec4(smoke, across * puff * life * 0.7);
}

vec4 burst() {
  float k = vAge / 1.1;
  if (k >= 1.0) return vec4(0.0);
  float r = length(vLocal);
  // A white flash, a fireball that swells and cools, a ring of sparks.
  float ballR = mix(0.15, 0.62, sqrt(k));
  float n = fbm(vLocal * 4.0 + vSeed * 13.0 + k * 2.0);
  float ball = 1.0 - smoothstep(ballR * (0.8 + 0.3 * n), ballR * (1.05 + 0.3 * n), r);
  vec3 hot = mix(vec3(1.0, 0.98, 0.85), vec3(1.0, 0.55, 0.15), smoothstep(0.0, 0.35, k));
  vec3 col = mix(hot, vec3(0.32, 0.27, 0.28), smoothstep(0.3, 0.9, k));
  // Ball shading: lit from the upper left.
  vec2 q = vLocal / max(ballR, 1e-3);
  float nz = sqrt(max(0.0, 1.0 - dot(q, q)));
  float lit = clamp(dot(normalize(vec3(q.x, -q.y, nz)), normalize(LIGHT)), 0.0, 1.0);
  col *= 0.6 + 0.6 * lit;
  float a = ball * (1.0 - smoothstep(0.55, 1.0, k));
  float ring = 1.0 - smoothstep(0.0, 0.08, abs(r - mix(0.2, 1.0, k)));
  float sparks = step(0.82, hash(floor(vLocal * 9.0) + floor(k * 8.0))) * ring;
  a = max(a, sparks * (1.0 - k));
  col = mix(col, vec3(1.0, 0.85, 0.5), sparks * (1.0 - ball));
  float flash = (1.0 - smoothstep(0.0, 0.12, k)) * (1.0 - smoothstep(0.0, 0.9, r));
  col = mix(col, vec3(1.0), flash);
  a = max(a, flash);
  return vec4(col, a);
}

vec4 mushroom() {
  float t = vAge;
  float life = 1.0 - smoothstep(5.5, 8.0, t);
  if (life <= 0.0) return vec4(0.0);
  float g = smoothstep(0.0, 2.6, t);          // growth
  float heat = 1.0 - smoothstep(0.2, 3.6, t); // fireball to smoke
  vec2 p = vLocal;
  float rise = t * 0.05;                      // the cloud keeps rising
  vec3 L = normalize(LIGHT);
  vec3 hot = mix(vec3(0.95, 0.36, 0.1), vec3(1.0, 0.86, 0.5), heat * heat);
  vec3 smoke = vec3(0.58, 0.52, 0.5);
  vec3 col = vec3(0.0);
  float a = 0.0;

  // Stem: a thin, turbulent column, a little wider at the foot.
  float capY = mix(0.3, 1.6, g) + rise;
  float rx = mix(0.32, 0.85, g);
  float ry = rx * 0.5;
  float stemTop = capY - ry * 0.4;
  float turb = fbm(vec2(p.y * 4.0 - t * 0.8, vSeed * 3.0));
  float sw = (mix(0.06, 0.1, g) + 0.14 * exp(-max(p.y, 0.0) * 6.0) * g)
           * (0.75 + 0.5 * turb);
  float stemD = abs(p.x) / max(sw, 1e-3);
  if (p.y > -0.04 && p.y < stemTop && stemD < 1.0) {
    float nz = sqrt(max(0.0, 1.0 - stemD * stemD));
    float lit = clamp(dot(normalize(vec3(p.x / max(sw, 1e-3), 0.0, nz)), L), 0.0, 1.0);
    float up = clamp(p.y / max(stemTop, 0.01), 0.0, 1.0);
    vec3 c = mix(smoke, hot, heat * (0.6 + 0.4 * up));
    c *= (0.55 + 0.6 * lit) * (0.85 + 0.3 * fbm(p * 9.0 + t));
    float sa = (1.0 - smoothstep(0.7, 1.0, stemD)) * 0.9 * smoothstep(0.0, 0.5, t + 0.2);
    col = a > 0.0 ? mix(col, c, sa) : c;
    a = max(a, sa);
  }

  // Base surge: a dust ring rolling out along the ground.
  float sr = mix(0.15, 1.0, smoothstep(0.0, 3.5, t));
  float ground = length(vec2(p.x, p.y * 3.2)) - sr;
  float surgeN = fbm(vec2(atan(p.y * 3.2, p.x) * 3.0, t * 0.5) + vSeed * 7.0);
  float surge = (1.0 - smoothstep(0.0, 0.16, abs(ground + 0.05 * surgeN) - 0.06))
              * (1.0 - smoothstep(2.0, 5.5, t));
  if (surge > 0.0 && a < 0.01) {
    col = mix(vec3(0.66, 0.6, 0.55), hot, heat * 0.4);
    a = surge * 0.55 * (0.6 + 0.4 * surgeN);
  }

  // Cap: a boiling, rolling cloud; its underside glows longest.
  vec2 q = vec2(p.x / rx, (p.y - capY) / ry);
  float ang = atan(q.y, q.x);
  float boil = fbm(vec2(ang * 2.6 + vSeed * 5.0, t * 0.5)) - 0.5;
  float boil2 = fbm(q * 3.0 + vec2(t * 0.3, vSeed * 4.0)) - 0.5;
  float capD = length(q) - (1.0 + 0.34 * boil + 0.12 * boil2);
  if (capD < 0.08) {
    float r2 = clamp(dot(q, q), 0.0, 1.0);
    vec3 n = normalize(vec3(q.x, q.y + 0.25, sqrt(1.0 - r2) + 0.25));
    float lit = clamp(dot(n, L), 0.0, 1.0);
    float under = smoothstep(0.1, -0.9, q.y);
    // The roll: puffs lit on top, a darker band where the cloud folds under.
    float puffs = fbm(q * 5.0 + vec2(vSeed * 9.0, -t * 0.4));
    float fold = 1.0 - 0.3 * smoothstep(0.25, 0.0, abs(q.y + 0.25));
    vec3 c = mix(smoke, hot, clamp(heat * (0.9 + under * 0.6), 0.0, 1.0));
    c *= (0.45 + 0.75 * lit) * (0.75 + 0.45 * puffs) * fold;
    c += vec3(1.0, 0.5, 0.15) * under * heat * 0.45;
    float ca = 1.0 - smoothstep(-0.1, 0.08, capD);
    col = a > 0.0 ? mix(col, c, ca) : c;
    a = max(a, ca);
  }

  // The first instant: a blinding flash and a fireball rushing upward.
  float fb = 1.0 - smoothstep(0.0, 1.1, t);
  if (fb > 0.0) {
    vec2 fc = vec2(0.0, mix(0.15, capY, smoothstep(0.0, 1.1, t)));
    float fr = mix(0.35, rx, smoothstep(0.0, 1.1, t));
    float d = length(p - fc) / fr;
    float ball = 1.0 - smoothstep(0.85, 1.05, d + 0.15 * (fbm(p * 6.0 + t * 3.0) - 0.5));
    vec3 fire = mix(vec3(1.0, 0.98, 0.9), vec3(1.0, 0.5, 0.12), smoothstep(0.0, 1.0, d));
    col = a > 0.0 ? mix(col, fire, ball * fb) : fire;
    a = max(a, ball * fb);
  }
  float flash = 1.0 - smoothstep(0.0, 0.3, t);
  col = mix(col, vec3(1.0, 0.97, 0.9), flash * 0.7);
  a = max(a, flash * (1.0 - smoothstep(0.0, 1.6, length(p - vec2(0.0, 0.3)))));
  return vec4(col, a * life);
}

void main() {
  vec4 c = vKind < 0.5 ? trail() : (vKind < 1.5 ? burst() : mushroom());
  if (c.a <= 0.004) discard;
  fragColor = c;
}
`,th=`#version 300 es
precision highp float;

// SovNation 3D effects, one instanced quad each:
//   kind 0 — a SAM missile's smoke trail segment, from aA.xy to aA.zw
//   kind 1 — an interception burst at aA.xy
//   kind 2 — a nuclear mushroom cloud standing on aA.xy
layout(location = 0) in vec2 aPos;  // 0..1
layout(location = 1) in vec4 aA;    // x0, y0, x1, y1 (tiles)
layout(location = 2) in vec4 aB;    // kind, birth (ms), size (tiles), seed

uniform mat3 uCamera;
uniform float uNow;

out vec2 vLocal;
flat out float vKind;
flat out float vAge;   // seconds
flat out float vSeed;
flat out float vSize;

void main() {
  float kind = aB.x;
  vKind = kind;
  vAge = (uNow - aB.y) / 1000.0;
  vSeed = aB.w;
  vSize = aB.z;
  vec2 world;
  if (kind < 0.5) {
    // Along the segment, widening as the smoke spreads.
    vec2 d = aA.zw - aA.xy;
    float len = max(length(d), 1e-3);
    vec2 dir = d / len;
    vec2 nrm = vec2(-dir.y, dir.x);
    float w = aB.z * (0.6 + vAge * 1.2);
    vLocal = vec2(aPos.x, aPos.y * 2.0 - 1.0);
    world = mix(aA.xy, aA.zw, aPos.x) + 0.5 + nrm * (aPos.y * 2.0 - 1.0) * w;
  } else if (kind < 1.5) {
    vLocal = aPos * 2.0 - 1.0;
    world = aA.xy + 0.5 + vLocal * aB.z;
  } else {
    // The cloud stands up from its ground point: x in -1.35..1.35, y (up) from
    // -0.7 (below, for the base surge) to 2.6 (the top of the cap).
    vLocal = vec2((aPos.x * 2.0 - 1.0) * 1.35, mix(2.6, -0.7, aPos.y));
    world = aA.xy + 0.5 + vec2(vLocal.x, -vLocal.y) * aB.z;
  }
  vec3 clip = uCamera * vec3(world, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,nh=0,rh=1,ih=2,ah=8,oh=[1700,1200,8200];function sh(e){switch(e){case Ht:return 24;case Gt:return 42;case Nt:return 11;default:return null}}var ch=new Set([Ht,Gt,Nt]),lh=class{constructor(e,t){this.gl=e,this.mapW=t,this.data=new Float32Array(256*ah),this.fx=[],this.samLast=new Map,this.t0=performance.now(),this.program=z(e,th,eh,`Fx3DPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uNow=e.getUniformLocation(this.program,`uNow`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,ah*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,ah*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}now(){return performance.now()-this.t0}updateUnits(e){let t=this.now(),n=new Set;for(let r of e.values()){if(r.unitType!==`SAMMissile`||!r.isActive)continue;n.add(r.id);let e=r.pos%this.mapW,i=(r.pos-e)/this.mapW,a=this.samLast.get(r.id);a&&(a.x!==e||a.y!==i)&&this.fx.push({kind:nh,x0:a.x,y0:a.y,x1:e,y1:i,born:t,size:1.1,seed:r.id%97/97}),this.samLast.set(r.id,{x:e,y:i})}for(let e of this.samLast.keys())n.has(e)||this.samLast.delete(e)}applyDeadUnits(e,t){let n=this.now();for(let r of e){let e=n-(r.tickAge??0)*t;if(n-e>oh[ih])continue;let i=r.pos%this.mapW,a=(r.pos-i)/this.mapW,o=(r.pos*2654435761>>>0)/4294967296,s=sh(r.unitType);if(s!==null&&r.reachedTarget)this.fx.push({kind:ih,x0:i,y0:a,x1:0,y1:0,born:e,size:s,seed:o});else if(r.unitType===`SAMMissile`||ch.has(r.unitType)){let t=ch.has(r.unitType)?7:4.5;this.fx.push({kind:rh,x0:i,y0:a,x1:0,y1:0,born:e,size:t,seed:o})}}}draw(e){let t=this.now();if(this.fx=this.fx.filter(e=>t-e.born<oh[e.kind]),this.fx.length===0)return;this.fx.sort((e,t)=>e.kind-t.kind||e.y0-t.y0),this.data.length<this.fx.length*ah&&(this.data=new Float32Array(this.fx.length*ah*2));let n=0;for(let e of this.fx)this.data[n++]=e.x0,this.data[n++]=e.y0,this.data[n++]=e.x1,this.data[n++]=e.y1,this.data[n++]=e.kind,this.data[n++]=e.born,this.data[n++]=e.size,this.data[n++]=e.seed;let r=this.gl;r.bindBuffer(r.ARRAY_BUFFER,this.instBuf),r.bufferData(r.ARRAY_BUFFER,this.data.subarray(0,n),r.DYNAMIC_DRAW),r.useProgram(this.program),r.uniformMatrix3fv(this.uCamera,!1,e),r.uniform1f(this.uNow,t),r.enable(r.BLEND),r.blendFunc(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA),r.bindVertexArray(this.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,this.fx.length),r.bindVertexArray(null)}get count(){return this.fx.length}clear(){this.fx=[],this.samLast.clear()}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.instBuf)}},uh=`#version 300 es
precision highp float;

// The map sheet on the globe: the whole map texture (day and night
// already composited, as on the flat map), lit like a ball from the upper
// left, with a glint and a thin atmosphere at the rim.

uniform sampler2D uMap;   // the whole flat map, rendered this frame
uniform float uMorph;
uniform float uEdge;      // share of the map width left out at each edge

in vec2 vUV;
in vec3 vNormal;
out vec4 fragColor;

void main() {
  // Render targets keep row 0 at the bottom: the map's top is v = 1. The
  // first and last rows (dark margin, rounded corners) are kept off, so
  // the poles don't pinch dark. Only once the sheet rolls into a ball: on
  // the flat map those rows are in view, and holding them at the last row
  // kept drew it as vertical stripes along the map's south edge.
  float cap = 0.03 * smoothstep(0.15, 0.6, uMorph);
  float v = clamp(vUV.y, cap, 1.0 - cap);
  // The left and right edges meet at the back meridian. The flat map is
  // drawn with a dark margin at each side: leave it out, so the two sides
  // join without a dark seam from pole to pole.
  float u = uEdge + vUV.x * (1.0 - 2.0 * uEdge);
  vec3 base = texture(uMap, vec2(u, 1.0 - v)).rgb;
  vec3 n = normalize(vNormal);
  float e = uMorph;

  vec3 light = normalize(vec3(-0.45, 0.5, 0.75));
  float lambert = clamp(dot(n, light), 0.0, 1.0);
  vec3 col = base * mix(1.0, 0.5 + 0.7 * lambert, e);
  vec3 h = normalize(light + vec3(0.0, 0.0, 1.0));
  col += pow(clamp(dot(n, h), 0.0, 1.0), 40.0) * 0.16 * e;
  // Atmosphere: a mauve-blue haze at the rim.
  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);
  col = mix(col, vec3(0.62, 0.66, 0.95), rim * 0.55 * e);
  fragColor = vec4(col, 1.0);
}
`,dh=`#version 300 es
precision highp float;

// One vertex of the map sheet, at map coords aUV (0..1). It sits where the
// flat camera puts it, or on the globe, or in between (uMorph): the map
// rolls up around the sphere as the view zooms out.

layout(location = 0) in vec2 aUV;

uniform mat3 uCamera;   // flat world -> clip
uniform vec2 uMapSize;  // tiles
uniform vec2 uView;     // canvas px
uniform float uMorph;   // 0 flat .. 1 globe
uniform float uFront;   // longitude (rad) facing the viewer
uniform float uTilt;    // tilt of the north pole toward the viewer (rad)
uniform float uRadius;  // globe radius in canvas px
uniform float uLift;    // globe centre raised by this (clip units)

out vec2 vUV;
out vec3 vNormal;

const float PI = 3.14159265;

void main() {
  vUV = aUV;
  vec3 flatClip = uCamera * vec3(aUV * uMapSize, 1.0);

  float lon = (aUV.x - 0.5) * 2.0 * PI - uFront;
  float lat = (0.5 - aUV.y) * PI;
  vec3 p = vec3(cos(lat) * sin(lon), sin(lat), cos(lat) * cos(lon));
  // Tilt: rotate about the x axis so the north shows a little.
  float ct = cos(uTilt), st = sin(uTilt);
  p = vec3(p.x, p.y * ct - p.z * st, p.y * st + p.z * ct);
  vNormal = p;

  vec2 globeClip = p.xy * uRadius * 2.0 / uView + vec2(0.0, uLift);
  float e = uMorph;
  vec2 pos = mix(flatClip.xy, globeClip, e);
  // Far side goes behind (depth), so the near side always wins.
  float depth = mix(0.0, -p.z * 0.5, e);
  gl_Position = vec4(pos, depth, 1.0);
}
`,fh=`#version 300 es
precision highp float;

// Behind the globe: deep space in MUN'int ink, a few stars, and the glow
// of the atmosphere around the ball. Fades in with the globe.

uniform vec2 uView;     // canvas px
uniform float uRadius;  // globe radius, canvas px
uniform float uMorph;
uniform float uTime;
uniform vec3 uFlatBg;   // the flat map's background colour

in vec2 vPos; // canvas px, origin at the centre
out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  float r = length(vPos) / uRadius;
  vec3 space = mix(vec3(0.07, 0.05, 0.11), vec3(0.02, 0.02, 0.05),
                   clamp(length(vPos) / length(uView), 0.0, 1.0));
  vec2 cell = floor(vPos / 3.0);
  float star = hash(cell);
  if (star > 0.9975) {
    float tw = 0.6 + 0.4 * sin(uTime * 1.7 + star * 90.0);
    space += vec3(0.85, 0.82, 0.95) * tw * (star - 0.9975) * 400.0;
  }
  // Atmosphere glow just outside the rim.
  float glow = exp(-abs(r - 1.0) * 14.0);
  space += vec3(0.42, 0.40, 0.85) * glow * 0.55 * smoothstep(0.6, 1.0, uMorph);
  fragColor = vec4(mix(uFlatBg, space, uMorph), 1.0);
}
`,ph=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos; // -1..1

uniform vec2 uView;
uniform float uLift; // globe centre raised by this (clip units)
out vec2 vPos;

void main() {
  // Origin at the globe's centre.
  vPos = (aPos - vec2(0.0, uLift)) * uView * 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,mh=192,hh=96,gh=90,_h=class{constructor(e,t,n){this.gl=e,this.gu={},this.su={},this.spin=0,this.lastMs=performance.now();let r=Math.min(4096,Math.max(512,Math.round(t/2))),i=Math.max(256,Math.round(r*n/t));this.target=nt(e,r,i),this.sceneTarget=nt(e,r,i),e.bindTexture(e.TEXTURE_2D,this.target.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),this.globeProg=z(e,dh,uh,`Globe`),this.spaceProg=z(e,ph,fh,`Space`);for(let t of[`uCamera`,`uMapSize`,`uView`,`uMorph`,`uFront`,`uTilt`,`uEdge`,`uRadius`,`uMap`,`uLift`])this.gu[t]=e.getUniformLocation(this.globeProg,t);for(let t of[`uView`,`uRadius`,`uMorph`,`uTime`,`uFlatBg`,`uLift`])this.su[t]=e.getUniformLocation(this.spaceProg,t);let a=new Float32Array(18721*2),o=0;for(let e=0;e<=hh;e++)for(let t=0;t<=mh;t++)a[o++]=t/mh,a[o++]=e/hh;let s=new Uint16Array(mh*hh*6);o=0;for(let e=0;e<hh;e++)for(let t=0;t<mh;t++){let n=e*193+t,r=n+1,i=n+mh+1,a=i+1;s[o++]=n,s[o++]=i,s[o++]=r,s[o++]=r,s[o++]=i,s[o++]=a}this.indexCount=s.length,this.meshVao=e.createVertexArray(),e.bindVertexArray(this.meshVao);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,a,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let l=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,l),e.bufferData(e.ELEMENT_ARRAY_BUFFER,s,e.STATIC_DRAW),e.bindVertexArray(null),this.spaceVao=e.createVertexArray(),e.bindVertexArray(this.spaceVao);let u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,-1,1,1,-1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}static wholeMapMatrix(e,t){return new Float32Array([2/e,0,0,0,-2/t,0,-1,1,1])}draw(e,t,n,r,i,a,o,s,c=0){let l=this.gl,u=performance.now(),d=Math.min(.1,(u-this.lastMs)/1e3);if(this.lastMs=u,a>.97)this.spin+=d*2*Math.PI/gh;else{let e=Math.atan2(Math.sin(this.spin),Math.cos(this.spin));this.spin=e*Math.max(0,1-d*3)}let f=Math.min(r,i)*.4,p=.07*a;l.disable(l.BLEND),l.useProgram(this.spaceProg),l.uniform2f(this.su.uView,r,i),l.uniform1f(this.su.uRadius,f),l.uniform1f(this.su.uMorph,a),l.uniform1f(this.su.uTime,u/1e3),l.uniform3f(this.su.uFlatBg,s[0],s[1],s[2]),l.uniform1f(this.su.uLift,p),l.bindVertexArray(this.spaceVao),l.drawArrays(l.TRIANGLES,0,6),l.enable(l.DEPTH_TEST),l.depthFunc(l.LESS),l.clearDepth(1),l.clear(l.DEPTH_BUFFER_BIT),l.useProgram(this.globeProg),l.uniformMatrix3fv(this.gu.uCamera,!1,e),l.uniform2f(this.gu.uMapSize,t,n),l.uniform2f(this.gu.uView,r,i),l.uniform1f(this.gu.uMorph,a),l.uniform1f(this.gu.uFront,o+this.spin);let m=Math.max(-1.5,Math.min(1.5,.32+c));l.uniform1f(this.gu.uTilt,m*a),l.uniform1f(this.gu.uRadius,f),l.uniform1f(this.gu.uEdge,Math.min(.012,40/Math.max(1,t))),l.uniform1f(this.gu.uLift,p),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,this.target.tex),l.uniform1i(this.gu.uMap,0),l.bindVertexArray(this.meshVao),l.drawElements(l.TRIANGLES,this.indexCount,l.UNSIGNED_SHORT,0),l.bindVertexArray(null),l.disable(l.DEPTH_TEST),l.enable(l.BLEND)}dispose(){let e=this.gl;e.deleteProgram(this.globeProg),e.deleteProgram(this.spaceProg),e.deleteVertexArray(this.meshVao),e.deleteVertexArray(this.spaceVao),e.deleteFramebuffer(this.target.fbo),e.deleteTexture(this.target.tex),e.deleteFramebuffer(this.sceneTarget.fbo),e.deleteTexture(this.sceneTarget.tex)}},vh=class{constructor(e,t,n,r,i,a){this.lightW=0,this.lightH=0,this.gl=e,this.settings=a,this.mapW=t,this.mapH=n,this.pointLightPass=r,this.falloutLightPass=i,this.blurProg=z(e,ht,Km,`LightmapPass`),this.uBlurDir=e.getUniformLocation(this.blurProg,`uDir`),e.useProgram(this.blurProg),e.uniform1i(e.getUniformLocation(this.blurProg,`uTex`),0),this.lightTexA=this.createRGBA8Tex(),this.lightTexB=this.createRGBA8Tex(),this.lightFboA=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.lightFboA),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.lightTexA,0),this.lightFboB=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.lightFboB),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.lightTexB,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.quadVao=st(e)}createRGBA8Tex(){let e=this.gl,t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}ensureLightSize(e,t){if(e===this.lightW&&t===this.lightH)return;this.lightW=e,this.lightH=t;let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.lightTexA),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.bindTexture(n.TEXTURE_2D,this.lightTexB),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null)}draw(e,t,n,r){let i=this.gl,a=Math.max(1,t>>1),o=Math.max(1,n>>1);this.ensureLightSize(a,o),i.bindFramebuffer(i.FRAMEBUFFER,this.lightFboA),i.viewport(0,0,a,o),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),this.pointLightPass.draw(e),this.settings.passEnabled.falloutLight&&this.falloutLightPass.draw(e,this.lightFboA,a,o,r);let s=Math.abs(e[0]),c=Math.max(this.mapW,this.mapH),l=Math.min(s*c/this.settings.lighting.blurZoomDivisor,1);i.disable(i.BLEND),i.useProgram(this.blurProg),i.bindVertexArray(this.quadVao);for(let e=0;e<2;e++)i.bindFramebuffer(i.FRAMEBUFFER,this.lightFboB),i.viewport(0,0,a,o),i.clear(i.COLOR_BUFFER_BIT),i.uniform2f(this.uBlurDir,l/a,0),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.lightTexA),i.drawArrays(i.TRIANGLES,0,6),i.bindFramebuffer(i.FRAMEBUFFER,this.lightFboA),i.viewport(0,0,a,o),i.clear(i.COLOR_BUFFER_BIT),i.uniform2f(this.uBlurDir,0,l/o),i.bindTexture(i.TEXTURE_2D,this.lightTexB),i.drawArrays(i.TRIANGLES,0,6);return this.lightTexA}dispose(){let e=this.gl;e.deleteProgram(this.blurProg),e.deleteFramebuffer(this.lightFboA),e.deleteFramebuffer(this.lightFboB),e.deleteTexture(this.lightTexA),e.deleteTexture(this.lightTexB),e.deleteVertexArray(this.quadVao)}},yh=`#version 300 es
precision highp float;
precision highp usampler2D;

// Layer RGBA texture (PNG with transparency).
uniform sampler2D uLayerTex;

// Raw terrain bytes (R8UI): bit 7 = isLand.
uniform usampler2D uTerrainBytes;

// Per-tile destroyed mask (R8UI): 0 = intact, 1 = destroyed.
// Only sampled when uNukeable > 0.
uniform usampler2D uDestroyedMask;

// 0 = land layer (visible only on land tiles), 1 = water layer.
uniform int uPlacement;

// 0 = permanent, 1 = destroyed in nuke blast radius.
uniform int uNukeable;

// 0.0 = hidden (user toggle), 1.0 = visible.
uniform float uVisible;

// Per-layer alpha multiplier (0–1).  Manifest default × user slider.
uniform float uAlpha;

in vec2 vUV;
out vec4 fragColor;

void main() {
  // User toggle.
  if (uVisible < 0.5) discard;

  // Sample layer texture first; if transparent, discard immediately before
  // reading terrain bytes or destroyed masks. This avoids massive texture
  // memory bandwidth on 10,000x5,000 maps where 70%+ of each layer is transparent.
  vec4 layer = texture(uLayerTex, vUV);
  if (layer.a < 0.01) discard;

  ivec2 tc = ivec2(
    int(vUV.x * float(MAP_W)),
    int(vUV.y * float(MAP_H))
  );
  tc = clamp(tc, ivec2(0), ivec2(MAP_W - 1, MAP_H - 1));

  // Land/water placement check: bit 7 of terrain byte = isLand.
  uint terrainByte = texelFetch(uTerrainBytes, tc, 0).r;
  bool isLand = (terrainByte & 0x80u) != 0u;

  if (uPlacement == 0 && !isLand) discard;  // land layer on water tile
  if (uPlacement == 1 && isLand) discard;   // water layer on land tile

  // Nukeable: skip destroyed tiles.
  if (uNukeable == 1) {
    uint destroyed = texelFetch(uDestroyedMask, tc, 0).r;
    if (destroyed > 0u) discard;
  }

  vec3 rgb = layer.rgb;
  if (uPlacement == 1) {
    // SovNation's daylight sea: lighter and greener than the satellite's
    // deep navy, so day and night read apart (night darkens it again).
    rgb = mix(rgb, vec3(0.26, 0.48, 0.62), 0.45) * 1.12;
  }
  fragColor = vec4(min(rgb, vec3(1.0)), layer.a * uAlpha);
}
`,bh=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;

out vec2 vUV;

void main() {
  vec3 clip = uCamera * vec3(aPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  // aPos ranges [0, mapW] × [0, mapH] — normalize to [0,1] UV.
  vUV = aPos / vec2(float(MAP_W), float(MAP_H));
}
`,xh=class{constructor(e,t,n,r,i,a,o){this.gl=e,this.terrainBytesTex=t,this.mapW=r,this.mapH=i,this.placement=a,this.nukeable=o,this._visible=!0,this._alpha=1,this.program=z(e,R(bh,{MAP_W:r,MAP_H:i}),R(yh,{MAP_W:r,MAP_H:i}),`MapLayerPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uPlacement=e.getUniformLocation(this.program,`uPlacement`),this.uNukeable=e.getUniformLocation(this.program,`uNukeable`),this.uVisible=e.getUniformLocation(this.program,`uVisible`),this.uAlpha=e.getUniformLocation(this.program,`uAlpha`),this.uLayerTex=e.getUniformLocation(this.program,`uLayerTex`),this.uTerrainBytes=e.getUniformLocation(this.program,`uTerrainBytes`),this.uDestroyedMask=e.getUniformLocation(this.program,`uDestroyedMask`),this.layerTex=L(e,{width:n.width,height:n.height,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),e.bindTexture(e.TEXTURE_2D,this.layerTex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,4),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),this.destroyedData=new Uint8Array(this.nukeable?r*i:0),this.destroyedTex=L(e,{width:this.nukeable?r:1,height:this.nukeable?i:1,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:this.nukeable?this.destroyedData:new Uint8Array(1),filter:e.NEAREST}),this.vao=lt(e,r,i)}setVisible(e){this._visible=e}setAlpha(e){this._alpha=Math.max(0,Math.min(1,e))}updateDestroyedMask(e){if(!this.nukeable||e.length!==this.mapW*this.mapH)return;this.destroyedData.set(e);let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.destroyedTex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.mapW,this.mapH,t.RED_INTEGER,t.UNSIGNED_BYTE,this.destroyedData)}markTileDestroyed(e){if(e<0||e>=this.mapW*this.mapH||this.destroyedData[e]===1)return;this.destroyedData[e]=1;let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.destroyedTex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texSubImage2D(t.TEXTURE_2D,0,e%this.mapW,Math.floor(e/this.mapW),1,1,t.RED_INTEGER,t.UNSIGNED_BYTE,new Uint8Array([1]))}markTilesDestroyed(e){let t=this.mapW,n=this.mapH,r=-1,i=-1,a=!1;for(let o of e){if(o<0||o>=this.mapW*this.mapH||this.destroyedData[o]===1)continue;this.destroyedData[o]=1;let e=o%this.mapW,s=(o-e)/this.mapW;e<t&&(t=e),e>r&&(r=e),s<n&&(n=s),s>i&&(i=s),a=!0}if(!a)return;let o=this.gl,s=r-t+1,c=i-n+1,l=new Uint8Array(s*c);for(let e=n;e<=i;e++){let r=e*this.mapW+t,i=(e-n)*s;l.set(this.destroyedData.subarray(r,r+s),i)}o.bindTexture(o.TEXTURE_2D,this.destroyedTex),o.pixelStorei(o.UNPACK_ALIGNMENT,1),o.texSubImage2D(o.TEXTURE_2D,0,t,n,s,c,o.RED_INTEGER,o.UNSIGNED_BYTE,l)}restoreFrom(e){let t=this.gl;t.deleteTexture(this.layerTex),this.layerTex=L(t,{width:e.width,height:e.height,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:null,filter:t.NEAREST}),t.bindTexture(t.TEXTURE_2D,this.layerTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,4),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.deleteTexture(this.destroyedTex),this.destroyedTex=L(t,{width:this.nukeable?this.mapW:1,height:this.nukeable?this.mapH:1,internalFormat:t.R8UI,format:t.RED_INTEGER,type:t.UNSIGNED_BYTE,data:this.nukeable?this.destroyedData:new Uint8Array(1),filter:t.NEAREST})}draw(e){let t=this.gl;t.useProgram(this.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.layerTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.terrainBytesTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.destroyedTex),t.uniform1i(this.uLayerTex,0),t.uniform1i(this.uTerrainBytes,1),t.uniform1i(this.uDestroyedMask,2),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1i(this.uPlacement,this.placement),t.uniform1i(this.uNukeable,+!!this.nukeable),t.uniform1f(this.uVisible,+!!this._visible),t.uniform1f(this.uAlpha,this._alpha),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6),t.bindVertexArray(null)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.layerTex),e.deleteTexture(this.destroyedTex),e.deleteVertexArray(this.vao)}},Sh=`#version 300 es
precision highp float;

in vec2 vLocal; // [-1, +1] over ±HALF tiles

uniform float uElapsed;      // wall-clock ms since activation
uniform vec3  uColor;        // RGB [0-1]
uniform float uPxPerTile;    // camera zoom (pixels per tile)
uniform float uStartRadius;  // screen px
uniform float uChevronSize;  // screen px
uniform float uLineWidth;    // screen px
uniform float uDuration;     // ms
uniform float uConverge;     // 0–1

out vec4 fragColor;

const float HALF = 16.0; // quad half-size in tiles (must match vertex shader)

// SDF: distance to a V-chevron pointing in +Y, centered at origin.
// The chevron has wings at (±w, -wingOff) meeting tip at (0, +tipOff).
float chevronSDF(vec2 p, float w, float tipOff, float wingOff) {
  p.x = abs(p.x);
  vec2 a = vec2(w, -wingOff);
  vec2 b = vec2(0.0, tipOff);
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
  return length(p - a - ab * t);
}

void main() {
  float t = uElapsed / uDuration;
  if (t >= 1.0) discard;

  // Convert vLocal to screen pixels relative to center
  float px = vLocal.x * HALF * uPxPerTile;
  float py = vLocal.y * HALF * uPxPerTile;

  // Scale factor (matches game: grows above zoom 10)
  float sc = uPxPerTile > 10.0 ? 1.0 + (uPxPerTile - 10.0) / 10.0 : 1.0;

  float radius = uStartRadius * sc * (1.0 - t * uConverge);
  float cs = uChevronSize * sc;
  float tipOff = cs * 0.4;
  float wingOff = cs * 0.6;
  float w = cs; // wing half-width

  // 4 chevrons pointing inward
  float d = chevronSDF(vec2(px, -(py - radius)), w, tipOff, wingOff);
  d = min(d, chevronSDF(vec2(px, py + radius), w, tipOff, wingOff));
  d = min(d, chevronSDF(vec2(py, -(px - radius)), w, tipOff, wingOff));
  d = min(d, chevronSDF(vec2(py, px + radius), w, tipOff, wingOff));

  // Anti-aliased stroke (in screen pixels)
  float half_w = uLineWidth * sc * 0.5;
  float aa = 1.0;
  float mask = 1.0 - smoothstep(half_w - aa, half_w + aa, d);

  if (mask < 0.01) discard;

  float alpha = 1.0 - t;
  fragColor = vec4(uColor, alpha * mask);
}
`,Ch=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec2 uCenter; // world-space tile center

out vec2 vLocal; // [-1, +1] local quad space

void main() {
  vLocal = aPos * 2.0 - 1.0;

  // Quad covers ±16 tiles around center (enough for the chevrons)
  float r = 16.0;
  vec2 world = uCenter + 0.5 + vLocal * r;

  vec3 clip = uCamera * vec3(world, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,wh=class{constructor(e,t){this.active=!1,this.centerX=0,this.centerY=0,this.colorR=1,this.colorG=0,this.colorB=0,this.startTime=0,this.gl=e,this.settings=t,this.program=z(e,Ch,Sh,`MoveIndicatorPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uCenter=e.getUniformLocation(this.program,`uCenter`),this.uElapsed=e.getUniformLocation(this.program,`uElapsed`),this.uColor=e.getUniformLocation(this.program,`uColor`),this.uPxPerTile=e.getUniformLocation(this.program,`uPxPerTile`),this.uStartRadius=e.getUniformLocation(this.program,`uStartRadius`),this.uChevronSize=e.getUniformLocation(this.program,`uChevronSize`),this.uLineWidth=e.getUniformLocation(this.program,`uLineWidth`),this.uDuration=e.getUniformLocation(this.program,`uDuration`),this.uConverge=e.getUniformLocation(this.program,`uConverge`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}show(e,t,n,r,i){this.active=!0,this.centerX=e,this.centerY=t,this.colorR=n,this.colorG=r,this.colorB=i,this.startTime=performance.now()}draw(e,t){if(!this.active)return;let n=this.settings.moveIndicator,r=performance.now()-this.startTime;if(r>=n.duration){this.active=!1;return}let i=this.gl;i.useProgram(this.program),i.uniformMatrix3fv(this.uCamera,!1,e),i.uniform2f(this.uCenter,this.centerX,this.centerY),i.uniform1f(this.uElapsed,r),i.uniform3f(this.uColor,this.colorR,this.colorG,this.colorB),i.uniform1f(this.uPxPerTile,t),i.uniform1f(this.uStartRadius,n.startRadius),i.uniform1f(this.uChevronSize,n.chevronSize),i.uniform1f(this.uLineWidth,n.lineWidth),i.uniform1f(this.uDuration,n.duration),i.uniform1f(this.uConverge,n.converge),i.bindVertexArray(this.vao),i.drawArrays(i.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},Th={width:1280,height:768,cellSize:128,cols:10,emojis:{"😀":0,"😊":1,"🥰":2,"😇":3,"😎":4,"😞":5,"🥺":6,"😭":7,"😱":8,"😡":9,"😈":10,"🤡":11,"🥱":12,"🫡":13,"🖕":14,"👋":15,"👏":16,"✋":17,"🙏":18,"💪":19,"👍":20,"👎":21,"🫴":22,"🤌":23,"🤦‍♂️":24,"🤝":25,"🆘":26,"🕊️":27,"🏳️":28,"⌛":29,"🔥":30,"💥":31,"💀":32,"☢️":33,"⚠️":34,"↖️":35,"⬆️":36,"↗️":37,"👑":38,"🥇":39,"⬅️":40,"🎯":41,"➡️":42,"🥈":43,"🥉":44,"↙️":45,"⬇️":46,"↘️":47,"❤️":48,"💔":49,"💰":50,"⚓":51,"⛵":52,"🏡":53,"🛡️":54,"🏭":55,"🚂":56,"❓":57,"🐔":58,"🐀":59}},Eh=null,Dh=null;function Oh(){return Dh??=fetch(M(`atlases/msdf-atlas.json`)).then(e=>{if(!e.ok)throw Error(`Failed to fetch msdf-atlas.json: ${e.status}`);return e.json()}).then(e=>{Eh=e}),Dh}function kh(){if(Eh===null)throw Error(`Atlas data not loaded; await preloadAtlasData() first`);return{fontSize:Eh.info.size,base:Eh.common.base,scaleW:Eh.common.scaleW,scaleH:Eh.common.scaleH,distanceRange:Eh.distanceField?.distanceRange??4,chars:Eh.chars,kernings:Eh.kernings??[]}}function Ah(e){let t=new Float32Array(384),n=new Float32Array(384),r=new Float32Array(384);for(let i of e)i.id<384&&(t[i.id]=i.xadvance,n[i.id]=i.xoffset,r[i.id]=i.width);return{advance:t,xOffset:n,visW:r}}function jh(e){let t=new Int8Array(384*384);for(let n of e)n.first<384&&n.second<384&&(t[n.first*384+n.second]=n.amount);return t}function Mh(){let e=new Map,t=Th;for(let[n,r]of Object.entries(t.emojis))e.set(n,r);return e}function Nh(e,t){let n=new Float32Array(384*2*4);for(let e of t.chars){if(e.id>=384)continue;let r=e.id*4;n[r+0]=e.xadvance,n[r+1]=e.xoffset,n[r+2]=e.yoffset,n[r+3]=e.width;let i=(384+e.id)*4;n[i+0]=e.height,n[i+1]=e.x/t.scaleW,n[i+2]=e.y/t.scaleH,n[i+3]=(e.x+e.width)/t.scaleW}return L(e,{width:384,height:2,internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT,data:n})}function Ph(e,t){let n=t*2;return L(e,{width:32,height:n,internalFormat:e.R32F,format:e.RED,type:e.FLOAT,data:new Float32Array(32*n)})}function Fh(e,t){let n=t*2;return L(e,{width:32,height:n,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:new Uint8Array(32*n)})}function Ih(e,t){return L(e,{width:9,height:t,internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT,data:new Float32Array(9*t*4)})}function Lh(e,t,n,r,i,a,o,s){e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,i,n,r,0,a,o,s)}var Rh=`#version 300 es
precision highp float;

in vec2 vUV;
flat in int vBoxType;
flat in vec4 vColor;

out vec4 fragColor;

void main() {
  if (vColor.a <= 0.0) discard;

  if (vBoxType == 2) {
    // Center crosshair — draw a + shape, discard the four corner quadrants
    float cx = abs(vUV.x - 0.5);
    float cy = abs(vUV.y - 0.5);
    // Each arm is 0.15 wide (30% of half-width)
    if (cx > 0.15 && cy > 0.15) discard;
    fragColor = vColor;
  } else {
    // Wireframe border for name/flag boxes
    float borderWidth = 1.5;
    vec2 pixelSize = fwidth(vUV);
    vec2 border = borderWidth * pixelSize;

    if (vUV.x > border.x && vUV.x < 1.0 - border.x &&
        vUV.y > border.y && vUV.y < 1.0 - border.y) {
      discard;
    }
    fragColor = vColor;
  }
}
`,zh=`#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec2 aPos; // unit quad [0,0]→[1,1]

uniform sampler2D uPlayerData;
uniform mat3  uCamera;
uniform float uTime;
uniform float uLerpSpeed;
uniform float uCullThreshold;
uniform float uFontSize;
uniform float uFontBase;
uniform float uNameScaleFactor;
uniform float uNameScaleCap;

// Flag layout (for computing flag box)
uniform float uFlagCellW;
uniform float uFlagCellH;

out vec2 vUV;
flat out int vBoxType; // 0=name, 1=flag, 2=center
flat out vec4 vColor;

void main() {
  // 3 debug boxes per player: 0=name, 1=flag, 2=center crosshair
  int playerIdx = gl_InstanceID / 3;
  int boxType   = gl_InstanceID - playerIdx * 3;

  vec4 pd0 = texelFetch(uPlayerData, ivec2(0, playerIdx), 0);
  vec4 pd1 = texelFetch(uPlayerData, ivec2(1, playerIdx), 0);
  vec4 pd3 = texelFetch(uPlayerData, ivec2(3, playerIdx), 0);
  vec4 pd4 = texelFetch(uPlayerData, ivec2(4, playerIdx), 0);

  // Skip dead players
  if (pd1.w <= 0.0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vBoxType = -1;
    vColor = vec4(0.0);
    return;
  }

  // Lerped world position (same as name.vert.glsl)
  float elapsed = uTime - pd0.w;
  float t = clamp(1.0 - exp(-uLerpSpeed * elapsed), 0.0, 1.0);
  float wx = mix(pd0.x, pd1.x, t);
  float wy = mix(pd0.y, pd1.y, t);
  float ws = mix(pd0.z, pd1.z, t);

  // Sizing pipeline (must match name.vert.glsl exactly)
  float baseSize      = max(1.0, floor(ws));
  float nameSize      = max(4.0, floor(baseSize * uNameScaleFactor));
  float nameScale     = min(baseSize * 0.25, uNameScaleCap);
  float nameWorldScale = (nameSize * nameScale) / uFontSize;

  // Zoom-based culling
  float cameraScale = length(vec2(uCamera[0][0], uCamera[1][0]));
  float screenSize  = nameWorldScale * uFontBase * cameraScale;
  // SovNation: names stay discreet. Past a set on-screen size (clip
  // units: 2.0 is the screen's height) they stop growing as you zoom in.
  const float NAME_MAX_SCREEN = 0.04;
  float capF = min(1.0, NAME_MAX_SCREEN / max(screenSize, 1e-6));
  nameWorldScale *= capF;
  screenSize *= capF;
  if (screenSize < uCullThreshold) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vBoxType = -1;
    vColor = vec4(0.0);
    return;
  }

  float nameHalfWidth = pd3.w;

  vec2 boxMin, boxMax;

  if (boxType == 0) {
    // Name text bounding box (green)
    float halfW = nameHalfWidth * nameWorldScale;
    float halfH = uFontBase * nameWorldScale * 0.5;
    boxMin = vec2(wx - halfW, wy - halfH);
    boxMax = vec2(wx + halfW, wy + halfH);
    vColor = vec4(0.0, 1.0, 0.0, 0.9);
  } else if (boxType == 1) {
    // Flag bounding box (yellow)
    float flagIdx = pd4.x;
    if (flagIdx < 0.0) {
      gl_Position = vec4(0.0);
      vUV = vec2(0.0);
      vBoxType = -1;
      vColor = vec4(0.0);
      return;
    }
    float halfW = nameHalfWidth * nameWorldScale;
    float flagWorldH = uFontBase * nameWorldScale * 1.2;
    float flagWorldW = flagWorldH * (uFlagCellW / uFlagCellH);
    boxMin = vec2(wx - halfW - flagWorldW, wy - flagWorldH * 0.5);
    boxMax = vec2(wx - halfW, wy + flagWorldH * 0.5);
    vColor = vec4(1.0, 1.0, 0.0, 0.9);
  } else {
    // Center crosshair (cyan) — fixed world size proportional to name
    float arm = uFontBase * nameWorldScale * 0.3;
    boxMin = vec2(wx - arm, wy - arm);
    boxMax = vec2(wx + arm, wy + arm);
    vColor = vec4(0.0, 1.0, 1.0, 1.0);
  }

  vUV = aPos;
  vBoxType = boxType;
  vec2 worldPos = mix(boxMin, boxMax, aPos);
  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Bh=128,Vh=85,Hh=class{constructor(e,t,n,r){this.gl=e,this.playerDataTex=n,this.maxPlayers=r,this.program=z(e,zh,Rh,`DebugProgram`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPlayerData`),0),e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),t.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uFontBase`),t.base),e.uniform1f(e.getUniformLocation(this.program,`uFlagCellW`),Bh),e.uniform1f(e.getUniformLocation(this.program,`uFlagCellH`),Vh),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uLerpSpeed=e.getUniformLocation(this.program,`uLerpSpeed`),this.uCullThreshold=e.getUniformLocation(this.program,`uCullThreshold`),this.uNameScaleFactor=e.getUniformLocation(this.program,`uNameScaleFactor`),this.uNameScaleCap=e.getUniformLocation(this.program,`uNameScaleCap`)}draw(e,t,n){let r=this.gl,i=t.name;r.useProgram(this.program),r.uniformMatrix3fv(this.uCamera,!1,e),r.uniform1f(this.uTime,performance.now()/1e3),r.uniform1f(this.uLerpSpeed,i.lerpSpeed),r.uniform1f(this.uCullThreshold,i.cullThreshold),r.uniform1f(this.uNameScaleFactor,i.nameScaleFactor),r.uniform1f(this.uNameScaleCap,i.nameScaleCap),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.playerDataTex),r.bindVertexArray(n),r.drawArraysInstanced(r.TRIANGLES,0,6,this.maxPlayers*3)}setMaxPlayers(e){this.maxPlayers=e}dispose(){this.gl.deleteProgram(this.program)}},Uh=128,Wh=class{constructor(e,t,n=128,r=85,i=Uh){this.cellW=n,this.cellH=r,this.nextLayer=0,this.disposed=!1,this.entries=new Map,this.gl=e,this.onLayerReady=t,this.hwMaxLayers=e.getParameter(e.MAX_ARRAY_TEXTURE_LAYERS),this.layerCount=Math.min(i,this.hwMaxLayers),this.tex=this.allocTexture(this.layerCount),this.canvas=document.createElement(`canvas`),this.canvas.width=this.cellW,this.canvas.height=this.cellH,this.ctx=this.canvas.getContext(`2d`,{willReadFrequently:!1})}allocTexture(e){let t=this.gl,n=t.createTexture();return t.bindTexture(t.TEXTURE_2D_ARRAY,n),t.texStorage3D(t.TEXTURE_2D_ARRAY,Gh(this.cellW,this.cellH),t.RGBA8,this.cellW,this.cellH,e),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n}grow(){let e=Math.min(this.layerCount*2,this.hwMaxLayers);if(e<=this.layerCount)return!1;let t=this.gl,n=this.allocTexture(e),r=t.createFramebuffer();t.bindFramebuffer(t.READ_FRAMEBUFFER,r);for(let e=0;e<this.nextLayer;e++)t.framebufferTextureLayer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,this.tex,0,e),t.copyTexSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,e,0,0,this.cellW,this.cellH);return t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.deleteFramebuffer(r),t.generateMipmap(t.TEXTURE_2D_ARRAY),t.deleteTexture(this.tex),this.tex=n,this.layerCount=e,!0}get texture(){return this.tex}getLayer(e){let t=this.entries.get(e);return t&&t.ready?t.layer:-1}request(e){if(this.entries.has(e)||this.nextLayer>=this.layerCount&&!this.grow())return;let t=this.nextLayer++,n={layer:t,ready:!1};this.entries.set(e,n);let r=new Image;r.crossOrigin=`anonymous`,r.onload=()=>{if(this.disposed)return;this.ctx.clearRect(0,0,this.cellW,this.cellH);let i=r.width/r.height,a=this.cellW/this.cellH,o,s;i>a?(o=this.cellW,s=this.cellW/i):(s=this.cellH,o=this.cellH*i);let c=(this.cellW-o)*.5,l=(this.cellH-s)*.5;this.ctx.drawImage(r,c,l,o,s);let u=this.gl;u.bindTexture(u.TEXTURE_2D_ARRAY,this.tex),u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,t,this.cellW,this.cellH,1,u.RGBA,u.UNSIGNED_BYTE,this.canvas),u.generateMipmap(u.TEXTURE_2D_ARRAY),n.ready=!0,this.onLayerReady(e,t)},r.onerror=()=>{console.warn(`Icon image failed to load:`,e)},r.src=e}dispose(){this.disposed=!0,this.gl.deleteTexture(this.tex),this.entries.clear()}};function Gh(e,t){return Math.floor(Math.log2(Math.max(e,t)))+1}var Kh=`#version 300 es
precision highp float;
precision highp sampler2DArray;

uniform sampler2DArray uFlagAtlas;
uniform sampler2D      uEmojiAtlas;
uniform float          uFlagAlpha;

in vec2 vUV;
flat in int vIconType;  // 0 = flag, 1 = emoji, -1 = discard
flat in int vFlagLayer;
in float vHoverAlpha;

out vec4 fragColor;

void main() {
  if (vIconType < 0) discard;

  vec4 texel;
  if (vIconType == 0) {
    texel = texture(uFlagAtlas, vec3(vUV, float(vFlagLayer)));
    texel.a *= uFlagAlpha;
  } else {
    texel = texture(uEmojiAtlas, vUV);
  }

  if (texel.a < 0.01) discard;
  fragColor = vec4(texel.rgb, texel.a * vHoverAlpha);
}
`,qh=`#version 300 es
precision highp float;
precision highp int;

// Unit quad vertex position [0,0]→[1,1]
layout(location = 0) in vec2 aPos;

// Data textures (shared with name shader)
uniform sampler2D uPlayerData; // PLAYER_DATA_COLS × MAX_PLAYERS, RGBA32F

// Uniforms
uniform mat3  uCamera;
uniform float uTime;
uniform float uLerpSpeed;
uniform float uCullThreshold;
uniform float uNameScaleFactor;
uniform float uNameScaleCap;
uniform float uFontSize;        // atlas reference font size (same as name shader's uFontSize)
uniform float uFontBase;        // atlas baseline height (same as name shader's uBase)

// Flag cell shape (fixed, matches FlagAtlasArray cell size)
uniform float uFlagCellW;
uniform float uFlagCellH;

// Emoji atlas layout
uniform float uEmojiCell;    // texels per emoji cell (square)
uniform float uEmojiCols;    // columns in emoji atlas
uniform float uEmojiAtlasW;  // emoji atlas texture width
uniform float uEmojiAtlasH;  // emoji atlas texture height

// Row offset (multiples of uFontBase * nameWorldScale)
uniform float uEmojiRowOffset;

uniform float uFadeOwnerID;    // smallID of player whose name plate the cursor is over (0 = none)
uniform float uHoverFadeAlpha; // alpha multiplier applied to that player's name plate

out vec2 vUV;
flat out int vIconType;  // 0 = flag, 1 = emoji, -1 = discard
flat out int vFlagLayer; // valid when vIconType == 0
out float vHoverAlpha;

void main() {
  // Decode instance ID → playerIdx + iconType (0=flag, 1=emoji)
  int playerIdx = gl_InstanceID / 2;
  int iconType  = gl_InstanceID - playerIdx * 2;

  // Read player data
  vec4 pd0 = texelFetch(uPlayerData, ivec2(0, playerIdx), 0); // srcX, srcY, srcScale, startTime
  vec4 pd1 = texelFetch(uPlayerData, ivec2(1, playerIdx), 0); // tgtX, tgtY, tgtScale, alive
  vec4 pd3 = texelFetch(uPlayerData, ivec2(3, playerIdx), 0); // nameLen, troopLen, isHuman, nameHalfWidth
  vec4 pd4 = texelFetch(uPlayerData, ivec2(4, playerIdx), 0); // flagLayer, emojiIdx, smallID, doomsday

  // Early out: dead player
  if (pd1.w <= 0.0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vIconType = -1;
    vFlagLayer = 0;
    vHoverAlpha = 1.0;
    return;
  }

  // Get atlas/layer index for this icon type
  float atlasIdx = (iconType == 0) ? pd4.x : pd4.y;
  if (atlasIdx < 0.0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vIconType = -1;
    vFlagLayer = 0;
    vHoverAlpha = 1.0;
    return;
  }

  // Lerped world position and size (same math as name.vert.glsl)
  float elapsed = uTime - pd0.w;
  float t = clamp(1.0 - exp(-uLerpSpeed * elapsed), 0.0, 1.0);
  float wx = mix(pd0.x, pd1.x, t);
  float wy = mix(pd0.y, pd1.y, t);
  float ws = mix(pd0.z, pd1.z, t);

  // Sizing pipeline (must match name.vert.glsl exactly)
  float baseSize      = max(1.0, floor(ws));
  float nameSize      = max(4.0, floor(baseSize * uNameScaleFactor));
  float nameScale     = min(baseSize * 0.25, uNameScaleCap);
  float nameWorldScale = (nameSize * nameScale) / uFontSize;

  // Zoom-based culling (same as name shader)
  float cameraScale = length(vec2(uCamera[0][0], uCamera[1][0]));
  float screenSize  = nameWorldScale * uFontBase * cameraScale;
  // SovNation: names stay discreet. Past a set on-screen size (clip
  // units: 2.0 is the screen's height) they stop growing as you zoom in.
  const float NAME_MAX_SCREEN = 0.04;
  float capF = min(1.0, NAME_MAX_SCREEN / max(screenSize, 1e-6));
  nameWorldScale *= capF;
  screenSize *= capF;
  // Targeted players' flag/emoji stay visible at any zoom, boosted in
  // lockstep with name.vert.glsl so the row stays aligned and centered.
  if (texelFetch(uPlayerData, ivec2(6, playerIdx), 0).y > 0.5 &&
      screenSize < uCullThreshold) {
    float boost = uCullThreshold / screenSize;
    nameWorldScale *= boost;
    screenSize = uCullThreshold;
  }
  if (screenSize < uCullThreshold) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vIconType = -1;
    vFlagLayer = 0;
    vHoverAlpha = 1.0;
    return;
  }

  float nameHalfWidth = pd3.w; // in font units (pre-scaled by nameWorldScale at runtime)

  // Compute icon size and position based on type
  float iconW, iconH;
  vec2 iconOrigin;

  if (iconType == 0) {
    // FLAG — to the left of the name. Sampled from sampler2DArray; uses
    // plain [0,1] UVs and the layer is passed via vFlagLayer.
    float flagWorldH = uFontBase * nameWorldScale * 1.2;
    float flagWorldW = flagWorldH * (uFlagCellW / uFlagCellH);

    iconOrigin = vec2(
      wx - nameHalfWidth * nameWorldScale - flagWorldW,
      wy - flagWorldH * 0.5
    );
    iconW = flagWorldW;
    iconH = flagWorldH;

    vUV = aPos;
    vFlagLayer = int(atlasIdx);
  } else {
    // EMOJI — above the name. Sampled from a 2D atlas; compute grid UVs.
    float cellW  = uEmojiCell;
    float cellH  = uEmojiCell;
    float cols   = uEmojiCols;
    float atlasW = uEmojiAtlasW;
    float atlasH = uEmojiAtlasH;

    float emojiWorldSize = uFontBase * nameWorldScale * 1.1;

    // Read precomputed active status icon count from pd8.z (set by CPU, avoids
    // duplicating flag logic here and in status-icon.vert.glsl).
    vec4 pd8 = texelFetch(uPlayerData, ivec2(8, playerIdx), 0);
    int totalStatusActive = int(pd8.z);

    // Place emoji as rightmost slot in the combined group, or centered if alone.
    float gap = emojiWorldSize * 0.15;
    int totalItems = totalStatusActive + 1;
    float totalWidth = float(totalItems) * emojiWorldSize + float(totalItems - 1) * gap;
    float emojiX = wx - totalWidth * 0.5 + float(totalStatusActive) * (emojiWorldSize + gap);

    iconOrigin = vec2(emojiX, wy - uFontBase * nameWorldScale * uEmojiRowOffset);
    iconW = emojiWorldSize;
    iconH = emojiWorldSize;

    int idx = int(atlasIdx);
    int col = idx - (idx / int(cols)) * int(cols);
    int row = idx / int(cols);
    float u0 = float(col) * cellW / atlasW;
    float v0 = float(row) * cellH / atlasH;
    float u1 = u0 + cellW / atlasW;
    float v1 = v0 + cellH / atlasH;
    vUV = vec2(mix(u0, u1, aPos.x), mix(v0, v1, aPos.y));
    vFlagLayer = 0;
  }

  // Fade the icon along with the rest of the name plate when the cursor is
  // over any part of it. Hit test runs on the CPU (NamePass).
  vHoverAlpha = (uFadeOwnerID > 0.0 && pd4.z == uFadeOwnerID)
    ? uHoverFadeAlpha : 1.0;

  // Quad world position
  vec2 worldPos = iconOrigin + aPos * vec2(iconW, iconH);

  // Camera transform
  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  vIconType = iconType;
}
`,Jh=M(`atlases/emoji-atlas.png`),Yh=2,Xh=class{constructor(e,t,n,r,i){this.emojiAtlasTex=null,this.emojiReady=!1,this.gl=e,this.playerDataTex=n,this.flagAtlas=r,this.maxPlayers=i,this.program=z(e,qh,Kh,`IconProgram`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPlayerData`),0),e.uniform1i(e.getUniformLocation(this.program,`uFlagAtlas`),1),e.uniform1i(e.getUniformLocation(this.program,`uEmojiAtlas`),2);let a=Th;e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),t.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uFontBase`),t.base),e.uniform1f(e.getUniformLocation(this.program,`uFlagCellW`),128),e.uniform1f(e.getUniformLocation(this.program,`uFlagCellH`),85),e.uniform1f(e.getUniformLocation(this.program,`uEmojiCell`),a.cellSize),e.uniform1f(e.getUniformLocation(this.program,`uEmojiCols`),a.cols),e.uniform1f(e.getUniformLocation(this.program,`uEmojiAtlasW`),a.width),e.uniform1f(e.getUniformLocation(this.program,`uEmojiAtlasH`),a.height),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uLerpSpeed=e.getUniformLocation(this.program,`uLerpSpeed`),this.uCullThreshold=e.getUniformLocation(this.program,`uCullThreshold`),this.uNameScaleFactor=e.getUniformLocation(this.program,`uNameScaleFactor`),this.uNameScaleCap=e.getUniformLocation(this.program,`uNameScaleCap`),this.uEmojiRowOffset=e.getUniformLocation(this.program,`uEmojiRowOffset`),this.uFadeOwnerID=e.getUniformLocation(this.program,`uFadeOwnerID`),this.uHoverFadeAlpha=e.getUniformLocation(this.program,`uHoverFadeAlpha`),this.uFlagAlpha=e.getUniformLocation(this.program,`uFlagAlpha`),this.loadEmojiAtlas()}get ready(){return this.emojiReady}loadEmojiAtlas(){let e=this.gl,t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),this.emojiAtlasTex=n,this.emojiReady=!0},t.src=Jh}draw(e,t,n,r){if(!this.emojiReady)return;let i=this.gl,a=t.name;i.useProgram(this.program),i.uniformMatrix3fv(this.uCamera,!1,e),i.uniform1f(this.uTime,performance.now()/1e3),i.uniform1f(this.uLerpSpeed,a.lerpSpeed),i.uniform1f(this.uCullThreshold,a.cullThreshold),i.uniform1f(this.uNameScaleFactor,a.nameScaleFactor),i.uniform1f(this.uNameScaleCap,a.nameScaleCap),i.uniform1f(this.uEmojiRowOffset,a.emojiRowOffset),i.uniform1f(this.uFadeOwnerID,r),i.uniform1f(this.uHoverFadeAlpha,a.hoverFadeAlpha),i.uniform1f(this.uFlagAlpha,a.flagAlpha),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.playerDataTex),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D_ARRAY,this.flagAtlas.texture),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,this.emojiAtlasTex),i.bindVertexArray(n),i.drawArraysInstanced(i.TRIANGLES,0,6,this.maxPlayers*Yh)}setMaxPlayers(e){this.maxPlayers=e}dispose(){let e=this.gl;e.deleteProgram(this.program),this.emojiAtlasTex&&e.deleteTexture(this.emojiAtlasTex)}},Zh={width:768,height:1024,cellSize:256,cols:3,pad:16,icons:{crown:0,traitor:1,disconnected:2,alliance:3,allianceRequest:4,target:5,embargo:6,nukeRed:7,nukeWhite:8,allianceFaded:9,doomsdayClock:10,verified:11}},Qh=`#version 300 es
precision highp float;
precision highp sampler2DArray;

uniform sampler2D uStatusAtlas;
uniform sampler2DArray uCrownAtlas; // crown-cosmetic images (skins slot 0)
uniform vec2 uStatusTexel;     // 1/atlasW, 1/atlasH
uniform float uStatusOutlinePx; // outline radius in atlas texels (0 = off)

in vec2 vUV;
in vec2 vLocalUV;
flat in int vCrownLayer;
flat in int vDiscard;
flat in float vAllianceFraction;
flat in vec2 vFadedUV0;
flat in vec2 vFadedUV1;
flat in float vFlashAlpha;
flat in float vOutline;          // 1.0 = draw a dark outline behind this icon
flat in float vDecay;            // 1.0 = tint this icon red (decaying skull)
in float vHoverAlpha;

out vec4 fragColor;

// 8 unit directions for the outline dilation sample ring.
const vec2 kRing[8] = vec2[8](
  vec2(1.0, 0.0), vec2(-1.0, 0.0), vec2(0.0, 1.0), vec2(0.0, -1.0),
  vec2(0.707, 0.707), vec2(-0.707, 0.707),
  vec2(0.707, -0.707), vec2(-0.707, -0.707)
);

void main() {
  if (vDiscard != 0) discard;

  // A crown cosmetic replaces the default first-place crown icon. Only slot 0
  // ever carries a layer, and its quad has no outline margin, so vLocalUV is
  // plain [0,1] over the icon.
  vec4 texel = (vCrownLayer >= 0)
    ? texture(uCrownAtlas, vec3(vLocalUV, float(vCrownLayer)))
    : texture(uStatusAtlas, vUV);

  // Alliance drain: composite faded icon behind colored icon, clipped by fraction.
  // Matches the game's CSS clip-path: inset(topCut% -2px 0 -2px) behavior.
  if (vAllianceFraction > 0.0) {
    // Game formula: topCut = 20 + (1-fraction) * 80 * 0.78  (% → 0..1)
    float topCut = 0.20 + (1.0 - vAllianceFraction) * 0.624;

    // Sample faded icon at corresponding local position
    vec2 fadedUV = mix(vFadedUV0, vFadedUV1, vLocalUV);
    vec4 fadedTexel = texture(uStatusAtlas, fadedUV);

    // Above the cut line → show faded; below → show colored
    texel = vLocalUV.y < topCut ? fadedTexel : texel;
  }

  // Decaying skull: tint red, keeping some luminance so its shading still reads.
  if (vDecay > 0.5) {
    float lum = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
    texel.rgb = vec3(0.90, 0.10, 0.10) * (0.55 + 0.45 * lum);
  }

  // Traitor flash + hover fade: modulate alpha
  float fade = vFlashAlpha * vHoverAlpha;
  texel.a *= fade;

  // Dark outline: dilate the icon's alpha so it stays legible over terrain of a
  // similar color (the green alliance icon vs. irradiated land). Sampling the
  // padded atlas cell never reaches a neighbouring icon.
  if (vOutline > 0.5 && uStatusOutlinePx > 0.0) {
    float ring = 0.0;
    vec2 sampleStep = uStatusTexel * uStatusOutlinePx;
    for (int i = 0; i < 8; i++) {
      ring = max(ring, texture(uStatusAtlas, vUV + kRing[i] * sampleStep).a);
    }
    ring *= fade;
    float outlineA = ring * (1.0 - texel.a);
    texel = vec4(mix(vec3(0.0), texel.rgb, texel.a), max(texel.a, outlineA));
  }

  if (texel.a < 0.01) discard;
  fragColor = texel;
}
`,$h=`#version 300 es
precision highp float;
precision highp int;

// Unit quad vertex position [0,0]→[1,1]
layout(location = 0) in vec2 aPos;

// Data textures (shared with name shader)
uniform sampler2D uPlayerData; // 8 × MAX_PLAYERS, RGBA32F

// Uniforms
uniform mat3  uCamera;
uniform float uTime;
uniform float uLerpSpeed;
uniform float uCullThreshold;
uniform float uNameScaleFactor;
uniform float uNameScaleCap;
uniform float uFontSize;
uniform float uFontBase;

// Status atlas layout
uniform float uStatusCell;   // texels per cell (square)
uniform float uStatusCols;   // columns in atlas
uniform float uStatusAtlasW; // atlas texture width
uniform float uStatusAtlasH; // atlas texture height
uniform float uStatusPad;    // transparent padding in texels per side
uniform float uStatusOutlinePx; // dark-outline radius in atlas texels (0 = off)

// Configurable layout
uniform float uStatusRowOffset;  // row Y offset (multiples of uFontBase * nameWorldScale)

uniform float uFadeOwnerID;    // smallID of player whose name plate the cursor is over (0 = none)
uniform float uHoverFadeAlpha; // alpha multiplier applied to that player's name plate
uniform float uAllianceFlashWindowSec; // seconds before expiry the alliance icon flashes (= renewal prompt offset)

out vec2 vUV;
out vec2 vLocalUV;               // 0..1 within the icon cell
flat out int vCrownLayer;        // crown-cosmetic atlas layer for slot 0, or -1
flat out int vDiscard;
flat out float vAllianceFraction; // 0 = no drain effect, >0 = active drain
flat out vec2 vFadedUV0;         // top-left UV of faded alliance cell
flat out vec2 vFadedUV1;         // bottom-right UV of faded alliance cell
flat out float vFlashAlpha;      // traitor flash opacity (1.0 = fully visible)
flat out float vOutline;         // 1.0 = alliance icon, draw a dark outline
flat out float vDecay;           // 1.0 = doomsday skull is DECAYING -> tint red
out float vHoverAlpha;

// Status flag float array — indexed by icon slot.
// Slot mapping: 0=crown, 1=traitor, 2=disconnected, 3=alliance,
//               4=allianceReq, 5=target, 6=embargo, 7=nukeActive, 8=doomsdayClock
float statusFlag[9];

// Read status flags from pd4.w/pd5/pd6 into the statusFlag array.
void readStatusFlags(int playerIdx) {
  vec4 pd4 = texelFetch(uPlayerData, ivec2(4, playerIdx), 0);
  vec4 pd5 = texelFetch(uPlayerData, ivec2(5, playerIdx), 0);
  vec4 pd6 = texelFetch(uPlayerData, ivec2(6, playerIdx), 0);
  statusFlag[0] = pd5.x; // crown
  statusFlag[1] = pd5.y; // traitor
  statusFlag[2] = pd5.z; // disconnected
  statusFlag[3] = pd5.w; // alliance
  statusFlag[4] = pd6.x; // allianceReq
  statusFlag[5] = pd6.y; // target
  statusFlag[6] = pd6.z; // embargo
  statusFlag[7] = pd6.w; // nukeActive
  statusFlag[8] = pd4.w; // doomsdayClock
}

// Count active icons with index < pos.
int countBelow(int pos) {
  int count = 0;
  for (int i = 0; i < pos; i++) {
    if (statusFlag[i] > 0.5) count++;
  }
  return count;
}

// Compute padded UV rect for an atlas cell.
// Returns (u0, v0) in xy and (u1, v1) in zw, inset by pad pixels.
vec4 cellUV(int idx) {
  int col = idx - (idx / int(uStatusCols)) * int(uStatusCols);
  int row = idx / int(uStatusCols);
  float u0 = (float(col) * uStatusCell + uStatusPad) / uStatusAtlasW;
  float v0 = (float(row) * uStatusCell + uStatusPad) / uStatusAtlasH;
  float iconSize = uStatusCell - 2.0 * uStatusPad;
  float u1 = u0 + iconSize / uStatusAtlasW;
  float v1 = v0 + iconSize / uStatusAtlasH;
  return vec4(u0, v0, u1, v1);
}

void main() {
  // Decode instance ID → playerIdx + iconSlot (0..8 status row, 9 = verified
  // badge to the right of the name)
  int playerIdx = gl_InstanceID / 10;
  int iconSlot  = gl_InstanceID - playerIdx * 10;
  bool isVerifiedSlot = (iconSlot == 9);

  // Read player data
  vec4 pd0 = texelFetch(uPlayerData, ivec2(0, playerIdx), 0); // srcX, srcY, srcScale, startTime
  vec4 pd1 = texelFetch(uPlayerData, ivec2(1, playerIdx), 0); // tgtX, tgtY, tgtScale, alive
  vec4 pd3 = texelFetch(uPlayerData, ivec2(3, playerIdx), 0); // nameLen, troopLen, nameShade, nameHalfWidth
  vec4 pd4 = texelFetch(uPlayerData, ivec2(4, playerIdx), 0); // flagIdx, emojiIdx, smallID, [free]
  vec4 pd7 = texelFetch(uPlayerData, ivec2(7, playerIdx), 0); // nukeTargetsMe, traitorRemainingTicks, allianceFraction, allianceRemainingTicks
  vec4 pd8 = texelFetch(uPlayerData, ivec2(8, playerIdx), 0); // crownLayer, verified, [free]

  // A crown cosmetic skins the first-place crown (slot 0).
  vCrownLayer = (iconSlot == 0 && pd8.x >= 0.0) ? int(pd8.x) : -1;

  vDecay = 0.0; // only the decaying doomsday skull raises this

  // Early out: dead player only (emoji no longer hides status icons)
  if (pd1.w <= 0.0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vLocalUV = vec2(0.0);
    vDiscard = 1;
    vAllianceFraction = 0.0;
    vFadedUV0 = vec2(0.0);
    vFadedUV1 = vec2(0.0);
    vFlashAlpha = 1.0;
    vOutline = 0.0;
    vHoverAlpha = 1.0;
    return;
  }

  // Read status flags into array
  readStatusFlags(playerIdx);

  // Early out: this icon slot is inactive. The verified badge (slot 9) is
  // driven by pd8.y, not the status-row flag array.
  bool slotActive = isVerifiedSlot ? (pd8.y > 0.5) : (statusFlag[iconSlot] > 0.5);
  if (!slotActive) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vLocalUV = vec2(0.0);
    vDiscard = 1;
    vAllianceFraction = 0.0;
    vFadedUV0 = vec2(0.0);
    vFadedUV1 = vec2(0.0);
    vFlashAlpha = 1.0;
    vOutline = 0.0;
    vHoverAlpha = 1.0;
    return;
  }

  // Lerped world position and size (same math as name.vert.glsl)
  float elapsed = uTime - pd0.w;
  float t = clamp(1.0 - exp(-uLerpSpeed * elapsed), 0.0, 1.0);
  float wx = mix(pd0.x, pd1.x, t);
  float wy = mix(pd0.y, pd1.y, t);
  float ws = mix(pd0.z, pd1.z, t);

  // Sizing pipeline (must match name.vert.glsl exactly)
  float baseSize      = max(1.0, floor(ws));
  float nameSize      = max(4.0, floor(baseSize * uNameScaleFactor));
  float nameScale     = min(baseSize * 0.25, uNameScaleCap);
  float nameWorldScale = (nameSize * nameScale) / uFontSize;

  // Zoom-based culling (same as name shader)
  float cameraScale = length(vec2(uCamera[0][0], uCamera[1][0]));
  float screenSize  = nameWorldScale * uFontBase * cameraScale;
  // SovNation: names stay discreet. Past a set on-screen size (clip
  // units: 2.0 is the screen's height) they stop growing as you zoom in.
  const float NAME_MAX_SCREEN = 0.04;
  float capF = min(1.0, NAME_MAX_SCREEN / max(screenSize, 1e-6));
  nameWorldScale *= capF;
  screenSize *= capF;
  // Targeted players' icons (incl. the crosshair) stay visible at any zoom,
  // boosted in lockstep with name.vert.glsl so the layout stays aligned.
  if (statusFlag[5] > 0.5 && screenSize < uCullThreshold) {
    float boost = uCullThreshold / screenSize;
    nameWorldScale *= boost;
    screenSize = uCullThreshold;
  }
  if (screenSize < uCullThreshold) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vLocalUV = vec2(0.0);
    vDiscard = 1;
    vAllianceFraction = 0.0;
    vFadedUV0 = vec2(0.0);
    vFadedUV1 = vec2(0.0);
    vFlashAlpha = 1.0;
    vOutline = 0.0;
    vHoverAlpha = 1.0;
    return;
  }

  // Icon world size: matches name text height
  float iconWorldSize = uFontBase * nameWorldScale * 1.1;

  float iconX;
  float iconY;
  if (isVerifiedSlot) {
    // Verified badge: small mark tucked against the name's top-right corner,
    // like a superscript. The name line spans wy +- 0.5 * lineHeight; the
    // badge is raised so its lower half overlaps the line's top edge.
    float lineHeight = uFontBase * nameWorldScale;
    iconWorldSize = lineHeight * 0.55;
    iconX = wx + pd3.w * nameWorldScale - lineHeight * 0.04;
    iconY = wy - lineHeight * 0.5 - iconWorldSize * 0.5;
  } else {
    // Count active status icons and position of this one (left-to-right).
    // If an emoji is also active it occupies one extra slot on the right,
    // so include it in the total for centering purposes.
    // totalActive is precomputed by the CPU into pd8.z — single source of truth.
    int totalActive = int(pd8.z);
    bool hasEmoji = (pd4.y >= 0.0);
    int totalItems = totalActive + (hasEmoji ? 1 : 0);
    int myIndex = countBelow(iconSlot);

    // Horizontal centering: treat status icons + emoji as one group.
    float gap = iconWorldSize * 0.15;
    float totalWidth = float(totalItems) * iconWorldSize + float(totalItems - 1) * gap;
    float startX = wx - totalWidth * 0.5;
    iconX = startX + float(myIndex) * (iconWorldSize + gap);

    // Position: same row as the emoji
    iconY = wy - uFontBase * nameWorldScale * uStatusRowOffset;
  }

  // Determine atlas index
  // Slots 0-6 map directly to atlas indices 0-6
  // Slot 7 (nuke): use nukeRed (7) if nukeTargetsMe, else nukeWhite (8)
  int atlasIdx = iconSlot;
  if (iconSlot == 7) {
    atlasIdx = (pd7.x > 0.5) ? 7 : 8;
  }
  if (iconSlot == 8) {
    atlasIdx = 10; // doomsday-clock skull
  }
  if (isVerifiedSlot) {
    atlasIdx = 11; // blue verified check
  }

  // Only the alliance icon (slot 3) gets the dark outline.
  vOutline = (iconSlot == 3) ? 1.0 : 0.0;

  // Fade the status row along with the rest of the name plate when the cursor
  // is over any part of it. Hit test runs on the CPU (NamePass).
  vHoverAlpha = (uFadeOwnerID > 0.0 && pd4.z == uFadeOwnerID)
    ? uHoverFadeAlpha : 1.0;

  // Dark-outline margin: grow the alliance icon's quad outward into the cell's
  // transparent padding so the outline halo isn't clipped at the quad edge.
  // The icon content keeps its size; only the quad's bounding box grows. Other
  // icons keep marginWorld = 0 and render pixel-identically.
  float iconTexels = uStatusCell - 2.0 * uStatusPad;
  float marginTex = (vOutline > 0.5 && uStatusOutlinePx > 0.0)
    ? min(uStatusPad - 2.0, uStatusOutlinePx + 2.0)
    : 0.0;
  float marginWorld = marginTex * (iconWorldSize / iconTexels);

  // Quad world position (expanded by the outline margin, centred on the icon)
  vec2 iconOrigin = vec2(iconX, iconY) - vec2(marginWorld);
  float quadSize = iconWorldSize + 2.0 * marginWorld;
  vec2 worldPos = iconOrigin + aPos * vec2(quadSize, quadSize);

  // Camera transform
  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  // vLocalUV in icon-content space: 0..1 over the icon, <0/>1 in the outline
  // margin. This keeps the drain math below unchanged and samples the
  // transparent padding (never a neighbour) when the quad is expanded.
  vLocalUV = (aPos * quadSize - marginWorld) / iconWorldSize;

  // UV from atlas grid (padded to avoid mipmap bleed)
  vec4 uv = cellUV(atlasIdx);
  vUV = vec2(mix(uv.x, uv.z, vLocalUV.x), mix(uv.y, uv.w, vLocalUV.y));

  // Alliance drain: slot 3 = alliance icon
  float allianceFrac = pd7.z;
  if (iconSlot == 3 && allianceFrac > 0.0 && allianceFrac < 1.0) {
    vAllianceFraction = allianceFrac;
    // Faded alliance icon is at atlas index 9
    vec4 fadedUV = cellUV(9);
    vFadedUV0 = fadedUV.xy;
    vFadedUV1 = fadedUV.zw;
  } else {
    vAllianceFraction = 0.0;
    vFadedUV0 = vec2(0.0);
    vFadedUV1 = vec2(0.0);
  }

  // Traitor flash: slot 1 = traitor icon
  // Frequency ramps linearly from 2 Hz (at 15s) to 5 Hz (at 0s).
  // Phase = uTime*2 + elapsed²*0.1 — the quadratic term adds smooth
  // acceleration without phase discontinuities between ticks.
  vFlashAlpha = 1.0;
  if (iconSlot == 1) {
    float remaining = pd7.y;                          // ticks (0-300, 10/sec)
    float remainingSec = remaining / 10.0;             // seconds
    if (remainingSec <= 15.0 && remainingSec > 0.0) {
      float elapsed = 15.0 - remainingSec;
      float phase = uTime * 2.0 + elapsed * elapsed * 0.1;
      vFlashAlpha = 0.3 + 0.7 * (0.5 + 0.5 * cos(phase * 6.2832));
    }
  }

  // Alliance expiry flash: slot 3 = alliance icon
  // Window matches the renewal prompt offset so the icon flashes exactly
  // while the prompt is up. Same pulse as the traitor flash (2 Hz → 5 Hz).
  if (iconSlot == 3) {
    float window = uAllianceFlashWindowSec;
    float remainingSec = pd7.w / 10.0;                 // ticks → seconds
    if (window > 0.0 && remainingSec <= window && remainingSec > 0.0) {
      float elapsed = window - remainingSec;
      float phase = uTime * 2.0 + elapsed * elapsed * (1.5 / window);
      vFlashAlpha = 0.3 + 0.7 * (0.5 + 0.5 * cos(phase * 6.2832));
    }
  }

  // Doomsday Clock skull: slot 8. While in danger (flag 1.0-1.49) the skull
  // blinks and speeds up as the warn countdown runs out — the progress 0->1 is
  // packed into the flag's fraction. Base ~2 Hz plus a p^2 phase term so it
  // accelerates toward the drain (same trick as the alliance-renewal flash
  // above, which keeps the phase continuous). Holds steady once draining (>=1.5).
  if (iconSlot == 8) {
    if (statusFlag[8] < 1.5) {
      float p = clamp((statusFlag[8] - 1.0) / 0.49, 0.0, 1.0);
      float phase = uTime * 2.0 + p * p * 40.0;
      vFlashAlpha = 0.35 + 0.65 * (0.5 + 0.5 * cos(phase * 6.2832));
    } else {
      vFlashAlpha = 1.0;
    }
    // 3.0 = decaying: steady like draining, but tinted red.
    if (statusFlag[8] > 2.5) vDecay = 1.0;
  }

  vDiscard = 0;
}
`,eg=M(`atlases/status-atlas.png`),tg=10,ng=class{constructor(e,t,n,r,i,a){this.crownAtlas=r,this.statusAtlasTex=null,this.atlasReady=!1,this.gl=e,this.playerDataTex=n,this.maxPlayers=i,this.program=z(e,$h,Qh,`StatusIconProgram`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPlayerData`),0),e.uniform1i(e.getUniformLocation(this.program,`uStatusAtlas`),1),e.uniform1i(e.getUniformLocation(this.program,`uCrownAtlas`),2);let o=Zh;e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),t.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uFontBase`),t.base),e.uniform1f(e.getUniformLocation(this.program,`uStatusCell`),o.cellSize),e.uniform1f(e.getUniformLocation(this.program,`uStatusCols`),o.cols),e.uniform1f(e.getUniformLocation(this.program,`uStatusAtlasW`),o.width),e.uniform1f(e.getUniformLocation(this.program,`uStatusAtlasH`),o.height),e.uniform1f(e.getUniformLocation(this.program,`uStatusPad`),o.pad??0),e.uniform2f(e.getUniformLocation(this.program,`uStatusTexel`),1/o.width,1/o.height),e.uniform1f(e.getUniformLocation(this.program,`uAllianceFlashWindowSec`),a/10),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uLerpSpeed=e.getUniformLocation(this.program,`uLerpSpeed`),this.uCullThreshold=e.getUniformLocation(this.program,`uCullThreshold`),this.uNameScaleFactor=e.getUniformLocation(this.program,`uNameScaleFactor`),this.uNameScaleCap=e.getUniformLocation(this.program,`uNameScaleCap`),this.uStatusRowOffset=e.getUniformLocation(this.program,`uStatusRowOffset`),this.uFadeOwnerID=e.getUniformLocation(this.program,`uFadeOwnerID`),this.uHoverFadeAlpha=e.getUniformLocation(this.program,`uHoverFadeAlpha`),this.uStatusOutlinePx=e.getUniformLocation(this.program,`uStatusOutlinePx`),this.loadAtlas()}loadAtlas(){let e=this.gl,t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),this.statusAtlasTex=n,this.atlasReady=!0},t.src=eg}draw(e,t,n,r){if(!this.atlasReady)return;let i=this.gl,a=t.name;i.useProgram(this.program),i.uniformMatrix3fv(this.uCamera,!1,e),i.uniform1f(this.uTime,performance.now()/1e3),i.uniform1f(this.uLerpSpeed,a.lerpSpeed),i.uniform1f(this.uCullThreshold,a.cullThreshold),i.uniform1f(this.uNameScaleFactor,a.nameScaleFactor),i.uniform1f(this.uNameScaleCap,a.nameScaleCap),i.uniform1f(this.uStatusRowOffset,a.statusRowOffset),i.uniform1f(this.uFadeOwnerID,r),i.uniform1f(this.uHoverFadeAlpha,a.hoverFadeAlpha),i.uniform1f(this.uStatusOutlinePx,a.statusOutlineWidth),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.playerDataTex),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,this.statusAtlasTex),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D_ARRAY,this.crownAtlas.texture),i.bindVertexArray(n),i.drawArraysInstanced(i.TRIANGLES,0,6,this.maxPlayers*tg)}setMaxPlayers(e){this.maxPlayers=e}dispose(){let e=this.gl;e.deleteProgram(this.program),this.statusAtlasTex&&e.deleteTexture(this.statusAtlasTex)}};function rg(e,t,n,r,i){r.fill(0),i.fill(0);let a=Math.min(e.length,32);for(let t=0;t<a;t++)r[t]=e.charCodeAt(t);let o=0,s=0;for(let e=0;e<a;e++){let a=r[e];i[e]=o;let c=t.advance[a];e>0&&(c+=n[s*384+a]),o+=c,s=a}let c=r[0],l=r[a-1],u=i[0]+t.xOffset[c],d=i[a-1]+t.xOffset[l]+t.visW[l],f=(u+d)*.5;for(let e=0;e<a;e++)i[e]-=f;return(d-u)*.5}var ig=`#version 300 es
precision highp float;

uniform sampler2D uAtlas;
uniform float uDistRange;
uniform float uOutlineWidth;
uniform float uNightAmbient;
uniform vec3  uOutlineColor;
uniform float uOutlineUsePlayerColor;
uniform float uFillUsePlayerColor;
uniform float uHoverGlowWidth; // px the white hover glow extends past the outline
uniform float uHoverGlowAlpha; // peak opacity of the hover glow

in vec2 vUV;
in vec4 vPlayerColor;   // player territory color (rgb) + alpha
in float vNameShade;      // name fill grayscale shade (0.0 = black)
flat in float vHighlight; // 1.0 when this player is hovered (white glow)
out vec4 fragColor;

float median(float r, float g, float b) {
  return max(min(r, g), min(max(r, g), b));
}

void main() {
  // Degenerate fragment — skip
  if (vPlayerColor.a <= 0.0) discard;

  // Border darkens with night: t² stays dark longer, snaps toward the
  // outline color late in the day cycle.
  float t = 1.0 - uNightAmbient;
  float borderT = t * t;

  // Compute fill color: player color, or per-type grayscale shade
  // (black for human, grayer for nation/bot). Applies in day and night.
  vec3 defaultFill = vec3(vNameShade);
  vec3 fillColor = mix(defaultFill, vPlayerColor.rgb, uFillUsePlayerColor);

  vec3 msd = texture(uAtlas, vUV).rgb;
  float sd = median(msd.r, msd.g, msd.b);

  vec2 unitRange = uDistRange / vec2(textureSize(uAtlas, 0));
  vec2 screenTexSize = 1.0 / fwidth(vUV);
  float screenPxRange = max(0.5 * dot(unitRange, screenTexSize), 1.0);

  float screenPxDist = screenPxRange * (sd - 0.5);
  float fillAlpha = clamp(screenPxDist + 0.5, 0.0, 1.0);

  // The SDF saturates at sd=0 (screenPxDist = -screenPxRange*0.5).
  // Reserve a 1px margin so saturated fragments always get alpha=0.
  float maxOutline = max(screenPxRange * 0.5 - 1.0, 0.0);
  float effectiveOutline = min(uOutlineWidth, maxOutline);

  vec3 color;
  float coverage;
  if (uOutlineWidth > 0.0) {
    float outlineDist = screenPxDist + effectiveOutline;
    float outlineAlpha = clamp(outlineDist + 0.5, 0.0, 1.0);

    vec3 nightOutlineColor = mix(vec3(0.0), uOutlineColor, borderT);
    vec3 borderColor = mix(nightOutlineColor, vPlayerColor.rgb, uOutlineUsePlayerColor);
    color = mix(borderColor, fillColor, fillAlpha);
    coverage = outlineAlpha;
  } else {
    color = fillColor;
    coverage = fillAlpha;
  }

  // Soft white glow behind the hovered player's name. Width is clamped to
  // the SDF margin past the outline so it never hard-clips at the quad edge.
  if (vHighlight > 0.5 && uHoverGlowAlpha > 0.0) {
    float glowWidth = min(uHoverGlowWidth, max(maxOutline - effectiveOutline, 0.0));
    if (glowWidth > 0.0) {
      float g = clamp(1.0 + (screenPxDist + effectiveOutline) / glowWidth, 0.0, 1.0);
      float glowAlpha = g * g * uHoverGlowAlpha;
      float total = coverage + glowAlpha * (1.0 - coverage);
      if (total > 0.0) {
        color = mix(vec3(1.0), color, coverage / total);
        coverage = total;
      }
    }
  }

  fragColor = vec4(color, vPlayerColor.a * coverage);
}
`,ag=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;

// Unit quad vertex position [0,0]→[1,1]
layout(location = 0) in vec2 aPos;

// Data textures
uniform sampler2D  uGlyphMetrics;  // CHAR_RANGE × 2, RGBA32F
uniform sampler2D  uCursorX;       // MAX_CHARS × (MAX_PLAYERS*2), R32F — pre-computed centered cursor X
uniform usampler2D uStrings;       // MAX_CHARS × (MAX_PLAYERS*2), R8UI
uniform sampler2D  uPlayerData;    // 4 × MAX_PLAYERS, RGBA32F

// Uniforms
uniform mat3  uCamera;
uniform float uTime;
uniform float uFontSize;    // atlas reference font size
uniform float uAtlasScaleW; // atlas texture width
uniform float uAtlasScaleH; // atlas texture height
uniform float uBase;        // atlas baseline height

const int MAX_CHARS_PER_LINE = MAX_CHARS;
const int LINES = LINES_PER_PLAYER;
uniform float uLerpSpeed;
uniform float uCullThreshold;
uniform float uNameScaleFactor;
uniform float uNameScaleCap;
uniform float uTroopSizeMultiplier;
uniform float uHighlightOwnerID;
uniform float uFadeOwnerID;    // smallID of player whose name plate the cursor is over (0 = none)
uniform float uHoverFadeAlpha; // alpha multiplier applied to that player's name plate

out vec2 vUV;
out vec4 vPlayerColor;  // player territory color (rgb) + alpha
out float vNameShade;     // name fill grayscale shade (0.0 = black)
flat out float vHighlight; // 1.0 when this player is hovered (white glow)

void main() {
  // 1. Decode instance ID → playerIdx, lineIdx, charPos
  int slotsPerPlayer = LINES * MAX_CHARS_PER_LINE;
  int playerIdx = gl_InstanceID / slotsPerPlayer;
  int remainder = gl_InstanceID - playerIdx * slotsPerPlayer;
  int lineIdx   = remainder / MAX_CHARS_PER_LINE;
  int charPos   = remainder - lineIdx * MAX_CHARS_PER_LINE;

  // 2. Read player data
  vec4 pd0 = texelFetch(uPlayerData, ivec2(0, playerIdx), 0); // srcX, srcY, srcScale, startTime
  vec4 pd1 = texelFetch(uPlayerData, ivec2(1, playerIdx), 0); // tgtX, tgtY, tgtScale, alive
  vec4 pd2 = texelFetch(uPlayerData, ivec2(2, playerIdx), 0); // r, g, b, a
  vec4 pd3 = texelFetch(uPlayerData, ivec2(3, playerIdx), 0); // nameLen, troopLen, nameShade, nameHalfWidth
  vec4 pd4 = texelFetch(uPlayerData, ivec2(4, playerIdx), 0); // flagLayerIdx, emojiAtlasIdx, smallID, 0
  float smallID = pd4.z;

  // Early out: dead player
  if (pd1.w <= 0.0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vPlayerColor = vec4(0.0);
    vNameShade = 0.0;
    vHighlight = 0.0;
    return;
  }

  // String length for this line
  int len = (lineIdx == 0) ? int(pd3.x) : int(pd3.y);
  if (charPos >= len) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vPlayerColor = vec4(0.0);
    vNameShade = 0.0;
    vHighlight = 0.0;
    return;
  }

  // 3. Read char code at this position
  int stringRow = playerIdx * LINES + lineIdx;
  uint charCode = texelFetch(uStrings, ivec2(charPos, stringRow), 0).r;
  if (charCode == 0u) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vPlayerColor = vec4(0.0);
    vNameShade = 0.0;
    vHighlight = 0.0;
    return;
  }

  // 4. Compute lerped world position and size
  float elapsed = uTime - pd0.w;
  float t = clamp(1.0 - exp(-uLerpSpeed * elapsed), 0.0, 1.0);
  float wx = mix(pd0.x, pd1.x, t);
  float wy = mix(pd0.y, pd1.y, t);
  float ws = mix(pd0.z, pd1.z, t);

  // 5. Sizing pipeline (matches NameLayer.ts)
  float baseSize  = max(1.0, floor(ws));
  float nameSize  = max(4.0, floor(baseSize * uNameScaleFactor));
  float nameScale = min(baseSize * 0.25, uNameScaleCap);
  float nameWorldScale = (nameSize * nameScale) / uFontSize;
  float worldScale = nameWorldScale;

  bool isHighlighted = uHighlightOwnerID > 0.0 && smallID == uHighlightOwnerID;

  // Targeted players' names must stay findable at any zoom (pd6.y = target
  // status flag; the crosshair in status-icon.vert.glsl matches this).
  bool isTargeted = texelFetch(uPlayerData, ivec2(6, playerIdx), 0).y > 0.5;

  // Troop count is smaller
  if (lineIdx == 1) {
    worldScale *= uTroopSizeMultiplier;
  }

  // Zoom-based culling: compute screen-space size and skip if too small.
  // Highlighted (hovered) names bypass the cull so they're always visible.
  // uCamera[0][0] is the x-scale component of the camera matrix
  float cameraScale = length(vec2(uCamera[0][0], uCamera[1][0]));
  float screenSize = nameWorldScale * uBase * cameraScale;
  // SovNation: names stay discreet. Past a set on-screen size (clip
  // units: 2.0 is the screen's height) they stop growing as you zoom in.
  const float NAME_MAX_SCREEN = 0.04;
  float capF = min(1.0, NAME_MAX_SCREEN / max(screenSize, 1e-6));
  nameWorldScale *= capF; worldScale *= capF;
  screenSize *= capF;
  // Targeted names bypass the cull, boosted to the smallest size that
  // survives it, so a mark set from across the map is still visible.
  if (isTargeted && screenSize < uCullThreshold) {
    float boost = uCullThreshold / screenSize;
    nameWorldScale *= boost;
    worldScale *= boost;
    screenSize = uCullThreshold;
  }
  if (screenSize < uCullThreshold && !isHighlighted) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vPlayerColor = vec4(0.0);
    vNameShade = 0.0;
    vHighlight = 0.0;
    return;
  }

  // 6. Read pre-computed centered cursor X position
  float cursorX = texelFetch(uCursorX, ivec2(charPos, stringRow), 0).r;

  // 7. Glyph metrics for this character
  vec4 m0 = texelFetch(uGlyphMetrics, ivec2(int(charCode), 0), 0); // xadvance, xoffset, yoffset, width
  vec4 m1 = texelFetch(uGlyphMetrics, ivec2(int(charCode), 1), 0); // height, atlasU0, atlasV0, atlasU1
  // atlasV1 packed: we need 5 values from 2 RGBA texels (8 slots), so atlasV1 is in m0 slot?
  // Actually let's use: m0=(xadvance, xoffset, yoffset, width), m1=(height, u0, v0, u1), and compute v1
  float glyphW = m0.w;
  float glyphH = m1.x;
  float u0 = m1.y;
  float v0 = m1.z;
  float u1 = m1.w;
  float v1 = v0 + glyphH / uAtlasScaleH;

  // Degenerate if glyph has no size (e.g. space)
  if (glyphW <= 0.0 || glyphH <= 0.0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vPlayerColor = vec4(0.0);
    vNameShade = 0.0;
    vHighlight = 0.0;
    return;
  }

  // 8. Compute world-space quad position
  float baselineY = -uBase * 0.5; // center vertically
  // Use name-line scale for offset so troops sit below the name, not overlapping
  float lineOffsetY = (lineIdx == 1) ? uBase * nameWorldScale * 1.1 : 0.0;

  vec2 glyphOrigin = vec2(
    cursorX + m0.y,  // + xoffset
    baselineY + m0.z // + yoffset
  ) * worldScale;

  vec2 glyphSize = vec2(glyphW, glyphH) * worldScale;

  vec2 worldPos = vec2(wx, wy + lineOffsetY) + glyphOrigin + aPos * glyphSize;

  // 9. Camera transform
  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  // 10. Fade the whole name plate when the cursor is on top of any part of it
  // so units underneath stay visible. Hit test runs on the CPU (NamePass).
  float hoverAlpha = (uFadeOwnerID > 0.0 && smallID == uFadeOwnerID)
    ? uHoverFadeAlpha : 1.0;

  // 11. UV interpolation across quad
  vUV = vec2(mix(u0, u1, aPos.x), mix(v0, v1, aPos.y));
  vPlayerColor = vec4(pd2.rgb, pd2.a * hoverAlpha); // player territory color + alpha
  vNameShade = pd3.z;         // name fill grayscale shade (0.0 = black)
  vHighlight = isHighlighted ? 1.0 : 0.0;
}
`,og=M(`atlases/msdf-atlas.png`),sg=class{constructor(e,t,n){this.atlasTex=null,this.atlasReady=!1,this.gl=e,this.textures=n,this.distanceRange=t.distanceRange,this.program=z(e,R(ag,{MAX_CHARS:32,LINES_PER_PLAYER:2}),ig,`TextProgram`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),0),e.uniform1i(e.getUniformLocation(this.program,`uGlyphMetrics`),1),e.uniform1i(e.getUniformLocation(this.program,`uCursorX`),2),e.uniform1i(e.getUniformLocation(this.program,`uStrings`),3),e.uniform1i(e.getUniformLocation(this.program,`uPlayerData`),4),e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),t.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uAtlasScaleW`),t.scaleW),e.uniform1f(e.getUniformLocation(this.program,`uAtlasScaleH`),t.scaleH),e.uniform1f(e.getUniformLocation(this.program,`uBase`),t.base),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uDistRange=e.getUniformLocation(this.program,`uDistRange`),this.uLerpSpeed=e.getUniformLocation(this.program,`uLerpSpeed`),this.uCullThreshold=e.getUniformLocation(this.program,`uCullThreshold`),this.uNameScaleFactor=e.getUniformLocation(this.program,`uNameScaleFactor`),this.uNameScaleCap=e.getUniformLocation(this.program,`uNameScaleCap`),this.uTroopSizeMultiplier=e.getUniformLocation(this.program,`uTroopSizeMultiplier`),this.uHighlightOwnerID=e.getUniformLocation(this.program,`uHighlightOwnerID`),this.uFadeOwnerID=e.getUniformLocation(this.program,`uFadeOwnerID`),this.uHoverFadeAlpha=e.getUniformLocation(this.program,`uHoverFadeAlpha`),this.uOutlineWidth=e.getUniformLocation(this.program,`uOutlineWidth`),this.uNightAmbient=e.getUniformLocation(this.program,`uNightAmbient`),this.uOutlineColor=e.getUniformLocation(this.program,`uOutlineColor`),this.uOutlineUsePlayerColor=e.getUniformLocation(this.program,`uOutlineUsePlayerColor`),this.uFillUsePlayerColor=e.getUniformLocation(this.program,`uFillUsePlayerColor`),this.uHoverGlowWidth=e.getUniformLocation(this.program,`uHoverGlowWidth`),this.uHoverGlowAlpha=e.getUniformLocation(this.program,`uHoverGlowAlpha`),this.loadAtlas()}get ready(){return this.atlasReady}loadAtlas(){let e=this.gl,t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),this.atlasTex=n,this.atlasReady=!0},t.src=og}draw(e,t,n,r,i,a,o){if(!this.atlasReady)return;let s=this.gl,c=t.name;s.useProgram(this.program),s.uniformMatrix3fv(this.uCamera,!1,e),s.uniform1f(this.uTime,performance.now()/1e3),s.uniform1f(this.uDistRange,this.distanceRange),s.uniform1f(this.uLerpSpeed,c.lerpSpeed),s.uniform1f(this.uCullThreshold,c.cullThreshold),s.uniform1f(this.uNameScaleFactor,c.nameScaleFactor),s.uniform1f(this.uNameScaleCap,c.nameScaleCap),s.uniform1f(this.uTroopSizeMultiplier,c.troopSizeMultiplier),s.uniform1f(this.uHighlightOwnerID,a),s.uniform1f(this.uFadeOwnerID,o),s.uniform1f(this.uHoverFadeAlpha,c.hoverFadeAlpha),s.uniform1f(this.uOutlineWidth,c.outlineWidth),s.uniform1f(this.uNightAmbient,i),s.uniform3f(this.uOutlineColor,c.outlineR,c.outlineG,c.outlineB),s.uniform1f(this.uOutlineUsePlayerColor,+!!c.outlineUsePlayerColor),s.uniform1f(this.uFillUsePlayerColor,+!!c.fillUsePlayerColor),s.uniform1f(this.uHoverGlowWidth,c.hoverGlowWidth),s.uniform1f(this.uHoverGlowAlpha,c.hoverGlowAlpha),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.atlasTex),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,this.textures.glyphMetrics),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,this.textures.cursor),s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,this.textures.strings),s.activeTexture(s.TEXTURE4),s.bindTexture(s.TEXTURE_2D,this.textures.playerData),s.bindVertexArray(n),s.drawArraysInstanced(s.TRIANGLES,0,6,r*2*32)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.atlasTex&&e.deleteTexture(this.atlasTex)}},cg=4096,lg=128/85,ug=128,dg=32,fg=class e{static{this.UPDATE_SLICES=4}constructor(e,t,n,r,i){this.slots=new Map,this.playerColors=new Map,this.slotsWaitingForFlag=new Map,this.slotsWaitingForCrown=new Map,this.playerDataDirty=!1,this.stringDataDirty=!1,this.cursorDataDirty=!1,this.slicePhase=0,this.highlightOwnerID=0,this.mouseWorldX=-1e9,this.mouseWorldY=-1e9,this.gl=e,this.settings=r,this.maxPlayers=t.maxPlayers??t.players.length;let a=kh();this.fontSize=a.fontSize,this.fontBase=a.base,this.glyph=Ah(a.chars),this.kernTable=jh(a.kernings),this.emojiCharToIndex=Mh(),this.flagAtlas=new Wh(e,(e,t)=>{let n=this.slotsWaitingForFlag.get(e);if(n){this.slotsWaitingForFlag.delete(e);for(let r of n)r.flagUrl===e&&(r.flagLayerIdx=t,this.writePlayerDataRow(r))}}),this.crownAtlas=new Wh(e,(e,t)=>{let n=this.slotsWaitingForCrown.get(e);if(n){this.slotsWaitingForCrown.delete(e);for(let r of n)r.crownUrl===e&&(r.crownLayerIdx=t,this.writePlayerDataRow(r))}},ug,ug,dg),this.playerByID=new Map;for(let e of t.players){this.playerByID.set(e.id,e);let t=e.smallID*4;this.playerColors.set(e.id,[n[t],n[t+1],n[t+2]])}let o=this.maxPlayers*2;this.cpuPlayerData=new Float32Array(9*this.maxPlayers*4),this.cpuStringData=new Uint8Array(32*o),this.cpuCursorData=new Float32Array(32*o),this.stringRow=new Uint8Array(32),this.cursorRow=new Float32Array(32),this.vao=st(e),this.glyphMetricsTex=Nh(e,a),this.cursorTex=Ph(e,this.maxPlayers),this.stringTex=Fh(e,this.maxPlayers),this.playerDataTex=Ih(e,this.maxPlayers),this.textProgram=new sg(e,a,{glyphMetrics:this.glyphMetricsTex,cursor:this.cursorTex,strings:this.stringTex,playerData:this.playerDataTex}),this.iconProgram=new Xh(e,a,this.playerDataTex,this.flagAtlas,this.maxPlayers),this.statusIconProgram=new ng(e,a,this.playerDataTex,this.crownAtlas,this.maxPlayers,i.allianceExtensionPromptOffset()),this.debugProgram=new Hh(e,a,this.playerDataTex,this.maxPlayers)}addPlayers(e,t){for(let n of e){if(this.playerByID.has(n.id))continue;this.playerByID.set(n.id,n);let e=n.smallID*4;this.playerColors.set(n.id,[t[e],t[e+1],t[e+2]])}}refreshPlayerColors(e){for(let[t,n]of this.playerByID){let r=n.smallID*4;this.playerColors.set(t,[e[r],e[r+1],e[r+2]])}for(let e of this.slots.values())this.writePlayerDataRow(e)}refreshNames(e){for(let[t,n]of e){let e=this.playerByID.get(t);if(e===void 0)continue;e.displayName=n;let r=this.slots.get(t);r!==void 0&&(r.nameLen=0)}}updatePlayerCosmetics(e){for(let t of e){let e=this.playerByID.get(t.id);if(e===void 0)continue;e.flag=t.flag,e.crown=t.crown;let n=this.slots.get(t.id);n!==void 0&&(n.flagUrl!==t.flag&&(n.flagUrl=t.flag,n.flagLayerIdx=-1,this.resolveSlotFlag(n)),n.crownUrl!==t.crown&&(n.crownUrl=t.crown,n.crownLayerIdx=-1,this.resolveSlotCrown(n)),this.writePlayerDataRow(n))}}resolveSlotFlag(e){let t=e.flagUrl;if(!t)return;this.flagAtlas.request(t);let n=this.flagAtlas.getLayer(t);if(n>=0){e.flagLayerIdx=n;return}let r=this.slotsWaitingForFlag.get(t);r||(r=new Set,this.slotsWaitingForFlag.set(t,r)),r.add(e)}resolveSlotCrown(e){let t=e.crownUrl;if(!t)return;this.crownAtlas.request(t);let n=this.crownAtlas.getLayer(t);if(n>=0){e.crownLayerIdx=n;return}let r=this.slotsWaitingForCrown.get(t);r||(r=new Set,this.slotsWaitingForCrown.set(t,r)),r.add(e)}updateNames(t,n,r,i){let a=performance.now()/1e3;if(this.slots.size!==this.playerByID.size){let e=0;for(let t of this.playerByID.values())if(this.slots.has(t.id))e=Math.max(e,this.slots.get(t.id).index+1);else{if(e>=this.maxPlayers&&(this.growCapacity(e+1),e>=this.maxPlayers))break;let n={index:e++,playerID:t.id,static:t,srcX:0,srcY:0,srcScale:0,tgtX:0,tgtY:0,tgtScale:0,startTime:a,alive:!1,nameLen:0,troopLen:0,lastTroopStr:``,lastTroopBucket:-1,flagUrl:t.flag,flagLayerIdx:-1,crownUrl:t.crown,crownLayerIdx:-1,emojiAtlasIdx:-1,nameHalfWidth:0,crown:!1,traitor:!1,disconnected:!1,alliance:!1,allianceReq:!1,target:!1,embargo:!1,nukeActive:!1,nukeTargetsMe:!1,inDoomsdayClock:!1,doomsdayClockDraining:!1,doomsdayClockDecaying:!1,doomsdayClockWarnProgress:0,traitorRemainingTicks:0,allianceFraction:0,allianceRemainingTicks:0};this.slots.set(t.id,n),this.resolveSlotFlag(n),this.resolveSlotCrown(n)}}let o=this.slicePhase;this.slicePhase=(o+1)%e.UPDATE_SLICES;for(let[s,c]of t){let t=this.slots.get(s);if(!t)continue;let l=r||t.tgtScale===0;if(!l&&t.nameLen!==0&&t.index%e.UPDATE_SLICES!==o)continue;let u=n.get(t.static.smallID),d=u?.isAlive??!1;if(!d&&!t.alive)continue;if(!d&&t.alive){t.alive=!1,this.writePlayerDataRow(t);continue}let f=!t.alive;if(t.alive=d,t.nameLen===0){let e=t.static.displayName;t.nameLen=Math.min(e.length,32),t.nameHalfWidth=this.uploadStringRow(t.index*2,e),f=!0}let p=Math.floor((a+t.index%5*.1)/.5);if(l||t.troopLen===0||p!==t.lastTroopBucket){t.lastTroopBucket=p;let e=qe(u?.troops??0);e!==t.lastTroopStr&&(t.troopLen=Math.min(e.length,32),t.lastTroopStr=e,this.uploadStringRow(t.index*2+1,e),f=!0)}if(c.x!==t.tgtX||c.y!==t.tgtY||c.size!==t.tgtScale){if(l)t.srcX=c.x,t.srcY=c.y,t.srcScale=c.size;else{let e=a-t.startTime,n=Math.min(1-Math.exp(-this.settings.name.lerpSpeed*e),1);t.srcX+=(t.tgtX-t.srcX)*n,t.srcY+=(t.tgtY-t.srcY)*n,t.srcScale+=(t.tgtScale-t.srcScale)*n}t.tgtX=c.x,t.tgtY=c.y,t.tgtScale=c.size,t.startTime=a,f=!0}else r&&(t.srcX!==t.tgtX||t.srcY!==t.tgtY||t.srcScale!==t.tgtScale)&&(t.srcX=t.tgtX,t.srcY=t.tgtY,t.srcScale=t.tgtScale,t.startTime=a,f=!0);let m=-1;if(u?.outgoingEmojis&&u.outgoingEmojis.length>0){for(let e of u.outgoingEmojis)if(e.recipientID===`AllPlayers`){let t=this.emojiCharToIndex.get(e.message);if(t!==void 0){m=t;break}}}m!==t.emojiAtlasIdx&&(t.emojiAtlasIdx=m,f=!0);let h=i?.get(t.static.smallID),g=h?.crown??!1,_=h?.traitor??!1,v=h?.disconnected??!1,y=h?.inDoomsdayClock??!1,b=h?.doomsdayClockDraining??!1,x=h?.doomsdayClockDecaying??!1,S=h?.doomsdayClockWarnProgress??0,C=h?.alliance??!1,w=h?.allianceReq??!1,T=h?.target??!1,E=h?.embargo??!1,D=h?.nukeActive??!1,O=h?.nukeTargetsMe??!1,k=h?.traitorRemainingTicks??0,A=h?.allianceFraction??0,ee=h?.allianceRemainingTicks??0;(g!==t.crown||_!==t.traitor||v!==t.disconnected||y!==t.inDoomsdayClock||b!==t.doomsdayClockDraining||x!==t.doomsdayClockDecaying||S!==t.doomsdayClockWarnProgress||C!==t.alliance||w!==t.allianceReq||T!==t.target||E!==t.embargo||D!==t.nukeActive||O!==t.nukeTargetsMe||k!==t.traitorRemainingTicks||A!==t.allianceFraction||ee!==t.allianceRemainingTicks)&&(t.crown=g,t.traitor=_,t.disconnected=v,t.inDoomsdayClock=y,t.doomsdayClockDraining=b,t.doomsdayClockDecaying=x,t.doomsdayClockWarnProgress=S,t.alliance=C,t.allianceReq=w,t.target=T,t.embargo=E,t.nukeActive=D,t.nukeTargetsMe=O,t.traitorRemainingTicks=k,t.allianceFraction=A,t.allianceRemainingTicks=ee,f=!0),f&&this.writePlayerDataRow(t)}for(let[e,n]of this.slots)!t.has(e)&&n.alive&&(n.alive=!1,this.writePlayerDataRow(n))}growCapacity(e){let t=this.gl,n=t.getParameter(t.MAX_TEXTURE_SIZE),r=Math.min(cg,Math.floor(n/2));if(this.maxPlayers>=r)return;let i=Math.min(r,Math.max(e,this.maxPlayers*2)),a=i*2,o=new Float32Array(9*i*4);o.set(this.cpuPlayerData),this.cpuPlayerData=o;let s=new Uint8Array(32*a);s.set(this.cpuStringData),this.cpuStringData=s;let c=new Float32Array(32*a);c.set(this.cpuCursorData),this.cpuCursorData=c,Lh(t,this.stringTex,32,a,t.R8UI,t.RED_INTEGER,t.UNSIGNED_BYTE,s),Lh(t,this.cursorTex,32,a,t.R32F,t.RED,t.FLOAT,c),Lh(t,this.playerDataTex,9,i,t.RGBA32F,t.RGBA,t.FLOAT,o),this.maxPlayers=i,this.iconProgram.setMaxPlayers(i),this.statusIconProgram.setMaxPlayers(i),this.debugProgram.setMaxPlayers(i)}uploadStringRow(e,t){let n=rg(t,this.glyph,this.kernTable,this.stringRow,this.cursorRow),r=e*32;return this.cpuStringData.set(this.stringRow,r),this.cpuCursorData.set(this.cursorRow,r),this.stringDataDirty=!0,this.cursorDataDirty=!0,n}writePlayerDataRow(e){let t=this.cpuPlayerData,n=e.index*36;t[n+0]=e.srcX,t[n+1]=e.srcY,t[n+2]=e.srcScale,t[n+3]=e.startTime,t[n+4]=e.tgtX,t[n+5]=e.tgtY,t[n+6]=e.tgtScale,t[n+7]=+!!e.alive;let r=this.playerColors.get(e.playerID)??[0,0,0];t[n+8]=r[0],t[n+9]=r[1],t[n+10]=r[2],t[n+11]=1;let i=this.settings.name,a=1;e.static.playerType===V.Nation?a=i.nameShadeNation:e.static.playerType===V.Bot&&(a=i.nameShadeBot),t[n+12]=e.nameLen,t[n+13]=e.troopLen,t[n+14]=a,t[n+15]=e.nameHalfWidth,t[n+16]=e.flagLayerIdx,t[n+17]=e.emojiAtlasIdx,t[n+18]=e.static.smallID,t[n+19]=e.doomsdayClockDecaying?3:e.doomsdayClockDraining?2:e.inDoomsdayClock?1+e.doomsdayClockWarnProgress*.49:0,t[n+20]=+!!e.crown,t[n+21]=+!!e.traitor,t[n+22]=+!!e.disconnected,t[n+23]=+!!e.alliance,t[n+24]=+!!e.allianceReq,t[n+25]=+!!e.target,t[n+26]=+!!e.embargo,t[n+27]=+!!e.nukeActive,t[n+28]=+!!e.nukeTargetsMe,t[n+29]=e.traitorRemainingTicks,t[n+30]=e.allianceFraction,t[n+31]=e.allianceRemainingTicks,t[n+32]=e.crownLayerIdx,t[n+33]=+(e.static.verified===!0),t[n+34]=[e.crown,e.traitor,e.disconnected,e.alliance,e.allianceReq,e.target,e.embargo,e.nukeActive,e.inDoomsdayClock||e.doomsdayClockDraining].filter(Boolean).length,t[n+35]=0,this.playerDataDirty=!0}setHighlightOwner(e){this.highlightOwnerID=e}setMouseWorldPos(e,t){this.mouseWorldX=e,this.mouseWorldY=t}hitTestNamePlate(e,t){let n=this.mouseWorldX,r=this.mouseWorldY,i=this.settings.name,a=Math.hypot(t[0],t[3]),o=i.cullThreshold/(this.fontBase*a),s=Math.max(.775,i.emojiRowOffset,i.statusRowOffset),c=1.1+.5*i.troopSizeMultiplier,l=1.2*lg;for(let t of this.slots.values()){if(!t.alive)continue;let u=this.nameWorldScale(Math.max(t.srcScale,t.tgtScale));t.target&&(u=Math.max(u,o));let d=this.fontBase*u,f=t.nameHalfWidth*u+d*l;if(n<Math.min(t.srcX,t.tgtX)-f-1||n>Math.max(t.srcX,t.tgtX)+f+1||r<Math.min(t.srcY,t.tgtY)-d*s-1||r>Math.max(t.srcY,t.tgtY)+d*c+1)continue;let p=Math.min(1-Math.exp(-i.lerpSpeed*(e-t.startTime)),1),m=t.srcX+(t.tgtX-t.srcX)*p,h=t.srcY+(t.tgtY-t.srcY)*p,g=t.srcScale+(t.tgtScale-t.srcScale)*p,_=this.nameWorldScale(g),v=this.fontBase*_,y=v*a;if(t.target&&y<i.cullThreshold){let e=i.cullThreshold/y;_*=e,v=this.fontBase*_}let b=t.nameHalfWidth*_,x=m-b,S=m+b;t.flagLayerIdx>=0&&(x-=v*1.2*lg);let C=h-v*.6,w=t.crown||t.traitor||t.disconnected||t.alliance||t.allianceReq||t.target||t.embargo||t.nukeActive||t.inDoomsdayClock||t.doomsdayClockDraining||t.doomsdayClockDecaying;t.emojiAtlasIdx>=0?C=h-v*i.emojiRowOffset:w&&(C=h-v*i.statusRowOffset),t.static.verified===!0&&(S+=v*.51,C=Math.min(C,h-v*.775));let T=h+v*(1.1+.5*i.troopSizeMultiplier);if(n>=x&&n<=S&&r>=C&&r<=T)return t.static.smallID}return 0}nameWorldScale(e){let t=this.settings.name,n=Math.max(1,Math.floor(e));return Math.max(4,Math.floor(n*t.nameScaleFactor))*Math.min(n*.25,t.nameScaleCap)/this.fontSize}draw(e,t){if(!this.textProgram.ready||this.slots.size===0)return;let n=this.gl;this.stringDataDirty&&=(n.bindTexture(n.TEXTURE_2D,this.stringTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,32,this.maxPlayers*2,n.RED_INTEGER,n.UNSIGNED_BYTE,this.cpuStringData),!1),this.cursorDataDirty&&=(n.bindTexture(n.TEXTURE_2D,this.cursorTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,32,this.maxPlayers*2,n.RED,n.FLOAT,this.cpuCursorData),!1),this.playerDataDirty&&=(n.bindTexture(n.TEXTURE_2D,this.playerDataTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,9,this.maxPlayers,n.RGBA,n.FLOAT,this.cpuPlayerData),!1);let r=this.hitTestNamePlate(performance.now()/1e3,e);this.textProgram.draw(e,this.settings,this.vao,this.maxPlayers,t,this.highlightOwnerID,r),this.statusIconProgram.draw(e,this.settings,this.vao,r),this.iconProgram.draw(e,this.settings,this.vao,r),this.settings.passEnabled.nameDebug&&this.debugProgram.draw(e,this.settings,this.vao)}dispose(){let e=this.gl;this.textProgram.dispose(),this.iconProgram.dispose(),this.flagAtlas.dispose(),this.crownAtlas.dispose(),this.statusIconProgram.dispose(),this.debugProgram.dispose(),e.deleteTexture(this.glyphMetricsTex),e.deleteTexture(this.cursorTex),e.deleteTexture(this.stringTex),e.deleteTexture(this.playerDataTex),e.deleteVertexArray(this.vao)}},pg=`#version 300 es
precision highp float;

uniform sampler2D uSceneTex;
uniform sampler2D uLightTex;
uniform float uAmbient;

// SovNation's day/night cycle. uSunMode 0: one light level for the whole
// map (uAmbient). 1: the real sun: each point of the map is lit by where the
// sun stands over the Earth (subsolar longitude uSun.x, declination uSun.y,
// radians); the map is read as an equirectangular Earth.
uniform int uSunMode;
uniform vec2 uSun;
uniform mat3 uCamera; // world → clip
uniform vec2 uMapSize;
uniform float uNightAmbient;
uniform int uSmooth; // 1 on the globe: a soft terminator, no bands

in vec2 vUV;
out vec4 fragColor;

const float PI = 3.14159265;

// Night keeps the map readable: instead of going black, colours turn to a
// moonlit version of themselves — darker, but more saturated, with lifted
// shadows — so every country still shows its colours.
vec3 moonlit(vec3 c) {
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  vec3 vivid = mix(vec3(l), c, 1.3);
  // Blue is held back so the sea goes to a dark slate, not navy; warm
  // colours (land, countries) keep more of themselves.
  vec3 moon = vivid * vec3(0.52, 0.5, 0.55) + vec3(0.025, 0.025, 0.04);
  return clamp(moon, 0.0, 1.0);
}

void main() {
  vec3 scene = texture(uSceneTex, vUV).rgb;
  vec3 light = texture(uLightTex, vUV).rgb;

  // 1 = full day, 0 = full night.
  float level = clamp((uAmbient - uNightAmbient) / (1.0 - uNightAmbient), 0.0, 1.0);
  float dusk = 0.0;
  vec2 ndc = vUV * 2.0 - 1.0;
  vec2 world = (ndc - vec2(uCamera[2][0], uCamera[2][1])) /
               vec2(uCamera[0][0], uCamera[1][1]);
  bool onMap = all(greaterThanEqual(world, vec2(0.0))) &&
               all(lessThan(world, uMapSize));
  if (uSunMode == 1) {
    if (!onMap) {
      fragColor = vec4(scene, 1.0);
      return;
    }
    vec2 w = world / uMapSize;
    float lon = w.x * 2.0 * PI - PI;
    float lat = (0.5 - w.y) * PI;
    float cosZ = sin(lat) * sin(uSun.y) + cos(lat) * cos(uSun.y) * cos(lon - uSun.x);
    // Summer light: the day reaches past the geometric horizon (long
    // twilights), so more of the Earth is lit than dark.
    float day = clamp((cosZ + 0.32) / 0.24, 0.0, 1.0);
    if (uSmooth == 1) {
      // On the ball: a soft, continuous twilight.
      level = smoothstep(0.0, 1.0, day);
      dusk = (1.0 - abs(day - 0.5) * 2.0) * 0.6;
    } else {
      // Pixel-art terminator: five clean bands, no dithering noise.
      level = floor(day * 5.0 + 0.5) / 5.0;
      // A warm band where the sun sets or rises.
      dusk = 1.0 - abs(day - 0.5) * 2.0;
      dusk = step(0.2, dusk) * dusk;
    }
  }

  vec3 lit = mix(moonlit(scene), scene, level);
  // Sunset glow: champagne and rose on the dusk bands.
  lit *= mix(vec3(1.0), vec3(1.12, 0.94, 0.86), dusk * 0.7);
  // City lights glow only in the dark.
  lit += light * (1.0 - level) * 0.55;
  fragColor = vec4(min(lit, vec3(1.0)), 1.0);
}
`,mg=.42,hg=class{constructor(e,t){this.smooth=!1,this.sun={mode:`off`},this.gl=e,this.settings=t,this.compositeProg=z(e,ht,pg,`NightCompositePass`),this.uCompositeAmbient=e.getUniformLocation(this.compositeProg,`uAmbient`),this.uSunMode=e.getUniformLocation(this.compositeProg,`uSunMode`),this.uSmooth=e.getUniformLocation(this.compositeProg,`uSmooth`),this.uSun=e.getUniformLocation(this.compositeProg,`uSun`),this.uCamera=e.getUniformLocation(this.compositeProg,`uCamera`),this.uMapSize=e.getUniformLocation(this.compositeProg,`uMapSize`),this.uNightAmbient=e.getUniformLocation(this.compositeProg,`uNightAmbient`),e.useProgram(this.compositeProg),e.uniform1i(e.getUniformLocation(this.compositeProg,`uSceneTex`),0),e.uniform1i(e.getUniformLocation(this.compositeProg,`uLightTex`),1),this.quadVao=st(e)}getAmbient(){return this.sun.mode===`night`?mg:this.settings.lighting.ambient}setSun(e){this.sun=e}setSmoothTerminator(e){this.smooth=e}isSunActive(){return this.sun.mode===`sun`||this.sun.mode===`night`}draw(e,t,n,r=1,i=1){let a=this.gl;a.disable(a.BLEND),a.useProgram(this.compositeProg),a.uniform1f(this.uCompositeAmbient,this.getAmbient());let o=this.sun;a.uniform1i(this.uSunMode,o.mode===`sun`&&n?1:0),a.uniform1i(this.uSmooth,+!!this.smooth),a.uniform1f(this.uNightAmbient,mg),o.mode===`sun`&&n&&(a.uniform2f(this.uSun,o.longitude,o.declination),a.uniformMatrix3fv(this.uCamera,!1,n),a.uniform2f(this.uMapSize,r,i)),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,t),a.bindVertexArray(this.quadVao),a.drawArrays(a.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.compositeProg),e.deleteVertexArray(this.quadVao)}},gg=`#version 300 es
precision highp float;

in vec2 vLocal;
flat in float vInnerRadius;
flat in float vOuterRadius;
flat in float vRelation;        // 0 = self, 1 = ally, 2 = enemy

uniform float uTime;            // seconds
uniform vec4 uTelegraphStyle;   // (strokeWidth, dashLen, gapLen, rotationSpeed)
uniform vec4 uTelegraphAlpha;   // (baseAlpha, pulseAmplitude, pulseSpeed, fillAlphaOffset)
uniform vec3 uColorSelf;
uniform vec3 uColorAlly;
uniform vec3 uColorEnemy;

out vec4 fragColor;

void main() {
  float strokeWidth = uTelegraphStyle.x;
  float dashLen = uTelegraphStyle.y;
  float gapLen = uTelegraphStyle.z;
  float rotationSpeed = uTelegraphStyle.w;
  float baseAlphaVal = uTelegraphAlpha.x;
  float pulseAmp = uTelegraphAlpha.y;
  float pulseSpd = uTelegraphAlpha.z;
  float fillAlphaOff = uTelegraphAlpha.w;

  float paddedR = vOuterRadius + 2.0;
  float dist = length(vLocal) * paddedR;

  // Base alpha with gentle pulsation
  float baseAlpha = baseAlphaVal + pulseAmp * sin(uTime * pulseSpd);

  // Inner circle: filled disc + stroke
  float innerFill = 1.0 - smoothstep(vInnerRadius - 0.5, vInnerRadius, dist);
  float innerStroke = smoothstep(vInnerRadius - strokeWidth - 0.5, vInnerRadius - strokeWidth, dist)
                    * (1.0 - smoothstep(vInnerRadius + strokeWidth, vInnerRadius + strokeWidth + 0.5, dist));

  // Outer circle: dashed ring
  float outerRing = smoothstep(vOuterRadius - strokeWidth - 0.5, vOuterRadius - strokeWidth, dist)
                  * (1.0 - smoothstep(vOuterRadius + strokeWidth, vOuterRadius + strokeWidth + 0.5, dist));

  // Dash pattern on outer ring
  float angle = atan(vLocal.y, vLocal.x);
  float arcPos = angle * vOuterRadius;
  float period = dashLen + gapLen;
  float dashPhase = mod(arcPos + uTime * rotationSpeed, period);
  float dashAlpha = 1.0 - smoothstep(dashLen - 0.5, dashLen + 0.5, dashPhase);

  // Combine
  float fillAlpha = innerFill * max(0.0, baseAlpha - fillAlphaOff);
  float strokeAlpha = innerStroke * baseAlpha;
  float outerAlpha = outerRing * dashAlpha * baseAlpha;

  float alpha = max(max(fillAlpha, strokeAlpha), outerAlpha);
  if (alpha < 0.01) discard;

  vec3 color = vRelation < 0.5 ? uColorSelf
             : vRelation < 1.5 ? uColorAlly
             : uColorEnemy;
  fragColor = vec4(color, alpha);
}
`,_g=`#version 300 es
precision highp float;

// Unit quad [0,1]
layout(location = 0) in vec2 aPos;
// Per-instance: x, y, innerRadius, outerRadius
layout(location = 1) in vec4 aInstance;
// Per-instance: 0 = self, 1 = ally, 2 = enemy
layout(location = 2) in float aRelation;

uniform mat3 uCamera;

out vec2 vLocal;              // [-1, +1] local coords
flat out float vInnerRadius;
flat out float vOuterRadius;
flat out float vRelation;

void main() {
  vLocal = aPos * 2.0 - 1.0;
  vInnerRadius = aInstance.z;
  vOuterRadius = aInstance.w;
  vRelation = aRelation;

  // Expand quad to cover outer circle bbox + padding
  float r = aInstance.w + 2.0;
  vec2 center = aInstance.xy + 0.5;
  vec2 worldPos = center + vLocal * r;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,vg=5,yg=class{constructor(e,t){this.instanceCount=0,this.startTime=performance.now(),this.gl=e,this.settings=t,this.program=z(e,_g,gg,`NukeTelegraphPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uTelegraphStyle=e.getUniformLocation(this.program,`uTelegraphStyle`),this.uTelegraphAlpha=e.getUniformLocation(this.program,`uTelegraphAlpha`),this.uColorSelf=e.getUniformLocation(this.program,`uColorSelf`),this.uColorAlly=e.getUniformLocation(this.program,`uColorAlly`),this.uColorEnemy=e.getUniformLocation(this.program,`uColorEnemy`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let r=e.createBuffer();this.instanceBuf=new Ze(e,r,16,vg);let i=vg*4;e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,i,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,i,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}update(e){let t=e.length;this.instanceBuf.ensureCapacity(t);let n=this.instanceBuf.float32;for(let r=0;r<t;r++){let t=e[r],i=r*vg;n[i+0]=t.x,n[i+1]=t.y,n[i+2]=t.innerRadius,n[i+3]=t.outerRadius,n[i+4]=t.relation}if(this.instanceCount=t,t>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,this.instanceBuf.float32,0,t*vg)}}draw(e){if(this.instanceCount===0)return;let t=this.gl,n=this.settings.nukeTelegraph,r=(performance.now()-this.startTime)/1e3;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1f(this.uTime,r),t.uniform4f(this.uTelegraphStyle,n.strokeWidth,n.dashLen,n.gapLen,n.rotationSpeed),t.uniform4f(this.uTelegraphAlpha,n.baseAlpha,n.pulseAmplitude,n.pulseSpeed,n.fillAlphaOffset),t.uniform3f(this.uColorSelf,n.selfColorR,n.selfColorG,n.selfColorB),t.uniform3f(this.uColorAlly,n.allyColorR,n.allyColorG,n.allyColorB),t.uniform3f(this.uColorEnemy,n.colorR,n.colorG,n.colorB),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,6,this.instanceCount)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao)}},bg=`#version 300 es
precision highp float;

in vec2 vUV;
flat in float vType;

out vec4 fragColor;

// Colors matching upstream
const vec3 COLOR_WHITE = vec3(1.0);
const vec3 OUTLINE_GRAY = vec3(0.549);    // rgba(140, 140, 140)
const vec3 COLOR_RED = vec3(1.0, 0.0, 0.0);
const vec3 OUTLINE_BLACK = vec3(0.0);

void main() {
  float alpha = 0.0;
  vec3 color = vec3(1.0);

  if (vType < 0.5) {
    // Circle marker at untargetable zone boundary
    // White ring with gray outline (upstream: 4px radius, 1.25px stroke)
    float dist = length(vUV);
    float ring = abs(dist - 0.55);
    float lineAlpha = 1.0 - smoothstep(0.06, 0.12, ring);
    float outlineAlpha = 1.0 - smoothstep(0.14, 0.22, ring);
    float blend = outlineAlpha > 0.01 ? lineAlpha / outlineAlpha : 1.0;
    color = mix(OUTLINE_GRAY, COLOR_WHITE, blend);
    alpha = outlineAlpha;
  } else {
    // X marker at SAM intercept point
    // Red X with black outline (upstream: 6px arms, 2px stroke)
    float d1 = abs(vUV.x - vUV.y) * 0.7071;
    float d2 = abs(vUV.x + vUV.y) * 0.7071;
    float minD = min(d1, d2);
    float circleMask = 1.0 - smoothstep(0.7, 0.85, length(vUV));
    float lineAlpha = (1.0 - smoothstep(0.08, 0.16, minD)) * circleMask;
    float outlineAlpha = (1.0 - smoothstep(0.18, 0.28, minD)) * circleMask;
    float blend = outlineAlpha > 0.01 ? lineAlpha / outlineAlpha : 1.0;
    color = mix(OUTLINE_BLACK, COLOR_RED, blend);
    alpha = outlineAlpha;
  }

  if (alpha < 0.01) discard;
  fragColor = vec4(color, alpha);
}
`,xg=`#version 300 es
precision highp float;

// Unit quad [-1, +1]
layout(location = 0) in vec2 aCorner;

uniform mat3 uCamera;
uniform vec2 uP0, uP1, uP2, uP3;
uniform float uPixelSize;
uniform vec4 uMarker;           // (t, type: 0=circle 1=X, 0, 0)
uniform vec2 uMarkerRadii;     // (circleRadiusPx, xRadiusPx)

out vec2 vUV;
flat out float vType;

vec2 bezier(float t) {
  float T = 1.0 - t;
  float TT = T * T;
  float tt = t * t;
  return TT * T * uP0 + 3.0 * TT * t * uP1 + 3.0 * T * tt * uP2 + tt * t * uP3;
}

void main() {
  vType = uMarker.y;
  vUV = aCorner;

  vec2 center = bezier(uMarker.x) + 0.5;
  float radius = (vType < 0.5 ? uMarkerRadii.x : uMarkerRadii.y) * uPixelSize;
  vec2 pos = center + aCorner * radius;

  vec3 clip = uCamera * vec3(pos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Sg=`#version 300 es
precision highp float;

in float vT;
in float vArcDist;
in float vEdgeDist;

uniform float uPixelSize;
uniform float uTUntargetableStart;  // -1 = no zone
uniform float uTUntargetableEnd;    // -1 = no zone
uniform float uTSamIntercept;       // 1.0 = no intercept

// Settings uniforms
uniform float uQuadHalfPx;          // total half-width of quad in pixels
uniform float uLineHalfPx;          // main line half-width in pixels
uniform float uOutlineHalfPx;       // outline half-width in pixels
uniform vec4 uDashPattern;          // (dashTargetable, gapTargetable, dashUntargetable, gapUntargetable)
uniform vec3 uLineColor;            // normal line color
uniform vec3 uInterceptColor;       // line color after SAM intercept
uniform vec3 uOutlineColor;         // outline color (normal)
uniform vec3 uInterceptOutlineColor; // outline color (after intercept)

out vec4 fragColor;

void main() {
  // Zone classification
  bool inUntargetable = uTUntargetableStart >= 0.0
    && vT >= uTUntargetableStart
    && vT <= uTUntargetableEnd;
  bool intercepted = vT >= uTSamIntercept;

  // Dash pattern (pixel space)
  float dashLen = inUntargetable ? uDashPattern.z : uDashPattern.x;
  float gapLen = inUntargetable ? uDashPattern.w : uDashPattern.y;
  float period = dashLen + gapLen;
  float pixelDist = vArcDist / uPixelSize;
  float phase = mod(pixelDist, period);
  float dashAlpha = 1.0 - smoothstep(dashLen - 0.5, dashLen + 0.5, phase);
  if (dashAlpha < 0.01) discard;

  // Line vs outline (pixel distance from center line)
  float d = abs(vEdgeDist) * uQuadHalfPx;
  float lineAlpha = 1.0 - smoothstep(uLineHalfPx - 0.4, uLineHalfPx + 0.4, d);
  float outlineAlpha = 1.0 - smoothstep(uOutlineHalfPx - 0.4, uOutlineHalfPx + 0.4, d);
  if (outlineAlpha < 0.01) discard;

  // Color selection
  vec3 lineColor = intercepted ? uInterceptColor : uLineColor;
  vec3 outlineColor = intercepted ? uInterceptOutlineColor : uOutlineColor;
  float blend = outlineAlpha > 0.01 ? lineAlpha / outlineAlpha : 1.0;
  vec3 color = mix(outlineColor, lineColor, blend);

  fragColor = vec4(color, outlineAlpha * dashAlpha);
}
`,Cg=`#version 300 es
precision highp float;

// Per-vertex: (t along curve, side: -1 or +1, cumulative arc distance)
layout(location = 0) in vec3 aVertex;

uniform mat3 uCamera;
uniform vec2 uP0, uP1, uP2, uP3;   // Bezier control points
uniform float uPixelSize;           // world units per pixel
uniform float uQuadHalfPx;          // half-width of quad in pixels

out float vT;          // curve parameter (0..1)
out float vArcDist;    // cumulative arc distance (world units)
out float vEdgeDist;   // -1..+1 across the line width

vec2 bezier(float t) {
  float T = 1.0 - t;
  float TT = T * T;
  float tt = t * t;
  return TT * T * uP0 + 3.0 * TT * t * uP1 + 3.0 * T * tt * uP2 + tt * t * uP3;
}

vec2 bezierDeriv(float t) {
  float T = 1.0 - t;
  return 3.0 * (T * T * (uP1 - uP0) + 2.0 * T * t * (uP2 - uP1) + t * t * (uP3 - uP2));
}

void main() {
  float t = aVertex.x;
  float side = aVertex.y;

  vec2 pos = bezier(t);
  vec2 tang = bezierDeriv(t);
  float tangLen = length(tang);
  vec2 normTang = tangLen > 0.001 ? tang / tangLen : vec2(1.0, 0.0);
  vec2 perp = vec2(-normTang.y, normTang.x);

  float halfWidth = uQuadHalfPx * uPixelSize;
  pos += perp * side * halfWidth;
  pos += 0.5; // tile center offset

  vT = t;
  vEdgeDist = side;
  vArcDist = aVertex.z;

  vec3 clip = uCamera * vec3(pos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,wg=128,Tg=2,Eg=3,Dg=class{constructor(e,t){this.visible=!1,this.data=null,this.gl=e,this.settings=t,this.lineProgram=z(e,Cg,Sg,`NukeTrajectoryPass.lineProgram`),this.uLineCamera=e.getUniformLocation(this.lineProgram,`uCamera`),this.uLineP0=e.getUniformLocation(this.lineProgram,`uP0`),this.uLineP1=e.getUniformLocation(this.lineProgram,`uP1`),this.uLineP2=e.getUniformLocation(this.lineProgram,`uP2`),this.uLineP3=e.getUniformLocation(this.lineProgram,`uP3`),this.uLinePixelSize=e.getUniformLocation(this.lineProgram,`uPixelSize`),this.uLineTUntargetableStart=e.getUniformLocation(this.lineProgram,`uTUntargetableStart`),this.uLineTUntargetableEnd=e.getUniformLocation(this.lineProgram,`uTUntargetableEnd`),this.uLineTSamIntercept=e.getUniformLocation(this.lineProgram,`uTSamIntercept`),this.uLineQuadHalfPx=e.getUniformLocation(this.lineProgram,`uQuadHalfPx`),this.uLineLineHalfPx=e.getUniformLocation(this.lineProgram,`uLineHalfPx`),this.uLineOutlineHalfPx=e.getUniformLocation(this.lineProgram,`uOutlineHalfPx`),this.uLineDashPattern=e.getUniformLocation(this.lineProgram,`uDashPattern`),this.uLineLineColor=e.getUniformLocation(this.lineProgram,`uLineColor`),this.uLineInterceptColor=e.getUniformLocation(this.lineProgram,`uInterceptColor`),this.uLineOutlineColor=e.getUniformLocation(this.lineProgram,`uOutlineColor`),this.uLineInterceptOutlineColor=e.getUniformLocation(this.lineProgram,`uInterceptOutlineColor`),this.lineVertexCount=129*Tg,this.lineVertices=new Float32Array(this.lineVertexCount*Eg),this.lineVAO=e.createVertexArray(),e.bindVertexArray(this.lineVAO),this.lineBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.lineBuf),e.bufferData(e.ARRAY_BUFFER,this.lineVertices.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.markerProgram=z(e,xg,bg,`NukeTrajectoryPass.markerProgram`),this.uMarkerCamera=e.getUniformLocation(this.markerProgram,`uCamera`),this.uMarkerP0=e.getUniformLocation(this.markerProgram,`uP0`),this.uMarkerP1=e.getUniformLocation(this.markerProgram,`uP1`),this.uMarkerP2=e.getUniformLocation(this.markerProgram,`uP2`),this.uMarkerP3=e.getUniformLocation(this.markerProgram,`uP3`),this.uMarkerPixelSize=e.getUniformLocation(this.markerProgram,`uPixelSize`),this.uMarker=e.getUniformLocation(this.markerProgram,`uMarker`),this.uMarkerRadii=e.getUniformLocation(this.markerProgram,`uMarkerRadii`),this.markerVAO=e.createVertexArray(),e.bindVertexArray(this.markerVAO);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,-1,1,1,-1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}update(e){this.data=e,this.visible=e!==null,e&&this.rebuildVertices(e)}rebuildVertices(e){let t=wg,n=this.lineVertices,r=0,i=e.p0x,a=e.p0y;for(let o=0;o<=t;o++){let s=o/t,c=1-s,l=c*c,u=s*s,d=l*c*e.p0x+3*l*s*e.p1x+3*c*u*e.p2x+u*s*e.p3x,f=l*c*e.p0y+3*l*s*e.p1y+3*c*u*e.p2y+u*s*e.p3y;if(o>0){let e=d-i,t=f-a;r+=Math.sqrt(e*e+t*t)}i=d,a=f;let p=o*Tg*Eg;n[p+0]=s,n[p+1]=-1,n[p+2]=r,n[p+3]=s,n[p+4]=1,n[p+5]=r}let o=this.gl;o.bindBuffer(o.ARRAY_BUFFER,this.lineBuf),o.bufferSubData(o.ARRAY_BUFFER,0,n)}draw(e){if(!this.visible||!this.data)return;let t=this.gl,n=this.data,r=this.settings.nukeTrajectory,i=2/(e[0]*t.drawingBufferWidth),a=r.lineWidth/2,o=(r.lineWidth+r.outlineWidth)/2,s=o+1;t.useProgram(this.lineProgram),t.uniformMatrix3fv(this.uLineCamera,!1,e),t.uniform2f(this.uLineP0,n.p0x,n.p0y),t.uniform2f(this.uLineP1,n.p1x,n.p1y),t.uniform2f(this.uLineP2,n.p2x,n.p2y),t.uniform2f(this.uLineP3,n.p3x,n.p3y),t.uniform1f(this.uLinePixelSize,i),t.uniform1f(this.uLineTUntargetableStart,n.tUntargetableStart),t.uniform1f(this.uLineTUntargetableEnd,n.tUntargetableEnd),t.uniform1f(this.uLineTSamIntercept,n.tSamIntercept),t.uniform1f(this.uLineQuadHalfPx,s),t.uniform1f(this.uLineLineHalfPx,a),t.uniform1f(this.uLineOutlineHalfPx,o),t.uniform4f(this.uLineDashPattern,r.dashTargetable,r.gapTargetable,r.dashUntargetable,r.gapUntargetable),t.uniform3f(this.uLineLineColor,r.lineR,r.lineG,r.lineB),t.uniform3f(this.uLineInterceptColor,r.interceptR,r.interceptG,r.interceptB),t.uniform3f(this.uLineOutlineColor,r.outlineR,r.outlineG,r.outlineB),t.uniform3f(this.uLineInterceptOutlineColor,r.interceptOutlineR,r.interceptOutlineG,r.interceptOutlineB),t.bindVertexArray(this.lineVAO),t.drawArrays(t.TRIANGLE_STRIP,0,this.lineVertexCount),this.drawMarkers(e,n,i)}drawMarkers(e,t,n){let r=[];if(t.tUntargetableStart>=0&&(r.push([t.tUntargetableStart,0]),r.push([t.tUntargetableEnd,0])),t.tSamIntercept<1&&r.push([t.tSamIntercept,1]),r.length===0)return;let i=this.gl,a=this.settings.nukeTrajectory;i.useProgram(this.markerProgram),i.uniformMatrix3fv(this.uMarkerCamera,!1,e),i.uniform2f(this.uMarkerP0,t.p0x,t.p0y),i.uniform2f(this.uMarkerP1,t.p1x,t.p1y),i.uniform2f(this.uMarkerP2,t.p2x,t.p2y),i.uniform2f(this.uMarkerP3,t.p3x,t.p3y),i.uniform1f(this.uMarkerPixelSize,n),i.uniform2f(this.uMarkerRadii,a.markerCircleRadius,a.markerXRadius),i.bindVertexArray(this.markerVAO);for(let[e,t]of r)i.uniform4f(this.uMarker,e,t,0,0),i.drawArrays(i.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.lineProgram),e.deleteProgram(this.markerProgram),e.deleteVertexArray(this.lineVAO),e.deleteVertexArray(this.markerVAO)}},Og=`#version 300 es
precision highp float;

in vec2 vLocalPos;
flat in vec3 vColor;
flat in float vIntensity;

uniform float uFalloffPower;

out vec4 fragColor;

void main() {
  float dist = length(vLocalPos) * 2.0; // [0, 1] from center to edge
  if (dist > 1.0) discard;

  float falloff = pow(1.0 - dist, uFalloffPower);

  float brightness = falloff * vIntensity;
  fragColor = vec4(vColor * brightness, brightness);
}
`,kg=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;         // quad corner [0,1]
layout(location = 1) in vec3 aLightPosIdx;  // x, y, typeIdx
layout(location = 2) in vec3 aLightColor;   // r, g, b

uniform mat3 uCamera;
uniform float uRadiusMultiplier;
uniform float uRadius[MAX_LIGHT_TYPES];
uniform float uIntensity[MAX_LIGHT_TYPES];

out vec2 vLocalPos;
flat out vec3 vColor;
flat out float vIntensity;

void main() {
  int typeIdx = int(aLightPosIdx.z);
  float radius = uRadius[typeIdx] * uRadiusMultiplier;
  vec2 center = vec2(aLightPosIdx.x + 0.5, aLightPosIdx.y + 0.5);
  vec2 worldPos = center + (aPos - 0.5) * radius * 2.0;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  vLocalPos = aPos - 0.5; // [-0.5, 0.5]
  vColor = aLightColor.rgb;
  vIntensity = uIntensity[typeIdx];
}
`,Ag={[It]:{r:1,g:.85,b:.5,radius:18,intensity:1.2},[Et]:{r:1,g:.75,b:.4,radius:18,intensity:1.2},[qt]:{r:1,g:.6,b:.3,radius:18,intensity:1.2},[Ut]:{r:.8,g:.85,b:1,radius:18,intensity:1.2},[gt]:{r:.8,g:.85,b:1,radius:18,intensity:1.2},[Ct]:{r:1,g:.4,b:.2,radius:18,intensity:1.2},[$e]:{r:.9,g:.8,b:.6,radius:6,intensity:2.7},[vt]:{r:.9,g:.8,b:.6,radius:6,intensity:2.7},[Rt]:{r:.9,g:.85,b:.7,radius:10,intensity:2.8},[Ht]:{r:1,g:.9,b:.7,radius:16,intensity:1.1},[Gt]:{r:1,g:.95,b:.6,radius:22,intensity:1.3},[Ft]:{r:1,g:.9,b:.7,radius:18,intensity:1.2},[Nt]:{r:1,g:.6,b:.3,radius:12,intensity:1},[tt]:{r:1,g:.85,b:.5,radius:6,intensity:.5},[Dt]:{r:1,g:.82,b:.5,radius:10,intensity:.6},[Jt]:{r:.85,g:.92,b:1,radius:16,intensity:1.2},[wt]:{r:1,g:.78,b:.45,radius:12,intensity:1},[kt]:{r:.9,g:.9,b:1,radius:12,intensity:2.6},[Kt]:{r:1,g:.95,b:.85,radius:5,intensity:1.6},[Zt]:{r:1,g:.55,b:.2,radius:12,intensity:1.3},[Yt]:{r:1,g:.6,b:.25,radius:12,intensity:1.3},[Ot]:{r:1,g:.8,b:.45,radius:10,intensity:.8},[dt]:{r:.7,g:1,b:.6,radius:10,intensity:.8},[$t]:{r:.85,g:.8,b:1,radius:10,intensity:.8},[Vt]:{r:1,g:.7,b:.4,radius:8,intensity:.6},[jt]:{r:1,g:.82,b:.5,radius:8,intensity:.5},[tn]:{r:1,g:.82,b:.5,radius:8,intensity:.5},[zt]:{r:.95,g:.88,b:.7,radius:9,intensity:.7}},jg=6,Mg=jg*4,Ng=64,Pg=12288,Fg=5,Ig=class{constructor(e,t,n,r,i){this.lightCount=0,this.typeToIdx=new Map,this.radiusArr=new Float32Array(Ng),this.intensityArr=new Float32Array(Ng),this.smoothSegs=[],this.lastUnitsUpdateMs=0,this.gl=e,this.settings=r,this.paletteData=n,this.mapW=t.mapWidth,this.tickIntervalMs=i.msPerTick(),this.typeNames=t.unitTypes,this.typeConfigs=Array(t.unitTypes.length);for(let e=0;e<t.unitTypes.length;e++)this.typeConfigs[e]=Ag[t.unitTypes[e]],this.typeToIdx.set(t.unitTypes[e],e);this.lightProg=z(e,R(kg,{MAX_LIGHT_TYPES:Ng}),Og,`PointLightPass`),this.uLightCam=e.getUniformLocation(this.lightProg,`uCamera`),this.uRadiusMultiplier=e.getUniformLocation(this.lightProg,`uRadiusMultiplier`),this.uRadiusArr=e.getUniformLocation(this.lightProg,`uRadius`),this.uIntensityArr=e.getUniformLocation(this.lightProg,`uIntensity`),this.uFalloffPower=e.getUniformLocation(this.lightProg,`uFalloffPower`),this.lightData=new Float32Array(Pg*jg),this.lightBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.lightBuf),e.bufferData(e.ARRAY_BUFFER,this.lightData.byteLength,e.DYNAMIC_DRAW),this.lightVao=e.createVertexArray(),e.bindVertexArray(this.lightVao);let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.lightBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,Mg,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,Mg,12),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}updateLights(e){let t=0;this.smoothSegs.length=0,this.lastUnitsUpdateMs=performance.now();for(let n of e.values()){if(!n.isActive||n.waitTicks>0)continue;let e=this.typeToIdx.get(n.unitType);if(e===void 0||!this.typeConfigs[e])continue;if(t>=Pg)break;let r=n.pos%this.mapW,i=(n.pos-r)/this.mapW;if(xt.has(n.unitType)&&n.lastPos!==n.pos){let e=n.lastPos%this.mapW,a=(n.lastPos-e)/this.mapW;this.smoothSegs.push(t,e,a,r,i)}let a=t*jg,o=n.ownerID*4;this.lightData[a+0]=r,this.lightData[a+1]=i,this.lightData[a+2]=e,this.lightData[a+3]=this.paletteData[o],this.lightData[a+4]=this.paletteData[o+1],this.lightData[a+5]=this.paletteData[o+2],t++}if(this.lightCount=t,t>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.lightBuf),e.bufferSubData(e.ARRAY_BUFFER,0,this.lightData,0,t*jg)}}applySmoothing(){let e=this.smoothSegs;if(e.length===0)return;let t=Math.max(0,Math.min(1,(performance.now()-this.lastUnitsUpdateMs)/this.tickIntervalMs)),n=this.lightData,r=!1;for(let i=0;i<e.length;i+=Fg){let a=e[i]*jg;n[a+0]=e[i+1]+(e[i+3]-e[i+1])*t,n[a+1]=e[i+2]+(e[i+4]-e[i+2])*t,r=!0}if(r&&this.lightCount>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.lightBuf),e.bufferSubData(e.ARRAY_BUFFER,0,this.lightData,0,this.lightCount*jg)}}draw(e){if(this.lightCount===0)return;this.applySmoothing();let t=this.gl,n=this.settings.lighting;t.useProgram(this.lightProg),t.uniformMatrix3fv(this.uLightCam,!1,e),t.uniform1f(this.uRadiusMultiplier,n.lightRadiusMultiplier),t.uniform1f(this.uFalloffPower,n.falloffPower);for(let e=0;e<this.typeNames.length;e++){let t=this.typeConfigs[e];if(!t)continue;let n=this.settings.lightConfigs[this.typeNames[e]];this.radiusArr[e]=n?.radius??t.radius,this.intensityArr[e]=n?.intensity??t.intensity}t.uniform1fv(this.uRadiusArr,this.radiusArr),t.uniform1fv(this.uIntensityArr,this.intensityArr),t.bindVertexArray(this.lightVao),t.drawArraysInstanced(t.TRIANGLES,0,6,this.lightCount)}dispose(){let e=this.gl;e.deleteProgram(this.lightProg),e.deleteVertexArray(this.lightVao),e.deleteBuffer(this.lightBuf)}},Lg=`#version 300 es
precision highp float;

in vec2 vLocal; // [-1, +1]

uniform float uRadius;
uniform vec3 uColor;

out vec4 fragColor;

void main() {
  float dist = length(vLocal) * (uRadius + 1.0); // world-space distance from center
  float edge = uRadius;

  // Smooth fill: inside the circle at 20% white
  float fill = 1.0 - smoothstep(edge - 0.5, edge + 0.5, dist);

  // Stroke: 1-tile-wide ring at the edge
  float strokeInner = edge - 1.0;
  float strokeOuter = edge;
  float stroke = smoothstep(strokeInner - 0.5, strokeInner + 0.5, dist)
               * (1.0 - smoothstep(strokeOuter - 0.5, strokeOuter + 0.5, dist));

  float alpha = fill * 0.2 + stroke * 0.5;
  if (alpha < 0.001) discard;

  fragColor = vec4(uColor, alpha);
}
`,Rg=`#version 300 es
precision highp float;

// Unit quad [0,1]
layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec2 uCenter;   // world-space circle center (tile coords)
uniform float uRadius;  // world-space radius in tiles

out vec2 vLocal; // [-1, +1] local coords within the quad

void main() {
  // Map [0,1] → [-1,+1]
  vLocal = aPos * 2.0 - 1.0;

  // Expand quad to cover circle bbox in world space
  // Add 1-tile padding for the stroke
  float r = uRadius + 1.0;
  vec2 worldPos = uCenter + 0.5 + vLocal * r;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,zg=class{constructor(e,t){this.centerX=0,this.centerY=0,this.radius=0,this.warning=`none`,this.warningSince=0,this.gl=e,this.settings=t,this.program=z(e,Rg,Lg,`RangeCirclePass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uCenter=e.getUniformLocation(this.program,`uCenter`),this.uRadius=e.getUniformLocation(this.program,`uRadius`),this.uColor=e.getUniformLocation(this.program,`uColor`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}updateGhostPreview(e){let t=this.warning,n=e&&e.rangeRadius>0?e.rangeWarning:`none`;e&&e.rangeRadius>0?(this.centerX=e.radiusTileX,this.centerY=e.radiusTileY,this.radius=e.rangeRadius):this.radius=0,this.warning=n,t!==`traitor`&&n===`traitor`&&(this.warningSince=performance.now())}draw(e){if(this.radius<=0)return;let t=this.gl;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.bindVertexArray(this.vao),t.uniform2f(this.uCenter,this.centerX,this.centerY),t.uniform1f(this.uRadius,this.radius);let n=this.settings.rangeCircle;if(this.warning===`breaksAlliance`)t.uniform3f(this.uColor,n.allianceColorR,n.allianceColorG,n.allianceColorB);else if(this.warning===`traitor`){let e=Math.max(0,(performance.now()-this.warningSince)/1e3),r=.5+.5*Math.cos(e*n.flashHz*2*Math.PI),i=n.traitorPulseFloor+(1-n.traitorPulseFloor)*r;t.uniform3f(this.uColor,1+(n.traitorColorR-1)*i,1+(n.traitorColorG-1)*i,1+(n.traitorColorB-1)*i)}else t.uniform3f(this.uColor,1,1,1);t.drawArrays(t.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},Bg=`#version 300 es
precision highp float;

// Where a resource site may stand: each such land tile glows fluo green,
// brighter along the zone's edge, under a slow shimmer of light. Tiles of
// a full region are grey. The mask holds 0 (no), 1 (open), 2 (open, and the
// player already has sites there) or 3 (full), one byte per tile; 4 to 6
// mark the border stretch a click would attack and its glow, fading across
// the line (FrontHoverController).

in vec2 vTile;

uniform vec4 uBox;
uniform sampler2D uMask;
uniform float uTime;

out vec4 fragColor;

int cell(ivec2 t) {
  ivec2 size = ivec2(uBox.zw);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) return 0;
  return int(texelFetch(uMask, t, 0).r * 255.0 + 0.5);
}

void main() {
  vec2 local = vTile - uBox.xy;
  ivec2 t = ivec2(floor(local));
  int v = cell(t);
  if (v == 0) discard;
  bool edge =
    cell(t + ivec2(1, 0)) == 0 || cell(t - ivec2(1, 0)) == 0 ||
    cell(t + ivec2(0, 1)) == 0 || cell(t - ivec2(0, 1)) == 0;

  if (v >= 4) {
    // A front a click would attack: a warm button-like glow that pulses,
    // brightest on the line and fading into the land across it.
    float pulse = 0.5 + 0.5 * sin(uTime * 5.0);
    vec3 gold = vec3(1.0, 0.84, 0.45);
    vec3 hot = vec3(1.0, 0.97, 0.88);
    if (v == 4) {
      fragColor = vec4(mix(gold, hot, pulse), 0.95);
    } else if (v == 5) {
      fragColor = vec4(gold, 0.55 + 0.25 * pulse);
    } else {
      fragColor = vec4(gold, 0.22 + 0.18 * pulse);
    }
    return;
  }
  vec3 green = vec3(0.24, 1.0, 0.38);
  vec3 grey = vec3(0.62, 0.64, 0.66);
  vec3 col = v == 3 ? grey : green;
  // A soft light travelling across the zone, never a flat fill.
  float wave = 0.5 + 0.5 * sin(vTile.x * 0.045 + vTile.y * 0.03 - uTime * 1.6);
  float breathe = 0.85 + 0.15 * sin(uTime * 2.2);
  float a = v == 3 ? 0.22 : (0.3 + 0.16 * wave) * breathe;
  if (edge) {
    a = v == 3 ? 0.5 : 0.92;
    col = v == 3 ? grey : mix(green, vec3(0.85, 1.0, 0.85), 0.35);
  } else if (v == 2) {
    // Held: a little whiter, so the player sees where they already are.
    col = mix(green, vec3(1.0), 0.25);
  }
  fragColor = vec4(col, a);
}
`,Vg=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec4 uBox; // x0, y0, width, height in tiles

out vec2 vTile;

void main() {
  vTile = uBox.xy + aPos * uBox.zw;
  vec3 clip = uCamera * vec3(vTile, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Hg=class{constructor(e){this.mask=null,this.gl=e,this.program=z(e,Vg,Bg,`RegionHighlightPass`);let t=t=>e.getUniformLocation(this.program,t);this.uCamera=t(`uCamera`),this.uBox=t(`uBox`),this.uMask=t(`uMask`),this.uTime=t(`uTime`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null)}setMask(e){if(this.mask=e!==null&&e.w>0&&e.h>0?e:null,this.mask===null)return;let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.tex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.R8,this.mask.w,this.mask.h,0,t.RED,t.UNSIGNED_BYTE,this.mask.data),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null)}draw(e){let t=this.mask;if(t===null)return;let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform1f(this.uTime,performance.now()/1e3),n.uniform4f(this.uBox,t.x0,t.y0,t.w,t.h),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.tex),n.uniform1i(this.uMask,0),n.bindVertexArray(this.vao),n.drawArrays(n.TRIANGLES,0,6),n.bindVertexArray(null)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao),this.gl.deleteTexture(this.tex)}},Ug=`#version 300 es
precision highp float;

in vec2 vLocal;
flat in float vRadius;
flat in vec4 vColor;
flat in vec2 vArcBounds;
flat in float vSpin;

uniform float uTime;
uniform float uOutline;        // 1.0 = owner mode (outline edges), 0.0 = perspective
uniform float uStrokeWidth;    // ring half-width (world units)
uniform float uDashLen;        // dash length (world units)
uniform float uGapLen;         // gap length (world units)
uniform float uRotationSpeed;  // rotation (world units/sec)
uniform float uAlpha;          // base opacity
uniform float uOutlineWidth;   // outline border width (world units)
uniform float uOutlineSoftness; // smoothstep range (0 = hard edge)

out vec4 fragColor;

const float TWO_PI = 6.2831853;

void main() {
  float paddedR = vRadius + 2.0;
  float dist = length(vLocal) * paddedR;

  // Ring mask: stroke centered on the circle edge
  float ringAlpha = smoothstep(vRadius - uStrokeWidth - 0.5, vRadius - uStrokeWidth, dist)
                  * (1.0 - smoothstep(vRadius + uStrokeWidth, vRadius + uStrokeWidth + 0.5, dist));

  if (ringAlpha < 0.01) discard;

  // Arc clipping
  float angle = atan(vLocal.y, vLocal.x);
  float normAngle = angle < 0.0 ? angle + TWO_PI : angle;
  bool fullCircle = vArcBounds.y - vArcBounds.x >= TWO_PI - 0.001;
  if (!fullCircle) {
    if (normAngle < vArcBounds.x || normAngle > vArcBounds.y) discard;
  }

  // Dash pattern along circumference
  float arcPos = angle * vRadius;
  float period = uDashLen + uGapLen;
  float dashPhase = mod(arcPos + uTime * uRotationSpeed * vSpin, period);
  float dashAlpha = 1.0 - smoothstep(uDashLen - 0.5, uDashLen + 0.5, dashPhase);

  float alpha = ringAlpha * dashAlpha * uAlpha * vColor.a;
  if (alpha < 0.01) discard;

  // Outline: darken fragments near any edge of each dash segment
  float edgeFade = 1.0;
  if (uOutline > 0.5) {
    float ow = uOutlineWidth;
    float soft = uOutlineSoftness;
    // Radial edges (inner/outer ring boundary)
    float fromInner = dist - (vRadius - uStrokeWidth);
    float fromOuter = (vRadius + uStrokeWidth) - dist;
    edgeFade = min(smoothstep(ow - soft, ow + soft, fromInner),
                   smoothstep(ow - soft, ow + soft, fromOuter));
    // Dash start/end edges (circumferential)
    edgeFade = min(edgeFade, smoothstep(ow - soft, ow + soft, dashPhase));
    edgeFade = min(edgeFade, smoothstep(ow - soft, ow + soft, uDashLen - dashPhase));
    // Arc endpoint edges (where circle union clips the arc)
    if (!fullCircle) {
      float arcDistStart = (normAngle - vArcBounds.x) * vRadius;
      float arcDistEnd   = (vArcBounds.y - normAngle) * vRadius;
      edgeFade = min(edgeFade, smoothstep(ow - soft, ow + soft, arcDistStart));
      edgeFade = min(edgeFade, smoothstep(ow - soft, ow + soft, arcDistEnd));
    }
  }

  vec3 finalColor = vColor.rgb * edgeFade;
  fragColor = vec4(finalColor, alpha);
}
`,Wg=`#version 300 es
precision highp float;

// Unit quad [0,1]
layout(location = 0) in vec2 aPos;
// Per-instance: x, y, radius
layout(location = 1) in vec3 aInstance;
// Per-instance: r, g, b, alpha
layout(location = 2) in vec4 aColor;
// Per-instance: arcStart, arcEnd, spin
layout(location = 3) in vec3 aArcBounds;

uniform mat3 uCamera;

out vec2 vLocal;        // [-1, +1] local coords
flat out float vRadius; // world-space radius for this instance
flat out vec4 vColor;   // relationship color + instance alpha
flat out vec2 vArcBounds; // arc start/end in [0, 2PI)
flat out float vSpin;   // 1.0 = spinning, 0.0 = static

void main() {
  vLocal = aPos * 2.0 - 1.0;
  vRadius = aInstance.z;
  vColor = aColor;
  vArcBounds = aArcBounds.xy;
  vSpin = aArcBounds.z;

  // Expand quad to cover circle bbox + padding for stroke
  float r = aInstance.z + 2.0;
  vec2 center = aInstance.xy + 0.5;
  vec2 worldPos = center + vLocal * r;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Gg=Math.PI*2,Kg=1e-9,qg=100,Jg=10,Yg=[0,1,0],Xg=[1,1,0],Zg=[1,0,0];function Qg(e,t){return e[0]-t[0]}function $g(e){for(;e<0;)e+=Gg;for(;e>=Gg;)e-=Gg;return e}function e_(e){if(e.length===0)return[];let t=[];for(let[n,r]of e){let e=$g(n),i=$g(r);i<e?(t.push([e,Gg]),t.push([0,i])):t.push([e,i])}t.sort(Qg);let n=[],r=[t[0][0],t[0][1]];for(let e=1;e<t.length;e++){let i=t[e];i[0]<=r[1]+Kg?r[1]=Math.max(r[1],i[1]):(n.push(r),r=[i[0],i[1]])}return n.push(r),n}function t_(e,t){let n=[];for(let r=0;r<t.length;r++){let i=t[r];if(e===i)continue;let a=i.x-e.x,o=i.y-e.y,s=a*a+o*o;if(s<=Kg)continue;let c=i.radius-e.radius;if(c>=0&&s<=c*c+Kg)return[];let l=e.radius+i.radius;if(s>=l*l-Kg)continue;let u=Math.sqrt(s),d=(e.radius*e.radius+s-i.radius*i.radius)/(2*e.radius*u),f=Math.acos(Math.max(-1,Math.min(1,d))),p=Math.atan2(o,a);n.push([p-f,p+f])}let r=e_(n);if(r.length===0)return[[0,Gg]];let i=[],a=0;for(let e=0;e<r.length;e++){let[t,n]=r[e];t>a+Kg&&i.push([a,t]),a=Math.max(a,n)}return a<Gg-Kg&&i.push([a,Gg]),i}var n_=class e{static{this.GEOMETRY_REFRESH_INTERVAL_MS=50}constructor(e,t,n){this.instanceCount=0,this.visible=!1,this.mapW=0,this.startTime=performance.now(),this.localPlayerID=0,this.allies=new Set,this.currentTick=0,this.lastTickTime=performance.now(),this.hasUpgradingSAM=!1,this.groupBuckets=[],this.lastGeometryTime=0,this.dirtyGroups=new Set,this.colorScratch=[0,0,0],this.paletteData=null,this.colorMode=`perspective`,this.allianceClusters=new Map,this.lastStructures=null,this.gl=e,this.mapW=t,this.settings=n,this.program=z(e,Wg,Ug,`SamRadiusPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uOutline=e.getUniformLocation(this.program,`uOutline`),this.uStrokeWidth=e.getUniformLocation(this.program,`uStrokeWidth`),this.uDashLen=e.getUniformLocation(this.program,`uDashLen`),this.uGapLen=e.getUniformLocation(this.program,`uGapLen`),this.uRotationSpeed=e.getUniformLocation(this.program,`uRotationSpeed`),this.uAlpha=e.getUniformLocation(this.program,`uAlpha`),this.uOutlineWidth=e.getUniformLocation(this.program,`uOutlineWidth`),this.uOutlineSoftness=e.getUniformLocation(this.program,`uOutlineSoftness`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let i=e.createBuffer();this.instanceBuf=new Ze(e,i,64,Jg),e.bindBuffer(e.ARRAY_BUFFER,i);let a=Jg*4;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,a,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,a,12),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,3,e.FLOAT,!1,a,28),e.vertexAttribDivisor(3,1),e.bindVertexArray(null)}setLocalPlayer(e){e!==this.localPlayerID&&(this.localPlayerID=e,this.rebuild())}setAllies(e){this.allies=e,this.rebuild()}setPaletteData(e){this.paletteData=e}setColorMode(e){e!==this.colorMode&&(this.colorMode=e,this.rebuild())}setAllianceClusters(e){this.allianceClusters=e}setTick(e){e!==this.currentTick&&(this.currentTick=e,this.lastTickTime=performance.now(),this.hasUpgradingSAM&&this.rebuild())}getContinuousTick(){let e=Math.min(1,Math.max(0,(performance.now()-this.lastTickTime)/qg));return this.currentTick+e}rebuild(){this.lastStructures&&this.updateStructures(this.lastStructures)}updateStructures(e,t){t!==void 0&&(this.currentTick=t,this.lastTickTime=performance.now()),this.lastGeometryTime=performance.now(),this.lastStructures=e;let n=this.collectSAMCircles(e,this.getContinuousTick());this.uploadInstances(n)}getSAMBaseGroup(e,t){return this.colorMode===`owner`?this.allianceClusters.get(e.ownerID)??e.ownerID:+!t}getSAMColor(e,t){if(this.colorMode===`owner`&&this.paletteData){let t=e*4;if(t+2<this.paletteData.length)return this.colorScratch[0]=this.paletteData[t],this.colorScratch[1]=this.paletteData[t+1],this.colorScratch[2]=this.paletteData[t+2],this.colorScratch}return e===this.localPlayerID?Yg:this.allies.has(e)?Xg:Zg}collectSAMCircles(e,t){let n=[],r=this.mapW;this.dirtyGroups.clear();for(let n of e.values()){if(n.unitType!==`SAM Launcher`||!n.isActive)continue;let e=n.ownerID===this.localPlayerID||this.allies.has(n.ownerID),r=this.getSAMBaseGroup(n,e),i=n.samUpgradeStartTick,a=n.samUpgradeDuration??0;i!==null&&t>=i&&t-i<a&&this.dirtyGroups.add(r)}this.hasUpgradingSAM=this.dirtyGroups.size>0;for(let i of e.values()){if(i.unitType!==`SAM Launcher`||!i.isActive)continue;let e=i.ownerID===this.localPlayerID||this.allies.has(i.ownerID),a=this.getSAMBaseGroup(i,e),o=this.getSAMColor(i.ownerID,e),s=i.pos%r,c=(i.pos-s)/r;this.pushSAMCircles(n,i,s,c,o,a,t,e,this.dirtyGroups.has(a))}return n}pushSAMCircles(e,t,n,r,i,a,o,s,c){let l=t.samUpgradeStartTick,u=t.samUpgradeDuration??0,d=a*2,f=a*2+1;if(l!==null&&o>=l&&o-l<u){let a=o-l,c=Math.max(0,Math.min(1,a/u)),p=Ii(t.samUpgradeTargetLevel??0),m=t.samUpgradeStartRange??0,h=m+(p-m)*c;e.push({x:n,y:r,radius:h,r:i[0],g:i[1],b:i[2],alpha:s?1:.35,group:d,spin:+!!s}),e.push({x:n,y:r,radius:p,r:i[0],g:i[1],b:i[2],alpha:s?.35:1,group:f,spin:+!s})}else e.push({x:n,y:r,radius:Ii(t.level),r:i[0],g:i[1],b:i[2],alpha:1,group:d,spin:1}),c&&e.push({x:n,y:r,radius:Ii(t.level),r:i[0],g:i[1],b:i[2],alpha:s?.35:1,group:f,spin:+!s})}uploadInstances(e){for(let e=0;e<this.groupBuckets.length;e++){let t=this.groupBuckets[e];t&&(t.length=0)}for(let t=0;t<e.length;t++){let n=e[t],r=this.groupBuckets[n.group];r||(r=[],this.groupBuckets[n.group]=r),r.push(n)}let t=0;for(let e=0;e<this.groupBuckets.length;e++){let n=this.groupBuckets[e];if(!(!n||n.length===0))for(let e=0;e<n.length;e++){let r=n[e],i=t_(r,n);for(let e=0;e<i.length;e++){let[n,a]=i[e];this.instanceBuf.ensureCapacity(t+1);let o=t*Jg,s=this.instanceBuf.float32;s[o+0]=r.x,s[o+1]=r.y,s[o+2]=r.radius,s[o+3]=r.r,s[o+4]=r.g,s[o+5]=r.b,s[o+6]=r.alpha,s[o+7]=n,s[o+8]=a,s[o+9]=r.spin,t++}}}if(this.instanceCount=t,t>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,this.instanceBuf.float32,0,t*Jg)}}setVisible(e){this.visible=e}draw(t){if(!this.visible||this.instanceCount===0)return;let n=performance.now();if(this.hasUpgradingSAM&&this.lastStructures&&n-this.lastGeometryTime>=e.GEOMETRY_REFRESH_INTERVAL_MS){this.lastGeometryTime=n;let e=this.collectSAMCircles(this.lastStructures,this.getContinuousTick());this.uploadInstances(e)}let r=this.gl,i=(performance.now()-this.startTime)/1e3,a=this.settings.samRadius;r.useProgram(this.program),r.uniformMatrix3fv(this.uCamera,!1,t),r.uniform1f(this.uTime,i),r.uniform1f(this.uOutline,+(this.colorMode===`owner`)),r.uniform1f(this.uStrokeWidth,a.strokeWidth),r.uniform1f(this.uDashLen,a.dashLen),r.uniform1f(this.uGapLen,a.gapLen),r.uniform1f(this.uRotationSpeed,a.rotationSpeed),r.uniform1f(this.uAlpha,a.alpha),r.uniform1f(this.uOutlineWidth,a.outlineWidth),r.uniform1f(this.uOutlineSoftness,a.outlineSoftness),r.bindVertexArray(this.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,this.instanceCount)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao)}},r_=`#version 300 es
precision highp float;

in vec2 vWorld;

uniform vec2 uCenter;
uniform float uHalfSize;
uniform float uTime;     // frame tick counter (increments each frame)
uniform vec3 uColor;     // RGB [0-1], already lightened

out vec4 fragColor;

void main() {
  // Tile-space relative to center
  vec2 tile = floor(vWorld);
  vec2 rel = tile - floor(uCenter);
  float hs = uHalfSize;

  // Is this tile on the border of the selection box?
  bool inXRange = rel.x >= -hs && rel.x <= hs;
  bool inYRange = rel.y >= -hs && rel.y <= hs;
  bool isXEdge = abs(rel.x - hs) < 0.5 || abs(rel.x + hs) < 0.5;
  bool isYEdge = abs(rel.y - hs) < 0.5 || abs(rel.y + hs) < 0.5;

  bool onBorder = (isXEdge && inYRange) || (isYEdge && inXRange);
  if (!onBorder) discard;

  // Stipple: checkerboard pattern (every other tile)
  float stipple = mod(tile.x + tile.y, 2.0);
  if (stipple > 0.5) discard;

  // Pulsating alpha (matches game: base 200/255 ± 55/255)
  float baseAlpha = 0.784;  // 200/255
  float pulseAmp  = 0.216;  // 55/255
  float alpha = baseAlpha + sin(uTime * 0.1) * pulseAmp;

  fragColor = vec4(uColor, alpha);
}
`,i_=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec2 uCenter;    // world-space tile center (integer)
uniform float uHalfSize; // box half-size in tiles

out vec2 vWorld; // world-space position

void main() {
  // Map [0,1] → [-1,+1]
  vec2 local = aPos * 2.0 - 1.0;

  // Expand quad to cover box + 1-tile padding for AA
  float r = uHalfSize + 1.0;
  vWorld = uCenter + 0.5 + local * r;

  vec3 clip = uCamera * vec3(vWorld, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,a_=6,o_=class{constructor(e){this.selections=[],this.gl=e,this.program=z(e,i_,r_,`SelectionBoxPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uCenter=e.getUniformLocation(this.program,`uCenter`),this.uHalfSize=e.getUniformLocation(this.program,`uHalfSize`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uColor=e.getUniformLocation(this.program,`uColor`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let t=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}setSelections(e){this.selections.length=0;for(let t=0;t<e.length;t++)this.selections.push(e[t])}update(e,t,n,r,i,a){this.selections.length=0,e&&this.selections.push({centerX:t,centerY:n,r,g:i,b:a})}hide(){this.selections.length=0}draw(e,t){if(this.selections.length===0)return;let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform1f(this.uHalfSize,a_),n.uniform1f(this.uTime,t),n.bindVertexArray(this.vao);for(let e=0;e<this.selections.length;e++){let t=this.selections[e];n.uniform2f(this.uCenter,t.centerX,t.centerY),n.uniform3f(this.uColor,t.r,t.g,t.b),n.drawArrays(n.TRIANGLES,0,6)}}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},s_=`#version 300 es
precision highp float;

// Tints the blurred aura with the glow color and the breathing intensity
// (alpha * pulse), premultiplied for an additive composite over the map.
uniform sampler2D uTex;
uniform vec3 uGlowColor;
uniform float uIntensity; // glow alpha * pulse (0 = invisible)
in vec2 vUV;
out vec4 fragColor;

void main() {
  float g = texture(uTex, vUV).r;
  float a = clamp(g * uIntensity, 0.0, 1.0);
  fragColor = vec4(uGlowColor * a, a); // premultiplied
}
`,c_=`#version 300 es
precision highp float;
precision highp usampler2D;

// Emit 1 where a "small" player owns a tile. Territory is sparse (often lone
// tiles), so each cell scans its whole TILE_SCALE block instead of point-
// sampling, else single tiles get missed. OWNER_MASK/TILE_SCALE are injected.

uniform usampler2D uTileTex;      // R16UI — tile state (owner in low bits)
uniform usampler2D uHighlightSet; // R8UI, 1px per owner — 1 = highlighted
uniform vec2 uMapSize;

out vec4 fragColor;

void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * TILE_SCALE;
  for (int j = 0; j < TILE_SCALE; j++) {
    for (int i = 0; i < TILE_SCALE; i++) {
      ivec2 tc = base + ivec2(i, j);
      if (tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y)) continue;
      uint owner = texelFetch(uTileTex, tc, 0).r & uint(OWNER_MASK);
      if (owner != 0u &&
          texelFetch(uHighlightSet, ivec2(int(owner), 0), 0).r > 0u) {
        fragColor = vec4(1.0);
        return;
      }
    }
  }
  discard;
}
`,l_=Xe(),u_=4,d_=class{constructor(e,t,n,r,i){this.active=!1,this.dirty=!1,this.animTime=0,this.lastTime=0,this.gl=e,this.settings=i,this.mapW=t,this.mapH=n,this.tileTex=r,this.extractProg=z(e,nm,R(c_,{...I,TILE_SCALE:u_}),`SmallPlayerGlowPass.extractProg`),this.uExtractMapSize=e.getUniformLocation(this.extractProg,`uMapSize`),e.useProgram(this.extractProg),e.uniform1i(e.getUniformLocation(this.extractProg,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.extractProg,`uHighlightSet`),1),this.blurProg=z(e,ht,Km,`SmallPlayerGlowPass.blurProg`),this.uBlurDir=e.getUniformLocation(this.blurProg,`uDir`),e.useProgram(this.blurProg),e.uniform1i(e.getUniformLocation(this.blurProg,`uTex`),0),this.compositeProg=z(e,qm,s_,`SmallPlayerGlowPass.compositeProg`),this.uCompositeCam=e.getUniformLocation(this.compositeProg,`uCamera`),this.uCompositeMapSize=e.getUniformLocation(this.compositeProg,`uMapSize`),this.uGlowColor=e.getUniformLocation(this.compositeProg,`uGlowColor`),this.uIntensity=e.getUniformLocation(this.compositeProg,`uIntensity`),e.useProgram(this.compositeProg),e.uniform1i(e.getUniformLocation(this.compositeProg,`uTex`),0),this.setTex=L(e,{width:l_,height:1,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST});let a=Math.max(1,Math.ceil(t/u_)),o=Math.max(1,Math.ceil(n/u_));this.targetA=nt(e,a,o),this.targetB=nt(e,a,o),this.mapVao=lt(e,t,n),this.quadVao=st(e)}update(e){if(e===null){this.active=!1;return}let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.setTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,Math.min(e.length,l_),1,t.RED_INTEGER,t.UNSIGNED_BYTE,e),this.active=!0,this.dirty=!0}blurAxis(e,t,n,r){let i=this.gl;nn(i,t,()=>{i.uniform2f(this.uBlurDir,n,r),i.bindTexture(i.TEXTURE_2D,e.tex),i.bindVertexArray(this.quadVao),i.drawArrays(i.TRIANGLES,0,6)})}draw(e){let t=Math.min(1,this.settings.strength);if(!this.active||t<=0)return;let n=this.gl,r=this.settings,i=n.canvas,a=this.targetA,o=this.targetB,s=performance.now();this.lastTime>0&&(this.animTime+=Math.min(s-this.lastTime,100)*r.pulseSpeed),this.lastTime=s;let c=.5+.5*Math.sin(this.animTime);this.dirty&&=(n.disable(n.BLEND),n.useProgram(this.extractProg),n.uniform2f(this.uExtractMapSize,this.mapW,this.mapH),nn(n,a,()=>{n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.tileTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.setTex),n.bindVertexArray(this.quadVao),n.drawArrays(n.TRIANGLES,0,6)}),n.useProgram(this.blurProg),n.activeTexture(n.TEXTURE0),this.blurAxis(a,o,1/a.w,0),this.blurAxis(o,a,0,1/o.h),!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),pt(n,i.width,i.height,()=>{n.useProgram(this.compositeProg),n.uniformMatrix3fv(this.uCompositeCam,!1,e),n.uniform2f(this.uCompositeMapSize,this.mapW,this.mapH),n.uniform3fv(this.uGlowColor,r.color),n.uniform1f(this.uIntensity,r.alpha*c*t),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,a.tex),n.bindVertexArray(this.mapVao),n.drawArrays(n.TRIANGLES,0,6)}),n.bindVertexArray(null),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA)}dispose(){let e=this.gl;e.deleteProgram(this.extractProg),e.deleteProgram(this.blurProg),e.deleteProgram(this.compositeProg),e.deleteTexture(this.setTex),e.deleteTexture(this.targetA.tex),e.deleteTexture(this.targetB.tex),e.deleteFramebuffer(this.targetA.fbo),e.deleteFramebuffer(this.targetB.fbo),e.deleteVertexArray(this.mapVao),e.deleteVertexArray(this.quadVao)}},f_=`#version 300 es
precision highp float;
precision highp usampler2D;

uniform usampler2D uTileTex;
uniform vec2 uMapSize;

uniform float uBreathRadius;   // normalized [0..1], animated via sin

// Configurable parameters (from render settings)
uniform float uHighlightRadiusSq; // tile highlight radius squared
uniform float uHighlightAlpha;    // tile highlight opacity
uniform vec4 uSelfRadii;          // (minR, maxR, _, _)
uniform vec4 uMateRadii;          // (minR, maxR, _, _)
uniform vec2 uGradientStops;      // (innerEdge, solidEnd)

in vec2 vWorldPos;
flat in vec2 vCenter;
flat in float vKind;   // 0 = enemy highlight, 1 = self ring, 2 = teammate ring
flat in vec3 vColor;

out vec4 fragColor;

void main() {
  float dx = vWorldPos.x - vCenter.x;
  float dy = vWorldPos.y - vCenter.y;
  float distSq = dx * dx + dy * dy;
  float dist = sqrt(distSq);

  // --- Enemy tile highlights: only unowned tiles within radius ---
  if (vKind < 0.5) {
    ivec2 tc = ivec2(floor(vWorldPos));
    if (tc.x < 0 || tc.y < 0 || tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y))
      discard;
    if (distSq > uHighlightRadiusSq) discard;
    uint raw = texelFetch(uTileTex, tc, 0).r;
    if ((raw & uint(OWNER_MASK)) != 0u) discard; // owned tile → no highlight
    fragColor = vec4(vColor, uHighlightAlpha);
    return;
  }

  // --- Breathing rings (self or teammate) ---
  float minR, maxR;
  vec3 color;
  if (vKind > 1.5) {
    minR = uMateRadii.x;
    maxR = uMateRadii.y;
    color = vColor;
  } else {
    minR = uSelfRadii.x;
    maxR = uSelfRadii.y;
    // Self ring pulses white → its base color in phase with the breath so one
    // end of the pulse always contrasts with the terrain.
    color = mix(vec3(1.0), vColor, uBreathRadius);
  }

  // Breathing ring: the gradient halo shrinks/expands in radius AND its
  // opacity pulses in phase with the breath — both driven by uBreathRadius.
  // Smooth bell shape: glow ramps up from center to the inner edge, stays
  // solid through the ring's body, then fades out past solidEnd.
  float scale = 0.5 + 0.65 * uBreathRadius; // 0.5 → 1.15 of base radius
  float bMinR = minR * scale;
  float bMaxR = maxR * scale;
  float range = bMaxR - bMinR;
  float t = (dist - bMinR) / range;
  float solidEnd = uGradientStops.y;
  float alpha = 0.0;
  if (dist < bMinR) {
    // Inner glow: transparent at the center (so your territory shows through)
    // ramping up to fully solid at the ring's inner edge.
    alpha = dist / max(bMinR, 0.001);
  } else if (t < solidEnd) {
    alpha = 1.0;
  } else if (t < 1.0) {
    alpha = 1.0 - (t - solidEnd) / (1.0 - solidEnd);
  }
  if (alpha <= 0.0) discard;
  // Opacity pulses 40% → 65% in phase with the radius: SovNation keeps the
  // halo soft, a glow rather than a solid disc over the map.
  alpha *= 0.4 + 0.25 * uBreathRadius;
  fragColor = vec4(color, alpha);
}
`,p_=`#version 300 es
precision highp float;

// Unit quad [0,1]
layout(location = 0) in vec2 aPos;
// Per-instance: centerX, centerY, quadRadius, kind
//   kind: 0 = enemy tile highlight, 1 = self ring, 2 = teammate ring
layout(location = 1) in vec4 aInstance;
// Per-instance: r, g, b (base color)
layout(location = 2) in vec3 aColor;

uniform mat3 uCamera;

out vec2 vWorldPos;     // tile-space position of this fragment
flat out vec2 vCenter;  // spawn center (tile coords)
flat out float vKind;
flat out vec3 vColor;

void main() {
  vec2 local = aPos * 2.0 - 1.0; // [-1, +1]
  vec2 center = aInstance.xy;
  float r = aInstance.z;
  vKind = aInstance.w;
  vColor = aColor;
  vCenter = center;

  vec2 worldPos = center + local * r;
  vWorldPos = worldPos;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,m_=7,h_=1.15,g_=1,__=0,v_=1,y_=2,b_=class{constructor(e,t,n,r,i){this.active=!1,this.instanceCount=0,this.animTime=0,this.lastTime=0,this.gl=e,this.mapW=t,this.mapH=n,this.tileTex=r,this.settings=i,this.program=z(e,p_,R(f_,{...I}),`SpawnOverlayPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uBreathRadius=e.getUniformLocation(this.program,`uBreathRadius`),this.uHighlightRadiusSq=e.getUniformLocation(this.program,`uHighlightRadiusSq`),this.uHighlightAlpha=e.getUniformLocation(this.program,`uHighlightAlpha`),this.uSelfRadii=e.getUniformLocation(this.program,`uSelfRadii`),this.uMateRadii=e.getUniformLocation(this.program,`uMateRadii`),this.uGradientStops=e.getUniformLocation(this.program,`uGradientStops`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let o=e.createBuffer();this.instanceBuf=new Ze(e,o,64,m_),e.bindBuffer(e.ARRAY_BUFFER,o);let s=m_*4;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,s,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,s,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}update(e){if(this.active=e.length>0,!this.active){this.instanceCount=0;return}let t=this.settings,n=t.selfMaxRad*h_+g_,r=t.mateMaxRad*h_+g_,i=t.highlightRadius+g_;this.instanceBuf.ensureCapacity(e.length);let a=this.instanceBuf.float32,o=0,s=(e,t,n)=>{let r=o*m_;a[r+0]=e.x,a[r+1]=e.y,a[r+2]=n,a[r+3]=t,a[r+4]=e.r,a[r+5]=e.g,a[r+6]=e.b,o++};for(let t of e)!t.isSelf&&!t.isTeammate&&s(t,__,i);for(let t of e)t.isTeammate&&s(t,y_,r);for(let t of e)t.isSelf&&s(t,v_,n);this.instanceCount=o;let c=this.gl;c.bindBuffer(c.ARRAY_BUFFER,this.instanceBuf.buffer),c.bufferSubData(c.ARRAY_BUFFER,0,this.instanceBuf.float32,0,o*m_)}draw(e){if(!this.active||this.instanceCount===0)return;let t=this.gl,n=this.settings,r=performance.now();this.lastTime>0&&(this.animTime+=(r-this.lastTime)*n.animSpeed),this.lastTime=r;let i=.5+.5*Math.sin(this.animTime);t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uMapSize,this.mapW,this.mapH),t.uniform1f(this.uBreathRadius,i),t.uniform1f(this.uHighlightRadiusSq,n.highlightRadius*n.highlightRadius),t.uniform1f(this.uHighlightAlpha,n.highlightAlpha),t.uniform4f(this.uSelfRadii,n.selfMinRad,n.selfMaxRad,0,0),t.uniform4f(this.uMateRadii,n.mateMinRad,n.mateMaxRad,0,0),t.uniform2f(this.uGradientStops,n.gradientInnerEdge,n.gradientSolidEnd),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tileTex),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,6,this.instanceCount),t.bindVertexArray(null)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao)}},x_=`#version 300 es
precision highp float;

uniform sampler2D uAtlas;
uniform float uDistRange;
uniform float uOutlineWidth;
uniform int   uHighlightMask;
uniform float uHighlightDimAlpha;
uniform int   uClassic; // 1 = round_6x6 bitmap font, 0 = overpass MSDF

in vec2 vUV;
flat in float vAlive;
flat in float vAtlasIdx;
out vec4 fragColor;

float median(float r, float g, float b) {
  return max(min(r, g), min(max(r, g), b));
}

void main() {
  if (vAlive <= 0.0) discard;

  vec3 color;
  float alpha;

  if (uClassic == 1) {
    // round_6x6_modified bitmap: white digits with a baked-in dark outline
    // on a transparent background (non-premultiplied RGBA).
    vec4 texel = texture(uAtlas, vUV);
    if (texel.a <= 0.0) discard;
    color = texel.rgb;
    alpha = texel.a;
  } else {
    // overpass-bold MSDF: white fill with a synthesized dark outline.
    vec3 msd = texture(uAtlas, vUV).rgb;
    float sd = median(msd.r, msd.g, msd.b);

    vec2 unitRange = uDistRange / vec2(textureSize(uAtlas, 0));
    vec2 screenTexSize = 1.0 / fwidth(vUV);
    float screenPxRange = max(0.5 * dot(unitRange, screenTexSize), 1.0);

    float screenPxDist = screenPxRange * (sd - 0.5);
    float fillAlpha = clamp(screenPxDist + 0.5, 0.0, 1.0);

    float maxOutline = max(screenPxRange * 0.5 - 1.0, 0.0);
    float effectiveOutline = min(uOutlineWidth, maxOutline);
    float outlineAlpha = clamp(screenPxDist + effectiveOutline + 0.5, 0.0, 1.0);

    color = mix(vec3(0.0), vec3(1.0), fillAlpha);
    alpha = outlineAlpha;
  }

  // Dim level text for non-highlighted structure types
  if (uHighlightMask != 0) {
    int bit = 1 << int(vAtlasIdx + 0.5);
    if ((uHighlightMask & bit) == 0) {
      alpha *= uHighlightDimAlpha;
    }
  }

  fragColor = vec4(color, alpha);
}
`,S_=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

// Per-instance: worldX, worldY, cursorX, charCode
layout(location = 1) in vec4 aInst;
layout(location = 2) in float aAtlasIdx;

uniform sampler2D uGlyphMetrics;  // CHAR_RANGE x 2, RGBA32F

uniform mat3  uCamera;
uniform float uZoom;

// Structure icon sizing (mirrors structure.vert.glsl)
uniform float uIconSize;
uniform float uDotsThreshold;
uniform float uScaleFactor;
uniform float uIconGrowZoom;

// Text sizing
uniform float uFontSize;
uniform float uAtlasScaleH;
uniform float uBase;
uniform float uLevelScale;
uniform float uLevelOffsetY;  // extra height above icon, in halfIconSize units

out vec2 vUV;
flat out float vAlive;
flat out float vAtlasIdx;

void main() {
  float worldX  = aInst.x;
  float worldY  = aInst.y;
  float cursorX = aInst.z;
  int charCode  = int(aInst.w);

  // Same icon scale logic as structure.vert.glsl
  float iconScale;
  if (uZoom <= uDotsThreshold) {
    iconScale = 0.0;  // hidden in dots mode
  } else if (uZoom >= uIconGrowZoom) {
    // World-anchored: grow with the map past this zoom, matching the icons.
    iconScale = uZoom / uIconGrowZoom;
  } else {
    iconScale = min(1.0, uZoom / uScaleFactor);
  }

  // Cull when invisible
  if (iconScale <= 0.0 || charCode == 0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vAlive = 0.0;
    return;
  }
  vAlive = 1.0;
  vAtlasIdx = aAtlasIdx;

  float halfIconSize = uIconSize * iconScale * 0.5 / uZoom;

  // Level text scale: proportional to icon size
  float levelScale = halfIconSize * uLevelScale / uFontSize;

  // Glyph metrics from data texture
  vec4 m0 = texelFetch(uGlyphMetrics, ivec2(charCode, 0), 0); // xadvance, xoffset, yoffset, width
  vec4 m1 = texelFetch(uGlyphMetrics, ivec2(charCode, 1), 0); // height, u0, v0, u1

  float glyphW = m0.w;
  float glyphH = m1.x;
  float u0 = m1.y;
  float v0 = m1.z;
  float u1 = m1.w;
  float v1 = v0 + glyphH / uAtlasScaleH;

  // Skip degenerate glyphs
  if (glyphW <= 0.0 || glyphH <= 0.0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vAlive = 0.0;
    return;
  }

  // Position above icon center
  vec2 center = vec2(worldX + 0.5, worldY + 0.5);
  float baselineY = -uBase * 0.5;
  // above icon top edge; uLevelOffsetY raises (or lowers) it proportionally
  float yOff =
    -halfIconSize * (1.0 + uLevelOffsetY) - levelScale * uBase * 0.6;

  vec2 glyphOrigin = vec2(
    cursorX + m0.y,  // + xoffset
    baselineY + m0.z // + yoffset
  ) * levelScale;

  vec2 glyphSize = vec2(glyphW, glyphH) * levelScale;

  vec2 worldPos = center + vec2(0.0, yOff) + glyphOrigin + aPos * glyphSize;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  vUV = vec2(mix(u0, u1, aPos.x), mix(v0, v1, aPos.y));
}
`,C_=M(`fonts/round_6x6_modified.png`),w_=M(`atlases/msdf-atlas.png`),T_=[It,Et,qt,Ut,gt,Ct],E_=4,D_=5,O_=D_*4,k_=16,A_=16,j_=208,M_=114;function N_(){let e=[];for(let t=0;t<=9;t++)e.push({id:48+t,char:String(t),width:16,height:16,xoffset:0,yoffset:0,xadvance:14,x:t*16,y:64,page:0});return e}var P_=class{constructor(e,t,n){this.instanceCount=0,this.charCodes=new Uint8Array(32),this.cursors=new Float32Array(32),this.typeToAtlasCol=new Map,this.highlightMask=0,this.lastUnits=null,this.layoutClassic=null,this.gl=e,this.settings=n,this.mapW=t.mapWidth;for(let e=0;e<t.unitTypes.length;e++){let n=T_.indexOf(t.unitTypes[e]);n>=0&&this.typeToAtlasCol.set(t.unitTypes[e],n)}this.kernTable=new Int8Array(384*384);let r=N_(),i={fontSize:k_,base:A_,scaleW:j_,scaleH:M_,distanceRange:0,chars:r,kernings:[]};this.classic={glyph:Ah(r),metricsTex:Nh(e,i),fontSize:i.fontSize,base:i.base,atlasScaleH:i.scaleH,distanceRange:i.distanceRange,atlasTex:null,atlasReady:!1};let a=kh();this.msdf={glyph:Ah(a.chars),metricsTex:Nh(e,a),fontSize:a.fontSize,base:a.base,atlasScaleH:a.scaleH,distanceRange:a.distanceRange,atlasTex:null,atlasReady:!1},this.program=z(e,S_,x_,`StructureLevelPass`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),0),e.uniform1i(e.getUniformLocation(this.program,`uGlyphMetrics`),1),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uIconSize=e.getUniformLocation(this.program,`uIconSize`),this.uDotsThreshold=e.getUniformLocation(this.program,`uDotsThreshold`),this.uScaleFactor=e.getUniformLocation(this.program,`uScaleFactor`),this.uIconGrowZoom=e.getUniformLocation(this.program,`uIconGrowZoom`),this.uFontSize=e.getUniformLocation(this.program,`uFontSize`),this.uAtlasScaleH=e.getUniformLocation(this.program,`uAtlasScaleH`),this.uBase=e.getUniformLocation(this.program,`uBase`),this.uDistRange=e.getUniformLocation(this.program,`uDistRange`),this.uOutlineWidth=e.getUniformLocation(this.program,`uOutlineWidth`),this.uLevelScale=e.getUniformLocation(this.program,`uLevelScale`),this.uLevelOffsetY=e.getUniformLocation(this.program,`uLevelOffsetY`),this.uHighlightMask=e.getUniformLocation(this.program,`uHighlightMask`),this.uHighlightDimAlpha=e.getUniformLocation(this.program,`uHighlightDimAlpha`),this.uClassic=e.getUniformLocation(this.program,`uClassic`),this.loadAtlas(C_,this.classic),this.loadAtlas(w_,this.msdf);let o=e.createBuffer();this.instanceBuf=new Ze(e,o,4096,D_),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,o),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,O_,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,O_,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}loadAtlas(e,t){let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>{let e=this.gl,r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),t.atlasTex=r,t.atlasReady=!0},n.src=e}updateStructures(e){this.lastUnits=e;let t=this.settings.structureLevel.classicFont;this.layoutClassic=t;let n=t?this.classic.glyph:this.msdf.glyph,r=0;for(let t of e.values()){if(!t.isActive||!ft.has(t.unitType)||t.level<=1)continue;let e=t.level.toString();rg(e,n,this.kernTable,this.charCodes,this.cursors);let i=t.pos%this.mapW,a=(t.pos-i)/this.mapW,o=Math.min(e.length,E_),s=this.typeToAtlasCol.get(t.unitType)??0;for(let e=0;e<o;e++){this.instanceBuf.ensureCapacity(r+1);let t=r*D_,n=this.instanceBuf.float32;n[t+0]=i,n[t+1]=a,n[t+2]=this.cursors[e],n[t+3]=this.charCodes[e],n[t+4]=s,r++}}if(this.instanceCount=r,r>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,this.instanceBuf.float32,0,r*D_)}}draw(e,t){let n=this.settings.structureLevel.classicFont;this.lastUnits!==null&&this.layoutClassic!==n&&this.updateStructures(this.lastUnits);let r=n?this.classic:this.msdf;if(!r.atlasReady||this.instanceCount===0)return;let i=this.gl,a=this.settings.structure,o=this.settings.structureLevel;i.useProgram(this.program),i.uniformMatrix3fv(this.uCamera,!1,e),i.uniform1f(this.uZoom,t),i.uniform1f(this.uIconSize,a.iconSize),i.uniform1f(this.uDotsThreshold,a.dotsZoomThreshold),i.uniform1f(this.uScaleFactor,a.iconScaleFactorZoomedOut),i.uniform1f(this.uIconGrowZoom,a.iconGrowZoom),i.uniform1f(this.uFontSize,r.fontSize),i.uniform1f(this.uAtlasScaleH,r.atlasScaleH),i.uniform1f(this.uBase,r.base),i.uniform1f(this.uDistRange,r.distanceRange),i.uniform1f(this.uOutlineWidth,o.outlineWidth),i.uniform1f(this.uLevelScale,o.scale),i.uniform1f(this.uLevelOffsetY,o.offsetY),i.uniform1i(this.uHighlightMask,this.highlightMask),i.uniform1f(this.uHighlightDimAlpha,a.highlightDimAlpha),i.uniform1i(this.uClassic,+!!n),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,r.atlasTex),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,r.metricsTex),i.bindVertexArray(this.vao),i.drawArraysInstanced(i.TRIANGLES,0,6,this.instanceCount)}setHighlightTypes(e){let t=0;if(e)for(let n of e){let e=this.typeToAtlasCol.get(n);e!==void 0&&(t|=1<<e)}this.highlightMask=t}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao),e.deleteTexture(this.classic.metricsTex),e.deleteTexture(this.msdf.metricsTex),this.classic.atlasTex&&e.deleteTexture(this.classic.atlasTex),this.msdf.atlasTex&&e.deleteTexture(this.msdf.atlasTex)}},F_=`#version 300 es
precision highp float;

// SovNation world events: one procedural animation per kind, drawn over the
// zone. Mild on purpose: tinted, soft-edged, never hiding the map.

in vec2 vLocal;

uniform float uRadius;
uniform int uKind;       // WorldEventKind
uniform float uTime;     // seconds, local clock
uniform float uWarn;     // 1 while announced, fades to 0 as it strikes
uniform float uStrike;   // seconds since it struck (< 0 before)
uniform float uFade;     // overall 0..1 (fades in on strike, out at the end)
uniform float uSeed;     // per event, so no two zones share a shape

out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

// Distance to the nearest cell edge of a jittered grid (cracks, ice plates).
float cellEdge(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = vec2(hash(i + g), hash(i + g + 17.0));
      float d = length(g + o - f);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
    }
  }
  return d2 - d1;
}

// Twinkling points: 1 near a live point of a grid of cell size 1.
float sparkles(vec2 p, float t, float density) {
  vec2 i = floor(p);
  vec2 f = fract(p) - 0.5;
  float h = hash(i);
  if (h > density) return 0.0;
  vec2 o = vec2(hash(i + 3.1), hash(i + 7.7)) - 0.5;
  float d = length(f - o * 0.6);
  float tw = 0.5 + 0.5 * sin(t * (2.0 + 4.0 * h) + h * 40.0);
  return smoothstep(0.18, 0.0, d) * tw;
}

// A zone is never a circle: its outline is a few soft lobes of noise that
// slowly swell, shrink and drift, and the space inside is warped too, so
// every ring drawn from it (edges, warnings, shock waves) wobbles like a
// cloud or a stain. 1 at the outline.
float shapeDist(vec2 v, float t) {
  vec2 seed = vec2(uSeed * 3.17, uSeed * 1.73);
  // Stretched along an axis of its own: a band, a tongue, never a disc.
  float th = uSeed * 2.4;
  mat2 rot = mat2(cos(th), sin(th), -sin(th), cos(th));
  vec2 q = rot * v;
  q.y *= 1.45;
  q = q * 0.92;
  float len = max(length(q), 1e-4);
  vec2 dir = q / len;
  float lobes = fbm(dir * 1.9 + seed + vec2(t * 0.06, -t * 0.045));
  vec2 warp = vec2(
    fbm(q * 2.2 + seed + vec2(t * 0.07, 0.0)),
    fbm(q * 2.2 - seed.yx + vec2(0.0, -t * 0.06))
  ) - 0.47;
  return length(q + warp * 0.5) / (0.6 + 0.55 * lobes);
}

void main() {
  float t = uTime;
  float r = shapeDist(vLocal, t);   // 1 at the zone's (organic) edge
  vec2 w = vLocal * uRadius;        // tiles from the centre
  float ang = atan(vLocal.y, vLocal.x);

  // Soft body: the effect frays out towards a ragged, drifting edge.
  float fray = fbm(w * 0.07 + vec2(t * 0.08, -t * 0.06) + uSeed) - 0.5;
  float disc = 1.0 - smoothstep(0.5, 1.0, r + 0.3 * fray);
  vec3 col = vec3(0.0);
  float a = 0.0;

  if (uKind == 0) {
    // Pirates: dark water, a rotating dashed blockade ring.
    float ring = smoothstep(0.04, 0.0, abs(r - 0.92));
    float dash = step(0.5, fract(ang * 6.0 / 3.14159 + t * 0.25));
    col = vec3(0.45, 0.05, 0.08);
    a = disc * 0.16 + ring * dash * 0.75;
    float rip = sin(r * 40.0 - t * 2.0) * 0.5 + 0.5;
    a += disc * rip * 0.05;
  } else if (uKind == 1) {
    // Sea storm: slate clouds, rain streaks and the odd lightning flash.
    float c = fbm(w * 0.06 + vec2(t * 0.15, t * 0.05));
    float rain = step(0.93, fract((w.x + w.y * 0.35) * 0.6 + t * 3.0 + hash(floor(w * 0.6)) ));
    float flash = step(0.985, noise(vec2(t * 2.0, 3.0))) * 0.5;
    col = mix(vec3(0.22, 0.27, 0.35), vec3(0.85, 0.9, 1.0), flash + rain * 0.3);
    a = disc * (0.28 * c + 0.12 + rain * 0.12 + flash * 0.4);
  } else if (uKind == 2) {
    // Hurricane: white spiral arms turning round a clear eye.
    float spiral = sin(ang * 3.0 + log(max(r, 0.02)) * 9.0 + t * 1.6);
    float cloud = fbm(w * 0.08 + vec2(t * 0.1));
    float arms = smoothstep(0.1, 0.9, spiral * 0.5 + 0.5) * (0.6 + 0.5 * cloud);
    float eye = smoothstep(0.06, 0.14, r);
    col = vec3(0.93, 0.95, 1.0);
    a = disc * eye * arms * 0.55;
  } else if (uKind == 3) {
    // Heatwave: warm glow with shimmering bands.
    float shimmer = sin(w.y * 0.5 + sin(w.x * 0.15 + t * 1.5) * 2.0 + t * 2.0);
    col = mix(vec3(1.0, 0.55, 0.15), vec3(1.0, 0.82, 0.35), shimmer * 0.5 + 0.5);
    a = disc * (0.16 + 0.06 * shimmer) * (1.0 - r * 0.4);
  } else if (uKind == 4) {
    // Drought: ochre with dry cracks.
    float e = cellEdge(w * 0.12);
    float crack = smoothstep(0.08, 0.0, e);
    col = mix(vec3(0.78, 0.6, 0.32), vec3(0.35, 0.22, 0.1), crack);
    a = disc * (0.16 + crack * 0.25 * (0.8 + 0.2 * sin(t)));
  } else if (uKind == 5) {
    // Flood: blue tint with drifting ripples.
    float rip = sin(length(w + vec2(sin(t * 0.3), cos(t * 0.2)) * 6.0) * 0.7 - t * 2.0);
    col = vec3(0.25, 0.5, 0.85);
    a = disc * (0.2 + 0.08 * rip);
  } else if (uKind == 6) {
    // Great cold: frost and falling snow.
    float frost = fbm(w * 0.1);
    float snow = sparkles(w * 0.35 + vec2(0.0, t * 1.2), t, 0.35);
    col = vec3(0.85, 0.93, 1.0);
    a = disc * (0.18 * frost + 0.08 + snow * 0.6);
  } else if (uKind == 7) {
    // Earthquake: brown shock rings rolling out from the epicentre.
    float wave = fract(r * 4.0 - t * 1.2);
    float ring = smoothstep(0.15, 0.0, abs(wave - 0.5)) * (1.0 - r);
    col = vec3(0.55, 0.36, 0.2);
    a = disc * (0.08 + ring * 0.45);
  } else if (uKind == 8) {
    // Volcano: grey ash drifting east, a red glow at the vent.
    float ash = fbm(w * 0.05 - vec2(t * 0.25, t * 0.05));
    float glow = smoothstep(0.18, 0.0, r);
    col = mix(vec3(0.35, 0.33, 0.33), vec3(1.0, 0.3, 0.05), glow);
    a = disc * (0.45 * ash + 0.12) + glow * 0.6;
  } else if (uKind == 9) {
    // Forest fire: flickering flames and embers.
    float f = fbm(w * 0.15 + vec2(0.0, -t * 1.4));
    float ember = sparkles(w * 0.5 + vec2(0.0, -t * 2.0), t * 3.0, 0.25);
    col = mix(vec3(0.9, 0.2, 0.05), vec3(1.0, 0.75, 0.2), f);
    a = disc * (smoothstep(0.45, 0.8, f) * 0.5 + 0.08 + ember * 0.6);
  } else if (uKind == 10 || uKind == 18) {
    // Resource boom / new deposit: gold sparkles and a soft gold ring.
    float s = sparkles(w * 0.3, t, 0.3);
    float ring = smoothstep(0.05, 0.0, abs(r - 0.9 - 0.03 * sin(t * 2.0)));
    col = uKind == 10 ? vec3(1.0, 0.82, 0.35) : vec3(0.6, 0.95, 0.55);
    a = disc * (0.12 + s * 0.8) + ring * 0.5;
  } else if (uKind == 12) {
    // Epidemic: sickly green blobs pulsing.
    float b = fbm(w * 0.09 + vec2(t * 0.1, -t * 0.08));
    float pulse = 0.5 + 0.5 * sin(t * 1.3);
    col = vec3(0.45, 0.75, 0.25);
    a = disc * smoothstep(0.45, 0.75, b) * (0.25 + 0.15 * pulse);
  } else if (uKind == 13) {
    // Port strike: a slow mauve dashed cordon.
    float ring = smoothstep(0.035, 0.0, abs(r - 0.93));
    float dash = step(0.5, fract(ang * 10.0 / 3.14159));
    float pulse = 0.6 + 0.4 * sin(t * 1.5);
    col = vec3(0.6, 0.35, 0.9);
    a = disc * 0.08 + ring * dash * pulse * 0.8;
  } else if (uKind == 14) {
    // Tsunami: big waves rolling outward.
    float wave = fract(r * 2.5 - t * 0.7);
    float crest = smoothstep(0.2, 0.0, abs(wave - 0.5));
    col = mix(vec3(0.15, 0.4, 0.7), vec3(0.9, 0.97, 1.0), crest);
    a = disc * (0.12 + crest * 0.45);
  } else if (uKind == 15) {
    // Sandstorm: sand streaming west to east.
    float s = fbm(vec2(w.x * 0.04 - t * 0.9, w.y * 0.16));
    col = vec3(0.86, 0.7, 0.42);
    a = disc * (0.2 + smoothstep(0.35, 0.8, s) * 0.45);
  } else if (uKind == 16) {
    // Sea ice: white plates with dark seams.
    float e = cellEdge(w * 0.1 + vec2(t * 0.02, 0.0));
    float seam = smoothstep(0.06, 0.0, e);
    col = mix(vec3(0.92, 0.97, 1.0), vec3(0.4, 0.55, 0.7), seam);
    a = disc * (0.35 - seam * 0.15);
  } else if (uKind == 17) {
    // Coup: a red pulse beating at the capital of the revolt.
    float beat = pow(0.5 + 0.5 * sin(t * 3.0), 4.0);
    float ring = smoothstep(0.06, 0.0, abs(r - fract(t * 0.6)));
    col = vec3(0.85, 0.1, 0.15);
    a = disc * (0.12 + beat * 0.15) + ring * disc * 0.4;
  } else if (uKind == 19) {
    // Locusts: a dark swarm moving in waves.
    vec2 q = w * 0.45 + vec2(sin(t * 0.7) * 4.0 + t * 1.5, cos(t * 0.5) * 3.0);
    float swarm = sparkles(q, t * 6.0, 0.55) * smoothstep(0.3, 0.7, fbm(w * 0.05 + t * 0.1));
    col = vec3(0.25, 0.22, 0.08);
    float cloud = smoothstep(0.4, 0.7, fbm(w * 0.06 + vec2(t * 0.2, 0.0)));
    a = disc * (0.12 + cloud * 0.3 + swarm * 0.6);
  }

  // Strong enough to be noticed at a glance: boost the pattern, add a soft
  // tinted veil and a rim in the event's colour so the zone always reads.
  // No stamped outline: a faint, broken glow where the edge frays.
  float rim = smoothstep(0.14, 0.0, abs(r + 0.3 * fray - 0.9)) *
    smoothstep(0.35, 0.75, fbm(w * 0.12 - vec2(t * 0.15, 0.0) + uSeed));
  a = min(a * 1.8, 0.75) + disc * 0.07 + rim * 0.3;
  a *= uFade;

  // Announced: a gold ring closing in on the zone, beating.
  if (uWarn > 0.0) {
    float closing = 1.0 + 0.25 * fract(-t * 0.8);
    float ring = smoothstep(0.035, 0.0, abs(r - closing)) * (2.0 - closing) ;
    float edge = smoothstep(0.03, 0.0, abs(r - 1.0)) * (0.5 + 0.5 * sin(t * 6.0));
    col = mix(col, vec3(0.84, 0.7, 0.42), uWarn);
    a = max(a, uWarn * (ring * 0.7 + edge * 0.6));
  }

  // The strike: one shockwave rolling past the edge.
  if (uStrike >= 0.0 && uStrike < 1.2) {
    float front = uStrike / 0.9;
    float shock = smoothstep(0.06, 0.0, abs(r - front)) * (1.0 - uStrike / 1.2);
    col = mix(col, vec3(1.0, 0.95, 0.85), shock);
    a = max(a, shock * 0.8);
  }

  if (a < 0.003) discard;
  fragColor = vec4(col, min(a, 0.85));
}
`,I_=`#version 300 es
precision highp float;

// Unit quad [0,1]
layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec2 uCenter;   // tile coords of the centre
uniform float uRadius;  // tiles

out vec2 vLocal; // [-1.6, +1.6]: room for the organic outline's lobes

void main() {
  vLocal = (aPos * 2.0 - 1.0) * 1.6;
  vec2 worldPos = uCenter + 0.5 + vLocal * uRadius;
  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,L_=1.5,R_=class{constructor(e){this.events=[],this.gl=e,this.program=z(e,I_,F_,`WorldEventPass`);let t=t=>e.getUniformLocation(this.program,t);this.uCamera=t(`uCamera`),this.uCenter=t(`uCenter`),this.uRadius=t(`uRadius`),this.uKind=t(`uKind`),this.uTime=t(`uTime`),this.uWarn=t(`uWarn`),this.uStrike=t(`uStrike`),this.uFade=t(`uFade`),this.uSeed=t(`uSeed`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}setEvents(e){this.events=e}draw(e){if(this.events.length===0)return;let t=this.gl,n=performance.now();t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.bindVertexArray(this.vao);for(let e of this.events){if(e.radius<=0)continue;let r=(n-e.warnedAt)/1e3,i=e.struckAt===null?-1:(n-e.struckAt)/1e3,a=e.endedAt===null?-1:(n-e.endedAt)/1e3;if(a>L_)continue;let o=e.struckAt===null?Math.min(1,r/.6):Math.max(0,1-i/.6),s=i<0?0:Math.min(1,i/L_);a>=0&&(s*=Math.max(0,1-a/L_)),t.uniform2f(this.uCenter,e.x,e.y),t.uniform1f(this.uRadius,e.radius),t.uniform1i(this.uKind,e.kind),t.uniform1f(this.uTime,r+e.id*7.3),t.uniform1f(this.uWarn,o),t.uniform1f(this.uStrike,i),t.uniform1f(this.uFade,s),t.uniform1f(this.uSeed,e.id*.618%17),t.drawArrays(t.TRIANGLES,0,6)}}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},z_=`#version 300 es
precision highp float;

uniform sampler2D uAtlas;
uniform float uDistRange;

in vec2 vUV;
flat in float vAlpha;
flat in vec3 vColor;
flat in float vOutlineWidth;
out vec4 fragColor;

float median(float r, float g, float b) {
  return max(min(r, g), min(max(r, g), b));
}

void main() {
  if (vAlpha <= 0.0) discard;

  vec3 msd = texture(uAtlas, vUV).rgb;
  float sd = median(msd.r, msd.g, msd.b);

  vec2 unitRange = uDistRange / vec2(textureSize(uAtlas, 0));
  vec2 screenTexSize = 1.0 / fwidth(vUV);
  float screenPxRange = max(0.5 * dot(unitRange, screenTexSize), 1.0);

  float screenPxDist = screenPxRange * (sd - 0.5);
  float fillAlpha = clamp(screenPxDist + 0.5, 0.0, 1.0);

  // Colored text with dark outline
  float maxOutline = max(screenPxRange * 0.5 - 1.0, 0.0);
  float effectiveOutline = min(vOutlineWidth, maxOutline);
  float outlineDist = screenPxDist + effectiveOutline;
  float outlineAlpha = clamp(outlineDist + 0.5, 0.0, 1.0);

  // Soft dark halo extending past the hard outline — easier to read over
  // busy terrain. Uses whatever SDF range is left after the hard outline so
  // it can always fade fully to zero before hitting the SDF saturation
  // boundary (otherwise the glow clips at the glyph quad and looks square).
  // Quadratic falloff for a true glow shape — brightest right next to the
  // text, smoothly thinning to nothing.
  float glowExtent = max(screenPxRange * 0.5 - effectiveOutline - 0.5, 0.0);
  float glowT =
    clamp((outlineDist + glowExtent) / max(glowExtent, 0.0001), 0.0, 1.0);
  float glowAlpha = glowExtent > 0.0 ? glowT * glowT * 0.75 : 0.0;

  vec3 color = mix(vec3(0.0), vColor, fillAlpha);
  fragColor = vec4(color, max(outlineAlpha, glowAlpha) * vAlpha);
}
`,B_=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

// Per-instance: worldX, worldY, cursorX, charCode
layout(location = 1) in vec4 aInst;
// Per-instance: alpha, colorR, colorG, colorB
layout(location = 2) in vec4 aStyle;
// Per-instance: scale, outlineWidth
layout(location = 3) in vec2 aScaleOutline;

uniform sampler2D uGlyphMetrics;  // CHAR_RANGE x 2, RGBA32F

uniform mat3  uCamera;
uniform float uFontSize;
uniform float uAtlasScaleH;
uniform float uBase;
uniform float uZoom;
uniform float uMinScreenScale;  // minimum world-scale factor when zoomed out

out vec2 vUV;
flat out float vAlpha;
flat out vec3 vColor;
flat out float vOutlineWidth;

void main() {
  float worldX  = aInst.x;
  float worldY  = aInst.y;
  float cursorX = aInst.z;
  int charCode  = int(aInst.w);

  if (charCode == 0 || aStyle.x <= 0.0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vAlpha = 0.0;
    vColor = vec3(1.0);
    vOutlineWidth = 0.0;
    return;
  }

  // Per-instance scale (world units per font em).
  // Zoom-aware minimum: ensure popups don't shrink below minScreenScale when
  // zoomed out.  effectiveScale = max(scale, minScreenScale / zoom) so that
  // at low zoom the popup grows in world-space to maintain a minimum screen
  // footprint.
  float effectiveScale = max(aScaleOutline.x, uMinScreenScale / uZoom);
  float worldScale = effectiveScale / uFontSize;

  // Glyph metrics from data texture
  vec4 m0 = texelFetch(uGlyphMetrics, ivec2(charCode, 0), 0);
  vec4 m1 = texelFetch(uGlyphMetrics, ivec2(charCode, 1), 0);

  float glyphW = m0.w;
  float glyphH = m1.x;
  float u0 = m1.y;
  float v0 = m1.z;
  float u1 = m1.w;
  float v1 = v0 + glyphH / uAtlasScaleH;

  if (glyphW <= 0.0 || glyphH <= 0.0) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vAlpha = 0.0;
    vColor = vec3(1.0);
    vOutlineWidth = 0.0;
    return;
  }

  vec2 center = vec2(worldX + 0.5, worldY + 0.5);
  float baselineY = -uBase * 0.5;

  vec2 glyphOrigin = vec2(
    cursorX + m0.y,
    baselineY + m0.z
  ) * worldScale;

  vec2 glyphSize = vec2(glyphW, glyphH) * worldScale;

  vec2 worldPos = center + glyphOrigin + aPos * glyphSize;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  vUV = vec2(mix(u0, u1, aPos.x), mix(v0, v1, aPos.y));
  vAlpha = aStyle.x;
  vColor = aStyle.yzw;
  vOutlineWidth = aScaleOutline.y;
}
`,V_=M(`atlases/msdf-atlas.png`),H_=10,U_=H_*4,W_=2500,G_=8,K_=6,q_=2,J_=1.4,Y_=17,X_=1.2;function Z_(e){return e>=1e6?(e/1e6).toFixed(1)+`M`:e>=1e3?(e/1e3).toFixed(1)+`K`:e.toString()}var Q_=class{now(){return this.timeFn()}constructor(e,t,n){this.config=n,this.maxInstances=512,this.instanceCount=0,this.atlasTex=null,this.atlasReady=!1,this.charCodes=new Uint8Array(32),this.cursors=new Float32Array(32),this.active=[],this.ghostCostLabel=null,this.attackTroopLabels=[],this.mapW=0,this.timeFn=()=>performance.now(),this.gl=e,this.settings=t;let r=kh();this.glyph=Ah(r.chars),this.kernTable=new Int8Array(384*384),this.distanceRange=r.distanceRange,this.fontSize=r.fontSize,this.atlasScaleH=r.scaleH,this.base=r.base,this.program=z(e,B_,z_,`WorldTextPass`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),0),e.uniform1i(e.getUniformLocation(this.program,`uGlyphMetrics`),1),e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),this.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uAtlasScaleH`),this.atlasScaleH),e.uniform1f(e.getUniformLocation(this.program,`uBase`),this.base),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uMinScreenScale=e.getUniformLocation(this.program,`uMinScreenScale`),this.uDistRange=e.getUniformLocation(this.program,`uDistRange`),this.glyphMetricsTex=Nh(e,r),this.loadAtlas(),this.instanceData=new Float32Array(this.maxInstances*H_),this.instanceBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf),e.bufferData(e.ARRAY_BUFFER,this.instanceData.byteLength,e.DYNAMIC_DRAW),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,U_,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,U_,16),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,2,e.FLOAT,!1,U_,32),e.vertexAttribDivisor(3,1),e.bindVertexArray(null)}loadAtlas(){let e=new Image;e.crossOrigin=`anonymous`,e.onload=()=>{let t=this.gl,n=t.createTexture();t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),this.atlasTex=n,this.atlasReady=!0},e.src=V_}setMapWidth(e){this.mapW=e}applyConquestEvents(e){let t=this.now();for(let n of e){let e=t-(n.tickAge??0)*this.config.msPerTick();t-e>=W_||this.active.push({x:n.x,y:n.y+G_,text:`+ `+Z_(n.gold),startMs:e,lifetimeMs:W_,riseSpeed:0,colorR:1,colorG:1,colorB:1,scale:K_,outlineWidth:q_})}}applyBonusEvents(e){if(this.mapW===0)return;let t=this.now(),n=this.settings.bonusPopup;for(let r of e){if(r.gold===0)continue;let e=r.tile%this.mapW,i=Math.floor(r.tile/this.mapW),a=r.gold>=0?`+`:`-`;this.active.push({x:e,y:i+n.yOffset,text:a+` `+Z_(Math.abs(r.gold)),startMs:t,lifetimeMs:n.lifetimeMs,riseSpeed:n.riseSpeed,colorR:n.colorR,colorG:n.colorG,colorB:n.colorB,scale:n.scale,outlineWidth:n.outlineWidth})}}setGhostCostLabel(e){if(e===null){this.ghostCostLabel=null;return}let t=1,n=1,r=1;e.canAfford?e.canPlace||(t=.6,n=.6,r=.6):(n=.3,r=.3),this.ghostCostLabel={x:e.tileX,y:e.tileY,text:e.cost>0?Je(e.cost):``,topText:e.topText,colorR:t,colorG:n,colorB:r}}setAttackTroopLabels(e){this.attackTroopLabels=e}tick(e,t){if(this.active.length===0&&this.ghostCostLabel===null&&this.attackTroopLabels.length===0){this.instanceCount=0;return}let n=this.now();for(let e=this.active.length-1;e>=0;e--)n-this.active[e].startMs>=this.active[e].lifetimeMs&&(this.active[e]=this.active[this.active.length-1],this.active.pop());this.rebuildInstances(n,e,t)}rebuildInstances(e,t,n){let r=0,i=et();for(let t of this.active){let i=e-t.startMs,a=Math.max(0,1-i/t.lifetimeMs);if(a<=0)continue;let o=t.riseSpeed>0?t.y-i/1e3*t.riseSpeed:t.y;if(n){let e=(t.text.length*.6+.5)*t.scale,r=t.scale;if(t.x+e<n.minX||t.x-e>n.maxX||o+r<n.minY||o-r>n.maxY)continue}rg(t.text,this.glyph,this.kernTable,this.charCodes,this.cursors);let s=Math.min(t.text.length,32);for(let e=0;e<s;e++){if(this.charCodes[e]===0)continue;r>=this.maxInstances&&this.growBuffer();let n=r*H_;this.instanceData[n+0]=t.x,this.instanceData[n+1]=o,this.instanceData[n+2]=this.cursors[e],this.instanceData[n+3]=this.charCodes[e],this.instanceData[n+4]=a,this.instanceData[n+5]=t.colorR,this.instanceData[n+6]=t.colorG,this.instanceData[n+7]=t.colorB,this.instanceData[n+8]=t.scale,this.instanceData[n+9]=t.outlineWidth,r++}}let a=Y_*i/Math.max(t,1e-4);for(let e of this.attackTroopLabels){if(n){let t=(e.text.length*.6+.5)*a,r=a;if(e.x+t<n.minX||e.x-t>n.maxX||e.y+r<n.minY||e.y-r>n.maxY)continue}rg(e.text,this.glyph,this.kernTable,this.charCodes,this.cursors);let t=Math.min(e.text.length,32);for(let n=0;n<t;n++){if(this.charCodes[n]===0)continue;r>=this.maxInstances&&this.growBuffer();let t=r*H_;this.instanceData[t+0]=e.x,this.instanceData[t+1]=e.y,this.instanceData[t+2]=this.cursors[n],this.instanceData[t+3]=this.charCodes[n],this.instanceData[t+4]=1,this.instanceData[t+5]=e.colorR,this.instanceData[t+6]=e.colorG,this.instanceData[t+7]=e.colorB,this.instanceData[t+8]=a,this.instanceData[t+9]=X_,r++}}let o=this.ghostCostLabel;if(o){let e=1/Math.max(t,1e-4),a=this.settings.ghostCost.screenScale*i*e,s=o.y+this.settings.ghostCost.screenYOffset*i*e,c=(Math.max(o.text.length,o.topText?.length??0)*.6+.5)*a,l=a;if(!n||o.x+c>=n.minX&&o.x-c<=n.maxX&&s+l>=n.minY&&s-l<=n.maxY){if(o.topText){let t=o.y-30*i*e;rg(o.topText,this.glyph,this.kernTable,this.charCodes,this.cursors);let n=Math.min(o.topText.length,32);for(let e=0;e<n;e++){if(this.charCodes[e]===0)continue;r>=this.maxInstances&&this.growBuffer();let n=r*H_;this.instanceData[n+0]=o.x,this.instanceData[n+1]=t,this.instanceData[n+2]=this.cursors[e],this.instanceData[n+3]=this.charCodes[e],this.instanceData[n+4]=1,this.instanceData[n+5]=o.colorR,this.instanceData[n+6]=o.colorG,this.instanceData[n+7]=o.colorB,this.instanceData[n+8]=a,this.instanceData[n+9]=J_,r++}}if(o.text){rg(o.text,this.glyph,this.kernTable,this.charCodes,this.cursors);let e=Math.min(o.text.length,32);for(let t=0;t<e;t++){if(this.charCodes[t]===0)continue;r>=this.maxInstances&&this.growBuffer();let e=r*H_;this.instanceData[e+0]=o.x,this.instanceData[e+1]=s,this.instanceData[e+2]=this.cursors[t],this.instanceData[e+3]=this.charCodes[t],this.instanceData[e+4]=1,this.instanceData[e+5]=o.colorR,this.instanceData[e+6]=o.colorG,this.instanceData[e+7]=o.colorB,this.instanceData[e+8]=a,this.instanceData[e+9]=J_,r++}}}}this.instanceCount=r}growBuffer(){this.maxInstances*=2;let e=new Float32Array(this.maxInstances*H_);e.set(this.instanceData),this.instanceData=e;let t=this.gl;t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf),t.bufferData(t.ARRAY_BUFFER,this.instanceData.byteLength,t.DYNAMIC_DRAW)}draw(e,t){if(!this.atlasReady||this.instanceCount===0||t<this.settings.bonusPopup.cullZoom)return;let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform1f(this.uZoom,t);let r=et();n.uniform1f(this.uMinScreenScale,this.settings.bonusPopup.minScreenScale*r),n.uniform1f(this.uDistRange,this.distanceRange),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.atlasTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.glyphMetricsTex),n.bindBuffer(n.ARRAY_BUFFER,this.instanceBuf),n.bufferSubData(n.ARRAY_BUFFER,0,this.instanceData,0,this.instanceCount*H_),n.bindVertexArray(this.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,this.instanceCount)}setTimeFn(e){this.timeFn=e}clear(){this.active.length=0,this.attackTroopLabels=[],this.instanceCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteBuffer(this.instanceBuf),e.deleteVertexArray(this.vao),e.deleteTexture(this.glyphMetricsTex),this.atlasTex&&e.deleteTexture(this.atlasTex)}},$_=0,ev=1,tv=2,nv=Xe(),rv=2,iv=class{constructor(e,t){this.settings=t,this.cpuData=new Uint8Array(nv*rv*4),this.dirty=!1,this.localPlayerID=0,this.relationData=null,this.relationSize=0,this.gl=e,this.rebuild(),this.tex=L(e,{width:nv,height:rv,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:this.cpuData,filter:e.NEAREST}),this.dirty=!1}getTexture(){return this.tex}setLocalPlayer(e){e!==this.localPlayerID&&(this.localPlayerID=e,this.rebuild())}updateRelations(e,t){this.relationData=e,this.relationSize=t,this.rebuild()}flush(){if(!this.dirty)return;let e=this.gl;e.bindTexture(e.TEXTURE_2D,this.tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,nv,rv,e.RGBA,e.UNSIGNED_BYTE,this.cpuData),this.dirty=!1}rebuild(){let e=this.cpuData,t=this.localPlayerID,n=this.relationData,r=this.relationSize,i=this.settings.affiliation,a=e=>Math.round(e*255),o=a(i.selfR),s=a(i.selfG),c=a(i.selfB),l=a(i.allyR),u=a(i.allyG),d=a(i.allyB),f=a(i.neutralR),p=a(i.neutralG),m=a(i.neutralB),h=a(i.enemyR),g=a(i.enemyG),_=a(i.enemyB);for(let i=0;i<nv;i++){let a=$_;n&&t>0&&i>0&&i<r&&t<r&&(a=n[t*r+i]);let v=i>0&&i===t,y=i*4;i===0?(e[y]=0,e[y+1]=0,e[y+2]=0,e[y+3]=0):v?(e[y]=o,e[y+1]=s,e[y+2]=c,e[y+3]=255):a===ev?(e[y]=l,e[y+1]=u,e[y+2]=d,e[y+3]=255):a===tv?(e[y]=h,e[y+1]=g,e[y+2]=_,e[y+3]=255):(e[y]=f,e[y+1]=p,e[y+2]=m,e[y+3]=255);let b=(nv+i)*4;i===0?(e[b]=0,e[b+1]=0,e[b+2]=0,e[b+3]=0):v?(e[b]=o,e[b+1]=s,e[b+2]=c,e[b+3]=255):a===ev?(e[b]=l,e[b+1]=u,e[b+2]=d,e[b+3]=255):(e[b]=h,e[b+1]=g,e[b+2]=_,e[b+3]=255)}this.dirty=!0}dispose(){this.gl.deleteTexture(this.tex)}};function av(e,t,n,r,i){return{tileTex:L(e,{width:t,height:n,internalFormat:e.R16UI,format:e.RED_INTEGER,type:e.UNSIGNED_SHORT,data:null,filter:e.NEAREST}),trailTex:L(e,{width:t,height:n,internalFormat:e.R16UI,format:e.RED_INTEGER,type:e.UNSIGNED_SHORT,data:null,filter:e.NEAREST}),paletteTex:r,borderTex:i,heatTexA:L(e,{width:t,height:n,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),heatTexB:L(e,{width:t,height:n,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST})}}function ov(e,t){e.deleteTexture(t.tileTex),e.deleteTexture(t.trailTex),e.deleteTexture(t.heatTexA),e.deleteTexture(t.heatTexB)}var sv=`#version 300 es
precision highp float;
precision highp usampler2D;
uniform sampler2D uHeatTex;
uniform usampler2D uTileTex;
uniform usampler2D uPrevTileTex;
uniform vec2 uMapSize;
uniform float uDecay;
out vec4 fragColor;
void main() {
  ivec2 tc = ivec2(gl_FragCoord.xy);
  if (tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y)) discard;

  float heat = texelFetch(uHeatTex, tc, 0).r;
  uint curr = texelFetch(uTileTex, tc, 0).r;
  uint prev = texelFetch(uPrevTileTex, tc, 0).r;

  bool wasFallout = (prev & (1u << FALLOUT_BIT)) != 0u;
  bool isFallout  = (curr & (1u << FALLOUT_BIT)) != 0u;

  if (isFallout && !wasFallout) {
    heat = 1.0;
  } else if (!isFallout && wasFallout) {
    heat = 0.0;
  } else {
    heat = max(0.0, heat - uDecay / 255.0);
  }

  fragColor = vec4(heat, 0.0, 0.0, 1.0);
}
`,cv=class{constructor(e,t,n,r,i,a,o){this.heatCurrent=0,this.needsPrevTileCopy=!0,this.pendingDecay=0,this.heatActive=!1,this.decayAccumulated=0,this.gl=e,this.settings=o,this.mapW=t,this.mapH=n,this.tileTex=r,this.heatTexA=i,this.heatTexB=a,this.heatFboA=this.createFboFor(i),this.heatFboB=this.createFboFor(a),this.prevTileTex=L(e,{width:t,height:n,internalFormat:e.R16UI,format:e.RED_INTEGER,type:e.UNSIGNED_SHORT,data:null,filter:e.NEAREST}),this.prevTileFbo=this.createFboFor(this.prevTileTex),this.tileTexReadFbo=this.createFboFor(r),this.decayProg=z(e,nm,R(sv,I),`HeatManager`),this.uDecayMapSize=e.getUniformLocation(this.decayProg,`uMapSize`),this.uDecayAmount=e.getUniformLocation(this.decayProg,`uDecay`),e.useProgram(this.decayProg),e.uniform1i(e.getUniformLocation(this.decayProg,`uHeatTex`),0),e.uniform1i(e.getUniformLocation(this.decayProg,`uTileTex`),1),e.uniform1i(e.getUniformLocation(this.decayProg,`uPrevTileTex`),2),this.quadVao=st(e)}createFboFor(e){let t=this.gl,n=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,n),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0),t.bindFramebuffer(t.FRAMEBUFFER,null),n}get heatReadTex(){return this.heatCurrent===0?this.heatTexA:this.heatTexB}get heatWriteFbo(){return this.heatCurrent===0?this.heatFboB:this.heatFboA}swapHeat(){this.heatCurrent=1-this.heatCurrent}getHeatTex(){return this.heatReadTex}get isHeatActive(){return this.heatActive}updateHeat(){let e=this.gl,t=this.mapW,n=this.mapH;if(this.needsPrevTileCopy){this.blitTileToPrev(),this.needsPrevTileCopy=!1,e.bindFramebuffer(e.FRAMEBUFFER,null);return}if(!this.heatActive){this.pendingDecay=0;return}e.bindFramebuffer(e.FRAMEBUFFER,this.heatWriteFbo),e.viewport(0,0,t,n),e.disable(e.BLEND),e.useProgram(this.decayProg),e.uniform2f(this.uDecayMapSize,t,n),e.uniform1f(this.uDecayAmount,this.pendingDecay),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.heatReadTex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.tileTex),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,this.prevTileTex),e.bindVertexArray(this.quadVao),e.drawArrays(e.TRIANGLES,0,6),this.swapHeat(),this.decayAccumulated+=this.pendingDecay,this.decayAccumulated>=255&&(this.heatActive=!1),this.pendingDecay=0,this.blitTileToPrev(),e.bindFramebuffer(e.FRAMEBUFFER,null)}blitTileToPrev(){let e=this.gl;e.bindFramebuffer(e.READ_FRAMEBUFFER,this.tileTexReadFbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,this.prevTileFbo),e.blitFramebuffer(0,0,this.mapW,this.mapH,0,0,this.mapW,this.mapH,e.COLOR_BUFFER_BIT,e.NEAREST)}decayHeat(){this.pendingDecay+=this.settings.falloutBloom.heatDecayPerTick}activate(){this.heatActive=!0,this.decayAccumulated=0}dispose(){let e=this.gl;e.deleteProgram(this.decayProg),e.deleteFramebuffer(this.heatFboA),e.deleteFramebuffer(this.heatFboB),e.deleteFramebuffer(this.prevTileFbo),e.deleteFramebuffer(this.tileTexReadFbo),e.deleteTexture(this.prevTileTex),e.deleteVertexArray(this.quadVao)}},lv=new Set([`Missile Silo`,`SAM Launcher`,`City`,`Atom Bomb`,`Hydrogen Bomb`]),uv=new Set([`SAM Launcher`,`Atom Bomb`,`Hydrogen Bomb`]),dv=`renderer:grid_view_enabled`,fv=class{constructor(e,t,n,r,i,a,o=requestAnimationFrame.bind(window),s=cancelAnimationFrame.bind(window)){this.inSpawnPhase=!1,this.mapLayerPasses=new Map,this.terrainBytesTex=null,this.storedLayers=[],this.storedLayerImages=new Map,this.animId=null,this.frameTick=0,this.mapW=0,this.mapH=0,this.lastUnits=new Map,this.lastStructures=new Map,this.localPlayerID=0,this.playerTeams=new Map,this.altView=!1,this.gridView=!1,this.samGhostVisible=!1,this.samHighlightVisible=!1,this.selectedUnitIds=[],this.selectionBoxEntries=[],this.textBoundsScratch={minX:0,minY:0,maxX:0,maxY:0},this.renderLoop=()=>{this.draw(),this.animId=this.raf(this.renderLoop)},this.dayNightMode=os(),this.sunTick=0,this.sunTickAt=performance.now(),this.onDayNight=e=>{this.dayNightMode=e.detail},this.canvas=e,this.settings=a,this.raf=o,this.caf=s;let c=ut(e,{alpha:!1,antialias:!1,powerPreference:`high-performance`});if(c.gl===null)throw new Qe(c.status,c.renderer,c.statusMessage);this.glLimited=c.status===`limited`?{renderer:c.renderer,maxTextureSize:c.maxTextureSize}:null;let l=c.gl;this.gl=l,this.gpu={renderer:c.renderer,maxTextureSize:Number(l.getParameter(l.MAX_TEXTURE_SIZE)),memory:Lt(l)},l.pixelStorei(l.UNPACK_ALIGNMENT,1),l.getExtension(`EXT_color_buffer_float`)||console.warn(`EXT_color_buffer_float not available — palette may fail`);let u=t.mapWidth,d=t.mapHeight;this.mapW=u,this.mapH=d,this.camera=new _t(u,d);let f=n();this.terrainPass=new Pt(l,n,f,u,d,{backgroundColor:B(this.settings.terrain.backgroundColor)??void 0,oceanColor:B(this.settings.terrain.oceanColor)??void 0,sandColor:B(this.settings.terrain.sandColor)??void 0,plainsColor:B(this.settings.terrain.plainsColor)??void 0,highlandColor:B(this.settings.terrain.highlandColor)??void 0,mountainColor:B(this.settings.terrain.mountainColor)??void 0}),this.terrainBytesTex=L(l,{width:u,height:d,internalFormat:l.R8UI,format:l.RED_INTEGER,type:l.UNSIGNED_BYTE,data:f,filter:l.NEAREST}),this.paletteData=r;let p=Xe();this.paletteTex=L(l,{width:p,height:2,internalFormat:l.RGBA32F,format:l.RGBA,type:l.FLOAT,data:r,filter:l.NEAREST}),this.effectTex=L(l,{width:p,height:48,internalFormat:l.RGBA32F,format:l.RGBA,type:l.FLOAT,data:new Float32Array(p*48*4),filter:l.NEAREST}),this.patternMetaTex=L(l,{width:p,height:1,internalFormat:l.RGBA32F,format:l.RGBA,type:l.FLOAT,data:new Float32Array(p*4),filter:l.NEAREST}),this.patternDataTex=L(l,{width:1024,height:p,internalFormat:l.R8UI,format:l.RED_INTEGER,type:l.UNSIGNED_BYTE,data:new Uint8Array(p*1024),filter:l.NEAREST}),this.skinLayerCpu=new Uint8Array(p),this.skinLayerTex=L(l,{width:p,height:1,internalFormat:l.R8UI,format:l.RED_INTEGER,type:l.UNSIGNED_BYTE,data:this.skinLayerCpu,filter:l.NEAREST}),this.skinAnchorCpu=new Uint16Array(p*2),this.skinAnchorTex=L(l,{width:p,height:1,internalFormat:l.RG16UI,format:l.RG_INTEGER,type:l.UNSIGNED_SHORT,data:this.skinAnchorCpu,filter:l.NEAREST}),this.skinAtlas=new Xt(l,[],()=>{}),this.res=av(l,u,d,this.paletteTex,null),this.borderPass=new cm(l,u,d,this.res.tileTex,this.settings),this.res.borderTex=this.borderPass.getBorderTex(),this.coastalWallPass=new Cm(l,()=>this.terrainPass.texture(),this.res.tileTex),this.builtLandPass=new bm(l,this.res.tileTex),this.armyTintPass=new Jp(l,this.res.tileTex,u,d),this.globePass=new _h(l,u,d),this.defenseCoveragePass=new Um(l,u,d,this.res.tileTex,this.settings),this.heatManager=new cv(l,u,d,this.res.tileTex,this.res.heatTexA,this.res.heatTexB,this.settings),this.territoryPass=new Bt(l,u,d,this.res.tileTex,this.paletteTex,this.patternMetaTex,this.patternDataTex,this.skinAtlas.texture,this.skinLayerTex,this.skinAnchorTex,this.settings),this.territoryPass.setBorderPatchConsumer((e,t,n,r)=>{this.borderPass.patchTile(e,t,n,r),this.defenseCoveragePass.markTileDirty(e,t)}),this.territoryPass.setDefenseCoverageTex(this.defenseCoveragePass.getCoverageTex()),this.territoryPass.setBorderTex(this.res.borderTex),this.spawnOverlayPass=new b_(l,u,d,this.res.tileTex,this.settings.spawnOverlay),this.smallPlayerGlowPass=new d_(l,u,d,this.res.tileTex,this.settings.smallPlayerGlow),this.trailPass=new Wt(l,u,d,this.res.trailTex,this.paletteTex,this.effectTex,this.settings),this.spiralRibbonPass=new St(l,this.settings),this.borderStampPass=new dm(l,u,d,this.res.tileTex,this.paletteTex,this.res.borderTex,this.settings),this.borderStampPass.setDefenseCoverageTex(this.defenseCoveragePass.getCoverageTex()),this.bloomPass=new Ym(l,u,d,this.res.tileTex,this.heatManager,this.settings),this.pointLightPass=new Ig(l,t,r,this.settings,i),this.falloutLightPass=new $m(l,u,d,this.res.tileTex,this.heatManager,this.settings),this.lightmapPass=new vh(l,u,d,this.pointLightPass,this.falloutLightPass,this.settings),this.nightCompositePass=new hg(l,this.settings),window.addEventListener(`sov-day-night`,this.onDayNight),this.railroadPass=new en(l,u,d,this.res.tileTex,this.paletteTex,this.effectTex,this.terrainBytesTex,this.settings),this.rangeCirclePass=new zg(l,this.settings),this.worldEventPass=new R_(l),this.regionHighlightPass=new Hg(l),this.frontHoverPass=new Hg(l),this.samRadiusPass=new n_(l,u,this.settings),this.samRadiusPass.setPaletteData(r),this.crosshairPass=new Rm(l),this.structurePass=new Mt(l,t,this.paletteTex,this.effectTex,this.settings),this.structureLevelPass=new P_(l,t,this.settings),this.unitPass=new At(l,t,this.paletteTex,this.effectTex,this.settings,i),this.namePass=new fg(l,t,r,this.settings,i),this.fxPass=new Tt(l,t,this.settings,i),this.fx3dPass=new lh(l,u),this.msPerTick=typeof i.msPerTick==`function`?i.msPerTick():100,this.barPass=new em(l,t,this.settings,i),this.worldTextPass=new Q_(l,this.settings,i),this.worldTextPass.setMapWidth(this.mapW),this.selectionBoxPass=new o_(l),this.moveIndicatorPass=new wh(l,this.settings),this.nukeTrajectoryPass=new Dg(l,this.settings),this.nukeTelegraphPass=new yg(l,this.settings);let m=l.createTexture();l.bindTexture(l.TEXTURE_2D,m),l.texImage2D(l.TEXTURE_2D,0,l.RGBA8,1,1,0,l.RGBA,l.UNSIGNED_BYTE,null),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE);let h=l.createFramebuffer();l.bindFramebuffer(l.FRAMEBUFFER,h),l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,m,0),l.bindFramebuffer(l.FRAMEBUFFER,null),this.sceneTarget={fbo:h,tex:m,w:1,h:1},this.affiliationPalette=new iv(l,this.settings);let g=this.affiliationPalette.getTexture();this.borderStampPass.setAffiliationTex(g),this.territoryPass.setAffiliationTex(g),this.unitPass.setAffiliationTex(g),this.structurePass.setAffiliationTex(g),this.trailPass.setAffiliationTex(g),this.coordinateGridPass=new jm(l,u,d,this.settings);try{this.gridView=window.localStorage.getItem(dv)===`true`}catch{this.setGridView(!1)}for(let e of t.players)e.team!==null&&this.playerTeams.set(e.smallID,e.team);this.territoryPass.setTeamMode(this.playerTeams.size>0),this.startLoop()}startLoop(){this.animId??=this.raf(this.renderLoop)}stopLoop(){this.animId!==null&&(this.caf(this.animId),this.animId=null)}resize(e,t){let n=et();this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.camera.resize(e,t)}setCameraState(e,t,n){this.camera.setCameraState(e,t,n)}uploadTileAndTrailState(e,t){this.territoryPass.setLiveRef(e),this.trailPass.setLiveRef(t)}uploadLiveDelta(e,t){this.territoryPass.applyLiveDelta(e,t)}flushTileDrip(){this.territoryPass.flushAllDripBuckets()}uploadLiveTrailDelta(e,t,n,r){this.trailPass.applyLiveDelta(e,t,n,r)}updateSpiralRibbons(e){this.spiralRibbonPass.updateRibbons(e)}updatePalette(e){let t=this.gl;this.paletteData.set(e),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.paletteTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,Xe(),2,t.RGBA,t.FLOAT,this.paletteData),this.samRadiusPass.setPaletteData(this.paletteData),this.namePass.refreshPlayerColors(this.paletteData)}updateEffectPalette(e){let t=this.gl;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.effectTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,Xe(),48,t.RGBA,t.FLOAT,e)}addPlayers(e,t,n,r){this.updatePalette(t),this.uploadPatterns(n,r),this.namePass.addPlayers(e,this.paletteData);for(let t of e)t.team!==null&&this.playerTeams.set(t.smallID,t.team);this.territoryPass.setTeamMode(this.playerTeams.size>0)}updatePlayerCosmetics(e,t,n,r){this.updatePalette(t),this.uploadPatterns(n,r),this.namePass.updatePlayerCosmetics(e)}uploadPatterns(e,t){let n=this.gl,r=Xe();n.bindTexture(n.TEXTURE_2D,this.patternMetaTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,r,1,n.RGBA,n.FLOAT,e),n.bindTexture(n.TEXTURE_2D,this.patternDataTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,1024,r,n.RED_INTEGER,n.UNSIGNED_BYTE,t)}setPlayerSpawn(e,t,n){let r=e*2;this.skinAnchorCpu[r]=t,this.skinAnchorCpu[r+1]=n;let i=this.gl;i.bindTexture(i.TEXTURE_2D,this.skinAnchorTex),i.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe(),1,i.RG_INTEGER,i.UNSIGNED_SHORT,this.skinAnchorCpu)}initSkinAtlas(e){this.skinAtlas.dispose(),this.skinAtlas=new Xt(this.gl,e,()=>{}),this.territoryPass.setSkinAtlas(this.skinAtlas.texture)}setPlayerSkin(e,t){let n=-1;t!==null&&(n=this.skinAtlas.getLayer(t),n<0)||(this.skinLayerCpu[e]=n+1,this.uploadSkinLayerTex())}uploadSkinLayerTex(){let e=this.gl;e.bindTexture(e.TEXTURE_2D,this.skinLayerTex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Xe(),1,e.RED_INTEGER,e.UNSIGNED_BYTE,this.skinLayerCpu)}uploadRailroadState(e){this.railroadPass.uploadRailroadState(e)}updateUnits(e,t){t!==this.sunTick&&(this.sunTick=t,this.sunTickAt=performance.now()),this.lastUnits=e,this.frameTick++,this.unitPass.setFrameTick(this.frameTick),this.unitPass.updateUnits(e,t),this.fx3dPass.updateUnits(e),this.samRadiusPass.setTick(t),this.structurePass.hasConverting&&this.structurePass.updateStructures(this.lastStructures,t),this.barPass.updateBars(e,this.lastStructures,t),this.pointLightPass.updateLights(e),this.heatManager.decayHeat()}updateNames(e,t,n,r){if(this.namePass.updateNames(e,t,n,r),this.localPlayerID>0){let e=t.get(this.localPlayerID),n=new Set(e?.allies??[]),r=this.playerTeams.get(this.localPlayerID);if(r!==void 0)for(let[e,t]of this.playerTeams)t===r&&e!==this.localPlayerID&&n.add(e);this.samRadiusPass.setAllies(n),this.unitPass.setAllies(n)}}refreshNames(e){this.namePass.refreshNames(e)}updateRelations(e,t){this.borderPass.updateRelations(e,t),this.affiliationPalette.updateRelations(e,t)}updateStructures(e){this.lastStructures=e,this.structurePass.updateStructures(e,this.sunTick),this.builtLandPass.update(e,this.mapW),this.structureLevelPass.updateStructures(e),this.samRadiusPass.updateStructures(e),this.unitPass.setStructures(e);let t=[],n=this.mapW;for(let r of e.values())r.unitType===`Defense Post`&&!r.underConstruction&&r.isActive&&t.push({x:r.pos%n,y:(r.pos-r.pos%n)/n,ownerID:r.ownerID});this.defenseCoveragePass.updateDefensePosts(t)}applyDeadUnits(e){e.length>0&&(this.fxPass.applyDeadUnits(e),this.fx3dPass.applyDeadUnits(e,this.msPerTick))}applyRailroadDust(e){e.length>0&&this.fxPass.applyRailroadDust(e)}applyTerrainRects(e,t){e.length!==0&&(this.terrainPass.applyTerrainRects(e,t),this.railroadPass.applyTerrainRects(e,t))}rebuildTerrain(){this.terrainPass.setTerrainColors({backgroundColor:B(this.settings.terrain.backgroundColor)??void 0,oceanColor:B(this.settings.terrain.oceanColor)??void 0,sandColor:B(this.settings.terrain.sandColor)??void 0,plainsColor:B(this.settings.terrain.plainsColor)??void 0,highlandColor:B(this.settings.terrain.highlandColor)??void 0,mountainColor:B(this.settings.terrain.mountainColor)??void 0})}applyConquestEvents(e){e.length>0&&(this.fxPass.applyConquestEvents(e),this.worldTextPass.applyConquestEvents(e))}setAttackTroopLabels(e){this.worldTextPass.setAttackTroopLabels(e)}applyBonusEvents(e){if(e.length===0)return;let t=this.localPlayerID>0?e.filter(e=>e.smallID===this.localPlayerID):e;t.length>0&&this.worldTextPass.applyBonusEvents(t)}triggerBlockedFlash(e,t){this.crosshairPass.triggerBlockedFlash(e,t)}updateAttackRings(e){this.fxPass.updateAttackRings(e)}setRegionHighlights(e){this.regionHighlightPass.setMask(e)}setFrontHover(e){this.frontHoverPass.setMask(e)}setCoastalBatteries(e){this.coastalWallPass.setBatteries(e)}setPolarClimate(e){this.terrainPass.setPolar(e)}setWorldEvents(e){this.worldEventPass.setEvents(e)}updateGhostPreview(e){this.structurePass.updateGhostPreview(e),this.railroadPass.updateGhostPreview(e),this.rangeCirclePass.updateGhostPreview(e),this.crosshairPass.updateGhostPreview(e);let t=e?.multiplier&&e.multiplier>1?N(`build_menu.upgrade_amount`,{amount:e.multiplier.toString()}):void 0,n=e!==null&&e.showCost&&e.cost>0;this.worldTextPass.setGhostCostLabel(e&&(n||t!==void 0)?{tileX:e.tileX,tileY:e.tileY,cost:n?e.cost:0,canAfford:e.canAfford,canPlace:e.canBuild||e.canUpgrade,topText:t}:null),this.samGhostVisible=e!==null&&lv.has(e.ghostType),this.samRadiusPass.setVisible(this.samGhostVisible||this.samHighlightVisible)}updateNukeTrajectory(e){this.nukeTrajectoryPass.update(e)}updateNukeTelegraphs(e){this.nukeTelegraphPass.update(e)}updateSpawnOverlay(e,t){this.inSpawnPhase=e,this.spawnOverlayPass.update(t)}updateSmallPlayerGlow(e){this.smallPlayerGlowPass.update(e)}setHighlightOwner(e){this.borderPass.setHighlightOwner(e),this.borderStampPass.setHighlightOwner(e),this.territoryPass.setHighlightOwner(e),this.namePass.setHighlightOwner(e),this.structurePass.setHighlightOwner(e),this.railroadPass.setHighlightOwner(e)}setMouseWorldPos(e,t){this.namePass.setMouseWorldPos(e,t)}setHighlightStructureTypes(e){this.structurePass.setHighlightTypes(e),this.structureLevelPass.setHighlightTypes(e),this.samHighlightVisible=e!==null&&e.some(e=>uv.has(e)),this.samRadiusPass.setVisible(this.samGhostVisible||this.samHighlightVisible)}setLocalPlayerID(e){e!==this.localPlayerID&&(this.localPlayerID=e,this.samRadiusPass.setLocalPlayer(e),this.structurePass.setLocalPlayer(e),this.affiliationPalette.setLocalPlayer(e),this.unitPass.setLocalPlayer(e),this.railroadPass.setLocalPlayer(e))}setLocalRailColor(e,t,n){this.railroadPass.setLocalRailColor(e,t,n)}setSAMAllianceClusters(e){this.samRadiusPass.setAllianceClusters(e)}setAltView(e){this.altView=e,this.territoryPass.setAltView(e),this.borderStampPass.setAltView(e),this.unitPass.setAltView(e),this.structurePass.setAltView(e),this.trailPass.setAltView(e)}setGridView(e){this.gridView=e;try{window.localStorage.setItem(dv,e?`true`:`false`)}catch{}}getSettings(){return this.settings}setArmyTint(e){this.armyTintPass.setState(e)}setSelectedUnits(e){this.selectedUnitIds.length=0;for(let t=0;t<e.length;t++)this.selectedUnitIds.push(e[t]);this.selectedUnitIds.length===0&&this.selectionBoxPass.hide()}updateSelectionBox(){if(this.selectedUnitIds.length===0)return;let e=this.selectionBoxEntries;e.length=0;let t=0;for(let n=0;n<this.selectedUnitIds.length;n++){let r=this.selectedUnitIds[n],i=this.lastUnits.get(r);if(!i||!i.isActive)continue;this.selectedUnitIds[t++]=r;let a=i.pos%this.mapW,o=Math.floor(i.pos/this.mapW),s=i.ownerID*4,c=Math.min(1,this.paletteData[s]+(1-this.paletteData[s])*.3),l=Math.min(1,this.paletteData[s+1]+(1-this.paletteData[s+1])*.3),u=Math.min(1,this.paletteData[s+2]+(1-this.paletteData[s+2])*.3);e.push({centerX:a,centerY:o,r:c,g:l,b:u})}this.selectedUnitIds.length=t,this.selectionBoxPass.setSelections(e)}showMoveIndicator(e,t,n){let r=n*4,i=Math.min(1,this.paletteData[r]+(1-this.paletteData[r])*.3),a=Math.min(1,this.paletteData[r+1]+(1-this.paletteData[r+1])*.3),o=Math.min(1,this.paletteData[r+2]+(1-this.paletteData[r+2])*.3);this.moveIndicatorPass.show(e,t,i,a,o)}draw(){this.uploadTextures(),this.computeTextures(),this.renderFrame()}uploadTextures(){this.altView&&this.affiliationPalette.flush(),this.inSpawnPhase?this.territoryPass.flushAllDripBuckets():this.territoryPass.drainDripBucket(),this.territoryPass.flushTileTexture()===`full`&&(this.borderPass.markGlobalDirty(),this.defenseCoveragePass.markDirty()),this.territoryPass.consumeFalloutTouched()&&this.heatManager.activate(),this.trailPass.flushTexture(),this.heatManager.updateHeat()}computeTextures(){this.settings.passEnabled.borderCompute&&this.borderPass.draw(),this.defenseCoveragePass.draw()}renderFrame(){let e=this.camera.getMatrix(),t=this.camera.zoom,n=this.canvas.width,r=this.canvas.height,i=Gi(t,n,r,this.mapW,this.mapH);if(i>.001){this.renderGlobe(e,n,r,i);return}if(this.isLightCompositingActive()){this.resizeSceneTargetIfNeeded(n,r);let t=nn(this.gl,this.sceneTarget,()=>this.drawBaseLayer(e)),i=this.lightmapPass.draw(e,n,r,this.frameTick);pt(this.gl,n,r,()=>this.nightCompositePass.draw(t,i,e,this.mapW,this.mapH))}else pt(this.gl,n,r,()=>this.drawBaseLayer(e));this.renderOverlays(e,t)}renderGlobe(e,t,n,r){let i=this.gl,a=_h.wholeMapMatrix(this.mapW,this.mapH),o=this.globePass.target;if(this.isLightCompositingActive()){let e=this.globePass.sceneTarget,t=nn(i,e,()=>this.drawBaseLayer(a)),n=this.lightmapPass.draw(a,o.w,o.h,this.frameTick);this.nightCompositePass.setSmoothTerminator(!0),nn(i,o,()=>this.nightCompositePass.draw(t,n,a,this.mapW,this.mapH)),this.nightCompositePass.setSmoothTerminator(!1),i.bindFramebuffer(i.FRAMEBUFFER,o.fbo),i.viewport(0,0,o.w,o.h),this.renderOverlays(a,o.w/this.mapW),i.bindFramebuffer(i.FRAMEBUFFER,null)}else nn(i,o,()=>{this.drawBaseLayer(a),this.renderOverlays(a,o.w/this.mapW)});let[s,c,l]=B(this.settings.terrain.backgroundColor)??[60,60,60],u=(this.camera.offsetX/this.mapW-.5)*2*Math.PI,d=Ji(this.camera.offsetY,this.mapH);pt(i,t,n,()=>this.globePass.draw(e,this.mapW,this.mapH,t,n,r,u,[s/255,c/255,l/255],d))}isLightCompositingActive(){return this.nightCompositePass.setSun(this.inSpawnPhase?{mode:`off`}:rs(this.dayNightMode,new Date,this.gameSeconds())),this.settings.lighting.enabled||this.nightCompositePass.isSunActive()}gameSeconds(){let e=Math.min(1,(performance.now()-this.sunTickAt)/100);return(this.sunTick+e)/10}resizeSceneTargetIfNeeded(e,t){if(this.sceneTarget.w===e&&this.sceneTarget.h===t)return;this.sceneTarget.w=e,this.sceneTarget.h=t;let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.sceneTarget.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null)}drawBaseLayer(e){let t=this.gl,n=this.settings.passEnabled,[r,i,a]=B(this.settings.terrain.backgroundColor)??[60,60,60];t.clearColor(r/255,i/255,a/255,1),t.clear(t.COLOR_BUFFER_BIT),t.disable(t.BLEND),n.terrain&&this.terrainPass.draw(e,this.camera.zoom),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA);for(let t of this.mapLayerPasses.values())this.altView&&t.placement===0||t.draw(e);n.territory&&this.territoryPass.draw(e)}renderOverlays(e,t){let n=this.gl,r=this.settings.passEnabled;n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),this.spawnOverlayPass.draw(e),this.altView||this.worldEventPass.draw(e),this.altView||this.builtLandPass.draw(e),this.altView||this.armyTintPass.draw(e,performance.now()),this.regionHighlightPass.draw(e),this.altView||this.frontHoverPass.draw(e),r.borderStamp&&this.borderStampPass.draw(e),r.railroad&&this.railroadPass.draw(e,t),this.altView||this.coastalWallPass.draw(e),this.unitPass.setZoom(this.camera.zoom),r.unit&&this.unitPass.drawGround(e),r.falloutBloom&&this.bloomPass.draw(e,this.frameTick),this.samRadiusPass.draw(e),this.rangeCirclePass.draw(e),this.nukeTrajectoryPass.draw(e),this.crosshairPass.draw(e),r.structure&&this.structurePass.draw(e,t),r.structure&&this.structureLevelPass.draw(e,t),this.smallPlayerGlowPass.draw(e),r.bar&&this.barPass.draw(e),this.updateSelectionBox(),this.selectionBoxPass.draw(e,this.frameTick),this.moveIndicatorPass.draw(e,t),this.nukeTelegraphPass.draw(e),r.trail&&this.trailPass.draw(e),this.altView||this.spiralRibbonPass.draw(e),r.unit&&this.unitPass.drawMissiles(e),r.fx&&(this.fxPass.tick(),this.fxPass.draw(e,t),this.altView||this.fx3dPass.draw(e)),(this.gridView||this.altView)&&this.coordinateGridPass.draw(e,t),r.name&&!this.altView&&this.namePass.draw(e,this.nightCompositePass.getAmbient());let i=this.camera.getWorldBounds(100,this.textBoundsScratch);this.worldTextPass.tick(t,i),this.worldTextPass.draw(e,t),n.disable(n.BLEND)}setMapLayers(e,t){for(let e of this.mapLayerPasses.values())e.dispose();if(this.mapLayerPasses.clear(),this.storedLayers=e,this.storedLayerImages=t,!this.terrainBytesTex)return;let n=this.gl;for(let r of e){let e=t.get(r.id);if(!e){console.warn(`[Renderer] Layer image "${r.id}" not found`);continue}let i=+(r.placement===`water`),a=new xh(n,this.terrainBytesTex,e,this.mapW,this.mapH,i,r.nukeable??!1);this.mapLayerPasses.set(r.id,a)}}setLayerVisible(e,t){this.mapLayerPasses.get(e)?.setVisible(t)}setLayerAlpha(e,t){this.mapLayerPasses.get(e)?.setAlpha(t)}markLayerTilesDestroyed(e,t){this.mapLayerPasses.get(e)?.markTilesDestroyed(t)}setLayerDestroyedMask(e,t){this.mapLayerPasses.get(e)?.updateDestroyedMask(t)}dispose({releaseContext:e=!0}={}){this.stopLoop();for(let e of this.mapLayerPasses.values())e.dispose();this.mapLayerPasses.clear(),this.terrainBytesTex&&=(this.gl.deleteTexture(this.terrainBytesTex),null),this.terrainPass.dispose(),this.territoryPass.dispose(),this.trailPass.dispose(),this.spiralRibbonPass.dispose(),this.borderStampPass.dispose(),this.borderPass.dispose(),this.defenseCoveragePass.dispose(),this.bloomPass.dispose(),this.pointLightPass.dispose(),this.falloutLightPass.dispose(),this.lightmapPass.dispose(),this.nightCompositePass.dispose(),window.removeEventListener(`sov-day-night`,this.onDayNight),this.heatManager.dispose(),this.affiliationPalette.dispose(),this.coordinateGridPass.dispose(),this.spawnOverlayPass.dispose(),this.smallPlayerGlowPass.dispose(),this.railroadPass.dispose(),this.rangeCirclePass.dispose(),this.worldEventPass.dispose(),this.regionHighlightPass.dispose(),this.frontHoverPass.dispose(),this.coastalWallPass.dispose(),this.builtLandPass.dispose(),this.armyTintPass.dispose(),this.globePass.dispose(),this.fx3dPass.dispose(),this.samRadiusPass.dispose(),this.crosshairPass.dispose(),this.structurePass.dispose(),this.structureLevelPass.dispose(),this.unitPass.dispose(),this.namePass.dispose(),this.fxPass.dispose(),this.worldTextPass.dispose(),this.selectionBoxPass.dispose(),this.moveIndicatorPass.dispose(),this.nukeTrajectoryPass.dispose(),this.nukeTelegraphPass.dispose(),this.barPass.dispose(),ov(this.gl,this.res),this.gl.deleteTexture(this.paletteTex),this.gl.deleteTexture(this.effectTex),this.gl.deleteTexture(this.patternMetaTex),this.gl.deleteTexture(this.patternDataTex),this.gl.deleteTexture(this.skinLayerTex),this.gl.deleteTexture(this.skinAnchorTex),this.skinAtlas.dispose(),this.gl.deleteFramebuffer(this.sceneTarget.fbo),this.gl.deleteTexture(this.sceneTarget.tex),this.lastUnits=new Map,this.lastStructures=new Map,e&&this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}},pv=class{constructor(e,t,n,r,i,a,o,s){this.canvas=e,this.header=t,this.terrainSource=n,this.paletteData=r,this.config=i,this.settings=a,this.raf=o,this.caf=s,this.renderer=null,this.resizeObs=null,this.storedLayers=[],this.storedLayerImages=new Map,this.layerVisibility=new Map,this.layerAlpha=new Map,this.layerDestroyedMasks=new Map,this.onContextRestored=null,this.onContextEvent=null,this.lossCount=0,this.lostAt=0,this.rendererStartedAt=0,this.lastGpu=null,this.initRenderer=()=>{this.lastGpu?.memory.reset(),this.renderer=new fv(this.canvas,this.header,this.terrainSource,this.paletteData,this.config,this.settings,this.raf,this.caf),this.lastGpu=this.renderer.gpu,this.rendererStartedAt=performance.now(),this.renderer.setPolarClimate(this.polar),this.armyTint!==null&&this.renderer.setArmyTint(this.armyTint);let e=this.canvas.getBoundingClientRect();e.width>0&&this.renderer.resize(e.width,e.height)},this.handleContextLost=e=>{e.preventDefault(),console.warn(`[Renderer] WebGL context lost — awaiting restore`),this.lossCount++,this.lostAt=performance.now(),this.emitContextEvent({kind:`lost`,lossCount:this.lossCount,rendererAgeMs:Math.round(this.lostAt-this.rendererStartedAt),gpuBytes:this.lastGpu?.memory.bytes??0,gpuPeakBytes:this.lastGpu?.memory.peakBytes??0}),this.renderer&&=(this.renderer.dispose({releaseContext:!1}),null)},this.handleContextRestored=()=>{console.warn(`[Renderer] WebGL context restored`);try{this.initRenderer()}catch(e){this.renderer=null,console.error(`[Renderer] context restore failed`,e),this.emitContextEvent({kind:`restore_failed`,lossCount:this.lossCount,restoreMs:Math.round(performance.now()-this.lostAt),error:e});return}let e=null;try{this.restoreMapLayers()}catch(t){e=t,console.error(`[Renderer] map layer restore failed`,t)}try{this.onContextRestored?.()}catch(t){e??=t,console.error(`[Renderer] state re-upload after restore failed`,t)}let t=Math.round(performance.now()-this.lostAt);this.emitContextEvent(e===null?{kind:`restored`,lossCount:this.lossCount,restoreMs:t}:{kind:`restore_failed`,lossCount:this.lossCount,restoreMs:t,error:e})},this.polar=!1,this.armyTint=null,this.armyFocus={mine:0,on:!1},this.initRenderer(),this.resizeObs=new ResizeObserver(e=>{for(let t of e){let{width:e,height:n}=t.contentRect;e>0&&n>0&&this.renderer?.resize(e,n)}}),this.resizeObs.observe(e),e.addEventListener(`webglcontextlost`,this.handleContextLost,!1),e.addEventListener(`webglcontextrestored`,this.handleContextRestored,!1)}restoreMapLayers(){if(!(this.storedLayers.length===0||this.storedLayerImages.size===0)){this.renderer?.setMapLayers(this.storedLayers,this.storedLayerImages);for(let[e,t]of this.layerVisibility)this.renderer?.setLayerVisible(e,t);for(let[e,t]of this.layerAlpha)this.renderer?.setLayerAlpha(e,t);for(let[e,t]of this.layerDestroyedMasks)this.renderer?.setLayerDestroyedMask(e,t)}}get glLimited(){return this.renderer?.glLimited??null}get gpu(){return this.renderer?.gpu??this.lastGpu}get contextLossCount(){return this.lossCount}emitContextEvent(e){try{this.onContextEvent?.(e)}catch(e){console.error(`[Renderer] context event listener failed`,e)}}setCameraState(e,t,n){this.renderer?.setCameraState(e,t,n)}uploadLiveDelta(e,t){this.renderer?.uploadLiveDelta(e,t)}flushTileDrip(){this.renderer?.flushTileDrip()}uploadLiveTrailDelta(e,t,n,r){this.renderer?.uploadLiveTrailDelta(e,t,n,r)}uploadTileAndTrailState(e,t){this.renderer?.uploadTileAndTrailState(e,t)}updateSpiralRibbons(e){this.renderer?.updateSpiralRibbons(e)}updatePalette(e){this.renderer?.updatePalette(e)}updateEffectPalette(e){this.renderer?.updateEffectPalette(e)}addPlayers(e,t,n,r){this.renderer?.addPlayers(e,t,n,r)}updatePlayerCosmetics(e,t,n,r){this.renderer?.updatePlayerCosmetics(e,t,n,r)}setPlayerSkin(e,t){this.renderer?.setPlayerSkin(e,t)}initSkinAtlas(e){this.renderer?.initSkinAtlas(e)}setPlayerSpawn(e,t,n){this.renderer?.setPlayerSpawn(e,t,n)}uploadRailroadState(e){this.renderer?.uploadRailroadState(e)}updateUnits(e,t){this.renderer?.updateUnits(e,t)}updateNames(e,t,n,r){this.renderer?.updateNames(e,t,n,r)}refreshNames(e){this.renderer?.refreshNames(e)}updateRelations(e,t){this.renderer?.updateRelations(e,t)}updateStructures(e){this.renderer?.updateStructures(e)}applyDeadUnits(e){this.renderer?.applyDeadUnits(e)}applyConquestEvents(e){this.renderer?.applyConquestEvents(e)}setAttackTroopLabels(e){this.renderer?.setAttackTroopLabels(e)}applyBonusEvents(e){this.renderer?.applyBonusEvents(e)}triggerBlockedFlash(e,t){this.renderer?.triggerBlockedFlash(e,t)}applyRailroadDust(e){this.renderer?.applyRailroadDust(e)}applyTerrainRects(e,t){this.renderer?.applyTerrainRects(e,t)}rebuildTerrain(){this.renderer?.rebuildTerrain()}updateAttackRings(e){this.renderer?.updateAttackRings(e)}updateGhostPreview(e){this.renderer?.updateGhostPreview(e)}setRegionHighlights(e){this.renderer?.setRegionHighlights(e)}setFrontHover(e){this.renderer?.setFrontHover(e)}setCoastalBatteries(e){this.renderer?.setCoastalBatteries(e)}setPolarClimate(e){this.polar=e,this.renderer?.setPolarClimate(e)}setWorldEvents(e){this.renderer?.setWorldEvents(e)}updateNukeTrajectory(e){this.renderer?.updateNukeTrajectory(e)}updateNukeTelegraphs(e){this.renderer?.updateNukeTelegraphs(e)}updateSpawnOverlay(e,t){this.renderer?.updateSpawnOverlay(e,t)}updateSmallPlayerGlow(e){this.renderer?.updateSmallPlayerGlow(e)}setMapLayers(e,t){this.storedLayers=e,this.storedLayerImages=t,this.renderer?.setMapLayers(e,t);for(let[e,t]of this.layerDestroyedMasks)this.renderer?.setLayerDestroyedMask(e,t)}setLayerVisible(e,t){this.layerVisibility.set(e,t),this.renderer?.setLayerVisible(e,t)}setLayerAlpha(e,t){this.layerAlpha.set(e,t),this.renderer?.setLayerAlpha(e,t)}markLayerTilesDestroyed(e,t){let n=this.layerDestroyedMasks.get(e);n||(n=new Uint8Array(this.header.mapWidth*this.header.mapHeight),this.layerDestroyedMasks.set(e,n));for(let e of t)e>=0&&e<n.length&&(n[e]=1);this.renderer?.markLayerTilesDestroyed(e,t)}setLayerDestroyedMask(e,t){let n=this.layerDestroyedMasks.get(e);n?.length===t.length?n.set(t):this.layerDestroyedMasks.set(e,new Uint8Array(t)),this.renderer?.setLayerDestroyedMask(e,t)}setArmyFocus(e,t){this.armyFocus={mine:e,on:t},this.armyTint?.setFocus(e,t,performance.now())}applyArmyField(e,t,n,r,i){this.armyTint===null&&(this.armyTint=new Wp(this.header.mapWidth,this.header.mapHeight,8),this.armyTint.setFocus(this.armyFocus.mine,this.armyFocus.on,performance.now()),this.renderer?.setArmyTint(this.armyTint)),this.armyTint.applyStep(e,t,n,r,i)}armyTick(e){this.armyTint?.onTick(e,performance.now())}setSelectedUnits(e){this.renderer?.setSelectedUnits(e)}showMoveIndicator(e,t,n){this.renderer?.showMoveIndicator(e,t,n)}setSAMAllianceClusters(e){this.renderer?.setSAMAllianceClusters(e)}setLocalPlayerID(e){this.renderer?.setLocalPlayerID(e)}setLocalRailColor(e,t,n){this.renderer?.setLocalRailColor(e,t,n)}setAltView(e){this.renderer?.setAltView(e)}setGridView(e){this.renderer?.setGridView(e)}setHighlightOwner(e){this.renderer?.setHighlightOwner(e)}setMouseWorldPos(e,t){this.renderer?.setMouseWorldPos(e,t)}setHighlightStructureTypes(e){this.renderer?.setHighlightStructureTypes(e)}getSettings(){return this.renderer?.getSettings()??{}}dispose(){this.resizeObs?.disconnect(),this.resizeObs=null,this.onContextRestored=null,this.onContextEvent=null,this.renderer?.dispose(),this.canvas.removeEventListener(`webglcontextlost`,this.handleContextLost),this.canvas.removeEventListener(`webglcontextrestored`,this.handleContextRestored)}};function mv(e,t){for(let n of Object.keys(t))Array.isArray(t[n])?n in e&&(e[n]=structuredClone(t[n])):typeof t[n]==`object`&&t[n]!==null&&typeof e[n]==`object`&&e[n]!==null?mv(e[n],t[n]):n in e&&(e[n]=t[n])}export{Gr as $,gr as $t,ho as A,Gn as At,na as B,_r as Bt,ko as C,Mn as Cn,si as Ct,go as D,Sn as Dn,Di as Dt,_o as E,Cn as En,Zr as Et,Ga as F,nr as Ft,Zi as G,Bn as Gt,Qi as H,wr as Ht,Ua as I,Hn as It,oi as J,kr as Jt,$i as K,Vn as Kt,Ra as L,xr as Lt,ao as M,Or as Mt,io as N,Pr as Nt,xo as O,pn as On,ii as Ot,Xa as P,Kn as Pt,Ci as Q,mr as Qt,Fa as R,Er as Rt,Do as S,An as Sn,Qr as St,bo as T,jn as Tn,vi as Tt,Yi as U,Dr as Ut,ra as V,Tr as Vt,Xi as W,Lr as Wt,_i as X,pr as Xt,gi as Y,dr as Yt,wi as Z,hr as Zt,Uo as _,tr as _n,ti as _t,Gf as a,$n as an,ri as at,jo as b,kn as bn,bi as bt,Zo as c,Rn as cn,qr as ct,Jo as d,ar as dn,mi as dt,Cr as en,xi as et,Yo as f,ir as fn,li as ft,Wo as g,cr as gn,ci as gt,Go as h,lr as hn,fi as ht,$ as i,Ar as in,Kr as it,uo as j,Sr as jt,So as k,Br as kt,os as l,or as ln,ni as lt,qo as m,ur as mn,pi as mt,pv as n,Ir as nn,Xr as nt,Jf as o,Qn as on,$r as ot,Ko as p,zn as pn,ui as pt,Vi as q,In as qt,Oh as r,Fr as rn,Yr as rt,cs as s,er as sn,ai as st,mv as t,sr as tn,ei as tt,ss as u,rr as un,hi as ut,Ho as v,Yn as vn,Si as vt,yo as w,Pn as wn,Jr as wt,Ao as x,Fn as xn,di as xt,Vo as y,Xn as yn,yi as yt,ja as z,vr as zt};