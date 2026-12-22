const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WebGLGate-BQzNkhHU.js","./index-BXkuUgMe.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-01px1baH.css"])))=>i.map(i=>d[i]);
import{$i as e,Jl as t,Mo as n,Ql as r,Sr as i,V as a,Zu as o,fu as s,iu as c,tu as l}from"./index-BXkuUgMe.js";import{i as u}from"./Climate-Bu_gtDD_.js";import{t as d}from"./render-settings-B6FMQgko.js";import{n as f}from"./RenderSettings-yPov0TD3.js";var p=function(e){return e[e.Tile=0]=`Tile`,e[e.Unit=1]=`Unit`,e[e.Player=2]=`Player`,e[e.DisplayEvent=3]=`DisplayEvent`,e[e.DisplayChatEvent=4]=`DisplayChatEvent`,e[e.AllianceRequest=5]=`AllianceRequest`,e[e.AllianceRequestReply=6]=`AllianceRequestReply`,e[e.BrokeAlliance=7]=`BrokeAlliance`,e[e.AllianceExpired=8]=`AllianceExpired`,e[e.AllianceExtension=9]=`AllianceExtension`,e[e.TargetPlayer=10]=`TargetPlayer`,e[e.Emoji=11]=`Emoji`,e[e.Win=12]=`Win`,e[e.Hash=13]=`Hash`,e[e.UnitIncoming=14]=`UnitIncoming`,e[e.BonusEvent=15]=`BonusEvent`,e[e.RailroadDestructionEvent=16]=`RailroadDestructionEvent`,e[e.RailroadConstructionEvent=17]=`RailroadConstructionEvent`,e[e.RailroadSnapEvent=18]=`RailroadSnapEvent`,e[e.ConquestEvent=19]=`ConquestEvent`,e[e.EmbargoEvent=20]=`EmbargoEvent`,e[e.SpawnPhaseEnd=21]=`SpawnPhaseEnd`,e[e.GamePaused=22]=`GamePaused`,e[e.DonateEvent=23]=`DonateEvent`,e[e.NukeLaunchBlocked=24]=`NukeLaunchBlocked`,e[e.WorldEvent=25]=`WorldEvent`,e[e.ArmyField=26]=`ArmyField`,e[e.ArmyPull=27]=`ArmyPull`,e}({}),m=4095,h=8192,g={OWNER_MASK:4095,FALLOUT_BIT:13,DEFENSE_BIT:14},_=function(e){return e[e.Engine=0]=`Engine`,e[e.TailEngine=1]=`TailEngine`,e[e.Carriage=2]=`Carriage`,e}({}),ee=function(e){return e[e.Human=0]=`Human`,e[e.Bot=1]=`Bot`,e[e.Nation=2]=`Nation`,e}({}),te=[.6,.1,1],v=`Transport`,y=`Trade Ship`,b=`Warship`,x=`Atom Bomb`,S=`Hydrogen Bomb`,C=`MIRV`,ne=`SAMMissile`,re=`Shell`,w=`MIRV Warhead`,ie=`Train`,ae=`Army`,T=`Aircraft Carrier`,E=`Submarine`,oe=`Cargo Plane`,se=`Fighter Jet`,ce=`Transport Plane`,D=`Bomber`,O=`Cruise Missile`,le=`Airport`,ue=`City`,de=`Port`,fe=`Factory`,pe=`Defense Post`,me=`SAM Launcher`,he=`Missile Silo`,ge=`Farm`,_e=`Coastal Battery`,ve=`Oil Well`,ye=`Gas Field`,be=`Gold Mine`,xe=`Grain Fields`,Se=`Plantation`,Ce=`Fishery`,we=`Rare Earth Mine`,Te=`Lumber Camp`,Ee=`Uranium Mine`,De=[ve,ye,be,xe,Se,Ce,we,Te,Ee],Oe=new Set([ue,de,fe,pe,me,he,le,ge,_e,...De]),ke=new Set([x,S,C]),Ae=new Set([x,S,C,w]),je=new Set([v,x,S,C,w]),Me={[x]:{inner:12,outer:30},[S]:{inner:80,outer:100},[w]:{inner:12,outer:18}},Ne=[v,y,b,x,S,C,ne,re,w,ue,de,fe,pe,me,he,ie,ae,T,E,oe,se,ce,D,O,le,ge,_e,...De],k=3;function Pe(e,t,n){let r=t%n-e%n,i=(t-t%n)/n-(e-e%n)/n;return r===0?0:+(i===0)}function Fe(e,t,n,r){let i=e%r,a=(e-i)/r,o=t%r,s=(t-o)/r,c=n%r,l=(n-c)/r,u=o-i,d=s-a,f=c-o,p=l-s;if(u===f&&d===p)return u===0?0:1;if(u===0&&f!==0||u!==0&&f===0){if(u===0&&f===1&&d===-1)return 5;if(u===0&&f===-1&&d===-1)return 4;if(u===0&&f===1&&d===1)return 3;if(u===0&&f===-1&&d===1||u===1&&f===0&&p===-1)return 2;if(u===-1&&f===0&&p===-1)return 3;if(u===1&&f===0&&p===1)return 4;if(u===-1&&f===0&&p===1)return 5}return 0}function Ie(e,t){if(e.length===0)return[];if(e.length===1)return[{ref:e[0],type:0}];let n=[];n.push({ref:e[0],type:Pe(e[0],e[1],t)});for(let r=1;r<e.length-1;r++)n.push({ref:e[r],type:Fe(e[r-1],e[r],e[r+1],t)});let r=e.length-1;return n.push({ref:e[r],type:Pe(e[r],e[r-1],t)}),n}var Le=class{constructor(e,t){this.anims=new Map,this.tileRefCount=new Map,this.railroadDirty=!1,this.dirtyRowMin=1/0,this.dirtyRowMax=-1,this.revealedRailTiles=[],this.mapW=e,this.railroadState=new Uint8Array(e*t)}apply(e){let t=e.updates[p.RailroadConstructionEvent]??[];for(let e of t)this.addRailroad(e.id,e.tiles,!1);let n=e.updates[p.RailroadSnapEvent]??[];for(let e of n)this.removeRailroad(e.originalId),this.addRailroad(e.newId1,e.tiles1,!0),this.addRailroad(e.newId2,e.tiles2,!0);let r=e.updates[p.RailroadDestructionEvent]??[];for(let e of r)this.removeRailroad(e.id);this.tickAnimations()}get animating(){for(let e of this.anims.values())if(!e.complete)return!0;return!1}clearDirty(){this.railroadDirty=!1,this.dirtyRowMin=1/0,this.dirtyRowMax=-1}write(e,t){this.railroadState[e]=t;let n=Math.floor(e/this.mapW);n<this.dirtyRowMin&&(this.dirtyRowMin=n),n>this.dirtyRowMax&&(this.dirtyRowMax=n)}getRailroadTileRefs(e){let t=[];for(let n of e){let e=this.anims.get(n);if(e)for(let n of e.tiles)t.push(n.ref)}return t}getRailroads(){let e=new Map;for(let[t,n]of this.anims)e.set(t,n.tiles.map(e=>e.ref));return e}reset(){this.anims.clear(),this.tileRefCount.clear(),this.railroadState.fill(0),this.clearDirty()}addRailroad(e,t,n){let r=Ie(t,this.mapW),i={tiles:r,headIndex:n?r.length:0,tailIndex:n?0:r.length,complete:n};this.anims.set(e,i);for(let e of r)this.tileRefCount.set(e.ref,(this.tileRefCount.get(e.ref)??0)+1);if(n){for(let e of r)this.write(e.ref,e.type+1);this.railroadDirty=!0}}removeRailroad(e){let t=this.anims.get(e);if(t){for(let e of t.tiles){let t=(this.tileRefCount.get(e.ref)??1)-1;t<=0?(this.tileRefCount.delete(e.ref),this.write(e.ref,0)):this.tileRefCount.set(e.ref,t)}this.anims.delete(e),this.railroadDirty=!0}}tickAnimations(){this.revealedRailTiles.length=0;for(let e of this.anims.values())if(!e.complete)if(e.tailIndex-e.headIndex<=2*k){for(let t=e.headIndex;t<e.tailIndex;t++){let n=e.tiles[t];this.write(n.ref,n.type+1),this.revealedRailTiles.push(n.ref)}e.headIndex=e.tailIndex,e.complete=!0,this.railroadDirty=!0}else{for(let t=e.headIndex;t<e.headIndex+k;t++){let n=e.tiles[t];this.write(n.ref,n.type+1),this.revealedRailTiles.push(n.ref)}for(let t=e.tailIndex-k;t<e.tailIndex;t++){let n=e.tiles[t];this.write(n.ref,n.type+1),this.revealedRailTiles.push(n.ref)}e.headIndex+=k,e.tailIndex-=k,e.headIndex>=e.tailIndex&&(e.complete=!0),this.railroadDirty=!0}}},Re=2*Math.PI,ze=4,Be=8,Ve=2,He=class{constructor(e){this.params=new Map,this.ribbonsById=new Map,this.ribbonList=[],this.mapW=e}setParams(e,t){this.params.set(e,{radius:t.radius,strands:Math.min(Math.max(Math.round(t.strands),1),8),rotationSpeed:t.rotationSpeed,colors:t.colors})}clearParams(e){this.params.delete(e)}getRibbons(){return this.ribbonList}reset(){this.ribbonsById.clear(),this.ribbonList.length=0}update(e,t){let n=!1;for(let t of this.ribbonsById.keys())e.has(t)||(this.ribbonsById.delete(t),n=!0);for(let r of t){let t=e.get(r);if(!t||!Ae.has(t.unitType)||t.unitType===`MIRV Warhead`)continue;let i=this.ribbonsById.get(r);if(!i){let e=this.params.get(t.ownerID);if(!e)continue;i=this.newRibbon(r,e,t.lastPos),this.ribbonsById.set(r,i),n=!0}t.lastPos!==i.lastPos&&this.advance(i,t.lastPos)}if(n){this.ribbonList.length=0;for(let e of this.ribbonsById.values())this.ribbonList.push(e)}}newRibbon(e,t,n){let r=Math.max(t.radius*ze,Be);return{id:e,radius:t.radius,strands:t.strands,twist:Re/r,rotationSpeed:t.rotationSpeed,colors:t.colors,headDist:0,sampleCount:0,samples:new Float32Array(256*5),lastPos:n,dirX:0,dirY:0,hasDir:!1}}advance(e,t){let n=this.mapW,r=e.lastPos%n,i=(e.lastPos-r)/n,a=t%n,o=(t-a)/n;e.lastPos=t;let s=a-r,c=o-i,l=Math.hypot(s,c);if(l===0)return;let u=s/l,d=c/l,f=e.hasDir?e.dirX:u,p=e.hasDir?e.dirY:d,m=e=>{let t=f+(u-f)*e,n=p+(d-p)*e,r=Math.hypot(t,n);return r<1e-6?[u,d]:[t/r,n/r]};if(e.sampleCount===0){let[t,n]=m(0);this.pushSample(e,r,i,-n,t,0)}let h=Math.ceil(l*Ve);for(let t=1;t<=h;t++){let n=t/h,[a,o]=m(n);this.pushSample(e,r+s*n,i+c*n,-o,a,e.headDist+l*n)}e.dirX=u,e.dirY=d,e.hasDir=!0,e.headDist+=l}pushSample(e,t,n,r,i,a){let o=e.sampleCount*5;if(o+5>e.samples.length){let t=new Float32Array(e.samples.length*2);t.set(e.samples),e.samples=t}e.samples[o]=t,e.samples[o+1]=n,e.samples[o+2]=r,e.samples[o+3]=i,e.samples[o+4]=a,e.sampleCount++}},Ue=function(e){return e[e.Pirates=0]=`Pirates`,e[e.SeaStorm=1]=`SeaStorm`,e[e.Hurricane=2]=`Hurricane`,e[e.Heatwave=3]=`Heatwave`,e[e.Drought=4]=`Drought`,e[e.Flood=5]=`Flood`,e[e.GreatCold=6]=`GreatCold`,e[e.Earthquake=7]=`Earthquake`,e[e.Volcano=8]=`Volcano`,e[e.ForestFire=9]=`ForestFire`,e[e.ResourceBoom=10]=`ResourceBoom`,e[e.MarketCrash=11]=`MarketCrash`,e[e.Epidemic=12]=`Epidemic`,e[e.PortStrike=13]=`PortStrike`,e[e.Tsunami=14]=`Tsunami`,e[e.Sandstorm=15]=`Sandstorm`,e[e.SeaIce=16]=`SeaIce`,e[e.Coup=17]=`Coup`,e[e.NewDeposit=18]=`NewDeposit`,e[e.Locusts=19]=`Locusts`,e}({}),We=function(e){return e[e.Warning=0]=`Warning`,e[e.Strike=1]=`Strike`,e[e.End=2]=`End`,e}({}),A=(e,t,n,r)=>({name:e,lon:t,lat:n,spread:r}),Ge={0:{key:`pirates`,surface:`sea`,regions:[A(`somalia`,51,11,4),A(`malacca`,99,4,2),A(`gulf_of_guinea`,3,2,4)],radius:60,seconds:120,weight:3,tradeShipLossOdds:8,transportLoss:.02},1:{key:`sea_storm`,surface:`sea`,regions:[A(`north_atlantic`,-35,50,10),A(`north_pacific`,-160,42,12),A(`south_atlantic`,-25,-42,10)],radius:80,seconds:60,weight:3,shipDamage:4,transportLoss:.015,tradeShipLossOdds:20},2:{key:`hurricane`,surface:`any`,regions:[A(`florida`,-80,26,3),A(`caribbean`,-72,18,5),A(`bay_of_bengal`,89,19,4),A(`philippines`,125,13,4)],radius:55,seconds:45,weight:3,regenLoss:.5,incomeLoss:.3,shipDamage:6,transportLoss:.02,tradeShipLossOdds:15,structureHits:1},3:{key:`heatwave`,surface:`land`,regions:[A(`europe`,8,46,8),A(`india`,78,22,6),A(`sahel`,5,15,10)],radius:90,seconds:120,weight:3,regenLoss:.3},4:{key:`drought`,surface:`land`,regions:[A(`east_africa`,40,5,6),A(`australia`,134,-25,8),A(`california`,-119,37,3),A(`sahel`,5,15,10)],radius:90,seconds:150,weight:2,incomeLoss:.25,regenLoss:.15},5:{key:`flood`,surface:`land`,regions:[A(`south_asia`,88,24,4),A(`china`,113,30,5),A(`mississippi`,-91,35,4)],radius:70,seconds:90,weight:2,incomeLoss:.3,armySpeed:.6},6:{key:`great_cold`,surface:`land`,regions:[A(`siberia`,100,62,15),A(`canada`,-100,57,12),A(`scandinavia`,20,64,5)],radius:100,seconds:120,weight:2,regenLoss:.25,armySpeed:.5},7:{key:`earthquake`,surface:`land`,regions:[A(`japan`,138,37,3),A(`turkey`,35,39,4),A(`chile`,-71,-30,4),A(`california`,-119,36,3),A(`indonesia`,110,-7,5)],radius:45,seconds:20,weight:2,troopLoss:.04,structureHits:2},8:{key:`volcano`,surface:`land`,regions:[A(`iceland`,-19,64,2),A(`indonesia`,115,-8,6),A(`italy`,15,40,2)],radius:110,seconds:90,weight:1,groundsAir:!0,regenLoss:.1},9:{key:`forest_fire`,surface:`land`,regions:[A(`california`,-121,38,3),A(`australia`,148,-34,4),A(`mediterranean`,20,39,8),A(`siberia`,110,60,15),A(`amazon`,-60,-8,8)],radius:50,seconds:60,weight:2,incomeLoss:.25,troopLoss:.02},10:{key:`resource_boom`,surface:`land`,regions:[],radius:70,seconds:120,weight:2,positive:!0,resourceBoost:1.5},11:{key:`market_crash`,surface:`any`,regions:[],radius:0,seconds:10,weight:.5,notBeforeMinute:20,goldShock:.1},12:{key:`epidemic`,surface:`land`,regions:[A(`india`,80,22,7),A(`west_africa`,-5,9,6),A(`southeast_asia`,105,15,6),A(`europe`,10,48,8),A(`china`,113,30,6)],radius:70,seconds:120,weight:2,troopLoss:.06,regenLoss:.2},13:{key:`port_strike`,surface:`any`,regions:[A(`north_sea`,3,52,4),A(`us_east_coast`,-74,40,4),A(`china_coast`,121,30,4)],radius:80,seconds:90,weight:2,closesPorts:!0},14:{key:`tsunami`,surface:`sea`,regions:[A(`japan`,143,38,3),A(`indonesia`,95,3,4),A(`chile`,-74,-33,3)],radius:60,seconds:20,weight:1,structureHits:2,shoreOnly:!0,shipDamage:30,troopLoss:.02},15:{key:`sandstorm`,surface:`land`,regions:[A(`sahara`,10,23,10),A(`arabia`,47,23,5),A(`gobi`,105,43,6)],radius:90,seconds:90,weight:2,armySpeed:.5,incomeLoss:.1},16:{key:`sea_ice`,surface:`sea`,regions:[A(`baltic`,20,58,3),A(`bering`,-175,60,5),A(`hudson`,-85,60,4)],radius:70,seconds:150,weight:1,closesPorts:!0,shipDamage:2},17:{key:`coup`,surface:`land`,regions:[A(`sahel`,0,15,10),A(`central_america`,-87,14,3),A(`central_africa`,20,5,6)],radius:12,seconds:30,weight:1,revolt:!0},18:{key:`new_deposit`,surface:`land`,regions:[A(`siberia`,100,62,15),A(`canada`,-110,60,12),A(`australia`,130,-25,10),A(`brazil`,-55,-10,10),A(`sahara`,5,25,10),A(`alaska`,-150,64,5)],radius:40,seconds:180,weight:2,positive:!0,incomeLoss:-.3},19:{key:`locusts`,surface:`land`,regions:[A(`east_africa`,40,8,6),A(`sahel`,5,15,8),A(`middle_east`,45,25,6)],radius:80,seconds:90,weight:2,incomeLoss:.2,regenLoss:.15}};Object.keys(Ge).map(e=>Number(e));var Ke=4096;function j(){return Ke}function M(e){let t=/^#?([0-9a-fA-F]{6})$/.exec(e.trim());if(!t)return null;let n=parseInt(t[1],16);return[n>>16&255,n>>8&255,n&255]}var qe=M(d.terrain.oceanColor),Je=M(d.terrain.backgroundColor),Ye=M(d.terrain.sandColor),Xe=M(d.terrain.plainsColor),Ze=M(d.terrain.highlandColor),Qe=M(d.terrain.mountainColor);function $e(e,t,n,r){let i=r?.backgroundColor,a=r?.oceanColor,o=r?.sandColor,s=r?.plainsColor,c=r?.highlandColor,l=r?.mountainColor,u=(e&128)!=0,d=(e&64)!=0,f=e&31,p,m,h,g,_={ocean:a??qe,shoreWater:[100,143,255],sand:o??Ye,plains:s??Xe,highland:c??Ze,mountain:l??Qe,peak:i??Je};if(u&&f===31)[p,m,h]=_.peak,g=255;else if(u&&d)[p,m,h]=_.sand,g=160;else if(u)if(g=128+f,f<10){let e=_.plains;p=e[0],m=e[1]-2*f,h=e[2]}else if(f<20){let e=_.highland,t=f-10;p=Math.min(255,e[0]+2*t),m=Math.min(255,e[1]+2*t),h=Math.min(255,e[2]+2*t)}else{let e=_.mountain,t=Math.floor(f/2);p=Math.min(255,e[0]+t),m=Math.min(255,e[1]+t),h=Math.min(255,e[2]+t)}else if(d){g=64;let e=a??qe;p=Math.round(.7*e[0]+76.5),m=Math.round(.7*e[1]+76.5),h=Math.round(.7*e[2]+76.5)}else{g=32+f;let e=Math.min(f,10),t=_.ocean;p=Math.max(0,t[0]-e),m=Math.max(0,t[1]-e),h=Math.max(0,t[2]-e)}t[n]=p,t[n+1]=m,t[n+2]=h,t[n+3]=g}function et(e,t,n,r){let i=new Uint8Array(t*n*4);for(let a=0;a<t*n;a++)$e(e[a],i,a*4,r);return i}var tt=class extends Error{constructor(e){super(`WebGL context lost during shader ${e}. The GPU process crashed, reset, or ran out of memory — this is not a shader error.`),this.phase=e,this.name=`GLContextLostError`}};function nt(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):`unknown`}function rt(e,t,n,r){if(e.isContextLost())return new tt(t);let i=n?`\n${n}`:` (no info log, glGetError=${e.getError()})`;return Error(`${t===`compile`?`Shader compile`:`Program link`} error [${r}, GPU: ${nt(e)}]:${i}`)}function it(e,t,n,r){let i=e.createShader(t);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=rt(e,`compile`,e.getShaderInfoLog(i),r);throw e.deleteShader(i),t}return i}function N(e,t,n,r){let i=it(e,e.VERTEX_SHADER,t,`${r} vertex`),a=it(e,e.FRAGMENT_SHADER,n,`${r} fragment`),o=e.createProgram();if(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),e.deleteShader(i),e.deleteShader(a),!e.getProgramParameter(o,e.LINK_STATUS)){let t=rt(e,`link`,e.getProgramInfoLog(o),r);throw e.deleteProgram(o),t}return o}function P(e,t){let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t.filter??e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t.filter??e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,t.wrap??e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,t.wrap??e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t.internalFormat,t.width,t.height,0,t.format,t.type,t.data),n}function at(e){let t=e.createVertexArray();e.bindVertexArray(t);let n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),t}function F(e,t){let n=Object.entries(t).map(([e,t])=>`#define ${e} ${t}`).join(`
`);return e.replace(`#version 300 es`,`#version 300 es\n${n}`)}function ot(e,t,n){return e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.viewport(0,0,t.w,t.h),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),n(),e.bindFramebuffer(e.FRAMEBUFFER,null),t.tex}function st(e,t,n,r){e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,t,n),r()}function ct(e,t,n){let r=P(e,{width:t,height:n,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:null,filter:e.LINEAR}),i=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.bindFramebuffer(e.FRAMEBUFFER,null),{fbo:i,tex:r,w:t,h:n}}function lt(e,t,n){let r=e.createVertexArray();e.bindVertexArray(r);let i=new Float32Array([0,0,t,0,0,n,0,n,t,0,t,n]),a=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,i,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),r}var ut=new WeakMap;function dt(e){let t=ut.get(e);return t===void 0&&(t=new ft(e),ut.set(e,t)),t}var ft=class{constructor(e){this.gl=e,this.bytes=0,this.peakBytes=0,this.sizes=new WeakMap,this.wrap()}reset(){this.bytes=0,this.sizes=new WeakMap}set(e,t,n){if(e===null)return;let r=this.sizes.get(e);r===void 0&&(r=new Map,this.sizes.set(e,r)),this.bytes+=n-(r.get(t)??0),r.set(t,n),this.bytes>this.peakBytes&&(this.peakBytes=this.bytes)}release(e){if(e===null)return;let t=this.sizes.get(e);if(t!==void 0){for(let e of t.values())this.bytes-=e;this.sizes.delete(e)}}boundTexture(e){let t=this.gl,n=e===t.TEXTURE_2D?t.TEXTURE_BINDING_2D:e===t.TEXTURE_2D_ARRAY?t.TEXTURE_BINDING_2D_ARRAY:e===t.TEXTURE_3D?t.TEXTURE_BINDING_3D:e>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z?t.TEXTURE_BINDING_CUBE_MAP:null;return n===null?null:t.getParameter(n)}boundBuffer(e){let t=this.gl,n=e===t.ARRAY_BUFFER?t.ARRAY_BUFFER_BINDING:e===t.ELEMENT_ARRAY_BUFFER?t.ELEMENT_ARRAY_BUFFER_BINDING:e===t.UNIFORM_BUFFER?t.UNIFORM_BUFFER_BINDING:e===t.PIXEL_PACK_BUFFER?t.PIXEL_PACK_BUFFER_BINDING:e===t.PIXEL_UNPACK_BUFFER?t.PIXEL_UNPACK_BUFFER_BINDING:null;return n===null?null:t.getParameter(n)}wrap(){let e=this.gl,t=(t,n)=>{let r=e[t];typeof r==`function`&&(e[t]=(...t)=>{let i=r.apply(e,t);try{n(...t)}catch{}return i})};t(`texImage2D`,(t,n,...r)=>{let i=r[0],a,o,s;if(r.length>=6)a=r[1],o=r[2],s=r[5];else{let e=r[3];a=mt(e?.naturalWidth,e?.videoWidth,e?.width),o=mt(e?.naturalHeight,e?.videoHeight,e?.height),s=r[2]}this.set(this.boundTexture(t),`${t}:${n}`,a*o*I(e,i,s))}),t(`texImage3D`,(t,n,r,i,a,o,s,c,l)=>{this.set(this.boundTexture(t),`${t}:${n}`,i*a*o*I(e,r,l))}),t(`texStorage2D`,(t,n,r,i,a)=>{let o=0;for(let t=0;t<n;t++)o+=Math.max(1,i>>t)*Math.max(1,a>>t)*I(e,r);this.set(this.boundTexture(t),`${t}:storage`,o)}),t(`texStorage3D`,(t,n,r,i,a,o)=>{let s=0;for(let t=0;t<n;t++)s+=Math.max(1,i>>t)*Math.max(1,a>>t)*o*I(e,r);this.set(this.boundTexture(t),`${t}:storage`,s)}),t(`deleteTexture`,e=>this.release(e)),t(`bufferData`,(e,t)=>{let n=typeof t==`number`?t:t?.byteLength??0;this.set(this.boundBuffer(e),`data`,n)}),t(`deleteBuffer`,e=>this.release(e));let n=(t,n,r,i=1)=>{this.set(e.getParameter(e.RENDERBUFFER_BINDING),`storage`,n*r*Math.max(1,i)*I(e,t))};t(`renderbufferStorage`,(e,t,r,i)=>n(t,r,i)),t(`renderbufferStorageMultisample`,(e,t,r,i,a)=>n(r,i,a,t)),t(`deleteRenderbuffer`,e=>this.release(e))}};function I(e,t,n){switch(t){case e.ALPHA:case e.LUMINANCE:return pt(e,n);case e.LUMINANCE_ALPHA:return 2*pt(e,n);case e.RGB:return 3*pt(e,n);case e.RGBA:return 4*pt(e,n);case e.R8:case e.R8UI:case e.R8I:return 1;case e.RG8:case e.RG8UI:case e.RG8I:case e.R16F:case e.R16UI:case e.R16I:case e.DEPTH_COMPONENT16:return 2;case e.RGB8:return 3;case e.RGB16F:return 6;case e.RG32F:case e.RG32UI:case e.RG32I:case e.RGBA16F:case e.RGBA16UI:case e.RGBA16I:case e.DEPTH32F_STENCIL8:return 8;case e.RGB32F:return 12;case e.RGBA32F:case e.RGBA32UI:case e.RGBA32I:return 16;default:return 4}}function pt(e,t){switch(t){case e.FLOAT:return 4;case e.HALF_FLOAT:case e.UNSIGNED_SHORT:return 2;default:return 1}}function mt(...e){return e.find(e=>e!==void 0&&e>0)??0}var ht=j(),gt=/swiftshader|llvmpipe|software/i,_t=/caused context loss and was blocked/i;function vt(e,t){let n=``,r=e=>{n=e.statusMessage??``};e.addEventListener(`webglcontextcreationerror`,r);try{return{gl:e.getContext(`webgl2`,t),statusMessage:n}}finally{e.removeEventListener(`webglcontextcreationerror`,r)}}function yt(e,t={}){let{gl:n,statusMessage:r}=vt(e,{...t,failIfMajorPerformanceCaveat:!0});if(n){let e=nt(n);if(gt.test(e))return{gl:null,status:`software`,renderer:e,statusMessage:``};let t=Number(n.getParameter(n.MAX_TEXTURE_SIZE));return dt(n),t<ht?{gl:n,status:`limited`,renderer:e,maxTextureSize:t}:{gl:n,status:`ok`,renderer:e}}let{gl:i,statusMessage:a}=vt(document.createElement(`canvas`),{}),o=r||a;return i?{gl:null,status:`software`,renderer:nt(i),statusMessage:o}:{gl:null,status:_t.test(o)?`blocked`:`unsupported`,renderer:``,statusMessage:o}}var bt=class extends Error{constructor(e,t,n=``){super(`WebGL2 unavailable: ${e}`),this.glStatus=e,this.renderer=t,this.statusMessage=n,this.name=`GLUnavailableError`}};function xt(e){let{status:t,renderer:n,maxTextureSize:r,statusMessage:a}=e;window.gtag?.(`event`,`gl_init`,{status:t,renderer:t===`ok`?``:n,...r!==void 0&&{max_texture_size:r}}),i(`gl_init`,{status:t,renderer:n,...r!==void 0&&{maxTextureSize:String(r)},...a&&{statusMessage:a}})}function St(t){document.querySelector(`webgl-gate`)||e(async()=>{let{WebGLGate:e}=await import(`./WebGLGate-BQzNkhHU.js`);return{WebGLGate:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url).then(({WebGLGate:e})=>{if(document.querySelector(`webgl-gate`))return;let n=new e;n.status=t,document.body.appendChild(n)})}var Ct=1;function wt(){return Ct}function Tt(e){Ct=e}function L(){return Math.min(window.devicePixelRatio||2,2)}function Et(){return L()*Ct}var Dt=.2,Ot=20,kt=.7,At=3,jt=class{constructor(e,t){this.canvasW=1,this.canvasH=1,this.mat=new Float32Array(9),this.dirty=!0,this.needsInitialFit=!0,this.mapW=e,this.mapH=t,this.offsetX=e/2,this.offsetY=t/2,this.zoom=1}resize(e,t){let n=Et();this.canvasW=Math.round(e*n),this.canvasH=Math.round(t*n),this.needsInitialFit&&this.fitMap(),this.dirty=!0}get minZoom(){let e=Math.min(this.canvasW/this.mapW,this.canvasH/this.mapH)*.9;return Math.min(Dt,e)}fitMap(){this.offsetX=this.mapW/2,this.offsetY=this.mapH/2;let e=this.canvasW/this.mapW,t=this.canvasH/this.mapH;this.zoom=Math.min(e,t)*.9,this.dirty=!0,this.needsInitialFit=!1}focusBBox(e,t,n,r,i=1.4){this.offsetX=(e+n+1)/2,this.offsetY=(t+r+1)/2;let a=n-e+1,o=r-t+1,s=this.canvasW/a,c=this.canvasH/o;this.zoom=Math.max(kt,Math.min(At,Math.min(s,c)/i)),this.clampOffset(),this.dirty=!0}panTo(e,t){this.offsetX=e,this.offsetY=t,this.clampOffset(),this.dirty=!0}panBy(e,t){this.offsetX+=e,this.offsetY+=t,this.clampOffset(),this.dirty=!0}setCameraState(e,t,n){this.offsetX=e,this.offsetY=t,this.zoom=n,this.needsInitialFit=!1,this.dirty=!0}zoomBy(e){this.zoom=Math.max(this.minZoom,Math.min(Ot,this.zoom*e)),this.clampOffset(),this.dirty=!0}zoomTo(e){this.zoom=Math.max(this.minZoom,Math.min(Ot,e)),this.clampOffset(),this.dirty=!0}zoomAtScreen(e,t,n){let r=this.screenToWorld(t,n);this.zoom=Math.max(this.minZoom,Math.min(Ot,this.zoom*e));let i=this.screenToWorld(t,n);this.offsetX+=r.x-i.x,this.offsetY+=r.y-i.y,this.clampOffset(),this.dirty=!0}getMatrix(){if(this.dirty){let e=this.zoom*2/this.canvasW,t=this.zoom*-2/this.canvasH,n=-this.offsetX*e,r=-this.offsetY*t,i=this.mat;i[0]=e,i[1]=0,i[2]=0,i[3]=0,i[4]=t,i[5]=0,i[6]=n,i[7]=r,i[8]=1,this.dirty=!1}return this.mat}screenToWorld(e,t){let n=Et(),r=e*n/this.canvasW*2-1,i=-(t*n/this.canvasH*2-1),a=this.zoom*2/this.canvasW,o=this.zoom*-2/this.canvasH;return{x:(r- -this.offsetX*a)/a,y:(i- -this.offsetY*o)/o}}worldToScreen(e,t){let n=Et();return{x:this.zoom*(e-this.offsetX)/n+this.canvasW/(2*n),y:this.zoom*(t-this.offsetY)/n+this.canvasH/(2*n)}}getWorldBounds(e=0,t){let n=this.canvasW/(2*this.zoom)+e,r=this.canvasH/(2*this.zoom)+e,i=Math.max(0,Math.floor(this.offsetX-n)),a=Math.max(0,Math.floor(this.offsetY-r)),o=Math.min(this.mapW,Math.ceil(this.offsetX+n)),s=Math.min(this.mapH,Math.ceil(this.offsetY+r));return t?(t.minX=i,t.minY=a,t.maxX=o,t.maxY=s,t):{minX:i,minY:a,maxX:o,maxY:s}}clampOffset(){let e=this.canvasW/(2*this.zoom),t=this.canvasH/(2*this.zoom);this.offsetX=Math.max(-e,Math.min(this.mapW+e,this.offsetX)),this.offsetY=Math.max(-t,Math.min(this.mapH+t,this.offsetY))}},Mt=`#version 300 es
layout(location = 0) in vec2 aPos;
void main() {
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}
`,Nt=`#version 300 es
precision highp float;

// SovNation's land relief, worked out once per tile into a texture (RG8) that
// terrain.frag.glsl reads each frame: a hillshade lit from the north-west
// (the slope from the four neighbours), and the shadow a high ridge casts to
// its south-east, so ranges stand up off the map. It takes nine texels to
// find and never changes but where the land does.
//
// Green says whether the tile is land within two tiles of water, for the
// coastal ramparts (coastal-wall.frag.glsl), which stand nowhere else.

uniform sampler2D uTerrain; // alpha = kind/height tag (ColorUtils.ts)

out vec4 fragColor;

const float TAG_LAND = 128.0;
const float TAG_BEACH = 160.0;

float heightAt(ivec2 t) {
  ivec2 size = textureSize(uTerrain, 0);
  t = clamp(t, ivec2(0), size - 1);
  float tag = floor(texelFetch(uTerrain, t, 0).a * 255.0 + 0.5);
  if (tag >= TAG_LAND && tag < TAG_BEACH) return tag - TAG_LAND;
  if (tag == TAG_BEACH) return 0.0;
  return -2.0;
}

bool isWaterAt(ivec2 t) {
  ivec2 size = textureSize(uTerrain, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) return false;
  return texelFetch(uTerrain, t, 0).a * 255.0 + 0.5 < TAG_LAND;
}

/** Any water one or two tiles away straight, or one tile away diagonally. */
bool nearShore(ivec2 t) {
  for (int k = 1; k <= 2; k++) {
    if (
      isWaterAt(t + ivec2(-k, 0)) || isWaterAt(t + ivec2(k, 0)) ||
      isWaterAt(t + ivec2(0, -k)) || isWaterAt(t + ivec2(0, k))
    ) return true;
  }
  return
    isWaterAt(t + ivec2(-1, -1)) || isWaterAt(t + ivec2(1, 1)) ||
    isWaterAt(t + ivec2(1, -1)) || isWaterAt(t + ivec2(-1, 1));
}

void main() {
  ivec2 t = ivec2(gl_FragCoord.xy);
  float h = heightAt(t);
  float hW = max(heightAt(t + ivec2(-1, 0)), 0.0);
  float hE = max(heightAt(t + ivec2(1, 0)), 0.0);
  float hN = max(heightAt(t + ivec2(0, -1)), 0.0);
  float hS = max(heightAt(t + ivec2(0, 1)), 0.0);
  vec3 n = normalize(vec3((hW - hE) * 0.55, (hN - hS) * 0.55, 1.0));
  vec3 light = normalize(vec3(-0.6, -0.6, 0.55));
  float lambert = dot(n, light) - light.z;
  float shade = clamp(lambert, -0.45, 0.35);
  float shadowed = 0.0;
  for (int k = 1; k <= RELIEF_REACH; k++) {
    float hk = heightAt(t + ivec2(-k, -k));
    shadowed = max(shadowed, step(float(k) * 1.4, hk - h));
  }
  float relief = 1.0 + shade * 0.55 - shadowed * 0.14;
  float shore = !isWaterAt(t) && nearShore(t) ? 1.0 : 0.0;
  fragColor = vec4((relief - RELIEF_MIN) / RELIEF_SPAN, shore, 0.0, 1.0);
}
`,Pt=`#version 300 es
precision highp float;

// SovNation: whether a square of SHORE_SQUARE tiles holds any land near water
// (the green of relief.frag.glsl). The coastal ramparts are drawn on those
// squares only (coastal-wall.vert.glsl).

uniform sampler2D uRelief;

out vec4 fragColor;

void main() {
  ivec2 from = ivec2(gl_FragCoord.xy) * SHORE_SQUARE;
  ivec2 to = min(from + SHORE_SQUARE, textureSize(uRelief, 0));
  for (int y = from.y; y < to.y; y++) {
    for (int x = from.x; x < to.x; x++) {
      if (texelFetch(uRelief, ivec2(x, y), 0).g > 0.5) {
        fragColor = vec4(1.0);
        return;
      }
    }
  }
  fragColor = vec4(0.0);
}
`,Ft=`#version 300 es
precision highp float;

// SovNation's terrain: the baked colour per tile, plus pixel-art life drawn
// per tile from the kind/height tag in the texture's alpha (ColorUtils.ts):
// relief shading and grain on land, foam lapping on the shore, and wave
// crests that drift across the sea. Animated at a few frames per second so
// it moves like pixel art, and faded out when tiles are too small to see.

uniform sampler2D uTerrain;
uniform sampler2D uRelief; // RG8, baked by relief.frag.glsl
uniform float uTime; // seconds
uniform float uZoom; // screen pixels per tile
// SovNation: 1 on the Earth, where land past the polar circles is frozen.
uniform float uPolar;
uniform vec2 uTemperateRows; // first and last+1 temperate rows

in vec2 vUV;
out vec4 fragColor;

const float TAG_DEEP = 32.0;
const float TAG_SHORE = 64.0;
const float TAG_LAND = 128.0;
const float TAG_BEACH = 160.0;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 size = vec2(textureSize(uTerrain, 0));
  ivec2 t = ivec2(floor(vUV * size));
  vec4 c = texelFetch(uTerrain, t, 0);
  float tag = floor(c.a * 255.0 + 0.5);
  vec3 col = c.rgb;
  vec2 tf = vec2(t);
  // Pixel-art time: six frames a second.
  float ft = floor(uTime * 6.0) / 6.0;
  float detail = clamp((uZoom - 0.6) / 1.4, 0.0, 1.0);

  bool land = tag >= TAG_LAND && tag <= TAG_BEACH;
  if (land) {
    // Land in relief (relief.frag.glsl), plus a faint grain.
    float relief =
      RELIEF_MIN + texelFetch(uRelief, t, 0).r * RELIEF_SPAN;
    float grain = (hash(tf) - 0.5) * 0.06;
    // The relief shows from afar too, the grain only up close.
    col *= relief;
    col *= 1.0 + grain * detail;
  }
  // Frozen land: a cold glaze with a few glints of ice, so the land planes
  // fly over and armies avoid can be told at a glance.
  float row = tf.y;
  bool frozen =
    uPolar > 0.5 && (row < uTemperateRows.x || row >= uTemperateRows.y);
  if (frozen && land) {
    col = mix(col, vec3(0.84, 0.9, 1.0), 0.28);
    // Faint diagonal frost hatching: hard ground, like the mountains.
    float hatch = step(mod(tf.x + tf.y, 9.0), 0.9);
    col = mix(col, vec3(0.55, 0.7, 0.92), hatch * 0.22);
    float glint = step(0.985, hash(tf + floor(ft * 0.5) * 7.0));
    col = mix(col, vec3(1.0), glint * 0.6 * detail);
  }
  // The polar circles: a dotted ice-blue line across land and sea.
  if (
    uPolar > 0.5 &&
    (abs(row - (uTemperateRows.x - 1.0)) < 1.5 ||
      abs(row - uTemperateRows.y) < 1.5) &&
    mod(tf.x, 8.0) < 5.0
  ) {
    col = mix(col, vec3(0.75, 0.9, 1.0), 0.7);
  }
  if (tag == TAG_SHORE) {
    // Shore water: foam that laps in and out along the coast.
    float w = sin(tf.x * 0.8 + tf.y * 0.6 + ft * 2.4 + hash(floor(tf / 6.0)) * 6.0);
    if (w > 0.45) col = mix(col, vec3(0.97, 0.93, 0.86), 0.5 * detail);
  } else if (tag >= TAG_DEEP && tag < TAG_SHORE) {
    // Open sea: short wave crests drifting east, one per 16×8 cell, each
    // living a while then fading; a dark pixel row under each crest.
    vec2 cellSize = vec2(16.0, 8.0);
    vec2 cell = floor(tf / cellSize);
    vec2 local = tf - cell * cellSize;
    float r1 = hash(cell);
    float r2 = hash(cell + 17.0);
    float r3 = hash(cell + 41.0);
    float life = fract(ft * 0.22 + r3);
    float px = floor(mod(r1 * cellSize.x + ft * 1.5, cellSize.x));
    float py = floor(r2 * (cellSize.y - 1.0));
    float len = life < 0.15 || life > 0.45 ? 2.0 : 4.0;
    bool inRun = local.x >= px && local.x < px + len;
    if (life < 0.6 && inRun) {
      if (local.y == py) col = mix(col, vec3(0.78, 0.74, 1.0), 0.45 * detail);
      else if (local.y == py + 1.0) col *= 1.0 - 0.18 * detail;
    }
    // Slow swell: depth bands that breathe.
    float depth = tag - TAG_DEEP;
    float swell = step(0.5, fract((tf.x + tf.y * 2.0) / 48.0 - ft * 0.05 + depth * 0.02));
    col *= 1.0 + (swell - 0.5) * 0.04 * detail;
  }

  fragColor = vec4(col, 1.0);
}
`,It=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;

out vec2 vUV;

void main() {
  vec3 clip = uCamera * vec3(aPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  // aPos ranges [0, mapW] × [0, mapH] — normalize to [0,1] UV
  // (mapSize is baked into the quad vertices, so we pass it as a uniform)
  vUV = aPos / vec2(float(MAP_W), float(MAP_H));
}
`,Lt=5,Rt={RELIEF_REACH:Lt,RELIEF_MIN:.6,RELIEF_SPAN:.6},zt=class{constructor(e,t,n,r,i,a){this.gl=e,this.terrainSource=t,this.polar=!1,this.startMs=performance.now(),this.rgbaScratch=new Uint8Array,this.mapW=r,this.mapH=i,this.terrainColors=a,this.program=N(e,F(It,{MAP_W:r,MAP_H:i}),F(Ft,Rt),`TerrainPass`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTerrain`),0),e.uniform1i(e.getUniformLocation(this.program,`uRelief`),1),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uPolar=e.getUniformLocation(this.program,`uPolar`),this.uTemperateRows=e.getUniformLocation(this.program,`uTemperateRows`),this.tex=P(e,{width:r,height:i,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:et(n,r,i,a),filter:e.NEAREST}),this.vao=lt(e,r,i),this.reliefProgram=N(e,Mt,F(Nt,Rt),`TerrainPass.relief`),this.reliefTex=P(e,{width:r,height:i,internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.reliefFbo=this.framebufferOf(this.reliefTex),this.shoreProgram=N(e,Mt,F(Pt,{SHORE_SQUARE:16}),`TerrainPass.shoreSquares`),this.shoreTex=P(e,{width:Math.ceil(r/16),height:Math.ceil(i/16),internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.shoreFbo=this.framebufferOf(this.shoreTex),this.reliefQuad=at(e),this.bakeRelief([{x:0,y:0,w:r,h:i}])}framebufferOf(e){let t=this.gl,n=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,n),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0),t.bindFramebuffer(t.FRAMEBUFFER,null),n}bakeRelief(e){let t=this.gl,n=e.map(e=>({x:Math.max(0,e.x-2),y:Math.max(0,e.y-2),right:Math.min(this.mapW,e.x+e.w+Lt),bottom:Math.min(this.mapH,e.y+e.h+Lt)}));t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE0),t.bindVertexArray(this.reliefQuad),t.bindFramebuffer(t.FRAMEBUFFER,this.reliefFbo),t.viewport(0,0,this.mapW,this.mapH),t.useProgram(this.reliefProgram),t.uniform1i(t.getUniformLocation(this.reliefProgram,`uTerrain`),0),t.bindTexture(t.TEXTURE_2D,this.tex);for(let e of n)t.scissor(e.x,e.y,e.right-e.x,e.bottom-e.y),t.drawArrays(t.TRIANGLES,0,6);t.bindFramebuffer(t.FRAMEBUFFER,this.shoreFbo),t.viewport(0,0,Math.ceil(this.mapW/16),Math.ceil(this.mapH/16)),t.useProgram(this.shoreProgram),t.uniform1i(t.getUniformLocation(this.shoreProgram,`uRelief`),0),t.bindTexture(t.TEXTURE_2D,this.reliefTex);for(let e of n){let n=Math.floor(e.x/16),r=Math.floor(e.y/16);t.scissor(n,r,Math.ceil(e.right/16)-n,Math.ceil(e.bottom/16)-r),t.drawArrays(t.TRIANGLES,0,6)}t.disable(t.SCISSOR_TEST),t.bindVertexArray(null),t.bindFramebuffer(t.FRAMEBUFFER,null)}setTerrainColors(e){this.terrainColors=e;let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.tex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.mapW,this.mapH,t.RGBA,t.UNSIGNED_BYTE,et(this.terrainSource(),this.mapW,this.mapH,e))}applyTerrainRects(e,t){if(e.length===0)return;let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.tex),n.pixelStorei(n.UNPACK_ALIGNMENT,1);let r=0;for(let i of e){let e=i.w*i.h;this.rgbaScratch.length<e*4&&(this.rgbaScratch=new Uint8Array(e*4));for(let n=0;n<e;n++)$e(t[r+n],this.rgbaScratch,n*4,this.terrainColors);n.texSubImage2D(n.TEXTURE_2D,0,i.x,i.y,i.w,i.h,n.RGBA,n.UNSIGNED_BYTE,this.rgbaScratch,0),r+=e}this.bakeRelief(e)}texture(){return this.tex}relief(){return this.reliefTex}shoreSquares(){return this.shoreTex}setPolar(e){this.polar=e}draw(e,t=1){let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform1f(this.uTime,(performance.now()-this.startMs)/1e3),n.uniform1f(this.uZoom,t),n.uniform1f(this.uPolar,+!!this.polar);let r=u(this.mapH);n.uniform2f(this.uTemperateRows,r.from,r.to),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.tex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.reliefTex),n.activeTexture(n.TEXTURE0),n.bindVertexArray(this.vao),n.drawArrays(n.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.tex),e.deleteProgram(this.reliefProgram),e.deleteFramebuffer(this.reliefFbo),e.deleteTexture(this.reliefTex),e.deleteProgram(this.shoreProgram),e.deleteFramebuffer(this.shoreFbo),e.deleteTexture(this.shoreTex),e.deleteVertexArray(this.reliefQuad)}},Bt=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;

out vec2 vWorldPos;

void main() {
  vec3 clip = uCamera * vec3(aPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vWorldPos = aPos;
}
`,R=class{constructor(e,t,n,r){this.gl=e,this.buf=t,this.floatsPerInstance=r,this.capacity=n,this.data=new Float32Array(n*r),this.bytes=new Uint8Array(this.data.buffer),e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW)}ensureCapacity(e){if(e<=this.capacity)return;for(;this.capacity<e;)this.capacity*=2;let t=new Float32Array(this.capacity*this.floatsPerInstance);t.set(this.data),this.data=t,this.bytes=new Uint8Array(t.buffer);let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,this.buf),n.bufferData(n.ARRAY_BUFFER,this.data.byteLength,n.DYNAMIC_DRAW)}get float32(){return this.data}get uint8(){return this.bytes}get buffer(){return this.buf}dispose(){this.buf!==null&&this.buf!==void 0&&this.gl.deleteBuffer(this.buf)}},Vt=[`#fffaf0`,`#ffeaa8`,`#ffc04d`,`#f5792c`,`#c23a2b`,`#6b2338`,`#3a2836`],Ht=[`#d8c7ba`,`#ab9a9a`,`#7d6d78`,`#564a5a`,`#3a3040`];function Ut(e){let t=parseInt(e.slice(1),16);return`vec3(${[t>>16&255,t>>8&255,t&255].map(e=>(e/255).toFixed(4)).join(`, `)})`}function Wt(e,t){let n=t.length;return`vec3 ${e}(float t) {\n  float i = clamp(floor(t * ${n}.0), 0.0, ${n-1}.0);\n`+t.slice(0,-1).map((e,t)=>`  if (i < ${t}.5) return ${Ut(e)};\n`).join(``)+`  return ${Ut(t[n-1])};\n}\n`}var Gt=Wt(`fireStep`,Vt)+Wt(`smokeStep`,Ht);function Kt(e){return e.replace(`#include_ramp`,Gt)}var z=(e,t,n,r=0)=>({size:e,least:t,lift:n,medal:r}),qt={[v]:z(.6,8,.1),[y]:z(.52,7,.1),[b]:z(1.15,18,.1,1),[T]:z(1.9,30,.08,1.45),[E]:z(.95,16,.05,1),[oe]:z(.45,7,.9),[se]:z(.48,9,.9),[D]:z(.95,16,.8,1),[ce]:z(.95,16,.8,1),[x]:z(.75,13,1.3),[S]:z(1.1,18,1.1),[C]:z(1.3,22,1),[O]:z(.55,10,.5),[ne]:z(.5,7,1.2),[re]:z(.5,4,.5),[w]:z(.36,6,1.5),[ae]:z(1,16,.08),TrainEngine:z(.8,7,.06),TrainCarriage:z(.8,7,.06),TrainCarriageLoaded:z(.8,7,.06)},Jt=d.unit.unitSize,Yt=[.95,.25],Xt={[T]:[.98,.36],[D]:[.59,.97],[ce]:[.95,.97],[oe]:[.92,.91],[se]:[.94,.78],[x]:[.8,.41],[S]:[.94,.5],[C]:[1,.59],[O]:[.91,.53]};function Zt(e,t){let n=qt[e];if(n===void 0)return{length:2,width:1};let r=Math.max(Jt*n.size,n.least/Math.max(t,1e-4)),[i,a]=Xt[e]??Yt;return{length:r*i,width:r*a}}var Qt=Math.PI*2;function $t(e,t,n,r){if(t===n)return e??0;let i=t%r,a=n%r-i,o=(n-n%r)/r-(t-i)/r,s=Math.atan2(o,a);if(e===void 0)return s;let c=s-e;return c-=Math.round(c/Qt)*Qt,e+c*.45}function en(e){let t=e/Qt;return Math.round((t-Math.floor(t))*256)&255}var B=function(e){return e[e.Sinks=0]=`Sinks`,e[e.Falls=1]=`Falls`,e[e.Dives=2]=`Dives`,e[e.Breaks=3]=`Breaks`,e[e.Leaves=4]=`Leaves`,e[e.Stays=5]=`Stays`,e}({}),tn=.115,nn=.205,rn=1.6,an=60;function on(e,t){let n=e.ending===1,r=(e.way??0)*(n?1-(1-t)**2:t);return{x:e.x+Math.cos(e.heading)*r,y:e.y+Math.sin(e.heading)*r}}var sn=class{constructor(e){this.nowS=e,this.live=[],this.count=0}get size(){return this.live.length}add(e){this.live.length>=an&&this.live.shift(),this.live.push({wreck:e,born:this.nowS()+(e.delay??0),side:this.count++%2==0?1:-1})}clear(){this.live=[]}views(){if(this.live.length===0)return[];let e=this.nowS();return this.live=this.live.filter(t=>e<t.born+t.wreck.seconds),this.live.filter(t=>e>=t.born).map(({wreck:t,born:n,side:r})=>{let i=(e-n)/t.seconds,a=t.ending===1,o=on(t,i),s=a?r*rn*Math.PI*2*i*i:0;return{type:t.type,ending:t.ending,owner:t.owner,x:o.x,y:o.y,turn:en(t.heading+s),gone:Math.min(255,Math.floor(i*256))}})}},cn=1.6;function ln(e){let t=.5;for(;t*e<cn&&t<64;)t*=2;return t}var un=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
out vec2 vUV;
void main() {
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
  vUV = aPos;
}
`,dn=`#version 300 es
precision highp float;

// SovNation landing marker: where your transport will put its troops ashore.
// A pixel-art planted banner (bordeaux pennant on a gold pole) inside a ring
// of eight gold diamonds that turns in steps. Everything snaps to a GRID×GRID
// pixel grid so it matches the rest of the pixel-art UI; motion is stepped.

uniform float uTime;        // seconds
uniform float uRingWidth;   // unused (kept for the shared uniform setup)

in vec2  vLocalPos;         // -1..1, +y = down on screen
flat in float vAlpha;

out vec4 fragColor;

const float GRID = 22.0;
const float PI = 3.14159265;

const vec3 INK      = vec3(0.110, 0.078, 0.141); // #1C1424
const vec3 GOLD     = vec3(0.843, 0.706, 0.416); // #d7b46a
const vec3 GOLD_LT  = vec3(0.953, 0.890, 0.690);
const vec3 GOLD_DK  = vec3(0.580, 0.443, 0.204);
const vec3 BORDEAUX = vec3(0.420, 0.067, 0.157);
const vec3 BORD_LT  = vec3(0.620, 0.157, 0.267);
const vec3 CREAM    = vec3(0.953, 0.925, 0.882); // #F3ECE1

void main() {
  // Pixel cell, centred: c in [-GRID/2, GRID/2), one unit per art pixel.
  vec2 c = floor((vLocalPos * 0.5 + 0.5) * GRID) - GRID * 0.5 + 0.5;
  float steps = floor(uTime * 4.0); // 4 animation frames per second

  vec4 col = vec4(0.0);

  // --- Ring of eight diamonds, rotating one sixteenth of a turn per step ---
  float rot = steps * (PI / 16.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * (PI / 4.0) + rot;
    vec2 d = floor(vec2(cos(a), sin(a)) * 8.5 + 0.5);
    float md = abs(c.x - d.x) + abs(c.y - d.y);
    if (md <= 1.0) {
      col = vec4(md < 0.5 ? GOLD_LT : GOLD, 1.0);
    } else if (md <= 2.0 && col.a < 1.0) {
      col = vec4(INK, 0.85);
    }
  }

  // --- Banner: pole, finial and a pennant that waves in two frames ---
  float wave = mod(steps, 2.0); // 0 or 1
  // Pole: x = -3, from y = -6 to y = 5 (screen down).
  bool pole = c.x == -3.0 && c.y >= -5.5 && c.y <= 5.5;
  bool poleEdge = (abs(c.x + 3.0) == 1.0) && c.y >= -5.5 && c.y <= 5.5;
  // Finial diamond on top of the pole.
  float fm = abs(c.x + 3.0) + abs(c.y + 7.0);
  // Pennant: rows y = -5..-1, swallow-tailed, growing to the right.
  float py = c.y + 3.0;            // -2..2 across the pennant
  float len = 6.0 - abs(py) * 0.5; // longer in the middle
  float px = c.x + 2.0;            // 0 at the pole's right edge
  float shift = (wave > 0.5 && abs(py) < 1.5) ? 1.0 : 0.0;
  bool flagBody = abs(py) <= 2.0 && px >= 0.0 && px <= len + shift - 1.0
    && !(abs(py) < 0.5 && px > len + shift - 2.5); // swallow-tail notch
  bool flagEdge = !flagBody && abs(py) <= 3.0 && px >= 0.0 && px <= len + shift;
  // Base: a little mound of sand where the troops land.
  bool mound = c.y >= 5.5 && c.y <= 6.5 && abs(c.x + 3.0) <= 3.0;
  bool moundTop = c.y >= 4.5 && c.y <= 5.5 && abs(c.x + 3.0) <= 1.0 && !pole;

  if (flagBody) {
    vec3 fc = py < -0.5 ? BORD_LT : BORDEAUX;
    if (abs(py) < 0.5 && px >= 1.0 && px <= 2.0) fc = CREAM; // emblem dot
    col = vec4(fc, 1.0);
  } else if (pole) {
    col = vec4(c.y < -2.5 ? GOLD_LT : GOLD, 1.0);
  } else if (fm <= 1.0) {
    col = vec4(fm < 0.5 ? GOLD_LT : GOLD, 1.0);
  } else if (mound || moundTop) {
    col = vec4(c.y > 5.5 ? GOLD_DK : GOLD, 1.0);
  } else if (flagEdge || poleEdge || fm <= 2.0 ||
             (c.y >= 4.5 && c.y <= 7.5 && abs(c.x + 3.0) <= 4.0)) {
    if (col.a < 1.0) col = vec4(INK, 0.9);
  }

  if (col.a < 0.01) discard;
  fragColor = vec4(col.rgb, col.a * vAlpha);
}
`,fn=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
layout(location = 1) in vec3 aInstData; // x, y, alpha

uniform mat3 uCamera;
uniform float uTilesPerPx;
// Quad half-size in screen px; visible outer ring = 0.8× (frag OUTER_R),
// the rest is headroom for SDF AA.
uniform float uRingScreenPx;

out vec2  vLocalPos;
flat out float vAlpha;

void main() {
  vec2 center = vec2(aInstData.x + 0.5, aInstData.y + 0.5);
  vAlpha = aInstData.z;

  float worldRadius = uRingScreenPx * uTilesPerPx;
  vec2 worldPos = center + (aPos - 0.5) * worldRadius * 2.0;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  vLocalPos = (aPos - 0.5) * 2.0;
}
`,pn=3,mn=200,hn=300,gn=class{constructor(e,t){this.ringCount=0,this.active=[],this.gl=e,this.settings=t,this.program=N(e,fn,dn,`FxAttackRingPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTilesPerPx=e.getUniformLocation(this.program,`uTilesPerPx`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uRingWidth=e.getUniformLocation(this.program,`uRingWidth`),this.uRingScreenPx=e.getUniformLocation(this.program,`uRingScreenPx`);let n=e.createBuffer();this.instanceBuf=new R(e,n,8,pn),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0),e.vertexAttribDivisor(1,1),e.bindVertexArray(null)}update(e){let t=performance.now(),n=new Set;for(let t of e)n.add(t.unitId);for(let e of this.active)!e.fadingOut&&!n.has(e.unitId)&&(e.fadingOut=!0,e.transitionMs=t);for(let n of e){let e=this.active.find(e=>e.unitId===n.unitId);e?(e.x=n.x,e.y=n.y,e.fadingOut&&(e.fadingOut=!1,e.transitionMs=t)):this.active.push({unitId:n.unitId,x:n.x,y:n.y,transitionMs:t,fadingOut:!1})}}tick(){if(this.active.length===0)return;let e=performance.now();for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.fadingOut&&e-n.transitionMs>=hn&&(this.active[t]=this.active[this.active.length-1],this.active.pop())}let t=this.active.length;this.instanceBuf.ensureCapacity(t);let n=this.instanceBuf.float32;for(let r=0;r<t;r++){let t=this.active[r],i=e-t.transitionMs,a=t.fadingOut?Math.max(0,1-i/hn):Math.min(1,i/mn),o=r*pn;n[o+0]=t.x,n[o+1]=t.y,n[o+2]=a}this.ringCount=t}draw(e,t){if(this.ringCount===0)return;let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform1f(this.uTilesPerPx,1/t),n.uniform1f(this.uTime,performance.now()/1e3),n.uniform1f(this.uRingWidth,this.settings.fx.shockwaveRingWidth),n.uniform1f(this.uRingScreenPx,this.settings.fx.attackRingScreenPx),n.bindBuffer(n.ARRAY_BUFFER,this.instanceBuf.buffer),n.bufferSubData(n.ARRAY_BUFFER,0,this.instanceBuf.float32,0,this.ringCount*pn),n.bindVertexArray(this.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,this.ringCount)}clear(){this.active.length=0,this.ringCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao)}};function _n(e,t){switch(t){case x:return e.nukeRadiusAtom;case S:return e.nukeRadiusHydro;case w:return e.nukeRadiusMirv;default:return}}var vn=`#version 300 es
precision highp float;

uniform float uRingWidth;
uniform float uTime;      // seconds — animates procedural styles

in vec2  vLocalPos;
flat in float vAlpha;   // 1 - lifetime progress (fades out over the effect)
flat in float vLife;    // lifetime fade with hoisted flicker
flat in float vStyle;   // 0 = classic ring, 1 = EMP pulse, 2 = sparkles, 3 = embers
flat in vec3  vColor0;  // cosmetic: palette color 0
flat in vec3  vColor1;  // cosmetic: palette color 1
flat in vec3  vColor2;  // cosmetic: palette color 2 (pads repeat the last color)
flat in vec3  vColor3;  // cosmetic: palette color 3 (pads repeat the last color)
flat in float vColorCount; // active palette size (1..4)
flat in float vSpeed;   // cosmetic: animation-speed multiplier
flat in float vTransSpeed; // cosmetic: palette step rate (colors/s)
flat in float vThickness; // ring band thickness / avg sparkle size (world tiles)
flat in float vCell;    // sparkles: grid pitch (front-normalized); embers: keep-fraction
flat in float vRadius;  // current front radius (world tiles)

// Palette lookup by (already-wrapped) index.
vec3 colorAt(float i) {
  if (i < 0.5) return vColor0;
  if (i < 1.5) return vColor1;
  if (i < 2.5) return vColor2;
  return vColor3;
}

out vec4 fragColor;

// --- cheap 1D value noise -------------------------------------------------
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float vnoise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(hash11(i), hash11(i + 1.0), u);
}

// Classic expanding white ring (SAM, and nuke style 0).
void classicRing(float dist) {
  float ringDist = abs(dist - 1.0);
  float ring = 1.0 - smoothstep(0.0, uRingWidth, ringDist);
  if (ring < 0.01) discard;
  fragColor = vec4(1.0, 1.0, 1.0, ring * vAlpha);
}

// EMP energy pulse — a jagged, crackling ring with rotating lightning arcs and
// a faint trailing energy fill. Colored by the firing player's cosmetic.
void empPulse(float dist) {
  float ang = atan(vLocalPos.y, vLocalPos.x); // -pi..pi
  float tt = uTime * vSpeed;                   // speed-scaled animation time

  // Jagged front: perturb the ideal r=1.0 ring by angular + time noise.
  float n = vnoise(ang * 6.0 + tt * 6.0)
          + 0.5 * vnoise(ang * 17.0 - tt * 11.0);
  float ringR = 0.95 + n * 0.05;
  float ringDist = abs(dist - ringR);

  // Band half-width in local units (dist 1.0 = vRadius world tiles), so the
  // cosmetic's thickness stays constant in tiles while the ring expands.
  // Per-angle flicker (averages ~1.0×) keeps it feeling electric.
  float halfW = 0.5 * vThickness / max(vRadius, 0.001);
  float w = halfW * (0.7 + 0.6 * vnoise(ang * 9.0 + tt * 20.0));
  float ring = 1.0 - smoothstep(0.0, w, ringDist);

  // Distinct rotating wave bases:
  float b1 = 0.5 + 0.5 * sin(ang * 5.0 - tt * 8.0);
  float b2 = 0.5 + 0.5 * sin(ang * 8.0 + tt * 13.0);

  // Unroll pow(b1, 8.0):
  float b1_2 = b1 * b1;
  float b1_4 = b1_2 * b1_2;
  float arc1 = b1_4 * b1_4;

  // Unroll pow(b2, 12.0):
  float b2_2 = b2 * b2;
  float b2_4 = b2_2 * b2_2;
  float b2_8 = b2_4 * b2_4;
  float arc2 = b2_8 * b2_4;

  float arc = arc1 + arc2;

  // Faint inner energy fill trailing behind the front.
  float inner = (1.0 - smoothstep(0.0, ringR, dist)) * 0.12
              * (0.6 + 0.4 * vnoise(ang * 20.0 + tt * 25.0));

  float glow = ring * (0.8 + arc) + inner;
  if (glow < 0.01) discard;

  // Base color cycles through the whole palette (color0 → color1 → … → wrap)
  // at transitionSpeed steps/s, like the trail shader's transition (0 →
  // static color0, negative → reverse cycle). Arcs flare toward white.
  float idx = uTime * vTransSpeed;
  vec3 base = mix(
    colorAt(mod(floor(idx), vColorCount)),
    colorAt(mod(floor(idx) + 1.0, vColorCount)),
    fract(idx));
  // Padded slots repeat a real color, so this max spans the active palette.
  vec3 bright = max(max(vColor0, vColor1), max(vColor2, vColor3));
  vec3 hot = mix(bright, vec3(1.0), 0.4);
  vec3 col = mix(base, hot, clamp(arc * 0.8, 0.0, 1.0));

  // Whole-ring flicker on top of the lifetime fade (hoisted to vertex shader).
  float life = vLife;
  fragColor = vec4(col, clamp(glow, 0.0, 1.0) * life);
}

// Sparkles — a firework burst: glints start at the center and ride outward
// with the expanding front (fixed positions in front-normalized space, so
// world position = normalized position · radius), reaching the cosmetic's
// full size at fade-out. One candidate glint per normalized grid cell
// (jittered but confined to its cell so each fragment samples only its own
// cell; the pitch vCell comes from the cosmetic's density). Glints keep a
// constant world size (hash-varied ±50% around vThickness, so thickness is
// the average sparkle size) once the burst outgrows the grid; while it's
// young they're capped to their cell, so the early burst reads as a dense
// compact cluster. Each glint twinkles on a hashed phase and takes a hashed
// palette color; the palette cycle advances at transitionSpeed steps/s on
// top of that offset.
void sparkles() {
  float cell = max(vCell, 0.001); // grid pitch (front-normalized units)
  // Rotate the grid off the world axes so the young, dense burst doesn't
  // read as a lattice (the disc cull below is rotation-invariant).
  const mat2 ROT = mat2(0.8253, -0.5646, 0.5646, 0.8253);
  vec2 gp = ROT * vLocalPos;
  vec2 cid = floor(gp / cell);
  float h1 = hash11(dot(cid, vec2(157.0, 113.0)) + 41.7);
  float h2 = hash11(h1 * 251.0 + 7.3);
  float h3 = hash11(h2 * 199.0 + 3.1);
  float h4 = hash11(h3 * 173.0 + 11.3);
  float h5 = hash11(h4 * 149.0 + 5.7);

  // Drop ~1/3 of cells — an organic scatter, not one glint per cell.
  if (h3 < 0.33) discard;

  // Glint radius: constant world size, hash-varied ±50% per glint so
  // vThickness is the AVERAGE sparkle size, and capped to its cell. The
  // jitter amplitude is fixed (cap + jitter = half a cell exactly) so glint
  // positions don't drift as the cap relaxes with the growing radius.
  float rs = min(
    0.5 * vThickness * (0.5 + h5) / max(vRadius, 0.001),
    0.35 * cell);
  vec2 center = (cid + 0.5) * cell + (vec2(h1, h2) - 0.5) * 0.3 * cell;

  // Glints outside the unit disc are culled so the burst stays circular.
  if (length(center) > 1.0) discard;

  // Hashed birth stagger so glints pop in over the first fifth of the life
  // instead of the whole disc appearing at once.
  float lifeT = 1.0 - vAlpha;
  float birth = smoothstep(h4 * 0.2, h4 * 0.2 + 0.08, lifeT);
  if (birth <= 0.0) discard;

  // Solid glint core with a thin anti-aliased rim — glints render fully
  // opaque (the twinkle modulates color brightness, not alpha), holding full
  // opacity through life and fading only over the last quarter.
  float g = clamp((1.0 - length(gp - center) / max(rs, 1e-4)) * 3.0, 0.0, 1.0);
  float tt = uTime * vSpeed;
  float sVal = 0.5 + 0.5 * sin(6.2832 * (h3 + tt * (1.5 + h1)));
  float tw = 0.35 + 0.65 * (sVal * sVal);
  float endFade = smoothstep(0.0, 0.25, vAlpha);

  float glow = g * birth * endFade;
  if (glow < 0.01) discard;

  // Whole palette steps per glint (floor) keep static colors exact; the cycle
  // blends between steps at transitionSpeed steps/s (0 = static hashed color,
  // negative = reverse), like the EMP base color.
  float idx = uTime * vTransSpeed + floor(h2 * vColorCount);
  vec3 base = mix(
    colorAt(mod(floor(idx), vColorCount)),
    colorAt(mod(floor(idx) + 1.0, vColorCount)),
    fract(idx));
  // Twinkle lives in the color: peaks flare toward white, troughs dim the
  // base — alpha stays saturated so the glints read solid.
  vec3 col = mix(base * (0.7 + 0.3 * tw), vec3(1.0), 0.5 * tw);

  fragColor = vec4(col, clamp(glow, 0.0, 1.0));
}

// Pixel ember splash (style 3). Top-down: chunky embers scattered on a stable
// world-space grid, thrown outward as the blast expands and cooling through the
// palette over the effect. A 2D grid (not angular sectors) — reads as a field
// of pixels, never radial rays. vThickness = ember block size (world tiles);
// vCell = keep-fraction (density-derived: the share of grid cells that light up).
void emberScatter() {
  float R = max(vRadius, 0.001);
  vec2 worldPos = vLocalPos * R; // tiles from the blast centre (grid is stable)
  float block = max(vThickness, 0.5); // chunky pixel size, world tiles
  // Rotate the grid off the world axes so it never reads as a lattice.
  const mat2 ROT = mat2(0.8253, -0.5646, 0.5646, 0.8253);
  vec2 cid = floor((ROT * worldPos) / block);
  float h1 = hash11(dot(cid, vec2(157.0, 113.0)) + 41.7);
  float h2 = hash11(h1 * 251.0 + 7.3);
  // Sparse: keep only a fraction of cells as embers (vCell = keep-fraction).
  if (h1 > clamp(vCell, 0.02, 1.0)) discard;

  // This cell's distance from the centre, front-normalised (0 = centre, 1 = rim).
  vec2 blockCentre = (cid + 0.5) * block;
  float distN = length(blockCentre) / R;
  if (distN > 1.0) discard;

  // Thrown outward as the blast expands: a cell only appears once the eased
  // front has reached its hashed range, so embers spread over the effect.
  float lifeT = 1.0 - vAlpha;
  float ease = 1.0 - (1.0 - lifeT) * (1.0 - lifeT);
  float reach = (0.15 + 0.85 * h2) * ease;
  if (distN > reach) discard;

  float a = smoothstep(0.0, 0.22, vAlpha); // fade over the last fifth of life
  if (a < 0.01) discard;

  // Cooling: hot (color 0) at birth -> cool (last color) as the blast ages,
  // posterised (one palette entry, no blend), with transitionSpeed cycling.
  float coolStep = lifeT * (vColorCount - 1.0);
  float idx = floor(coolStep + uTime * vTransSpeed);
  vec3 col = colorAt(mod(idx, vColorCount));
  fragColor = vec4(col, a);
}

void main() {
  float dist = length(vLocalPos);
  if (vStyle > 2.5) {
    emberScatter();
  } else if (vStyle > 1.5) {
    sparkles();
  } else if (vStyle > 0.5) {
    empPulse(dist);
  } else {
    classicRing(dist);
  }
}
`,yn=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
layout(location = 1) in vec4 aInstData; // x, y, radius, alpha
layout(location = 2) in float aStyle;   // 0 = classic ring, 1 = EMP pulse, 2 = sparkles
layout(location = 3) in vec3 aColor0;   // EMP: palette color 0
layout(location = 4) in vec3 aColor1;   // EMP: palette color 1
layout(location = 5) in vec3 aColor2;   // EMP: palette color 2
layout(location = 6) in vec3 aColor3;   // EMP: palette color 3
layout(location = 7) in float aColorCount; // active palette size (1..4)
layout(location = 8) in float aSpeed;   // animation-speed multiplier
layout(location = 9) in float aTransSpeed; // palette step rate (colors/s)
layout(location = 10) in float aThickness; // EMP: ring band thickness (world tiles)
layout(location = 11) in float aCell;   // sparkles: grid pitch (front-normalized)

uniform mat3 uCamera;
uniform float uTime;

out vec2  vLocalPos;
flat out float vAlpha;
flat out float vLife;
flat out float vStyle;
flat out vec3  vColor0;
flat out vec3  vColor1;
flat out vec3  vColor2;
flat out vec3  vColor3;
flat out float vColorCount;
flat out float vSpeed;
flat out float vTransSpeed;
flat out float vThickness;
flat out float vCell;
flat out float vRadius;  // current ring radius (world tiles) — converts
                         // absolute thickness into local ring units

// --- cheap 1D value noise -------------------------------------------------
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float vnoise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(hash11(i), hash11(i + 1.0), u);
}

// Extra margin so the ring's outer feathering isn't clipped at the quad edge.
const float MARGIN = 1.1; // 10% beyond ring radius

void main() {
  vec2 center = vec2(aInstData.x + 0.5, aInstData.y + 0.5);
  float r = aInstData.z;
  vAlpha = aInstData.w;
  float tt = uTime * aSpeed;
  float flicker = (aStyle > 0.5 && aStyle < 1.5) ? (0.75 + 0.25 * vnoise(tt * 30.0)) : 1.0;
  vLife = aInstData.w * flicker;
  vStyle = aStyle;
  vColor0 = aColor0;
  vColor1 = aColor1;
  vColor2 = aColor2;
  vColor3 = aColor3;
  vColorCount = aColorCount;
  vSpeed = aSpeed;
  vTransSpeed = aTransSpeed;
  vThickness = aThickness;
  vCell = aCell;
  vRadius = r;

  // Quad extent: ring radius plus the full band thickness. The band is
  // absolute (world tiles), so while the ring is young it can be wider than
  // the radius itself — a pure percentage margin would clip it into a box.
  // aThickness is 0 for the classic style, giving the original r * MARGIN.
  float extent = (r + aThickness) * MARGIN;
  vec2 worldPos = center + (aPos - 0.5) * 2.0 * extent;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  // vLocalPos stays normalized to the ring radius (dist 1.0 = radius r), so
  // scale by extent/r instead of the fixed margin.
  vLocalPos = (aPos - 0.5) * 2.0 * (extent / max(r, 0.001));
}
`,bn=new Float32Array([.2929,0,.7071,0,.2929,1,.7071,0,.7071,1,.2929,1,0,.2929,.2929,0,.2929,1,0,.2929,.2929,1,0,.7071,.7071,0,1,.2929,.7071,1,1,.2929,1,.7071,.7071,1]),xn=22,V=xn*4;function Sn(e,t){if(!e)return t;let n=e.maxRadius*2;return Math.min(Math.max(n/Math.max(e.speed,.001)*1e3,100),15e3)}var Cn=class{constructor(e,t){this.gl=e,this.settings=t,this.shockwaveCount=0,this.active=[],this.timeFn=()=>performance.now(),this.program=N(e,yn,vn,`FxShockwavePass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uRingWidth=e.getUniformLocation(this.program,`uRingWidth`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quadVbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quadVbo),e.bufferData(e.ARRAY_BUFFER,bn,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,8,0);let n=e.createBuffer();this.instanceBuf=new R(e,n,64,xn),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,V,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,V,16),e.vertexAttribDivisor(2,1);for(let t=0;t<4;t++){let n=3+t;e.enableVertexAttribArray(n),e.vertexAttribPointer(n,3,e.FLOAT,!1,V,20+t*12),e.vertexAttribDivisor(n,1)}e.enableVertexAttribArray(7),e.vertexAttribPointer(7,1,e.FLOAT,!1,V,68),e.vertexAttribDivisor(7,1),e.enableVertexAttribArray(8),e.vertexAttribPointer(8,1,e.FLOAT,!1,V,72),e.vertexAttribDivisor(8,1),e.enableVertexAttribArray(9),e.vertexAttribPointer(9,1,e.FLOAT,!1,V,76),e.vertexAttribDivisor(9,1),e.enableVertexAttribArray(10),e.vertexAttribPointer(10,1,e.FLOAT,!1,V,80),e.vertexAttribDivisor(10,1),e.enableVertexAttribArray(11),e.vertexAttribPointer(11,1,e.FLOAT,!1,V,84),e.vertexAttribDivisor(11,1),e.bindVertexArray(null)}pushNukeShockwave(e,t,n,r){let i=this.settings.fx,a=Sn(r,i.nukeShockwaveDurationMs),o=i.nukeShockwaveDurationMs/a,s=0;if(r?.type===`sparkles`||r?.type===`embers`){let e=r.density??50,t=Math.min(Math.max(Number.isFinite(e)?e:50,2),5e3);s=r.type===`sparkles`?Math.sqrt(2*Math.PI/3/t):Math.min(Math.max(t/500,.04),.6)}this.active.push({x:e,y:t,startMs:this.timeFn(),durationMs:a,maxRadius:r?.maxRadius??n*i.nukeShockwaveRadiusFactor,style:r?r.type===`sparkles`?2:r.type===`embers`?3:1:0,colors:r?.colors??[te],speed:o,transitionSpeed:r?.transitionSpeed??0,thickness:r?r.thickness??4:0,cell:s})}tick(){if(this.active.length===0)return;let e=this.timeFn();for(let t=this.active.length-1;t>=0;t--)e-this.active[t].startMs>=this.active[t].durationMs&&(this.active[t]=this.active[this.active.length-1],this.active.pop());this.rebuildInstances(e)}rebuildInstances(e){let t=this.active.length;this.instanceBuf.ensureCapacity(t);let n=this.instanceBuf.float32;for(let r=0;r<t;r++){let t=this.active[r],i=(e-t.startMs)/t.durationMs,a=r*xn;n[a+0]=t.x,n[a+1]=t.y,n[a+2]=i*t.maxRadius,n[a+3]=1-i,n[a+4]=t.style;for(let e=0;e<4;e++){let r=t.colors[Math.min(e,t.colors.length-1)],i=a+5+e*3;n[i]=r[0],n[i+1]=r[1],n[i+2]=r[2]}n[a+17]=Math.min(t.colors.length,4),n[a+18]=t.speed,n[a+19]=t.transitionSpeed,n[a+20]=t.thickness,n[a+21]=t.cell}this.shockwaveCount=t}draw(e){if(this.shockwaveCount===0)return;let t=this.gl;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1f(this.uRingWidth,this.settings.fx.shockwaveRingWidth),t.uniform1f(this.uTime,this.timeFn()*.001),t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf.buffer),t.bufferSubData(t.ARRAY_BUFFER,0,this.instanceBuf.float32,0,this.shockwaveCount*xn),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,18,this.shockwaveCount)}setTimeFn(e){this.timeFn=e}clear(){this.active.length=0,this.shockwaveCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao),e.deleteBuffer(this.quadVbo)}},H=()=>{},wn={pushNukeShockwave:H,tick:H,draw:H,setTimeFn:H,clear:H,dispose:H},Tn={update:H,tick:H,draw:H,clear:H,dispose:H};function En(e,t){try{return e()}catch(e){if(e instanceof tt)throw e;return console.error(e),t}}var Dn=class{constructor(e,t,n){this.timeFn=()=>performance.now(),this.mapW=t.mapWidth,this.settings=n,this.shockwavePass=En(()=>new Cn(e,n),wn),this.attackRingPass=En(()=>new gn(e,n),Tn)}applyDeadUnits(e){for(let t of e){if(t.explosion===void 0||!t.reachedTarget)continue;let e=_n(this.settings.fx,t.unitType);if(e===void 0)continue;let n=t.pos%this.mapW;this.shockwavePass.pushNukeShockwave(n,(t.pos-n)/this.mapW,e,t.explosion)}}updateAttackRings(e){this.attackRingPass.update(e)}tick(){this.shockwavePass.tick(),this.attackRingPass.tick()}draw(e,t){this.shockwavePass.draw(e),this.attackRingPass.draw(e,t)}setTimeFn(e){this.timeFn=e,this.shockwavePass.setTimeFn(e)}clear(){this.shockwavePass.clear(),this.attackRingPass.clear()}dispose(){this.shockwavePass.dispose(),this.attackRingPass.dispose()}},On=`#version 300 es
precision highp float;

// overlay.vert.glsl over some rectangles of the map only (utils/MapChunks.ts).

layout(location = 0) in vec2 aCorner; // [0,1]²
layout(location = 1) in vec4 aRect;   // per instance: x0, y0, x1, y1 in tiles

uniform mat3 uCamera;

out vec2 vWorldPos;

void main() {
  vec2 pos = mix(aRect.xy, aRect.zw, aCorner);
  vec3 clip = uCamera * vec3(pos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vWorldPos = pos;
}
`,kn=`#version 300 es
precision highp float;
precision highp usampler2D;

uniform usampler2D uRailroadTex;     // R8UI — rail type per tile (0=none, 1-6)
uniform usampler2D uGhostRailTex;    // R8UI — ghost rail type per tile (0=none, 1-6)
uniform usampler2D uTileTex;         // R16UI — tile state (for owner lookup)
uniform sampler2D  uPalette;         // RGBA32F — player colors
uniform usampler2D uTerrainTex;      // R8UI — terrain bytes (bit 7 = isLand)
uniform sampler2D  uEffect;          // RGBA32F — shared effect palette, keyed by
                                     //   ownerID. The railroad block starts at
                                     //   row RAILROAD_EFFECT_ROW_BASE; same
                                     //   layout as trail.frag.glsl (row r =
                                     //   color r's rgb; row 0.a = count,
                                     //   1.a = styleId, 2.a = scalar0,
                                     //   3.a = scalar1)

uniform vec2 uMapSize;
uniform float uZoom;
uniform float uTime;                 // seconds, for animated effect styles
uniform float uRailDetailZoom;
uniform float uRailAlpha;
uniform float uRailFade;             // Zoom-based fade multiplier (0..1)
uniform float uRailThickness;        // Track width multiplier (1 = default)
uniform float uGhostOwnerID;         // Player smallID for ghost rail color
uniform float uLocalPlayerID;        // Local player smallID (0 = none)
uniform vec3 uLocalRailColor;        // Rail color for the local player's rails
uniform float uHoverOwner;           // Hovered territory's owner smallID (0 = none)
uniform float uRevealAll;            // 1 while placing or picking a building: every rail shows
uniform float uHasGhost;             // 1 while uGhostRailTex holds anything
uniform float uRestAlpha;            // How much of the local player's rails shows the rest of the time

in vec2 vWorldPos;
out vec4 fragColor;

// Bridge pixel positions per rail type, from OpenFrontIO's RailroadSprites.ts.
// Tests whether 2x-pixel offset (lp) from a tile origin is a bridge pixel.
// Bridge pixel positions from game's RailroadSprites.ts, with -2 offsets
// shifted to -1 to close the gap (game's rail extends into neighbors, ours doesn't).
bool isBridgePixel(uint rt, ivec2 lp) {
  int x = lp.x, y = lp.y;
  if (rt == 1u) { // Vertical
    return (x == -1 || x == 2) && y >= -1 && y <= 1;
  } else if (rt == 2u) { // Horizontal
    return (y == -1 && x >= -1 && x <= 1)
        || (y == 2 && x >= -1 && x <= 1)
        || (y == 3 && (x == -1 || x == 1));
  } else if (rt == 3u) { // TopLeft
    return (x == -1 && (y == -1 || y == 2))
        || (x == 0 && y == 1)
        || (x == 1 && y == 0)
        || (x == 2 && y == -1);
  } else if (rt == 4u) { // TopRight
    return (x == -1 && (y == -1 || y == 0))
        || (x == 0 && y == 1)
        || (x == 1 && y == 2)
        || (x == 2 && (y == -1 || y == 2));
  } else if (rt == 5u) { // BottomLeft
    return (x == -1 && (y == -1 || y == 2))
        || (x == 0 && y == -1)
        || (x == 1 && y == 0)
        || (x == 2 && (y == 1 || y == 2));
  } else if (rt == 6u) { // BottomRight
    return (x == -1 && y >= 0 && y <= 2)
        || (x == 0 && y == -1)
        || (x == 1 && y == -1)
        || (x == 2 && (y == -1 || y == 2));
  }
  return false;
}

// Detailed-mode coverage: 3x3 sub-grid with cross-ties, rail band width
// scaled by uRailThickness (clamped so the two bands never overlap fully).
float railDetailCoverage(uint rt, vec2 f) {
  if (rt == 0u) return 0.0;
  float T = 1.0 / 3.0;
  float T2 = 2.0 / 3.0;
  float w = min(T * uRailThickness, 0.5);
  bool center = (f.x >= T && f.x < T2 && f.y >= T && f.y < T2);
  bool hit = false;
  if (rt == 1u) {
    hit = (f.x < w) || (f.x >= 1.0 - w) || center;
  } else if (rt == 2u) {
    hit = (f.y < w) || (f.y >= 1.0 - w) || center;
  } else if (rt == 3u) {
    hit = (f.y < w) || (f.x < w) || center;
  } else if (rt == 4u) {
    hit = (f.y < w) || (f.x >= 1.0 - w) || center;
  } else if (rt == 5u) {
    hit = (f.y >= 1.0 - w) || (f.x < w) || center;
  } else if (rt == 6u) {
    hit = (f.y >= 1.0 - w) || (f.x >= 1.0 - w) || center;
  }
  return hit ? 1.0 : 0.0;
}

float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
  return length(p - a - ab * t);
}

// Distance from tile-local point p to the rail centerline of type rt.
// Straights span the tile; corners are two half-segments meeting at center.
float railLineDist(uint rt, vec2 p) {
  if (rt == 1u) return segDist(p, vec2(0.5, 0.0), vec2(0.5, 1.0));
  if (rt == 2u) return segDist(p, vec2(0.0, 0.5), vec2(1.0, 0.5));
  vec2 c = vec2(0.5);
  vec2 e1 = vec2(0.5, (rt == 3u || rt == 4u) ? 0.0 : 1.0); // top or bottom edge
  vec2 e2 = vec2((rt == 3u || rt == 5u) ? 0.0 : 1.0, 0.5); // left or right edge
  return min(segDist(p, c, e1), segDist(p, c, e2));
}

// Line-mode coverage: screen-space anti-aliased line of width uRailThickness
// (in tiles) around the rail centerline of tile-local point p.
float railLineCoverage(uint rt, vec2 p) {
  if (rt == 0u || rt > 6u) return 0.0;
  float halfW = 0.5 * uRailThickness;
  float aa = 0.5 / uZoom; // ~1 screen pixel in tile units
  return 1.0 - smoothstep(halfW - aa, halfW + aa, railLineDist(rt, p));
}

// The owner's railroad cosmetic color, if equipped. Reads the railroad block
// of the shared effect palette with trail semantics (rails are static map
// geometry like trails): the gradient/transition math mirrors trail.frag.glsl
// so the same catalog attributes look identical on both. Returns false when
// the owner has no railroad effect (count 0).
bool railroadEffectColor(int owner, out vec3 color) {
  const int rowBase = RAILROAD_EFFECT_ROW_BASE;
  int count = int(texelFetch(uEffect, ivec2(owner, rowBase), 0).a + 0.5);
  if (count <= 0) return false;
  if (count == 1) {
    // Single color — flat recolor.
    color = texelFetch(uEffect, ivec2(owner, rowBase), 0).rgb;
  } else if (int(texelFetch(uEffect, ivec2(owner, rowBase + 1), 0).a + 0.5) == 1) {
    // transition — the whole track is one color at a time, cross-fading
    // through the list. frequency = color changes per second.
    float frequency = texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a;
    float t = uTime * frequency;
    int i = int(t) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(t));
  } else {
    // gradient — cyclic gradient banded across the map (world-space
    // diagonal), scrolling over time so the colors travel along the track.
    // colorSize = band width in tiles; movementSpeed = tiles/sec the bands
    // travel.
    float colorSize = max(texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a, 0.001);
    float movementSpeed = texelFetch(uEffect, ivec2(owner, rowBase + 3), 0).a;
    float cycle = colorSize * float(count);
    float phase =
      fract((vWorldPos.x + vWorldPos.y - uTime * movementSpeed) / cycle);
    float f = phase * float(count);
    int i = int(f) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(f));
  }
  return true;
}

void main() {
  ivec2 tc = ivec2(floor(vWorldPos));

  if (tc.x < 0 || tc.y < 0 || tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y))
    discard;

  uint ghostRailType =
    uHasGhost > 0.5 ? texelFetch(uGhostRailTex, tc, 0).r : 0u;
  vec2 f = fract(vWorldPos);

  // SovNation: rails show for the country the cursor is on, faintly for the
  // local player, and everywhere only while placing a building.
  uint railOwner = texelFetch(uTileTex, tc, 0).r & uint(OWNER_MASK);
  float reveal = uRevealAll > 0.5
    ? 1.0
    : railOwner != 0u && railOwner == uint(uHoverOwner + 0.5)
      ? 1.0
      : railOwner != 0u && railOwner == uint(uLocalPlayerID)
        ? uRestAlpha
        : 0.0;
  // Most pixels stop here, after a single look at who owns the land.
  if (reveal <= 0.0 && ghostRailType == 0u) discard;
  uint railType = texelFetch(uRailroadTex, tc, 0).r;

  bool detailMode = uZoom >= uRailDetailZoom;

  // Compute coverage for real and ghost rails. In line mode, real coverage is
  // accumulated from the 3x3 neighborhood below so thick lines can spill into
  // neighboring tiles.
  float realCov = detailMode ? railDetailCoverage(railType, f) : 0.0;
  // Ghost only renders where there is no real rail (values 1-6 = ghost path)
  // Value 7 = highlight marker (existing rail turns green)
  float ghostCov = (ghostRailType >= 1u && ghostRailType <= 6u && railType == 0u)
    ? (detailMode ? railDetailCoverage(ghostRailType, f) : railLineCoverage(ghostRailType, f))
    : 0.0;
  bool highlighted = (ghostRailType == 7u && railType != 0u);

  // --- 3x3 neighborhood: bridges (both modes) + line coverage (line mode) ---
  bool hitBridge = false;
  ivec2 fp = ivec2(floor(vWorldPos * 2.0)); // fragment pos in game's 2x-pixel grid

  for (int dy = -1; dy <= 1; dy++) {
    for (int dx = -1; dx <= 1; dx++) {
      ivec2 ntc = tc + ivec2(dx, dy);
      if (ntc.x < 0 || ntc.y < 0 || ntc.x >= int(uMapSize.x) || ntc.y >= int(uMapSize.y))
        continue;
      uint nRail = texelFetch(uRailroadTex, ntc, 0).r;
      if (nRail == 0u) continue;
      if (!detailMode) {
        realCov = max(realCov, railLineCoverage(nRail, vWorldPos - vec2(ntc)));
      }
      if (hitBridge) continue;
      uint nTerr = texelFetch(uTerrainTex, ntc, 0).r;
      if ((nTerr & 0x80u) != 0u) continue; // land tile, no bridge
      ivec2 lp = fp - ntc * 2;
      if (isBridgePixel(nRail, lp)) hitBridge = true;
    }
  }

  bool hitRail = (realCov * uRailAlpha > 0.001);
  bool hitGhost = (ghostCov * uRailAlpha > 0.001);

  if (!hitBridge && !hitRail && !hitGhost) discard;

  // --- Color output ---
  vec3 bridgeColor = vec3(0.773, 0.271, 0.282);

  if (hitRail) {
    float railAlpha = uRailAlpha * realCov;
    float shown = highlighted ? 1.0 : reveal;
    uint tileRaw = texelFetch(uTileTex, tc, 0).r;
    uint owner = tileRaw & uint(OWNER_MASK);
    // Local rails use uLocalRailColor (white, or black over light territory)
    // instead of the palette border row.
    vec3 railColor = owner == 0u
      ? vec3(0.75)
      : (owner == uint(uLocalPlayerID)
        ? uLocalRailColor
        : texture(uPalette, vec2((float(owner) + 0.5) / float(PALETTE_SIZE), 0.75)).rgb);
    // railroad cosmetic: rails are colored by the tile owner, so the owner's
    // railroad effect (raw catalog colors, like trails) replaces that color —
    // including the local player's white/black rail color. Like the
    // structures effect it shows while the owner's territory is hovered, and
    // always for the local player (touch devices never hover, and buyers
    // should see what they paid for).
    vec3 effectRGB;
    if (owner != 0u &&
        (owner == uint(uLocalPlayerID) || owner == uint(uHoverOwner + 0.5)) &&
        railroadEffectColor(int(owner), effectRGB)) {
      railColor = effectRGB;
    }
    // Overlapping railroad highlight — green tint
    if (highlighted) railColor = vec3(0.2, 0.85, 0.3);
    if (hitBridge) {
      fragColor = vec4(mix(bridgeColor, railColor, railAlpha), uRailFade * shown);
    } else {
      fragColor = vec4(railColor, railAlpha * uRailFade * shown);
    }
  } else if (hitGhost) {
    float ghostAlpha = uRailAlpha * ghostCov * 0.5;
    vec3 ghostColor = uGhostOwnerID <= 0.0
      ? vec3(0.75)
      : (uGhostOwnerID == uLocalPlayerID
        ? uLocalRailColor
        : texture(uPalette, vec2((uGhostOwnerID + 0.5) / float(PALETTE_SIZE), 0.75)).rgb);
    fragColor = vec4(ghostColor, ghostAlpha * uRailFade);
  } else {
    fragColor = vec4(bridgeColor, uRailFade * reveal);
  }
}
`,An=class{constructor(e,t){this.gl=e,this.chunks=t,this.count=0,this.version=-1,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.corners=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.corners),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.rects=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.rects),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,0,0),e.vertexAttribDivisor(1,1),e.bindVertexArray(null)}prepare(){if(this.version!==this.chunks.version){this.version=this.chunks.version;let e=new Float32Array(this.chunks.rects());if(this.count=e.length/4,this.count>0){let t=this.gl;t.bindBuffer(t.ARRAY_BUFFER,this.rects),t.bufferData(t.ARRAY_BUFFER,e,t.DYNAMIC_DRAW)}}return this.count>0}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLES,0,6,this.count)}dispose(){let e=this.gl;e.deleteVertexArray(this.vao),e.deleteBuffer(this.corners),e.deleteBuffer(this.rects)}},U=5,jn=class{constructor(e,t,n=0){this.mapW=e,this.mapH=t,this.margin=n,this.version=0,this.across=Math.ceil(e/32),this.down=Math.ceil(t/32),this.held=new Uint8Array(this.across*this.down)}mark(e,t){let n=this.margin,r=Math.min(this.mapW-1,e+n)>>U,i=Math.min(this.mapH-1,t+n)>>U;for(let a=Math.max(0,t-n)>>U;a<=i;a++)for(let t=Math.max(0,e-n)>>U;t<=r;t++){let e=a*this.across+t;this.held[e]!==1&&(this.held[e]=1,this.version++)}}markAll(){this.held.fill(1),this.version++}readRows(e,t=0,n=this.mapH-1){let{mapW:r,mapH:i,margin:a,across:o,held:s}=this,c=Math.max(0,t-a)>>U,l=Math.min(i-1,n+a)>>U;if(l<c)return;let u=new Uint8Array((l-c+1)*o),d=Math.max(0,(c<<U)-a),f=Math.min(i-1,(l+1<<U)-1+a);for(let t=d;t<=f;t++){let n=t*r,i=Math.max(c,Math.max(0,t-a)>>U),s=Math.min(l,t+a>>U);for(let t=0;t<r;t++){if(e[n+t]===0)continue;let l=Math.min(r-1,t+a)>>U;for(let e=i;e<=s;e++)for(let n=Math.max(0,t-a)>>U;n<=l;n++)u[(e-c)*o+n]=1}}s.set(u,c*o),this.version++}prune(e){for(let t=0;t<this.held.length;t++)this.held[t]===1&&this.isEmpty(e,t)&&(this.held[t]=0,this.version++)}isEmpty(e,t){let{mapW:n,mapH:r,margin:i,across:a}=this,o=t%a,s=(t-o)/a,c=Math.max(0,(o<<U)-i),l=Math.min(n,(o+1<<U)+i),u=Math.min(r,(s+1<<U)+i);for(let t=Math.max(0,(s<<U)-i);t<u;t++){let r=t*n;for(let t=r+c;t<r+l;t++)if(e[t]!==0)return!1}return!0}rects(){let e=[];for(let t=0;t<this.down;t++)for(let n=0;n<this.across;n++){if(this.held[t*this.across+n]===0)continue;let r=n;for(;n+1<this.across&&this.held[t*this.across+n+1]===1;)n++;e.push(r<<U,t<<U,Math.min(this.mapW,n+1<<U),Math.min(this.mapH,t+1<<U))}return e}},W=0,Mn=1,Nn=2,Pn=3,Fn=4,In=5;function Ln(e,t,n){let r=t%n-e%n,i=(t-t%n)/n-(e-e%n)/n;return r===0?W:i===0?Mn:W}function Rn(e,t,n,r){let i=e%r,a=(e-i)/r,o=t%r,s=(t-o)/r,c=n%r,l=(n-c)/r,u=o-i,d=s-a,f=c-o,p=l-s;if(u===f&&d===p)return u===0?W:Mn;if(u===0&&f!==0||u!==0&&f===0){if(u===0&&f===1&&d===-1)return In;if(u===0&&f===-1&&d===-1)return Fn;if(u===0&&f===1&&d===1)return Pn;if(u===0&&f===-1&&d===1||u===1&&f===0&&p===-1)return Nn;if(u===-1&&f===0&&p===-1)return Pn;if(u===1&&f===0&&p===1)return Fn;if(u===-1&&f===0&&p===1)return In}return W}var zn=class{constructor(e,t,n,r,i,a,o,s){this.gl=e,this.revealAll=!1,this.liveRailroadRef=null,this.railroadDirty=!1,this.railRowMin=1/0,this.railRowMax=-1,this.ghostChunksDirty=!1,this.ghostTiles=new Map,this.dirtyMinX=1/0,this.dirtyMinY=1/0,this.dirtyMaxX=-1/0,this.dirtyMaxY=-1/0,this.ghostOwnerID=0,this.lastGhostRailPaths=null,this.lastOverlappingRailroads=null,this.localPlayerID=0,this.localRailColor=[.75,.75,.75],this.hoverOwner=0,this.ownsTerrainTex=!0,this.startTime=performance.now(),this.mapW=t,this.mapH=n,this.tileTex=r,this.paletteTex=i,this.effectTex=a,this.settings=s,this.ghostRailData=new Uint8Array(t*n),this.program=N(e,On,F(kn,{PALETTE_SIZE:j(),RAILROAD_EFFECT_ROW_BASE:40,...g}),`RailroadPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uRailDetailZoom=e.getUniformLocation(this.program,`uRailDetailZoom`),this.uRailAlpha=e.getUniformLocation(this.program,`uRailAlpha`),this.uRailFade=e.getUniformLocation(this.program,`uRailFade`),this.uRailThickness=e.getUniformLocation(this.program,`uRailThickness`),this.uGhostOwnerID=e.getUniformLocation(this.program,`uGhostOwnerID`),this.uLocalPlayerID=e.getUniformLocation(this.program,`uLocalPlayerID`),this.uLocalRailColor=e.getUniformLocation(this.program,`uLocalRailColor`),this.uHoverOwner=e.getUniformLocation(this.program,`uHoverOwner`),this.uRevealAll=e.getUniformLocation(this.program,`uRevealAll`),this.uRestAlpha=e.getUniformLocation(this.program,`uRestAlpha`),this.uHasGhost=e.getUniformLocation(this.program,`uHasGhost`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uRailroadTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),1),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),2),e.uniform1i(e.getUniformLocation(this.program,`uTerrainTex`),3),e.uniform1i(e.getUniformLocation(this.program,`uGhostRailTex`),4),e.uniform1i(e.getUniformLocation(this.program,`uEffect`),5),e.uniform1f(this.uGhostOwnerID,0),o instanceof Uint8Array?(this.terrainTex=P(e,{width:t,height:n,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:o,filter:e.NEAREST}),this.ownsTerrainTex=!0):(this.terrainTex=o,this.ownsTerrainTex=!1),this.railroadTex=P(e,{width:t,height:n,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.ghostRailTex=P(e,{width:t,height:n,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.chunks=new jn(t,n,1),this.quads=new An(e,this.chunks)}uploadRailroadState(e,t=0,n=this.mapH-1){let r=this.liveRailroadRef===e;this.liveRailroadRef=e,this.railroadDirty=!0,this.railRowMin=Math.min(this.railRowMin,r?t:0),this.railRowMax=Math.max(this.railRowMax,r?n:this.mapH-1)}setLocalPlayer(e){this.localPlayerID=e}setLocalRailColor(e,t,n){this.localRailColor=[e,t,n]}setHighlightOwner(e){this.hoverOwner=e}applyTerrainRects(e,t){if(e.length===0)return;let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.terrainTex),n.pixelStorei(n.UNPACK_ALIGNMENT,1);let r=0;for(let i of e)n.texSubImage2D(n.TEXTURE_2D,0,i.x,i.y,i.w,i.h,n.RED_INTEGER,n.UNSIGNED_BYTE,t,r),r+=i.w*i.h}updateGhostPreview(e){if(e!==null&&e.ghostRailPaths===this.lastGhostRailPaths&&e.overlappingRailroads===this.lastOverlappingRailroads){this.ghostOwnerID=e.ownerID;return}if(e===null&&this.lastGhostRailPaths===null&&this.lastOverlappingRailroads===null){this.ghostOwnerID=0;return}let t=new Map;if(e){let n=this.mapW*this.mapH;for(let r of e.ghostRailPaths){if(r.length===0)continue;let e=this.computePathOrientations(r);for(let r of e)r.ref>=0&&r.ref<n&&t.set(r.ref,r.type+1)}for(let r of e.overlappingRailroads)r>=0&&r<n&&t.set(r,7);this.ghostOwnerID=e.ownerID,this.lastGhostRailPaths=e.ghostRailPaths,this.lastOverlappingRailroads=e.overlappingRailroads}else this.ghostOwnerID=0,this.lastGhostRailPaths=null,this.lastOverlappingRailroads=null;for(let e of this.ghostTiles.keys())if(!t.has(e)){this.ghostRailData[e]=0;let t=e%this.mapW,n=(e-t)/this.mapW;this.dirtyMinX=Math.min(this.dirtyMinX,t),this.dirtyMaxX=Math.max(this.dirtyMaxX,t),this.dirtyMinY=Math.min(this.dirtyMinY,n),this.dirtyMaxY=Math.max(this.dirtyMaxY,n)}for(let[e,n]of t)if(this.ghostTiles.get(e)!==n){this.ghostRailData[e]=n;let t=e%this.mapW,r=(e-t)/this.mapW;this.dirtyMinX=Math.min(this.dirtyMinX,t),this.dirtyMaxX=Math.max(this.dirtyMaxX,t),this.dirtyMinY=Math.min(this.dirtyMinY,r),this.dirtyMaxY=Math.max(this.dirtyMaxY,r)}this.ghostTiles=t,this.ghostChunksDirty=!0}setRevealAll(e){this.revealAll=e}draw(e,t){let n=this.gl,r=this.settings.railroad;this.flushGhostOps();let i=Math.max(r.railFadeRange,0),a=r.railMinZoom-i,o=i<=0?+(t>=r.railMinZoom):Math.min(1,Math.max(0,(t-a)/i));o<=0||(this.flushRailroads(),this.quads.prepare()&&(n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform2f(this.uMapSize,this.mapW,this.mapH),n.uniform1f(this.uZoom,t),n.uniform1f(this.uTime,(performance.now()-this.startTime)/1e3),n.uniform1f(this.uRailDetailZoom,r.railDetailZoom),n.uniform1f(this.uRailAlpha,r.railAlpha),n.uniform1f(this.uRailFade,o),n.uniform1f(this.uRailThickness,r.railThickness),n.uniform1f(this.uGhostOwnerID,this.ghostOwnerID),n.uniform1f(this.uLocalPlayerID,this.localPlayerID),n.uniform1f(this.uHoverOwner,this.hoverOwner),n.uniform1f(this.uRevealAll,+!!this.revealAll),n.uniform1f(this.uRestAlpha,r.railRestAlpha),n.uniform1f(this.uHasGhost,+(this.ghostTiles.size>0)),n.uniform3f(this.uLocalRailColor,this.localRailColor[0],this.localRailColor[1],this.localRailColor[2]),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.railroadTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.tileTex),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,this.paletteTex),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,this.terrainTex),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,this.ghostRailTex),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,this.effectTex),this.quads.draw(),n.activeTexture(n.TEXTURE0)))}flushRailroads(){let e=this.liveRailroadRef;if(this.railroadDirty&&e!==null){let t=Math.max(0,this.railRowMin),n=Math.min(this.mapH-1,this.railRowMax)-t+1;if(n>0){let r=this.gl;r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.railroadTex),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texSubImage2D(r.TEXTURE_2D,0,0,t,this.mapW,n,r.RED_INTEGER,r.UNSIGNED_BYTE,e,t*this.mapW),this.chunks.readRows(e,t,t+n-1),this.ghostChunksDirty=!0}this.railroadDirty=!1,this.railRowMin=1/0,this.railRowMax=-1}if(this.ghostChunksDirty){this.ghostChunksDirty=!1,this.ghostTiles.size===0&&e!==null&&this.chunks.prune(e);for(let e of this.ghostTiles.keys()){let t=e%this.mapW;this.chunks.mark(t,(e-t)/this.mapW)}}}flushGhostOps(){if(this.dirtyMinX<=this.dirtyMaxX){let e=this.dirtyMaxX-this.dirtyMinX+1,t=this.dirtyMaxY-this.dirtyMinY+1,n=this.dirtyMinY*this.mapW+this.dirtyMinX,r=this.gl;r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,this.ghostRailTex),r.pixelStorei(r.UNPACK_ROW_LENGTH,this.mapW),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texSubImage2D(r.TEXTURE_2D,0,this.dirtyMinX,this.dirtyMinY,e,t,r.RED_INTEGER,r.UNSIGNED_BYTE,this.ghostRailData,n),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.activeTexture(r.TEXTURE0),this.dirtyMinX=1/0,this.dirtyMaxX=-1/0,this.dirtyMinY=1/0,this.dirtyMaxY=-1/0}}computePathOrientations(e){if(e.length===0)return[];if(e.length===1)return[{ref:e[0],type:W}];let t=this.mapW,n=[];n.push({ref:e[0],type:Ln(e[0],e[1],t)});for(let r=1;r<e.length-1;r++)n.push({ref:e[r],type:Rn(e[r-1],e[r],e[r+1],t)});let r=e.length-1;return n.push({ref:e[r],type:Ln(e[r],e[r-1],t)}),n}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.railroadTex),e.deleteTexture(this.ghostRailTex),this.ownsTerrainTex&&e.deleteTexture(this.terrainTex),this.quads.dispose()}},G=1024,Bn=class{constructor(e,t,n){if(this.layers=new Map,this.disposed=!1,this.canvas=null,this.ctx=null,this.gl=e,this.onLayerReady=n,t.length===0){this.tex=this.makeTex(1,1,1);return}this.tex=this.makeTex(G,G,t.length),t.forEach((e,t)=>{this.layers.set(e,t),this.load(e,t)})}get texture(){return this.tex}getLayer(e){return this.layers.get(e)??-1}load(e,t){let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>{this.disposed||this.uploadImage(n,t)&&this.onLayerReady(e,t)},n.onerror=()=>{console.warn(`Skin image failed to load:`,e)},n.src=e}uploadImage(e,t){if(!this.ctx&&(this.canvas=document.createElement(`canvas`),this.canvas.width=this.canvas.height=G,this.ctx=this.canvas.getContext(`2d`,{willReadFrequently:!1}),!this.ctx))return this.canvas=null,!1;this.ctx.clearRect(0,0,G,G);let n=Math.min(1,G/e.naturalWidth,G/e.naturalHeight),r=e.naturalWidth*n|0,i=e.naturalHeight*n|0,a=(G-r)/2|0,o=(G-i)/2|0;this.ctx.drawImage(e,a,o,r,i);let s=this.gl;return s.bindTexture(s.TEXTURE_2D_ARRAY,this.tex),s.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,t,G,G,1,s.RGBA,s.UNSIGNED_BYTE,this.canvas),s.generateMipmap(s.TEXTURE_2D_ARRAY),!0}makeTex(e,t,n){let r=this.gl,i=r.createTexture();return r.bindTexture(r.TEXTURE_2D_ARRAY,i),r.texStorage3D(r.TEXTURE_2D_ARRAY,Vn(e,t),r.RGBA8,e,t,n),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),i}dispose(){this.disposed=!0,this.gl.deleteTexture(this.tex),this.layers.clear(),this.canvas=this.ctx=null}};function Vn(e,t){return Math.floor(Math.log2(Math.max(e,t)))+1}var Hn=`#version 300 es
precision highp float;

// Composite the reduced-resolution spiral halo buffer over the scene. The
// buffer holds premultiplied color; the composite blends ADDITIVELY
// (ONE, ONE) so the halo reads as emitted light, and bilinear upsampling
// keeps it soft. The sharp core ribbons draw above this at full resolution.

uniform sampler2D uTex;

in vec2 vUV;
out vec4 fragColor;

void main() {
  fragColor = texture(uTex, vUV);
}
`,Un=`#version 300 es
precision highp float;

// Spiral ribbon shading — a 3D vortex projected onto the map. Spin the helix
// angle with time and derive color (position around the circumference →
// palette, cross-faded) plus a depth cue (cos: segments facing the viewer
// bright, receding ones dark).
//
// Drawn twice per strand (see SpiralRibbonPass) for a glow look — a sharp
// bright core over a soft halo:
//   uCorePass 1: the core ribbon, full resolution, straight alpha into the
//     scene; facing segments get a white-hot center (neon-tube look).
//   uCorePass 0: the halo only, into the reduced-resolution buffer
//     (premultiplied); it is bilinearly upsampled and composited
//     ADDITIVELY over the scene, so it reads as emitted light.

uniform float uTime;       // seconds
uniform float uRotSpeed;   // vortex spin, radians/sec
uniform float uTrailAlpha;
uniform int uColorCount;   // 1..MAX_TRAIL_COLORS colors
uniform vec3 uColors[8];   // palette, wrapped once around the circumference
uniform int uCorePass;     // 1 = full-res core, 0 = low-res glow halo

in float vTheta;
in float vLateral;
out vec4 fragColor;

const float TAU = 6.28318530718;

// Core ribbon profile: opaque within RIB_IN of the strand centerline,
// fading out by RIB_OUT (half-width in tiles). The smoothstep edge doubles
// as anti-aliasing at full resolution.
const float RIB_IN = 0.55;
const float RIB_OUT = 1.0;
// Halo: quadratic falloff to GLOW_OUT tiles with GLOW_STRENGTH peak alpha.
// Composited additively, so crossings and the vortex interior brighten.
const float GLOW_OUT = 3.0;
const float GLOW_STRENGTH = 0.4;
// Core brightness: alpha boost over the plain-trail alpha (a glow's core
// reads as a light source, not a translucent breadcrumb).
const float CORE_ALPHA_BOOST = 1.5;

void main() {
  float d = abs(vLateral);
  float theta = vTheta - uTime * uRotSpeed;
  float f = fract(theta / TAU) * float(uColorCount);
  int i = int(f) % uColorCount;
  int j = (i + 1) % uColorCount;
  float depth = 0.5 + 0.5 * cos(theta);
  vec3 base = mix(uColors[i], uColors[j], fract(f)) * mix(0.55, 1.1, depth);

  if (uCorePass == 1) {
    float core = 1.0 - smoothstep(RIB_IN, RIB_OUT, d);
    if (core <= 0.003) discard;
    // White-hot center, strongest on segments facing the viewer.
    float hot = (1.0 - smoothstep(0.0, RIB_IN, d)) * mix(0.15, 0.55, depth);
    vec3 color = mix(base, vec3(1.0), hot);
    float a = min(uTrailAlpha * CORE_ALPHA_BOOST, 1.0) * core;
    fragColor = vec4(color, a); // straight alpha — scene default blending
  } else {
    float glowFall = 1.0 - smoothstep(0.0, GLOW_OUT, d);
    float glow = GLOW_STRENGTH * glowFall * glowFall;
    if (glow <= 0.003) discard;
    float a = uTrailAlpha * glow;
    fragColor = vec4(base * a, a); // premultiplied — halo buffer
  }
}
`,Wn=`#version 300 es
precision highp float;

// Spiral ribbon strip — one strand of a spiral nuke trail. Vertices are
// centerline samples expanded to a fixed-width strip (aSide = ±1); this
// shader swings each sample sideways along its perpendicular by the helix
// offset, so the strip follows the strand. Amplitude ramps 0 → uRadius over
// one pitch behind the head (the cone that converges into the missile) —
// evaluated here from uHeadDist so appended vertices never need rewriting.

layout(location = 0) in vec2 aCenter; // centerline sample (world tiles)
layout(location = 1) in vec2 aPerp;   // unit perpendicular of the path there
layout(location = 2) in float aDist;  // cumulative centerline distance
layout(location = 3) in float aSide;  // ±1 — which edge of the strip

uniform mat3 uCamera;
uniform float uHeadDist;  // cumulative distance at the nuke's head
uniform float uConeLen;   // cone length = one helix pitch, tiles
uniform float uRadius;    // helix amplitude, tiles
uniform float uTwist;     // helix phase advance, radians per tile
uniform float uPhase0;    // this strand's phase offset around the axis
uniform float uHalfWidth; // strip half-width, tiles (covers core + glow)

out float vTheta;   // helix angle at this point (un-spun)
out float vLateral; // signed distance from the strand centerline, tiles

const float HALF_PI = 1.57079632679;

void main() {
  float behind = clamp((uHeadDist - aDist) / uConeLen, 0.0, 1.0);
  float amp = uRadius * sin(HALF_PI * behind);
  float theta = aDist * uTwist + uPhase0;
  float off = amp * sin(theta);

  // Strand tangent = centerline direction + lateral swing rate, so the strip
  // stays perpendicular to the strand even on steep swings and in the cone.
  // d(amp)/d(dist) via behind' = -1/uConeLen inside the cone, 0 past it.
  float ampDeriv = behind < 1.0
      ? -uRadius * HALF_PI * cos(HALF_PI * behind) / uConeLen
      : 0.0;
  float offDeriv = ampDeriv * sin(theta) + amp * uTwist * cos(theta);
  // aPerp = (-dirY, dirX), so the centerline direction is (aPerp.y, -aPerp.x).
  vec2 dir = vec2(aPerp.y, -aPerp.x);
  vec2 tangent = dir + aPerp * offDeriv; // never zero: |dir|=1, aPerp ⊥ dir
  vec2 n = normalize(vec2(-tangent.y, tangent.x));

  vec2 world = aCenter + aPerp * off + n * (aSide * uHalfWidth);
  vec3 clip = uCamera * vec3(world, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vTheta = theta;
  vLateral = aSide * uHalfWidth;
}
`,K=6,Gn=1.2,Kn=3.2,qn=2*Math.PI,Jn=class{constructor(e,t){this.fbo=null,this.fboTex=null,this.fboW=0,this.fboH=0,this.ribbons=[],this.buffers=new Map,this.vertScratch=new Float32Array(512*2*K),this.colorScratch=new Float32Array(24),this.startTime=performance.now(),this.gl=e,this.settings=t,this.program=N(e,Wn,Un,`SpiralRibbonPass.program`);let n=t=>e.getUniformLocation(this.program,t);this.uCamera=n(`uCamera`),this.uHeadDist=n(`uHeadDist`),this.uConeLen=n(`uConeLen`),this.uRadius=n(`uRadius`),this.uTwist=n(`uTwist`),this.uPhase0=n(`uPhase0`),this.uHalfWidth=n(`uHalfWidth`),this.uTime=n(`uTime`),this.uRotSpeed=n(`uRotSpeed`),this.uTrailAlpha=n(`uTrailAlpha`),this.uColorCount=n(`uColorCount`),this.uColors=n(`uColors`),this.uCorePass=n(`uCorePass`),this.compositeProgram=N(e,un,Hn,`SpiralRibbonPass.compositeProgram`),e.useProgram(this.compositeProgram),e.uniform1i(e.getUniformLocation(this.compositeProgram,`uTex`),0),this.fsQuadVao=e.createVertexArray(),e.bindVertexArray(this.fsQuadVao);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}updateRibbons(e){this.ribbons=e;let t=new Set;for(let n of e)t.add(n.id),this.uploadRibbon(n);for(let[e,n]of this.buffers)t.has(e)||(this.gl.deleteVertexArray(n.vao),this.gl.deleteBuffer(n.vbo),this.buffers.delete(e))}uploadRibbon(e){let t=this.gl,n=this.buffers.get(e.id);if(!n){let r=t.createBuffer(),i=t.createVertexArray();t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,r);let a=K*4;t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,a,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,a,8),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,a,16),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,1,t.FLOAT,!1,a,20),t.bindVertexArray(null),n={vao:i,vbo:r,capacityVerts:0,uploadedSamples:0},this.buffers.set(e.id,n)}if(e.sampleCount<=n.uploadedSamples)return;let r=e.sampleCount*2;if(t.bindBuffer(t.ARRAY_BUFFER,n.vbo),r>n.capacityVerts){let e=Math.max(n.capacityVerts,512);for(;e<r;)e*=2;t.bufferData(t.ARRAY_BUFFER,e*K*4,t.DYNAMIC_DRAW),n.capacityVerts=e,n.uploadedSamples=0}let i=n.uploadedSamples,a=e.sampleCount-i,o=this.expandSamples(e.samples,i,a);t.bufferSubData(t.ARRAY_BUFFER,i*2*K*4,o),n.uploadedSamples=e.sampleCount}expandSamples(e,t,n){let r=n*2*K;if(this.vertScratch.length<r){let e=this.vertScratch.length;for(;e<r;)e*=2;this.vertScratch=new Float32Array(e)}let i=this.vertScratch,a=0;for(let r=0;r<n;r++){let n=(t+r)*5;for(let t=-1;t<=1;t+=2)i[a++]=e[n],i[a++]=e[n+1],i[a++]=e[n+2],i[a++]=e[n+3],i[a++]=e[n+4],i[a++]=t}return i.subarray(0,r)}draw(e){let t=!1;for(let e of this.ribbons)if(e.sampleCount>=2){t=!0;break}t&&(this.renderBuffer(e),this.composite(),this.drawCores(e))}ensureTarget(e,t){if(this.fbo!==null&&e===this.fboW&&t===this.fboH)return;let n=this.gl;this.fboTex===null&&(this.fboTex=n.createTexture(),this.fbo=n.createFramebuffer()),n.bindTexture(n.TEXTURE_2D,this.fboTex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,this.fbo),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.fboTex,0),n.bindFramebuffer(n.FRAMEBUFFER,null),this.fboW=e,this.fboH=t}renderBuffer(e){let t=this.gl,n=this.settings.mapOverlay.spiralResolutionScale,r=Math.max(1,Math.round(t.drawingBufferWidth*n)),i=Math.max(1,Math.round(t.drawingBufferHeight*n));this.ensureTarget(r,i);let a=t.getParameter(t.FRAMEBUFFER_BINDING),o=t.getParameter(t.VIEWPORT);t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,r,i),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.drawStrips(e,0,Kn),t.bindFramebuffer(t.FRAMEBUFFER,a),t.viewport(o[0],o[1],o[2],o[3]),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA)}drawStrips(e,t,n){let r=this.gl;r.useProgram(this.program),r.uniformMatrix3fv(this.uCamera,!1,e),r.uniform1i(this.uCorePass,t),r.uniform1f(this.uHalfWidth,n),r.uniform1f(this.uTime,(performance.now()-this.startTime)/1e3),r.uniform1f(this.uTrailAlpha,this.settings.mapOverlay.trailAlpha);for(let e of this.ribbons){if(e.sampleCount<2)continue;let t=this.buffers.get(e.id);if(!t)continue;r.uniform1f(this.uHeadDist,e.headDist),r.uniform1f(this.uConeLen,qn/e.twist),r.uniform1f(this.uRadius,e.radius),r.uniform1f(this.uTwist,e.twist),r.uniform1f(this.uRotSpeed,e.rotationSpeed);let n=Math.min(e.colors.length,8);for(let t=0;t<n;t++)this.colorScratch[t*3]=e.colors[t][0],this.colorScratch[t*3+1]=e.colors[t][1],this.colorScratch[t*3+2]=e.colors[t][2];r.uniform1i(this.uColorCount,n),r.uniform3fv(this.uColors,this.colorScratch),r.bindVertexArray(t.vao);let i=Math.min(e.sampleCount,t.uploadedSamples)*2;for(let t=0;t<e.strands;t++)r.uniform1f(this.uPhase0,t*qn/e.strands),r.drawArrays(r.TRIANGLE_STRIP,0,i)}}composite(){let e=this.gl;e.useProgram(this.compositeProgram),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.fboTex),e.blendFunc(e.ONE,e.ONE),e.bindVertexArray(this.fsQuadVao),e.drawArrays(e.TRIANGLES,0,6),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA)}drawCores(e){this.drawStrips(e,1,Gn)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteProgram(this.compositeProgram),e.deleteVertexArray(this.fsQuadVao);for(let t of this.buffers.values())e.deleteVertexArray(t.vao),e.deleteBuffer(t.vbo);this.buffers.clear(),this.fbo&&e.deleteFramebuffer(this.fbo),this.fboTex&&e.deleteTexture(this.fboTex)}},Yn=`#version 300 es
precision highp float;

uniform sampler2D uPalette;
uniform sampler2D uAtlas;
uniform sampler2D uAffiliation;   // 256×2 RGBA8 — row 1 = unit affiliation
uniform sampler2D uEffect;        // RGBA32F — shared effect palette, keyed by
                                  //   ownerID. The structures block starts at row
                                  //   STRUCT_EFFECT_ROW_BASE; same layout as
                                  //   trail.frag.glsl (row r = color r's rgb;
                                  //   row 0.a = count, 1.a = styleId,
                                  //   2.a = scalar0, 3.a = scalar1)
uniform float uTime;              // seconds, for animated effect styles
uniform float uHoverOwner;        // smallID of the hovered territory's owner
                                  //   (0 = none) — gates the structures effect
uniform float uDotsThreshold;
uniform float uGhostAlpha;       // 1.0 = normal, <1.0 = ghost transparency
uniform vec3  uOutlineColor;     // ghost outline color (vec3(0) = no outline)
uniform int   uAltView;
uniform int   uHighlightMask;   // bitmask of atlas columns to highlight (0 = off)
uniform float uHighlightOutlineW; // outline width for highlighted structures
uniform float uHighlightDimAlpha; // alpha multiplier for non-highlighted structures
uniform float uFillDarken;      // HSV value multiplier on icon fill
uniform float uBorderDarken;    // HSV value multiplier on icon border
uniform float uIconAlpha;       // global multiplier on final icon alpha
uniform vec3  uIconColor;       // color of the inner icon glyph (was white)
uniform float uIconDarken;      // >0: glyph = darkened player color instead of uIconColor
uniform float uLocalPlayerID;

in vec2  vLocalPos;
in vec2  vAtlasUV;
flat in float vOwnerID;
flat in float vUnderConstruction;
flat in float vMarkedForDeletion;
flat in float vZoom;
flat in float vAtlasIdx;
flat in float vShapeScale;

out vec4 fragColor;

vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

vec3 hsv2rgb(vec3 c) {
  vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}

vec3 darken(vec3 rgb, float vScale) {
  vec3 hsv = rgb2hsv(rgb);
  hsv.z *= vScale;
  return hsv2rgb(hsv);
}

// The owner's structures cosmetic color, if equipped. Reads the structures
// block of the shared effect palette; the gradient/transition math mirrors
// trail.frag.glsl so the same catalog attributes look identical on both.
// Returns false when the owner has no structures effect (count 0).
bool structuresEffectColor(int owner, out vec3 color) {
  const int rowBase = STRUCT_EFFECT_ROW_BASE;
  int count = int(texelFetch(uEffect, ivec2(owner, rowBase), 0).a + 0.5);
  if (count <= 0) return false;
  if (count == 1) {
    // Single color — flat recolor.
    color = texelFetch(uEffect, ivec2(owner, rowBase), 0).rgb;
  } else if (int(texelFetch(uEffect, ivec2(owner, rowBase + 1), 0).a + 0.5) == 1) {
    // transition — one color at a time, cross-fading through the list.
    // frequency = color changes per second.
    float frequency = texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a;
    float t = uTime * frequency;
    int i = int(t) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(t));
  } else {
    // gradient — the palette spans the icon's diagonal once, so the whole
    // gradient is visible across the shape (world-space banding like the
    // trail's would put the entire icon inside one band and read as a flat
    // color). It scrolls along the diagonal at the trail-equivalent pace:
    // one full slide every colorSize · count / movementSpeed seconds,
    // so both knobs keep their trail timing semantics.
    float colorSize = max(texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a, 0.001);
    float movementSpeed = texelFetch(uEffect, ivec2(owner, rowBase + 3), 0).a;
    float dn = (vLocalPos.x + vLocalPos.y) * 0.5; // icon diagonal, -0.5..0.5
    float phase =
      fract(dn - uTime * movementSpeed / (colorSize * float(count)));
    float f = phase * float(count);
    int i = int(f) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(f));
  }
  return true;
}

#define PI 3.14159265

// Signed distance to regular polygon edge.
// R = circumradius (center-to-vertex), n = sides, rot = rotation in radians.
// Returns negative inside, positive outside.
float sdPolygon(vec2 p, float R, float n, float rot) {
  float an = PI / n;
  float a = atan(p.y, p.x) - rot;
  a = mod(a + an, 2.0 * an) - an;
  return length(p) * cos(a) - R * cos(an);
}

// Per-structure-type shape SDF.
// Atlas indices: 0=City, 1=Port, 2=Factory, 3=DefensePost, 4=SAM, 5=Silo,
// 6=Airport, 7=Farm, 8=Coastal battery, 9..17=resource sites.
float shapeSDF(vec2 p, float R) {
  if (vAtlasIdx > 8.5)
    return sdPolygon(p, R * 1.05, 4.0, PI * 0.25); // Resource site → diamond
  if (vAtlasIdx > 7.5)
    return sdPolygon(p, R, 6.0, 0.0);          // Coastal battery → hexagon (pointy)
  if (vAtlasIdx > 6.5)
    return sdPolygon(p, R, 5.0, -PI * 0.5);    // Farm → pentagon (vertex down)
  if (vAtlasIdx > 5.5)
    return sdPolygon(p, R, 7.0, PI * 0.5);     // Airport → heptagon
  if (vAtlasIdx < 0.5)
    return length(p) - R;                     // City → circle
  if (vAtlasIdx < 1.5)
    return sdPolygon(p, R, 5.0, PI * 0.5);    // Port → pentagon (vertex up)
  if (vAtlasIdx < 2.5)
    return sdPolygon(p, R, 6.0, PI / 6.0);    // Factory → hexagon (flat top)
  if (vAtlasIdx < 3.5)
    return sdPolygon(p, R, 8.0, 0.0);         // Defense Post → octagon (flat top)
  if (vAtlasIdx < 4.5)
    return sdPolygon(p, R, 4.0, 0.0);         // SAM Launcher → square (flat sides)
  return sdPolygon(p, R, 3.0, PI * 0.5);      // Missile Silo → triangle (vertex up)
}

void main() {
  float dist = length(vLocalPos);
  float radius = 0.45;
  float borderWidth = 0.06 / vShapeScale;

  float sdf = shapeSDF(vLocalPos, radius);
  float fw = fwidth(dist);

  // When highlight is active, expand the region to include the outer outline band.
  float highlightOutlineW = uHighlightMask != 0 ? uHighlightOutlineW / vShapeScale : 0.0;
  float outerAlpha = 1.0 - smoothstep(-fw, fw, sdf - highlightOutlineW);

  // SovNation 3D: each structure is a thick token standing on the map. Its
  // side shows below the face (y grows downward on screen) and it casts a
  // soft shadow to the lower right, away from the light.
  float th = 0.075;
  float sdfSide = min(shapeSDF(vLocalPos - vec2(0.0, th * 0.5), radius),
                      shapeSDF(vLocalPos - vec2(0.0, th), radius));
  float sideAlpha = 1.0 - smoothstep(-fw, fw, sdfSide);
  float sdfShadow = shapeSDF(vLocalPos - vec2(0.06, th + 0.05), radius);
  float shadowAlpha = 0.34 * (1.0 - smoothstep(-0.03, 0.09, sdfShadow));

  if (outerAlpha <= 0.0 && sideAlpha <= 0.0 && shadowAlpha <= 0.004) discard;

  float borderMask = 1.0 - smoothstep(-fw, fw, sdf + borderWidth);

  // Player color
  vec4 fillColor;
  vec4 borderColor;

  if (uAltView != 0 && vUnderConstruction < 0.5) {
    vec3 ac = texelFetch(uAffiliation, ivec2(int(vOwnerID), 1), 0).rgb;
    fillColor = vec4(darken(ac, uFillDarken), 1.0);
    borderColor = vec4(darken(ac, uBorderDarken), 1.0);
  } else if (vUnderConstruction > 0.5) {
    fillColor = vec4(198.0/255.0, 198.0/255.0, 198.0/255.0, 1.0);
    borderColor = vec4(127.0/255.0, 127.0/255.0, 127.0/255.0, 1.0);
  } else {
    int owner = int(vOwnerID + 0.5);
    int local = int(uLocalPlayerID);
    float u = (vOwnerID + 0.5) / float(PALETTE_SIZE);
    fillColor = texture(uPalette, vec2(u, 0.25));
    // if local player, use territory color because the border color is grey
    borderColor = texture(uPalette, vec2(u, owner == local ? 0.25 : 0.75));
    // Darken via HSV value so hue/saturation stay intact
    // vScale < 1.0 = darker, > 1.0 = brighter
    fillColor.rgb = darken(fillColor.rgb, uFillDarken);
    borderColor.rgb = darken(borderColor.rgb, uBorderDarken);
    fillColor.a = 1.0;
    borderColor.a = 1.0;
  }

  // structures cosmetic: recolor the fill with the owner's effect (raw catalog
  // colors, like trails — no darken) while their territory is hovered. The
  // local player's own effect always shows — touch devices never hover, and
  // buyers should see what they paid for. The border keeps the player color
  // so ownership stays readable. Skipped for alt view and construction gray.
  bool effectActive = false;
  if (uAltView == 0 && vUnderConstruction < 0.5) {
    int effOwner = int(vOwnerID + 0.5);
    if ((effOwner == int(uHoverOwner + 0.5) ||
         effOwner == int(uLocalPlayerID)) && effOwner > 0) {
      vec3 effectRGB;
      if (structuresEffectColor(effOwner, effectRGB)) {
        fillColor.rgb = effectRGB;
        effectActive = true;
      }
    }
  }

  vec4 bgColor = mix(borderColor, fillColor, borderMask);
  // Lit from the upper left: the face brightens toward the top, the rim
  // catches light on its upper-left edge and falls dark on the lower right.
  vec2 nrm = dist > 1e-4 ? vLocalPos / dist : vec2(0.0);
  float rimLight = dot(nrm, normalize(vec2(-0.6, -0.8)));
  float onRim = 1.0 - borderMask;
  bgColor.rgb *= 1.0 + onRim * 0.28 * rimLight;
  bgColor.rgb *= 1.0 + (1.0 - onRim) * (-vLocalPos.y) * 0.32;

  // Sample icon from atlas (white on transparent)
  // Only show icon detail when zoomed in enough
  float iconAlpha = 0.0;
  if (vZoom > uDotsThreshold) {
    // Clamp UV to this atlas column to prevent bleeding into neighbours
    // when uIconFill shrinks the icon (expanding UV range beyond column).
    float colStart = vAtlasIdx / float(ATLAS_COLS);
    float colEnd = (vAtlasIdx + 1.0) / float(ATLAS_COLS);
    vec2 safeUV = vec2(clamp(vAtlasUV.x, colStart, colEnd), clamp(vAtlasUV.y, 0.0, 1.0));
    vec4 iconSample = texture(uAtlas, safeUV);
    // Zero out icon outside the valid UV region (clamped pixels would repeat the edge)
    float inBounds = step(colStart, vAtlasUV.x) * step(vAtlasUV.x, colEnd)
                   * step(0.0, vAtlasUV.y) * step(vAtlasUV.y, 1.0);
    // Clip to fill area so icon doesn't bleed into the border ring.
    iconAlpha = iconSample.a * borderMask * inBounds;
  }

  // Composite: tinted icon over player-colored shape.
  // Classic icons (uIconDarken > 0) tint the glyph with a darkened player
  // color. When the shape itself is already dark, that darkened glyph blends
  // into the shape (and the dark territory behind it) and becomes unreadable —
  // so flip the glyph to the light icon color when the fill is too dark.
  // While the structures effect is animating the fill, the flip becomes a
  // smooth luminance fade so the glyph cross-fades instead of snapping;
  // without the effect this is the classic hard threshold, pixel-identical
  // to having no cosmetic equipped.
  vec3 glyphColor = uIconColor;
  if (uIconDarken > 0.0) {
    float fillLum = dot(fillColor.rgb, vec3(0.299, 0.587, 0.114));
    if (effectActive) {
      float t = smoothstep(0.25, 0.45, fillLum); // 0 = dark fill → light glyph
      glyphColor = mix(uIconColor, darken(fillColor.rgb, uIconDarken), t);
    } else {
      glyphColor =
        fillLum < 0.25 ? uIconColor : darken(fillColor.rgb, uIconDarken);
    }
  }
  vec3 finalRGB = mix(bgColor.rgb, glyphColor, iconAlpha);

  // SovNation: a captured structure converting: a gold ring sweeps round
  // it as it comes over, over a darker track.
  if (vMarkedForDeletion >= 2.0) {
    float p = vMarkedForDeletion - 2.0;
    float ringR = radius * 0.82;
    float ringW = max(radius * 0.11, fw * 1.5);
    float onRing = 1.0 - smoothstep(ringW - fw, ringW + fw, abs(dist - ringR));
    // Clockwise from the top.
    float a = atan(vLocalPos.x, -vLocalPos.y) / 6.2831853 + 0.5;
    float filled = step(a, p);
    vec3 ringColor = mix(vec3(0.18, 0.12, 0.22), vec3(0.95, 0.78, 0.38), filled);
    finalRGB = mix(finalRGB, ringColor, onRing * 0.95);
    // Shape dimmed a little: not yours to use yet.
    finalRGB *= 1.0 - 0.18 * (1.0 - onRing);
  }

  // Red X overlay for units marked for deletion
  if (vMarkedForDeletion > 0.5 && vMarkedForDeletion < 1.5) {
    float lineW = max(0.025, fw * 1.5);
    float d1 = abs(vLocalPos.x - vLocalPos.y) * 0.7071; // dist to y=x diagonal
    float d2 = abs(vLocalPos.x + vLocalPos.y) * 0.7071; // dist to y=-x diagonal
    float dMin = min(d1, d2);
    // Extend arms close to the circle edge
    float maskR = max(radius * 1.55, fw * 6.0);
    float mask = 1.0 - smoothstep(maskR - fw, maskR, dist);
    float xLine = (1.0 - smoothstep(lineW - fw, lineW + fw, dMin)) * mask;
    finalRGB = mix(finalRGB, vec3(1.0, 0.25, 0.25), xLine * 0.95);
  }

  // Ghost tint — blend entire surface toward uOutlineColor when non-zero
  float tintActive = step(0.01, dot(uOutlineColor, uOutlineColor));
  finalRGB = mix(finalRGB, uOutlineColor, tintActive * 0.5);

  float finalAlpha = bgColor.a * outerAlpha * uGhostAlpha * uIconAlpha;

  // Build-button hover highlight: white outline on matching types, dim the rest
  if (uHighlightMask != 0) {
    int bit = 1 << int(vAtlasIdx + 0.5);
    if ((uHighlightMask & bit) != 0) {
      // White outline band outside the shape edge (matches game's OutlineFilter)
      float shapeEdge = 1.0 - smoothstep(-fw, fw, sdf);           // 1 inside shape, 0 outside
      float expandedEdge = 1.0 - smoothstep(-fw, fw, sdf - highlightOutlineW); // includes outline band
      float outlineBand = expandedEdge - shapeEdge;                // 1 in outline region only
      finalRGB = mix(finalRGB, vec3(1.0), outlineBand);
      finalAlpha = max(finalAlpha, outlineBand);
    } else {
      finalAlpha *= uHighlightDimAlpha;
    }
  }

  // Under the face: the token's side (the rim colour in shade, a little
  // lighter toward its middle) over its cast shadow.
  float faceA = outerAlpha <= 0.0 ? 0.0 : finalAlpha;
  float underScale = uGhostAlpha * uIconAlpha *
      (uHighlightMask != 0 && (uHighlightMask & (1 << int(vAtlasIdx + 0.5))) == 0
           ? uHighlightDimAlpha : 1.0);
  vec3 sideRGB = borderColor.rgb * (0.5 + 0.18 * (1.0 - abs(vLocalPos.x) / radius));
  float sideA = sideAlpha * underScale;
  float shA = shadowAlpha * underScale * (1.0 - sideAlpha);
  vec3 underRGB = sideA > 0.0 ? sideRGB : vec3(0.05, 0.03, 0.08);
  float underA = max(sideA, shA);
  float outA = faceA + underA * (1.0 - faceA);
  if (outA <= 0.002) discard;
  vec3 outRGB = (finalRGB * faceA + underRGB * underA * (1.0 - faceA)) / outA;
  fragColor = vec4(outRGB, outA);
}
`,Xn=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

