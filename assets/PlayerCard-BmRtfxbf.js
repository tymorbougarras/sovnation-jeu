import{Ao as e,Bo as t,Fo as n,G as r,Io as i,Lo as a,Mo as o,Ms as s,Ro as c,To as l,Uo as u,W as d,au as f,it as p,jo as m,ou as h,ut as ee}from"./index-BXkuUgMe.js";var te=2*Math.PI;function g(e){return e-Math.floor(e)}function _(e,t){let n=t.period??f.period,r=t.min??f.min,i=t.max??f.max,a=t.strength??f.strength;return(r+(i-r)*(.5-.5*Math.cos(te*e/n)))*a}var v=.18;function y(e,t){let n=Math.max(-80,Math.min(80,t.angle??f.angle)),r=Math.abs(n)*Math.PI/180,i=v/2*(1/Math.cos(r)-1),a=.5*Math.tan(r),o=g(e/(t.period??f.period)),s=-.21-i;return{centreW:s+o*(1.3900000000000001+i-s),centreH:-a+o*2*a,lengthW:1+v*Math.tan(r),lengthH:1/Math.cos(r),angle:n}}function ne(e,t){return g(e/(t.period??f.driftPeriod))}var re={low:[4,8],medium:[2,4],high:[1,2]},ie=.06,b=.12,ae=.08,x=.2,S=3;function C(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);let n=t>>>0;return()=>{n=n+1831565813>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function w(e,t,n){let r=C(e),i=(e,t)=>e+(t-e)*r(),[a,o]=re[t],s=[],c=0;for(;;){c+=i(a,o);let e=1+Math.floor(r()*3),t=c;for(let r=0;r<e;r++){r>0&&(c+=i(ae,x));let e=i(ie,b);if(c+e>n)return s;let a=s[s.length-S];a!==void 0&&c-(a.start+a.duration)<1||s.push({start:c,duration:e}),c+=e,t=c}c=t}}function T(e,t,n){let r=e-Math.floor(e/n)*n;for(let e of t){if(r<e.start)return!1;if(r<e.start+e.duration)return!0}return!1}var oe=20,E=50,se=2,D=125,O=4,k=2,A=2e3,j=100,M=600,N=`card`,P=new Set,F=new Set,I=new Set;function L(e){P.add(e);for(let t of[...F])t.surface===e&&t.destroy();for(let t of[...I])t(e)}function R(e){return e.closest(`[data-player-card]`)?.getAttribute(`data-player-card`)??N}function z(){return document.body.classList.contains(`in-game`)}function B(e){let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2==1?t[n]:(t[n-1]+t[n])/2}function V(e,t,n=N){if(!e||t==null||P.has(n)||m())return null;let r=h.safeParse(t);return r.success?r.data:null}var ce=`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;`,H=7,U=`linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.85),rgba(255,255,255,0))`,W=class{constructor(e,t,n,r,i=N){this.host=e,this.container=t,this.animation=n,this.seed=r,this.surface=i,this.mounted=[],this.pending=0,this.ready=!1,this.destroyed=!1,this.onScreen=!0,this.observer=null,this.raf=null,this.last=null,this.t=0,this.windowMs=0,this.windowFrames=0,this.windowStutters=0,this.cadence=null,this.cadenceInGame=!1,this.intervals=[],this.flashes=null,this.onLayerLoad=()=>{this.destroyed||(this.pending--,!(this.pending>0)&&(this.ready=!0,this.apply(),this.container.style.visibility=``,this.update()))},this.onLayerError=()=>{this.destroy()},this.update=()=>{let e=this.ready&&!this.destroyed&&!P.has(this.surface)&&this.onScreen&&!document.hidden;e&&this.raf===null?this.raf=requestAnimationFrame(this.tick):!e&&this.raf!==null&&(cancelAnimationFrame(this.raf),this.raf=null,this.last=null,this.remeasure())},this.tick=e=>{if(this.raf=null,this.last!==null){let t=e-this.last;if(this.t+=t/1e3,this.tooSlow(t)){L(this.surface);return}}this.last=e,this.apply(),this.update()}}start(){if(!(this.destroyed||P.has(this.surface)||this.mounted.length>0)){F.add(this),this.container.style.visibility=`hidden`;for(let e of this.animation.layers)this.container.appendChild(this.mountLayer(e));typeof IntersectionObserver==`function`&&(this.onScreen=!1,this.observer=new IntersectionObserver(e=>{let t=e[e.length-1];t!==void 0&&(this.onScreen=t.isIntersecting),this.update()}),this.observer.observe(this.container)),document.addEventListener(`visibilitychange`,this.update)}}destroy(){this.destroyed||(this.destroyed=!0,F.delete(this),this.update(),this.observer?.disconnect(),this.observer=null,document.removeEventListener(`visibilitychange`,this.update),this.container.replaceChildren(),this.container.style.visibility=``,this.mounted=[])}image(e,t,n){let r=document.createElement(`img`);return n!==void 0&&(r.crossOrigin=n),r.dataset.cardFxImg=``,r.alt=``,r.decoding=`async`,r.setAttribute(`style`,t),this.pending++,r.addEventListener(`load`,this.onLayerLoad,{once:!0}),r.addEventListener(`error`,this.onLayerError,{once:!0}),r.src=o(e),r}mountLayer(e){let t=e.strength??f.strength,n=document.createElement(`div`);n.dataset.cardFxLayer=e.effect,n.setAttribute(`style`,`${ce}overflow:hidden;`);let r=n;switch(e.effect){case`pulse`:case`flicker`:n.appendChild(this.image(e.src,`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;object-fit:cover;object-position:center;`)),n.style.opacity=`0`;break;case`drift`:{n.style.opacity=String(t),n.style.setProperty(`container-type`,`size`);let i=document.createElement(`div`);i.dataset.cardFxArt=``;let a=`max(100cqw, ${H*100}cqh)`,o=`max(100cqh, ${100/H}cqw)`;i.setAttribute(`style`,`position:absolute;width:${a};height:${o};left:calc((100cqw - ${a}) / 2);top:calc((100cqh - ${o}) / 2);`),r=document.createElement(`div`),r.setAttribute(`style`,`position:absolute;top:0;left:0;height:100%;width:200%;display:flex;will-change:transform;`);let s=`height:100%;width:50%;flex:none;`;r.append(this.image(e.src,s),this.image(e.src,s)),i.appendChild(r),n.appendChild(i);break}case`shimmer`:{let i=`url("${o(e.src)}")`;for(let e of[``,`-webkit-`])n.style.setProperty(`${e}mask-image`,i),n.style.setProperty(`${e}mask-size`,`cover`),n.style.setProperty(`${e}mask-position`,`center`),n.style.setProperty(`${e}mask-repeat`,`no-repeat`);let a=this.image(e.src,`display:none;`,`anonymous`);n.appendChild(a),n.style.setProperty(`container-type`,`size`);let{lengthW:s,lengthH:c}=y(0,e),l=`${(s*100).toFixed(2)}cqw + ${(c*100).toFixed(2)}cqh`;r=document.createElement(`div`),r.setAttribute(`style`,`position:absolute;left:0;top:calc(50cqh - (${l}) / 2);height:calc(${l});width:${v*100}cqw;opacity:${t};will-change:transform;background:${U};`),n.appendChild(r);break}}return r.dataset.cardFxMove=``,this.mounted.push({layer:e,move:r,flashes:e.effect===`flicker`?this.cardFlashes():[]}),n}cardFlashes(){if(this.flashes===null){let e=this.animation.layers.filter(e=>e.effect===`flicker`).map(e=>e.rate??f.rate),t=[`high`,`medium`,`low`].find(t=>e.includes(t));this.flashes=w(this.seed,t,M)}return this.flashes}remeasure(){this.cadence=null,this.intervals=[],this.resetWindow()}resetWindow(){this.windowMs=0,this.windowFrames=0,this.windowStutters=0}tooSlow(e){let t=z();if(this.cadence!==null&&t!==this.cadenceInGame&&this.remeasure(),this.cadence===null)return this.intervals.push(Math.min(e,j)),this.intervals.length>=oe&&(this.cadence=B(this.intervals),this.cadenceInGame=t,this.intervals=[]),!1;let n=t?Math.max(j,O*this.cadence):j;if(this.windowMs+=Math.min(e,n),this.windowFrames++,!t&&e>Math.max(O*this.cadence,j)&&this.windowStutters++,this.windowMs<A)return!1;let r=this.windowMs/this.windowFrames>(t?Math.min(Math.max(E,se*this.cadence),D):E)||this.windowStutters>=k;return this.resetWindow(),r}apply(){let e=this.t;for(let{layer:t,move:n,flashes:r}of this.mounted){let i=t.strength??f.strength;switch(t.effect){case`pulse`:n.style.opacity=_(e,t).toFixed(3);break;case`flicker`:n.style.opacity=T(e,r,M)?String(i):`0`;break;case`drift`:{let r=-ne(e,t)*50;n.style.transform=`translateX(${r.toFixed(3)}%)`;break}case`shimmer`:{let r=y(e,t),i=((r.centreW-v/2)*100).toFixed(2),a=(r.centreH*100).toFixed(2);n.style.transform=`translateX(calc(${i}cqw + ${a}cqh)) rotate(${r.angle}deg)`;break}}}}},G=class extends c{constructor(...e){super(...e),this.background=null,this.animated=!1,this.failedUrl=null,this.loadedUrl=null,this.fx=null,this.fxKey=null,this.unsubscribeMotion=null,this.onError=()=>{this.failedUrl=this.background?.url??null},this.onLoad=()=>{this.loadedUrl=this.background?.url??null}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.unsubscribeMotion??=e(()=>this.syncFx()),this.hasUpdated&&this.syncFx()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeMotion?.(),this.unsubscribeMotion=null,this.stopFx()}updated(){this.syncFx()}stopFx(){this.fx?.destroy(),this.fx=null,this.fxKey=null}syncFx(){let e=this.background,t=e!==null&&this.isConnected?V(this.animated,e.animation,R(this)):null,n=e===null?null:`${e.name}\n${e.url}\n${JSON.stringify(e.animation)}`;if(t===null||e===null||e.url===this.failedUrl||e.url!==this.loadedUrl){this.stopFx();return}if(this.fx!==null&&this.fxKey===n)return;this.stopFx();let r=this.querySelector(`[data-card-fx]`);r!==null&&(this.fx=new W(this,r,t,e.name,R(this)),this.fxKey=n,this.fx.start())}render(){let e=this.background;return u`<div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        data-card-bg-default
        class="absolute inset-0 bg-gradient-to-br from-[#0b1424] to-[#132644]"
      ></div>
      ${e!==null&&e.url!==this.failedUrl?u`<img
              data-card-bg-base
              class="absolute inset-0 h-full w-full object-cover object-center"
              src=${o(e.url)}
              alt=""
              decoding="async"
              @load=${this.onLoad}
              @error=${this.onError}
            />`:t}
      <div data-card-fx class="absolute inset-0"></div>
      <div
        class="absolute inset-0"
        style="background: linear-gradient(90deg, rgba(8,15,30,0.92) 0%, rgba(8,15,30,0.7) 30%, rgba(8,15,30,0) 45%)"
      ></div>
    </div>`}};l([i({attribute:!1})],G.prototype,`background`,void 0),l([i({type:Boolean})],G.prototype,`animated`,void 0),l([n()],G.prototype,`failedUrl`,void 0),l([n()],G.prototype,`loadedUrl`,void 0),G=l([a(`card-background`)],G);function le(e,t){let n=e.card??null,r=n?.background===void 0?void 0:t?.cardBackgrounds?.[n.background],i=n?.title===void 0?void 0:t?.cardTitles?.[n.title];return{username:e.username,clanTag:e.clanTag,badge:e.badge,background:r===void 0?null:{name:r.name,url:r.url,rarity:String(r.rarity),animation:r.animation},title:i===void 0?null:{name:i.name,text:i.text,accent:i.accent},trackers:(n?.trackers??[]).flatMap(e=>e.value===void 0?[]:[{stat:e.stat,value:e.value}])}}function K(e,t,n){return e===`win_rate`&&Number.isFinite(t)?`${Math.round(t)}%`:ue(t,n)}function ue(e,t){if(!Number.isFinite(e))return`—`;if(!t||Math.abs(e)<1e3)return e.toLocaleString();let[n,r]=Math.abs(e)>=1e6?[1e6,`M`]:[1e3,`k`],i=Math.floor(e/n*10)/10;return`${i%1==0?i.toFixed(0):i.toFixed(1)}${r}`}function q(e,n){let r=n?`text-sm tracking-wider`:`text-lg tracking-widest sm:text-xl`,i=ee(e.prestige);return e.legend?u`<div
      data-profile-level-line
      class="bg-gradient-to-r from-yellow-300 via-fuchsia-300 to-yellow-300 bg-clip-text font-black uppercase text-transparent ${r}"
    >
      ${s(`progression.legend`)}
      <span class="text-white/40">·</span>
      ${s(`progression.prestige`,{prestige:i})}
    </div>`:u`<div
    data-profile-level-line
    class="font-black uppercase text-white ${r}"
  >
    ${i>0?u`<span class="text-yellow-300"
              >${s(`progression.prestige`,{prestige:i})}</span
            >
            <span class="text-white/30">·</span>`:t}
    ${s(`progression.level`,{level:e.level})}
  </div>`}var J=10;function de(e,t){return u`<div
    data-xp-bar
    class="relative w-full overflow-hidden rounded-sm bg-white/15 ${t?`h-2`:`h-3`}"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${Math.round(e*100)}
  >
    <div
      data-xp-bar-fill
      class="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.6)]"
      style="width: ${e*100}%"
    ></div>
    ${Array.from({length:J-1},(e,t)=>u`<span
          aria-hidden="true"
          class="absolute top-0 h-full w-[2px] -translate-x-1/2 bg-[#0b1424]"
          style="left: ${(t+1)*100/J}%"
        ></span>`)}
  </div>`}function Y(e,n){return e===null?t:u`<span
    data-profile-clan
    class="font-black tracking-wider text-aquarius ${n?`shrink-0 text-sm`:`block text-sm`}"
    >[${e}]</span
  >`}function X(e,t){let{base:n,discriminator:i}=d(e);return u`<span
    data-profile-name
    class="truncate font-black leading-tight ${t}"
    title=${i===null?n:`${n}#${i}`}
    >${r(e,``)}</span
  >`}function Z(e,n){return e.title===null?t:u`<div
    data-card-title
    class="truncate font-bold leading-tight ${n}"
    style="color: ${e.title.accent??`#fbbf24`}"
  >
    ${e.title.text}
  </div>`}var fe=400,Q=class extends c{constructor(...e){super(...e),this.view=null,this.size=`end`,this.narrow=!1,this.animated=!1,this.resizeObserver=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),pe(),typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(e=>{let t=e[0]?.contentRect.width??0;t>0&&(this.narrow=t<fe)}),this.resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),this.resizeObserver=null}renderBadge(e){let n=e.badge;if(n===null)return t;let r=this.size===`account`?96:64;return u`<div class="relative grid shrink-0 place-items-center">
      <div
        aria-hidden="true"
        class="absolute -inset-3 rounded-full"
        style="background: radial-gradient(circle, ${p(n.prestige,n.legend)}55 0%, transparent 70%)"
      ></div>
      <level-badge
        class="relative"
        .level=${n.level}
        .prestige=${n.prestige}
        .legend=${n.legend}
        .size=${r}
      ></level-badge>
    </div>`}renderTrackers(e){return e.trackers.length===0?t:this.narrow?u`<div
        data-card-trackers-inline
        class="mt-0.5 flex flex-wrap gap-x-3 text-xs text-white/70"
      >
        ${e.trackers.map(e=>u`<span data-card-tracker=${e.stat}
              ><span class="font-black text-white tabular-nums"
                >${K(e.stat,e.value,!0)}</span
              >
              ${s(`player_card.tracker_${e.stat}`)}</span
            >`)}
      </div>`:u`<div data-card-trackers class="flex shrink-0 items-stretch">
      ${e.trackers.map((e,t)=>u`<div
            data-card-tracker=${e.stat}
            class="flex min-w-[4.5rem] flex-col items-center justify-center px-3 ${t>0?`border-l border-white/15`:``}"
          >
            <span
              class="font-black tabular-nums leading-none text-white ${this.size===`account`?`text-2xl`:`text-xl`}"
              >${K(e.stat,e.value,!1)}</span
            >
            <span
              class="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/55"
              >${s(`player_card.tracker_${e.stat}`)}</span
            >
          </div>`)}
    </div>`}renderPanel(e,n){let r=e.badge;return u`<section
      data-player-card="panel"
      data-card-rarity=${n}
      class="player-card relative w-full overflow-hidden rounded-xl border-2 text-white"
    >
      <card-background
        .background=${e.background}
        .animated=${!1}
      ></card-background>
      <div
        data-card-row
        class="relative flex min-h-[52px] items-center gap-1.5 px-3 py-2"
      >
        ${r===null?t:u`<level-badge
                class="shrink-0"
                .level=${r.level}
                .prestige=${r.prestige}
                .legend=${r.legend}
                .size=${28}
              ></level-badge>`}
        <div class="min-w-fit flex-1">
          <div class="flex w-0 min-w-full items-center gap-1.5">
            ${Y(e.clanTag,!0)}
            ${X(e.username,`min-w-0 text-base`)}
          </div>
          ${Z(e,`w-0 min-w-full text-xs`)}
          ${r===null?t:u`<div
                  class="whitespace-nowrap [&_[data-profile-level-line]]:text-[11px] [&_[data-profile-level-line]]:tracking-normal"
                >
                  ${q(r,!0)}
                </div>`}
        </div>
        ${e.trackers.length===0?t:u`<div
                data-card-trackers-inline
                class="flex min-w-0 items-stretch"
              >
                ${e.trackers.map((e,t)=>u`<div
                      data-card-tracker=${e.stat}
                      class="flex min-w-0 max-w-[4.5rem] flex-col items-center justify-center px-1 ${t>0?`border-l border-white/15`:``}"
                    >
                      <span
                        class="text-sm font-black leading-none text-white tabular-nums"
                        >${K(e.stat,e.value,!0)}</span
                      >
                      <span
                        class="mt-0.5 max-w-full truncate text-[11px] leading-tight text-white/60"
                        >${s(`player_card.tracker_${e.stat}`)}</span
                      >
                    </div>`)}
              </div>`}
      </div>
    </section>`}render(){let e=this.view;if(e===null)return t;let n=e.background?.rarity??`common`,r=this.size===`thumb`?`h-16 w-40`:this.size===`account`?`min-h-[140px] w-full`:`min-h-[92px] w-full`;return this.size===`panel`?this.renderPanel(e,n):this.size===`thumb`?u`<section
        data-player-card="thumb"
        data-card-rarity=${n}
        class="player-card relative overflow-hidden rounded-lg border-2 ${r}"
      >
        <card-background .background=${e.background}></card-background>
        ${e.title===null?t:u`<div
                class="absolute inset-x-0 bottom-0 bg-black/45 px-2 py-0.5 text-center"
              >
                ${Z(e,`text-xs`)}
              </div>`}
      </section>`:u`<section
      data-player-card=${this.size}
      data-card-rarity=${n}
      class="player-card relative overflow-hidden rounded-xl border-2 text-white ${r}"
    >
      <card-background
        .background=${e.background}
        .animated=${this.animated}
      ></card-background>
      <div
        class="relative flex h-full items-center gap-4 ${this.size===`account`?`px-6 py-5`:`px-4 py-3`}"
      >
        ${this.renderBadge(e)}
        <div class="min-w-0 flex-1">
          <div class="flex min-w-0 items-center gap-2">
            ${Y(e.clanTag,!0)}
            ${X(e.username,this.size===`account`?`text-3xl`:`text-2xl`)}
          </div>
          ${e.badge===null?t:q(e.badge,!0)}
          ${Z(e,`text-sm`)}
          ${this.narrow?this.renderTrackers(e):t}
        </div>
        ${this.narrow?t:this.renderTrackers(e)}
      </div>
    </section>`}};l([i({attribute:!1})],Q.prototype,`view`,void 0),l([i({type:String})],Q.prototype,`size`,void 0),l([i({type:Boolean})],Q.prototype,`narrow`,void 0),l([i({type:Boolean})],Q.prototype,`animated`,void 0),Q=l([a(`player-card`)],Q);var $=!1;function pe(){if($||typeof document>`u`)return;$=!0;let e=document.createElement(`style`);e.textContent=`
    /* A block, so the ResizeObserver sees its width (an inline host reads 0
       and the phone layout never turns on). */
    player-card { display: block; }
    .player-card[data-card-rarity="common"] { border-color: rgba(255,255,255,0.15); }
    .player-card[data-card-rarity="uncommon"] { border-color: rgba(74,222,128,0.45); }
    .player-card[data-card-rarity="rare"] { border-color: rgba(96,165,250,0.5); }
    .player-card[data-card-rarity="epic"] { border-color: rgba(192,132,252,0.6); }
    .player-card[data-card-rarity="legendary"] { border-color: rgba(251,146,60,0.65); }
    .player-card[data-card-rarity="oneofone"] {
      border-color: rgba(253,224,71,0.85);
      box-shadow: 0 0 0 1px rgba(232,121,249,0.5), 0 0 18px rgba(253,224,71,0.25);
    }
  `,document.head.appendChild(e)}export{le as a,de as i,q as n,K as o,X as r,Y as t};