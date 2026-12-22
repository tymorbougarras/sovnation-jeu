import{$a as e,$u as t,Ao as n,Bo as r,Bu as i,Ci as a,Cs as o,Ct as s,Do as c,Dt as l,Et as u,Eu as d,Fo as f,Fu as p,Gu as m,Hu as h,Io as g,Iu as _,Ju as v,Lo as y,Ma as b,Mo as x,Ms as S,Oo as C,Pi as w,Ro as T,To as E,Tu as D,Uo as O,V as k,Xl as ee,Yu as A,Zc as te,Zu as j,as as ne,bs as re,da as ie,fu as ae,is as oe,jo as se,jt as ce,ks as le,ku as ue,ms as de,ps as fe,ru as pe,t as me,xs as he,xu as ge,yr as _e}from"./index-BXkuUgMe.js";import{n as ve,t as ye}from"./Format-Dhp90E0J.js";import{$ as be,$t as M,A as xe,At as Se,B as Ce,Bt as we,C as Te,Ct as Ee,D as De,Dt as Oe,E as ke,Et as Ae,F as je,Ft as Me,G as Ne,Gt as Pe,Ht as Fe,I as Ie,It as Le,J as Re,K as ze,Kt as Be,L as Ve,Lt as He,M as Ue,Mt as We,N as Ge,Nt as Ke,O as qe,Ot as Je,P as Ye,Pt as Xe,Q as Ze,R as Qe,Rt as $e,S as et,St as tt,T as nt,Tt as rt,U as it,Ut as at,Vt as ot,W as st,Wt as ct,X as N,Xt as lt,Y as P,Yt as F,Z as ut,_ as dt,_t as ft,at as pt,bt as mt,ct as ht,dt as gt,en as _t,et as I,f as vt,ft as yt,g as bt,gt as xt,h as St,ht as Ct,it as wt,j as Tt,jt as Et,k as Dt,kt as Ot,lt as kt,m as At,mt as jt,p as Mt,pt as Nt,q as L,qt as Pt,ut as Ft,v as It,vt as Lt,w as Rt,wt as zt,x as Bt,xt as Vt,y as Ht,yt as Ut,z as Wt,zt as Gt}from"./PlayerPalette-BpaGcsOx.js";import{r as Kt}from"./Climate-Bu_gtDD_.js";import{o as qt,r as Jt}from"./Airlift-BKQD6sHM.js";import{$ as Yt,C as Xt,G as Zt,H as Qt,Ht as $t,K as en,Nt as tn,O as nn,Q as rn,U as an,Ut as on,Vt as sn,X as cn,at as ln,et as un,ft as dn,nt as fn,pt as pn,q as mn,rt as hn,tt as gn,wt as _n}from"./Transport-DvZJQntg.js";import{t as vn}from"./Sounds-DJgwj_94.js";import{s as yn}from"./BrowserGzip-yBdhIeN4.js";import{i as bn,n as xn,o as Sn,t as Cn}from"./StillCardBackdrop-DKZTagct.js";var wn=[`north_america`,`south_america`,`europe`,`africa`,`asia`,`oceania`],Tn=(1<<wn.length)-1,En=1030,Dn=515,On=447,kn=[[`north_america`,[[0,0],[448,0],[448,36],[424,62],[400,90],[350,140],[330,205],[300,228],[284,228],[262,222],[253.9,234],[253.9,250],[120,250],[120,190],[0,130]]],[`south_america`,[[253.9,250],[253.9,234],[262,222],[284,228],[300,228],[330,205],[420,270],[420,On],[200,On],[200,250]]],[`europe`,[[448,36],[448,0],[682,0],[682,38],[669,45],[663,66],[655,84],[652,100],[651,109],[636,113],[628.5,113],[628.5,126],[622,130],[612,133.5],[592,133.5],[586,135],[574,139],[567.8,143.8],[563,144.6],[556.5,145.6],[553,151],[551.5,157],[566,163],[566,165],[528,162],[515.2,158],[514.5,154],[500,154.2],[482,156],[476,159],[466,158.6],[462,158],[400,158],[340,175],[350,140],[400,90],[424,62]]],[`africa`,[[340,175],[400,158],[462,158],[466,158.6],[476,159],[482,156],[500,154.2],[514.5,154],[515.2,158],[528,162],[566,165],[572,170],[573.9,172],[573.9,176],[577.5,183],[585,193],[592,206],[600,218],[604.8,227],[606,229.5],[628,226],[632,224],[642,230],[690,300],[690,On],[420,On],[420,270]]],[`oceania`,[[0,130],[120,190],[120,250],[200,250],[200,On],[0,On]]],[`oceania`,[[1030,175],[960,200],[880,245],[850,258],[849,280],[843,288],[841,300],[690,300],[690,On],[1030,On]]]],An=null;function jn(){if(An!==null)return An;let e=new Uint8Array(En*Dn).fill(wn.indexOf(`asia`));for(let[t,n]of[...kn].reverse()){let r=wn.indexOf(t),i=n.map(e=>e[0]),a=n.map(e=>e[1]),o=Math.min(En,Math.ceil(Math.max(...i))),s=Math.min(Dn,Math.ceil(Math.max(...a)));for(let t=Math.floor(Math.min(...a));t<s;t++)for(let a=Math.floor(Math.min(...i));a<o;a++)yn(n,a+.5,t+.5)&&(e[t*En+a]=r)}return An=e,e}function Mn(e,t){let n=Math.floor(e.x(t)*En/e.width()),r=Math.floor(e.y(t)*Dn/e.height());return jn()[r*En+n]}function Nn(e,t,n){return t.units(j.AircraftCarrier).some(t=>e.euclideanDistSquared(t.tile(),n)<=19600&&Jt(t))}function Pn(e,t,n){return Fn(e,t)(n)}function Fn(e,t){let n=t.continents();return n===Tn?()=>!0:r=>(n&1<<Mn(e,r))!=0||Nn(e,t,r)||In(e,t,r)}function In(e,t,n){let r=t.smallID(),i=e.x(n),a=e.y(n);for(let t=-3;t<=3;t++)for(let n=-3;n<=3;n++){if(n*n+t*t>9)continue;let o=i+n,s=a+t;if(e.isValidCoord(o,s)&&e.ownerID(e.ref(o,s))===r)return!0}return!1}var Ln=50,Rn=150,zn=Rn*Rn,Bn=32,Vn=150,Hn=480,Un=5,Wn=.75;function Gn(e){return Vn-Hn/(e+Un)}function Kn(e,t,n){return e<t?t:e>n?n:e}function qn(e,t,n,r,i,a){let o=n-e,s=r-t,c=Math.sqrt(o*o+s*s),l=Math.max(c/3,Ln),u=a?-1:1;return{p0x:e,p0y:t,p1x:e+o/4,p1y:Kn(t+s/4+u*l,0,i-1),p2x:e+o*3/4,p2y:Kn(t+s*3/4+u*l,0,i-1),p3x:n,p3y:r}}function Jn(e,t,n,r,i,a,o,s,c,l,u,d,f,p){let m=!1;for(let h=0;h<10;h++){let h=(d+f)*.5,g=((e*h+t)*h+n)*h+r+.5|0,_=((i*h+a)*h+o)*h+s+.5|0,v=g-c,y=_-l,b=v*v+y*y<=u;b&&(m=!0),(p?b:!b)?d=h:f=h}if(!p&&!m){let d=((e*f+t)*f+n)*f+r+.5|0,p=((i*f+a)*f+o)*f+s+.5|0,m=d-c,h=p-l;if(m*m+h*h>u)return 1}return(d+f)*.5}function Yn(e,t,n,r,i,a){let o=-1,s=-1,c=1,l=1/Bn,u=3*(e.p1x-e.p0x),d=3*(e.p2x-2*e.p1x+e.p0x),f=r-3*e.p2x+3*e.p1x-e.p0x,p=e.p0x,m=3*(e.p1y-e.p0y),h=3*(e.p2y-2*e.p1y+e.p0y),g=i-3*e.p2y+3*e.p1y-e.p0y,_=e.p0y,v=r-t,y=i-n,b=v*v+y*y>4*zn,x=a.length,S=e.p0x+.5|0,C=e.p0y+.5|0;for(let e=1;e<=Bn;e++){let v=e*l,y=v-l,w=((f*v+d)*v+u)*v+p+.5|0,T=((g*v+h)*v+m)*v+_+.5|0,E=!1;if(b){if(o<0){let e=w-t,a=T-n;if(e*e+a*a>zn){let e=w-r,a=T-i;e*e+a*a>=zn&&(o=Jn(f,d,u,p,g,h,m,_,t,n,zn,y,v,!0),E=!0)}}else if(s<0){let e=w-r,t=T-i;e*e+t*t<zn?s=Jn(f,d,u,p,g,h,m,_,r,i,zn,y,v,!1):E=!0}}if(s>=0&&y<s&&v>=s&&x>0){let e=((f*s+d)*s+u)*s+p+.5|0,t=((g*s+h)*s+m)*s+_+.5|0;for(let n=0;n<x;n++){let r=a[n],i=e-r.x,o=t-r.y;if(i*i+o*o<=r.r*r.r){c=s;break}}if(c<1)break}if(!E&&x>0){let e=w-S,t=T-C,n=e*e+t*t,r=n===0?0:1/n,i=Math.sqrt(n)+Vn+Wn,o=i*i;for(let i=0;i<x;i++){let l=a[i],b=l.x-S,x=l.y-C,w=b*b+x*x;if(w>o)continue;let T,E=b*e+x*t;T=E<=0?w:E>=n?w+n-2*E:w-E*E*r;let D=l.r*l.r,O=(l.r+Wn)*(l.r+Wn);if(T<=O){let e=s>=0&&y<s?s:y,t=Jn(f,d,u,p,g,h,m,_,l.x,l.y,D,e,v,!1);if(t<1){c=t;break}}}if(c<1)break}S=w,C=T}return{tUntargetableStart:o,tUntargetableEnd:s,tSamIntercept:c}}function Xn(e,t,n,r,i,a,o){let s=qn(e,t,n,r,i,a),c=Yn(s,e,t,Math.round(n),Math.round(r),o);return{...s,...c}}function Zn(e,t,n,r){return Math.min(e/n,t/r)}var Qn=.92,$n=.5;function er(e,t,n,r,i){let a=Zn(t,n,r,i);if(!(a>0))return 0;let o=(a*Qn-e)/(a*(Qn-$n)),s=Math.max(0,Math.min(1,o));return s*s*(3-2*s)}function tr(e,t,n,r){return Zn(e,t,n,r)*$n}var nr=1.85;function rr(e,t){if(!(t>0))return 0;let n=(t/2-e)/(t/2)*(Math.PI/2);return Math.max(-1.85,Math.min(nr,n))}var ir=class{constructor(e,t){this.player=e,this.zoom=t}},ar=class{constructor(e,t){this.x=e,this.y=t}},or=class{constructor(e){this.unit=e}},sr=.03,cr=class{constructor(e,t,n){this.game=e,this.eventBus=t,this.canvas=n,this.scale=1.8,this.offsetX=-350,this.offsetY=-200,this.lastGoToCallTime=null,this.targetScale=null,this.intervalID=null,this.changed=!1,this._boundingRect=this.canvas.getBoundingClientRect(),this.eventBus.on(tn,e=>this.onZoom(e)),this.eventBus.on(Yt,e=>this.onMove(e)),this.eventBus.on(ir,e=>this.onGoToPlayer(e)),this.eventBus.on(ar,e=>this.onGoToPosition(e)),this.eventBus.on(or,e=>this.onGoToUnit(e)),this.eventBus.on(Qt,()=>this.centerCamera())}updateCanvasBoundingRect(){this._boundingRect=this.canvas.getBoundingClientRect()}observeCanvasSize(){let e=new ResizeObserver(()=>this.updateCanvasBoundingRect());return e.observe(this.canvas),e}boundingRect(){return this._boundingRect}width(){return this.boundingRect().width}hasChanged(){return this.changed}resetChanged(){this.changed=!1}handleTransform(e){e.imageSmoothingEnabled=!1,e.setTransform(this.scale,0,0,this.scale,this.game.width()/2-this.offsetX*this.scale,this.game.height()/2-this.offsetY*this.scale)}worldToCanvasCoordinates(e){let t=e.x,n=e.y,r=t-this.game.width()/2,i=n-this.game.height()/2;return{x:(r-this.offsetX)*this.scale+this.game.width()/2,y:(i-this.offsetY)*this.scale+this.game.height()/2}}worldToScreenCoordinates(e){let t=this.worldToCanvasCoordinates(e);return this.canvasToScreenCoordinates(t.x,t.y)}screenToWorldCoordinates(e,t){let n=this.screenToWorldCoordinatesFloat(e,t);return new ue(Math.floor(n.x),Math.floor(n.y))}screenToWorldCoordinatesFloat(e,t){let n=this.screenToCanvasCoordinates(e,t);return{x:(n.x-this.game.width()/2)/this.scale+this.offsetX+this.game.width()/2,y:(n.y-this.game.height()/2)/this.scale+this.offsetY+this.game.height()/2}}canvasToScreenCoordinates(e,t){let n=this.boundingRect();return{x:e+n.left,y:t+n.top}}screenToCanvasCoordinates(e,t){let n=this.boundingRect();return{x:e-n.left,y:t-n.top}}screenBoundingRect(){let e=this.boundingRect(),t=e.width,n=e.height,r=-this.game.width()/2/this.scale+this.offsetX,i=-this.game.height()/2/this.scale+this.offsetY,a=r+this.game.width()/2,o=i+this.game.height()/2,s=(t-this.game.width()/2)/this.scale+this.offsetX,c=(n-this.game.height()/2)/this.scale+this.offsetY,l=s+this.game.width()/2,u=c+this.game.height()/2;return[new ue(Math.floor(a),Math.floor(o)),new ue(Math.floor(l),Math.floor(u))]}isOnScreen(e){let[t,n]=this.screenBoundingRect();return e.x>t.x&&e.x<n.x&&e.y>t.y&&e.y<n.y}screenCenter(){let[e,t]=this.screenBoundingRect();return{screenX:e.x+Math.floor((t.x-e.x)/2),screenY:e.y+Math.floor((t.y-e.y)/2)}}onGoToPlayer(e){this.clearTarget();let t=e.player.nameLocation();t&&(this.target=new ue(t.x,t.y),this.targetScale=e.zoom??null,this.intervalID=setInterval(()=>this.goTo(),16))}onGoToPosition(e){this.clearTarget(),this.target=new ue(e.x,e.y),this.intervalID=setInterval(()=>this.goTo(),16)}onGoToUnit(e){this.clearTarget(),this.target=new ue(this.game.x(e.unit.lastTile()),this.game.y(e.unit.lastTile())),this.intervalID=setInterval(()=>this.goTo(),16)}centerCamera(){this.clearTarget();let e=this.game.myPlayer()?.nameLocation();e&&(this.target=new ue(e.x,e.y),this.intervalID=setInterval(()=>this.goTo(),16))}goTo(){let{screenX:e,screenY:t}=this.screenCenter();if(this.target===null)throw Error(`null target`);let n=Math.abs(this.target.x-e)+Math.abs(this.target.y-t)<2,r=this.targetScale===null||Math.abs(this.scale-this.targetScale)<.01;if(n&&r){this.clearTarget();return}let i,a=window.performance.now();i=this.lastGoToCallTime===null?16:a-this.lastGoToCallTime,this.lastGoToCallTime=a;let o=1-sr**(i/1e3);if(this.offsetX+=Math.max(Math.min((this.target.x-e)*o,15),-15),this.offsetY+=Math.max(Math.min((this.target.y-t)*o,15),-15),this.targetScale!==null){let e=this.scale,t=1-.7**(i/1e3),n=this.targetScale-this.scale,r=n*t,a=Math.sign(n)*Math.min(Math.abs(n),6*i/1e3);this.scale+=Math.abs(r)>=Math.abs(a)?r:a;let{width:o,height:s}=this.boundingRect();this.offsetX+=(o-this.game.width())*(1/(2*e)-1/(2*this.scale)),this.offsetY+=(s-this.game.height())*(1/(2*e)-1/(2*this.scale))}this.changed=!0}onZoom(e){this.clearTarget();let t=this.scale,n=1+(this.globeAmount()>0||this.globeAmountAt(this.scale/(1+e.delta/600))>0?e.delta*.35:e.delta)/600;this.scale/=n,this.scale=Math.max(this.minScale(),Math.min(20,this.scale));let r=this.screenToCanvasCoordinates(e.x,e.y),i=(r.x-this.game.width()/2)/t+this.offsetX,a=(r.y-this.game.height()/2)/t+this.offsetY;this.offsetX=i-(r.x-this.game.width()/2)/this.scale,this.offsetY=a-(r.y-this.game.height()/2)/this.scale,this.clampOffsets(),this.centerForGlobe(),this.changed=!0}minScale(){let{width:e,height:t}=this.boundingRect();return Math.min(.2,tr(e,t,this.game.width(),this.game.height()))}globeAmount(){return this.globeAmountAt(this.scale)}globeAmountAt(e){let{width:t,height:n}=this.boundingRect();return er(e,t,n,this.game.width(),this.game.height())}centerForGlobe(){let e=this.globeAmount();if(e<=0)return;let{width:t,height:n}=this.boundingRect(),r=-(t-this.game.width())/(2*this.scale),i=-(n-this.game.height())/(2*this.scale);this.offsetX+=(r-this.offsetX)*e,this.offsetY+=(i-this.offsetY)*e}clampOffsets(){let e=this.boundingRect(),t=e.width,n=e.height,r=this.game.width(),i=this.game.height(),a=this.scale,o=-r/2+(r-t)/(2*a),s=r/2+(r-t)/(2*a),c=-i/2+(i-n)/(2*a),l=i/2+(i-n)/(2*a);this.offsetX<o?this.offsetX=o:this.offsetX>s&&(this.offsetX=s),this.offsetY<c?this.offsetY=c:this.offsetY>l&&(this.offsetY=l)}onMove(e){this.clearTarget(),this.offsetX-=e.deltaX/this.scale,this.offsetY-=e.deltaY/this.scale,this.clampOffsets(),this.changed=!0}clearTarget(){this.intervalID!==null&&(clearInterval(this.intervalID),this.intervalID=null),this.target=null,this.targetScale=null}override(e=0,t=0,n=1){this.clearTarget(),this.offsetX=e,this.offsetY=t,this.scale=n,this.changed=!0}lookAt(e,t,n){let{width:r,height:i}=this.boundingRect(),a=this.game.width(),o=this.game.height();this.override(e-a/2-(r-a)/(2*n),t-o/2-(i-o)/(2*n),n)}centerAll(e=1){let t=this.boundingRect().width,n=this.boundingRect().height,r=this.game.width(),i=this.game.height(),a=t/r*e,o=n/i*e,s=Math.min(a,o),c=(r-t)/2/s,l=(i-n)/2/s;this.override(c,l,s)}};function lr(e){let t=`changedTouches`in e?e.changedTouches[0]:e;return{time:performance.now(),x:t?.clientX??0,y:t?.clientY??0}}function ur(e,t){if(e===null)return!1;let n=lr(t),r=n.x-e.x,i=n.y-e.y;return n.time-e.time<500&&r*r+i*i<=256}function dr(e){if(e.length<1)return[];let t=e[0]>>>0,n=[],r=1;for(let i=0;i<t&&r+1<e.length;i++){let t=e[r]>>>0,i=e[r+1]>>>0;if(i<2||r+i>e.length)break;switch(t){case 1:{if(i<7)break;let t=e[r+2]>>>0,a=e[r+3]>>>0,o=e[r+4]>>>0,s=e[r+5]>>>0,c=e[r+6]>>>0;if(7+c!==i)break;let l=r+7,u=l+c,d=e.slice(l,u);n.push({kind:`grid`,unitId:t,planId:a,startTick:o,ticksPerStep:s,path:d});break}case 2:{if(i<9)break;let t=e[r+2]>>>0,a=e[r+3]>>>0,o=e[r+4]>>>0,s=e[r+5]>>>0,c=e[r+6]>>>0,l=e[r+7]>>>0,u=e[r+8]>>>0;if(9+l+u!==i)break;let d=r+9,f=d+l,p=f,m=p+u,h=e.slice(d,f),g=e.slice(p,m);n.push({kind:`train`,engineUnitId:t,carUnitIds:h,planId:a,startTick:o,speed:s,spacing:c,path:g});break}default:break}r+=i}return n}var fr=[j.TransportShip,j.Warship,j.Shell,j.SAMMissile,j.Port,j.AtomBomb,j.HydrogenBomb,j.TradeShip,j.MissileSilo,j.DefensePost,j.SAMLauncher,j.City,j.MIRV,j.MIRVWarhead,j.Train,j.Factory,j.Army,j.Airport,j.CargoPlane,j.FighterJet,j.TransportPlane,j.AircraftCarrier,j.Farm,j.Submarine,j.CoastalBattery,j.OilWell,j.GoldMine,j.UraniumMine,j.Plantation,j.Fishery,j.RareEarthMine,j.GasField,j.GrainFields,j.LumberCamp,j.Bomber,j.CruiseMissile];new Map(fr.map((e,t)=>[e,t+1]));var pr=e=>{let t=fr[e-1];if(!t)throw Error(`Unknown packed unit type int: ${e}`);return t},mr=e=>{switch(e){case 1:return A.Engine;case 2:return A.TailEngine;case 3:return A.Carriage;default:return}},hr=e=>e&4095,gr=e=>{let t=e>>12&4095;return t===4095?void 0:t},_r=e=>pr(e>>>24&127),vr=e=>(e&256)!=0,yr=e=>(e&512)!=0,br=e=>(e&1024)!=0,xr=e=>(e&2048)!=0,Sr=e=>(e&4096)!=0,Cr=e=>{let t=e>>13&3;if(t!==0)return t===2},wr=e=>mr(e>>15&3),Tr=e=>(e&1<<17)!=0,Er=e=>{let t=e>>18&3;return t===0?`patrolling`:t===1?`retreating`:`docked`},Dr=e=>(e&1<<20)!=0,Or=e=>e>>21&63,kr=e=>(e&1<<27)!=0,Ar=e=>(e&1<<28)!=0,jr=e=>(e&1<<29)!=0,Mr=e=>(e&1<<30)!=0,Nr=e=>(e&1<<31)!=0,Pr=class{constructor(e,t){this.buffer=e,this.offset=t}get id(){return this.buffer[this.offset+0]}get pos(){return this.buffer[this.offset+1]}get lastPos(){return this.buffer[this.offset+2]}get troops(){return this.buffer[this.offset+3]}get health(){let e=this.buffer[this.offset+4];return Number.isNaN(e)?void 0:e}get targetTile(){let e=this.buffer[this.offset+5];return Number.isNaN(e)?void 0:e}get targetUnitId(){let e=this.buffer[this.offset+6];return Number.isNaN(e)?void 0:e}get markedForDeletion(){let e=this.buffer[this.offset+7];return Number.isNaN(e)?!1:e}get ownerID(){return hr(this.buffer[this.offset+18])}get lastOwnerID(){return gr(this.buffer[this.offset+18])}get unitType(){return _r(this.buffer[this.offset+18])}get level(){return this.buffer[this.offset+20]}get conversion(){let e=this.buffer[this.offset+22];if(!Number.isNaN(e))return{start:this.buffer[this.offset+21],end:e}}get isActive(){return vr(this.buffer[this.offset+19])}get reachedTarget(){return yr(this.buffer[this.offset+19])}get targetable(){return br(this.buffer[this.offset+19])}get underConstruction(){return xr(this.buffer[this.offset+19])}get hasTrainStation(){return Sr(this.buffer[this.offset+19])}get loaded(){return Cr(this.buffer[this.offset+19])}get trainType(){return wr(this.buffer[this.offset+19])}get hasWarshipState(){return Tr(this.buffer[this.offset+19])}get warshipStateState(){return Er(this.buffer[this.offset+19])}get warshipIsInCombat(){return Dr(this.buffer[this.offset+19])}get warshipVeterancy(){return Or(this.buffer[this.offset+19])}get warshipVeterancyProgress(){return this.buffer[this.offset+11]}get warshipLastCombatTick(){return this.buffer[this.offset+8]}get warshipPatrolTile(){let e=this.buffer[this.offset+9];return Number.isNaN(e)?void 0:e}get warshipRetreatPort(){let e=this.buffer[this.offset+10];return Number.isNaN(e)?void 0:e}get hasTransportShipState(){return kr(this.buffer[this.offset+19])}get transportIsRetreating(){return Ar(this.buffer[this.offset+19])}get transportTroops(){return this.buffer[this.offset+16]}get hasNukeState(){return jr(this.buffer[this.offset+19])}get nukeTargetedBySam(){return Mr(this.buffer[this.offset+19])}get nukeWaitTicks(){return this.buffer[this.offset+17]}get hasSamUpgrade(){return Nr(this.buffer[this.offset+19])}get samUpgradeStartTick(){let e=this.buffer[this.offset+12];return Number.isNaN(e)?void 0:e}get samUpgradeDuration(){return this.buffer[this.offset+13]}get samUpgradeStartRange(){return this.buffer[this.offset+14]}get samUpgradeTargetLevel(){return this.buffer[this.offset+15]}toUnitUpdate(){let e;this.hasWarshipState&&(e={state:this.warshipStateState,patrolTile:this.warshipPatrolTile,retreatPort:this.warshipRetreatPort,isInCombat:this.warshipIsInCombat,lastCombatTick:this.warshipLastCombatTick,veterancy:this.warshipVeterancy,veterancyProgress:this.warshipVeterancyProgress});let t;this.hasTransportShipState&&(t={isRetreating:this.transportIsRetreating,troops:this.transportTroops});let n;this.hasNukeState&&(n={targetedBySam:this.nukeTargetedBySam,waitTicks:this.nukeWaitTicks});let r;return this.hasSamUpgrade&&(r={upgradeStartTick:this.samUpgradeStartTick,startRange:this.samUpgradeStartRange,targetLevel:this.samUpgradeTargetLevel,duration:this.samUpgradeDuration}),{type:_t.Unit,unitType:this.unitType,troops:this.troops,id:this.id,ownerID:this.ownerID,lastOwnerID:this.lastOwnerID,pos:this.pos,lastPos:this.lastPos,isActive:this.isActive,reachedTarget:this.reachedTarget,warshipState:e,transportShipState:t,nukeState:n,targetable:this.targetable,markedForDeletion:this.markedForDeletion,targetUnitId:this.targetUnitId,targetTile:this.targetTile,health:this.health,underConstruction:this.underConstruction,conversion:this.conversion,level:this.level,hasTrainStation:this.hasTrainStation,trainType:this.trainType,loaded:this.loaded,samUpgrade:r,missileTimerQueue:[]}}};function Fr(e,t){if(!e||e.length===0)return[];let n=new Map;if(t){let e=0;for(;e<t.length;){let r=t[e++],i=t[e++],a=[];for(let n=0;n<i;n++)a.push(t[e++]);n.set(r,a)}}let r=[];for(let t=0;t<e.length;t+=23){let i=new Pr(e,t).toUnitUpdate();i.missileTimerQueue=n.get(i.id)??[],r.push(i)}return r}var Ir=class{constructor(){}smallID(){return 0}clientID(){return`TERRA_NULLIUS_CLIENT_ID`}id(){return null}isPlayer(){return!1}},Lr=class{constructor(e){this.gm=e,this.cellSize=100,this.grid=Array(Math.ceil(e.height()/this.cellSize)).fill(null).map(()=>Array(Math.ceil(e.width()/this.cellSize)).fill(null).map(()=>new Map))}snapshot(e){let t=[];for(let n of this.grid)for(let r of n){let n=[];for(let[t,i]of r)n.push([t,[...i].map(t=>e(t))]);t.push(n)}return t}restoreSnapshot(e,t){let n=this.grid[0]?.length??0;if(e.length!==this.grid.length*n)throw new a(`unit grid has ${e.length} cells`);e.forEach((e,r)=>{let[i,o]=[r%n,Math.floor(r/n)],s=this.grid[o][i];for(let[n,r]of e){let e=r.map(t).filter(e=>e!==null),c=new Set(e);for(let e of c){let t=e.tile(),[r,s]=this.getGridCoords(this.gm.x(t),this.gm.y(t));if(e.type()!==n||r!==i||s!==o)throw new a(`unit grid misplaces a ${e.type()}`)}if(s.has(n)||c.size!==e.length)throw new a(`unit grid lists a unit twice`);s.set(n,c)}})}getGridCoords(e,t){return[Math.floor(e/this.cellSize),Math.floor(t/this.cellSize)]}addUnit(e){let t=e.tile(),[n,r]=this.getGridCoords(this.gm.x(t),this.gm.y(t));if(this.isValidCell(n,r)){let t=this.grid[r][n].get(e.type());t===void 0?this.grid[r][n].set(e.type(),new Set([e])):t.add(e)}}removeUnit(e){let t=e.tile();this.removeUnitByTile(e,t)}removeUnitByTile(e,t){let[n,r]=this.getGridCoords(this.gm.x(t),this.gm.y(t));if(this.isValidCell(n,r)){let t=this.grid[r][n].get(e.type());t!==void 0&&t.delete(e)}}updateUnitCell(e){let t=e.tile(),n=e.lastTile();if(t===n)return;let r=this.cellSize,i=Math.floor(this.gm.x(n)/r),a=Math.floor(this.gm.y(n)/r),o=Math.floor(this.gm.x(t)/r),s=Math.floor(this.gm.y(t)/r);(i!==o||a!==s)&&(this.removeUnitByTile(e,n),this.addUnit(e))}isValidCell(e,t){return e>=0&&e<this.grid[0].length&&t>=0&&t<this.grid.length}getCellsInRange(e,t){let n=this.gm.x(e),r=this.gm.y(e),i=this.cellSize,[a,o]=this.getGridCoords(n,r);return{startGridX:Math.max(0,a-Math.ceil((t-n%i)/i)),endGridX:Math.min(this.grid[0].length-1,a+Math.ceil((t-(i-n%i))/i)),startGridY:Math.max(0,o-Math.ceil((t-r%i)/i)),endGridY:Math.min(this.grid.length-1,o+Math.ceil((t-(i-r%i))/i))}}squaredDistanceFromTile(e,t){let n=this.gm.x(t),r=this.gm.y(t),i=this.gm.x(e.tile()),a=this.gm.y(e.tile()),o=i-n,s=a-r;return o*o+s*s}nearbyUnits(e,t,n,r,i=!1){let a=[],o=this.gm,s=o.x(e),c=o.y(e),{startGridX:l,endGridX:u,startGridY:d,endGridY:f}=this.getCellsInRange(e,t),p=t*t;if(Array.isArray(n)){for(let e=d;e<=f;e++)for(let t=l;t<=u;t++){let l=this.grid[e][t];for(let e of n){let t=l.get(e);if(t!==void 0)for(let e of t){if(!e.isActive()||!i&&e.isUnderConstruction())continue;let t=e.tile(),n=o.x(t)-s,l=o.y(t)-c,u=n*n+l*l;if(u>p)continue;let d={unit:e,distSquared:u};r!==void 0&&!r(d)||a.push(d)}}}return a}let m=n;for(let e=d;e<=f;e++)for(let t=l;t<=u;t++){let n=this.grid[e][t].get(m);if(n!==void 0)for(let e of n){if(!e.isActive()||!i&&e.isUnderConstruction())continue;let t=e.tile(),n=o.x(t)-s,l=o.y(t)-c,u=n*n+l*l;if(u>p)continue;let d={unit:e,distSquared:u};r!==void 0&&!r(d)||a.push(d)}}return a}unitIsInRange(e,t,n,r,i=!1){return!e.isActive()||!i&&e.isUnderConstruction()||r!==void 0&&e.owner().id()!==r?!1:this.squaredDistanceFromTile(e,t)<=n}hasUnitNearby(e,t,n,r,i=!1){let{startGridX:a,endGridX:o,startGridY:s,endGridY:c}=this.getCellsInRange(e,t),l=t*t;for(let t=s;t<=c;t++)for(let s=a;s<=o;s++){let a=this.grid[t][s].get(n);if(a!==void 0){for(let t of a)if(this.unitIsInRange(t,e,l,r,i))return!0}}return!1}anyUnitNearby(e,t,n,r,i,a=!1){let{startGridX:o,endGridX:s,startGridY:c,endGridY:l}=this.getCellsInRange(e,t),u=t*t;for(let t=c;t<=l;t++)for(let c=o;c<=s;c++)for(let o of n){let n=this.grid[t][c].get(o);if(n!==void 0){for(let t of n)if(this.unitIsInRange(t,e,u,i,a)&&r(t))return!0}}return!1}};function Rr(e){let t=new Map;function n(e){for(;t.get(e)!==e;){let n=t.get(e);t.set(e,t.get(n)),e=n}return e}function r(e,r){let i=n(e),a=n(r);i!==a&&t.set(a,i)}for(let n of e.values())n.smallID>0&&t.set(n.smallID,n.smallID);for(let n of e.values())if(!(!n.allies||n.smallID<=0))for(let e of n.allies)t.has(e)&&r(n.smallID,e);let i=new Map;for(let e of t.keys())i.set(e,n(e));return i}function zr(e,t,n){let r=[];for(let i of e.values()){if(i.unitType!==`Transport`||i.targetTile===null||!i.isActive||i.retreating||i.ownerID!==n)continue;let e=i.targetTile;r.push({x:e%t,y:(e-e%t)/t,unitId:i.id})}return r}var Br=1;function Vr(e,t,n,r){return t<=0?2:e===t?0:n&&e>0&&e<r&&t<r&&n[t*r+e]===Br?1:2}function Hr(e,t,n=0,r,i=0,a,o=0){let s=[];for(let c of e.values()){if(c.targetTile===null||!c.isActive||c.waitTicks>0)continue;let e=a?.get(c.id);if(e&&e.startTick>o)continue;let l=ht[c.unitType];l&&s.push({x:c.targetTile%t,y:(c.targetTile-c.targetTile%t)/t,innerRadius:l.inner,outerRadius:l.outer,relation:Vr(c.ownerID,n,r,i)})}return s}var Ur=new Set([...kt,We]),Wr=4095;function Gr(e,t,n={}){let r=new Map,i=n.localPlayerSmallID??0,a=n.localPlayerID??``,o=i>0?e.get(i):void 0,s=n.tileState,c=-1,l=0;for(let t of e.values())t.isAlive&&t.tilesOwned>l&&(l=t.tilesOwned,c=t.smallID);let u=new Set,d=new Set;for(let e of t.values())!e.isActive||!Ur.has(e.unitType)||(u.add(e.ownerID),i>0&&s!==void 0&&e.targetTile!==null&&(s[e.targetTile]&Wr)===i&&d.add(e.ownerID));for(let t of e.values()){if(!t.isAlive)continue;let e=t.smallID,s=e===c,l=t.isTraitor,f=t.isDisconnected,p=t.inDoomsdayClock,m=(n.tick??0)-t.markedDoomsdayClockTick,h=n.doomsdayClockWarnTicks??0,g=p&&m>=h,_=p&&t.isDecaying,v=p&&h>0?Math.max(0,Math.min(1,m/h)):0,y=t.traitorRemainingTicks,b=u.has(e),x=d.has(e),S=!1,C=!1,w=!1,T=!1,E=0,D=0;if(o!==void 0&&e!==i&&(S=o.allies.includes(e),T=t.outgoingAllianceRequests.includes(a),C=n.isTransitiveTarget?n.isTransitiveTarget(e):o.targets.includes(e),w=o.embargoes.includes(e)||t.embargoes.includes(i),S&&n.tick!==void 0&&n.allianceDuration!==void 0&&n.localPlayerID)){let e=t.alliances.find(e=>e.other===n.localPlayerID);if(e){let t=Math.max(0,e.expiresAt-n.tick);E=Math.max(0,Math.min(1,t/Math.max(1,n.allianceDuration))),D=t}}(s||l||f||p||y>0||b||S||T||C||w||x)&&r.set(e,{crown:s,traitor:l,disconnected:f,inDoomsdayClock:p,doomsdayClockDraining:g,doomsdayClockDecaying:_,doomsdayClockWarnProgress:v,alliance:S,allianceReq:T,target:C,embargo:w,nukeActive:b,nukeTargetsMe:x,traitorRemainingTicks:y,allianceFraction:E,allianceRemainingTicks:D})}return r}var R=1024,Kr=0,qr=1,Jr=2,Yr=new Uint8Array(R*R);function Xr(e,t){if(Yr.fill(Kr),t&&t.size>0){let e=new Map;for(let[n,r]of t){if(n<=0||n>=R)continue;let t=e.get(r);t||(t=[],e.set(r,t)),t.push(n)}for(let t of e.values())for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let r=t[e],i=t[n];Yr[r*R+i]=qr,Yr[i*R+r]=qr}}for(let t of e.values()){let e=t.smallID;if(!(e<=0||e>=R)){if(t.allies){for(let n of t.allies)if(n>0&&n<R){let t=e*R+n,r=n*R+e;Yr[t]<qr&&(Yr[t]=qr),Yr[r]<qr&&(Yr[r]=qr)}}if(t.embargoes)for(let n of t.embargoes)n>0&&n<R&&(Yr[e*R+n]=Jr,Yr[n*R+e]=Jr)}}return{matrix:Yr,size:R}}var Zr=new Set([Pt,Nt,ot,zt,xt]),Qr=new Set([ct,Pe]),$r=4;function ei(e,t,n,r){let{pos:i,unitType:a}=e,o=i%n,s=(i-o)/n;if(Zr.has(a))e.fell=!0;else if(Qr.has(a)){let r=t.targetTile;if(r!=null){let t=r%n;e.fell=Math.hypot(t-o,(r-t)/n-s)>$r}}if(t.lastPos!==i){let r=t.lastPos%n;e.heading=Math.atan2(s-(t.lastPos-r)/n,o-r)}e.overLand=r(i)}function ti(e,t){let n=e.filter(e=>e.reachedTarget&&ht[e.unitType]!==void 0);if(n.length!==0)for(let r of e){if(r.unitType!==`Trade Ship`&&r.unitType!==`Transport`)continue;let e=r.pos%t,i=(r.pos-e)/t;r.fell!==!0&&(r.fell=n.some(n=>{let r=n.pos%t;return Math.hypot(r-e,(n.pos-r)/t-i)<=ht[n.unitType].outer}))}}var ni=4096,ri=class{constructor(e,t){this.unitTrails=new Map,this._dirtyRowMin=1/0,this._dirtyRowMax=-1,this._changedTiles=[],this.mapW=e,this.trailState=new Uint16Array(e*t),this.trailCounts=new Uint16Array(e*t)}getTrailState(){return this.trailState}get dirtyRowMin(){return this._dirtyRowMin}get dirtyRowMax(){return this._dirtyRowMax}get changedTiles(){return this._changedTiles}clearDirtyRows(){this._dirtyRowMin=1/0,this._dirtyRowMax=-1,this._changedTiles.length=0}reset(){this.unitTrails.clear(),this.trailState.fill(0),this.trailCounts.fill(0),this._dirtyRowMin=1/0,this._dirtyRowMax=-1,this._changedTiles.length=0}update(e,t){this.clearDeadUnits(e);for(let n of t){let t=e.get(n);if(!t)continue;let r=Ft.has(t.unitType),i=this.unitTrails.get(n);i||(i={value:t.ownerID|(r?ni:0),tiles:new Set,lastPosStamped:-1},this.unitTrails.set(n,i));let a=r?t.lastPos:t.pos;i.lastPosStamped===-1?(this.claim(a,i),i.lastPosStamped=a):i.lastPosStamped!==a&&(this.bresenham(i.lastPosStamped,a,i),i.lastPosStamped=a)}}clearDeadUnits(e){for(let[t,n]of this.unitTrails)if(!e.has(t)){this.unitTrails.delete(t);for(let e of n.tiles)--this.trailCounts[e]===0&&this.stamp(e,0)}}claim(e,t){t.tiles.has(e)||(t.tiles.add(e),this.trailCounts[e]++),this.stamp(e,t.value)}stamp(e,t){if(this.trailState[e]===t)return;this.trailState[e]=t,this._changedTiles.push(e);let n=e/this.mapW|0;n<this._dirtyRowMin&&(this._dirtyRowMin=n),n>this._dirtyRowMax&&(this._dirtyRowMax=n)}bresenham(e,t,n){let r=this.mapW,i=e%r,a=(e-i)/r,o=t%r,s=(t-o)/r,c=Math.abs(o-i),l=-Math.abs(s-a),u=i<o?1:-1,d=a<s?1:-1,f=c+l;for(;;){let e=a*r+i;if(this.claim(e,n),i===o&&a===s)break;let t=2*f;t>=l&&(f+=l,i+=u),t<=c&&(f+=c,a+=d)}}};function ii(e){switch(e){case A.Engine:return lt.Engine;case A.TailEngine:return lt.TailEngine;case A.Carriage:return lt.Carriage;default:return null}}function ai(e){return{id:e.id,unitType:e.unitType,ownerID:e.ownerID,lastOwnerID:e.lastOwnerID??null,pos:e.pos,lastPos:e.lastPos,isActive:e.isActive,reachedTarget:e.reachedTarget,retreating:(e.transportShipState?.isRetreating??!1)||e.warshipState?.state===`retreating`,targetable:e.targetable,waitTicks:e.nukeState?.waitTicks??0,markedForDeletion:e.markedForDeletion,health:e.health??null,underConstruction:e.underConstruction??!1,conversionStart:e.conversion?.start??null,conversionEnd:e.conversion?.end??null,targetUnitId:e.targetUnitId??null,targetTile:e.targetTile??null,troops:e.troops,missileTimerQueue:e.missileTimerQueue,level:e.level,veterancy:e.warshipState?.veterancy??0,hasTrainStation:e.hasTrainStation,trainType:ii(e.trainType),loaded:e.loaded??null,constructionStartTick:null,samUpgradeStartTick:e.samUpgrade?.upgradeStartTick??null,samUpgradeStartRange:e.samUpgrade?.startRange??null,samUpgradeTargetLevel:e.samUpgrade?.targetLevel??null,samUpgradeDuration:e.samUpgrade?.duration??null}}function oi(e,t){e.ownerID=t.ownerID,e.unitType=t.unitType,e.lastOwnerID=t.lastOwnerID??null,e.pos=t.pos,e.lastPos=t.lastPos,e.isActive=t.isActive,e.reachedTarget=t.reachedTarget,e.retreating=(t.transportShipState?.isRetreating??!1)||t.warshipState?.state===`retreating`,e.targetable=t.targetable,e.waitTicks=t.nukeState?.waitTicks??0,e.markedForDeletion=t.markedForDeletion,e.health=t.health??null,e.underConstruction=t.underConstruction??!1,e.conversionStart=t.conversion?.start??null,e.conversionEnd=t.conversion?.end??null,e.targetUnitId=t.targetUnitId??null,e.targetTile=t.targetTile??null,e.troops=t.troops,e.missileTimerQueue=t.missileTimerQueue,e.level=t.level,e.veterancy=t.warshipState?.veterancy??0,e.hasTrainStation=t.hasTrainStation,e.trainType=ii(t.trainType),e.loaded=t.loaded??null,e.samUpgradeStartTick=t.samUpgrade?.upgradeStartTick??null,e.samUpgradeStartRange=t.samUpgrade?.startRange??null,e.samUpgradeTargetLevel=t.samUpgrade?.targetLevel??null,e.samUpgradeDuration=t.samUpgrade?.duration??null}function si(e){switch(e){case h.Human:return F.Human;case h.Bot:return F.Bot;case h.Nation:return F.Nation;default:return F.Bot}}function ci(e){switch(e){case F.Human:return h.Human;case F.Nation:return h.Nation;default:return h.Bot}}function li(e){return{smallID:e.smallID,id:e.id,name:e.name,displayName:e.displayName,clanTag:e.clanTag??null,clientID:e.clientID??null,playerType:si(e.playerType),team:e.team??null,isLobbyCreator:e.isLobbyCreator}}function ui(e){return{smallID:e.smallID,isAlive:e.isAlive,isDisconnected:e.isDisconnected,killedBy:e.killedBy??null,deathPosition:e.deathPosition??null,tilesOwned:e.tilesOwned,gold:Number(e.gold),tradeGold:Number(e.tradeGold??0n),trainGold:Number(e.trainGold??0n),piracyGold:Number(e.piracyGold??0n),goldEarned:Number(e.goldEarned??0n),troops:e.troops,isTraitor:e.isTraitor,traitorRemainingTicks:Math.max(0,e.traitorRemainingTicks??0),inDoomsdayClock:e.inDoomsdayClock??!1,isDecaying:e.isDecaying??!1,markedDoomsdayClockTick:e.markedDoomsdayClockTick??-1,betrayals:e.betrayals,continents:e.continents,landing:e.landing??null,hasSpawned:e.hasSpawned,spawnTile:e.spawnTile,lastDeleteUnitTick:e.lastDeleteUnitTick,allies:e.allies.slice(),embargoes:[],targets:e.targets.slice(),outgoingAttacks:e.outgoingAttacks,incomingAttacks:e.incomingAttacks,outgoingAllianceRequests:e.outgoingAllianceRequests.slice(),alliances:e.alliances,outgoingEmojis:e.outgoingEmojis}}function di(e,t){let n=[];for(let r of e){let e=t(r);e!==void 0&&n.push(e)}return n}function fi(e,t,n){if(e!==void 0)for(let r=0;r+4<e.length;r+=5){let i=t(e[r]);i!==void 0&&(i.tilesOwned=e[r+1],i.gold=e[r+2],i.troops=e[r+3],i.goldEarned=e[r+4],n?.(e[r]))}}function pi(e,t,n={}){if(e!==void 0)for(let r=0;r+3<e.length;r+=4){let i=t(e[r]);if(i===void 0)continue;let a=e[r+1]===0?i.outgoingAttacks:i.incomingAttacks,o=e[r+2],s=a[o];s!==void 0&&(n.copy?a[o]={...s,troops:e[r+3]}:s.troops=e[r+3]),n.applied?.(e[r])}}var mi=e=>e instanceof Uint32Array?e:Uint32Array.from(e),hi=class{constructor(){this.grid=new Map,this.trains=new Map,this.trainUnitToEngine=new Map,this.idsCache=[],this.idsDirty=!0}gridPlans(){return this.grid}hasGridPlan(e){return this.grid.has(e)}plannedUnitIds(){if(this.idsDirty){this.idsDirty=!1;let e=this.idsCache;e.length=0;for(let t of this.grid.keys())e.push(t);for(let[t,n]of this.trains){e.push(t);for(let t of n.carUnitIds)t!==0&&e.push(t)}}return this.idsCache}applyRecords(e){for(let t of e){if(t.kind===`grid`){if(t.ticksPerStep<1||t.path.length<1)continue;let e=this.grid.get(t.unitId);if(e&&t.planId<=e.planId)continue;this.grid.set(t.unitId,{planId:t.planId,startTick:t.startTick,ticksPerStep:t.ticksPerStep,path:mi(t.path)})}else{if(t.speed<1||t.path.length<1)continue;let e=this.trains.get(t.engineUnitId);if(e&&t.planId<=e.planId)continue;e&&this.clearTrainPlan(t.engineUnitId);let n=mi(t.carUnitIds);this.trains.set(t.engineUnitId,{planId:t.planId,speed:t.speed,spacing:t.spacing,carUnitIds:n,path:mi(t.path),cursor:0,usedTilesBuf:new Uint32Array(Math.max(0,n.length*t.spacing+3)),usedHead:0,usedLen:0,lastAdvancedTick:t.startTick}),this.trainUnitToEngine.set(t.engineUnitId,t.engineUnitId);for(let e of n)e!==0&&this.trainUnitToEngine.set(e,t.engineUnitId)}this.idsDirty=!0}}unitRemoved(e){this.grid.delete(e)&&(this.idsDirty=!0),this.clearTrainPlan(e)}clearTrainPlan(e){let t=this.trainUnitToEngine.get(e)??(this.trains.has(e)?e:null);if(t===null)return;this.trainUnitToEngine.delete(e);let n=this.trains.get(t);if(n!==void 0){this.trains.delete(t),this.idsDirty=!0,this.trainUnitToEngine.delete(t);for(let e of n.carUnitIds)e!==0&&this.trainUnitToEngine.delete(e)}}advance(e,t){this.advanceGrid(e,t),this.advanceTrains(e,t)}advanceGrid(e,t){for(let[n,r]of this.grid){let i=t.tileOf(n);if(i===void 0){this.grid.delete(n),this.idsDirty=!0;continue}let a=e-r.startTick,o=a<=0?0:Math.floor(a/Math.max(1,r.ticksPerStep)),s=r.path.length-1,c=r.path[Math.max(0,Math.min(s,o))];if(c!==i){t.move(n,c);continue}t.rest(n),a>0&&o>=s&&(this.grid.delete(n),this.idsDirty=!0)}}advanceTrains(e,t){let n=[];for(let[r,i]of this.trains){if(t.tileOf(r)===void 0){n.push(r);continue}let a=e-i.lastAdvancedTick;if(a<=0)continue;let{path:o}=i,s=o.length-1,c=i.usedTilesBuf.length,l=e=>{c!==0&&(i.usedLen<c?(i.usedTilesBuf[(i.usedHead+i.usedLen)%c]=e,i.usedLen++):(i.usedTilesBuf[i.usedHead]=e,i.usedHead=(i.usedHead+1)%c))},u=e=>e<0||e>=i.usedLen||c===0?null:i.usedTilesBuf[(i.usedHead+e)%c],d=!1;for(let e=0;e<a;e++){let e=i.cursor;if(e>=s)break;for(let t=0;t<i.speed&&e+t<o.length;t++)l(o[e+t]);i.cursor=Math.min(s,e+i.speed);for(let e=i.carUnitIds.length-1;e>=0;--e){let n=i.carUnitIds[e];if(n===0)continue;let r=t.tileOf(n);if(r===void 0)continue;let a=u((e+1)*i.spacing+2);a!==null&&a!==r&&(t.move(n,a),d=!0)}let n=o[i.cursor];n!==t.tileOf(r)&&(t.move(r,n),d=!0)}i.lastAdvancedTick=e,!d&&i.cursor>=s&&n.push(r)}for(let e of n)this.clearTrainPlan(e)}};function gi(e,t,n){let r=t.showFrom??`everyone`;if(r===`none`)return{verified:e.verified};if(n===`self`)return e;if(r===`self`||r===`teammates`&&n!==`teammate`)return{verified:e.verified};let i={...e};return t.territorySkins===!1&&(delete i.pattern,delete i.skin),t.flags===!1&&delete i.flag,t.crowns===!1&&delete i.crown,e.effects!==void 0&&(i.effects=Object.fromEntries(Object.entries(e.effects).filter(([e])=>{let n=ee(e);return n===void 0||t[n]!==!1}))),i}function _i(e,t,n,r,i,a=null){let o=a??e.borderColor(t),s=n.pattern?n.pattern.colorPalette??{primaryColor:t.toHex(),secondaryColor:o.toHex()}:void 0,c=r===null?k(n.color?.color??s?.primaryColor??t.toHex()):t,l=n.color?.color;return{territory:c,border:k(s?.secondaryColor??(l===void 0?(i?e.focusedBorderColor():o).toHex():(a??e.borderColor(k(l))).toHex()))}}function vi(e,t){t.isAlive!==void 0&&(e.isAlive=t.isAlive),t.isDisconnected!==void 0&&(e.isDisconnected=t.isDisconnected),t.killedBy!==void 0&&(e.killedBy=t.killedBy),t.deathPosition!==void 0&&(e.deathPosition=t.deathPosition),t.tilesOwned!==void 0&&(e.tilesOwned=t.tilesOwned),t.gold!==void 0&&(e.gold=Number(t.gold)),t.tradeGold!==void 0&&(e.tradeGold=Number(t.tradeGold)),t.trainGold!==void 0&&(e.trainGold=Number(t.trainGold)),t.piracyGold!==void 0&&(e.piracyGold=Number(t.piracyGold)),t.goldEarned!==void 0&&(e.goldEarned=Number(t.goldEarned)),t.troops!==void 0&&(e.troops=t.troops),t.isTraitor!==void 0&&(e.isTraitor=t.isTraitor),t.traitorRemainingTicks!==void 0&&(e.traitorRemainingTicks=Math.max(0,t.traitorRemainingTicks)),t.inDoomsdayClock!==void 0&&(e.inDoomsdayClock=t.inDoomsdayClock),t.markedDoomsdayClockTick!==void 0&&(e.markedDoomsdayClockTick=t.markedDoomsdayClockTick),t.isDecaying!==void 0&&(e.isDecaying=t.isDecaying),t.betrayals!==void 0&&(e.betrayals=t.betrayals),t.continents!==void 0&&(e.continents=t.continents),t.landing!==void 0&&(e.landing=t.landing),t.hasSpawned!==void 0&&(e.hasSpawned=t.hasSpawned),t.spawnTile!==void 0&&(e.spawnTile=t.spawnTile),t.lastDeleteUnitTick!==void 0&&(e.lastDeleteUnitTick=t.lastDeleteUnitTick),t.allies!==void 0&&(e.allies=t.allies.slice()),t.targets!==void 0&&(e.targets=t.targets.slice()),t.outgoingAllianceRequests!==void 0&&(e.outgoingAllianceRequests=t.outgoingAllianceRequests.slice()),t.outgoingAttacks!==void 0&&(e.outgoingAttacks=t.outgoingAttacks),t.incomingAttacks!==void 0&&(e.incomingAttacks=t.incomingAttacks),t.alliances!==void 0&&(e.alliances=t.alliances),t.outgoingEmojis!==void 0&&(e.outgoingEmojis=t.outgoingEmojis)}var yi=new te,bi={r:0,g:255,b:0,a:1},xi={r:255,g:0,b:0,a:1},Si=.35,Ci=class{constructor(e,t,n,r){this.game=e,this.nameData=n,this.equippedCosmetics=r,this.anonymousName=null,this.state=ui(t),yi.emojis()||(this.state.outgoingEmojis=[]),this.static=li(t),t.clientID===e.myClientID()?this.anonymousName=t.name:this.anonymousName=b(t.name,t.playerType),this.refreshCosmetics()}refreshCosmetics(){this.cosmetics=gi(this.equippedCosmetics,this.game.cosmeticVisibility(),this.cosmeticOwner()),this.computeColors();let e=this.cosmetics.pattern;this.decoder=e===void 0?void 0:new pe(e,ae)}cosmeticOwner(){if(this.static.clientID!==null&&this.static.clientID===this.game.myClientID())return`self`;let e=this.game.myPlayer()?.team()??null;return e!==null&&this.team()===e?`teammate`:`other`}computeColors(){let e=Sn.current(),t=this.cosmetics.pattern,n=_i(e,e.territoryColor(this),this.cosmetics,this.team(),this.game.myClientID()===this.static.clientID,e.secondaryColor(this));this._territoryColor=n.territory,this._borderColor=n.border,this._structureColors=e.structureColors(this._territoryColor,e.secondaryColor(this));let r=t?(this._territoryColor.brightness()+this._borderColor.brightness())/2:this._territoryColor.brightness();this._railColor=r>.8?k(`rgb(0,0,0)`):e.focusedBorderColor();let i=this._borderColor.toRgb();this._borderColorNeutral=this._borderColor,this._borderColorFriendly=k({r:Math.round(i.r*(1-Si)+bi.r*Si),g:Math.round(i.g*(1-Si)+bi.g*Si),b:Math.round(i.b*(1-Si)+bi.b*Si),a:i.a}),this._borderColorEmbargo=k({r:Math.round(i.r*(1-Si)+xi.r*Si),g:Math.round(i.g*(1-Si)+xi.g*Si),b:Math.round(i.b*(1-Si)+xi.b*Si),a:i.a}),this._borderColorDefendedNeutral=e.defendedBorderColors(this._borderColorNeutral),this._borderColorDefendedFriendly=e.defendedBorderColors(this._borderColorFriendly),this._borderColorDefendedEmbargo=e.defendedBorderColors(this._borderColorEmbargo)}refreshColors(){this.computeColors()}applyUpdate(e){vi(this.state,e),yi.emojis()||(this.state.outgoingEmojis=[])}setEmbargoSmallIDs(e){this.state.embargoes=e}territoryColor(e){return e===void 0||this.decoder===void 0||this.decoder.isPrimary(this.game.x(e),this.game.y(e))?this._territoryColor:this._borderColor}structureColors(){return this._structureColors}railColor(){return this._railColor}borderColor(e,t=!1){if(e===void 0)return this._borderColor;let{hasEmbargo:n,hasFriendly:r}=this.borderRelationFlags(e),i,a;if(n?(i=this._borderColorEmbargo,a=this._borderColorDefendedEmbargo):r?(i=this._borderColorFriendly,a=this._borderColorDefendedFriendly):(i=this._borderColorNeutral,a=this._borderColorDefendedNeutral),!t)return i;let o=this.game.x(e),s=this.game.y(e);return o%2==0&&s%2==0||s%2==1&&o%2==1?a.light:a.dark}borderRelationFlags(e){let t=this.smallID(),n=!1,r=!1;for(let i of this.game.neighbors(e)){if(!this.game.hasOwner(i))continue;let e=this.game.owner(i);if(!(!e.isPlayer()||e.smallID()===t)){if(this.hasEmbargo(e)){n=!0;break}(this.isFriendly(e)||e.isFriendly(this))&&(r=!0)}}return{hasEmbargo:n,hasFriendly:r}}async actions(e,t){return this.game.worker.playerInteraction(this.id(),e&&this.game.x(e),e&&this.game.y(e),t)}async buildables(e,t,n=!1){return this.game.worker.playerBuildables(this.id(),e&&this.game.x(e),e&&this.game.y(e),t,n)}async borderTiles(){return this.game.worker.playerBorderTiles(this.id())}outgoingAttacks(){return this.state.outgoingAttacks}incomingAttacks(){return this.state.incomingAttacks}async attackClusteredPositions(e){return this.game.worker.attackClusteredPositions(this.smallID(),e)}units(...e){let t=this.game.unitsOwnedBy(this.smallID());return e.length===0?[...t]:t.filter(t=>e.includes(t.type()))}readyMissileCount(){return this.units(j.MissileSilo).reduce((e,t)=>t.isUnderConstruction()?e:e+Math.max(0,t.level()-t.missileTimerQueue().length),0)}nameLocation(){return this.nameData}smallID(){return this.state.smallID}name(){return this.anonymousName!==null&&yi.anonymousNames()?this.anonymousName:this.static.playerType===F.Nation?me(this.static.name):this.static.name}displayName(){return this.anonymousName!==null&&yi.anonymousNames()?this.anonymousName:this.static.playerType===F.Nation?me(this.static.displayName):this.static.displayName}clanTag(){return this.anonymousName!==null&&yi.anonymousNames()?null:this.static.clanTag}clientID(){return this.static.clientID}id(){return this.static.id}team(){return this.static.team}type(){switch(this.static.playerType){case F.Human:return h.Human;case F.Bot:return h.Bot;case F.Nation:return h.Nation;default:return h.Bot}}isAlive(){return this.state.isAlive}killedBy(){return this.state.killedBy}deathPosition(){return this.state.deathPosition}isPlayer(){return!0}numTilesOwned(){return this.state.tilesOwned}allies(){return this.state.allies.map(e=>this.game.playerBySmallID(e))}targets(){return this.state.targets.map(e=>this.game.playerBySmallID(e))}gold(){return BigInt(this.state.gold)}tradeGold(){return this.state.tradeGold}trainGold(){return this.state.trainGold}piracyGold(){return this.state.piracyGold}goldEarned(){return this.state.goldEarned}troops(){return this.state.troops}totalUnitLevels(e){return this.units(e).filter(e=>!e.isUnderConstruction()).map(e=>e.level()).reduce((e,t)=>e+t,0)}isMe(){return this.smallID()===this.game.myPlayer()?.smallID()}isLobbyCreator(){return this.static.isLobbyCreator}isAlliedWith(e){return this.state.allies.some(t=>e.smallID()===t)}isOnSameTeam(e){return this.static.team!==null&&this.static.team===e.static.team}isFriendly(e){return this.isAlliedWith(e)||this.isOnSameTeam(e)}isRequestingAllianceWith(e){return this.state.outgoingAllianceRequests.some(t=>e.id()===t)}alliances(){return this.state.alliances}hasEmbargoAgainst(e){return this.state.embargoes.includes(e.smallID())}hasEmbargo(e){return this.hasEmbargoAgainst(e)||e.hasEmbargoAgainst(this)}profile(){return this.game.worker.playerProfile(this.smallID())}bestTransportShipSpawn(e){return this.game.worker.transportShipSpawn(this.id(),e)}transitiveTargets(){let e=[];for(let t of this.state.targets)e.push(this.game.playerBySmallID(t));for(let t of this.state.allies){let n=this.game.playerBySmallID(t);for(let t of n.state.targets)e.push(this.game.playerBySmallID(t))}let t=this.static.team;if(t!==null){for(let n of this.game.playerViews())if(n!==this&&n.static.team===t)for(let t of n.state.targets)e.push(this.game.playerBySmallID(t))}return e}hasTransitiveTarget(e){if(this.state.targets.includes(e))return!0;for(let t of this.state.allies){let n=this.game.playerBySmallID(t);if(n&&n.state.targets.includes(e))return!0}let t=this.static.team;if(t!==null){for(let n of this.game.playerViews())if(n!==this&&n.static.team===t&&n.state.targets.includes(e))return!0}return!1}isTraitor(){return this.state.isTraitor}getTraitorRemainingTicks(){return this.state.traitorRemainingTicks}inDoomsdayClock(){return this.state.inDoomsdayClock}isDecaying(){return this.state.isDecaying}doomsdayClockTicks(){return this.inDoomsdayClock()?this.game.ticks()-this.state.markedDoomsdayClockTick:0}betrayals(){return this.state.betrayals}continents(){return this.state.continents??Tn}landing(){return this.state.landing??null}outgoingEmojis(){return this.state.outgoingEmojis}hasSpawned(){return this.state.hasSpawned}isDisconnected(){return this.state.isDisconnected}lastDeleteUnitTick(){return this.state.lastDeleteUnitTick}deleteUnitCooldown(){return Math.max(0,this.game.config().deleteUnitCooldown()-(this.game.ticks()+1-this.lastDeleteUnitTick()))/10}};function wi(e,t,n){return t<=0?e:e+Math.floor(e*t*n/100)}function Ti(e){switch(e){case lt.Engine:return A.Engine;case lt.TailEngine:return A.TailEngine;case lt.Carriage:return A.Carriage;default:return}}var Ei=class{constructor(e,t){this.gameView=e,this._wasUpdated=!0,this.lastPos=[],this.state=ai(t),this._warshipState=t.warshipState,this._transportShipState=t.transportShipState,this._nukeState=t.nukeState,this.lastPos.push(t.pos),this._createdAt=this.gameView.ticks(),this.state.underConstruction&&(this.state.constructionStartTick=this._createdAt)}createdAt(){return this._createdAt}wasUpdated(){return this._wasUpdated}lastTiles(){return this.lastPos}lastTile(){return this.lastPos.length===0?this.state.pos:this.lastPos[0]}update(e){this.lastPos.push(e.pos),this._wasUpdated=!0;let t=this.state.underConstruction;oi(this.state,e),this._warshipState=e.warshipState,this._transportShipState=e.transportShipState,this._nukeState=e.nukeState,this.state.underConstruction&&!t?this.state.constructionStartTick=this.gameView.ticks():this.state.underConstruction||(this.state.constructionStartTick=null)}applyDerivedPosition(e){let t=this.state.pos;this.lastPos.push(e),this._wasUpdated=!0,this.state.lastPos=t,this.state.pos=e}applyDerivedRest(){this.state.lastPos=this.state.pos}id(){return this.state.id}targetable(){return this.state.targetable}markedForDeletion(){return this.state.markedForDeletion}type(){return this.state.unitType}troops(){return this.state.troops}warshipState(){if(this._warshipState===void 0)throw Error(`warshipState called on non-warship unit`);return this._warshipState}updateWarshipState(e){throw Error(`updateWarshipState is not supported on UnitView`)}isInCombat(){return this._warshipState?.isInCombat??!1}touch(){throw Error(`touch is not supported on UnitView`)}transportShipState(){return this._transportShipState??{isRetreating:!1,troops:0}}updateTransportShipState(e){throw Error(`updateTransportShipState is not supported on UnitView`)}nukeState(){if(this._nukeState===void 0)throw Error(`nukeState called on non-nuke unit`);return this._nukeState}updateNukeState(e){throw Error(`updateNukeState is not supported on UnitView`)}tile(){return this.state.pos}owner(){return this.gameView.playerBySmallID(this.state.ownerID)}isActive(){return this.state.isActive}reachedTarget(){return this.state.reachedTarget}hasHealth(){return this.state.health!==null}health(){return this.state.health??0}maxHealth(){let e=this.gameView.config();return wi(e.unitInfo(this.type()).maxHealth??1,this.veterancy(),e.warshipVeterancyHealthBonus())}veterancy(){return this.state.veterancy}recordKill(e){throw Error(`recordKill is not supported on UnitView`)}recordTradeCapture(){throw Error(`recordTradeCapture is not supported on UnitView`)}isUnderConstruction(){return this.state.underConstruction||this.isConverting()}isConverting(){let e=this.state.conversionEnd??null;return e!==null&&e>this.gameView.ticks()}conversionEnd(){return this.state.conversionEnd??0}conversionProgress(){let e=this.state.conversionStart??null,t=this.state.conversionEnd??null;return e===null||t===null||t<=e?1:Math.min(1,Math.max(0,(this.gameView.ticks()-e)/(t-e)))}isInCooldown(){return this.state.missileTimerQueue.length===this.state.level}targetUnitId(){return this.state.targetUnitId??void 0}targetTile(){return this.state.targetTile??void 0}missileReadinesss(){let e=this.state.level,t=this.state.missileTimerQueue.length;if(t===0)return 1;let n=e-t;if(n===0&&e>1)return 0;let r=n/e,i=this.state.unitType===j.SAMLauncher?this.gameView.config().SAMCooldown():this.gameView.config().SiloCooldown();for(let t of this.state.missileTimerQueue){let n=(this.gameView.ticks()-t)/i/e;r+=n}return r}level(){return this.state.level}hasTrainStation(){return this.state.hasTrainStation}trainType(){return Ti(this.state.trainType)}isLoaded(){return this.state.loaded??void 0}missileTimerQueue(){return this.state.missileTimerQueue}};function Di(){return new te().graphicsOverrides().cosmetics??{}}var Oi=class{constructor(e,t,n,r,i,a,o,s,c=!1,l=!1){this.worker=e,this._config=t,this._mapData=n,this._myClientID=r,this._myUsername=i,this._myClanTag=a,this._gameID=o,this._resumedFromSave=c,this._startedFromScenario=l,this.startTick=null,this.smallIDToID=new Map,this._players=new Map,this._units=new Map,this._playerStates=new Map,this._unitStates=new Map,this.justFell=[],this._teams=new Map,this._teamClanTags=null,this.updatedTiles=[],this.updatedTerrainTiles=[],this.nukeImpactTiles=[],this._unitsByOwner=new Map,this._unitsByOwnerStale=!0,this._names=new Map,this._trailIdsScratch=[],this._structuresDirty=!1,this._firstPopulate=!0,this._myPlayer=null,this._wasInSpawnPhase=!0,this._namesDirty=!0,this._relationsDirty=!0,this._clustersDirty=!0,this.motion=new hi,this.plannedUnits={tileOf:e=>{let t=this._units.get(e);return t?.isActive()?t.tile():void 0},move:(e,t)=>{let n=this._units.get(e);n.applyDerivedPosition(t),this.unitGrid.updateUnitCell(n)},rest:e=>this._units.get(e).applyDerivedRest()},this.toDelete=new Set,this._cosmetics=new Map,this._cards=new Map,this._cosmeticVisibility=Di(),this._gameOver=!1,this._markedPlayers=null,this._ownSpawnRing=!1,this._map=this._mapData.gameMap,this.lastUpdate=null,this.unitGrid=new Lr(this._map),this._cosmetics=new Map(s.map(e=>[e.clientID,e.cosmetics??{}]));for(let e of s)e.card!==void 0&&this._cards.set(e.clientID,e.card);let u=this._map.width(),d=this._map.height();this.trailManager=new ri(u,d),this.spiralTrails=new wt(u),this.railroadCache=new pt(u,d),this._frame={tick:0,inSpawnPhase:!0,namesSnap:!1,tileState:this._map.tileStateBuffer(),trailState:this.trailManager.getTrailState(),spiralRibbons:this.spiralTrails.getRibbons(),railroadState:this.railroadCache.railroadState,units:this._unitStates,players:this._playerStates,names:this._names,events:{deadUnits:[],conquestEvents:[],bonusEvents:[],eliminations:[],victories:[]},changedTiles:null,railroadDirty:!1,revealedRailTiles:this.railroadCache.revealedRailTiles,trailDirtyRowMin:0,trailDirtyRowMax:-1,playerStatus:new Map,relationMatrix:new Uint8Array,relationSize:0,relationsDirty:!1,allianceClusters:new Map,nukeTelegraphs:[],attackRings:[],structuresDirty:!1}}isOnEdgeOfMap(e){return this._map.isOnEdgeOfMap(e)}updatesSinceLastTick(){return this.lastUpdate?.updates??null}isPaused(){let e=this.lastUpdate?.updates[_t.GamePaused];return e?.[e.length-1]?.paused??!1}motionPlans(){return this.motion.gridPlans()}motionPlannedUnitIds(){return this.motion.plannedUnitIds()}isCatchingUp(){return(this.lastUpdate?.pendingTurns??0)>1}update(e){this._unitsByOwnerStale=!0,this.toDelete.forEach(e=>{this._units.delete(e),this._unitStates.delete(e)}),this.toDelete.clear(),this.lastUpdate=e,this.updatedTiles=[],this.updatedTerrainTiles=[];let n=this.lastUpdate.packedTileUpdates;for(let e=0;e+1<n.length;e+=2){let t=n[e],r=n[e+1],i=this.updateTile(t,r);this.updatedTiles.push(t),i&&this.updatedTerrainTiles.push(t)}let r=e.packedNukeImpacts;if(this.nukeImpactTiles=r?Array.from(r):[],e.packedMotionPlans&&this.motion.applyRecords(dr(e.packedMotionPlans)),e.updates===null)throw Error(`lastUpdate.updates not initialized`);let i=e.updates[_t.SpawnPhaseEnd][0];i&&(this.startTick=i.startTick),e.updates[_t.Win].length>0&&(this._gameOver=!0);let a=t(this._myUsername,this._myClanTag);if(e.playerNameViewData!==void 0){for(let t in e.playerNameViewData){let n=this._players.get(t);n!==void 0&&n.state.isAlive&&(n.nameData=e.playerNameViewData[t])}this._namesDirty=!0}e.updates[_t.Player].forEach(t=>{let n=this._players.get(t.id);if(t.clientID!==void 0&&t.clientID===this._myClientID&&(t.name=this._myUsername,t.displayName=a,t.clanTag=this._myClanTag),t.smallID!==void 0&&this.smallIDToID.set(t.smallID,t.id),t.allies!==void 0&&(this._relationsDirty=!0,this._clustersDirty=!0),t.embargoes!==void 0&&(this._relationsDirty=!0),n!==void 0){let r=n.state.isAlive;n.applyUpdate(t),r&&!n.state.isAlive&&this.justFell.push(n);let i=e.playerNameViewData?.[t.id];i!==void 0&&(n.nameData=i)}else{let n=new Ci(this,t,e.playerNameViewData?.[t.id],this._cosmetics.get(t.clientID??``)??(t.playerType===h.Nation&&t.nationFlag?{flag:`/flags/${t.nationFlag}.svg`}:void 0)??{});this._players.set(t.id,n),this._playerStates.set(t.smallID,n.state);let r=n.team();r!==null&&this._teams.set(t.smallID,r),this._namesDirty=!0,this._relationsDirty=!0,this._clustersDirty=!0,this._teamClanTags=null}}),e.updates[_t.Player].forEach(e=>{if(e.embargoes===void 0)return;let t=this._players.get(e.id);if(t===void 0)return;let n=di(e.embargoes,e=>this._players.get(e)?.smallID());t.setEmbargoSmallIDs(n)});let o=e=>this._playerStates.get(e);fi(e.packedPlayerUpdates,o),pi(e.packedAttackUpdates,o),this._myClientID&&(this._myPlayer??=this.playerByClientID(this._myClientID));for(let e of this._units.values())e._wasUpdated=!1,e.lastPos.length>1&&(e.lastPos=e.lastPos.slice(-1));let s=e.packedUnitUpdates?Fr(e.packedUnitUpdates,e.packedMissileTimers):e.updates[_t.Unit]??[];e.packedUnitUpdates&&(e.updates[_t.Unit]=s),s.forEach(e=>{let t=this._units.get(e.id),n=gt.has(e.unitType);if(t!==void 0){n&&(t.state.ownerID!==e.ownerID||t.state.level!==e.level||t.state.isActive!==e.isActive||t.state.underConstruction&&!(e.underConstruction??!1))&&(this._structuresDirty=!0);let r=this.motion.hasGridPlan(e.id),i=t.state.pos,a=t.state.lastPos;t.update(e),r&&(t.state.pos=i,t.state.lastPos=a,t.lastPos.pop())}else t=new Ei(this,e),this._units.set(e.id,t),this._unitStates.set(e.id,t.state),this.unitGrid.addUnit(t),n&&(this._structuresDirty=!0);e.isActive?t.tile()!==t.lastTile()&&this.unitGrid.updateUnitCell(t):this.unitGrid.removeUnit(t),t.isActive()||(this.toDelete.add(t.id()),this.motion.unitRemoved(t.id()))}),this.motion.advance(e.tick,this.plannedUnits),this.populateFrame(e)}populateFrame(e){this.trailManager.clearDirtyRows(),this.railroadCache.apply(e),this._trailIdsScratch.length=0;for(let e of this._units.values())e.isActive()&&yt.has(e.type())&&this._trailIdsScratch.push(e.id());if(this.trailManager.update(this._unitStates,this._trailIdsScratch),this.spiralTrails.update(this._unitStates,this._trailIdsScratch),this._namesDirty){this._namesDirty=!1,this._names.clear();for(let e of this._players.values())this._names.set(e.id(),{playerID:e.id(),x:e.nameData?.x??0,y:e.nameData?.y??0,size:e.nameData?.size??0})}this.buildFrameEvents(e);let t=this._frame,n=this.startTick===null;if(t.namesSnap=this._wasInSpawnPhase&&!n,this._wasInSpawnPhase=n,t.tick=e.tick,t.inSpawnPhase=n,t.railroadDirty=this.railroadCache.railroadDirty,t.railroadDirtyRowMin=this.railroadCache.dirtyRowMin,t.railroadDirtyRowMax=this.railroadCache.dirtyRowMax,t.trailDirtyRowMin=this.trailManager.dirtyRowMin,t.trailDirtyRowMax=this.trailManager.dirtyRowMax,t.changedTrailTiles=this.trailManager.changedTiles,t.playerStatus=Gr(this._playerStates,this._unitStates,{localPlayerSmallID:this._myPlayer?.smallID()??0,localPlayerID:this._myPlayer?.id()??``,tileState:this._map.tileStateBuffer(),tick:e.tick,allianceDuration:this._config.allianceDuration(),isTransitiveTarget:e=>(this._markedPlayers?.has(e)??!1)||(this._myPlayer?.hasTransitiveTarget(e)??!1),doomsdayClockWarnTicks:this._config.doomsdayClockConfig().warnSeconds*10}),this._relationsDirty){this._relationsDirty=!1;let e=Xr(this._playerStates,this._teams);t.relationMatrix=e.matrix,t.relationSize=e.size,t.relationsDirty=!0}else t.relationsDirty=!1;this._clustersDirty&&(this._clustersDirty=!1,t.allianceClusters=Rr(this._playerStates)),t.nukeTelegraphs=Hr(this._unitStates,this._map.width(),this._myPlayer?.smallID()??0,t.relationMatrix,t.relationSize,this.motion.gridPlans(),e.tick),t.attackRings=this._myPlayer?zr(this._unitStates,this._map.width(),this._myPlayer.smallID()):[],t.structuresDirty=this._structuresDirty,this._firstPopulate?(t.changedTiles=null,t.structuresDirty=!0,this._firstPopulate=!1):t.changedTiles=this.updatedTiles,this.railroadCache.clearDirty(),this._structuresDirty=!1}buildFrameEvents(e){let t=this._frame.events;if(t.deadUnits.length=0,t.conquestEvents.length=0,t.bonusEvents.length=0,t.eliminations.length=0,t.victories.length=0,e.packedUnitUpdates)for(let t=0;t<e.packedUnitUpdates.length;t+=23){let n=new Pr(e.packedUnitUpdates,t);n.isActive||this.pushDeadUnit(n,n.ownerID)}else{let t=e.updates[_t.Unit]??[];for(let e of t)e.isActive||this.pushDeadUnit(e,e.ownerID)}ti(t.deadUnits,this._map.width());for(let e of this.justFell){let n=e.nameLocation();n===void 0||this.inSpawnPhase()||t.eliminations.push({smallID:e.smallID(),x:n.x,y:n.y,size:n.size})}this.justFell.length=0;let n=e.updates[_t.Win][0]?.winner,r=n===void 0?void 0:this.winnerOf(n);r!==void 0&&t.victories.push({smallID:r.smallID()});let i=this._myPlayer?.id();for(let n of e.updates[_t.ConquestEvent]??[]){if(n.conquerorId!==i)continue;let e=this._players.get(n.conqueredId);if(e===void 0)continue;let r=e.nameLocation();r!==void 0&&t.conquestEvents.push({x:r.x,y:r.y,gold:Number(n.gold)})}for(let n of e.updates[_t.BonusEvent]??[]){let e=this._players.get(n.player);e!==void 0&&t.bonusEvents.push({playerID:n.player,smallID:e.smallID(),tile:n.tile,gold:Number(n.gold),troops:n.troops})}}pushDeadUnit(e,t){let n={unitType:e.unitType,pos:e.pos,reachedTarget:e.reachedTarget,ownerSmallID:t};ei(n,e,this._map.width(),e=>this._map.isLand(e)),this._frame.events.deadUnits.push(n)}winnerOf(e){let[t,n]=e;if(t===`player`)return this.playerByClientID(n)??void 0;let r;for(let e of this._players.values())(t===`nation`?e.name()!==n:e.team()!==n)||(r===void 0||e.numTilesOwned()>r.numTilesOwned())&&(r=e);return r}frameData(){return this._frame}setNukeTrailSpiral(e,t){this.spiralTrails.setParams(e,t)}clearNukeTrailSpiral(e){this.spiralTrails.clearParams(e)}recentlyUpdatedTiles(){return this.updatedTiles}recentlyUpdatedTerrainTiles(){return this.updatedTerrainTiles}recentlyNukedTiles(){return this.nukeImpactTiles}nearbyUnits(e,t,n,r){return this.unitGrid.nearbyUnits(e,t,n,r)}hasUnitNearby(e,t,n,r,i){return this.unitGrid.hasUnitNearby(e,t,n,r,i)}anyUnitNearby(e,t,n,r,i,a){return this.unitGrid.anyUnitNearby(e,t,n,r,i,a)}myClientID(){return this._myClientID}myPlayer(){return this._myPlayer}player(e){let t=this._players.get(e);if(t===void 0)throw Error(`player id ${e} not found`);return t}players(){return Array.from(this._players.values())}teamClanTag(e){if(!e)return null;if(this._teamClanTags===null){if(this._players.size===0)return null;this._teamClanTags=this.initTeamClanTags()}return this._teamClanTags.get(e)??null}invalidateTeamClanTags(){this._teamClanTags=null}initTeamClanTags(){let e=new Map;for(let t of this._players.values()){let n=t.team();if(n){let r=e.get(n);r||(r=[],e.set(n,r)),r.push(t)}}let t=new Map;for(let[n,r]of e.entries())t.set(n,o(r));return t}refreshPlayerColors(){for(let e of this._players.values())e.refreshColors()}cosmeticVisibility(){return this._cosmeticVisibility}refreshPlayerCosmetics(){this._cosmeticVisibility=Di();for(let e of this._players.values())e.refreshCosmetics()}playerBySmallID(e){if(e===0)return new Ir;let t=this.smallIDToID.get(e);if(t===void 0)throw Error(`small id ${e} not found`);return this.player(t)}playerByClientID(e){let t=Array.from(this._players.values()).filter(t=>t.clientID()===e)[0]??null;return t===null?null:t}hasPlayer(e){return!1}playerViews(){return Array.from(this._players.values())}owner(e){return this.playerBySmallID(this.ownerID(e))}ticks(){return this.lastUpdate===null?0:this.lastUpdate.tick}gameOver(){return this._gameOver}inSpawnPhase(){return this.startTick===null}isSpawnImmunityActive(){return this.inSpawnPhase()||this.ticksSinceStart()<this._config.spawnImmunityDuration()}isNationSpawnImmunityActive(){return this.inSpawnPhase()||this.ticksSinceStart()<this._config.nationSpawnImmunityDuration()}elapsedGameSeconds(){return this.ticksSinceStart()/10}ticksSinceStart(){return this.inSpawnPhase()?0:Math.max(0,this.ticks()-this.startTick)}config(){return this._config}isSpectator(){return!this.myPlayer()?.isAlive()||this._config.isReplay()}units(...e){return e.length===0?Array.from(this._units.values()).filter(e=>e.isActive()):Array.from(this._units.values()).filter(t=>t.isActive()&&e.includes(t.type()))}unitsOwnedBy(e){if(this._unitsByOwnerStale){this._unitsByOwnerStale=!1,this._unitsByOwner.clear();for(let e of this._units.values()){if(!e.isActive())continue;let t=e.state.ownerID,n=this._unitsByOwner.get(t);n===void 0?this._unitsByOwner.set(t,[e]):n.push(e)}}return this._unitsByOwner.get(e)??[]}unit(e){return this._units.get(e)}unitInfo(e){return this._config.unitInfo(e)}unitStates(){return this._unitStates}playerStates(){return this._playerStates}ref(e,t){return this._map.ref(e,t)}isValidRef(e){return this._map.isValidRef(e)}x(e){return this._map.x(e)}y(e){return this._map.y(e)}cell(e){return this._map.cell(e)}width(){return this._map.width()}height(){return this._map.height()}playerCardOf(e){return{card:this._cards.get(e)}}numLandTiles(){return this._map.numLandTiles()}waterVersion(){return this._map.waterVersion()}terrainVersion(){return this._map.terrainVersion()}layers(){return this._mapData.layers??[]}mapNationCount(){return this._mapData.nations.length}isValidCoord(e,t){return this._map.isValidCoord(e,t)}isLand(e){return this._map.isLand(e)}isImpassable(e){return this._map.isImpassable(e)}isOceanShore(e){return this._map.isOceanShore(e)}isOcean(e){return this._map.isOcean(e)}isShoreline(e){return this._map.isShoreline(e)}magnitude(e){return this._map.magnitude(e)}terrainByte(e){return this._map.terrainByte(e)}setWater(e){this._map.setWater(e)}setShorelineBit(e){this._map.setShorelineBit(e)}clearShorelineBit(e){this._map.clearShorelineBit(e)}setOcean(e){this._map.setOcean(e)}setMagnitude(e,t){this._map.setMagnitude(e,t)}setTerrainByte(e,t){this._map.setTerrainByte(e,t)}ownerID(e){return this._map.ownerID(e)}hasOwner(e){return this._map.hasOwner(e)}setOwnerID(e,t){return this._map.setOwnerID(e,t)}hasFallout(e){return this._map.hasFallout(e)}setFallout(e,t){return this._map.setFallout(e,t)}isBorder(e){return this._map.isBorder(e)}neighbors(e){return this._map.neighbors(e)}forEachNeighbor(e,t){this._map.forEachNeighbor(e,t)}neighbors4(e,t){return this._map.neighbors4(e,t)}neighbors8(e,t){return this._map.neighbors8(e,t)}forEachNeighborWithDiag(e,t){this._map.forEachNeighborWithDiag(e,t)}isWater(e){return this._map.isWater(e)}isShore(e){return this._map.isShore(e)}cost(e){return this._map.cost(e)}terrainType(e){return this._map.terrainType(e)}forEachTile(e){return this._map.forEachTile(e)}manhattanDist(e,t){return this._map.manhattanDist(e,t)}euclideanDistSquared(e,t){return this._map.euclideanDistSquared(e,t)}forEachTileInCircle(e,t,n){this._map.forEachTileInCircle(e,t,n)}circleSearch(e,t,n){return this._map.circleSearch(e,t,n)}bfsSearch(e,t,n){return this._map.bfsSearch(e,t,n)}bfs(e,t){return this._map.bfs(e,t)}tileState(e){return this._map.tileState(e)}tileStateBuffer(){return this._map.tileStateBuffer()}updateTile(e,t){return this._map.updateTile(e,t)}numTilesWithFallout(){return this._map.numTilesWithFallout()}gameID(){return this._gameID}resumedFromSave(){return this._resumedFromSave}startedFromScenario(){return this._startedFromScenario}focusedPlayer(){return this.myPlayer()}setMarkedPlayers(e){this._markedPlayers=e}markedPlayers(){return this._markedPlayers}setOwnSpawnRing(e){this._ownSpawnRing=e}ownSpawnRing(){return this._ownSpawnRing}},ki=`text-[11px] font-bold uppercase tracking-[0.12em] text-white/70`,Ai=`grid size-8 shrink-0 place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius`,ji=`sn-hud-btn inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border px-4 text-center text-sm font-bold uppercase tracking-widest text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius disabled:opacity-50`,Mi=`${ji} border-aquarius/50 bg-malibu-blue hover:bg-aquarius`,Ni=`${ji} border-white/15 bg-white/5 hover:bg-white/10`;function Pi(e){let t=S(`common.close`);return O`
    <div
      class="flex h-12 shrink-0 items-center gap-2 border-b border-white/10 ps-4 pe-2"
    >
      <h2
        id=${e.titleId}
        class="hud-caps m-0 min-w-0 truncate text-sm leading-7 font-bold uppercase tracking-[0.12em] text-white"
      >
        ${e.title}
      </h2>
      ${e.subtitle?O`
              <span
                class="min-w-0 shrink-[1000] truncate text-sm text-white/70"
              >
                ${e.subtitle}
              </span>
            `:``}
      <span class="ms-auto flex shrink-0 items-center gap-1">
        ${e.actions}
        ${e.onClose?O`
                <button
                  type="button"
                  class=${Ai}
                  aria-label=${t}
                  title=${t}
                  @click=${e.onClose}
                >
                  <of-icon name="close" size="16"></of-icon>
                </button>
              `:``}
      </span>
    </div>
  `}function Fi(e){return O`
    <span
      class="relative inline-block h-4.5 w-8 rounded-full transition-colors ${e?`bg-malibu-blue`:`bg-white/15`}"
    >
      <span
        class="absolute start-0.5 top-0.5 size-3.5 rounded-full bg-white transition-transform motion-reduce:transition-none ${e?`translate-x-3.5 rtl:-translate-x-3.5`:``}"
      ></span>
    </span>
  `}var Ii=170;function Li(){return document.documentElement.classList.contains(`reduce-motion`)||se()}function Ri(e){let t=e.cloneNode(!0),n=[...e.querySelectorAll(`*`)],r=[...t.querySelectorAll(`*`)];for(let e=0;e<n.length&&e<r.length;e++)n[e].localName.includes(`-`)&&r[e].replaceWith(zi(n[e],r[e]));return e.localName.includes(`-`)?zi(e,t):t}function zi(e,t){let n=getComputedStyle(e),r=document.createElement(n.display.startsWith(`inline`)?`span`:`div`);for(let e of t.attributes)r.setAttribute(e.name,e.value);return r.style.display=n.display,r.style.width=n.width,r.style.height=n.height,r.append(...t.childNodes),r}function Bi(e){if(!(e instanceof HTMLElement)||!e.isConnected||Li()||typeof e.animate!=`function`)return;let t=e.getBoundingClientRect();if(t.width<4||t.height<4)return;let n=Ri(e);for(let e of[n,...n.querySelectorAll(`[id]`)])e.removeAttribute(`id`);n.setAttribute(`aria-hidden`,`true`),n.inert=!0;let r=_e(n,e)||1;Object.assign(n.style,{position:`fixed`,left:`${t.left/r}px`,top:`${t.top/r}px`,width:`${t.width/r}px`,height:`${t.height/r}px`,right:`auto`,bottom:`auto`,margin:`0`,translate:`none`,transform:`none`,animation:`none`,pointerEvents:`none`,zIndex:`10050`}),document.body.appendChild(n);let i=e.querySelectorAll(`*`),a=n.querySelectorAll(`*`);for(let e=0;e<i.length&&e<a.length;e++)i[e].scrollTop>0&&(a[e].scrollTop=i[e].scrollTop);n.animate([{opacity:1,transform:`none`},{opacity:0,transform:`translateY(8px) scale(0.97)`}],{duration:Ii,easing:`cubic-bezier(0.4, 0, 1, 1)`,fill:`forwards`}).finished.catch(()=>{}).finally(()=>n.remove())}var Vi=new WeakMap;async function Hi(e,t,n,r){if(!(t instanceof HTMLElement)||Li()||typeof t.animate!=`function`){r();return}let i=(Vi.get(t)??0)+1;Vi.set(t,i);for(let e of t.getAnimations({subtree:!0}))e.cancel();let a=t.currentCSSZoom||1;if(!n){let e=[...t.children].slice(1).map(e=>e.animate([{opacity:1,transform:`none`},{opacity:0,transform:`translateY(-4px)`}],{duration:110,easing:`cubic-bezier(0.4, 0, 1, 1)`,fill:`forwards`}));if(await Promise.all(e.map(e=>e.finished.catch(()=>{}))),Vi.get(t)!==i)return}let o=t.getBoundingClientRect();r(),await e.updateComplete;let s=t.getBoundingClientRect();if(Math.abs(s.height-o.height)<2&&Math.abs(s.width-o.width)<2)return;let c=t.style.overflow;t.style.overflow=`hidden`;let l=t.animate([{height:`${o.height/a}px`,width:`${o.width/a}px`},{height:`${s.height/a}px`,width:`${s.width/a}px`}],{duration:240,easing:`cubic-bezier(0.22, 1, 0.36, 1)`});s.height>o.height&&[...t.children].slice(1).forEach((e,t)=>e.animate([{opacity:0,transform:`translateY(-4px)`},{opacity:1,transform:`none`}],{duration:200,delay:40+t*22,easing:`cubic-bezier(0.22, 1, 0.36, 1)`,fill:`backwards`})),l.finished.catch(()=>{}).finally(()=>{t.style.overflow=c})}var Ui=D,Wi=class{constructor(e){this.player=e}},Gi=`[P1]`,Ki=new Set([`help.troops`,`help.gold`,`help.alliance`,`help.no_attack`,`help.sorry_attack`,`help.help_defend`,`attack.attack`,`attack.mirv`,`attack.crown`,`defend.defend`,`defend.dont_attack`,`greet.hello`,`greet.good_luck`,`greet.gg`,`greet.thanks`,`greet.oops`,`misc.go`,`misc.team_up`,`warnings.betrayed`,`warnings.mirv_ready`,`warnings.renew_or_nuke`]),qi={"greet.oops":`misc`,"misc.team_up":`attack`},Ji=Object.entries(Ui).flatMap(([e,t])=>t.map(t=>({category:e,phrase:t}))),Yi=(e,t)=>`${e}.${t.key}`,Xi=new Map(Ji.map(e=>[Yi(e.category,e.phrase),e])),Zi=`quick-chat-recent`,Qi=10;function $i(){try{let e=JSON.parse(localStorage.getItem(Zi)??`[]`);return Array.isArray(e)?e.filter(e=>typeof e==`string`&&Xi.has(e)).slice(0,Qi):[]}catch(e){return console.warn(`Failed to read recent quick chats from localStorage:`,e),[]}}var ea=class extends T{constructor(...e){super(...e),this.isOpen=!1,this.pending=null,this.search=``,this.phraseSearch=``,this.showAll=!1,this.recent=$i(),this.categories=[{id:`help`},{id:`attack`},{id:`defend`},{id:`greet`},{id:`misc`},{id:`warnings`}]}createRenderRoot(){return this}render(){return this.isOpen?O`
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
          ${Pi({title:S(`chat.title`),titleId:`quick-chat-title`,subtitle:this.recipient?.displayName(),actions:this.pending?null:this.renderAllPhrasesSwitch(),onClose:()=>this.close()})}
          <div class="flex flex-col gap-3 overflow-y-auto p-4">
            ${this.pending?this.renderPlayerPicker():this.renderPhrases()}
          </div>
        </div>
      </div>
    `:null}renderAllPhrasesSwitch(){return O`
      <button
        class="flex shrink-0 items-center gap-2 rounded-sm text-xs text-white/70 hover:text-white cursor-pointer
               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius"
        role="switch"
        aria-checked=${this.showAll}
        @click=${()=>this.showAll=!this.showAll}
      >
        ${S(`chat.all_phrases`)} ${Fi(this.showAll)}
      </button>
    `}renderPhrases(){let e=this.sections(),t=this.phraseQuery();return O`
      ${this.showAll?O`<input
              class="h-8 shrink-0 rounded-lg px-3 text-sm text-white bg-white/6 ring-1 ring-inset ring-white/15 outline-none placeholder:text-white/55 focus:ring-aquarius"
              type="text"
              placeholder=${S(`chat.search_phrases`)}
              .value=${this.phraseSearch}
              @input=${e=>this.phraseSearch=e.target.value}
              @keydown=${n=>{let r=e[0]?.phrases[0];n.key===`Enter`&&!n.isComposing&&t&&r&&this.pickPhrase(r.category,r.phrase)}}
            />`:null}
      ${e.length===0?O`<p class="text-sm text-white/70">
              ${S(`chat.no_phrases`)}
            </p>`:e.map(({id:e,phrases:t})=>O`
                <section>
                  <h3 class="mb-2 ${ki}">
                    ${S(`chat.cat.${e}`)}
                  </h3>
                  <div class="flex flex-wrap gap-1">
                    ${t.map(e=>this.renderChip(e))}
                  </div>
                </section>
              `)}
    `}phraseQuery(){return this.showAll?this.phraseSearch.trim().toLowerCase():``}sections(){let e=this.phraseQuery(),t=this.categories.map(({id:t})=>({id:t,phrases:Ji.filter(n=>{let r=Yi(n.category,n.phrase);return(qi[r]??n.category)===t&&(this.showAll||Ki.has(r))&&(!e||this.matchesQuery(n,e))}).sort((e,n)=>Number(!Ki.has(Yi(e.category,e.phrase)))-Number(!Ki.has(Yi(n.category,n.phrase)))||Number(e.category!==t)-Number(n.category!==t))}));return e||t.unshift({id:`recent`,phrases:this.recent.flatMap(e=>Xi.get(e)??[])}),t.filter(({phrases:e})=>e.length>0)}matchesQuery({category:e,phrase:t},n){let r=S(`chat.${e}.${t.key}`);return[r,this.chipLabel(e,t.key,r)].some(e=>e.replace(Gi,``).toLowerCase().includes(n))}renderChip({category:e,phrase:t}){let n=S(`chat.${e}.${t.key}`);return O`
      <button
        class="max-w-full rounded-lg px-3 py-1 text-start text-sm text-white
               bg-white/8 ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/15 hover:ring-white/35
               active:bg-malibu-blue/80 cursor-pointer
               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius"
        title=${n.replace(Gi,`___`)}
        @click=${()=>this.pickPhrase(e,t)}
      >
        ${this.renderWithBlank(this.chipLabel(e,t.key,n))}
      </button>
    `}chipLabel(e,t,n){let r=`chat.short.${e}.${t}`;return le(r)?S(r):n}renderWithBlank(e){let[t,...n]=e.split(Gi);return n.length===0?e:O`${t}<span
        class="inline-block w-6 mx-0.5 translate-y-0.5 border-b-[1.5px] border-white/80 align-baseline"
      ></span
      >${n.join(Gi)}`}renderPlayerPicker(){let{category:e,phrase:t}=this.pending,n=this.targetChoices();return O`
      <div class="flex items-center gap-2">
        <button
          class=${Ai}
          aria-label=${S(`common.back`)}
          @click=${()=>this.pending=null}
        >
          <of-icon name="back" size="16"></of-icon>
        </button>
        <span class="font-medium">
          ${this.renderWithBlank(S(`chat.${e}.${t.key}`))}
        </span>
      </div>
      <input
        class="h-8 shrink-0 rounded-lg px-3 text-sm text-white bg-white/6 ring-1 ring-inset ring-white/15 outline-none placeholder:text-white/55 focus:ring-aquarius"
        type="text"
        placeholder=${S(`chat.search`)}
        .value=${this.search}
        @input=${e=>this.search=e.target.value}
        @keydown=${e=>{e.key===`Enter`&&!e.isComposing&&n.length>0&&this.sendPending(n[0])}}
      />
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-1">
        ${n.map(e=>O`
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
    `}targetChoices(){let e=new Set;for(let t of[this.sender,this.recipient])for(let n of[...t.incomingAttacks(),...t.outgoingAttacks()])e.add(n.attackerID),e.add(n.targetID);e.delete(this.sender.smallID()),e.delete(this.recipient.smallID());let t=this.search.trim().toLowerCase();return this.g.players().filter(e=>e.isAlive()&&e.type()!==h.Bot&&e.displayName().toLowerCase().includes(t)).sort((t,n)=>Number(e.has(n.smallID()))-Number(e.has(t.smallID()))||n.numTilesOwned()-t.numTilesOwned())}updated(){if(this.pending){let e=this.querySelector(`input`);e&&document.activeElement!==e&&e.focus()}}initEventBus(e){this.eventBus=e,e.on(an,()=>{this.isOpen&&this.close()}),e.on(dn,e=>{if(this.isOpen){this.close();return}let t=this.g.myPlayer();if(!t?.isAlive())return;let n=this.transformHandler.screenToWorldCoordinates(e.x,e.y);if(!this.g.isValidCoord(n.x,n.y))return;let r=this.g.owner(this.g.ref(n.x,n.y));!r.isPlayer()||r===t||this.open(t,r)}),e.on(Wi,e=>{let t=this.g.myPlayer();t?.isAlive()&&this.open(t,e.player)})}remember(e){this.recent=[e,...this.recent.filter(t=>t!==e)].slice(0,Qi);try{localStorage.setItem(Zi,JSON.stringify(this.recent))}catch(e){console.warn(`Failed to save recent quick chats to localStorage:`,e)}}pickPhrase(e,t){if(t.requiresPlayer){this.search=``,this.pending={category:e,phrase:t};return}this.send(`${e}.${t.key}`)}sendPending(e){let{category:t,phrase:n}=this.pending;this.send(`${t}.${n.key}`,e)}send(e,t){this.sender&&this.recipient&&(this.eventBus.emit(new nn(this.recipient,e,t?.id())),this.remember(e)),this.close()}open(e,t){e&&t&&(this.recipient=t,this.sender=e),this.pending=null,this.search=``,this.phraseSearch=``,this.isOpen=!0}close(){this.isOpen&&Bi(this.querySelector(`.hud-modal`)),this.isOpen=!1,this.pending=null,this.search=``,this.phraseSearch=``}setRecipient(e){this.recipient=e}setSender(e){this.sender=e}openWithSelection(e,t,n,r){this.open(n,r);let i=Ui[e]?.find(e=>e.key===t);i&&this.pickPhrase(e,i)}};E([f()],ea.prototype,`isOpen`,void 0),E([f()],ea.prototype,`pending`,void 0),E([f()],ea.prototype,`search`,void 0),E([f()],ea.prototype,`phraseSearch`,void 0),E([f()],ea.prototype,`showAll`,void 0),E([f()],ea.prototype,`recent`,void 0),ea=E([y(`chat-modal`)],ea);var ta=u(class extends l{constructor(){super(...arguments),this.key=r}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(ce(e),this.key=t),n}}),na=class{constructor(){this.shown=null,this.gliding=!1}next(e){let t=this.shown;if(t!==null&&this.gliding)return{lengths:t,glide:!0};let n=t!==null&&e.some((e,n)=>Math.abs(e-t[n])>=1);return this.shown=e,this.gliding=n,{lengths:e,glide:n}}check(e,{ended:t=!1}={}){if(!this.gliding)return!1;let n=!1;for(let r of e){if(n=!0,typeof r.getAnimations!=`function`)return t&&this.settle();if(r.getAnimations().length>0)return!1}return n?this.settle():(this.forget(),!1)}settle(){let e=this.gliding;return this.gliding=!1,e}forget(){this.shown=null,this.gliding=!1}},ra=class{constructor(e){this.player=e}},ia=class extends T{constructor(...e){super(...e),this.isVisible=!1,this.eventBus=null,this.userSettings=new te,this.favorites=[],this.dragOverSlot=null,this.dragged=null,this.onEmojiClicked=()=>{},this.handleBackdropClick=e=>{e.target===e.currentTarget&&this.hideTable()},this.dragOverElsewhere=e=>{this.dragged&&this.dragged.fromSlot!==null&&e.preventDefault()},this.dropElsewhere=e=>{if(!this.dragged||this.dragged.fromSlot===null)return;e.preventDefault();let t=[...this.favorites];t[this.dragged.fromSlot]=null,this.saveFavorites(t),this.dragged=null,this.dragOverSlot=null},this.endDrag=()=>{this.dragged=null,this.dragOverSlot=null}}initEventBus(e){this.eventBus=e,e.on(pn,t=>{let n=this.transformHandler.screenToWorldCoordinates(t.x,t.y);if(!this.game.isValidCoord(n.x,n.y))return;let r=this.game.ref(n.x,n.y);if(!this.game.hasOwner(r))return;let i=this.game.owner(r);i instanceof Ir||this.showForPlayer(e,i)}),e.on(ra,t=>this.showForPlayer(e,t.player)),e.on(un,e=>{let t=this.favorites[e.slot];this.isVisible&&t&&this.onEmojiClicked(t)}),e.on(an,()=>{this.hidden||this.hideTable()})}showForPlayer(e,t){this.isVisible||t!==this.game.myPlayer()&&t.type()!==h.Human||this.showTable(n=>{let r=t===this.game.myPlayer()?d:t;e.emit(new Xt(r,ge.indexOf(n))),this.hideTable()})}render(){return this.isVisible?O`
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
          ${Pi({title:S(`emoji_table.title`),titleId:`emoji-table-title`,onClose:()=>this.hideTable()})}
          <div class="flex flex-col gap-3 overflow-y-auto p-4">
            ${this.renderFavorites()}
            ${sn.filter(e=>!e.columns).map(e=>this.renderSection(e))}
            <!-- Fixed-column sections are small, so they share a row. -->
            <div class="flex gap-6">
              ${sn.filter(e=>e.columns).map(e=>this.renderSection(e))}
            </div>
          </div>
        </div>
      </div>
    `:null}renderFavorites(){let t=this.favorites.every(e=>e===null),n=!e.isTouch,i=S(n?`emoji_table.favorites_hint`:`emoji_table.favorites_hint_touch`);return O`
      <section class="hidden sm:block">
        <h3 class="mb-1 ${ki}">
          ${S(`emoji_table.favorites`)}
        </h3>
        <div class="group flex gap-2" ?data-dragging=${this.dragged!==null}>
          ${this.favorites.map((e,t)=>{let a=`bg-white/6 ring-1 ring-white/12 text-white/30`;return e&&(a=`cursor-pointer bg-white/10 ring-1 ring-white/20 hover:bg-white/15`),this.dragOverSlot===t?a=`bg-malibu-blue/30 ring-2 ring-aquarius`:a+=` group-data-dragging:bg-malibu-blue/15 group-data-dragging:ring-aquarius/60`,O`
              <button
                class="relative flex size-14 items-center justify-center rounded-lg text-3xl ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius ${a}"
                draggable=${e?`true`:`false`}
                title=${e?S(`emoji_table.favorite_remove_hint`):i}
                aria-label=${e?r:i}
                @click=${()=>e&&this.onEmojiClicked(e)}
                @dragstart=${n=>e&&this.startDrag(n,e,t)}
                @dragend=${this.endDrag}
                @dragover=${e=>this.dragOver(e,t)}
                @dragleave=${()=>this.dragOverSlot=null}
                @drop=${e=>this.drop(e,t)}
              >
                <!-- Raised to leave room for the key label. Like the label, it
                     ignores the pointer, or dragging over it would fire a
                     dragleave on the slot. -->
                <span
                  class="pointer-events-none ${n?`-translate-y-2.5`:``}"
                >
                  ${e??O`<of-icon name="plus" size="18"></of-icon>`}
                </span>
                ${n?O`<span
                        class="pointer-events-none absolute bottom-1 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 rounded-sm bg-white/10 px-1 text-[11px] font-bold uppercase leading-4 text-white/70"
                        translate="no"
                        >${oe($t(t))}</span
                      >`:null}
              </button>
            `})}
        </div>
        ${t?O`<p class="mt-2 text-xs text-white/55">${i}</p>`:null}
      </section>
    `}startDrag(e,t,n){this.dragged={emoji:t,fromSlot:n},e.dataTransfer?.setData(`text/plain`,t)}dragOver(e,t){this.dragged&&(e.preventDefault(),this.dragOverSlot=t)}drop(e,t){e.preventDefault(),this.dragged&&this.saveFavorites(on(this.favorites,this.dragged.emoji,t)),this.dragged=null,this.dragOverSlot=null}saveFavorites(e){this.favorites=e,this.userSettings.setFavoriteEmojis(e)}renderSection(e){let t=`grid-cols-[repeat(5,auto)] sm:grid-cols-[repeat(8,auto)] lg:grid-cols-[repeat(10,auto)]`;return e.columns===2&&(t=`grid-cols-[repeat(2,auto)]`),e.columns===3&&(t=`grid-cols-[repeat(3,auto)]`),O`
      <section>
        <h3 class="mb-1 ${ki}">${S(e.title)}</h3>
        <div class="grid ${t} gap-1">
          ${e.emojis.map(e=>O`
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
    `}hideTable(){this.dragged=null,this.dragOverSlot=null,this.isVisible&&Bi(this.querySelector(`.hud-modal`)),this.isVisible=!1,this.eventBus?.emit(new gn(!1)),this.requestUpdate()}showTable(e){this.onEmojiClicked=e;let t=this.userSettings.favoriteEmojis();this.favorites=Array.from({length:6},(e,n)=>t[n]??null),this.isVisible=!0,this.eventBus?.emit(new gn(!0)),this.requestUpdate()}createRenderRoot(){return this}};E([f()],ia.prototype,`isVisible`,void 0),E([f()],ia.prototype,`favorites`,void 0),E([f()],ia.prototype,`dragOverSlot`,void 0),E([f()],ia.prototype,`dragged`,void 0),ia=E([y(`emoji-table`)],ia);var aa=class{constructor(e){this.visible=e}},oa=class extends T{constructor(...e){super(...e),this.isVisible=!1,this._barVisible=null,this.isActive=!1,this.progressRatio=0,this.initGeneration=0}createRenderRoot(){return this.style.position=`fixed`,this.style.top=`0`,this.style.left=`0`,this.style.width=`100%`,this.style.height=`7px`,this.style.zIndex=`1000`,this.style.pointerEvents=`none`,this}init(){let e=++this.initGeneration;return this.isVisible=!0,this._barVisible=null,this.isActive=!1,this.progressRatio=0,this.style.top=`0px`,this.requestUpdate(),()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.isVisible=!1,this._barVisible=null,this.isActive=!1,this.progressRatio=0,this.style.top=`0px`,this.requestUpdate()}tick(){if(!this.game||!this.isVisible)return;let e=this.game.config().gameConfig().gameMode===p.Team&&!this.game.inSpawnPhase();this.style.top=e?`7px`:`0px`;let t=this.game.config().spawnImmunityDuration(),n=this.game.config().numSpawnPhaseTurns();if(!this.game.config().hasExtendedSpawnImmunity()||this.game.inSpawnPhase())this.setInactive();else{let e=n+t,r=this.game.ticks();if(r>=e||r<n)this.setInactive();else{let e=Math.max(0,r-n);this.progressRatio=Math.min(1,Math.max(0,e/t)),this.isActive=!0,this.requestUpdate()}}this.emitBarVisibility()}setInactive(){this.isActive&&(this.isActive=!1,this.requestUpdate())}emitBarVisibility(){let e=this.isVisible&&this.isActive;e!==this._barVisible&&(this._barVisible=e,this.eventBus?.emit(new aa(this._barVisible)))}render(){return!this.isVisible||!this.isActive?O``:O`
      <div class="w-full h-full flex z-999">
        <div
          class="h-full transition-all duration-100 ease-in-out"
          style="width: ${this.progressRatio*100}%; background: var(--da-acc, rgb(255 165 0 / 0.9)); box-shadow: 0 0 8px rgb(var(--da-acc-rgb, 255 165 0) / 0.6);"
        ></div>
      </div>
    `}};oa=E([y(`immunity-timer`)],oa);var sa=class{constructor(e){this.visible=e}},ca=class extends T{constructor(...e){super(...e),this.ratios=[0],this._barVisible=null,this.teams=[],this.colors=[`rgb(from var(--color-bright-blue) r g b / 0.85)`,`rgba(0, 0, 0, 0.5)`],this.isVisible=!1,this.initGeneration=0,this.hoveredIndex=null}createRenderRoot(){return this.style.position=`fixed`,this.style.top=`0`,this.style.left=`0`,this.style.width=`100%`,this.style.height=`9px`,this.style.zIndex=`1000`,this.style.pointerEvents=`none`,this}init(){let e=++this.initGeneration;return this.isVisible=!0,this._barVisible=null,this.ratios=[],this.teams=[],this.colors=[],this.hoveredIndex=null,()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.isVisible=!1,this._barVisible=null,this.ratios=[],this.teams=[],this.colors=[],this.hoveredIndex=null,this.requestUpdate()}tick(){if(!(!this.game||!this.isVisible)){if(this.game.config().gameConfig().gameType===_.Singleplayer&&this.game.inSpawnPhase()){this.ratios=[],this.teams=[],this.colors=[],this.requestUpdate(),this.emitBarVisibility();return}if(this.game.inSpawnPhase())this.ratios=[this.game.ticks()/this.game.config().numSpawnPhaseTurns()],this.teams=[],this.colors=[`rgb(from var(--color-bright-blue) r g b / 0.85)`];else if(this.ratios=[],this.teams=[],this.colors=[],this.game.config().gameConfig().gameMode===p.Team){let e=new Map;for(let t of this.game.players()){let n=t.team();if(n===null)continue;let r=e.get(n)??0;e.set(n,r+t.numTilesOwned())}let t=Sn.current(),n=la(e.values());if(n>0)for(let[r,i]of e){let e=i/n;this.ratios.push(e),this.teams.push(r),this.colors.push(t.teamColor(r).toRgbString())}}this.requestUpdate(),this.emitBarVisibility()}}emitBarVisibility(){let e=this.isVisible&&this.ratios.length>0;e!==this._barVisible&&(this._barVisible=e,this.eventBus?.emit(new sa(this._barVisible)))}render(){return!this.isVisible||this.ratios.length===0||this.colors.length===0||!this.game.inSpawnPhase()&&this.game.config().gameConfig().gameMode!==p.Team?O``:O`
      <div class="relative w-full h-full flex z-999">
        ${this.ratios.map((e,t)=>{let n=this.colors[t]||`rgba(0, 0, 0, 0.5)`;return O`
            <div
              class="h-full pointer-events-auto transition-all duration-100 ease-in-out w-(--width) bg-(--bg) border-b-3 border-r-2 border-black"
              style="--width: ${e*100}%; --bg: ${n};"
              @mouseenter=${()=>this.hoveredIndex=t}
              @mouseleave=${()=>this.hoveredIndex=null}
            ></div>
          `})}
        ${this.renderTooltip()}
      </div>
    `}renderTooltip(){let e=this.hoveredIndex,t=e===null?void 0:this.teams[e];if(e===null||t===void 0)return r;let n=0,i=0;for(let t=0;t<=e;t++)i=(n+this.ratios[t]/2)*100,n+=this.ratios[t];let a=`clamp(64px, ${i}%, calc(100% - 64px))`,o=`team_colors.${t.toLowerCase()}`,s=S(o);return O`
      <div
        class="absolute top-3.5 -translate-x-1/2 z-999 px-2 py-1 rounded hud-modal text-white text-xs text-center break-words pointer-events-none"
        style="left: ${a}; max-width: 128px"
      >
        ${S(`spawn_timer.team_percent_tooltip`,{team:s===o?t:s,percent:ne(this.ratios[e])})}
      </div>
    `}};E([f()],ca.prototype,`hoveredIndex`,void 0),ca=E([y(`spawn-timer`)],ca);function la(e){let t=0;for(let n of e)t+=n;return t}var ua=[`cycle`,`real`,`day`,`night`],da=Math.PI/180,fa=23.44*da;function pa(e){let t=Date.UTC(e.getUTCFullYear(),0,0),n=(e.getTime()-t)/864e5;return-fa*Math.cos(2*Math.PI/365*(n+10))}function ma(e){return ha(-(e.getUTCHours()+e.getUTCMinutes()/60+e.getUTCSeconds()/3600-12)*15*da)}function ha(e){return((e+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI}function ga(e,t,n){switch(e){case`day`:return{mode:`off`};case`night`:return{mode:`night`};case`real`:return{mode:`sun`,longitude:ma(t),declination:pa(t)};case`cycle`:return{mode:`sun`,longitude:ha(-20*da-2*Math.PI*n/480),declination:ya}}}var _a=-.08;function va(e,t,n,r,i){if(e.mode!==`sun`)return e.mode===`off`;let a=e=>e*2*Math.PI-Math.PI,o=a(Math.max(0,t)),s=a(Math.min(1,r));if(s-o>=Math.PI)return!1;let c=ha(e.longitude+Math.PI),l=c>=o&&c<=s?-1:Math.min(Math.cos(o-e.longitude),Math.cos(s-e.longitude)),u=Math.sin(e.declination),d=Math.cos(e.declination)*l,f=(.5-Math.min(1,i))*Math.PI,p=(.5-Math.max(0,n))*Math.PI,m=e=>u*Math.sin(e)+d*Math.cos(e),h=Math.min(m(f),m(p)),g=ha(Math.atan2(u,d)+Math.PI);return g>=f&&g<=p&&(h=Math.min(h,m(g))),h>=_a}var ya=23.44*da,ba=`sovnation:day-night`;function xa(){try{let e=localStorage.getItem(ba);if(e&&ua.includes(e))return e}catch{}return`cycle`}function Sa(e){try{localStorage.setItem(ba,e)}catch{}window.dispatchEvent(new CustomEvent(`sov-day-night`,{detail:e}))}function Ca(e,t,n){if(t.type()!==h.Human)return;let r=t.clientID();if(r===null||n&&r!==e.myClientID())return;let{card:i}=e.playerCardOf(r);return i===void 0?void 0:{clientID:r,card:i}}var wa={value:()=>{}};function Ta(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+``)||r in n||/[\s.]/.test(r))throw Error(`illegal type: `+r);n[r]=[]}return new Ea(n)}function Ea(e){this._=e}function Da(e,t){return e.trim().split(/^|\s+/).map(function(e){var n=``,r=e.indexOf(`.`);if(r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),e&&!t.hasOwnProperty(e))throw Error(`unknown type: `+e);return{type:e,name:n}})}Ea.prototype=Ta.prototype={constructor:Ea,on:function(e,t){var n=this._,r=Da(e+``,n),i,a=-1,o=r.length;if(arguments.length<2){for(;++a<o;)if((i=(e=r[a]).type)&&(i=Oa(n[i],e.name)))return i;return}if(t!=null&&typeof t!=`function`)throw Error(`invalid callback: `+t);for(;++a<o;)if(i=(e=r[a]).type)n[i]=ka(n[i],e.name,t);else if(t==null)for(i in n)n[i]=ka(n[i],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Ea(e)},call:function(e,t){if((i=arguments.length-2)>0)for(var n=Array(i),r=0,i,a;r<i;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(a=this._[e],r=0,i=a.length;r<i;++r)a[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(var r=this._[e],i=0,a=r.length;i<a;++i)r[i].value.apply(t,n)}};function Oa(e,t){for(var n=0,r=e.length,i;n<r;++n)if((i=e[n]).name===t)return i.value}function ka(e,t,n){for(var r=0,i=e.length;r<i;++r)if(e[r].name===t){e[r]=wa,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var Aa={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`};function ja(e){var t=e+=``,n=t.indexOf(`:`);return n>=0&&(t=e.slice(0,n))!==`xmlns`&&(e=e.slice(n+1)),Aa.hasOwnProperty(t)?{space:Aa[t],local:e}:e}function Ma(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===`http://www.w3.org/1999/xhtml`&&t.documentElement.namespaceURI===`http://www.w3.org/1999/xhtml`?t.createElement(e):t.createElementNS(n,e)}}function Na(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Pa(e){var t=ja(e);return(t.local?Na:Ma)(t)}function Fa(){}function Ia(e){return e==null?Fa:function(){return this.querySelector(e)}}function La(e){typeof e!=`function`&&(e=Ia(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=Array(o),c,l,u=0;u<o;++u)(c=a[u])&&(l=e.call(c,c.__data__,u,a))&&(`__data__`in c&&(l.__data__=c.__data__),s[u]=l);return new Es(r,this._parents)}function Ra(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function za(){return[]}function Ba(e){return e==null?za:function(){return this.querySelectorAll(e)}}function Va(e){return function(){return Ra(e.apply(this,arguments))}}function Ha(e){e=typeof e==`function`?Va(e):Ba(e);for(var t=this._groups,n=t.length,r=[],i=[],a=0;a<n;++a)for(var o=t[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&(r.push(e.call(c,c.__data__,l,o)),i.push(c));return new Es(r,i)}function Ua(e){return function(){return this.matches(e)}}function Wa(e){return function(t){return t.matches(e)}}var Ga=Array.prototype.find;function Ka(e){return function(){return Ga.call(this.children,e)}}function qa(){return this.firstElementChild}function Ja(e){return this.select(e==null?qa:Ka(typeof e==`function`?e:Wa(e)))}var Ya=Array.prototype.filter;function Xa(){return Array.from(this.children)}function Za(e){return function(){return Ya.call(this.children,e)}}function Qa(e){return this.selectAll(e==null?Xa:Za(typeof e==`function`?e:Wa(e)))}function $a(e){typeof e!=`function`&&(e=Ua(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new Es(r,this._parents)}function eo(e){return Array(e.length)}function to(){return new Es(this._enter||this._groups.map(eo),this._parents)}function no(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}no.prototype={constructor:no,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function ro(e){return function(){return e}}function io(e,t,n,r,i,a){for(var o=0,s,c=t.length,l=a.length;o<l;++o)(s=t[o])?(s.__data__=a[o],r[o]=s):n[o]=new no(e,a[o]);for(;o<c;++o)(s=t[o])&&(i[o]=s)}function ao(e,t,n,r,i,a,o){var s,c,l=new Map,u=t.length,d=a.length,f=Array(u),p;for(s=0;s<u;++s)(c=t[s])&&(f[s]=p=o.call(c,c.__data__,s,t)+``,l.has(p)?i[s]=c:l.set(p,c));for(s=0;s<d;++s)p=o.call(e,a[s],s,a)+``,(c=l.get(p))?(r[s]=c,c.__data__=a[s],l.delete(p)):n[s]=new no(e,a[s]);for(s=0;s<u;++s)(c=t[s])&&l.get(f[s])===c&&(i[s]=c)}function oo(e){return e.__data__}function so(e,t){if(!arguments.length)return Array.from(this,oo);var n=t?ao:io,r=this._parents,i=this._groups;typeof e!=`function`&&(e=ro(e));for(var a=i.length,o=Array(a),s=Array(a),c=Array(a),l=0;l<a;++l){var u=r[l],d=i[l],f=d.length,p=co(e.call(u,u&&u.__data__,l,r)),m=p.length,h=s[l]=Array(m),g=o[l]=Array(m);n(u,d,h,g,c[l]=Array(f),p,t);for(var _=0,v=0,y,b;_<m;++_)if(y=h[_]){for(_>=v&&(v=_+1);!(b=g[v])&&++v<m;);y._next=b||null}}return o=new Es(o,r),o._enter=s,o._exit=c,o}function co(e){return typeof e==`object`&&`length`in e?e:Array.from(e)}function lo(){return new Es(this._exit||this._groups.map(eo),this._parents)}function uo(e,t,n){var r=this.enter(),i=this,a=this.exit();return typeof e==`function`?(r=e(r),r&&=r.selection()):r=r.append(e+``),t!=null&&(i=t(i),i&&=i.selection()),n==null?a.remove():n(a),r&&i?r.merge(i).order():i}function fo(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,i=n.length,a=r.length,o=Math.min(i,a),s=Array(i),c=0;c<o;++c)for(var l=n[c],u=r[c],d=l.length,f=s[c]=Array(d),p,m=0;m<d;++m)(p=l[m]||u[m])&&(f[m]=p);for(;c<i;++c)s[c]=n[c];return new Es(s,this._parents)}function po(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],i=r.length-1,a=r[i],o;--i>=0;)(o=r[i])&&(a&&o.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(o,a),a=o);return this}function mo(e){e||=ho;function t(t,n){return t&&n?e(t.__data__,n.__data__):!t-!n}for(var n=this._groups,r=n.length,i=Array(r),a=0;a<r;++a){for(var o=n[a],s=o.length,c=i[a]=Array(s),l,u=0;u<s;++u)(l=o[u])&&(c[u]=l);c.sort(t)}return new Es(i,this._parents).order()}function ho(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function go(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function _o(){return Array.from(this)}function vo(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length;i<a;++i){var o=r[i];if(o)return o}return null}function yo(){let e=0;for(let t of this)++e;return e}function bo(){return!this.node()}function xo(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var i=t[n],a=0,o=i.length,s;a<o;++a)(s=i[a])&&e.call(s,s.__data__,a,i);return this}function So(e){return function(){this.removeAttribute(e)}}function Co(e){return function(){this.removeAttributeNS(e.space,e.local)}}function wo(e,t){return function(){this.setAttribute(e,t)}}function To(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Eo(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Do(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Oo(e,t){var n=ja(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?Co:So:typeof t==`function`?n.local?Do:Eo:n.local?To:wo)(n,t))}function ko(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Ao(e){return function(){this.style.removeProperty(e)}}function jo(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Mo(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function No(e,t,n){return arguments.length>1?this.each((t==null?Ao:typeof t==`function`?Mo:jo)(e,t,n??``)):Po(this.node(),e)}function Po(e,t){return e.style.getPropertyValue(t)||ko(e).getComputedStyle(e,null).getPropertyValue(t)}function Fo(e){return function(){delete this[e]}}function Io(e,t){return function(){this[e]=t}}function Lo(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Ro(e,t){return arguments.length>1?this.each((t==null?Fo:typeof t==`function`?Lo:Io)(e,t)):this.node()[e]}function zo(e){return e.trim().split(/^|\s+/)}function Bo(e){return e.classList||new Vo(e)}function Vo(e){this._node=e,this._names=zo(e.getAttribute(`class`)||``)}Vo.prototype={add:function(e){this._names.indexOf(e)<0&&(this._names.push(e),this._node.setAttribute(`class`,this._names.join(` `)))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute(`class`,this._names.join(` `)))},contains:function(e){return this._names.indexOf(e)>=0}};function Ho(e,t){for(var n=Bo(e),r=-1,i=t.length;++r<i;)n.add(t[r])}function Uo(e,t){for(var n=Bo(e),r=-1,i=t.length;++r<i;)n.remove(t[r])}function Wo(e){return function(){Ho(this,e)}}function Go(e){return function(){Uo(this,e)}}function Ko(e,t){return function(){(t.apply(this,arguments)?Ho:Uo)(this,e)}}function qo(e,t){var n=zo(e+``);if(arguments.length<2){for(var r=Bo(this.node()),i=-1,a=n.length;++i<a;)if(!r.contains(n[i]))return!1;return!0}return this.each((typeof t==`function`?Ko:t?Wo:Go)(n,t))}function Jo(){this.textContent=``}function Yo(e){return function(){this.textContent=e}}function Xo(e){return function(){var t=e.apply(this,arguments);this.textContent=t??``}}function Zo(e){return arguments.length?this.each(e==null?Jo:(typeof e==`function`?Xo:Yo)(e)):this.node().textContent}function Qo(){this.innerHTML=``}function $o(e){return function(){this.innerHTML=e}}function es(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??``}}function ts(e){return arguments.length?this.each(e==null?Qo:(typeof e==`function`?es:$o)(e)):this.node().innerHTML}function ns(){this.nextSibling&&this.parentNode.appendChild(this)}function rs(){return this.each(ns)}function is(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function as(){return this.each(is)}function os(e){var t=typeof e==`function`?e:Pa(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function ss(){return null}function cs(e,t){var n=typeof e==`function`?e:Pa(e),r=t==null?ss:typeof t==`function`?t:Ia(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function ls(){var e=this.parentNode;e&&e.removeChild(this)}function us(){return this.each(ls)}function ds(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function fs(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function ps(e){return this.select(e?fs:ds)}function ms(e){return arguments.length?this.property(`__data__`,e):this.node().__data__}function hs(e){return function(t){e.call(this,t,this.__data__)}}function gs(e){return e.trim().split(/^|\s+/).map(function(e){var t=``,n=e.indexOf(`.`);return n>=0&&(t=e.slice(n+1),e=e.slice(0,n)),{type:e,name:t}})}function _s(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,i=t.length,a;n<i;++n)a=t[n],(!e.type||a.type===e.type)&&a.name===e.name?this.removeEventListener(a.type,a.listener,a.options):t[++r]=a;++r?t.length=r:delete this.__on}}}function vs(e,t,n){return function(){var r=this.__on,i,a=hs(t);if(r){for(var o=0,s=r.length;o<s;++o)if((i=r[o]).type===e.type&&i.name===e.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=a,i.options=n),i.value=t;return}}this.addEventListener(e.type,a,n),i={type:e.type,name:e.name,value:t,listener:a,options:n},r?r.push(i):this.__on=[i]}}function ys(e,t,n){var r=gs(e+``),i,a=r.length,o;if(arguments.length<2){var s=this.node().__on;if(s){for(var c=0,l=s.length,u;c<l;++c)for(i=0,u=s[c];i<a;++i)if((o=r[i]).type===u.type&&o.name===u.name)return u.value}return}for(s=t?vs:_s,i=0;i<a;++i)this.each(s(r[i],t,n));return this}function bs(e,t,n){var r=ko(e),i=r.CustomEvent;typeof i==`function`?i=new i(t,n):(i=r.document.createEvent(`Event`),n?(i.initEvent(t,n.bubbles,n.cancelable),i.detail=n.detail):i.initEvent(t,!1,!1)),e.dispatchEvent(i)}function xs(e,t){return function(){return bs(this,e,t)}}function Ss(e,t){return function(){return bs(this,e,t.apply(this,arguments))}}function Cs(e,t){return this.each((typeof t==`function`?Ss:xs)(e,t))}function*ws(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length,o;i<a;++i)(o=r[i])&&(yield o)}var Ts=[null];function Es(e,t){this._groups=e,this._parents=t}function Ds(){return new Es([[document.documentElement]],Ts)}function Os(){return this}Es.prototype=Ds.prototype={constructor:Es,select:La,selectAll:Ha,selectChild:Ja,selectChildren:Qa,filter:$a,data:so,enter:to,exit:lo,join:uo,merge:fo,selection:Os,order:po,sort:mo,call:go,nodes:_o,node:vo,size:yo,empty:bo,each:xo,attr:Oo,style:No,property:Ro,classed:qo,text:Zo,html:ts,raise:rs,lower:as,append:os,insert:cs,remove:us,clone:ps,datum:ms,on:ys,dispatch:Cs,[Symbol.iterator]:ws};function ks(e){return typeof e==`string`?new Es([[document.querySelector(e)]],[document.documentElement]):new Es([[e]],Ts)}function As(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function js(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function Ms(){}var Ns=.7,Ps=1/Ns,Fs=`\\s*([+-]?\\d+)\\s*`,Is=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`,Ls=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`,Rs=/^#([0-9a-f]{3,8})$/,zs=RegExp(`^rgb\\(${Fs},${Fs},${Fs}\\)$`),Bs=RegExp(`^rgb\\(${Ls},${Ls},${Ls}\\)$`),Vs=RegExp(`^rgba\\(${Fs},${Fs},${Fs},${Is}\\)$`),Hs=RegExp(`^rgba\\(${Ls},${Ls},${Ls},${Is}\\)$`),Us=RegExp(`^hsl\\(${Is},${Ls},${Ls}\\)$`),Ws=RegExp(`^hsla\\(${Is},${Ls},${Ls},${Is}\\)$`),Gs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};As(Ms,Xs,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Ks,formatHex:Ks,formatHex8:qs,formatHsl:Js,formatRgb:Ys,toString:Ys});function Ks(){return this.rgb().formatHex()}function qs(){return this.rgb().formatHex8()}function Js(){return cc(this).formatHsl()}function Ys(){return this.rgb().formatRgb()}function Xs(e){var t,n;return e=(e+``).trim().toLowerCase(),(t=Rs.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Zs(t):n===3?new z(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Qs(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Qs(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=zs.exec(e))?new z(t[1],t[2],t[3],1):(t=Bs.exec(e))?new z(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Vs.exec(e))?Qs(t[1],t[2],t[3],t[4]):(t=Hs.exec(e))?Qs(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Us.exec(e))?sc(t[1],t[2]/100,t[3]/100,1):(t=Ws.exec(e))?sc(t[1],t[2]/100,t[3]/100,t[4]):Gs.hasOwnProperty(e)?Zs(Gs[e]):e===`transparent`?new z(NaN,NaN,NaN,0):null}function Zs(e){return new z(e>>16&255,e>>8&255,e&255,1)}function Qs(e,t,n,r){return r<=0&&(e=t=n=NaN),new z(e,t,n,r)}function $s(e){return e instanceof Ms||(e=Xs(e)),e?(e=e.rgb(),new z(e.r,e.g,e.b,e.opacity)):new z}function ec(e,t,n,r){return arguments.length===1?$s(e):new z(e,t,n,r??1)}function z(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}As(z,ec,js(Ms,{brighter(e){return e=e==null?Ps:Ps**+e,new z(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Ns:Ns**+e,new z(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new z(ac(this.r),ac(this.g),ac(this.b),ic(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:tc,formatHex:tc,formatHex8:nc,formatRgb:rc,toString:rc}));function tc(){return`#${oc(this.r)}${oc(this.g)}${oc(this.b)}`}function nc(){return`#${oc(this.r)}${oc(this.g)}${oc(this.b)}${oc((isNaN(this.opacity)?1:this.opacity)*255)}`}function rc(){let e=ic(this.opacity);return`${e===1?`rgb(`:`rgba(`}${ac(this.r)}, ${ac(this.g)}, ${ac(this.b)}${e===1?`)`:`, ${e})`}`}function ic(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function ac(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function oc(e){return e=ac(e),(e<16?`0`:``)+e.toString(16)}function sc(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new uc(e,t,n,r)}function cc(e){if(e instanceof uc)return new uc(e.h,e.s,e.l,e.opacity);if(e instanceof Ms||(e=Xs(e)),!e)return new uc;if(e instanceof uc)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,i=Math.min(t,n,r),a=Math.max(t,n,r),o=NaN,s=a-i,c=(a+i)/2;return s?(o=t===a?(n-r)/s+(n<r)*6:n===a?(r-t)/s+2:(t-n)/s+4,s/=c<.5?a+i:2-a-i,o*=60):s=c>0&&c<1?0:o,new uc(o,s,c,e.opacity)}function lc(e,t,n,r){return arguments.length===1?cc(e):new uc(e,t,n,r??1)}function uc(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}As(uc,lc,js(Ms,{brighter(e){return e=e==null?Ps:Ps**+e,new uc(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Ns:Ns**+e,new uc(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,i=2*n-r;return new z(pc(e>=240?e-240:e+120,i,r),pc(e,i,r),pc(e<120?e+240:e-120,i,r),this.opacity)},clamp(){return new uc(dc(this.h),fc(this.s),fc(this.l),ic(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=ic(this.opacity);return`${e===1?`hsl(`:`hsla(`}${dc(this.h)}, ${fc(this.s)*100}%, ${fc(this.l)*100}%${e===1?`)`:`, ${e})`}`}}));function dc(e){return e=(e||0)%360,e<0?e+360:e}function fc(e){return Math.max(0,Math.min(1,e||0))}function pc(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var mc=e=>()=>e;function hc(e,t){return function(n){return e+n*t}}function gc(e,t,n){return e**=+n,t=t**+n-e,n=1/n,function(r){return(e+r*t)**+n}}function _c(e){return(e=+e)==1?vc:function(t,n){return n-t?gc(t,n,e):mc(isNaN(t)?n:t)}}function vc(e,t){var n=t-e;return n?hc(e,n):mc(isNaN(e)?t:e)}var yc=(function e(t){var n=_c(t);function r(e,t){var r=n((e=ec(e)).r,(t=ec(t)).r),i=n(e.g,t.g),a=n(e.b,t.b),o=vc(e.opacity,t.opacity);return function(t){return e.r=r(t),e.g=i(t),e.b=a(t),e.opacity=o(t),e+``}}return r.gamma=e,r})(1);function bc(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}var xc=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Sc=new RegExp(xc.source,`g`);function Cc(e){return function(){return e}}function wc(e){return function(t){return e(t)+``}}function Tc(e,t){var n=xc.lastIndex=Sc.lastIndex=0,r,i,a,o=-1,s=[],c=[];for(e+=``,t+=``;(r=xc.exec(e))&&(i=Sc.exec(t));)(a=i.index)>n&&(a=t.slice(n,a),s[o]?s[o]+=a:s[++o]=a),(r=r[0])===(i=i[0])?s[o]?s[o]+=i:s[++o]=i:(s[++o]=null,c.push({i:o,x:bc(r,i)})),n=Sc.lastIndex;return n<t.length&&(a=t.slice(n),s[o]?s[o]+=a:s[++o]=a),s.length<2?c[0]?wc(c[0].x):Cc(t):(t=c.length,function(e){for(var n=0,r;n<t;++n)s[(r=c[n]).i]=r.x(e);return s.join(``)})}var Ec=180/Math.PI,Dc={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Oc(e,t,n,r,i,a){var o,s,c;return(o=Math.sqrt(e*e+t*t))&&(e/=o,t/=o),(c=e*n+t*r)&&(n-=e*c,r-=t*c),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,c/=s),e*r<t*n&&(e=-e,t=-t,c=-c,o=-o),{translateX:i,translateY:a,rotate:Math.atan2(t,e)*Ec,skewX:Math.atan(c)*Ec,scaleX:o,scaleY:s}}var kc;function Ac(e){let t=new(typeof DOMMatrix==`function`?DOMMatrix:WebKitCSSMatrix)(e+``);return t.isIdentity?Dc:Oc(t.a,t.b,t.c,t.d,t.e,t.f)}function jc(e){return e==null||(kc||=document.createElementNS(`http://www.w3.org/2000/svg`,`g`),kc.setAttribute(`transform`,e),!(e=kc.transform.baseVal.consolidate()))?Dc:(e=e.matrix,Oc(e.a,e.b,e.c,e.d,e.e,e.f))}function Mc(e,t,n,r){function i(e){return e.length?e.pop()+` `:``}function a(e,r,i,a,o,s){if(e!==i||r!==a){var c=o.push(`translate(`,null,t,null,n);s.push({i:c-4,x:bc(e,i)},{i:c-2,x:bc(r,a)})}else (i||a)&&o.push(`translate(`+i+t+a+n)}function o(e,t,n,a){e===t?t&&n.push(i(n)+`rotate(`+t+r):(e-t>180?t+=360:t-e>180&&(e+=360),a.push({i:n.push(i(n)+`rotate(`,null,r)-2,x:bc(e,t)}))}function s(e,t,n,a){e===t?t&&n.push(i(n)+`skewX(`+t+r):a.push({i:n.push(i(n)+`skewX(`,null,r)-2,x:bc(e,t)})}function c(e,t,n,r,a,o){if(e!==n||t!==r){var s=a.push(i(a)+`scale(`,null,`,`,null,`)`);o.push({i:s-4,x:bc(e,n)},{i:s-2,x:bc(t,r)})}else (n!==1||r!==1)&&a.push(i(a)+`scale(`+n+`,`+r+`)`)}return function(t,n){var r=[],i=[];return t=e(t),n=e(n),a(t.translateX,t.translateY,n.translateX,n.translateY,r,i),o(t.rotate,n.rotate,r,i),s(t.skewX,n.skewX,r,i),c(t.scaleX,t.scaleY,n.scaleX,n.scaleY,r,i),t=n=null,function(e){for(var t=-1,n=i.length,a;++t<n;)r[(a=i[t]).i]=a.x(e);return r.join(``)}}}var Nc=Mc(Ac,`px, `,`px)`,`deg)`),Pc=Mc(jc,`, `,`)`,`)`),Fc=0,Ic=0,Lc=0,Rc=1e3,zc,Bc,Vc=0,Hc=0,Uc=0,Wc=typeof performance==`object`&&performance.now?performance:Date,Gc=typeof window==`object`&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Kc(){return Hc||=(Gc(qc),Wc.now()+Uc)}function qc(){Hc=0}function Jc(){this._call=this._time=this._next=null}Jc.prototype=Yc.prototype={constructor:Jc,restart:function(e,t,n){if(typeof e!=`function`)throw TypeError(`callback is not a function`);n=(n==null?Kc():+n)+(t==null?0:+t),!this._next&&Bc!==this&&(Bc?Bc._next=this:zc=this,Bc=this),this._call=e,this._time=n,el()},stop:function(){this._call&&(this._call=null,this._time=1/0,el())}};function Yc(e,t,n){var r=new Jc;return r.restart(e,t,n),r}function Xc(){Kc(),++Fc;for(var e=zc,t;e;)(t=Hc-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Fc}function Zc(){Hc=(Vc=Wc.now())+Uc,Fc=Ic=0;try{Xc()}finally{Fc=0,$c(),Hc=0}}function Qc(){var e=Wc.now(),t=e-Vc;t>Rc&&(Uc-=t,Vc=e)}function $c(){for(var e,t=zc,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:zc=n);Bc=e,el(r)}function el(e){Fc||(Ic&&=clearTimeout(Ic),e-Hc>24?(e<1/0&&(Ic=setTimeout(Zc,e-Wc.now()-Uc)),Lc&&=clearInterval(Lc)):(Lc||=(Vc=Wc.now(),setInterval(Qc,Rc)),Fc=1,Gc(Zc)))}function tl(e,t,n){var r=new Jc;return t=t==null?0:+t,r.restart(n=>{r.stop(),e(n+t)},t,n),r}var nl=Ta(`start`,`end`,`cancel`,`interrupt`),rl=[];function il(e,t,n,r,i,a){var o=e.__transition;if(!o)e.__transition={};else if(n in o)return;cl(e,n,{name:t,index:r,group:i,on:nl,tween:rl,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:0})}function al(e,t){var n=sl(e,t);if(n.state>0)throw Error(`too late; already scheduled`);return n}function ol(e,t){var n=sl(e,t);if(n.state>3)throw Error(`too late; already running`);return n}function sl(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw Error(`transition not found`);return n}function cl(e,t,n){var r=e.__transition,i;r[t]=n,n.timer=Yc(a,0,n.time);function a(e){n.state=1,n.timer.restart(o,n.delay,n.time),n.delay<=e&&o(e-n.delay)}function o(a){var l,u,d,f;if(n.state!==1)return c();for(l in r)if(f=r[l],f.name===n.name){if(f.state===3)return tl(o);f.state===4?(f.state=6,f.timer.stop(),f.on.call(`interrupt`,e,e.__data__,f.index,f.group),delete r[l]):+l<t&&(f.state=6,f.timer.stop(),f.on.call(`cancel`,e,e.__data__,f.index,f.group),delete r[l])}if(tl(function(){n.state===3&&(n.state=4,n.timer.restart(s,n.delay,n.time),s(a))}),n.state=2,n.on.call(`start`,e,e.__data__,n.index,n.group),n.state===2){for(n.state=3,i=Array(d=n.tween.length),l=0,u=-1;l<d;++l)(f=n.tween[l].value.call(e,e.__data__,n.index,n.group))&&(i[++u]=f);i.length=u+1}}function s(t){for(var r=t<n.duration?n.ease.call(null,t/n.duration):(n.timer.restart(c),n.state=5,1),a=-1,o=i.length;++a<o;)i[a].call(e,r);n.state===5&&(n.on.call(`end`,e,e.__data__,n.index,n.group),c())}function c(){for(var i in n.state=6,n.timer.stop(),delete r[t],r)return;delete e.__transition}}function ll(e,t){var n=e.__transition,r,i,a=!0,o;if(n){for(o in t=t==null?null:t+``,n){if((r=n[o]).name!==t){a=!1;continue}i=r.state>2&&r.state<5,r.state=6,r.timer.stop(),r.on.call(i?`interrupt`:`cancel`,e,e.__data__,r.index,r.group),delete n[o]}a&&delete e.__transition}}function ul(e){return this.each(function(){ll(this,e)})}function dl(e,t){var n,r;return function(){var i=ol(this,e),a=i.tween;if(a!==n){r=n=a;for(var o=0,s=r.length;o<s;++o)if(r[o].name===t){r=r.slice(),r.splice(o,1);break}}i.tween=r}}function fl(e,t,n){var r,i;if(typeof n!=`function`)throw Error();return function(){var a=ol(this,e),o=a.tween;if(o!==r){i=(r=o).slice();for(var s={name:t,value:n},c=0,l=i.length;c<l;++c)if(i[c].name===t){i[c]=s;break}c===l&&i.push(s)}a.tween=i}}function pl(e,t){var n=this._id;if(e+=``,arguments.length<2){for(var r=sl(this.node(),n).tween,i=0,a=r.length,o;i<a;++i)if((o=r[i]).name===e)return o.value;return null}return this.each((t==null?dl:fl)(n,e,t))}function ml(e,t,n){var r=e._id;return e.each(function(){var e=ol(this,r);(e.value||={})[t]=n.apply(this,arguments)}),function(e){return sl(e,r).value[t]}}function hl(e,t){var n;return(typeof t==`number`?bc:t instanceof Xs?yc:(n=Xs(t))?(t=n,yc):Tc)(e,t)}function gl(e){return function(){this.removeAttribute(e)}}function _l(e){return function(){this.removeAttributeNS(e.space,e.local)}}function vl(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttribute(e);return o===i?null:o===r?a:a=t(r=o,n)}}function yl(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttributeNS(e.space,e.local);return o===i?null:o===r?a:a=t(r=o,n)}}function bl(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttribute(e):(o=this.getAttribute(e),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function xl(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttributeNS(e.space,e.local):(o=this.getAttributeNS(e.space,e.local),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function Sl(e,t){var n=ja(e),r=n===`transform`?Pc:hl;return this.attrTween(e,typeof t==`function`?(n.local?xl:bl)(n,r,ml(this,`attr.`+e,t)):t==null?(n.local?_l:gl)(n):(n.local?yl:vl)(n,r,t))}function Cl(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function wl(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function Tl(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&wl(e,i)),n}return i._value=t,i}function El(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Cl(e,i)),n}return i._value=t,i}function Dl(e,t){var n=`attr.`+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!=`function`)throw Error();var r=ja(e);return this.tween(n,(r.local?Tl:El)(r,t))}function Ol(e,t){return function(){al(this,e).delay=+t.apply(this,arguments)}}function kl(e,t){return t=+t,function(){al(this,e).delay=t}}function Al(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?Ol:kl)(t,e)):sl(this.node(),t).delay}function jl(e,t){return function(){ol(this,e).duration=+t.apply(this,arguments)}}function Ml(e,t){return t=+t,function(){ol(this,e).duration=t}}function Nl(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?jl:Ml)(t,e)):sl(this.node(),t).duration}function Pl(e,t){if(typeof t!=`function`)throw Error();return function(){ol(this,e).ease=t}}function Fl(e){var t=this._id;return arguments.length?this.each(Pl(t,e)):sl(this.node(),t).ease}function Il(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!=`function`)throw Error();ol(this,e).ease=n}}function Ll(e){if(typeof e!=`function`)throw Error();return this.each(Il(this._id,e))}function Rl(e){typeof e!=`function`&&(e=Ua(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new pu(r,this._parents,this._name,this._id)}function zl(e){if(e._id!==this._id)throw Error();for(var t=this._groups,n=e._groups,r=t.length,i=n.length,a=Math.min(r,i),o=Array(r),s=0;s<a;++s)for(var c=t[s],l=n[s],u=c.length,d=o[s]=Array(u),f,p=0;p<u;++p)(f=c[p]||l[p])&&(d[p]=f);for(;s<r;++s)o[s]=t[s];return new pu(o,this._parents,this._name,this._id)}function Bl(e){return(e+``).trim().split(/^|\s+/).every(function(e){var t=e.indexOf(`.`);return t>=0&&(e=e.slice(0,t)),!e||e===`start`})}function Vl(e,t,n){var r,i,a=Bl(t)?al:ol;return function(){var o=a(this,e),s=o.on;s!==r&&(i=(r=s).copy()).on(t,n),o.on=i}}function Hl(e,t){var n=this._id;return arguments.length<2?sl(this.node(),n).on.on(e):this.each(Vl(n,e,t))}function Ul(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Wl(){return this.on(`end.remove`,Ul(this._id))}function Gl(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=Ia(e));for(var r=this._groups,i=r.length,a=Array(i),o=0;o<i;++o)for(var s=r[o],c=s.length,l=a[o]=Array(c),u,d,f=0;f<c;++f)(u=s[f])&&(d=e.call(u,u.__data__,f,s))&&(`__data__`in u&&(d.__data__=u.__data__),l[f]=d,il(l[f],t,n,f,l,sl(u,n)));return new pu(a,this._parents,t,n)}function Kl(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=Ba(e));for(var r=this._groups,i=r.length,a=[],o=[],s=0;s<i;++s)for(var c=r[s],l=c.length,u,d=0;d<l;++d)if(u=c[d]){for(var f=e.call(u,u.__data__,d,c),p,m=sl(u,n),h=0,g=f.length;h<g;++h)(p=f[h])&&il(p,t,n,h,f,m);a.push(f),o.push(u)}return new pu(a,o,t,n)}var ql=Ds.prototype.constructor;function Jl(){return new ql(this._groups,this._parents)}function Yl(e,t){var n,r,i;return function(){var a=Po(this,e),o=(this.style.removeProperty(e),Po(this,e));return a===o?null:a===n&&o===r?i:i=t(n=a,r=o)}}function Xl(e){return function(){this.style.removeProperty(e)}}function Zl(e,t,n){var r,i=n+``,a;return function(){var o=Po(this,e);return o===i?null:o===r?a:a=t(r=o,n)}}function Ql(e,t,n){var r,i,a;return function(){var o=Po(this,e),s=n(this),c=s+``;return s??(c=s=(this.style.removeProperty(e),Po(this,e))),o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s))}}function $l(e,t){var n,r,i,a=`style.`+t,o=`end.`+a,s;return function(){var c=ol(this,e),l=c.on,u=c.value[a]==null?s||=Xl(t):void 0;(l!==n||i!==u)&&(r=(n=l).copy()).on(o,i=u),c.on=r}}function eu(e,t,n){var r=(e+=``)==`transform`?Nc:hl;return t==null?this.styleTween(e,Yl(e,r)).on(`end.style.`+e,Xl(e)):typeof t==`function`?this.styleTween(e,Ql(e,r,ml(this,`style.`+e,t))).each($l(this._id,e)):this.styleTween(e,Zl(e,r,t),n).on(`end.style.`+e,null)}function tu(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function nu(e,t,n){var r,i;function a(){var a=t.apply(this,arguments);return a!==i&&(r=(i=a)&&tu(e,a,n)),r}return a._value=t,a}function ru(e,t,n){var r=`style.`+(e+=``);if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!=`function`)throw Error();return this.tween(r,nu(e,t,n??``))}function iu(e){return function(){this.textContent=e}}function au(e){return function(){var t=e(this);this.textContent=t??``}}function ou(e){return this.tween(`text`,typeof e==`function`?au(ml(this,`text`,e)):iu(e==null?``:e+``))}function su(e){return function(t){this.textContent=e.call(this,t)}}function cu(e){var t,n;function r(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&su(r)),t}return r._value=e,r}function lu(e){var t=`text`;if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!=`function`)throw Error();return this.tween(t,cu(e))}function uu(){for(var e=this._name,t=this._id,n=hu(),r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)if(c=o[l]){var u=sl(c,t);il(c,e,n,l,o,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new pu(r,this._parents,e,n)}function du(){var e,t,n=this,r=n._id,i=n.size();return new Promise(function(a,o){var s={value:o},c={value:function(){--i===0&&a()}};n.each(function(){var n=ol(this,r),i=n.on;i!==e&&(t=(e=i).copy(),t._.cancel.push(s),t._.interrupt.push(s),t._.end.push(c)),n.on=t}),i===0&&a()})}var fu=0;function pu(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function mu(e){return Ds().transition(e)}function hu(){return++fu}var gu=Ds.prototype;pu.prototype=mu.prototype={constructor:pu,select:Gl,selectAll:Kl,selectChild:gu.selectChild,selectChildren:gu.selectChildren,filter:Rl,merge:zl,selection:Jl,transition:uu,call:gu.call,nodes:gu.nodes,node:gu.node,size:gu.size,empty:gu.empty,each:gu.each,on:Hl,attr:Sl,attrTween:Dl,style:eu,styleTween:ru,text:ou,textTween:lu,remove:Wl,tween:pl,delay:Al,duration:Nl,ease:Fl,easeVarying:Ll,end:du,[Symbol.iterator]:gu[Symbol.iterator]};function _u(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var vu={time:null,delay:0,duration:250,ease:_u};function yu(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw Error(`transition ${t} not found`);return n}function bu(e){var t,n;e instanceof pu?(t=e._id,e=e._name):(t=hu(),(n=vu).time=Kc(),e=e==null?null:e+``);for(var r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&il(c,e,t,l,o,n||yu(c,t));return new pu(r,this._parents,e,t)}Ds.prototype.interrupt=ul,Ds.prototype.transition=bu;var{abs:xu,max:Su,min:Cu}=Math;[`w`,`e`].map(wu),[`n`,`s`].map(wu),[`n`,`w`,`e`,`s`,`nw`,`ne`,`sw`,`se`].map(wu);function wu(e){return{type:e}}var Tu=Math.PI,Eu=2*Tu,Du=1e-6,Ou=Eu-Du;function ku(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function Au(e){let t=Math.floor(e);if(!(t>=0))throw Error(`invalid digits: ${e}`);if(t>15)return ku;let n=10**t;return function(e){this._+=e[0];for(let t=1,r=e.length;t<r;++t)this._+=Math.round(arguments[t]*n)/n+e[t]}}var ju=class{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._=``,this._append=e==null?ku:Au(e)}moveTo(e,t){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+t}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,t){this._append`L${this._x1=+e},${this._y1=+t}`}quadraticCurveTo(e,t,n,r){this._append`Q${+e},${+t},${this._x1=+n},${this._y1=+r}`}bezierCurveTo(e,t,n,r,i,a){this._append`C${+e},${+t},${+n},${+r},${this._x1=+i},${this._y1=+a}`}arcTo(e,t,n,r,i){if(e=+e,t=+t,n=+n,r=+r,i=+i,i<0)throw Error(`negative radius: ${i}`);let a=this._x1,o=this._y1,s=n-e,c=r-t,l=a-e,u=o-t,d=l*l+u*u;if(this._x1===null)this._append`M${this._x1=e},${this._y1=t}`;else if(d>Du)if(!(Math.abs(u*s-c*l)>Du)||!i)this._append`L${this._x1=e},${this._y1=t}`;else{let f=n-a,p=r-o,m=s*s+c*c,h=f*f+p*p,g=Math.sqrt(m),_=Math.sqrt(d),v=i*Math.tan((Tu-Math.acos((m+d-h)/(2*g*_)))/2),y=v/_,b=v/g;Math.abs(y-1)>Du&&this._append`L${e+y*l},${t+y*u}`,this._append`A${i},${i},0,0,${+(u*f>l*p)},${this._x1=e+b*s},${this._y1=t+b*c}`}}arc(e,t,n,r,i,a){if(e=+e,t=+t,n=+n,a=!!a,n<0)throw Error(`negative radius: ${n}`);let o=n*Math.cos(r),s=n*Math.sin(r),c=e+o,l=t+s,u=1^a,d=a?r-i:i-r;this._x1===null?this._append`M${c},${l}`:(Math.abs(this._x1-c)>Du||Math.abs(this._y1-l)>Du)&&this._append`L${c},${l}`,n&&(d<0&&(d=d%Eu+Eu),d>Ou?this._append`A${n},${n},0,1,${u},${e-o},${t-s}A${n},${n},0,1,${u},${this._x1=c},${this._y1=l}`:d>Du&&this._append`A${n},${n},0,${+(d>=Tu)},${u},${this._x1=e+n*Math.cos(i)},${this._y1=t+n*Math.sin(i)}`)}rect(e,t,n,r){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+t}h${n=+n}v${+r}h${-n}Z`}toString(){return this._}};function Mu(){return new ju}Mu.prototype=ju.prototype;function B(e){return function(){return e}}var Nu=Math.abs,V=Math.atan2,Pu=Math.cos,Fu=Math.max,Iu=Math.min,Lu=Math.sin,Ru=Math.sqrt,zu=Math.PI,Bu=zu/2,Vu=2*zu;function Hu(e){return e>1?0:e<-1?zu:Math.acos(e)}function Uu(e){return e>=1?Bu:e<=-1?-Bu:Math.asin(e)}function Wu(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{let e=Math.floor(n);if(!(e>=0))throw RangeError(`invalid digits: ${n}`);t=e}return e},()=>new ju(t)}function Gu(e){return e.innerRadius}function Ku(e){return e.outerRadius}function qu(e){return e.startAngle}function Ju(e){return e.endAngle}function Yu(e){return e&&e.padAngle}function Xu(e,t,n,r,i,a,o,s){var c=n-e,l=r-t,u=o-i,d=s-a,f=d*c-u*l;if(!(f*f<1e-12))return f=(u*(t-a)-d*(e-i))/f,[e+f*c,t+f*l]}function Zu(e,t,n,r,i,a,o){var s=e-n,c=t-r,l=(o?a:-a)/Ru(s*s+c*c),u=l*c,d=-l*s,f=e+u,p=t+d,m=n+u,h=r+d,g=(f+m)/2,_=(p+h)/2,v=m-f,y=h-p,b=v*v+y*y,x=i-a,S=f*h-m*p,C=(y<0?-1:1)*Ru(Fu(0,x*x*b-S*S)),w=(S*y-v*C)/b,T=(-S*v-y*C)/b,E=(S*y+v*C)/b,D=(-S*v+y*C)/b,O=w-g,k=T-_,ee=E-g,A=D-_;return O*O+k*k>ee*ee+A*A&&(w=E,T=D),{cx:w,cy:T,x01:-u,y01:-d,x11:w*(i/x-1),y11:T*(i/x-1)}}function Qu(){var e=Gu,t=Ku,n=B(0),r=null,i=qu,a=Ju,o=Yu,s=null,c=Wu(l);function l(){var l,u,d=+e.apply(this,arguments),f=+t.apply(this,arguments),p=i.apply(this,arguments)-Bu,m=a.apply(this,arguments)-Bu,h=Nu(m-p),g=m>p;if(s||=l=c(),f<d&&(u=f,f=d,d=u),!(f>1e-12))s.moveTo(0,0);else if(h>Vu-1e-12)s.moveTo(f*Pu(p),f*Lu(p)),s.arc(0,0,f,p,m,!g),d>1e-12&&(s.moveTo(d*Pu(m),d*Lu(m)),s.arc(0,0,d,m,p,g));else{var _=p,v=m,y=p,b=m,x=h,S=h,C=o.apply(this,arguments)/2,w=C>1e-12&&(r?+r.apply(this,arguments):Ru(d*d+f*f)),T=Iu(Nu(f-d)/2,+n.apply(this,arguments)),E=T,D=T,O,k;if(w>1e-12){var ee=Uu(w/d*Lu(C)),A=Uu(w/f*Lu(C));(x-=ee*2)>1e-12?(ee*=g?1:-1,y+=ee,b-=ee):(x=0,y=b=(p+m)/2),(S-=A*2)>1e-12?(A*=g?1:-1,_+=A,v-=A):(S=0,_=v=(p+m)/2)}var te=f*Pu(_),j=f*Lu(_),ne=d*Pu(b),re=d*Lu(b);if(T>1e-12){var ie=f*Pu(v),ae=f*Lu(v),oe=d*Pu(y),se=d*Lu(y),ce;if(h<zu)if(ce=Xu(te,j,oe,se,ie,ae,ne,re)){var le=te-ce[0],ue=j-ce[1],de=ie-ce[0],fe=ae-ce[1],pe=1/Lu(Hu((le*de+ue*fe)/(Ru(le*le+ue*ue)*Ru(de*de+fe*fe)))/2),me=Ru(ce[0]*ce[0]+ce[1]*ce[1]);E=Iu(T,(d-me)/(pe-1)),D=Iu(T,(f-me)/(pe+1))}else E=D=0}S>1e-12?D>1e-12?(O=Zu(oe,se,te,j,f,D,g),k=Zu(ie,ae,ne,re,f,D,g),s.moveTo(O.cx+O.x01,O.cy+O.y01),D<T?s.arc(O.cx,O.cy,D,V(O.y01,O.x01),V(k.y01,k.x01),!g):(s.arc(O.cx,O.cy,D,V(O.y01,O.x01),V(O.y11,O.x11),!g),s.arc(0,0,f,V(O.cy+O.y11,O.cx+O.x11),V(k.cy+k.y11,k.cx+k.x11),!g),s.arc(k.cx,k.cy,D,V(k.y11,k.x11),V(k.y01,k.x01),!g))):(s.moveTo(te,j),s.arc(0,0,f,_,v,!g)):s.moveTo(te,j),!(d>1e-12)||!(x>1e-12)?s.lineTo(ne,re):E>1e-12?(O=Zu(ne,re,ie,ae,d,-E,g),k=Zu(te,j,oe,se,d,-E,g),s.lineTo(O.cx+O.x01,O.cy+O.y01),E<T?s.arc(O.cx,O.cy,E,V(O.y01,O.x01),V(k.y01,k.x01),!g):(s.arc(O.cx,O.cy,E,V(O.y01,O.x01),V(O.y11,O.x11),!g),s.arc(0,0,d,V(O.cy+O.y11,O.cx+O.x11),V(k.cy+k.y11,k.cx+k.x11),g),s.arc(k.cx,k.cy,E,V(k.y11,k.x11),V(k.y01,k.x01),!g))):s.arc(0,0,d,b,y,g)}if(s.closePath(),l)return s=null,l+``||null}return l.centroid=function(){var n=(+e.apply(this,arguments)+ +t.apply(this,arguments))/2,r=(+i.apply(this,arguments)+ +a.apply(this,arguments))/2-zu/2;return[Pu(r)*n,Lu(r)*n]},l.innerRadius=function(t){return arguments.length?(e=typeof t==`function`?t:B(+t),l):e},l.outerRadius=function(e){return arguments.length?(t=typeof e==`function`?e:B(+e),l):t},l.cornerRadius=function(e){return arguments.length?(n=typeof e==`function`?e:B(+e),l):n},l.padRadius=function(e){return arguments.length?(r=e==null?null:typeof e==`function`?e:B(+e),l):r},l.startAngle=function(e){return arguments.length?(i=typeof e==`function`?e:B(+e),l):i},l.endAngle=function(e){return arguments.length?(a=typeof e==`function`?e:B(+e),l):a},l.padAngle=function(e){return arguments.length?(o=typeof e==`function`?e:B(+e),l):o},l.context=function(e){return arguments.length?(s=e??null,l):s},l}Array.prototype.slice;function $u(e){return typeof e==`object`&&`length`in e?e:Array.from(e)}function ed(e,t){return t<e?-1:t>e?1:t>=e?0:NaN}function td(e){return e}function nd(){var e=td,t=ed,n=null,r=B(0),i=B(Vu),a=B(0);function o(o){var s,c=(o=$u(o)).length,l,u,d=0,f=Array(c),p=Array(c),m=+r.apply(this,arguments),h=Math.min(Vu,Math.max(-Vu,i.apply(this,arguments)-m)),g,_=Math.min(Math.abs(h)/c,a.apply(this,arguments)),v=_*(h<0?-1:1),y;for(s=0;s<c;++s)(y=p[f[s]=s]=+e(o[s],s,o))>0&&(d+=y);for(t==null?n!=null&&f.sort(function(e,t){return n(o[e],o[t])}):f.sort(function(e,n){return t(p[e],p[n])}),s=0,u=d?(h-c*v)/d:0;s<c;++s,m=g)l=f[s],y=p[l],g=m+(y>0?y*u:0)+v,p[l]={data:o[l],index:s,value:y,startAngle:m,endAngle:g,padAngle:_};return p}return o.value=function(t){return arguments.length?(e=typeof t==`function`?t:B(+t),o):e},o.sortValues=function(e){return arguments.length?(t=e,n=null,o):t},o.sort=function(e){return arguments.length?(n=e,t=null,o):n},o.startAngle=function(e){return arguments.length?(r=typeof e==`function`?e:B(+e),o):r},o.endAngle=function(e){return arguments.length?(i=typeof e==`function`?e:B(+e),o):i},o.padAngle=function(e){return arguments.length?(a=typeof e==`function`?e:B(+e),o):a},o}function rd(e,t,n){this.k=e,this.x=t,this.y=n}rd.prototype={constructor:rd,scale:function(e){return e===1?this:new rd(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new rd(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return`translate(`+this.x+`,`+this.y+`) scale(`+this.k+`)`}};var id=new rd(1,0,0);ad.prototype=rd.prototype;function ad(e){for(;!e.__zoom;)if(!(e=e.parentNode))return id;return e.__zoom}var od={"#a9822f":`gold`,"#2b1f3a":`dark`,"#2f5d8a":`blue`,"#5b5266":`grey`,"#4a4256":`grey`,"#999999":`grey`,"#3c8a66":`green`,"#8e1a3c":`red`,"#a3243f":`red`,"#a8652a":`orange`,"#4a3a5c":`info`,"#5a4a6a":`info`,"#2f7a80":`teal`,"#6b3fa8":`purple`,"#2a1838":`centre`,"#1e3a5f":`dark`,"#333333":`dark`,"#6366f1":`blue`,"#22c55e":`green`,"#ef4444":`red`,"#3b82f6":`blue`,"#f97316":`orange`,"#a855f7":`purple`,"#fbbf24":`gold`},sd={atlas:{gold:`#ff9f0a`,dark:`#3a4a63`,blue:`#0a84ff`,grey:`#8e8e93`,green:`#30b85a`,red:`#ff3b30`,orange:`#ff8a00`,info:`#5856d6`,teal:`#1aa7c0`,purple:`#af52de`,centre:`#1c2a40`},dossier:{gold:`#a87b22`,dark:`#3d2e1f`,blue:`#2c4a6e`,grey:`#7d715e`,green:`#4f6b3a`,red:`#7a1c2c`,orange:`#9a5a22`,info:`#5a4636`,teal:`#2f5d5a`,purple:`#5c3a5a`,centre:`#2a1f15`},crise:{gold:`#c98a1f`,dark:`#1a2130`,blue:`#2a6db5`,grey:`#4a5363`,green:`#23845e`,red:`#b8352d`,orange:`#b8631e`,info:`#2d3a50`,teal:`#2a7f86`,purple:`#6a4fa8`,centre:`#0d1119`}};function H(e){if(e===void 0)return;let t=od[e.toLowerCase()];return t===void 0?e:(sd[C()]??sd.atlas)[t]}function cd(e,t){return typeof e.color==`function`?t?H(e.color(t)):void 0:H(e.color)}function ld(e,t){return typeof e.label==`function`?t===null?void 0:e.label(t):e.label}var ud=18,dd=22,fd=class{constructor(){}},pd=`[data-radial-click-through]`;function md(e,t=null){let n=document.elementFromPoint(e.clientX,e.clientY);if(!n?.closest(pd))return;let r=new MouseEvent(`click`,{bubbles:!0,cancelable:!0,clientX:e.clientX,clientY:e.clientY});r[fn]=!0,t===`touch`&&(r[hn]=!0),n.dispatchEvent(r)}var hd=class{constructor(e,t,n,r={}){this.eventBus=e,this.rootMenu=t,this.centerButtonElement=n,this.tooltipElement=null,this.tooltipStyleElement=null,this.isVisible=!1,this.lastPointerType=null,this.pressedSinceShown=!1,this.currentLevel=0,this.menuStack=[],this.currentMenuItems=[],this.centerButtonState=`default`,this.isTransitioning=!1,this.lastHideTime=0,this.reopenCooldownMs=300,this.anchorX=0,this.anchorY=0,this.menuGroups=new Map,this.menuPaths=new Map,this.menuIcons=new Map,this.selectedItemId=null,this.submenuOpenedBy=null,this.submenuHoverTimeout=null,this.backButtonHoverTimeout=null,this.originalCenterButtonIcon=``,this.defaultCenterButtonColor=`#2a1838`,this.params=null,this.onCloseView=()=>this.hideRadialMenu(),this.onLeaveLobby=()=>{this.destroy()},this.handleResize=()=>{this.isVisible&&this.clampAndSetMenuPositionForLevel(this.currentLevel)},this.config={menuSize:r.menuSize??190,submenuScale:r.submenuScale??1.5,centerButtonSize:r.centerButtonSize??30,iconSize:r.iconSize??32,centerIconSize:r.centerIconSize??48,disabledColor:r.disabledColor??`#4a4256`,menuTransitionDuration:r.menuTransitionDuration??120,mainMenuInnerRadius:r.mainMenuInnerRadius??40,centerButtonIcon:r.centerButtonIcon??``,maxNestedLevels:r.maxNestedLevels??3,innerRadiusIncrement:r.innerRadiusIncrement??20,tooltipStyle:r.tooltipStyle??``},this.originalCenterButtonIcon=this.config.centerButtonIcon,this.backIconSize=this.config.centerIconSize*.8,this.centerButtonColor=this.defaultCenterButtonColor,this.centerButtonIconSize=this.config.centerIconSize}init(){this.createMenuElement(),this.createTooltipElement(),this.eventBus.on(an,this.onCloseView),document.addEventListener(`leave-lobby`,this.onLeaveLobby)}destroy(){document.removeEventListener(`leave-lobby`,this.onLeaveLobby),window.removeEventListener(`resize`,this.handleResize),this.eventBus.off(an,this.onCloseView),this.isVisible=!1,this.menuElement?.remove(),this.tooltipElement?.remove(),this.tooltipStyleElement?.remove()}createMenuElement(){this.menuElement=ks(document.body).append(`div`).attr(`class`,`radial-menu-container`).style(`position`,`fixed`).style(`display`,`none`).style(`z-index`,`9999`).style(`touch-action`,`none`).style(`top`,`0`).style(`left`,`0`).style(`width`,`100vw`).style(`height`,`100vh`).on(`click`,e=>{this.hideRadialMenu(),md(e,this.lastPointerType),this.lastPointerType=null}).on(`pointerdown`,e=>{this.lastPointerType=e.pointerType}).on(`pointercancel`,()=>{this.lastPointerType=null}).on(`contextmenu`,e=>{e.preventDefault(),this.hideRadialMenu()}),this.ignoreClicksFromBeforeShow(this.menuElement.node());let e=this.config.menuSize*this.config.submenuScale**(this.config.maxNestedLevels-1),t=this.menuElement.append(`svg`).attr(`width`,e).attr(`height`,e).style(`position`,`absolute`).style(`top`,`50%`).style(`left`,`50%`).style(`transform`,`translate(-50%, -50%)`).style(`pointer-events`,`all`).on(`click`,e=>this.hideRadialMenu()),n=t.append(`g`).attr(`class`,`menu-container`).attr(`transform`,`translate(${e/2},${e/2})`),r=t.append(`defs`).append(`filter`).attr(`id`,`glow`);r.append(`feGaussianBlur`).attr(`stdDeviation`,`2`).attr(`result`,`coloredBlur`);let i=r.append(`feMerge`);i.append(`feMergeNode`).attr(`in`,`coloredBlur`),i.append(`feMergeNode`).attr(`in`,`SourceGraphic`);let a=n.append(`g`).attr(`class`,`center-button`);a.append(`circle`).attr(`class`,`center-button-hitbox`).attr(`r`,this.config.centerButtonSize).attr(`fill`,`transparent`).style(`cursor`,`pointer`).on(`click`,e=>{e.stopPropagation(),this.handleCenterButtonClick()}).on(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),this.handleCenterButtonClick()}).on(`mouseover`,()=>this.onCenterButtonHover(!0)).on(`mouseout`,()=>this.onCenterButtonHover(!1)),a.append(`circle`).attr(`class`,`center-button-visible`).attr(`r`,this.config.centerButtonSize).attr(`fill`,H(this.centerButtonColor)).style(`pointer-events`,`none`),a.append(`image`).attr(`class`,`center-button-icon`).attr(`xlink:href`,this.config.centerButtonIcon).attr(`width`,this.centerButtonIconSize).attr(`height`,this.centerButtonIconSize).attr(`x`,-this.centerButtonIconSize/2).attr(`y`,-this.centerButtonIconSize/2).style(`pointer-events`,`none`)}ignoreClicksFromBeforeShow(e){e.addEventListener(`pointerdown`,()=>{this.pressedSinceShown=!0},!0),e.addEventListener(`click`,e=>{this.pressedSinceShown||(e.stopImmediatePropagation(),e.preventDefault())},!0)}createTooltipElement(){this.tooltipElement=document.createElement(`div`),this.tooltipElement.className=`radial-tooltip`,this.tooltipElement.style.position=`fixed`,this.tooltipElement.style.pointerEvents=`none`,this.tooltipElement.style.background=`var(--da-surface-solid, rgba(12, 35, 64, 0.88))`,this.tooltipElement.style.color=`var(--da-ink, white)`,this.tooltipElement.style.fontFamily=`var(--da-font, inherit)`,this.tooltipElement.style.boxShadow=`var(--da-surface-shadow, none)`,this.tooltipElement.style.padding=`6px 10px`,this.tooltipElement.style.borderRadius=`var(--da-radius-sm, 6px)`,this.tooltipElement.style.fontSize=`12px`,this.tooltipElement.style.zIndex=`10000`,this.tooltipElement.style.maxWidth=`250px`,this.tooltipElement.style.display=`none`,document.body.appendChild(this.tooltipElement);let e=document.createElement(`style`);e.textContent=`
      .radial-tooltip .title {
        font-weight: bold;
        font-size: 16px;
        margin-bottom: 4px;
      }

      ${this.config.tooltipStyle}
    `,this.tooltipStyleElement=e,document.head.appendChild(e)}getInnerRadiusForLevel(e){return e===0?40:75}getOuterRadiusForLevel(e){return this.getInnerRadiusForLevel(e)+(e===0?74:70)}renderMenuItems(e,t){let n=this.menuElement.select(`.menu-container`);n.selectAll(`.menu-level-${t}`).remove();let r=n.append(`g`).attr(`class`,`menu-level-${t}`);t===0?r.style(`opacity`,1).style(`transform`,`scale(1)`):r.style(`opacity`,0).style(`transform`,`scale(0.5)`),this.menuGroups.set(t,r);let i=-Math.PI/e.length,a=nd().value(()=>1).padAngle(.03).startAngle(i).endAngle(2*Math.PI+i),o=this.getInnerRadiusForLevel(t),s=this.getOuterRadiusForLevel(t),c=Qu().innerRadius(o).outerRadius(s),l=r.selectAll(`.menu-item`).data(a(e)).enter().append(`g`).attr(`class`,`menu-item-group`);return this.renderPaths(l,c,t),this.setupEventHandlers(l,t),this.renderIconsAndText(l,c),this.setupAnimations(r),r}renderPaths(e,t,n){e.append(`path`).attr(`class`,`menu-item-path`).attr(`d`,t).attr(`fill`,e=>{let t=this.params===null||e.data.disabled(this.params),r=t?H(this.config.disabledColor):cd(e.data,this.params)??H(`#1e3a5f`),i=t?.4:.92;return e.data.id===this.selectedItemId&&this.currentLevel>n?r:Xs(r)?.copy({opacity:i})?.toString()??r}).style(`stroke`,`var(--da-radial-line, rgb(241 220 166 / 0.28))`).attr(`stroke-width`,1.5).style(`cursor`,e=>this.params===null||e.data.disabled(this.params)?`not-allowed`:`pointer`).style(`opacity`,e=>this.params===null||e.data.disabled(this.params)?.5:1).style(`transition`,`filter ${this.config.menuTransitionDuration/2}ms, fill ${this.config.menuTransitionDuration/2}ms`).attr(`data-id`,e=>e.data.id).attr(`data-off`,e=>this.isItemDisabled(e.data)?`1`:null),e.each(e=>{if(e.data.timerFraction&&this.params){let t=e.data.timerFraction(this.params),n=this.params===null||e.data.disabled(this.params),r=n?H(this.config.disabledColor):cd(e.data,this.params)??H(`#1e3a5f`),i=n?.4:.92,a=Xs(r)?.copy({opacity:i})?.toString()??r,o=Xs(yc(r,`white`)(.4))?.copy({opacity:i})?.toString()??a,s=`timer-gradient-${e.data.id}`,c=this.menuElement.select(`defs`);c.select(`#${s}`).remove();let l=1-t,u=c.append(`linearGradient`).attr(`id`,s).attr(`x1`,0).attr(`y1`,0).attr(`x2`,0).attr(`y2`,1);u.append(`stop`).attr(`class`,`timer-stop-faded`).attr(`offset`,l).attr(`stop-color`,o),u.append(`stop`).attr(`class`,`timer-stop-normal`).attr(`offset`,l).attr(`stop-color`,a),ks(`path[data-id="${e.data.id}"]`).attr(`fill`,`url(#${s})`).attr(`data-timer`,`1`)}}),e.each(e=>{let t=e.data.id,r=ks(`path[data-id="${t}"]`);if(this.menuPaths.set(t,r),t===this.selectedItemId&&n===0&&this.currentLevel>0){r.attr(`filter`,`url(#glow)`).attr(`data-picked`,`1`);let t=this.params===null||e.data.disabled(this.params)?H(this.config.disabledColor):cd(e.data,this.params)??H(`#1e3a5f`);r.attr(`fill`,t)}}),this.menuGroups.forEach((e,t)=>{t<this.currentLevel?e.selectAll(`path`).each(function(){ks(this).style(`pointer-events`,`none`)}):t===this.currentLevel&&e.selectAll(`path`).style(`pointer-events`,`auto`)})}setupEventHandlers(e,t){let n=(e,n)=>{let r=this.params===null||e.data.disabled(this.params);e.data.tooltipItems&&e.data.tooltipItems.length>0?this.showTooltip(e.data.tooltipItems):e.data.tooltipKeys&&e.data.tooltipKeys.length>0&&this.showTooltip(e.data.tooltipKeys),!(r||this.currentLevel>0&&this.currentLevel!==t)&&n.attr(`data-hover`,`1`)},r=(e,n)=>{let r=this.params===null||e.data.disabled(this.params);if(this.submenuHoverTimeout!==null&&(window.clearTimeout(this.submenuHoverTimeout),this.submenuHoverTimeout=null),this.hideTooltip(),r||this.currentLevel>0&&t===0&&e.data.id===this.selectedItemId)return;n.attr(`data-hover`,null);let i=r?H(this.config.disabledColor):cd(e.data,this.params)??H(`#333333`),a=r?.4:.92;e.data.timerFraction?n.attr(`fill`,`url(#timer-gradient-${e.data.id})`):n.attr(`fill`,Xs(i)?.copy({opacity:a})?.toString()??i)},i=(e,n)=>{n.stopPropagation(),!(this.params===null||e.data.disabled(this.params)||t!==this.currentLevel||this.isSecondClickOfOpening(t,n))&&(this.eventBus.emit(new vn(`click`)),this.openSubMenu(e.data.id)?this.submenuOpenedBy={level:this.currentLevel,at:lr(n)}:(e.data.action?.(this.params),this.isTransitioning=!1,this.hideRadialMenu()))};e.each(e=>{let t=e.data.id,a=ks(`path[data-id="${t}"]`);a.on(`mouseover`,t=>{n(e,a),this.placeTooltip(t)}),a.on(`mouseout`,function(){r(e,a)}),a.on(`mousemove`,e=>{this.placeTooltip(e)}),a.on(`click`,function(t){i(e,t)}),a.on(`touchstart`,function(t){t.preventDefault(),t.stopPropagation(),i(e,t)})})}itemColor(e,t){return t?H(this.config.disabledColor):cd(e,this.params)??H(`#333333`)}isItemDisabled(e){return this.params===null||this.params.game.inSpawnPhase()||e.disabled(this.params)}renderIconsAndText(e,t){e.append(`g`).attr(`class`,`menu-item-content`).style(`pointer-events`,`none`).attr(`data-id`,e=>e.data.id).attr(`data-cx`,e=>t.centroid(e)[0].toString()).attr(`data-cy`,e=>t.centroid(e)[1].toString()).each(e=>{let n=e.data.id,r=ks(`g[data-id="${n}"]`),i=this.isItemDisabled(e.data);if(e.data.renderType&&this.params){let n=this.getStateKeyByType(e.data.renderType,i,this.params);n&&r.attr(`data-prev-state`,n),e.data.renderType===`allyExtend`&&this.renderAllyExtendIcon(r.node(),t.centroid(e)[0],t.centroid(e)[1],this.config.iconSize,i,this.params,e.data.icon)}else if(e.data.text)r.append(`text`).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).attr(`x`,t.centroid(e)[0]).attr(`y`,t.centroid(e)[1]).attr(`fill`,`white`).attr(`font-size`,e.data.fontSize??`12px`).attr(`font-family`,`Arial, sans-serif`).style(`opacity`,i?.5:1).text(e.data.text);else{let n=ld(e.data,this.params),[a,o]=t.centroid(e),s=n===void 0?o:o-9,c=dd;r.append(`circle`).attr(`class`,`menu-item-badge`).attr(`cx`,a).attr(`cy`,s).attr(`r`,ud).attr(`fill`,this.itemColor(e.data,i)).attr(`opacity`,i?.5:1),n!==void 0&&r.append(`text`).attr(`class`,`menu-item-label`).attr(`text-anchor`,`middle`).attr(`x`,a).attr(`y`,s+ud+13).style(`opacity`,i?.5:1).text(n);let l=r.append(`image`).attr(`xlink:href`,e.data.icon).attr(`width`,c).attr(`height`,c).attr(`x`,a-c/2).attr(`y`,s-c/2).attr(`opacity`,i?.5:1);if(fe(e.data.icon).then(e=>{if(!e||e===1)return;let t=e>1?c:c*e,n=e>1?c/e:c;l.attr(`width`,t).attr(`height`,n).attr(`x`,a-t/2).attr(`y`,s-n/2)}),this.params&&e.data.cooldown?.(this.params)){let t=Math.ceil(e.data.cooldown?.(this.params));r.append(`text`).attr(`class`,`cooldown-text`).text(t+`s`).attr(`fill`,`white`).attr(`text-anchor`,`middle`).attr(`font-size`,`13px`).attr(`font-weight`,`bold`).attr(`x`,a).attr(`y`,s+5)}}this.menuIcons.set(n,r)})}isSecondClickOfOpening(e,t){let n=this.submenuOpenedBy;return n?.level===e&&ur(n.at,t)}transitionMs(){return se()?0:this.config.menuTransitionDuration}setupAnimations(e){e.transition().duration(this.transitionMs()*.8).style(`opacity`,1).style(`transform`,`scale(1)`).on(`start`,()=>{this.isTransitioning=!0}).on(`end`,()=>{this.isTransitioning=!1})}navigateToSubMenu(e){this.isTransitioning=!0,this.menuStack.push(this.currentMenuItems),this.currentMenuItems=e,this.currentLevel++,this.clampAndSetMenuPositionForLevel(this.currentLevel),this.renderMenuItems(this.currentMenuItems,this.currentLevel),this.updateMenuGroupVisibility(),this.animatePreviousMenu()}updateMenuGroupVisibility(){this.updateMenuVisibility(`forward`)}updateMenuVisibility(e=`backward`){this.menuGroups.forEach((t,n)=>{n===this.currentLevel?(t.style(`display`,`block`),t.transition().duration(this.transitionMs()*.8).style(`transform`,`scale(1)`).style(`opacity`,1),t.selectAll(`path`).style(`pointer-events`,`auto`)):n===this.currentLevel-1&&this.currentLevel>0?(t.style(`display`,`block`),t.transition().duration(this.transitionMs()*.8).style(`transform`,`scale(${this.currentLevel===1?`0.65`:`0.5`})`).style(`opacity`,.8),e===`forward`&&t.selectAll(`path`).each(function(){ks(this).style(`pointer-events`,`none`)})):n!==this.currentLevel+1&&t.transition().duration(this.transitionMs()*.5).style(`transform`,`scale(0.5)`).style(`opacity`,0).on(`end`,function(){ks(this).style(`display`,`none`)})})}animatePreviousMenu(){this.menuElement.select(`.menu-container`).select(`.menu-level-${this.currentLevel-1}`).transition().duration(this.transitionMs()*.8).style(`transform`,`scale(${this.currentLevel===1?`0.65`:`0.5`})`).style(`opacity`,.8)}navigateBack(){this.menuStack.length!==0&&(this.isTransitioning=!0,this.updateMenuLevels(),this.clampAndSetMenuPositionForLevel(this.currentLevel),this.clearSelectedItemHoverState(),this.updateMenuVisibility(`backward`),this.animateMenuTransitions())}updateMenuLevels(){let e=this.menuStack.pop(),t=this.currentLevel-1;this.currentLevel=t,t===0&&(this.selectedItemId=null),this.currentMenuItems=e??[],this.currentLevel===0&&this.updateCenterButtonState(`default`)}clearSelectedItemHoverState(){if(this.selectedItemId){let e=this.menuPaths.get(this.selectedItemId);e&&e.attr(`filter`,null)}this.refresh()}animateMenuTransitions(){let e=this.menuElement.select(`.menu-container`),t=e.select(`.menu-level-${this.currentLevel+1}`),n=e.select(`.menu-level-${this.currentLevel}`);t.transition().duration(this.transitionMs()*.8).style(`transform`,`scale(0.5)`).style(`opacity`,0).on(`end`,function(){ks(this).remove()}),n.empty()?this.renderAndAnimateNewMenu():this.animateExistingMenu(n)}renderAndAnimateNewMenu(){this.renderMenuItems(this.currentMenuItems,this.currentLevel).style(`transform`,`scale(0.8)`).style(`opacity`,.3).transition().duration(this.transitionMs()*.8).style(`transform`,`scale(1)`).style(`opacity`,1).on(`end`,()=>{this.isTransitioning=!1})}animateExistingMenu(e){e.transition().duration(this.transitionMs()*.8).style(`transform`,`scale(1)`).style(`opacity`,1).on(`end`,()=>{this.isTransitioning=!1}),e.selectAll(`path`).style(`pointer-events`,`auto`)}showRadialMenu(e,t){this.isReopeningAllowed()&&(this.resetMenu(),this.isTransitioning=!1,this.selectedItemId=null,this.anchorX=e,this.anchorY=t,this.menuElement.style(`display`,`block`),this.clampAndSetMenuPositionForLevel(this.currentLevel),this.isVisible=!0,this.pressedSinceShown=!1,this.renderMenuItems(this.currentMenuItems,this.currentLevel),this.onCenterButtonHover(!0,!1),window.addEventListener(`resize`,this.handleResize))}hideRadialMenu(){this.isVisible&&(this.isTransitioning=!1,this.menuElement.style(`display`,`none`),this.isVisible=!1,this.selectedItemId=null,this.hideTooltip(),this.resetMenu(),this.isTransitioning=!1,this.menuGroups.clear(),this.menuPaths.clear(),this.menuIcons.clear(),this.lastHideTime=Date.now(),window.removeEventListener(`resize`,this.handleResize),this.eventBus.emit(new fd))}handleCenterButtonClick(){if(this.centerButtonState==="default"){this.params&&this.isCenterButtonEnabled()&&this.centerButtonElement?.action(this.params);return}if(this.centerButtonState===`back`){this.navigateBack();return}}disableAllButtons(){this.updateCenterButtonState(`default`),this.refresh()}updateCenterButtonState(e){if(this.centerButtonState=e,e===`back`){let e=this.config.centerButtonSize*.8;this.menuElement.select(`.center-button-hitbox`).transition().duration(0).attr(`r`,e),this.menuElement.select(`.center-button-visible`).transition().duration(0).attr(`r`,e),this.menuElement.select(`.center-button-icon`).attr(`xlink:href`,c(`arrow-left`)).attr(`width`,this.backIconSize).attr(`height`,this.backIconSize).attr(`x`,-this.backIconSize/2).attr(`y`,-this.backIconSize/2)}e==="default"&&(this.menuElement.select(`.center-button-hitbox`).transition().duration(0).attr(`r`,this.config.centerButtonSize),this.menuElement.select(`.center-button-visible`).transition().duration(0).attr(`r`,this.config.centerButtonSize),this.menuElement.select(`.center-button-icon`).attr(`xlink:href`,this.originalCenterButtonIcon).attr(`width`,this.centerButtonIconSize).attr(`height`,this.centerButtonIconSize).attr(`x`,-this.centerButtonIconSize/2).attr(`y`,-this.centerButtonIconSize/2));let t=this.menuElement.select(`.center-button`),n=this.isCenterButtonEnabled();t.select(`.center-button-hitbox`).style(`cursor`,n?`pointer`:`not-allowed`);let r=e===`back`?this.defaultCenterButtonColor:this.centerButtonColor;t.select(`.center-button-visible`).attr(`fill`,H(n?r:`#999999`)),t.select(`.center-button-icon`).style(`opacity`,n?1:.5)}isCenterButtonEnabled(){return this.currentLevel>0?!0:this.params&&this.centerButtonElement?!this.centerButtonElement.disabled(this.params):!1}onCenterButtonHover(e,t=!se()){if(!this.isCenterButtonEnabled())return;let n=this.config.centerButtonSize*(e?1.2:1),r=this.menuElement.selectAll(`.center-button-hitbox, .center-button-visible`);t?r.transition().duration(200).attr(`r`,n):r.interrupt().attr(`r`,n)}isMenuVisible(){return this.isVisible}getCurrentLevel(){return this.currentLevel}setParams(e){this.params=e}getDefaultCenterIconSize(){return this.config.centerIconSize}setCenterButtonAppearance(e,t,n){this.originalCenterButtonIcon=e,this.centerButtonColor=t??this.defaultCenterButtonColor,this.centerButtonIconSize=n??this.config.centerIconSize,this.menuElement&&(this.menuElement.select(`.center-button-icon`).attr(`xlink:href`,e).attr(`width`,this.centerButtonIconSize).attr(`height`,this.centerButtonIconSize).attr(`x`,-this.centerButtonIconSize/2).attr(`y`,-this.centerButtonIconSize/2),this.menuElement.select(`.center-button-visible`).attr(`fill`,H(this.isCenterButtonEnabled()?this.centerButtonColor:`#999999`)),this.updateCenterButtonState(this.centerButtonState))}openSubMenu(e){let t=this.findMenuItem(e);if(!this.isVisible||this.params===null||t===void 0||t.disabled(this.params))return!1;let n=t.subMenu?.(this.params);return n===void 0||n.length===0?!1:(this.selectedItemId=e,this.navigateToSubMenu(n),this.updateCenterButtonState(`back`),!0)}findMenuItem(e){return this.currentMenuItems.find(t=>t.id===e)}resetMenu(){this.currentLevel=0,this.menuStack=[],this.submenuOpenedBy=null,this.currentMenuItems=this.rootMenu.subMenu(this.params),this.menuGroups.clear(),this.menuPaths.clear(),this.menuIcons.clear();let e=this.menuElement?.select(`.menu-container`);e&&e.selectAll(`[class^='menu-level-']`).remove(),this.updateCenterButtonState(`default`),this.submenuHoverTimeout!==null&&(window.clearTimeout(this.submenuHoverTimeout),this.submenuHoverTimeout=null),this.backButtonHoverTimeout!==null&&(window.clearTimeout(this.backButtonHoverTimeout),this.backButtonHoverTimeout=null)}refreshMenu(){this.isVisible&&this.renderMenuItems(this.currentMenuItems,this.currentLevel)}refresh(){!this.isVisible||!this.params||(this.menuPaths.forEach((e,t)=>{let n=this.findMenuItem(t);if(n){let r=this.isItemDisabled(n),i=r?H(this.config.disabledColor):cd(n,this.params)??H(`#333333`),a=r?.4:.92;n.timerFraction||e.attr(`fill`,Xs(i)?.copy({opacity:a})?.toString()??i),e.style(`opacity`,r?.5:1),e.attr(`data-off`,r?`1`:null),e.style(`cursor`,r?`not-allowed`:`pointer`);let o=this.menuIcons.get(t);if(o){if(n.renderType===`allyExtend`&&this.params)this.refreshAllyExtendIcon(n,r,o);else{let e=o.select(`text`);e.empty()||e.style(`opacity`,r?.5:1);let t=ld(n,this.params);t!==void 0&&o.select(`.menu-item-label`).text(t),o.select(`.menu-item-badge`).attr(`fill`,i).attr(`opacity`,r?.5:1);let a=o.select(`image`);a.empty()||a.attr(`opacity`,r?.5:1);let s=o.select(`.cooldown-text`);if(this.params&&!s.empty()&&n.cooldown){let e=Math.ceil(n.cooldown(this.params));e<=0?s.remove():s.text(e+`s`)}}this.maybeUpdateTimerGradient(n,i,a)}}}),this.updateCenterButtonState(this.centerButtonState))}refreshAllyExtendIcon(e,t,n){if(e.renderType!==`allyExtend`||!this.params)return;let r=this.getStateKeyByType(e.renderType,t,this.params),i=n.attr(`data-prev-state`);if(!(r&&r===i)){let i=parseFloat(n.attr(`data-cx`)||`0`),a=parseFloat(n.attr(`data-cy`)||`0`);r?n.attr(`data-prev-state`,r):n.selectAll(`*`).remove(),this.renderAllyExtendIcon(n.node(),i,a,this.config.iconSize,t,this.params,e.icon,!0)}}maybeUpdateTimerGradient(e,t,n){if(!e.timerFraction||!this.params)return;let r=e.timerFraction(this.params),i=this.menuElement.select(`#timer-gradient-${e.id}`);if(!i.empty()){let e=1-r,a=Xs(t)?.copy({opacity:n})?.toString()??t,o=Xs(yc(t,`white`)(.4))?.copy({opacity:n})?.toString()??a;i.select(`.timer-stop-faded`).attr(`offset`,e).attr(`stop-color`,o),i.select(`.timer-stop-normal`).attr(`offset`,e).attr(`stop-color`,a)}}getStateKeyByType(e,t,n){switch(e){case`allyExtend`:return this.getAllyExtendStateKey(t,n);default:return null}}getAllyExtendStateKey(e,t){let n=t.playerActions?.interaction;return`${e}:${n?.allianceInfo?.myPlayerAgreedToExtend??!1}:${n?.allianceInfo?.otherAgreedToExtend??!1}`}renderAllyExtendIcon(e,t,n,r,i,a,o,s){if(s)for(;e.firstChild;)e.removeChild(e.firstChild);let c=a.playerActions?.interaction,l=c?.allianceInfo?.myPlayerAgreedToExtend??!1,u=c?.allianceInfo?.otherAgreedToExtend??!1,d=`http://www.w3.org/2000/svg`,f=r*.8,p=o??``,m=e=>{if(se()){e.setAttribute(`opacity`,i?`0.25`:`0.5`);return}let t=document.createElementNS(d,`animate`);t.setAttribute(`attributeName`,`opacity`),t.setAttribute(`values`,i?`0.5;0.1;0.5`:`1;0.2;1`),t.setAttribute(`dur`,`1.5s`),t.setAttribute(`repeatCount`,`indefinite`),e.appendChild(t)};fe(p).then(r=>{let a=f*(r??1),o=a*2+2,s=document.createElementNS(d,`image`);s.setAttribute(`href`,p),s.setAttribute(`width`,a.toString()),s.setAttribute(`height`,f.toString()),s.setAttribute(`x`,(t-o/2).toString()),s.setAttribute(`y`,(n-f/2).toString()),s.setAttribute(`opacity`,i?`0.5`:`1`),l||m(s),e.appendChild(s);let c=document.createElementNS(d,`image`);c.setAttribute(`href`,p),c.setAttribute(`width`,a.toString()),c.setAttribute(`height`,f.toString()),c.setAttribute(`x`,(t-o/2+a+2).toString()),c.setAttribute(`y`,(n-f/2).toString()),c.setAttribute(`opacity`,i?`0.5`:`1`),u||m(c),e.appendChild(c)})}isReopeningAllowed(){return Date.now()-this.lastHideTime>=this.reopenCooldownMs}showTooltip(e){if(this.tooltipElement){this.tooltipElement.innerHTML=``;for(let t of e){let e=document.createElement(`div`);e.className=t.className,`key`in t?e.textContent=S(t.key,t.params):e.textContent=t.text,this.tooltipElement.appendChild(e)}this.tooltipElement.style.display=`block`}}placeTooltip(e){let t=this.tooltipElement;if(t===null||t.style.display===`none`)return;let{width:n,height:r}=t.getBoundingClientRect(),i=(e,t,n)=>e+10+t<=n?e+10:Math.max(0,e-10-t);t.style.left=`${i(e.clientX,n,window.innerWidth)}px`,t.style.top=`${i(e.clientY,r,window.innerHeight)}px`}hideTooltip(){this.tooltipElement&&(this.tooltipElement.style.display=`none`)}clampAndSetMenuPositionForLevel(e){let t=this.getOuterRadiusForLevel(e),n=Math.max(t,this.config.centerButtonSize)+10,r=window.innerWidth,i=window.innerHeight,a=2*n>r?r/2:Math.min(Math.max(this.anchorX,n),r-n),o=2*n>i?i/2:Math.min(Math.max(this.anchorY,n),i-n);this.menuElement.select(`svg`).style(`top`,`${o}px`).style(`left`,`${a}px`)}},gd=x(`images/AllianceRequestBlackIcon.svg`),_d=x(`images/AllianceRequestWhiteIcon.svg`),vd=x(`images/CrownIcon.svg`),yd=x(`images/DisconnectedIcon.svg`),bd=x(`images/EmbargoBlackIcon.svg`),xd=x(`images/EmbargoWhiteIcon.svg`),Sd=x(`images/NukeIconRed.svg`),Cd=x(`images/NukeIconWhite.svg`),wd=x(`images/TargetIcon.svg`),Td=x(`images/DoomsdayClockSkull.svg`),Ed=`doomsday-clock`,Dd=`crown`,Od=`disconnected`,kd=`alliance-request`,Ad=`target`,jd=`emoji`,Md=`embargo`,Nd=`nuke`,Pd=`image`,Fd=`emoji`;function Id(e){let t=e.playerViews().sort((e,t)=>t.numTilesOwned()-e.numTilesOwned());return t.length>0?t[0]:null}function Ld(e){let{game:t,player:n,firstPlace:r,darkMode:a,transitiveTargets:o}=e,s=t.myPlayer(),c=a??!1,l=[];if(n===r){let e=n.cosmetics.crown?.url;l.push({id:Dd,kind:Pd,src:e?x(e):vd})}if(n.inDoomsdayClock()&&l.push({id:Ed,kind:Pd,src:Td}),n.isDisconnected()&&l.push({id:Od,kind:Pd,src:yd}),s!==null&&n.isRequestingAllianceWith(s)){let e=c?gd:_d;l.push({id:kd,kind:Pd,src:e})}(o??s?.transitiveTargets()??[]).includes(n)&&l.push({id:Ad,kind:Pd,src:wd,center:!0});let u=n.outgoingEmojis().find(e=>e.recipientID===`AllPlayers`||e.recipientID===s?.smallID());if(u&&l.push({id:jd,kind:Fd,text:u.message}),s?.hasEmbargo(n)){let e=c?bd:xd;l.push({id:Md,kind:Pd,src:e})}if(!s||n.id()!==s.id()){let e=!1,r=!1,a=n.units(...i.types);for(let n of a)if(n.isActive()){e=!0;let i=n.targetTile(),a=i?t.owner(i):void 0;if(s&&a?.isPlayer()&&a.id()===s.id()){r=!0;break}}if(e){let e=r?Sd:Cd;l.push({id:Nd,kind:Pd,src:e})}}return l}var Rd={[m.Hostile]:{color:`#ef4444`,eyeCy:7.5,mouth:`M5 12 Q8 9 11 12`,brows:[`M4 5.5 L6.5 7`,`M12 5.5 L9.5 7`]},[m.Distrustful]:{color:`#f97316`,eyeCy:6.8,mouth:`M5.5 11 Q8 9.2 10.5 11`},[m.Friendly]:{color:`#22c55e`,eyeCy:6.5,mouth:`M5 10 Q8 13 11 10`}},zd=class extends T{constructor(...e){super(...e),this.relation=m.Neutral}createRenderRoot(){return this}render(){let e=Rd[this.relation];if(!e)return O``;let{color:t,eyeCy:n,mouth:r,brows:i}=e;return O`<svg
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
      ${i?.map(e=>O`<path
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
    </svg>`}};E([g({type:Number})],zd.prototype,`relation`,void 0),zd=E([y(`relation-smiley`)],zd);var Bd,Vd=x(`images/SoldierIconAquarius.svg`),Hd={atWar:`is-bad`,vengeful:`is-bad`,watching:`is-warn`,afraid:`is-good`,tired:`is-good`,calm:``},Ud=x(`images/BattleshipIconWhite.svg`),Wd=x(`images/BoatIconWhite.svg`),Gd=x(`images/CityIconWhite.svg`),Kd=x(`images/FactoryIconWhite.svg`),qd=x(`images/MissileSiloIconWhite.svg`),Jd=x(`images/PortIcon.svg`),Yd=x(`images/SamLauncherIconWhite.svg`),Xd=x(`images/SoldierIcon.svg`);function Zd(e,t,n){let r=n.x(t),i=n.y(t),a=e.x-r,o=e.y-i;return Math.sqrt(a*a+o*o)}function Qd(e,t){return(n,r)=>Zd(e,n.tile(),t)-Zd(e,r.tile(),t)}var $d=[j.Warship,j.AircraftCarrier,j.Submarine,j.TradeShip,j.TransportShip],ef=[...$d,j.FighterJet,j.CargoPlane,j.TransportPlane,j.Army],tf={[j.Warship]:`warship`,[j.AircraftCarrier]:`aircraft_carrier`,[j.Submarine]:`submarine`,[j.TradeShip]:`trade_ship`,[j.TransportShip]:`boat`,[j.FighterJet]:`fighter_jet`,[j.CargoPlane]:`cargo_plane`,[j.TransportPlane]:`transport_plane`,[j.Army]:`army`},nf={[j.Warship]:`warship`,[j.AircraftCarrier]:`carrier`,[j.Submarine]:`submarine`,[j.TradeShip]:`trade-ship`,[j.TransportShip]:`boat`,[j.FighterJet]:`airport`,[j.CargoPlane]:`airport`,[j.TransportPlane]:`airlift`,[j.Army]:`army`},U=Bd=class extends T{constructor(...e){super(...e),this.player=null,this.tile=null,this.playerActions=null,this.playerActionsFor=null,this.playerActionsFetchedAt=0,this.playerActionsVersion=0,this.playerProfile=null,this.playerProfileFor=null,this.playerProfileAt=0,this.unit=null,this._isInfoVisible=!1,this.spawnBarVisible=!1,this.immunityBarVisible=!1,this._isActive=!1,this.troopGlide=new na,this.troopBarPlayer=null,this.userSettings=new te,this.lastMouseUpdate=0,this.initGeneration=0,this.eventUnsubscribers=[],this.pointerOnPanel=!1,this.onPanelEnter=()=>this.pointerOnPanel=!0,this.onPanelLeave=()=>this.pointerOnPanel=!1,this.cursor={x:0,y:0},this.trailing=null,this.lastCornerContent=null,this.terrainNote=null,this.onArtLoaded=()=>this.requestUpdate(),this.catalogueRequest=new bn(()=>w(),()=>this.requestUpdate()),this.onTroopGlideEnd=e=>{e.target.hasAttribute(`data-troop-fill`)&&this.troopGlide.check(this.troopFills(),{ended:!0})&&this.requestUpdate()}}showShortcutButtons(){return window.innerWidth>=1200&&!e.isTouch&&!this.game.config().isReplay()}get barOffset(){return(this.spawnBarVisible?7:0)+(this.immunityBarVisible?7:0)}onBus(e,t){let n=this.eventBus;n?.on(e,t),this.eventUnsubscribers.push(()=>n?.off?.(e,t))}unsubscribeBus(){for(let e of this.eventUnsubscribers)e();this.eventUnsubscribers=[]}init(){this.unsubscribeBus();let e=++this.initGeneration;this.onBus(ln,e=>this.onMouseEvent(e)),this.onBus(Zt,e=>this.maybeShow(e.x,e.y)),this.onBus(_n,e=>this.maybeShow(e.x,e.y)),this.onBus(fd,()=>this.hide());let t=e=>{e.relatedTarget===null&&this.hide()},n=()=>this.hide();return document.addEventListener(`mouseout`,t),window.addEventListener(`blur`,n),this.eventUnsubscribers.push(()=>{document.removeEventListener(`mouseout`,t),window.removeEventListener(`blur`,n)}),this.onBus(sa,e=>{this.spawnBarVisible=e.visible}),this.onBus(aa,e=>{this.immunityBarVisible=e.visible}),this.onBus(cn,e=>this.markActionTaken(e.tile,`requestAlliance`)),this.onBus(mn,e=>this.markActionTaken(e.tile,`breakAlliance`)),this.onBus(rn,e=>this.markActionTaken(e.tile,`target`)),this._isActive=!0,()=>{e===this.initGeneration&&this.dispose()}}dispose(){this.initGeneration++,this.unsubscribeBus(),this.playerActionsVersion++,this.playerActionsFor=null,this.pointerOnPanel=!1,this.spawnBarVisible=!1,this.immunityBarVisible=!1,this.player=null,this.tile=null,this.playerActions=null,this.playerProfile=null,this.playerProfileFor=null,this.unit=null,this._isInfoVisible=!1,this._isActive=!1,this.requestUpdate()}markActionTaken(e,t){let n=this.playerActions;!n||n.player!==this.player||(e===void 0?this._isInfoVisible&&!this.pointerOnPanel:e===this.tile)&&(this.playerActionsVersion++,this.playerActionsFetchedAt=Date.now(),this.playerActions={...n,[t]:!1})}onMouseEvent(e){if(Bd.cornerMode()){this.onCornerMove(e.x,e.y);return}if(this.pointerOnPanel)return;let t=Date.now();t-this.lastMouseUpdate<100||(this.lastMouseUpdate=t,this.maybeShow(e.x,e.y))}static cornerMode(){return typeof matchMedia==`function`&&matchMedia(`(min-width: 64rem)`).matches}static overMap(e,t){let n=document.elementFromPoint(e,t);return n===null||n.id===`game-input-overlay`||n instanceof HTMLCanvasElement}onCornerMove(e,t){if(this.cursor={x:e,y:t},!Bd.overMap(e,t)){this.trailing!==null&&clearTimeout(this.trailing),this.trailing=null,this._isInfoVisible&&this.hide();return}let n=Date.now(),r=60-(n-this.lastMouseUpdate);if(r>0){this.trailing??=window.setTimeout(()=>{this.trailing=null,this.lastMouseUpdate=Date.now(),Bd.overMap(this.cursor.x,this.cursor.y)&&this.maybeShow(this.cursor.x,this.cursor.y)},r);return}this.lastMouseUpdate=n,this.maybeShow(e,t)}hide(){this.pointerOnPanel=!1,this.setVisible(!1),this.unit=null,this.player=null,this.terrainNote=null}terrainNoteAt(e){if(!this.game.isLand(e))return null;let t=Kt(this.game,e,this.game.config().resourceRegions()),n=this.game.terrainType(e);return t&&n===v.Mountain?`terrain_note.frozen_mountains`:t?`terrain_note.frozen`:n===v.Mountain?`terrain_note.mountains`:n===v.Highland?`terrain_note.highland`:null}hiddenSub(e){if(e.type()!==j.Submarine||e.targetable())return!1;let t=this.game.myPlayer();return t===null||e.owner()!==t&&!t.isFriendly(e.owner())}maybeShow(e,t){this.hide();let n=this.transform.screenToWorldCoordinates(e,t);if(!this.game.isValidCoord(n.x,n.y))return;let r=this.game.ref(n.x,n.y);if(!r)return;let i=this.game.owner(r);this.terrainNote=this.terrainNoteAt(r);let a=Math.max(1.5,18/Math.max(this.transform.scale,.001)),o=this.game.units(...ef).filter(e=>e.isActive()&&!this.hiddenSub(e)&&Zd(n,e.tile(),this.game)<a).sort(Qd(n,this.game));if(o.length>0){this.unit=o[0],this.setVisible(!0);return}if(i&&i.isPlayer())this.player=i,this.tile=r,(this.playerProfileFor!==this.player||Date.now()-this.playerProfileAt>400)&&this.fetchProfile(this.player),this.refreshPlayerActions(this.player,r),this.setVisible(!0);else if(this.game.isLand(r))this.terrainNote!==null&&this.setVisible(!0);else{let e=this.game.units(...$d).filter(e=>!this.hiddenSub(e)&&Zd(n,e.tile(),this.game)<50).sort(Qd(n,this.game));e.length>0&&(this.unit=e[0],this.setVisible(!0))}}refreshPlayerActions(e,t){let n=this.game.myPlayer();if(!n||e===n||!this.showShortcutButtons())return;if(this.game.inSpawnPhase()||this.game.owner(t)!==e){this.playerActionsVersion++,this.playerActionsFor=null,this.playerActions=null;return}let r=Date.now();if(this.playerActionsFor===e&&r-this.playerActionsFetchedAt<1e3)return;this.playerActionsFor=e,this.playerActionsFetchedAt=r;let i=++this.playerActionsVersion;n.actions(t,[j.TransportShip]).then(t=>{if(i!==this.playerActionsVersion)return;let n=t.interaction;this.playerActions={player:e,requestAlliance:n?.canSendAllianceRequest??!1,breakAlliance:n?.canBreakAlliance??!1,target:n?.canTarget??!1,boat:t.buildableUnits.some(e=>e.type===j.TransportShip&&e.canBuild!==!1)}}).catch(e=>{console.warn(`Failed to check player actions:`,e)})}fetchProfile(e){this.playerProfileAt=Date.now(),e.profile().then(t=>{!this._isActive||this.player!==e||(this.playerProfile=t,this.playerProfileFor=e)})}nationStance(e){let t=this.game.myPlayer();if(!t||e===t||e.type()!==h.Nation)return null;let n=this.playerProfileFor===e?this.playerProfile?.stance:void 0;return n===void 0?null:{mood:n.moods[t.smallID()]??`calm`,temper:n.power===!0?`power`:n.temperament}}tick(){if(this._isInfoVisible&&this.player?.isAlive?.()===!1){this.hide();return}this._isInfoVisible&&this.player?.type()===h.Nation&&Date.now()-this.playerProfileAt>1e3&&this.fetchProfile(this.player),this._isInfoVisible&&this.player&&this.tile!==null&&this.refreshPlayerActions(this.player,this.tile),this.requestUpdate()}setVisible(e){this._isInfoVisible=e,this.requestUpdate()}targetKey(){return this.unit===null?this.player===null?this.terrainNote===null?null:`t${this.terrainNote}`:`p${this.player.smallID()}`:`u${this.unit.id()}`}getPlayerNameColor(e){return e?`text-green-500`:`text-white`}getRelationSmiley(e,t){if(!t||t===e||e.type()!==h.Nation)return``;let n=this.nationStance(e);if(n!==null)return O`<span
        class="sov-mood-word is-${n.mood} text-xs font-sans font-semibold whitespace-nowrap shrink-0"
        title=${S(`sovnation.stance.why_${n.mood}`)}
        >${S(`sovnation.stance.mood_${n.mood}`)}</span
      >`;let r=this.playerProfile?.relations[t.smallID()]??m.Neutral;return r===m.Neutral?``:O`<relation-smiley .relation=${r}></relation-smiley>`}getRelationName(e){switch(e){case m.Hostile:return S(`relation.hostile`);case m.Distrustful:return S(`relation.distrustful`);case m.Neutral:return S(`relation.neutral`);case m.Friendly:return S(`relation.friendly`);default:return S(`relation.default`)}}displayUnitCount(e,t,n){if(this.game.config().isUnitDisabled(t))return``;let r=e.totalUnitLevels(t);return r===0?``:O`<div
      class="flex items-center justify-center gap-0.5 lg:gap-1 p-0.5 lg:p-1 border rounded-md border-gray-500 text-[10px] lg:text-xs w-9 lg:w-12 h-6 lg:h-7"
      translate="no"
    >
      <img src=${n} class="w-3 h-3 lg:w-4 lg:h-4 object-contain shrink-0" />
      <span>${r}</span>
    </div>`}allianceExpirationText(e){let{expiresAt:t}=e,n=t-this.game.ticks();if(qt(n))return``;let r=0;return n>0&&(r=Math.max(0,Math.floor(n/10))),re(r)}renderPlayerNameIcons(e){return e.length===0?O``:O`<span class="flex items-center gap-1 shrink-0">
      ${e.map(e=>e.kind===`emoji`&&e.text?O`<span class="h-4 w-4 font-mono text-sm shrink-0" translate="no"
              >${e.text}</span
            >`:e.kind===`image`&&e.src?O`<img src=${e.src} alt="" class="w-4 h-4 shrink-0" />`:O``)}
    </span>`}getNameFontSize(e){let{nameLength:t,iconCount:n,hasFlag:r,hasBetrayal:i,hasAlliance:a,typeAndTeamLen:o}=e,s={perIcon:2,icon:.5,flag:3.5,betrayal:4.2,alliance:6.7,allianceWrapped:3.9},c={perIcon:2.2,icon:.5,flag:4.2,betrayal:4.6,alliance:8.6,allianceWrapped:4.8},l=window.innerWidth,u=l>=1024,d=u?s:c,f=(u?12/18*o+8/10.8:12/14*o+4/8.4)+n*d.perIcon+(n?d.icon:0)+(r?d.flag:0)+(i?d.betrayal:0),p;p=l<640?28.1+(Math.max(360,l)-360)*.119:l<768?44.8:l<1024?41:31.1;let m=!1,h=a?d.alliance:0,g=(p-(f+h))/t;a&&g<.85&&(m=!0,h=d.allianceWrapped,g=(p-(f+h))/t);let _=u?`lg`:`sm`;return{fontSize:`clamp(var(--text-${_}) * .65, var(--text-${_}) * ${g.toFixed(3)}, var(--text-${_}))`,isAllianceWrapped:m}}renderShortcutButton(e,t,n,r){let i=n?oe(n):``;return O`<button
      class="relative flex items-center justify-center size-6.5 border rounded-md border-gray-500 hover:bg-white/10 cursor-pointer"
      title=${t}
      @click=${e=>{e.stopPropagation(),r(),this.hide()}}
    >
      <img src=${e} alt="" class="size-5 object-contain" />
      ${i?O`<span
              class="pointer-events-none absolute -bottom-1 -right-1 px-0.5 rounded-sm bg-gray-800 text-[9px] leading-tight font-mono text-gray-300"
              translate="no"
              >${i}</span
            >`:``}
    </button>`}renderPlayerInfo(t){let n=this.game.myPlayer(),r=n?.isFriendly(t),i=n?.isAlliedWith(t),a=t.getTraitorRemainingTicks(),o=null,l=null,u=Id(this.game),d=Ld({game:this.game,player:t,firstPlace:u}),f=this.game.config().maxTroops(t),p=t.outgoingAttacks().map(e=>e.troops).reduce((e,t)=>e+t,0),m=t.troops(),g=``;switch(t.type()){case h.Bot:g=S(`player_type.bot`);break;case h.Nation:g=S(`player_type.nation`);break;case h.Human:g=S(`player_type.player`);break}let _=this.game.teamClanTag(t.team()),v=de(t.team(),_),y=g.length,b=v!==``&&t.type()!==h.Bot?(_??v).length+2:0,C=Math.max(y,b),{fontSize:w,isAllianceWrapped:T}=this.getNameFontSize({nameLength:t.displayName().length,iconCount:d.length,hasFlag:!!t.cosmetics.flag,hasBetrayal:a>0,hasAlliance:i??!1,typeAndTeamLen:C});if(i){let e=n?.alliances().find(e=>e.other===t.id());e!==void 0&&(o=T?O`<div
              class="${a===0?`ml-auto`:``} flex flex-col items-center gap-0 text-xs font-bold leading-none shrink-0"
            >
              <of-icon name="alliance" size="12"></of-icon>
              <span class="text-[10px] leading-tight"
                >${this.allianceExpirationText(e)}</span
              >
            </div>`:O`<div
              class="${a===0?`ml-auto`:``} flex items-center mr-0 gap-1 text-xs font-bold leading-tight shrink-0"
            >
              <of-icon name="alliance" size="14"></of-icon>
              <span>${this.allianceExpirationText(e)}</span>
            </div>`)}a>0&&(l=O`<span class="flex ml-auto items-center shrink-0 "
        ><of-icon name="traitor" size="13" class="text-red-500"></of-icon>
        <span
          class="text-sm text-red-900 
          drop-shadow-[-.2px_-.2px_.8px_rgba(0,0,0,.7),.2px_.2px_.8px_rgba(0,0,0,.7)]"
        >
          ${re(Math.floor(a/10))} </span
        ><span></span
      ></span>`);let E=this.userSettings.keybinds(e.isMac),D=this.cardBackdropFor(t);return O`
      <div
        class="flex items-start gap-1 lg:gap-2 lg:flex-wrap p-1 lg:p-1.5${D===void 0?``:` sm:[background-image:var(--card-backdrop)] bg-cover bg-center`}"
        style=${s(D===void 0?void 0:`--card-backdrop: ${D}`)}
      >
        ${n&&this.showShortcutButtons()?O`<div class="flex flex-col gap-1 self-center shrink-0">
                ${t===n?``:this.renderShortcutButton(c(`chat`),S(`player_panel.chat`),E.quickChat,()=>this.eventBus.emit(new Wi(t)))}
                ${t===n||t.type()===h.Human?this.renderShortcutButton(c(`emoji`),S(`player_panel.emotes`),E.emojiMenu,()=>this.eventBus.emit(new ra(t))):``}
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
                <of-icon name="gold" size="12"></of-icon>
                <span class="px-0.5">${ye(t.gold())}</span>
              </div>
              <div
                class="flex flex-1 flex-col items-center justify-center text-xs font-bold ${p>0?`text-aquarius`:`text-white/40`} drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]"
                translate="no"
              >
                <span class="flex items-center gap-px leading-none text-xs"
                  ><img
                    class="w-2.5 h-2.5 inline-block ${p>0?``:`brightness-0 invert opacity-40`}"
                    src=${p>0?Vd:Xd}
                    alt=""
                    aria-hidden="true"
                  />↑</span
                >
                <span class="tabular-nums leading-none text-sm mt-0.5"
                  >${ve(p)}</span
                >
              </div>
            </div>
            <div translate="no">
              ${this.renderTroopBar(t,m,p,f)}
            </div>
          </div>
          <!-- Right: Player identity + Units below -->
          <div
            class="flex flex-col flex-1 justify-between self-stretch lg:@max-[460px]:contents"
          >
            <div
              class="flex items-center gap-1 lg:gap-2 lg:@max-[460px]:flex-1 lg:@max-[460px]:flex-wrap lg:@max-[460px]:self-center lg:@max-[460px]:min-w-24 font-bold text-sm lg:text-lg ${this.getPlayerNameColor(r??!1)}"
            >
              ${t.cosmetics.flag?O`<img
                      class="h-6 object-contain shrink-0"
                      src=${x(t.cosmetics.flag)}
                    />`:O``}
              <div class="shrink min-w-0">
                <span
                  class="font-mono inline-block leading-[1.2] wrap-anywhere"
                  style="font-size: ${w}"
                  >${t.displayName()}</span
                >
              </div>
              ${this.getRelationSmiley(t,n)}
              ${v!==``&&t.type()!==h.Bot?O`<div
                      class="flex flex-col items-center leading-tight shrink-0"
                    >
                      <span
                        class="text-gray-400 text-xs font-mono font-normal whitespace-nowrap"
                        >${g}</span
                      >
                      <span
                        class="text-xs font-mono font-normal text-gray-400 whitespace-nowrap"
                        >[<span
                          style="color: ${Sn.current().teamColor(t.team()).toHex()}"
                          >${_??v}</span
                        >]</span
                      >
                    </div>`:O`<span
                      class="text-gray-400 text-xs font-mono font-normal shrink-0 whitespace-nowrap"
                      >${g}</span
                    >`}
              ${this.renderPlayerNameIcons(d)} ${l??``}
              ${o??``}
            </div>
            <!-- The six counts take 308px in a row; short of that, two rows
                 of three. -->
            <div
              class="flex gap-0.5 lg:gap-1 items-center mt-0.5 lg:@max-[460px]:basis-full lg:@max-[460px]:flex-wrap lg:@max-[308px]:max-w-38"
            >
              ${this.displayUnitCount(t,j.City,Gd)}
              ${this.displayUnitCount(t,j.Factory,Kd)}
              ${this.displayUnitCount(t,j.Port,Jd)}
              ${this.displayUnitCount(t,j.MissileSilo,qd)}
              ${this.displayUnitCount(t,j.SAMLauncher,Yd)}
              ${this.displayUnitCount(t,j.Warship,Ud)}
            </div>
          </div>
        </div>
        ${n&&this.showShortcutButtons()?this.renderActionButtons(t,n,E):``}
      </div>
    `}cardBackdropFor(e){let t=Ca(this.game,e,this.userSettings.anonymousNames());if(t?.card.background===void 0)return;let n=ie();if(n===null){this.requestCosmetics();return}let r=Cn(t.card.background,n,this.onArtLoaded);return r===null?void 0:xn(r)}requestCosmetics(){this.catalogueRequest.request()}renderActionButtons(e,t,n){let r=e!==t&&this.playerActions?.player===e?this.playerActions:null,i=this.tile??void 0,a=[];return r?.requestAlliance?a.push(this.renderShortcutButton(c(`alliance`),S(`player_panel.send_alliance`),n.requestAlliance,()=>this.eventBus.emit(new cn(i,e.id())))):r?.breakAlliance&&a.push(this.renderShortcutButton(c(`break-alliance`),S(`player_panel.break_alliance`),n.breakAlliance,()=>this.eventBus.emit(new mn(i,e.id())))),r?.target&&a.push(this.renderShortcutButton(c(`target`),S(`player_panel.target`),n.targetPlayer,()=>this.eventBus.emit(new rn(i,e.id())))),r?.boat&&a.push(this.renderShortcutButton(Wd,S(`user_setting.boat_attack`),n.boatAttack,()=>this.eventBus.emit(new en(i)))),O`<div
      class="grid grid-rows-2 grid-flow-col auto-cols-max justify-end gap-1 self-center shrink-0 w-14 ms-auto"
    >
      ${a}
    </div>`}troopFills(){return this.querySelectorAll(`[data-troop-fill]`)}updated(){this.troopGlide.check(this.troopFills())&&this.requestUpdate()}renderTroopBar(e,t,n,r){let i=Math.max(r,1),a=t/i*100,o=n/i*100,s=Math.max(0,Math.min(100,a)),c=Math.max(0,Math.min(100-s,o));e!==this.troopBarPlayer&&(this.troopGlide.forget(),this.troopBarPlayer=e);let{lengths:[l,u],glide:d}=this.troopGlide.next([s,c]),f=`absolute inset-y-0 left-0 w-full origin-left ${d?`transition-transform duration-200 ease-out`:``}`;return O`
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
            >${ve(t)}</span
          >
          <span class="text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]"
            >${ve(r)}</span
          >
        </div>
        <img
          src=${Xd}
          alt=""
          aria-hidden="true"
          width="14"
          height="14"
          class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 brightness-0 invert drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] pointer-events-none"
        />
      </div>
    `}renderUnitInfo(e){let t=this.game.myPlayer(),n=e.owner(),r=n===t?`you`:t!==null&&t.isFriendly(n)?`ally`:`other`,i=e.hasHealth()?this.game.config().unitInfo(e.type()).maxHealth??0:0,a=i>0?Math.max(0,Math.min(1,e.health()/i)):0,o=e.type()===j.TransportShip||e.type()===j.TransportPlane||e.type()===j.Army,s=this.unitHeading(e),c=nf[e.type()];return O`
      <div class="sov-unit-card" data-relation=${r}>
        <div
          class="sov-unit-badge"
          style="--owner:${n.territoryColor().toRgbString()}"
        >
          ${c===void 0?``:O`<of-icon name=${c} size="22"></of-icon>`}
        </div>
        <div class="sov-unit-main">
          <div class="sov-unit-title">
            ${S(`unit_type.`+tf[e.type()])}
          </div>
          <div class="sov-unit-owner">
            <span
              class="sov-unit-swatch"
              style="background:${n.territoryColor().toRgbString()}"
            ></span>
            <span class="sov-unit-name">${n.displayName()}</span>
            ${r===`other`?``:O`<span class="sov-unit-tag"
                    >${S(`unit_info.${r}`)}</span
                  >`}
          </div>
          ${i>0?O`<div
                  class="sov-unit-hp"
                  title=${S(`unit_info.health`)}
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
          ${o||s!==null?O`<div class="sov-unit-facts">
                  ${o?O`<span
                          ><of-icon name="troops" size="12"></of-icon
                          >${ve(e.troops())}</span
                        >`:``}
                  ${s===null?``:O`<span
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
    `}unitHeading(e){let t=e.targetUnitId();if(t!==void 0){let n=this.game.unit(t)?.owner();if(n!==void 0&&n!==e.owner())return n}let n=e.targetTile();if(n===void 0)return null;let r=this.game.owner(n);return r instanceof Ci&&r!==e.owner()?r:null}render(){if(!this._isActive||this.game.config().gameConfig().tutorial===!0)return this.troopGlide.forget(),O``;if(Bd.cornerMode())return this.renderCornerCard();let e=this._isInfoVisible?`opacity-100 visible pointer-events-auto`:`opacity-0 invisible pointer-events-none`;return O`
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
    `}renderCornerCard(){let e=null;return this._isInfoVisible?(e=O`${ta(this.targetKey()??`none`,O`<div class="sov-hc-body">
          ${this.player?this.renderDaPlayer(this.player):``}
          ${this.unit?this.renderUnitInfo(this.unit):``}
          ${this.renderTerrainNote()}
        </div>`)}`,this.lastCornerContent=e):e=this.lastCornerContent,O`<div
      class="sov-hc"
      aria-hidden=${this._isInfoVisible?`false`:`true`}
    >
      <div
        class="sov-hc-card ${this._isInfoVisible?`is-on`:``} ${this.unit!==null&&this.player===null?`is-unit`:``}"
      >
        ${e??``}
      </div>
    </div>`}renderDaPlayer(t){let n=this.game.myPlayer(),r=n!==null&&t===n,i=!r&&(n?.isAlliedWith(t)??!1),a=!r&&(n?.isFriendly(t)??!1),o=t.getTraitorRemainingTicks(),s=Math.max(1,this.game.config().maxTroops(t)),c=t.troops(),l=t.outgoingAttacks().map(e=>e.troops).reduce((e,t)=>e+t,0),u=Math.max(1,this.game.numLandTiles()-this.game.numTilesWithFallout()),d=t.numTilesOwned()/u*100,f=``;switch(t.type()){case h.Bot:f=S(`player_type.bot`);break;case h.Nation:f=S(`player_type.nation`);break;case h.Human:f=S(`player_type.player`);break}let p=this.game.teamClanTag(t.team()),g=t.type()===h.Bot?``:p??de(t.team(),p),_=r?null:this.nationStance(t),v=``;if(r)v=O`<span class="sov-hc-tag is-me"
        >${S(`unit_info.you`)}</span
      >`;else if(i){let e=n?.alliances().find(e=>e.other===t.id()),r=e?this.allianceExpirationText(e):``;v=O`<span class="sov-hc-tag is-ally"
        ><of-icon name="alliance" size="12"></of-icon>${S(`unit_info.ally`)}${r?O` · ${r}`:``}</span
      >`}else if(_!==null)v=O`<span class="sov-hc-tag ${Hd[_.mood]}"
        >${S(`sovnation.stance.mood_${_.mood}`)}</span
      >`;else if(n&&t.type()===h.Nation){let e=this.playerProfile?.relations[n.smallID()]??m.Neutral;e!==m.Neutral&&(v=O`<span class="sov-hc-tag ${e===m.Hostile||e===m.Distrustful?`is-bad`:`is-good`}"
          >${this.getRelationName(e)}</span
        >`)}let y=[[j.City,`city`],[j.Factory,`factory`],[j.Port,`port`],[j.MissileSilo,`missile-silo`],[j.SAMLauncher,`sam-launcher`],[j.Warship,`warship`]].filter(([e])=>!this.game.config().isUnitDisabled(e)).map(([e,n])=>[t.totalUnitLevels(e),n]).filter(([e])=>e>0),b=this.userSettings.keybinds(e.isMac),C=n&&!r&&this.playerActions?.player===t?this.playerActions:null,w=[];C?.requestAlliance?w.push([b.requestAlliance,S(`player_panel.send_alliance`)]):C?.breakAlliance&&w.push([b.breakAlliance,S(`player_panel.break_alliance`)]),C?.target&&w.push([b.targetPlayer,S(`player_panel.target`)]),C?.boat&&w.push([b.boatAttack,S(`user_setting.boat_attack`)]);let T=t.cosmetics.flag;return O`
      <div
        class="sov-hc-player ${a?`is-friend`:``}"
        style="--nation:${t.territoryColor().toRgbString()}"
      >
        <div class="sov-hc-head">
          <span class="sov-hc-avatar"
            >${T?O`<img src=${x(T)} alt="" />`:O`<i></i>`}</span
          >
          <span class="sov-hc-who">
            <b dir="auto">${t.displayName()}</b>
            <span class="sov-hc-meta"
              >${f}${_?O` ·
                    ${S(`sovnation.stance.temper_${_.temper}`)}`:``}${g?O` · ${g}`:``}</span
            >
          </span>
          ${v}
        </div>
        ${_?O`<div class="sov-hc-mood ${Hd[_.mood]}">
                ${S(`sovnation.stance.why_${_.mood}`)}
              </div>`:``}
        ${o>0?O`<div class="sov-hc-traitor">
                <of-icon name="traitor" size="13"></of-icon>
                ${S(`sovnation.hud.traitor_for`,{time:re(Math.floor(o/10))})}
              </div>`:``}
        <div class="sov-hc-stats" translate="no">
          <span class="sov-hc-stat is-troops">
            <of-icon name="troops" size="14"></of-icon>
            <b class="da-num">${ve(c)}</b>
            <small>/ ${ve(s)}</small>
            ${l>0?O`<small class="sov-hc-out">↑ ${ve(l)}</small>`:``}
          </span>
          <span class="sov-hc-stat is-gold">
            <of-icon name="gold" size="14"></of-icon>
            <b class="da-num">${ye(t.gold())}</b>
          </span>
          <span class="sov-hc-stat is-land">
            <of-icon name="land" size="14"></of-icon>
            <b class="da-num">${he(d,+(d<10))}</b>
          </span>
        </div>
        <div class="sov-hc-bar" aria-hidden="true">
          <i style="width:${Math.min(100,c/s*100)}%"></i>
          <i
            class="is-out"
            style="width:${Math.min(100,l/s*100)}%"
          ></i>
        </div>
        ${y.length>0?O`<div class="sov-hc-units" translate="no">
                ${y.map(([e,t])=>O`<span
                      ><of-icon name=${t} size="13"></of-icon>${e}</span
                    >`)}
              </div>`:``}
        ${w.length>0?O`<div class="sov-hc-keys">
                ${w.map(([e,t])=>O`<span
                      >${e?O`<kbd class="da-key" translate="no"
                              >${oe(e)}</kbd
                            >`:``}${t}</span
                    >`)}
              </div>`:``}
      </div>
    `}renderTerrainNote(){return this.terrainNote===null||this.unit!==null?``:O`<div
      data-terrain-note
      class="flex items-center gap-2 px-3 py-1.5 text-sm text-sky-200 border-t border-white/10"
    >
      <of-icon name="warning" size="14"></of-icon>
      <span>${S(this.terrainNote)}</span>
    </div>`}createRenderRoot(){return this}};E([g({type:Object})],U.prototype,`game`,void 0),E([g({type:Object})],U.prototype,`eventBus`,void 0),E([g({type:Object})],U.prototype,`transform`,void 0),E([f()],U.prototype,`player`,void 0),E([f()],U.prototype,`playerActions`,void 0),E([f()],U.prototype,`playerProfile`,void 0),E([f()],U.prototype,`unit`,void 0),E([f()],U.prototype,`_isInfoVisible`,void 0),E([f()],U.prototype,`spawnBarVisible`,void 0),E([f()],U.prototype,`immunityBarVisible`,void 0),U=Bd=E([y(`player-info-overlay`)],U);var rf=1.9,af=.16,of=.42,sf=2e3,cf=80,lf=.75,uf=1.4,df=.45,ff=2,pf=30,mf=60,hf=.4,gf=14,_f=24,vf=1.8,yf=.28,bf=56,xf=4,Sf=16,Cf=2,wf=.6,Tf=.2,Ef=28,Df=5,Of=.6,kf=.75,Af=16,jf=40,Mf=256;function Nf(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var Pf=(()=>{let e=[],t=Math.ceil(Math.sqrt(sf*4))>>1;for(let n=-t;n<=t;n++)for(let r=-t;r<=t;r++){let i=Math.hypot(r,n);i>t||Nf(r+97,n+31)<Tf||e.push([r,n,i*(.75+.65*Nf(r,n))])}return e.sort((e,t)=>e[2]-t[2]).map(([e,t])=>[e,t])})(),Ff=class{constructor(e,t,n=Math.random){this.cw=e,this.cell=t,this.random=n,this.crowd=[],this.on=new Map,this.block=1,this.free=new Set,this.charge=null,this.theirs=()=>!1,this.fronts=new Map,this.reach=0,this.ways=new Map,this.mine=()=>!0,this.tracks=new Float32Array(Mf*Mf),this.trackAt=new Float32Array(Mf*Mf),this.now=0,this.data=new Float32Array(sf*5),this.drawn=0,this.heading=[0,0]}get count(){return this.crowd.length}get seen(){return this.drawn}get man(){return this.block}advance(e,t,n,r){if(this.block=Math.max(1,Math.ceil(rf/r-.01)),e>0&&(n!==null||this.crowd.length>0)){this.now+=e,this.learn(t,n),this.lay(n);for(let e of this.crowd)e.slot>=0&&!this.free.delete(e.slot)&&(e.slot=-1);for(let t of this.crowd)this.walk(t,e,n);this.crowd=this.crowd.filter(e=>e.loose<e.gone),n!==null&&this.muster(e,t,n)}this.show()}crowdOn(){this.on.clear();for(let e of this.crowd){let t=this.spot(e.x,e.y);this.on.set(t,(this.on.get(t)??0)+1)}}show(){this.crowdOn();let e=0;for(let t of this.crowd){let n=this.spot(t.x,t.y),r=this.on.get(n)??0;if(r<=0)continue;this.on.set(n,-r);let i=t.pace/this.block,a=t.fights?this.wave(t):0,o=vf*a,s=t.first&&o>0,c=(s?Math.min(Cf,o):o)*this.block;this.data[e++]=t.x+t.hx*c,this.data[e++]=t.y+t.hy*c,this.data[e++]=t.hx*i,this.data[e++]=t.hy*i,this.data[e++]=(r>1?1.12:1)*t.tone*(1+yf*a)*(s?-1:1)}this.drawn=e/5}wave(e){let t=(e.x*e.hx+e.y*e.hy)/this.block,n=(e.y*e.hx-e.x*e.hy)/this.block,r=2*Math.PI*(this.now/gf-t/_f)+1.4*Math.sin(n/13),i=Math.sin(r+.6*Math.sin(r));return Math.min(1,e.loose/10,(e.gone-e.loose)/10)*(i-.45)}wanted(e){let t=e.land/(this.block*this.block)*Math.min(of,af*this.block);return Math.ceil(Math.min(sf,Math.max(cf,t))*Math.min(1,Math.max(0,e.share))**lf)}learn(e,t){if((t===null||this.crowd.some(e=>e.loose>0))&&this.crowdOn(),t===null){this.ways.clear();return}if(this.mine=t.mine,this.charge=null,t.over!==null){let e=t.over.x-t.x,n=t.over.y-t.y,r=Math.max(1e-6,Math.hypot(e,n));this.charge={x:e/r,y:n/r},this.theirs=t.over.theirs,this.fronts.clear()}for(let[t,n]of e)n.s>.05&&this.ways.set(t,{x:n.x,y:n.y,at:this.now})}way(e,t,n,r){let i=e/this.cell-.5,a=t/this.cell-.5,o=Math.floor(i),s=Math.floor(a),c=0,l=0;for(let e=0;e<4;e++){let t=o+(e&1),n=s+(e>>1),r=this.ways.get(n*this.cw+t);if(r===void 0||this.now-r.at>jf)continue;let u=(1-Math.abs(i-t))*(1-Math.abs(a-n));c+=r.x*u,l+=r.y*u}let u=Math.hypot(c,l);u<.05&&(c=n.x-e,l=n.y-t,u=Math.max(1e-6,Math.hypot(c,l))),r[0]=c/u,r[1]=l/u}lay(e){if(this.free.clear(),this.reach=0,e===null)return;let t=this.wanted(e);for(let n=0;n<Pf.length&&this.free.size<t;n++){let t=Pf[n][0]*this.block,r=Pf[n][1]*this.block;e.mine(e.x+t,e.y+r)&&(this.free.add(n),this.reach=Math.max(this.reach,Math.hypot(t,r)))}}walk(e,t,n){if(n===null||e.loose>0){this.rush(e,t);return}let r=Math.hypot(n.x-e.x,n.y-e.y);if(e.slot<0&&r<this.reach+this.block*6&&this.pick(e,n),e.slot>=0&&this.toPlace(e,n,t))return;let i=Math.max(df,uf*Math.sqrt(Math.max(1,r/this.cell)))*e.gait;e.pace+=(i-e.pace)*Math.min(1,.3*t),this.way(e.x,e.y,n,this.heading),this.fallIn(e,r,this.heading);let a=this.skirt(e,n,this.heading)?1:.4*t;this.turn(e,this.heading[0],this.heading[1],a);let o=Math.min(r,e.pace*t);e.x+=e.hx*o,e.y+=e.hy*o,this.tread(e,t)}rush(e,t){if(e.loose===0&&this.charge!==null){e.fights=!0;let t=this.frontFrom(e.x,e.y,this.charge);e.hx=t.x,e.hy=t.y}if(!e.fights){e.pace=0,e.loose+=t/hf;return}e.loose+=t,e.first=!1,e.pace=ff*e.gait;let n=e.pace*t;for(;n>0;){let t=Math.min(n,this.block);if(n-=t,!this.press(e,t)){e.pace=0;return}}}frontFrom(e,t,n){let r=Math.floor(e/xf),i=Math.floor(t/xf),a=i*65536+r,o=this.fronts.get(a);if(o!==void 0)return o;let s=n,c=(r+.5)*xf,l=(i+.5)*xf;for(let e=xf;e<=bf;e+=xf){let t=0,n=0;for(let r=0;r<Sf;r++){let i=2*Math.PI*r/Sf,a=Math.cos(i),o=Math.sin(i);this.theirs(c+a*e,l+o*e)&&(t+=a,n+=o)}let r=Math.hypot(t,n);if(!(r<.1)){s={x:t/r,y:n/r};break}}return this.fronts.set(a,s),s}press(e,t){let n=this.spot(e.x,e.y);for(let r of[0,e.side,-e.side]){let i=e.x+(e.hx-e.hy*r)*t,a=e.y+(e.hy+e.hx*r)*t;if(!this.mine(i,a)){r===0&&(e.first=this.random()<wf);continue}let o=this.spot(i,a);if(o!==n){if(this.on.get(o)||this.gap(i,a))continue;this.on.set(n,(this.on.get(n)??1)-1),this.on.set(o,1)}return e.x=i,e.y=a,!0}return!1}skirt(e,t,n){let[r,i]=n,a=(n,r)=>t.mine(e.x+n*3,e.y+r*3)||t.mine(e.x+n*6,e.y+r*6);if(a(r,i))return!1;for(let t=0;t<10;t++){let o=t<5?e.side:-e.side,s=o*(t%5+1)*.5,c=Math.cos(s),l=Math.sin(s),u=r*c-i*l,d=r*l+i*c;if(a(u,d))return e.side=o,n[0]=u,n[1]=d,!0}return!1}fallIn(e,t,n){let r=Math.min(1,(t-this.reach)/(this.block*16));if(!(r>0))return;let i=Df*this.block,a=Math.cos(Of)*i,o=Math.sin(Of)*i,[s,c]=n,l=this.trackOn(e.x+s*a+c*o,e.y+c*a-s*o),u=this.trackOn(e.x+s*a-c*o,e.y+c*a+s*o),d=this.trackOn(e.x+s*i,e.y+c*i),f=r*kf*(u-l)/(l+u+d+.6),p=Math.cos(f),m=Math.sin(f);n[0]=s*p-c*m,n[1]=s*m+c*p}trackIndex(e,t){let n=Math.floor(e/this.block)&Mf-1;return(Math.floor(t/this.block)&Mf-1)*Mf+n}trackOn(e,t){let n=this.trackIndex(e,t),r=this.now-this.trackAt[n];return r<Af?this.tracks[n]*(1-r/Af):0}tread(e,t){let n=this.trackIndex(e.x,e.y);this.tracks[n]=Math.min(4,this.trackOn(e.x,e.y)+t),this.trackAt[n]=this.now}pick(e,t){let n=-1,r=1/0,i=0;for(let a of this.free){let o=t.x+Pf[a][0]*this.block-e.x,s=t.y+Pf[a][1]*this.block-e.y,c=o*o+s*s;if(c<r&&(r=c,n=a),++i>=Ef)break}n<0||(this.free.delete(n),e.slot=n)}toPlace(e,t,n){let r=t.x+Pf[e.slot][0]*this.block,i=t.y+Pf[e.slot][1]*this.block,a=Math.hypot(r-e.x,i-e.y);if(a>this.reach*2+24)return this.free.add(e.slot),e.slot=-1,!1;if(a<.001)return e.x=r,e.y=i,e.pace=0,!0;e.pace=Math.max(df,uf*Math.sqrt(a/this.cell))*e.gait,e.hx=(r-e.x)/a,e.hy=(i-e.y)/a;let o=e.pace*n;return e.x=o<a?e.x+e.hx*o:r,e.y=o<a?e.y+e.hy*o:i,!0}turn(e,t,n,r){let i=Math.min(1,r),a=e.hx+(t-e.hx)*i,o=e.hy+(n-e.hy)*i,s=Math.hypot(a,o);e.hx=s<.05?t:a/s,e.hy=s<.05?n:o/s}gap(e,t){return Nf(Math.floor(e/this.block),Math.floor(t/this.block))<Tf}spot(e,t){return Math.floor(t/this.block)*65536+Math.floor(e/this.block)}muster(e,t,n){let r=0;for(let e of this.crowd)e.loose===0&&r++;let i=this.wanted(n)-r;if(i<=0)return;let a=Math.min(sf-this.crowd.length,Math.ceil(i*Math.min(1,.5*e))),o=[];for(let e=0;e+1<n.called.length;e+=2)o.push([n.called[e],n.called[e+1]]);if(o.length===0)for(let[e,n]of t)o.push([e,n.s]);let s=0;for(let e of o)s+=e[1];if(!(s>0)){for(let e=0;e<a;e++)this.enlist(n.x,n.y,n);return}let c=s/a,l=this.random()*c,u=0;for(let[e,t]of o)for(u+=t;l<u;l+=c)this.enlist((e%this.cw+this.random())*this.cell,(Math.floor(e/this.cw)+this.random())*this.cell,n)}enlist(e,t,n){this.crowd.length>=2e3||(this.way(e,t,n,this.heading),this.crowd.push({x:e,y:t,hx:this.heading[0],hy:this.heading[1],slot:-1,side:this.random()<.5?1:-1,pace:0,gait:.85+.3*this.random(),tone:.88+.2*this.random(),fights:!1,first:!1,loose:0,gone:pf+mf*this.random()}))}},If=class{constructor(e,t,n){this.cell=n,this.version=0,this.mine=0,this.focusOn=!1,this.focusFrom=0,this.focusAt=0,this.fast=!1,this.fastTick=-1,this.fastCells=new Set,this.roads=new Map,this.roadsTick=-1,this.marchClock=0,this.dirty=null,this.dirtyAll=!0,this.impacts=[],this.to=null,this.whole=new Map,this.rising=new Map,this.stepTick=-1,this.stepTicks=5,this.lastTick=-1,this.lastTickAt=0,this.tickMs=100,this.cw=Math.ceil(e/n),this.ch=Math.ceil(t/n);let r=this.cw*this.ch;this.ownerA=new Uint16Array(r),this.ownerB=new Uint16Array(r),this.prevA=new Uint8Array(r),this.nextA=new Uint8Array(r),this.prevB=new Uint8Array(r),this.nextB=new Uint8Array(r),this.texelData=new Uint16Array(r*4),this.march=new Ff(this.cw,n)}applyStep(e,t,n,r,i){let a=[];if(this.fast)for(let e of this.fastCells)a.push(e,this.ownerA[e]===this.mine?this.prevA[e]:this.prevB[e]);this.prevA.set(this.nextA),this.prevB.set(this.nextB);for(let e=0;e<a.length;e+=2){let t=a[e];this.ownerA[t]===this.mine?this.prevA[t]=a[e+1]:this.ownerB[t]===this.mine&&(this.prevB[t]=a[e+1])}for(let e=0;e<r.length;e++){let t=n[e]===this.mine?this.rising.get(r[e]):void 0;t===void 0?this.put(r[e],n[e],i[e]):t.to=i[e]}for(let[n,r]of this.rising){let i=(e+t-r.at)/Hf;i>=1&&this.rising.delete(n),this.put(n,this.mine,r.to<=r.from||i>=1?r.to:Math.round(r.from+(r.to-r.from)*i))}for(let e=0;e<this.ownerA.length;e++)this.texel(e);this.dirtyAll=!0,this.stepTick=e,this.stepTicks=Math.max(1,t),this.version++}darknessAround(e,t,n){let r=t/this.cell|0,i=n/this.cell|0,a=0;for(let[t,n]of Rf){let o=r+t,s=i+n;if(o<0||s<0||o>=this.cw||s>=this.ch)continue;let c=s*this.cw+o;this.ownerA[c]===e?a=Math.max(a,this.nextA[c]):this.ownerB[c]===e&&(a=Math.max(a,this.nextB[c]))}return a}put(e,t,n){if(!(e<0||e>=this.ownerA.length)){if(this.ownerA[e]===t)this.nextA[e]=n;else if(this.ownerB[e]===t)this.nextB[e]=n;else if(n>0){let r=this.prevA[e]===0&&this.nextA[e]===0,i=this.prevB[e]===0&&this.nextB[e]===0;r||!i&&this.nextA[e]<=this.nextB[e]?(this.ownerA[e]=t,this.prevA[e]=0,this.nextA[e]=n):(this.ownerB[e]=t,this.prevB[e]=0,this.nextB[e]=n)}}}nextOf(e,t){return this.ownerA[e]===t?this.nextA[e]:this.ownerB[e]===t?this.nextB[e]:0}texel(e){this.prevA[e]===0&&this.nextA[e]===0&&(this.ownerA[e]=0),this.prevB[e]===0&&this.nextB[e]===0&&(this.ownerB[e]=0);let t=this.texelData,n=e*4;t[n]=this.ownerA[e],t[n+1]=this.prevA[e]<<8|this.nextA[e],t[n+2]=this.ownerB[e],t[n+3]=this.prevB[e]<<8|this.nextB[e]}applyPull(e,t,n,r,i,a,o,s=[]){if(t!==this.mine||t===0){for(let e=0;e<n.length;e++)this.put(n[e],t,r[e]),this.touch(n[e]);this.version++;return}let c=(e,n)=>{if(this.ownerA[e]===t){let t=this.prevA[e];this.prevA[e]=Math.round(t+(this.nextA[e]-t)*n)}else if(this.ownerB[e]===t){let t=this.prevB[e];this.prevB[e]=Math.round(t+(this.nextB[e]-t)*n)}this.touch(e)};if(this.fast){for(let e of this.fastCells)c(e,1);this.fastCells.clear()}else{let e=this.alpha(o);for(let n=0;n<this.ownerA.length;n++)this.ownerA[n]!==t&&this.ownerB[n]!==t||(c(n,e),this.fastCells.add(n));this.fast=!0}let l=(e,n)=>{this.put(e,t,n),this.fastCells.add(e),this.touch(e)},u=this.whole,d=new Map;for(let e=0;e+1<s.length;e+=2){let n=s[e];d.set(n,u.get(n)??this.nextOf(n,t))}this.whole=d;let f=new Map;for(let[e,n]of u)d.has(e)||(f.set(e,this.nextOf(e,t)),l(e,n));for(let e=0;e<n.length;e++){let t=n[e];d.has(t)?d.set(t,r[e]):l(t,r[e])}for(let e=0;e+1<s.length;e+=2)this.nextOf(s[e],t)!==s[e+1]&&l(s[e],s[e+1]);for(let[n,r]of f){let i=this.nextOf(n,t);i<r+Uf||(this.rising.set(n,{from:r,to:i,at:e}),l(n,r))}for(let e of d.keys())this.rising.delete(e);if(this.fastTick=e,this.version++,this.easeRoads(e,i),a){for(let e of this.fastCells)c(e,1);this.fastCells.clear(),this.fast=!1,this.version++}}touch(e){e<0||e>=this.ownerA.length||(this.texel(e),this.dirty=Lf(this.dirty,e,this.cw))}easeRoads(e,t){if(this.roadsTick=e,t.length===0&&this.roads.size===0)return;let n=new Set;for(let e=0;e+3<t.length;e+=4){let r=t[e],i=Math.hypot(t[e+1],t[e+2])||1,a=t[e+1]/i,o=t[e+2]/i,s=i/1e3*this.cell,c=Math.min(1,.4+Math.sqrt(t[e+3]/64)*.4);n.add(r);let l=this.roads.get(r);l===void 0?this.roads.set(r,{x:a,y:o,v:s,s:c*zf}):(l.x+=(a-l.x)*.5,l.y+=(o-l.y)*.5,l.v+=(s-l.v)*.5,l.s+=(c-l.s)*zf)}for(let[e,t]of this.roads)n.has(e)||(t.s*=Bf,t.s<.03&&this.roads.delete(e))}walk(e,t){let n=this.clock(e),r=n-this.marchClock;r>=0&&r<Vf||(this.marchClock=n,this.march.advance(r>0&&r<20?Math.min(r,3):0,this.roads,this.to,t))}addImpact(e,t,n,r){this.impacts.push({x:e,y:t,at:r,reach:6+3*Math.log10(1+n)}),this.impacts.length>4&&this.impacts.shift()}rings(e,t){this.impacts=this.impacts.filter(t=>e-t.at<Wf);let n=[];for(let r of this.impacts){let i=(e-r.at)/Wf,a=1-(1-i)*(1-i);n.push(r.x,r.y,Math.max(r.reach,t)*a,1-i)}return n}gather(e){this.to=e}marching(){return this.roads.size>0||this.to!==null||this.march.count>0}takeDirty(){let e=this.dirtyAll?{x0:0,y0:0,x1:this.cw-1,y1:this.ch-1}:this.dirty;return this.dirtyAll=!1,this.dirty=null,e}clock(e){let t=Math.min(1,Math.max(0,(e-this.lastTickAt)/this.tickMs));return Math.max(0,this.lastTick)+t}mineAlpha(e){return this.fast?Math.min(1,Math.max(0,this.clock(e)-this.fastTick)):this.alpha(e)}onTick(e,t){if(e!==this.lastTick){if(this.roads.size>0&&this.roadsTick<e&&this.easeRoads(e,[]),this.lastTick>=0&&e===this.lastTick+1){let e=t-this.lastTickAt;e>0&&e<1e3&&(this.tickMs=this.tickMs*.8+e*.2)}this.lastTick=e,this.lastTickAt=t}}alpha(e){if(this.stepTick<0)return 1;let t=Math.min(1,Math.max(0,(e-this.lastTickAt)/this.tickMs)),n=(this.lastTick+t-this.stepTick)/this.stepTicks;return Math.min(1,Math.max(0,n))}setFocus(e,t,n){this.mine=e,t!==this.focusOn&&(this.focusFrom=this.focus(n),this.focusOn=t,this.focusAt=n)}focus(e){let t=Math.min(1,Math.max(0,(e-this.focusAt)/160)),n=t*t*(3-2*t),r=+!!this.focusOn;return this.focusFrom+(r-this.focusFrom)*n}texels(){return this.texelData}darkness(e,t,n){let r=(e,t)=>e+(t-e)*n;return this.ownerA[e]===t?r(this.prevA[e],this.nextA[e]):this.ownerB[e]===t?r(this.prevB[e],this.nextB[e]):0}};function Lf(e,t,n){let r=t%n,i=Math.floor(t/n);return e===null?{x0:r,y0:i,x1:r,y1:i}:(r<e.x0&&(e.x0=r),r>e.x1&&(e.x1=r),i<e.y0&&(e.y0=i),i>e.y1&&(e.y1=i),e)}var Rf=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],zf=.5,Bf=.6,Vf=.3,Hf=60,Uf=6,Wf=650,Gf=.4,Kf=`#version 300 es
precision highp float;
precision highp usampler2D;

// A soldier darkens its country's own colour, as the army at rest does: the
// same colour as it, by day and by night. What is dark already under it
// counts, so the two never add up to black. Only on my own land, but for
// those striking over the border.
//#shade

flat in vec2 vTile;
flat in float vShade;
flat in float vDust;
out vec4 fragColor;

void main() {
  ivec2 t = ivec2(floor(vTile));
  ivec2 size = textureSize(uTiles, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  uint owner = texelFetch(uTiles, t, 0).r & OWNER;
  if (owner != uMine && (vShade > 0.0 || owner == 0u)) discard;
  float dark = vDust > 0.0 ? DUST * vDust : min(MOST, DARK * abs(vShade));
  float there =
    uMax * shadeAt(t, owner) * (owner == uMine ? 1.0 : 0.8) * (1.0 - uFocus);
  float more = 1.0 - (1.0 - dark) / (1.0 - there);
  if (more <= 0.0) discard;
  fragColor = vec4(0.0, 0.0, 0.0, more);
}
`,qf=`#version 300 es
precision highp float;

// SovNation key G: a soldier (ArmyMarch.ts) an instance, a square on the
// map's own grid of pixels, with the dust it raises: two more behind it.
layout(location = 0) in vec4 aSoldier; // x, y (tiles), way (pixels a tick)
layout(location = 1) in float aShade; // under 0: strikes over the border

uniform mat3 uCamera;
uniform float uMan; // side of a soldier, in tiles

flat out vec2 vTile;
flat out float vShade;
flat out float vDust;

const vec2 CORNER[6] = vec2[6](
  vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(0.0, 1.0),
  vec2(1.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0)
);

void main() {
  // The dust first, the soldiers over it.
  int behind = 2 - gl_VertexID / 6;
  float pace = length(aSoldier.zw);
  vec2 way = pace > 0.0 ? aSoldier.zw / pace : vec2(0.0);
  vec2 at = aSoldier.xy / uMan - way * float(behind) * 1.3;
  at = floor(at) * uMan;
  vTile = at + 0.5 * uMan;
  vShade = aShade;
  vDust = behind == 0 ? 0.0 : clamp(pace * 1.5, 0.0, 1.0) / float(behind);
  vec2 corner = CORNER[gl_VertexID % 6];
  // None where it stands.
  if (behind > 0 && vDust < 0.1) corner = vec2(0.0);
  vec3 clip = uCamera * vec3(at + corner * uMan, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Jf=`// The shade of a country's army at rest, for the army-tint shaders: put in
// place of their //#shade line (ArmyTintPass).
uniform usampler2D uTiles; // R16UI, owner in the low bits
uniform usampler2D uField; // RGBA16UI: ownerA, prevA<<8|nextA, ownerB, prevB<<8|nextB
uniform float uAlpha;
uniform float uCell;
uniform float uMax;
uniform uint uMine;   // my smallID (0: none)
uniform float uFocus; // 0..1: after H, my army lights up
uniform float uMineAlpha; // uAlpha for my own cells (G moves them faster)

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
  return mix(prev, next, owner == uMine ? uMineAlpha : uAlpha);
}

float bayer4(ivec2 p) {
  int x = p.x & 3;
  int y = p.y & 3;
  int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
  return (float(m[y * 4 + x]) + 0.5) / 16.0;
}

// How dark (0..1.25, times uMax) \`owner\`'s troops make its tile \`t\`.
float shadeAt(ivec2 t, uint owner) {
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
  bool mine = uMine != 0u && owner == uMine;
  if (d <= 0.004) return 0.0;

  // Contrast: a country spread thin stays light, a packed army reads dark;
  // then 5 dithered steps.
  float g = smoothstep(mine ? 0.02 : 0.04, 0.7, d);
  return min(1.25, floor(g * 4.0 + bayer4(t)) / 4.0);
}
`,Yf=`#version 300 es
precision highp float;
precision highp usampler2D;

// SovNation living army: a country's troops darken its own colour where
// they stand. The engine's troop field (cells of CELL tiles) is blended
// between cells (no squares) and between two field steps (uAlpha follows
// game ticks, so a paused game stands still). Pixel-art finish: an ordered
// dither turns the darkness into a few steps of darker pixels, more of them
// where the mass is denser. Black at most uMax opaque over the colour: the
// country's own hue, at most that much darker, never black. Other
// countries' armies read a little lighter than mine; for a moment after H
// (uFocus), mine glows champagne and the others fade.
//
// The troops key G moves are drawn over it as soldiers (army-march); dust
// rises where they land (uRings).

//#shade

uniform float uBlock; // side of a pixel of dust, in tiles
uniform vec4 uRings[RINGS]; // x, y, radius (tiles), strength
uniform int uRingCount;

in vec2 vTile;
out vec4 fragColor;

// The dust running out over pixel \`t\` (0..1).
float dustAt(vec2 t) {
  float light = 0.0;
  for (int i = 0; i < uRingCount; i++) {
    vec4 r = uRings[i];
    float d = abs(distance(t, r.xy) - r.z);
    float w = max(1.5 * uBlock, r.z * 0.16);
    light = max(light, r.w * (1.0 - smoothstep(0.0, w, d)));
  }
  return light;
}

const vec3 DUST = vec3(0.86, 0.8, 0.68);

void main() {
  ivec2 t = ivec2(floor(vTile));
  ivec2 size = textureSize(uTiles, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  uint owner = texelFetch(uTiles, t, 0).r & OWNER;
  if (owner == 0u) discard;

  if (uRingCount > 0) {
    vec2 block = floor(vec2(t) / uBlock);
    float dust = 0.7 * dustAt((block + 0.5) * uBlock);
    if (dust > bayer4(ivec2(block))) {
      fragColor = vec4(DUST, 0.4);
      return;
    }
  }

  float q = shadeAt(t, owner);

  if (q <= 0.0) discard;
  if (uMine != 0u && owner == uMine) {
    // Champagne light over my army while G is held, dark otherwise.
    vec3 lit = vec3(0.95, 0.86, 0.62);
    fragColor = vec4(lit * uFocus, uMax * q * (1.0 + 0.4 * uFocus));
    return;
  }
  fragColor = vec4(0.0, 0.0, 0.0, uMax * q * (0.8 - 0.5 * uFocus));
}
`,Xf=`#version 300 es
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
`,Zf=3,Qf=36;function $f(e){return{x0:0,y0:0,x1:e.cw-1,y1:e.ch-1}}var ep=.45,tp=.16,np=.54,rp=[`uTiles`,`uField`,`uAlpha`,`uCell`,`uMax`,`uMine`,`uFocus`,`uMineAlpha`];function ip(e,t){let n={};for(let r of rp)n[r]=e.getUniformLocation(t,r);return n}var ap=e=>e.replace(`//#shade`,()=>Jf),op=class{constructor(e,t,n,r){this.gl=e,this.tileTex=t,this.mapW=n,this.mapH=r,this.fieldTex=null,this.state=null,this.uploaded=-1,this.ringData=new Float32Array(16),this.program=L(e,Xf,N(ap(Yf),{OWNER_MASK:M.OWNER_MASK,RINGS:4}),`ArmyTintPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.shade=ip(e,this.program),this.uBlock=e.getUniformLocation(this.program,`uBlock`),this.uRings=e.getUniformLocation(this.program,`uRings`),this.uRingCount=e.getUniformLocation(this.program,`uRingCount`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.march=L(e,qf,N(ap(Kf),{OWNER_MASK:M.OWNER_MASK,DARK:ep,DUST:tp,MOST:np}),`ArmyMarch`),this.mCamera=e.getUniformLocation(this.march,`uCamera`),this.mMan=e.getUniformLocation(this.march,`uMan`),this.mShade=ip(e,this.march),this.marchVao=e.createVertexArray(),e.bindVertexArray(this.marchVao),this.marchBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.marchBuf),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,20,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,1,e.FLOAT,!1,20,16),e.vertexAttribDivisor(1,1),e.bindVertexArray(null)}setState(e){this.state=e,this.uploaded=-1}upload(){let e=this.state;if(e===null||e.version===this.uploaded)return;let t=this.gl;if(this.fieldTex===null)this.fieldTex=P(t,{width:e.cw,height:e.ch,internalFormat:t.RGBA16UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_SHORT,data:e.texels(),filter:t.NEAREST}),e.takeDirty();else{let n=e.takeDirty(),r=this.uploaded<0?$f(e):n;r!==null&&(t.bindTexture(t.TEXTURE_2D,this.fieldTex),this.send(r,e.cw,t.RGBA_INTEGER,t.UNSIGNED_SHORT,e.texels()))}this.uploaded=e.version}send(e,t,n,r,i){let a=this.gl;a.pixelStorei(a.UNPACK_ROW_LENGTH,t),a.pixelStorei(a.UNPACK_SKIP_PIXELS,e.x0),a.pixelStorei(a.UNPACK_SKIP_ROWS,e.y0),a.texSubImage2D(a.TEXTURE_2D,0,e.x0,e.y0,e.x1-e.x0+1,e.y1-e.y0+1,n,r,i),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0)}draw(e,t,n){let r=this.state;if(r===null||r.version===0||(this.upload(),this.fieldTex===null))return;let i=this.gl;i.useProgram(this.program),i.uniformMatrix3fv(this.uCamera,!1,e),i.uniform2f(this.uMapSize,this.mapW,this.mapH),this.setShade(this.shade,r,n);let a=r.marching(),o=t*Ve()/Ie();a&&r.walk(n,o),i.uniform1f(this.uBlock,Math.max(1,Math.ceil(Zf/Math.max(.01,t))));let s=r.rings(n,Qf/Math.max(.01,t));i.uniform1i(this.uRingCount,s.length/4),s.length>0&&(this.ringData.set(s),i.uniform4fv(this.uRings,this.ringData)),i.bindVertexArray(this.vao),i.drawArrays(i.TRIANGLES,0,6),a&&this.drawMarch(e,n),i.activeTexture(i.TEXTURE0),i.bindVertexArray(null)}setShade(e,t,n){let r=this.gl;r.uniform1f(e.uAlpha,t.alpha(n)),r.uniform1f(e.uCell,t.cell),r.uniform1f(e.uMax,Gf),r.uniform1ui(e.uMine,t.mine),r.uniform1f(e.uFocus,t.focus(n)),r.uniform1f(e.uMineAlpha,t.mineAlpha(n)),r.uniform1i(e.uTiles,0),r.uniform1i(e.uField,1),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.tileTex),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,this.fieldTex)}drawMarch(e,t){let n=this.state,r=n.march;if(r.seen===0)return;let i=this.gl;i.useProgram(this.march),i.uniformMatrix3fv(this.mCamera,!1,e),i.uniform1f(this.mMan,r.man),this.setShade(this.mShade,n,t),i.bindVertexArray(this.marchVao),i.bindBuffer(i.ARRAY_BUFFER,this.marchBuf),i.bufferData(i.ARRAY_BUFFER,r.data.subarray(0,r.seen*5),i.STREAM_DRAW),i.drawArraysInstanced(i.TRIANGLES,0,18,r.seen)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.quad),this.fieldTex!==null&&this.gl.deleteTexture(this.fieldTex),this.gl.deleteProgram(this.march),this.gl.deleteVertexArray(this.marchVao),this.gl.deleteBuffer(this.marchBuf)}},sp=`#version 300 es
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
`,cp=`#version 300 es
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
`,lp=3,up=lp*4;function dp(e,t){let n=wi(t.unitInfo(e.unitType).maxHealth??1,e.veterancy,t.warshipVeterancyHealthBonus());return Math.min(1,(e.health??n)/n)}var fp=class{constructor(e,t,n,r){this.config=r,this.maxBars=2048,this.healthCount=0,this.progressCount=0,this.veterancyCount=0,this.gl=e,this.settings=n,this.mapW=t.mapWidth,this.program=L(e,cp,sp,`BarPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uBarSize=e.getUniformLocation(this.program,`uBarSize`),this.uBarOffset=e.getUniformLocation(this.program,`uBarOffset`),this.uBorderWidth=e.getUniformLocation(this.program,`uBorderWidth`),this.uThresholds=e.getUniformLocation(this.program,`uThresholds`),this.uColorRed=e.getUniformLocation(this.program,`uColorRed`),this.uColorOrange=e.getUniformLocation(this.program,`uColorOrange`),this.uColorYellow=e.getUniformLocation(this.program,`uColorYellow`),this.uColorGreen=e.getUniformLocation(this.program,`uColorGreen`),this.uSolid=e.getUniformLocation(this.program,`uSolid`),this.uSolidColor=e.getUniformLocation(this.program,`uSolidColor`),this.uPipStride=e.getUniformLocation(this.program,`uPipStride`),this.healthData=new Float32Array(this.maxBars*lp),this.progressData=new Float32Array(this.maxBars*lp),this.veterancyData=new Float32Array(this.maxBars*lp),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instanceBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf),e.bufferData(e.ARRAY_BUFFER,this.maxBars*up,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,up,0),e.vertexAttribDivisor(1,1),e.bindVertexArray(null)}updateBars(e,t,n){this.healthCount=0,this.progressCount=0,this.veterancyCount=0;for(let t of e.values()){if(t.health===null||t.health<=0)continue;let e=dp(t,this.config);e<1&&this.pushHealth(t,e),t.veterancy>0&&this.pushVeterancy(t)}for(let e of t.values()){if(!e.isActive)continue;let t=this.computeStructureProgress(e,n);t!==null&&this.pushProgress(e,t)}}draw(e){if(this.healthCount===0&&this.progressCount===0&&this.veterancyCount===0)return;let t=this.gl,n=this.settings.bar;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1f(this.uSolid,0),t.uniform1f(this.uBorderWidth,n.borderWidth),t.uniform3f(this.uThresholds,n.threshold1,n.threshold2,n.threshold3),t.uniform3f(this.uColorRed,n.colorRedR,n.colorRedG,n.colorRedB),t.uniform3f(this.uColorOrange,n.colorOrangeR,n.colorOrangeG,n.colorOrangeB),t.uniform3f(this.uColorYellow,n.colorYellowR,n.colorYellowG,n.colorYellowB),t.uniform3f(this.uColorGreen,n.colorGreenR,n.colorGreenG,n.colorGreenB),t.bindVertexArray(this.vao),this.healthCount>0&&(t.uniform2f(this.uBarSize,n.healthBarW,n.healthBarH),t.uniform2f(this.uBarOffset,-n.healthBarW/2,n.healthBarOffsetY),t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.healthData.subarray(0,this.healthCount*lp)),t.drawArraysInstanced(t.TRIANGLES,0,6,this.healthCount)),this.progressCount>0&&(t.uniform2f(this.uBarSize,n.progressBarW,n.progressBarH),t.uniform2f(this.uBarOffset,-n.progressBarW/2,n.progressBarOffsetY),t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.progressData.subarray(0,this.progressCount*lp)),t.drawArraysInstanced(t.TRIANGLES,0,6,this.progressCount)),this.veterancyCount>0&&(t.uniform1f(this.uSolid,1),t.uniform3f(this.uSolidColor,n.veterancyR,n.veterancyG,n.veterancyB),t.uniform1f(this.uPipStride,n.veterancyPipH+n.veterancyPipGap),t.uniform2f(this.uBarSize,n.veterancyPipW,n.veterancyPipH),t.uniform2f(this.uBarOffset,n.veterancyPipOffsetX,n.veterancyPipOffsetY),t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.veterancyData.subarray(0,this.veterancyCount*lp)),t.drawArraysInstanced(t.TRIANGLES,0,6,this.veterancyCount)),t.bindVertexArray(null)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteBuffer(this.instanceBuf),this.gl.deleteVertexArray(this.vao)}pushHealth(e,t){if(this.healthCount>=this.maxBars)return;let n=this.healthCount*lp;this.healthData[n]=e.pos%this.mapW,this.healthData[n+1]=(e.pos-this.healthData[n])/this.mapW,this.healthData[n+2]=t,this.healthCount++}pushVeterancy(e){let t=e.pos%this.mapW,n=(e.pos-t)/this.mapW;for(let r=0;r<e.veterancy;r++){if(this.veterancyCount>=this.maxBars)return;let e=this.veterancyCount*lp;this.veterancyData[e]=t,this.veterancyData[e+1]=n,this.veterancyData[e+2]=r,this.veterancyCount++}}pushProgress(e,t){if(this.progressCount>=this.maxBars)return;let n=this.progressCount*lp,r=e.pos%this.mapW;this.progressData[n]=r,this.progressData[n+1]=(e.pos-r)/this.mapW,this.progressData[n+2]=t,this.progressCount++}computeStructureProgress(e,t){if(e.markedForDeletion!==!1){let n=e.markedForDeletion-t;return Math.max(0,Math.min(1,n/this.config.deletionMarkDuration()))}if(e.underConstruction&&e.constructionStartTick!==null){let n=this.config.unitInfo(e.unitType).constructionDuration??50,r=t-e.constructionStartTick;return Math.min(1,Math.max(0,r/n))}if(e.unitType===`Missile Silo`||e.unitType===`SAM Launcher`){let n=this.missileReadiness(e,t);if(n<1)return n}return null}missileReadiness(e,t){let n=e.level,r=e.missileTimerQueue.length;if(r===0)return 1;let i=n-r,a=e.unitType===`SAM Launcher`?this.config.SAMCooldown():this.config.SiloCooldown(),o=i/n;for(let r of e.missileTimerQueue){let e=t-r;o+=e/a/n}return Math.max(0,Math.min(1,o))}},pp=`#version 300 es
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
`,mp=`#version 300 es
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
`,hp=2,gp=4096,_p=class{constructor(e,t,n,r,i,a,o){this.highlightOwner=0,this.patchCount=0,this.patchCapacity=gp,this.gpuCapacityBytes=0,this.gl=e,this.mapW=t,this.mapH=n,this.settings=o,this.tileTex=i,this.relationTex=a,this.program=L(e,mp,N(pp,{...M}),`BorderScatterPass`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uHighlightOwner=e.getUniformLocation(this.program,`uHighlightOwner`),this.uHighlightThicken=e.getUniformLocation(this.program,`uHighlightThicken`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uRelationTex`),1),this.fbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.vbo=e.createBuffer(),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,hp*4,0),e.bindVertexArray(null),this.patchData=new Float32Array(gp*hp)}push(e,t){this.patchCount>=this.patchCapacity&&this.grow();let n=this.patchCount*hp;this.patchData[n]=e,this.patchData[n+1]=t,this.patchCount++}pushWithNeighbors(e,t,n,r){if(!(this.highlightOwner!==0&&(n===this.highlightOwner||r===this.highlightOwner))){this.push(e,t),e>0&&this.push(e-1,t),e<this.mapW-1&&this.push(e+1,t),t>0&&this.push(e,t-1),t<this.mapH-1&&this.push(e,t+1);return}let i=Math.max(1,Math.floor(this.settings.mapOverlay.highlightThicken)),a=Math.max(0,e-i),o=Math.min(this.mapW-1,e+i),s=Math.max(0,t-i),c=Math.min(this.mapH-1,t+i);for(let e=s;e<=c;e++)for(let t=a;t<=o;t++)this.push(t,e)}get count(){return this.patchCount}clear(){this.patchCount=0}setHighlightOwner(e){this.highlightOwner=e}flush(){if(this.patchCount===0)return;let e=this.gl,t=this.patchCount*hp,n=t*4,r=this.patchData.subarray(0,t);e.bindBuffer(e.ARRAY_BUFFER,this.vbo),n>this.gpuCapacityBytes?(e.bufferData(e.ARRAY_BUFFER,r,e.STREAM_DRAW),this.gpuCapacityBytes=n):e.bufferSubData(e.ARRAY_BUFFER,0,r);let i=this.settings.mapOverlay;e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.BLEND),e.useProgram(this.program),e.uniform2f(this.uMapSize,this.mapW,this.mapH),e.uniform1ui(this.uHighlightOwner,this.highlightOwner),e.uniform1i(this.uHighlightThicken,Math.floor(i.highlightThicken)),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.tileTex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.relationTex),e.bindVertexArray(this.vao),e.drawArrays(e.POINTS,0,this.patchCount),e.bindFramebuffer(e.FRAMEBUFFER,null),this.patchCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteFramebuffer(this.fbo),e.deleteBuffer(this.vbo),e.deleteVertexArray(this.vao)}grow(){let e=this.patchCapacity*2,t=new Float32Array(e*hp);t.set(this.patchData),this.patchData=t,this.patchCapacity=e}},vp=1024,yp=class{constructor(e,t,n,r,i){this.highlightOwner=0,this.globalDirty=!0,this.gl=e,this.settings=i,this.mapW=t,this.mapH=n,this.program=L(e,Ge,N(pp,{...M}),`BorderComputePass`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uHighlightOwner=e.getUniformLocation(this.program,`uHighlightOwner`),this.uHighlightThicken=e.getUniformLocation(this.program,`uHighlightThicken`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uRelationTex`),1),this.relationTex=P(e,{width:vp,height:vp,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.borderTex=P(e,{width:t,height:n,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.borderFbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.borderFbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.borderTex,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.vao=Ne(e),this._tileTex=r,this.scatter=new _p(e,t,n,this.borderTex,r,this.relationTex,i)}setHighlightOwner(e){if(e===this.highlightOwner)return;this.highlightOwner=e;let t=this.mapW*this.mapH>4e7;this.scatter.setHighlightOwner(t?0:e),t||(this.globalDirty=!0)}updateRelations(e,t){let n=this.gl,r=Math.min(t,vp);n.bindTexture(n.TEXTURE_2D,this.relationTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,r,r,n.RED_INTEGER,n.UNSIGNED_BYTE,e),this.globalDirty=!0}markGlobalDirty(){this.globalDirty=!0}patchTile(e,t,n,r){if(this.globalDirty)return;let i=Math.min(32768,Math.max(2048,Math.floor(this.mapW*this.mapH/1e3)));if(this.scatter.count>i){this.globalDirty=!0,this.scatter.clear();return}this.scatter.pushWithNeighbors(e,t,n,r)}getBorderTex(){return this.borderTex}draw(){if(this.globalDirty){this.globalDirty=!1,this.scatter.clear();let e=this.gl,t=this.settings.mapOverlay;e.bindFramebuffer(e.FRAMEBUFFER,this.borderFbo),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.BLEND),e.useProgram(this.program),e.uniform2f(this.uMapSize,this.mapW,this.mapH);let n=this.mapW*this.mapH>4e7;e.uniform1ui(this.uHighlightOwner,n?0:this.highlightOwner),e.uniform1i(this.uHighlightThicken,Math.floor(t.highlightThicken)),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tileTex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.relationTex),e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLES,0,6),e.bindFramebuffer(e.FRAMEBUFFER,null)}else this.scatter.count>0&&this.scatter.flush()}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.borderTex),e.deleteTexture(this.relationTex),e.deleteFramebuffer(this.borderFbo),this.scatter.dispose()}},bp=`#version 300 es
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
`,xp=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
uniform mat3 uCamera;
out vec2 vWorldPos;
void main() {
  vec3 clip = uCamera * vec3(aPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vWorldPos = aPos;
}
`,Sp=class{constructor(e,t,n,r,i,a,o){this.defenseCoverageTex=null,this.affiliationTex=null,this.altView=!1,this.highlightOwner=0,this.gl=e,this.settings=o,this.mapW=t,this.mapH=n,this.tileTex=r,this.paletteTex=i,this.borderTex=a,this.program=L(e,xp,N(bp,{PALETTE_SIZE:be(),...M}),`BorderStampPass`),this.uCam=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uHighlightBrighten=e.getUniformLocation(this.program,`uHighlightBrighten`),this.uDefenseCheckerDarken=e.getUniformLocation(this.program,`uDefenseCheckerDarken`),this.uEmbargoTintRatio=e.getUniformLocation(this.program,`uEmbargoTintRatio`),this.uFriendlyTintRatio=e.getUniformLocation(this.program,`uFriendlyTintRatio`),this.uEmbargoTint=e.getUniformLocation(this.program,`uEmbargoTint`),this.uFriendlyTint=e.getUniformLocation(this.program,`uFriendlyTint`),this.uAltView=e.getUniformLocation(this.program,`uAltView`),this.uHighlightOwner=e.getUniformLocation(this.program,`uHighlightOwner`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),1),e.uniform1i(e.getUniformLocation(this.program,`uBorderTex`),2),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),3),e.uniform1i(e.getUniformLocation(this.program,`uDefenseCoverageTex`),4),this.vao=ze(e,t,n)}setAltView(e){this.altView=e}setAffiliationTex(e){this.affiliationTex=e}setDefenseCoverageTex(e){this.defenseCoverageTex=e}setHighlightOwner(e){this.highlightOwner=e}draw(e){let t=this.gl,n=this.settings.mapOverlay;t.useProgram(this.program),t.uniformMatrix3fv(this.uCam,!1,e),t.uniform2f(this.uMapSize,this.mapW,this.mapH),t.uniform1ui(this.uHighlightOwner,this.highlightOwner),t.uniform1f(this.uHighlightBrighten,n.highlightBrighten),t.uniform1f(this.uDefenseCheckerDarken,n.defenseCheckerDarken),t.uniform1f(this.uEmbargoTintRatio,n.embargoTintRatio),t.uniform1f(this.uFriendlyTintRatio,n.friendlyTintRatio),t.uniform3f(this.uEmbargoTint,n.embargoTintR,n.embargoTintG,n.embargoTintB),t.uniform3f(this.uFriendlyTint,n.friendlyTintR,n.friendlyTintG,n.friendlyTintB),t.uniform1i(this.uAltView,+!!this.altView),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tileTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.paletteTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.borderTex),this.affiliationTex&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.affiliationTex)),this.defenseCoverageTex&&(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.defenseCoverageTex)),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},Cp=`#version 300 es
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
`,wp=`#version 300 es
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
`,Tp=0,Ep=1,Dp=2;function Op(e,t){let n=Math.max(1,t);switch(e){case`City`:return{kind:Tp,radius:Math.min(18,7+n*2)};case`Port`:case`Factory`:return{kind:Tp,radius:Math.min(12,6+n)};case`Farm`:return{kind:Ep,radius:Math.min(16,7+n*2)};case`Grain Fields`:case`Plantation`:return{kind:Ep,radius:9};case`Airport`:return{kind:Dp,radius:12};default:return null}}var kp=6,Ap=-1e7,jp=class{constructor(e,t){this.gl=e,this.tileTex=t,this.data=new Float32Array,this.count=0,this.born=new Map,this.synced=!1,this.t0=performance.now(),this.program=L(e,wp,N(Cp,{OWNER_MASK:M.OWNER_MASK}),`BuiltLandPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTiles=e.getUniformLocation(this.program,`uTiles`),this.uNow=e.getUniformLocation(this.program,`uNow`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,kp*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,kp*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}now(){return performance.now()-this.t0}update(e,t){let n=this.now(),r=[],i=new Set;for(let a of e.values()){if(!a.isActive)continue;let e=Op(a.unitType,a.level);if(e===null)continue;i.add(a.id);let o=this.born.get(a.id);o===void 0&&(o=this.synced?n:Ap,this.born.set(a.id,o));let s=a.pos%t,c=(a.pos-s)/t;r.push(s,c,e.radius,e.kind,a.ownerID,o)}for(let e of this.born.keys())i.has(e)||this.born.delete(e);this.synced=!0,this.count=r.length/kp,this.data.length<r.length&&(this.data=new Float32Array(Math.max(r.length,this.data.length*2))),this.data.set(r);let a=this.gl;a.bindBuffer(a.ARRAY_BUFFER,this.instBuf),a.bufferData(a.ARRAY_BUFFER,this.data.subarray(0,r.length),a.DYNAMIC_DRAW)}draw(e){if(this.count===0)return;let t=this.gl;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1f(this.uNow,this.now()),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tileTex),t.uniform1i(this.uTiles,0),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,6,this.count),t.bindVertexArray(null)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao),this.gl.deleteBuffer(this.instBuf)}},Mp=`#version 300 es
precision highp float;

// SovNation coastal battery: the edge of its zone, a faint dashed ring in the
// owner's tone.

uniform vec3 uBattery; // x, y, radius in tiles
uniform vec3 uColor;   // owner's tone

in vec2 vTile;
out vec4 fragColor;

void main() {
  float ring = abs(distance(vTile, uBattery.xy + 0.5) - uBattery.z);
  if (ring >= RING_HALF_WIDTH) discard;
  float ang = atan(vTile.y - uBattery.y, vTile.x - uBattery.x);
  if (fract(ang * uBattery.z / 6.2832 / 3.0) < 0.5) discard;
  fragColor = vec4(mix(uColor, vec3(0.95, 0.9, 0.8), 0.4), 0.45);
}
`,Np=`#version 300 es
precision highp float;

// A strip of RING_SEGMENTS straight pieces, a little wider than the ring: the
// fragment shader finds its exact edges.

uniform mat3 uCamera;
uniform vec3 uBattery; // x, y, radius in tiles

out vec2 vTile;

const float PI = 3.14159265;
const float HALF_WIDTH = RING_HALF_WIDTH + 0.25;

void main() {
  float angle = float(gl_VertexID / 2) * 2.0 * PI / float(RING_SEGMENTS);
  // The outer corners stand a little further out, for the pieces' middles to
  // clear the circle too.
  float r = (gl_VertexID & 1) == 0
    ? uBattery.z - HALF_WIDTH
    : (uBattery.z + HALF_WIDTH) / cos(PI / float(RING_SEGMENTS));
  vTile = uBattery.xy + 0.5 + r * vec2(cos(angle), sin(angle));
  vec3 clip = uCamera * vec3(vTile, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Pp=`#version 300 es
precision highp float;
precision highp usampler2D;

// SovNation coastal battery: the rampart along its owner's shore inside the
// battery's zone, drawn as a stone wall with a lit top, a shaded face toward
// the sea and crenels.

uniform sampler2D uTerrain; // RGBA8, alpha = kind/height tag
uniform sampler2D uRelief;  // RG8, green = land near a shore (relief.frag.glsl)
uniform usampler2D uTiles;  // R16UI, owner in the low bits
uniform vec3 uBattery;      // x, y, radius in tiles
uniform uint uOwner;        // small id of the battery's owner
uniform vec3 uColor;        // owner's tone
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

  vec4 outColor = vec4(0.0);
  // Most of these squares is still sea or inland: one look tells it.
  bool shore = d <= uBattery.z && texelFetch(uRelief, t, 0).g > 0.5;
  if (shore && mineAt(t)) {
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
`,Fp=`#version 300 es
precision highp float;

// One square of SHORE_SQUARE tiles per instance, over the battery's zone. The
// ones with no shore, or out of the zone, fold up to nothing.

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec3 uBattery;          // x, y, radius in tiles
uniform ivec3 uGrid;            // first square, squares per row
uniform sampler2D uShoreSquares; // shore-squares.frag.glsl

out vec2 vTile;

void main() {
  ivec2 square = uGrid.xy + ivec2(gl_InstanceID % uGrid.z, gl_InstanceID / uGrid.z);
  vec2 lo = vec2(square * SHORE_SQUARE);
  vec2 hi = lo + float(SHORE_SQUARE);
  vTile = mix(lo, hi, aPos);
  vec2 nearest = clamp(uBattery.xy + 0.5, lo, hi);
  bool inZone = distance(nearest, uBattery.xy + 0.5) <= uBattery.z + 1.0;
  if (!inZone || texelFetch(uShoreSquares, square, 0).r < 0.5) {
    gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  vec3 clip = uCamera * vec3(vTile, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Ip={RING_SEGMENTS:96,RING_HALF_WIDTH:.35};function Lp(e,t,n){let r=t=>Math.max(0,Math.floor((t-e.radius)/16)),i=(t,n)=>Math.floor(Math.min(n-1,t+e.radius+1)/16),a=r(e.x),o=r(e.y);return{x:a,y:o,cols:i(e.x,t)-a+1,rows:i(e.y,n)-o+1}}function Rp(e,t){let n=e.radius+2,r=t[0]*e.x+t[6],i=t[4]*e.y+t[7];return Math.abs(r)<=1+n*Math.abs(t[0])&&Math.abs(i)<=1+n*Math.abs(t[4])}var zp=class{constructor(e,t,n,r,i){this.gl=e,this.terrain=t,this.tileTex=n,this.mapW=r,this.mapH=i,this.batteries=[],this.firstSeen=new Map,this.u={},this.ring={},this.program=L(e,N(Fp,{SHORE_SQUARE:16}),N(Pp,{OWNER_MASK:M.OWNER_MASK}),`CoastalWallPass`);for(let t of[`uCamera`,`uBattery`,`uGrid`,`uTerrain`,`uTiles`,`uRelief`,`uShoreSquares`,`uOwner`,`uColor`,`uAge`])this.u[t]=e.getUniformLocation(this.program,t);this.ringProgram=L(e,N(Np,Ip),N(Mp,Ip),`CoastalWallPass.ring`);for(let t of[`uCamera`,`uBattery`,`uColor`])this.ring[t]=e.getUniformLocation(this.ringProgram,t);this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.ringVao=e.createVertexArray()}setBatteries(e){this.batteries=e;let t=performance.now(),n=new Set(e.map(e=>e.id));for(let n of e)this.firstSeen.has(n.id)||this.firstSeen.set(n.id,t);for(let e of this.firstSeen.keys())n.has(e)||this.firstSeen.delete(e)}draw(e){let t=this.batteries.filter(t=>Rp(t,e));if(t.length===0)return;let n=this.gl,r=performance.now();n.useProgram(this.ringProgram),n.uniformMatrix3fv(this.ring.uCamera,!1,e),n.useProgram(this.program),n.uniformMatrix3fv(this.u.uCamera,!1,e),[[this.u.uTerrain,this.terrain.texture()],[this.u.uTiles,this.tileTex],[this.u.uRelief,this.terrain.relief()],[this.u.uShoreSquares,this.terrain.shoreSquares()]].forEach(([e,t],r)=>{n.activeTexture(n.TEXTURE0+r),n.bindTexture(n.TEXTURE_2D,t),n.uniform1i(e,r)});for(let e of t)this.drawRing(e),this.drawWall(e,r);n.bindVertexArray(null),n.activeTexture(n.TEXTURE0)}drawRing(e){let t=this.gl;t.useProgram(this.ringProgram),t.uniform3f(this.ring.uBattery,e.x,e.y,e.radius),t.uniform3f(this.ring.uColor,e.color[0],e.color[1],e.color[2]),t.bindVertexArray(this.ringVao);let n=(Ip.RING_SEGMENTS+1)*2;t.drawArrays(t.TRIANGLE_STRIP,0,n)}drawWall(e,t){let n=this.gl,{x:r,y:i,cols:a,rows:o}=Lp(e,this.mapW,this.mapH),s=this.firstSeen.get(e.id)??t;n.useProgram(this.program),n.uniform3f(this.u.uBattery,e.x,e.y,e.radius),n.uniform3i(this.u.uGrid,r,i,a),n.uniform1ui(this.u.uOwner,e.owner),n.uniform3f(this.u.uColor,e.color[0],e.color[1],e.color[2]),n.uniform1f(this.u.uAge,(t-s)/1e3),n.bindVertexArray(this.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,a*o)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteProgram(this.ringProgram),this.gl.deleteVertexArray(this.vao),this.gl.deleteVertexArray(this.ringVao)}},Bp=`#version 300 es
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
`,Vp=10,Hp=50,Up=2,Wp=24,Gp=36,Kp=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ`,qp=class{constructor(e,t,n,r){this.gl=e,this.mapW=t,this.mapH=n,this.cellSize=Jp(t,n),this.settings=r,this.glyphTex=this.createGlyphAtlas(),this.program=L(e,Tt,Bp,`CoordinateGridPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uCellSize=e.getUniformLocation(this.program,`uCellSize`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uFontSize=e.getUniformLocation(this.program,`uFontSize`),this.uOpacity=e.getUniformLocation(this.program,`uOpacity`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uGlyphTex`),0),this.vao=ze(e,t,n)}draw(e,t){let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform2f(this.uMapSize,this.mapW,this.mapH),n.uniform1f(this.uCellSize,this.cellSize),n.uniform1f(this.uZoom,t),n.uniform1f(this.uFontSize,this.settings.altView.gridFontSize),n.uniform1f(this.uOpacity,this.settings.mapOverlay.coordinateGridOpacity),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.glyphTex),n.bindVertexArray(this.vao),n.drawArrays(n.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao),e.deleteTexture(this.glyphTex)}createGlyphAtlas(){let e=document.createElement(`canvas`);e.width=36*Wp,e.height=Gp;let t=e.getContext(`2d`);t.clearRect(0,0,e.width,e.height),t.strokeStyle=`black`,t.lineWidth=4,t.fillStyle=`white`,t.font=`bold ${Gp-8}px monospace`,t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<36;e++)t.strokeText(Kp[e],e*Wp+Wp/2,Gp/2),t.fillText(Kp[e],e*Wp+Wp/2,Gp/2);let n=this.gl,r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}};function Jp(e,t){let n=Math.min(e,t)/Vp,r=Math.max(1,Math.round(t/n)),i=Math.max(1,Math.round(e/n));if(i>Hp){let n=Math.floor(Hp*t/e);r=Math.max(Up,Math.min(r,n)),i=Hp}return Math.min(e/i,t/r)}var Yp=`#version 300 es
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
`,Xp=`#version 300 es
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
`,Zp=x(`atlases/status-atlas.png`),Qp=20,$p=new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),em=class{constructor(e){this.statusAtlasTex=null,this.disposed=!1,this.active=!1,this.centerX=0,this.centerY=0,this.canBuild=!1,this.blockedXTile=null,this.gl=e,this.program=L(e,Xp,Yp,`CrosshairPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uCenter=e.getUniformLocation(this.program,`uCenter`),this.uHalfSize=e.getUniformLocation(this.program,`uHalfSize`),this.uViewport=e.getUniformLocation(this.program,`uViewport`),this.uColor=e.getUniformLocation(this.program,`uColor`),this.uIsDiagonal=e.getUniformLocation(this.program,`uIsDiagonal`),this.uAlpha=e.getUniformLocation(this.program,`uAlpha`),this.uStatusAtlas=e.getUniformLocation(this.program,`uStatusAtlas`),this.uHasAtlas=e.getUniformLocation(this.program,`uHasAtlas`);let t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{if(!this.gl||this.disposed)return;let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),this.statusAtlasTex=n},t.src=Zp,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,$p,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}updateGhostPreview(e){e&&(e.ghostType===`Warship`||e.ghostType===`MIRV`)?(this.active=!0,this.centerX=e.tileX,this.centerY=e.tileY,this.canBuild=e.canBuild||e.canUpgrade):this.active=!1}triggerBlockedFlash(e,t){this.blockedXTile={x:e,y:t,startTime:Date.now(),duration:600}}draw(e){let t=this.gl,n=Date.now();if(this.blockedXTile){let r=n-this.blockedXTile.startTime;if(r<this.blockedXTile.duration){let n=r/this.blockedXTile.duration,i=1-(1-n)*(1-n),a=this.blockedXTile.y-i*2,o=Math.max(0,1-i*i);t.useProgram(this.program),this.statusAtlasTex?(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.statusAtlasTex),t.uniform1i(this.uStatusAtlas,1),t.uniform1f(this.uHasAtlas,1)):t.uniform1f(this.uHasAtlas,0),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uCenter,this.blockedXTile.x,a),t.uniform1f(this.uHalfSize,Qp*2.2),this.setViewport(),t.uniform3f(this.uColor,1,.05,.05),t.uniform1f(this.uIsDiagonal,1),t.uniform1f(this.uAlpha,o),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6)}else this.blockedXTile=null}this.active&&(t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uCenter,this.centerX,this.centerY),t.uniform1f(this.uHalfSize,Qp),this.setViewport(),t.uniform1f(this.uIsDiagonal,0),t.uniform1f(this.uAlpha,1),this.canBuild?t.uniform3f(this.uColor,.9,.15,.15):t.uniform3f(this.uColor,.4,.1,.1),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6))}setViewport(){let e=this.gl;e.uniform2f(this.uViewport,e.drawingBufferWidth/Ve(),e.drawingBufferHeight/Ve())}dispose(){this.disposed=!0;let e=this.gl;this.statusAtlasTex&&=(e.deleteTexture(this.statusAtlasTex),null),e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},tm=`#version 300 es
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
`,nm=`#version 300 es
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
`,rm=3,im=128,am=class{constructor(e,t,n,r,i){this.count=0,this.fullDirty=!0,this.dirtyList=[],this.gl=e,this.settings=i,this.mapW=t,this.mapH=n,this.tileTex=r,this.blocksX=Math.ceil(t/im),this.blocksY=Math.ceil(n/im),this.dirtyBlock=new Uint8Array(this.blocksX*this.blocksY),this.fullFallback=Math.floor(this.blocksX*this.blocksY/2),this.program=L(e,nm,N(tm,{OWNER_MASK:M.OWNER_MASK}),`DefenseCoveragePass`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uRange=e.getUniformLocation(this.program,`uRange`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),this.coverageTex=P(e,{width:t,height:n,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.fbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.coverageTex,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.quadBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quadBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW);let a=e.createBuffer();this.instanceBuf=new xe(e,a,256,rm),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.quadBuf),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,rm*4,0),e.vertexAttribDivisor(1,1),e.bindVertexArray(null)}updateDefensePosts(e){this.count=e.length,this.instanceBuf.ensureCapacity(e.length);let t=this.instanceBuf.float32;for(let n=0;n<e.length;n++){let r=e[n],i=n*rm;t[i]=r.x,t[i+1]=r.y,t[i+2]=r.ownerID}if(e.length>0){let t=this.gl;t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf.buffer),t.bufferSubData(t.ARRAY_BUFFER,0,this.instanceBuf.float32,0,e.length*rm)}this.fullDirty=!0}markTileDirty(e,t){let n=e/im|0,r=(t/im|0)*this.blocksX+n;this.dirtyBlock[r]===0&&(this.dirtyBlock[r]=1,this.dirtyList.push(r))}markDirty(){this.fullDirty=!0}getCoverageTex(){return this.coverageTex}draw(){if(!this.fullDirty&&this.dirtyList.length===0)return;if(this.count===0){if(this.fullDirty){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.SCISSOR_TEST),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),this.fullDirty=!1}for(let e of this.dirtyList)this.dirtyBlock[e]=0;this.dirtyList.length=0;return}let e=this.gl;if(e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.useProgram(this.program),e.uniform2f(this.uMapSize,this.mapW,this.mapH),e.uniform1f(this.uRange,this.settings.mapOverlay.defensePostRange),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.tileTex),e.bindVertexArray(this.vao),this.fullDirty||this.dirtyList.length>this.fullFallback)e.disable(e.SCISSOR_TEST),e.clear(e.COLOR_BUFFER_BIT),this.count>0&&e.drawArraysInstanced(e.TRIANGLES,0,6,this.count);else{e.enable(e.SCISSOR_TEST);for(let t of this.dirtyList){let n=t%this.blocksX*im,r=(t/this.blocksX|0)*im,i=Math.min(im,this.mapW-n),a=Math.min(im,this.mapH-r);e.scissor(n,r,i,a),e.clear(e.COLOR_BUFFER_BIT),this.count>0&&e.drawArraysInstanced(e.TRIANGLES,0,6,this.count)}e.disable(e.SCISSOR_TEST)}for(let e of this.dirtyList)this.dirtyBlock[e]=0;this.dirtyList.length=0,this.fullDirty=!1,e.bindFramebuffer(e.FRAMEBUFFER,null)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.coverageTex),e.deleteFramebuffer(this.fbo),e.deleteBuffer(this.quadBuf),e.deleteVertexArray(this.vao),this.instanceBuf.dispose()}},om=`#version 300 es
precision highp float;

// Colours step through a short ramp as the particle ages; it never fades
// smoothly. Premultiplied: alpha 0 with colour adds light.
flat in float vLife;
flat in float vRamp;
flat in vec3 vColor;
flat in float vSeed;
out vec4 fragColor;

#include_ramp

void main() {
  float t = vLife;
  vec3 c;
  float a = 1.0;
  float glow = 0.0; // 1 = adds light instead of covering
  if (vRamp < 0.5) {
    // Spark: white-hot, gold, orange, gone.
    c = fireStep(t * 0.72);
    glow = 0.65;
    a = t < 0.75 ? 1.0 : 0.6;
  } else if (vRamp < 1.5) {
    // Fire that turns to smoke.
    c = fireStep(0.12 + t);
    a = t < 0.7 ? 0.95 : 0.55;
  } else if (vRamp < 2.5) {
    // Smoke.
    c = smokeStep(vSeed * 0.5 + t * 0.6);
    a = t < 0.25 ? 0.6 : t < 0.6 ? 0.45 : 0.22;
  } else if (vRamp < 3.5) {
    // Dust off the ground.
    c = mix(vec3(0.86, 0.77, 0.62), vec3(0.6, 0.52, 0.47), step(0.5, t));
    a = t < 0.4 ? 0.65 : t < 0.75 ? 0.4 : 0.2;
  } else if (vRamp < 4.5) {
    // Foam and spray.
    c = t < 0.4 ? vec3(0.97, 0.98, 1.0) : vec3(0.74, 0.86, 0.95);
    a = t < 0.35 ? 0.85 : t < 0.7 ? 0.5 : 0.25;
  } else if (vRamp < 5.5) {
    // The country's colour, out of a white flash.
    c = t < 0.07 ? vec3(1.0, 0.98, 0.92) : mix(vColor, vec3(1.0), t < 0.45 ? 0.45 : 0.12);
    glow = 0.35;
    a = t < 0.6 ? 0.9 : 0.5;
  } else if (vRamp < 6.5) {
    // Champagne gold, twinkling.
    float beat = step(0.5, fract(vSeed * 7.0 + t * 5.0));
    c = mix(vec3(0.843, 0.706, 0.416), vec3(1.0, 0.96, 0.8), beat);
    glow = 0.3;
    a = t < 0.75 ? 1.0 : 0.5;
  } else if (vRamp < 7.5) {
    // Ground just taken: the conqueror's colour lights up, over the tile.
    c = mix(vColor, vec3(1.0), t < 0.15 ? 0.6 : 0.22);
    glow = 0.45;
    a = t < 0.3 ? 0.62 : t < 0.65 ? 0.4 : 0.18;
  } else {
    // Tracer: a shot across the border.
    c = vec3(1.0, 0.93, 0.68);
    glow = 0.8;
  }
  fragColor = vec4(c * a, a * (1.0 - glow));
}
`,sm=`#version 300 es
precision highp float;

// SovNation particles: sparks, embers, smoke, dust, foam, coins. Each one is
// a square of whole pixels whose whole flight is worked out here from its
// birth, so nothing is sent again after it is born.
layout(location = 0) in vec2 aCorner;  // 0..1
layout(location = 1) in vec4 aMove;    // x, y (tiles), vx, vy (tiles/s)
layout(location = 2) in vec4 aTime;    // birth (s), life (s), height (tiles), climb (tiles/s)
layout(location = 3) in vec4 aBody;    // size (tiles), drag (1/s), gravity (tiles/s2), ramp
layout(location = 4) in vec4 aColor;   // the country's colour, for the ramps that wear it

uniform mat3 uCamera;
uniform float uNow;    // s
uniform float uPixel;  // side of one drawn pixel, in tiles

flat out float vLife;  // 0 at birth, 1 at death
flat out float vRamp;
flat out vec3 vColor;
flat out float vSeed;

void main() {
  float age = uNow - aTime.x;
  float life = age / aTime.y;
  vLife = life;
  vRamp = aBody.w;
  vColor = aColor.rgb;
  vSeed = aColor.a;
  if (life < 0.0 || life >= 1.0) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0); // not born yet, or gone
    return;
  }
  float drag = aBody.y;
  float glide = drag > 0.001 ? (1.0 - exp(-drag * age)) / drag : age;
  float height = max(0.0, aTime.z + aTime.w * glide - 0.5 * aBody.z * age * age);
  vec2 at = aMove.xy + aMove.zw * glide - vec2(0.0, height);
  // Whole pixels only: position and size both sit on the pixel grid.
  float side = max(1.0, floor(aBody.x / uPixel + 0.5)) * uPixel;
  vec2 low = floor((at - side * 0.5) / uPixel + 0.5) * uPixel;
  vec3 clip = uCamera * vec3(low + aCorner * side, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,W=function(e){return e[e.Spark=0]=`Spark`,e[e.Fire=1]=`Fire`,e[e.Smoke=2]=`Smoke`,e[e.Dust=3]=`Dust`,e[e.Foam=4]=`Foam`,e[e.Country=5]=`Country`,e[e.Gold=6]=`Gold`,e[e.Ground=7]=`Ground`,e[e.Tracer=8]=`Tracer`,e}({}),cm=13,lm=cm*4,um=class{constructor(e,t,n){this.gl=e,this.capacity=t,this.nowS=n,this.next=0,this.sent=0,this.wrapped=!1,this.laps=0,this.lastDeath=-1/0,this.limit=t,this.program=L(e,sm,Dt(om),`ParticlePass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uNow=e.getUniformLocation(this.program,`uNow`),this.uPixel=e.getUniformLocation(this.program,`uPixel`),this.data=new Float32Array(t*cm),this.bytes=new Uint8Array(this.data.buffer),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.buf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.buf),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW);for(let t=0;t<3;t++)e.enableVertexAttribArray(1+t),e.vertexAttribPointer(1+t,4,e.FLOAT,!1,lm,t*16),e.vertexAttribDivisor(1+t,1);e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.UNSIGNED_BYTE,!0,lm,48),e.vertexAttribDivisor(4,1),e.bindVertexArray(null)}setLimit(e){let t=Math.max(0,Math.min(this.capacity,Math.floor(e)));t!==this.limit&&(this.limit=t,this.clear())}emit(e){if(this.limit===0)return;this.next>=this.limit&&(this.next=0,this.wrapped=!0,this.laps++);let t=this.next++,n=this.nowS()+(e.delay??0),r=this.data,i=t*cm;r[i++]=e.x,r[i++]=e.y,r[i++]=e.vx??0,r[i++]=e.vy??0,r[i++]=n,r[i++]=e.life,r[i++]=e.z??0,r[i++]=e.vz??0,r[i++]=e.size,r[i++]=e.drag??0,r[i++]=e.gravity??0,r[i++]=e.ramp;let a=i*4,o=e.color;this.bytes[a]=o?o[0]*255:255,this.bytes[a+1]=o?o[1]*255:255,this.bytes[a+2]=o?o[2]*255:255,this.bytes[a+3]=t*97&255,this.lastDeath=Math.max(this.lastDeath,n+e.life)}draw(e,t){let n=this.nowS();if(n>=this.lastDeath){(this.next!==0||this.wrapped)&&this.clear();return}let r=this.gl;this.upload(),r.useProgram(this.program),r.uniformMatrix3fv(this.uCamera,!1,e),r.uniform1f(this.uNow,n),r.uniform1f(this.uPixel,t),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.bindVertexArray(this.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,this.wrapped?this.limit:this.next),r.bindVertexArray(null),r.blendFunc(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA)}upload(){if(this.sent===this.next&&this.laps===0)return;let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.buf);let t=(t,n)=>{n<=t||e.bufferSubData(e.ARRAY_BUFFER,t*lm,this.data,t*cm,(n-t)*cm)};this.laps===0?t(this.sent,this.next):this.laps===1&&this.next<=this.sent?(t(this.sent,this.limit),t(0,this.next)):t(0,this.limit),this.sent=this.next,this.laps=0}get count(){return this.wrapped?this.limit:this.next}clear(){this.next=0,this.sent=0,this.laps=0,this.wrapped=!1,this.lastDeath=-1/0}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteBuffer(this.buf),e.deleteBuffer(this.quad),e.deleteVertexArray(this.vao)}},dm=`#version 300 es
precision highp float;

// SovNation blasts: every explosion in one hand. Whole pixels on the map's
// own grid, few colours, dithering instead of gradients, and nothing fades:
// it breaks up into pixels. Output is premultiplied (alpha 0 adds light).

uniform float uPixel; // side of one drawn pixel, in tiles
uniform float uDetail; // 0 on the lowest quality: no clouds of dust

in vec2 vWorld;
flat in vec2 vCenter;
flat in float vSize;
flat in float vSeed;
flat in float vKind;
flat in float vAge;
flat in float vLife;
flat in float vAngle;
flat in vec3 vTint;
out vec4 fragColor;

#include_ramp

const vec3 CREAM = vec3(1.0, 0.96, 0.86);
const vec3 WARM = vec3(1.0, 0.62, 0.28);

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

// 4x4 ordered dither, 0..1 (exclusive), fixed to the map's pixels.
float bayer(ivec2 p) {
  int x = p.x & 3, y = p.y & 3;
  int a = x ^ y;
  int v = ((a & 1) << 3) | ((y & 1) << 2) | ((a >> 1) << 1) | (y >> 1);
  return (float(v) + 0.5) / 16.0;
}

// Light laid over the map in a few flat bands.
vec4 light(vec3 c, float amount, float d) {
  float q = floor(amount * 5.0 + 0.25 + d * 0.5) / 5.0;
  return vec4(c * max(q, 0.0), 0.0);
}
vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }
vec4 solid(vec3 c, float a) { return vec4(c * a, a); }

// ---- 0: the ground under a bomb: flash, fire, wave. vTint.r: how much it
// lights the land around ----
vec4 ground(vec2 p, float d) {
  float t = vAge;
  float r = length(p);
  float big = noise(p * 3.2 + vSeed * 31.0);
  float fine = noise(p * 8.5 * max(1.0, vSize / 34.0) + vSeed * 57.0);
  float rough = big * 0.6 + fine * 0.4;
  vec4 o = vec4(0.0);

  // The land all around lights up, then sinks back.
  float glow = exp(-t * 1.5) * smoothstep(2.2, 0.1, r);
  o = light(WARM, glow * 0.95 * vTint.r, d);

  // The wave: a hard cream front, light then torn dust rolling behind it.
  float front = 1.95 * (1.0 - exp(-1.9 * t));
  float thin = max(0.07 * (1.0 - t * 0.35), uPixel / vSize);
  float behind = front - r;
  float worn = 1.0 - smoothstep(0.7, 2.1, t);
  if (behind > 0.0) {
    o += light(vec3(1.0, 0.8, 0.55), max(0.0, 1.0 - behind / 0.42) * worn * 0.55 * vTint.r, 0.5);
    float roll = noise(vec2(atan(p.y, p.x) * 5.0, (behind - t * 0.35) * 5.0 + vSeed * 20.0));
    if (uDetail > 0.5 && behind < 0.75 &&
        roll * 0.75 + fine * 0.35 + (d - 0.5) * 0.12 > 0.42 + behind * 0.75 + (1.0 - worn) * 0.6) {
      vec3 dust = fine > 0.55 ? vec3(0.9, 0.81, 0.68) : vec3(0.7, 0.6, 0.52);
      o = over(solid(dust, 0.72), o);
    }
  }
  if (abs(behind) < thin && worn * 1.2 > 0.25 + big * 0.6) {
    o = over(solid(CREAM, 0.95), o);
  }

  // The fire on the ground: a ragged ball that eats itself from holes.
  float ball = 0.98 * sqrt(clamp(t / 0.5, 0.0, 1.0));
  float cool = smoothstep(0.2, 2.3, t);
  float edge = ball * (0.72 + rough * 0.52);
  if (r < edge) {
    float in01 = r / max(edge, 0.01);
    float left = 1.0 - in01 * 0.45 - cool * 1.25 + (rough - 0.5) * 0.75 + (d - 0.5) * 0.1;
    if (left > 0.0) {
      float k = 0.8 - left * 0.8 + in01 * 0.12 + (d - 0.5) * 0.14;
      o = over(solid(fireStep(clamp(k, 0.0, 0.8)), 1.0), o);
    }
  }
  // The flash: white, short, no wider than the bomb's own reach.
  float white = (0.35 + t * 6.0) * (0.4 + 0.6 * vTint.r);
  if (t < 0.17 && r < white * (0.82 + d * 0.18)) {
    o = solid(r < white * 0.86 ? vec3(1.0, 0.995, 0.97) : fireStep(0.2), 1.0);
  }
  return o;
}

// A heap of puffs: nearest one wins; xy its normal, z how deep inside.
void puff(vec2 p, vec2 c, float r, inout vec3 best) {
  vec2 q = (p - c) / r;
  float m = 1.0 - dot(q, q);
  if (m > best.z) best = vec3(q, m);
}

vec4 cloud(vec2 p, float d) {
  float t = vAge;
  float up = 1.0 - exp(-0.95 * t);        // how far it has climbed
  float wide = 0.36 + 0.56 * (1.0 - exp(-0.75 * t));
  float top = 0.18 + 1.66 * up + t * 0.02;
  float pick = floor(vSeed * 97.0);
  // The whole of it boils: every edge is pushed about.
  vec2 boil = vec2(noise(p * 5.5 + vec2(vSeed * 40.0, -t * 0.9)),
                   noise(p * 5.5 + vec2(-t * 0.5, vSeed * 70.0))) - 0.5;
  vec2 b = p + boil * 0.17;
  vec3 best = vec3(0.0);

  // Cap: two crowns of puffs, the lower one wider and curling under.
  for (int i = 0; i < 9; i++) {
    float f = (float(i) - 4.0) / 4.0;
    float n = hash(vec2(float(i), pick));
    float bob = sin(t * 0.8 + n * 6.28) * 0.025;
    puff(b, vec2(f * wide * 0.98, top - wide * (0.1 + 0.1 * n) - f * f * wide * 0.12 + bob),
         wide * (0.27 + 0.1 * n) * (1.0 - 0.22 * f * f), best);
  }
  for (int i = 0; i < 7; i++) {
    float f = (float(i) - 3.0) / 3.0;
    float n = hash(vec2(float(i) + 11.0, pick));
    puff(b, vec2(f * wide * 0.66, top + wide * (0.2 + 0.1 * n) * (1.0 - f * f * 0.55)),
         wide * (0.3 + 0.12 * n), best);
  }
  float cap = best.z;

  // Stem, thick at the foot, with a collar half way up.
  float bodyY = clamp(b.y / max(top, 0.01), 0.0, 1.0);
  float stem = (0.12 + 0.2 * pow(1.0 - bodyY, 2.4) + 0.16 * pow(bodyY, 5.0)) *
               (0.55 + 0.45 * up);
  if (b.y > -0.02 && b.y < top && cap <= 0.0) {
    float q = b.x / stem;
    float m = 1.0 - q * q;
    if (m > best.z) best = vec3(q, 0.15 * sin(b.y * 26.0 - t * 3.0), m * 0.8);
  }
  float collar = top * 0.55;
  if (up > 0.45) {
    float cw = 0.3 * smoothstep(0.45, 0.85, up);
    for (int i = 0; i < 5; i++) {
      float f = (float(i) - 2.0) / 2.0;
      puff(b, vec2(f * cw, collar - f * f * 0.02), cw * 0.3 * (1.0 - 0.35 * abs(f)), best);
    }
  }
  // Skirt: dust rolling out along the ground, one low bank.
  float skirt = 0.35 + 0.8 * (1.0 - exp(-1.1 * t));
  for (int i = 0; i < 11; i++) {
    float f = (float(i) - 5.0) / 5.0;
    float n = hash(vec2(float(i) + 20.0, pick));
    puff(b, vec2(f * skirt, 0.02 - (1.0 - f * f) * 0.1 + n * 0.05),
         (0.1 + 0.09 * n) * (1.0 - 0.35 * f * f) * (0.7 + 0.5 * up), best);
  }
  if (best.z <= 0.02) return vec4(0.0);

  float grain = noise(p * 13.0 * max(1.0, vSize / 30.0) + vec2(vSeed * 40.0, -t * 1.2)) - 0.5;
  float lit = 0.52 - best.x * 0.3 + best.y * 0.42 + best.z * 0.16;
  float shade = clamp(lit + grain * 0.5 + (d - 0.5) * 0.16, 0.0, 1.0);
  // Fire from below: the underside and the stem stay hot longest.
  float under = clamp(0.45 - best.y * 0.6, 0.0, 1.0);
  float heat = 1.0 - smoothstep(0.35, 3.2 + under * 3.0, t + (1.0 - under) * 0.7);
  vec3 c;
  if (heat + grain * 0.35 > 0.2 + shade * 0.32 + (d - 0.5) * 0.12) {
    c = fireStep(clamp((1.0 - heat) * 0.62 + (1.0 - shade) * 0.42, 0.0, 0.8));
  } else {
    c = smokeStep(1.0 - shade);
  }
  // It is torn away from the thin parts in, foot first.
  float gone = smoothstep(0.5, 1.0, vLife) * 1.5;
  float holds = best.z * 0.55 + (grain + 0.5) * 0.55 + bodyY * 0.25 + d * 0.12;
  if (gone > holds) return vec4(0.0);
  return solid(c, vLife > 0.55 ? 0.88 : 1.0);
}

// ---- 2: a ship, a plane, a building, a shell ----
vec4 burst(vec2 p, float d) {
  float k = vLife;
  float r = length(p);
  vec2 q = p - vec2(0.0, k * 0.45); // the smoke climbs
  float rq = length(q);
  float n = noise(q * 3.6 + vSeed * 50.0) - 0.5;
  vec4 o = light(WARM, (1.0 - smoothstep(0.0, 0.4, k)) * smoothstep(1.45, 0.2, r) * 0.8, d);
  float ring = 0.3 + 1.05 * sqrt(k);
  if (k < 0.4 && abs(r - ring) < max(0.05, uPixel / vSize) && d > k * 2.2) {
    o = over(solid(CREAM, 0.9), o);
  }
  float ball = mix(0.3, 0.82, sqrt(k)) * (1.0 + n * 0.7);
  if (rq < ball) {
    float hollow = smoothstep(0.45, 0.95, k);
    float gone = smoothstep(0.55, 1.0, k) * 1.2;
    float m = 1.0 - rq / ball;
    if (gone < d * 0.6 + m * 0.6) {
      float kk = k * 1.15 + (1.0 - m) * 0.32 + n * 0.3 + (d - 0.5) * 0.15;
      o = over(solid(kk < 0.86 ? fireStep(kk) : smokeStep(hollow + n), k > 0.6 ? 0.8 : 1.0), o);
    }
  }
  if (k < 0.09 && r < 0.75) o = solid(vec3(1.0, 0.99, 0.95), 1.0);
  return o;
}

// ---- 3: water thrown up, and its rings ----
vec4 splash(vec2 p, float d) {
  float k = vLife;
  float r = length(p);
  vec4 o = vec4(0.0);
  float thin = max(0.035, uPixel / vSize * 0.6);
  for (int i = 0; i < 3; i++) {
    float kk = k * 1.3 - float(i) * 0.2;
    float torn = noise(vec2(atan(p.y, p.x) * 3.0 + vSeed * 30.0, float(i) * 7.0));
    if (kk > 0.0 && kk < 1.0 && abs(r - (0.15 + kk * 1.0)) < thin && 1.05 - kk > torn * 0.95) {
      o = solid(kk < 0.4 ? vec3(0.96, 0.98, 1.0) : vec3(0.68, 0.81, 0.92), 0.85);
    }
  }
  // Jets: a tall one and its neighbours, thin, breaking into drops on top.
  for (int i = 0; i < 5; i++) {
    float f = float(i) - 2.0;
    float n = hash(vec2(float(i) + 3.0, floor(vSeed * 97.0)));
    float kk = clamp((k - n * 0.05) / (0.62 - abs(f) * 0.09), 0.0, 1.0);
    float h = (1.35 - abs(f) * 0.3 + n * 0.2) * sin(kk * 3.1416);
    if (h <= 0.0 || kk >= 1.0) continue;
    float x = f * 0.13 + f * 0.2 * p.y;
    float at = clamp(p.y / h, 0.0, 1.0);
    float w = max(uPixel / vSize * 0.55, 0.075 * (1.15 - at));
    if (p.y < 0.0 || p.y > h || abs(p.x - x) > w) continue;
    if (at > 0.55 && noise(vec2(p.y * 14.0 - k * 20.0, float(i) * 5.0)) < at - 0.4) continue;
    o = solid(p.x - x > w * 0.1 ? vec3(0.72, 0.85, 0.95) : vec3(0.97, 0.99, 1.0), 0.95);
  }
  return o;
}

// ---- 4: the sea closing over what went down: a dark eye, arms of foam
// turning into it, then rings that spread and are gone ----
vec4 whirl(vec2 p, float d) {
  float k = vLife;
  p.y *= 1.25;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec4 o = vec4(0.0);
  float px = uPixel / vSize;
  float wide = 0.45 + 0.5 * smoothstep(0.0, 0.3, k);
  float left = 1.0 - smoothstep(0.35, 0.85, k);
  float eye = 0.34 * smoothstep(0.0, 0.2, k) * (1.0 - smoothstep(0.3, 0.7, k));
  if (r < eye) {
    o = solid(vec3(0.05, 0.12, 0.2), floor((1.0 - r / eye) * 3.0 + d) / 3.0 * 0.6);
  }
  float arm = fract(a / 6.28318 * 3.0 + r * 2.6 + k * 4.0);
  float torn = noise(vec2(a * 3.0 + k * 9.0, r * 9.0 + vSeed * 30.0));
  if (r < wide && r > eye * 0.7 && arm < 0.42 * left && torn > 0.3 + 0.4 * (r / wide)) {
    o = solid(arm < 0.16 ? vec3(0.96, 0.98, 1.0) : vec3(0.68, 0.81, 0.92), 0.85);
  }
  for (int i = 0; i < 2; i++) {
    float kk = (k - 0.5 - float(i) * 0.14) * 2.0;
    if (kk > 0.0 && kk < 1.0 && abs(r - (0.12 + kk)) < px * 0.7 &&
        1.0 - kk > noise(vec2(a * 4.0, float(i) * 9.0 + vSeed * 20.0))) {
      o = solid(vec3(0.76, 0.87, 0.95), 0.75);
    }
  }
  return o;
}

// ---- 5: a wave of a country's colour. vAngle 1: the line alone ----
vec4 nova(vec2 p, float d) {
  float k = vLife;
  float r = length(p);
  float front = 1.1 * (1.0 - pow(1.0 - k, 2.6));
  float left = 1.0 - smoothstep(0.3, 1.0, k);
  float px = uPixel / vSize;
  float thin = clamp(0.03 * left, px * 0.75, px * 1.6);
  float behind = front - r;
  float torn = noise(vec2(atan(p.y, p.x) * 4.0 + vSeed * 20.0, r * 5.0));
  vec4 o = vec4(0.0);
  if (vAngle < 0.5 && behind > 0.0 && behind < 0.55) {
    o = light(vTint, (1.0 - behind / 0.55) * left * 0.5, 0.5);
  }
  if (abs(behind) < thin && left * 1.3 > torn) {
    o = solid(mix(vTint, vec3(1.0), 0.45), 0.95);
  } else if (abs(behind - thin * 3.2) < px * 0.5 && left > torn) {
    o = solid(mix(vTint, vec3(1.0), 0.15), 0.8);
  }
  return o;
}

// ---- 13: seen from afar, hardly there up close: wide quiet ripples round a
// place that stays clear. vAngle: the share of the size left clear ----
vec4 beacon(vec2 p, float d) {
  float r = length(p);
  if (r < vAngle || r > 1.0) return vec4(0.0);
  // The farther the camera, the plainer it gets.
  float far = clamp(log2(uPixel * 2.0) / 2.5, 0.0, 1.0);
  float px = uPixel / vSize;
  float out01 = (r - vAngle) / (1.0 - vAngle);
  float edge = smoothstep(0.0, 0.18, out01) * (1.0 - smoothstep(0.45, 1.0, out01));
  float whole = smoothstep(0.0, 0.08, vLife) * (1.0 - smoothstep(0.7, 1.0, vLife));
  vec3 tint = mix(vTint, vec3(1.0), 0.35);
  vec4 o = vec4(0.0);
  for (int i = 0; i < 3; i++) {
    float t = vAge / 2.6 - float(i) / 3.0;
    if (t < 0.0) continue;
    float behind = vAngle + fract(t) * (1.0 - vAngle) * 1.3 - r;
    if (behind < 0.0 || behind > 0.3) continue;
    float a = (1.0 - behind / 0.3) * edge * whole;
    // Three flat steps, no grain: it must not catch the eye.
    float veil = ceil(a * 3.0 - 0.15) / 3.0;
    o = over(solid(tint, max(veil, 0.0) * mix(0.07, 0.13, far)), o);
    if (behind < px) o = over(solid(tint, a * mix(0.18, 0.38, far)), o);
  }
  return o;
}

// ---- 6: an atom bomb's dome: a half globe of fire on the ground, plates
// of ash closing over it, then a bank of smoke rolling out from its foot ----
vec4 dome(vec2 p, float d) {
  float t = vAge;
  float R = 0.92 * (1.0 - exp(-3.4 * t)) + 0.05 * t;
  vec4 o = vec4(0.0);

  // The bank of smoke, far side first; the near side goes over the dome.
  float roll = 0.5 + 1.25 * (1.0 - exp(-0.85 * max(0.0, t - 0.55)));
  vec3 back = vec3(0.0), front = vec3(0.0);
  vec2 boil = vec2(noise(p * 6.0 + vec2(vSeed * 40.0, -t)),
                   noise(p * 6.0 + vec2(t * 0.7, vSeed * 70.0))) - 0.5;
  vec2 b = p + boil * 0.24;
  if (t > 0.55) {
    float pick = floor(vSeed * 97.0);
    for (int i = 0; i < 26; i++) {
      float n = hash(vec2(float(i), pick));
      float a = (float(i) + n * 0.7) * 0.24166;
      float wide = roll * (0.93 + 0.14 * hash(vec2(float(i) + 50.0, pick)));
      vec2 c = vec2(cos(a) * wide, sin(a) * wide * 0.46 + 0.05);
      float r = (0.16 + 0.12 * n) * min(1.0, (t - 0.55) * 2.0) * (1.0 + t * 0.05);
      if (sin(a) > 0.0) puff(b, c, r, back); else puff(b, c, r, front);
    }
  }
  float gone = smoothstep(0.3, 1.0, vLife) * 1.6;
  float clump = noise(p * 3.4 + vec2(vSeed * 13.0, t * 0.2));
  float grain = noise(p * 13.0 * max(1.0, vSize / 30.0) + vec2(vSeed * 40.0, -t)) - 0.5;
  for (int side = 0; side < 2; side++) {
    if (side == 1) {
      // The dome itself: round above, a flat foot below.
      vec2 q = p / max(R, 0.01);
      if (q.y < 0.0) q.y *= 2.3;
      float r2 = dot(q, q);
      if (r2 < 1.0) {
        float z = sqrt(1.0 - r2);
        vec2 skin = q / (0.45 + z) * 3.4 + vSeed * 20.0;
        float plate = noise(skin + vec2(0.0, -t * 0.5));
        float crack = abs(plate - 0.5) * 2.0;           // 0 on the seams
        float cool = smoothstep(0.25, 2.8, t);
        // Eaten away from the top, plate by plate, still burning.
        float open = smoothstep(1.35, 2.7, t) * 1.9;
        if (open < plate * 0.6 + (1.0 - max(q.y, 0.0)) * 0.55 + d * 0.12) {
          float rim = 1.0 - z;
          float k = cool * 0.75 + rim * 0.22 + crack * cool * 0.55 + (d - 0.5) * 0.1 + grain * 0.12;
          o = solid(fireStep(clamp(k, 0.0, 0.84)), 1.0);
        }
      }
      // A halo of vapour round its waist, for a moment.
      float h = (t - 0.18) / 0.95;
      if (h > 0.0 && h < 1.0) {
        vec2 e = vec2(p.x, (p.y - R * 0.42) * 3.6) / (R * (0.95 + h * 0.75));
        float ring = abs(length(e) - 1.0);
        if (ring < 0.085 * (1.0 - h * 0.5) && 1.15 - h > d * 0.9 &&
            (p.y < R * 0.42 || abs(p.x) > R * 0.86)) {
          o = over(solid(vec3(0.98, 0.95, 0.9), 0.9), o);
        }
      }
    }
    vec3 best = side == 0 ? back : front;
    if (best.z > 0.03 && gone < best.z * 0.45 + (grain + 0.5) * 0.35 + clump * 0.75 + d * 0.12) {
      float shade = clamp(0.55 - best.x * 0.3 + best.y * 0.42 + best.z * 0.16 + grain * 0.5 + (d - 0.5) * 0.16, 0.0, 1.0);
      // Lit from inside while the dome burns.
      float warm = exp(-max(0.0, t - 0.6) * 0.95);
      vec3 c = warm + grain * 0.4 > 0.42 + shade * 0.25
                 ? fireStep(clamp(0.18 + (1.0 - shade) * 0.5 + (1.0 - warm) * 0.3, 0.0, 0.8))
                 : smokeStep(1.0 - shade);
      o = over(solid(c, 0.95), o);
    }
  }
  return o;
}

// ---- 7: a MIRV's warhead: a spear of light out of the sky, and the ground
// thrown up in blades of fire ----
vec4 lance(vec2 p, float d) {
  float t = vAge;
  vec4 o = vec4(0.0);
  float px = uPixel / vSize;
  float r = length(vec2(p.x, p.y * 1.5));
  float hit = t - 0.13;

  // The spear: a hairline first, then the column, then rising shards.
  float down = 5.0 * (1.0 - clamp(t / 0.13, 0.0, 1.0));
  if (p.y > down && t < 0.9) {
    float w = hit < 0.0 ? px * 0.6 : 0.05 + 0.2 * exp(-7.0 * hit);
    w *= 1.0 + 0.9 * exp(-p.y * 2.6);
    float x = abs(p.x);
    float torn = noise(vec2(p.x * 26.0 + vSeed * 40.0, p.y * 1.5 - t * 9.0));
    float left = 1.0 - smoothstep(0.12, 0.72, hit);
    float high = 1.0 - smoothstep(1.6, 4.9, p.y);
    if (hit < 0.0 || torn < left * 1.15 * (0.35 + 0.65 * high)) {
      if (x < w * 0.45) o = solid(vec3(1.0, 0.99, 0.95), 1.0);
      else if (x < w) o = solid(fireStep(0.2 + hit * 0.5), 0.95);
      else if (x < w * 2.4) o = light(WARM, 0.55 * left * high * (1.0 - (x - w) / (w * 1.4)), d);
    }
  }
  if (hit < 0.0) return o;

  // Light on the land around, and a bar of it along the ground.
  o = over(o, light(WARM, exp(-hit * 3.4) * smoothstep(1.6, 0.1, r) * 0.7, d));
  if (abs(p.y) < px * 1.1 && abs(p.x) < 1.7 * exp(-hit * 4.5)) {
    o = over(solid(vec3(1.0, 0.97, 0.86), 1.0), o);
  }
  // Blades: each direction goes as far as its own strength.
  float a = atan(p.y * 1.5, p.x);
  // A great one has more of them, forked, and torn along their length.
  float great = clamp(vSize / 18.0, 1.0, 5.0);
  float fork = a + (great - 1.0) * 0.05 * (noise(p * 9.0 + vSeed * 30.0) - 0.5);
  float blade = noise(vec2(fork * (3.8 + 0.8 * great) + vSeed * 50.0, vSeed * 9.0)) * 0.75 +
                noise(vec2(fork * (7.0 + 4.0 * great), vSeed * 23.0)) * 0.35;
  blade = 0.18 + 1.05 * blade * blade * (1.0 + 0.35 * step(0.0, p.y));
  float torn2 = (great - 1.0) * 0.1 * (noise(vec2(r * 26.0 - t * 5.0, fork * 30.0)) + 0.4);
  float reach = blade * (1.0 - exp(-9.0 * hit));
  float cool = smoothstep(0.05, 1.05, hit);
  if (r < reach && r > reach * smoothstep(0.35, 1.25, hit) &&
      1.0 - cool * 0.6 - r / max(reach, 0.01) * 0.45 > torn2) {
    float k = cool * 0.62 + 0.42 * r / max(reach, 0.01) + (d - 0.5) * 0.14;
    o = over(solid(fireStep(clamp(k, 0.0, 0.84)), 1.0), o);
  }
  // A thin fast wave.
  float ring = 1.55 * (1.0 - exp(-4.2 * hit));
  if (abs(r - ring) < px * 0.8 && exp(-hit * 1.8) > noise(vec2(a * 5.0, vSeed * 70.0)) * 0.95) {
    o = over(solid(CREAM, 0.9), o);
  }
  return o;
}

// ---- 8: the ground split open, glowing. The cracks are the map's own, so
// that neighbouring warheads open one single web across a country ----
vec4 molten(vec2 w, vec2 p, float d) {
  float r = length(p);
  if (r > 1.0) return vec4(0.0);
  vec2 g = w / 7.5;
  vec2 i = floor(g);
  float f1 = 9.0, f2 = 9.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 c = i + vec2(x, y);
      vec2 at = c + vec2(hash(c), hash(c + 71.0));
      float q = distance(g, at);
      if (q < f1) { f2 = f1; f1 = q; } else if (q < f2) f2 = q;
    }
  }
  float k = vLife;
  float open = smoothstep(0.0, 0.035, k) * (1.0 - smoothstep(0.35, 1.0, k));
  float gap = f2 - f1;
  float wide = (0.24 - 0.2 * r * r) * open * (0.7 + 0.6 * noise(w * 0.35));
  float heat = 0.12 + k * 0.62 + r * 0.22 + (d - 0.5) * 0.12;
  // It breathes while it cools.
  heat += 0.09 * sin(vAge * 3.2 + noise(w * 0.12) * 12.0);
  if (gap < wide) return solid(fireStep(clamp(heat + gap / max(wide, 0.01) * 0.25, 0.0, 0.84)), 1.0);
  if (gap < wide * 2.4 && open > 0.2) return light(vec3(1.0, 0.45, 0.2), 0.32 * open * (1.0 - r), d);
  return vec4(0.0);
}

// ---- 9: before a bomb falls: the land holds its breath under a shadow,
// rings close on the place, a point of light grows over it. vAngle 1: the
// last instant, when all the light is drawn back into that point ----
vec4 omen(vec2 p, float d) {
  float k = vLife;
  float px = uPixel / vSize;
  float r = length(p);
  bool last = vAngle > 0.5;
  vec4 o = vec4(0.0);
  float dim = (last ? 1.0 - k * 0.4 : smoothstep(0.0, 0.6, k)) * smoothstep(1.0, 0.35, r);
  dim = floor(dim * 4.0 + d) / 4.0;
  if (dim > 0.0) o = solid(vec3(0.07, 0.035, 0.09), dim * 0.5);
  float a = atan(p.y, p.x);
  if (last) {
    float front = 0.62 * (1.0 - k) * (1.0 - k);
    if (r < front && r > front - 0.16 * (1.0 - k)) o = over(light(WARM, 0.8, d), o);
    if (abs(r - front) < px) o = solid(CREAM, 1.0);
  } else {
    // Three broken rings, each turning its own way, closing one by one.
    for (int i = 0; i < 3; i++) {
      float kk = clamp(k * 1.55 - float(i) * 0.26, 0.0, 1.0);
      if (kk <= 0.0 || kk >= 1.0) continue;
      float ring = 0.98 * (1.0 - kk * kk * (3.0 - 2.0 * kk));
      float turn = fract(a * (12.0 - float(i) * 3.0) / 6.28318 + vAge * (i == 1 ? -0.35 : 0.25));
      if (abs(r - ring) < px * (0.6 + kk * 0.5) && turn < 0.4 + kk * 0.6 && kk * 4.0 > d) {
        o = solid(mix(vTint, CREAM, kk * 0.6), 0.95);
      }
    }
    // Marks at the four winds, drawing in with the last ring.
    float arm = 0.98 - 0.72 * k;
    vec2 q = abs(p);
    if (min(q.x, q.y) < px * 0.55 && max(q.x, q.y) > arm && max(q.x, q.y) < arm + 0.12) {
      o = solid(vTint, 0.95);
    }
  }
  // The point: a star with four long rays, and its light coming down.
  float near = last ? 1.0 + k : k * k * k;
  vec2 q = abs(p);
  float ray = near * 0.34 * (0.85 + 0.15 * sin(vAge * 21.0));
  if ((q.x < px * 0.6 && q.y < ray) || (q.y < px * 0.6 && q.x < ray * 1.5) ||
      r < near * 0.05) {
    o = solid(vec3(1.0, 0.99, 0.94), 1.0);
  } else {
    o += light(WARM, near * 0.55 * smoothstep(0.5, 0.0, r), d);
    // Its shaft, thin, lost in the sky.
    float shaft = max(px * 0.6, 0.012 + 0.016 * near);
    float far = smoothstep(2.6, 0.1, p.y);
    if (p.y > 0.0) {
      if (q.x < shaft * far) o += light(CREAM, near * 0.95 * far, d);
      else if (q.x < shaft * 3.2) o += light(WARM, near * 0.45 * far * (1.0 - q.x / (shaft * 3.2)), d);
    }
  }
  return o;
}

// ---- 10: a parachute seen from above, as planes are: its panels in two
// colours, swinging, its shadow drawing in; then the cloth falls to one side
// and uncovers the man ----
vec4 canopy(vec2 p, float d) {
  float k = vLife;
  float px = uPixel / vSize;
  float fall = clamp(k / 0.74, 0.0, 1.0);
  float down = smoothstep(0.74, 0.82, k);
  // It opens with a snap, a little too wide, then breathes.
  float open = smoothstep(0.0, 0.05, k) * (1.0 + 0.22 * exp(-k * 26.0) * sin(k * 60.0));
  float R = mix(1.1, 0.8, fall) * open * (1.0 + 0.025 * sin(vAge * 5.0 + vSeed * 9.0));
  vec2 sway = vec2(sin(vAge * 2.2 + vSeed * 40.0), 0.6 * cos(vAge * 1.7 + vSeed * 23.0));
  vec2 q = p - sway * 0.3 * (1.0 - fall) - down * vec2(0.75, 0.3);
  q *= vec2(1.0 + down * 0.1, 1.0 + down * 0.7);
  float r = length(q);
  float a = atan(q.y, q.x) / 6.28318;
  float turn = a * 8.0 + sway.x * 0.3 + 8.0;
  // Its rim, drawn in between two ribs.
  float rib = abs(fract(turn) - 0.5) * 2.0;     // 1 on a rib
  float rim = R * (0.93 + 0.07 * rib);
  if (down > 0.0) rim *= 0.82 + 0.3 * noise(q * 5.0 + vSeed * 30.0);
  float gone = smoothstep(0.9, 1.0, k);
  if (gone > d) return vec4(0.0);

  if (r < rim) {
    if (r > rim - px * 1.05) return solid(vTint * 0.3, 1.0);
    vec3 c = mod(floor(turn), 2.0) < 0.5 ? vTint : vec3(0.98, 0.95, 0.88);
    // A globe lit from the upper left, with a glint where it is highest.
    vec2 s = q / R;
    float lit = dot(vec3(s, sqrt(max(0.0, 1.0 - dot(s, s)))), vec3(-0.48, 0.52, 0.7)) + (d - 0.5) * 0.12;
    c *= lit > 0.88 ? 1.22 : lit > 0.62 ? 1.04 : lit > 0.36 ? 0.86 : 0.64;
    if (rib > 0.86 && r > R * 0.2) c *= 0.8;
    if (r < R * 0.14) c = vTint * 0.25;
    if (down > 0.0) c *= noise(q * 7.0 + vSeed * 11.0) > 0.5 ? 1.0 : 0.76;
    return solid(min(c, vec3(1.0)), 1.0);
  }
  if (down > 0.3) {
    if (max(abs(p.x), abs(p.y)) < px * 0.9) {
      return solid(vec3(0.12, 0.09, 0.1), 1.0);
    }
    return vec4(0.0);
  }
  // Its shadow on the ground, coming closer.
  vec2 drop = vec2(0.55, -0.68) * 2.6 * (1.0 - fall);
  if (length(p - drop) < R * 0.9) return solid(vec3(0.04, 0.03, 0.07), 0.3);
  return vec4(0.0);
}

vec3 water(float shade) {
  if (shade > 0.72) return vec3(0.98, 0.99, 1.0);
  if (shade > 0.5) return vec3(0.82, 0.91, 0.97);
  if (shade > 0.3) return vec3(0.6, 0.76, 0.89);
  return vec3(0.38, 0.55, 0.74);
}

// ---- 11: the sea thrown up by what blows under it: fingers of water around
// a heart of fire (vAngle: how much), that climb, hang, and fall back in a
// ring of foam. Over land (vTint.b 0) the same in smoke, lower: what a rocket
// blows out of its pit ----
vec4 column(vec2 p, float d) {
  float t = vAge;
  float pick = floor(vSeed * 97.0);
  float px = uPixel / vSize;
  bool dry = vTint.b < 0.5;
  float up = (dry ? 1.25 : 2.15) * (1.0 - exp(-3.2 * t));
  float fall = max(0.0, t - 0.75);
  float rain = 0.34 * fall * fall;      // how far down it all has come
  vec4 o = vec4(0.0);

  // The ring of foam, its far side behind the tower and its near side before.
  float roll = dry ? 0.22 + 0.95 * (1.0 - exp(-0.8 * t))
                   : 0.3 + 1.35 * (1.0 - exp(-1.05 * max(0.0, t - 0.2)));
  vec3 back = vec3(0.0), front = vec3(0.0);
  vec2 boil = vec2(noise(p * 7.0 + vec2(vSeed * 40.0, -t)),
                   noise(p * 7.0 + vec2(t * 0.7, vSeed * 70.0))) - 0.5;
  vec2 b = p + boil * 0.2;
  for (int i = 0; i < 24; i++) {
    float n = hash(vec2(float(i) + 5.0, pick));
    float a = (float(i) + n * 0.7) * 0.2618;
    float wide = roll * (0.9 + 0.2 * hash(vec2(float(i) + 60.0, pick)));
    vec2 c = vec2(cos(a) * wide, sin(a) * wide * 0.44);
    float r = (dry ? 0.19 + 0.14 * n : 0.1 + 0.11 * n) * min(1.0, t * 3.0);
    if (dry && i % 3 == 0) c *= 0.62; // it fills the ring
    if (sin(a) > 0.0) puff(b, c, r, back); else puff(b, c, r, front);
  }
  float grain = noise(p * 15.0 * max(1.0, vSize / 20.0) + vec2(vSeed * 40.0, -t)) - 0.5;
  float worn = smoothstep(0.35, 0.95, vLife) * 1.4;
  for (int side = 0; side < 2; side++) {
    if (side == 1) {
      // The tower: each finger its own height and its own lean.
      float best = 0.0, high = 0.0, across = 0.0;
      for (int i = 0; i < 9; i++) {
        float f = (float(i) - 4.0) / 4.0;
        float n = hash(vec2(float(i) + 31.0, pick));
        float h = up * (1.0 - 0.5 * f * f) * (0.62 + 0.42 * n) - rain * (0.75 + 0.5 * n);
        if (h <= 0.02 || p.y < -0.04 || p.y > h) continue;
        float at = clamp(p.y / h, 0.0, 1.0);
        float lean = f * (0.2 + 0.36 * p.y * p.y / (1.0 + p.y));
        float w = max(px * 0.8, (0.17 - 0.12 * at) * (1.0 + 0.35 * sin(p.y * 9.0 - t * 7.0 + n * 6.0) * at));
        float m = 1.0 - abs(p.x - lean) / w;
        if (m > best) { best = m; high = at; across = (p.x - lean) / w; }
      }
      // It comes apart into drops from the top, and all over as it falls.
      float streak = noise(vec2(p.x * 24.0 + vSeed * 9.0, (p.y + rain) * 5.0 - t * 2.0));
      float holes = smoothstep(0.35, 1.0, high) * 0.55 + smoothstep(0.7, 2.6, t) * 0.85;
      if (best > 0.0 && streak * 0.8 + best * 0.45 + d * 0.1 > holes) {
        float heart = vAngle * exp(-t * 1.25) * 1.5 - abs(p.x) * 1.4 - p.y * 0.28;
        if (heart + grain * 0.7 > 0.3 + d * 0.12) {
          o = solid(fireStep(clamp(0.72 - heart * 0.62 + grain * 0.3, 0.0, 0.7)), 1.0);
        } else {
          float shade = 0.62 - across * 0.24 + (streak - 0.5) * 0.7 + (d - 0.5) * 0.14 - (1.0 - high) * 0.12;
          // Fire seen through the water.
          vec3 c = dry ? smokeStep(1.0 - shade) : water(shade);
          if (heart > 0.02 + d * 0.2) c *= vec3(1.06, 0.8, 0.52);
          o = solid(c, 0.96);
        }
      }
    }
    vec3 best = side == 0 ? back : front;
    if (best.z > 0.04 && worn < best.z * 0.5 + (grain + 0.5) * 0.7 + d * 0.15) {
      float shade = 0.5 - best.x * 0.25 + best.y * 0.42 + best.z * 0.14 + grain * 0.5 + (d - 0.5) * 0.14;
      // Lit from inside for a moment.
      float warm = vAngle * exp(-t * 1.5) - best.z * 0.25 + grain * 0.3;
      vec3 c = !dry ? water(shade)
             : warm > 0.35 ? fireStep(clamp(0.85 - warm * 0.7, 0.1, 0.7))
             : smokeStep(0.9 - shade);
      o = over(solid(c, 0.94), o);
    }
  }
  return o;
}

// ---- 12: oil on the water, spread along the ship (vAngle: the way it
// pointed): a dark skin with a sheen, tongues of fire wandering over it ----
vec4 slick(vec2 p, float d) {
  float k = vLife;
  float c = cos(vAngle), s = sin(vAngle);
  p = vec2(p.x * c - p.y * s, p.x * s + p.y * c); // y is up here, down there
  float big = noise(p * 3.1 + vSeed * 40.0);
  float fine = noise(p * 10.0 + vSeed * 17.0);
  float r = length(p * vec2(1.0, 1.65));
  float open = 1.0 - exp(-k * 8.0);
  float R = open * (0.34 + big * 0.85 + fine * 0.16);
  if (r > R) return vec4(0.0);
  float edge = r / max(R, 0.01);
  // Fire comes and goes by patches, fewer and fewer of them.
  float where = noise(p * 3.6 + vec2(vSeed * 9.0, vAge * 0.16));
  float lick = noise(p * 15.0 + vec2(vAge * 0.9, vAge * 3.6));
  float fire = where * 1.1 + edge * 0.16 - 0.7 - k * 0.4 + (lick - 0.5) * 0.42;
  if (fire > 0.05 + d * 0.06) {
    return solid(fireStep(clamp(0.74 - fire * 1.5, 0.05, 0.8)), 1.0);
  }
  if (fire > -0.08) return solid(vec3(0.42, 0.17, 0.12), 0.55); // its glow
  if (smoothstep(0.55, 1.0, k) > fine * 0.6 + d * 0.45) return vec4(0.0);
  float sheen = fract(big * 4.0 + fine * 0.4);
  if (sheen < 0.06) return solid(vec3(0.42, 0.36, 0.5), 0.5);
  return solid(vec3(0.07, 0.07, 0.13), edge > 0.86 ? 0.22 : 0.42);
}

void main() {
  ivec2 cell = ivec2(floor(vWorld / uPixel));
  vec2 w = (vec2(cell) + 0.5) * uPixel;
  vec2 p = (w - vCenter) / vSize;
  p.y = -p.y; // up
  float d = bayer(cell);
  vec4 c;
  if (vKind < 0.5) c = ground(p, d);
  else if (vKind < 1.5) c = cloud(p, d);
  else if (vKind < 2.5) c = burst(p, d);
  else if (vKind < 3.5) c = splash(p, d);
  else if (vKind < 4.5) c = whirl(p, d);
  else if (vKind < 5.5) c = nova(p, d);
  else if (vKind < 6.5) c = dome(p, d);
  else if (vKind < 7.5) c = lance(p, d);
  else if (vKind < 8.5) c = molten(w, p, d);
  else if (vKind < 9.5) c = omen(p, d);
  else if (vKind < 10.5) c = canopy(p, d);
  else if (vKind < 11.5) c = column(p, d);
  else if (vKind < 12.5) c = slick(p, d);
  else c = beacon(p, d);
  if (c.a <= 0.0 && max(c.r, max(c.g, c.b)) <= 0.0) discard;
  fragColor = c;
}
`,fm=`#version 300 es
precision highp float;

// SovNation blasts, one quad each (kinds: see BlastPass.ts).
layout(location = 0) in vec2 aCorner; // 0..1
layout(location = 1) in vec4 aAt;     // x, y, size (tiles), seed (0..1)
layout(location = 2) in vec4 aWhat;   // kind, birth (s), life (s), angle (rad)
layout(location = 3) in vec4 aTint;   // the country's colour; a: pace

uniform mat3 uCamera;
uniform float uNow; // s

out vec2 vWorld;          // tiles
flat out vec2 vCenter;
flat out float vSize;
flat out float vSeed;
flat out float vKind;
flat out float vAge;      // s, at the blast's own pace
flat out float vLife;     // 0..1
flat out float vAngle;
flat out vec3 vTint;
// What the quad covers around the centre, in sizes: left/right, up, down.
vec3 reach(float kind) {
  if (kind < 0.5) return vec3(2.25, 2.25, 2.25); // ground
  if (kind < 1.5) return vec3(1.3, 2.75, 0.55);  // cloud
  if (kind < 2.5) return vec3(1.5, 1.7, 1.5);    // burst
  if (kind < 3.5) return vec3(1.25, 1.5, 1.25);  // splash
  if (kind < 4.5) return vec3(1.3, 1.3, 1.3);    // whirl
  if (kind < 5.5) return vec3(1.15, 1.15, 1.15); // nova
  if (kind < 6.5) return vec3(2.05, 1.3, 1.05);  // dome
  if (kind < 7.5) return vec3(1.75, 5.0, 1.2);   // lance
  if (kind < 8.5) return vec3(1.0, 1.0, 1.0);    // molten
  if (kind < 9.5) return vec3(1.0, 3.2, 1.0);    // omen
  if (kind < 10.5) return vec3(2.8, 1.6, 3.1);   // canopy
  if (kind < 11.5) return vec3(2.0, 2.7, 1.0);   // column
  if (kind < 12.5) return vec3(1.0, 0.8, 0.8);   // slick
  return vec3(1.0, 1.0, 1.0);                    // beacon
}

void main() {
  float age = uNow - aWhat.y;
  vLife = age / aWhat.z;
  vAge = age * aTint.a;
  vKind = aWhat.x;
  vAngle = aWhat.w;
  vTint = aTint.rgb;
  vSize = aAt.z;
  vSeed = aAt.w;
  vCenter = aAt.xy;
  vWorld = vec2(0.0);
  if (vLife < 0.0 || vLife >= 1.0) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    return;
  }
  vec3 r = reach(vKind) * vSize;
  vWorld = aAt.xy + vec2(mix(-r.x, r.x, aCorner.x), mix(-r.y, r.z, aCorner.y));
  vec3 clip = uCamera * vec3(vWorld, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,G=function(e){return e[e.Ground=0]=`Ground`,e[e.Cloud=1]=`Cloud`,e[e.Burst=2]=`Burst`,e[e.Splash=3]=`Splash`,e[e.Whirl=4]=`Whirl`,e[e.Nova=5]=`Nova`,e[e.Dome=6]=`Dome`,e[e.Lance=7]=`Lance`,e[e.Molten=8]=`Molten`,e[e.Omen=9]=`Omen`,e[e.Canopy=10]=`Canopy`,e[e.Column=11]=`Column`,e[e.Slick=12]=`Slick`,e[e.Beacon=13]=`Beacon`,e}({}),pm=12,mm=pm*4,hm=[1,1,1],gm=class{constructor(e,t,n){this.gl=e,this.capacity=t,this.nowS=n,this.live=[],this.seeds=0,this.limit=t,this.data=new Float32Array(t*pm),this.program=L(e,fm,Dt(dm),`BlastPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uNow=e.getUniformLocation(this.program,`uNow`),this.uPixel=e.getUniformLocation(this.program,`uPixel`),this.uDetail=e.getUniformLocation(this.program,`uDetail`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.buf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.buf),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW);for(let t=0;t<3;t++)e.enableVertexAttribArray(1+t),e.vertexAttribPointer(1+t,4,e.FLOAT,!1,mm,t*16),e.vertexAttribDivisor(1+t,1);e.bindVertexArray(null)}setLimit(e){this.limit=Math.max(0,Math.min(this.capacity,Math.floor(e)))}add(e){if(this.limit!==0){if(this.live.length>=this.limit){let t=this.live.reduce((e,t)=>t.size<e.size?t:e);if(t.size>e.size)return;this.live.splice(this.live.indexOf(t),1)}this.seeds=(this.seeds+.618034)%1,this.live.push({...e,born:this.nowS()+(e.delay??0),seed:this.seeds})}}cancel(e){this.live=this.live.filter(t=>t.tag!==e)}draw(e,t,n,r){if(this.live.length===0)return;let i=this.nowS();this.live=this.live.filter(e=>i-e.born<e.life);let a=this.live.filter(e=>i>=e.born&&_m[e.kind]<0===r),o=a.length;if(o===0)return;a.sort((e,t)=>_m[e.kind]-_m[t.kind]||e.y-t.y);let s=0,c=this.data;for(let e of a){let t=e.color??hm;c[s++]=e.x,c[s++]=e.y,c[s++]=e.size,c[s++]=e.seed,c[s++]=e.kind,c[s++]=e.born,c[s++]=e.life,c[s++]=e.angle??0,c[s++]=t[0],c[s++]=t[1],c[s++]=t[2],c[s++]=e.pace??1}let l=this.gl;l.bindBuffer(l.ARRAY_BUFFER,this.buf),l.bufferSubData(l.ARRAY_BUFFER,0,c,0,s),l.useProgram(this.program),l.uniformMatrix3fv(this.uCamera,!1,e),l.uniform1f(this.uNow,i),l.uniform1f(this.uPixel,et(t)),l.uniform1f(this.uDetail,+!!n),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.bindVertexArray(this.vao),l.drawArraysInstanced(l.TRIANGLE_STRIP,0,4,o),l.bindVertexArray(null),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA)}get count(){return this.live.length}clear(){this.live=[]}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteBuffer(this.buf),e.deleteBuffer(this.quad),e.deleteVertexArray(this.vao)}},_m={13:-3,12:-2,4:-1,9:0,8:0,0:1,5:1,3:3,2:3,10:4,6:4,1:4,7:4,11:4},K=Math.PI*2;function vm(e,t,n=0){return{density:e.density,random:e.random,particle:r=>e.particle({...r,vx:(r.vx??0)*t,vy:(r.vy??0)*t,vz:(r.vz??0)*t,gravity:(r.gravity??0)*t*t,drag:(r.drag??0)*t,delay:n+(r.delay??0)/t,life:r.life/t}),blast:r=>e.blast({...r,pace:(r.pace??1)*t,delay:n+(r.delay??0)/t,life:r.life/t}),flash:(r,i,a,o,s=0)=>e.flash(r,i,a,o/t,n+s/t)}}var ym=2.6;function q(e,t,n){return t+(n-t)*e.random()}function J(e,t,n=0){let r=t*e.density,i=Math.floor(r);return Math.max(n,i+ +(e.random()<r-i))}function Y(e,t,n,r,i,a=0){let o=e.density>.5?3:2;for(let s=J(e,r);s>0;s--){let r=e.random()*K,s=i*q(e,.45,1.9),c={x:t,y:n,vx:Math.cos(r)*s,vy:Math.sin(r)*s*.8,vz:i*q(e,.7,2.4),gravity:i*3,drag:.5,delay:a+e.random()*.08,life:q(e,.5,1.5),size:Math.min(ym*.8,Math.max(.5,i*q(e,.02,.05))),ramp:W.Spark};for(let t=o-1;t>0;t--)e.particle({...c,delay:c.delay+t*.035,life:c.life*.85,size:c.size*(1-t*.3)});e.particle(c)}}function bm(e,t,n,r,i,a,o=0){for(let s=J(e,r);s>0;s--)e.particle({x:t+q(e,-.6,.6)*i,y:n+q(e,-.3,.3)*i,vx:q(e,.2,1.4),vz:q(e,1.6,4.2),drag:.6,delay:o+e.random()*a/2,life:a*q(e,.5,1),size:i*q(e,.5,1),ramp:W.Smoke})}function xm(e,t,n,r,i){for(let a=J(e,r);a>0;a--){let r=e.random()*K,a=i*q(e,.5,1.5),o={x:t,y:n,vx:Math.cos(r)*a,vy:Math.sin(r)*a*.8,vz:i*q(e,.8,1.7),gravity:i*1.9,life:q(e,1,2.1),size:Math.min(ym,Math.max(1,i*q(e,.04,.085))),ramp:W.Fire};e.particle({...o,delay:.09,size:1,ramp:W.Smoke}),e.particle({...o,delay:.045,size:o.size*.7}),e.particle(o)}}function Sm(e,t,n,r,i){for(let a=J(e,r);a>0;a--){let r=e.random()*K;e.particle({x:t+Math.cos(r)*i*.5,y:n+Math.sin(r)*i*.5,vx:Math.cos(r)*i*1.7,vy:Math.sin(r)*i*1.7,vz:.8,drag:1.7,delay:.15,life:q(e,.9,1.9),size:Math.min(ym,Math.max(1,i*q(e,.03,.07))),ramp:W.Dust})}}function Cm(e,t,n,r,i,a){for(let o=J(e,r);o>0;o--){let r=e.random()*K,o=i*Math.sqrt(e.random())*1.1;e.particle({x:t+Math.cos(r)*o,y:n+Math.sin(r)*o,vx:q(e,.5,2),z:i*q(e,.6,1.5),vz:-i*q(e,.2,.42),delay:q(e,1.2,4)/a,life:q(e,1.4,2.6),size:e.random()<.3?1:.5,ramp:e.random()<.6?W.Fire:W.Spark})}}function wm(e,t,n,r,i,a){let o=r*1.55;e.blast({kind:G.Omen,x:t,y:n,size:o,life:i,color:[.95,.42,.24],tag:a})}function Tm(e,t,n,r,i){e.blast({kind:G.Omen,x:t,y:n,size:r*1.55,life:i,angle:1});for(let a=J(e,20+r*.9,6);a>0;a--){let a=e.random()*K,o=r*q(e,.45,1.2);e.particle({x:t+Math.cos(a)*o,y:n+Math.sin(a)*o,vx:-Math.cos(a)*o/i,vy:-Math.sin(a)*o/i,life:i*q(e,.75,1),size:1,ramp:e.random()<.5?W.Tracer:W.Dust})}}function Em(e,t,n,r,i,a){let o=Math.round(3+r/14);for(let s=0;s<o;s++){let c=s/o*K+e.random(),l=r*q(e,.25,.85),u=t+Math.cos(c)*l,d=n+Math.sin(c)*l;for(let t=J(e,5*a,3);t>0;t--)e.particle({x:u+q(e,-1,1),y:d+q(e,-.5,.5),vx:q(e,.8,1.8),vz:q(e,2.5,5),drag:.35,delay:i+e.random()*a,life:q(e,1.6,3.4),size:q(e,1,2.2),ramp:e.random()<.3?W.Fire:W.Smoke})}for(let o=J(e,r*1.6);o>0;o--){let o=e.random()*K,s=r*Math.sqrt(e.random())*1.3;e.particle({x:t+Math.cos(o)*s,y:n+Math.sin(o)*s,z:r*q(e,.3,.9),vx:q(e,.4,1.6),vz:-q(e,2.5,6),delay:i+e.random()*a,life:q(e,2.5,5),size:.5,ramp:e.random()<.35?W.Spark:W.Smoke})}}function Dm(e,t,n,r){let i=.7;Tm(e,t,n,r,i);let a=vm(e,.42,i);a.blast({kind:G.Ground,x:t,y:n,size:r,life:2.6}),a.flash(t,n,r*3.2,2.6),a.blast({kind:G.Cloud,x:t,y:n,size:r*.55,life:7.5,delay:.2});for(let[e,i,o]of[[.35,2.1,[1,.86,.6]],[.95,1.8,[1,.6,.3]],[1.7,1.5,[.8,.3,.2]]])a.blast({kind:G.Nova,x:t,y:n,size:r*i,life:1.7,delay:e,angle:+(e>.5),color:o});let o=vm(e,.6,i);Y(o,t,n,110,r),xm(o,t,n,38,r),Sm(a,t,n,52,r),Cm(a,t,n,110,r,1),Em(e,t,n,r,6,11)}function Om(e,t,n,r){let i=.45;Tm(e,t,n,r,i);let a=vm(e,.6,i);a.blast({kind:G.Ground,x:t,y:n,size:r,life:2.4,pace:1.1,color:[.85,1,1]}),a.blast({kind:G.Dome,x:t,y:n,size:r*.95,life:6,delay:.12}),a.flash(t,n,r*3.2,2.2),Y(vm(e,.75,i),t,n,62,r);for(let e=J(a,80,8);e>0;e--){let e=a.random()*K,i=r*.6*a.random();a.particle({x:t+Math.cos(e)*i,y:n+Math.sin(e)*i*.45,z:r*q(a,.1,.6),vx:Math.cos(e)*2+1,vz:r*q(a,.35,1.25),drag:1.1,delay:q(a,1.4,2.5),life:q(a,.8,1.9),size:a.random()<.4?2:1,ramp:a.random()<.75?W.Fire:W.Smoke})}xm(a,t,n,18,r),Sm(a,t,n,24,r),Cm(a,t,n,26,r,1),Em(e,t,n,r,4.5,6)}function km(e,t,n,r,i){let a=vm(e,.62),o=r*q(a,.8,1.15);if(a.blast({kind:G.Lance,x:t,y:n,size:o,life:1.5}),a.flash(t,n,r*2.4,1.1),Y(a,t,n,9,r*.9,.13),!i){a.blast({kind:G.Splash,x:t,y:n,size:o*.7,life:1.6,delay:.2});return}a.blast({kind:G.Molten,x:t,y:n,size:o*1.1,life:q(a,5,7.5),delay:.16});for(let e=J(a,12);e>0;e--){let e=a.random()*K,r=o*Math.sqrt(a.random())*.8;a.particle({x:t+Math.cos(e)*r,y:n+Math.sin(e)*r,vx:q(a,.4,1.6),vz:q(a,3,9),drag:.5,delay:q(a,.3,4.5),life:q(a,.8,1.8),size:a.random()<.4?1.5:1,ramp:a.random()<.7?W.Fire:W.Smoke})}}function Am(e,t,n){let r=.8;Tm(e,t,n,22,r);let i=vm(e,.55,r);i.flash(t,n,90,1.6),i.blast({kind:G.Burst,x:t,y:n,size:11,life:.8});for(let[e,r]of[[40,0],[30,.22]])i.blast({kind:G.Nova,x:t,y:n,size:e,life:1.2,delay:r,color:[1,.95,.82]});let a=Math.max(14,Math.round(44*i.density));for(let e=0;e<a;e++){let r=e/a*K+i.random()*.1,o=q(i,45,95);for(let e=0;e<7;e++)i.particle({x:t,y:n,vx:Math.cos(r)*o,vy:Math.sin(r)*o*.7,drag:.9,delay:e*.022,life:1.1-e*.09,size:e===0?1.5:e<4?1:.5,ramp:W.Spark})}}function jm(e,t,n,r){let i=1.5;Tm(e,t,n,r*.9,i);let a=vm(e,.42,i);a.blast({kind:G.Lance,x:t,y:n,size:r*1.05,life:1.5});for(let[e,i,o]of[[1.9,.08,[1,.93,.78]],[1.6,.34,[1,.6,.28]],[1.3,.64,[.9,.35,.2]],[1.05,1,[.76,.23,.17]]])a.blast({kind:G.Nova,x:t,y:n,size:r*e,life:2.1,delay:i,angle:1,color:o});a.flash(t,n,r*2.4,3),Y(vm(e,.6,i),t,n,90,r*.8);for(let e=J(a,480,30);e>0;e--){let e=a.random()*K,i=r*Math.sqrt(a.random()),o=1-i/r;a.particle({x:t+Math.cos(e)*i,y:n+Math.sin(e)*i*.8,vx:-Math.cos(e)*i*.28+1.5,vy:-Math.sin(e)*i*.2,vz:r*(.12+.4*o)*q(a,.6,1.4),drag:.35,delay:.15+i/r*.7+a.random()*1.1,life:q(a,.9,2),size:a.random()<.35?2:1,ramp:a.random()<.72?W.Fire:W.Smoke})}Em(e,t,n,r,5,13)}function Mm(e,t,n,r,i){let a=.2;Tm(e,t,n,r,a);let o=vm(e,.7,a);if(o.blast({kind:G.Ground,x:t,y:n,size:r,life:1.5,pace:1.8,color:[.8,1,1]}),o.blast({kind:G.Burst,x:t,y:n,size:r*.85,life:1.1}),o.flash(t,n,r*3,1),bm(o,t,n,16,r*.34,3,.25),Y(o,t,n,24,r),xm(o,t,n,6,r),bm(e,t,n,14,r*.3,5,1.6),i!==void 0)for(let e=J(o,22);e>0;e--){let a=i+q(o,-.5,.5),s=r*q(o,1,3);o.particle({x:t,y:n,vx:Math.cos(a)*s,vy:Math.sin(a)*s,vz:r*q(o,.4,1.3),gravity:r*2.4,life:q(o,.6,1.2),size:o.random()<.4?1.5:1,ramp:e%3==0?W.Fire:W.Dust})}}function Nm(e,t,n,r){e.blast({kind:G.Burst,x:t,y:n,size:r,life:.9}),e.flash(t,n,r*3,.8),Y(e,t,n,26,r*1.5),bm(e,t,n,5,r*.35,1.6,.2)}function Pm(e,t,n){e.blast({kind:G.Burst,x:t,y:n,size:6,life:1}),e.flash(t,n,18,.9),Y(e,t,n,20,8),bm(e,t,n,12,2,3,.2);for(let r=J(e,14);r>0;r--){let r=e.random()*K;e.particle({x:t,y:n,vx:Math.cos(r)*q(e,3,8),vy:Math.sin(r)*q(e,2,6),drag:1.8,life:q(e,.7,1.5),size:q(e,1,2),ramp:W.Dust})}}function Fm(e,t,n,r){if(e.blast({kind:G.Burst,x:t,y:n,size:2.8,life:.6}),e.flash(t,n,9,.35),Y(e,t,n,9,4.2),bm(e,t,n,4,1.4,1.8,.1),!r){Sm(e,t,n,8,3);return}let i=e.random()*K;for(let r=0;r<3;r++){let a=i+r/3*K+q(e,-.5,.5),o=q(e,3,6.5);e.blast({kind:G.Splash,x:t+Math.cos(a)*o,y:n+Math.sin(a)*o*.8,size:q(e,2.4,3.8),life:q(e,1,1.4),delay:r*.09})}}function Im(e,t,n,r){let i=Math.cos(r),a=Math.sin(r);for(let r=-3;r<=3;r++){let o=t+i*r*2.6+q(e,-.6,.6),s=n+a*r*2.6+q(e,-.6,.6),c=(r+3)*.09;e.particle({x:o,y:s,z:9,vz:-9/.35,delay:c,life:.35,size:1,ramp:W.Dust}),e.blast({kind:G.Burst,x:o,y:s,size:q(e,2.2,3.4),life:.8,delay:c+.35}),Y(e,o,s,5,4,c+.35)}}function Lm(e,t,n,r,i,a=14){e.blast({kind:G.Nova,x:t,y:n,size:r,life:.75,color:i});for(let i=J(e,a,3);i>0;i--){let i=e.random()*K;e.particle({x:t+Math.cos(i)*r*.45,y:n+Math.sin(i)*r*.45,vx:Math.cos(i)*1.4,vz:q(e,2.4,5.5),drag:1.4,delay:e.random()*.25,life:q(e,.6,1.2),size:e.random()<.3?1:.5,ramp:W.Gold})}}function Rm(e,t,n,r){let i=Math.min(30,6+Math.log10(Math.max(10,r))*4);for(let r=J(e,i,3);r>0;r--){let r=e.random()*K;e.particle({x:t,y:n,vx:Math.cos(r)*q(e,1,4.5),vy:Math.sin(r)*q(e,.5,2),vz:q(e,7,14),gravity:19,delay:e.random()*.4,life:q(e,.9,1.5),size:e.random()<.75?1:.5,ramp:W.Gold})}}function zm(e,t,n,r,i){let a=[[1.6,0,i],[1.15,.22,[1,.92,.72]],[.8,.45,i]];for(let[i,o,s]of a)e.blast({kind:G.Nova,x:t,y:n,size:r*i,life:1.7,delay:o,color:s});e.flash(t,n,r*2,1.4);for(let a=J(e,170,20);a>0;a--){let o=e.random()*K,s=r*Math.sqrt(e.random())*.6,c=r*q(e,.35,1.5),l={x:t+Math.cos(o)*s,y:n+Math.sin(o)*s,vx:Math.cos(o)*c,vy:Math.sin(o)*c*.8,vz:r*q(e,.5,1.6),gravity:r*1.5,drag:.7,delay:e.random()*.2,life:q(e,1.2,2.4),size:e.random()<.3?2:1,ramp:a%4==0?W.Gold:W.Country,color:i};e.particle({...l,delay:l.delay+.05,size:.5,life:l.life*.8}),e.particle(l)}}function Bm(e,t,n,r,i){let a=.6,o=r*q(e,1.2,2.2);for(let r=0;r<9;r++)e.particle({x:t+(r%3==2?q(e,-.6,.6):0),y:n,vz:o/a,delay:r*.03,life:a,size:r<2?1:.5,ramp:r<3?W.Tracer:W.Spark});let s=e.random()<.3,c=J(e,64,18),l=e.density>.5?3:2;for(let u=0;u<c;u++){let d=u%3==0,f=u/c*K+e.random()*.15,p=r*(d?.8:1.7)*q(e,.92,1.08),m={x:t,y:n,vx:Math.cos(f)*p,vz:Math.sin(f)*p,z:o,gravity:r*.5,drag:1.6,delay:a,life:q(e,1.1,2.1),size:d?.5:1,ramp:s||d?W.Gold:W.Country,color:i};for(let t=l-1;t>0;t--)e.particle({...m,delay:a+t*.07,life:m.life*.8,size:.5});e.particle(m)}e.blast({kind:G.Nova,x:t,y:n-o,size:r*.7,life:.5,delay:a,color:[1,.95,.8]}),e.flash(t,n-o,r*3,.9)}var Vm=[1,1,0],Hm=7,Um=.1;function X(e,t,n,r,i){let a=Math.cos(n),o=Math.sin(n);return{x:e+a*r-o*i,y:t+o*r+a*i}}function Z(e,t,n,r,i,a=W.Smoke,o=0){let s=J(e,r,6);for(let r=0;r<s;r++){let c=r/s*K+e.random()*.3,l=i*q(e,1.5,2.1);e.particle({x:t,y:n,vx:Math.cos(c)*l,vy:Math.sin(c)*l*.6,vz:.5,drag:1.9,delay:o+e.random()*.1,life:q(e,.9,1.7),size:q(e,1,2.2),ramp:a})}}function Wm(e,t,n,r,i){let a=1.4+r*.5;for(let o of[-1,1]){if(e.random()>e.density*i)continue;let s=e.random(),c=X(t.x+t.dx*s,t.y+t.dy*s,t.heading,n*q(e,.36,.46),o*r*.22);e.particle({...c,vx:-Math.sin(t.heading)*o*a,vy:Math.cos(t.heading)*o*a,vz:q(e,.6,1.8),gravity:5,drag:.9,delay:s*Um,life:q(e,.3,.7),size:r>3.4&&e.random()<.5?1:.5,ramp:W.Foam})}}function Gm(e,t,n,r,i,a,o,s){let c=1+Math.floor(o*(i>14?3.4:2.2));for(let l=0;l<c;l++){let c=X(t,n,r,((s*.37+l*.618)%1-.5)*.62*i,((s*.71+l*.31)%1-.5)*.4*a);e.random()<(.3+.6*o)*e.density&&e.particle({x:c.x+q(e,-.3,.3),y:c.y+q(e,-.2,.2),vx:q(e,.6,1.8),vz:q(e,2,4.5),drag:.35,life:q(e,1.4,2.8),size:q(e,.9,1.6+i*.04),ramp:W.Smoke}),e.random()<o*1.3*e.density&&e.particle({x:c.x+q(e,-.5,.5),y:c.y+q(e,-.3,.3),vz:q(e,1.5,4),vx:q(e,.2,.9),drag:.8,life:q(e,.35,.9),size:e.random()<.4?1.5:1,ramp:W.Fire}),o>.7&&e.random()<.05*e.density&&Y(e,c.x,c.y,5,3.5)}}function Km(e,t,n,r,i,a){let{length:o,width:s}=r,c=o/2;e.blast({kind:G.Burst,x:t,y:n,size:c*.8,life:1.1}),e.blast({kind:G.Splash,x:t,y:n+s*.4,size:c*.95,life:1.6,delay:.08}),e.blast({kind:G.Nova,x:t,y:n,size:c*1.7,life:1.1,angle:1,color:[1,.86,.6]}),e.flash(t,n,o*2.2,1.2),Y(e,t,n,12+o*1.6,c*1.3),o>9&&(e.blast({kind:G.Column,x:t,y:n,size:o*.62,life:3.6,delay:.12,angle:.9}),qm(e,t,n,9,o*.8,.12),Z(e,t,n,26,o*.7,W.Foam,.12),e.blast({kind:G.Slick,x:t,y:n,size:o*.85,life:a*1.7,delay:.5,angle:i}));let l=o>16?5:o>9?2:+(o>6);for(let r=0;r<l;r++){let u=X(t,n,i,(r%2==0?1:-1)*q(e,.14,.38)*o,q(e,-.2,.2)*s),d=(.1+(r+e.random()*.6)/l*.42)*a;e.blast({kind:G.Burst,...u,size:c*q(e,.3,.5),life:.9,delay:d}),e.flash(u.x,u.y,o,.6,d),Y(e,u.x,u.y,10,c*.9,d)}for(let r=J(e,a*(3+o*.7),6);r>0;r--){let c=e.random()*.62,l=X(t,n,i,(r%2==0?1:-1)*(.12+.2*e.random()+c*.15)*o,q(e,-.35,.35)*s),u=e.random()<.5;e.particle({...l,vx:q(e,.4,1.6),vz:q(e,2,5),drag:.4,delay:c*a,life:u?q(e,.4,1):q(e,1.6,3.2),size:q(e,1,1.4+o*.05),ramp:u?W.Fire:W.Smoke})}for(let r=J(e,a*(4+o*.8),6);r>0;r--){let r=Math.sqrt(e.random()),c=X(t,n,i,q(e,-.42,.42)*o*(1.1-r*.5),q(e,-.7,.7)*s);e.particle({...c,vz:.4,delay:(.2+r*.85)*a,life:q(e,.35,.9),size:e.random()<.25?1:.5,ramp:W.Foam})}e.blast({kind:G.Whirl,x:t,y:n,size:c*.9,life:1.4+a*.45,delay:a*.6});for(let r=J(e,4+o*.6,3);r>0;r--){let r=e.random()*K,i=c*q(e,.2,.9);e.particle({x:t+Math.cos(r)*i,y:n+Math.sin(r)*i*.8,vx:Math.cos(r)*.12,vy:Math.sin(r)*.12,delay:a*q(e,.4,.8),life:q(e,4,8),size:e.random()<.3?1:.5,ramp:W.Dust})}}function qm(e,t,n,r,i,a){let o=J(e,r,3),s=e.density>.5?15:8;for(let r=0;r<o;r++){let c=(r+e.random())/o*K,l=q(e,1.3,2.7),u=i*q(e,.55,1.5),d=Math.cos(c)*u/l,f=Math.sin(c)*u*.8/l,p=i*q(e,.8,1.15),m=p*l/2;e.particle({x:t,y:n,vx:d,vy:f,vz:m,gravity:p,delay:a,life:l,size:q(e,1,2),ramp:W.Spark});for(let r=1;r<s;r++){let i=r/s*l,o=r%3!=0;e.particle({x:t+d*i,y:n+f*i,z:m*i-p*i*i/2,vx:.5,delay:a+i,life:o?q(e,.3,.6):q(e,.9,1.7),size:o?1:q(e,1,1.8),ramp:o?W.Fire:W.Smoke})}e.blast({kind:G.Splash,x:t+d*l,y:n+f*l,size:q(e,1.8,3.4),life:1.1,delay:a+l})}}function Jm(e,t,n,{length:r},i){let a=r/2;e.blast({kind:G.Splash,x:t,y:n,size:a*.9,life:1.5}),e.blast({kind:G.Nova,x:t,y:n,size:a*1.6,life:1.1,delay:.1,color:i}),Z(e,t,n,8+r,a*.8,W.Foam);for(let o=J(e,16+r*1.5,6);o>0;o--){let r=e.random()*K;e.particle({x:t+Math.cos(r)*a*.4,y:n+Math.sin(r)*a*.3,vx:Math.cos(r)*q(e,1,4),vy:Math.sin(r)*q(e,.5,2),vz:q(e,6,12),gravity:9,drag:.9,delay:.15+e.random()*.4,life:q(e,1.1,2),size:e.random()<.3?1:.5,ramp:o%3==0?W.Gold:W.Country,color:i})}}function Ym(e,t,n,r){e.blast({kind:G.Splash,x:t,y:n,size:r,life:.9}),Z(e,t,n,8,r*.8,W.Foam)}function Xm(e,t,n,r,i,a){Ym(e,t,n,i.length*.55);for(let a=J(e,20,5);a>0;a--){let o=q(e,1.5,6),s=r+Math.PI+q(e,-.9,.9),c=X(t,n,r,-i.length*.4,q(e,-2,2));e.particle({...c,vx:Math.cos(s)*o,vy:Math.sin(s)*o,vz:q(e,.5,2.5),gravity:5,drag:1.6,delay:e.random()*.3,life:q(e,.4,1),size:e.random()<.4?1:.5,ramp:a%3==0?W.Dust:W.Foam})}e.blast({kind:G.Nova,x:t,y:n,size:i.length*.75,life:.7,angle:1,color:a})}function Zm(e,t,n,r,{length:i,width:a}){for(let a of[.34,-.3]){let o=X(t,n,r,a*i,0);e.blast({kind:G.Splash,...o,size:i*.34,life:1.3,delay:a>0?0:.25})}for(let o=J(e,14+i*3,8);o>0;o--){let s=o%2==0?1:-1,c=X(t,n,r,q(e,-.45,.45)*i,s*a*q(e,.1,.5)),l=q(e,.8,3);e.particle({...c,vx:-Math.sin(r)*s*l,vy:Math.cos(r)*s*l,drag:1,delay:e.random()*.7,life:q(e,.7,1.7),size:e.random()<.4?1:.5,ramp:W.Foam})}}function Qm(e,t,n,r,{length:i,width:a},o){for(let s=J(e,20+i*4,10);s>0;s--){let s=e.random(),c=X(t,n,r,(.5-s)*i+q(e,-.6,.6),q(e,-.5,.5)*a);e.particle({...c,vx:q(e,-.4,.4),vy:q(e,-.4,.4),delay:s*o+e.random()*.2,life:q(e,.5,1.3),size:e.random()<.3?1:.5,ramp:W.Foam})}e.blast({kind:G.Whirl,x:t,y:n,size:i*.36,life:1.6,delay:o*.55})}function $m(e,t,n,{length:r},i){for(let[a,o]of[[.75,0],[1.05,.18]])e.blast({kind:G.Nova,x:t,y:n,size:r*a+2,life:.9,delay:o,color:i});for(let a=J(e,26,8);a>0;a--)e.particle({x:t+q(e,-.35,.35)*r,y:n+q(e,-.5,.5),vx:q(e,.4,1.6),vz:q(e,3,8),drag:1.2,delay:e.random()*.5,life:q(e,.8,1.5),size:e.random()<.4?1:.5,ramp:a%4==0?W.Gold:W.Country,color:i})}function eh(e,t,n,{heading:r,size:i}){e.flash(t,n,9*i,.3),i>1&&(e.blast({kind:G.Burst,x:t,y:n,size:1.5*i,life:.35}),Z(e,t,n,7,2*i,W.Foam));let a=Math.cos(r),o=Math.sin(r);for(let r=J(e,13*i,4);r>0;r--){let s=q(e,3,20)*i,c=.16*s;e.particle({x:t+a*e.random(),y:n+o*e.random(),vx:a*s+q(e,-c,c),vy:o*s+q(e,-c,c),drag:4,life:q(e,.12,.4),size:i>1&&e.random()<.4?1.5:1,ramp:r%4==0?W.Spark:W.Fire})}for(let r=J(e,7*i,2);r>0;r--)e.particle({x:t+a*q(e,.5,2.2)*i,y:n+o*q(e,.5,2.2)*i,vx:a*q(e,1,4)+.5,vy:o*q(e,1,4),vz:q(e,.3,1.2),drag:2,delay:.06+e.random()*.1,life:q(e,.6,1.4),size:q(e,.9,1.7)*Math.sqrt(i),ramp:W.Smoke})}function th(e,t){let n=J(e,4,1);for(let r=0;r<n;r++){let i=r/n,a={x:t.x+t.dx*i,y:t.y+t.dy*i,delay:i*Um};e.particle({...a,life:.16,size:1,ramp:W.Spark}),r%2==0&&e.particle({...a,vx:.4,life:q(e,.4,.9),size:.5,ramp:W.Smoke})}}function nh(e,t,n,r,i){let a=Math.max(1,Math.hypot(r-t,i-n)),o=a/60,s=(r-t)/a,c=(i-n)/a;for(let r=J(e,5,2);r>0;r--){let r=q(e,-.5,.5);e.particle({x:t-c*r+s,y:n+s*r+c,vx:s*60+q(e,-2.5,2.5),vy:c*60+q(e,-2.5,2.5),delay:e.random()*Um,life:o,size:.5,ramp:W.Tracer})}e.random()<.35*e.density&&Y(e,r,i,4,2.4,o)}function rh(e,t,n,r){e.blast({kind:G.Burst,x:t,y:n,size:5.5*r,life:.9}),e.blast({kind:G.Column,x:t,y:n,size:8.5*r,life:4+r,pace:1.15-.25*r,angle:1,color:Vm});for(let i=0;i<Math.ceil(r);i++)e.blast({kind:G.Nova,x:t,y:n,size:(15+i*7)*r,life:1.1+i*.3,delay:i*.2,angle:1,color:[1,.9,.7]});e.flash(t,n,34*r,2.6),Z(e,t,n,34*r,9*r,W.Dust,.15),Y(e,t,n,40*r,8*r),Y(e,t,n,16*r,5*r,.5);for(let i=J(e,56*r,8);i>0;i--){let a=i%2==0?1:-1,o=q(e,6,22)*r;e.particle({x:t+a,y:n+q(e,-.4,.4),vx:a*o,vz:q(e,.5,4),drag:2.6,delay:e.random()*1.2,life:q(e,.4,1.1),size:q(e,1,2.4),ramp:i%5==0?W.Smoke:W.Fire})}for(let i=J(e,90*r,8);i>0;i--){let a=e.random(),o=a<.4&&i%3!=0;e.particle({x:t+q(e,-1,1)*r,y:n+q(e,-.4,.4),vx:o?q(e,-.4,.8):q(e,.6,2.2),vz:q(e,5,19)*(o?1:.7),drag:.8,delay:a*2.4,life:o?q(e,.4,1):q(e,2.4,5),size:q(e,1,o?2.4:3.2),ramp:o?W.Fire:W.Smoke})}}function ih(e,t,n,r,i){let a=Math.hypot(t.dx,t.dy);if(a===0)return;let o=t.dx/a,s=t.dy/a,c=J(e,3+4*r);for(let i=0;i<c;i++){let a=(i+e.random())/c,l=q(e,2,9)*r;e.particle({x:t.x+t.dx*a-o*n,y:t.y+t.dy*a-s*n,vx:-o*l+q(e,-1,1)*r,vy:-s*l+q(e,-1,1)*r,drag:2,delay:a*Um,life:q(e,.18,.55)*(.7+.4*r),size:q(e,.7,1+r*.9),ramp:i%6==5?W.Spark:W.Fire})}if(!i)return;let l=J(e,1+a*.45*r,1);for(let i=0;i<l;i++){let a=(i+e.random())/l;e.particle({x:t.x+t.dx*a-o*(n+1.5*r),y:t.y+t.dy*a-s*(n+1.5*r),vx:q(e,.1,.8),vy:q(e,-.3,.3),delay:.12+a*Um,life:q(e,1.6,3.6)*(.6+.4*r),size:q(e,.8,1.2+r*.8),ramp:W.Smoke})}}function ah(e,t,n){let r=Math.cos(t.heading),i=Math.sin(t.heading);for(let a of[-1,1])for(let o=J(e,2);o>0;o--){let o=e.random();e.particle({x:t.x+t.dx*o-i*a*n*.3,y:t.y+t.dy*o+r*a*n*.3,vx:-i*a*q(e,2,5)-r*2,vy:r*a*q(e,2,5)-i*2,drag:2.2,delay:o*Um,life:q(e,.4,.9),size:.5,ramp:W.Foam})}}function oh(e,t,n){e.blast({kind:G.Burst,x:t,y:n,size:3.2,life:.5}),e.flash(t,n,14,.6),Z(e,t,n,20,4.2),Y(e,t,n,12,5)}function sh(e,t,n){let r=Math.hypot(t.dx,t.dy);if(r===0)return;let i=t.dx/r,a=t.dy/r,o=J(e,2+r*.9,1);for(let r=0;r<o;r++){let s=(r+.5)/o,c={x:t.x+t.dx*s-i*n*.45,y:t.y+t.dy*s-a*n*.45,delay:s*Um};e.particle({...c,vx:q(e,0,.5),life:q(e,.9,1.7),size:q(e,.6,1.1),ramp:W.Smoke}),r%2==0&&e.particle({...c,life:.22,size:1,ramp:W.Spark})}}function ch(e,t,n){e.blast({kind:G.Splash,x:t,y:n,size:8,life:1.7}),e.blast({kind:G.Burst,x:t,y:n,size:3.4,life:.7,delay:.12}),e.flash(t,n,18,1),Z(e,t,n,30,6,W.Foam),bm(e,t,n,22,2.2,2.6,.1),Y(e,t,n,14,6,.1);for(let r=J(e,40,8);r>0;r--){let r=e.random()*K;e.particle({x:t+q(e,-1,1),y:n+q(e,-.5,.5),vx:Math.cos(r)*q(e,.5,4),vy:Math.sin(r)*q(e,.3,2),vz:q(e,6,17),gravity:15,life:q(e,1,2),size:e.random()<.3?1:.5,ramp:W.Foam})}}function lh(e,t,n,r){let i=Math.hypot(t.dx,t.dy),a=Math.min(6,Math.max(1,Math.round(i/.6)));for(let i of[-1,1])for(let o=0;o<a;o++){if(e.random()>e.density)continue;let s=(o+.5)/a,c=X(t.x+t.dx*s,t.y+t.dy*s,t.heading,-n*.28,i*r*.42);e.particle({...c,delay:s*Um,life:q(e,.7,1)*(.6+r*.09),size:.5,ramp:W.Foam})}}function uh(e,t,n,r,{length:i}){for(let a=J(e,18+i*2,5);a>0;a--){let a=X(t,n,r,-e.random()*i*1.2,q(e,-.8,.8)),o=q(e,1,9);e.particle({...a,vx:-Math.cos(r)*o+q(e,-1.4,1.4),vy:-Math.sin(r)*o+q(e,-1.4,1.4),vz:q(e,0,1.6),drag:2.2,delay:e.random()*.45,life:q(e,.5,1.4),size:e.random()<.4?1.5:1,ramp:W.Dust})}}function dh(e,t,n,r,{width:i}){for(let a of[-1,1]){let o=X(t,n,r,0,a*i*.15);for(let t=J(e,7,2);t>0;t--){let t=q(e,1,5);e.particle({...o,vx:-Math.cos(r)*t+q(e,-.8,.8),vy:-Math.sin(r)*t+q(e,-.8,.8),vz:q(e,.2,1.2),drag:2.4,delay:e.random()*.12,life:q(e,.4,.9),size:e.random()<.4?1:.5,ramp:W.Smoke})}}}function fh(e,t,n,r,i){let a=J(e,26,6);for(let o=0;o<a;o++){let s=o/a,c=X(t,n,r,(s-.35)*i,q(e,-.4,.4));e.particle({...c,vx:q(e,.2,1.4),vy:q(e,-.6,.6),vz:q(e,.4,1.6),drag:1.2,delay:s*.28,life:q(e,.6,1.5),size:e.random()<.4?1.5:1,ramp:W.Foam})}let o=X(t,n,r,i*.55,0);Y(e,o.x,o.y,8,3.5,.26),e.flash(o.x,o.y,8,.4,.26)}function ph(e,t,{length:n},r,i){Nm(e,t.x,t.y,n*.42);let a=n>Hm?3:1;for(let n=0;n<a;n++){let r=ke(t,.12+n*.12);e.blast({kind:G.Canopy,x:r.x+q(e,-2.5,2.5),y:r.y+q(e,-2.5,2.5),size:q(e,1.2,1.5),life:q(e,5,6.5),delay:.35+n*.4,color:i})}hh(e,t,24+n*4);for(let n=J(e,10,3);n>0;n--){let r=e.random()*K;e.particle({x:t.x,y:t.y,vx:Math.cos(r)*q(e,2,8),vy:Math.sin(r)*q(e,2,7),z:5,vz:-q(e,1,3),drag:1.1,life:q(e,1.2,2.4),size:e.random()<.4?1:.5,ramp:n%2==0?W.Fire:W.Country,color:[.7,.72,.76]})}let{seconds:o}=t,s=ke(t,1),c=n*.45+1;if(e.blast({kind:G.Burst,...s,size:c,life:1,delay:o}),e.flash(s.x,s.y,n*2,.7,o),Y(e,s.x,s.y,16,c*1.4,o),r){bm(e,s.x,s.y,30,c*.4,6,o+.2);for(let t=J(e,26,5);t>0;t--)e.particle({x:s.x+q(e,-.35,.35)*c,y:s.y+q(e,-.25,.25)*c,vx:q(e,.2,.9),vz:q(e,1.5,4),drag:.7,delay:o+.3+e.random()*4,life:q(e,.4,.9),size:q(e,.8,1.7),ramp:W.Fire});Z(e,s.x,s.y,18,c*1.2,W.Dust,o)}else e.blast({kind:G.Splash,...s,size:c*1.2,life:1.5,delay:o+.05}),Z(e,s.x,s.y,14,c,W.Foam,o)}function mh(e,t,{length:n}){hh(e,t,26);let r=(t.delay??0)+t.seconds,i=ke(t,1);e.blast({kind:G.Splash,...i,size:n*.8,life:1.4,delay:r}),e.blast({kind:G.Burst,...i,size:n*.35,life:.7,delay:r})}function hh(e,t,n){let r=J(e,n,8);for(let n=0;n<r;n++){let i=(n+e.random())/r,a=ke(t,i),o=n%5<2;e.particle({x:a.x+q(e,-.4,.4),y:a.y+q(e,-.4,.4),vx:q(e,.1,.9),vz:q(e,.4,1.6),delay:(t.delay??0)+i*t.seconds,life:o?q(e,.3,.8):q(e,1.2,2.6),size:q(e,.7,1.7)*(1.2-.4*i),ramp:o?W.Fire:W.Smoke})}}function gh(e,t,n,r,{length:i},a){let o=i*.6,s=Math.cos(r),c=Math.sin(r),l=(e,r)=>({x:t-c*e+s*r,y:n+s*e+c*r});e.blast({kind:G.Splash,x:t,y:n,size:o,life:1.4}),e.blast({kind:G.Nova,...l(0,i*.5),size:i*1.5,life:1.6,delay:.15,color:a,angle:1}),Z(e,t,n,24,o,W.Foam);for(let t=J(e,54,12);t>0;t--){let n=t%3,r=q(e,-.35,.35)*i,o=r*.5+q(e,-.6,.6),u=q(e,2.6,4.2),d={...l(r*.4,i*.35),vx:s*u-c*o,vy:c*u+s*o,delay:.5+n*.9+e.random()*.6,life:q(e,1.8,3)};e.particle({...d,size:1,ramp:W.Country,color:a}),e.particle({...d,delay:d.delay+.18,vz:q(e,.4,1),size:.5,ramp:W.Dust})}for(let t=J(e,54,8);t>0;t--)e.particle({...l(q(e,-.7,.7)*i,q(e,.2,.9)*i),vx:s*30+q(e,-5,5),vy:c*30+q(e,-5,5),delay:.3+e.random()*3.6,life:q(e,.18,.36),size:.5,ramp:W.Tracer});for(let t=0;t<6;t++){let n=l(q(e,-1,1)*i,q(e,.9,2.1)*i),r=.5+t*.5+e.random()*.25;e.blast({kind:G.Burst,...n,size:q(e,2,3.4),life:.8,delay:r}),e.flash(n.x,n.y,9,.4,r),Y(e,n.x,n.y,7,3.8,r),Z(e,n.x,n.y,6,1.6,W.Dust,r)}for(let t of[-1,1])for(let n=0;n<3;n++){let r=l(t*i*.95,i*(.3+n*.5));bm(e,r.x,r.y,11,2.2,5,.3+n*.35)}}var _h={way:78,seconds:4.2},vh=48,yh=30,bh=.36,xh=[[-1,-1],[-1,1],[1,-1],[1,1]],Sh=.42;function Ch(e,t,n,r,{length:i},a,o){let s=(e,i)=>X(t,n,r,e,i),c=_h.way/_h.seconds,l=e=>.15+Math.max(0,e+8)/c,u=Math.max(8,J(e,34/Math.sqrt(1+o)));for(let t=0;t<u;t++){let n=t%4-1.5,r=((t+.5)/u-Sh)*vh*(Math.abs(n)<1?1.12:.88),i=s(r+q(e,-1.2,1.2),n*yh*.27+q(e,-2.2,2.2)),o=l(r)+q(e,0,.35);Th(e,i,q(e,1.75,2.45),q(e,4,5.4),o,a)}for(let t=J(e,40,8);t>0;t--){let n=(e.random()-Sh)*vh,o=t%2==0?1:-1;e.particle({...s(n,o*i*.12),vx:-Math.sin(r)*o*q(e,2,6),vy:Math.cos(r)*o*q(e,2,6),drag:1.6,delay:l(n),life:q(e,.4,.8),size:.5,ramp:W.Country,color:a})}for(let[t,n]of xh){let r=s(t*vh*.5+vh*(.5-Sh),n*yh*.62);e.flash(r.x,r.y,9,4.5,.2);for(let t=J(e,74,8);t>0;t--){let n=e.random();e.particle({x:r.x+q(e,-.4,.4),y:r.y,vx:q(e,.6,2.6),vz:q(e,4,9),drag:.5,delay:.2+n*4.2,life:q(e,1.2,2.9),size:q(e,1,2.4),ramp:t%4==0?W.Smoke:W.Country,color:a})}Y(e,r.x,r.y,5,3,.2)}for(let t=J(e,60,10);t>0;t--){let t=s((e.random()-Sh)*vh,q(e,-.5,.5)*yh),n=e.random()*K;e.particle({...t,vx:Math.cos(n)*26,vy:Math.sin(n)*26,delay:q(e,4.4,8),life:q(e,.18,.34),size:.5,ramp:W.Tracer})}}function wh(e,t,n,r){e.blast({kind:G.Beacon,x:t,y:n,size:92,color:r,life:7.5,angle:bh})}function Th(e,t,n,r,i,a){e.blast({kind:G.Canopy,...t,size:n,life:r,delay:i,color:a});for(let a=J(e,6,2);a>0;a--){let a=e.random()*K,o=n*q(e,.7,1.7);e.particle({...t,vx:Math.cos(a)*o,vy:Math.sin(a)*o*.65,vz:.6,drag:1.7,delay:i+r*Eh,life:q(e,.5,1.1),size:1,ramp:W.Dust})}}var Eh=.74,Dh=Math.PI*2;function Q(e,t,n){return t+(n-t)*e.random()}function $(e,t){return e.random()<t*(.35+.65*e.density)}function Oh(e,t,n){let r=Q(e,-n,n);return[t.x-Math.sin(t.way)*r+Q(e,-.6,.6),t.y+Math.cos(t.way)*r+Q(e,-.6,.6)]}function kh(e,t,n,r){let[i,a]=Oh(e,t,r),o=e.random()>t.balance,s=t.way+(o?Math.PI:0)+Q(e,-.3,.3),c=Math.cos(s),l=Math.sin(s),u=Q(e,2.4,4),d=Q(e,26,36);e.particle({x:i-c*u,y:a-l*u,life:.14,size:1,ramp:W.Tracer});for(let t=0;t<n;t++)e.particle({x:i-c*u,y:a-l*u,vx:c*d,vy:l*d,delay:t*.07,life:u*Q(e,1.4,2)/d,size:.5,ramp:W.Tracer});e.particle({x:i+c*u*.7,y:a+l*u*.7,vz:2.4,delay:u*1.6/d,life:.5,size:.5,ramp:e.random()<.5?W.Spark:W.Dust})}function Ah(e,t,n,r,i,a){let o=Q(e,.55,.85);for(let a=0;a<3;a++)e.particle({x:t,y:n,vx:(r-t)/o,vy:(i-n)/o,vz:34*o/2,gravity:34,delay:a*.035,life:o,size:a===0?1:.5,ramp:a===0?W.Tracer:W.Smoke});jh(e,r,i,a,o)}function jh(e,t,n,r,i=0){e.blast({kind:G.Burst,x:t,y:n,size:r,life:.5+r*.09,delay:i}),e.flash(t,n,5+r*3,.35,i),Y(e,t,n,1+r,1.6+r*.9,i)}function Mh(e,t,n,r){for(let i=0;i<n;i++){let[n,i]=Oh(e,t,r);e.particle({x:n,y:i,vz:Q(e,.2,1.1),life:Q(e,.9,2),size:Q(e,.6,1.2),ramp:W.Fire}),e.random()<.4&&e.particle({x:n,y:i,vx:Q(e,-.8,1.6),vz:Q(e,2.5,6),gravity:-1,life:Q(e,.8,1.7),size:.5,ramp:W.Spark})}}function Nh(e,t){let n=Math.cos(t.way),r=Math.sin(t.way);if($(e,.45)){let[i,a]=Oh(e,t,3);e.particle({x:i,y:a,vx:n*1.6,vy:r*1.6,vz:.8,drag:1.5,life:Q(e,.5,1),size:e.random()<.3?1:.5,ramp:W.Dust})}$(e,.05)&&Ph(e,t.x-n*.5,t.y-r*.5,t.taker)}function Ph(e,t,n,r){let i=1.5;for(let r=0;r<4;r++)e.particle({x:t,y:n,z:r*.5,delay:r*.05,life:i-r*.05,size:.5,ramp:W.Foam});for(let a=0;a<6;a++)e.particle({x:t+.5+a%3*.5,y:n,z:1.5+(a<3?0:.5)-(a%3==1?.25:0),vx:.12,delay:.22+a%3*.05,life:i-.3,size:.6,ramp:W.Country,color:r})}function Fh(e,t){if($(e,.18+t.heat*.5)&&kh(e,t,1+e.random()*2|0,3.5),$(e,.1+t.heat*.3)){let[n,r]=Oh(e,t,3.5);Y(e,n,r,2,2)}if($(e,.05)){let[n,r]=Oh(e,t,3);bm(e,n,r,1,1,1.4)}}function Ih(e,t){let n=1+Math.floor(t.heat*2.4);for(let r=0;r<n;r++)$(e,.5)&&kh(e,t,2+(e.random()*3|0),4);if($(e,.02+t.heat*.11)&&Lh(e,t,6),$(e,.08+t.heat*.16)){let[n,r]=Oh(e,t,4);Y(e,n,r,2+t.heat*3,2.4)}if($(e,.03+t.heat*.1)){let[n,r]=Oh(e,t,4);bm(e,n,r,1.5,1.2+t.heat*.5,1.8)}}function Lh(e,t,n){let[r,i]=Oh(e,t,3.5),a=e.random()<t.balance?1:-1,o=Math.cos(t.way)*a,s=Math.sin(t.way)*a,c=Math.max(1.1,t.room*Q(e,.45,.8));Ah(e,r-o*n,i-s*n,r+o*Q(e,.5,2.5),i+s*Q(e,.5,2.5),c)}function Rh(e,t){let n=Math.cos(t.way),r=Math.sin(t.way);if($(e,.3))for(let i=-3;i<=3;i++){let a=Math.abs(i)*.75;e.particle({x:t.x-n*(2+a)-r*i*.75,y:t.y-r*(2+a)+n*i*.75,vx:n*13,vy:r*13,drag:1.4,life:.6,size:i===0?1.5:1,ramp:W.Country,color:[.55+t.taker[0]*.45,.55+t.taker[1]*.45,.55+t.taker[2]*.45]})}for(let i=0;i<2;i++){if(!$(e,.7))continue;let[i,a]=Oh(e,t,3);e.particle({x:i-n*1.5,y:a-r*1.5,vx:n*Q(e,5,11),vy:r*Q(e,5,11),vz:.8,drag:2,life:Q(e,.5,1),size:Q(e,.7,1.5),ramp:W.Dust})}$(e,.3+t.heat*.4)&&kh(e,t,3,3.5),$(e,.05+t.heat*.12)&&jh(e,t.x+n*Q(e,1,4),t.y+r*Q(e,1,4),Math.max(1.1,t.room*Q(e,.4,.75)))}function zh(e,t,n,r){let i=Math.atan2(r-t.y,n-t.x),a=Math.hypot(n-t.x,r-t.y);if($(e,.07+t.heat*.13)){let a=Math.max(1.1,Math.min(3.4,t.room*Q(e,.45,.8)));Ah(e,t.x-Math.cos(i)*5,t.y-Math.sin(i)*5,n+Q(e,-2.5,2.5),r+Q(e,-2,2),a)}if($(e,.12+t.heat*.2)){let t=i+Math.PI+Q(e,-.35,.35),o=e.random()<.5?.09:-.09;for(let i=0;i<6;i++){let s=t+(i-2.5)*o;e.particle({x:n+Math.cos(s)*1.5,y:r+Math.sin(s)*1.5,vx:Math.cos(s)*30,vy:Math.sin(s)*30,delay:i*.05,life:Math.min(.8,a*1.15/30),size:.5,ramp:W.Tracer})}e.flash(n,r,6,.3)}$(e,.18)&&bm(e,n,r,1.2,1.4,2),t.heat>.3?Ih(e,{...t,heat:t.heat*.7}):Fh(e,t)}function Bh(e,t){if(Ih(e,t),Mh(e,t,1+ +(e.random()<.5*e.density),4),$(e,.09)){let[n,r]=Oh(e,t,4);jh(e,n,r,Math.max(1.1,t.room*Q(e,.35,.65)))}if($(e,.1)){let[n,r]=Oh(e,t,4);bm(e,n,r,1.5,1.6,2.4)}}function Vh(e,t,n,r){let i=Math.max(r,t.room*(.85+.6*t.heat));if(n%9==0){let[n,r]=Oh(e,t,Math.min(4,i));jh(e,n,r,i*Q(e,.75,1.1))}n%22==0&&(e.blast({kind:G.Molten,x:t.x,y:t.y,size:i*1.25,life:4}),e.flash(t.x,t.y,i*5,2.4));for(let n=0;n<4;n++)e.random()>.25+.65*e.density||e.particle({x:t.x+Q(e,-.35,.35)*i,y:t.y+Q(e,-.2,.2)*i,vx:Q(e,.5,1.5),vz:i*Q(e,.9,1.9),drag:.35,life:Q(e,1.6,3.4),size:Math.max(r*.2,Math.min(1.5,i*Q(e,.15,.35))),ramp:n===0?W.Fire:W.Smoke});if($(e,.35)){let n=e.random()*Dh;e.particle({x:t.x,y:t.y,vx:Math.cos(n)*i*1.4,vy:Math.sin(n)*i,vz:i*Q(e,1.4,2.6),gravity:i*2.4,life:Q(e,.8,1.4),size:Math.max(.5,r*.2),ramp:W.Spark})}}var Hh=5;function Uh(e,t,n,{length:r,width:i},a,o){let s=r/2,c=Te*o,l=nt*o,u=(e,o)=>X(t,n,a,e*r,o*i);for(let t=0;t<9;t++){let n=Math.sqrt(t/9),i=u((t%2==0?1:-1)*(.4-n*.34),q(e,-.25,.25)),a=n*c*.94;e.blast({kind:G.Burst,...i,size:s*q(e,.2,.34),life:.7,delay:a}),e.flash(i.x,i.y,r*.8,.4,a),Y(e,i.x,i.y,7,s*.7,a)}e.flash(t,n,r*5,2.4,c),e.blast({kind:G.Burst,x:t,y:n,size:s*1.7,life:1.7,delay:c}),e.blast({kind:G.Column,x:t,y:n-i*.1,size:r*.85,life:5.4,pace:.85,delay:c+.05,angle:1});for(let[r,i]of[[2.6,0],[3.7,.18]])e.blast({kind:G.Nova,x:t,y:n,size:s*r,life:1.9,delay:c+i,angle:1,color:[1,.9,.72]});Y(e,t,n,90,s*1.6,c),Z(e,t,n,54,r*.9,W.Foam,c+.05),qm(e,t,n,20,r,c);for(let t of[-.42,-.14,.14,.42]){let n=u(t,.3);e.blast({kind:G.Splash,...n,size:s*q(e,.5,.68),life:1.7,delay:l+Math.abs(t)*.35})}e.blast({kind:G.Burst,x:t,y:n,size:s*.95,life:1.3,delay:l}),e.flash(t,n,r*2.6,1.2,l),Y(e,t,n,34,s*1.1,l),Z(e,t,n,40,r*.8,W.Foam,l),e.blast({kind:G.Slick,x:t,y:n,size:r*.92,life:o*1.6,delay:l,angle:a});let d=o*.9-l;for(let t=0;t<9;t++){let n=(t+e.random()*.7)/9,i=u((t%2==0?1:-1)*(.16+n*.22+e.random()*.12),q(e,-.2,.2)),a=l+.5+n*d*.8;e.blast({kind:G.Burst,...i,size:s*q(e,.24,.52)*(1-n*.35),life:1,delay:a}),e.flash(i.x,i.y,r,.6,a),Y(e,i.x,i.y,10,s*.8,a)}for(let t=J(e,300,24);t>0;t--){let n=e.random(),r=t%2==0?1:-1,i=e.random()<.45*(1-n*.5);e.particle({...u(r*(.1+n*.2+q(e,-.06,.1)),q(e,-.3,.3)),vx:i?q(e,0,1):q(e,1.2,3.6),vz:i?q(e,3,8):q(e,6,13),drag:.32,delay:l+n*d*.86,life:i?q(e,.5,1.1):q(e,2.4,5),size:i?q(e,1,2.4):q(e,1.6,4),ramp:i?W.Fire:W.Smoke})}let f=o*.9;for(let t=J(e,260,24);t>0;t--){let t=Math.sqrt(e.random());e.particle({...u(q(e,-.62,.62)*(1.1-t*.55),q(e,-.9,.9)*(1.2-t*.3)),vz:q(e,.2,1),delay:l+t*(f*1.12-l),life:q(e,.4,1.1),size:q(e,.5,1.6),ramp:W.Foam})}e.blast({kind:G.Whirl,x:t,y:n,size:s*1.5,life:6.5,delay:f*.86});let p=o*1.13;return e.flash(t,n,r*2.4,1.3,p),e.blast({kind:G.Column,x:t,y:n,size:r*.44,life:3.2,delay:p,angle:.25}),e.blast({kind:G.Nova,x:t,y:n,size:s*2.3,life:2,delay:p,angle:1,color:[.86,.94,1]}),Z(e,t,n,40,r*.7,W.Foam,p),Wh(e,r,c)}function Wh(e,t,n){let r=e.random()*K;return Array.from({length:Hh},(i,a)=>({heading:r+(a+q(e,-.3,.3))*(K/Hh),way:t*q(e,.75,1.35),seconds:q(e,1.7,2.5),delay:n+a*.05}))}var Gh=function(e){return e[e.Advance=0]=`Advance`,e[e.Skirmish=1]=`Skirmish`,e[e.Battle=2]=`Battle`,e[e.Breakthrough=3]=`Breakthrough`,e[e.Siege=4]=`Siege`,e[e.Furnace=5]=`Furnace`,e}({}),Kh=.86,qh=14,Jh=160,Yh=.22,Xh=3,Zh=.66,Qh=30,$h=260,eg=3;function tg(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^n*1274126177,i=Math.imul(r^r>>>13,1103515245);return((i^i>>>16)>>>0)/4294967296}function ng(e,t,n){let r=e/Qh,i=t/Qh,a=Math.floor(r),o=Math.floor(i),s=e=>e*e*(3-2*e),c=s(r-a),l=s(i-o),u=e=>(tg(a,o,e)*(1-c)+tg(a+1,o,e)*c)*(1-l)+(tg(a,o+1,e)*(1-c)+tg(a+1,o+1,e)*c)*l,d=n/$h,f=Math.floor(d),p=s(d-f);return u(f)*(1-p)+u(f+1)*p}function rg(e){return Math.sqrt(e)*(.45+.55*e)}var ig=class{constructor(e){this.sense=e,this.stretches=new Map,this.ticks=0}clear(){this.stretches.clear()}taken(e,t,n,r){if(n===r||r===0)return;let i=(t/8|0)*8192+(e/8|0),a=this.stretches.get(i);if(a===void 0){this.stretches.set(i,{key:i,taker:r,loser:n,x:e,y:t,dx:0,dy:0,pace:1,back:0,still:0,heat:this.nextDoor(i,n,r),kind:0,balance:1,hottest:!1,room:1.6});return}if(a.still=0,r===a.loser&&n===a.taker){if(a.back++,a.back>a.pace){a.taker=r,a.loser=n;let e=a.back;a.back=a.pace,a.pace=e,a.dx=-a.dx,a.dy=-a.dy}}else (n!==0||a.loser===0)&&(a.loser=n),a.taker=r,a.pace++;a.dx=a.dx*.8+(e-a.x)*.2,a.dy=a.dy*.8+(t-a.y)*.2,a.x=e,a.y=t}nextDoor(e,t,n){let r=0;for(let i of[-8192,0,8192])for(let a of[-1,0,1]){let o=this.stretches.get(e+i+a);o?.taker===n&&o.loser===t&&(r=Math.max(r,o.heat))}return r}tick(){this.ticks++;let e=new Map;for(let[t,n]of this.stretches){n.pace*=Kh,n.back*=Kh,n.still++;let r=this.fought(n);if(n.still>(r?Jh:qh)){this.stretches.delete(t);continue}if(n.still>10&&(this.ticks+t)%6==0&&!this.settle(n)){this.stretches.delete(t);continue}if(this.judge(n),n.loser===0)continue;let i=Math.min(n.taker,n.loser)*65536+Math.max(n.taker,n.loser),a=e.get(i);a===void 0?e.set(i,[n]):a.push(n)}for(let t of e.values())this.measure(t)}fought(e){return e.loser!==0&&(this.sense.attack(e.taker,e.loser)>0||this.sense.attack(e.loser,e.taker)>0)}settle(e){let{sense:t}=this;for(let n=0;n<=5;n++)for(let r=0;r<Math.max(1,n*4);r++){let i=r/Math.max(1,n*4)*Math.PI*2,a=Math.round(e.x+Math.cos(i)*n),o=Math.round(e.y+Math.sin(i)*n);if(t.ownerAt(a,o)===e.taker){for(let[n,r]of[[1,0],[-1,0],[0,1],[0,-1]])if(t.ownerAt(a+n,o+r)===e.loser)return e.x=a,e.y=o,e.dx=n*.5,e.dy=r*.5,!0}}return!1}judge(e){let{sense:t}=this;if(e.hottest=!1,e.loser===0){e.heat*=1-Yh,e.kind=0,e.balance=1;return}let n=Math.max(1e-6,t.usual()),r=Math.hypot(e.dx,e.dy)||1,i=e.dx/r*4,a=e.dy/r*4,o=t.troopsAt(e.taker,e.x-i,e.y-a)/n,s=t.troopsAt(e.loser,e.x+i,e.y+a)/n;e.balance=o/Math.max(1e-6,o+s);let c=Math.min(o,s*1.6),l=rg(Math.min(1,c/Xh)),u=t.attack(e.loser,e.taker)>0;u?l=l*1.15+.08:l*=Zh,l*=.6+.75*ng(e.x,e.y,this.ticks),l+=Math.min(.2,e.back*.12),e.still>25&&(l*=.75),e.heat+=(Math.min(1,l)-e.heat)*Yh,e.heat<.16?e.kind=0:e.heat>.72&&(u||e.back>.4)?e.kind=5:e.pace>9&&e.pace>e.back*4&&e.heat<.72?e.kind=3:e.heat<.36?e.kind=1:e.kind=2}measure(e){let{sense:t}=this,n=e[0];for(let t of e)t.heat>n.heat&&(n=t);e.length>=eg&&n.heat>.4&&(n.hottest=!0);let r=Math.min(t.tilesOf(e[0].taker),t.tilesOf(e[0].loser)),i=Math.min(1.1+Math.sqrt(e.length)*.95,1.1+Math.sqrt(r)*.045);for(let t of e)t.room=Math.min(7,i*(.8+.5*t.heat))}},ag=7,og={[Nt]:14,[Pt]:7,[ot]:5,[ct]:3,[Fe]:3.2},sg={[zt]:1.4,[xt]:2,[Pe]:2},cg=1.8,lg=50,ug={[Nt]:1,[Pt]:1,[ot]:2,[ct]:1,[Fe]:3},dg={[zt]:1,[xt]:1,[Pe]:1,[ft]:3},fg=16,pg=.44,mg=new Set([Ct,Ot,Et]),hg={[Pt]:1e3,[Nt]:6e3,[ot]:600},gg={[mt]:1.2,[Ct]:2.6,[Ot]:4.2,[Et]:5},_g={[We]:[.1,.4],[Ct]:[.45,1.1],[Ot]:[.7,2]},vg=3,yg=95,bg=10,xg=40,Sg=170,Cg=2.4,wg=new Set([Vt,Ut]),Tg=16,Eg=20,Dg=18,Og=1.1,kg=150,Ag=3,jg=6,Mg=10,Ng=class{constructor(e,t,n,r,i=Math.random){this.out=e,this.mapW=t,this.colorOf=n,this.view={minX:0,minY:0,maxX:0,maxY:0},this.zoom=1,this.forts=new Map,this.built=new Map,this.movers=new Map,this.primed=!1,this.raid=null,this.coming=new Set,this.shows=[],this.drops=[],this.ticks=0,this.units=new Map,this.launchers=null,this.fronts=new ig(r),this.kitchen={particle:t=>e.emit(t),blast:t=>e.add(t),flash:(t,n,r,i,a)=>e.flash(t,n,r,i,a),density:1,random:i}}setAllowance(e){this.kitchen.density=e}setView(e,t){this.view=e,this.zoom=t}sees(e,t,n=6){let r=this.view;return e>=r.minX-n&&e<=r.maxX+n&&t>=r.minY-n&&t<=r.maxY+n}get close(){return this.zoom>=Og}tileTaken(e,t,n,r){if(n===r||r===0||(this.fronts.taken(e,t,n,r),!this.sees(e,t,0)))return;let i=this.kitchen,a=n!==0;i.random()<(a?.7:.3)*i.density*this.nearness()&&i.particle({x:e+.5,y:t+.5,life:a?.7:.45,size:1,ramp:W.Ground,color:this.colorOf(r)})}nearness(){return Math.min(1,Math.max(0,(this.zoom-.6)/2.4))}fight(){this.fronts.tick();let e=this.nearness(),t=[];for(let e of this.fronts.stretches.values())this.sees(e.x,e.y)&&t.push(e);if(t.length===0)return;t.sort((e,t)=>t.heat-e.heat);let n=Sg*this.kitchen.density,r={...this.kitchen,density:this.kitchen.density*(.3+.7*e),particle:t=>{t.size<1.2&&this.kitchen.random()>e*e||n-- >0&&this.kitchen.particle(t)},blast:t=>{this.kitchen.random()<e&&this.kitchen.blast(t)}},i=Math.ceil(xg*this.kitchen.density),a=Math.min(t.length,Math.ceil(i*.7)),o=t.length-a;for(let n=0;n<Math.min(t.length,i);n++){let s=n<a?t[n]:t[a+(this.ticks*(i-a)+n-a)%o];this.stretch(r,s,e)}}stretch(e,t,n){let r=Math.min(1,Math.max(.2,(t.room-.7)/Cg)),i={...e,density:e.density*r},a=Math.hypot(t.dx,t.dy)<.05,o={x:t.x+.5,y:t.y+.5,way:a?t.key%7:Math.atan2(t.dy,t.dx),heat:t.heat,balance:t.balance,room:t.room,taker:this.colorOf(t.taker),loser:this.colorOf(t.loser)};if(t.hottest){let e=Dg/this.zoom/2;Vh(this.kitchen,o,this.ticks+t.key,e)}if(n===0)return;let s=t.kind===Gh.Advance?null:this.fortNear(t);if(s!==null){zh(i,o,s.x,s.y);return}switch(t.kind){case Gh.Advance:Nh(i,o);return;case Gh.Skirmish:Fh(i,o);return;case Gh.Breakthrough:Rh(i,o);return;case Gh.Furnace:Bh(i,o);return;default:Ih(i,o)}}fortNear(e){let t=e.x/Tg|0,n=e.y/Tg|0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=this.forts.get((n+r)*8192+t+i);if(a?.owner===e.loser&&Math.hypot(a.x-e.x,a.y-e.y)<=Tg)return a}return null}findForts(e){this.forts.clear();for(let t of e.values()){if(!wg.has(t.unitType)||!t.isActive||t.underConstruction)continue;let e=t.pos%this.mapW+.5,n=Math.floor(t.pos/this.mapW)+.5,r=(n/Tg|0)*8192+(e/Tg|0);this.forts.set(r,{x:e,y:n,owner:t.ownerID})}}deaths(e){for(let t of e){let e=t.pos%this.mapW+.5,n=Math.floor(t.pos/this.mapW)+.5,r=ht[t.unitType]?.outer;t.unitType===`MIRV Warhead`&&t.reachedTarget&&this.countWarhead(e,n);let i=t.unitType===`Transport Plane`?92:(r??6)*2.5;this.sees(e,n,i)&&this.death(t,e,n,r)}}death(e,t,n,r){let i=this.kitchen,a=e.heading??0,o=e.unitType;if(r!==void 0){if(e.reachedTarget){let[e,i]=_g[o]??[0,.3];this.out.scorch(t,n,r,e,i)}e.reachedTarget?o===`MIRV Warhead`?km(i,t,n,r,e.overLand!==!1):o===`Hydrogen Bomb`?Dm(i,t,n,r):Om(i,t,n,r):Nm(i,t,n,7);return}if(gt.has(o)){Pm(i,t,n);return}switch(o){case Et:Am(i,t,n);return;case mt:e.reachedTarget?Mm(i,t,n,ag,e.heading):Nm(i,t,n,3.5);return;case Gt:Nm(i,t,n,4.5);return;case we:e.reachedTarget&&this.close&&Fm(i,t,n,e.overLand===!1);return;case at:e.reachedTarget||Nm(i,t,n,2.6);return}let s=this.colorOf(e.ownerSmallID);if(e.fell===!0){this.lost(e,t,n,a);return}let c=De(o,this.zoom);if(o===`Transport`)gh(i,t,n,a,c,s),this.out.wreck({type:o,ending:Rt.Stays,owner:e.ownerSmallID,x:t,y:n,heading:a,seconds:6});else if(o===`Transport Plane`)this.drop(e,t,n,a,s);else if(this.close)o===`Trade Ship`?Ym(i,t,n,c.length*.4):o===`Cargo Plane`&&dh(i,t,n,a,c);else return}drop(e,t,n,r,i){this.drops=this.drops.filter(e=>this.ticks-e.tick<lg);let a=De(e.unitType,this.zoom),{length:o}=this.drops;Ch(this.kitchen,t,n,r,a,i,o),this.drops.every(e=>Math.hypot(e.x-t,e.y-n)>92/2)&&wh(this.kitchen,t,n,i),this.drops.push({tick:this.ticks,x:t,y:n}),this.out.wreck({type:e.unitType,ending:Rt.Leaves,owner:e.ownerSmallID,x:t,y:n,heading:r,..._h})}lost(e,t,n,r){let i=e.unitType,a=De(i,this.zoom),o={type:i,owner:e.ownerSmallID,x:t,y:n,heading:r},s=og[i];if(i===`Aircraft Carrier`){this.carrierLost(o,a);return}if(s!==void 0){this.out.wreck({...o,ending:Rt.Sinks,seconds:s}),Km(this.kitchen,t,n,a,r,s);return}let c=sg[i];if(c===void 0)return;let l={...o,ending:Rt.Falls,seconds:c,way:a.length*1.6+5};this.out.wreck(l),ph(this.kitchen,l,a,e.overLand===!0,this.colorOf(e.ownerSmallID))}carrierLost(e,t){let{x:n,y:r,heading:i}=e,a=og[Nt];this.out.wreck({...e,ending:Rt.Breaks,seconds:a});let o=Uh(this.kitchen,n,r,t,i,a),s=De(zt,this.zoom);for(let t of o){let n={...e,...t,type:zt,ending:Rt.Falls};this.out.wreck(n),mh(this.kitchen,n,s)}}countWarhead(e,t){let n=this.raid;if(n===null){this.raid={x:e,y:t,n:1,minX:e,maxX:e,minY:t,maxY:t,lastTick:this.ticks};return}n.x+=e,n.y+=t,n.n++,n.minX=Math.min(n.minX,e),n.maxX=Math.max(n.maxX,e),n.minY=Math.min(n.minY,t),n.maxY=Math.max(n.maxY,t),n.lastTick=this.ticks}endRaid(){let e=this.raid;if(e===null||this.ticks-e.lastTick<jg||(this.raid=null,e.n<Mg))return;let t=e.x/e.n,n=e.y/e.n,r=Math.min(160,Math.max(20,(e.maxX-e.minX+e.maxY-e.minY)/4));this.sees(t,n,r*1.8)&&jm(this.kitchen,t,n,r)}tick(e){this.ticks++,this.units=e,this.launchers=null,this.ticks%Eg===1&&this.findForts(e),this.fight(),this.endRaid(),this.playShows();let t=this.close;for(let n of e.values())n.isActive&&(gt.has(n.unitType)?this.structure(n,t):this.mover(n,t));for(let e of this.coming)this.movers.get(e)?.tick!==this.ticks&&(this.coming.delete(e),this.out.cancel(e));if(this.ticks%50==0)for(let[e,t]of this.movers)t.tick!==this.ticks&&this.movers.delete(e);this.primed=!0}mover(e,t){let n=e.unitType,r=e.pos%this.mapW+.5,i=Math.floor(e.pos/this.mapW)+.5,a=e.pos!==e.lastPos,o=e.lastPos%this.mapW+.5,s=Math.floor(e.lastPos/this.mapW)+.5,c=e.targetable,l=this.movers.get(e.id),u=l===void 0;l===void 0&&(l={owner:e.ownerID,up:c,heading:0,tick:this.ticks,announced:!1},this.movers.set(e.id,l)),l.tick=this.ticks,l.heading=qe(u?void 0:l.heading,e.lastPos,e.pos,this.mapW);let{owner:d,up:f}=l;if(l.owner=e.ownerID,l.up=c,a&&!l.announced&&e.targetTile!==null&&(l.announced=this.announce(e,r,i,Math.hypot(r-o,i-s))),!this.sees(r,i))return;let p=this.kitchen;u?this.primed&&this.leaves(e,a?o:r,a?s:i,t):(d!==e.ownerID&&$m(p,r,i,De(n,this.zoom),this.colorOf(e.ownerID)),f!==c&&t&&this.rises(e,r,i,l.heading,c)),!(n===`Submarine`&&!c)&&(this.burns(e,o,s,l.heading,t),a&&this.trail(e,r,i,o,s,l.heading,t),n===`Fighter Jet`&&t&&this.dogfight(e,r,i))}announce(e,t,n,r){let i=gg[e.unitType];if(i===void 0||e.targetTile===null)return!1;let a=e.targetTile%this.mapW+.5,o=Math.floor(e.targetTile/this.mapW)+.5,s=Math.hypot(a-t,o-n)/r/bg;if(s>i)return!1;let c=e.unitType===Et,l=c?yg:ht[e.unitType]?.outer??ag;return s>.3&&this.sees(a,o,l)&&(wm(this.kitchen,a,o,l,s+(c?vg:.1),e.id),c||this.coming.add(e.id)),!0}leaves(e,t,n,r){let i=this.kitchen,a=e.unitType,o=e.targetTile===null?0:Math.atan2(Math.floor(e.targetTile/this.mapW)+.5-n,e.targetTile%this.mapW+.5-t),s=De(a,this.zoom);if(mg.has(a))rh(i,t,n,a===`Atom Bomb`?1:1.6);else if(a===`Cruise Missile`)e.targetTile===e.pos?Im(i,t,n,this.bomberOver(e)):ch(i,t,n);else if(a===`SAMMissile`)oh(i,t,n);else if(a===`Warship`||a===`Aircraft Carrier`||a===`Submarine`)Jm(i,t,n,s,this.colorOf(e.ownerID));else if(!r)return;else if(a===`Shell`){let r=this.launcherAt(e),a=r===void 0||gt.has(r.unitType)?1:De(r.unitType,this.zoom).length*.3;eh(i,t+Math.cos(o)*a,n+Math.sin(o)*a,{heading:o,size:a>1?1.5:1})}else if(a===`Transport`)Xm(i,t,n,o,s,this.colorOf(e.ownerID));else if(a===`Trade Ship`)Ym(i,t,n,s.length*.5);else if(a===`Fighter Jet`||a===`Cargo Plane`||a===`Transport Plane`)if(this.launcherAt(e)?.unitType===`Aircraft Carrier`){let e=De(Nt,this.zoom).length;fh(i,t,n,o,e)}else uh(i,t,n,o,s)}launcherAt(e){if(this.launchers===null){this.launchers=new Map;for(let e of this.units.values()){let t=e.unitType;(t===`Warship`||t===`Aircraft Carrier`||gt.has(t))&&(this.launchers.set(e.pos,e),e.lastPos!==e.pos&&this.launchers.set(e.lastPos,e))}}return this.launchers.get(e.lastPos)??this.launchers.get(e.pos)}bomberOver(e){let t=e.pos%this.mapW,n=Math.floor(e.pos/this.mapW),r=.35,i=12;for(let[a,o]of this.movers){let s=this.units.get(a);if(s?.unitType!==`Bomber`||s.ownerID!==e.ownerID)continue;let c=Math.hypot(s.pos%this.mapW-t,Math.floor(s.pos/this.mapW)-n);c<i&&(i=c,r=o.heading)}return r}dogfight(e,t,n){if(e.targetUnitId===null||(this.ticks+e.id)%4>1)return;let r=this.units.get(e.targetUnitId);if(r===void 0)return;let i=r.pos%this.mapW+.5-t,a=Math.floor(r.pos/this.mapW)+.5-n;Math.hypot(i,a)>fg||nh(this.kitchen,t,n,t+i,n+a)}rises(e,t,n,r,i){let a=e.unitType,o=De(a,this.zoom);a===`Bomber`?uh(this.kitchen,t,n,r,o):a===`Submarine`&&(i?Zm(this.kitchen,t,n,r,o):(this.out.wreck({type:a,owner:e.ownerID,x:t,y:n,heading:r,ending:Rt.Dives,seconds:cg}),Qm(this.kitchen,t,n,r,o,cg)))}burns(e,t,n,r,i){let a=hg[e.unitType];if(a===void 0||e.health===null||!i)return;let o=e.health/a;if(o>=.6)return;let{length:s,width:c}=De(e.unitType,this.zoom);Gm(this.kitchen,t,n,r,s,c,1-o/.6,e.id)}trail(e,t,n,r,i,a,o){let s=this.kitchen,c=e.unitType,{length:l,width:u}=De(c,this.zoom),d={x:r,y:i,dx:t-r,dy:n-i,heading:a};if(c===`MIRV Warhead`||mg.has(c)){this.flame(c,d,l);return}if(c===`Cruise Missile`){this.flame(c,d,l),ah(s,d,u);return}if(c===`SAMMissile`){sh(s,d,l);return}if(!o)return;if(c===`Shell`){th(s,d);return}let f=ug[c];if(f!==void 0){(this.ticks+e.id)%f===0&&Wm(s,d,l,u,c===`Trade Ship`?.5:1);return}if(c===`Train`){if(e.trainType!==0||(this.ticks+e.id)%2!=0||s.random()>s.density)return;s.particle({x:t,y:n-.4,vz:2,vx:.5,drag:.8,life:.6+s.random()*.5,size:.8+s.random()*.6,ramp:W.Smoke});return}let p=dg[c];p===void 0||(this.ticks+e.id)%p!==0||lh(s,d,l,u)}flame(e,t,n){let r=e===`Hydrogen Bomb`||e===`MIRV`,i=e===`MIRV Warhead`||e===`Cruise Missile`;ih(this.kitchen,t,n*pg,i?.5:r?1.7:1,e!==We)}structure(e,t){let n=this.built.get(e.id);if(n===void 0){this.built.set(e.id,{building:e.underConstruction,level:e.level,owner:e.ownerID}),this.primed&&e.underConstruction&&t&&this.siteOpens(e);return}let r=n.building&&!e.underConstruction,i=!e.underConstruction&&e.level>n.level,a=e.ownerID!==n.owner;n.building=e.underConstruction,n.level=e.level,n.owner=e.ownerID;let o=Pg(e);if(!r&&!i&&!a&&!o&&!e.underConstruction)return;let s=e.pos%this.mapW+.5,c=Math.floor(e.pos/this.mapW)+.5;if(!this.sees(s,c))return;let l=this.kitchen;r?Lm(l,s,c,7,this.colorOf(e.ownerID),16):i?Lm(l,s,c,5.5,[1,.86,.5],12):a&&Lm(l,s,c,6.5,this.colorOf(e.ownerID),0),t&&(e.underConstruction?(l.random()<.35*l.density&&Y(l,s,c,2,2.2),l.random()<.3*l.density&&l.particle({x:s+(l.random()-.5)*4,y:c+1.5,vx:(l.random()-.5)*2,vz:1,life:.8,size:1,ramp:W.Dust})):o&&l.random()<.55*l.density&&l.particle({x:s+(l.random()-.5)*3,y:c+(l.random()-.5)*2,vx:.3+l.random()*.8,vz:2+l.random()*2.5,drag:.4,life:.8+l.random()*1.1,size:.8+l.random()*1.2,ramp:l.random()<.5?W.Fire:W.Smoke}))}siteOpens(e){let t=e.pos%this.mapW+.5,n=Math.floor(e.pos/this.mapW)+.5;if(!this.sees(t,n))return;let r=this.kitchen;for(let e=0;e<18*r.density;e++){let e=r.random()*Math.PI*2;r.particle({x:t,y:n,vx:Math.cos(e)*6,vy:Math.sin(e)*4,vz:1,drag:2,life:.5+r.random()*.6,size:1,ramp:W.Dust})}}railsLaid(e){if(!this.close)return;let t=this.kitchen;for(let n of e){let e=n%this.mapW+.5,r=Math.floor(n/this.mapW)+.5;t.random()>.6*t.density||!this.sees(e,r,0)||t.particle({x:e,y:r,vx:(t.random()-.5)*3,vz:1+t.random()*2,drag:1.5,life:.5+t.random()*.6,size:1,ramp:W.Dust})}}gold(e){for(let t of e){if(t.gold<=0)continue;let e=t.tile%this.mapW+.5,n=Math.floor(t.tile/this.mapW)+.5;this.close&&this.sees(e,n)&&Rm(this.kitchen,e,n,t.gold)}}countryFell(e,t,n,r){this.sees(e,t,n)&&zm(this.kitchen,e,t,Math.min(60,Math.max(14,n)),this.colorOf(r))}celebrate(e){this.shows.push({color:this.colorOf(e),left:kg})}playShows(){if(this.shows.length===0)return;let e=this.kitchen,t=this.view,n=t.maxX-t.minX,r=t.maxY-t.minY;for(let i of this.shows)i.left--,i.left%Ag===0&&Bm(e,t.minX+n*(.06+.88*e.random()),t.minY+r*(.35+.6*e.random()),r*(.055+.05*e.random()),i.color);this.shows=this.shows.filter(e=>e.left>0)}clear(){this.fronts.clear(),this.built.clear(),this.movers.clear(),this.coming.clear(),this.raid=null,this.primed=!1,this.shows=[]}};function Pg(e){return typeof e.conversionStart==`number`&&(e.lastOwnerID===null||e.lastOwnerID===e.ownerID)}var Fg=2,Ig=class{constructor(e){this.ownerAt=e,this.players=new Map,this.armies=null,this.attacks=new Map,this.average=1}refresh(){this.attacks.clear();let e=0,t=0;for(let n of this.players.values())if(n.isAlive){e+=n.troops,t+=n.tilesOwned;for(let e of n.outgoingAttacks){if(e.retreating)continue;let t=e.attackerID*65536+e.targetID;this.attacks.set(t,(this.attacks.get(t)??0)+e.troops)}}t>0&&(this.average=e/t)}troopsAt(e,t,n){let r=this.players.get(e);if(r===void 0||r.tilesOwned===0)return 0;let i=r.troops/r.tilesOwned;return this.armies===null?i:this.armies.darknessAround(e,t,n)/255*Fg*i}attack(e,t){return this.attacks.get(e*65536+t)??0}usual(){return this.average}tilesOf(e){return this.players.get(e)?.tilesOwned??0}},Lg={full:{particles:6e3,blasts:220,density:1,detail:!0},light:{particles:2400,blasts:90,density:.5,detail:!0},least:{particles:700,blasts:48,density:.18,detail:!1}},Rg=class{constructor(e,t,n,r){this.particles=null,this.blasts=null,this.allowed=Lg.full,this.start=performance.now(),this.known=new Ig(r.ownerAt);let i=()=>(performance.now()-this.start)/1e3;try{this.particles=new um(e,Lg.full.particles,i),this.blasts=new gm(e,Lg.full.blasts,i)}catch(e){if(e instanceof st)throw e;console.error(e)}this.director=new Ng({emit:e=>this.particles?.emit(e),add:e=>this.blasts?.add(e),flash:r.flash,scorch:r.scorch,wreck:r.wreck,cancel:e=>this.blasts?.cancel(e)},t,e=>[n[e*4],n[e*4+1],n[e*4+2]],this.known)}setLevel(e){this.allowed=Lg[e],this.particles?.setLimit(this.allowed.particles),this.blasts?.setLimit(this.allowed.blasts),this.director.setAllowance(this.allowed.density)}setArmies(e){this.known.armies=e}setPlayers(e){this.known.players=e}tileTaken(e,t,n,r){this.director.tileTaken(e,t,n,r)}tick(e){this.known.refresh(),this.director.tick(e)}applyDeadUnits(e){this.director.deaths(e)}applyGold(e){this.director.gold(e)}applyGreatMoments(e,t){for(let t of e)this.director.countryFell(t.x,t.y,t.size,t.smallID);for(let e of t)this.director.celebrate(e.smallID)}drawLow(e,t){this.blasts?.draw(e,t,this.allowed.detail,!0)}draw(e,t,n){this.director.setView(t,n),this.blasts?.draw(e,n,this.allowed.detail,!1),this.particles?.draw(e,et(n))}dispose(){this.particles?.dispose(),this.blasts?.dispose()}},zg=`#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform float uBloomCoverage;
in vec2 vUV;
out vec4 fragColor;
void main() {
  vec4 bloom = texture(uTex, vUV);
  fragColor = bloom * uBloomCoverage;
}
`,Bg=`#version 300 es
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
`,Vg=`#version 300 es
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
`,Hg=`#version 300 es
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
`,Ug=8,Wg=class{constructor(e,t,n,r,i,a){this.gl=e,this.settings=a,this.mapW=t,this.mapH=n,this.tileTex=r,this.heatManager=i,this.extractProg=L(e,Ge,N(Bg,M),`FalloutBloomPass.extractProg`),this.uExtractMapSize=e.getUniformLocation(this.extractProg,`uMapSize`),this.uExtractTick=e.getUniformLocation(this.extractProg,`uTick`),this.uExtractTileScale=e.getUniformLocation(this.extractProg,`uTileScale`),this.uBroilSpeedCold=e.getUniformLocation(this.extractProg,`uBroilSpeedCold`),this.uBroilSpeedHot=e.getUniformLocation(this.extractProg,`uBroilSpeedHot`),this.uNoiseFreq1=e.getUniformLocation(this.extractProg,`uNoiseFreq1`),this.uNoiseFreq2=e.getUniformLocation(this.extractProg,`uNoiseFreq2`),this.uContrastLoCold=e.getUniformLocation(this.extractProg,`uContrastLoCold`),this.uContrastLoHot=e.getUniformLocation(this.extractProg,`uContrastLoHot`),this.uContrastHiCold=e.getUniformLocation(this.extractProg,`uContrastHiCold`),this.uContrastHiHot=e.getUniformLocation(this.extractProg,`uContrastHiHot`),this.uMetaFreq=e.getUniformLocation(this.extractProg,`uMetaFreq`),this.uIntensityCold=e.getUniformLocation(this.extractProg,`uIntensityCold`),this.uIntensityHot=e.getUniformLocation(this.extractProg,`uIntensityHot`),this.uMetaInfluenceCold=e.getUniformLocation(this.extractProg,`uMetaInfluenceCold`),this.uMetaInfluenceHot=e.getUniformLocation(this.extractProg,`uMetaInfluenceHot`),this.uOpacityFadeEnd=e.getUniformLocation(this.extractProg,`uOpacityFadeEnd`),this.uBloomColor=e.getUniformLocation(this.extractProg,`uBloomColor`),this.uParticleColorDark=e.getUniformLocation(this.extractProg,`uParticleColorDark`),this.uParticleColorBright=e.getUniformLocation(this.extractProg,`uParticleColorBright`),this.uParticleThresholdUnowned=e.getUniformLocation(this.extractProg,`uParticleThresholdUnowned`),this.uParticleThresholdOwned=e.getUniformLocation(this.extractProg,`uParticleThresholdOwned`),this.uParticleFlickerSpeed=e.getUniformLocation(this.extractProg,`uParticleFlickerSpeed`),this.uParticleStrength=e.getUniformLocation(this.extractProg,`uParticleStrength`),this.uParticleFreshScale=e.getUniformLocation(this.extractProg,`uParticleFreshScale`),e.useProgram(this.extractProg),e.uniform1i(e.getUniformLocation(this.extractProg,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.extractProg,`uHeatTex`),1),this.blurProg=L(e,Bt,Vg,`FalloutBloomPass.blurProg`),this.uBlurDir=e.getUniformLocation(this.blurProg,`uDir`),e.useProgram(this.blurProg),e.uniform1i(e.getUniformLocation(this.blurProg,`uTex`),0),this.compositeProg=L(e,Hg,zg,`FalloutBloomPass.compositeProg`),this.uCompositeCam=e.getUniformLocation(this.compositeProg,`uCamera`),this.uCompositeMapSize=e.getUniformLocation(this.compositeProg,`uMapSize`),this.uBloomCoverage=e.getUniformLocation(this.compositeProg,`uBloomCoverage`),e.useProgram(this.compositeProg),e.uniform1i(e.getUniformLocation(this.compositeProg,`uTex`),0),this.bloomW=Math.max(1,Math.floor(t/Ug)),this.bloomH=Math.max(1,Math.floor(n/Ug)),this.texA=this.createBloomTex(this.bloomW,this.bloomH),this.texB=this.createBloomTex(this.bloomW,this.bloomH),this.fboA=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fboA),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.texA,0),this.fboB=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fboB),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.texB,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.mapVao=ze(e,t,n),this.quadVao=Ne(e)}createBloomTex(e,t){let n=this.gl,r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}draw(e,t){if(!this.heatManager.isHeatActive)return;let n=this.gl,r=n.canvas,i=r.width,a=r.height,o=this.mapW,s=this.mapH,c=this.bloomW,l=this.bloomH;n.bindFramebuffer(n.FRAMEBUFFER,this.fboA),n.viewport(0,0,c,l),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.BLEND),n.useProgram(this.extractProg),n.uniform2f(this.uExtractMapSize,o,s),n.uniform1f(this.uExtractTick,t),n.uniform1f(this.uExtractTileScale,Ug);let u=this.settings.falloutBloom;n.uniform1f(this.uBroilSpeedCold,u.broilSpeedCold),n.uniform1f(this.uBroilSpeedHot,u.broilSpeedHot),n.uniform1f(this.uNoiseFreq1,u.noiseFreq1),n.uniform1f(this.uNoiseFreq2,u.noiseFreq2),n.uniform1f(this.uContrastLoCold,u.contrastLoCold),n.uniform1f(this.uContrastLoHot,u.contrastLoHot),n.uniform1f(this.uContrastHiCold,u.contrastHiCold),n.uniform1f(this.uContrastHiHot,u.contrastHiHot),n.uniform1f(this.uMetaFreq,u.metaFreq),n.uniform1f(this.uIntensityCold,u.intensityCold),n.uniform1f(this.uIntensityHot,u.intensityHot),n.uniform1f(this.uMetaInfluenceCold,u.metaInfluenceCold),n.uniform1f(this.uMetaInfluenceHot,u.metaInfluenceHot),n.uniform1f(this.uOpacityFadeEnd,u.opacityFadeEnd),n.uniform3f(this.uBloomColor,u.bloomR,u.bloomG,u.bloomB),n.uniform3f(this.uParticleColorDark,u.particleColorDarkR,u.particleColorDarkG,u.particleColorDarkB),n.uniform3f(this.uParticleColorBright,u.particleColorBrightR,u.particleColorBrightG,u.particleColorBrightB),n.uniform1f(this.uParticleThresholdUnowned,u.particleThresholdUnowned),n.uniform1f(this.uParticleThresholdOwned,u.particleThresholdOwned),n.uniform1f(this.uParticleFlickerSpeed,u.particleFlickerSpeed),n.uniform1f(this.uParticleStrength,u.particleStrength),n.uniform1f(this.uParticleFreshScale,u.particleFreshScale),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.tileTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.heatManager.getHeatTex()),n.bindVertexArray(this.quadVao),n.drawArrays(n.TRIANGLES,0,6),n.useProgram(this.blurProg),n.bindVertexArray(this.quadVao),n.bindFramebuffer(n.FRAMEBUFFER,this.fboB),n.viewport(0,0,c,l),n.clear(n.COLOR_BUFFER_BIT),n.uniform2f(this.uBlurDir,1/c,0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texA),n.drawArrays(n.TRIANGLES,0,6),n.bindFramebuffer(n.FRAMEBUFFER,this.fboA),n.viewport(0,0,c,l),n.clear(n.COLOR_BUFFER_BIT),n.uniform2f(this.uBlurDir,0,1/l),n.bindTexture(n.TEXTURE_2D,this.texB),n.drawArrays(n.TRIANGLES,0,6),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,i,a),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.useProgram(this.compositeProg),n.uniformMatrix3fv(this.uCompositeCam,!1,e),n.uniform2f(this.uCompositeMapSize,o,s),n.uniform1f(this.uBloomCoverage,u.bloomCoverage),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texA),n.bindVertexArray(this.mapVao),n.drawArrays(n.TRIANGLES,0,6),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA)}dispose(){let e=this.gl;e.deleteProgram(this.extractProg),e.deleteProgram(this.blurProg),e.deleteProgram(this.compositeProg),e.deleteFramebuffer(this.fboA),e.deleteFramebuffer(this.fboB),e.deleteTexture(this.texA),e.deleteTexture(this.texB),e.deleteVertexArray(this.mapVao),e.deleteVertexArray(this.quadVao)}},Gg=`#version 300 es
precision highp float;
uniform sampler2D uTex;
in vec2 vUV;
out vec4 fragColor;
void main() {
  fragColor = texture(uTex, vUV);
}
`,Kg=`#version 300 es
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
`,qg=8,Jg=class{constructor(e,t,n,r,i,a){this.gl=e,this.settings=a,this.mapW=t,this.mapH=n,this.tileTex=r,this.heatManager=i,this.falloutLightProg=L(e,Ge,N(Kg,M),`FalloutLightPass.falloutLightProg`),this.uFalloutMapSize=e.getUniformLocation(this.falloutLightProg,`uMapSize`),this.uFalloutLightColor=e.getUniformLocation(this.falloutLightProg,`uFalloutLightColor`),this.uFalloutLightIntensity=e.getUniformLocation(this.falloutLightProg,`uFalloutLightIntensity`),this.uFalloutLightThreshold=e.getUniformLocation(this.falloutLightProg,`uFalloutLightThreshold`),this.uEmberLightColor=e.getUniformLocation(this.falloutLightProg,`uEmberLightColor`),this.uEmberLightIntensity=e.getUniformLocation(this.falloutLightProg,`uEmberLightIntensity`),this.uFalloutTick=e.getUniformLocation(this.falloutLightProg,`uTick`),this.uFalloutTileScale=e.getUniformLocation(this.falloutLightProg,`uTileScale`),this.uParticleThresholdUnowned=e.getUniformLocation(this.falloutLightProg,`uParticleThresholdUnowned`),this.uParticleThresholdOwned=e.getUniformLocation(this.falloutLightProg,`uParticleThresholdOwned`),this.uParticleFlickerSpeed=e.getUniformLocation(this.falloutLightProg,`uParticleFlickerSpeed`),this.uParticleFreshScale=e.getUniformLocation(this.falloutLightProg,`uParticleFreshScale`),e.useProgram(this.falloutLightProg),e.uniform1i(e.getUniformLocation(this.falloutLightProg,`uHeatTex`),0),e.uniform1i(e.getUniformLocation(this.falloutLightProg,`uTileTex`),1),this.falloutCompositeProg=L(e,Hg,Gg,`FalloutLightPass.falloutCompositeProg`),this.uFalloutCompositeCam=e.getUniformLocation(this.falloutCompositeProg,`uCamera`),this.uFalloutCompositeMapSize=e.getUniformLocation(this.falloutCompositeProg,`uMapSize`),e.useProgram(this.falloutCompositeProg),e.uniform1i(e.getUniformLocation(this.falloutCompositeProg,`uTex`),0),this.lightW=Math.max(1,Math.floor(t/qg)),this.lightH=Math.max(1,Math.floor(n/qg)),this.falloutTex=this.createRGBA8Tex(this.lightW,this.lightH),this.falloutFbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.falloutFbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.falloutTex,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.quadVao=Ne(e),this.mapQuadVao=ze(e,t,n)}createRGBA8Tex(e,t){let n=this.gl,r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}draw(e,t,n,r,i){if(!this.heatManager.isHeatActive)return;let a=this.gl,o=this.settings.lighting,s=this.settings.falloutBloom;a.bindFramebuffer(a.FRAMEBUFFER,this.falloutFbo),a.viewport(0,0,this.lightW,this.lightH),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.disable(a.BLEND),a.useProgram(this.falloutLightProg),a.uniform2f(this.uFalloutMapSize,this.mapW,this.mapH),a.uniform1f(this.uFalloutTileScale,qg),a.uniform3f(this.uFalloutLightColor,o.falloutLightR,o.falloutLightG,o.falloutLightB),a.uniform1f(this.uFalloutLightIntensity,o.falloutLightIntensity),a.uniform1f(this.uFalloutLightThreshold,o.falloutLightThreshold),a.uniform3f(this.uEmberLightColor,o.emberLightR,o.emberLightG,o.emberLightB),a.uniform1f(this.uEmberLightIntensity,o.emberLightIntensity),a.uniform1f(this.uFalloutTick,i),a.uniform1f(this.uParticleThresholdUnowned,s.particleThresholdUnowned),a.uniform1f(this.uParticleThresholdOwned,s.particleThresholdOwned),a.uniform1f(this.uParticleFlickerSpeed,s.particleFlickerSpeed),a.uniform1f(this.uParticleFreshScale,s.particleFreshScale),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.heatManager.getHeatTex()),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.tileTex),a.bindVertexArray(this.quadVao),a.drawArrays(a.TRIANGLES,0,6),a.bindFramebuffer(a.FRAMEBUFFER,t),a.viewport(0,0,n,r),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE),a.useProgram(this.falloutCompositeProg),a.uniformMatrix3fv(this.uFalloutCompositeCam,!1,e),a.uniform2f(this.uFalloutCompositeMapSize,this.mapW,this.mapH),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.falloutTex),a.bindVertexArray(this.mapQuadVao),a.drawArrays(a.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.falloutLightProg),e.deleteProgram(this.falloutCompositeProg),e.deleteFramebuffer(this.falloutFbo),e.deleteTexture(this.falloutTex),e.deleteVertexArray(this.quadVao),e.deleteVertexArray(this.mapQuadVao)}},Yg=`#version 300 es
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
`,Xg=`#version 300 es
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
`,Zg=`#version 300 es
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
`,Qg=`#version 300 es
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
`,$g=192,e_=96,t_=90,n_=class{constructor(e,t,n){this.gl=e,this.gu={},this.su={},this.spin=0,this.lastMs=performance.now();let r=Math.min(4096,Math.max(512,Math.round(t/2))),i=Math.max(256,Math.round(r*n/t));this.target=Re(e,r,i),this.sceneTarget=Re(e,r,i),e.bindTexture(e.TEXTURE_2D,this.target.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),this.globeProg=L(e,Xg,Yg,`Globe`),this.spaceProg=L(e,Qg,Zg,`Space`);for(let t of[`uCamera`,`uMapSize`,`uView`,`uMorph`,`uFront`,`uTilt`,`uEdge`,`uRadius`,`uMap`,`uLift`])this.gu[t]=e.getUniformLocation(this.globeProg,t);for(let t of[`uView`,`uRadius`,`uMorph`,`uTime`,`uFlatBg`,`uLift`])this.su[t]=e.getUniformLocation(this.spaceProg,t);let a=new Float32Array(18721*2),o=0;for(let e=0;e<=e_;e++)for(let t=0;t<=$g;t++)a[o++]=t/$g,a[o++]=e/e_;let s=new Uint16Array($g*e_*6);o=0;for(let e=0;e<e_;e++)for(let t=0;t<$g;t++){let n=e*193+t,r=n+1,i=n+$g+1,a=i+1;s[o++]=n,s[o++]=i,s[o++]=r,s[o++]=r,s[o++]=i,s[o++]=a}this.indexCount=s.length,this.meshVao=e.createVertexArray(),e.bindVertexArray(this.meshVao);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,a,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let l=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,l),e.bufferData(e.ELEMENT_ARRAY_BUFFER,s,e.STATIC_DRAW),e.bindVertexArray(null),this.spaceVao=e.createVertexArray(),e.bindVertexArray(this.spaceVao);let u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,-1,1,1,-1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}static wholeMapMatrix(e,t){return new Float32Array([2/e,0,0,0,-2/t,0,-1,1,1])}draw(e,t,n,r,i,a,o,s,c=0){let l=this.gl,u=performance.now(),d=Math.min(.1,(u-this.lastMs)/1e3);if(this.lastMs=u,a>.97)this.spin+=d*2*Math.PI/t_;else{let e=Math.atan2(Math.sin(this.spin),Math.cos(this.spin));this.spin=e*Math.max(0,1-d*3)}let f=Math.min(r,i)*.4,p=.07*a;l.disable(l.BLEND),l.useProgram(this.spaceProg),l.uniform2f(this.su.uView,r,i),l.uniform1f(this.su.uRadius,f),l.uniform1f(this.su.uMorph,a),l.uniform1f(this.su.uTime,u/1e3),l.uniform3f(this.su.uFlatBg,s[0],s[1],s[2]),l.uniform1f(this.su.uLift,p),l.bindVertexArray(this.spaceVao),l.drawArrays(l.TRIANGLES,0,6),l.enable(l.DEPTH_TEST),l.depthFunc(l.LESS),l.clearDepth(1),l.clear(l.DEPTH_BUFFER_BIT),l.useProgram(this.globeProg),l.uniformMatrix3fv(this.gu.uCamera,!1,e),l.uniform2f(this.gu.uMapSize,t,n),l.uniform2f(this.gu.uView,r,i),l.uniform1f(this.gu.uMorph,a),l.uniform1f(this.gu.uFront,o+this.spin);let m=Math.max(-1.5,Math.min(1.5,.32+c));l.uniform1f(this.gu.uTilt,m*a),l.uniform1f(this.gu.uRadius,f),l.uniform1f(this.gu.uEdge,Math.min(.012,40/Math.max(1,t))),l.uniform1f(this.gu.uLift,p),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,this.target.tex),l.uniform1i(this.gu.uMap,0),l.bindVertexArray(this.meshVao),l.drawElements(l.TRIANGLES,this.indexCount,l.UNSIGNED_SHORT,0),l.bindVertexArray(null),l.disable(l.DEPTH_TEST),l.enable(l.BLEND)}dispose(){let e=this.gl;e.deleteProgram(this.globeProg),e.deleteProgram(this.spaceProg),e.deleteVertexArray(this.meshVao),e.deleteVertexArray(this.spaceVao),e.deleteFramebuffer(this.target.fbo),e.deleteTexture(this.target.tex),e.deleteFramebuffer(this.sceneTarget.fbo),e.deleteTexture(this.sceneTarget.tex)}},r_=class{constructor(e,t,n,r,i,a){this.lightW=0,this.lightH=0,this.gl=e,this.settings=a,this.mapW=t,this.mapH=n,this.pointLightPass=r,this.falloutLightPass=i,this.blurProg=L(e,Bt,Vg,`LightmapPass`),this.uBlurDir=e.getUniformLocation(this.blurProg,`uDir`),e.useProgram(this.blurProg),e.uniform1i(e.getUniformLocation(this.blurProg,`uTex`),0),this.lightTexA=this.createRGBA8Tex(),this.lightTexB=this.createRGBA8Tex(),this.lightFboA=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.lightFboA),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.lightTexA,0),this.lightFboB=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.lightFboB),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.lightTexB,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.quadVao=Ne(e)}createRGBA8Tex(){let e=this.gl,t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}ensureLightSize(e,t){if(e===this.lightW&&t===this.lightH)return;this.lightW=e,this.lightH=t;let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.lightTexA),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.bindTexture(n.TEXTURE_2D,this.lightTexB),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null)}draw(e,t,n,r){let i=this.gl,a=Math.max(1,t>>1),o=Math.max(1,n>>1);this.ensureLightSize(a,o),i.bindFramebuffer(i.FRAMEBUFFER,this.lightFboA),i.viewport(0,0,a,o),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),this.pointLightPass.draw(e),this.settings.passEnabled.falloutLight&&this.falloutLightPass.draw(e,this.lightFboA,a,o,r);let s=Math.abs(e[0]),c=Math.max(this.mapW,this.mapH),l=Math.min(s*c/this.settings.lighting.blurZoomDivisor,1);i.disable(i.BLEND),i.useProgram(this.blurProg),i.bindVertexArray(this.quadVao);for(let e=0;e<2;e++)i.bindFramebuffer(i.FRAMEBUFFER,this.lightFboB),i.viewport(0,0,a,o),i.clear(i.COLOR_BUFFER_BIT),i.uniform2f(this.uBlurDir,l/a,0),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.lightTexA),i.drawArrays(i.TRIANGLES,0,6),i.bindFramebuffer(i.FRAMEBUFFER,this.lightFboA),i.viewport(0,0,a,o),i.clear(i.COLOR_BUFFER_BIT),i.uniform2f(this.uBlurDir,0,l/o),i.bindTexture(i.TEXTURE_2D,this.lightTexB),i.drawArrays(i.TRIANGLES,0,6);return this.lightTexA}dispose(){let e=this.gl;e.deleteProgram(this.blurProg),e.deleteFramebuffer(this.lightFboA),e.deleteFramebuffer(this.lightFboB),e.deleteTexture(this.lightTexA),e.deleteTexture(this.lightTexB),e.deleteVertexArray(this.quadVao)}},i_=`#version 300 es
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
`,a_=`#version 300 es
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
`,o_=class{constructor(e,t,n,r,i,a,o){this.gl=e,this.terrainBytesTex=t,this.mapW=r,this.mapH=i,this.placement=a,this.nukeable=o,this._visible=!0,this._alpha=1,this.program=L(e,N(a_,{MAP_W:r,MAP_H:i}),N(i_,{MAP_W:r,MAP_H:i}),`MapLayerPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uPlacement=e.getUniformLocation(this.program,`uPlacement`),this.uNukeable=e.getUniformLocation(this.program,`uNukeable`),this.uVisible=e.getUniformLocation(this.program,`uVisible`),this.uAlpha=e.getUniformLocation(this.program,`uAlpha`),this.uLayerTex=e.getUniformLocation(this.program,`uLayerTex`),this.uTerrainBytes=e.getUniformLocation(this.program,`uTerrainBytes`),this.uDestroyedMask=e.getUniformLocation(this.program,`uDestroyedMask`),this.layerTex=P(e,{width:n.width,height:n.height,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),e.bindTexture(e.TEXTURE_2D,this.layerTex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,4),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),this.destroyedData=new Uint8Array(this.nukeable?r*i:0),this.destroyedTex=P(e,{width:this.nukeable?r:1,height:this.nukeable?i:1,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:this.nukeable?this.destroyedData:new Uint8Array(1),filter:e.NEAREST}),this.vao=ze(e,r,i)}setVisible(e){this._visible=e}setAlpha(e){this._alpha=Math.max(0,Math.min(1,e))}updateDestroyedMask(e){if(!this.nukeable||e.length!==this.mapW*this.mapH)return;this.destroyedData.set(e);let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.destroyedTex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.mapW,this.mapH,t.RED_INTEGER,t.UNSIGNED_BYTE,this.destroyedData)}markTileDestroyed(e){if(e<0||e>=this.mapW*this.mapH||this.destroyedData[e]===1)return;this.destroyedData[e]=1;let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.destroyedTex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texSubImage2D(t.TEXTURE_2D,0,e%this.mapW,Math.floor(e/this.mapW),1,1,t.RED_INTEGER,t.UNSIGNED_BYTE,new Uint8Array([1]))}markTilesDestroyed(e){let t=this.mapW,n=this.mapH,r=-1,i=-1,a=!1;for(let o of e){if(o<0||o>=this.mapW*this.mapH||this.destroyedData[o]===1)continue;this.destroyedData[o]=1;let e=o%this.mapW,s=(o-e)/this.mapW;e<t&&(t=e),e>r&&(r=e),s<n&&(n=s),s>i&&(i=s),a=!0}if(!a)return;let o=this.gl,s=r-t+1,c=i-n+1,l=new Uint8Array(s*c);for(let e=n;e<=i;e++){let r=e*this.mapW+t,i=(e-n)*s;l.set(this.destroyedData.subarray(r,r+s),i)}o.bindTexture(o.TEXTURE_2D,this.destroyedTex),o.pixelStorei(o.UNPACK_ALIGNMENT,1),o.texSubImage2D(o.TEXTURE_2D,0,t,n,s,c,o.RED_INTEGER,o.UNSIGNED_BYTE,l)}restoreFrom(e){let t=this.gl;t.deleteTexture(this.layerTex),this.layerTex=P(t,{width:e.width,height:e.height,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:null,filter:t.NEAREST}),t.bindTexture(t.TEXTURE_2D,this.layerTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,4),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.deleteTexture(this.destroyedTex),this.destroyedTex=P(t,{width:this.nukeable?this.mapW:1,height:this.nukeable?this.mapH:1,internalFormat:t.R8UI,format:t.RED_INTEGER,type:t.UNSIGNED_BYTE,data:this.nukeable?this.destroyedData:new Uint8Array(1),filter:t.NEAREST})}draw(e){if(!this._visible||this._alpha<=0)return;let t=this.gl;t.useProgram(this.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.layerTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.terrainBytesTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.destroyedTex),t.uniform1i(this.uLayerTex,0),t.uniform1i(this.uTerrainBytes,1),t.uniform1i(this.uDestroyedMask,2),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1i(this.uPlacement,this.placement),t.uniform1i(this.uNukeable,+!!this.nukeable),t.uniform1f(this.uVisible,+!!this._visible),t.uniform1f(this.uAlpha,this._alpha),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6),t.bindVertexArray(null)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.layerTex),e.deleteTexture(this.destroyedTex),e.deleteVertexArray(this.vao)}},s_=`#version 300 es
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
`,c_=`#version 300 es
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
`,l_=class{constructor(e,t){this.active=!1,this.centerX=0,this.centerY=0,this.colorR=1,this.colorG=0,this.colorB=0,this.startTime=0,this.gl=e,this.settings=t,this.program=L(e,c_,s_,`MoveIndicatorPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uCenter=e.getUniformLocation(this.program,`uCenter`),this.uElapsed=e.getUniformLocation(this.program,`uElapsed`),this.uColor=e.getUniformLocation(this.program,`uColor`),this.uPxPerTile=e.getUniformLocation(this.program,`uPxPerTile`),this.uStartRadius=e.getUniformLocation(this.program,`uStartRadius`),this.uChevronSize=e.getUniformLocation(this.program,`uChevronSize`),this.uLineWidth=e.getUniformLocation(this.program,`uLineWidth`),this.uDuration=e.getUniformLocation(this.program,`uDuration`),this.uConverge=e.getUniformLocation(this.program,`uConverge`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}show(e,t,n,r,i){this.active=!0,this.centerX=e,this.centerY=t,this.colorR=n,this.colorG=r,this.colorB=i,this.startTime=performance.now()}draw(e,t){if(!this.active)return;let n=this.settings.moveIndicator,r=performance.now()-this.startTime;if(r>=n.duration){this.active=!1;return}let i=this.gl;i.useProgram(this.program),i.uniformMatrix3fv(this.uCamera,!1,e),i.uniform2f(this.uCenter,this.centerX,this.centerY),i.uniform1f(this.uElapsed,r),i.uniform3f(this.uColor,this.colorR,this.colorG,this.colorB),i.uniform1f(this.uPxPerTile,t),i.uniform1f(this.uStartRadius,n.startRadius),i.uniform1f(this.uChevronSize,n.chevronSize),i.uniform1f(this.uLineWidth,n.lineWidth),i.uniform1f(this.uDuration,n.duration),i.uniform1f(this.uConverge,n.converge),i.bindVertexArray(this.vao),i.drawArrays(i.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},u_={width:1280,height:768,cellSize:128,cols:10,emojis:{"😀":0,"😊":1,"🥰":2,"😇":3,"😎":4,"😞":5,"🥺":6,"😭":7,"😱":8,"😡":9,"😈":10,"🤡":11,"🥱":12,"🫡":13,"🖕":14,"👋":15,"👏":16,"✋":17,"🙏":18,"💪":19,"👍":20,"👎":21,"🫴":22,"🤌":23,"🤦‍♂️":24,"🤝":25,"🆘":26,"🕊️":27,"🏳️":28,"⌛":29,"🔥":30,"💥":31,"💀":32,"☢️":33,"⚠️":34,"↖️":35,"⬆️":36,"↗️":37,"👑":38,"🥇":39,"⬅️":40,"🎯":41,"➡️":42,"🥈":43,"🥉":44,"↙️":45,"⬇️":46,"↘️":47,"❤️":48,"💔":49,"💰":50,"⚓":51,"⛵":52,"🏡":53,"🛡️":54,"🏭":55,"🚂":56,"❓":57,"🐔":58,"🐀":59}},d_=null,f_=null;function p_(){return f_??=fetch(x(`atlases/msdf-atlas.json`)).then(e=>{if(!e.ok)throw Error(`Failed to fetch msdf-atlas.json: ${e.status}`);return e.json()}).then(e=>{d_=e}),f_}function m_(){if(d_===null)throw Error(`Atlas data not loaded; await preloadAtlasData() first`);return{fontSize:d_.info.size,base:d_.common.base,scaleW:d_.common.scaleW,scaleH:d_.common.scaleH,distanceRange:d_.distanceField?.distanceRange??4,chars:d_.chars,kernings:d_.kernings??[]}}function h_(e){let t=new Float32Array(384),n=new Float32Array(384),r=new Float32Array(384);for(let i of e)i.id<384&&(t[i.id]=i.xadvance,n[i.id]=i.xoffset,r[i.id]=i.width);return{advance:t,xOffset:n,visW:r}}function g_(e){let t=new Int8Array(384*384);for(let n of e)n.first<384&&n.second<384&&(t[n.first*384+n.second]=n.amount);return t}function __(){let e=new Map,t=u_;for(let[n,r]of Object.entries(t.emojis))e.set(n,r);return e}function v_(e,t){let n=new Float32Array(384*2*4);for(let e of t.chars){if(e.id>=384)continue;let r=e.id*4;n[r+0]=e.xadvance,n[r+1]=e.xoffset,n[r+2]=e.yoffset,n[r+3]=e.width;let i=(384+e.id)*4;n[i+0]=e.height,n[i+1]=e.x/t.scaleW,n[i+2]=e.y/t.scaleH,n[i+3]=(e.x+e.width)/t.scaleW}return P(e,{width:384,height:2,internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT,data:n})}function y_(e,t){let n=t*2;return P(e,{width:32,height:n,internalFormat:e.R32F,format:e.RED,type:e.FLOAT,data:new Float32Array(32*n)})}function b_(e,t){let n=t*2;return P(e,{width:32,height:n,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:new Uint8Array(32*n)})}function x_(e,t){return P(e,{width:9,height:t,internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT,data:new Float32Array(9*t*4)})}function S_(e,t,n,r,i,a,o,s){e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,i,n,r,0,a,o,s)}var C_=`#version 300 es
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
`,w_=`#version 300 es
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
`,T_=128,E_=85,D_=class{constructor(e,t,n,r){this.gl=e,this.playerDataTex=n,this.maxPlayers=r,this.program=L(e,w_,C_,`DebugProgram`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPlayerData`),0),e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),t.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uFontBase`),t.base),e.uniform1f(e.getUniformLocation(this.program,`uFlagCellW`),T_),e.uniform1f(e.getUniformLocation(this.program,`uFlagCellH`),E_),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uLerpSpeed=e.getUniformLocation(this.program,`uLerpSpeed`),this.uCullThreshold=e.getUniformLocation(this.program,`uCullThreshold`),this.uNameScaleFactor=e.getUniformLocation(this.program,`uNameScaleFactor`),this.uNameScaleCap=e.getUniformLocation(this.program,`uNameScaleCap`)}draw(e,t,n){let r=this.gl,i=t.name;r.useProgram(this.program),r.uniformMatrix3fv(this.uCamera,!1,e),r.uniform1f(this.uTime,performance.now()/1e3),r.uniform1f(this.uLerpSpeed,i.lerpSpeed),r.uniform1f(this.uCullThreshold,i.cullThreshold),r.uniform1f(this.uNameScaleFactor,i.nameScaleFactor),r.uniform1f(this.uNameScaleCap,i.nameScaleCap),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.playerDataTex),r.bindVertexArray(n),r.drawArraysInstanced(r.TRIANGLES,0,6,this.maxPlayers*3)}setMaxPlayers(e){this.maxPlayers=e}dispose(){this.gl.deleteProgram(this.program)}},O_=128,k_=class{constructor(e,t,n=128,r=85,i=O_){this.cellW=n,this.cellH=r,this.nextLayer=0,this.disposed=!1,this.entries=new Map,this.gl=e,this.onLayerReady=t,this.hwMaxLayers=e.getParameter(e.MAX_ARRAY_TEXTURE_LAYERS),this.layerCount=Math.min(i,this.hwMaxLayers),this.tex=this.allocTexture(this.layerCount),this.canvas=document.createElement(`canvas`),this.canvas.width=this.cellW,this.canvas.height=this.cellH,this.ctx=this.canvas.getContext(`2d`,{willReadFrequently:!1})}allocTexture(e){let t=this.gl,n=t.createTexture();return t.bindTexture(t.TEXTURE_2D_ARRAY,n),t.texStorage3D(t.TEXTURE_2D_ARRAY,A_(this.cellW,this.cellH),t.RGBA8,this.cellW,this.cellH,e),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n}grow(){let e=Math.min(this.layerCount*2,this.hwMaxLayers);if(e<=this.layerCount)return!1;let t=this.gl,n=this.allocTexture(e),r=t.createFramebuffer();t.bindFramebuffer(t.READ_FRAMEBUFFER,r);for(let e=0;e<this.nextLayer;e++)t.framebufferTextureLayer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,this.tex,0,e),t.copyTexSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,e,0,0,this.cellW,this.cellH);return t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.deleteFramebuffer(r),t.generateMipmap(t.TEXTURE_2D_ARRAY),t.deleteTexture(this.tex),this.tex=n,this.layerCount=e,!0}get texture(){return this.tex}getLayer(e){let t=this.entries.get(e);return t&&t.ready?t.layer:-1}request(e){if(this.entries.has(e)||this.nextLayer>=this.layerCount&&!this.grow())return;let t=this.nextLayer++,n={layer:t,ready:!1};this.entries.set(e,n);let r=new Image;r.crossOrigin=`anonymous`,r.onload=()=>{if(this.disposed)return;this.ctx.clearRect(0,0,this.cellW,this.cellH);let i=r.width/r.height,a=this.cellW/this.cellH,o,s;i>a?(o=this.cellW,s=this.cellW/i):(s=this.cellH,o=this.cellH*i);let c=(this.cellW-o)*.5,l=(this.cellH-s)*.5;this.ctx.drawImage(r,c,l,o,s);let u=this.gl;u.bindTexture(u.TEXTURE_2D_ARRAY,this.tex),u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,t,this.cellW,this.cellH,1,u.RGBA,u.UNSIGNED_BYTE,this.canvas),u.generateMipmap(u.TEXTURE_2D_ARRAY),n.ready=!0,this.onLayerReady(e,t)},r.onerror=()=>{console.warn(`Icon image failed to load:`,e)},r.src=e}dispose(){this.disposed=!0,this.gl.deleteTexture(this.tex),this.entries.clear()}};function A_(e,t){return Math.floor(Math.log2(Math.max(e,t)))+1}var j_=`#version 300 es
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
`,M_=`#version 300 es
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
`,N_=x(`atlases/emoji-atlas.png`),P_=2,F_=class{constructor(e,t,n,r){this.emojiAtlasTex=null,this.emojiReady=!1,this.gl=e,this.playerDataTex=n,this.flagAtlas=r,this.program=L(e,M_,j_,`IconProgram`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPlayerData`),0),e.uniform1i(e.getUniformLocation(this.program,`uFlagAtlas`),1),e.uniform1i(e.getUniformLocation(this.program,`uEmojiAtlas`),2);let i=u_;e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),t.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uFontBase`),t.base),e.uniform1f(e.getUniformLocation(this.program,`uFlagCellW`),128),e.uniform1f(e.getUniformLocation(this.program,`uFlagCellH`),85),e.uniform1f(e.getUniformLocation(this.program,`uEmojiCell`),i.cellSize),e.uniform1f(e.getUniformLocation(this.program,`uEmojiCols`),i.cols),e.uniform1f(e.getUniformLocation(this.program,`uEmojiAtlasW`),i.width),e.uniform1f(e.getUniformLocation(this.program,`uEmojiAtlasH`),i.height),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uLerpSpeed=e.getUniformLocation(this.program,`uLerpSpeed`),this.uCullThreshold=e.getUniformLocation(this.program,`uCullThreshold`),this.uNameScaleFactor=e.getUniformLocation(this.program,`uNameScaleFactor`),this.uNameScaleCap=e.getUniformLocation(this.program,`uNameScaleCap`),this.uEmojiRowOffset=e.getUniformLocation(this.program,`uEmojiRowOffset`),this.uFadeOwnerID=e.getUniformLocation(this.program,`uFadeOwnerID`),this.uHoverFadeAlpha=e.getUniformLocation(this.program,`uHoverFadeAlpha`),this.uFlagAlpha=e.getUniformLocation(this.program,`uFlagAlpha`),this.loadEmojiAtlas()}get ready(){return this.emojiReady}loadEmojiAtlas(){let e=this.gl,t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),this.emojiAtlasTex=n,this.emojiReady=!0},t.src=N_}draw(e,t,n,r,i){if(!this.emojiReady)return;let a=this.gl,o=t.name;a.useProgram(this.program),a.uniformMatrix3fv(this.uCamera,!1,e),a.uniform1f(this.uTime,performance.now()/1e3),a.uniform1f(this.uLerpSpeed,o.lerpSpeed),a.uniform1f(this.uCullThreshold,o.cullThreshold),a.uniform1f(this.uNameScaleFactor,o.nameScaleFactor),a.uniform1f(this.uNameScaleCap,o.nameScaleCap),a.uniform1f(this.uEmojiRowOffset,o.emojiRowOffset),a.uniform1f(this.uFadeOwnerID,i),a.uniform1f(this.uHoverFadeAlpha,o.hoverFadeAlpha),a.uniform1f(this.uFlagAlpha,o.flagAlpha),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.playerDataTex),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D_ARRAY,this.flagAtlas.texture),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,this.emojiAtlasTex),a.bindVertexArray(n),a.drawArraysInstanced(a.TRIANGLES,0,6,r*P_)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.emojiAtlasTex&&e.deleteTexture(this.emojiAtlasTex)}},I_={width:768,height:1024,cellSize:256,cols:3,pad:16,icons:{crown:0,traitor:1,disconnected:2,alliance:3,allianceRequest:4,target:5,embargo:6,nukeRed:7,nukeWhite:8,allianceFaded:9,doomsdayClock:10,verified:11}},L_=`#version 300 es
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
`,R_=`#version 300 es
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
`,z_=x(`atlases/status-atlas.png`),B_=10,V_=class{constructor(e,t,n,r,i){this.crownAtlas=r,this.statusAtlasTex=null,this.atlasReady=!1,this.gl=e,this.playerDataTex=n,this.program=L(e,R_,L_,`StatusIconProgram`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPlayerData`),0),e.uniform1i(e.getUniformLocation(this.program,`uStatusAtlas`),1),e.uniform1i(e.getUniformLocation(this.program,`uCrownAtlas`),2);let a=I_;e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),t.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uFontBase`),t.base),e.uniform1f(e.getUniformLocation(this.program,`uStatusCell`),a.cellSize),e.uniform1f(e.getUniformLocation(this.program,`uStatusCols`),a.cols),e.uniform1f(e.getUniformLocation(this.program,`uStatusAtlasW`),a.width),e.uniform1f(e.getUniformLocation(this.program,`uStatusAtlasH`),a.height),e.uniform1f(e.getUniformLocation(this.program,`uStatusPad`),a.pad??0),e.uniform2f(e.getUniformLocation(this.program,`uStatusTexel`),1/a.width,1/a.height),e.uniform1f(e.getUniformLocation(this.program,`uAllianceFlashWindowSec`),i/10),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uLerpSpeed=e.getUniformLocation(this.program,`uLerpSpeed`),this.uCullThreshold=e.getUniformLocation(this.program,`uCullThreshold`),this.uNameScaleFactor=e.getUniformLocation(this.program,`uNameScaleFactor`),this.uNameScaleCap=e.getUniformLocation(this.program,`uNameScaleCap`),this.uStatusRowOffset=e.getUniformLocation(this.program,`uStatusRowOffset`),this.uFadeOwnerID=e.getUniformLocation(this.program,`uFadeOwnerID`),this.uHoverFadeAlpha=e.getUniformLocation(this.program,`uHoverFadeAlpha`),this.uStatusOutlinePx=e.getUniformLocation(this.program,`uStatusOutlinePx`),this.loadAtlas()}loadAtlas(){let e=this.gl,t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),this.statusAtlasTex=n,this.atlasReady=!0},t.src=z_}draw(e,t,n,r,i){if(!this.atlasReady)return;let a=this.gl,o=t.name;a.useProgram(this.program),a.uniformMatrix3fv(this.uCamera,!1,e),a.uniform1f(this.uTime,performance.now()/1e3),a.uniform1f(this.uLerpSpeed,o.lerpSpeed),a.uniform1f(this.uCullThreshold,o.cullThreshold),a.uniform1f(this.uNameScaleFactor,o.nameScaleFactor),a.uniform1f(this.uNameScaleCap,o.nameScaleCap),a.uniform1f(this.uStatusRowOffset,o.statusRowOffset),a.uniform1f(this.uFadeOwnerID,i),a.uniform1f(this.uHoverFadeAlpha,o.hoverFadeAlpha),a.uniform1f(this.uStatusOutlinePx,o.statusOutlineWidth),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.playerDataTex),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.statusAtlasTex),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D_ARRAY,this.crownAtlas.texture),a.bindVertexArray(n),a.drawArraysInstanced(a.TRIANGLES,0,6,r*B_)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.statusAtlasTex&&e.deleteTexture(this.statusAtlasTex)}};function H_(e,t,n,r,i){r.fill(0),i.fill(0);let a=Math.min(e.length,32);for(let t=0;t<a;t++)r[t]=e.charCodeAt(t);let o=0,s=0;for(let e=0;e<a;e++){let a=r[e];i[e]=o;let c=t.advance[a];e>0&&(c+=n[s*384+a]),o+=c,s=a}let c=r[0],l=r[a-1],u=i[0]+t.xOffset[c],d=i[a-1]+t.xOffset[l]+t.visW[l],f=(u+d)*.5;for(let e=0;e<a;e++)i[e]-=f;return(d-u)*.5}var U_=`#version 300 es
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
`,W_=`#version 300 es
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
`,G_=x(`atlases/msdf-atlas.png`),K_=class{constructor(e,t,n){this.atlasTex=null,this.atlasReady=!1,this.gl=e,this.textures=n,this.distanceRange=t.distanceRange,this.program=L(e,N(W_,{MAX_CHARS:32,LINES_PER_PLAYER:2}),U_,`TextProgram`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),0),e.uniform1i(e.getUniformLocation(this.program,`uGlyphMetrics`),1),e.uniform1i(e.getUniformLocation(this.program,`uCursorX`),2),e.uniform1i(e.getUniformLocation(this.program,`uStrings`),3),e.uniform1i(e.getUniformLocation(this.program,`uPlayerData`),4),e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),t.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uAtlasScaleW`),t.scaleW),e.uniform1f(e.getUniformLocation(this.program,`uAtlasScaleH`),t.scaleH),e.uniform1f(e.getUniformLocation(this.program,`uBase`),t.base),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uDistRange=e.getUniformLocation(this.program,`uDistRange`),this.uLerpSpeed=e.getUniformLocation(this.program,`uLerpSpeed`),this.uCullThreshold=e.getUniformLocation(this.program,`uCullThreshold`),this.uNameScaleFactor=e.getUniformLocation(this.program,`uNameScaleFactor`),this.uNameScaleCap=e.getUniformLocation(this.program,`uNameScaleCap`),this.uTroopSizeMultiplier=e.getUniformLocation(this.program,`uTroopSizeMultiplier`),this.uHighlightOwnerID=e.getUniformLocation(this.program,`uHighlightOwnerID`),this.uFadeOwnerID=e.getUniformLocation(this.program,`uFadeOwnerID`),this.uHoverFadeAlpha=e.getUniformLocation(this.program,`uHoverFadeAlpha`),this.uOutlineWidth=e.getUniformLocation(this.program,`uOutlineWidth`),this.uNightAmbient=e.getUniformLocation(this.program,`uNightAmbient`),this.uOutlineColor=e.getUniformLocation(this.program,`uOutlineColor`),this.uOutlineUsePlayerColor=e.getUniformLocation(this.program,`uOutlineUsePlayerColor`),this.uFillUsePlayerColor=e.getUniformLocation(this.program,`uFillUsePlayerColor`),this.uHoverGlowWidth=e.getUniformLocation(this.program,`uHoverGlowWidth`),this.uHoverGlowAlpha=e.getUniformLocation(this.program,`uHoverGlowAlpha`),this.loadAtlas()}get ready(){return this.atlasReady}loadAtlas(){let e=this.gl,t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),this.atlasTex=n,this.atlasReady=!0},t.src=G_}draw(e,t,n,r,i,a,o){if(!this.atlasReady)return;let s=this.gl,c=t.name;s.useProgram(this.program),s.uniformMatrix3fv(this.uCamera,!1,e),s.uniform1f(this.uTime,performance.now()/1e3),s.uniform1f(this.uDistRange,this.distanceRange),s.uniform1f(this.uLerpSpeed,c.lerpSpeed),s.uniform1f(this.uCullThreshold,c.cullThreshold),s.uniform1f(this.uNameScaleFactor,c.nameScaleFactor),s.uniform1f(this.uNameScaleCap,c.nameScaleCap),s.uniform1f(this.uTroopSizeMultiplier,c.troopSizeMultiplier),s.uniform1f(this.uHighlightOwnerID,a),s.uniform1f(this.uFadeOwnerID,o),s.uniform1f(this.uHoverFadeAlpha,c.hoverFadeAlpha),s.uniform1f(this.uOutlineWidth,c.outlineWidth),s.uniform1f(this.uNightAmbient,i),s.uniform3f(this.uOutlineColor,c.outlineR,c.outlineG,c.outlineB),s.uniform1f(this.uOutlineUsePlayerColor,+!!c.outlineUsePlayerColor),s.uniform1f(this.uFillUsePlayerColor,+!!c.fillUsePlayerColor),s.uniform1f(this.uHoverGlowWidth,c.hoverGlowWidth),s.uniform1f(this.uHoverGlowAlpha,c.hoverGlowAlpha),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.atlasTex),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,this.textures.glyphMetrics),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,this.textures.cursor),s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,this.textures.strings),s.activeTexture(s.TEXTURE4),s.bindTexture(s.TEXTURE_2D,this.textures.playerData),s.bindVertexArray(n),s.drawArraysInstanced(s.TRIANGLES,0,6,r*2*32)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.atlasTex&&e.deleteTexture(this.atlasTex)}},q_=4096,J_=128/85,Y_=128,X_=32,Z_=class e{static{this.UPDATE_SLICES=4}constructor(e,t,n,r,i){this.slots=new Map,this.slotsUsed=0,this.playerColors=new Map,this.slotsWaitingForFlag=new Map,this.slotsWaitingForCrown=new Map,this.playerDataDirty=!1,this.stringDataDirty=!1,this.cursorDataDirty=!1,this.slicePhase=0,this.highlightOwnerID=0,this.mouseWorldX=-1e9,this.mouseWorldY=-1e9,this.gl=e,this.settings=r,this.maxPlayers=t.maxPlayers??t.players.length;let a=m_();this.fontSize=a.fontSize,this.fontBase=a.base,this.glyph=h_(a.chars),this.kernTable=g_(a.kernings),this.emojiCharToIndex=__(),this.flagAtlas=new k_(e,(e,t)=>{let n=this.slotsWaitingForFlag.get(e);if(n){this.slotsWaitingForFlag.delete(e);for(let r of n)r.flagUrl===e&&(r.flagLayerIdx=t,this.writePlayerDataRow(r))}}),this.crownAtlas=new k_(e,(e,t)=>{let n=this.slotsWaitingForCrown.get(e);if(n){this.slotsWaitingForCrown.delete(e);for(let r of n)r.crownUrl===e&&(r.crownLayerIdx=t,this.writePlayerDataRow(r))}},Y_,Y_,X_),this.playerByID=new Map;for(let e of t.players){this.playerByID.set(e.id,e);let t=e.smallID*4;this.playerColors.set(e.id,[n[t],n[t+1],n[t+2]])}let o=this.maxPlayers*2;this.cpuPlayerData=new Float32Array(9*this.maxPlayers*4),this.cpuStringData=new Uint8Array(32*o),this.cpuCursorData=new Float32Array(32*o),this.stringRow=new Uint8Array(32),this.cursorRow=new Float32Array(32),this.vao=Ne(e),this.glyphMetricsTex=v_(e,a),this.cursorTex=y_(e,this.maxPlayers),this.stringTex=b_(e,this.maxPlayers),this.playerDataTex=x_(e,this.maxPlayers),this.textProgram=new K_(e,a,{glyphMetrics:this.glyphMetricsTex,cursor:this.cursorTex,strings:this.stringTex,playerData:this.playerDataTex}),this.iconProgram=new F_(e,a,this.playerDataTex,this.flagAtlas),this.statusIconProgram=new V_(e,a,this.playerDataTex,this.crownAtlas,i.allianceExtensionPromptOffset()),this.debugProgram=new D_(e,a,this.playerDataTex,this.maxPlayers)}addPlayers(e,t){for(let n of e){if(this.playerByID.has(n.id))continue;this.playerByID.set(n.id,n);let e=n.smallID*4;this.playerColors.set(n.id,[t[e],t[e+1],t[e+2]])}}refreshPlayerColors(e){for(let[t,n]of this.playerByID){let r=n.smallID*4;this.playerColors.set(t,[e[r],e[r+1],e[r+2]])}for(let e of this.slots.values())this.writePlayerDataRow(e)}refreshNames(e){for(let[t,n]of e){let e=this.playerByID.get(t);if(e===void 0)continue;e.displayName=n;let r=this.slots.get(t);r!==void 0&&(r.nameLen=0)}}updatePlayerCosmetics(e){for(let t of e){let e=this.playerByID.get(t.id);if(e===void 0)continue;e.flag=t.flag,e.crown=t.crown;let n=this.slots.get(t.id);n!==void 0&&(n.flagUrl!==t.flag&&(n.flagUrl=t.flag,n.flagLayerIdx=-1,this.resolveSlotFlag(n)),n.crownUrl!==t.crown&&(n.crownUrl=t.crown,n.crownLayerIdx=-1,this.resolveSlotCrown(n)),this.writePlayerDataRow(n))}}resolveSlotFlag(e){let t=e.flagUrl;if(!t)return;this.flagAtlas.request(t);let n=this.flagAtlas.getLayer(t);if(n>=0){e.flagLayerIdx=n;return}let r=this.slotsWaitingForFlag.get(t);r||(r=new Set,this.slotsWaitingForFlag.set(t,r)),r.add(e)}resolveSlotCrown(e){let t=e.crownUrl;if(!t)return;this.crownAtlas.request(t);let n=this.crownAtlas.getLayer(t);if(n>=0){e.crownLayerIdx=n;return}let r=this.slotsWaitingForCrown.get(t);r||(r=new Set,this.slotsWaitingForCrown.set(t,r)),r.add(e)}updateNames(t,n,r,i){let a=performance.now()/1e3;if(this.slots.size!==this.playerByID.size){let e=0;for(let t of this.playerByID.values())if(this.slots.has(t.id))e=Math.max(e,this.slots.get(t.id).index+1);else{if(e>=this.maxPlayers&&(this.growCapacity(e+1),e>=this.maxPlayers))break;let n={index:e++,playerID:t.id,static:t,srcX:0,srcY:0,srcScale:0,tgtX:0,tgtY:0,tgtScale:0,startTime:a,alive:!1,nameLen:0,troopLen:0,lastTroopStr:``,lastTroopBucket:-1,flagUrl:t.flag,flagLayerIdx:-1,crownUrl:t.crown,crownLayerIdx:-1,emojiAtlasIdx:-1,nameHalfWidth:0,crown:!1,traitor:!1,disconnected:!1,alliance:!1,allianceReq:!1,target:!1,embargo:!1,nukeActive:!1,nukeTargetsMe:!1,inDoomsdayClock:!1,doomsdayClockDraining:!1,doomsdayClockDecaying:!1,doomsdayClockWarnProgress:0,traitorRemainingTicks:0,allianceFraction:0,allianceRemainingTicks:0};this.slots.set(t.id,n),this.resolveSlotFlag(n),this.resolveSlotCrown(n)}this.slotsUsed=e}let o=this.slicePhase;this.slicePhase=(o+1)%e.UPDATE_SLICES;for(let[s,c]of t){let t=this.slots.get(s);if(!t)continue;let l=r||t.tgtScale===0;if(!l&&t.nameLen!==0&&t.index%e.UPDATE_SLICES!==o)continue;let u=n.get(t.static.smallID),d=u?.isAlive??!1;if(!d&&!t.alive)continue;if(!d&&t.alive){t.alive=!1,this.writePlayerDataRow(t);continue}let f=!t.alive;if(t.alive=d,t.nameLen===0){let e=t.static.displayName;t.nameLen=Math.min(e.length,32),t.nameHalfWidth=this.uploadStringRow(t.index*2,e),f=!0}let p=Math.floor((a+t.index%5*.1)/.5);if(l||t.troopLen===0||p!==t.lastTroopBucket){t.lastTroopBucket=p;let e=ve(u?.troops??0);e!==t.lastTroopStr&&(t.troopLen=Math.min(e.length,32),t.lastTroopStr=e,this.uploadStringRow(t.index*2+1,e),f=!0)}if(c.x!==t.tgtX||c.y!==t.tgtY||c.size!==t.tgtScale){if(l)t.srcX=c.x,t.srcY=c.y,t.srcScale=c.size;else{let e=a-t.startTime,n=Math.min(1-Math.exp(-this.settings.name.lerpSpeed*e),1);t.srcX+=(t.tgtX-t.srcX)*n,t.srcY+=(t.tgtY-t.srcY)*n,t.srcScale+=(t.tgtScale-t.srcScale)*n}t.tgtX=c.x,t.tgtY=c.y,t.tgtScale=c.size,t.startTime=a,f=!0}else r&&(t.srcX!==t.tgtX||t.srcY!==t.tgtY||t.srcScale!==t.tgtScale)&&(t.srcX=t.tgtX,t.srcY=t.tgtY,t.srcScale=t.tgtScale,t.startTime=a,f=!0);let m=-1;if(u?.outgoingEmojis&&u.outgoingEmojis.length>0){for(let e of u.outgoingEmojis)if(e.recipientID===`AllPlayers`){let t=this.emojiCharToIndex.get(e.message);if(t!==void 0){m=t;break}}}m!==t.emojiAtlasIdx&&(t.emojiAtlasIdx=m,f=!0);let h=i?.get(t.static.smallID),g=h?.crown??!1,_=h?.traitor??!1,v=h?.disconnected??!1,y=h?.inDoomsdayClock??!1,b=h?.doomsdayClockDraining??!1,x=h?.doomsdayClockDecaying??!1,S=h?.doomsdayClockWarnProgress??0,C=h?.alliance??!1,w=h?.allianceReq??!1,T=h?.target??!1,E=h?.embargo??!1,D=h?.nukeActive??!1,O=h?.nukeTargetsMe??!1,k=h?.traitorRemainingTicks??0,ee=h?.allianceFraction??0,A=h?.allianceRemainingTicks??0;(g!==t.crown||_!==t.traitor||v!==t.disconnected||y!==t.inDoomsdayClock||b!==t.doomsdayClockDraining||x!==t.doomsdayClockDecaying||S!==t.doomsdayClockWarnProgress||C!==t.alliance||w!==t.allianceReq||T!==t.target||E!==t.embargo||D!==t.nukeActive||O!==t.nukeTargetsMe||k!==t.traitorRemainingTicks||ee!==t.allianceFraction||A!==t.allianceRemainingTicks)&&(t.crown=g,t.traitor=_,t.disconnected=v,t.inDoomsdayClock=y,t.doomsdayClockDraining=b,t.doomsdayClockDecaying=x,t.doomsdayClockWarnProgress=S,t.alliance=C,t.allianceReq=w,t.target=T,t.embargo=E,t.nukeActive=D,t.nukeTargetsMe=O,t.traitorRemainingTicks=k,t.allianceFraction=ee,t.allianceRemainingTicks=A,f=!0),f&&this.writePlayerDataRow(t)}for(let[e,n]of this.slots)!t.has(e)&&n.alive&&(n.alive=!1,this.writePlayerDataRow(n))}growCapacity(e){let t=this.gl,n=t.getParameter(t.MAX_TEXTURE_SIZE),r=Math.min(q_,Math.floor(n/2));if(this.maxPlayers>=r)return;let i=Math.min(r,Math.max(e,this.maxPlayers*2)),a=i*2,o=new Float32Array(9*i*4);o.set(this.cpuPlayerData),this.cpuPlayerData=o;let s=new Uint8Array(32*a);s.set(this.cpuStringData),this.cpuStringData=s;let c=new Float32Array(32*a);c.set(this.cpuCursorData),this.cpuCursorData=c,S_(t,this.stringTex,32,a,t.R8UI,t.RED_INTEGER,t.UNSIGNED_BYTE,s),S_(t,this.cursorTex,32,a,t.R32F,t.RED,t.FLOAT,c),S_(t,this.playerDataTex,9,i,t.RGBA32F,t.RGBA,t.FLOAT,o),this.maxPlayers=i,this.debugProgram.setMaxPlayers(i)}uploadStringRow(e,t){let n=H_(t,this.glyph,this.kernTable,this.stringRow,this.cursorRow),r=e*32;return this.cpuStringData.set(this.stringRow,r),this.cpuCursorData.set(this.cursorRow,r),this.stringDataDirty=!0,this.cursorDataDirty=!0,n}writePlayerDataRow(e){let t=this.cpuPlayerData,n=e.index*36;t[n+0]=e.srcX,t[n+1]=e.srcY,t[n+2]=e.srcScale,t[n+3]=e.startTime,t[n+4]=e.tgtX,t[n+5]=e.tgtY,t[n+6]=e.tgtScale,t[n+7]=+!!e.alive;let r=this.playerColors.get(e.playerID)??[0,0,0];t[n+8]=r[0],t[n+9]=r[1],t[n+10]=r[2],t[n+11]=1;let i=this.settings.name,a=1;e.static.playerType===F.Nation?a=i.nameShadeNation:e.static.playerType===F.Bot&&(a=i.nameShadeBot),t[n+12]=e.nameLen,t[n+13]=e.troopLen,t[n+14]=a,t[n+15]=e.nameHalfWidth,t[n+16]=e.flagLayerIdx,t[n+17]=e.emojiAtlasIdx,t[n+18]=e.static.smallID,t[n+19]=e.doomsdayClockDecaying?3:e.doomsdayClockDraining?2:e.inDoomsdayClock?1+e.doomsdayClockWarnProgress*.49:0,t[n+20]=+!!e.crown,t[n+21]=+!!e.traitor,t[n+22]=+!!e.disconnected,t[n+23]=+!!e.alliance,t[n+24]=+!!e.allianceReq,t[n+25]=+!!e.target,t[n+26]=+!!e.embargo,t[n+27]=+!!e.nukeActive,t[n+28]=+!!e.nukeTargetsMe,t[n+29]=e.traitorRemainingTicks,t[n+30]=e.allianceFraction,t[n+31]=e.allianceRemainingTicks,t[n+32]=e.crownLayerIdx,t[n+33]=+(e.static.verified===!0),t[n+34]=[e.crown,e.traitor,e.disconnected,e.alliance,e.allianceReq,e.target,e.embargo,e.nukeActive,e.inDoomsdayClock||e.doomsdayClockDraining].filter(Boolean).length,t[n+35]=0,this.playerDataDirty=!0}setHighlightOwner(e){this.highlightOwnerID=e}setMouseWorldPos(e,t){this.mouseWorldX=e,this.mouseWorldY=t}hitTestNamePlate(e,t){let n=this.mouseWorldX,r=this.mouseWorldY,i=this.settings.name,a=Math.hypot(t[0],t[3]),o=i.cullThreshold/(this.fontBase*a),s=Math.max(.775,i.emojiRowOffset,i.statusRowOffset),c=1.1+.5*i.troopSizeMultiplier,l=1.2*J_;for(let t of this.slots.values()){if(!t.alive)continue;let u=this.nameWorldScale(Math.max(t.srcScale,t.tgtScale));t.target&&(u=Math.max(u,o));let d=this.fontBase*u,f=t.nameHalfWidth*u+d*l;if(n<Math.min(t.srcX,t.tgtX)-f-1||n>Math.max(t.srcX,t.tgtX)+f+1||r<Math.min(t.srcY,t.tgtY)-d*s-1||r>Math.max(t.srcY,t.tgtY)+d*c+1)continue;let p=Math.min(1-Math.exp(-i.lerpSpeed*(e-t.startTime)),1),m=t.srcX+(t.tgtX-t.srcX)*p,h=t.srcY+(t.tgtY-t.srcY)*p,g=t.srcScale+(t.tgtScale-t.srcScale)*p,_=this.nameWorldScale(g),v=this.fontBase*_,y=v*a;if(t.target&&y<i.cullThreshold){let e=i.cullThreshold/y;_*=e,v=this.fontBase*_}let b=t.nameHalfWidth*_,x=m-b,S=m+b;t.flagLayerIdx>=0&&(x-=v*1.2*J_);let C=h-v*.6,w=t.crown||t.traitor||t.disconnected||t.alliance||t.allianceReq||t.target||t.embargo||t.nukeActive||t.inDoomsdayClock||t.doomsdayClockDraining||t.doomsdayClockDecaying;t.emojiAtlasIdx>=0?C=h-v*i.emojiRowOffset:w&&(C=h-v*i.statusRowOffset),t.static.verified===!0&&(S+=v*.51,C=Math.min(C,h-v*.775));let T=h+v*(1.1+.5*i.troopSizeMultiplier);if(n>=x&&n<=S&&r>=C&&r<=T)return t.static.smallID}return 0}nameWorldScale(e){let t=this.settings.name,n=Math.max(1,Math.floor(e));return Math.max(4,Math.floor(n*t.nameScaleFactor))*Math.min(n*.25,t.nameScaleCap)/this.fontSize}draw(e,t){if(!this.textProgram.ready||this.slots.size===0)return;let n=this.gl;this.stringDataDirty&&=(n.bindTexture(n.TEXTURE_2D,this.stringTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,32,this.maxPlayers*2,n.RED_INTEGER,n.UNSIGNED_BYTE,this.cpuStringData),!1),this.cursorDataDirty&&=(n.bindTexture(n.TEXTURE_2D,this.cursorTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,32,this.maxPlayers*2,n.RED,n.FLOAT,this.cpuCursorData),!1),this.playerDataDirty&&=(n.bindTexture(n.TEXTURE_2D,this.playerDataTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,9,this.maxPlayers,n.RGBA,n.FLOAT,this.cpuPlayerData),!1);let r=this.hitTestNamePlate(performance.now()/1e3,e);this.textProgram.draw(e,this.settings,this.vao,this.slotsUsed,t,this.highlightOwnerID,r),this.statusIconProgram.draw(e,this.settings,this.vao,this.slotsUsed,r),this.iconProgram.draw(e,this.settings,this.vao,this.slotsUsed,r),this.settings.passEnabled.nameDebug&&this.debugProgram.draw(e,this.settings,this.vao)}dispose(){let e=this.gl;this.textProgram.dispose(),this.iconProgram.dispose(),this.flagAtlas.dispose(),this.crownAtlas.dispose(),this.statusIconProgram.dispose(),this.debugProgram.dispose(),e.deleteTexture(this.glyphMetricsTex),e.deleteTexture(this.cursorTex),e.deleteTexture(this.stringTex),e.deleteTexture(this.playerDataTex),e.deleteVertexArray(this.vao)}},Q_=`#version 300 es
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
`,$_=.42,ev=class{constructor(e,t){this.smooth=!1,this.sun={mode:`off`},this.gl=e,this.settings=t,this.compositeProg=L(e,Bt,Q_,`NightCompositePass`),this.uCompositeAmbient=e.getUniformLocation(this.compositeProg,`uAmbient`),this.uSunMode=e.getUniformLocation(this.compositeProg,`uSunMode`),this.uSmooth=e.getUniformLocation(this.compositeProg,`uSmooth`),this.uSun=e.getUniformLocation(this.compositeProg,`uSun`),this.uCamera=e.getUniformLocation(this.compositeProg,`uCamera`),this.uMapSize=e.getUniformLocation(this.compositeProg,`uMapSize`),this.uNightAmbient=e.getUniformLocation(this.compositeProg,`uNightAmbient`),e.useProgram(this.compositeProg),e.uniform1i(e.getUniformLocation(this.compositeProg,`uSceneTex`),0),e.uniform1i(e.getUniformLocation(this.compositeProg,`uLightTex`),1),this.quadVao=Ne(e)}getAmbient(){return this.sun.mode===`night`?$_:this.settings.lighting.ambient}setSun(e){this.sun=e}setSmoothTerminator(e){this.smooth=e}isSunActive(){return this.sun.mode===`sun`||this.sun.mode===`night`}isFullDayInView(e,t,n){if(this.sun.mode!==`sun`)return!1;let r=n=>(n-e[6])/e[0]/t,i=t=>(t-e[7])/e[4]/n;return va(this.sun,Math.min(r(-1),r(1)),Math.min(i(-1),i(1)),Math.max(r(-1),r(1)),Math.max(i(-1),i(1)))}draw(e,t,n,r=1,i=1){let a=this.gl;a.disable(a.BLEND),a.useProgram(this.compositeProg),a.uniform1f(this.uCompositeAmbient,this.getAmbient());let o=this.sun;a.uniform1i(this.uSunMode,o.mode===`sun`&&n?1:0),a.uniform1i(this.uSmooth,+!!this.smooth),a.uniform1f(this.uNightAmbient,$_),o.mode===`sun`&&n&&(a.uniform2f(this.uSun,o.longitude,o.declination),a.uniformMatrix3fv(this.uCamera,!1,n),a.uniform2f(this.uMapSize,r,i)),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,t),a.bindVertexArray(this.quadVao),a.drawArrays(a.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.compositeProg),e.deleteVertexArray(this.quadVao)}},tv=`#version 300 es
precision highp float;

// Where a bomb in the air will fall: a sight in the map's own pixels. The
// outer ring, how far it reaches, turns in chunky dashes; four marks close in
// on the target; what is lost for sure is hatched.

in vec2 vWorld;
flat in vec2 vCenter;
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

const float TAU = 6.2831853;

void main() {
  // Pixels of half a tile, doubled until they show.
  float px = 0.5;
  float tile = fwidth(vWorld.x);
  for (int i = 0; i < 7 && px < tile * 2.4; i++) px *= 2.0;
  vec2 p = (floor(vWorld / px) + 0.5) * px - vCenter;
  float d = length(p);
  float stroke = uTelegraphStyle.x * px * 0.6;

  vec3 color = vRelation < 0.5 ? uColorSelf
             : vRelation < 1.5 ? uColorAlly
             : uColorEnemy;
  float beat = uTelegraphAlpha.x +
               uTelegraphAlpha.y * (step(0.0, sin(uTime * uTelegraphAlpha.z)) * 2.0 - 1.0);

  // The outer ring, in dashes that turn.
  float period = uTelegraphStyle.y + uTelegraphStyle.z;
  float dashes = max(12.0, floor(TAU * vOuterRadius / (period * px * 0.9)));
  float turn = atan(p.y, p.x) / TAU * dashes + uTime * uTelegraphStyle.w * 0.06;
  bool dash = fract(turn) < uTelegraphStyle.y / period;
  float outer = abs(d - vOuterRadius);
  float inner = abs(d - vInnerRadius);

  // Four marks that close in on the ring, again and again.
  float close = fract(uTime * 0.7);
  vec2 q = abs(p);
  float along = max(q.x, q.y) - vOuterRadius * (1.12 - 0.1 * floor(close * 5.0) / 5.0);
  float across = min(q.x, q.y);
  float reach = max(3.0 * px, vOuterRadius * 0.09);
  bool mark = across < px * 0.9 + max(0.0, along) * 0.5 && along > -reach * 0.2 && along < reach;

  float alpha = 0.0;
  vec3 c = color;
  if (mark) {
    alpha = beat;
    c = mix(color, vec3(1.0, 0.97, 0.88), 0.45);
  } else if (outer < stroke && dash) {
    alpha = beat;
  } else if (inner < stroke * 0.7) {
    alpha = beat;
    c = mix(color, vec3(1.0, 0.97, 0.88), 0.25);
  } else if ((outer < stroke + px && dash) || inner < stroke * 0.7 + px) {
    // Ink around the strokes, so that they show on any country.
    c = color * 0.18;
    alpha = 0.55;
  } else if (d < vInnerRadius) {
    float hatch = mod(floor((p.x + p.y) / px) - floor(uTime * 5.0), 6.0);
    alpha = max(0.0, beat - uTelegraphAlpha.w) * (hatch < 2.0 ? 1.25 : 0.45);
  }
  if (alpha < 0.01) discard;
  fragColor = vec4(c, alpha);
}
`,nv=`#version 300 es
precision highp float;

// Unit quad [0,1]
layout(location = 0) in vec2 aPos;
// Per-instance: x, y, innerRadius, outerRadius
layout(location = 1) in vec4 aInstance;
// Per-instance: 0 = self, 1 = ally, 2 = enemy
layout(location = 2) in float aRelation;

uniform mat3 uCamera;

out vec2 vWorld;
flat out vec2 vCenter;
flat out float vInnerRadius;
flat out float vOuterRadius;
flat out float vRelation;

void main() {
  vInnerRadius = aInstance.z;
  vOuterRadius = aInstance.w;
  vRelation = aRelation;
  vCenter = aInstance.xy + 0.5;

  // Room around the outer circle for the sight's marks, on any zoom.
  float r = aInstance.w * 1.14 + 6.0;
  vWorld = vCenter + (aPos * 2.0 - 1.0) * r;

  vec3 clip = uCamera * vec3(vWorld, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,rv=5,iv=class{constructor(e,t){this.instanceCount=0,this.startTime=performance.now(),this.gl=e,this.settings=t,this.program=L(e,nv,tv,`NukeTelegraphPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uTelegraphStyle=e.getUniformLocation(this.program,`uTelegraphStyle`),this.uTelegraphAlpha=e.getUniformLocation(this.program,`uTelegraphAlpha`),this.uColorSelf=e.getUniformLocation(this.program,`uColorSelf`),this.uColorAlly=e.getUniformLocation(this.program,`uColorAlly`),this.uColorEnemy=e.getUniformLocation(this.program,`uColorEnemy`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let r=e.createBuffer();this.instanceBuf=new xe(e,r,16,rv);let i=rv*4;e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,i,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,i,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}update(e){let t=e.length;this.instanceBuf.ensureCapacity(t);let n=this.instanceBuf.float32;for(let r=0;r<t;r++){let t=e[r],i=r*rv;n[i+0]=t.x,n[i+1]=t.y,n[i+2]=t.innerRadius,n[i+3]=t.outerRadius,n[i+4]=t.relation}if(this.instanceCount=t,t>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,this.instanceBuf.float32,0,t*rv)}}draw(e){if(this.instanceCount===0)return;let t=this.gl,n=this.settings.nukeTelegraph,r=(performance.now()-this.startTime)/1e3;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1f(this.uTime,r),t.uniform4f(this.uTelegraphStyle,n.strokeWidth,n.dashLen,n.gapLen,n.rotationSpeed),t.uniform4f(this.uTelegraphAlpha,n.baseAlpha,n.pulseAmplitude,n.pulseSpeed,n.fillAlphaOffset),t.uniform3f(this.uColorSelf,n.selfColorR,n.selfColorG,n.selfColorB),t.uniform3f(this.uColorAlly,n.allyColorR,n.allyColorG,n.allyColorB),t.uniform3f(this.uColorEnemy,n.colorR,n.colorG,n.colorB),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,6,this.instanceCount)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao)}},av=`#version 300 es
precision highp float;

// Two signs along a bomb's way, drawn in pixels: a diamond where it gets out
// of reach of the defences and back, and a cross where one would stop it.

in vec2 vCell;          // drawn pixels from the middle
flat in float vType;    // 0 = diamond, 1 = cross

uniform float uTime;

out vec4 fragColor;

const vec3 INK = vec3(0.07, 0.03, 0.06);

void main() {
  vec2 c = floor(vCell + 0.5);
  vec2 q = abs(c);
  if (vType < 0.5) {
    float d = q.x + q.y;
    if (d > 4.0) discard;
    vec3 color = d > 3.0 ? INK : d > 1.0 ? vec3(0.97, 0.93, 0.84) : INK;
    fragColor = vec4(color, d > 3.0 ? 0.75 : 1.0);
    return;
  }
  // The cross beats: this is what makes a bomb useless.
  float big = step(0.0, sin(uTime * 7.0));
  float arm = 6.0 + big;
  float line = abs(q.x - q.y);
  float reach = max(q.x, q.y);
  if (reach > arm + 1.0 || line > 2.0) discard;
  if (line > 1.0 || reach > arm) {
    fragColor = vec4(INK, 0.85);
    return;
  }
  fragColor = vec4(line < 0.5 ? vec3(1.0, 0.55, 0.42) : vec3(0.9, 0.16, 0.16), 1.0);
}
`,ov=`#version 300 es
precision highp float;

// Unit quad [-1, +1]
layout(location = 0) in vec2 aCorner;

uniform mat3 uCamera;
uniform vec2 uP0, uP1, uP2, uP3;
uniform float uPixel;           // side of a drawn pixel, in tiles
uniform vec4 uMarker;           // (t, type: 0 = diamond 1 = cross, 0, 0)

out vec2 vCell;
flat out float vType;

vec2 bezier(float t) {
  float T = 1.0 - t;
  float TT = T * T;
  float tt = t * t;
  return TT * T * uP0 + 3.0 * TT * t * uP1 + 3.0 * T * tt * uP2 + tt * t * uP3;
}

void main() {
  vType = uMarker.y;
  vCell = aCorner * 9.0;

  // On the map's grid, so that its pixels line up with the line's.
  vec2 center = (floor((bezier(uMarker.x) + 0.5) / uPixel) + 0.5) * uPixel;
  vec2 pos = center + vCell * uPixel;

  vec3 clip = uCamera * vec3(pos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,sv=`#version 300 es
precision highp float;

// The way a bomb will take, in the map's own pixels: chunky dashes that run
// to the target, dots where it flies too high to be shot at, and fading red
// past the point where a defence would bring it down.

in float vT;
in float vArcDist;
in vec2 vWorld;
in vec2 vCurve;
in vec2 vTangent;

uniform float uTime;                 // seconds
uniform float uTUntargetableStart;   // -1 = no zone
uniform float uTUntargetableEnd;     // -1 = no zone
uniform float uTSamIntercept;        // 1.0 = no intercept
uniform vec4 uDashPattern;           // map pixels: (dash, gap) low, (dash, gap) high
uniform vec3 uLineColor;
uniform vec3 uInterceptColor;
uniform vec3 uOutlineColor;
uniform vec3 uInterceptOutlineColor;
uniform float uPixel;                // side of a drawn pixel, in tiles

out vec4 fragColor;

void main() {
  // The drawn pixel's own place along and across the curve.
  vec2 p = (floor(vWorld / uPixel) + 0.5) * uPixel;
  vec2 along = normalize(vTangent);
  vec2 off = p - vCurve;
  float across = abs(dot(off, vec2(-along.y, along.x))) / uPixel;
  float dist = (vArcDist + dot(off, along)) / uPixel;

  bool high = uTUntargetableStart >= 0.0 && vT >= uTUntargetableStart &&
              vT <= uTUntargetableEnd;
  bool lost = vT >= uTSamIntercept;
  vec2 dash = high ? uDashPattern.zw : uDashPattern.xy;
  float period = dash.x + dash.y;
  float step_ = mod(dist - floor(uTime * (lost ? 0.0 : 14.0)), period);
  if (step_ > dash.x + 1.0) discard;

  bool core = across < 0.75 && step_ > 0.5 && step_ < dash.x + 0.5;
  if (!core && across > 1.75) discard;
  vec3 color = lost ? uInterceptColor : uLineColor;
  if (core) {
    // The head of each dash is brighter: it shows which way it goes.
    if (!lost && step_ > dash.x - 1.0) color = mix(color, vec3(1.0), 0.6);
    fragColor = vec4(color, lost ? 0.75 : 1.0);
  } else {
    fragColor = vec4(lost ? uInterceptOutlineColor : uOutlineColor, 0.7);
  }
}
`,cv=`#version 300 es
precision highp float;

// Per-vertex: (t along curve, side: -1 or +1, cumulative arc distance)
layout(location = 0) in vec3 aVertex;

uniform mat3 uCamera;
uniform vec2 uP0, uP1, uP2, uP3;   // Bezier control points
uniform float uPixel;               // side of a drawn pixel, in tiles

out float vT;          // curve parameter (0..1)
out float vArcDist;    // cumulative arc distance (world units)
out vec2 vWorld;
out vec2 vCurve;       // the curve's point this one was pushed away from
out vec2 vTangent;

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

  pos += 0.5; // tile center offset
  vCurve = pos;
  vTangent = normTang;
  pos += perp * side * uPixel * 3.0;
  vWorld = pos;

  vT = t;
  vArcDist = aVertex.z;

  vec3 clip = uCamera * vec3(pos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,lv=128,uv=2,dv=3,fv=2.2,pv=class{constructor(e,t){this.visible=!1,this.data=null,this.gl=e,this.settings=t,this.lineProgram=L(e,cv,sv,`NukeTrajectoryPass.lineProgram`),this.uLineCamera=e.getUniformLocation(this.lineProgram,`uCamera`),this.uLineP0=e.getUniformLocation(this.lineProgram,`uP0`),this.uLineP1=e.getUniformLocation(this.lineProgram,`uP1`),this.uLineP2=e.getUniformLocation(this.lineProgram,`uP2`),this.uLineP3=e.getUniformLocation(this.lineProgram,`uP3`),this.uLinePixel=e.getUniformLocation(this.lineProgram,`uPixel`),this.uLineTime=e.getUniformLocation(this.lineProgram,`uTime`),this.uLineTUntargetableStart=e.getUniformLocation(this.lineProgram,`uTUntargetableStart`),this.uLineTUntargetableEnd=e.getUniformLocation(this.lineProgram,`uTUntargetableEnd`),this.uLineTSamIntercept=e.getUniformLocation(this.lineProgram,`uTSamIntercept`),this.uLineDashPattern=e.getUniformLocation(this.lineProgram,`uDashPattern`),this.uLineLineColor=e.getUniformLocation(this.lineProgram,`uLineColor`),this.uLineInterceptColor=e.getUniformLocation(this.lineProgram,`uInterceptColor`),this.uLineOutlineColor=e.getUniformLocation(this.lineProgram,`uOutlineColor`),this.uLineInterceptOutlineColor=e.getUniformLocation(this.lineProgram,`uInterceptOutlineColor`),this.lineVertexCount=129*uv,this.lineVertices=new Float32Array(this.lineVertexCount*dv),this.lineVAO=e.createVertexArray(),e.bindVertexArray(this.lineVAO),this.lineBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.lineBuf),e.bufferData(e.ARRAY_BUFFER,this.lineVertices.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.markerProgram=L(e,ov,av,`NukeTrajectoryPass.markerProgram`),this.uMarkerCamera=e.getUniformLocation(this.markerProgram,`uCamera`),this.uMarkerP0=e.getUniformLocation(this.markerProgram,`uP0`),this.uMarkerP1=e.getUniformLocation(this.markerProgram,`uP1`),this.uMarkerP2=e.getUniformLocation(this.markerProgram,`uP2`),this.uMarkerP3=e.getUniformLocation(this.markerProgram,`uP3`),this.uMarkerPixel=e.getUniformLocation(this.markerProgram,`uPixel`),this.uMarkerTime=e.getUniformLocation(this.markerProgram,`uTime`),this.uMarker=e.getUniformLocation(this.markerProgram,`uMarker`),this.markerVAO=e.createVertexArray(),e.bindVertexArray(this.markerVAO);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,-1,1,1,-1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}update(e){this.data=e,this.visible=e!==null,e&&this.rebuildVertices(e)}rebuildVertices(e){let t=lv,n=this.lineVertices,r=0,i=e.p0x,a=e.p0y;for(let o=0;o<=t;o++){let s=o/t,c=1-s,l=c*c,u=s*s,d=l*c*e.p0x+3*l*s*e.p1x+3*c*u*e.p2x+u*s*e.p3x,f=l*c*e.p0y+3*l*s*e.p1y+3*c*u*e.p2y+u*s*e.p3y;if(o>0){let e=d-i,t=f-a;r+=Math.sqrt(e*e+t*t)}i=d,a=f;let p=o*uv*dv;n[p+0]=s,n[p+1]=-1,n[p+2]=r,n[p+3]=s,n[p+4]=1,n[p+5]=r}let o=this.gl;o.bindBuffer(o.ARRAY_BUFFER,this.lineBuf),o.bufferSubData(o.ARRAY_BUFFER,0,n)}draw(e){if(!this.visible||!this.data)return;let t=this.gl,n=this.data,r=this.settings.nukeTrajectory,i=2*Ve()/(e[0]*t.drawingBufferWidth),a=.5;for(;a<i*fv;)a*=2;let o=performance.now()/1e3%1e3;t.useProgram(this.lineProgram),t.uniformMatrix3fv(this.uLineCamera,!1,e),t.uniform2f(this.uLineP0,n.p0x,n.p0y),t.uniform2f(this.uLineP1,n.p1x,n.p1y),t.uniform2f(this.uLineP2,n.p2x,n.p2y),t.uniform2f(this.uLineP3,n.p3x,n.p3y),t.uniform1f(this.uLinePixel,a),t.uniform1f(this.uLineTime,o),t.uniform1f(this.uLineTUntargetableStart,n.tUntargetableStart),t.uniform1f(this.uLineTUntargetableEnd,n.tUntargetableEnd),t.uniform1f(this.uLineTSamIntercept,n.tSamIntercept),t.uniform4f(this.uLineDashPattern,r.dashTargetable,r.gapTargetable,r.dashUntargetable,r.gapUntargetable),t.uniform3f(this.uLineLineColor,r.lineR,r.lineG,r.lineB),t.uniform3f(this.uLineInterceptColor,r.interceptR,r.interceptG,r.interceptB),t.uniform3f(this.uLineOutlineColor,r.outlineR,r.outlineG,r.outlineB),t.uniform3f(this.uLineInterceptOutlineColor,r.interceptOutlineR,r.interceptOutlineG,r.interceptOutlineB),t.bindVertexArray(this.lineVAO),t.drawArrays(t.TRIANGLE_STRIP,0,this.lineVertexCount),this.drawMarkers(e,n,a,o)}drawMarkers(e,t,n,r){let i=[];if(t.tUntargetableStart>=0&&(i.push([t.tUntargetableStart,0]),i.push([t.tUntargetableEnd,0])),t.tSamIntercept<1&&i.push([t.tSamIntercept,1]),i.length===0)return;let a=this.gl;a.useProgram(this.markerProgram),a.uniformMatrix3fv(this.uMarkerCamera,!1,e),a.uniform2f(this.uMarkerP0,t.p0x,t.p0y),a.uniform2f(this.uMarkerP1,t.p1x,t.p1y),a.uniform2f(this.uMarkerP2,t.p2x,t.p2y),a.uniform2f(this.uMarkerP3,t.p3x,t.p3y),a.uniform1f(this.uMarkerPixel,n),a.uniform1f(this.uMarkerTime,r),a.bindVertexArray(this.markerVAO);for(let[e,t]of i)a.uniform4f(this.uMarker,e,t,0,0),a.drawArrays(a.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.lineProgram),e.deleteProgram(this.markerProgram),e.deleteVertexArray(this.lineVAO),e.deleteVertexArray(this.markerVAO)}},mv=`#version 300 es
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
`,hv=`#version 300 es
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
`,gv={[Lt]:{r:1,g:.85,b:.5,radius:18,intensity:1.2},[Le]:{r:1,g:.75,b:.4,radius:18,intensity:1.2},[tt]:{r:1,g:.6,b:.3,radius:18,intensity:1.2},[Vt]:{r:.8,g:.85,b:1,radius:18,intensity:1.2},[$e]:{r:.8,g:.85,b:1,radius:18,intensity:1.2},[Ke]:{r:1,g:.4,b:.2,radius:18,intensity:1.2},[ct]:{r:.9,g:.8,b:.6,radius:6,intensity:2.7},[Fe]:{r:.9,g:.8,b:.6,radius:6,intensity:2.7},[Pt]:{r:.9,g:.85,b:.7,radius:10,intensity:2.8},[Ct]:{r:1,g:.9,b:.7,radius:16,intensity:1.1},[Ot]:{r:1,g:.95,b:.6,radius:22,intensity:1.3},[Et]:{r:1,g:.9,b:.7,radius:18,intensity:1.2},[We]:{r:1,g:.6,b:.3,radius:12,intensity:1},[at]:{r:1,g:.85,b:.5,radius:6,intensity:.5},[Ee]:{r:1,g:.82,b:.5,radius:10,intensity:.6},[jt]:{r:.85,g:.92,b:1,radius:16,intensity:1.2},[Ut]:{r:1,g:.78,b:.45,radius:12,intensity:1},[Nt]:{r:.9,g:.9,b:1,radius:12,intensity:2.6},[ft]:{r:1,g:.95,b:.85,radius:5,intensity:1.6},[Xe]:{r:1,g:.55,b:.2,radius:12,intensity:1.3},[Ae]:{r:1,g:.6,b:.25,radius:12,intensity:1.3},[Oe]:{r:1,g:.8,b:.45,radius:10,intensity:.8},[Be]:{r:.7,g:1,b:.6,radius:10,intensity:.8},[He]:{r:.85,g:.8,b:1,radius:10,intensity:.8},[Se]:{r:1,g:.7,b:.4,radius:8,intensity:.6},[Je]:{r:1,g:.82,b:.5,radius:8,intensity:.5},[Me]:{r:1,g:.82,b:.5,radius:8,intensity:.5},[rt]:{r:.95,g:.88,b:.7,radius:9,intensity:.7}},_v=6,vv=_v*4,yv=64,bv=12288,xv=16,Sv=yv-xv,Cv=[1,.72,.42],wv=5,Tv=class{constructor(e,t,n,r,i){this.lightCount=0,this.flashes=[],this.typeToIdx=new Map,this.radiusArr=new Float32Array(yv),this.intensityArr=new Float32Array(yv),this.smoothSegs=[],this.lastUnitsUpdateMs=0,this.gl=e,this.settings=r,this.paletteData=n,this.mapW=t.mapWidth,this.tickIntervalMs=i.msPerTick(),this.typeNames=t.unitTypes,this.typeConfigs=Array(t.unitTypes.length);for(let e=0;e<t.unitTypes.length;e++)this.typeConfigs[e]=gv[t.unitTypes[e]],this.typeToIdx.set(t.unitTypes[e],e);this.lightProg=L(e,N(hv,{MAX_LIGHT_TYPES:yv}),mv,`PointLightPass`),this.uLightCam=e.getUniformLocation(this.lightProg,`uCamera`),this.uRadiusMultiplier=e.getUniformLocation(this.lightProg,`uRadiusMultiplier`),this.uRadiusArr=e.getUniformLocation(this.lightProg,`uRadius`),this.uIntensityArr=e.getUniformLocation(this.lightProg,`uIntensity`),this.uFalloffPower=e.getUniformLocation(this.lightProg,`uFalloffPower`),this.lightData=new Float32Array(bv*_v),this.lightBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.lightBuf),e.bufferData(e.ARRAY_BUFFER,this.lightData.byteLength,e.DYNAMIC_DRAW),this.lightVao=e.createVertexArray(),e.bindVertexArray(this.lightVao);let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.lightBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,vv,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,vv,12),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}updateLights(e){let t=0;this.smoothSegs.length=0,this.lastUnitsUpdateMs=performance.now();for(let n of e.values()){if(!n.isActive||n.waitTicks>0)continue;let e=this.typeToIdx.get(n.unitType);if(e===void 0||!this.typeConfigs[e])continue;if(t>=bv)break;let r=n.pos%this.mapW,i=(n.pos-r)/this.mapW;if(Ft.has(n.unitType)&&n.lastPos!==n.pos){let e=n.lastPos%this.mapW,a=(n.lastPos-e)/this.mapW;this.smoothSegs.push(t,e,a,r,i)}let a=t*_v,o=n.ownerID*4;this.lightData[a+0]=r,this.lightData[a+1]=i,this.lightData[a+2]=e,this.lightData[a+3]=this.paletteData[o],this.lightData[a+4]=this.paletteData[o+1],this.lightData[a+5]=this.paletteData[o+2],t++}if(this.lightCount=t,t>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.lightBuf),e.bufferSubData(e.ARRAY_BUFFER,0,this.lightData,0,t*_v)}}flash(e,t,n,r,i=0){let a=performance.now();if(this.flashes=this.flashes.filter(e=>a-e.born<e.lifeMs),this.flashes.length>=xv){let e=0;for(let t=1;t<xv;t++)this.flashes[t].radius<this.flashes[e].radius&&(e=t);if(this.flashes[e].radius>n)return;this.flashes.splice(e,1)}this.flashes.push({x:e,y:t,radius:n,born:a+i*1e3,lifeMs:r*1e3})}packFlashes(){if(this.flashes.length===0)return 0;let e=performance.now(),t=this.lightCount,n=0;for(let r of this.flashes){let i=(e-r.born)/r.lifeMs;if(i<0||i>=1||t+n>=bv)continue;let a=(t+n)*_v,o=Sv+n;this.lightData.set([r.x,r.y,o,...Cv],a),this.radiusArr[o]=r.radius*(.7+.3*Math.min(1,i*6)),this.intensityArr[o]=2.6*(1-i)*(1-i),n++}if(n===0)return this.flashes.length=0,0;let r=this.gl;return r.bindBuffer(r.ARRAY_BUFFER,this.lightBuf),r.bufferSubData(r.ARRAY_BUFFER,t*vv,this.lightData,t*_v,n*_v),n}applySmoothing(){let e=this.smoothSegs;if(e.length===0)return;let t=Math.max(0,Math.min(1,(performance.now()-this.lastUnitsUpdateMs)/this.tickIntervalMs)),n=this.lightData,r=!1;for(let i=0;i<e.length;i+=wv){let a=e[i]*_v;n[a+0]=e[i+1]+(e[i+3]-e[i+1])*t,n[a+1]=e[i+2]+(e[i+4]-e[i+2])*t,r=!0}if(r&&this.lightCount>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.lightBuf),e.bufferSubData(e.ARRAY_BUFFER,0,this.lightData,0,this.lightCount*_v)}}draw(e){let t=this.packFlashes();if(this.lightCount+t===0)return;this.applySmoothing();let n=this.gl,r=this.settings.lighting;n.useProgram(this.lightProg),n.uniformMatrix3fv(this.uLightCam,!1,e),n.uniform1f(this.uRadiusMultiplier,r.lightRadiusMultiplier),n.uniform1f(this.uFalloffPower,r.falloffPower);for(let e=0;e<this.typeNames.length;e++){let t=this.typeConfigs[e];if(!t)continue;let n=this.settings.lightConfigs[this.typeNames[e]];this.radiusArr[e]=n?.radius??t.radius,this.intensityArr[e]=n?.intensity??t.intensity}n.uniform1fv(this.uRadiusArr,this.radiusArr),n.uniform1fv(this.uIntensityArr,this.intensityArr),n.bindVertexArray(this.lightVao),n.drawArraysInstanced(n.TRIANGLES,0,6,this.lightCount+t)}dispose(){let e=this.gl;e.deleteProgram(this.lightProg),e.deleteVertexArray(this.lightVao),e.deleteBuffer(this.lightBuf)}},Ev=`#version 300 es
precision highp float;

// How far something reaches, in the map's own pixels: a plain stroke with ink
// on both sides, and a light weave inside.

in vec2 vWorld;

uniform vec2 uCenter;
uniform float uRadius;
uniform vec3 uColor;

out vec4 fragColor;

void main() {
  // Pixels of half a tile, doubled until they show.
  float px = 0.5;
  float tile = fwidth(vWorld.x);
  for (int i = 0; i < 7 && px < tile * 2.2; i++) px *= 2.0;
  vec2 cell = floor(vWorld / px);
  float edge = (length((cell + 0.5) * px - uCenter - 0.5) - uRadius) / px;

  if (edge > 1.0) discard;
  if (edge > -1.0) {
    fragColor = vec4(uColor, 0.9);
  } else if (edge > -2.0) {
    fragColor = vec4(uColor * 0.2, 0.5);
  } else {
    float weave = mod(cell.x + cell.y, 2.0);
    // Denser near the edge, so that the reach shows even over busy land.
    float near = smoothstep(-14.0, -2.0, edge);
    fragColor = vec4(uColor, mix(0.1, 0.2, weave) + 0.14 * near * weave);
  }
}
`,Dv=`#version 300 es
precision highp float;

// Unit quad [0,1]
layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec2 uCenter;   // world-space circle center (tile coords)
uniform float uRadius;  // world-space radius in tiles

out vec2 vWorld; // tile coords

void main() {
  // Map [0,1] → [-1,+1]
  vec2 local = aPos * 2.0 - 1.0;

  // Expand quad to cover circle bbox in world space
  // Room for the stroke, whose pixels grow as one zooms out
  float r = uRadius * 1.02 + 4.0;
  vWorld = uCenter + 0.5 + local * r;

  vec3 clip = uCamera * vec3(vWorld, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Ov=class{constructor(e,t){this.centerX=0,this.centerY=0,this.radius=0,this.warning=`none`,this.warningSince=0,this.gl=e,this.settings=t,this.program=L(e,Dv,Ev,`RangeCirclePass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uCenter=e.getUniformLocation(this.program,`uCenter`),this.uRadius=e.getUniformLocation(this.program,`uRadius`),this.uColor=e.getUniformLocation(this.program,`uColor`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}updateGhostPreview(e){let t=this.warning,n=e&&e.rangeRadius>0?e.rangeWarning:`none`;e&&e.rangeRadius>0?(this.centerX=e.radiusTileX,this.centerY=e.radiusTileY,this.radius=e.rangeRadius):this.radius=0,this.warning=n,t!==n&&(n===`traitor`||n===`ownLand`)&&(this.warningSince=performance.now())}draw(e){if(this.radius<=0)return;let t=this.gl;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.bindVertexArray(this.vao),t.uniform2f(this.uCenter,this.centerX,this.centerY),t.uniform1f(this.uRadius,this.radius);let n=this.settings.rangeCircle;if(this.warning===`breaksAlliance`)t.uniform3f(this.uColor,n.allianceColorR,n.allianceColorG,n.allianceColorB);else if(this.warning===`traitor`||this.warning===`ownLand`){let e=Math.max(0,(performance.now()-this.warningSince)/1e3),r=.5+.5*Math.cos(e*n.flashHz*2*Math.PI),i=n.traitorPulseFloor+(1-n.traitorPulseFloor)*r;t.uniform3f(this.uColor,1+(n.traitorColorR-1)*i,1+(n.traitorColorG-1)*i,1+(n.traitorColorB-1)*i)}else t.uniform3f(this.uColor,1,1,1);t.drawArrays(t.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},kv=`#version 300 es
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
`,Av=`#version 300 es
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
`,jv=class{constructor(e){this.mask=null,this.gl=e,this.program=L(e,Av,kv,`RegionHighlightPass`);let t=t=>e.getUniformLocation(this.program,t);this.uCamera=t(`uCamera`),this.uBox=t(`uBox`),this.uMask=t(`uMask`),this.uTime=t(`uTime`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null)}setMask(e){if(this.mask=e!==null&&e.w>0&&e.h>0?e:null,this.mask===null)return;let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.tex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.R8,this.mask.w,this.mask.h,0,t.RED,t.UNSIGNED_BYTE,this.mask.data),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null)}draw(e){let t=this.mask;if(t===null)return;let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform1f(this.uTime,performance.now()/1e3),n.uniform4f(this.uBox,t.x0,t.y0,t.w,t.h),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.tex),n.uniform1i(this.uMask,0),n.bindVertexArray(this.vao),n.drawArrays(n.TRIANGLES,0,6),n.bindVertexArray(null)}dispose(){this.gl.deleteProgram(this.program),this.gl.deleteVertexArray(this.vao),this.gl.deleteTexture(this.tex)}},Mv=`#version 300 es
precision highp float;

// The reach of the defences against bombs, as one outline: chunky dashes in
// the map's own pixels, with ink around them.

in vec2 vWorld;
flat in vec2 vCenter;
flat in float vRadius;
flat in vec4 vColor;
flat in vec2 vArcBounds;
flat in float vSpin;

uniform float uTime;
uniform float uStrokeWidth;    // ring half-width (map pixels)
uniform float uDashLen;        // dash length (map pixels)
uniform float uGapLen;         // gap length (map pixels)
uniform float uRotationSpeed;  // rotation (map pixels/sec)
uniform float uAlpha;          // base opacity

out vec4 fragColor;

const float TWO_PI = 6.2831853;

void main() {
  // Pixels of half a tile, doubled until they show.
  float px = 0.5;
  float tile = fwidth(vWorld.x);
  for (int i = 0; i < 7 && px < tile * 2.2; i++) px *= 2.0;
  vec2 p = (floor(vWorld / px) + 0.5) * px - vCenter;
  float edge = abs(length(p) - vRadius) / px;
  if (edge > uStrokeWidth + 1.0) discard;

  // Only the part of the circle that no other one covers.
  float angle = atan(p.y, p.x);
  float normAngle = angle < 0.0 ? angle + TWO_PI : angle;
  if (vArcBounds.y - vArcBounds.x < TWO_PI - 0.001 &&
      (normAngle < vArcBounds.x || normAngle > vArcBounds.y)) discard;

  float along = angle * vRadius / px;
  float phase = mod(along + floor(uTime * uRotationSpeed * vSpin), uDashLen + uGapLen);
  if (phase > uDashLen + 1.0) discard;

  bool ink = edge > uStrokeWidth || phase > uDashLen || phase < 1.0;
  float alpha = uAlpha * vColor.a * (ink ? 0.6 : 1.0);
  if (alpha < 0.01) discard;
  fragColor = vec4(ink ? vColor.rgb * 0.18 : vColor.rgb, alpha);
}
`,Nv=`#version 300 es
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

out vec2 vWorld;        // tile coords
flat out vec2 vCenter;
flat out float vRadius; // world-space radius for this instance
flat out vec4 vColor;   // relationship color + instance alpha
flat out vec2 vArcBounds; // arc start/end in [0, 2PI)
flat out float vSpin;   // 1.0 = spinning, 0.0 = static

void main() {
  vec2 local = aPos * 2.0 - 1.0;
  vRadius = aInstance.z;
  vColor = aColor;
  vArcBounds = aArcBounds.xy;
  vSpin = aArcBounds.z;

  // Expand quad to cover circle bbox + padding for stroke
  float r = aInstance.z * 1.02 + 6.0;
  vCenter = aInstance.xy + 0.5;
  vWorld = vCenter + local * r;

  vec3 clip = uCamera * vec3(vWorld, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Pv=Math.PI*2,Fv=1e-9,Iv=100,Lv=10,Rv=[0,1,0],zv=[1,1,0],Bv=[1,0,0];function Vv(e,t){return e[0]-t[0]}function Hv(e){for(;e<0;)e+=Pv;for(;e>=Pv;)e-=Pv;return e}function Uv(e){if(e.length===0)return[];let t=[];for(let[n,r]of e){let e=Hv(n),i=Hv(r);i<e?(t.push([e,Pv]),t.push([0,i])):t.push([e,i])}t.sort(Vv);let n=[],r=[t[0][0],t[0][1]];for(let e=1;e<t.length;e++){let i=t[e];i[0]<=r[1]+Fv?r[1]=Math.max(r[1],i[1]):(n.push(r),r=[i[0],i[1]])}return n.push(r),n}function Wv(e,t){let n=[];for(let r=0;r<t.length;r++){let i=t[r];if(e===i)continue;let a=i.x-e.x,o=i.y-e.y,s=a*a+o*o;if(s<=Fv)continue;let c=i.radius-e.radius;if(c>=0&&s<=c*c+Fv)return[];let l=e.radius+i.radius;if(s>=l*l-Fv)continue;let u=Math.sqrt(s),d=(e.radius*e.radius+s-i.radius*i.radius)/(2*e.radius*u),f=Math.acos(Math.max(-1,Math.min(1,d))),p=Math.atan2(o,a);n.push([p-f,p+f])}let r=Uv(n);if(r.length===0)return[[0,Pv]];let i=[],a=0;for(let e=0;e<r.length;e++){let[t,n]=r[e];t>a+Fv&&i.push([a,t]),a=Math.max(a,n)}return a<Pv-Fv&&i.push([a,Pv]),i}var Gv=class e{static{this.GEOMETRY_REFRESH_INTERVAL_MS=50}constructor(e,t,n){this.instanceCount=0,this.visible=!1,this.mapW=0,this.startTime=performance.now(),this.localPlayerID=0,this.allies=new Set,this.currentTick=0,this.lastTickTime=performance.now(),this.hasUpgradingSAM=!1,this.groupBuckets=[],this.lastGeometryTime=0,this.dirtyGroups=new Set,this.colorScratch=[0,0,0],this.paletteData=null,this.colorMode=`perspective`,this.allianceClusters=new Map,this.lastStructures=null,this.gl=e,this.mapW=t,this.settings=n,this.program=L(e,Nv,Mv,`SamRadiusPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uStrokeWidth=e.getUniformLocation(this.program,`uStrokeWidth`),this.uDashLen=e.getUniformLocation(this.program,`uDashLen`),this.uGapLen=e.getUniformLocation(this.program,`uGapLen`),this.uRotationSpeed=e.getUniformLocation(this.program,`uRotationSpeed`),this.uAlpha=e.getUniformLocation(this.program,`uAlpha`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let i=e.createBuffer();this.instanceBuf=new xe(e,i,64,Lv),e.bindBuffer(e.ARRAY_BUFFER,i);let a=Lv*4;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,a,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,a,12),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,3,e.FLOAT,!1,a,28),e.vertexAttribDivisor(3,1),e.bindVertexArray(null)}setLocalPlayer(e){e!==this.localPlayerID&&(this.localPlayerID=e,this.rebuild())}setAllies(e){this.allies=e,this.rebuild()}setPaletteData(e){this.paletteData=e}setColorMode(e){e!==this.colorMode&&(this.colorMode=e,this.rebuild())}setAllianceClusters(e){this.allianceClusters=e}setTick(e){e!==this.currentTick&&(this.currentTick=e,this.lastTickTime=performance.now(),this.hasUpgradingSAM&&this.rebuild())}getContinuousTick(){let e=Math.min(1,Math.max(0,(performance.now()-this.lastTickTime)/Iv));return this.currentTick+e}rebuild(){this.lastStructures&&this.updateStructures(this.lastStructures)}updateStructures(e,t){t!==void 0&&(this.currentTick=t,this.lastTickTime=performance.now()),this.lastGeometryTime=performance.now(),this.lastStructures=e;let n=this.collectSAMCircles(e,this.getContinuousTick());this.uploadInstances(n)}getSAMBaseGroup(e,t){return this.colorMode===`owner`?this.allianceClusters.get(e.ownerID)??e.ownerID:+!t}getSAMColor(e,t){if(this.colorMode===`owner`&&this.paletteData){let t=e*4;if(t+2<this.paletteData.length)return this.colorScratch[0]=this.paletteData[t],this.colorScratch[1]=this.paletteData[t+1],this.colorScratch[2]=this.paletteData[t+2],this.colorScratch}return e===this.localPlayerID?Rv:this.allies.has(e)?zv:Bv}collectSAMCircles(e,t){let n=[],r=this.mapW;this.dirtyGroups.clear();for(let n of e.values()){if(n.unitType!==`SAM Launcher`||!n.isActive)continue;let e=n.ownerID===this.localPlayerID||this.allies.has(n.ownerID),r=this.getSAMBaseGroup(n,e),i=n.samUpgradeStartTick,a=n.samUpgradeDuration??0;i!==null&&t>=i&&t-i<a&&this.dirtyGroups.add(r)}this.hasUpgradingSAM=this.dirtyGroups.size>0;for(let i of e.values()){if(i.unitType!==`SAM Launcher`||!i.isActive)continue;let e=i.ownerID===this.localPlayerID||this.allies.has(i.ownerID),a=this.getSAMBaseGroup(i,e),o=this.getSAMColor(i.ownerID,e),s=i.pos%r,c=(i.pos-s)/r;this.pushSAMCircles(n,i,s,c,o,a,t,e,this.dirtyGroups.has(a))}return n}pushSAMCircles(e,t,n,r,i,a,o,s,c){let l=t.samUpgradeStartTick,u=t.samUpgradeDuration??0,d=a*2,f=a*2+1;if(l!==null&&o>=l&&o-l<u){let a=o-l,c=Math.max(0,Math.min(1,a/u)),p=Gn(t.samUpgradeTargetLevel??0),m=t.samUpgradeStartRange??0,h=m+(p-m)*c;e.push({x:n,y:r,radius:h,r:i[0],g:i[1],b:i[2],alpha:s?1:.35,group:d,spin:+!!s}),e.push({x:n,y:r,radius:p,r:i[0],g:i[1],b:i[2],alpha:s?.35:1,group:f,spin:+!s})}else e.push({x:n,y:r,radius:Gn(t.level),r:i[0],g:i[1],b:i[2],alpha:1,group:d,spin:1}),c&&e.push({x:n,y:r,radius:Gn(t.level),r:i[0],g:i[1],b:i[2],alpha:s?.35:1,group:f,spin:+!s})}uploadInstances(e){for(let e=0;e<this.groupBuckets.length;e++){let t=this.groupBuckets[e];t&&(t.length=0)}for(let t=0;t<e.length;t++){let n=e[t],r=this.groupBuckets[n.group];r||(r=[],this.groupBuckets[n.group]=r),r.push(n)}let t=0;for(let e=0;e<this.groupBuckets.length;e++){let n=this.groupBuckets[e];if(!(!n||n.length===0))for(let e=0;e<n.length;e++){let r=n[e],i=Wv(r,n);for(let e=0;e<i.length;e++){let[n,a]=i[e];this.instanceBuf.ensureCapacity(t+1);let o=t*Lv,s=this.instanceBuf.float32;s[o+0]=r.x,s[o+1]=r.y,s[o+2]=r.radius,s[o+3]=r.r,s[o+4]=r.g,s[o+5]=r.b,s[o+6]=r.alpha,s[o+7]=n,s[o+8]=a,s[o+9]=r.spin,t++}}}if(this.instanceCount=t,t>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,this.instanceBuf.float32,0,t*Lv)}}setVisible(e){this.visible=e}draw(t){if(!this.visible||this.instanceCount===0)return;let n=performance.now();if(this.hasUpgradingSAM&&this.lastStructures&&n-this.lastGeometryTime>=e.GEOMETRY_REFRESH_INTERVAL_MS){this.lastGeometryTime=n;let e=this.collectSAMCircles(this.lastStructures,this.getContinuousTick());this.uploadInstances(e)}let r=this.gl,i=(performance.now()-this.startTime)/1e3,a=this.settings.samRadius;r.useProgram(this.program),r.uniformMatrix3fv(this.uCamera,!1,t),r.uniform1f(this.uTime,i),r.uniform1f(this.uStrokeWidth,a.strokeWidth),r.uniform1f(this.uDashLen,a.dashLen),r.uniform1f(this.uGapLen,a.gapLen),r.uniform1f(this.uRotationSpeed,a.rotationSpeed),r.uniform1f(this.uAlpha,a.alpha),r.bindVertexArray(this.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,this.instanceCount)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao)}},Kv=`#version 300 es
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
`,qv=`#version 300 es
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
`,Jv=6,Yv=class{constructor(e){this.selections=[],this.gl=e,this.program=L(e,qv,Kv,`SelectionBoxPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uCenter=e.getUniformLocation(this.program,`uCenter`),this.uHalfSize=e.getUniformLocation(this.program,`uHalfSize`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uColor=e.getUniformLocation(this.program,`uColor`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let t=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}setSelections(e){this.selections.length=0;for(let t=0;t<e.length;t++)this.selections.push(e[t])}update(e,t,n,r,i,a){this.selections.length=0,e&&this.selections.push({centerX:t,centerY:n,r,g:i,b:a})}hide(){this.selections.length=0}draw(e,t){if(this.selections.length===0)return;let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform1f(this.uHalfSize,Jv),n.uniform1f(this.uTime,t),n.bindVertexArray(this.vao);for(let e=0;e<this.selections.length;e++){let t=this.selections[e];n.uniform2f(this.uCenter,t.centerX,t.centerY),n.uniform3f(this.uColor,t.r,t.g,t.b),n.drawArrays(n.TRIANGLES,0,6)}}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},Xv=`#version 300 es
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
`,Zv=`#version 300 es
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
`,Qv=be(),$v=4,ey=class{constructor(e,t,n,r,i){this.active=!1,this.dirty=!1,this.animTime=0,this.lastTime=0,this.gl=e,this.settings=i,this.mapW=t,this.mapH=n,this.tileTex=r,this.extractProg=L(e,Ge,N(Zv,{...M,TILE_SCALE:$v}),`SmallPlayerGlowPass.extractProg`),this.uExtractMapSize=e.getUniformLocation(this.extractProg,`uMapSize`),e.useProgram(this.extractProg),e.uniform1i(e.getUniformLocation(this.extractProg,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.extractProg,`uHighlightSet`),1),this.blurProg=L(e,Bt,Vg,`SmallPlayerGlowPass.blurProg`),this.uBlurDir=e.getUniformLocation(this.blurProg,`uDir`),e.useProgram(this.blurProg),e.uniform1i(e.getUniformLocation(this.blurProg,`uTex`),0),this.compositeProg=L(e,Hg,Xv,`SmallPlayerGlowPass.compositeProg`),this.uCompositeCam=e.getUniformLocation(this.compositeProg,`uCamera`),this.uCompositeMapSize=e.getUniformLocation(this.compositeProg,`uMapSize`),this.uGlowColor=e.getUniformLocation(this.compositeProg,`uGlowColor`),this.uIntensity=e.getUniformLocation(this.compositeProg,`uIntensity`),e.useProgram(this.compositeProg),e.uniform1i(e.getUniformLocation(this.compositeProg,`uTex`),0),this.setTex=P(e,{width:Qv,height:1,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST});let a=Math.max(1,Math.ceil(t/$v)),o=Math.max(1,Math.ceil(n/$v));this.targetA=Re(e,a,o),this.targetB=Re(e,a,o),this.mapVao=ze(e,t,n),this.quadVao=Ne(e)}update(e){if(e===null){this.active=!1;return}let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.setTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,Math.min(e.length,Qv),1,t.RED_INTEGER,t.UNSIGNED_BYTE,e),this.active=!0,this.dirty=!0}blurAxis(e,t,n,r){let i=this.gl;Ze(i,t,()=>{i.uniform2f(this.uBlurDir,n,r),i.bindTexture(i.TEXTURE_2D,e.tex),i.bindVertexArray(this.quadVao),i.drawArrays(i.TRIANGLES,0,6)})}draw(e){let t=Math.min(1,this.settings.strength);if(!this.active||t<=0)return;let n=this.gl,r=this.settings,i=n.canvas,a=this.targetA,o=this.targetB,s=performance.now();this.lastTime>0&&(this.animTime+=Math.min(s-this.lastTime,100)*r.pulseSpeed),this.lastTime=s;let c=.5+.5*Math.sin(this.animTime);this.dirty&&=(n.disable(n.BLEND),n.useProgram(this.extractProg),n.uniform2f(this.uExtractMapSize,this.mapW,this.mapH),Ze(n,a,()=>{n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.tileTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.setTex),n.bindVertexArray(this.quadVao),n.drawArrays(n.TRIANGLES,0,6)}),n.useProgram(this.blurProg),n.activeTexture(n.TEXTURE0),this.blurAxis(a,o,1/a.w,0),this.blurAxis(o,a,0,1/o.h),!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),ut(n,i.width,i.height,()=>{n.useProgram(this.compositeProg),n.uniformMatrix3fv(this.uCompositeCam,!1,e),n.uniform2f(this.uCompositeMapSize,this.mapW,this.mapH),n.uniform3fv(this.uGlowColor,r.color),n.uniform1f(this.uIntensity,r.alpha*c*t),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,a.tex),n.bindVertexArray(this.mapVao),n.drawArrays(n.TRIANGLES,0,6)}),n.bindVertexArray(null),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA)}dispose(){let e=this.gl;e.deleteProgram(this.extractProg),e.deleteProgram(this.blurProg),e.deleteProgram(this.compositeProg),e.deleteTexture(this.setTex),e.deleteTexture(this.targetA.tex),e.deleteTexture(this.targetB.tex),e.deleteFramebuffer(this.targetA.fbo),e.deleteFramebuffer(this.targetB.fbo),e.deleteVertexArray(this.mapVao),e.deleteVertexArray(this.quadVao)}},ty=`#version 300 es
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
`,ny=`#version 300 es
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
`,ry=7,iy=1.15,ay=1,oy=0,sy=1,cy=2,ly=class{constructor(e,t,n,r,i){this.active=!1,this.instanceCount=0,this.animTime=0,this.lastTime=0,this.gl=e,this.mapW=t,this.mapH=n,this.tileTex=r,this.settings=i,this.program=L(e,ny,N(ty,{...M}),`SpawnOverlayPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uBreathRadius=e.getUniformLocation(this.program,`uBreathRadius`),this.uHighlightRadiusSq=e.getUniformLocation(this.program,`uHighlightRadiusSq`),this.uHighlightAlpha=e.getUniformLocation(this.program,`uHighlightAlpha`),this.uSelfRadii=e.getUniformLocation(this.program,`uSelfRadii`),this.uMateRadii=e.getUniformLocation(this.program,`uMateRadii`),this.uGradientStops=e.getUniformLocation(this.program,`uGradientStops`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let o=e.createBuffer();this.instanceBuf=new xe(e,o,64,ry),e.bindBuffer(e.ARRAY_BUFFER,o);let s=ry*4;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,s,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,s,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}update(e){if(this.active=e.length>0,!this.active){this.instanceCount=0;return}let t=this.settings,n=t.selfMaxRad*iy+ay,r=t.mateMaxRad*iy+ay,i=t.highlightRadius+ay;this.instanceBuf.ensureCapacity(e.length);let a=this.instanceBuf.float32,o=0,s=(e,t,n)=>{let r=o*ry;a[r+0]=e.x,a[r+1]=e.y,a[r+2]=n,a[r+3]=t,a[r+4]=e.r,a[r+5]=e.g,a[r+6]=e.b,o++};for(let t of e)!t.isSelf&&!t.isTeammate&&s(t,oy,i);for(let t of e)t.isTeammate&&s(t,cy,r);for(let t of e)t.isSelf&&s(t,sy,n);this.instanceCount=o;let c=this.gl;c.bindBuffer(c.ARRAY_BUFFER,this.instanceBuf.buffer),c.bufferSubData(c.ARRAY_BUFFER,0,this.instanceBuf.float32,0,o*ry)}draw(e){if(!this.active||this.instanceCount===0)return;let t=this.gl,n=this.settings,r=performance.now();this.lastTime>0&&(this.animTime+=(r-this.lastTime)*n.animSpeed),this.lastTime=r;let i=.5+.5*Math.sin(this.animTime);t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uMapSize,this.mapW,this.mapH),t.uniform1f(this.uBreathRadius,i),t.uniform1f(this.uHighlightRadiusSq,n.highlightRadius*n.highlightRadius),t.uniform1f(this.uHighlightAlpha,n.highlightAlpha),t.uniform4f(this.uSelfRadii,n.selfMinRad,n.selfMaxRad,0,0),t.uniform4f(this.uMateRadii,n.mateMinRad,n.mateMaxRad,0,0),t.uniform2f(this.uGradientStops,n.gradientInnerEdge,n.gradientSolidEnd),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tileTex),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,6,this.instanceCount),t.bindVertexArray(null)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao)}},uy=`#version 300 es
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
`,dy=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

// Per-instance: worldX, worldY, cursorX, charCode
layout(location = 1) in vec4 aInst;
layout(location = 2) in vec2 aInst1; // atlasIdx, ownerID

uniform sampler2D uGlyphMetrics;  // CHAR_RANGE x 2, RGBA32F

uniform mat3  uCamera;
uniform float uZoom;
uniform float uShownOwner; // only this country's levels (0 = everyone's)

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
  bool otherOwner = uShownOwner > 0.5 && abs(aInst1.y - uShownOwner) > 0.5;
  if (iconScale <= 0.0 || charCode == 0 || otherOwner) {
    gl_Position = vec4(0.0);
    vUV = vec2(0.0);
    vAlive = 0.0;
    return;
  }
  vAlive = 1.0;
  vAtlasIdx = aInst1.x;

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
`,fy=x(`fonts/round_6x6_modified.png`),py=x(`atlases/msdf-atlas.png`),my=[Lt,Le,tt,Vt,$e,Ke],hy=4,gy=6,_y=gy*4,vy=16,yy=16,by=208,xy=114;function Sy(){let e=[];for(let t=0;t<=9;t++)e.push({id:48+t,char:String(t),width:16,height:16,xoffset:0,yoffset:0,xadvance:14,x:t*16,y:64,page:0});return e}var Cy=class{constructor(e,t,n){this.instanceCount=0,this.charCodes=new Uint8Array(32),this.cursors=new Float32Array(32),this.typeToAtlasCol=new Map,this.highlightMask=0,this.hoverOwner=0,this.placing=!1,this.lastUnits=null,this.layoutClassic=null,this.gl=e,this.settings=n,this.mapW=t.mapWidth;for(let e=0;e<t.unitTypes.length;e++){let n=my.indexOf(t.unitTypes[e]);n>=0&&this.typeToAtlasCol.set(t.unitTypes[e],n)}this.kernTable=new Int8Array(384*384);let r=Sy(),i={fontSize:vy,base:yy,scaleW:by,scaleH:xy,distanceRange:0,chars:r,kernings:[]};this.classic={glyph:h_(r),metricsTex:v_(e,i),fontSize:i.fontSize,base:i.base,atlasScaleH:i.scaleH,distanceRange:i.distanceRange,atlasTex:null,atlasReady:!1};let a=m_();this.msdf={glyph:h_(a.chars),metricsTex:v_(e,a),fontSize:a.fontSize,base:a.base,atlasScaleH:a.scaleH,distanceRange:a.distanceRange,atlasTex:null,atlasReady:!1},this.program=L(e,dy,uy,`StructureLevelPass`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),0),e.uniform1i(e.getUniformLocation(this.program,`uGlyphMetrics`),1),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uIconSize=e.getUniformLocation(this.program,`uIconSize`),this.uDotsThreshold=e.getUniformLocation(this.program,`uDotsThreshold`),this.uScaleFactor=e.getUniformLocation(this.program,`uScaleFactor`),this.uIconGrowZoom=e.getUniformLocation(this.program,`uIconGrowZoom`),this.uFontSize=e.getUniformLocation(this.program,`uFontSize`),this.uAtlasScaleH=e.getUniformLocation(this.program,`uAtlasScaleH`),this.uBase=e.getUniformLocation(this.program,`uBase`),this.uDistRange=e.getUniformLocation(this.program,`uDistRange`),this.uOutlineWidth=e.getUniformLocation(this.program,`uOutlineWidth`),this.uLevelScale=e.getUniformLocation(this.program,`uLevelScale`),this.uLevelOffsetY=e.getUniformLocation(this.program,`uLevelOffsetY`),this.uHighlightMask=e.getUniformLocation(this.program,`uHighlightMask`),this.uHighlightDimAlpha=e.getUniformLocation(this.program,`uHighlightDimAlpha`),this.uClassic=e.getUniformLocation(this.program,`uClassic`),this.uShownOwner=e.getUniformLocation(this.program,`uShownOwner`),this.loadAtlas(fy,this.classic),this.loadAtlas(py,this.msdf);let o=e.createBuffer();this.instanceBuf=new xe(e,o,4096,gy),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,o),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,_y,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,_y,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}loadAtlas(e,t){let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>{let e=this.gl,r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),t.atlasTex=r,t.atlasReady=!0},n.src=e}updateStructures(e){this.lastUnits=e;let t=this.settings.structureLevel.classicFont;this.layoutClassic=t;let n=t?this.classic.glyph:this.msdf.glyph,r=0;for(let t of e.values()){if(!t.isActive||!gt.has(t.unitType)||t.level<=1)continue;let e=t.level.toString();H_(e,n,this.kernTable,this.charCodes,this.cursors);let i=t.pos%this.mapW,a=(t.pos-i)/this.mapW,o=Math.min(e.length,hy),s=this.typeToAtlasCol.get(t.unitType)??0;for(let e=0;e<o;e++){this.instanceBuf.ensureCapacity(r+1);let n=r*gy,o=this.instanceBuf.float32;o[n+0]=i,o[n+1]=a,o[n+2]=this.cursors[e],o[n+3]=this.charCodes[e],o[n+4]=s,o[n+5]=t.ownerID,r++}}if(this.instanceCount=r,r>0){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,this.instanceBuf.float32,0,r*gy)}}draw(e,t){let n=this.settings.structureLevel.classicFont;this.lastUnits!==null&&this.layoutClassic!==n&&this.updateStructures(this.lastUnits);let r=this.placing||this.highlightMask!==0;if(!r&&this.hoverOwner===0)return;let i=n?this.classic:this.msdf;if(!i.atlasReady||this.instanceCount===0)return;let a=this.gl,o=this.settings.structure,s=this.settings.structureLevel;a.useProgram(this.program),a.uniformMatrix3fv(this.uCamera,!1,e),a.uniform1f(this.uZoom,t),a.uniform1f(this.uIconSize,o.iconSize),a.uniform1f(this.uDotsThreshold,o.dotsZoomThreshold),a.uniform1f(this.uScaleFactor,o.iconScaleFactorZoomedOut),a.uniform1f(this.uIconGrowZoom,o.iconGrowZoom),a.uniform1f(this.uFontSize,i.fontSize),a.uniform1f(this.uAtlasScaleH,i.atlasScaleH),a.uniform1f(this.uBase,i.base),a.uniform1f(this.uDistRange,i.distanceRange),a.uniform1f(this.uOutlineWidth,s.outlineWidth),a.uniform1f(this.uLevelScale,s.scale),a.uniform1f(this.uLevelOffsetY,s.offsetY),a.uniform1i(this.uHighlightMask,this.highlightMask),a.uniform1f(this.uHighlightDimAlpha,o.highlightDimAlpha),a.uniform1i(this.uClassic,+!!n),a.uniform1f(this.uShownOwner,r?0:this.hoverOwner),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,i.atlasTex),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,i.metricsTex),a.bindVertexArray(this.vao),a.drawArraysInstanced(a.TRIANGLES,0,6,this.instanceCount)}setHighlightOwner(e){this.hoverOwner=e}setPlacing(e){this.placing=e}setHighlightTypes(e){let t=0;if(e)for(let n of e){let e=this.typeToAtlasCol.get(n);e!==void 0&&(t|=1<<e)}this.highlightMask=t}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao),e.deleteTexture(this.classic.metricsTex),e.deleteTexture(this.msdf.metricsTex),this.classic.atlasTex&&e.deleteTexture(this.classic.atlasTex),this.msdf.atlasTex&&e.deleteTexture(this.msdf.atlasTex)}},wy=`#version 300 es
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
`,Ty=`#version 300 es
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
`,Ey=1.5,Dy=class{constructor(e){this.events=[],this.gl=e,this.program=L(e,Ty,wy,`WorldEventPass`);let t=t=>e.getUniformLocation(this.program,t);this.uCamera=t(`uCamera`),this.uCenter=t(`uCenter`),this.uRadius=t(`uRadius`),this.uKind=t(`uKind`),this.uTime=t(`uTime`),this.uWarn=t(`uWarn`),this.uStrike=t(`uStrike`),this.uFade=t(`uFade`),this.uSeed=t(`uSeed`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}setEvents(e){this.events=e}draw(e){if(this.events.length===0)return;let t=this.gl,n=performance.now();t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.bindVertexArray(this.vao);for(let e of this.events){if(e.radius<=0)continue;let r=(n-e.warnedAt)/1e3,i=e.struckAt===null?-1:(n-e.struckAt)/1e3,a=e.endedAt===null?-1:(n-e.endedAt)/1e3;if(a>Ey)continue;let o=e.struckAt===null?Math.min(1,r/.6):Math.max(0,1-i/.6),s=i<0?0:Math.min(1,i/Ey);a>=0&&(s*=Math.max(0,1-a/Ey)),t.uniform2f(this.uCenter,e.x,e.y),t.uniform1f(this.uRadius,e.radius),t.uniform1i(this.uKind,e.kind),t.uniform1f(this.uTime,r+e.id*7.3),t.uniform1f(this.uWarn,o),t.uniform1f(this.uStrike,i),t.uniform1f(this.uFade,s),t.uniform1f(this.uSeed,e.id*.618%17),t.drawArrays(t.TRIANGLES,0,6)}}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao)}},Oy=`#version 300 es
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
`,ky=`#version 300 es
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
`,Ay=x(`atlases/msdf-atlas.png`),jy=10,My=jy*4,Ny=2500,Py=8,Fy=6,Iy=2,Ly=1.4,Ry=17,zy=1.2;function By(e){return e>=1e6?(e/1e6).toFixed(1)+`M`:e>=1e3?(e/1e3).toFixed(1)+`K`:e.toString()}var Vy=class{now(){return this.timeFn()}constructor(e,t,n){this.config=n,this.maxInstances=512,this.instanceCount=0,this.atlasTex=null,this.atlasReady=!1,this.charCodes=new Uint8Array(32),this.cursors=new Float32Array(32),this.active=[],this.ghostCostLabel=null,this.attackTroopLabels=[],this.mapW=0,this.timeFn=()=>performance.now(),this.gl=e,this.settings=t;let r=m_();this.glyph=h_(r.chars),this.kernTable=new Int8Array(384*384),this.distanceRange=r.distanceRange,this.fontSize=r.fontSize,this.atlasScaleH=r.scaleH,this.base=r.base,this.program=L(e,ky,Oy,`WorldTextPass`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),0),e.uniform1i(e.getUniformLocation(this.program,`uGlyphMetrics`),1),e.uniform1f(e.getUniformLocation(this.program,`uFontSize`),this.fontSize),e.uniform1f(e.getUniformLocation(this.program,`uAtlasScaleH`),this.atlasScaleH),e.uniform1f(e.getUniformLocation(this.program,`uBase`),this.base),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uMinScreenScale=e.getUniformLocation(this.program,`uMinScreenScale`),this.uDistRange=e.getUniformLocation(this.program,`uDistRange`),this.glyphMetricsTex=v_(e,r),this.loadAtlas(),this.instanceData=new Float32Array(this.maxInstances*jy),this.instanceBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf),e.bufferData(e.ARRAY_BUFFER,this.instanceData.byteLength,e.DYNAMIC_DRAW),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,My,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,My,16),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,2,e.FLOAT,!1,My,32),e.vertexAttribDivisor(3,1),e.bindVertexArray(null)}loadAtlas(){let e=new Image;e.crossOrigin=`anonymous`,e.onload=()=>{let t=this.gl,n=t.createTexture();t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),this.atlasTex=n,this.atlasReady=!0},e.src=Ay}setMapWidth(e){this.mapW=e}applyConquestEvents(e){let t=this.now();for(let n of e){let e=t-(n.tickAge??0)*this.config.msPerTick();t-e>=Ny||this.active.push({x:n.x,y:n.y+Py,text:`+ `+By(n.gold),startMs:e,lifetimeMs:Ny,riseSpeed:0,colorR:1,colorG:1,colorB:1,scale:Fy,outlineWidth:Iy})}}applyBonusEvents(e){if(this.mapW===0)return;let t=this.now(),n=this.settings.bonusPopup;for(let r of e){if(r.gold===0)continue;let e=r.tile%this.mapW,i=Math.floor(r.tile/this.mapW),a=r.gold>=0?`+`:`-`;this.active.push({x:e,y:i+n.yOffset,text:a+` `+By(Math.abs(r.gold)),startMs:t,lifetimeMs:n.lifetimeMs,riseSpeed:n.riseSpeed,colorR:n.colorR,colorG:n.colorG,colorB:n.colorB,scale:n.scale,outlineWidth:n.outlineWidth})}}setGhostCostLabel(e){if(e===null){this.ghostCostLabel=null;return}let t=1,n=1,r=1;e.canAfford?e.canPlace||(t=.6,n=.6,r=.6):(n=.3,r=.3),this.ghostCostLabel={x:e.tileX,y:e.tileY,text:e.cost>0?ye(e.cost):``,topText:e.topText,colorR:t,colorG:n,colorB:r}}setAttackTroopLabels(e){this.attackTroopLabels=e}tick(e,t){if(this.active.length===0&&this.ghostCostLabel===null&&this.attackTroopLabels.length===0){this.instanceCount=0;return}let n=this.now();for(let e=this.active.length-1;e>=0;e--)n-this.active[e].startMs>=this.active[e].lifetimeMs&&(this.active[e]=this.active[this.active.length-1],this.active.pop());this.rebuildInstances(n,e,t)}rebuildInstances(e,t,n){let r=0,i=je();for(let t of this.active){let i=e-t.startMs,a=Math.max(0,1-i/t.lifetimeMs);if(a<=0)continue;let o=t.riseSpeed>0?t.y-i/1e3*t.riseSpeed:t.y;if(n){let e=(t.text.length*.6+.5)*t.scale,r=t.scale;if(t.x+e<n.minX||t.x-e>n.maxX||o+r<n.minY||o-r>n.maxY)continue}H_(t.text,this.glyph,this.kernTable,this.charCodes,this.cursors);let s=Math.min(t.text.length,32);for(let e=0;e<s;e++){if(this.charCodes[e]===0)continue;r>=this.maxInstances&&this.growBuffer();let n=r*jy;this.instanceData[n+0]=t.x,this.instanceData[n+1]=o,this.instanceData[n+2]=this.cursors[e],this.instanceData[n+3]=this.charCodes[e],this.instanceData[n+4]=a,this.instanceData[n+5]=t.colorR,this.instanceData[n+6]=t.colorG,this.instanceData[n+7]=t.colorB,this.instanceData[n+8]=t.scale,this.instanceData[n+9]=t.outlineWidth,r++}}let a=Ry*i/Math.max(t,1e-4);for(let e of this.attackTroopLabels){if(n){let t=(e.text.length*.6+.5)*a,r=a;if(e.x+t<n.minX||e.x-t>n.maxX||e.y+r<n.minY||e.y-r>n.maxY)continue}H_(e.text,this.glyph,this.kernTable,this.charCodes,this.cursors);let t=Math.min(e.text.length,32);for(let n=0;n<t;n++){if(this.charCodes[n]===0)continue;r>=this.maxInstances&&this.growBuffer();let t=r*jy;this.instanceData[t+0]=e.x,this.instanceData[t+1]=e.y,this.instanceData[t+2]=this.cursors[n],this.instanceData[t+3]=this.charCodes[n],this.instanceData[t+4]=1,this.instanceData[t+5]=e.colorR,this.instanceData[t+6]=e.colorG,this.instanceData[t+7]=e.colorB,this.instanceData[t+8]=a,this.instanceData[t+9]=zy,r++}}let o=this.ghostCostLabel;if(o){let e=1/Math.max(t,1e-4),a=this.settings.ghostCost.screenScale*i*e,s=o.y+this.settings.ghostCost.screenYOffset*i*e,c=(Math.max(o.text.length,o.topText?.length??0)*.6+.5)*a,l=a;if(!n||o.x+c>=n.minX&&o.x-c<=n.maxX&&s+l>=n.minY&&s-l<=n.maxY){if(o.topText){let t=o.y-30*i*e;H_(o.topText,this.glyph,this.kernTable,this.charCodes,this.cursors);let n=Math.min(o.topText.length,32);for(let e=0;e<n;e++){if(this.charCodes[e]===0)continue;r>=this.maxInstances&&this.growBuffer();let n=r*jy;this.instanceData[n+0]=o.x,this.instanceData[n+1]=t,this.instanceData[n+2]=this.cursors[e],this.instanceData[n+3]=this.charCodes[e],this.instanceData[n+4]=1,this.instanceData[n+5]=o.colorR,this.instanceData[n+6]=o.colorG,this.instanceData[n+7]=o.colorB,this.instanceData[n+8]=a,this.instanceData[n+9]=Ly,r++}}if(o.text){H_(o.text,this.glyph,this.kernTable,this.charCodes,this.cursors);let e=Math.min(o.text.length,32);for(let t=0;t<e;t++){if(this.charCodes[t]===0)continue;r>=this.maxInstances&&this.growBuffer();let e=r*jy;this.instanceData[e+0]=o.x,this.instanceData[e+1]=s,this.instanceData[e+2]=this.cursors[t],this.instanceData[e+3]=this.charCodes[t],this.instanceData[e+4]=1,this.instanceData[e+5]=o.colorR,this.instanceData[e+6]=o.colorG,this.instanceData[e+7]=o.colorB,this.instanceData[e+8]=a,this.instanceData[e+9]=Ly,r++}}}}this.instanceCount=r}growBuffer(){this.maxInstances*=2;let e=new Float32Array(this.maxInstances*jy);e.set(this.instanceData),this.instanceData=e;let t=this.gl;t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf),t.bufferData(t.ARRAY_BUFFER,this.instanceData.byteLength,t.DYNAMIC_DRAW)}draw(e,t){if(!this.atlasReady||this.instanceCount===0||t<this.settings.bonusPopup.cullZoom)return;let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform1f(this.uZoom,t);let r=je();n.uniform1f(this.uMinScreenScale,this.settings.bonusPopup.minScreenScale*r),n.uniform1f(this.uDistRange,this.distanceRange),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.atlasTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.glyphMetricsTex),n.bindBuffer(n.ARRAY_BUFFER,this.instanceBuf),n.bufferSubData(n.ARRAY_BUFFER,0,this.instanceData,0,this.instanceCount*jy),n.bindVertexArray(this.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,this.instanceCount)}setTimeFn(e){this.timeFn=e}clear(){this.active.length=0,this.attackTroopLabels=[],this.instanceCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteBuffer(this.instanceBuf),e.deleteVertexArray(this.vao),e.deleteTexture(this.glyphMetricsTex),this.atlasTex&&e.deleteTexture(this.atlasTex)}},Hy=`#version 300 es
precision highp float;

// Several circles drawn as one shape: the inside barely tinted, brighter
// toward its rim, and a line around it. In whole tiles once a tile is big
// enough to see, like the rest of the map.

const int MAX_CIRCLES = 16;

in vec2 vWorld;

uniform vec3 uCircles[MAX_CIRCLES]; // x, y, radius
uniform int uCount;
uniform vec3 uColor;
uniform float uFill;
uniform float uLine;
uniform float uDashed;  // 1: the line is broken, the zone is shut
uniform float uTilePx;  // screen pixels per tile

out vec4 fragColor;

void main() {
  vec2 p = uTilePx >= 1.5 ? floor(vWorld) + 0.5 : vWorld;
  float d = 1e9;
  for (int i = 0; i < uCount; i++) {
    d = min(d, length(p - uCircles[i].xy) - uCircles[i].z);
  }
  if (d > 0.0) discard;

  // The line: one tile, but never thinner than two pixels.
  float width = max(1.0, 2.0 / uTilePx);
  float line = 1.0 - step(width, -d);
  if (uDashed > 0.5) {
    float dash = max(5.0, 10.0 / uTilePx);
    line *= step(0.5, fract((p.x + p.y) / (2.0 * dash)));
  }

  float rim = max(18.0, 26.0 / uTilePx);
  float glow = 1.0 - clamp(-d / rim, 0.0, 1.0);
  float alpha = uFill * (1.0 + 1.8 * glow * glow);
  // The line stands out on the sea and on land of any colour: light, with a
  // dark edge under it.
  float edge = (1.0 - step(width * 2.0, -d)) * (1.0 - line);
  if (uDashed > 0.5) edge = 0.0;
  alpha = mix(mix(alpha, uLine * 0.45, edge), uLine, line);
  if (alpha < 0.004) discard;
  vec3 color = mix(uColor, uColor * 0.25, edge);
  color = mix(color, mix(uColor, vec3(1.0), 0.35), line);
  fragColor = vec4(color, alpha);
}
`,Uy=`#version 300 es
precision highp float;

// Unit quad [0,1]
layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;
uniform vec4 uBounds; // world space: x0, y0, x1, y1

out vec2 vWorld;

void main() {
  vWorld = mix(uBounds.xy, uBounds.zw, aPos);
  vec3 clip = uCamera * vec3(vWorld, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,Wy=16,Gy=class{constructor(e){this.gl=e,this.circleData=new Float32Array(Wy*3),this.layers=new Map,this.program=L(e,Uy,Hy,`ZonePass`);let t=t=>e.getUniformLocation(this.program,t);this.uniforms={uCamera:t(`uCamera`),uBounds:t(`uBounds`),uCircles:t(`uCircles`),uCount:t(`uCount`),uColor:t(`uColor`),uFill:t(`uFill`),uLine:t(`uLine`),uDashed:t(`uDashed`),uTilePx:t(`uTilePx`)},this.vao=e.createVertexArray(),this.quad=e.createBuffer(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}setZones(e,t){this.layers.set(e,t)}draw(e,t){let n=this.gl,r=!1;for(let i of this.layers.values())for(let a of i)a.circles.length!==0&&(r||(r=!0,n.useProgram(this.program),n.uniformMatrix3fv(this.uniforms.uCamera,!1,e),n.uniform1f(this.uniforms.uTilePx,t),n.bindVertexArray(this.vao)),this.drawZone(a));r&&n.bindVertexArray(null)}drawZone(e){let t=this.gl,n=this.uniforms;t.uniform3f(n.uColor,e.color[0],e.color[1],e.color[2]),t.uniform1f(n.uFill,e.fill),t.uniform1f(n.uLine,e.line),t.uniform1f(n.uDashed,+(e.dashed===!0));for(let r=0;r<e.circles.length;r+=Wy){let i=e.circles.slice(r,r+Wy),a=1/0,o=1/0,s=-1/0,c=-1/0;i.forEach((e,t)=>{let n=e.x+.5,r=e.y+.5;this.circleData.set([n,r,e.r],t*3),a=Math.min(a,n-e.r-1),o=Math.min(o,r-e.r-1),s=Math.max(s,n+e.r+1),c=Math.max(c,r+e.r+1)}),t.uniform3fv(n.uCircles,this.circleData),t.uniform1i(n.uCount,i.length),t.uniform4f(n.uBounds,a,o,s,c),t.drawArrays(t.TRIANGLES,0,6)}}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao),e.deleteBuffer(this.quad),this.layers.clear()}},Ky=0,qy=1,Jy=2,Yy=be(),Xy=2,Zy=class{constructor(e,t){this.settings=t,this.cpuData=new Uint8Array(Yy*Xy*4),this.dirty=!1,this.localPlayerID=0,this.relationData=null,this.relationSize=0,this.gl=e,this.rebuild(),this.tex=P(e,{width:Yy,height:Xy,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:this.cpuData,filter:e.NEAREST}),this.dirty=!1}getTexture(){return this.tex}setLocalPlayer(e){e!==this.localPlayerID&&(this.localPlayerID=e,this.rebuild())}updateRelations(e,t){this.relationData=e,this.relationSize=t,this.rebuild()}flush(){if(!this.dirty)return;let e=this.gl;e.bindTexture(e.TEXTURE_2D,this.tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Yy,Xy,e.RGBA,e.UNSIGNED_BYTE,this.cpuData),this.dirty=!1}rebuild(){let e=this.cpuData,t=this.localPlayerID,n=this.relationData,r=this.relationSize,i=this.settings.affiliation,a=e=>Math.round(e*255),o=a(i.selfR),s=a(i.selfG),c=a(i.selfB),l=a(i.allyR),u=a(i.allyG),d=a(i.allyB),f=a(i.neutralR),p=a(i.neutralG),m=a(i.neutralB),h=a(i.enemyR),g=a(i.enemyG),_=a(i.enemyB);for(let i=0;i<Yy;i++){let a=Ky;n&&t>0&&i>0&&i<r&&t<r&&(a=n[t*r+i]);let v=i>0&&i===t,y=i*4;i===0?(e[y]=0,e[y+1]=0,e[y+2]=0,e[y+3]=0):v?(e[y]=o,e[y+1]=s,e[y+2]=c,e[y+3]=255):a===qy?(e[y]=l,e[y+1]=u,e[y+2]=d,e[y+3]=255):a===Jy?(e[y]=h,e[y+1]=g,e[y+2]=_,e[y+3]=255):(e[y]=f,e[y+1]=p,e[y+2]=m,e[y+3]=255);let b=(Yy+i)*4;i===0?(e[b]=0,e[b+1]=0,e[b+2]=0,e[b+3]=0):v?(e[b]=o,e[b+1]=s,e[b+2]=c,e[b+3]=255):a===qy?(e[b]=l,e[b+1]=u,e[b+2]=d,e[b+3]=255):(e[b]=h,e[b+1]=g,e[b+2]=_,e[b+3]=255)}this.dirty=!0}dispose(){this.gl.deleteTexture(this.tex)}};function Qy(e,t,n,r,i){return{tileTex:P(e,{width:t,height:n,internalFormat:e.R16UI,format:e.RED_INTEGER,type:e.UNSIGNED_SHORT,data:null,filter:e.NEAREST}),trailTex:P(e,{width:t,height:n,internalFormat:e.R16UI,format:e.RED_INTEGER,type:e.UNSIGNED_SHORT,data:null,filter:e.NEAREST}),paletteTex:r,borderTex:i,heatTexA:P(e,{width:t,height:n,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),heatTexB:P(e,{width:t,height:n,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST})}}function $y(e,t){e.deleteTexture(t.tileTex),e.deleteTexture(t.trailTex),e.deleteTexture(t.heatTexA),e.deleteTexture(t.heatTexB)}var eb=`#version 300 es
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
`,tb=class{constructor(e,t,n,r,i,a,o){this.heatCurrent=0,this.needsPrevTileCopy=!0,this.pendingDecay=0,this.heatActive=!1,this.transitions=!1,this.decayAccumulated=0,this.gl=e,this.settings=o,this.mapW=t,this.mapH=n,this.tileTex=r,this.heatTexA=i,this.heatTexB=a,this.heatFboA=this.createFboFor(i),this.heatFboB=this.createFboFor(a),this.prevTileTex=P(e,{width:t,height:n,internalFormat:e.R16UI,format:e.RED_INTEGER,type:e.UNSIGNED_SHORT,data:null,filter:e.NEAREST}),this.prevTileFbo=this.createFboFor(this.prevTileTex),this.tileTexReadFbo=this.createFboFor(r),this.decayProg=L(e,Ge,N(eb,M),`HeatManager`),this.uDecayMapSize=e.getUniformLocation(this.decayProg,`uMapSize`),this.uDecayAmount=e.getUniformLocation(this.decayProg,`uDecay`),e.useProgram(this.decayProg),e.uniform1i(e.getUniformLocation(this.decayProg,`uHeatTex`),0),e.uniform1i(e.getUniformLocation(this.decayProg,`uTileTex`),1),e.uniform1i(e.getUniformLocation(this.decayProg,`uPrevTileTex`),2),this.quadVao=Ne(e)}createFboFor(e){let t=this.gl,n=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,n),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0),t.bindFramebuffer(t.FRAMEBUFFER,null),n}get heatReadTex(){return this.heatCurrent===0?this.heatTexA:this.heatTexB}get heatWriteFbo(){return this.heatCurrent===0?this.heatFboB:this.heatFboA}swapHeat(){this.heatCurrent=1-this.heatCurrent}getHeatTex(){return this.heatReadTex}get isHeatActive(){return this.heatActive}updateHeat(){let e=this.gl,t=this.mapW,n=this.mapH;if(this.needsPrevTileCopy){this.blitTileToPrev(),this.needsPrevTileCopy=!1,e.bindFramebuffer(e.FRAMEBUFFER,null),this.heatActive=!1,this.transitions=!1,this.pendingDecay=0;return}if(!this.heatActive){this.pendingDecay=0;return}this.pendingDecay===0&&!this.transitions||(this.transitions=!1,e.bindFramebuffer(e.FRAMEBUFFER,this.heatWriteFbo),e.viewport(0,0,t,n),e.disable(e.BLEND),e.useProgram(this.decayProg),e.uniform2f(this.uDecayMapSize,t,n),e.uniform1f(this.uDecayAmount,this.pendingDecay),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.heatReadTex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.tileTex),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,this.prevTileTex),e.bindVertexArray(this.quadVao),e.drawArrays(e.TRIANGLES,0,6),this.swapHeat(),this.decayAccumulated+=this.pendingDecay,this.decayAccumulated>=255&&(this.heatActive=!1),this.pendingDecay=0,this.blitTileToPrev(),e.bindFramebuffer(e.FRAMEBUFFER,null))}blitTileToPrev(){let e=this.gl;e.bindFramebuffer(e.READ_FRAMEBUFFER,this.tileTexReadFbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,this.prevTileFbo),e.blitFramebuffer(0,0,this.mapW,this.mapH,0,0,this.mapW,this.mapH,e.COLOR_BUFFER_BIT,e.NEAREST)}decayHeat(){this.pendingDecay+=this.settings.falloutBloom.heatDecayPerTick}activate(){this.heatActive=!0,this.transitions=!0,this.decayAccumulated=0}dispose(){let e=this.gl;e.deleteProgram(this.decayProg),e.deleteFramebuffer(this.heatFboA),e.deleteFramebuffer(this.heatFboB),e.deleteFramebuffer(this.prevTileFbo),e.deleteFramebuffer(this.tileTexReadFbo),e.deleteTexture(this.prevTileTex),e.deleteVertexArray(this.quadVao)}},nb=new Set([`Missile Silo`,`SAM Launcher`,`City`,`Atom Bomb`,`Hydrogen Bomb`]),rb=new Set([`SAM Launcher`,`Atom Bomb`,`Hydrogen Bomb`]),ib=`renderer:grid_view_enabled`,ab=class{constructor(e,t,r,i,a,o,s=requestAnimationFrame.bind(window),c=cancelAnimationFrame.bind(window)){this.inSpawnPhase=!1,this.mapLayerPasses=new Map,this.terrainBytesTex=null,this.storedLayers=[],this.storedLayerImages=new Map,this.lights=!0,this.animId=null,this.frameTick=0,this.mapW=0,this.mapH=0,this.lastUnits=new Map,this.lastStructures=new Map,this.localPlayerID=0,this.playerTeams=new Map,this.altView=!1,this.gridView=!1,this.samGhostVisible=!1,this.samHighlightVisible=!1,this.selectedUnitIds=[],this.selectionBoxEntries=[],this.textBoundsScratch={minX:0,minY:0,maxX:0,maxY:0},this.effectBounds={minX:0,minY:0,maxX:0,maxY:0},this.effectLevel=`full`,this.offReducedMotion=n(()=>this.setEffects(this.effectLevel)),this.renderLoop=()=>{this.draw(),this.animId=this.raf(this.renderLoop)},this.placing=!1,this.pickingTypes=!1,this.dayNightMode=xa(),this.sunTick=0,this.effectsTick=-1,this.sunTickAt=performance.now(),this.onDayNight=e=>{this.dayNightMode=e.detail},this.canvas=e,this.settings=o,this.raf=s,this.caf=c;let l=Ce(e,{alpha:!1,antialias:!1,powerPreference:`high-performance`});if(l.gl===null)throw new Wt(l.status,l.renderer,l.statusMessage);this.glLimited=l.status===`limited`?{renderer:l.renderer,maxTextureSize:l.maxTextureSize}:null;let u=l.gl;this.gl=u,this.gpu={renderer:l.renderer,maxTextureSize:Number(u.getParameter(u.MAX_TEXTURE_SIZE)),memory:it(u)},u.pixelStorei(u.UNPACK_ALIGNMENT,1),u.getExtension(`EXT_color_buffer_float`)||console.warn(`EXT_color_buffer_float not available — palette may fail`);let d=t.mapWidth,f=t.mapHeight;this.mapW=d,this.mapH=f,this.camera=new Ye(d,f);let p=r();this.terrainPass=new Ue(u,r,p,d,f,{backgroundColor:I(this.settings.terrain.backgroundColor)??void 0,oceanColor:I(this.settings.terrain.oceanColor)??void 0,sandColor:I(this.settings.terrain.sandColor)??void 0,plainsColor:I(this.settings.terrain.plainsColor)??void 0,highlandColor:I(this.settings.terrain.highlandColor)??void 0,mountainColor:I(this.settings.terrain.mountainColor)??void 0}),this.terrainBytesTex=P(u,{width:d,height:f,internalFormat:u.R8UI,format:u.RED_INTEGER,type:u.UNSIGNED_BYTE,data:p,filter:u.NEAREST}),this.paletteData=i;let m=be();this.paletteTex=P(u,{width:m,height:2,internalFormat:u.RGBA32F,format:u.RGBA,type:u.FLOAT,data:i,filter:u.NEAREST}),this.effectTex=P(u,{width:m,height:48,internalFormat:u.RGBA32F,format:u.RGBA,type:u.FLOAT,data:new Float32Array(m*48*4),filter:u.NEAREST}),this.patternMetaTex=P(u,{width:m,height:1,internalFormat:u.RGBA32F,format:u.RGBA,type:u.FLOAT,data:new Float32Array(m*4),filter:u.NEAREST}),this.patternDataTex=P(u,{width:1024,height:m,internalFormat:u.R8UI,format:u.RED_INTEGER,type:u.UNSIGNED_BYTE,data:new Uint8Array(m*1024),filter:u.NEAREST}),this.skinLayerCpu=new Uint8Array(m),this.skinLayerTex=P(u,{width:m,height:1,internalFormat:u.R8UI,format:u.RED_INTEGER,type:u.UNSIGNED_BYTE,data:this.skinLayerCpu,filter:u.NEAREST}),this.skinAnchorCpu=new Uint16Array(m*2),this.skinAnchorTex=P(u,{width:m,height:1,internalFormat:u.RG16UI,format:u.RG_INTEGER,type:u.UNSIGNED_SHORT,data:this.skinAnchorCpu,filter:u.NEAREST}),this.skinAtlas=new dt(u,[],()=>{}),this.res=Qy(u,d,f,this.paletteTex,null),this.borderPass=new yp(u,d,f,this.res.tileTex,this.settings),this.res.borderTex=this.borderPass.getBorderTex(),this.coastalWallPass=new zp(u,this.terrainPass,this.res.tileTex,d,f),this.builtLandPass=new jp(u,this.res.tileTex),this.armyTintPass=new op(u,this.res.tileTex,d,f),this.globePass=new n_(u,d,f),this.defenseCoveragePass=new am(u,d,f,this.res.tileTex,this.settings),this.heatManager=new tb(u,d,f,this.res.tileTex,this.res.heatTexA,this.res.heatTexB,this.settings),this.territoryPass=new At(u,d,f,this.res.tileTex,this.paletteTex,this.patternMetaTex,this.patternDataTex,this.skinAtlas.texture,this.skinLayerTex,this.skinAnchorTex,this.settings),this.territoryPass.setBorderPatchConsumer((e,t,n,r)=>{this.borderPass.patchTile(e,t,n,r),this.defenseCoveragePass.markTileDirty(e,t),this.effects.tileTaken(e,t,n,r)}),this.territoryPass.setDefenseCoverageTex(this.defenseCoveragePass.getCoverageTex()),this.territoryPass.setBorderTex(this.res.borderTex),this.spawnOverlayPass=new ly(u,d,f,this.res.tileTex,this.settings.spawnOverlay),this.smallPlayerGlowPass=new ey(u,d,f,this.res.tileTex,this.settings.smallPlayerGlow),this.trailPass=new Mt(u,d,f,this.res.trailTex,this.paletteTex,this.effectTex,this.settings),this.spiralRibbonPass=new bt(u,this.settings),this.borderStampPass=new Sp(u,d,f,this.res.tileTex,this.paletteTex,this.res.borderTex,this.settings),this.borderStampPass.setDefenseCoverageTex(this.defenseCoveragePass.getCoverageTex()),this.bloomPass=new Wg(u,d,f,this.res.tileTex,this.heatManager,this.settings),this.pointLightPass=new Tv(u,t,i,this.settings,a),this.falloutLightPass=new Jg(u,d,f,this.res.tileTex,this.heatManager,this.settings),this.lightmapPass=new r_(u,d,f,this.pointLightPass,this.falloutLightPass,this.settings),this.nightCompositePass=new ev(u,this.settings),window.addEventListener(`sov-day-night`,this.onDayNight),this.railroadPass=new It(u,d,f,this.res.tileTex,this.paletteTex,this.effectTex,this.terrainBytesTex,this.settings),this.rangeCirclePass=new Ov(u,this.settings),this.zonePass=new Gy(u),this.worldEventPass=new Dy(u),this.regionHighlightPass=new jv(u),this.frontHoverPass=new jv(u),this.samRadiusPass=new Gv(u,d,this.settings),this.samRadiusPass.setPaletteData(i),this.crosshairPass=new em(u),this.structurePass=new St(u,t,this.paletteTex,this.effectTex,this.settings),this.structureLevelPass=new Cy(u,t,this.settings),this.unitPass=new vt(u,t,this.paletteTex,this.effectTex,this.settings,a,this.terrainBytesTex),this.namePass=new Z_(u,t,i,this.settings,a),this.fxPass=new Ht(u,t,this.settings),this.effects=new Rg(u,d,this.paletteData,{flash:(e,t,n,r,i)=>this.pointLightPass.flash(e,t,n,r,i),scorch:(e,t,n,r,i)=>this.territoryPass.scorch(e,t,n,r,i),wreck:e=>this.unitPass.addWreck(e),ownerAt:(e,t)=>this.territoryPass.ownerAt(e,t)}),this.barPass=new fp(u,t,this.settings,a),this.worldTextPass=new Vy(u,this.settings,a),this.worldTextPass.setMapWidth(this.mapW),this.selectionBoxPass=new Yv(u),this.moveIndicatorPass=new l_(u,this.settings),this.nukeTrajectoryPass=new pv(u,this.settings),this.nukeTelegraphPass=new iv(u,this.settings);let h=u.createTexture();u.bindTexture(u.TEXTURE_2D,h),u.texImage2D(u.TEXTURE_2D,0,u.RGBA8,1,1,0,u.RGBA,u.UNSIGNED_BYTE,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE);let g=u.createFramebuffer();u.bindFramebuffer(u.FRAMEBUFFER,g),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,h,0),u.bindFramebuffer(u.FRAMEBUFFER,null),this.sceneTarget={fbo:g,tex:h,w:1,h:1},this.affiliationPalette=new Zy(u,this.settings);let _=this.affiliationPalette.getTexture();this.borderStampPass.setAffiliationTex(_),this.territoryPass.setAffiliationTex(_),this.unitPass.setAffiliationTex(_),this.structurePass.setAffiliationTex(_),this.trailPass.setAffiliationTex(_),this.coordinateGridPass=new qp(u,d,f,this.settings);try{this.gridView=window.localStorage.getItem(ib)===`true`}catch{this.setGridView(!1)}for(let e of t.players)e.team!==null&&this.playerTeams.set(e.smallID,e.team);this.territoryPass.setTeamMode(this.playerTeams.size>0),this.startLoop()}startLoop(){this.animId??=this.raf(this.renderLoop)}stopLoop(){this.animId!==null&&(this.caf(this.animId),this.animId=null)}resize(e,t){let n=Ie();this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.camera.resize(e,t)}setCameraState(e,t,n){this.camera.setCameraState(e,t,n)}uploadTileAndTrailState(e,t){this.territoryPass.setLiveRef(e),this.trailPass.setLiveRef(t)}uploadLiveDelta(e,t){this.territoryPass.applyLiveDelta(e,t)}flushTileDrip(){this.territoryPass.flushAllDripBuckets()}uploadLiveTrailDelta(e,t,n,r){this.trailPass.applyLiveDelta(e,t,n,r)}updateSpiralRibbons(e){this.spiralRibbonPass.updateRibbons(e)}updatePalette(e){let t=this.gl;this.paletteData.set(e),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.paletteTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,be(),2,t.RGBA,t.FLOAT,this.paletteData),this.samRadiusPass.setPaletteData(this.paletteData),this.namePass.refreshPlayerColors(this.paletteData)}updateEffectPalette(e){let t=this.gl;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.effectTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,be(),48,t.RGBA,t.FLOAT,e)}addPlayers(e,t,n,r){this.updatePalette(t),this.uploadPatterns(n,r),this.namePass.addPlayers(e,this.paletteData);for(let t of e)t.team!==null&&this.playerTeams.set(t.smallID,t.team);this.territoryPass.setTeamMode(this.playerTeams.size>0)}updatePlayerCosmetics(e,t,n,r){this.updatePalette(t),this.uploadPatterns(n,r),this.namePass.updatePlayerCosmetics(e)}uploadPatterns(e,t){let n=this.gl,r=be();n.bindTexture(n.TEXTURE_2D,this.patternMetaTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,r,1,n.RGBA,n.FLOAT,e),n.bindTexture(n.TEXTURE_2D,this.patternDataTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,1024,r,n.RED_INTEGER,n.UNSIGNED_BYTE,t)}setPlayerSpawn(e,t,n){let r=e*2;this.skinAnchorCpu[r]=t,this.skinAnchorCpu[r+1]=n;let i=this.gl;i.bindTexture(i.TEXTURE_2D,this.skinAnchorTex),i.texSubImage2D(i.TEXTURE_2D,0,0,0,be(),1,i.RG_INTEGER,i.UNSIGNED_SHORT,this.skinAnchorCpu)}initSkinAtlas(e){this.skinAtlas.dispose(),this.skinAtlas=new dt(this.gl,e,()=>{}),this.territoryPass.setSkinAtlas(this.skinAtlas.texture)}setPlayerSkin(e,t){let n=-1;t!==null&&(n=this.skinAtlas.getLayer(t),n<0)||(this.skinLayerCpu[e]=n+1,this.uploadSkinLayerTex())}uploadSkinLayerTex(){let e=this.gl;e.bindTexture(e.TEXTURE_2D,this.skinLayerTex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,be(),1,e.RED_INTEGER,e.UNSIGNED_BYTE,this.skinLayerCpu)}uploadRailroadState(e,t,n){this.railroadPass.uploadRailroadState(e,t,n)}updateUnits(e,t){t!==this.sunTick&&(this.sunTick=t,this.sunTickAt=performance.now()),this.lastUnits=e,this.frameTick++,this.unitPass.setFrameTick(this.frameTick),this.unitPass.updateUnits(e,t),t!==this.effectsTick&&(this.effectsTick=t,this.effects.tick(e)),this.samRadiusPass.setTick(t),this.structurePass.hasConverting&&this.structurePass.updateStructures(this.lastStructures,t),this.barPass.updateBars(e,this.lastStructures,t),this.pointLightPass.updateLights(e),this.heatManager.decayHeat()}updateNames(e,t,n,r){if(this.namePass.updateNames(e,t,n,r),this.effects.setPlayers(t),this.localPlayerID>0){let e=t.get(this.localPlayerID),n=new Set(e?.allies??[]),r=this.playerTeams.get(this.localPlayerID);if(r!==void 0)for(let[e,t]of this.playerTeams)t===r&&e!==this.localPlayerID&&n.add(e);this.samRadiusPass.setAllies(n),this.unitPass.setAllies(n)}}refreshNames(e){this.namePass.refreshNames(e)}updateRelations(e,t){this.borderPass.updateRelations(e,t),this.affiliationPalette.updateRelations(e,t)}updateStructures(e){this.lastStructures=e,this.structurePass.updateStructures(e,this.sunTick),this.builtLandPass.update(e,this.mapW),this.structureLevelPass.updateStructures(e),this.samRadiusPass.updateStructures(e),this.unitPass.setStructures(e);let t=[],n=this.mapW;for(let r of e.values())r.unitType===`Defense Post`&&!r.underConstruction&&r.isActive&&t.push({x:r.pos%n,y:(r.pos-r.pos%n)/n,ownerID:r.ownerID});this.defenseCoveragePass.updateDefensePosts(t)}applyDeadUnits(e){e.length>0&&(this.fxPass.applyDeadUnits(e),this.effects.applyDeadUnits(e))}applyRailroadDust(e){this.effects.director.railsLaid(e)}applyGreatMoments(e,t){this.effects.applyGreatMoments(e,t)}setEffects(e){this.effectLevel=e,this.effects.setLevel(se()?`least`:e)}applyTerrainRects(e,t){e.length!==0&&(this.terrainPass.applyTerrainRects(e,t),this.railroadPass.applyTerrainRects(e,t))}rebuildTerrain(){this.terrainPass.setTerrainColors({backgroundColor:I(this.settings.terrain.backgroundColor)??void 0,oceanColor:I(this.settings.terrain.oceanColor)??void 0,sandColor:I(this.settings.terrain.sandColor)??void 0,plainsColor:I(this.settings.terrain.plainsColor)??void 0,highlandColor:I(this.settings.terrain.highlandColor)??void 0,mountainColor:I(this.settings.terrain.mountainColor)??void 0})}applyConquestEvents(e){e.length>0&&this.worldTextPass.applyConquestEvents(e)}setAttackTroopLabels(e){this.worldTextPass.setAttackTroopLabels(e)}applyBonusEvents(e){if(e.length===0)return;let t=this.localPlayerID>0?e.filter(e=>e.smallID===this.localPlayerID):e;t.length!==0&&(this.worldTextPass.applyBonusEvents(t),this.effects.applyGold(t))}triggerBlockedFlash(e,t){this.crosshairPass.triggerBlockedFlash(e,t)}updateAttackRings(e){this.fxPass.updateAttackRings(e)}setRegionHighlights(e){this.regionHighlightPass.setMask(e)}setFrontHover(e){this.frontHoverPass.setMask(e)}setZones(e,t){this.zonePass.setZones(e,t)}setCoastalBatteries(e){this.coastalWallPass.setBatteries(e)}setPolarClimate(e){this.terrainPass.setPolar(e)}setWorldEvents(e){this.worldEventPass.setEvents(e)}updateGhostPreview(e){this.structurePass.updateGhostPreview(e),this.placing=e!==null,this.syncMapDetail(),this.railroadPass.updateGhostPreview(e),this.rangeCirclePass.updateGhostPreview(e),this.crosshairPass.updateGhostPreview(e);let t=e?.multiplier&&e.multiplier>1?S(`build_menu.upgrade_amount`,{amount:e.multiplier.toString()}):void 0,n=e!==null&&e.showCost&&e.cost>0;this.worldTextPass.setGhostCostLabel(e&&(n||t!==void 0)?{tileX:e.tileX,tileY:e.tileY,cost:n?e.cost:0,canAfford:e.canAfford,canPlace:e.canBuild||e.canUpgrade,topText:t}:null),this.samGhostVisible=e!==null&&nb.has(e.ghostType),this.samRadiusPass.setVisible(this.samGhostVisible||this.samHighlightVisible)}updateNukeTrajectory(e){this.nukeTrajectoryPass.update(e)}updateNukeTelegraphs(e){this.nukeTelegraphPass.update(e)}updateSpawnOverlay(e,t){this.inSpawnPhase=e,this.spawnOverlayPass.update(t)}updateSmallPlayerGlow(e){this.smallPlayerGlowPass.update(e)}syncMapDetail(){this.structurePass.setPlacing(this.placing),this.structureLevelPass.setPlacing(this.placing),this.railroadPass.setRevealAll(this.placing||this.pickingTypes)}setHighlightOwner(e){this.borderPass.setHighlightOwner(e),this.borderStampPass.setHighlightOwner(e),this.territoryPass.setHighlightOwner(e),this.namePass.setHighlightOwner(e),this.structurePass.setHighlightOwner(e),this.structureLevelPass.setHighlightOwner(e),this.railroadPass.setHighlightOwner(e)}setMouseWorldPos(e,t){this.namePass.setMouseWorldPos(e,t)}setHighlightStructureTypes(e){this.structurePass.setHighlightTypes(e),this.structureLevelPass.setHighlightTypes(e),this.pickingTypes=(e?.length??0)>0,this.syncMapDetail(),this.samHighlightVisible=e!==null&&e.some(e=>rb.has(e)),this.samRadiusPass.setVisible(this.samGhostVisible||this.samHighlightVisible)}setLocalPlayerID(e){e!==this.localPlayerID&&(this.localPlayerID=e,this.samRadiusPass.setLocalPlayer(e),this.structurePass.setLocalPlayer(e),this.affiliationPalette.setLocalPlayer(e),this.unitPass.setLocalPlayer(e),this.railroadPass.setLocalPlayer(e))}setLocalRailColor(e,t,n){this.railroadPass.setLocalRailColor(e,t,n)}setSAMAllianceClusters(e){this.samRadiusPass.setAllianceClusters(e)}setAltView(e){this.altView=e,this.territoryPass.setAltView(e),this.borderStampPass.setAltView(e),this.unitPass.setAltView(e),this.structurePass.setAltView(e),this.trailPass.setAltView(e)}setGridView(e){this.gridView=e;try{window.localStorage.setItem(ib,e?`true`:`false`)}catch{}}getSettings(){return this.settings}setArmyTint(e){this.armyTintPass.setState(e),this.effects.setArmies(e)}setSelectedUnits(e){this.selectedUnitIds.length=0;for(let t=0;t<e.length;t++)this.selectedUnitIds.push(e[t]);this.selectedUnitIds.length===0&&this.selectionBoxPass.hide()}updateSelectionBox(){if(this.selectedUnitIds.length===0)return;let e=this.selectionBoxEntries;e.length=0;let t=0;for(let n=0;n<this.selectedUnitIds.length;n++){let r=this.selectedUnitIds[n],i=this.lastUnits.get(r);if(!i||!i.isActive)continue;this.selectedUnitIds[t++]=r;let a=i.pos%this.mapW,o=Math.floor(i.pos/this.mapW),s=i.ownerID*4,c=Math.min(1,this.paletteData[s]+(1-this.paletteData[s])*.3),l=Math.min(1,this.paletteData[s+1]+(1-this.paletteData[s+1])*.3),u=Math.min(1,this.paletteData[s+2]+(1-this.paletteData[s+2])*.3);e.push({centerX:a,centerY:o,r:c,g:l,b:u})}this.selectedUnitIds.length=t,this.selectionBoxPass.setSelections(e)}showMoveIndicator(e,t,n){let r=n*4,i=Math.min(1,this.paletteData[r]+(1-this.paletteData[r])*.3),a=Math.min(1,this.paletteData[r+1]+(1-this.paletteData[r+1])*.3),o=Math.min(1,this.paletteData[r+2]+(1-this.paletteData[r+2])*.3);this.moveIndicatorPass.show(e,t,i,a,o)}draw(){this.uploadTextures(),this.computeTextures(),this.renderFrame()}uploadTextures(){this.altView&&this.affiliationPalette.flush(),this.inSpawnPhase?this.territoryPass.flushAllDripBuckets():this.territoryPass.drainDripBucket(),this.territoryPass.flushTileTexture()===`full`&&(this.borderPass.markGlobalDirty(),this.defenseCoveragePass.markDirty()),this.territoryPass.consumeFalloutTouched()&&this.heatManager.activate(),this.trailPass.flushTexture(),this.heatManager.updateHeat()}computeTextures(){this.settings.passEnabled.borderCompute&&this.borderPass.draw(),this.defenseCoveragePass.draw()}setLights(e){this.lights=e}screenZoom(){return this.camera.zoom/Ve()}renderFrame(){let e=this.camera.getMatrix(),t=this.camera.zoom,n=this.canvas.width,r=this.canvas.height,i=er(t,n,r,this.mapW,this.mapH);if(i>.001){this.renderGlobe(e,n,r,i);return}if(this.isLightCompositingActive()&&!this.nightCompositePass.isFullDayInView(e,this.mapW,this.mapH)){this.resizeSceneTargetIfNeeded(n,r);let t=Ze(this.gl,this.sceneTarget,()=>this.drawBaseLayer(e)),i=this.lightmapPass.draw(e,n,r,this.frameTick);ut(this.gl,n,r,()=>this.nightCompositePass.draw(t,i,e,this.mapW,this.mapH))}else ut(this.gl,n,r,()=>this.drawBaseLayer(e));this.renderOverlays(e,this.screenZoom())}renderGlobe(e,t,n,r){let i=this.gl,a=n_.wholeMapMatrix(this.mapW,this.mapH),o=this.globePass.target;if(this.isLightCompositingActive()){let e=this.globePass.sceneTarget,t=Ze(i,e,()=>this.drawBaseLayer(a)),n=this.lightmapPass.draw(a,o.w,o.h,this.frameTick);this.nightCompositePass.setSmoothTerminator(!0),Ze(i,o,()=>this.nightCompositePass.draw(t,n,a,this.mapW,this.mapH)),this.nightCompositePass.setSmoothTerminator(!1),i.bindFramebuffer(i.FRAMEBUFFER,o.fbo),i.viewport(0,0,o.w,o.h),this.renderOverlays(a,o.w/this.mapW),i.bindFramebuffer(i.FRAMEBUFFER,null)}else Ze(i,o,()=>{this.drawBaseLayer(a),this.renderOverlays(a,o.w/this.mapW)});let[s,c,l]=I(this.settings.terrain.backgroundColor)??[60,60,60],u=(this.camera.offsetX/this.mapW-.5)*2*Math.PI,d=rr(this.camera.offsetY,this.mapH);ut(i,t,n,()=>this.globePass.draw(e,this.mapW,this.mapH,t,n,r,u,[s/255,c/255,l/255],d))}isLightCompositingActive(){return this.lights?(this.nightCompositePass.setSun(this.inSpawnPhase?{mode:`off`}:ga(this.dayNightMode,new Date,this.gameSeconds())),this.settings.lighting.enabled||this.nightCompositePass.isSunActive()):(this.nightCompositePass.setSun({mode:`off`}),!1)}gameSeconds(){let e=Math.min(1,(performance.now()-this.sunTickAt)/100);return(this.sunTick+e)/10}resizeSceneTargetIfNeeded(e,t){if(this.sceneTarget.w===e&&this.sceneTarget.h===t)return;this.sceneTarget.w=e,this.sceneTarget.h=t;let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.sceneTarget.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null)}drawBaseLayer(e){let t=this.gl,n=this.settings.passEnabled,[r,i,a]=I(this.settings.terrain.backgroundColor)??[60,60,60];t.clearColor(r/255,i/255,a/255,1),t.clear(t.COLOR_BUFFER_BIT),t.disable(t.BLEND),n.terrain&&this.terrainPass.draw(e,this.screenZoom()),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA);for(let t of this.mapLayerPasses.values())this.altView&&t.placement===0||t.draw(e);n.territory&&(this.territoryPass.setHeatTex(this.heatManager.getHeatTex()),this.territoryPass.draw(e))}renderOverlays(e,t){let n=this.gl,r=this.settings.passEnabled;if(n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),this.spawnOverlayPass.draw(e),this.altView||this.worldEventPass.draw(e),this.altView||this.builtLandPass.draw(e),this.altView||this.armyTintPass.draw(e,this.screenZoom(),performance.now()),this.regionHighlightPass.draw(e),this.altView||this.frontHoverPass.draw(e),r.borderStamp&&this.borderStampPass.draw(e),r.railroad&&this.railroadPass.draw(e,t),this.altView||this.coastalWallPass.draw(e),this.zonePass.draw(e,this.screenZoom()),this.unitPass.setZoom(this.screenZoom()),r.fx&&!this.altView&&this.effects.drawLow(e,t),r.unit&&this.unitPass.drawGround(e),r.falloutBloom&&this.lights&&this.bloomPass.draw(e,this.frameTick),this.samRadiusPass.draw(e),this.rangeCirclePass.draw(e),this.nukeTrajectoryPass.draw(e),this.crosshairPass.draw(e),r.structure&&this.structurePass.draw(e,t),r.structure&&this.structureLevelPass.draw(e,t),this.smallPlayerGlowPass.draw(e),r.bar&&this.barPass.draw(e),this.updateSelectionBox(),this.selectionBoxPass.draw(e,this.frameTick),this.moveIndicatorPass.draw(e,t),this.nukeTelegraphPass.draw(e),r.trail&&this.trailPass.draw(e),this.altView||this.spiralRibbonPass.draw(e),r.unit&&this.unitPass.drawMissiles(e),r.fx&&(this.fxPass.tick(),this.fxPass.draw(e,t),!this.altView)){let n=this.camera.getWorldBounds(0,this.effectBounds);this.effects.draw(e,n,t)}(this.gridView||this.altView)&&this.coordinateGridPass.draw(e,t),r.name&&!this.altView&&this.namePass.draw(e,this.nightCompositePass.getAmbient());let i=this.camera.getWorldBounds(100,this.textBoundsScratch);this.worldTextPass.tick(t,i),this.worldTextPass.draw(e,t),n.disable(n.BLEND)}setMapLayers(e,t){for(let e of this.mapLayerPasses.values())e.dispose();if(this.mapLayerPasses.clear(),this.storedLayers=e,this.storedLayerImages=t,!this.terrainBytesTex)return;let n=this.gl;for(let r of e){let e=t.get(r.id);if(!e){console.warn(`[Renderer] Layer image "${r.id}" not found`);continue}let i=+(r.placement===`water`),a=new o_(n,this.terrainBytesTex,e,this.mapW,this.mapH,i,r.nukeable??!1);this.mapLayerPasses.set(r.id,a)}}setLayerVisible(e,t){this.mapLayerPasses.get(e)?.setVisible(t)}setLayerAlpha(e,t){this.mapLayerPasses.get(e)?.setAlpha(t)}markLayerTilesDestroyed(e,t){this.mapLayerPasses.get(e)?.markTilesDestroyed(t)}setLayerDestroyedMask(e,t){this.mapLayerPasses.get(e)?.updateDestroyedMask(t)}dispose({releaseContext:e=!0}={}){this.stopLoop();for(let e of this.mapLayerPasses.values())e.dispose();this.mapLayerPasses.clear(),this.terrainBytesTex&&=(this.gl.deleteTexture(this.terrainBytesTex),null),this.terrainPass.dispose(),this.territoryPass.dispose(),this.trailPass.dispose(),this.spiralRibbonPass.dispose(),this.borderStampPass.dispose(),this.borderPass.dispose(),this.defenseCoveragePass.dispose(),this.bloomPass.dispose(),this.pointLightPass.dispose(),this.falloutLightPass.dispose(),this.lightmapPass.dispose(),this.nightCompositePass.dispose(),window.removeEventListener(`sov-day-night`,this.onDayNight),this.heatManager.dispose(),this.affiliationPalette.dispose(),this.coordinateGridPass.dispose(),this.spawnOverlayPass.dispose(),this.smallPlayerGlowPass.dispose(),this.railroadPass.dispose(),this.rangeCirclePass.dispose(),this.zonePass.dispose(),this.worldEventPass.dispose(),this.regionHighlightPass.dispose(),this.frontHoverPass.dispose(),this.coastalWallPass.dispose(),this.builtLandPass.dispose(),this.armyTintPass.dispose(),this.globePass.dispose(),this.offReducedMotion(),this.effects.dispose(),this.samRadiusPass.dispose(),this.crosshairPass.dispose(),this.structurePass.dispose(),this.structureLevelPass.dispose(),this.unitPass.dispose(),this.namePass.dispose(),this.fxPass.dispose(),this.worldTextPass.dispose(),this.selectionBoxPass.dispose(),this.moveIndicatorPass.dispose(),this.nukeTrajectoryPass.dispose(),this.nukeTelegraphPass.dispose(),this.barPass.dispose(),$y(this.gl,this.res),this.gl.deleteTexture(this.paletteTex),this.gl.deleteTexture(this.effectTex),this.gl.deleteTexture(this.patternMetaTex),this.gl.deleteTexture(this.patternDataTex),this.gl.deleteTexture(this.skinLayerTex),this.gl.deleteTexture(this.skinAnchorTex),this.skinAtlas.dispose(),this.gl.deleteFramebuffer(this.sceneTarget.fbo),this.gl.deleteTexture(this.sceneTarget.tex),this.lastUnits=new Map,this.lastStructures=new Map,e&&this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}},ob=class{constructor(e,t,n,r,i,a,o,s){this.canvas=e,this.header=t,this.terrainSource=n,this.paletteData=r,this.config=i,this.settings=a,this.raf=o,this.caf=s,this.renderer=null,this.resizeObs=null,this.storedLayers=[],this.storedLayerImages=new Map,this.layerVisibility=new Map,this.layerAlpha=new Map,this.layerDestroyedMasks=new Map,this.onContextRestored=null,this.onContextEvent=null,this.quality={scale:1,lights:!0,effects:`full`},this.lossCount=0,this.lostAt=0,this.rendererStartedAt=0,this.lastGpu=null,this.initRenderer=()=>{this.lastGpu?.memory.reset(),this.renderer=new ab(this.canvas,this.header,this.terrainSource,this.paletteData,this.config,this.settings,this.raf,this.caf),this.lastGpu=this.renderer.gpu,this.rendererStartedAt=performance.now(),this.renderer.setPolarClimate(this.polar),this.armyTint!==null&&this.renderer.setArmyTint(this.armyTint),this.applyQuality()},this.handleContextLost=e=>{e.preventDefault(),console.warn(`[Renderer] WebGL context lost — awaiting restore`),this.lossCount++,this.lostAt=performance.now(),this.emitContextEvent({kind:`lost`,lossCount:this.lossCount,rendererAgeMs:Math.round(this.lostAt-this.rendererStartedAt),gpuBytes:this.lastGpu?.memory.bytes??0,gpuPeakBytes:this.lastGpu?.memory.peakBytes??0}),this.renderer&&=(this.renderer.dispose({releaseContext:!1}),null)},this.handleContextRestored=()=>{console.warn(`[Renderer] WebGL context restored`);try{this.initRenderer()}catch(e){this.renderer=null,console.error(`[Renderer] context restore failed`,e),this.emitContextEvent({kind:`restore_failed`,lossCount:this.lossCount,restoreMs:Math.round(performance.now()-this.lostAt),error:e});return}let e=null;try{this.restoreMapLayers()}catch(t){e=t,console.error(`[Renderer] map layer restore failed`,t)}try{this.onContextRestored?.()}catch(t){e??=t,console.error(`[Renderer] state re-upload after restore failed`,t)}let t=Math.round(performance.now()-this.lostAt);this.emitContextEvent(e===null?{kind:`restored`,lossCount:this.lossCount,restoreMs:t}:{kind:`restore_failed`,lossCount:this.lossCount,restoreMs:t,error:e})},this.polar=!1,this.armyTint=null,this.armyFocus={mine:0,on:!1},this.initRenderer(),this.resizeObs=new ResizeObserver(e=>{for(let t of e){let{width:e,height:n}=t.contentRect;e>0&&n>0&&this.renderer?.resize(e,n)}}),this.resizeObs.observe(e),e.addEventListener(`webglcontextlost`,this.handleContextLost,!1),e.addEventListener(`webglcontextrestored`,this.handleContextRestored,!1)}setQuality(e){this.quality=e,this.applyQuality()}applyQuality(){Qe(this.quality.scale),this.renderer?.setLights(this.quality.lights),this.renderer?.setEffects(this.quality.effects);let e=this.canvas.getBoundingClientRect();e.width>0&&this.renderer?.resize(e.width,e.height)}restoreMapLayers(){if(!(this.storedLayers.length===0||this.storedLayerImages.size===0)){this.renderer?.setMapLayers(this.storedLayers,this.storedLayerImages);for(let[e,t]of this.layerVisibility)this.renderer?.setLayerVisible(e,t);for(let[e,t]of this.layerAlpha)this.renderer?.setLayerAlpha(e,t);for(let[e,t]of this.layerDestroyedMasks)this.renderer?.setLayerDestroyedMask(e,t)}}get glLimited(){return this.renderer?.glLimited??null}get gpu(){return this.renderer?.gpu??this.lastGpu}get contextLossCount(){return this.lossCount}emitContextEvent(e){try{this.onContextEvent?.(e)}catch(e){console.error(`[Renderer] context event listener failed`,e)}}setCameraState(e,t,n){this.renderer?.setCameraState(e,t,n)}uploadLiveDelta(e,t){this.renderer?.uploadLiveDelta(e,t)}flushTileDrip(){this.renderer?.flushTileDrip()}uploadLiveTrailDelta(e,t,n,r){this.renderer?.uploadLiveTrailDelta(e,t,n,r)}uploadTileAndTrailState(e,t){this.renderer?.uploadTileAndTrailState(e,t)}updateSpiralRibbons(e){this.renderer?.updateSpiralRibbons(e)}updatePalette(e){this.renderer?.updatePalette(e)}updateEffectPalette(e){this.renderer?.updateEffectPalette(e)}addPlayers(e,t,n,r){this.renderer?.addPlayers(e,t,n,r)}updatePlayerCosmetics(e,t,n,r){this.renderer?.updatePlayerCosmetics(e,t,n,r)}setPlayerSkin(e,t){this.renderer?.setPlayerSkin(e,t)}initSkinAtlas(e){this.renderer?.initSkinAtlas(e)}setPlayerSpawn(e,t,n){this.renderer?.setPlayerSpawn(e,t,n)}uploadRailroadState(e,t,n){this.renderer?.uploadRailroadState(e,t,n)}updateUnits(e,t){this.renderer?.updateUnits(e,t)}updateNames(e,t,n,r){this.renderer?.updateNames(e,t,n,r)}refreshNames(e){this.renderer?.refreshNames(e)}updateRelations(e,t){this.renderer?.updateRelations(e,t)}updateStructures(e){this.renderer?.updateStructures(e)}applyDeadUnits(e){this.renderer?.applyDeadUnits(e)}applyConquestEvents(e){this.renderer?.applyConquestEvents(e)}setAttackTroopLabels(e){this.renderer?.setAttackTroopLabels(e)}applyGreatMoments(e,t){this.renderer?.applyGreatMoments(e,t)}applyBonusEvents(e){this.renderer?.applyBonusEvents(e)}triggerBlockedFlash(e,t){this.renderer?.triggerBlockedFlash(e,t)}applyRailroadDust(e){this.renderer?.applyRailroadDust(e)}applyTerrainRects(e,t){this.renderer?.applyTerrainRects(e,t)}rebuildTerrain(){this.renderer?.rebuildTerrain()}updateAttackRings(e){this.renderer?.updateAttackRings(e)}updateGhostPreview(e){this.renderer?.updateGhostPreview(e)}setRegionHighlights(e){this.renderer?.setRegionHighlights(e)}setFrontHover(e){this.renderer?.setFrontHover(e)}setZones(e,t){this.renderer?.setZones(e,t)}setCoastalBatteries(e){this.renderer?.setCoastalBatteries(e)}setPolarClimate(e){this.polar=e,this.renderer?.setPolarClimate(e)}setWorldEvents(e){this.renderer?.setWorldEvents(e)}updateNukeTrajectory(e){this.renderer?.updateNukeTrajectory(e)}updateNukeTelegraphs(e){this.renderer?.updateNukeTelegraphs(e)}updateSpawnOverlay(e,t){this.renderer?.updateSpawnOverlay(e,t)}updateSmallPlayerGlow(e){this.renderer?.updateSmallPlayerGlow(e)}setMapLayers(e,t){this.storedLayers=e,this.storedLayerImages=t,this.renderer?.setMapLayers(e,t);for(let[e,t]of this.layerDestroyedMasks)this.renderer?.setLayerDestroyedMask(e,t)}setLayerVisible(e,t){this.layerVisibility.set(e,t),this.renderer?.setLayerVisible(e,t)}setLayerAlpha(e,t){this.layerAlpha.set(e,t),this.renderer?.setLayerAlpha(e,t)}markLayerTilesDestroyed(e,t){let n=this.layerDestroyedMasks.get(e);n||(n=new Uint8Array(this.header.mapWidth*this.header.mapHeight),this.layerDestroyedMasks.set(e,n));for(let e of t)e>=0&&e<n.length&&(n[e]=1);this.renderer?.markLayerTilesDestroyed(e,t)}setLayerDestroyedMask(e,t){let n=this.layerDestroyedMasks.get(e);n?.length===t.length?n.set(t):this.layerDestroyedMasks.set(e,new Uint8Array(t)),this.renderer?.setLayerDestroyedMask(e,t)}setArmyFocus(e,t){this.armyFocus={mine:e,on:t},this.armyTint?.setFocus(e,t,performance.now())}applyArmyField(e,t,n,r,i){this.army().applyStep(e,t,n,r,i)}applyArmyPull(e,t,n){let r=this.army(),i=performance.now();r.applyPull(e.tick,e.owner,e.cells,e.values,e.flow,e.done,i,e.left);let a=this.header.mapWidth,o=e=>e%a+.5,s=e=>Math.floor(e/a)+.5;if(e.owner===this.armyFocus.mine){let i=e.held;i===null?(e.done||e.landed.length>0)&&r.gather(null):r.gather({x:o(i.muster),y:s(i.muster),over:i.strike>=0&&!i.boat?{x:o(i.at),y:s(i.at),theirs:(e,n)=>i.strike>0&&this.ownedBy(i.strike,e,n,t)}:null,share:i.troops/Math.max(1,i.total),land:n(e.owner),called:e.called,mine:(n,r)=>this.ownedBy(e.owner,n,r,t)})}for(let t=0;t+1<e.landed.length;t+=2)r.addImpact(o(e.landed[t]),s(e.landed[t]),e.landed[t+1],i)}ownedBy(e,t,n,r){let i=this.header.mapWidth;return t<0||n<0||t>=i||n>=this.header.mapHeight?!1:r(Math.floor(n)*i+Math.floor(t))===e}army(){return this.armyTint===null&&(this.armyTint=new If(this.header.mapWidth,this.header.mapHeight,8),this.armyTint.setFocus(this.armyFocus.mine,this.armyFocus.on,performance.now()),this.renderer?.setArmyTint(this.armyTint)),this.armyTint}armyTick(e){this.armyTint?.onTick(e,performance.now())}setSelectedUnits(e){this.renderer?.setSelectedUnits(e)}showMoveIndicator(e,t,n){this.renderer?.showMoveIndicator(e,t,n)}setSAMAllianceClusters(e){this.renderer?.setSAMAllianceClusters(e)}setLocalPlayerID(e){this.renderer?.setLocalPlayerID(e)}setLocalRailColor(e,t,n){this.renderer?.setLocalRailColor(e,t,n)}setAltView(e){this.renderer?.setAltView(e)}setGridView(e){this.renderer?.setGridView(e)}setHighlightOwner(e){this.renderer?.setHighlightOwner(e)}setMouseWorldPos(e,t){this.renderer?.setMouseWorldPos(e,t)}setHighlightStructureTypes(e){this.renderer?.setHighlightStructureTypes(e)}getSettings(){return this.renderer?.getSettings()??{}}dispose(){this.resizeObs?.disconnect(),this.resizeObs=null,this.onContextRestored=null,this.onContextEvent=null,this.renderer?.dispose(),Qe(1),this.canvas.removeEventListener(`webglcontextlost`,this.handleContextLost),this.canvas.removeEventListener(`webglcontextrestored`,this.handleContextRestored)}};function sb(e,t){for(let n of Object.keys(t))Array.isArray(t[n])?n in e&&(e[n]=structuredClone(t[n])):typeof t[n]==`object`&&t[n]!==null&&typeof e[n]==`object`&&e[n]!==null?sb(e[n],t[n]):n in e&&(e[n]=t[n])}export{Oi as A,Hr as B,Hi as C,ki as D,Ai as E,ri as F,ir as G,lr as H,ei as I,cr as J,ar as K,ti as L,_i as M,gi as N,Pi as O,ci as P,Xr as R,Bi as S,Ni as T,ur as U,Rr as V,sr as W,Pn as X,Xn as Y,na as _,fd as a,Wi as b,ua as c,sa as d,ca as f,ra as g,ia as h,U as i,Ci as j,Fi as k,xa as l,oa as m,ob as n,hd as o,aa as p,or as q,p_ as r,Ca as s,sb as t,Sa as u,ta as v,Mi as w,Ui as x,ea as y,Gr as z};