// Per-instance: x, y, ownerID, underConstruction, atlasIdx, markedForDeletion
layout(location = 1) in vec4 aInst0; // x, y, ownerID, underConstruction
layout(location = 2) in vec2 aInst1; // atlasIdx, markedForDeletion

uniform mat3  uCamera;
uniform float uZoom;

uniform float uIconSize;
uniform float uDotsThreshold;
uniform float uDotScale;
// SovNation: seen from this far, only my buildings and those of the country
// under the cursor are drawn (0: all of them).
uniform float uWorldZoom;
uniform float uLocalPlayerID;
uniform float uHoverOwner;
uniform float uScaleFactor;
uniform float uIconGrowZoom;
uniform float uShapeScales[ATLAS_COLS];
uniform float uIconFills[ATLAS_COLS];

out vec2  vLocalPos;
out vec2  vAtlasUV;
flat out float vOwnerID;
flat out float vUnderConstruction;
flat out float vMarkedForDeletion;
flat out float vZoom;
flat out float vAtlasIdx;
flat out float vShapeScale;

void main() {
  float worldX = aInst0.x;
  float worldY = aInst0.y;
  vOwnerID = aInst0.z;
  vUnderConstruction = aInst0.w;
  vMarkedForDeletion = aInst1.y;
  vZoom = uZoom;
  vAtlasIdx = aInst1.x;

  if (uZoom < uWorldZoom && aInst0.z != uLocalPlayerID && aInst0.z != uHoverOwner) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // off screen
    return;
  }

  float iconScale;
  if (uZoom <= uDotsThreshold) {
    iconScale = uDotScale;
  } else if (uZoom >= uIconGrowZoom) {
    // World-anchored: grow proportionally to zoom so the structure covers a
    // fixed area of the map. Past this zoom, structures should feel like
    // they're "on" the canvas rather than overlaid at constant pixel size.
    iconScale = uZoom / uIconGrowZoom;
  } else {
    iconScale = min(1.0, uZoom / uScaleFactor);
  }

  int shapeIdx = int(aInst1.x);
  float shapeScale = uShapeScales[shapeIdx];
  vShapeScale = shapeScale;

  // SovNation: the quad is a little larger than the shape so the token's
  // side and its cast shadow fit (see the fragment shader).
  const float PAD = 1.3;
  float halfSize = uIconSize * iconScale * 0.5 / uZoom * shapeScale * PAD;

  vec2 center = vec2(worldX + 0.5, worldY + 0.5);
  vec2 worldPos = center + (aPos - 0.5) * halfSize * 2.0;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  vLocalPos = (aPos - 0.5) * PAD;

  // Atlas UV: icons stay the same world size regardless of shape scaling,
  // and are further shrunk by per-shape iconFill (0-1) to add padding inside the frame.
  float uvExpand = shapeScale / uIconFills[shapeIdx];
  float scaledX = 0.5 + (aPos.x - 0.5) * uvExpand * PAD;
  float scaledY = 0.5 + (aPos.y - 0.5) * uvExpand * PAD;
  float colU = (aInst1.x + scaledX) / float(ATLAS_COLS);
  vAtlasUV = vec2(colU, scaledY);
}
`,Zn=n(`atlases/icon-atlas.png`),Qn=[ue,de,fe,pe,me,he,le,ge,_e,...De],$n=Qn.length,q=6,J=q*4,er=class{constructor(e,t,n,r,i){this.localPlayerID=0,this.startTime=performance.now(),this.hoverOwner=0,this.placing=!1,this.affiliationTex=null,this.altView=!1,this.instanceCount=0,this.typeToAtlasCol=new Map,this.highlightMask=0,this.ghost=null,this.ghostBuf=new Float32Array(q),this.hasConverting=!1,this.gl=e,this.settings=i,this.mapW=t.mapWidth,this.paletteTex=n,this.effectTex=r;for(let e=0;e<t.unitTypes.length;e++){let n=Qn.indexOf(t.unitTypes[e]);n>=0&&this.typeToAtlasCol.set(t.unitTypes[e],n)}this.program=N(e,F(Xn,{ATLAS_COLS:$n}),F(Yn,{PALETTE_SIZE:j(),ATLAS_COLS:$n,STRUCT_EFFECT_ROW_BASE:16}),`StructurePass`),this.uLocalPlayerID=e.getUniformLocation(this.program,`uLocalPlayerID`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uIconSize=e.getUniformLocation(this.program,`uIconSize`),this.uDotScale=e.getUniformLocation(this.program,`uDotScale`),this.uWorldZoom=e.getUniformLocation(this.program,`uWorldZoom`),this.uDotsThreshold=e.getUniformLocation(this.program,`uDotsThreshold`),this.uScaleFactor=e.getUniformLocation(this.program,`uScaleFactor`),this.uIconGrowZoom=e.getUniformLocation(this.program,`uIconGrowZoom`),this.uShapeScales=e.getUniformLocation(this.program,`uShapeScales`),this.uIconFills=e.getUniformLocation(this.program,`uIconFills`),this.uGhostAlpha=e.getUniformLocation(this.program,`uGhostAlpha`),this.uOutlineColor=e.getUniformLocation(this.program,`uOutlineColor`),this.uAltView=e.getUniformLocation(this.program,`uAltView`),this.uHighlightMask=e.getUniformLocation(this.program,`uHighlightMask`),this.uHighlightOutlineW=e.getUniformLocation(this.program,`uHighlightOutlineW`),this.uHighlightDimAlpha=e.getUniformLocation(this.program,`uHighlightDimAlpha`),this.uFillDarken=e.getUniformLocation(this.program,`uFillDarken`),this.uBorderDarken=e.getUniformLocation(this.program,`uBorderDarken`),this.uIconAlpha=e.getUniformLocation(this.program,`uIconAlpha`),this.uIconColor=e.getUniformLocation(this.program,`uIconColor`),this.uIconDarken=e.getUniformLocation(this.program,`uIconDarken`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uHoverOwner=e.getUniformLocation(this.program,`uHoverOwner`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),0),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),1),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),2),e.uniform1i(e.getUniformLocation(this.program,`uEffect`),3),e.uniform1f(this.uGhostAlpha,1),e.uniform3f(this.uOutlineColor,0,0,0),e.uniform1i(this.uHighlightMask,0),this.atlasTex=e.createTexture(),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.atlasTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([255,255,255,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.loadAtlas();let a=e.createBuffer();this.instanceBuf=new R(e,a,2048,q),this.ghostInstanceBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.ghostInstanceBuf),e.bufferData(e.ARRAY_BUFFER,J,e.DYNAMIC_DRAW),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let o=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf.buffer),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,J,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,J,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}async loadAtlas(){let e=new Image;e.crossOrigin=`anonymous`,e.src=Zn,await e.decode();let t=this.gl;t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.atlasTex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR)}setLocalPlayer(e){this.localPlayerID=e}setPlacing(e){this.placing=e}setHighlightOwner(e){this.hoverOwner=e}updateStructures(e,t=0){let n=0;this.hasConverting=!1;for(let r of e.values()){if(!r.isActive)continue;let e=this.typeToAtlasCol.get(r.unitType);if(e===void 0)continue;this.instanceBuf.ensureCapacity(n+1);let i=n*q,a=r.pos%this.mapW,o=(r.pos-a)/this.mapW;this.instanceBuf.float32[i+0]=a,this.instanceBuf.float32[i+1]=o;let s=r.conversionStart??null,c=r.conversionEnd??null,l=s!==null&&c!==null&&c>s&&t<c;l&&(this.hasConverting=!0),this.instanceBuf.float32[i+2]=l&&r.lastOwnerID!==null?r.lastOwnerID:r.ownerID,this.instanceBuf.float32[i+3]=+!!r.underConstruction,this.instanceBuf.float32[i+4]=e,this.instanceBuf.float32[i+5]=l?2+Math.min(.999,Math.max(0,(t-s)/(c-s))):r.markedForDeletion===!1?0:1,n++}if(this.instanceCount=n,n>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,this.instanceBuf.float32,0,n*q)}}updateGhostPreview(e){this.ghost=e}setAltView(e){this.altView=e}setHighlightTypes(e){let t=0;if(e)for(let n of e){let e=this.typeToAtlasCol.get(n);e!==void 0&&(t|=1<<e)}this.highlightMask=t}setAffiliationTex(e){this.affiliationTex=e}draw(e,t){let n=this.ghost!==null&&this.typeToAtlasCol.has(this.ghost.ghostType);if(this.instanceCount===0&&!n)return;let r=this.gl;r.useProgram(this.program);let i=this.settings.structure;r.uniformMatrix3fv(this.uCamera,!1,e),r.uniform1f(this.uLocalPlayerID,this.localPlayerID),r.uniform1f(this.uZoom,t),r.uniform1f(this.uIconSize,i.iconSize),r.uniform1f(this.uDotsThreshold,i.dotsZoomThreshold);let a=this.placing||this.highlightMask!==0||this.localPlayerID===0||i.dotsZoomThreshold===0;r.uniform1f(this.uWorldZoom,a?0:i.worldZoom),r.uniform1f(this.uDotScale,i.dotScale),r.uniform1f(this.uScaleFactor,i.iconScaleFactorZoomedOut),r.uniform1f(this.uIconGrowZoom,i.iconGrowZoom);let o=new Float32Array($n),s=new Float32Array($n);for(let e=0;e<Qn.length;e++){let t=i.shapes[Qn[e]];o[e]=t?.scale??1,s[e]=t?.iconFill??.6}if(r.uniform1fv(this.uShapeScales,o),r.uniform1fv(this.uIconFills,s),r.uniform1i(this.uAltView,this.altView&&this.settings.altView.recolorStructures?1:0),r.uniform1i(this.uHighlightMask,this.highlightMask),r.uniform1f(this.uHighlightOutlineW,i.highlightOutlineWidth),r.uniform1f(this.uHighlightDimAlpha,i.highlightDimAlpha),r.uniform1f(this.uFillDarken,i.fillDarken),r.uniform1f(this.uBorderDarken,i.borderDarken),r.uniform1f(this.uIconAlpha,i.iconAlpha),r.uniform3f(this.uIconColor,i.iconR,i.iconG,i.iconB),r.uniform1f(this.uIconDarken,i.iconDarken),r.uniform1f(this.uTime,(performance.now()-this.startTime)/1e3),r.uniform1f(this.uHoverOwner,this.hoverOwner),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.paletteTex),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,this.atlasTex),this.affiliationTex&&(r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,this.affiliationTex)),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,this.effectTex),r.bindVertexArray(this.vao),this.instanceCount>0&&(r.uniform1f(this.uGhostAlpha,1),r.uniform3f(this.uOutlineColor,0,0,0),r.drawArraysInstanced(r.TRIANGLES,0,6,this.instanceCount)),n){let e=this.ghost,t=this.typeToAtlasCol.get(e.ghostType);if(r.bindBuffer(r.ARRAY_BUFFER,this.ghostInstanceBuf),r.vertexAttribPointer(1,4,r.FLOAT,!1,J,0),r.vertexAttribPointer(2,2,r.FLOAT,!1,J,16),e.canUpgrade&&e.upgradeTargetTile!==null){let n=e.upgradeTargetTile%this.mapW,i=(e.upgradeTargetTile-n)/this.mapW;this.ghostBuf[0]=n,this.ghostBuf[1]=i,this.ghostBuf[2]=e.ownerID,this.ghostBuf[3]=0,this.ghostBuf[4]=t,this.ghostBuf[5]=0,r.bufferSubData(r.ARRAY_BUFFER,0,this.ghostBuf),r.uniform1f(this.uGhostAlpha,.6),r.uniform3f(this.uOutlineColor,0,.8,0),r.drawArraysInstanced(r.TRIANGLES,0,6,1)}this.ghostBuf[0]=e.tileX,this.ghostBuf[1]=e.tileY,this.ghostBuf[2]=e.ownerID,this.ghostBuf[3]=0,this.ghostBuf[4]=t,this.ghostBuf[5]=0,r.bufferSubData(r.ARRAY_BUFFER,0,this.ghostBuf),r.uniform1f(this.uGhostAlpha,.5),e.canUpgrade?r.uniform3f(this.uOutlineColor,0,.8,0):e.canBuild?r.uniform3f(this.uOutlineColor,0,0,0):r.uniform3f(this.uOutlineColor,.8,.2,.2),r.drawArraysInstanced(r.TRIANGLES,0,6,1),r.bindBuffer(r.ARRAY_BUFFER,this.instanceBuf.buffer),r.vertexAttribPointer(1,4,r.FLOAT,!1,J,0),r.vertexAttribPointer(2,2,r.FLOAT,!1,J,16)}}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),this.ghostInstanceBuf&&e.deleteBuffer(this.ghostInstanceBuf),e.deleteVertexArray(this.vao),e.deleteTexture(this.atlasTex)}},tr=`#version 300 es
precision highp float;
precision highp usampler2D;
precision highp sampler2DArray;

