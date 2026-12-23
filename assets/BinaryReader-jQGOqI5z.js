import{Ai as e,Bs as t,Ci as n,Di as r,E as i,Ed as a,Ei as o,Jr as s,Ld as c,Ns as l,Oi as u,Ps as d,Rl as f,Rr as p,Sd as m,Ti as h,Ud as ee,Xo as g,Xs as te,Yo as _,Zs as ne,_d as v,ac as re,cc as y,cs as ie,dc as ae,ds as b,fs as x,gs as S,hs as oe,ht as se,ic as ce,ji as le,kd as ue,ki as de,md as fe,ms as C,ps as w,ru as pe,ss as T,tc as me,to as he,tu as ge,uc as _e,us as ve,v as ye,wd as be,wi as xe,wo as Se,xi as Ce,xs as we,ys as E,zl as Te,zs as Ee}from"./index-CQNKHKci.js";import{n as D,t as O}from"./Format-Dhp90E0J.js";import{t as k}from"./GameUpdates-DwnimSel.js";import{_ as De,h as Oe,p as ke}from"./Harvest-5dI4pjIY.js";import{A as Ae,C as je,E as Me,M as Ne,N as Pe,Ot as Fe,Rt as Ie,at as Le,et as Re,it as ze,j as Be,ot as Ve,rt as He,st as Ue,tt as We}from"./gl-B7NIbP8V.js";import{Ct as Ge,Dt as Ke,G as qe,Kt as Je,Rt as Ye,V as Xe,d as Ze,nt as Qe,o as $e,qt as et}from"./Transport-DI-6ny-r.js";import{a as tt,i as nt,r as rt,s as it}from"./UserSettingModal-DLXBoIuP.js";import{Jt as at,Qt as ot,Xt as st,Zt as ct,an as lt}from"./InfluenceFrames-Bi6FF7Fm.js";import{o as ut,s as dt,t as ft}from"./SunPosition-DCC7cpvR.js";import{a as pt,i as mt}from"./BrowserGzip-4I1P4Pk5.js";import{o as A}from"./Sounds-pvMzq4t8.js";import{t as j}from"./repeat-DnX0c3Up.js";import{t as ht}from"./purify.es-BDtT_pyY.js";var gt=class{constructor(e,t,n,r,i,a,o){this.view=e,this.gameMap=t,this.userSettings=n,this.gameMapType=r,this.gameMapSize=i,this.mapLoader=a,this.abortSignal=o}init(){this.gameMap.layers?.length&&_t(this.gameMapType,this.gameMapSize,this.mapLoader,this.gameMap.layers).then(e=>{this.abortSignal.aborted||(this.view.setMapLayers(this.gameMap.layers,e),it(this.userSettings,this.gameMap.layers,(e,t)=>this.view.setLayerVisible(e,t),(e,t)=>this.view.setLayerAlpha(e,t)))}).catch(e=>console.warn(`[MapLayerController] Failed to load layer images:`,e))}};async function _t(e,t,n,r){let i=n.getMapData(e),a=e===ee.World4000,o=a||t===m.Compact,s=new Map;if(a)try{s.set(lt,await vt(`images/globe/altitude.webp`))}catch(e){console.warn(`[MapLoader] Failed to load the altitude:`,e)}return await Promise.all(r.map(async t=>{try{s.set(t.id,await i.layerImage(t.id,o))}catch(n){console.warn(`[MapLoader] Failed to load layer "${t.id}" for map ${e}: ${n}`)}})),s}async function vt(e){let t=await fetch(ie(e));if(!t.ok)throw Error(t.statusText);return createImageBitmap(await t.blob())}var yt=2400,bt=1700,xt=.385,St=-.12,Ct=1.35,wt=7e3,Tt=240,Et=.05,M=e=>Math.max(0,Math.min(1,e)),N=e=>{let t=M(e);return t*t*(3-2*t)},Dt=e=>1-(1-M(e))**2.4,P=(e,t,n)=>e+(t-e)*n,Ot=class{constructor(){this.phase=`flat`,this.room={viewW:1,viewH:1,mapW:2,mapH:1},this.since=0,this.from={x:0,y:0,zoom:1},this.to={x:0,y:0,zoom:1},this.start=null,this.spin=0,this.tilt=0,this.spinSpeed=0,this.tiltSpeed=0,this.draggedAt=0,this.touchedAt=0,this.lastMs=0,this.pointerX=NaN,this.pointerY=NaN}setRoom(e){this.room=e}get active(){return this.phase!==`flat`}enter(e,t,n){let{lon:r,lat:i}=this.angles(t.x,t.y);this.phase=`entering`,this.since=n,this.lastMs=n,this.touchedAt=n+yt,this.from=e,this.spin=-r-2*Math.PI,this.tilt=Math.max(-.9,Math.min(.9,i+St)),this.spinSpeed=0,this.tiltSpeed=0}appear(e,t){this.enter(this.from,e,t),this.phase=`globe`,this.touchedAt=t}leave(e,t){this.active&&(this.start=this.pose(t),this.start!==null&&(this.phase=`leaving`,this.since=t,this.to=e))}stop(){this.phase=`flat`,this.start=null}drag(e,t,n){if(this.phase!==`globe`)return;let r=1/this.radius(),i=Math.max(1,Math.min(60,n-this.draggedAt))/1e3,a=e*r,o=t*r;this.spin+=a,this.tilt=this.keepTilt(this.tilt+o),this.spinSpeed=P(this.spinSpeed,a/i,.4),this.tiltSpeed=P(this.tiltSpeed,o/i,.4),this.draggedAt=n,this.touchedAt=n}touch(e){this.touchedAt=Math.max(this.touchedAt,e)}pick(e,t,n){if((e!==this.pointerX||t!==this.pointerY)&&(this.pointerX=e,this.pointerY=t,this.touch(n)),this.phase!==`globe`)return null;let{viewW:r,viewH:i}=this.room;return Le(this.ball(),e-r/2,t-i/2)}locate(e,t,n){let r=this.pose(n);if(r===null)return null;let{viewW:i,viewH:a,mapW:o,mapH:s}=this.room,c=Ve(r,e/o,t/s);return{x:c.x+i/2,y:c.y+a/2,front:c.front}}pose(e){switch(this.phase){case`flat`:return null;case`entering`:{let t=(e-this.since)/yt;return t<1?this.entering(M(t)):(this.phase=`globe`,this.lastMs=e,this.whole())}case`globe`:return this.live(e),this.whole();case`leaving`:{let t=(e-this.since)/bt;return t<1&&this.start!==null?this.leaving(this.start,M(t)):(this.stop(),null)}}}flatPose(e){let{mapW:t,mapH:n}=this.room;return{k:0,spin:0,tilt:0,scale:t*e.zoom/(2*Math.PI),x:(t/2-e.x)*e.zoom,y:(n/2-e.y)*e.zoom}}flatUnder(e){let{mapW:t,mapH:n}=this.room,r=e.scale*2*Math.PI/t;return{x:t/2-e.x/r,y:n/2-e.y/r,zoom:r}}radius(){return Math.min(this.room.viewW,this.room.viewH)*xt}ball(){return{k:1,spin:this.spin,tilt:this.tilt,scale:this.radius()/ze,x:0,y:-.038*this.room.viewH}}whole(){let e=this.ball();return{...e,flat:this.flatUnder(e),sheet:1,space:1,air:1,clouds:1,names:1,seam:0,swell:1,plunge:null}}live(e){let t=Math.max(0,Math.min(.1,(e-this.lastMs)/1e3));if(this.lastMs=e,e-this.draggedAt>40){let e=Et**t;this.spin+=this.spinSpeed*t,this.tilt=this.keepTilt(this.tilt+this.tiltSpeed*t),this.spinSpeed*=e,this.tiltSpeed*=e}let n=M((e-this.touchedAt-wt)/2e3);this.spin+=n*t*2*Math.PI/Tt}entering(e){let t=this.flatPose(this.from),n=this.ball(),r=N((e-.03)/.59),i=Math.PI*N((e-.15)/.45)+Math.PI*Dt((e-.55)/.45),a=.3*Math.sin(Math.PI*M(e/.92)),o=N(e/.62),s={k:r,spin:-i+(n.spin+2*Math.PI)*N((e-.15)/.85),tilt:n.tilt*r*N(e)+a,scale:P(t.scale,n.scale,o),x:P(t.x,n.x,o),y:P(t.y,n.y,o)};return{...s,flat:this.flatUnder(s),sheet:N(e/.06),space:N((e-.05)/.35),air:N((e-.6)/.25),clouds:N((e-.7)/.25),names:N((e-.88)/.12),seam:Math.max(0,1-Math.abs(e-.62)/.1),swell:1,plunge:null}}leaving(e,t){let{mapW:n,mapH:r}=this.room,i=this.flatPose(this.to),a=this.to.x/n,o=this.to.y/r,s=N(t/.5),c=e.k*(1-N((t-.16)/.54)),{lon:l,lat:u}=Ue(a,o,Math.max(He,c)),d=2*Math.PI*Math.round((e.spin+l)/2/Math.PI),f={k:c,spin:P(e.spin,d-l*c,s),tilt:P(e.tilt,u*c,s),scale:Math.exp(P(Math.log(e.scale),Math.log(i.scale),N(t**.8))),x:0,y:0},p=Ve(f,a,o);return f.x=P(e.x,0,s)-p.x*s,f.y=P(e.y,0,s)-p.y*s,{...f,flat:this.flatUnder(f),sheet:1-N((t-.67)/.13),space:1-N((t-.4)/.24),air:1-N((t-.2)/.3),clouds:1-N((t-.3)/.32),names:1-N(t/.15),seam:0,swell:1+1.6*N(t/.62)**2,plunge:{through:M((t-.2)/.55),u:a,v:o,seed:this.since/1e3%64}}}angles(e,t){return Ue(e/this.room.mapW,t/this.room.mapH,1)}keepTilt(e){return Math.max(-1.35,Math.min(Ct,e))}},F=1.25,kt=2.6,At=420,jt=2200;function Mt(e){let t=Math.max(0,Math.min(1,e));return t*t*t*(t*(t*6-15)+10)}function Nt(e,t,n,r){let i=n/e.zoom,a=n/t.zoom,o=t.x-e.x,s=t.y-e.y,c=Math.hypot(o,s),l,u;if(c<.001*i){let e=Math.log(a/i);l=Math.abs(e)/F,u=t=>({gone:t,w:i*Math.exp(e*t)})}else{let e=F*F,t=(a*a-i*i+e*e*c*c)/(2*i*e*c),n=(a*a-i*i-e*e*c*c)/(2*a*e*c),r=Math.log(Math.sqrt(t*t+1)-t);l=(Math.log(Math.sqrt(n*n+1)-n)-r)/F,u=t=>{let n=r+F*t*l;return{gone:i/(e*c)*(Math.cosh(r)*Math.tanh(n)-Math.sinh(r)),w:i*Math.cosh(r)/Math.cosh(n)}}}let d=l/kt*1e3;return{ms:r??Math.max(At,Math.min(jt,d)),at(r){if(r>=1)return{...t};let{gone:i,w:a}=u(Mt(r));return{x:e.x+o*i,y:e.y+s*i,zoom:n/a}}}}var I=class{constructor(e,t){this.player=e,this.zoom=t}},L=class{constructor(e,t){this.x=e,this.y=t}},Pt=class{constructor(e){this.unit=e}},Ft=class{constructor(e,t){this.player=e,this.ms=t}},It=class{constructor(e){this.to=e}},Lt=.92,Rt=60,zt=350,Bt=2.6,Vt=.42,Ht=4,Ut=class{constructor(e,t,n){this.game=e,this.eventBus=t,this.canvas=n,this.scale=1.8,this.offsetX=-350,this.offsetY=-200,this.flight=null,this.intervalID=null,this.changed=!1,this.globe=null,this.pushed=0,this.pushedAt=0,this._boundingRect=this.canvas.getBoundingClientRect(),this.eventBus.on(Ye,e=>this.onZoom(e)),this.eventBus.on(Qe,e=>this.onMove(e)),this.eventBus.on(I,e=>this.onGoToPlayer(e)),this.eventBus.on(L,e=>this.onGoToPosition(e)),this.eventBus.on(Pt,e=>this.onGoToUnit(e)),this.eventBus.on(qe,()=>this.centerCamera()),this.eventBus.on(Ft,e=>this.frameCountry(e))}updateCanvasBoundingRect(){this._boundingRect=this.canvas.getBoundingClientRect()}observeCanvasSize(){let e=new ResizeObserver(()=>this.updateCanvasBoundingRect());return e.observe(this.canvas),e}boundingRect(){return this._boundingRect}width(){return this.boundingRect().width}hasChanged(){return this.changed}resetChanged(){this.changed=!1}handleTransform(e){e.imageSmoothingEnabled=!1,e.setTransform(this.scale,0,0,this.scale,this.game.width()/2-this.offsetX*this.scale,this.game.height()/2-this.offsetY*this.scale)}worldToCanvasCoordinates(e){if(this.onGlobe()){let t=this.globe.locate(e.x,e.y,performance.now());if(t===null)return{x:-1e5,y:-1e5};if(t.front)return{x:t.x,y:t.y};let{width:n,height:r}=this.boundingRect(),i=t.x-n/2,a=t.y-r/2,o=1e5/Math.max(1,Math.hypot(i,a));return{x:(i||1)*o,y:a*o}}let t=e.x,n=e.y,r=t-this.game.width()/2,i=n-this.game.height()/2;return{x:(r-this.offsetX)*this.scale+this.game.width()/2,y:(i-this.offsetY)*this.scale+this.game.height()/2}}worldToScreenCoordinates(e){let t=this.worldToCanvasCoordinates(e);return this.canvasToScreenCoordinates(t.x,t.y)}screenToWorldCoordinates(e,t){let n=this.screenToWorldCoordinatesFloat(e,t);return new v(Math.floor(n.x),Math.floor(n.y))}screenToWorldCoordinatesFloat(e,t){let n=this.screenToCanvasCoordinates(e,t);if(this.onGlobe()){let{x:e,y:t}=n,r=this.globe.pick(e,t,performance.now());return r===null?{x:-1,y:-1}:{x:r.u*this.game.width(),y:r.v*this.game.height()}}return{x:(n.x-this.game.width()/2)/this.scale+this.offsetX+this.game.width()/2,y:(n.y-this.game.height()/2)/this.scale+this.offsetY+this.game.height()/2}}canvasToScreenCoordinates(e,t){let n=this.boundingRect();return{x:e+n.left,y:t+n.top}}screenToCanvasCoordinates(e,t){let n=this.boundingRect();return{x:e-n.left,y:t-n.top}}screenBoundingRect(){if(this.onGlobe())return[new v(0,0),new v(this.game.width(),this.game.height())];let e=this.boundingRect(),t=e.width,n=e.height,r=-this.game.width()/2/this.scale+this.offsetX,i=-this.game.height()/2/this.scale+this.offsetY,a=r+this.game.width()/2,o=i+this.game.height()/2,s=(t-this.game.width()/2)/this.scale+this.offsetX,c=(n-this.game.height()/2)/this.scale+this.offsetY,l=s+this.game.width()/2,u=c+this.game.height()/2;return[new v(Math.floor(a),Math.floor(o)),new v(Math.floor(l),Math.floor(u))]}isOnScreen(e){let[t,n]=this.screenBoundingRect();return e.x>t.x&&e.x<n.x&&e.y>t.y&&e.y<n.y}screenCenter(){let[e,t]=this.screenBoundingRect();return{screenX:e.x+Math.floor((t.x-e.x)/2),screenY:e.y+Math.floor((t.y-e.y)/2)}}onGoToPlayer(e){this.clearTarget();let t=e.player.nameLocation();if(t){if(this.onGlobe()){this.diveOnto(e.player,e.zoom);return}this.glideTo(t.x,t.y,e.zoom)}}onGoToPosition(e){this.clearTarget(),!this.dive(e.x,e.y)&&this.glideTo(e.x,e.y)}onGoToUnit(e){this.clearTarget();let t=this.game.x(e.unit.lastTile()),n=this.game.y(e.unit.lastTile());this.dive(t,n)||this.glideTo(t,n)}centerCamera(){this.clearTarget();let e=this.game.myPlayer(),t=e?.nameLocation();if(!(!e||!t)){if(this.onGlobe()){this.diveOnto(e);return}this.glideTo(t.x,t.y)}}frameCountry({player:e,ms:t}){let n=e.nameLocation();if(!n)return;if(this.onGlobe()){this.diveOnto(e);return}let r=e.numTilesOwned()>0?this.countryZoom(e):2.4,i=.29*this.boundingRect().height/r;this.glideTo(n.x,n.y-i,r,t)}glideTo(e,t,n,r){this.clearTarget();let i={x:e,y:t,zoom:n??this.scale};if(T())return this.place(i.x,i.y,i.zoom),this.changed=!0,Promise.resolve();let a=Math.max(1,this.boundingRect().width),o=Nt(this.flatCamera(),i,a,r);return new Promise(e=>{this.flight={path:o,since:performance.now(),landed:e},this.intervalID=setInterval(()=>this.fly(),16)})}fly(){if(this.flight===null)return;let{path:e,since:t}=this.flight,n=(performance.now()-t)/e.ms,r=e.at(n);this.place(r.x,r.y,r.zoom),this.changed=!0,n>=1&&this.clearTarget()}onZoom(e){if(this.clearTarget(),this.onGlobe()){e.delta<0&&this.pushing(e.delta)&&this.diveUnder(e.x,e.y);return}let t=this.scale,n=1+e.delta/600;this.scale/=n;let r=this.minScale();if(this.scale<r){if(t<=r*1.001&&this.pushing(e.delta)){this.scale=t,this.riseToGlobe();return}this.scale=r}this.scale=Math.min(20,this.scale);let i=this.screenToCanvasCoordinates(e.x,e.y),a=(i.x-this.game.width()/2)/t+this.offsetX,o=(i.y-this.game.height()/2)/t+this.offsetY;this.offsetX=a-(i.x-this.game.width()/2)/this.scale,this.offsetY=o-(i.y-this.game.height()/2)/this.scale,this.clampOffsets(),this.changed=!0}minScale(){let{width:e,height:t}=this.boundingRect(),n=Math.min(e/this.game.width(),t/this.game.height())*Lt;return this.globe===null?Math.min(.2,n):n}enableGlobe(){this.globe??=new Ot}onGlobe(){return this.globe!==null&&this.globe.active}globePose(){return this.onGlobe()?(this.shareRoom(),this.changed=!0,this.globe.pose(performance.now())):null}shareRoom(){let{width:e,height:t}=this.boundingRect();this.globe?.setRoom({viewW:e,viewH:t,mapW:this.game.width(),mapH:this.game.height()})}pushing(e){if(this.globe===null)return!1;let t=performance.now();return(t-this.pushedAt>zt||Math.sign(e)!==Math.sign(this.pushed))&&(this.pushed=0),this.pushedAt=t,this.pushed+=e,Math.abs(this.pushed)<Rt?!1:(this.pushed=0,!0)}hasGlobe(){return this.globe!==null}riseToGlobe(){if(this.globe===null||this.globe.active)return;this.shareRoom();let e=this.flatCamera(),t=this.game.myPlayer()?.nameLocation()??e,n=performance.now();T()?this.globe.appear(t,n):(this.globe.enter(e,t,n),this.eventBus.emit(new It(`globe`))),this.changed=!0}flatCamera(){let{width:e,height:t}=this.boundingRect(),n=this.game.width(),r=this.game.height();return{x:this.offsetX+n/2+(e-n)/(2*this.scale),y:this.offsetY+r/2+(t-r)/(2*this.scale),zoom:this.scale}}dive(e,t,n){if(this.globe===null||!this.globe.active)return!1;if(this.globe.phase===`leaving`)return!0;this.shareRoom();let r=this.globe,i=()=>{this.place(e,t,n??this.minScale()*Bt),this.clampOffsets()};return T()?(r.stop(),i()):(i(),r.leave(this.flatCamera(),performance.now()),this.eventBus.emit(new It(`map`))),this.changed=!0,!0}diveOnto(e,t){let n=e.nameLocation();return n?this.dive(n.x,n.y,t??this.countryZoom(e)):!1}countryZoom(e){let{width:t,height:n}=this.boundingRect(),r=Math.max(30,1.3*Math.sqrt(e.numTilesOwned())),i=Math.min(t,n)*Vt/r,a=this.minScale()*1.5;return Math.max(a,Math.min(Ht,i))}diveUnder(e,t){if(this.globe?.phase===`leaving`)return;let n=this.screenToWorldCoordinatesFloat(e,t);if(n.x<0){this.dive(this.game.width()/2,this.game.height()/2,this.minScale());return}this.dive(n.x,n.y)}diveOnClick(e,t){if(this.globe?.phase!==`globe`)return;let n=this.screenToWorldCoordinates(e,t);if(!this.game.isValidCoord(n.x,n.y))return;let r=this.game.owner(this.game.ref(n.x,n.y));if(!r.isPlayer()){this.dive(n.x,n.y);return}let i=r,a=i.nameLocation(),o=Math.sqrt(i.numTilesOwned()),{x:s,y:c}=a&&Math.hypot(a.x-n.x,a.y-n.y)<Math.max(60,o)?a:n;this.dive(s,c,this.countryZoom(i))}leaveGlobe(){if(!this.onGlobe())return;let e=this.game.myPlayer();e&&this.diveOnto(e)||this.dive(this.game.width()/2,this.game.height()/2,this.minScale())}clampOffsets(){let e=this.boundingRect(),t=e.width,n=e.height,r=this.game.width(),i=this.game.height(),a=this.scale,o=-r/2+(r-t)/(2*a),s=r/2+(r-t)/(2*a),c=-i/2+(i-n)/(2*a),l=i/2+(i-n)/(2*a);this.offsetX<o?this.offsetX=o:this.offsetX>s&&(this.offsetX=s),this.offsetY<c?this.offsetY=c:this.offsetY>l&&(this.offsetY=l)}onMove(e){if(this.clearTarget(),this.onGlobe()){this.shareRoom(),this.globe.drag(e.deltaX,e.deltaY,performance.now());return}this.offsetX-=e.deltaX/this.scale,this.offsetY-=e.deltaY/this.scale,this.clampOffsets(),this.changed=!0}clearTarget(){this.intervalID!==null&&(clearInterval(this.intervalID),this.intervalID=null);let e=this.flight?.landed;this.flight=null,e?.()}override(e=0,t=0,n=1){this.clearTarget(),this.globe?.stop(),this.offsetX=e,this.offsetY=t,this.scale=n,this.changed=!0}lookAt(e,t,n){this.globe?.stop(),this.clearTarget(),this.place(e,t,n),this.changed=!0}place(e,t,n){let{width:r,height:i}=this.boundingRect(),a=this.game.width(),o=this.game.height();this.scale=n,this.offsetX=e-a/2-(r-a)/(2*n),this.offsetY=t-o/2-(i-o)/(2*n)}centerAll(e=1){let t=this.boundingRect().width,n=this.boundingRect().height,r=this.game.width(),i=this.game.height(),a=t/r*e,o=n/i*e,s=Math.min(a,o),c=(r-t)/2/s,l=(i-n)/2/s;this.override(c,l,s)}},Wt=class{constructor(e,t){this.eventBus=e,this.view=t}init(){this.eventBus.on(Xe,e=>this.view.setAltView(e.alternateView)),this.eventBus.on(Ge,e=>this.view.setGridView(e.enabled))}};function Gt(){let e=new f().keybinds(Se.isMac),t=Te(Se.isMac),n=n=>d(e[n]??t[n]);return{g:n(`groundAttack`),h:n(`spreadArmy`)}}var R=null;function z(e){let t=e.code===`Space`||e.key===` `;if(!t&&e.key!==`Enter`)return;let n=e.currentTarget;if(t&&e.type===`keyup`){let e=R!==null&&R===n;if(R=null,!e)return}else t&&!e.repeat&&(R=n,n?.addEventListener(`focusout`,()=>{R===n&&(R=null)},{once:!0}));e.stopPropagation()}function Kt(e){e.preventDefault(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function qt(e){return y(`peace_reason.${e}`)}var Jt=`pointer-events-none absolute bottom-0 start-0 h-0.5 w-(--time-left) motion-reduce:hidden`,Yt=`bg-yellow-400 transition-[width] duration-100 ease-linear`;function Xt(e,t=Yt){let n=Math.min(Math.max(e,0),1);return E`<span
    aria-hidden="true"
    data-time-left=${n}
    class="${Jt} ${t}"
    style=${`--time-left: ${n*100}%`}
  ></span>`}var Zt=`pointer-events-none absolute inset-0 bg-linear-to-l from-current/40 via-current/10 via-55% to-transparent opacity-50 animate-event-arrive motion-reduce:animate-none`;function Qt(e){return ht.sanitize(e,{ALLOWED_TAGS:[`span`,`img`],ALLOWED_ATTR:[`src`,`alt`,`class`,`style`],ALLOWED_URI_REGEXP:/^https:\/\/cdn\.jsdelivr\.net\/gh\/twitter\/twemoji/,ADD_ATTR:[`style`]})}function $t(e,t){let n=at[e];if(n.radius===0)return null;if(e===st.ResourceBoom){let e=pt[Math.floor(t/16)];return e===void 0?null:mt[e].regions[t%16]?.name??null}return n.regions[t]?.name??null}function en(e){return at[e].positive===!0}var tn=``,nn=``,rn=``,an=/[-]/g,on=/([][^-]*)/;function sn(e,t){let n=re(t)?ce():`en`;try{return new Intl.ListFormat(n,{type:`conjunction`}).format(e)}catch{return e.join(`, `)}}function cn(e,t,n,r){let i=(e,t)=>t+e.replace(an,``)+nn,a={};for(let[o,s]of Object.entries(t)){let t=o===r?rn:n.includes(o)?tn:void 0;if(typeof s==`number`)a[o]=s;else if(typeof s==`string`)a[o]=t?i(s,t):s;else{let n=s.values.map(e=>t?i(e,t):e);a[o]=sn(s.rest===void 0?n:[...n,s.rest],e)}}return y(e,a).split(on).map((e,t)=>{if(t%2==0)return{text:e,strong:!1};let n=e.slice(1);return e[0]===rn?{text:n,strong:!1,emoji:!0}:{text:n,strong:!0}}).filter(e=>e.text!==``)}var ln={"events_display.salvo_report":`events_display.salvo_report_none`,"events_display.salvo_suffered":`events_display.salvo_suffered_none`,"events_display.bomb_report":`events_display.bomb_report_none`,"events_display.bomb_suffered":`events_display.bomb_suffered_none`},un=3,dn=new Set([`events_display.army_massing`,`events_display.attack_no_troops_here`]),fn=new Set([`events_display.attack_troops_marching`,`events_display.attack_reinforcements_coming`,`events_display.boat_troops_marching`]),pn=.01,mn=1200,hn={"events_display.atom_bomb_inbound":`events_display.atom_bomb_inbound_count`,"events_display.hydrogen_bomb_inbound":`events_display.hydrogen_bomb_inbound_count`,"events_display.mirv_inbound_alarm":`events_display.mirv_inbound_alarm_count`},gn=new Set([a.NUKE_INBOUND,a.HYDROGEN_BOMB_INBOUND,a.MIRV_INBOUND,a.NUKE_DETONATED,a.NAVAL_INVASION_INBOUND,a.ATTACK_REQUEST,a.ALLIANCE_ACCEPTED,a.ALLIANCE_REJECTED,a.ALLIANCE_BROKEN,a.RENEW_ALLIANCE,a.CONQUERED_PLAYER,a.CHAT,a.DONATION_RECEIVED,a.WORLD_EVENT,a.UNDER_ATTACK,a.PEACE]),B=e=>gn.has(e.type)&&!e.minor,_n=(e,t)=>e.createdAt-t.createdAt,vn=e=>e.filter(e=>!B(e)).sort(_n).slice(-4);function V(e,t,n,r){let i=cn(e,t,n,r);return{description:i.map(e=>e.text).join(``),parts:i}}var yn=new Set([a.UNDER_ATTACK,a.NAVAL_INVASION_INBOUND]),bn={offer:`state/peace-sent`,signed:`state/peace-signed`,refused:`state/peace-refused`,expired:`state/peace-expired`,over:`state/peace-over`},xn={[a.ATTACK_FAILED]:`sword`,[a.ATTACK_CANCELLED]:`sword`,[a.ATTACK_REQUEST]:`target`,[a.CONQUERED_PLAYER]:`sword`,[a.MIRV_INBOUND]:`mirv`,[a.NUKE_INBOUND]:`atom-bomb`,[a.NUKE_DETONATED]:`atom-bomb`,[a.HYDROGEN_BOMB_INBOUND]:`hydrogen-bomb`,[a.NAVAL_INVASION_INBOUND]:`boat`,[a.SAM_MISS]:`sam-launcher`,[a.SAM_HIT]:`sam-launcher`,[a.CAPTURED_ENEMY_UNIT]:`sword`,[a.UNIT_DESTROYED]:`explosion`,[a.ALLIANCE_ACCEPTED]:`alliance`,[a.ALLIANCE_REJECTED]:`alliance`,[a.ALLIANCE_REQUEST]:`alliance-request`,[a.ALLIANCE_BROKEN]:`break-alliance`,[a.ALLIANCE_EXPIRED]:`alliance`,[a.DONATION_SENT]:`donate-gold`,[a.DONATION_RECEIVED]:`donate-gold`,[a.CHAT]:`chat`,[a.RENEW_ALLIANCE]:`alliance`,[a.WORLD_EVENT]:`warning`,[a.UNDER_ATTACK]:`sword`,[a.PEACE]:`peace`,[a.INFLUENCE]:`cat-influence`},Sn=new Set([a.CONQUERED_PLAYER,a.DONATION_RECEIVED]),Cn=`hud-panel rounded-lg sm:max-lg:landscape:rounded-l-none overflow-x-hidden overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,wn=`grid grid-rows-[minmax(0,1fr)] gap-1 min-h-0`,Tn=`max-h-[calc(12vh/var(--hud-zoom,1))] lg:max-h-[calc(22vh/var(--hud-zoom,1))]`,En=`max-h-[calc(30vh/var(--hud-zoom,1))] lg:max-h-[calc(40vh/var(--hud-zoom,1))]`,Dn=`relative overflow-clip not-first:shadow-[inset_0_1px_var(--color-hud-line)]`,On=`grid animate-event-out`,kn=`relative grid w-full grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 ps-2 pe-2.5 text-start animate-hud-rise motion-reduce:animate-none`,An=kn.replace(`grid-cols-[1.25rem_minmax(0,1fr)]`,`grid-cols-[1.25rem_minmax(0,1fr)_auto]`),jn=`pointer-fine:hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Mn=`flex items-center justify-center`,Nn=`sov-see-it ms-auto shrink-0 self-center inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px]/4 font-semibold`,Pn=`min-w-0 wrap-anywhere`,Fn={important:{body:`py-1.5`,icon:`h-5 lg:h-6`,iconSize:16,text:`text-[15px]/5 lg:text-base/6 text-white/80`,strong:`font-bold text-white`},routine:{body:`py-1`,icon:`h-4 lg:h-5`,iconSize:14,text:`text-[13px]/4 lg:text-sm/5 text-white/70`,strong:`font-semibold text-white`}},In=`text-[13px]/5 lg:text-sm/6 text-white/80`,Ln=`inline-block text-[1.33em] leading-[0] translate-y-[0.1em] text-white`,Rn=`text-yellow-400`,zn=`col-start-3 row-start-1 min-w-[3ch] text-end font-semibold tabular-nums`,Bn={[a.NUKE_INBOUND]:`text-yellow-300`,[a.HYDROGEN_BOMB_INBOUND]:`text-yellow-300`,[a.NUKE_DETONATED]:`text-red-500`,[a.UNDER_ATTACK]:`text-red-400`,[a.NAVAL_INVASION_INBOUND]:`text-orange-300`},Vn=`pointer-events-none absolute inset-0 border-s-3 border-current bg-linear-to-r rtl:bg-linear-to-l from-current/30 via-current/10 via-70% to-current/6`,Hn=`text-[15px]/5 lg:text-base/6 text-white`,Un=`pointer-events-none absolute inset-0 bg-hud-alarm bg-linear-to-l from-red-600/55 via-red-700/28 via-60% to-red-700/18 shadow-hud-alarm animate-event-alarm motion-reduce:animate-none`,Wn=`text-[15px]/5 lg:text-base/6 font-bold text-white`,Gn=`text-yellow-300`,Kn=`items-center gap-1 text-yellow-300`,qn=`hud-sheet:not-first:hidden animate-event-alarm-sign motion-reduce:animate-none`,Jn=e=>e.type===a.MIRV_INBOUND,H=class extends C{updated(e){super.updated(e),this.keepBlocksAtBottom();let t=[this._eventsContainer,this._importantEventsContainer].filter(e=>!!e);if(typeof ResizeObserver<`u`&&(t.length!==this.resizedBlocks.length||t.some((e,t)=>e!==this.resizedBlocks[t]))){this.blockResize??=new ResizeObserver(()=>this.keepBlocksAtBottom()),this.blockResize.disconnect();for(let e of t)this.blockResize.observe(e);this.resizedBlocks=t}}disconnectedCallback(){super.disconnectedCallback(),this.blockResize?.disconnect(),this.resizedBlocks=[]}keepBlocksAtBottom(){this._eventsContainer&&this._shouldScrollToBottom&&this.pinToBottom(this._eventsContainer),this._importantEventsContainer&&this._shouldScrollImportantToBottom&&this.pinToBottom(this._importantEventsContainer)}pinToBottom(e){e.scrollTop=e.scrollHeight,this.pinnedAt.set(e,e.scrollTop),this.markCut(e)}markCut(e){e.toggleAttribute(`data-cut`,e.scrollTop>2)}constructor(){super(),this.active=!1,this.events=[],this.leaving=[],this.drawn=new Set,this.nextEventID=0,this.userSettings=new f,this._isVisible=!1,this._shouldScrollToBottom=!0,this._shouldScrollImportantToBottom=!0,this.blockResize=null,this.resizedBlocks=[],this.pinnedAt=new WeakMap,this.onBlockScroll=e=>{let t=e.currentTarget;if(this.markCut(t),this.pinnedAt.get(t)===t.scrollTop)return;this.pinnedAt.delete(t);let n=t.scrollHeight-t.scrollTop-t.clientHeight<5;t===this._eventsContainer?this._shouldScrollToBottom=n:t===this._importantEventsContainer&&(this._shouldScrollImportantToBottom=n)},this.updateMap=[[k.DisplayEvent,this.onDisplayMessageEvent.bind(this)],[k.DisplayChatEvent,this.onDisplayChatEvent.bind(this)],[k.AllianceRequest,this.onAllianceRequestEvent.bind(this)],[k.AllianceRequestReply,this.onAllianceRequestReplyEvent.bind(this)],[k.Peace,this.onPeaceEvent.bind(this)],[k.BrokeAlliance,this.onBrokeAllianceEvent.bind(this)],[k.TargetPlayer,this.onTargetPlayerEvent.bind(this)],[k.Emoji,this.onEmojiMessageEvent.bind(this)],[k.UnitIncoming,this.onUnitIncomingEvent.bind(this)],[k.AllianceExpired,this.onAllianceExpiredEvent.bind(this)],[k.DonateEvent,this.onDonateEvent.bind(this)],[k.WorldEvent,this.onWorldEvent.bind(this)]],this.toldLosses=new Set,this.initGeneration=0,this.allianceConfirmationUnsub=null,this.onAllianceRequestSentConfirmationBound=this.onAllianceRequestSentConfirmation.bind(this),this.onNews=({news:e})=>{e.insteadOfLoss!==void 0&&this.toldLosses.add(e.insteadOfLoss),this.addEvent({...V(e.key,e.params,e.strong),type:a.WORLD_EVENT,icon:e.icon,highlight:!0,minor:e.minor,createdAt:this.game.ticks(),focusTile:e.tile})},this.massingSince=new Map,this.worldEventsShown=new Set,this.seenAttacks=new Set,this.lastAttackAlert=new Map,this.events=[]}unsubscribeBus(){this.allianceConfirmationUnsub?.(),this.allianceConfirmationUnsub=null}init(){this.unsubscribeBus();let e=++this.initGeneration,t=this.eventBus;return t&&(t.on(Ze,this.onAllianceRequestSentConfirmationBound),t.on(Fe,this.onNews),this.allianceConfirmationUnsub=()=>{t.off?.(Ze,this.onAllianceRequestSentConfirmationBound),t.off?.(Fe,this.onNews)}),()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.unsubscribeBus(),this.events=[],this.seenAttacks.clear(),this.lastAttackAlert.clear(),this.toldLosses.clear(),this.leaving=[],this.drawn.clear(),this.active=!1,this._isVisible=!1,this.requestUpdate()}onAllianceRequestSentConfirmation(e){let t=this.game.myPlayer();!t||e.requestor.id()!==t.id()||e.recipient.isRequestingAllianceWith(e.requestor)||this.addEvent({...V(`events_display.alliance_request_sent`,{name:e.recipient.displayName()},[`name`]),type:a.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipient.smallID()})}tick(){if(this.active=!0,this._eventsContainer){let e=this._eventsContainer;this._shouldScrollToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollToBottom=!0;if(this._importantEventsContainer){let e=this._importantEventsContainer;this._shouldScrollImportantToBottom=e.scrollHeight-e.scrollTop-e.clientHeight<5}else this._shouldScrollImportantToBottom=!0;!this._isVisible&&!this.game.inSpawnPhase()&&(this._isVisible=!0,this.requestUpdate());let e=this.game.myPlayer();if(!e||!e.isAlive()){e&&this.watchTheWorld();let t=e!==null&&this.events.length>0;this._isVisible&&(this._isVisible=t,this.leaving=[],this.requestUpdate());return}let t=this.nextEventID,n=this.game.updatesSinceLastTick();if(n)for(let[e,t]of this.updateMap)n[e]?.forEach(t);this.watchIncomingAttacks(e);let r=this._isVisible&&!this.game.config().isReplay()&&!this.game.isCatchingUp();for(let e of this.events)r&&(e.id>=t||e.joined)&&B(e)&&(e.spoken=e.description,e.spokenAt=this.game.ticks()),e.joined=!1;let i=this.events.filter(e=>{let t=this.game.ticks()-e.createdAt,n=t>=80||t<0;if(e.missileGroup)return this.keepMissileGroup(e,n);if(e.requestedAt!==void 0)return t>=0&&this.isRequestOpen(e);let r=(e.type===a.NUKE_INBOUND||e.type===a.HYDROGEN_BOMB_INBOUND||e.type===a.MIRV_INBOUND||e.type===a.NAVAL_INVASION_INBOUND)&&e.unitView!==void 0&&!e.unitView.isActive(),i=!n&&!r;return!i&&e.onDelete&&e.onDelete(),i}),o=i.filter(e=>e.requestedAt===void 0).sort(_n);if(o.length>30){let e=new Set(o.slice(0,-30));i=i.filter(t=>!e.has(t))}this.events.length!==i.length&&(this.foldAway(this.events.filter(e=>!i.includes(e))),this.events=i,this.requestUpdate());let s=this.game.ticks();this.leaving=this.leaving.filter(e=>e.createdAt<=s),this.requestUpdate()}watchTheWorld(){this.game.updatesSinceLastTick()?.[k.WorldEvent]?.forEach(e=>this.onWorldEvent(e)),this.events=this.events.filter(e=>{let t=this.game.ticks()-e.createdAt;return e.type===a.WORLD_EVENT&&t>=0&&t<80})}foldAway(e){if(!this._isVisible||document.hidden||T())return;let t=vn(this.events),n=this.game.ticks();this.leaving=[...this.leaving,...e.filter(e=>e.createdAt<=n&&this.drawn.has(e)&&(B(e)||t.includes(e)))]}endLeaving(e,t){e.target===e.currentTarget&&(this.leaving=this.leaving.filter(e=>e!==t),this.requestUpdate())}addEvent(e){this.events=[...this.events,{...e,id:this.nextEventID++}],this.requestUpdate()}keepMissileGroup(e,t){let n=e.missileGroup,r=n.units.length;return n.units=n.units.filter(e=>e.isActive()),!t&&n.units.length>0?(n.units.length!==r&&(e.unitView=n.units[0],Object.assign(e,this.missileGroupSentence(n))),!0):(e.onDelete?.(),!1)}isRequestOpen(e){let t=this.game.playerBySmallID(e.focusID);return this.requestTicksLeft(e.requestedAt)>=0&&t.isAlive()&&this.game.myPlayer()?.isRequestingAllianceWith(t)===!0}requestTicksLeft(e){return Re(e,this.game.ticks(),this.game.config().allianceRequestDuration())}missileGroupSentence(e){return e.units.length===1?V(e.messageKey,{name:e.senderName},[`name`]):V(e.countKey,{name:e.senderName,count:e.units.length},[`name`])}addInboundMissile(e,t,n,r){let i=e.owner(),a=i.smallID(),o=this.events.find(e=>e.type===r&&e.missileGroup?.senderID===a);if(o){let t=o.missileGroup;t.units.some(t=>t.id()===e.id())||(t.units.push(e),o.joined=Jn(o)),Object.assign(o,this.missileGroupSentence(t)),o.createdAt=this.game.ticks(),this.events=[...this.events],this.requestUpdate();return}let s={senderID:a,senderName:i.displayName(),messageKey:t,countKey:n,units:[e]};this.addEvent({...this.missileGroupSentence(s),type:r,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:e,missileGroup:s})}addCapturedShip(e,t){let n=this.game.ticks(),r=this.events.find(e=>{let t=n-e.createdAt;return e.captureGroup!==void 0&&t>=0&&t<80}),i=r?.captureGroup??{count:0,capturers:new Map};i.count++,i.capturers.set(e,(i.capturers.get(e)??0)+1);let o={...this.capturedShipsSentence(i),createdAt:n,focusID:e,unitView:t};if(r){Object.assign(r,o),this.events=[...this.events],this.requestUpdate();return}this.addEvent({...o,type:a.UNIT_DESTROYED,highlight:!0,captureGroup:i})}addStrikeReport(e){let t=this.game.ticks(),n=this.events.find(n=>{let r=t-n.createdAt;return n.strikeReport?.key===e.message&&n.focusID===e.focusPlayerID&&r>=0&&r<80}),{name:r,hits:i,lost:a}=this.resolveParams(e),o=n?.strikeReport??{key:e.message,hits:new Map,lost:0};for(let[e,t]of De(String(i)))ke(o.hits,e,t);o.lost+=Number(a);let s=Math.floor(o.lost/10),c={...o.hits.size+s===0?V(ln[e.message],{name:r},[`name`]):V(e.message,{name:r,...Oe(o.hits),soldiers:s,troops:D(o.lost)},[`name`,`troops`]),createdAt:t,focusTile:e.focusTile};if(n){Object.assign(n,c),this.events=[...this.events],this.requestUpdate();return}this.addEvent({...c,type:e.messageType,highlight:!0,focusID:e.focusPlayerID,strikeReport:o})}addWarheadLost(e){let t=this.game.ticks(),n=this.events.find(n=>{let r=t-n.createdAt;return n.warheadsLost!==void 0&&n.focusID===e.focusPlayerID&&r>=0&&r<80}),r=(n?.warheadsLost??0)+1,{name:i}=this.resolveParams(e),a={...V(e.message,{name:i,count:r},[`name`]),createdAt:t,warheadsLost:r};if(n){Object.assign(n,a),this.events=[...this.events],this.requestUpdate();return}this.addEvent({...a,type:e.messageType,highlight:!0,focusID:e.focusPlayerID})}capturedShipsSentence(e){let t=[...e.capturers.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>this.game.playerBySmallID(e).displayName());if(e.count===1)return V(`events_display.trade_ship_captured`,{name:t[0]},[`name`]);let n=t.length<=un?t:t.slice(0,un-1),r=n.length<t.length?y(`events_display.other_players_count`,{count:t.length-n.length}).replace(/ /g,`\xA0`):void 0;return V(`events_display.trade_ships_captured`,{count:e.count,names:{values:n,rest:r}},[`names`])}resolveParams(e){let t=e.params??{};if(typeof t.unit==`string`&&t.unit.startsWith(`unit_type.`)&&(t={...t,unit:y(t.unit)}),t.name===void 0||e.focusPlayerID===void 0)return t;let n=this.game.playerBySmallID(e.focusPlayerID);return n.isPlayer()?{...t,name:n.displayName()}:t}isNewMassing(e){let t=this.game.ticks(),n=this.massingSince.get(e);return this.massingSince.set(e,t),n!==void 0&&t>=n&&t-n<mn?!1:!(this.game.myPlayer()?.incomingAttacks()??[]).some(t=>t.attackerID===e)}onDisplayMessageEvent(e){let t=this.game.myPlayer();if(e.playerID!==null&&(!t||t.smallID()!==e.playerID)||e.message===`events_display.unit_destroyed`&&e.unitID!==void 0&&this.toldLosses.delete(e.unitID)||e.message===`events_display.received_gold_from_captured_ship`)return;if(e.message===`events_display.trade_ship_captured`&&e.focusPlayerID!==void 0){this.addCapturedShip(e.focusPlayerID,e.unitID===void 0?void 0:this.game.unit(e.unitID));return}if(e.message in ln){this.addStrikeReport(e);return}if(e.message===`events_display.mirv_warhead_shot_down`){this.addWarheadLost(e);return}if(e.message===`events_display.army_massing`&&e.focusPlayerID!==void 0&&!this.isNewMassing(e.focusPlayerID))return;let n={description:e.message};if(e.message.startsWith(`events_display.`)){let t=this.resolveParams(e),r=Object.keys(t).filter(e=>typeof t[e]==`string`);n=V(e.message,dn.has(e.message)?{...t,...Gt()}:t,r)}let r=fn.has(e.message);if(r){let e=this.game.ticks(),t=this.events.find(t=>t.marching&&t.createdAt<=e&&e-t.createdAt<80);if(t!==void 0){Object.assign(t,n,{createdAt:e}),this.events=[...this.events],this.requestUpdate();return}}let i=e.unitID===void 0?void 0:this.game.unit(e.unitID);this.addEvent({...n,marching:r,createdAt:this.game.ticks(),highlight:!0,type:e.messageType,unsafeDescription:!0,icon:e.message.startsWith(`events_display.emp_missile_`)?`emp-missile`:e.message===`events_display.bridge_toward_you`?`military-bridge`:void 0,unitView:i,focusID:e.focusPlayerID,focusTile:e.focusTile,threatFrom:yn.has(e.messageType)?e.focusPlayerID:void 0})}onDisplayChatEvent(e){let t=this.game.myPlayer();if(e.playerID===null||!t||t.smallID()!==e.playerID)return;let n=y(`chat.${e.category}.${e.key}`),r=n;if(e.target)try{let t=this.game.player(e.target)?.displayName()??e.target;r=n.replace(`[P1]`,t)}catch(t){console.warn(`Failed to resolve player for target ID '${e.target}'`,t);return}let i=``,o;if(e.recipient!==null){let t=this.game.player(e.recipient);i=t?t.displayName():``,o=t?.smallID()}let s=!e.isFrom;this.addEvent({...V(s?`chat.to`:`chat.from`,{user:i,msg:r},[`user`]),createdAt:this.game.ticks(),highlight:!s,minor:s,type:a.CHAT,unsafeDescription:!1,focusID:o}),s||this.eventBus.emit(new A(`state/message`))}onAllianceRequestEvent(e){let t=this.game.myPlayer();if(!t||e.requestorID!==t.smallID())return;let n=this.events.find(t=>t.type===a.ALLIANCE_REQUEST&&t.focusID===e.recipientID&&t.requestedAt===void 0);if(n){n.requestedAt=e.createdAt,this.requestUpdate();return}let r=this.game.playerBySmallID(e.recipientID);this.addEvent({...V(`events_display.alliance_request_sent`,{name:r.displayName()},[`name`]),type:a.ALLIANCE_REQUEST,createdAt:this.game.ticks(),focusID:e.recipientID,requestedAt:e.createdAt})}onAllianceRequestReplyEvent(e){let t=this.game.myPlayer();if(!t||e.request.requestorID!==t.smallID())return;this.events=this.events.filter(t=>t.requestedAt===void 0||t.focusID!==e.request.recipientID);let n=this.game.playerBySmallID(e.request.recipientID);this.addEvent({...V(`events_display.alliance_request_status`,{name:n.displayName(),status:e.accepted?y(`events_display.alliance_accepted`):y(`events_display.alliance_rejected`)},[`name`]),type:e.accepted?a.ALLIANCE_ACCEPTED:a.ALLIANCE_REJECTED,highlight:!0,createdAt:this.game.ticks(),focusID:e.request.recipientID}),this.eventBus.emit(new A(e.accepted?`state/alliance-signed`:`state/alliance-refused`))}onPeaceEvent(e){let t=this.game.myPlayer()?.smallID();if(t!==e.from&&t!==e.to)return;let n=t===e.from;if(!n&&(e.event===`offer`||e.event===`refused`||e.event===`expired`))return;let r=n?e.to:e.from,i=e.event===`signed`;this.events=this.events.filter(e=>!(e.peaceOffer&&e.focusID===r)&&!(i&&e.threatFrom===r));let o=this.game.playerBySmallID(r),s=e.event===`refused`&&e.reason!==void 0?qt(e.reason):null;this.addEvent({...V(`events_display.peace_${e.event}${s===null?``:`_because`}`,{name:o.displayName(),time:te(Math.ceil(We(Math.max(0,e.until-this.game.ticks())))),reason:s??``},[`name`,`time`]),type:a.PEACE,highlight:!0,createdAt:this.game.ticks(),focusID:r,peaceOffer:e.event===`offer`});let c=bn[e.event];c&&this.eventBus.emit(new A(c))}onBrokeAllianceEvent(e){let t=this.game.myPlayer();if(!t)return;let n=this.game.playerBySmallID(e.betrayedID),r=this.game.playerBySmallID(e.traitorID);if(!n.isDisconnected())if(!n.isTraitor()&&r===t){this.eventBus.emit(new A(`state/betrayed`));let t=Math.round((1-this.game.config().traitorDefenseDebuff())*100),r=Math.floor(We(this.game.config().traitorDuration())),i=r===1?y(`events_display.duration_second`):y(`events_display.duration_seconds_plural`,{seconds:r});this.addEvent({...V(`events_display.betrayal_description`,{name:n.displayName(),malusPercent:t,durationText:i},[`name`]),type:a.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.betrayedID})}else n===t&&this.addEvent({...V(`events_display.betrayed_you`,{name:r.displayName()},[`name`]),type:a.ALLIANCE_BROKEN,highlight:!0,createdAt:this.game.ticks(),focusID:e.traitorID})}onAllianceExpiredEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.player1ID===t.smallID()?e.player2ID:e.player2ID===t.smallID()?e.player1ID:null;if(n===null)return;let r=this.game.playerBySmallID(n);!r||!t.isAlive()||!r.isAlive()||this.addEvent({...V(`events_display.alliance_expired`,{name:r.displayName()},[`name`]),type:a.ALLIANCE_EXPIRED,highlight:!0,createdAt:this.game.ticks(),focusID:n})}onWorldEvent(e){let t=e.kind,n=at[t];if(n===void 0||e.phase===ct.Strike)return;if(e.phase===ct.End){if(!this.worldEventsShown.delete(e.id))return}else{if(!this.worldEventTouchesMe(e))return;this.worldEventsShown.add(e.id)}this.announce(t,e.phase===ct.End);let r=$t(t,e.region),i=y(r===null?`world_event.everywhere`:`world_region.${r}`),o=e.phase===ct.End;this.addEvent({...V(`world_event.${n.key}.${o?`ended`:`warning`}`,{region:i},[`region`]),type:a.WORLD_EVENT,icon:en(t)?`gold`:`warning`,highlight:!o,minor:o,createdAt:this.game.ticks(),focusTile:e.radius>0?e.tile:void 0})}announce(e,t){if(this.game.isCatchingUp())return;let n=en(e)?`world/good-news`:`world/news`;this.eventBus.emit(new A(t?`world/over`:n))}worldEventTouchesMe(e){if(e.radius<=0)return!0;let t=this.game.myPlayer();if(t===null)return!1;if(!t.isAlive())return!0;let n=e.radius+6,{startAt:r,endAt:i,to:a}=e,o=a===void 0?0:Math.ceil(Math.sqrt(this.game.euclideanDistSquared(e.tile,a))/n),s=[e.tile];for(let t=1;t<=o;t++){let n=r+(i-r)*t/o;s.push(ot(this.game,e,n))}let c=t.smallID(),l=this.game.width(),u=this.game.height(),d=n*n;return s.some(e=>{let r=this.game.x(e),i=this.game.y(e);for(let e of t.units()){let t=this.game.x(e.tile())-r,n=this.game.y(e.tile())-i;if(t*t+n*n<=d)return!0}for(let e=Math.max(0,i-n);e<=Math.min(u-1,i+n);e+=2)for(let t=Math.max(0,r-n);t<=Math.min(l-1,r+n);t+=2){let n=t-r,a=e-i;if(!(n*n+a*a>d)&&this.game.ownerID(this.game.ref(t,e))===c)return!0}return!1})}onDonateEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.recipientId===t.id(),r=e.senderId===t.id();if(!n&&!r)return;let i=n?this.game.player(e.senderId):this.game.player(e.recipientId),o=e.donationType===`gold`,s=n?o?`events_display.received_gold_from_player`:`events_display.received_troops_from_player`:o?`events_display.sent_gold_to_player`:`events_display.sent_troops_to_player`,c={name:i.displayName(),[o?`gold`:`troops`]:o?O(e.amount):D(Number(e.amount))};this.addEvent({...V(s,c,[`name`,`gold`,`troops`]),type:n?a.DONATION_RECEIVED:a.DONATION_SENT,icon:o?`donate-gold`:`donate-troops`,highlight:!0,createdAt:this.game.ticks(),focusID:i.smallID()})}onTargetPlayerEvent(e){let t=this.game.playerBySmallID(e.playerID),n=this.game.myPlayer();if(!n||!n.isFriendly(t))return;let r=this.game.playerBySmallID(e.targetID);this.addEvent({...V(`events_display.attack_request`,{name:t.displayName(),target:r.displayName()},[`name`,`target`]),type:a.ATTACK_REQUEST,highlight:!0,createdAt:this.game.ticks(),focusID:e.targetID})}emitGoToPlayerEvent(e){let t=this.game.playerBySmallID(e);t&&this.eventBus.emit(new I(t))}emitGoToUnitEvent(e){this.eventBus.emit(new Pt(e))}onEmojiMessageEvent(e){let t=this.game.myPlayer();if(!t)return;let n=e.emoji.recipientID===`AllPlayers`?fe:this.game.playerBySmallID(e.emoji.recipientID),r=this.game.playerBySmallID(e.emoji.senderID);if(n===t){if(!this.userSettings.emojis())return;let t=r.displayName();this.addEvent({description:`${t}: ${e.emoji.message}`,parts:[{text:t,strong:!0},{text:`: `,strong:!1},{text:e.emoji.message,strong:!1,emoji:!0}],type:a.CHAT,icon:`emoji`,highlight:!0,createdAt:this.game.ticks(),focusID:e.emoji.senderID})}else r===t&&n!==`AllPlayers`?this.addEvent({...V(`events_display.sent_emoji`,{name:n.displayName(),emoji:e.emoji.message},[`name`],`emoji`),type:a.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks(),focusID:n.smallID()}):r===t&&this.addEvent({...V(`events_display.sent_emoji_all`,{emoji:e.emoji.message},[],`emoji`),type:a.CHAT,icon:`emoji`,minor:!0,createdAt:this.game.ticks()})}watchIncomingAttacks(e){let t=new Set;for(let n of e.incomingAttacks()){if(t.add(n.id),this.seenAttacks.has(n.id)||n.retreating)continue;if(n.troops<e.troops()*pn){t.delete(n.id);continue}let r=this.game.playerBySmallID(n.attackerID);if(!r.isPlayer())continue;let i=r,o=this.lastAttackAlert.get(n.attackerID);o!==void 0&&this.game.ticks()-o<150||(this.lastAttackAlert.set(n.attackerID,this.game.ticks()),this.addEvent({...V(`events_display.under_attack`,{name:i.displayName(),troops:D(n.troops)},[`name`,`troops`]),createdAt:this.game.ticks(),highlight:!0,type:a.UNDER_ATTACK,unsafeDescription:!1,threatFrom:n.attackerID,goTo:()=>void this.goToAttack(i,n.id)}),this.eventBus.emit(new A(`alert/skirmish`)))}this.seenAttacks=t}async goToAttack(e,t){let n=(await e.attackClusteredPositions(t))[0]?.positions[0];n?this.eventBus.emit(new L(n.x,n.y)):this.emitGoToPlayerEvent(e.smallID())}onUnitIncomingEvent(e){let t=this.game.myPlayer();if(!t||t.smallID()!==e.playerID)return;let n=this.game.unit(e.unitID),r=hn[e.message];if(n&&r){this.addInboundMissile(n,e.message,r,e.messageType);return}let i={description:e.message};if(e.message.startsWith(`events_display.`)&&n){let t={name:n.owner().displayName()};e.messageType===a.NAVAL_INVASION_INBOUND&&(t.troops=D(n.troops())),i=V(e.message,t,[`name`,`troops`])}this.addEvent({...i,type:e.messageType,unsafeDescription:!1,highlight:!0,createdAt:this.game.ticks(),unitView:n})}getEventDescription(e){return e.unsafeDescription?se(Qt(e.description)):e.description}renderBetrayalDebuffTimer(){let e=this.game.myPlayer();if(!e||!e.isTraitor())return E``;let t=e.getTraitorRemainingTicks(),n=Math.ceil(We(t));if(n<=0)return E``;let r=Fn.important;return E`
      <li data-betrayal-debuff class=${Dn}>
        <div class="${kn} ${r.body}">
          <span class="${Mn} ${r.icon} ${Rn}">
            <of-icon name="traitor" size=${r.iconSize}></of-icon>
          </span>
          <span class="${Pn} ${r.text}">
            ${y(`events_display.betrayal_debuff_ends`,{time:n})}
          </span>
        </div>
        ${Xt(t/this.game.config().traitorDuration())}
      </li>
    `}renderEventRow(e,n){let r=Fn[n],i=this.leaving.includes(e),a=n===`important`&&Sn.has(e.type),o=t(e.type),s=Object.keys(me).find(e=>me[e]===o),c=Jn(e),l=n===`important`?Bn[e.type]:void 0,u=n===`important`&&s!==`info`&&!c&&!l,d=c?Gn:l??o,f=c?Wn:l?Hn:a?In:r.text,p=t=>je(e.createdAt,E`<span class="${t} ${Kn} ${r.icon}">
          <of-icon
            name="warning"
            size=${r.iconSize}
            class=${qn}
          ></of-icon>
          <of-icon
            name="warning"
            size=${r.iconSize}
            class=${qn}
          ></of-icon>
        </span>`),m=E`
      <span class="${Mn} ${r.icon} ${d}">
        <of-icon
          name=${e.icon??xn[e.type]}
          size=${r.iconSize}
        ></of-icon>
      </span>
      <span class="${Pn} ${f}">
        ${c?E`${p(`float-end ms-2 flex`)}${p(`me-1 inline-flex align-top`)}`:``}
        ${e.parts?e.parts.map(e=>e.strong?E`<strong dir="auto" class=${r.strong}
                      >${e.text}</strong
                    >`:e.emoji?E`<span data-emoji class=${Ln}>${e.text}</span>`:e.text):this.getEventDescription(e)}
      </span>
      ${e.requestedAt===void 0?``:E`<span
              data-row-seconds
              aria-hidden="true"
              class="${zn} ${r.text}"
              >${te(Math.ceil(We(this.requestTicksLeft(e.requestedAt))))}</span
            >`}
    `,{focusID:h,focusTile:ee,unitView:g}=e,_=e.goTo??(ee===void 0?g&&(l!==void 0||!h)?()=>this.emitGoToUnitEvent(g):h?()=>this.emitGoToPlayerEvent(h):void 0:()=>this.eventBus.emit(new L(this.game.x(ee),this.game.y(ee)))),ne=_!==void 0&&l!==void 0?E`<span data-see-it aria-hidden="true" class="${Nn}"
            ><of-icon name="target" size="14"></of-icon
            >${y(`events_display.see_where`)}</span
          >`:``;return E`
      <li
        data-event-row
        data-tier=${n}
        data-tone=${s}
        ?data-quiet=${a}
        ?data-request-pending=${e.requestedAt!==void 0}
        ?data-alarm=${c}
        ?data-threat=${l!==void 0}
        ?data-leaving=${i}
        ?inert=${i}
        class="${Dn} ${i?On:``}"
        @animationend=${t=>this.endLeaving(t,e)}
        @animationcancel=${t=>this.endLeaving(t,e)}
      >
        ${u?E`<span data-tint class="${Zt} ${o}"></span>`:``}
        ${l?E`<span
                data-threat-mark
                class="${Vn} ${l}"
              ></span>`:``}
        ${c?je(e.createdAt,E`<span data-alarm-fill class=${Un}></span>`):``}
        ${_?E`<button
                type="button"
                class="${ne?An:kn} ${r.body} ${jn}"
                @mousedown=${Kt}
                @click=${_}
              >
                ${m}${ne}
              </button>`:E`<div class="${kn} ${r.body}">${m}</div>`}
      </li>
    `}render(){if(!this.active||!this._isVisible)return this.drawn.clear(),E``;let e=this.game.myPlayer(),t=!!(e&&e.isTraitor()&&e.getTraitorRemainingTicks()>0),n=[...this.events,...this.leaving].filter(B).sort(_n),r=[...vn(this.events),...this.leaving.filter(e=>!B(e))].sort(_n);this.drawn=new Set([...n,...r]);let i=this.events.filter(e=>e.spoken!==void 0);return E`
      <div
        class="${wn} w-full min-[1200px]:w-96 max-w-full"
        @keydown=${z}
        @keyup=${z}
      >
        <div
          role="log"
          aria-relevant="additions"
          aria-label=${y(`events_display.log_label`)}
          class="sr-only"
        >
          ${j(i.filter(e=>!Jn(e)),e=>e.id,e=>E`<p>${e.spoken}</p>`)}
        </div>
        <div aria-live="assertive" class="sr-only">
          ${j(i.filter(Jn),e=>`${e.id}-${e.spokenAt}`,e=>E`<p>${e.spoken}</p>`)}
        </div>
        ${r.length>0?E`
                <div
                  class="${Cn} ${Tn} events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${j(r,e=>e.id,e=>this.renderEventRow(e,`routine`))}
                  </ul>
                </div>
              `:``}
        ${n.length>0||t?E`
                <div
                  class="${Cn} ${En} important-events-container"
                  @scroll=${this.onBlockScroll}
                >
                  <ul role="list" class="pointer-events-auto">
                    ${j(n,e=>e.id,e=>this.renderEventRow(e,`important`))}
                    ${t?this.renderBetrayalDebuffTimer():``}
                  </ul>
                </div>
              `:``}
      </div>
    `}createRenderRoot(){return this}};g([b()],H.prototype,`_isVisible`,void 0),g([ve(`.events-container`)],H.prototype,`_eventsContainer`,void 0),g([ve(`.important-events-container`)],H.prototype,`_importantEventsContainer`,void 0),H=g([w(`events-display`)],H);var Yn={playerType:`leaderboard.desc_playerType`,tiles:`leaderboard.desc_owned`,goldIncomePerMin:`leaderboard.desc_goldIncomePerMin`,shipTradeGoldPerMin:`leaderboard.desc_shipTradeGoldPerMin`,piracyGoldPerMin:`leaderboard.desc_piracyGoldPerMin`,trainTradeGoldPerMin:`leaderboard.desc_trainTradeGoldPerMin`,maxtroops:`leaderboard.desc_maxtroops`,bounty:`leaderboard.desc_bounty`},Xn=`fixed z-9400 hud-modal rounded-lg max-w-62 px-2.5 py-1.5 pointer-events-none text-white`,Zn=`text-[13px] font-bold`,Qn=`text-xs text-white/70`,$n=`mt-1 border-t border-white/12 pt-1 text-[11px] text-white/55`,er=6,tr=8,U=class extends C{constructor(...e){super(...e),this.column=null,this.anchor=null,this.hint=!1,this.tooltipId=``,this.portal=null}createRenderRoot(){return this}disconnectedCallback(){this.removePortal(),super.disconnectedCallback()}updated(){let e=this.column,t=this.anchor;if(e===null||t===null||!t.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal));let n=Yn[e.id];oe(E`<div
        id=${this.tooltipId}
        class=${Xn}
        role="tooltip"
        data-column-tooltip
      >
        <div class=${Zn}>${y(e.labelKey)}</div>
        ${n===void 0?S:E`<div class=${Qn}>${y(n)}</div>`}
        ${this.hint?E`<div class=${$n}>
                ${y(`leaderboard.columns_hint`)}
              </div>`:S}
      </div>`,this.portal);let r=p(this.portal,t),i=this.portal.firstElementChild,a=t.getBoundingClientRect(),o=i.offsetWidth*r,s=i.offsetHeight*r,c=Math.max(tr,Math.min(a.left+(a.width-o)/2,window.innerWidth-tr-o)),l=a.bottom+er,u=l+s+tr<=window.innerHeight?l:a.top-er-s;i.style.left=`${c/r}px`,i.style.top=`${u/r}px`}removePortal(){this.portal?.remove(),this.portal=null}};g([x({attribute:!1})],U.prototype,`column`,void 0),g([x({attribute:!1})],U.prototype,`anchor`,void 0),g([x({type:Boolean})],U.prototype,`hint`,void 0),g([x({attribute:!1})],U.prototype,`tooltipId`,void 0),U=g([w(`column-tooltip`)],U);var nr=600,rr=2*nr,ir=240,W=new class{constructor(){this.history=new Map}record(e,t,n){let r=this.history.get(e);(!r||r.length>0&&r[r.length-1].tick>n)&&(r=[],this.history.set(e,r)),r.push({...t,tick:n});let i=n-rr;for(;r.length>0&&r[0].tick<i;)r.shift();r.length>ir&&r.splice(0,r.length-ir)}forget(e){this.history.delete(e)}resetAll(){this.history.clear()}goldIncomePerMin(e){return this.rate(e,e=>e.income)}shipTradeGoldPerMin(e){return this.rate(e,e=>e.trade)}trainTradeGoldPerMin(e){return this.rate(e,e=>e.train)}piracyGoldPerMin(e){return this.rate(e,e=>e.piracy)}rate(e,t){let n=this.history.get(e);if(!n||n.length<2)return 0;let r=n[0],i=n[n.length-1],a=(i.tick-r.tick)/nr;return a<=0?0:(t(i)-t(r))/a}};function G(e){return{width:`auto`,widest:()=>[`88.8M`],align:`end`,kinds:[`player`,`team`],isHideable:!0,...e,isOrderable:e.value!==void 0}}function K(e,t,n,r){return G({id:e,labelKey:t,headerVisual:{kind:`icon`,icon:r},widest:()=>[`888`],align:`center`,value:e=>e.totalUnitLevels(n),cell:e=>O(e.value)})}var ar={kind:`icon`,icon:`troops`},or=[G({id:`rank`,labelKey:`leaderboard.rank`,headerVisual:{kind:`text`,text:`#`},width:`44px`,widest:()=>[],align:`center`,isHideable:!1,cell:e=>String(e.position)}),G({id:`clan`,labelKey:`leaderboard.clan`,headerVisual:{kind:`icon`,icon:`clan`},width:`66px`,widest:()=>[],align:`center`,kinds:[`player`],cell:e=>e.clanTag??``}),G({id:`player`,labelKey:`leaderboard.player`,headerVisual:{kind:`icon`,icon:`player`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`player`],isHideable:!1,cell:e=>e.name}),G({id:`playerType`,labelKey:`leaderboard.playerType`,headerVisual:{kind:`text`,text:`leaderboard.type`},menuIcon:`player-type`,kinds:[`player`],widest:()=>[y(`player_type.player`),y(`player_type.nation`),y(`player_type.bot`)],align:`center`,value:e=>{switch(e.type()){case ue.Human:return 0;case ue.Nation:return 1;case ue.Bot:return 2;default:return 3}},cell:e=>{switch(e.value){case 0:return y(`player_type.player`);case 1:return y(`player_type.nation`);case 2:return y(`player_type.bot`);default:return`?`}}}),G({id:`team`,labelKey:`leaderboard.team`,headerVisual:{kind:`icon`,icon:`team`},width:`calc(var(--stats-name, 100px) + var(--stats-chip, 0.75rem) - var(--stats-end-track, 0px))`,widest:()=>[],align:`start`,headerAlign:`center`,kinds:[`team`],isHideable:!1,cell:e=>e.name}),G({id:`tiles`,labelKey:`leaderboard.owned`,headerVisual:{kind:`icon`,icon:`land`},widest:()=>[ne(99.9,1)],value:e=>e.numTilesOwned(),cell:(e,t)=>{let n=t.numLandTiles()-t.numTilesWithFallout(),r=n>0?e.value/n*100:0;return ne(r,r<9.995?2:1)}}),G({id:`gold`,labelKey:`leaderboard.gold`,headerVisual:{kind:`icon`,icon:`gold`},headerAlign:`center`,widest:()=>[`888.8M`],value:e=>Number(e.shownGold()),cell:e=>O(e.value)}),G({id:`goldIncomePerMin`,labelKey:`leaderboard.goldIncomePerMin`,headerVisual:{kind:`icon`,icon:`gold`,superscript:{text:`/m`}},value:e=>W.goldIncomePerMin(e.smallID()),cell:e=>O(e.value)}),G({id:`shipTradeGoldPerMin`,labelKey:`leaderboard.shipTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`port`,superscript:{text:`/m`}},value:e=>W.shipTradeGoldPerMin(e.smallID()),cell:e=>O(e.value)}),G({id:`piracyGoldPerMin`,labelKey:`leaderboard.piracyGoldPerMin`,headerVisual:{kind:`icon`,icon:`warship`,superscript:{text:`/m`}},value:e=>W.piracyGoldPerMin(e.smallID()),cell:e=>O(e.value)}),G({id:`trainTradeGoldPerMin`,labelKey:`leaderboard.trainTradeGoldPerMin`,headerVisual:{kind:`icon`,icon:`factory`,superscript:{text:`/m`}},value:e=>W.trainTradeGoldPerMin(e.smallID()),cell:e=>O(e.value)}),G({id:`troops`,labelKey:`leaderboard.troops`,headerVisual:ar,value:e=>e.troops(),cell:e=>D(e.value)}),G({id:`maxtroops`,labelKey:`leaderboard.maxtroops`,headerVisual:{...ar,superscript:{icon:`max`}},headerAlign:`center`,value:(e,t)=>t.config().maxTroops(e),cell:e=>D(e.value)}),K(`cities`,`leaderboard.cities`,c.City,`city`),K(`ports`,`leaderboard.ports`,c.Port,`port`),K(`factories`,`leaderboard.factories`,c.Factory,`factory`),K(`silos`,`leaderboard.launchers`,c.MissileSilo,`missile-silo`),K(`sams`,`leaderboard.sams`,c.SAMLauncher,`sam-launcher`),K(`warships`,`leaderboard.warships`,c.Warship,`warship`),G({id:`allies`,labelKey:`leaderboard.allies`,headerVisual:{kind:`icon`,icon:`alliance`,color:`text-green-400`},widest:()=>[`88`],align:`center`,value:e=>e.allies().length,cell:e=>O(e.value)}),G({id:`betrayals`,labelKey:`leaderboard.betrayals`,headerVisual:{kind:`icon`,icon:`traitor`,color:`text-red-400`},widest:()=>[`88`],align:`center`,value:e=>e.betrayals(),cell:e=>O(e.value)}),G({id:`bounty`,labelKey:`leaderboard.bounty`,headerVisual:{kind:`icon`,icon:`inf-bounty`,color:`text-red-400`},widest:()=>[`88.8M`],align:`center`,value:e=>e.bounty(),cell:e=>e.value>0?O(e.value):`—`})];function sr(e){return or.filter(t=>t.kinds.includes(e))}function cr(e){for(let t of e.playerViews()){if(!t.isAlive()){W.forget(t.smallID());continue}W.record(t.smallID(),{income:t.goldEarned(),trade:t.tradeGold(),train:t.trainGold(),piracy:t.piracyGold()},e.ticks())}}function lr(e,t,n){let r=new Map;for(let i of n)i.value!==void 0&&r.set(i.id,i.value(e,t));return r}new Map(or.map(e=>[e.id,e]));function ur(e,t){if(e.length===0)return null;let n=Math.min(e.length-1,Math.max(0,Math.ceil(t.share*e.length)-1));return Math.max(t.min,Math.min(t.max,e[n]))}var dr=.5,q;function fr(e,t,n){return q===void 0&&(q=typeof OffscreenCanvas>`u`?null:new OffscreenCanvas(1,1).getContext(`2d`)),q===null?[...e].length*dr*n:(q.font=t,q.measureText(e).width)}var pr=300,mr=50,hr=600,gr=class{constructor(e){this.last=null,this.jumpTicks=e}next(e,t,n){let r=this.last;return this.last={sort:e,tick:t,speed:n},r!==null&&r.sort===e&&t>=r.tick&&t-r.tick<=this.jumpTicks*Math.max(n,r.speed)}forget(){this.last=null}},_r=class{constructor(){this.index=new Map,this.moves=new Map}note(e){let t=new Map;this.moves=new Map,e.forEach((e,n)=>{t.set(e,n);let r=this.index.get(e);r!==void 0&&r!==n&&this.moves.set(e,{from:r,to:n})}),this.index=t}take(){let e=this.moves;return this.moves=new Map,e}drop(){this.moves=new Map}forget(){this.index=new Map,this.moves=new Map}},vr=class{constructor(){this.history=[],this.trends=new Map}note(e,t){let n=t.ticks();if(this.history[this.history.length-1]?.tick===n)return;for(this.history.push({tick:n,ranks:e});this.history.length>1&&this.history[1].tick<=n-pr;)this.history.shift();this.trends=new Map;let[r]=this.history,i=this.history.filter(e=>e.tick>n-mr);if(!(r.tick>n-pr||t.ticksSinceStart()<hr))for(let[e,t]of r.ranks){let n=i.map(t=>t.ranks.get(e));n.every(e=>e!==void 0&&e<t)?this.trends.set(e,`up`):n.every(e=>e!==void 0&&e>t)&&this.trends.set(e,`down`)}}shown(e){return e.filter(e=>this.trends.has(e)).length*2>e.length?new Map:this.trends}forget(){this.history=[],this.trends=new Map}},yr=24,br=180,xr=4,Sr=4,Cr=7,wr=`[--stats-room:50dvh] [--stats-floor:1] max-lg:landscape:[--stats-room:calc(100dvh-(4.625rem+var(--game-health-offset,0px))*var(--hud-zoom,1))]`,Tr=4,Er=3,Dr={duration:160,easing:`cubic-bezier(0.22, 1, 0.36, 1)`},Or=3e3,kr=300,Ar={up:`leaderboard.trend_up`,down:`leaderboard.trend_down`},jr={player:`leaderboard.players_table`,team:`leaderboard.teams_table`},Mr=.8,Nr=.95,Pr=`relative mt-1 text-xs md:text-[13px] text-white max-[360px]:[--stats-chip:0px] [--stats-name:min(var(--stats-name-fit,100px),100px)] lg:[--stats-name:min(var(--stats-name-fit,140px),140px)] 2xl:[--stats-name:var(--stats-name-fit,10rem)]`,Fr=5,Ir={few:{share:.99,min:72,max:153},many:{share:.9,min:72,max:120}},Lr=14,Rr=500,zr=7,Br=15,Vr=11,Hr=4,Ur=`[scrollbar-width:thin] [scrollbar-color:rgb(255_255_255_/_0.35)_transparent]`,Wr=`h-5.5 md:h-6 lg:h-6.5 border-b border-white/15 font-bold`,Gr=`min-w-0 whitespace-nowrap`,Kr=`flex h-full w-full items-center gap-0.5`,qr=`px-0.75`,Jr=`group cursor-pointer pointer-fine:hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Yr={sorted:`text-white`,other:`text-white/85`},Xr=15,Zr=`shrink-0 transition-transform duration-120 motion-reduce:transition-none`,Qr=9,$r={start:{button:qr,chevron:``},center:{button:`relative px-2.25`,chevron:`absolute end-0 top-1/2 -translate-y-1/2`},end:{button:qr,chevron:`order-first`}},ei={none:`rotate-90 opacity-0 pointer-fine:group-hover:opacity-60`,desc:`rotate-90 text-aquarius`,asc:`-rotate-90 text-aquarius`},ti=`h-6 md:h-7 pb-px not-last:border-b not-last:border-white/5`,ni={me:`bg-hud-held bg-linear-to-r from-malibu-blue/25 to-malibu-blue/25 hud-backdrop font-bold text-white`,mate:`font-bold text-white`,other:``},ri=`data-climbing:z-1 data-climbing:bg-hud-panel`,ii=`data-climbing:bg-hud-panel`,ai={me:`pointer-fine:hover:from-malibu-blue/35 pointer-fine:hover:to-malibu-blue/35`,mate:`pointer-fine:hover:bg-white/6`,other:`pointer-fine:hover:bg-white/6`},oi=`border-s-2 border-aquarius`,si=`sticky z-2`,ci=[`top-0`,`top-(--stats-row)`,`top-[calc(2*var(--stats-row))]`],li=[`bottom-0`,`bottom-(--stats-row)`,`bottom-[calc(2*var(--stats-row))]`],ui=`bg-hud-held hud-backdrop`,di=`pointer-fine:hover:bg-linear-to-r pointer-fine:hover:from-white/6 pointer-fine:hover:to-white/6`,fi={bottom:`before:absolute before:inset-x-1 before:top-0 before:border-t before:border-dashed before:border-white/30`,top:`after:absolute after:inset-x-1 after:bottom-0 after:border-b after:border-dashed after:border-white/30`},pi=`flex min-w-0 items-center px-0.75 tabular-nums`,mi={start:`justify-start text-start`,center:`justify-center text-center`,end:`justify-end text-end`},hi={rank:`text-[11px] md:text-xs`,clan:`text-[11px]`,player:`md:text-sm`,team:`md:text-sm`},gi=`font-medium text-white`,_i=`me-1 size-2 shrink-0 rounded-xs inset-ring inset-ring-black/40 max-[360px]:hidden`,vi=`relative ms-auto shrink-0 ps-1 text-[11px]`,yi=`text-white/65`,bi={rank:`text-white/65`,player:gi,team:gi},xi=`font-medium text-white/85`,Si=`text-white/45`,Ci={attack:{icon:`sword`,tone:`text-red-400`,label:`leaderboard.mark_attacking_you`},traitor:{icon:`traitor`,tone:`text-orange-400`,label:`leaderboard.mark_traitor`},ally:{icon:`alliance`,tone:`text-green-400`,label:`leaderboard.mark_ally`},embargo:{icon:`embargo`,tone:`text-amber-400`,label:`leaderboard.mark_embargo`},offline:{icon:`disconnected`,tone:`text-white/50`,label:`leaderboard.mark_disconnected`}},wi=`ms-1 flex shrink-0`,Ti=11,Ei=`border-s border-white/8`,Di=`border-s border-white/12`,Oi=`absolute inset-x-0.75 bottom-px md:bottom-0.5 h-[3px] overflow-hidden rounded-full bg-black/40 max-[360px]:hidden`,ki={ok:`bg-malibu-blue`,high:`bg-amber-400`,full:`bg-red-500`},Ai=`grid col-span-full h-0 overflow-hidden invisible`,ji=`flex flex-col px-0.75 font-bold tabular-nums whitespace-nowrap`,Mi=`me-px h-1 w-1.25 shrink-0 [&+span]:shrink-0`,Ni={up:`bg-green-400 [clip-path:polygon(50%_0,100%_100%,0_100%)]`,down:`bg-red-400 [clip-path:polygon(0_0,100%_0,50%_100%)]`},Pi=`inline-flex items-baseline gap-px`,Fi=`w-3 text-[10px] font-bold leading-0 text-white/75`,Ii=`-ms-1 text-white/75`;function Li(e,t){let n=e.headerVisual;if(n===void 0)return E`<span>${y(e.labelKey)}</span>`;if(n.kind===`text`)return E`<span>${y(n.text)}</span>`;let r=n.superscript;return E`<span class=${Pi}>
    <of-icon
      class=${n.color??S}
      name=${n.icon}
      size=${t}
    ></of-icon>
    ${r===void 0?S:`icon`in r?E`<of-icon
              class=${Ii}
              name=${r.icon}
              size=${t-5}
            ></of-icon>`:E`<span class=${Fi}>${y(r.text)}</span>`}
  </span>`}function Ri(e){let t=e>=Nr?`full`:e>=Mr?`high`:`ok`;return E`<div
    class=${Oi}
    aria-hidden="true"
    data-gauge
    data-gauge-level=${t}
  >
    <div
      class="h-full ${ki[t]}"
      style="width: ${e*100}%"
    ></div>
  </div>`}var J=class extends C{constructor(...e){super(...e),this.game=null,this.speed=1,this.visible=!1,this.short=!1,this.userSettings=new f,this.rows=[],this.pointerMovedAt=null,this.sortKey=null,this.sortOrder=`desc`,this.scrollOffsetPx=0,this.tip=null,this.rowHeightPx=yr,this.viewportHeightPx=br,this.sizes=null,this.sizedScroller=null,this.sizedRow=null,this.clock=new gr(kr),this.moves=new _r,this.trends=new vr,this.nameWidths=new Map,this.namesAscending=[],this.glides=new Set,this.latestGlide=new WeakMap,this.leaving=[],this.folding=new WeakSet}createRenderRoot(){return this}willUpdate(e){e.has(`visible`)&&!this.visible&&(this.tip=null,this.leaving=[]);let t=this.tip;t&&!this.visibleColumns().some(e=>e.id===t.column.id)&&(this.tip=null),e.has(`visible`)&&!this.visible&&this.clock.forget(),e.has(`visible`)&&!this.visible&&(this.pointerMovedAt=null),e.has(`visible`)&&this.visible&&(this.scrollOffsetPx=0,this.updateStats())}disconnectedCallback(){super.disconnectedCallback(),this.sizes?.disconnect(),this.sizes=null,this.sizedScroller=null,this.sizedRow=null}updated(){let e=this.querySelector(`.stats-table-scroll`);e instanceof HTMLElement&&(this.watchSizes(e),this.foldLeavingRows(e),this.glideMovedRows(e))}watchSizes(e){let t=e.querySelector(`.stats-table-row:not([data-leaving])`);if(typeof ResizeObserver>`u`){this.takeSizes(e,t);return}this.sizes??=new ResizeObserver(()=>{this.sizedScroller?.isConnected===!0&&this.takeSizes(this.sizedScroller,this.sizedRow?.isConnected===!0?this.sizedRow:null)}),e!==this.sizedScroller&&(this.sizedScroller!==null&&this.sizes.unobserve(this.sizedScroller),this.sizedScroller=e,this.sizes.observe(e)),t!==null&&this.sizedRow?.isConnected!==!0&&(this.sizedRow!==null&&this.sizes.unobserve(this.sizedRow),this.sizedRow=t,this.sizes.observe(t))}takeSizes(e,t){let n=t?.offsetHeight??0,r=e.clientHeight,i=!1;n>0&&n!==this.rowHeightPx&&(this.rowHeightPx=n,i=!0),r>0&&r!==this.viewportHeightPx&&(this.viewportHeightPx=r,i=!0),i&&this.requestUpdate()}glideMovedRows(e){let t=this.moves.take();if(t.size===0||!(`animate`in e)||T())return;let n=[...e.querySelectorAll(`.stats-table-row`)].flatMap(e=>{let n=t.get(e.dataset.key??``);return n===void 0?[]:[{row:e,...n}]}),r=this.scrollOffsetPx-this.rowHeightPx,i=this.scrollOffsetPx+this.viewportHeightPx;if(n.filter(({to:e})=>{let t=e*this.rowHeightPx;return t>=r&&t<i}).length>Tr)return;let a=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)).edge!==null;for(let{row:e,from:t,to:r}of n){if((e.hasAttribute(`data-me`)||e.hasAttribute(`data-near`))&&(a||this.outOfView(t)||this.outOfView(r)))continue;let n=Math.max(-3,Math.min(Er,t-r)),i=e.animate([{transform:`translateY(${n*this.rowHeightPx}px)`},{transform:`none`}],Dr);e.toggleAttribute(`data-climbing`,r<t),this.glides.add(i),this.latestGlide.set(e,i);let o=()=>{this.glides.delete(i),this.latestGlide.get(e)===i&&e.removeAttribute(`data-climbing`)};i.finished.then(o,o)}}stopGlides(){for(let e of this.glides)e.cancel();this.glides.clear()}outOfView(e){let t=e*this.rowHeightPx;return t<this.scrollOffsetPx||t+this.rowHeightPx>this.scrollOffsetPx+this.viewportHeightPx}onScroll(e){this.scrollOffsetPx=e.target.scrollTop}refresh(){this.visible&&this.updateStats()}seeked(){this.clock.forget()}visibleColumns(){let e=this.userSettings.statsColumns(this.tableKind);return sr(this.tableKind).filter(t=>!t.isHideable||e.includes(t.id))}setSort(e){this.sortKey===e?this.sortOrder=this.sortOrder===`asc`?`desc`:`asc`:(this.sortKey=e,this.sortOrder=`desc`),this.updateStats(!1)}tooltipId(){return`${this.tableKind}-column-tooltip`}hideTip(e){this.tip?.column.id===e.id&&(this.tip=null)}hideMouseTip(e){if(this.tip?.column.id!==e.id)return;this.tip=null;let t=document.activeElement;if(!(t instanceof HTMLElement)||!this.contains(t)||!t.matches(`:focus-visible`))return;let n=t.closest(`[role="columnheader"]`)?.dataset.column,r=this.visibleColumns().find(e=>e.id===n);r&&(this.tip={column:r,anchor:t,hint:!1})}onContextMenu(e){e.preventDefault();let t=e.target;!(t instanceof Element)||!t.closest(`.stats-table-header`)||this.dispatchEvent(new CustomEvent(`columns-menu`,{detail:{x:e.clientX,y:e.clientY,header:t.closest(`[role="columnheader"]`)},bubbles:!0}))}onListPointerMove(e){e.pointerType===`mouse`&&(this.pointerMovedAt=performance.now())}onListPointerLeave(){this.pointerMovedAt!==null&&(this.pointerMovedAt=null,this.updateStats())}holdingOrder(){return this.pointerMovedAt!==null&&performance.now()-this.pointerMovedAt<Or}inDrawnOrder(e){let t=this.rows.length,n=new Map(this.rows.map(({row:e},t)=>[e.key,t]));return e.sort((e,r)=>(n.get(e.row.key)??t)-(n.get(r.row.key)??t))}updateStats(e=this.holdingOrder()){if(this.game===null)return;let t=this.visibleColumns(),n=t.filter(e=>e.isOrderable);n.length>0&&!n.some(e=>e.id===this.sortKey)&&(this.sortKey=(n.find(e=>e.id===`tiles`)??n.find(e=>e.id!==`playerType`)??n[0]).id,this.sortOrder=`desc`);let r=this.sortKey,i=this.buildRows(this.game,t),a=this.sortOrder===`asc`?1:-1,o=this.rows,s=(n.length===0||r===null?i:i.sort((e,t)=>a*((e.values.get(r)??0)-(t.values.get(r)??0)))).map((e,t)=>({row:e,position:t+1}));this.rows=e?this.inDrawnOrder(s):s,this.measureNames(i);let c=this.clock.next(`${r} ${this.sortOrder}`,this.game.ticks(),this.speed);c||(this.stopGlides(),this.moves.forget(),this.trends.forget()),this.moves.note(this.rows.map(({row:e})=>e.key)),this.noteTrends(this.game),this.leaving=this.findLeavingRows(o,c),this.leaving.length>0&&this.moves.drop(),this.requestUpdate()}measureNames(e){let t=e=>e.alive===void 0?e.name:`${e.name} ${e.alive.total}/${e.alive.total}`,n=e.filter(e=>this.nameWidths.get(e.key)?.label!==t(e));if(n.length===0)return;let r=getComputedStyle(this).fontFamily||`sans-serif`,i=e=>`${Rr} ${e}px ${r}`;for(let e of n){let n=e.alive===void 0?Br:Hr+fr(`${e.alive.total}/${e.alive.total}`,i(Vr),Vr);this.nameWidths.set(e.key,{label:t(e),width:fr(e.name,i(Lr),Lr)+n})}this.namesAscending=[...this.nameWidths.values()].map(({width:e})=>e).sort((e,t)=>e-t)}nameColumnWidth(e){let t=e.filter(e=>e.isHideable).length>=Fr,n=ur(this.namesAscending,Ir[t?`many`:`few`]);return n===null?null:Math.ceil(n)+zr}get rowsShown(){return Math.round(this.viewportHeightPx/this.rowHeightPx)}heldBlock(e){if(e<0)return{from:0,to:0,edge:null,apart:!1};let t=this.rowsShown,n=e>=t,r=n&&this.userSettings.leaderboardNeighbours(),i=r&&t>=Sr?e-1:e,a=r&&t>=Cr?Math.min(e+2,this.rows.length):e+1,o=i*this.rowHeightPx,s=a*this.rowHeightPx,c=null;return o<this.scrollOffsetPx?c=`top`:s>this.scrollOffsetPx+this.viewportHeightPx&&(c=`bottom`),{from:i,to:a,edge:c,apart:n}}noteTrends(e){this.trends.note(new Map(this.rows.map(({row:e,position:t})=>[e.key,t])),e)}shownTrends(e){return this.trends.shown(e.flatMap(e=>`placed`in e?[e.placed.row.key]:[]))}findLeavingRows(e,t){if(!t||T()||typeof Element.prototype.animate!=`function`)return[];let n=new Set(this.rows.map(({row:e})=>e.key)),r=Math.floor(this.scrollOffsetPx/this.rowHeightPx),i=(this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx,a=[],o=0;return e.forEach(({row:e,position:t},s)=>{n.has(e.key)||(s>=r&&s<i&&a.push({placed:{row:{...e,marks:void 0,troopFill:void 0,onClick:void 0},position:t,leaving:!0},at:s-o}),o++)}),o===0?this.leaving.filter(({placed:e})=>!n.has(e.row.key)):a}placeLeavingRows(e){let t=e=>`placed`in e&&!e.placed.leaving?e.index:-1;for(let{placed:n,at:r}of this.leaving){let i=e.findIndex(e=>t(e)===r),a=e.findIndex(e=>t(e)===r-1);if(i>=0)e.splice(i,0,{placed:n,index:r});else if(a>=0){let t=a+1;for(;t<e.length;t++){let n=e[t];if(!(`placed`in n)||!n.placed.leaving)break}e.splice(t,0,{placed:n,index:r})}}}foldLeavingRows(e){let t=new Set;for(let n of e.querySelectorAll(`[data-leaving]`)){let e=n.dataset.leaving;if(t.add(e),this.folding.has(n))continue;this.folding.add(n);let r=()=>{this.leaving=this.leaving.filter(({placed:t})=>t.row.key!==e),this.requestUpdate()};n.animate({height:`0px`,paddingBottom:`0px`,borderBottomWidth:`0px`,opacity:0},{duration:140,easing:`ease-in`,fill:`forwards`}).finished.then(r,r)}t.size<this.leaving.length&&(this.leaving=this.leaving.filter(({placed:e})=>t.has(e.row.key)))}renderHeaderCell(e,t){let n=y(e.labelKey),r=Li(e,Xr),i=this.sortKey===e.id,a=e.headerAlign??e.align,o=`${Kr} ${mi[a]} ${Yr[i?`sorted`:`other`]}`,s=$r[a];return E`
      <div
        class="stats-table-header-cell ${Gr} ${t>0?Di:``}"
        role="columnheader"
        aria-label=${e.isOrderable?S:n}
        data-column=${e.id}
        data-align=${a}
        ?data-rule=${t>0}
        aria-sort=${e.isOrderable?i?this.sortOrder===`asc`?`ascending`:`descending`:`none`:S}
        @pointerenter=${t=>{if(t.pointerType===`mouse`){let n=t.currentTarget;this.tip={column:e,anchor:n,hint:!0}}}}
        @pointerleave=${()=>this.hideMouseTip(e)}
        @contextmenu=${()=>this.hideMouseTip(e)}
      >
        ${e.isOrderable?E`<button
                type="button"
                class="${o} ${s.button} ${Jr}"
                aria-label=${n}
                aria-describedby=${this.tip?.column.id===e.id&&Yn[e.id]!==void 0?this.tooltipId():S}
                @mousedown=${e=>{e.preventDefault()}}
                @click=${()=>this.setSort(e.id)}
                @focus=${t=>{let n=t.currentTarget;n.matches(`:focus-visible`)&&(this.tip={column:e,anchor:n,hint:!1})}}
                @blur=${()=>this.hideTip(e)}
                @keydown=${z}
                @keyup=${z}
              >
                ${r}
                <of-icon
                  class="${Zr} ${s.chevron} ${ei[i?this.sortOrder:`none`]}"
                  name="chevron-right"
                  size=${Qr}
                ></of-icon>
              </button>`:E`<span class="${o} ${qr}">${r}</span>`}
      </div>
    `}renderCell(e,t,n,r,i,a,o,s,c,l=[]){let u=e.id===`clan`&&n===``,d=u||e.value!==void 0&&e.id!==`playerType`&&r===0,f=i===`other`?bi[e.id]??xi:``;d&&(f=Si);let p=e.id===`player`||e.id===`team`,m=s!==void 0;return E`
      <div
        class="stats-table-cell ${pi} ${m?`relative`:``} ${mi[e.align]} ${hi[e.id]??``} ${f} ${t>0?Ei:``} ${t===0&&i===`me`?oi:``}"
        role="cell"
        data-column=${e.id}
        data-align=${e.align}
        ?data-rule=${t>0}
        ?data-zero=${d}
      >
        ${p&&a!==void 0?E`<span
                class=${_i}
                style="background: ${a}"
                aria-hidden="true"
                data-chip
              ></span>`:S}
        ${m?Ri(s):S}
        ${e.id===`rank`?this.renderTrend(c):S}
        <span
          class="min-w-0 truncate"
          dir=${p?`auto`:S}
          title=${p?n:S}
          >${u?`–`:n}</span
        >${l.map(e=>this.renderMark(e))}
        ${p&&o!==void 0?this.renderAlive(o):S}
      </div>
    `}renderAlive({count:e,total:t}){let n=y(`leaderboard.players_alive`);return E`<span
      class="${vi} ${e===0?Si:yi}"
      title="${n} ${e}/${t}"
      data-alive
      ?data-zero=${e===0}
      ><span class="sr-only">${n} </span>${e}/${t}</span
    >`}renderMark(e){let{icon:t,tone:n,label:r}=Ci[e],i=y(r);return E`<span
      class="${wi} ${n}"
      role="img"
      aria-label=${i}
      title=${i}
      data-mark=${e}
      ><of-icon name=${t} size=${Ti}></of-icon
    ></span>`}renderTrend(e){if(e===void 0)return S;let t=y(Ar[e]);return E`<span
      class="${Mi} ${Ni[e]}"
      role="img"
      aria-label=${t}
      title=${t}
      data-trend=${e}
    ></span>`}renderRow(e,t,{row:n,position:r,leaving:i=!1},a,o,s){let c=n.pinned?`me`:n.emphasized?`mate`:`other`,l=t.some(e=>e.id===`troops`)?`troops`:`maxtroops`,u=!i&&a>=o.from&&a<o.to,d=u&&!n.pinned,f=d&&o.edge!==null,p=o.edge===`bottom`?o.from:o.to-1,m=u&&o.apart&&a===p?o.edge:null;return E`
      <div
        class="stats-table-row grid col-span-full ${ti} ${u?ii:ri} ${ni[c]} ${u?`${si} ${ci[a-o.from]} ${li[o.to-1-a]}`:``} ${f?ui:``} ${m===null?``:fi[m]} ${n.onClick?`cursor-pointer ${f?di:ai[c]}`:``} ${i?`overflow-hidden`:``}"
        style="grid-template-columns: subgrid; grid-column: 1 / -1;"
        role="row"
        aria-rowindex=${i?S:r+1}
        aria-hidden=${i?`true`:S}
        data-leaving=${i?n.key:S}
        translate="no"
        data-key=${n.key}
        ?data-me=${c===`me`}
        ?data-mate=${c===`mate`}
        ?data-near=${d}
        ?data-gap=${m!==null}
        @click=${n.onClick??S}
      >
        ${j(t,e=>e.id,(t,a)=>{let o=n.values.get(t.id)??0;return this.renderCell(t,a,i&&t.id===`rank`?``:t.cell({...n,position:r,value:o},e),o,c,n.color,n.alive,t.id===l?n.troopFill:void 0,s,t.id===`player`?n.marks:void 0)})}
        <div aria-hidden="true"></div>
      </div>
    `}render(){let e=this.game;if(!this.visible||e===null)return E``;let t=this.visibleColumns(),n=Math.max(0,Math.floor(this.scrollOffsetPx/this.rowHeightPx)-xr),r=Math.min(this.rows.length,Math.ceil((this.scrollOffsetPx+this.viewportHeightPx)/this.rowHeightPx)+xr),i=this.heldBlock(this.rows.findIndex(({row:e})=>e.pinned)),a=this.userSettings.leaderboardRows(),o=[],s=0,c=e=>{e>s&&o.push({spacer:(e-s)*this.rowHeightPx,from:s})},l=e=>{c(e),o.push({placed:this.rows[e],index:e}),s=e+1};for(let e=i.from;e<i.to;e++)e<n&&l(e);for(let e=n;e<r;e++)l(e);for(let e=i.from;e<i.to;e++)e>=r&&l(e);c(this.rows.length);let u=this.shownTrends(o);this.placeLeavingRows(o);let d=[...t.map(e=>e.width),`minmax(0px, max-content)`].join(` `),f=this.nameColumnWidth(t);return E`
      <div
        class="stats-table ${Pr}"
        style=${f===null?S:`--stats-name-fit: ${f}px`}
        data-name-fit=${f??S}
      >
        <!-- The room a host leaves at the table's end for a button over the
             header row (--stats-end-track) is kept outside the sideways
             scroll: it stays at the visible end, over no column. -->
        <div
          class="overflow-x-auto me-(--stats-end-track) ${Ur}"
          @contextmenu=${this.onContextMenu}
        >
          <div
            class="stats-table-content grid w-max min-w-full"
            style="grid-template-columns: ${d};"
            role="table"
            aria-label=${y(jr[this.tableKind])}
            aria-rowcount=${this.rows.length+1}
          >
            <div
              class="stats-table-header grid col-span-full ${Wr}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              role="row"
              aria-rowindex="1"
            >
              ${j(t,e=>e.id,(e,t)=>this.renderHeaderCell(e,t))}
            </div>

            <div
              class=${Ai}
              style="grid-template-columns: subgrid; grid-column: 1 / -1;"
              aria-hidden="true"
              data-sizer
            >
              ${t.map((e,t)=>E`<div
                    class="${ji} ${t>0?Ei:``}"
                  >
                    ${e.widest().map(e=>E`<span>${e}</span>`)}
                  </div>`)}
            </div>

            <div
              class="stats-table-scroll stats-rows grid col-span-full overflow-y-scroll overflow-x-hidden [overflow-anchor:none] ${Ur} ${this.short?`[--stats-max-rows:5]`:``} ${a===null?``:wr}"
              style="grid-template-columns: subgrid; grid-column: 1 / -1;${a===null?``:` --stats-rows: ${a};`}"
              data-rows=${a??S}
              role="rowgroup"
              @scroll=${this.onScroll}
              @pointerenter=${this.onListPointerMove}
              @pointermove=${this.onListPointerMove}
              @pointerleave=${this.onListPointerLeave}
            >
              ${j(o,e=>`spacer`in e?`spacer-${e.from}`:`${e.placed.leaving?`leaving`:`row`}-${e.placed.row.key}`,n=>`spacer`in n?E`<div
                        class="stats-table-spacer col-span-full"
                        style="height: ${n.spacer}px"
                        aria-hidden="true"
                      ></div>`:this.renderRow(e,t,n.placed,n.index,i,n.placed.leaving?void 0:u.get(n.placed.row.key)))}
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
    `}};g([x({type:Boolean})],J.prototype,`visible`,void 0),g([x({type:Boolean})],J.prototype,`short`,void 0),g([b()],J.prototype,`sortKey`,void 0),g([b()],J.prototype,`sortOrder`,void 0),g([b()],J.prototype,`scrollOffsetPx`,void 0),g([b()],J.prototype,`tip`,void 0);var zi=`group ms-auto grid h-6 shrink-0 self-start place-items-center rounded-md px-2 text-[11px] leading-4 tabular-nums text-white/70 cursor-copy select-all transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Bi=`col-start-1 row-start-1 transition-opacity duration-150 motion-reduce:transition-none group-data-copied:opacity-0`,Vi=`col-start-1 row-start-1 inline-flex items-center gap-1 font-semibold text-aquarius opacity-0 group-data-copied:animate-hud-copied motion-reduce:group-data-copied:animate-hud-copied-swap`;function Hi(e,t=``){return E`
    <button
      type="button"
      class="${zi} ${t}"
      data-game-id
      translate="no"
      title=${y(`common.click_to_copy`)}
      aria-label=${`${y(`help_modal.game_id_tooltip`)} ${e}`}
      @mousedown=${e=>{navigator.clipboard&&e.preventDefault()}}
      @click=${t=>{let n=t.currentTarget;navigator.clipboard?.writeText(e).then(()=>{n.toggleAttribute(`data-copied`,!0),n.nextElementSibling.textContent=y(`common.copied`)},()=>getSelection()?.selectAllChildren(n.firstElementChild))}}
      @animationend=${e=>{let t=e.currentTarget;t.removeAttribute(`data-copied`),t.nextElementSibling.textContent=``}}
      @keydown=${z}
      @keyup=${z}
    >
      <span class=${Bi}>${e}</span>
      <span class=${Vi}>
        <of-icon name="check" size="12"></of-icon>
        ${y(`common.copied`)}
      </span>
    </button>
    <span class="sr-only" role="status" data-game-id-status></span>
  `}var Ui=`fixed left-(--menu-x) top-(--menu-y) z-9500 hud-modal rounded-xl p-1 flex flex-col w-max max-w-[calc(100vw/var(--hud-zoom,1)-1rem)] max-h-[calc(100dvh/var(--hud-zoom,1)-1rem)] text-white whitespace-nowrap animate-hud-rise motion-reduce:animate-none hud-sheet:inset-x-0 hud-sheet:top-auto hud-sheet:bottom-0 hud-sheet:w-auto hud-sheet:max-w-none hud-sheet:max-h-[calc(85dvh/var(--hud-zoom,1))] hud-sheet:rounded-b-none hud-sheet:pb-[calc(0.25rem+env(safe-area-inset-bottom))] hud-sheet:pl-[calc(0.25rem+env(safe-area-inset-left))] hud-sheet:pr-[calc(0.25rem+env(safe-area-inset-right))]`,Wi=`fixed inset-0 z-9500 hidden bg-black/50 hud-sheet:block`,Gi=`flex shrink-0 items-center gap-2 ps-2`,Ki=`min-h-0 overflow-y-auto overscroll-contain`,qi=`not-first:mt-1 not-first:border-t not-first:border-white/12`,Ji=`px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-aquarius`,Yi=`grid grid-cols-[repeat(2,minmax(0,auto))] gap-x-1 hud-sheet:flex hud-sheet:flex-wrap hud-sheet:landscape:block hud-sheet:landscape:columns-3`,Xi=`flex min-w-0 flex-col hud-sheet:grow hud-sheet:basis-0 hud-sheet:min-w-min hud-sheet:landscape:break-inside-avoid`,Zi=`col-span-2 grid grid-cols-subgrid hud-sheet:flex hud-sheet:w-full hud-sheet:flex-wrap hud-sheet:gap-x-1 hud-sheet:[&>label]:grow hud-sheet:[&>label]:basis-0 hud-sheet:[&>label]:min-w-min hud-sheet:landscape:break-inside-avoid`,Qi=`col-span-full px-2 pt-1.5 pb-0.5 text-[11px] leading-4 font-semibold uppercase tracking-[0.08em] text-white/45 hud-sheet:w-full`,$i=`relative flex h-7 cursor-pointer items-center gap-2 rounded-lg px-2 text-[13px] text-white/70 transition-colors hover:bg-white/10 active:bg-white/15 has-checked:text-white has-disabled:cursor-default has-disabled:opacity-60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-aquarius hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,ea=`flex w-8 shrink-0 items-center justify-end`,ta=16,na=`min-w-0 flex-1 truncate hud-sheet:whitespace-normal`,ra=`ms-2 shrink-0 text-aquarius invisible peer-checked:visible`,ia=`col-span-2 flex min-w-0 flex-col hud-sheet:w-full hud-sheet:landscape:break-inside-avoid`,aa=`flex h-7 items-center gap-2 rounded-lg px-2 text-[13px] text-white hud-sheet:h-auto hud-sheet:min-h-9 hud-sheet:py-1 hud-sheet:landscape:min-h-8`,oa=`ms-auto flex shrink-0 items-center`,sa=`grid size-6 hud-sheet:size-9 place-items-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15 disabled:pointer-events-none disabled:opacity-35`,ca=`min-w-10 rounded-sm px-1 text-center font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-aquarius`,la=`ms-2 shrink-0`,Y=[null,...Array.from({length:8},(e,t)=>3+t)],ua=`mt-1 hidden max-sm:side-bar:flex shrink-0 items-center gap-2 border-t border-white/12 pt-1 ps-2`,da=`text-[11px] text-white/55`,X=8,fa=[[{title:`leaderboard.group_identity`,columns:[`clan`,`playerType`]}],[{title:`leaderboard.group_economy`,columns:[`tiles`,`gold`,`goldIncomePerMin`,`shipTradeGoldPerMin`,`piracyGoldPerMin`,`trainTradeGoldPerMin`]},{title:`leaderboard.group_units`,columns:[`cities`,`ports`,`factories`,`silos`,`sams`,`warships`]}],[{title:`leaderboard.group_military`,columns:[`troops`,`maxtroops`]}],[{title:`leaderboard.group_diplomacy`,columns:[`allies`,`betrayals`,`bounty`]}]],pa=new Set(fa.flat().flatMap(e=>e.columns)),Z=class extends C{constructor(...e){super(...e),this.tables=[],this.gameId=``,this.open=!1,this.anchor=null,this.menuButton=null,this.returnFocus=null,this.returnRow=null,this.closedByHeaderPress=!1,this.portal=null,this.menuResize=typeof ResizeObserver>`u`?null:new ResizeObserver(([e])=>{this.anchor!==null&&this.place(e.target,this.anchor)}),this.userSettings=new f,this.onDocumentPointerDown=e=>{this.closedByHeaderPress=!1;let t=e.target;if(!this.open||this.portal?.contains(t))return;let n=t instanceof Element?t:null;if(n?.closest(`[data-column-menu-button]`))return;let r=n!==null&&n.closest(`.stats-table-header`)!==null;if(e.button===2&&r){e.preventDefault();return}this.closedByHeaderPress=r,this.close()},this.onDocumentPointerUp=()=>{this.closedByHeaderPress=!1},this.onFocusOut=e=>{let t=e.relatedTarget;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.close()},this.onKeyDown=e=>{e.key===`Escape`&&(e.stopPropagation(),this.closeAndReturnFocus())},this.onViewportChange=e=>{let t=e.target;this.open&&!(t instanceof Node&&this.portal?.contains(t))&&this.renderPortal()},this.onRowsKeyDown=e=>{let t=this.rowStep(),n={ArrowUp:t+1,ArrowRight:t+1,ArrowDown:t-1,ArrowLeft:t-1,Home:0,End:Y.length-1}[e.key];n!==void 0&&(e.preventDefault(),e.stopPropagation(),this.setRowStep(n))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.addEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.addEventListener(`resize`,this.onViewportChange),window.addEventListener(`scroll`,this.onViewportChange,!0)}disconnectedCallback(){document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`pointerup`,this.onDocumentPointerUp,!0),document.removeEventListener(`pointercancel`,this.onDocumentPointerUp,!0),window.removeEventListener(`resize`,this.onViewportChange),window.removeEventListener(`scroll`,this.onViewportChange,!0),this.close(),this.removePortal(),super.disconnectedCallback()}updated(e){this.renderPortal(),e.has(`open`)&&this.open&&this.portal?.querySelector(this.returnFocus===null?`[data-column-menu]`:this.returnRow===null?`[data-rows-value], input:enabled`:`[data-column-section] input:enabled`)?.focus()}openFrom(e){if(this.open){this.closeAndReturnFocus();return}this.show(e,e)}toggleAt(e,t,n=null){if(this.closedByHeaderPress){this.closedByHeaderPress=!1;return}if(this.open){this.close();return}this.show({x:e,y:t},n)}show(e,t){let n=document.activeElement;this.returnFocus=n instanceof HTMLElement&&n.matches(`:focus-visible`)&&t!==null&&t.contains(n)?n:null,this.returnRow=this.returnFocus?.closest(`.stats-table-header`)??null,this.anchor=e,this.menuButton=this.getRootNode().querySelector(`[data-column-menu-button]`),this.menuButton?.setAttribute(`aria-expanded`,`true`),this.open=!0}close(){this.menuButton?.setAttribute(`aria-expanded`,`false`),this.menuButton=null,this.anchor=null,this.returnFocus=null,this.returnRow=null,this.open=!1}closeAndReturnFocus(){let e=this.focusToReturn();this.close(),e?.focus()}focusToReturn(){let e=this.returnFocus;return e===null||e.isConnected?e:(this.returnRow?.isConnected?this.returnRow:null)?.querySelector(`button`)??this.menuButton}toggle(e,t){let n=this.userSettings.statsColumns(e),r=n.includes(t);if(r&&n.length===1)return;let i=sr(e).map(e=>e.id).filter(e=>e===t?!r:n.includes(e));this.userSettings.setStatsColumns(e,i),this.changed()}changed(){this.requestUpdate(),this.dispatchEvent(new Event(`columns-changed`,{bubbles:!0,composed:!0}))}rowStep(){return Y.indexOf(this.userSettings.leaderboardRows())}setRowStep(e){let t=Math.max(0,Math.min(Y.length-1,e));t!==this.rowStep()&&(this.userSettings.setLeaderboardRows(Y[t]),this.changed())}keepSpaceForGame(e){e.target.matches(`:focus-visible`)||this.portal?.querySelector(`[data-column-menu]`)?.focus()}renderRowSettings(){let e=y(`leaderboard.group_rows`),t=y(`leaderboard.rows`),n=y(`leaderboard.fewer_rows`),r=y(`leaderboard.more_rows`),i=y(`leaderboard.show_neighbours`),a=this.rowStep(),o=Y[a],s=o===null?y(`leaderboard.rows_auto`):`${o}`,c=this.userSettings.leaderboardNeighbours();return E`
      <div class=${qi} role="group" aria-label=${e} data-row-settings>
        <div class=${Yi}>
          <div class=${ia}>
            <div class=${Qi} aria-hidden="true">${e}</div>
            <div class=${aa} data-rows-setting>
              <span class=${ea} aria-hidden="true">
                <of-icon name="leaderboard" size=${ta}></of-icon>
              </span>
              <span class=${na} id="leaderboard-rows-label">${t}</span>
              <span class=${oa}>
                <button
                  type="button"
                  class=${sa}
                  tabindex="-1"
                  aria-label=${n}
                  title=${n}
                  ?disabled=${a===0}
                  data-rows-step="-1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(a-1)}
                >
                  <of-icon name="minus" size="14"></of-icon>
                </button>
                <span
                  class=${ca}
                  role="spinbutton"
                  tabindex="0"
                  aria-labelledby="leaderboard-rows-label"
                  aria-valuemin=${3}
                  aria-valuemax=${10}
                  aria-valuenow=${o??S}
                  aria-valuetext=${s}
                  data-rows-value=${o??`auto`}
                  @keydown=${this.onRowsKeyDown}
                  >${s}</span
                >
                <button
                  type="button"
                  class=${sa}
                  tabindex="-1"
                  aria-label=${r}
                  title=${r}
                  ?disabled=${a===Y.length-1}
                  data-rows-step="1"
                  @mousedown=${e=>e.preventDefault()}
                  @click=${()=>this.setRowStep(a+1)}
                >
                  <of-icon name="plus" size="14"></of-icon>
                </button>
              </span>
            </div>
            <label class=${$i} data-neighbours-setting>
              <input
                type="checkbox"
                role="switch"
                class="peer sr-only"
                .checked=${c}
                @change=${e=>{this.userSettings.setLeaderboardNeighbours(!c),this.changed(),this.keepSpaceForGame(e)}}
              />
              <span class=${ea} aria-hidden="true">
                <of-icon name="focus" size=${ta}></of-icon>
              </span>
              <span class=${na} title=${i}>${i}</span>
              <span class=${la} aria-hidden="true"
                >${Pe(c)}</span
              >
            </label>
          </div>
        </div>
      </div>
    `}renderSection(e){let t=this.userSettings.statsColumns(e),n=sr(e).filter(e=>e.isHideable),r=y(jr[e]),i=fa.map((e,t)=>e.map((e,r)=>({title:e.title,columns:n.filter(n=>e.columns.includes(n.id)||t===0&&r===0&&!pa.has(n.id))})).filter(e=>e.columns.length>0)).filter(e=>e.length>0);return E`
      <div
        class=${qi}
        role="group"
        aria-label=${r}
        data-column-section=${e}
      >
        ${this.tables.length>1?E`<div class=${Ji} aria-hidden="true">${r}</div>`:S}
        <div class=${Yi}>
          ${i.map(n=>n.map(r=>this.renderGroup(e,r,t,n.length===1)))}
        </div>
      </div>
    `}renderGroup(e,t,n,r){let i=y(t.title);return E`
      <div class=${r?Zi:Xi} role="group" aria-label=${i}>
        <div class=${Qi} aria-hidden="true">${i}</div>
        ${t.columns.map(t=>this.renderItem(e,t,n))}
      </div>
    `}renderItem(e,t,n){let r=n.includes(t.id),i=y(t.labelKey);return E`
      <label class=${$i} data-column=${t.id}>
        <input
          type="checkbox"
          class="peer sr-only"
          .checked=${r}
          ?disabled=${r&&n.length===1}
          @change=${n=>{this.toggle(e,t.id),this.keepSpaceForGame(n)}}
        />
        <span class=${ea} aria-hidden="true">
          ${t.menuIcon===void 0?Li(t,ta):E`<of-icon
                  name=${t.menuIcon}
                  size=${ta}
                ></of-icon>`}
        </span>
        <span class=${na} title=${i}>${i}</span>
        <of-icon class=${ra} name="check" size="14"></of-icon>
      </label>
    `}renderPortal(){let e=this.anchor;if(!this.open||e===null||!this.isConnected){this.removePortal();return}this.portal===null&&(this.portal=document.createElement(`div`),this.portal.className=`column-picker-portal`,document.body.appendChild(this.portal));let t=y(`leaderboard.settings`),n=y(`common.close`);oe(E`
        <!--
          Closed once the press ends, not as it starts: gone any sooner, the
          release and a right-click's context menu would land on the map.
          Until then the press keeps focus in the menu.
        -->
        <div
          class=${Wi}
          data-column-scrim
          @pointerdown=${e=>e.preventDefault()}
          @click=${()=>this.close()}
          @contextmenu=${e=>{e.preventDefault(),this.close()}}
        ></div>
        <div
          class="column-picker-popover ${Ui}"
          role="dialog"
          aria-label=${t}
          tabindex="-1"
          data-column-menu
          @keydown=${this.onKeyDown}
          @focusout=${this.onFocusOut}
        >
          <div class=${Gi}>
            <span class="${Be} hud-caps">${t}</span>
            <button
              type="button"
              class="${Ae} ms-auto"
              aria-label=${n}
              title=${n}
              @mousedown=${e=>e.preventDefault()}
              @keydown=${z}
              @keyup=${z}
              @click=${()=>this.closeAndReturnFocus()}
            >
              <of-icon name="close" size="14"></of-icon>
            </button>
          </div>
          <div class=${Ki}>
            ${this.renderRowSettings()}
            <!--
              Keyed: the player table opens above the team table when the
              spawn phase ends, and a focused box must stay its table's.
            -->
            ${j(this.tables,e=>e,e=>this.renderSection(e))}
          </div>
          ${this.gameId?E`
                  <div class=${ua} data-menu-game-id>
                    <span class=${da} aria-hidden="true">
                      ${y(`help_modal.game_id_tooltip`)}
                    </span>
                    ${Hi(this.gameId)}
                  </div>
                `:S}
        </div>
      `,this.portal);let r=this.portal.lastElementChild;p(this.portal,this.parentElement),this.place(r,e),this.menuResize?.observe(r)}place(e,t){let{width:n,height:r}=e.getBoundingClientRect(),i,a,o;if(t instanceof HTMLElement){let e=t.getBoundingClientRect();i=e.left,a=e.bottom+4,o=e.top-4-r}else i=t.x,a=t.y,o=t.y-r;let s=window.innerWidth-X-n,c=window.innerHeight-X-r,l=a>c&&o>=X?o:a,u=e.currentCSSZoom??1,d=Math.max(X,Math.min(i,s))/u,f=Math.max(X,Math.min(l,c))/u;e.style.setProperty(`--menu-x`,`${d}px`),e.style.setProperty(`--menu-y`,`${f}px`)}removePortal(){this.menuResize?.disconnect(),this.portal?.remove(),this.portal=null}render(){return null}};g([x({attribute:!1})],Z.prototype,`tables`,void 0),g([x({attribute:!1})],Z.prototype,`gameId`,void 0),g([b()],Z.prototype,`open`,void 0),Z=g([w(`column-picker`)],Z);var ma=class extends J{constructor(...e){super(...e),this.eventBus=null,this.tableKind=`player`}refresh(){this.game!==null&&cr(this.game),super.refresh()}buildRows(e,t){let n=e.myPlayer(),r=new Set((n?.incomingAttacks()??[]).filter(e=>!e.retreating).map(e=>e.attackerID)),i=t.some(e=>e.id===`troops`||e.id===`maxtroops`);return e.playerViews().filter(e=>e.isAlive()).map(a=>{let o=lr(a,e,t);return{key:a.id(),name:a.name(),clanTag:a.clanTag(),color:a.territoryColor().toRgbString(),values:o,emphasized:n!==null&&(a===n||a.isOnSameTeam(n)),pinned:a===n,marks:this.marks(a,n,r),troopFill:i?this.troopFill(a,e,o):void 0,onClick:()=>{this.eventBus!==null&&this.eventBus.emit(new I(a))}}})}troopFill(e,t,n){let r=n.get(`troops`)??e.troops(),i=n.get(`maxtroops`)??t.config().maxTroops(e);return Math.min(1,r/Math.max(i,1))}marks(e,t,n){if(e===t)return[];let r=[];return n.has(e.smallID())&&r.push(`attack`),e.isTraitor()&&r.push(`traitor`),t?.isAlive()&&(e.isAlliedWith(t)?r.push(`ally`):e.hasEmbargoAgainst(t)&&r.push(`embargo`)),e.isDisconnected()&&r.push(`offline`),r.slice(0,2)}};ma=g([w(`player-stats`)],ma);var ha={cycle:`day-night`,real:`clock`,day:`sun`,night:`moon`},ga=class extends C{constructor(...e){super(...e),this.mode=ut(),this.stopListening=null,this.onMode=e=>{this.mode=e.detail}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`sov-day-night`,this.onMode),this.stopListening=nt(()=>this.requestUpdate())}disconnectedCallback(){window.removeEventListener(`sov-day-night`,this.onMode),this.stopListening?.(),super.disconnectedCallback()}pick(e){e!==`night`&&tt(new f),dt(e)}render(){return E`
      <div class="sn-daynight">
        <div class="sn-daynight-head">
          <span class="sn-daynight-title"
            >${y(`sovnation.day_night`)}</span
          >
          <span class="sn-daynight-desc"
            >${y(rt()?`sovnation.day_night_no_lights`:`sovnation.day_night_${this.mode}_desc`)}</span
          >
        </div>
        <div class="sn-daynight-keys" role="radiogroup">
          ${ft.map(e=>E`
              <button
                type="button"
                role="radio"
                class="sn-daynight-key"
                aria-checked=${this.mode===e?`true`:`false`}
                @click=${()=>this.pick(e)}
              >
                <of-icon name=${ha[e]} size="16"></of-icon>
                <span>${y(`sovnation.day_night_${e}`)}</span>
              </button>
            `)}
        </div>
      </div>
    `}};g([b()],ga.prototype,`mode`,void 0),ga=g([w(`sov-day-night`)],ga);function _a(e){let t=e.config().gameConfig();return t.gameType===be.Singleplayer&&t.tutorial!==!0&&t.gameMap!==`Custom`&&!e.config().isReplay()}async function va(e){let t=Ie(e,await e.worker.snapshot(ge.gitCommit())),n=e.config().gameConfig().gameMap;return{snapshot:t,meta:{name:ya(Ee(n)??n,new Date),map:n,tick:e.ticks()}}}function ya(e,t){let n=e=>String(e).padStart(2,`0`),r=`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`,i=`${n(t.getHours())}:${n(t.getMinutes())}`;return`${e.slice(0,47)} ${r} ${i}`}var ba=`flex min-h-12 w-full items-center gap-3 rounded-lg px-2 py-1 text-start transition-colors disabled:opacity-60 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aquarius`,Q=`${ba} text-white hover:bg-white/6 active:bg-white/10`,xa=`${ba} text-red-400 hover:bg-red-500/15 active:bg-red-500/25`,Sa=class{constructor(e=!0,t=!1,n=!1){this.isVisible=e,this.shouldPause=t,this.isPaused=n}};function Ca(){try{return ge.env()===pe.Dev}catch{return!1}}var $=class extends C{constructor(...e){super(...e),this.isVisible=!1,this.alternateView=!1,this.shouldPause=!1,this.wasPausedWhenOpened=!1,this.gameConfig=null,this.mapNationCount=null,this.game=null,this.saveStatus=null,this.isDesktopQuery=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(min-width: 640px)`):null,this.handleMediaChange=()=>{this.isAnimating=!1;let e=this.renderRoot?.querySelector(`details[data-game-modifiers]`);if(e){e.classList.remove(`is-closing`),e.open=this.isDesktop;let t=e.querySelector(`.details-grid-wrapper`);t&&(t.style.transition=`none`,t.style.gridTemplateRows=``,t.offsetHeight,t.style.transition=``)}this.requestUpdate()},this.handleOutsideClick=e=>{this.isVisible&&this.modalOverlay&&e.target===this.modalOverlay&&this.closeModal()},this.handleKeyDown=e=>{this.isVisible&&e.key===`Escape`&&this.closeModal()},this.isAnimating=!1,this.onSummaryClick=e=>{let t=e.currentTarget?.closest(`details`);if(!t||this.isAnimating){e.preventDefault();return}!t.open||T()||(e.preventDefault(),this.isAnimating=!0,t.classList.add(`is-closing`))},this.onTransitionEnd=e=>{if(e.propertyName!==`grid-template-rows`)return;let t=e.currentTarget.closest(`details`);t?.classList.contains(`is-closing`)&&(t.classList.remove(`is-closing`),t.open=this.isDesktop),this.isAnimating=!1}}init(){this.eventBus.on(Xe,e=>{this.alternateView=e.alternateView,this.requestUpdate()}),this.eventBus.on(Sa,e=>{let t=document.getElementById(`game-settings`);e.isVisible&&t?.isGraphicsPanelOpen?.()||(this.isVisible=e.isVisible,this.shouldPause=e.shouldPause,this.wasPausedWhenOpened=e.isPaused,this.saveStatus!==`saving`&&(this.saveStatus=null),this.pauseGame(!0),e.isVisible&&this.eventBus.emit(new Je(`settings`)))}),et(this.eventBus,`settings`,()=>{this.isVisible&&this.closeModal()})}get isDesktop(){return this.isDesktopQuery?.matches??!0}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`click`,this.handleOutsideClick,!0),window.addEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){window.removeEventListener(`click`,this.handleOutsideClick,!0),window.removeEventListener(`keydown`,this.handleKeyDown),this.isDesktopQuery?.removeEventListener(`change`,this.handleMediaChange),super.disconnectedCallback()}get open(){return this.isVisible}openModal(){this.isVisible=!0,this.requestUpdate()}closeModal({keepPause:e=!1}={}){this.isVisible&&Me(this.querySelector(`.hud-modal`)),this.isVisible=!1,this.requestUpdate(),e||this.pauseGame(!1)}pauseGame(e){e?we.gameplayStop():this.wasPausedWhenOpened||we.gameplayStart(),this.shouldPause&&!this.wasPausedWhenOpened&&this.eventBus.emit(new $e(e))}onTerrainButtonClick(){this.alternateView=!this.alternateView,this.eventBus.emit(new Xe(this.alternateView)),this.requestUpdate()}onOpenSettingsButtonClick(){let e=document.getElementById(`game-settings`);if(e===null||typeof e.open!=`function`){console.warn(`In-game settings modal (#game-settings) not found`);return}this.closeModal({keepPause:!0}),e.open({tab:`gameplay`,onReturn:()=>this.openModal()})}onRenderDebugGuiButtonClick(){this.eventBus.emit(new Ke),this.closeModal()}onOpenGraphicsButtonClick(){document.getElementById(`game-settings`)?.openGraphicsPanel(()=>this.openModal())&&this.closeModal({keepPause:!0})}canSave(){return this.game!==null&&_a(this.game)}savesToAccount(){return he(s()?.response??!1)}async onSaveButtonClick(){let e=this.game;if(!(e===null||this.saveStatus===`saving`)){this.saveStatus=`saving`;try{let{snapshot:t,meta:n}=await va(e),r=this.savesToAccount()?await i(t,n):await ye.save(t,n);this.saveStatus=typeof r==`string`?r:`saved`}catch(e){console.warn(`Failed to save the game`,e),this.saveStatus=`request_failed`}}}renderSaveRow(){if(!this.canSave())return null;let e=this.saveStatus,t=y(e===null?this.savesToAccount()?`saved_games.save_desc`:`saved_games.save_desc_local`:`saved_games.save_status.${e}`);return E`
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
    `}async onExitButtonClick(){if(this.game?.myPlayer()?.isAlive()){if(!await _(y(_e())))return;await ae()}l()}renderHeaderBadges(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return null;let t=this.visibleAt;return E`
      <div
        class="flex flex-wrap items-center gap-2 px-2 pt-1"
        data-header-badges
      >
        <span class="border rounded-md ${n}"
          >${o(e)}</span
        >
        <span class="border rounded-md ${xe}"
          >${r(e.gameType,t)}</span
        >
      </div>
    `}getModifierData(){let e=this.gameConfig??this.game?.config().gameConfig()??null;if(e===null)return{c:null,settings:[],cheats:[],hasModifiers:!1,isSplitView:!1};let t=le(e,this.mapNationCount),n=(e.disabledUnits?.length??0)>0,r=de(e),i=r.length>0;return{c:e,settings:t,cheats:r,hasModifiers:t.length>0||n||i,isSplitView:n||i||t.length>=5}}renderMobileSummary(e){return E`
      <summary
        @click=${this.onSummaryClick}
        class="flex cursor-pointer list-none items-center justify-between px-2 py-1 select-none ${Be} hover:text-white [&::-webkit-details-marker]:hidden sm:hidden"
      >
        <div class="flex items-center gap-2">
          <span>${y(`user_setting.modifiers`)}</span>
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
    `}renderAccordionStyles(){return E`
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
    `}renderModifierContent(t,n,r){let i=y(`public_lobby.custom_default_settings`);return E`
      <div class="flex flex-col gap-3 ${r?``:`pt-2 sm:pt-0`}">
        <div>
          <div
            class="${r?``:`hidden sm:block `}mb-1 px-2 ${Be}"
          >
            ${y(`user_setting.modifiers`)}
          </div>
          ${n.length>0?E`<div
                  class="flex flex-wrap gap-1.5 px-2"
                  data-modifier-tags
                >
                  ${n.map(t=>E`<span class=${Ce}
                        >${e(t)}</span
                      >`)}
                </div>`:E`<div
                  class="px-2 text-sm text-white/70"
                  data-standard-settings
                >
                  ${i}
                </div>`}
        </div>
        ${h(t,`px-2`,`flat`)}
        ${u(t,`px-2`,`flat`)}
      </div>
    `}renderModifiers(){let{c:e,settings:t,cheats:n,hasModifiers:r,isSplitView:i}=this.getModifierData();if(!r||e===null)return null;if(!i)return E`
        <div data-game-modifiers>
          ${this.renderModifierContent(e,t,!0)}
        </div>
      `;let a=t.length+(e.disabledUnits?.length??0)+n.length;return E`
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
    `}renderGameInfo(e){let t=this.renderHeaderBadges(),n=this.renderModifiers();return t===null&&n===null?null:E`
      <div
        class="mt-2 flex flex-col gap-3 border-t border-white/10 pt-2 ${e?`sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:border-t-0 sm:border-e sm:pe-6 sm:pt-0`:``}"
      >
        ${t} ${n}
      </div>
    `}renderTopActions(){return E`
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
        ${Pe(this.alternateView)}
      </button>
    `}renderBottomActions(){return E`
      ${Ca()?this.renderDevTools():S}

      <div class="mt-2 border-t border-white/10 pt-2">
        <button class=${xa} @click="${this.onExitButtonClick}">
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
    `}renderDevTools(){return E`
      <div class="mt-2 border-t border-white/10 pt-2">
        <div class="px-2 py-1 ${Be}">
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
    `}render(){if(!this.isVisible)return null;let{isSplitView:e}=this.getModifierData();return E`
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
          ${Ne({title:y(`user_setting.game_menu_title`),titleId:`settings-menu-title`,onClose:()=>this.closeModal()})}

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
    `}};g([b()],$.prototype,`isVisible`,void 0),g([b()],$.prototype,`alternateView`,void 0),g([ve(`.modal-overlay`)],$.prototype,`modalOverlay`,void 0),g([x({type:Boolean})],$.prototype,`shouldPause`,void 0),g([x({type:Boolean})],$.prototype,`wasPausedWhenOpened`,void 0),g([x({attribute:!1})],$.prototype,`gameConfig`,void 0),g([x({attribute:!1})],$.prototype,`mapNationCount`,void 0),g([x({type:Number})],$.prototype,`visibleAt`,void 0),g([x({attribute:!1})],$.prototype,`game`,void 0),g([b()],$.prototype,`saveStatus`,void 0),$=g([w(`settings-modal`)],$);var wa=1024*1024,Ta=e=>e>=0?e*2:-e*2-1,Ea=e=>e%2==0?e/2:-(e+1)/2,Da=new TextEncoder,Oa=class{constructor(e=wa){this.pos=0,this.buf=new ArrayBuffer(Math.max(16,e)),this.view=new DataView(this.buf),this.u8=new Uint8Array(this.buf)}get offset(){return this.pos}finish(){return new Uint8Array(this.buf,0,this.pos)}ensure(e){if(this.pos+e<=this.buf.byteLength)return;let t=this.buf.byteLength;for(;t<this.pos+e;)t*=2;let n=new ArrayBuffer(t);new Uint8Array(n).set(this.u8),this.buf=n,this.view=new DataView(this.buf),this.u8=new Uint8Array(this.buf)}writeU8(e){this.ensure(1),this.view.setUint8(this.pos,e),this.pos+=1}writeU16(e){this.ensure(2),this.view.setUint16(this.pos,e,!0),this.pos+=2}writeI32(e){this.ensure(4),this.view.setInt32(this.pos,e,!0),this.pos+=4}writeU32(e){this.ensure(4),this.view.setUint32(this.pos,e>>>0,!0),this.pos+=4}writeF64(e){this.ensure(8),this.view.setFloat64(this.pos,e,!0),this.pos+=8}writeVarUint(e){if(!Number.isSafeInteger(e)||e<0)throw RangeError(`varuint out of range: ${e}`);for(this.ensure(8);e>=128;)this.u8[this.pos++]=e%128|128,e=Math.floor(e/128);this.u8[this.pos++]=e}writeVarInt(e){if(!Number.isSafeInteger(e)||Math.abs(e)>2**51)throw RangeError(`varint out of range: ${e}`);this.writeVarUint(Ta(e))}writeBytes(e){this.ensure(e.length),this.u8.set(e,this.pos),this.pos+=e.length}writeShortString(e){let t=Da.encode(e);if(t.length>255)throw Error(`String too long for short encoding: ${t.length} bytes`);this.writeU8(t.length),this.writeBytes(t)}writeLongString(e){let t=Da.encode(e);this.writeU32(t.length),this.writeBytes(t)}},ka=new TextDecoder,Aa=class{constructor(e){this.pos=0,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength),this.u8=e}get offset(){return this.pos}get length(){return this.view.byteLength}seek(e){this.pos=e}readU8(){let e=this.view.getUint8(this.pos);return this.pos+=1,e}readU16(){let e=this.view.getUint16(this.pos,!0);return this.pos+=2,e}readI32(){let e=this.view.getInt32(this.pos,!0);return this.pos+=4,e}readU32(){let e=this.view.getUint32(this.pos,!0);return this.pos+=4,e}readF64(){let e=this.view.getFloat64(this.pos,!0);return this.pos+=8,e}readVarUint(){let e=0,t=1;for(;;){if(this.pos>=this.u8.length)throw RangeError(`varuint overruns ${this.u8.length}`);let n=this.u8[this.pos++];if(e+=(n&127)*t,n<128)return e;if(t*=128,t>2**56)throw RangeError(`varuint too long`)}}readVarInt(){return Ea(this.readVarUint())}readBytes(e){if(this.pos+e>this.u8.length)throw RangeError(`read of ${e} bytes at ${this.pos} overruns ${this.u8.length}`);let t=this.u8.subarray(this.pos,this.pos+e);return this.pos+=e,t}readShortString(){return ka.decode(this.readBytes(this.readU8()))}readLongString(){return ka.decode(this.readBytes(this.readU32()))}};export{I as C,yt as D,Ut as E,bt as O,It as S,Pt as T,Gt as _,$ as a,Wt as b,va as c,W as d,H as f,qt as g,Xt as h,Ta as i,gt as k,Hi as l,Zt as m,Oa as n,Sa as o,Qt as p,Ea as r,_a as s,Aa as t,J as u,z as v,L as w,Ft as x,Kt as y};