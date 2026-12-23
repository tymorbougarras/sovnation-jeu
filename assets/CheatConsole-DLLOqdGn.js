import{$o as e,Bi as t,C as n,Fs as r,It as i,Js as a,Ld as o,Lt as s,Nd as c,Rt as l,S as u,Xo as d,Xs as f,Xt as p,Ya as m,Zs as ee,_d as te,_s as ne,bd as re,cc as h,cd as ie,cs as ae,ds as g,fs as _,gs as v,is as oe,kd as y,ld as se,ms as ce,od as le,ps as b,qa as ue,qt as de,rs as fe,sd as pe,ts as me,tu as x,u as he,ud as ge,ys as S}from"./index-CQNKHKci.js";import{n as C,t as w}from"./Format-Dhp90E0J.js";import{t as _e}from"./GameUpdates-DwnimSel.js";import"./Climate-BHHNLSz5.js";import{F as ve,I as ye,R as be,a as xe,d as Se,n as Ce}from"./Harvest-5dI4pjIY.js";import{h as we,i as Te,p as Ee}from"./Seasons-CaPVXcRQ.js";import{At as De,Bt as Oe,Ht as ke,Mt as Ae,Nt as je,Pt as Me,St as Ne,Tt as Pe,Ut as Fe,Vt as Ie,_t as Le,bt as Re,gt as ze,ht as Be,xt as Ve,zt as He}from"./gl-B7NIbP8V.js";import{B as T,Et as Ue,Gt as We,Ot as Ge,Wt as Ke,bt as qe,ct as Je,g as Ye,o as Xe,pt as Ze}from"./Transport-DI-6ny-r.js";import"./InfluenceRules-lifTNWan.js";import{n as Qe,o as $e,t as et}from"./BuildCategories-BEjVAJSE.js";import{$t as tt,Jt as E,Mt as nt,Qt as rt,Yt as it,nn as at,qt as ot,tn as st}from"./InfluenceFrames-Bi6FF7Fm.js";import{C as ct,T as lt,c as ut,g as dt,s as ft,w as pt,x as mt}from"./BinaryReader-jQGOqI5z.js";import{n as ht}from"./SunPosition-DCC7cpvR.js";import{d as gt,i as _t,m as vt,n as yt,p as bt,r as xt,t as St}from"./GameMonth-hAxDXtEQ.js";import{o as Ct}from"./Sounds-pvMzq4t8.js";import{t as wt}from"./SovCountry-BNeSDt00.js";import{i as Tt,r as Et,t as Dt}from"./Finale-BW5jro0q.js";import{a as Ot,n as kt}from"./WorkerClient-h2Niobqr.js";var At=i(class extends s{constructor(e){if(super(e),e.type!==l.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter((t=>e[t])).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter((e=>e!==``))));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return ne}}),jt=130;function Mt(e,t,n){switch(t){case o.SAMLauncher:return e.config().samRange(n);case o.DefensePost:return e.config().defensePostRange();case o.CoastalBattery:return nt(n);case o.Warship:return jt;case o.AircraftCarrier:return 140;case o.Submarine:return 120;case o.Bomber:return Se;default:return 0}}function Nt(e,t){let n=Pt(e,t.type());if(n===null)return null;let r=t.missileTimerQueue();if(r.length<t.level())return 0;let i=Math.min(...r)+n-e.ticks();return Math.max(0,Math.ceil(i/10))}function Pt(e,t){switch(t){case o.SAMLauncher:return e.config().SAMCooldown();case o.MissileSilo:return e.config().SiloCooldown();case o.Submarine:return 600;case o.Bomber:return 450;default:return null}}var Ft=[`submarines`,`ranges`,`reloads`,`numbers`],It=[[o.SAMLauncher,[.2,.55,1]],[o.DefensePost,[.75,.75,.78]],[o.Warship,[.2,.8,.75]],[o.Submarine,[.95,.3,.3]],[o.Bomber,[.75,.45,1]]],Lt=[o.SAMLauncher,o.MissileSilo,o.Submarine,o.Bomber],Rt=90,zt={width:44,height:17},Bt=3,Vt=.9,Ht=400,Ut=class{constructor(e){this.desk=e,this.on=new Set,this.layer=null,this.labels=new Map,this.frame=null,this.looks=0,this.hadZones=!1,this.follow=()=>{if(this.frame=null,this.labels.size===0)return;let{camera:e}=this.desk.place,t=!e.onGlobe();if(this.layer?.classList.toggle(`is-away`,!t),t)for(let{el:t,x:n,y:r,under:i}of this.labels.values()){let a=e.worldToScreenCoordinates(new te(n,r)),o=a.y+i;t.style.transform=`translate(${Math.round(a.x)}px, ${Math.round(o)}px) translateX(-50%)`}this.frame=requestAnimationFrame(this.follow)},this.offTick=e.onTick(()=>{this.on.size>0&&++this.looks%Bt===0&&this.look()})}dispose(){this.offTick(),this.set([])}has(e){return this.on.has(e)}list(){return[...this.on]}toggle(e){let t=new Set(this.on);t.delete(e)||t.add(e),this.set([...t])}set(e){this.on.clear();for(let t of e)this.on.add(t);this.desk.place.view.setSeeAll(this.on.has(`submarines`)),this.look(),this.desk.changed()}look(){this.ranges(),this.tag()}ranges(){if(!this.on.has(`ranges`)){this.hadZones&&this.desk.place.view.setZones(`eyes`,[]),this.hadZones=!1;return}let{game:e}=this.desk,t=this.box(),n=[];for(let[r,i]of It){let a=[];for(let n of e.units(r)){if(!n.isActive()||n.isUnderConstruction()||!this.desk.sees(n))continue;let i=Mt(e,r,n.level()),o=n.tile(),[s,c]=[e.x(o),e.y(o)];s+i<t.left||s-i>t.right||c+i<t.top||c-i>t.bottom||a.push({x:s,y:c,r:i})}a.length!==0&&(a.sort((e,t)=>e.x-t.x||e.y-t.y),n.push({circles:a,color:i,fill:.035,line:.75}))}this.hadZones=!0,this.desk.place.view.setZones(`eyes`,n)}box(){let[e,t]=this.desk.place.camera.screenBoundingRect();return{left:e.x,top:e.y,right:t.x,bottom:t.y}}tag(){let e=new Set;this.on.has(`numbers`)&&this.tagCountries(e),this.on.has(`reloads`)&&this.desk.place.camera.scale>=Vt&&this.tagWeapons(e);for(let[t,n]of this.labels)e.has(t)||(n.el.remove(),this.labels.delete(t));this.labels.size>0?this.frame??=requestAnimationFrame(this.follow):(this.layer?.remove(),this.layer=null)}tagCountries(e){let{game:t}=this.desk,n=this.box(),r=t.config();for(let t of this.desk.countries()){if(e.size>=Rt)return;if(t.type()===y.Bot||t.numTilesOwned()<Ht)continue;let i=t.nameLocation();if(i===void 0||!Wt(i.x,i.y,n))continue;let a=h(`cheat_panel.eyes.numbers_line`,{gold:w(t.gold()),troops:C(t.troops()),most:C(r.maxTroops(t))});this.put(e,`p${t.smallID()}`,`country`,a,i.x,i.y,20)}}tagWeapons(e){let{game:t,place:n}=this.desk,r=this.box(),i=[],a=(e,t,r)=>{let a=n.camera.worldToScreenCoordinates(new te(e,t)),o={x:a.x,y:a.y+r};for(let e=0;e<i.length;e++){let t=i[e];Math.abs(t.x-o.x)>=zt.width||Math.abs(t.y-o.y)>=zt.height||(o.y=t.y+zt.height,e=-1)}return i.push(o),o.y-a.y};for(let n of Lt)for(let i of t.units(n)){if(e.size>=Rt)return;if(!i.isActive()||i.isUnderConstruction()||!this.desk.sees(i)&&n!==o.Bomber)continue;let s=i.tile(),[c,l]=[t.x(s),t.y(s)];if(!Wt(c,l,r))continue;let u=Nt(t,i);if(u===null)continue;let d=u===0?h(`cheat_panel.eyes.ready`):h(`cheat_panel.eyes.wait`,{seconds:u}),f=u===0?`ready`:`wait`;this.put(e,`u${i.id()}`,f,d,c,l,a(c,l,14))}}put(e,t,n,r,i,a,o){e.add(t);let s=this.labels.get(t);if(s===void 0){this.layer===null&&(this.layer=document.createElement(`div`),this.layer.className=`sov-cheat-labels`,document.body.prepend(this.layer));let e=document.createElement(`span`);this.layer.append(e),this.labels.set(t,s={el:e,text:``,x:i,y:a,under:o})}s.text!==r&&(s.el.textContent=s.text=r),s.el.dataset.kind!==n&&(s.el.dataset.kind=n),s.x=i+.5,s.y=a+.5,s.under=o}};function Wt(e,t,n){return e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom}var Gt=640,Kt=class{constructor(e){this.place=e,this.speed=1,this.noted=null,this.notes=0,this.waiting=[],this.watchers=new Set,this.tickers=new Set,this.leaving=!1,this.eyes=new Ut(this),this.onSpeed=e=>{this.speed=e.replaySpeedMultiplier,this.changed()},this.rules={...e.game.config().cheats()},this.stopped=e.game.isPaused(),e.eventBus.on(Ze,this.onSpeed)}dispose(){this.eyes.dispose(),this.place.eventBus.off(Ze,this.onSpeed),this.watchers.clear(),this.tickers.clear(),this.waiting=[]}watch(e){return this.watchers.add(e),()=>this.watchers.delete(e)}onTick(e){return this.tickers.add(e),()=>this.tickers.delete(e)}changed(){for(let e of this.watchers)e()}tick(){let e=this.place.game.updatesSinceLastTick(),t=(e?.[_e.GamePaused]??[]).slice(-1)[0];t!==void 0&&t.paused!==this.stopped&&(this.stopped=t.paused,this.changed());let n=e?.[_e.Cheat]??[];for(let{order:e,refusal:t}of n){let n=this.waiting.findIndex(t=>t.kind===e);if(n<0)continue;let[r]=this.waiting.splice(n,1);t===null?r.done!==null&&this.say(r.done,`good`):(this.say(Yt(t),`bad`),de(`ui/refuse`)),r.settle(t)}for(let e of this.tickers)e()}get note(){return this.noted}say(e,t=`info`){this.noted={text:e,tone:t,key:++this.notes},this.changed()}sees(e){if(e.targetable())return!0;if(e.type()===o.Bomber)return!1;if(e.type()!==o.Submarine)return!0;let t=this.me();return this.eyes.has(`submarines`)||t===null||e.owner()===t||t.isFriendly(e.owner())}get game(){return this.place.game}me(){return this.place.game.myPlayer()}player(e){return e!==null&&this.game.hasPlayer(e)?this.game.player(e):null}countries(){return this.game.playerViews().filter(e=>e.isAlive()).sort((e,t)=>t.numTilesOwned()-e.numTilesOwned())}order(e,t){return Zt(e)&&this.endTruce(),new Promise(n=>{this.waiting.push({kind:e.do,done:t,settle:n}),this.place.eventBus.emit(new Ye(e))})}get cheats(){return this.rules}endTruce(){this.game.isSpawnImmunityActive()&&this.setRules({...this.rules,noTruce:!0})}setRules(e,t=null){let{game:n}=this.place;e.aggro===`everyone`&&n.isSpawnImmunityActive()&&(e={...e,noTruce:!0}),this.rules=Xt(e);let r=Object.keys(this.rules).length===0;n.config().setCheats(r?void 0:this.rules),this.order({do:`rules`,rules:this.rules},t),this.changed()}setPower(e,t){this.setRules({...this.rules,[e]:t??void 0},h(t===null?`cheat_panel.switched_off`:Jt[t],{name:h(`cheat_panel.power.${e}`)}))}isFrozen(e){let t=this.rules.frozen;return t===`all`||(t?.includes(e)??!1)}setFrozen(e){this.setRules({...this.rules,frozen:e??void 0},h(e===`all`?`cheat_panel.frozen_all`:e===null||e.length===0?`cheat_panel.frozen_none`:`cheat_panel.frozen_some`,{count:e===null?0:e.length}))}toggleFrozen(e){let t=this.rules.frozen;if(t===`all`){let t=this.countries().filter(t=>t.type()!==y.Human&&t.id()!==e).map(e=>e.id());this.setFrozen(t);return}let n=t??[];this.setFrozen(n.includes(e)?n.filter(t=>t!==e):[...n,e])}active(){let e=this.rules,t=[],n=e=>()=>this.setRules({...this.rules,...e});for(let n of qt)e[n]!==void 0&&t.push({id:n,text:h(`cheat_panel.power.${n}`),off:()=>this.setPower(n,null)});let r=(e,r)=>t.push({id:e,text:h(r),off:n({[e]:void 0})});return e.lawless&&r(`lawless`,`cheat_panel.lawless`),e.noTruce&&r(`noTruce`,`cheat_panel.no_truce`),e.autoplay&&r(`autoplay`,`cheat_panel.autoplay`),e.frozen===`all`?r(`frozen`,`cheat_panel.chip.frozen_all`):(e.frozen?.length??0)>0&&t.push({id:`frozen`,text:h(`cheat_panel.chip.frozen`,{count:e.frozen.length}),off:n({frozen:void 0})}),e.aggro===`nobody`&&r(`aggro`,`cheat_panel.aggro.nobody`),e.aggro===`everyone`&&r(`aggro`,`cheat_panel.aggro.everyone`),e.seasonShift!==void 0&&r(`seasonShift`,`cheat_panel.chip.season`),e.finaleMinute!==void 0&&r(`finaleMinute`,`cheat_panel.chip.finale`),t}reset(){this.rules={};let e=this.game.config();e.setCheats(void 0),e.clearSoloCheats(),this.order({do:`rules`,rules:{},reset:!0},h(`cheat_panel.back_to_normal`)),this.changed()}giveGold(e,t,n=!1){this.order({do:`gold`,player:e.id(),amount:t,...n?{exact:n}:{}},h(n?`cheat_panel.gold_set`:`cheat_panel.gold_given`,{name:e.displayName(),amount:w(t)})),de(`state/gold`)}setTroops(e,t){let n=this.game.config();t>n.maxTroops(e)&&(n.raiseCheatCap(e,t),this.rules={...n.cheats()??this.rules}),this.order({do:`troops`,player:e.id(),amount:t,exact:!0},h(`cheat_panel.troops_set`,{name:e.displayName(),amount:C(t)})),this.changed()}setDifficulty(e){this.game.config().setDifficulty(e),this.order({do:`difficulty`,difficulty:e},h(`cheat_panel.difficulty_set`,{name:h(`difficulty.${e.toLowerCase()}`)})),this.changed()}get pace(){return this.speed}setPace(e){this.place.eventBus.emit(new Ze(e))}get paused(){return this.stopped}setPaused(e){e!==this.paused&&this.place.eventBus.emit(new Xe(e))}step(e){this.paused||this.setPaused(!0),this.place.eventBus.emit(new qe(e))}get busy(){return this.leaving}cameraNow(){let{x:e,y:t,zoom:n}=this.place.camera.flatCamera();return{x:Math.floor(e),y:Math.floor(t),scale:n}}async snapshot(){return(await ut(this.game)).snapshot}async sceneNow(){return(await this.place.view.takePicture(Gt))?.toDataURL(`image/jpeg`,.75)??null}async restart(e,t,n=null){if(!this.leaving){this.leaving=!0;try{await ue(e,{camera:this.cameraNow(),speed:this.speed,paused:this.paused,tab:null,autosaveID:this.place.autosaveID,eyes:this.eyes.list(),...t},n??await this.sceneNow())}catch(e){console.error(`The test panel could not restart the game`,e),this.leaving=!1,this.say(h(`cheat_panel.restart_failed`),`bad`)}}}async playAs(e){if(this.leaving)return;let t=e.displayName(),n=this.paused;await this.order({do:`play_as`,player:e.id(),leaves:this.ownNation()},null)===null&&await this.restart(await this.snapshot(),{curtain:h(`cheat_panel.curtain.play_as`,{name:t}),welcome:h(`cheat_panel.now_playing`,{name:t}),camera:null,paused:n,tab:`me`})}ownNation(){let{game:e}=this.place,t=this.me(),n=wt(t?.cosmetics.flag);if(n===void 0)return;let r=he(n),i=e.playerViews().some(e=>e!==t&&wt(e.cosmetics.flag)===n);return r===null||i?void 0:{name:r.name,flag:n}}async revive(e){let t=this.me();t===null||this.leaving||await this.order({do:`revive`,player:t.id(),...e===void 0?{}:{tile:e}},null)===null&&await this.restart(await this.snapshot(),{curtain:h(`cheat_panel.curtain.revive`),welcome:h(`cheat_panel.revived`),camera:null,paused:!1,tab:`me`})}},qt=[`gold`,`troops`,`unlock`,`instant`,`ready`,`invincible`],Jt={me:`cheat_panel.switched_on.me`,nations:`cheat_panel.switched_on.nations`,all:`cheat_panel.switched_on.all`};function Yt(e){return h(`cheat_panel.refusal.${e}`)}function Xt(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0&&e!==!1&&!(Array.isArray(e)&&e.length===0)))}function Zt(e){return e.do===`attack`||e.do===`pact`&&e.pact===`war`||e.do===`crowd`&&(e.crowd===`wars`||e.crowd===`bombs`)}function Qt(e){return e.startsWith(`sky_`)}var D=[{key:`bombs`,shows:[[`atom`,`war/atom-hit`],[`hydrogen`,`war/hydrogen-hit`],[`mirv_opens`,`war/mirv-opens`],[`mirv_lance`,`war/mirv-lance`],[`mirv_end`,`war/mirv-end`],[`strike`,`war/strike-hit`],[`bomb_stick`,`war/bomb-stick`],[`emp_hit`,`war/emp-hit`],[`omen_atom`,`war/omen-atom`],[`omen_hydrogen`,`war/omen-hydrogen`],[`omen_mirv`,`war/omen-mirv`],[`omen_strike`,`war/omen-strike`],[`omen_emp`,`war/omen-emp`],[`silo_launch`,`war/atom-launch`],[`silo_launch_big`,`war/hydrogen-launch`],[`emp_launch`,`war/emp-launch`],[`sam_launch`,`war/sam-launch`],[`shot_down`,`war/intercept`],[`emp_stopped`,`war/emp-stopped`]]},{key:`front`,shows:[[`front_advance`,null],[`front_skirmish`,null],[`front_battle`,null],[`front_breakthrough`,null],[`front_furnace`,null],[`front_siege`,null]]},{key:`sea`,shows:[[`ship_launched`,`build/warship`],[`cannon`,`war/shell`],[`shell_hit`,`war/shell-hit`],[`sea_launch`,`war/sea-launch`],[`surfaces`,`war/surface`],[`dives`,`war/dive`],[`boarded`,`build/captured`],[`beach`,`war/beach`],[`warship_lost`,`war/warship-lost`],[`submarine_lost`,`war/sub-lost`],[`carrier_lost`,`war/carrier-lost`],[`trade_lost`,`war/ship-sinks`],[`ice_shatters`,null],[`bridge_snaps`,`bridge/broken`]]},{key:`air`,shows:[[`take_off`,`war/bomber-off`],[`catapult`,`war/catapult`],[`dogfight`,`war/gun-burst`],[`paradrop`,`war/paradrop`],[`jet_lost`,`war/plane-falls`],[`bomber_lost`,`war/bomber-falls`],[`transport_lost`,`war/plane-falls`]]},{key:`country`,shows:[[`building_done`,`build/done`],[`building_better`,`build/upgrade`],[`building_falls`,`build/destroyed`],[`power_back`,`build/on`],[`coins`,`state/gold`],[`country_falls`,`state/nation-falls`],[`firework`,`world/fireworks`]]},{key:`influence`,shows:[[`grid_falls`,null],[`transformer_blows`,null],[`town_relights`,null],[`purse_opens`,null],[`land_pays`,null]]},{key:`sky`,shows:[[`sky_rain`,null],[`sky_storm`,null],[`sky_snow`,null],[`sky_aurora`,null]]}],$t=[`attack`,`landing`,`strike`,`airborne`,`nuke`,`mirv`,`fleet`,`betrayal`],en=[`amb/space`,`amb/sky`,`amb/sea`,`amb/land`,`amb/south`,`amb/savanna`,`amb/jungle`,`amb/desert`,`amb/cold`,`amb/rain`,`amb/storm`,`amb/night`,`amb/city`,`amb/farm`,`amb/forest`,`amb/factory`,`amb/port`,`amb/airport`,`amb/mine`,`amb/pump`,`amb/silo`,`amb/radar`];function tn(e){return e.replace(`/`,`_`)}var nn=new Map(D.flatMap(e=>e.shows)),rn=.6,an={...Object.fromEntries(D.find(e=>e.key===`front`).shows.map(([e])=>[e,{every:100,times:70}])),firework:{every:380,times:7},dogfight:{every:450,times:5},transformer_blows:{every:160,times:12},land_pays:{every:220,times:14}},on={front_advance:`war/front-advance`,front_skirmish:`war/front-skirmish`,front_battle:`war/front-battle`,front_breakthrough:`war/front-breakthrough`,front_furnace:`war/front-furnace`,front_siege:`war/front-siege`},O=null;function sn(e,t,n,r){if(e.startsWith(`alert_`))return;let{camera:i,view:a,eventBus:o}=t.place,s=i.screenToWorldCoordinatesFloat(n,r);if(Qt(e)){a.callSky(e.slice(4),s.x,s.y);return}let c=t.me()?.smallID()??0,l=nn.get(e)??null,u=new vt(i,t.game),d=()=>{if(a.playScene(e,s.x,s.y,c),l===null)return;let t=u.atPoint(s.x,s.y,{size:_t[l],carries:xt[l],least:rn});t!==null&&o.emit(new Ct(l,t))};O?.(),d();let f=an[e];if(f===void 0)return;let m=on[e];m!==void 0&&p(m,rn);let ee=f.times-1,te=setInterval(()=>{d(),--ee<=0&&O?.()},f.every);O=()=>{clearInterval(te),m!==void 0&&p(m,0),O=null}}function cn(e,t){let n=t.me(),r=t.countries().find(e=>e!==n)??null,i=r===null?null:r.nameLocation()??null,{game:a}=t;document.querySelector(`alert-frame`)?.raise({kind:e,by:r,place:null,from:i!==null&&a.isValidCoord(Math.round(i.x),Math.round(i.y))?a.ref(Math.round(i.x),Math.round(i.y)):null})}var ln=[`victory`,`defeat`],un=!1;async function dn(e,t){let n=t.me();if(n===null||un)return;let{eventBus:i}=t.place;if(i.emit(new Ct(`state/${e}`)),!Dt())return;O?.(),un=!0;let a=t.game,o=a.numLandTiles()-a.numTilesWithFallout();i.emit(new mt(n,2400));try{await Tt({kind:e,title:h(`win_modal.${e===`victory`?`you_won`:`died`}`),line:h(`win_modal.finale_won`,{pct:r(n.numTilesOwned()/Math.max(1,o)),time:f(a.elapsedGameSeconds())}),...Et(n)})}finally{un=!1}}var fn=[[o.TransportShip,{icon:`boat`,key:`boat`}],[o.TradeShip,{icon:`trade-ship`,key:`trade_ship`}],[o.CargoPlane,{icon:`airport`,key:`cargo_plane`}],[o.FighterJet,{icon:`airport`,key:`fighter_jet`}],[o.TransportPlane,{icon:`airlift`,key:`transport_plane`}]],pn=new Set([o.AtomBomb,o.HydrogenBomb,o.MIRV,o.EmpMissile]),mn=new Map([...et.flatMap(e=>e.items.map(e=>[e.type,e])),...fn]);function hn(e){return mn.get(e)?.icon??`target`}function k(e){let t=mn.get(e);return t===void 0?e:h(`unit_type.${t.key}`)}var gn=et.map(e=>({key:e.key,types:e.items.map(e=>e.type).filter(e=>!pn.has(e))})).filter(e=>e.types.length>0),_n=[...mn.keys()].filter(e=>!pn.has(e)),vn=[1,1,1],A=[.16,.78,.45],j=[.93,.26,.25],yn=24,bn=12,xn=60,Sn=90,Cn=12,wn=class{constructor(e){this.desk=e,this.tool=null,this.pointer=null,this.tag=null,this.tagKey=``,this.lastRead=0,this.stroke=null,this.pickedUp=null,this.offTick=null,this.mapTool={click:(e,t)=>this.click(e,t),drop:()=>this.drop()},this.onMove=e=>{this.pointer={x:e.x,y:e.y},this.tool!==null&&(this.placeTag(),performance.now()-this.lastRead>=xn&&this.read())},this.onOtherTool=()=>{if(this.tool===null)return;let{ui:e}=this.desk.place;(We(e)!==null||e.ghostStructure!==null)&&this.drop()},this.onBrushDown=e=>{this.tool?.kind!==`paint`||this.tool.whole||e.button!==0||!kn(e.target)||(e.preventDefault(),e.stopImmediatePropagation(),document.activeElement?.blur(),this.stroke={pointer:e.pointerId,at:null,when:0},this.dab(e.clientX,e.clientY))},this.onBrushMove=e=>{this.stroke?.pointer===e.pointerId&&performance.now()-this.stroke.when>=Sn&&this.dab(e.clientX,e.clientY)},this.onBrushUp=e=>{this.stroke?.pointer===e.pointerId&&(e.stopImmediatePropagation(),e.type===`pointerup`&&this.dab(e.clientX,e.clientY),this.stroke=null)};let{eventBus:t}=e.place;t.on(Je,this.onMove),t.on(Qe,this.onOtherTool),this.offTick=e.onTick(()=>this.read()),window.addEventListener(`pointerdown`,this.onBrushDown,!0),window.addEventListener(`pointermove`,this.onBrushMove,!0),window.addEventListener(`pointerup`,this.onBrushUp,!0),window.addEventListener(`pointercancel`,this.onBrushUp,!0)}dispose(){this.drop();let{eventBus:e}=this.desk.place;e.off(Je,this.onMove),e.off(Qe,this.onOtherTool),this.offTick?.(),window.removeEventListener(`pointerdown`,this.onBrushDown,!0),window.removeEventListener(`pointermove`,this.onBrushMove,!0),window.removeEventListener(`pointerup`,this.onBrushUp,!0),window.removeEventListener(`pointercancel`,this.onBrushUp,!0),this.tag?.remove(),this.tag=null}get current(){return this.tool}picked(){if(this.pickedUp===null)return null;let e=this.desk.game.unit(this.pickedUp);return e===void 0||!e.isActive()?(this.pickedUp=null,null):e}letGo(){this.pickedUp=null,this.read(),this.desk.changed()}arm(e){let{ui:t,eventBus:n}=this.desk.place;(We(t)!==null||t.operationsOpen===!0)&&(Ke(t,null),t.operationsOpen=!1,n.emit(new Qe)),t.ghostStructure!==null&&(t.ghostStructure=null,n.emit(new Ge(null))),this.tool=e,t.mapTool=this.mapTool,document.body.classList.add(`sov-cheat-aim`),this.read(),this.desk.changed()}drop(){this.tool!==null&&(this.tool=null,this.stroke=null,this.desk.place.ui.mapTool=null,document.body.classList.remove(`sov-cheat-aim`),this.desk.place.view.setZones(`tool`,[]),this.tag?.classList.remove(`is-on`),this.tagKey=``,this.desk.changed())}dab(e,t){let{tool:n,stroke:r}=this;if(n?.kind!==`paint`||r===null)return;let i=this.tileAt(e,t);if(i===null)return;let a=r.at;if(r.at=i,r.when=performance.now(),a===i)return;let{game:o}=this.desk,s=a??i,[c,l]=[o.x(s),o.y(s)],[u,d]=[o.x(i)-c,o.y(i)-l],f=Math.min(12,Math.max(1,Math.ceil(Math.hypot(u,d)/Math.max(1,n.radius))));for(let e=1;e<=f;e++){let t=Math.round(c+u*e/f),r=Math.round(l+d*e/f);o.isValidCoord(t,r)&&this.paint(n,o.ref(t,r))}}paint(e,t){this.desk.order({do:`paint`,player:e.player,tile:t,radius:e.radius,...e.whole?{whole:!0}:{}},null)}click(e,t){let{tool:n,desk:r}=this;if(n===null)return;let{camera:i}=r.place;if(i.onGlobe()&&Dn(n)){i.diveOnClick(e,t);return}let a=this.tileAt(e,t);if(a!==null)switch(this.pointer={x:e,y:t},n.kind){case`place`:r.order({do:`place`,player:n.player,unit:n.unit,tile:a,level:n.level,count:n.count},h(`cheat_panel.said.placed`,{unit:k(n.unit),name:this.nameOf(n.player)}));return;case`paint`:this.paint(n,a);return;case`edit`:this.edit(n,a);return;case`attack`:r.order({do:`attack`,player:n.player,attack:n.attack,tile:a,share:n.share,count:n.count},n.attack===`attack`?h(`cheat_panel.said.massing`,{name:this.nameOf(n.player)}):h(`cheat_panel.said.ordered`,{order:h(`cheat_panel.attack.${n.attack}`),name:this.nameOf(n.player)}));return;case`influence`:this.cast(n,a);return;case`event`:r.order({do:`event`,kind:n.event,tile:a},h(`cheat_panel.said.event`,{name:M(n.event)}));return;case`show`:sn(n.show,r,e,t);return;case`pick`:{let e=this.countryAt(a);if(e===null)return;let{take:t}=n;this.drop(),t(e);return}case`revive`:this.drop(),r.revive(a);return}}cast({player:e,influence:t,gold:n},r){this.desk.order({do:`influence`,player:e,kind:t,...r===null?{}:{tile:r},...t===`bounty`?{gold:n}:{}},h(`cheat_panel.said.ordered`,{order:h(`influence.name.${t}`),name:this.nameOf(e)}))}edit(e,t){let n=this.unitAt(t);if(n===null){this.desk.say(h(`cheat_panel.refusal.no_unit`),`bad`);return}if(e.edit===`inspect`){this.pickedUp=n.id(),this.desk.changed();return}this.change(n,e.edit,e.player)}change(e,t,n){this.desk.order({do:`edit`,unit:e.id(),edit:t,...t===`own`&&n!==null?{player:n}:{}},h(`cheat_panel.said.edited`,{edit:h(`cheat_panel.edit.${t}`),unit:k(e.type())}))}nameOf(e){let t=this.desk.player(e);return t===null?h(`cheat_panel.nobody`):t.displayName()}tileAt(e,t){let{game:n,place:r}=this.desk,i=r.camera.screenToWorldCoordinates(e,t);return n.isValidCoord(i.x,i.y)?n.ref(i.x,i.y):null}countryAt(e){let t=this.desk.game.owner(e);return t.isPlayer()?t:null}unitAt(e){let{game:t,place:n}=this.desk,r=Math.max(2,yn/n.camera.scale),i=t.nearbyUnits(e,r,_n,void 0,!0).filter(({unit:e})=>c.has(e.type())||this.desk.sees(e));return i.sort((e,t)=>e.distSquared-t.distSquared),i[0]?.unit??null}read(){if(this.onOtherTool(),this.tool===null)return;this.lastRead=performance.now();let e=this.pointer,t=e===null?null:this.tileAt(e.x,e.y),n=t===null?null:this.reading(this.tool,t);this.desk.place.view.setZones(`tool`,n?.zones??[]),this.showTag(n)}reading(e,t){let n=this.desk.place.camera.onGlobe()&&Dn(e)?h(`cheat_panel.tool.dive`):null;switch(e.kind){case`place`:{if(e.unit===o.MilitaryBridge)return this.bridgeReading(e,t);let n=Mt(this.desk.game,e.unit,e.level),r=this.placeRefusal(e.unit,t);return{title:`${k(e.unit)} · ${this.nameOf(e.player)}`,detail:r??this.amountText(e),bad:r!==null,zones:[...n>0?[this.zone(t,n,vn,.05,.7)]:[],this.zone(t,4,r===null?A:j,.25,.95)]}}case`paint`:{let n=this.colorOf(e.player),r=this.countryAt(t),i=e.whole&&r===null;return{title:e.player===null?h(`cheat_panel.tool.unpaint`):h(`cheat_panel.tool.paint`,{name:this.nameOf(e.player)}),detail:i?h(`cheat_panel.tool.paint_nobody`):e.whole?h(`cheat_panel.tool.paint_whole`,{name:r.displayName()}):``,bad:i,zones:e.whole?[]:[this.zone(t,e.radius+.5,n,.22,1)]}}case`edit`:{if(n!==null)return{title:h(`cheat_panel.edit.${e.edit}`),detail:n,bad:!1,zones:[]};let r=this.unitAt(t),i=this.picked(),a=[];if(i!==null&&a.push(this.zone(i.tile(),6,vn,.18,1)),r===null)return{title:h(`cheat_panel.tool.edit_none`),detail:``,bad:!1,zones:a};a.push(this.zone(r.tile(),6,A,.2,1));let o=`${k(r.type())} · ${r.owner().displayName()}`;return{title:e.edit===`inspect`?o:h(`cheat_panel.edit.${e.edit}`),detail:e.edit===`inspect`?this.stateText(r):o,bad:!1,zones:a}}case`attack`:{let n=this.countryAt(t),r=n!==null&&n.id()===e.player;return{title:`${this.nameOf(e.player)} · ${h(`cheat_panel.attack.${e.attack}`)}`,detail:r?h(`cheat_panel.refusal.own_land`):h(`cheat_panel.tool.on`,{name:n===null?h(`cheat_panel.free_land`):n.displayName()})+this.forceText(e),bad:r,zones:[this.zone(t,this.blast(e.attack),r?j:A,.16,.95)]}}case`influence`:return this.influenceReading(e,t);case`event`:{let n=E[e.event],{game:r}=this.desk,i=r.worldEvents.all().some(t=>t.kind===e.event),a=i||!tt(r,e.event,t),o=at(r,n.radius);return{title:M(e.event),detail:a?h(i?`cheat_panel.refusal.running`:r.isLand(t)?`cheat_panel.refusal.needs_water`:`cheat_panel.refusal.needs_land`):this.waterNote(e.event,t,o),bad:a,zones:n.radius===0?[]:[this.zone(t,o,a?j:A,.14,.9)]}}case`show`:return{title:h(`cheat_panel.show.${e.show}`),detail:n??h(`cheat_panel.tool.show`),bad:!1,zones:[]};case`pick`:{let e=this.countryAt(t);return{title:e===null?h(`cheat_panel.tool.pick`):e.displayName(),detail:``,bad:!1,zones:[]}}case`revive`:{let e=!this.desk.game.isLand(t);return{title:h(`cheat_panel.tool.revive`),detail:e?h(`cheat_panel.refusal.needs_land`):``,bad:e,zones:[this.zone(t,14,e?j:A,.2,.95)]}}}}waterNote(e,t,n){let{game:r}=this.desk,{water:i,closes:a}=E[e];if(i!==void 0&&!r.config().seasons())return h(`cheat_panel.tool.no_seasons`);let o=a===ot.Flood;if(i!==`dry`&&!o)return``;let s=we(r),[c,l]=[r.x(t)>>1,r.y(t)>>1],u=n>>1;for(let e=Math.max(0,l-u);e<=l+u&&e<s.height;e++){let t=Math.floor(Math.sqrt(u*u-(e-l)*(e-l)));for(let n=c-t;n<=c+t;n++){let t=e*s.width+On(n,s.width);if(o?s.rank(t)>0:s.isRiver(t))return``}}return h(`cheat_panel.tool.no_river_${o?`flood`:`dry`}`)}influenceReading(e,t){let n=this.countryAt(t);n===null&&this.near(t,bn,t=>{let r=this.countryAt(t);return r===null||r.id()===e.player?!1:(n=r,!0)});let r=n===null?`no_target`:n.id()===e.player?`own_land`:n.type()===y.Bot&&e.influence!==`guerrilla`?`tribe`:null,i=e.influence===`bounty`?` · ${w(e.gold)}`:``;return{title:`${this.nameOf(e.player)} · ${h(`influence.name.${e.influence}`)}`,detail:r===null?h(`cheat_panel.tool.on`,{name:n.displayName()})+i:h(`cheat_panel.refusal.${r}`),bad:r!==null,zones:[this.zone(t,e.influence===`guerrilla`?45:8,r===null?A:j,.16,.95)]}}bridgeReading(e,t){let{game:n}=this.desk,r=this.desk.player(e.player),i=r===null?null:En(n,r,t),a=i===null?[]:ye(n,i.near,i.far);return{title:`${k(e.unit)} · ${this.nameOf(e.player)}`,detail:i===null?h(`cheat_panel.refusal.no_crossing`):``,bad:i===null,zones:[i===null?this.zone(t,4,j,.25,.95):{circles:a.map(e=>({x:n.x(e),y:n.y(e),r:2})),color:A,fill:.25,line:.95}]}}placeRefusal(e,t){let{game:n}=this.desk,r=e===o.Warship||e===o.Submarine||e===o.AircraftCarrier,i=e===o.Port||e===o.CoastalBattery||e===o.Fishery;return this.near(t,bn,e=>r?n.isWater(e):n.isLand(e)&&!n.isImpassable(e)&&(!i||n.isShore(e)))?null:h(`cheat_panel.refusal.${r?`needs_water`:i?`needs_shore`:`needs_land`}`)}near(e,t,n){let{game:r}=this.desk;if(n(e))return!0;let[i,a]=[r.x(e),r.y(e)];for(let e=a-t;e<=a+t;e++)for(let a=i-t;a<=i+t;a++)if(r.isValidCoord(a,e)&&n(r.ref(a,e)))return!0;return!1}amountText(e){let t=[];return e.count>1&&t.push(`× ${e.count}`),e.level>1&&t.push(h(`cheat_panel.level`,{level:e.level})),t.join(` · `)}stateText(e){let t=[];return e.level()>1&&t.push(h(`cheat_panel.level`,{level:e.level()})),e.hasHealth()&&t.push(ee(e.health()/e.maxHealth()*100)),t.join(` · `)}forceText(e){if(Tn.has(e.attack)){let t=this.desk.player(e.player);return t===null?``:` · ${h(`cheat_panel.soldiers`,{troops:C(t.troops()*e.share)})}`}return e.count===1?``:` · × ${e.count}`}blast(e){let t=this.desk.game.config();switch(e){case`atom`:return t.nukeMagnitudes(o.AtomBomb).outer;case`hydrogen`:return t.nukeMagnitudes(o.HydrogenBomb).outer;case`mirv`:return 95;case`emp`:return 15;case`salvo`:case`bombers`:return 25;default:return 8}}colorOf(e){let t=this.desk.player(e);if(t===null)return vn;let{r:n,g:r,b:i}=t.territoryColor().toRgb();return[n/255,r/255,i/255]}zone(e,t,n,r,i){let{game:a}=this.desk;return{circles:[{x:a.x(e),y:a.y(e),r:t}],color:n,fill:r,line:i}}showTag(e){if(e===null||this.pointer===null){this.tag?.classList.remove(`is-on`),this.tagKey=``;return}this.tag===null&&(this.tag=document.createElement(`div`),this.tag.className=`sov-aim-tag sov-cheat-tag`,document.body.appendChild(this.tag));let t=`${e.bad}|${e.title}|${e.detail}`;if(t!==this.tagKey){this.tagKey=t;let n=document.createElement(`b`);n.textContent=e.title;let r=[n];if(e.detail!==``){let t=document.createElement(`span`);t.textContent=e.detail,r.push(t)}this.tag.replaceChildren(...r),this.tag.dataset.kind=e.bad?`bad`:`good`}this.tag.classList.add(`is-on`),this.placeTag()}placeTag(){let e=this.pointer;if(this.tag===null||e===null)return;let t=document.elementFromPoint(e.x,e.y);this.tag.classList.toggle(`is-away`,t!==null&&!kn(t));let n=this.tag.offsetWidth,r=this.tag.offsetHeight,{classList:i,style:a}=document.body,o=i.contains(`sov-cheats-docked`)&&parseFloat(a.getPropertyValue(`--sov-cheats-w`))||0,s=window.innerWidth-Cn-o,c=e.x+22+n>s?e.x-18-n:e.x+22,l=Math.max(Cn,e.y-r-6);this.tag.style.transform=`translate(${Math.round(c)}px, ${Math.round(l)}px)`}},Tn=new Set([`attack`,`landing`,`assault`]);function En(e,t,n){let r=gt(e,t),i=be(e,t.smallID(),n,e=>r(e)?null:`peace`,()=>!0);return typeof i==`string`?i===`no_bank`||i===`too_wide`?ve(e,n,r):null:i}function Dn(e){return e.kind===`edit`||e.kind===`show`&&Qt(e.show)}function On(e,t){return(e%t+t)%t}function kn(e){return e instanceof Element&&e.id===`game-input-overlay`}function M(e){return h(`cheat_panel.event.${E[e].key}`)}var An=40,jn=10,Mn=class{constructor(e,t,n,r=n=>new kt(e,t,n),i=()=>performance.now()){this.start=e,this.clientID=t,this.rules=n,this.makeEngine=r,this.now=i,this.stopped=null,this.engine=null}cancel(){this.stopped=`cancel`,this.engine?.cleanup()}stopHere(){this.stopped??=`here`}async run(e,t,n,r,i){let a=Math.max(1,(n-t)*jn),o=this.makeEngine(e);this.engine=o;try{if(await o.initialize(),this.called())return null;let e=0,n=(t,n)=>Array.from({length:t},(t,r)=>({turnNumber:e++,intents:r===0&&n!==void 0?[{type:`cheat_order`,clientID:this.clientID,order:{do:`rules`,rules:n}}]:[]})),s=this.now(),c=0,l=!1;for(;c<a&&this.stopped===null&&!l;){let e=Math.min(An,a-c);if(l=await this.guard(o.runQuietly(n(e,c===0?Nn(this.rules,r):void 0))),this.called())return null;c+=e;let u=this.now()-s;i({share:c/a,seconds:t+c/jn,leftMs:c<4*An?null:u/c*(a-c)})}if(await this.guard(o.runQuietly(n(3,this.rules))),this.called())return null;let u=await this.guard(o.snapshot(x.gitCommit()));return this.called()?null:{snapshot:u,seconds:t+c/jn,won:l}}catch(e){if(this.called())return null;throw e}finally{o.cleanup(),this.engine=null}}called(){return this.stopped===`cancel`}guard(e){return new Promise((t,n)=>{let r=setInterval(()=>{this.called()&&(clearInterval(r),n(Error(`the jump was called off`)))},50);e.then(e=>{clearInterval(r),t(e)},e=>{clearInterval(r),n(e)})})}};function Nn(e,t){return{...e,invincible:e.invincible===void 0||e.invincible===`me`?`me`:`all`,...t===`nation`?{autoplay:!0}:{}}}var Pn=320,Fn=class{constructor(e){this.desk=e,this.jump=null,this.trip=null,this.kept=[],this.working=!1}dispose(){this.cancel()}get journey(){return this.trip}get markers(){return this.kept}get busy(){return this.working||this.jump!==null||this.desk.busy}refusal(){return ft(this.desk.game)?this.desk.game.inSpawnPhase()?h(`cheat_panel.refusal.spawning`):null:h(`cheat_panel.time.not_here`)}async jumpTo(e,t){let{desk:n}=this,r=n.game.elapsedGameSeconds();if(this.busy||this.refusal()!==null||e*60<=r)return;let{start:i,clientID:o}=n.place,s=n.paused,c=new Mn(i,o,n.cheats);this.jump=c,this.trip={minute:e,progress:{share:0,seconds:r,leftMs:null},landing:!1},n.setPaused(!0),n.changed();let l=()=>{this.jump=null,this.trip=null,s||n.setPaused(!1),n.changed()};try{let i=await n.snapshot(),o=He(i)?.slice()??null,u=Oe(i)?.slice()??null,d=await c.run(i,r,e*60,t,e=>{this.trip!==null&&(this.trip={...this.trip,progress:e}),n.changed()});if(d===null){l(),n.say(h(`cheat_panel.time.called_off`));return}this.trip!==null&&(this.trip={...this.trip,landing:!0}),n.changed();let f=a(d.seconds),p=ke(d.snapshot,u);await n.restart(Ie(p,o),{curtain:h(`cheat_panel.curtain.jump`,{time:f}),welcome:h(d.won?`cheat_panel.time.won`:`cheat_panel.time.arrived`,{time:f}),paused:s,tab:`time`})}catch(e){console.error(`The jump ahead failed`,e),l(),n.say(h(`cheat_panel.time.jump_failed`),`bad`)}}cancel(){this.jump?.cancel()}stopHere(){this.jump?.stopHere()}async load(){try{this.kept=await m.markers()}catch(e){console.warn(`The return points could not be read`,e),this.kept=[]}this.desk.changed()}readable(e){return e.commit===x.gitCommit()}async mark(){if(this.busy||this.refusal()!==null)return;let{desk:e}=this,{game:t}=e;this.working=!0,e.changed();try{let[n,r]=await Promise.all([e.snapshot(),e.place.view.takePicture(Pn)]),i=t.elapsedGameSeconds();await m.addMarker({id:crypto.randomUUID(),name:``,createdAt:Date.now(),seconds:i,tick:t.ticks(),map:t.config().gameConfig().gameMap,commit:x.gitCommit(),picture:r?.toDataURL(`image/jpeg`,.8)??null,camera:e.cameraNow()},n),e.say(h(`cheat_panel.time.marked`,{time:a(i)}),`good`)}catch(t){console.error(`The return point could not be kept`,t),e.say(h(`cheat_panel.time.mark_failed`),`bad`)}this.working=!1,await this.load()}async goBack(e){if(this.busy)return;let t=await m.markerGame(e.id);if(t===void 0){this.desk.say(h(`cheat_panel.restart_failed`),`bad`),await this.load();return}let n=a(e.seconds);await this.desk.restart(t,{curtain:h(`cheat_panel.curtain.back`,{time:n}),welcome:h(`cheat_panel.time.back`,{time:n}),camera:e.camera,tab:`time`},e.picture)}async rename(e,t){await m.renameMarker(e.id,t.trim().slice(0,60)),await this.load()}async remove(e){await m.removeMarker(e.id),await this.load()}async open(e){if(this.busy)return;let{desk:n}=this;this.working=!0,n.changed();try{let r=await fetch(ae(e.file));if(!r.ok)throw Error(`HTTP ${r.status}`);let i=await t(new Uint8Array(await r.arrayBuffer()));await n.restart(i,{curtain:h(`cheat_panel.curtain.ready`),welcome:h(`cheat_panel.time.ready_open`,{minute:e.minute}),camera:null,tab:`time`,autosaveID:null})}catch(e){console.error(`The ready game could not be opened`,e),n.say(h(`cheat_panel.restart_failed`),`bad`)}this.working=!1,n.changed()}},In=60;function Ln(e){let t=e.cosmetics.flag,n=e.territoryColor().toHex();return t?S`<img
        class="ct-flag"
        src=${ae(t)}
        alt=""
        style="--nation:${n}"
      />`:S`<i class="ct-flag" style="--nation:${n}"></i>`}function Rn(e,t){if(e===t.me())return h(`cheat_panel.you`);let n=t.game.numLandTiles()-t.game.numTilesWithFallout();return r(e.numTilesOwned()/Math.max(1,n))}function zn(e){return e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase()}var N=class extends ce{constructor(...e){super(...e),this.value=null,this.label=``,this.nobody=null,this.except=null,this.open=!1,this.search=``,this.onMap=()=>{this.open=!1,this.tools.arm({kind:`pick`,take:e=>this.choose(e.id())})},this.toggle=async()=>{this.open=!this.open,this.open&&(await this.updateComplete,this.querySelector(`input`)?.focus(),this.querySelector(`.ct-country-list`)?.scrollIntoView({block:`nearest`,behavior:`smooth`}))},this.onKey=e=>{if(e.key===`Escape`)e.stopPropagation(),this.open=!1;else if(e.key===`Enter`){let e=this.found()[0];e!==void 0&&this.choose(e.id())}}}createRenderRoot(){return this}choose(e){this.open=!1,this.search=``,this.take(e)}found(){let e=zn(this.search.trim()),t=this.desk.countries().filter(e=>e.id()!==this.except),n=this.desk.me(),r=e=>e===n?0:e.type()===y.Bot?2:1;return t.filter(t=>e===``||zn(t.displayName()).includes(e)).sort((e,t)=>r(e)-r(t)).slice(0,In)}render(){let e=this.desk.player(this.value);return S`
      <div class="ct-country">
        <button
          type="button"
          class="ct-country-now"
          aria-expanded=${this.open}
          aria-label=${this.label}
          @click=${this.toggle}
        >
          ${e===null?S`<i class="ct-flag is-none"></i>`:Ln(e)}
          <b>
            ${e?.displayName()??this.nobody??h(`cheat_panel.choose_country`)}
          </b>
          ${e===null?v:S`<span>${Rn(e,this.desk)}</span>`}
          <of-icon name="chevron-down" .size=${10}></of-icon>
        </button>
        <button
          type="button"
          class="ct-btn is-round"
          title=${h(`cheat_panel.pick_on_map`)}
          aria-label=${h(`cheat_panel.pick_on_map`)}
          @click=${this.onMap}
        >
          <of-icon name="picker" .size=${13}></of-icon>
        </button>
      </div>
      ${this.open?this.list():v}
    `}list(){let e=this.found();return S`<div class="ct-country-list">
      <label class="ct-search">
        <of-icon name="search" .size=${11}></of-icon>
        <input
          type="text"
          autocomplete="off"
          spellcheck="false"
          placeholder=${h(`cheat_panel.search_country`)}
          .value=${this.search}
          @input=${e=>this.search=e.target.value}
          @keydown=${this.onKey}
        />
      </label>
      <div class="ct-country-rows" role="listbox" aria-label=${this.label}>
        ${this.nobody===null?v:S`<button
                type="button"
                role="option"
                aria-selected=${this.value===null}
                @click=${()=>this.choose(null)}
              >
                <i class="ct-flag is-none"></i><b>${this.nobody}</b>
              </button>`}
        ${e.map(e=>S`<button
              type="button"
              role="option"
              aria-selected=${e.id()===this.value}
              @click=${()=>this.choose(e.id())}
            >
              ${Ln(e)}<b>${e.displayName()}</b>
              <span>
                ${e.type()===y.Bot?h(`cheat_panel.tribe`):Rn(e,this.desk)}
              </span>
            </button>`)}
        ${e.length===0?S`<p class="ct-empty">
                ${h(`cheat_panel.no_country_found`)}
              </p>`:v}
      </div>
    </div>`}};d([_({attribute:!1})],N.prototype,`desk`,void 0),d([_({attribute:!1})],N.prototype,`tools`,void 0),d([_({attribute:!1})],N.prototype,`value`,void 0),d([_({attribute:!1})],N.prototype,`take`,void 0),d([_({attribute:!1})],N.prototype,`label`,void 0),d([_({attribute:!1})],N.prototype,`nobody`,void 0),d([_({attribute:!1})],N.prototype,`except`,void 0),d([g()],N.prototype,`open`,void 0),d([g()],N.prototype,`search`,void 0),N=d([b(`cheat-country`)],N);var P=class extends ce{constructor(...e){super(...e),this.beat=0,this.beats=0,this.offs=[]}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.offs=[this.desk.watch(()=>this.requestUpdate())],this.beat>0&&this.offs.push(this.desk.onTick(()=>{++this.beats%this.beat===0&&this.onBeat()}))}disconnectedCallback(){for(let e of this.offs)e();this.offs=[],super.disconnectedCallback()}pick(e){this.picks={...this.picks,...e},this.keep(e)}onBeat(){this.requestUpdate()}};d([_({attribute:!1})],P.prototype,`desk`,void 0),d([_({attribute:!1})],P.prototype,`tools`,void 0),d([_({attribute:!1})],P.prototype,`travel`,void 0),d([_({attribute:!1})],P.prototype,`picks`,void 0),d([_({attribute:!1})],P.prototype,`keep`,void 0);function F(e,t,n=v){return S`<section class="ct-group">
    <header class="ct-group-head">
      <h3>${e}</h3>
      ${n}
    </header>
    ${t}
  </section>`}function I(e,t=``){return S`<div class="ct-sheet ${t}">${e}</div>`}function L(e,t,n,r,i=``){let a=t.findIndex(e=>e.value===n);return S`<div
    class="ct-choices ${i} ${a<0?`is-none`:``}"
    role="radiogroup"
    aria-label=${e}
    style="--n:${t.length};--i:${Math.max(0,a)}"
  >
    ${t.map(e=>S`<button
          type="button"
          role="radio"
          aria-checked=${e.value===n}
          title=${e.title??v}
          aria-label=${e.title??e.text}
          data-cheat=${e.cheat??v}
          ?disabled=${e.disabled===!0}
          @click=${()=>r(e.value)}
        >
          ${e.icon===void 0?v:S`<of-icon .name=${e.icon} .size=${13}></of-icon>`}
          ${e.text===``?v:S`<span>${e.text}</span>`}
        </button>`)}
  </div>`}function R(e,t,n,r,i=``){return S`<div class="ct-row ${i}">
    ${e===null?v:S`<i class="ct-badge"><of-icon .name=${e} .size=${14}></of-icon></i>`}
    <div class="ct-row-words">
      <b>${t}</b>
      ${n===``?v:S`<span>${n}</span>`}
    </div>
    ${r}
  </div>`}function z(e,t,n,r,i,a=!1){return S`<button
    type="button"
    class="ct-row ct-flip ${r?`is-on`:``}"
    role="switch"
    aria-checked=${r}
    ?disabled=${a}
    @click=${i}
  >
    ${e===null?v:S`<i class="ct-badge"><of-icon .name=${e} .size=${14}></of-icon></i>`}
    <span class="ct-row-words">
      <b>${t}</b>
      ${n===``?v:S`<span>${n}</span>`}
    </span>
    <i class="ct-switch"></i>
  </button>`}function B(e,t=``){return S`<div class="ct-tiles ${t}">
    ${e.map(e=>S`<button
          type="button"
          class="ct-tile"
          data-tile=${e.key}
          data-tone=${e.tone??v}
          aria-pressed=${e.on??v}
          title=${e.title??v}
          ?disabled=${e.disabled===!0}
          @click=${e.act}
        >
          <of-icon .name=${e.icon} .size=${17}></of-icon>
          <span>${e.text}</span>
        </button>`)}
  </div>`}function V(e,t,{icon:n,kind:r,disabled:i,on:a,title:o,cheat:s}={}){return S`<button
    type="button"
    class="ct-btn ${r===void 0?``:`is-${r}`} ${e===``?`is-round`:``}"
    title=${o??v}
    aria-label=${o??e}
    aria-pressed=${a??v}
    data-cheat=${s??v}
    ?disabled=${i===!0}
    @click=${t}
  >
    ${n===void 0?v:S`<of-icon .name=${n} .size=${13}></of-icon>`}
    ${e===``?v:S`<span>${e}</span>`}
  </button>`}function H(e,t,n,{min:r,max:i,step:a=1},o){let s=(t-r)/(i-r)*100;return S`<label class="ct-slider">
    <span class="ct-slider-head"><span>${e}</span><b>${n}</b></span>
    <input
      type="range"
      min=${r}
      max=${i}
      step=${a}
      .value=${String(t)}
      style="--share:${s}%"
      @input=${e=>o(Number(e.target.value))}
    />
  </label>`}function Bn(e,t,{min:n,max:r},i){let a=e=>a=>i(Math.min(r,Math.max(n,t+e*(a.shiftKey?10:1))));return S`<div class="ct-stepper" role="group" aria-label=${e}>
    <span>${e}</span>
    <button
      type="button"
      aria-label=${h(`cheat_panel.less`)}
      ?disabled=${t<=n}
      @click=${a(-1)}
    >
      <of-icon name="minus" .size=${10}></of-icon>
    </button>
    <b>${t}</b>
    <button
      type="button"
      aria-label=${h(`cheat_panel.more`)}
      ?disabled=${t>=r}
      @click=${a(1)}
    >
      <of-icon name="plus" .size=${10}></of-icon>
    </button>
  </div>`}function U(e){return S`<p class="ct-empty">${e}</p>`}var Vn={"":1,k:1e3,m:1e6,md:1e9,b:1e9,g:1e9};function Hn(e){let t=/^([\d.]+)([a-z]*)$/.exec(e.toLowerCase().replace(/[\s_'’]/g,``).replace(`,`,`.`));if(t===null)return null;let n=Vn[t[2]],r=Number(t[1]);return n===void 0||Number.isNaN(r)?null:r*n}var Un=[`me`,`map`,`nations`,`time`,`show`,`tools`],Wn=[`place`,`paint`,`edit`,`fill`],Gn={tab:`me`,way:`place`,placeFor:null,unit:o.City,level:1,count:1,paintFor:null,erase:!1,radius:12,whole:!1,edit:`inspect`,giveTo:null,crowd:5,country:null,other:null,attack:`attack`,share:.5,salvo:3,influence:`embargo`,bounty:1e6,minute:20,pilot:`nation`,shelf:`bombs`},Kn=`sov-cheat-picks`;function qn(){try{let e=JSON.parse(sessionStorage.getItem(Kn)??`{}`);return{...Gn,...e}}catch{return{...Gn}}}function Jn(e){try{sessionStorage.setItem(Kn,JSON.stringify(e))}catch{}}var Yn={place:`place`,paint:`brush`,edit:`wrench`,fill:`explosion`},Xn={inspect:`search`,level_up:`plus`,level_down:`minus`,heal:`heart`,hurt:`warning`,reload:`cycle`,switch_off:`emp-missile`,switch_on:`bolt`,own:`swap`,destroy:`trash`},Zn=Object.keys(Xn),Qn={ships:`warship`,wars:`sword`,bombs:`atom-bomb`,influences:`cat-influence`},$n=class extends P{constructor(...e){super(...e),this.beat=5}render(){let{way:e}=this.picks;return S`
      ${L(h(`cheat_panel.tab.map`),Wn.map(e=>({value:e,text:h(`cheat_panel.way.${e}`),icon:Yn[e]})),e,e=>this.goWay(e),`is-wide`)}
      ${e===`place`?this.placing():e===`paint`?this.painting():e===`edit`?this.editing():this.filling()}
    `}goWay(e){if(e===`edit`){this.choose({way:e,edit:`inspect`},!0);return}this.pick({way:e}),this.tools.current!==null&&(e===`fill`?this.tools.drop():this.hold())}choose(e,t=!1){this.pick(e),(t||this.holding())&&this.hold()}holding(){return this.tools.current?.kind===this.picks.way}hold(){let e=this.tool();e===null?this.tools.drop():this.tools.arm(e)}tool(){let e=this.picks,t=this.desk.me()?.id()??null;switch(e.way){case`place`:{let n=this.known(e.placeFor)??t;if(n===null)return null;let r=this.levels(e.unit)?e.level:1,{unit:i,count:a}=e;return{kind:`place`,player:n,unit:i,level:r,count:a}}case`paint`:return{kind:`paint`,player:e.erase?null:this.known(e.paintFor)??t,radius:e.radius,whole:e.whole};case`edit`:return{kind:`edit`,edit:e.edit,player:this.known(e.giveTo)??t};case`fill`:return null}}levels(e){return this.desk.game.config().unitInfo(e).upgradable===!0}known(e){return this.desk.player(e)===null?null:e}take(e){let t=this.holding();return V(t?h(`cheat_panel.put_down`):e,()=>t?this.tools.drop():this.hold(),{icon:t?`close`:`place`,kind:t?void 0:`main`})}placing(){let e=this.picks,t=this.holding();return S`
      ${F(h(`cheat_panel.group.for_whom`),S`<cheat-country
          .desk=${this.desk}
          .tools=${this.tools}
          .label=${h(`cheat_panel.group.for_whom`)}
          .value=${this.known(e.placeFor)??this.desk.me()?.id()??null}
          .take=${e=>this.choose({placeFor:e},!0)}
        ></cheat-country>`)}
      ${F(h(`cheat_panel.group.what`),S`${gn.map(n=>n.types.length===0?v:S`<h4 class="ct-shelf">
                  ${h(`build_category.${n.key}`)}
                </h4>
                ${B(n.types.map(n=>({key:n,icon:hn(n),text:k(n),on:t&&e.unit===n,act:()=>t&&e.unit===n?this.tools.drop():this.choose({unit:n},!0)})),`is-five`)}`)}`)}
      ${I([S`<div class="ct-steppers">
          ${this.levels(e.unit)?Bn(h(`cheat_panel.level_word`),e.level,{min:1,max:50},e=>this.choose({level:e})):v}
          ${Bn(h(`cheat_panel.number_word`),e.count,{min:1,max:50},e=>this.choose({count:e}))}
        </div>`])}
      ${this.take(h(`cheat_panel.place_unit`,{unit:k(e.unit)}))}
    `}painting(){let e=this.picks,t=h(`cheat_panel.nobody_land`);return S`
      ${F(h(`cheat_panel.group.land_to`),S`<cheat-country
          .desk=${this.desk}
          .tools=${this.tools}
          .label=${h(`cheat_panel.group.land_to`)}
          .nobody=${t}
          .value=${e.erase?null:this.known(e.paintFor)??this.desk.me()?.id()??null}
          .take=${e=>this.choose({paintFor:e,erase:e===null},!0)}
        ></cheat-country>`)}
      ${F(h(`cheat_panel.group.brush`),I([S`<div class="ct-block ${e.whole?`is-off`:``}">
            ${H(h(`cheat_panel.brush_size`),e.radius,h(`cheat_panel.tiles`,{count:e.radius*2+1}),{min:1,max:80},e=>this.choose({radius:e}))}
          </div>`,z(`land`,h(`cheat_panel.whole_country`),h(`cheat_panel.whole_country_hint`),e.whole,()=>this.choose({whole:!e.whole}))]))}
      ${this.take(h(`cheat_panel.take_brush`))}
    `}editing(){let e=this.picks,t=this.holding(),n=this.tools.picked();return S`
      ${F(h(`cheat_panel.group.on_click`),S`${B(Zn.map(n=>({key:n,icon:Xn[n],text:h(`cheat_panel.edit.${n}`),tone:n===`destroy`?`bad`:void 0,on:t&&e.edit===n,act:()=>t&&e.edit===n?this.tools.drop():this.choose({edit:n},!0)})))}
        ${e.edit===`own`?S`<cheat-country
                .desk=${this.desk}
                .tools=${this.tools}
                .label=${h(`cheat_panel.edit.own`)}
                .value=${this.known(e.giveTo)??this.desk.me()?.id()??null}
                .take=${e=>this.choose({giveTo:e},!0)}
              ></cheat-country>`:v}`)}
      ${F(h(`cheat_panel.group.picked`),n===null?U(h(t?`cheat_panel.nothing_picked`:`cheat_panel.pick_a_tool`)):this.unitCard(n))}
    `}unitCard(e){let t=e.owner(),n=e.type(),r=c.has(n),i=Nt(this.desk.game,e),a=[];(e.level()>1||r)&&a.push([h(`cheat_panel.level_word`),String(e.level())]),e.hasHealth()&&a.push([h(`cheat_panel.health`),`${Math.round(e.health())} / ${Math.round(e.maxHealth())}`]),i!==null&&a.push([h(`cheat_panel.reload`),i===0?h(`cheat_panel.eyes.ready`):h(`cheat_panel.eyes.wait`,{seconds:i})]);let o=t=>()=>this.tools.change(e,t,this.known(this.picks.giveTo));return I([S`<div class="ct-unit">
        <i class="ct-badge is-big">
          <of-icon .name=${hn(n)} .size=${20}></of-icon>
        </i>
        <div class="ct-row-words">
          <b>${k(n)}</b>
          <span>${Ln(t)} ${t.displayName()}</span>
        </div>
        ${V(``,()=>this.desk.place.eventBus.emit(new lt(e)),{icon:`focus`,title:h(`cheat_panel.go_see`)})}
        ${V(``,()=>this.tools.letGo(),{icon:`close`,title:h(`cheat_panel.let_go`)})}
      </div>`,a.length===0?v:S`<dl class="ct-facts">
            ${a.map(([e,t])=>S`<div>
                  <dt>${e}</dt>
                  <dd>${t}</dd>
                </div>`)}
          </dl>`,S`<div class="ct-actions">
        ${r?S`${V(h(`cheat_panel.edit.level_down`),o(`level_down`),{icon:`minus`})}${V(h(`cheat_panel.edit.level_up`),o(`level_up`),{icon:`plus`})}`:v}
        ${V(h(`cheat_panel.edit.heal`),o(`heal`),{icon:`heart`})}
        ${V(h(`cheat_panel.edit.hurt`),o(`hurt`),{icon:`warning`})}
        ${i===null?v:V(h(`cheat_panel.edit.reload`),o(`reload`),{icon:`cycle`})}
        ${r?e.isDisabled()?V(h(`cheat_panel.edit.switch_on`),o(`switch_on`),{icon:`bolt`}):V(h(`cheat_panel.edit.switch_off`),o(`switch_off`),{icon:`emp-missile`}):v}
        ${V(h(`cheat_panel.edit.destroy`),o(`destroy`),{icon:`trash`,kind:`danger`})}
      </div>`])}filling(){let{crowd:e}=this.picks,t=t=>void this.desk.order({do:`crowd`,crowd:t,amount:e},h(`cheat_panel.crowd.${t}_done`));return S`
      <p class="ct-lead">${h(`cheat_panel.crowd.lead`)}</p>
      ${I([S`<div class="ct-block">
          ${H(h(`cheat_panel.crowd.amount`),e,`× ${e}`,{min:1,max:20},e=>this.pick({crowd:e}))}
        </div>`,...pe.map(e=>S`<div class="ct-row">
              <i class="ct-badge">
                <of-icon .name=${Qn[e]} .size=${14}></of-icon>
              </i>
              <div class="ct-row-words">
                <b>${h(`cheat_panel.crowd.${e}`)}</b>
                <span>${h(`cheat_panel.crowd.${e}_hint`)}</span>
              </div>
              ${V(h(`cheat_panel.launch`),()=>t(e),{kind:`main`})}
            </div>`)])}
    `}};$n=d([b(`cheat-tab-map`)],$n);var er=[`navy`,`bombs`,`peace`],tr={navy:`warship`,bombs:`atom-bomb`,peace:`peace`},nr={gold:`me`,unlock:`me`,instant:`me`,ready:`me`},rr=70,ir=600,W=18;async function ar(e,t){let n=t.me();if(n===null||!n.isAlive())return;let r=cr(n,t),i=lr(n,t);switch(e){case`navy`:{t.setRules({...nr,lawless:!0,...G(t)});let e=r===null?null:ur(r,t);if(e===null)break;await or(t,n,e);let a=i===null?null:ur(e,t,rr);i!==null&&a!==null&&(await t.order({do:`pact`,a:n.id(),b:i.id(),pact:`war`},null),await or(t,i,a)),sr(e,t);break}case`bombs`:if(t.setRules({...nr,...G(t)}),t.endTruce(),r===null)break;await t.order({do:`place`,player:n.id(),unit:o.MissileSilo,tile:r,level:5,count:1},null),t.place.eventBus.emit(new ct(n));break;case`peace`:if(t.setRules({ready:`me`,...G(t)}),i===null)break;await t.order({do:`pact`,a:i.id(),b:n.id(),pact:`war`},null),await t.order({do:`pact`,a:i.id(),b:n.id(),pact:`offer`},null);break}t.say(h(`cheat_panel.preset.${e}.done`,{name:i?.displayName()??h(`cheat_panel.nobody`)}),`good`)}async function or(e,t,n){let r=[[o.Warship,4],[o.Submarine,2],[o.AircraftCarrier,1]];await Promise.all(r.map(([r,i])=>e.order({do:`place`,player:t.id(),unit:r,tile:n,level:1,count:i},null)))}function G(e){let{caps:t,seasonShift:n}=e.cheats;return{caps:t,seasonShift:n}}function sr(e,t){let{game:n}=t;t.place.eventBus.emit(new pt(n.x(e),n.y(e)))}function cr(e,t){let n=e.nameLocation();if(n===void 0)return null;let[r,i]=[Math.round(n.x),Math.round(n.y)];return t.game.isValidCoord(r,i)?t.game.ref(r,i):null}function lr(e,t){let n=cr(e,t);if(n===null)return null;let r=null,i=1/0;for(let a of t.countries()){if(a===e||a.type()===y.Bot)continue;let o=cr(a,t);if(o===null)continue;let s=t.game.euclideanDistSquared(n,o);s<i&&([r,i]=[a,s])}return r}function ur(e,t,n=0){let{game:r}=t,[i,a]=[r.x(e),r.y(e)],o=(e,t)=>r.isValidCoord(e,t)&&r.isOcean(r.ref(e,t)),s=(e,t)=>o(e,t)&&o(e-W,t)&&o(e+W,t)&&o(e,t-W)&&o(e,t+W);for(let e=Math.max(4,n);e<=ir;e+=6)for(let t=-e;t<=e;t+=6)for(let[n,o]of[[i+t,a-e],[i+t,a+e],[i-e,a+t],[i+e,a+t]])if(s(n,o))return r.ref(n,o);return null}var dr=`sov-cheat-presets`;function fr(){try{let e=JSON.parse(localStorage.getItem(dr)??`[]`);return Array.isArray(e)?e:[]}catch{return[]}}function pr(e){try{localStorage.setItem(dr,JSON.stringify(e))}catch(e){console.warn(`The test panel's settings could not be kept`,e)}}function mr(e,t){let{frozen:n}=t.cheats,r={...t.cheats,caps:void 0,finaleMinute:void 0,seasonShift:void 0,frozen:n===`all`?n:void 0};pr([...fr(),{id:crypto.randomUUID(),name:e.trim().slice(0,40),rules:r,eyes:t.eyes.list()}].slice(-12))}function hr(e){pr(fr().filter(t=>t.id!==e))}function gr(e,t){t.eyes.set(Ft.filter(t=>e.eyes.includes(t))),t.setRules({...e.rules,...G(t)},h(`cheat_panel.preset.own_done`,{name:e.name}))}var _r={gold:`gold`,troops:`army`,unlock:`lock`,instant:`bolt`,ready:`clock`,invincible:`shield`},vr=10,yr=class extends P{constructor(...e){super(...e),this.beat=5,this.naming=!1}render(){let e=this.desk.me(),t=e!==null&&!e.isAlive();return S`
      ${t?this.country(e):v} ${this.presets()} ${this.powers()}
      ${e===null||t?v:this.amounts(e)} ${this.freedoms()}
      ${e===null||t?v:this.country(e)}
    `}presets(){let e=fr();return F(h(`cheat_panel.group.presets`),S`<div class="ct-presets">
          ${er.map(e=>S`<button
                type="button"
                class="ct-preset"
                data-preset=${e}
                title=${h(`cheat_panel.preset.${e}.hint`)}
                @click=${()=>void ar(e,this.desk)}
              >
                <of-icon .name=${tr[e]} .size=${20}></of-icon>
                <b>${h(`cheat_panel.preset.${e}.name`)}</b>
              </button>`)}
        </div>
        ${e.length===0?v:S`<div class="ct-own">
                ${e.map(e=>S`<span class="ct-own-one">
                      <button
                        type="button"
                        @click=${()=>gr(e,this.desk)}
                      >
                        ${e.name}
                      </button>
                      <button
                        type="button"
                        title=${h(`cheat_panel.preset.forget`)}
                        aria-label=${h(`cheat_panel.preset.forget`)}
                        @click=${()=>{hr(e.id),this.requestUpdate()}}
                      >
                        <of-icon name="close" .size=${8}></of-icon>
                      </button>
                    </span>`)}
              </div>`}
        ${this.naming?this.nameField():v}`,this.naming||e.length>=12?v:V(h(`cheat_panel.preset.keep`),()=>this.naming=!0,{icon:`plus`,kind:`quiet`}))}nameField(){return S`<form class="ct-name" @submit=${e=>{e.preventDefault();let t=this.querySelector(`.ct-name input`);t!==null&&t.value.trim()!==``&&(mr(t.value,this.desk),this.desk.say(h(`cheat_panel.preset.kept`),`good`)),this.naming=!1}}>
      <input
        type="text"
        maxlength="40"
        autocomplete="off"
        placeholder=${h(`cheat_panel.preset.name_it`)}
        @keydown=${e=>{e.key===`Escape`&&(e.stopPropagation(),this.naming=!1)}}
      />
      <button type="submit" class="ct-btn is-main">
        ${h(`cheat_panel.preset.keep_it`)}
      </button>
    </form>`}updated(e){e.has(`naming`)&&this.naming&&this.querySelector(`.ct-name input`)?.focus()}powers(){let e=e=>[{value:null,text:h(`cheat_panel.who.off`)},{value:`me`,text:h(`cheat_panel.who.me`),cheat:e===`unlock`||e===`instant`?e:void 0},{value:`nations`,text:h(`cheat_panel.who.nations`)},{value:`all`,text:h(`cheat_panel.who.all`)}];return F(h(`cheat_panel.group.powers`),I(se.map(t=>{let n=this.desk.cheats[t]??null,r=h(`cheat_panel.power.${t}`);return R(_r[t],r,h(`cheat_panel.power_hint.${t}`),L(r,e(t),n,e=>this.desk.setPower(t,e),`is-small`),n===null?`ct-power`:`ct-power is-on`)})))}freedoms(){let{desk:e}=this,{lawless:t,autoplay:n,noTruce:r}=e.cheats,i=(e,t)=>h(e?`cheat_panel.switched_on.me`:`cheat_panel.switched_off`,{name:t});return F(h(`cheat_panel.group.freedoms`),I([z(`globe`,h(`cheat_panel.lawless`),h(`cheat_panel.lawless_hint`),t===!0,()=>e.setRules({...e.cheats,lawless:!t},i(!t,h(`cheat_panel.lawless`)))),r===!0||e.game.isSpawnImmunityActive()?z(`hourglass`,h(`cheat_panel.no_truce`),h(`cheat_panel.no_truce_hint`),r===!0,()=>e.setRules({...e.cheats,noTruce:!r},i(!r,h(`cheat_panel.no_truce`)))):v,z(`player-type`,h(`cheat_panel.autoplay`),h(`cheat_panel.autoplay_hint`),n===!0,()=>e.setRules({...e.cheats,autoplay:!n},i(!n,h(`cheat_panel.autoplay`))))]))}amounts(e){return F(h(`cheat_panel.group.amounts`),I([K({key:`gold`,now:w(e.gold()),steps:[1e6,1e7,1e8],add:t=>this.desk.giveGold(e,t),set:t=>this.desk.giveGold(e,t,!0),bad:()=>this.misread()}),K({key:`troops`,now:C(e.troops()),steps:[1e5,1e6,1e7],add:t=>this.desk.setTroops(e,e.troops()+t*vr),set:t=>this.desk.setTroops(e,t*vr),bad:()=>this.misread()})]))}misread(){this.desk.say(h(`cheat_panel.misread`),`bad`)}country(e){let{desk:t,tools:n,picks:r}=this,i=t.player(r.country),a=i===e?null:i,o=S`<div class="ct-block">
      <div class="ct-row-words">
        <b>${h(`cheat_panel.play_as`)}</b>
        <span>${h(`cheat_panel.play_as_hint`)}</span>
      </div>
      <cheat-country
        .desk=${t}
        .tools=${n}
        .label=${h(`cheat_panel.play_as`)}
        .value=${a?.id()??null}
        .except=${e.id()}
        .take=${e=>this.pick({country:e})}
      ></cheat-country>
      ${V(a===null?h(`cheat_panel.play_as_button`):h(`cheat_panel.play_as_name`,{name:a.displayName()}),()=>a!==null&&void t.playAs(a),{icon:`swap-country`,kind:`main`,disabled:a===null})}
    </div>`,s=S`<div class="ct-block">
      <div class="ct-row-words">
        <b>${h(`cheat_panel.revive`)}</b>
        <span>
          ${h(e.isAlive()?`cheat_panel.revive_alive_hint`:`cheat_panel.revive_hint`)}
        </span>
      </div>
      <div class="ct-actions">
        ${e.isAlive()?v:V(h(`cheat_panel.revive_home`),()=>void t.revive(),{icon:`heart`,kind:`main`})}
        ${V(h(`cheat_panel.revive_there`),()=>n.arm({kind:`revive`}),{icon:`place`,on:n.current?.kind===`revive`})}
      </div>
    </div>`;return F(h(`cheat_panel.group.country`),I(e.isAlive()?[o,s]:[s,o]))}};d([g()],yr.prototype,`naming`,void 0),yr=d([b(`cheat-tab-me`)],yr);var br=e=>e>=1e6?`${e/1e6}M`:`${e/1e3}K`;function K(e){let t=t=>{t.preventDefault();let n=t.currentTarget.querySelector(`input`);if(n===null||n.value.trim()===``)return;let r=Hn(n.value);if(r===null)return e.bad();e.set(r),n.value=``,n.blur()},n=e.key===`gold`?1e7:1e6;return S`<div class="ct-amount" data-amount=${e.key}>
    <i class="ct-badge">
      <of-icon
        .name=${e.key===`gold`?`gold`:`army`}
        .size=${14}
      ></of-icon>
    </i>
    <div class="ct-amount-now">
      <span>${h(`cheat_panel.amount.${e.key}`)}</span>
      <b class="da-num">${e.now}</b>
    </div>
    <div class="ct-amount-add">
      ${e.steps.map(t=>V(`+${br(t)}`,()=>e.add(t),{cheat:t===n?e.key:void 0,title:h(`cheat_panel.amount.give_${e.key}`,{amount:br(t)})}))}
    </div>
    <form class="ct-amount-set" @submit=${t}>
      <input
        type="text"
        autocomplete="off"
        spellcheck="false"
        aria-label=${h(`cheat_panel.amount.${e.key}`)}
        placeholder=${h(`cheat_panel.amount.example`)}
      />
      <button type="submit" class="ct-btn">
        ${h(`cheat_panel.amount.set`)}
      </button>
    </form>
  </div>`}var xr={attack:`sword`,atom:`atom-bomb`,hydrogen:`hydrogen-bomb`,mirv:`mirv`,emp:`emp-missile`,salvo:`salvo`,bombers:`bomber`,landing:`landing`,assault:`assault`,blockade:`embargo`},Sr=new Set([`attack`,`landing`,`assault`]),Cr=new Set([`mirv`,`emp`]),wr={war:`sword`,peace:`peace`,alliance:`alliance`,betray:`traitor`,offer:`chat`},q=[1e5,25e4,5e5,1e6,25e5,5e6,1e7,25e6,5e7,1e8],Tr=et.find(e=>e.key===`influence`)?.orders?.map(e=>e.kind)??ge,Er=10,Dr=class extends P{constructor(...e){super(...e),this.beat=5,this.mind=null,this.readFor=null,this.choose=e=>{this.mind=null,this.pick({country:e}),this.read(),this.tools.current?.kind===`attack`?this.hold():this.tools.current?.kind===`influence`&&this.holdInfluence()}}connectedCallback(){super.connectedCallback(),this.read()}onBeat(){this.read()}read(){let e=this.chosen();if(e===null){this.mind=null,this.requestUpdate();return}let t=e.id();this.readFor=t,this.desk.game.worker.nationMind(e.smallID()).then(e=>{this.readFor===t&&(this.mind=e)}).catch(()=>{})}chosen(){let e=this.desk.player(this.picks.country);if(e!==null)return e;let t=this.desk.me();return this.desk.countries().find(e=>e!==t&&e.type()===y.Nation)??null}render(){let e=this.chosen();return S`
      ${this.everyone()}
      ${F(h(`cheat_panel.group.one_country`),S`<cheat-country
          .desk=${this.desk}
          .tools=${this.tools}
          .label=${h(`cheat_panel.group.one_country`)}
          .value=${e?.id()??null}
          .take=${this.choose}
        ></cheat-country>`)}
      ${e===null?U(h(`cheat_panel.no_country_found`)):S`${this.portrait(e)} ${this.orders(e)} ${this.influences(e)}
            ${this.pacts(e)} ${this.gifts(e)}`}
    `}everyone(){let{desk:e}=this,{frozen:t,aggro:n}=e.cheats,r=e.game.config().gameConfig().difficulty;return F(h(`cheat_panel.group.all_nations`),I([z(`snowflake`,h(`cheat_panel.freeze_all`),h(`cheat_panel.freeze_all_hint`),t===`all`,()=>e.setFrozen(t===`all`?null:`all`)),S`<div class="ct-block">
          <div class="ct-row-words">
            <b>${h(`cheat_panel.aggro_title`)}</b>
          </div>
          ${L(h(`cheat_panel.aggro_title`),[{value:null,text:h(`cheat_panel.aggro.normal`)},{value:`nobody`,text:h(`cheat_panel.aggro.nobody`)},{value:`everyone`,text:h(`cheat_panel.aggro.everyone`)}],n??null,t=>e.setRules({...e.cheats,aggro:t??void 0},h(`cheat_panel.aggro.${t??`normal`}_done`)))}
        </div>`,S`<div class="ct-block">
          <div class="ct-row-words">
            <b>${h(`cheat_panel.difficulty_title`)}</b>
          </div>
          ${L(h(`cheat_panel.difficulty_title`),Object.values(re).map(e=>({value:e,text:h(`difficulty.${e.toLowerCase()}`)})),r,t=>e.setDifficulty(t))}
        </div>`]))}portrait(e){let{desk:t,mind:n}=this,r=t.me(),i=t.isFrozen(e.id()),a=n?.thinks??null,o=[[h(`cheat_panel.fact.gold`),w(e.gold())],[h(`cheat_panel.fact.troops`),n===null?C(e.troops()):`${C(e.troops())} / ${C(n.maxTroops)}`],[h(`cheat_panel.fact.growth`),n===null?`…`:`+${C(n.troopRate)}/s`],[h(`cheat_panel.fact.land`),w(e.numTilesOwned())]];return I([S`<div class="ct-unit">
        ${Ln(e)}
        <div class="ct-row-words">
          <b>${e.displayName()}</b>
          <span>${this.kindOf(e,n)}</span>
        </div>
        ${V(``,()=>t.place.eventBus.emit(new ct(e)),{icon:`focus`,title:h(`cheat_panel.go_see`)})}
        ${e===r?v:V(``,()=>void t.playAs(e),{icon:`swap-country`,title:h(`cheat_panel.play_as_name`,{name:e.displayName()})})}
      </div>`,S`<dl class="ct-facts">
        ${o.map(([e,t])=>S`<div>
              <dt>${e}</dt>
              <dd>${t}</dd>
            </div>`)}
      </dl>`,n===null||n.units.length===0?v:S`<div class="ct-fleet">
            ${n.units.map(e=>S`<span title=${k(e.type)}>
                  <of-icon .name=${hn(e.type)} .size=${12}></of-icon>
                  ${e.count}
                </span>`)}
          </div>`,a===null?v:this.thoughts(a),e===r?v:z(`snowflake`,h(`cheat_panel.freeze_one`),h(`cheat_panel.freeze_one_hint`),i,()=>t.toggleFrozen(e.id()))])}kindOf(e,t){if(e===this.desk.me())return h(`cheat_panel.you`);if(e.type()===y.Bot)return h(`cheat_panel.tribe`);let n=t?.thinks;if(!n)return h(`cheat_panel.nation`);let r=h(`cheat_panel.temper.${n.temperament.toLowerCase()}`);return n.power?`${h(`cheat_panel.great_power`)} · ${r}`:r}nameOf(e){let t=this.desk.game.playerBySmallID(e);return t.isPlayer()?t.displayName():``}thoughts(e){let t=e=>this.nameOf(e),n=[],r=e.views.filter(e=>e.atWar);n.push(r.length===0?h(`cheat_panel.mind.no_war`):h(`cheat_panel.mind.at_war`,{names:r.map(e=>t(e.player)).join(`, `)}));let i=e.views.find(e=>!e.atWar&&e.grudge>.15);i!==void 0&&n.push(h(`cheat_panel.mind.grudge`,{name:t(i.player)}));let a=[...e.views].sort((e,t)=>t.fear-e.fear)[0];return a!==void 0&&a.fear>.3&&n.push(h(`cheat_panel.mind.fears`,{name:t(a.player)})),n.push(e.saving===null?h(`cheat_panel.mind.no_saving`):h(`cheat_panel.mind.saving`,{unit:k(e.saving.unit),price:w(e.saving.price)})),e.tired>.5&&n.push(h(`cheat_panel.mind.tired`)),e.peace!==null&&n.push(h(e.peace.accept?`cheat_panel.mind.peace_yes`:`cheat_panel.mind.peace_no`,{reason:dt(e.peace.reason)})),S`<div class="ct-mind">
      <h4>${h(`cheat_panel.mind.title`)}</h4>
      <ul>
        ${n.map(e=>S`<li>${e}</li>`)}
      </ul>
    </div>`}orders(e){let{attack:t,share:n,salvo:r}=this.picks,i=this.tools.current?.kind===`attack`;return F(h(`cheat_panel.group.orders`),S`${B(le.map(n=>({key:n,icon:xr[n],text:h(`cheat_panel.attack.${n}`),on:i&&t===n,act:()=>{if(i&&t===n)return this.tools.drop();this.aim(e,{attack:n})}})),`is-three`)}
        ${Cr.has(t)?v:I([S`<div class="ct-block">
                  ${Sr.has(t)?H(h(`cheat_panel.troops_sent`),Math.round(n*100),`${ee(n*100)} · ${C(e.troops()*n)}`,{min:5,max:100,step:5},e=>this.tune({share:e/100})):H(h(`cheat_panel.attack_count.${t}`),r,`× ${r}`,{min:1,max:20},e=>this.tune({salvo:e}))}
                </div>`])}
        <p class="ct-lead">
          ${h(i?`cheat_panel.orders_armed`:`cheat_panel.orders_lead`,{name:e.displayName()})}
        </p>`)}aim(e,t){this.pick({...t,country:e.id()}),this.hold()}tune(e){this.pick(e),this.tools.current?.kind===`attack`&&this.hold()}hold(){let e=this.chosen();if(e===null)return this.tools.drop();let{attack:t,share:n,salvo:r}=this.picks;this.tools.arm({kind:`attack`,player:e.id(),attack:t,share:n,count:Cr.has(t)?1:r})}influences(e){let{influence:t,bounty:n}=this.picks,r=this.tools.current?.kind===`influence`,i=Math.max(0,q.indexOf(n)),a=this.mind?.shadows??[];return F(h(`build_category.influence`),S`${B(Tr.map(n=>({key:`influence_${n}`,icon:$e(n),text:h(`influence.brief.${n}`),on:r&&t===n,act:()=>this.influence(e,n)})),`is-three`)}
        ${r&&t===`bounty`?I([S`<div class="ct-block">
                  ${H(h(`cheat_panel.influence.bounty`),i,w(q[i]),{min:0,max:q.length-1},e=>{this.pick({bounty:q[e]}),this.holdInfluence()})}
                </div>`]):v}
        <p class="ct-lead">
          ${h(r?t===`guerrilla`||t===`mercenaries`?`cheat_panel.influence.armed_${t}`:`cheat_panel.influence.armed`:`cheat_panel.influence.lead`,{name:e.displayName()})}
        </p>
        ${a.length===0?v:I(a.map(e=>this.shadow(e)))}`)}influence(e,t){let{tools:n}=this;if(t===`mobilization`){n.current?.kind===`influence`&&n.drop(),n.cast({player:e.id(),influence:t,gold:0},null);return}if(n.current?.kind===`influence`&&this.picks.influence===t)return n.drop();this.pick({influence:t,country:e.id()}),this.holdInfluence()}holdInfluence(){let e=this.chosen();if(e===null)return this.tools.drop();let{influence:t,bounty:n}=this.picks;this.tools.arm({kind:`influence`,player:e.id(),influence:t,gold:n})}shadow(e){let{desk:t}=this,n=h(`influence.name.${e.kind}`),r=a(Math.max(0,Math.ceil((e.until-t.game.ticks())/10))),i=e.kind===`mobilization`;return R($e(e.kind),i?n:h(`cheat_panel.influence.on`,{what:n,name:this.nameOf(e.on)}),h(`cheat_panel.influence.${i?`left`:`by`}`,{name:this.nameOf(e.by),time:r}),V(``,()=>void t.order({do:`influence_end`,influence:e.id},h(`cheat_panel.influence.ended`,{what:n})),{icon:`close`,title:h(`cheat_panel.influence.end`)}))}pacts(e){let{desk:t,tools:n,picks:r}=this,i=t.me(),a=t.player(r.other),o=a!==null&&a!==e?a:e===i?null:i,s=n=>()=>{o!==null&&t.order({do:`pact`,a:e.id(),b:o.id(),pact:n},h(`cheat_panel.pact.${n}_done`,{a:e.displayName(),b:o.displayName()}))};return F(h(`cheat_panel.group.pacts`),S`<cheat-country
          .desk=${t}
          .tools=${n}
          .label=${h(`cheat_panel.group.pacts`)}
          .value=${o?.id()??null}
          .except=${e.id()}
          .take=${e=>this.pick({other:e})}
        ></cheat-country>
        ${B(ie.map(e=>({key:e,icon:wr[e],text:h(`cheat_panel.pact.${e}`),tone:e===`war`||e===`betray`?`bad`:`good`,disabled:o===null,act:s(e)})),`is-five`)}`)}gifts(e){let t=()=>this.desk.say(h(`cheat_panel.misread`),`bad`);return F(h(`cheat_panel.group.gifts`),I([K({key:`gold`,now:w(e.gold()),steps:[1e6,1e7,1e8],add:t=>this.desk.giveGold(e,t),set:t=>this.desk.giveGold(e,t,!0),bad:t}),K({key:`troops`,now:C(e.troops()),steps:[1e5,1e6,1e7],add:t=>this.desk.setTroops(e,e.troops()+t*Er),set:t=>this.desk.setTroops(e,t*Er),bad:t}),e.isAlive()?v:R(`warning`,h(`cheat_panel.dead_country`),``,``)]))}};d([g()],Dr.prototype,`mind`,void 0),Dr=d([b(`cheat-tab-nations`)],Dr);var Or=[`battle`,`battle_others`,`stone`,`ship`,`ship_lost`,`ship_sunk`,`wonder_won`,`wonder_pays`,`wonder_lost`,`film`,`page`],kr=[o.Warship,o.AircraftCarrier,o.Submarine],Ar=8e3,jr=null;function Mr(e,t){let{game:n}=t,{camera:r,view:i,eventBus:a}=t.place;if(e===`film`||e===`page`){a.emit(new Ae(e));return}let o=r.screenToWorldCoordinates(innerWidth/2,innerHeight/2);if(!n.isValidCoord(o.x,o.y))return;let s=n.ref(o.x,o.y),c=t.me()?.smallID()??1,l=t.countries().find(e=>e.smallID()!==c&&e.isAlive())??null,u=l?.smallID()??c;if(e===`battle`||e===`battle_others`){let t=!n.isLand(s),{place:r}=new Fe(n.width(),n.height()).nearest(o.x,o.y,t),i={x:o.x,y:o.y,attacker:c,defender:u};a.emit(new Ne(i,r,1,e===`battle`));return}if(e===`stone`){i.setMemorials([{x:o.x,y:o.y,fresh:!0}]);return}if(e.startsWith(`wonder`)){a.emit(e===`wonder_won`?new Me(0,s,u,c):e===`wonder_pays`?new je(0,s,c):new Me(0,s,c,u));return}let d=null,f=1/0;for(let e of kr)for(let t of n.units(e)){let e=Math.hypot(n.x(t.tile())-o.x,n.y(t.tile())-o.y);e<f&&([f,d]=[e,t])}let p={unit:d?.id()??0,of:e===`ship_sunk`?u:c,what:`warship`,sunk:5,transports:2,name:Le(Be((e===`ship_sunk`?l:t.me())?.cosmetics.flag),s,new Set),namedAt:null,lost:null,lostTo:null};if(e!==`ship`){let t=e===`ship_lost`;a.emit(new Pe(p,s,t,!t));return}a.emit(new De(p,d?.tile()??s,!0)),d!==null&&(i.setFamousShip({unit:d.id(),unitType:d.type(),sunk:p.sunk,boats:p.transports,name:Re(ze(p.name,Ve())),mine:!0}),jr!==null&&clearTimeout(jr),jr=setTimeout(()=>i.setFamousShip(null),Ar))}var J,Nr={sky_rain:`flood`,sky_storm:`storm`,sky_snow:`snowflake`,sky_aurora:`sparkle`,omen_atom:`target`,omen_hydrogen:`target`,omen_mirv:`target`,omen_strike:`target`,omen_emp:`target`,atom:`atom-bomb`,hydrogen:`hydrogen-bomb`,mirv_opens:`mirv`,mirv_lance:`mirv`,mirv_end:`explosion`,emp_launch:`emp-missile`,emp_hit:`emp-missile`,power_back:`bolt`,strike:`salvo`,bomb_stick:`bomber`,silo_launch:`missile-silo`,silo_launch_big:`missile-silo`,sam_launch:`sam-launcher`,shot_down:`explosion`,emp_stopped:`explosion`,front_advance:`army`,front_skirmish:`sword`,front_battle:`sword`,front_breakthrough:`army`,front_furnace:`fire`,front_siege:`defense-post`,ship_launched:`warship`,cannon:`warship`,shell_hit:`explosion`,sea_launch:`submarine`,surfaces:`submarine`,dives:`submarine`,boarded:`trade-ship`,beach:`landing`,warship_lost:`warship`,submarine_lost:`submarine`,carrier_lost:`carrier`,trade_lost:`trade-ship`,take_off:`airport`,catapult:`carrier`,dogfight:`airport`,paradrop:`assault`,jet_lost:`airport`,bomber_lost:`bomber`,transport_lost:`airlift`,building_done:`build`,building_better:`upgrade`,building_falls:`city`,coins:`gold`,country_falls:`land`,firework:`sparkle`,ice_shatters:`snowflake`,bridge_snaps:`military-bridge`,grid_falls:`bolt`,transformer_blows:`bolt`,town_relights:`city`,purse_opens:`inf-bounty`,land_pays:`gold`},Pr={attack:`sword`,landing:`landing`,strike:`salvo`,airborne:`assault`,nuke:`atom-bomb`,mirv:`mirv`,fleet:`carrier`,betrayal:`traitor`},Fr={"amb/space":`globe`,"amb/sky":`wind`,"amb/sea":`waves`,"amb/land":`land`,"amb/south":`sun`,"amb/savanna":`drought`,"amb/jungle":`leaf`,"amb/desert":`heat`,"amb/cold":`snowflake`,"amb/rain":`rain`,"amb/storm":`storm`,"amb/night":`moon`,"amb/city":`city`,"amb/farm":`farm`,"amb/forest":`lumber-camp`,"amb/factory":`factory`,"amb/port":`port`,"amb/airport":`airport`,"amb/mine":`gold-mine`,"amb/pump":`oil-well`,"amb/silo":`missile-silo`,"amb/radar":`sam-launcher`},Ir={pirates:`skull`,sea_storm:`storm`,hurricane:`hurricane`,heatwave:`heat`,drought:`drought`,flood:`flood`,great_cold:`cold`,earthquake:`quake`,volcano:`terrain`,forest_fire:`fire`,resource_boom:`trend-up`,market_crash:`trend-down`,epidemic:`virus`,port_strike:`megaphone`,tsunami:`waves`,sandstorm:`wind`,sea_ice:`snowflake`,coup:`barricade`,new_deposit:`diamond`,locusts:`beetle`},Lr={battle:`sword`,battle_others:`sword`,stone:`stone`,ship:`medal`,ship_lost:`warship`,ship_sunk:`warship`,wonder_won:`star`,wonder_pays:`gold`,wonder_lost:`star`,film:`film`,page:`newspaper`},Rr={bombs:`atom-bomb`,front:`sword`,sea:`warship`,air:`airport`,country:`city`,influence:`cat-influence`,sky:`wind`,alerts:`report`,ambiences:`terrain`,endings:`crown`,story:`book`},zr=[`alerts`,`ambiences`,`story`,`endings`],Y=class extends P{static{J=this}constructor(...e){super(...e),this.beat=3,this.da=me(),this.anywhere=!1,this.ambience=null}static{this.hour=null}render(){return S`${this.gallery()} ${this.events()} ${this.globe()}
    ${this.light()} ${this.bare()}`}disconnectedCallback(){this.listen(null),super.disconnectedCallback()}static letGoOfTheSun(){J.hour=null,ht(null)}gallery(){let{shelf:e}=this.picks,{current:t}=this.tools;return F(h(`cheat_panel.group.gallery`),S`${L(h(`cheat_panel.group.gallery`),[...D.map(e=>e.key),...zr].map(e=>({value:e,text:``,icon:Rr[e],title:h(`cheat_panel.shelf.${e}`)})),e,e=>{t?.kind===`show`&&this.tools.drop(),this.listen(null),this.pick({shelf:e})},`is-icons`)}
        <h4 class="ct-shelf">${h(`cheat_panel.shelf.${e}`)}</h4>
        ${this.shelf(e)}
        <p class="ct-lead">
          ${h(zr.includes(e)?`cheat_panel.show_${e}_lead`:`cheat_panel.show_lead`)}
        </p>`)}shelf(e){if(e===`alerts`)return B($t.map(e=>({key:e,icon:Pr[e],text:h(`cheat_panel.show.alert_${e}`),act:()=>cn(e,this.desk)})));if(e===`story`)return B(Or.map(e=>({key:e,icon:Lr[e],text:h(`cheat_panel.show.story_${e}`),act:()=>Mr(e,this.desk)})));if(e===`endings`)return B(ln.map(e=>({key:e,icon:e===`victory`?`crown`:`skull`,text:h(`cheat_panel.show.ending_${e}`),act:()=>void dn(e,this.desk)})));if(e===`ambiences`)return B(en.map(e=>{let t=this.ambience===e;return{key:e,icon:Fr[e],text:h(`cheat_panel.show.${tn(e)}`),on:t,act:()=>this.listen(t?null:e)}}));let{current:t}=this.tools;return B((D.find(t=>t.key===e)??D[0]).shows.map(([e])=>{let n=t?.kind===`show`&&t.show===e;return{key:e,icon:Nr[e],text:h(`cheat_panel.show.${e}`),on:n,act:()=>n?this.tools.drop():this.tools.arm({kind:`show`,show:e})}}))}listen(e){this.ambience=e,bt(e)}events(){let{current:e}=this.tools;return F(h(`cheat_panel.group.events`),S`${L(h(`cheat_panel.group.events`),[{value:!1,text:h(`cheat_panel.event_here`)},{value:!0,text:h(`cheat_panel.event_anywhere`)}],this.anywhere,e=>{this.anywhere=e,this.tools.current?.kind===`event`&&this.tools.drop()})}
      ${this.running()}
      ${[!0,!1].map(t=>S`<h4 class="ct-shelf">
              ${h(t?`cheat_panel.events_seasonal`:`cheat_panel.events_other`)}
            </h4>
            ${B(it.filter(e=>E[e].seasonal===!0===t).map(t=>{let n=E[t],r=e?.kind===`event`&&e.event===t;return{key:n.key,icon:Ir[n.key]??`globe`,text:M(t),tone:n.positive===!0?`good`:void 0,on:r,act:()=>this.event(t,r)}}))}`)}`)}running(){let{desk:e}=this,{game:t,place:n}=e,r=t.worldEvents.all();return r.length===0?v:I(r.map(r=>{let i=M(r.kind),o=Math.max(0,Math.ceil((r.endAt-t.ticks())/10));return R(Ir[E[r.kind].key]??`globe`,i,h(`cheat_panel.influence.left`,{time:a(o)}),S`<span class="ct-row-acts"
            >${r.radius===0?v:V(``,()=>{let e=rt(t,r,t.ticks());n.eventBus.emit(new pt(t.x(e),t.y(e)))},{icon:`focus`,title:h(`cheat_panel.go_see`)})}
            ${V(``,()=>void e.order({do:`event_end`,event:r.id},h(`cheat_panel.influence.ended`,{what:i})),{icon:`close`,title:h(`cheat_panel.influence.end`)})}</span
          >`)}))}event(e,t){if(t)return this.tools.drop();if(!this.anywhere&&E[e].radius>0){this.tools.arm({kind:`event`,event:e});return}this.desk.order({do:`event`,kind:e},h(`cheat_panel.said.event`,{name:M(e)}))}globe(){let{camera:e}=this.desk.place;if(!e.hasGlobe())return v;let t=e.onGlobe();return F(h(`cheat_panel.group.globe`),S`<p class="ct-lead">${h(`cheat_panel.globe_lead`)}</p>
        ${V(h(t?`cheat_panel.globe_down`:`cheat_panel.globe_up`),()=>{t?e.leaveGlobe():e.riseToGlobe(),this.requestUpdate()},{icon:t?`map`:`globe`})}`)}light(){let{hour:t}=J,n=e=>{J.hour=e,ht(e),this.requestUpdate()};return F(h(`cheat_panel.group.light`),I([S`<div class="ct-block">
          ${H(h(`cheat_panel.hour`),t??12,t===null?h(`cheat_panel.hour_free`):h(`cheat_panel.hour_at`,{hour:t}),{min:0,max:23},n)}
          ${t===null?v:V(h(`cheat_panel.hour_let_go`),()=>n(null),{icon:`replay`})}
        </div>`,S`<div class="ct-block">
          <div class="ct-row-words">
            <b>${h(`cheat_panel.style`)}</b>
          </div>
          ${L(h(`cheat_panel.style`),e.map(e=>({value:e,text:h(`sovnation.da.${e}_name`)})),this.da,e=>{oe(e),this.da=e})}
        </div>`]))}bare(){return F(h(`cheat_panel.group.bare`),S`<p class="ct-lead">${h(`cheat_panel.bare_lead`)}</p>
        ${V(h(`cheat_panel.bare_button`),()=>this.dispatchEvent(new Event(`cheat-bare`,{bubbles:!0})),{icon:`camera`,kind:`main`})}`)}};d([g()],Y.prototype,`da`,void 0),d([g()],Y.prototype,`anywhere`,void 0),d([g()],Y.prototype,`ambience`,void 0),Y=J=d([b(`cheat-tab-show`)],Y);var Br=[`spring`,`summer`,`autumn`,`winter`],Vr={spring:3,summer:6,autumn:9,winter:0};function Hr(e){return Br[Math.floor((e+10)%12/3)]}function Ur(e,t){return Wr(Math.round((e+.5)/12*Te),t)}function Wr(e,t){return(e-Ee(t)+Te)%Te}var Gr=[`monsoon`,`amazon`,`harvest`],Kr={monsoon:{yearTick:6500,lon:89.5,lat:24},amazon:{yearTick:4250,lon:-60,lat:-3}},qr=20;function Jr(e,t,n,r){return Wr(t===`harvest`?Ce[xe(e,r)]-qr:Kr[t].yearTick,n)}function Yr(e,t,n){let{game:r,place:i}=e;if(t!==`harvest`){let e=st(r,Kr[t].lon,Kr[t].lat);i.eventBus.emit(new pt(r.x(e),r.y(e)))}let a=Jr(r,t,r.ticks(),Xr(e));e.setRules({...e.cheats,seasonShift:a},n)}function Xr(e){let{game:t}=e,n=e.me(),r=n?.units(o.Farm)[0];if(r!==void 0)return r.tile();let i=n?.nameLocation(),[a,s]=[Math.round(i?.x??0),Math.round(i?.y??0)];return t.isValidCoord(a,s)?t.ref(a,s):0}function Zr(e,t,n){let r=Ur(t,e.game.ticks());e.setRules({...e.cheats,seasonShift:r},n)}var Qr=[{key:`early`,minute:5,file:`ready-games/early.snap.gz`},{key:`middle`,minute:20,file:`ready-games/middle.snap.gz`},{key:`late`,minute:35,file:`ready-games/late.snap.gz`},{key:`final`,minute:50,file:`ready-games/final.snap.gz`}],$r=[[T.tenth,.1],[T.quarter,.25],[T.slow,.5],[T.normal,1],[T.fast,2]],ei=[10,20,30,50],ti=90,ni=300,ri={monsoon:`flood`,amazon:`flood`,harvest:`farm`},ii=class extends P{constructor(...e){super(...e),this.beat=5,this.renaming=null,this.month=null}connectedCallback(){super.connectedCallback(),this.travel.load()}disconnectedCallback(){clearTimeout(this.sliding),this.month=null,super.disconnectedCallback()}render(){let{journey:e}=this.travel;return S`
      ${this.clock()}
      ${e===null?this.ahead():this.onTheWay(e)}
      ${this.season()} ${this.returnPoints()} ${this.readyGames()}
      ${this.endings()}
    `}clock(){let{desk:e}=this,{paused:t}=e;return F(h(`cheat_panel.group.pace`),S`${L(h(`cheat_panel.group.pace`),[...$r.map(([e,t])=>({value:e,text:`×${t.toLocaleString(document.documentElement.lang||`en`)}`})),{value:T.fastest,text:h(`cheat_panel.time.fastest`)}],e.pace,t=>e.setPace(t))}
        <div class="ct-actions is-even">
          ${V(h(t?`cheat_panel.time.resume`:`cheat_panel.time.pause`),()=>e.setPaused(!t),{icon:t?`play`:`pause`,kind:t?`main`:void 0})}
          ${V(h(`cheat_panel.time.step`),()=>e.step(1),{icon:`step`,title:h(`cheat_panel.time.step_hint`)})}
          ${V(h(`cheat_panel.time.second`),()=>e.step(10),{icon:`speed`})}
        </div>`,S`<b class="ct-clock da-num">
        ${a(e.game.elapsedGameSeconds())}
      </b>`)}ahead(){let{travel:e,picks:t}=this,n=e.refusal(),r=this.desk.game.elapsedGameSeconds()/60,i=Math.min(ti,Math.floor(r)+1),a=Math.max(i,t.minute),o=n=>void e.jumpTo(n,t.pilot);return F(h(`cheat_panel.group.ahead`),n===null?I([S`<div class="ct-jumps">
              ${ei.map(t=>S`<button
                    type="button"
                    class="ct-jump"
                    data-jump=${t}
                    ?disabled=${t<=r||e.busy}
                    @click=${()=>o(t)}
                  >
                    <b class="da-num">${t}</b>
                    <span>${h(`cheat_panel.time.minute`)}</span>
                  </button>`)}
            </div>`,S`<div class="ct-block">
              ${H(h(`cheat_panel.time.other_minute`),a,h(`cheat_panel.time.minute_n`,{minute:a}),{min:i,max:ti},e=>this.pick({minute:e}))}
              ${V(h(`cheat_panel.time.go`,{minute:a}),()=>o(a),{icon:`speed`,disabled:e.busy||a<=r})}
            </div>`,S`<div class="ct-block">
              <div class="ct-row-words">
                <b>${h(`cheat_panel.time.meanwhile`)}</b>
                <span>
                  ${h(`cheat_panel.time.pilot_hint.${t.pilot}`)}
                </span>
              </div>
              ${L(h(`cheat_panel.time.meanwhile`),[{value:`nation`,text:h(`cheat_panel.time.pilot.nation`)},{value:`still`,text:h(`cheat_panel.time.pilot.still`)}],t.pilot,e=>this.pick({pilot:e}))}
            </div>`]):U(n))}onTheWay(e){let{share:t,seconds:n,leftMs:r}=e.progress;return F(h(`cheat_panel.group.ahead`),I([S`<div class="ct-block ct-journey">
          <div class="ct-journey-head">
            <b class="da-num">${a(n)}</b>
            <span>
              ${h(`cheat_panel.time.toward`,{minute:e.minute})}
            </span>
          </div>
          <div
            class="ct-bar"
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow=${Math.round(t*100)}
          >
            <i style="width:${t*100}%"></i>
          </div>
          <span class="ct-journey-left">
            ${e.landing?h(`cheat_panel.time.landing`):r===null?h(`cheat_panel.time.measuring`):h(`cheat_panel.time.left`,{time:f(Math.ceil(r/1e3))})}
          </span>
          <div class="ct-actions is-even">
            ${V(h(`cheat_panel.time.stop_here`),()=>this.travel.stopHere(),{icon:`pin`,disabled:e.landing})}
            ${V(h(`cheat_panel.time.call_off`),()=>this.travel.cancel(),{icon:`close`,disabled:e.landing})}
          </div>
        </div>`]))}season(){let{desk:e}=this,{game:t}=e,n=h(`cheat_panel.group.season`);if(!t.config().seasons())return F(n,U(h(`cheat_panel.season.none`)));let r=this.month??St(t.ticks(),t.config().seasonShift());return F(n,S`<p class="ct-lead">${h(`cheat_panel.season.lead`)}</p>
        ${I([S`<div class="ct-block" data-season>
            ${L(n,Br.map(e=>({value:e,text:h(`cheat_panel.season.${e}`)})),Hr(r),e=>this.turnTo(Vr[e]))}
            ${H(h(`cheat_panel.season.month`),r,yt(r),{min:0,max:11},e=>this.slideTo(e))}
          </div>`])}
        ${B(Gr.map(t=>({key:`moment_${t}`,icon:ri[t],text:h(`cheat_panel.season.${t}`),act:()=>{clearTimeout(this.sliding),this.month=null;let n=e.me()?.units(o.Farm).length??0;Yr(e,t,h(`cheat_panel.season.said_${t===`harvest`&&n===0?`no_farm`:t}`))}})),`is-three`)}`)}slideTo(e){this.month=e,clearTimeout(this.sliding),this.sliding=window.setTimeout(()=>this.turnTo(e),ni)}turnTo(e){clearTimeout(this.sliding),this.month=null,Zr(this.desk,e,h(`cheat_panel.season.said`,{month:yt(e)}))}returnPoints(){let{travel:e}=this,{markers:t}=e,n=e.refusal();return F(h(`cheat_panel.group.return_points`),S`<p class="ct-lead">
          ${h(`cheat_panel.time.return_lead`,{most:12})}
        </p>
        ${V(h(`cheat_panel.time.mark`),()=>void e.mark(),{icon:`pin`,kind:`main`,disabled:e.busy||n!==null})}
        ${t.length===0?v:S`<div class="ct-markers">
                ${t.map(e=>this.marker(e))}
              </div>`}`)}marker(e){let{travel:t}=this,n=!t.readable(e),r=e.name===``?a(e.seconds):e.name,i=n=>{let r=n.target;this.renaming===e.id&&(this.renaming=null,r.value.trim()!==e.name&&t.rename(e,r.value))};return S`<div class="ct-marker ${n?`is-old`:``}">
      <button
        type="button"
        class="ct-marker-go"
        title=${h(n?`cheat_panel.time.too_old`:`cheat_panel.time.go_back`)}
        ?disabled=${n||t.busy}
        @click=${()=>void t.goBack(e)}
      >
        ${e.picture===null?S`<of-icon name="map" .size=${20}></of-icon>`:S`<img src=${e.picture} alt="" />`}
        <span class="da-num">${a(e.seconds)}</span>
      </button>
      <div class="ct-marker-foot">
        ${this.renaming===e.id?S`<input
                type="text"
                maxlength="60"
                autocomplete="off"
                .value=${e.name}
                placeholder=${h(`cheat_panel.time.name_it`)}
                @change=${i}
                @blur=${i}
                @keydown=${e=>{e.key===`Enter`&&e.target.blur(),e.key===`Escape`&&(e.stopPropagation(),this.renaming=null)}}
              />`:S`<button
                type="button"
                class="ct-marker-name"
                title=${h(`cheat_panel.time.rename`)}
                @click=${()=>this.rename(e)}
              >
                ${r}
              </button>`}
        <button
          type="button"
          class="ct-marker-off"
          title=${h(`cheat_panel.time.forget`)}
          aria-label=${h(`cheat_panel.time.forget`)}
          @click=${()=>void t.remove(e)}
        >
          <of-icon name="trash" .size=${10}></of-icon>
        </button>
      </div>
    </div>`}async rename(e){this.renaming=e.id,await this.updateComplete,this.querySelector(`.ct-marker input`)?.focus()}readyGames(){return F(h(`cheat_panel.group.ready_games`),S`<p class="ct-lead">
          ${h(`cheat_panel.time.ready_lead`)}
        </p>
        <div class="ct-ready">
          ${Qr.map(e=>S`<button
                type="button"
                data-ready=${e.key}
                ?disabled=${this.travel.busy}
                @click=${()=>void this.travel.open(e)}
              >
                <b>${h(`cheat_panel.ready.${e.key}`)}</b>
                <span>
                  ${h(`cheat_panel.time.minute_n`,{minute:e.minute})}
                </span>
              </button>`)}
        </div>`)}endings(){let{desk:e}=this,t=t=>()=>void e.order({do:`end`,how:t},null),n=e.cheats.finaleMinute!==void 0;return F(h(`cheat_panel.group.endings`),S`<p class="ct-lead">
          ${h(`cheat_panel.time.endings_lead`)}
        </p>
        <div class="ct-actions is-even">
          ${V(h(`cheat_panel.end.finale`),()=>e.setRules({...e.cheats,finaleMinute:n?void 0:e.game.elapsedGameSeconds()/60},h(n?`cheat_panel.end.finale_off`:`cheat_panel.end.finale_on`)),{icon:`hourglass`,on:n})}
          ${V(h(`cheat_panel.end.win`),t(`win`),{icon:`crown`})}
          ${V(h(`cheat_panel.end.lose`),t(`lose`),{icon:`skull`,kind:`danger`})}
        </div>`)}};d([g()],ii.prototype,`renaming`,void 0),d([g()],ii.prototype,`month`,void 0),ii=d([b(`cheat-tab-time`)],ii);var ai=67324752,oi=33639248,si=101010256,ci=2048,X=30,Z=46,li=22;function ui(e,t){let n=e.map(e=>new TextEncoder().encode(e.name)),r=e.reduce((e,t,r)=>e+X+n[r].length+t.bytes.length,0),i=n.reduce((e,t)=>e+Z+t.length,0),a=new Uint8Array(r+i+li),o=new DataView(a.buffer),s=t.getHours()<<11|t.getMinutes()<<5|t.getSeconds()>>1,c=Math.max(0,t.getFullYear()-1980)<<9|t.getMonth()+1<<5|t.getDate(),l=0,u=r;return e.forEach((e,t)=>{let r=r=>{o.setUint16(r,20,!0),o.setUint16(r+2,ci,!0),o.setUint16(r+6,s,!0),o.setUint16(r+8,c,!0),o.setUint32(r+10,mi(e.bytes),!0),o.setUint32(r+14,e.bytes.length,!0),o.setUint32(r+18,e.bytes.length,!0),o.setUint16(r+22,n[t].length,!0)};o.setUint32(u,oi,!0),o.setUint16(u+4,20,!0),r(u+6),o.setUint32(u+42,l,!0),a.set(n[t],u+Z),u+=Z+n[t].length,o.setUint32(l,ai,!0),r(l+4),a.set(n[t],l+X),a.set(e.bytes,l+X+n[t].length),l+=X+n[t].length+e.bytes.length}),o.setUint32(u,si,!0),o.setUint16(u+8,e.length,!0),o.setUint16(u+10,e.length,!0),o.setUint32(u+12,i,!0),o.setUint32(u+16,r,!0),a}async function di(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=e.length-li;for(;n>=0&&t.getUint32(n,!0)!==si;)n--;if(n<0)throw Error(`not a zip file`);let r=t.getUint16(n+10,!0),i=t.getUint32(n+16,!0),a=[];for(let n=0;n<r;n++){if(t.getUint32(i,!0)!==oi)throw Error(`broken zip file`);let n=t.getUint16(i+10,!0),r=t.getUint32(i+20,!0),o=t.getUint16(i+28,!0),s=t.getUint32(i+42,!0),c=new TextDecoder().decode(e.subarray(i+Z,i+Z+o)),l=s+X+t.getUint16(s+26,!0)+t.getUint16(s+28,!0),u=e.subarray(l,l+r);n===0?a.push({name:c,bytes:u.slice()}):n===8&&a.push({name:c,bytes:await fi(u)}),i+=Z+o+t.getUint16(i+30,!0)+t.getUint16(i+32,!0)}return a}async function fi(e){let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`deflate-raw`));return new Uint8Array(await new Response(t).arrayBuffer())}var pi=null;function mi(e){if(pi===null){pi=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let e=0;e<8;e++)t=t&1?3988292384^t>>>1:t>>>1;pi[e]=t}}let t=4294967295;for(let n of e)t=pi[(t^n)&255]^t>>>8;return(t^4294967295)>>>0}var hi=`note.txt`,gi=`infos.json`,_i=`carte.jpg`,vi=`partie.sovsave`,yi=1920;async function bi(e,t,r){let i=new Date,[a,o]=await Promise.all([e.snapshot(),e.place.view.takePicture(yi)]),s=new TextEncoder,c=[{name:hi,bytes:s.encode(`${t.trim()}\n`)},{name:gi,bytes:s.encode(JSON.stringify(xi(e,i),null,2))},{name:vi,bytes:await n(a)}],l=o===null?null:await Si(o);return l!==null&&c.push({name:_i,bytes:l}),r!==null&&c.push({name:`capture.${r.type===`image/jpeg`?`jpg`:`png`}`,bytes:new Uint8Array(await r.arrayBuffer())}),{name:`sovnation-bug-${Ci(i)}.zip`,file:new Blob([ui(c,i)],{type:`application/zip`})}}function xi(e,t){let{game:n}=e,r=n.config().gameConfig(),i=e.me();return{version:x.gitCommit(),date:t.toISOString(),minute:a(n.elapsedGameSeconds()),tick:n.ticks(),map:r.gameMap,difficulty:r.difficulty,country:i?.displayName()??null,alive:i?.isAlive()??!1,countriesLeft:e.countries().length,cheats:e.cheats,speed:e.pace,paused:e.paused,camera:e.cameraNow(),style:me(),language:document.documentElement.lang,browser:navigator.userAgent,graphics:e.place.view.gpu?.renderer??null,screen:`${window.innerWidth}x${window.innerHeight}@${window.devicePixelRatio}`}}function Si(e){return new Promise(t=>{e.toBlob(e=>{if(e===null)return t(null);e.arrayBuffer().then(e=>t(new Uint8Array(e)))},`image/jpeg`,.88)})}function Ci(e){let t=e=>String(e).padStart(2,`0`);return`${`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}-${t(e.getHours())}${t(e.getMinutes())}`}function wi({name:e,file:t}){let n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(n),3e4)}async function Ti(e){let t=new Uint8Array(await e.arrayBuffer()),n=t[0]===80&&t[1]===75,r=n?await di(t):[],i=e=>r.find(t=>t.name.endsWith(e))?.bytes,a=n?i(vi):t;if(a===void 0)throw Error(`no game in this file`);let o=await u(a);return await Ot(o),{snapshot:o,camera:Ei(i(gi))}}function Ei(e){if(e===void 0)return null;try{let{camera:t}=JSON.parse(new TextDecoder().decode(e)),[n,r,i]=[t?.x,t?.y,t?.scale].map(Number);return[n,r,i].every(Number.isFinite)?{x:n,y:r,scale:i}:null}catch{return null}}async function Di(e,t){let n;try{n=await Ti(e)}catch(e){console.warn(`This file holds no game`,e),t.say(h(`cheat_panel.report.unreadable`),`bad`);return}await t.restart(n.snapshot,{curtain:h(`cheat_panel.curtain.report`),welcome:h(`cheat_panel.report.opened`),camera:n.camera,paused:!0,tab:`tools`,autosaveID:null})}var Q,Oi={submarines:`submarine`,ranges:`target`,reloads:`clock`,numbers:`gold`},ki=class extends P{static{Q=this}constructor(...e){super(...e),this.working=!1,this.over=!1,this.preview=null,this.onPaste=e=>{let t=Ai(e.clipboardData?.files);t!==null&&(e.preventDefault(),this.show(t))}}static{this.note=``}static{this.picture=null}connectedCallback(){super.connectedCallback(),this.addEventListener(`paste`,this.onPaste),this.show(Q.picture)}disconnectedCallback(){this.removeEventListener(`paste`,this.onPaste),this.preview!==null&&URL.revokeObjectURL(this.preview),this.preview=null,super.disconnectedCallback()}render(){return S`${this.eyes()} ${this.report()} ${this.speed()}`}eyes(){let{eyes:e}=this.desk;return F(h(`cheat_panel.group.eyes`),I(Ft.map(t=>z(Oi[t],h(`cheat_panel.eyes.${t}`),h(`cheat_panel.eyes.${t}_hint`),e.has(t),()=>e.toggle(t)))),V(h(e.list().length===0?`cheat_panel.eyes.all_on`:`cheat_panel.eyes.all_off`),()=>e.set(e.list().length===0?Ft:[]),{icon:`eye`,kind:`quiet`}))}show(e){Q.picture=e,this.preview!==null&&URL.revokeObjectURL(this.preview),this.preview=e===null?null:URL.createObjectURL(e),this.requestUpdate()}report(){let e=this.travel.refusal(),{picture:t}=Q;return F(h(`cheat_panel.group.report`),S`<p class="ct-lead">${h(`cheat_panel.report.lead`)}</p>
        ${e===null?S`<textarea
                  class="ct-note"
                  rows="3"
                  maxlength="4000"
                  placeholder=${h(`cheat_panel.report.note`)}
                  .value=${Q.note}
                  @input=${e=>Q.note=e.target.value}
                ></textarea>
                <label
                  class="ct-drop ${this.over?`is-over`:``} ${t===null?``:`is-full`}"
                  @dragover=${e=>{e.preventDefault(),this.over=!0}}
                  @dragleave=${()=>this.over=!1}
                  @drop=${e=>{e.preventDefault(),this.over=!1,this.show(Ai(e.dataTransfer?.files)??t)}}
                >
                  ${this.preview===null?S`<of-icon name="camera" .size=${16}></of-icon>`:S`<img src=${this.preview} alt="" />`}
                  <span>
                    ${h(t===null?`cheat_panel.report.picture`:`cheat_panel.report.picture_there`)}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    @change=${e=>{let n=e.target;this.show(Ai(n.files)??t),n.value=``}}
                  />
                </label>
                <div class="ct-actions">
                  ${V(h(this.working?`cheat_panel.report.working`:`cheat_panel.report.make`),()=>void this.make(),{icon:`export`,kind:`main`,disabled:this.working||this.desk.busy})}
                  ${t===null?v:V(h(`cheat_panel.report.no_picture`),()=>this.show(null),{icon:`close`})}
                </div>`:U(e)}
        <label class="ct-btn ct-open">
          <of-icon name="file" .size=${13}></of-icon>
          <span>${h(`cheat_panel.report.open`)}</span>
          <input
            type="file"
            accept=".zip,.sovsave,.gz"
            @change=${e=>{let t=e.target,n=t.files?.[0];t.value=``,n!==void 0&&Di(n,this.desk)}}
          />
        </label>`)}async make(){this.working=!0;try{let e=await bi(this.desk,Q.note,Q.picture);wi(e),Q.note=``,this.show(null),this.desk.say(h(`cheat_panel.report.made`,{name:e.name}),`good`)}catch(e){console.error(`The bug report could not be made`,e),this.desk.say(h(`cheat_panel.report.failed`),`bad`)}this.working=!1}speed(){return F(h(`cheat_panel.group.speed`),S`<p class="ct-lead">${h(`cheat_panel.speed_lead`)}</p>
        ${V(h(`cheat_panel.speed_button`),()=>this.desk.place.eventBus.emit(new Ue),{icon:`gauge`})}`)}};d([g()],ki.prototype,`working`,void 0),d([g()],ki.prototype,`over`,void 0),ki=Q=d([b(`cheat-tab-tools`)],ki);function Ai(e){return[...e??[]].find(e=>e.type.startsWith(`image/`))??null}var ji={me:`flask`,map:`map`,nations:`nation`,time:`clock`,show:`sparkle`,tools:`wrench`},Mi=`sov-cheat-window`,Ni={docked:!0,x:0,y:0,folded:!1},Pi=6,Fi=6e3,Ii=2600,$=class extends ce{constructor(...e){super(...e),this.open=!1,this.spot=Ri(),this.picks=qn(),this.drag=null,this.noteTimer=null,this.noteShown=0,this.noteSeen=0,this.bareness=`off`,this.onMouseDown=e=>{if(e.target.closest(`input, textarea, label`)!==null)return;e.preventDefault();let t=document.activeElement;t instanceof HTMLElement&&this.contains(t)&&t.blur()},this.onFieldChange=e=>{let t=e.target;t.type===`range`&&t.blur()},this.onResize=()=>{this.spot.docked||this.move({})},this.pick=e=>{this.picks={...this.picks,...e},Jn(this.picks)},this.onDragStart=e=>{if(e.button!==0||e.target.closest(`button`)!==null)return;let t=this.querySelector(`.ct`).getBoundingClientRect();this.drag={id:e.pointerId,dx:e.clientX-t.left,dy:e.clientY-t.top},e.currentTarget.setPointerCapture(e.pointerId)},this.onDrag=e=>{if(this.drag?.id!==e.pointerId)return;let t=this.zoom();this.move({docked:!1,x:(e.clientX-this.drag.dx)/t,y:(e.clientY-this.drag.dy)/t})},this.onDragEnd=e=>{this.drag?.id===e.pointerId&&(this.drag=null)}}createRenderRoot(){return this}begin(e){this.place=e,this.desk=new Kt(e),this.tools=new wn(this.desk),this.travel=new Fn(this.desk),this.desk.watch(()=>this.onChange()),this.addEventListener(`cheat-bare`,()=>this.setBare(!0)),this.addEventListener(`mousedown`,this.onMouseDown),this.addEventListener(`change`,this.onFieldChange),window.addEventListener(`resize`,this.onResize)}dispose(){this.travel.dispose(),this.tools.dispose(),this.desk.dispose(),Y.letGoOfTheSun(),this.setBare(!1),window.removeEventListener(`resize`,this.onResize),this.noteTimer!==null&&clearTimeout(this.noteTimer),document.body.classList.remove(`sov-cheats-docked`),document.body.style.removeProperty(`--sov-cheats-w`),this.remove()}tick(){this.desk.tick()}get isOpen(){return this.open}show(e){this.bareness!==`off`&&this.setBare(!1),e!==void 0&&e!==this.picks.tab&&this.pick({tab:e}),this.open=!0,this.spot.folded&&this.move({folded:!1})}async hide(){if(!this.open)return;let e=this.querySelector(`.ct`);e!==null&&await fe(e),this.open=!1}toggle(){this.bareness===`off`?this.open?this.hide():this.show():this.setBare(!1)}arrive(e){this.desk.eyes.set(Ft.filter(t=>e.eyes?.includes(t)??!1)),e.tab!==null&&this.show(Un.find(t=>t===e.tab)),e.welcome!==null&&this.desk.say(e.welcome,`good`)}get isBare(){return this.bareness!==`off`}setBare(e){document.body.classList.toggle(`sov-bare`,e),this.bareness=e?`hint`:`off`,e&&(this.tools.drop(),setTimeout(()=>{this.bareness===`hint`&&(this.bareness=`on`)},Ii))}onChange(){let e=this.desk.note;e!==null&&e.key!==this.noteSeen&&(this.noteSeen=this.noteShown=e.key,this.noteTimer!==null&&clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteShown=0,Fi)),this.requestUpdate()}zoom(){let e=Number(getComputedStyle(this).getPropertyValue(`--hud-zoom`)||1);return e>0?e:1}move(e){let t={...this.spot,...e};if(!t.docked){let e=this.querySelector(`.ct`),n=this.zoom(),r=window.innerWidth/n-(e?.offsetWidth??0)-Pi,i=window.innerHeight/n-120;t.x=Math.max(Pi,Math.min(t.x,r)),t.y=Math.max(Pi,Math.min(t.y,i))}this.spot=t,zi(t)}updated(){let e=this.open&&this.spot.docked&&this.bareness===`off`;document.body.classList.toggle(`sov-cheats-docked`,e);let t=this.querySelector(`.ct`);if(e&&t!==null){let e=`${t.offsetWidth*this.zoom()+10}px`;document.body.style.setProperty(`--sov-cheats-w`,e)}}render(){if(this.bareness!==`off`)return this.bareness===`hint`?S`<div class="ct-bare-hint">
            ${h(`cheat_panel.bare_hint`)}
          </div>`:v;let e=this.desk.active();if(!this.open)return this.handle(e.length);let{docked:t,folded:n,x:r,y:i}=this.spot;return S`<div
      class=${At({ct:!0,"is-docked":t,"is-folded":n})}
      style=${t?``:`left:${r}px;top:${i}px`}
      role="complementary"
      aria-label=${h(`cheat_panel.title`)}
    >
      ${this.rail()} ${n?v:this.panel(e)}
    </div>`}handle(e){return S`<button
      type="button"
      class="ct-handle"
      title=${h(`cheat_panel.reopen`)}
      aria-label=${h(`cheat_panel.reopen`)}
      @click=${()=>this.show()}
    >
      <of-icon name="flask" .size=${16}></of-icon>
      ${e===0?v:S`<b class="da-num">${e}</b>`}
    </button>`}rail(){let{folded:e}=this.spot;return S`<nav class="ct-rail">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label=${h(`cheat_panel.title`)}
      >
        ${Un.map(t=>S`<button
              type="button"
              role="tab"
              data-tab=${t}
              aria-selected=${!e&&t===this.picks.tab}
              @click=${()=>{let n=!e&&t===this.picks.tab;n||this.pick({tab:t}),this.move({folded:n})}}
            >
              <of-icon .name=${ji[t]} .size=${17}></of-icon>
              <span>${h(`cheat_panel.tab.${t}`)}</span>
            </button>`)}
      </div>
      <button
        type="button"
        class="ct-rail-fold"
        title=${h(e?`cheat_panel.unfold`:`cheat_panel.fold`)}
        aria-label=${h(e?`cheat_panel.unfold`:`cheat_panel.fold`)}
        aria-expanded=${!e}
        @click=${()=>this.move({folded:!e})}
      >
        <of-icon name="chevron-right" .size=${11}></of-icon>
      </button>
    </nav>`}panel(e){let{tab:t}=this.picks;return S`<section class="ct-window">
      <header
        class="ct-head"
        @pointerdown=${this.onDragStart}
        @pointermove=${this.onDrag}
        @pointerup=${this.onDragEnd}
        @pointercancel=${this.onDragEnd}
        @dblclick=${()=>this.move({docked:!0})}
      >
        <div>
          <span class="da-lab">${h(`cheat_panel.title`)}</span>
          <h2>${h(`cheat_panel.tab_title.${t}`)}</h2>
        </div>
        ${this.spot.docked?v:S`<button
                type="button"
                title=${h(`cheat_panel.dock`)}
                aria-label=${h(`cheat_panel.dock`)}
                @click=${()=>this.move({docked:!0})}
              >
                <of-icon name="max" .size=${12} class="ct-dock"></of-icon>
              </button>`}
        <button
          type="button"
          class="ct-close"
          title=${h(`cheat_panel.close`)}
          aria-label=${h(`cheat_panel.close`)}
          @click=${()=>void this.hide()}
        >
          <of-icon name="close" .size=${12}></of-icon>
        </button>
      </header>
      ${e.length===0?v:this.chips(e)}
      <div class="ct-body" data-tab=${t}>${this.tab(t)}</div>
      ${this.foot()}
    </section>`}chips(e){return S`<div class="ct-on">
      <button
        type="button"
        class="ct-reset"
        title=${h(`cheat_panel.reset_hint`)}
        @click=${()=>{this.desk.reset(),this.desk.eyes.set([])}}
      >
        <of-icon name="replay" .size=${11}></of-icon>
        ${h(`cheat_panel.reset`)}
      </button>
      ${e.map(e=>S`<button
            type="button"
            class="ct-chip"
            data-on=${e.id}
            title=${h(`cheat_panel.switch_off`)}
            @click=${e.off}
          >
            ${e.text}<of-icon name="close" .size=${8}></of-icon>
          </button>`)}
    </div>`}tab(e){let{desk:t,tools:n,travel:r,picks:i,pick:a}=this;switch(e){case`me`:return S`<cheat-tab-me
          .desk=${t}
          .tools=${n}
          .travel=${r}
          .picks=${i}
          .keep=${a}
        ></cheat-tab-me>`;case`map`:return S`<cheat-tab-map
          .desk=${t}
          .tools=${n}
          .travel=${r}
          .picks=${i}
          .keep=${a}
        ></cheat-tab-map>`;case`nations`:return S`<cheat-tab-nations
          .desk=${t}
          .tools=${n}
          .travel=${r}
          .picks=${i}
          .keep=${a}
        ></cheat-tab-nations>`;case`time`:return S`<cheat-tab-time
          .desk=${t}
          .tools=${n}
          .travel=${r}
          .picks=${i}
          .keep=${a}
        ></cheat-tab-time>`;case`show`:return S`<cheat-tab-show
          .desk=${t}
          .tools=${n}
          .travel=${r}
          .picks=${i}
          .keep=${a}
        ></cheat-tab-show>`;case`tools`:return S`<cheat-tab-tools
          .desk=${t}
          .tools=${n}
          .travel=${r}
          .picks=${i}
          .keep=${a}
        ></cheat-tab-tools>`}}foot(){let e=this.tools.current,t=this.noteShown>0?this.desk.note:null;return S`<footer class="ct-foot">
      ${e===null?v:S`<div class="ct-hand">
              <of-icon name="place" .size=${13}></of-icon>
              <span>${Li(e,this.desk)}</span>
              <button type="button" @click=${()=>this.tools.drop()}>
                ${h(`cheat_panel.put_down`)}
                <kbd class="da-key">${h(`cheat_panel.escape`)}</kbd>
              </button>
            </div>`}
      ${t===null?e===null?S`<p class="ct-hint">
                <kbd class="da-key">Tab</kbd>
                ${h(`cheat_panel.tab_hint`)}
              </p>`:v:S`<p class="ct-note-line" data-tone=${t.tone} role="status">
              <of-icon
                .name=${t.tone===`bad`?`warning`:t.tone===`good`?`check`:`info`}
                .size=${12}
              ></of-icon>
              ${t.text}
            </p>`}
    </footer>`}};d([_({attribute:!1})],$.prototype,`place`,void 0),d([g()],$.prototype,`open`,void 0),d([g()],$.prototype,`spot`,void 0),d([g()],$.prototype,`picks`,void 0),d([g()],$.prototype,`noteShown`,void 0),d([g()],$.prototype,`bareness`,void 0),$=d([b(`cheat-console`)],$);function Li(e,t){let n=e=>t.player(e)?.displayName()??h(`cheat_panel.nobody_land`);switch(e.kind){case`place`:return`${k(e.unit)} · ${n(e.player)}`;case`paint`:return`${h(`cheat_panel.way.paint`)} · ${n(e.player)}`;case`edit`:return h(`cheat_panel.edit.${e.edit}`);case`attack`:return`${h(`cheat_panel.attack.${e.attack}`)} · ${n(e.player)}`;case`influence`:return`${h(`influence.name.${e.influence}`)} · ${n(e.player)}`;case`event`:return M(e.event);case`show`:return h(`cheat_panel.show.${e.show}`);case`pick`:return h(`cheat_panel.tool.pick`);case`revive`:return h(`cheat_panel.tool.revive`)}}function Ri(){try{let e=JSON.parse(localStorage.getItem(Mi)??`{}`);return{...Ni,...e}}catch{return Ni}}function zi(e){try{localStorage.setItem(Mi,JSON.stringify(e))}catch{}}export{$ as CheatConsole};