uniform usampler2D uTileTex;      // R16UI — tile state per cell
uniform sampler2D  uPalette;      // RGBA32F — player colors
uniform sampler2D  uPatternMeta;  // RGBA32F — 1D buffer, 1 px per owner. R=hasPattern, G=width, B=height, A=scale
uniform usampler2D uPatternData;  // R8UI    — 2D buffer, row per owner, bytes for bitmask
uniform sampler2DArray uSkinAtlas; // RGBA8 — per-skin PNG layer, tiled via REPEAT wrap
uniform usampler2D uSkinLayer;    // R8UI — 1D buffer, 1 px per owner. 0=no skin, otherwise layer+1
uniform usampler2D uSkinAnchor;   // RG16UI — 1D buffer, anchor tile (cx, cy) per owner. (0,0) = world origin
uniform int uShowPatterns;
uniform int uIsTeamMode;          // 1 = teams (tint skin by team color), 0 = FFA (raw skin colors)
const float SKIN_DIM = 1024.0;    // atlas cell size in tiles — must match SkinAtlasArray.SKIN_DIM

uniform vec2 uMapSize;
uniform int uAltView;
uniform float uStaleNukeBase;
uniform float uStaleNukeVariation;
uniform float uStaleNukeAlpha;
uniform vec3 uStaleNukeColor;
uniform sampler2D uHeatTex;        // R8 — 1 where a bomb just fell, 0 once cold
uniform float uSeconds;
uniform uint uHighlightOwner;      // 0 = no highlight; otherwise smallID of hovered owner
uniform float uHighlightBrighten;  // hover contrast boost strength; 0 = disabled
uniform sampler2D uDefenseCoverageTex; // R8 — 1.0 = tile defended by same-owner post
uniform float uDefenseDarken;      // multiplier applied to fill on defended tiles
uniform sampler2D uBorderTex;      // RGBA8 — border flags; R > 0.25 = border tile
uniform float uSaturation;         // 1 = full color, 0 = grayscale
uniform float uTerritoryAlpha;     // absolute fill opacity; 1 = fully opaque
uniform sampler2D uAffiliation;    // RGBA8 — alt-view relation colors (row 0)
uniform float uAltFillAlpha;       // alt-view translucent fill opacity

in vec2 vWorldPos;
out vec4 fragColor;

#include_ramp

float hash(vec2 p) {
  return fract(sin(dot(mod(p, 289.0), vec2(12.9898, 78.233))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Where a bomb fell: ash in the map's own pixels, split by cracks. They glow
// while the ground is hot and go out one after the other; cold, only a few
// embers are left to breathe in the dark.
vec3 burntLand(float heat) {
  float px = fwidth(vWorldPos.x) < 0.4 ? 0.5 : 1.0;
  vec2 w = floor(vWorldPos / px) * px;
  float grain = hash(w * 2.0);
  // Turned and bent, so that nothing lines up with the map's rows.
  vec2 q = mat2(0.8, 0.6, -0.6, 0.8) * w;
  q += 5.0 * (vec2(noise(q * 0.11), noise(q * 0.11 + 31.0)) - 0.5);
  float soil = noise(q * 0.13) * 0.6 + noise(q * 0.43) * 0.4;
  float shade = floor((soil * 0.95 + grain * 0.16) * 7.0) / 7.0;
  vec3 c = (uStaleNukeColor + uStaleNukeBase + grain * uStaleNukeVariation) *
           (0.42 + 1.3 * shade);
  // Pale ash gathers in the hollows, soot everywhere else.
  if (soil > 0.62 && grain > 0.45) c = mix(c, vec3(0.6, 0.54, 0.55), 0.28);
  // Fresh from the fire, the ground itself still glows, in patches.
  float live = heat * 1.5 - 0.8 - soil * 0.6 + grain * 0.14;
  if (live > 0.0) c = fireStep(clamp(0.86 - live * 0.62, 0.52, 0.86));

  // Two sets of cracks: the great ones, and a web of small ones between.
  float great = abs(noise(q * 0.12 + 57.0) - 0.5);
  float small = abs(noise(q * 0.31 + 11.0) - 0.5) * 2.2;
  float gap = min(great, small);
  float wide = 0.012 + 0.03 * heat;
  if (gap < wide) {
    // Each part of the land cools at its own pace.
    float left = heat * 1.35 - noise(q * 0.045 + 90.0) * 0.55 - gap / wide * 0.22;
    left += 0.07 * sin(uSeconds * 1.7 + noise(q * 0.08) * 20.0) * heat;
    c = left > 0.0 ? fireStep(clamp(0.84 - left * 0.72, 0.1, 0.84)) : c * 0.42;
  }
  float ember = hash(w * 2.0 + 71.0);
  if (ember > 0.99 - heat * 0.03) {
    float breath = 0.5 + 0.5 * sin(uSeconds * (0.6 + 2.0 * grain) + grain * 40.0);
    if (breath > 0.6) c = fireStep(0.74 - 0.4 * (breath - 0.6) - 0.35 * heat);
  }
  return c;
}

void main() {
  ivec2 tc = ivec2(floor(vWorldPos));
  if (tc.x < 0 || tc.y < 0 || tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y))
    discard;

  uint raw = texelFetch(uTileTex, tc, 0).r;
  uint owner = raw & uint(OWNER_MASK);
  bool fallout = (raw & (1u << FALLOUT_BIT)) != 0u;

  if (owner == 0u && !fallout) discard;

  // --- Stale-nuke ground (any fallout tile, owned or not) ---
  // Renders for owned tiles too so the player's territory color can't bleed
  // through dim/transparent spots in the fallout bloom above.
  if (fallout) {
    float heat = texelFetch(uHeatTex, tc, 0).r;
    fragColor = vec4(burntLand(heat), uStaleNukeAlpha);
    return;
  }

  // Alt-view: translucent fill in the owner's relation color (matches the
  // border color BorderStampPass draws in alt-view).
  if (uAltView != 0) {
    vec3 rel = texelFetch(uAffiliation, ivec2(int(owner), 0), 0).rgb;
    fragColor = vec4(rel, uAltFillAlpha);
    return;
  }

  // --- Territory fill (owned, not fallout) ---
  float u = (float(owner) + 0.5) / float(PALETTE_SIZE);
  vec4 color = texture(uPalette, vec2(u, 0.25));

  // uShowPatterns gates both skins and patterns — they're the same
  // "decorate the territory fill" feature from the user's perspective.
  uint skinLayerPlus1 =
    uShowPatterns == 1
      ? texelFetch(uSkinLayer, ivec2(int(owner), 0), 0).r
      : 0u;
  if (skinLayerPlus1 > 0u) {
    // Skin overrides pattern entirely (mutually exclusive). The image is a
    // single stamp centered at the player's spawn tile — UVs outside [0,1]
    // are treated as transparent so tiles beyond the image bounds fall back
    // to the regular palette color. (0,0) anchor sentinel = world origin.
    uvec2 anchor = texelFetch(uSkinAnchor, ivec2(int(owner), 0), 0).rg;
    vec2 anchorOffset = (anchor == uvec2(0u)) ? vec2(0.0) : vec2(anchor);

    vec2 skinUV = (vec2(tc) - anchorOffset) / vec2(SKIN_DIM) + vec2(0.5);
    vec4 skin = texture(uSkinAtlas, vec3(skinUV, float(skinLayerPlus1) - 1.0));
    bool inBounds =
      skinUV.x >= 0.0 && skinUV.x <= 1.0 &&
      skinUV.y >= 0.0 && skinUV.y <= 1.0;
    float skinAlpha = inBounds ? skin.a : 0.0;
    // Transparent (or out-of-bounds) pixels fall through to the player color;
    // opaque pixels show the skin (tinted by team color in team games).
    vec3 skinColor = (uIsTeamMode == 1) ? color.rgb * skin.rgb : skin.rgb;
    color.rgb = mix(color.rgb, skinColor, skinAlpha);
  } else if (uShowPatterns == 1) {
    vec4 meta = texelFetch(uPatternMeta, ivec2(int(owner), 0), 0);
    if (meta.r > 0.0) {
      int pWidth = int(meta.g);
      int pHeight = int(meta.b);
      int pScale = int(meta.a);

      int px = tc.x >> pScale;
      int py = tc.y >> pScale;
      int mx = ((px % pWidth) + pWidth) % pWidth;
      int my = ((py % pHeight) + pHeight) % pHeight;
      int bitIndex = my * pWidth + mx;
      int byteIndex = bitIndex >> 3;

      uint patternByte = texelFetch(uPatternData, ivec2(byteIndex, int(owner)), 0).r;
      bool isPrimary = (patternByte & (1u << uint(bitIndex & 7))) == 0u;

      if (!isPrimary) {
        color = texture(uPalette, vec2(u, 0.75));
      }
    }
  }

  // Hover highlight: boost contrast on the hovered player's tiles, pushing
  // channels away from mid-gray. uHighlightBrighten is the strength; 0 disables.
  if (uHighlightOwner != 0u && owner == uHighlightOwner && uHighlightBrighten > 0.0) {
    float contrast = 1.0 + uHighlightBrighten;
    color.rgb = clamp((color.rgb - 0.5) * contrast + 0.5, 0.0, 1.0);
  }

  // Defense bonus: darken the fill on interior tiles defended by a same-owner
  // post. Border tiles are skipped — they get the checkerboard overlay from
  // BorderStampPass instead. Coverage is tested first so the (rarer) defended
  // tiles are the only ones that pay for the extra border fetch (&& short-
  // circuits in GLSL ES 3.00; texelFetch is derivative-free so this is safe).
  if (texelFetch(uDefenseCoverageTex, tc, 0).r > 0.5 &&
      texelFetch(uBorderTex, tc, 0).r <= 0.25) {
    color.rgb *= uDefenseDarken;
  }

  // Adjust how saturated the fill is by blending toward its luminance.
  if (uSaturation != 1.0) {
    float luma = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    color.rgb = mix(vec3(luma), color.rgb, uSaturation);
  }

  color.a = uTerritoryAlpha;

  fragColor = color;
}
`,nr=`#version 300 es
precision highp float;
precision highp int;

flat in uint vState;

// R16UI color attachment — integer output type required.
layout(location = 0) out uvec4 fragColor;

void main() {
  fragColor = uvec4(vState, 0u, 0u, 0u);
}
`,rr=`#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec2 aPos;    // tile coord (integer in [0, mapW) × [0, mapH))
layout(location = 1) in float aState; // R16UI state value (passed as float, fits in 16 bits exactly)

uniform vec2 uMapSize;

flat out uint vState;

void main() {
  // Position the point at the center of the target pixel so a 1×1 point
  // rasterizes into exactly that texel.
  vec2 ndc = ((aPos + 0.5) / uMapSize) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
  vState = uint(aState);
}
`,Y=3,ir=4096,ar=class{constructor(e,t,n,r){this.patchCount=0,this.patchCapacity=ir,this.gpuCapacityBytes=0,this.gl=e,this.mapW=t,this.mapH=n,this.target=r,this.program=N(e,rr,nr,`TileScatterPass`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.fbo=e.createFramebuffer(),this.vbo=e.createBuffer(),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.vbo);let i=Y*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,i,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,1,e.FLOAT,!1,i,8),e.bindVertexArray(null),this.patchData=new Float32Array(ir*Y)}push(e,t,n){this.patchCount>=this.patchCapacity&&this.grow();let r=this.patchCount*Y;this.patchData[r]=e,this.patchData[r+1]=t,this.patchData[r+2]=n,this.patchCount++}get count(){return this.patchCount}clear(){this.patchCount=0}flush(){if(this.patchCount===0)return;let e=this.gl,t=this.patchCount*Y,n=t*4,r=this.patchData.subarray(0,t);e.bindBuffer(e.ARRAY_BUFFER,this.vbo),n>this.gpuCapacityBytes?(e.bufferData(e.ARRAY_BUFFER,r,e.STREAM_DRAW),this.gpuCapacityBytes=n):e.bufferSubData(e.ARRAY_BUFFER,0,r),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.target,0),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.BLEND),e.useProgram(this.program),e.uniform2f(this.uMapSize,this.mapW,this.mapH),e.bindVertexArray(this.vao),e.drawArrays(e.POINTS,0,this.patchCount),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.patchCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteFramebuffer(this.fbo),e.deleteBuffer(this.vbo),e.deleteVertexArray(this.vao)}grow(){let e=this.patchCapacity*2,t=new Float32Array(e*Y);t.set(this.patchData),this.patchData=t,this.patchCapacity=e}};function or(e){for(let t=0;t<e.length;t++)if(e[t]&8192)return!0;return!1}var sr=30,cr=class{constructor(e,t,n,r,i,a,o,s,c,l,u){this.startTime=performance.now(),this.highlightOwner=0,this.isTeamMode=!1,this.defenseCoverageTex=null,this.borderTex=null,this.affiliationTex=null,this.heatTex=null,this.altView=!1,this.tilesDirty=!1,this.falloutTouched=!1,this.fullUploadPending=!1,this.borderPatchConsumer=null,this.dripBuckets=[],this.currentBucket=0,this.lastDrainAt=0,this.fires=[],this.waiting=new Map,this.slices=new Map,this.gl=e,this.settings=u,this.mapW=t,this.mapH=n,this.tileTex=r,this.paletteTex=i,this.patternMetaTex=a,this.patternDataTex=o,this.skinAtlasTex=s,this.skinLayerTex=c,this.skinAnchorTex=l,this.cpuTileState=new Uint16Array(t*n),this.nBuckets=Math.max(1,u.tileDrip.bucketCount|0);for(let e=0;e<this.nBuckets;e++)this.dripBuckets.push([]);this.program=N(e,Bt,F(Kt(tr),{PALETTE_SIZE:j(),...g}),`TerritoryPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uAltView=e.getUniformLocation(this.program,`uAltView`),this.uStaleNukeBase=e.getUniformLocation(this.program,`uStaleNukeBase`),this.uStaleNukeVariation=e.getUniformLocation(this.program,`uStaleNukeVariation`),this.uStaleNukeAlpha=e.getUniformLocation(this.program,`uStaleNukeAlpha`),this.uStaleNukeColor=e.getUniformLocation(this.program,`uStaleNukeColor`),this.uSeconds=e.getUniformLocation(this.program,`uSeconds`),this.uHighlightOwner=e.getUniformLocation(this.program,`uHighlightOwner`),this.uHighlightBrighten=e.getUniformLocation(this.program,`uHighlightBrighten`),this.uShowPatterns=e.getUniformLocation(this.program,`uShowPatterns`),this.uIsTeamMode=e.getUniformLocation(this.program,`uIsTeamMode`),this.uDefenseDarken=e.getUniformLocation(this.program,`uDefenseDarken`),this.uSaturation=e.getUniformLocation(this.program,`uSaturation`),this.uTerritoryAlpha=e.getUniformLocation(this.program,`uTerritoryAlpha`),this.uAltFillAlpha=e.getUniformLocation(this.program,`uAltFillAlpha`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),1),e.uniform1i(e.getUniformLocation(this.program,`uPatternMeta`),2),e.uniform1i(e.getUniformLocation(this.program,`uPatternData`),3),e.uniform1i(e.getUniformLocation(this.program,`uSkinAtlas`),4),e.uniform1i(e.getUniformLocation(this.program,`uSkinLayer`),5),e.uniform1i(e.getUniformLocation(this.program,`uSkinAnchor`),6),e.uniform1i(e.getUniformLocation(this.program,`uDefenseCoverageTex`),7),e.uniform1i(e.getUniformLocation(this.program,`uBorderTex`),8),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),9),e.uniform1i(e.getUniformLocation(this.program,`uHeatTex`),10),this.vao=lt(e,t,n),this.scatter=new ar(e,t,n,r)}setLiveRef(e){let t=or(this.cpuTileState);this.cpuTileState.set(e),this.clearDripBuckets(),this.scatter.clear(),this.fullUploadPending=!0,this.tilesDirty=!0,(t||or(e))&&(this.falloutTouched=!0)}ownerAt(e,t){return e<0||t<0||e>=this.mapW||t>=this.mapH?0:this.cpuTileState[t*this.mapW+e]&m}setBorderPatchConsumer(e){this.borderPatchConsumer=e}applyLiveDelta(e,t){let n=this.nBuckets,r=this.dripBuckets;for(let i=0;i<t.length;i++){let a=t[i];r[(a*2654435761>>>0)%n].push(a,e[a])}}drainDripBucket(){let e=performance.now(),t=this.lastDrainAt;this.lastDrainAt=e;let n=t===0?1:Math.round((e-t)/(1e3/60)),r=Math.max(1,Math.min(this.nBuckets,n));for(let e=0;e<r;e++)this.drainOneBucket();this.burnOn(e)}show(e,t){let n=this.cpuTileState[e];if((n^t)&8192&&(this.falloutTouched=!0),this.cpuTileState[e]=t,this.fullUploadPending)return;let r=e%this.mapW,i=(e-r)/this.mapW;this.scatter.push(r,i,t),this.borderPatchConsumer?.(r,i,n&m,t&m)}scorch(e,t,n,r,i){let a=performance.now();this.fires=this.fires.filter(e=>e.until>a),this.fires.push({x:e,y:t,reach:n,from:a+r*1e3,perTile:i*1e3/n,until:a+(r+i)*1e3})}waits(e,t){if(this.waiting.size>0&&this.waiting.has(e))return this.waiting.set(e,t),!0;if(this.fires.length===0||!(t&8192)||this.cpuTileState[e]&8192)return!1;let n=e%this.mapW,r=(e-n)/this.mapW,i=performance.now(),a=1/0;for(let e of this.fires){let t=Math.hypot(n-e.x,r-e.y);t>e.reach*1.15||(a=Math.min(a,e.from+t*e.perTile))}if(a===1/0||a<=i)return!1;this.waiting.set(e,t);let o=Math.ceil(a/sr),s=this.slices.get(o);return s===void 0?this.slices.set(o,[e]):s.push(e),!0}burnOn(e){if(this.waiting.size!==0){for(let[t,n]of this.slices)if(!(t*sr>e)){for(let e of n)this.show(e,this.waiting.get(e)),this.waiting.delete(e);this.slices.delete(t),this.tilesDirty=!0}}}forgetFires(){this.waiting.clear(),this.slices.clear(),this.fires=[]}drainOneBucket(){let e=this.dripBuckets[this.currentBucket];if(e.length>0){for(let t=0;t<e.length;t+=2)this.waits(e[t],e[t+1])||this.show(e[t],e[t+1]);e.length=0,this.tilesDirty=!0}this.currentBucket=(this.currentBucket+1)%this.nBuckets}flushAllDripBuckets(){let e=this.waiting.size>0;for(let[e,t]of this.waiting)this.show(e,t);this.forgetFires();for(let t=0;t<this.nBuckets;t++){let n=this.dripBuckets[t];if(n.length!==0){e=!0;for(let e=0;e<n.length;e+=2)this.show(n[e],n[e+1]);n.length=0}}e&&(this.tilesDirty=!0)}clearDripBuckets(){this.forgetFires();for(let e=0;e<this.nBuckets;e++)this.dripBuckets[e].length=0;this.currentBucket=0}consumeFalloutTouched(){let e=this.falloutTouched;return this.falloutTouched=!1,e}flushTileTexture(){if(!this.tilesDirty)return`none`;let e=this.gl;return this.fullUploadPending?(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.tileTex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,this.mapW,this.mapH,e.RED_INTEGER,e.UNSIGNED_SHORT,this.cpuTileState),this.scatter.clear(),this.fullUploadPending=!1,this.tilesDirty=!1,`full`):this.scatter.count>0?(this.scatter.flush(),this.tilesDirty=!1,`scatter`):(this.tilesDirty=!1,`none`)}setAltView(e){this.altView=e}setSkinAtlas(e){this.skinAtlasTex=e}setTeamMode(e){this.isTeamMode=e}setHighlightOwner(e){this.highlightOwner=e}setDefenseCoverageTex(e){this.defenseCoverageTex=e}setBorderTex(e){this.borderTex=e}setHeatTex(e){this.heatTex=e}setAffiliationTex(e){this.affiliationTex=e}draw(e){this.flushTileTexture();let t=this.gl,n=this.settings.mapOverlay;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uMapSize,this.mapW,this.mapH),t.uniform1i(this.uAltView,+!!this.altView),t.uniform1f(this.uStaleNukeBase,n.staleNukeBase),t.uniform1f(this.uStaleNukeVariation,n.staleNukeVariation),t.uniform1f(this.uStaleNukeAlpha,n.staleNukeAlpha),t.uniform3f(this.uStaleNukeColor,n.staleNukeR,n.staleNukeG,n.staleNukeB),t.uniform1ui(this.uHighlightOwner,this.highlightOwner),t.uniform1f(this.uHighlightBrighten,n.highlightFillBrighten),t.uniform1i(this.uShowPatterns,+!!this.settings.passEnabled.territoryPatterns),t.uniform1i(this.uIsTeamMode,+!!this.isTeamMode),t.uniform1f(this.uDefenseDarken,n.territoryDefenseDarken),t.uniform1f(this.uSaturation,n.territorySaturation),t.uniform1f(this.uTerritoryAlpha,n.territoryAlpha),t.uniform1f(this.uAltFillAlpha,this.settings.altView.fillAlpha),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tileTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.paletteTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.patternMetaTex),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.patternDataTex),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D_ARRAY,this.skinAtlasTex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.skinLayerTex),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.skinAnchorTex),this.defenseCoverageTex&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.defenseCoverageTex)),this.borderTex&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.borderTex)),this.affiliationTex&&(t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_2D,this.affiliationTex)),t.activeTexture(t.TEXTURE10),t.bindTexture(t.TEXTURE_2D,this.heatTex??this.paletteTex),t.uniform1f(this.uSeconds,(performance.now()-this.startTime)/1e3%3600),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao),this.scatter.dispose()}},lr=`#version 300 es
precision highp float;
precision highp usampler2D;

uniform usampler2D uTrailTex;     // R16UI — trail texel: owner smallID (bits 0-11)
                                  //   + nuke bit (bit 12); 0 = no trail
uniform sampler2D  uPalette;      // RGBA32F — player colors
uniform sampler2D  uAffiliation;  // RGBA8 — affiliation colors (row 0 = border, row 1 = unit)
uniform sampler2D  uEffect;       // RGBA32F — trail effect, keyed by ownerID. Stacked blocks
                                  //   of MAX_TRAIL_COLORS rows: block 0 = transportShipTrail,
                                  //   block 1 = nukeTrail. Within a block (rowBase = block start):
                                  //   row r = color r's rgb; spare alphas hold scalars:
                                  //   row 0.a = color count (0 = no effect → territory color),
                                  //   row 1.a = styleId (0 = gradient, 1 = transition, 2 = spiral),
                                  //   row 2.a = scalar0 (gradient colorSize / transition freq),
                                  //   row 3.a = scalar1 (gradient movementSpeed)
uniform vec2 uMapSize;
uniform float uTrailAlpha;
uniform float uTime;              // seconds, for animated effect styles
uniform int uAltView;

in vec2 vWorldPos;
out vec4 fragColor;

void main() {
  ivec2 tc = ivec2(floor(vWorldPos));
  if (tc.x < 0 || tc.y < 0 || tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y))
    discard;

  uint trailVal = texelFetch(uTrailTex, tc, 0).r;
  uint owner = trailVal & 0xFFFu;       // bits 0-11 = owner smallID
  if (owner == 0u) discard;
  uint isNuke = (trailVal >> 12) & 1u;  // bit 12 = nuke trail

  vec3 color;
  if (uAltView != 0) {
    // Alt view recolors everything by affiliation — effects stay off so the
    // strategic overlay reads consistently.
    color = texelFetch(uAffiliation, ivec2(int(owner), 1), 0).rgb;
  } else {
    int o = int(owner);
    // Boat trails read block 0; nuke trails read block 1 (rows offset by
    // MAX_TRAIL_COLORS). The effect attributes are otherwise identical.
    int rowBase = isNuke == 1u ? MAX_TRAIL_COLORS : 0;
    int count = int(texelFetch(uEffect, ivec2(o, rowBase), 0).a + 0.5);
    if (count <= 0) {
      // No effect — fall back to the player's territory color.
      float u = (float(owner) + 0.5) / float(PALETTE_SIZE);
      color = texture(uPalette, vec2(u, 0.25)).rgb;
    } else if (count == 1) {
      // Single color — flat trail.
      color = texelFetch(uEffect, ivec2(o, rowBase), 0).rgb;
    } else if (int(texelFetch(uEffect, ivec2(o, rowBase + 1), 0).a + 0.5) == 2) {
      // spiral — the vortex itself renders as ribbon geometry above this
      // pass (SpiralRibbonPass); the stamped centerline underneath draws
      // flat in the first color, as the missile's spine.
      color = texelFetch(uEffect, ivec2(o, rowBase), 0).rgb;
    } else if (int(texelFetch(uEffect, ivec2(o, rowBase + 1), 0).a + 0.5) == 1) {
      // transition — the whole trail is one color at a time, cross-fading
      // through the list over time. frequency = color changes per second.
      float frequency = texelFetch(uEffect, ivec2(o, rowBase + 2), 0).a;
      float t = uTime * frequency;
      int i = int(t) % count;
      int j = (i + 1) % count;
      vec3 a = texelFetch(uEffect, ivec2(o, rowBase + i), 0).rgb;
      vec3 b = texelFetch(uEffect, ivec2(o, rowBase + j), 0).rgb;
      color = mix(a, b, fract(t));
    } else {
      // gradient — cyclic gradient banded across the map (world-space diagonal),
      // scrolling over time so a moving trail shifts hue along it. colorSize
      // = band width in tiles; movementSpeed = tiles/sec the bands travel.
      float colorSize = max(texelFetch(uEffect, ivec2(o, rowBase + 2), 0).a, 0.001);
      float movementSpeed = texelFetch(uEffect, ivec2(o, rowBase + 3), 0).a;
      float cycle = colorSize * float(count);
      float phase =
        fract((vWorldPos.x + vWorldPos.y - uTime * movementSpeed) / cycle);
      float f = phase * float(count);
      int i = int(f) % count;
      int j = (i + 1) % count;
      vec3 a = texelFetch(uEffect, ivec2(o, rowBase + i), 0).rgb;
      vec3 b = texelFetch(uEffect, ivec2(o, rowBase + j), 0).rgb;
      color = mix(a, b, fract(f));
    }
  }
  fragColor = vec4(color, uTrailAlpha);
}
`,ur=1e3,dr=class{constructor(e,t,n,r,i,a,o){this.prunedAt=0,this.affiliationTex=null,this.altView=!1,this.startTime=performance.now(),this.trailsDirty=!1,this.fullUploadPending=!1,this.liveTrailRef=null,this.dirtyRowMin=1/0,this.dirtyRowMax=-1,this.scatterRowMin=1/0,this.scatterRowMax=-1,this.gl=e,this.settings=o,this.mapW=t,this.mapH=n,this.trailTex=r,this.paletteTex=i,this.effectTex=a,this.scatter=new ar(e,t,n,r),this.program=N(e,On,F(lr,{PALETTE_SIZE:j(),MAX_TRAIL_COLORS:8,...g}),`TrailPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uTrailAlpha=e.getUniformLocation(this.program,`uTrailAlpha`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uAltView=e.getUniformLocation(this.program,`uAltView`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTrailTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),1),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),2),e.uniform1i(e.getUniformLocation(this.program,`uEffect`),3),this.chunks=new jn(t,n),this.quads=new An(e,this.chunks)}setAltView(e){this.altView=e}setAffiliationTex(e){this.affiliationTex=e}setLiveRef(e){this.liveTrailRef=e,this.trailsDirty=!0,this.fullUploadPending=!0,this.dirtyRowMin=1/0,this.dirtyRowMax=-1,this.scatter.clear(),this.scatterRowMin=1/0,this.scatterRowMax=-1,this.chunks.readRows(e)}applyLiveDelta(e,t,n,r){this.liveTrailRef=e,this.markTrails(e,n,r);let i=this.dirtyRowMax>=0;if(!this.fullUploadPending&&!i&&r&&r.length>0&&this.scatter.count+r.length<8192){for(let t=0;t<r.length;t++){let n=r[t],i=n%this.mapW,a=(n-i)/this.mapW;this.scatter.push(i,a,e[n]),a<this.scatterRowMin&&(this.scatterRowMin=a),a>this.scatterRowMax&&(this.scatterRowMax=a)}this.trailsDirty=!0;return}this.scatter.count>0&&this.scatterRowMax>=0&&(this.dirtyRowMin=Math.min(this.dirtyRowMin,this.scatterRowMin),this.dirtyRowMax=Math.max(this.dirtyRowMax,this.scatterRowMax)),this.scatter.clear(),this.scatterRowMin=1/0,this.scatterRowMax=-1,n>=0&&(this.fullUploadPending||(this.dirtyRowMin=Math.min(this.dirtyRowMin,t),this.dirtyRowMax=Math.max(this.dirtyRowMax,n))),this.trailsDirty=!0}markTrails(e,t,n){if(n===void 0){t>=0&&this.chunks.markAll();return}for(let t of n){if(e[t]===0)continue;let n=t%this.mapW;this.chunks.mark(n,(t-n)/this.mapW)}}pruneChunks(){let e=performance.now();this.liveTrailRef===null||e-this.prunedAt<ur||(this.prunedAt=e,this.chunks.prune(this.liveTrailRef))}flushTexture(){if(!this.trailsDirty)return;if(this.scatter.count>0){this.scatter.flush(),this.scatterRowMin=1/0,this.scatterRowMax=-1,this.trailsDirty=!1;return}let e=this.liveTrailRef;if(e===null)return;let t=this.gl;if(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.trailTex),this.dirtyRowMax>=0){let n=this.dirtyRowMin,r=this.dirtyRowMax-n+1,i=n*this.mapW;t.texSubImage2D(t.TEXTURE_2D,0,0,n,this.mapW,r,t.RED_INTEGER,t.UNSIGNED_SHORT,e.subarray(i,i+r*this.mapW))}else this.fullUploadPending&&t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.mapW,this.mapH,t.RED_INTEGER,t.UNSIGNED_SHORT,e);this.fullUploadPending=!1,this.dirtyRowMin=1/0,this.dirtyRowMax=-1,this.trailsDirty=!1}draw(e){if(this.flushTexture(),this.pruneChunks(),!this.quads.prepare())return;let t=this.gl;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uMapSize,this.mapW,this.mapH),t.uniform1f(this.uTrailAlpha,this.settings.mapOverlay.trailAlpha),t.uniform1f(this.uTime,(performance.now()-this.startTime)/1e3),t.uniform1i(this.uAltView,+!!this.altView),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.trailTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.paletteTex),this.affiliationTex&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.affiliationTex)),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.effectTex),this.quads.draw()}dispose(){this.gl.deleteProgram(this.program),this.quads.dispose(),this.scatter.dispose()}},fr=`#version 300 es
precision highp float;

uniform float uShadow; // 1 = draw the unit's cast shadow only
uniform sampler2D uPalette;
uniform sampler2D uAtlas;         // RG8: material, light (unit_atlas.py)
uniform sampler2D uAffiliation;   // 256×2 RGBA8 — row 1 = unit affiliation
uniform sampler2D uEffect;        // RGBA32F — shared effect palette, keyed by
                                  //   ownerID. The warship block starts at row
                                  //   WARSHIP_EFFECT_ROW_BASE and the train
                                  //   block at TRAIN_EFFECT_ROW_BASE; same
                                  //   layout as trail/structure.frag.glsl (row r =
                                  //   color r's rgb; row 0.a = count,
                                  //   1.a = styleId, 2.a = scalar0,
                                  //   3.a = scalar1)
uniform float uTime;              // seconds, for animated effect styles
uniform float uTick;
uniform float uFlickerSpeed;
uniform vec3  uAngryColor;
uniform int   uAltView;
uniform vec3  uSelfColor;         // affiliation self/ally colors (alt-view trade ships)
uniform vec3  uAllyColor;
uniform vec3  uGlowColor;
uniform float uGlowStrength;
uniform float uGlowInner;
uniform float uUntargetableAlpha;

in vec2  vQuadPos;
in vec2  vCellUV;
in vec2  vWorldPos;
flat in ivec2 vCell;
flat in float vSide;
flat in float vAtlasCol;
flat in float vOwnerID;
flat in float vFlags;
flat in float vHash;
flat in float vGlow;
flat in float vGone;
flat in vec2 vAxis;

out vec4 fragColor;

// Red → orange → yellow → white: what burns on a missile.
const vec3 HOT[4] = vec3[4](
  vec3(0.93, 0.24, 0.12),
  vec3(1.0, 0.55, 0.12),
  vec3(1.0, 0.85, 0.3),
  vec3(1.0, 0.98, 0.88)
);

// Materials, in the order of unit_atlas.py's MATERIALS (0 = nothing).
const int INK = 1;
const int SIDE = 2;
const int MAIN = 3;
const int HOT_BAND = 8;
const int LAMP = 9;
const int FLAME = 10;
const int PROP = 11;
const vec3 PLAIN[13] = vec3[13](
  vec3(0.0),               // nothing
  vec3(0.0),               // ink: from the owner's border colour
  vec3(0.0),               // side: the owner's border colour
  vec3(0.0),               // main: the owner's territory colour
  vec3(0.67, 0.69, 0.73),  // steel
  vec3(0.34, 0.36, 0.41),  // deck
  vec3(0.96, 0.91, 0.81),  // cream
  vec3(0.23, 0.34, 0.49),  // glass
  vec3(1.0),               // hot: cycles
  vec3(1.0, 0.94, 0.67),   // lamp: blinks
  vec3(1.0, 0.59, 0.2),    // flame: flickers
  vec3(0.8, 0.83, 0.88),   // propeller: spins
  vec3(0.71, 0.52, 0.33)   // wood
);

bool flagged(int flag) {
  return abs(vFlags - float(flag)) < 0.1;
}

// Material and light of the picture's pixel under \`uv\`; 0 outside it.
vec2 atlas(vec2 uv) {
  if (uv.x < 0.0 || uv.x >= 1.0 || uv.y < 0.0 || uv.y >= 1.0) return vec2(0.0);
  return texelFetch(uAtlas, vCell + ivec2(uv * vSide), 0).rg;
}

// The owner's sprite cosmetic color, if equipped, from the effect-palette
// block starting at row rowBase (the warship or train block). Returns false
// when the owner has no effect in that block (count 0).
//
// \`coord\` positions the gradient: with iconSpace the caller passes the sprite
// diagonal in 0..1 (the palette spans the sprite once, sliding one cycle every
// colorSize · count / movementSpeed seconds — structure.frag.glsl semantics);
// otherwise it passes the world diagonal x + y (colorSize = band width in
// tiles, movementSpeed = tiles/sec — trail.frag.glsl semantics).
bool spriteEffectColor(int rowBase, int owner, float coord, bool iconSpace, out vec3 color) {
  int count = int(texelFetch(uEffect, ivec2(owner, rowBase), 0).a + 0.5);
  if (count <= 0) return false;
  if (count == 1) {
    // Single color — flat recolor.
    color = texelFetch(uEffect, ivec2(owner, rowBase), 0).rgb;
  } else if (int(texelFetch(uEffect, ivec2(owner, rowBase + 1), 0).a + 0.5) == 1) {
    // transition — one color at a time, cross-fading through the list.
    // frequency = color changes per second.
    float frequency = texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a;
    float t = uTime * frequency;
    int i = int(t) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(t));
  } else {
    // gradient — cyclic palette along \`coord\` (see above), scrolling over
    // time.
    float colorSize = max(texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a, 0.001);
    float movementSpeed = texelFetch(uEffect, ivec2(owner, rowBase + 3), 0).a;
    float cycle = colorSize * float(count);
    float c = iconSpace ? coord : coord / cycle;
    float phase = fract(c - uTime * movementSpeed / cycle);
    float f = phase * float(count);
    int i = int(f) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(f));
  }
  return true;
}

// One pixel of the unit, in its owner's colours, under the light it was
// photographed in: violet shade, white sun.
vec4 paint(vec2 texel, vec3 hull, vec3 flank, float beat) {
  int m = int(texel.r * 255.0 / 16.0 + 0.5);
  if (m == 0) return vec4(0.0);
  vec3 c = PLAIN[m];
  if (m == INK) return vec4(flank * 0.3, 1.0);
  if (m == SIDE) c = flank;
  else if (m == MAIN) c = hull;
  else if (m == HOT_BAND) c = HOT[int(beat) % 4];
  else if (m == LAMP) c = mix(c * 0.45, c, step(0.5, fract(uTime * 0.9 + vHash)));
  else if (m == FLAME) c = HOT[1 + int(uTime * 14.0 + vHash * 8.0) % 3];
  else if (m == PROP) return vec4(c, 0.35 + 0.4 * step(0.5, fract(uTime * 9.0 + vHash)));
  float k = texel.g;
  c = k <= 0.5 ? c * mix(vec3(0.42, 0.38, 0.55), vec3(1.0), k * 2.0)
               : mix(c, vec3(1.0), (k - 0.5) * 1.1);
  return vec4(c, 1.0);
}

// A ship in its last moments, on its picture's own pixels. The sea takes it
// from the break outward (or, whole, from the bow back): what it has taken is
// seen through the water, and foam runs along the line. The bow rears up and
// shows its burning decks, the stern rolls over and shows its keel. A great
// ship is thrown out of the water first, and snaps as it falls back.
vec3 burning(float seed) {
  return HOT[int(uTime * 12.0 + seed * 7.0) % 3];
}

vec4 keel(float along, float u, float torn) {
  vec3 c = mix(vec3(0.5, 0.13, 0.13), vec3(0.74, 0.25, 0.2), step(0.62, u));
  c = u < 0.2 ? vec3(0.27, 0.07, 0.1) : c;
  if (torn > 0.86) c *= 0.75;                             // rust
  if (along > 0.44 && abs(abs(u - 0.5) - 0.2) < 0.08) c = vec3(0.9, 0.68, 0.32); // propellers
  return vec4(c, 1.0);
}

vec4 goesUnder(vec2 uv, vec3 hull, vec3 flank, float beat) {
  bool whole = flagged(FLAG_DIVES);
  bool great = flagged(FLAG_BREAKS);
  float g = vGone;
  // How far apart the halves are, how far they have tipped, how far the
  // water has come.
  float open = great ? 0.5 * smoothstep(0.15, 0.2, g) + 0.5 * smoothstep(0.2, 0.75, g)
                     : smoothstep(0.06, 0.8, g);
  float tip = great ? smoothstep(0.2, 0.78, g) : smoothstep(0.1, 0.85, g);
  float sea = great ? smoothstep(0.26, 0.97, g) : smoothstep(0.12, 0.96, g);
  float wide = great ? 0.38 : 0.3;
  float px = 1.0 / vSide;

  vec2 p = (floor(uv * vSide) + 0.5) * px - 0.5;
  float torn = fract(sin(dot(floor(p * vSide), vec2(12.9898, 78.233))) * 43758.5453);
  vec2 across = vec2(-vAxis.y, vAxis.x);
  vec2 q = vec2(dot(p, vAxis), dot(p, across));
  vec4 best = vec4(0.0);
  for (int i = 0; i < 2; i++) {
    if (whole && i == 1) break;
    float s = i == 0 ? 1.0 : -1.0;
    vec2 h = q;
    float line;          // > 0: still above the water
    float shown = 0.0;   // width of keel in sight
    float deck = wide;   // width of deck in sight
    bool inside = false;
    if (whole) {
      line = 0.5 - h.x - mix(-0.05, 1.08, g);
    } else {
      h -= vec2(s * open * (great ? 0.17 : 0.13), s * open * (great ? 0.05 : 0.02));
      float turn = s * open * (great ? 0.55 : 0.5);
      h = vec2(h.x * cos(turn) + h.y * sin(turn), -h.x * sin(turn) + h.y * cos(turn));
      float pitch = tip * (i == 0 ? 1.12 : 0.5);
      float x = h.x * s / cos(pitch);
      // The bow stands up: the cut through its decks comes into view.
      float cut = i == 0 ? wide * 0.62 * sin(pitch) : 0.0;
      if (h.x * s < 0.0) {
        if (h.x * s < -cut || abs(h.y) > wide * 0.42) continue;
        inside = true;
        x = 0.0;
      } else if (open > 0.0 && x < 0.012 + torn * 0.04 && !inside && cut < px) {
        continue;        // jagged where it broke
      }
      line = x - mix(-0.04, 0.52, sea);
      h.x = s * x;
      if (i == 1) {
        float roll = tip * 2.5;
        shown = wide * (0.5 * sin(roll) + max(0.0, -cos(roll)));
        deck = wide * max(0.0, cos(roll));
      }
    }
    vec4 c;
    if (inside) {
      // Four decks, lit by the fire in them.
      float storey = floor((h.y / wide + 0.5) * 7.0);
      c = mod(storey, 2.0) < 0.5 ? vec4(flank * 0.25, 1.0)
                                 : vec4(burning(torn) * (1.0 - 0.6 * g), 1.0);
    } else {
      float u = h.y + (shown + deck) * 0.5;
      bool under = u < shown;
      float y = whole ? h.y
              : under ? (u / max(shown, 1e-4) - 0.5) * wide
                      : ((u - shown) / max(deck, 1e-4) - 0.5) * wide;
      if (!whole && (u < 0.0 || u > shown + deck)) y = 9.0;
      vec2 at = vAxis * h.x + across * y;
      vec2 texel = atlas(at + 0.5);
      if (texel.r > 0.0) {
        c = under ? keel(abs(h.x), u / shown, torn) : paint(texel, hull, flank, beat);
        if (!whole && !under) c.rgb *= 1.0 - 0.45 * smoothstep(0.0, 0.5, g) * step(0.35, torn);
        // The keel splits: light comes through before it breaks.
        if (great && open <= 0.0 && abs(h.x) < 0.02 + 0.05 * torn * smoothstep(0.02, 0.15, g)) {
          c = vec4(burning(torn), 1.0);
        }
      } else {
        // Foam all round what is still up.
        float side = h.y - sign(h.y) * 1.7 * px;
        float v = side + (shown + deck) * 0.5;
        float near = shown > v ? (v / max(shown, 1e-4) - 0.5) * wide
                               : ((v - shown) / max(deck, 1e-4) - 0.5) * wide;
        if (whole) near = side;
        if (line < -0.02 || torn < 0.45 + g * 0.4 ||
            atlas(vAxis * h.x * 0.97 + across * near + 0.5).r == 0.0) continue;
        c = vec4(0.88, 0.95, 1.0, 0.75);
      }
    }
    if (line < 0.0) {
      c.rgb = mix(c.rgb, vec3(0.12, 0.3, 0.46), 0.62);
      c.a *= max(0.0, 0.62 + line * 2.4) * (1.0 - smoothstep(0.8, 1.0, g));
    } else if (line < 1.5 * px && sea > 0.0) {
      c = vec4(0.94, 0.98, 1.0, 1.0);
    }
    if (c.a > best.a) best = c;
  }
  return best;
}

void main() {
  // Untargetable nukes render translucent so players know SAMs can't hit them
  float alphaMul = flagged(FLAG_FLICKER_UNTARGETABLE) ? uUntargetableAlpha : 1.0;

  // SovNation 3D: the shadow pass draws each unit's silhouette, offset by
  // its height (see the vertex shader), as a soft dark stain on the map.
  if (uShadow > 0.5) {
    if (atlas(vCellUV).r == 0.0) discard;
    if (vFlags > float(FLAG_SINKS) - 0.1) alphaMul *= 1.0 - smoothstep(0.8, 1.0, vGone);
    fragColor = vec4(0.04, 0.03, 0.07, 0.34 * alphaMul);
    return;
  }

  // Player color lookup from palette
  float u = (vOwnerID + 0.5) / float(PALETTE_SIZE);
  vec3 hull = texture(uPalette, vec2(u, 0.25)).rgb;
  vec3 flank = texture(uPalette, vec2(u, 0.75)).rgb;

  // warship cosmetic: recolor the hull with the owner's effect (raw catalog
  // colors, like trails). The sides keep the player color so ownership stays
  // readable, and combat signals win (angry red, retreat blink).
  if (abs(vAtlasCol - float(WARSHIP_COL)) < 0.1) {
    vec3 effectRGB;
    float dn = (vCellUV.x + vCellUV.y) * 0.5; // sprite diagonal, 0..1
    if (spriteEffectColor(WARSHIP_EFFECT_ROW_BASE, int(vOwnerID + 0.5), dn, true, effectRGB)) {
      hull = effectRGB;
    }
  }
  // train cosmetic: the last three columns. World-space gradient (like trails
  // and the railroad effect), so that it runs along the whole train.
  if (vAtlasCol > float(TRAIN_FIRST_COL) - 0.1) {
    vec3 effectRGB;
    float diag = vWorldPos.x + vWorldPos.y;
    if (spriteEffectColor(TRAIN_EFFECT_ROW_BASE, int(vOwnerID + 0.5), diag, false, effectRGB)) {
      hull = effectRGB;
      flank = effectRGB * 0.6;
    }
  }
  if (flagged(FLAG_ANGRY)) {
    hull = uAngryColor;
  } else if (flagged(FLAG_RETREATING)) {
    // Fleeing to port: the hull goes dark and back.
    hull *= step(0.5, fract(uTick * 0.07)) > 0.5 ? 0.12 : 1.0;
  }

  // Four samples a screen pixel, so that the picture keeps even pixels at any
  // zoom: art pixels are rarely a whole number of screen pixels.
  float beat = uTick * uFlickerSpeed * 4.0 + vHash * 4.0;
  if (uAltView == 0 &&
      (flagged(FLAG_SINKS) || flagged(FLAG_DIVES) || flagged(FLAG_BREAKS))) {
    fragColor = goesUnder(vCellUV, hull, flank, beat);
    if (fragColor.a < 0.01) discard;
    return;
  }
  vec2 px = vec2(dFdx(vCellUV.x), dFdy(vCellUV.y)) * 0.25;
  vec4 sum = vec4(0.0);
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i & 1, i >> 1) * 2.0 - 1.0;
    vec4 p = paint(atlas(vCellUV + o * px), hull, flank, beat);
    sum += vec4(p.rgb * p.a, p.a);
  }
  float alpha = sum.a * 0.25;

  if (alpha < 0.01) {
    // Around the big bombs, a halo in the map's own pixels: rings of dots
    // that thin out.
    if (vGlow > 0.0 && uAltView == 0) {
      vec2 cell = floor(vQuadPos * float(GLOW_CELLS));
      float d = length((cell + 0.5) / float(GLOW_CELLS) - 0.5) * 2.0;
      float pulse = 0.8 + 0.2 * step(0.5, fract(uTime * 1.6 + vHash));
      float g = (1.0 - smoothstep(uGlowInner * pulse, pulse, d)) * uGlowStrength;
      const float BAYER[16] = float[16](
        0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0,
        3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0
      );
      ivec2 q = ivec2(cell) & 3;
      if (g * 16.0 > BAYER[q.y * 4 + q.x] + 0.5) {
        vec3 c = mix(HOT[1], uGlowColor, step(d, 0.55));
        fragColor = vec4(c, (0.22 + 0.4 * g) * alphaMul);
        return;
      }
    }
    discard;
  }
  vec3 color = sum.rgb / sum.a;

  // Alt-view: solid affiliation color
  if (uAltView != 0) {
    // Trade ships: green if self is on either end, yellow if an ally is
    color = flagged(FLAG_TRADE_SELF) ? uSelfColor
      : flagged(FLAG_TRADE_FRIENDLY) ? uAllyColor
      : texelFetch(uAffiliation, ivec2(int(vOwnerID), 1), 0).rgb;
  } else if (flagged(FLAG_OUT_OF_SERVICE)) {
    // No planes, no landing: lights out.
    color = mix(color, vec3(dot(color, vec3(0.3, 0.5, 0.2))), 0.55) * 0.42;
  } else if (flagged(FLAG_LEAVES) || flagged(FLAG_STAYS)) {
    // Taken away pixel by pixel.
    vec2 at = floor(vCellUV * vSide);
    float speck = fract(sin(dot(at, vec2(12.9898, 78.233))) * 43758.5453);
    if (speck < smoothstep(0.72, 1.0, vGone)) discard;
  } else if (flagged(FLAG_FALLS)) {
    // Charred, and lit by its own fire.
    float glow = step(0.5, fract(uTime * 11.0 + vCellUV.x * 3.0));
    color = mix(color * (1.0 - 0.6 * vGone), vec3(1.0, 0.5, 0.15), 0.22 * glow);
  } else if (flagged(FLAG_SUBMERGED)) {
    color = mix(color, vec3(0.16, 0.32, 0.46), 0.5);
    alphaMul = 0.6;
  }
  fragColor = vec4(color, alpha * alphaMul);
}
`,pr=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

// Per-instance attributes
layout(location = 1) in vec3 aInstPos;   // x, y, ownerID
layout(location = 2) in vec4 aInstFlags; // atlas column, flags, heading, gone (uint8→float)
layout(location = 3) in vec2 aInstLast;  // x, y a tick ago

uniform mat3  uCamera;
uniform float uShadow;   // 1 = shadow pass: offset by the unit's height
uniform float uAlong;    // 0..1, how far into the current tick
uniform float uUnitSize; // tiles
uniform float uZoom;     // screen pixels per tile
uniform float uDpr;      // screen pixels per CSS pixel
uniform float uGlowScale; // how much wider than the unit its halo reaches

// Per atlas column: size (x uUnitSize), least size (CSS pixels), height above
// the ground (for its shadow), size of its medal (0: none).
uniform vec4 uLook[ATLAS_COLS];

out vec2 vQuadPos;  // quad coords [0,1], halo included
out vec2 vCellUV;   // cell coords [0,1]; outside is halo only
out vec2 vWorldPos; // tile coords, for the train effect's gradient
flat out ivec2 vCell;    // top-left corner of its picture in the atlas
flat out float vSide;    // side of that picture, atlas pixels
flat out float vAtlasCol;
flat out float vOwnerID;
flat out float vFlags;
flat out float vHash;    // its heading, 0..1: shifts the blinking from one to the next
flat out float vGlow;    // strength of the halo, 0 for most
flat out float vGone;    // a wreck: 0..1, how far gone it is
flat out vec2 vAxis;     // a wreck: the way its hull points

void main() {
  float col = aInstFlags.x;
  int c = int(col + 0.5);
  vec4 look = uLook[c];
  vAtlasCol = col;
  vOwnerID = aInstPos.z;
  vFlags = aInstFlags.y;
  vHash = aInstFlags.z / 256.0;

  // Units move tile by tile, once a tick: glide from one to the next.
  vec2 at = mix(aInstLast, aInstPos.xy, uAlong) + 0.5;

  float zoom = max(uZoom, 1e-4);
  float css = uDpr / zoom; // tiles per CSS pixel
  // Seen from afar, what counts wears a medal of a constant size.
  bool wreck = vFlags > float(FLAG_SINKS) - 0.1;
  bool falls = abs(vFlags - float(FLAG_FALLS)) < 0.1;
  vGone = aInstFlags.w / 255.0;
  float turn = aInstFlags.z / 256.0 * 6.2831853;
  vAxis = vec2(cos(turn), sin(turn));
  bool medal = !wreck && look.w > 0.0 && uUnitSize < float(MEDAL_BELOW_PX) * css;
  float size = medal
    ? look.w * max(uUnitSize, float(MEDAL_LEAST_PX) * css)
    : max(uUnitSize * look.x, look.y * css);
  if (falls) size *= 1.0 - 0.5 * vGone;
  // A great ship is lifted out of the water by what blows up under it.
  bool breaks = abs(vFlags - float(FLAG_BREAKS)) < 0.1;
  float thrown = breaks ? sin(3.14159 * clamp((vGone - 0.115) / 0.09, 0.0, 1.0)) : 0.0;
  size *= 1.0 + 0.34 * thrown;
  // A plane that leaves climbs.
  bool leaves = abs(vFlags - float(FLAG_LEAVES)) < 0.1;
  bool whole = falls || leaves || abs(vFlags - float(FLAG_STAYS)) < 0.1;
  if (leaves) size *= 1.0 + 0.2 * vGone;

  // The largest picture that still has a screen pixel for each of its own.
  float px = size * zoom;
  int block = medal ? 3 : px >= 64.0 * 1.15 ? 0 : px >= 32.0 * 1.1 ? 1 : 2;
  const ivec3 BLOCKS[4] = ivec3[4](
    ivec3(64, 0, 0),
    ivec3(32, ATLAS_COLS * 64, 0),
    ivec3(16, ATLAS_COLS * 96, 0),
    ivec3(MEDAL_CELL, ATLAS_COLS * 64, HEADINGS * 32)
  );
  ivec3 b = BLOCKS[block];
  int row = int(aInstFlags.z * float(HEADINGS) / 256.0 + 0.5) % HEADINGS;
  vCell = b.yz + ivec2(c, row) * b.x;
  vSide = float(b.x);

  vGlow = col > float(GLOW_FIRST_COL) - 0.5 && col < float(GLOW_LAST_COL) + 0.5
    ? 1.0 : 0.0;
  // The two halves of a ship drift out of its cell.
  float scale = vGlow > 0.5 && uShadow < 0.5 ? uGlowScale
              : wreck && !whole ? (breaks ? 1.8 : 1.5) : 1.0;

  // The light is up-left, so shadows fall down-right, further for what flies.
  if (uShadow > 0.5) {
    float lift = medal ? 0.08 : falls ? look.z * (1.0 - vGone)
               : breaks ? look.z + 0.55 * thrown
               : leaves ? look.z * (1.0 + vGone) : look.z;
    at += vec2(0.55, 0.68) * size * lift;
    // Under water: nothing to cast one.
    if (abs(vFlags - float(FLAG_SUBMERGED)) < 0.1) size = 0.0;
    if (wreck && !whole && vGone > (breaks ? 0.2 : 0.12)) size = 0.0;
  }
  vec2 worldPos = at + (aPos - 0.5) * size * scale;
  vWorldPos = worldPos;
  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vQuadPos = aPos;
  vCellUV = (aPos - 0.5) * scale + 0.5;
}
`,mr=`#version 300 es
precision highp float;
precision highp usampler2D;

// What a ship leaves on the water: two arms opening from its bow, churned
// foam behind its stern, and the ripples it draws between them. The foam is
// worked out from the place on the water, so that it stays there while the
// ship goes on. Whole pixels on the map's grid; none on land.
uniform usampler2D uTerrainBytes; // bit 7: land
uniform float uPixel; // side of one drawn pixel, tiles
uniform float uTime;  // s

in vec2 vWorld;
flat in vec2 vAt;
flat in vec2 vAxis;
flat in vec3 vBody;
out vec4 fragColor;

const vec3 WHITE = vec3(0.95, 0.98, 1.0);
const vec3 PALE = vec3(0.71, 0.84, 0.93);

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 cell = floor(vWorld / uPixel);
  vec2 w = (cell + 0.5) * uPixel;
  vec2 q = w - vAt;
  float L = vBody.x, W = vBody.y, power = vBody.z;
  float back = 0.44 * L - dot(q, vAxis);            // from the bow, sternward
  float side = abs(dot(q, vec2(-vAxis.y, vAxis.x))); // from its line
  float reach = L * (0.95 + 1.3 * power);
  float far = back / reach;
  if (far < 0.0 || far > 1.0) discard;

  ivec2 tile = ivec2(floor(w));
  ivec2 size = textureSize(uTerrainBytes, 0);
  if (tile.x < 0 || tile.y < 0 || tile.x >= size.x || tile.y >= size.y) discard;
  if ((texelFetch(uTerrainBytes, tile, 0).r & 128u) != 0u) discard;

  float fine = noise(w * 1.9 + vec2(uTime * 0.25, 0.0));
  float wide = noise(w * 0.55 + vec2(0.0, uTime * 0.3));
  float left = (1.0 - far) * (0.45 + 0.55 * power);  // how much is left of it
  float stern = back - 0.88 * L;
  // The arms are crests in echelon, each a little further out than the last.
  float crest = max(L * 0.24, uPixel * 7.0);
  float at = fract(back / crest + wide * 0.5);
  float arm = W * 0.33 + max(0.0, back - 0.05 * L) * 0.15 + uPixel * 1.8 * at;
  float line = uPixel * (0.5 + 0.6 * left);

  vec4 c = vec4(0.0);
  // Ripples across, between the arms.
  float beat = fract(back / max(L * 0.2, uPixel * 5.0) + side * side * 0.012);
  if (side < arm && stern > -0.3 * L && beat < 0.24 && fine < left * 0.95 - 0.1) {
    c = vec4(PALE, 0.4);
  }
  // Arms: white near the ship, worn out far behind.
  if (abs(side - arm) < line && at < 0.8 && fine < left * 1.35) {
    c = left > 0.62 + (wide - 0.5) * 0.4 ? vec4(WHITE, 0.92) : vec4(PALE, 0.7);
  }
  // Foam churned by its screws.
  float lane = W * (0.3 + 0.16 * far);
  if (stern > 0.0 && side < lane) {
    float froth = noise(w * 1.25 + vec2(uTime * 0.5, -uTime * 0.4)) * 0.65 + fine * 0.35;
    float keep = left * 1.25 - 0.12 * side / lane;
    if (froth < keep) c = froth < keep - 0.26 ? vec4(WHITE, 0.95) : vec4(PALE, 0.75);
  }
  if (c.a <= 0.0) discard;
  fragColor = c;
}
`,hr=`#version 300 es
precision highp float;

// SovNation wakes: one quad behind each ship under way.
layout(location = 0) in vec2 aCorner; // 0..1
layout(location = 1) in vec4 aShip;   // x, y; x, y a tick ago (tiles)
layout(location = 2) in vec4 aBody;   // heading (rad), length, width (tiles), power (0..1)

uniform mat3 uCamera;
uniform float uAlong; // 0..1, how far into the current tick

out vec2 vWorld;
flat out vec2 vAt;
flat out vec2 vAxis;
flat out vec3 vBody; // length, width, power

void main() {
  vAt = mix(aShip.zw, aShip.xy, uAlong) + 0.5;
  vAxis = vec2(cos(aBody.x), sin(aBody.x));
  vBody = aBody.yzw;
  float half_ = aBody.y * 1.5;
  vWorld = vAt - vAxis * aBody.y * 0.95 + (aCorner * 2.0 - 1.0) * half_;
  vec3 clip = uCamera * vec3(vWorld, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,gr=8,_r=.12,vr=.45,yr=class{constructor(){this.powers=new Map,this.next=new Map}of(e,t){let n=this.powers.get(e)??0,r=n+(+!!t-n)*_r;return this.next.set(e,r),Math.min(1,r/vr)}turn(){this.powers=this.next,this.next=new Map}},br=class{constructor(e,t){this.gl=e,this.terrainBytesTex=t,this.count=0,this.program=N(e,hr,mr,`WakePass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uAlong=e.getUniformLocation(this.program,`uAlong`),this.uPixel=e.getUniformLocation(this.program,`uPixel`),this.uTime=e.getUniformLocation(this.program,`uTime`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTerrainBytes`),0),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.buf=new R(e,e.createBuffer(),64,gr);for(let t=0;t<2;t++)e.enableVertexAttribArray(1+t),e.vertexAttribPointer(1+t,4,e.FLOAT,!1,gr*4,t*16),e.vertexAttribDivisor(1+t,1);e.bindVertexArray(null)}set(e){if(this.count=e.length,this.count===0)return;this.buf.ensureCapacity(this.count);let t=this.buf.float32,n=0;for(let r of e)t[n++]=r.x,t[n++]=r.y,t[n++]=r.lastX,t[n++]=r.lastY,t[n++]=r.heading,t[n++]=r.length,t[n++]=r.width,t[n++]=r.power;let r=this.gl;r.bindBuffer(r.ARRAY_BUFFER,this.buf.buffer),r.bufferSubData(r.ARRAY_BUFFER,0,t,0,n)}draw(e,t,n,r){if(this.count===0)return;let i=this.gl;i.useProgram(this.program),i.uniformMatrix3fv(this.uCamera,!1,e),i.uniform1f(this.uAlong,t),i.uniform1f(this.uPixel,n),i.uniform1f(this.uTime,r),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.terrainBytesTex),i.bindVertexArray(this.vao),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,this.count),i.bindVertexArray(null)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.buf.dispose(),e.deleteBuffer(this.quad),e.deleteVertexArray(this.vao)}},xr=n(`atlases/unit-atlas.png`),X=Object.keys(qt),Sr=X.length,Cr=32,wr=28,Tr=X.indexOf(S),Er=X.indexOf(C),Dr=44,Or=X.indexOf(b),kr=26,Ar=20,jr=X.indexOf(`TrainEngine`),Z=6,Mr=Z*4,Q={FLAG_NORMAL:0,FLAG_FLICKER:1,FLAG_ANGRY:2,FLAG_TRADE_FRIENDLY:3,FLAG_RETREATING:4,FLAG_FLICKER_UNTARGETABLE:5,FLAG_TRADE_SELF:6,FLAG_OUT_OF_SERVICE:7,FLAG_SUBMERGED:8,FLAG_SINKS:9,FLAG_FALLS:10,FLAG_DIVES:11,FLAG_BREAKS:12,FLAG_LEAVES:13,FLAG_STAYS:14},Nr={[B.Sinks]:Q.FLAG_SINKS,[B.Falls]:Q.FLAG_FALLS,[B.Dives]:Q.FLAG_DIVES,[B.Breaks]:Q.FLAG_BREAKS,[B.Leaves]:Q.FLAG_LEAVES,[B.Stays]:Q.FLAG_STAYS};function Pr(e,t,n){return e.retreating||e.health!==null&&e.health<t*.5||(e.conversionEnd??0)>n}var Fr=X.indexOf(`TrainEngine`),Ir=X.indexOf(`TrainCarriage`),Lr=X.indexOf(`TrainCarriageLoaded`),Rr=new Set([O,x,S,C,ne,re,w]),zr=[`uCamera`,`uShadow`,`uAlong`,`uTick`,`uTime`,`uUnitSize`,`uZoom`,`uDpr`,`uLook`,`uFlickerSpeed`,`uAngryColor`,`uAltView`,`uSelfColor`,`uAllyColor`,`uGlowScale`,`uGlowColor`,`uGlowStrength`,`uGlowInner`,`uUntargetableAlpha`],Br=new Set([T,b,E,v,y]),Vr=1.1,Hr=60;function Ur(e,t,n){return Math.min(1,Math.max(0,(e-t)/n))}function Wr(e,t,n){let r=e.createVertexArray();return e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,t),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,Mr,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,Mr,12),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,2,e.FLOAT,!1,Mr,16),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),r}var Gr=class{constructor(e,t,n,r,i,a,s){this.zoom=1,this.affiliationTex=null,this.altView=!1,this.groundCount=0,this.missileCount=0,this.wrecks=new sn(()=>performance.now()/1e3),this.wakePower=new yr,this.lastUnitsUpdateMs=0,this.headings=new Map,this.frameTick=0,this.lastGameTick=-1,this.startTime=performance.now(),this.typeToAtlasCol=new Map,this.localPlayerID=0,this.friendlyOwners=new Set,this.structures=new Map,this.gl=e,this.settings=i,this.mapW=t.mapWidth,this.paletteTex=n,this.effectTex=r,this.tickIntervalMs=a.msPerTick(),this.carrierHull=a.unitInfo(o.AircraftCarrier).maxHealth??1,this.wakes=new br(e,s);for(let e=0;e<t.unitTypes.length;e++){let n=X.indexOf(t.unitTypes[e]);n>=0&&this.typeToAtlasCol.set(t.unitTypes[e],n)}this.program=N(e,F(pr,{ATLAS_COLS:Sr,HEADINGS:Cr,MEDAL_CELL:wr,MEDAL_BELOW_PX:kr,MEDAL_LEAST_PX:Ar,GLOW_FIRST_COL:Tr,GLOW_LAST_COL:Er,...Q}),F(fr,{PALETTE_SIZE:j(),WARSHIP_COL:Or,WARSHIP_EFFECT_ROW_BASE:24,TRAIN_FIRST_COL:jr,TRAIN_EFFECT_ROW_BASE:32,GLOW_CELLS:Dr,...Q}),`UnitPass`),this.u=Object.fromEntries(zr.map(t=>[t,e.getUniformLocation(this.program,t)])),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),0),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),1),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),2),e.uniform1i(e.getUniformLocation(this.program,`uEffect`),3),e.uniform4fv(this.u.uLook,Object.values(qt).flatMap(e=>[e.size,e.least,e.lift,e.medal])),this.atlasTex=e.createTexture(),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.atlasTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.loadAtlas(),this.quadBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quadBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW);let c=e.createBuffer();this.groundBuf=new R(e,c,1024,Z),this.groundVao=Wr(e,this.quadBuf,c);let l=e.createBuffer();this.missileBuf=new R(e,l,512,Z),this.missileVao=Wr(e,this.quadBuf,l);let u=e.createBuffer();this.wreckBuf=new R(e,u,32,Z),this.wreckVao=Wr(e,this.quadBuf,u)}async loadAtlas(){let e=new Image;e.crossOrigin=`anonymous`,e.src=xr,await e.decode();let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.atlasTex),t.texImage2D(t.TEXTURE_2D,0,t.RG8,t.RG,t.UNSIGNED_BYTE,e)}emit(e,t,n,r,i){let a=e?this.missileBuf:this.groundBuf,o=e?this.missileCount++:this.groundCount++;a.ensureCapacity(o+1);let{float32:s,uint8:c}=a,l=t.pos%this.mapW,u=(t.pos-l)/this.mapW,d=t.lastPos%this.mapW,f=(t.lastPos-d)/this.mapW;Math.abs(d-l)+Math.abs(f-u)>Hr&&(d=l,f=u);let p=o*Z;s[p]=l,s[p+1]=u,s[p+2]=t.ownerID;let m=p*4+12;c[m]=n,c[m+1]=r,c[m+2]=i,c[m+3]=0,s[p+4]=d,s[p+5]=f}setZoom(e){this.zoom=e}setFrameTick(e){this.frameTick=e}updateUnits(e,t){if(t!==this.lastGameTick){this.lastGameTick=t;let e=performance.now(),n=Math.min(400,Math.max(20,e-this.lastUnitsUpdateMs));this.lastUnitsUpdateMs>0&&(this.tickIntervalMs+=(n-this.tickIntervalMs)*.2),this.lastUnitsUpdateMs=e}this.groundCount=0,this.missileCount=0;let n=new Map,r=[];for(let i of e.values()){if(!i.isActive||i.waitTicks>0||!this.shown(i))continue;let e=this.typeToAtlasCol.get(i.unitType);if(e===void 0&&i.unitType===`Train`){let t=i.trainType;e=t===_.Engine||t===_.TailEngine?Fr:i.loaded?Lr:Ir}if(e===void 0)continue;let a=$t(this.headings.get(i.id),i.lastPos,i.pos,this.mapW);n.set(i.id,a),Br.has(i.unitType)&&this.wake(i,a,r);let o=Rr.has(i.unitType),s=this.flagsOf(i,t),c=en(a);if(this.emit(o,i,e,s,c),i.unitType===`Shell`&&i.lastPos!==i.pos){let t={...i,pos:i.lastPos};this.emit(o,t,e,s,c)}}this.headings=n,this.wakePower.turn(),this.wakes.set(r);let i=this.gl;this.groundCount>0&&(i.bindBuffer(i.ARRAY_BUFFER,this.groundBuf.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,this.groundBuf.float32,0,this.groundCount*Z)),this.missileCount>0&&(i.bindBuffer(i.ARRAY_BUFFER,this.missileBuf.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,this.missileBuf.float32,0,this.missileCount*Z))}wake(e,t,n){let r=this.wakePower.of(e.id,e.lastPos!==e.pos),i=this.zoom/L();if(r<.05||i<Vr||e.unitType===`Submarine`&&!e.targetable)return;let a=qt[e.unitType].medal,o=this.settings.unit.unitSize*i;if(a>0&&o<kr)return;let s=e.pos%this.mapW,c=e.lastPos%this.mapW,l=(e.pos-s)/this.mapW,u=(e.lastPos-c)/this.mapW;if(Math.abs(c-s)+Math.abs(u-l)>Hr)return;let{length:d,width:f}=Zt(e.unitType,i);n.push({x:s,y:l,lastX:c,lastY:u,heading:t,length:d,width:f,power:a>0?r:r*.5})}shown(e){switch(e.unitType){case E:return e.targetable||this.isFriendly(e.ownerID);case D:return e.targetable;case O:return e.targetTile!==e.pos;default:return!0}}isFriendly(e){return e===this.localPlayerID||this.friendlyOwners.has(e)}flagsOf(e,t){switch(e.unitType){case y:return this.tradeFlag(e);case b:return e.retreating?Q.FLAG_RETREATING:e.targetUnitId===null?Q.FLAG_NORMAL:Q.FLAG_ANGRY;case T:return Pr(e,this.carrierHull,t)?Q.FLAG_OUT_OF_SERVICE:Q.FLAG_NORMAL;case E:return e.targetable?Q.FLAG_NORMAL:Q.FLAG_SUBMERGED;default:return Rr.has(e.unitType)?e.targetable?Q.FLAG_FLICKER:Q.FLAG_FLICKER_UNTARGETABLE:Q.FLAG_NORMAL}}tradeFlag(e){if(e.targetUnitId===null||this.localPlayerID===0)return Q.FLAG_NORMAL;let t=this.structures.get(e.targetUnitId);if(t===void 0)return Q.FLAG_NORMAL;let n=this.localPlayerID;return e.ownerID===n||t.ownerID===n?Q.FLAG_TRADE_SELF:this.isFriendly(e.ownerID)||this.isFriendly(t.ownerID)?Q.FLAG_TRADE_FRIENDLY:Q.FLAG_NORMAL}setAltView(e){this.altView=e}setAffiliationTex(e){this.affiliationTex=e}setLocalPlayer(e){this.localPlayerID=e}setAllies(e){this.friendlyOwners=e}setStructures(e){this.structures=e}bindProgram(e){let t=this.gl;t.useProgram(this.program);let n=this.settings.unit,r=this.u,i=performance.now();t.uniformMatrix3fv(r.uCamera,!1,e),t.uniform1f(r.uShadow,0),t.uniform1f(r.uAlong,Ur(i,this.lastUnitsUpdateMs,this.tickIntervalMs)),t.uniform1f(r.uTick,this.frameTick),t.uniform1f(r.uTime,(i-this.startTime)/1e3),t.uniform1f(r.uUnitSize,n.unitSize),t.uniform1f(r.uZoom,this.zoom),t.uniform1f(r.uDpr,L()),t.uniform1f(r.uFlickerSpeed,n.flickerSpeed),t.uniform3f(r.uAngryColor,n.angryR,n.angryG,n.angryB),t.uniform1i(r.uAltView,+!!this.altView);let a=this.settings.affiliation;t.uniform3f(r.uSelfColor,a.selfR,a.selfG,a.selfB),t.uniform3f(r.uAllyColor,a.allyR,a.allyG,a.allyB),t.uniform1f(r.uGlowScale,n.hBombGlowScale),t.uniform3f(r.uGlowColor,n.hBombGlowR,n.hBombGlowG,n.hBombGlowB),t.uniform1f(r.uGlowStrength,n.hBombGlowStrength),t.uniform1f(r.uGlowInner,n.hBombGlowInner),t.uniform1f(r.uUntargetableAlpha,n.untargetableAlpha),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.paletteTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.atlasTex),this.affiliationTex&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.affiliationTex)),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.effectTex)}addWreck(e){e.ending===B.Dives&&this.isFriendly(e.owner)||this.wrecks.add(e)}drawGround(e){let t=this.uploadWrecks();if(this.groundCount===0&&t===0)return;if(!this.altView){let t=performance.now();this.wakes.draw(e,Ur(t,this.lastUnitsUpdateMs,this.tickIntervalMs),ln(this.zoom/L()),(t-this.startTime)/1e3)}this.bindProgram(e);let n=this.gl;this.groundCount>0&&(n.bindVertexArray(this.groundVao),this.drawWithShadow(this.groundCount)),t>0&&(n.bindVertexArray(this.wreckVao),this.drawWithShadow(t))}uploadWrecks(){if(this.wrecks.size===0)return 0;let e=this.wrecks.views(),t=0;this.wreckBuf.ensureCapacity(e.length);let{float32:n,uint8:r}=this.wreckBuf;for(let i of e){let e=this.typeToAtlasCol.get(i.type);if(e===void 0)continue;let a=t++*Z;n[a]=n[a+4]=i.x-.5,n[a+1]=n[a+5]=i.y-.5,n[a+2]=i.owner;let o=a*4+12;r[o]=e,r[o+1]=Nr[i.ending],r[o+2]=i.turn,r[o+3]=i.gone}if(t===0)return 0;let i=this.gl;return i.bindBuffer(i.ARRAY_BUFFER,this.wreckBuf.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,n,0,t*Z),t}drawWithShadow(e){let t=this.gl;this.altView||(t.uniform1f(this.u.uShadow,1),t.drawArraysInstanced(t.TRIANGLES,0,6,e),t.uniform1f(this.u.uShadow,0)),t.drawArraysInstanced(t.TRIANGLES,0,6,e)}drawMissiles(e){this.missileCount!==0&&(this.bindProgram(e),this.gl.bindVertexArray(this.missileVao),this.drawWithShadow(this.missileCount))}dispose(){let e=this.gl;e.deleteProgram(this.program),this.wakes.dispose(),this.groundBuf.dispose(),this.missileBuf.dispose(),this.wreckBuf.dispose(),e.deleteBuffer(this.quadBuf),e.deleteVertexArray(this.groundVao),e.deleteVertexArray(this.missileVao),e.deleteVertexArray(this.wreckVao),e.deleteTexture(this.atlasTex)}};function Kr(e,t){if(t.name?.nameScaleFactor!==void 0&&(e.name.nameScaleFactor=t.name.nameScaleFactor),t.name?.cullThreshold!==void 0&&(e.name.cullThreshold=t.name.cullThreshold),t.name?.hoverFadeAlpha!==void 0&&(e.name.hoverFadeAlpha=t.name.hoverFadeAlpha),t.name?.hoverGlowWidth!==void 0&&(e.name.hoverGlowWidth=t.name.hoverGlowWidth),t.name?.hoverGlowAlpha!==void 0&&(e.name.hoverGlowAlpha=t.name.hoverGlowAlpha),t.cosmetics?.flagOpacity!==void 0&&(e.name.flagAlpha=t.cosmetics.flagOpacity),t.structure?.iconSize!==void 0&&(e.structure.iconSize=t.structure.iconSize),(t.structure?.classicIcons??!0)&&(e.structure.borderDarken=.7,e.structure.fillDarken=1,e.structure.iconDarken=.3,e.structure.iconAlpha=.9),t.structure?.classicNumbers!==void 0&&(e.structureLevel.classicFont=t.structure.classicNumbers),t.structure?.showDots===!1&&(e.structure.dotsZoomThreshold=0),t.mapOverlay?.navalHighlight!==void 0&&(e.mapOverlay.navalHighlight=t.mapOverlay.navalHighlight),t.mapOverlay?.highlightFillBrighten!==void 0&&(e.mapOverlay.highlightFillBrighten=t.mapOverlay.highlightFillBrighten),t.mapOverlay?.highlightBrighten!==void 0&&(e.mapOverlay.highlightBrighten=t.mapOverlay.highlightBrighten),t.mapOverlay?.highlightThicken!==void 0&&(e.mapOverlay.highlightThicken=t.mapOverlay.highlightThicken),t.mapOverlay?.territorySaturation!==void 0&&(e.mapOverlay.territorySaturation=t.mapOverlay.territorySaturation),t.mapOverlay?.territoryAlpha!==void 0&&(e.mapOverlay.territoryAlpha=t.mapOverlay.territoryAlpha),t.mapOverlay?.coordinateGridOpacity!==void 0&&(e.mapOverlay.coordinateGridOpacity=t.mapOverlay.coordinateGridOpacity),t.mapOverlay?.staleNukeColor!==void 0){let n=M(t.mapOverlay.staleNukeColor);n!==null&&(e.mapOverlay.staleNukeR=n[0]/255,e.mapOverlay.staleNukeG=n[1]/255,e.mapOverlay.staleNukeB=n[2]/255)}if(t.mapOverlay?.friendlyTintColor!==void 0&&$(t.mapOverlay.friendlyTintColor,(t,n,r)=>{e.mapOverlay.friendlyTintR=t,e.mapOverlay.friendlyTintG=n,e.mapOverlay.friendlyTintB=r}),t.mapOverlay?.embargoTintColor!==void 0&&$(t.mapOverlay.embargoTintColor,(t,n,r)=>{e.mapOverlay.embargoTintR=t,e.mapOverlay.embargoTintG=n,e.mapOverlay.embargoTintB=r}),t.mapOverlay?.friendlyTintRatio!==void 0&&(e.mapOverlay.friendlyTintRatio=t.mapOverlay.friendlyTintRatio),t.mapOverlay?.embargoTintRatio!==void 0&&(e.mapOverlay.embargoTintRatio=t.mapOverlay.embargoTintRatio),t.altView?.fillAlpha!==void 0&&(e.altView.fillAlpha=t.altView.fillAlpha),t.affiliation?.selfColor!==void 0&&$(t.affiliation.selfColor,(t,n,r)=>{e.affiliation.selfR=t,e.affiliation.selfG=n,e.affiliation.selfB=r}),t.affiliation?.allyColor!==void 0&&$(t.affiliation.allyColor,(t,n,r)=>{e.affiliation.allyR=t,e.affiliation.allyG=n,e.affiliation.allyB=r}),t.affiliation?.enemyColor!==void 0&&$(t.affiliation.enemyColor,(t,n,r)=>{e.affiliation.enemyR=t,e.affiliation.enemyG=n,e.affiliation.enemyB=r}),t.railroad?.railMinZoom!==void 0&&(e.railroad.railMinZoom=t.railroad.railMinZoom),t.railroad?.railThickness!==void 0&&(e.railroad.railThickness=t.railroad.railThickness),t.smallPlayerGlow?.strength!==void 0&&(e.smallPlayerGlow.strength=t.smallPlayerGlow.strength),t.passEnabled?.fx!==void 0&&(e.passEnabled.fx=t.passEnabled.fx),t.passEnabled?.fallout!==void 0&&(e.passEnabled.falloutBloom=t.passEnabled.fallout,e.passEnabled.falloutLight=t.passEnabled.fallout),t.terrain?.backgroundColor!==void 0&&(e.terrain.backgroundColor=t.terrain.backgroundColor),t.terrain?.oceanColor!==void 0&&(e.terrain.oceanColor=t.terrain.oceanColor),t.terrain?.sandColor!==void 0&&(e.terrain.sandColor=t.terrain.sandColor),t.terrain?.plainsColor!==void 0&&(e.terrain.plainsColor=t.terrain.plainsColor),t.terrain?.highlandColor!==void 0&&(e.terrain.highlandColor=t.terrain.highlandColor),t.terrain?.mountainColor!==void 0&&(e.terrain.mountainColor=t.terrain.mountainColor),t.lighting?.ambient!==void 0&&(e.lighting.ambient=t.lighting.ambient,e.lighting.enabled=t.lighting.ambient<1),t.lighting?.falloffPower!==void 0&&(e.lighting.falloffPower=t.lighting.falloffPower),t.name?.darkNames!==void 0){let n=t.name.darkNames;e.name.fillUsePlayerColor=!n,e.name.outlineUsePlayerColor=n;let r=+!n;e.name.outlineR=r,e.name.outlineG=r,e.name.outlineB=r}t.palette!==void 0&&(e.theme=f(t.palette))}function $(e,t){let n=M(e);n!==null&&t(n[0]/255,n[1]/255,n[2]/255)}var qr=1.5,Jr=4096;function Yr(e,t,n){let r=new Map;for(let n of e){let e=n%t,i=(n-e)/t,a=r.get(i);a===void 0?r.set(i,{min:e,max:e}):(e<a.min&&(a.min=e),e>a.max&&(a.max=e))}let i=[...r.keys()].sort((e,t)=>e-t),a=[];for(let e of i){let t=r.get(e),n=t.max-t.min+1,i=a[a.length-1];if(i&&i.y+i.h===e){let e=Math.min(i.x,t.min),r=Math.max(i.x+i.w-1,t.max),a=(r-e+1)*(i.h+1),o=i.sourceArea+n,s=a-o;if(a<=o*qr||s<=Jr){i.x=e,i.w=r-e+1,i.h++,i.sourceArea=o;continue}}a.push({x:t.min,y:e,w:n,h:1,sourceArea:n})}let o=0;for(let e of a)o+=e.w*e.h;let s=new Uint8Array(o),c=Array(a.length),l=0;for(let e=0;e<a.length;e++){let{x:r,y:i,w:o,h:u}=a[e];for(let e=0;e<u;e++){let a=(i+e)*t;for(let e=0;e<o;e++)s[l++]=n(a+r+e)}c[e]={x:r,y:i,w:o,h:u}}return{rects:c,bytes:s}}function Xr(e,t){t.changedTiles?(t.changedTiles.length>0&&e.uploadLiveDelta(t.tileState,t.changedTiles),t.trailDirtyRowMax>=0&&e.uploadLiveTrailDelta(t.trailState,t.trailDirtyRowMin,t.trailDirtyRowMax,t.changedTrailTiles)):e.uploadTileAndTrailState(t.tileState,t.trailState),e.updateSpiralRibbons(t.spiralRibbons),t.railroadDirty&&(e.uploadRailroadState(t.railroadState,t.railroadDirtyRowMin,t.railroadDirtyRowMax),t.revealedRailTiles.length>0&&e.applyRailroadDust(t.revealedRailTiles)),e.updateUnits(t.units,t.tick),t.structuresDirty&&e.updateStructures(t.units),t.events.deadUnits.length>0&&e.applyDeadUnits(t.events.deadUnits),t.events.conquestEvents.length>0&&e.applyConquestEvents(t.events.conquestEvents),t.events.bonusEvents.length>0&&e.applyBonusEvents(t.events.bonusEvents);let{eliminations:n,victories:r}=t.events;(n.length>0||r.length>0)&&e.applyGreatMoments(n,r),e.updateAttackRings(t.attackRings),e.updateNukeTelegraphs(t.nukeTelegraphs),e.updateNames(t.names,t.players,t.namesSnap??!1,t.playerStatus),t.relationsDirty&&e.updateRelations(t.relationMatrix,t.relationSize),e.setSAMAllianceClusters(t.allianceClusters)}var Zr=32;function Qr(e){return e.map(e=>a(e)).filter(e=>e.isValid()).slice(0,8).map(e=>{let{r:t,g:n,b:r}=e.toRgb();return[t/255,n/255,r/255]})}function $r(e,t){let n=Qr(e.colors),r,i,a;e.type===`transition`?(r=1,i=e.frequency,a=0):e.type===`spiral`?(r=2,i=e.rotationSpeed,a=0):(r=0,i=e.colorSize,a=e.movementSpeed);let o=[n.length,r,i,a];for(let e=0;e<8;e++){let r=e*4,i=n[e];t[r]=i?i[0]:0,t[r+1]=i?i[1]:0,t[r+2]=i?i[2]:0,t[r+3]=o[e]??0}}var ei=j(),ti=150/255,ni=[...t,`structures`,`warship`,`train`,`railroad`];function ri(e,t,n,r){let i=n.toRgb(),a=t*4;e[a]=i.r/255,e[a+1]=i.g/255,e[a+2]=i.b/255,e[a+3]=ti;let o=r.toRgb(),s=ei*4+t*4;e[s]=o.r/255,e[s+1]=o.g/255,e[s+2]=o.b/255,e[s+3]=1}function ii(e,t,n,r){let i=n*4;if(e.fill(0,i,i+4),r?.patternData)try{let a=c(r.patternData,s);e[i]=1,e[i+1]=a.width,e[i+2]=a.height,e[i+3]=a.scale,t.set(a.bytes.slice(3),n*1024)}catch(e){console.warn(`Failed to decode territory pattern`,e)}}function ai(e,t,n){let i=t?.[n];if(!i)return;let a=r(e,n,i.name);if(!(!a||a.effectType!==n)&&!(!l(a)&&a.effectType!==`structures`&&a.effectType!==`warship`&&a.effectType!==`train`&&a.effectType!==`railroad`))return a.attributes}function oi(e,t,n,r){let i=n*8,a=!1;for(let n=0;n<8;n++){let o=((i+n)*ei+t)*4;for(let t=0;t<4;t++){let i=r===null?0:r[n*4+t];e[o+t]!==i&&(e[o+t]=i,a=!0)}}return a}var si=new Float32Array(Zr);function ci(e,t,n,r){let i=!1;return ni.forEach((a,o)=>{let s=n(a);if(a===`nukeTrail`){let e=s?.type===`spiral`?Qr(s.colors):[];s?.type===`spiral`&&e.length>0?r.setNukeTrailSpiral(t,{radius:s.radius,strands:s.strands,rotationSpeed:s.rotationSpeed,colors:e}):r.clearNukeTrailSpiral(t)}let c=null;s!==void 0&&($r(s,si),c=si),oi(e,t,o,c)&&(i=!0)}),i}export{j as $,g as $t,R as A,Te as At,yt as B,re as Bt,tn as C,ge as Ct,Zt as D,be as Dt,on as E,ye as Et,L as F,Se as Ft,at as G,ce as Gt,xt as H,y as Ht,Et as I,de as It,ct as J,te as Jt,lt as K,Ee as Kt,wt as L,we as Lt,zt as M,w as Mt,Mt as N,he as Nt,$t as O,xe as Ot,jt as P,ve as Pt,ot as Q,m as Qt,Tt as R,me as Rt,ln as S,fe as St,nn as T,Ce as Tt,dt as U,ie as Ut,St as V,E as Vt,tt as W,v as Wt,F as X,_ as Xt,P as Y,ee as Yt,st as Z,h as Zt,Bn as _,oe as _t,ci as a,Le as at,Sn as b,O as bt,Qr as c,Me as ct,Kr as d,Oe as dt,p as en,M as et,Gr as f,je as ft,Jn as g,D as gt,er as h,x as ht,ii as i,He as it,Bt as j,C as jt,Kt as k,S as kt,Xr as l,ke as lt,cr as m,le as mt,ai as n,Ue as nt,Zr as o,Ie as ot,dr as p,T as pt,N as q,b as qt,ri as r,We as rt,$r as s,Ne as st,ei as t,Ge as tt,Yr as u,Ae as ut,zn as v,ue as vt,B as w,se as wt,un as x,pe as xt,Dn as y,_e as yt,bt as z,ne as zt};