import{Bu as e,Vu as t,Xo as n,bt as r,cc as i,cs as a,ds as o,et as s,fs as c,gs as l,ms as u,mt as d,os as f,ps as p,ss as m,tt as ee,ys as h}from"./index-CQNKHKci.js";var te=2*Math.PI;function g(e){return e-Math.floor(e)}function _(t,n){let r=n.period??e.period,i=n.min??e.min,a=n.max??e.max,o=n.strength??e.strength;return(i+(a-i)*(.5-.5*Math.cos(te*t/r)))*o}var v=.18;function y(t,n){let r=Math.max(-80,Math.min(80,n.angle??e.angle)),i=Math.abs(r)*Math.PI/180,a=v/2*(1/Math.cos(i)-1),o=.5*Math.tan(i),s=g(t/(n.period??e.period)),c=-.21-a;return{centreW:c+s*(1.3900000000000001+a-c),centreH:-o+s*2*o,lengthW:1+v*Math.tan(i),lengthH:1/Math.cos(i),angle:r}}function ne(t,n){return g(t/(n.period??e.driftPeriod))}var re={low:[4,8],medium:[2,4],high:[1,2]},ie=.06,b=.12,ae=.08,x=.2,S=3;function C(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);let n=t>>>0;return()=>{n=n+1831565813>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function w(e,t,n){let r=C(e),i=(e,t)=>e+(t-e)*r(),[a,o]=re[t],s=[],c=0;for(;;){c+=i(a,o);let e=1+Math.floor(r()*3),t=c;for(let r=0;r<e;r++){r>0&&(c+=i(ae,x));let e=i(ie,b);if(c+e>n)return s;let a=s[s.length-S];a!==void 0&&c-(a.start+a.duration)<1||s.push({start:c,duration:e}),c+=e,t=c}c=t}}function T(e,t,n){let r=e-Math.floor(e/n)*n;for(let e of t){if(r<e.start)return!1;if(r<e.start+e.duration)return!0}return!1}var oe=20,E=50,se=2,ce=125,D=4,O=2,k=2e3,A=100,j=600,M=`card`,N=new Set,P=new Set,F=new Set;function I(e){N.add(e);for(let t of[...P])t.surface===e&&t.destroy();for(let t of[...F])t(e)}function L(e){return e.closest(`[data-player-card]`)?.getAttribute(`data-player-card`)??M}function R(){return document.body.classList.contains(`in-game`)}function z(e){let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2==1?t[n]:(t[n-1]+t[n])/2}function B(e,n,r=M){if(!e||n==null||N.has(r)||m())return null;let i=t.safeParse(n);return i.success?i.data:null}var V=`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;`,H=7,U=`linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.85),rgba(255,255,255,0))`,W=class{constructor(e,t,n,r,i=M){this.host=e,this.container=t,this.animation=n,this.seed=r,this.surface=i,this.mounted=[],this.pending=0,this.ready=!1,this.destroyed=!1,this.onScreen=!0,this.observer=null,this.raf=null,this.last=null,this.t=0,this.windowMs=0,this.windowFrames=0,this.windowStutters=0,this.cadence=null,this.cadenceInGame=!1,this.intervals=[],this.flashes=null,this.onLayerLoad=()=>{this.destroyed||(this.pending--,!(this.pending>0)&&(this.ready=!0,this.apply(),this.container.style.visibility=``,this.update()))},this.onLayerError=()=>{this.destroy()},this.update=()=>{let e=this.ready&&!this.destroyed&&!N.has(this.surface)&&this.onScreen&&!document.hidden;e&&this.raf===null?this.raf=requestAnimationFrame(this.tick):!e&&this.raf!==null&&(cancelAnimationFrame(this.raf),this.raf=null,this.last=null,this.remeasure())},this.tick=e=>{if(this.raf=null,this.last!==null){let t=e-this.last;if(this.t+=t/1e3,this.tooSlow(t)){I(this.surface);return}}this.last=e,this.apply(),this.update()}}start(){if(!(this.destroyed||N.has(this.surface)||this.mounted.length>0)){P.add(this),this.container.style.visibility=`hidden`;for(let e of this.animation.layers)this.container.appendChild(this.mountLayer(e));typeof IntersectionObserver==`function`&&(this.onScreen=!1,this.observer=new IntersectionObserver(e=>{let t=e[e.length-1];t!==void 0&&(this.onScreen=t.isIntersecting),this.update()}),this.observer.observe(this.container)),document.addEventListener(`visibilitychange`,this.update)}}destroy(){this.destroyed||(this.destroyed=!0,P.delete(this),this.update(),this.observer?.disconnect(),this.observer=null,document.removeEventListener(`visibilitychange`,this.update),this.container.replaceChildren(),this.container.style.visibility=``,this.mounted=[])}image(e,t,n){let r=document.createElement(`img`);return n!==void 0&&(r.crossOrigin=n),r.dataset.cardFxImg=``,r.alt=``,r.decoding=`async`,r.setAttribute(`style`,t),this.pending++,r.addEventListener(`load`,this.onLayerLoad,{once:!0}),r.addEventListener(`error`,this.onLayerError,{once:!0}),r.src=a(e),r}mountLayer(t){let n=t.strength??e.strength,r=document.createElement(`div`);r.dataset.cardFxLayer=t.effect,r.setAttribute(`style`,`${V}overflow:hidden;`);let i=r;switch(t.effect){case`pulse`:case`flicker`:r.appendChild(this.image(t.src,`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;object-fit:cover;object-position:center;`)),r.style.opacity=`0`;break;case`drift`:{r.style.opacity=String(n),r.style.setProperty(`container-type`,`size`);let e=document.createElement(`div`);e.dataset.cardFxArt=``;let a=`max(100cqw, ${H*100}cqh)`,o=`max(100cqh, ${100/H}cqw)`;e.setAttribute(`style`,`position:absolute;width:${a};height:${o};left:calc((100cqw - ${a}) / 2);top:calc((100cqh - ${o}) / 2);`),i=document.createElement(`div`),i.setAttribute(`style`,`position:absolute;top:0;left:0;height:100%;width:200%;display:flex;will-change:transform;`);let s=`height:100%;width:50%;flex:none;`;i.append(this.image(t.src,s),this.image(t.src,s)),e.appendChild(i),r.appendChild(e);break}case`shimmer`:{let e=`url("${a(t.src)}")`;for(let t of[``,`-webkit-`])r.style.setProperty(`${t}mask-image`,e),r.style.setProperty(`${t}mask-size`,`cover`),r.style.setProperty(`${t}mask-position`,`center`),r.style.setProperty(`${t}mask-repeat`,`no-repeat`);let o=this.image(t.src,`display:none;`,`anonymous`);r.appendChild(o),r.style.setProperty(`container-type`,`size`);let{lengthW:s,lengthH:c}=y(0,t),l=`${(s*100).toFixed(2)}cqw + ${(c*100).toFixed(2)}cqh`;i=document.createElement(`div`),i.setAttribute(`style`,`position:absolute;left:0;top:calc(50cqh - (${l}) / 2);height:calc(${l});width:${v*100}cqw;opacity:${n};will-change:transform;background:${U};`),r.appendChild(i);break}}return i.dataset.cardFxMove=``,this.mounted.push({layer:t,move:i,flashes:t.effect===`flicker`?this.cardFlashes():[]}),r}cardFlashes(){if(this.flashes===null){let t=this.animation.layers.filter(e=>e.effect===`flicker`).map(t=>t.rate??e.rate),n=[`high`,`medium`,`low`].find(e=>t.includes(e));this.flashes=w(this.seed,n,j)}return this.flashes}remeasure(){this.cadence=null,this.intervals=[],this.resetWindow()}resetWindow(){this.windowMs=0,this.windowFrames=0,this.windowStutters=0}tooSlow(e){let t=R();if(this.cadence!==null&&t!==this.cadenceInGame&&this.remeasure(),this.cadence===null)return this.intervals.push(Math.min(e,A)),this.intervals.length>=oe&&(this.cadence=z(this.intervals),this.cadenceInGame=t,this.intervals=[]),!1;let n=t?Math.max(A,D*this.cadence):A;if(this.windowMs+=Math.min(e,n),this.windowFrames++,!t&&e>Math.max(D*this.cadence,A)&&this.windowStutters++,this.windowMs<k)return!1;let r=this.windowMs/this.windowFrames>(t?Math.min(Math.max(E,se*this.cadence),ce):E)||this.windowStutters>=O;return this.resetWindow(),r}apply(){let t=this.t;for(let{layer:n,move:r,flashes:i}of this.mounted){let a=n.strength??e.strength;switch(n.effect){case`pulse`:r.style.opacity=_(t,n).toFixed(3);break;case`flicker`:r.style.opacity=T(t,i,j)?String(a):`0`;break;case`drift`:{let e=-ne(t,n)*50;r.style.transform=`translateX(${e.toFixed(3)}%)`;break}case`shimmer`:{let e=y(t,n),i=((e.centreW-v/2)*100).toFixed(2),a=(e.centreH*100).toFixed(2);r.style.transform=`translateX(calc(${i}cqw + ${a}cqh)) rotate(${e.angle}deg)`;break}}}}},G=class extends u{constructor(...e){super(...e),this.background=null,this.animated=!1,this.failedUrl=null,this.loadedUrl=null,this.fx=null,this.fxKey=null,this.unsubscribeMotion=null,this.onError=()=>{this.failedUrl=this.background?.url??null},this.onLoad=()=>{this.loadedUrl=this.background?.url??null}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.unsubscribeMotion??=f(()=>this.syncFx()),this.hasUpdated&&this.syncFx()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeMotion?.(),this.unsubscribeMotion=null,this.stopFx()}updated(){this.syncFx()}stopFx(){this.fx?.destroy(),this.fx=null,this.fxKey=null}syncFx(){let e=this.background,t=e!==null&&this.isConnected?B(this.animated,e.animation,L(this)):null,n=e===null?null:`${e.name}\n${e.url}\n${JSON.stringify(e.animation)}`;if(t===null||e===null||e.url===this.failedUrl||e.url!==this.loadedUrl){this.stopFx();return}if(this.fx!==null&&this.fxKey===n)return;this.stopFx();let r=this.querySelector(`[data-card-fx]`);r!==null&&(this.fx=new W(this,r,t,e.name,L(this)),this.fxKey=n,this.fx.start())}render(){let e=this.background;return h`<div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        data-card-bg-default
        class="absolute inset-0 bg-gradient-to-br from-[#0b1424] to-[#132644]"
      ></div>
      ${e!==null&&e.url!==this.failedUrl?h`<img
              data-card-bg-base
              class="absolute inset-0 h-full w-full object-cover object-center"
              src=${a(e.url)}
              alt=""
              decoding="async"
              @load=${this.onLoad}
              @error=${this.onError}
            />`:l}
      <div data-card-fx class="absolute inset-0"></div>
      <div
        class="absolute inset-0"
        style="background: linear-gradient(90deg, rgba(8,15,30,0.92) 0%, rgba(8,15,30,0.7) 30%, rgba(8,15,30,0) 45%)"
      ></div>
    </div>`}};n([c({attribute:!1})],G.prototype,`background`,void 0),n([c({type:Boolean})],G.prototype,`animated`,void 0),n([o()],G.prototype,`failedUrl`,void 0),n([o()],G.prototype,`loadedUrl`,void 0),G=n([p(`card-background`)],G);function le(e,t){let n=e.card??null,r=n?.background===void 0?void 0:t?.cardBackgrounds?.[n.background],i=n?.title===void 0?void 0:t?.cardTitles?.[n.title];return{username:e.username,clanTag:e.clanTag,badge:e.badge,background:r===void 0?null:{name:r.name,url:r.url,rarity:String(r.rarity),animation:r.animation},title:i===void 0?null:{name:i.name,text:i.text,accent:i.accent},trackers:(n?.trackers??[]).flatMap(e=>e.value===void 0?[]:[{stat:e.stat,value:e.value}])}}function K(e,t,n){return e===`win_rate`&&Number.isFinite(t)?`${Math.round(t)}%`:ue(t,n)}function ue(e,t){if(!Number.isFinite(e))return`—`;if(!t||Math.abs(e)<1e3)return e.toLocaleString();let[n,r]=Math.abs(e)>=1e6?[1e6,`M`]:[1e3,`k`],i=Math.floor(e/n*10)/10;return`${i%1==0?i.toFixed(0):i.toFixed(1)}${r}`}function q(e,t){let n=t?`text-sm tracking-wider`:`text-lg tracking-widest sm:text-xl`,a=r(e.prestige);return e.legend?h`<div
      data-profile-level-line
      class="bg-gradient-to-r from-yellow-300 via-fuchsia-300 to-yellow-300 bg-clip-text font-black uppercase text-transparent ${n}"
    >
      ${i(`progression.legend`)}
      <span class="text-white/40">·</span>
      ${i(`progression.prestige`,{prestige:a})}
    </div>`:h`<div
    data-profile-level-line
    class="font-black uppercase text-white ${n}"
  >
    ${a>0?h`<span class="text-yellow-300"
              >${i(`progression.prestige`,{prestige:a})}</span
            >
            <span class="text-white/30">·</span>`:l}
    ${i(`progression.level`,{level:e.level})}
  </div>`}var J=10;function de(e,t){return h`<div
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
    ${Array.from({length:J-1},(e,t)=>h`<span
          aria-hidden="true"
          class="absolute top-0 h-full w-[2px] -translate-x-1/2 bg-[#0b1424]"
          style="left: ${(t+1)*100/J}%"
        ></span>`)}
  </div>`}function Y(e,t){return e===null?l:h`<span
    data-profile-clan
    class="font-black tracking-wider text-aquarius ${t?`shrink-0 text-sm`:`block text-sm`}"
    >[${e}]</span
  >`}function X(e,t){let{base:n,discriminator:r}=s(e);return h`<span
    data-profile-name
    class="truncate font-black leading-tight ${t}"
    title=${r===null?n:`${n}#${r}`}
    >${ee(e,``)}</span
  >`}function Z(e,t){return e.title===null?l:h`<div
    data-card-title
    class="truncate font-bold leading-tight ${t}"
    style="color: ${e.title.accent??`#fbbf24`}"
  >
    ${e.title.text}
  </div>`}var fe=400,Q=class extends u{constructor(...e){super(...e),this.view=null,this.size=`end`,this.narrow=!1,this.animated=!1,this.resizeObserver=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),pe(),typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(e=>{let t=e[0]?.contentRect.width??0;t>0&&(this.narrow=t<fe)}),this.resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),this.resizeObserver=null}renderBadge(e){let t=e.badge;if(t===null)return l;let n=this.size===`account`?96:64;return h`<div class="relative grid shrink-0 place-items-center">
      <div
        aria-hidden="true"
        class="absolute -inset-3 rounded-full"
        style="background: radial-gradient(circle, ${d(t.prestige,t.legend)}55 0%, transparent 70%)"
      ></div>
      <level-badge
        class="relative"
        .level=${t.level}
        .prestige=${t.prestige}
        .legend=${t.legend}
        .size=${n}
      ></level-badge>
    </div>`}renderTrackers(e){return e.trackers.length===0?l:this.narrow?h`<div
        data-card-trackers-inline
        class="mt-0.5 flex flex-wrap gap-x-3 text-xs text-white/70"
      >
        ${e.trackers.map(e=>h`<span data-card-tracker=${e.stat}
              ><span class="font-black text-white tabular-nums"
                >${K(e.stat,e.value,!0)}</span
              >
              ${i(`player_card.tracker_${e.stat}`)}</span
            >`)}
      </div>`:h`<div data-card-trackers class="flex shrink-0 items-stretch">
      ${e.trackers.map((e,t)=>h`<div
            data-card-tracker=${e.stat}
            class="flex min-w-[4.5rem] flex-col items-center justify-center px-3 ${t>0?`border-l border-white/15`:``}"
          >
            <span
              class="font-black tabular-nums leading-none text-white ${this.size===`account`?`text-2xl`:`text-xl`}"
              >${K(e.stat,e.value,!1)}</span
            >
            <span
              class="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/55"
              >${i(`player_card.tracker_${e.stat}`)}</span
            >
          </div>`)}
    </div>`}renderPanel(e,t){let n=e.badge;return h`<section
      data-player-card="panel"
      data-card-rarity=${t}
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
        ${n===null?l:h`<level-badge
                class="shrink-0"
                .level=${n.level}
                .prestige=${n.prestige}
                .legend=${n.legend}
                .size=${28}
              ></level-badge>`}
        <div class="min-w-fit flex-1">
          <div class="flex w-0 min-w-full items-center gap-1.5">
            ${Y(e.clanTag,!0)}
            ${X(e.username,`min-w-0 text-base`)}
          </div>
          ${Z(e,`w-0 min-w-full text-xs`)}
          ${n===null?l:h`<div
                  class="whitespace-nowrap [&_[data-profile-level-line]]:text-[11px] [&_[data-profile-level-line]]:tracking-normal"
                >
                  ${q(n,!0)}
                </div>`}
        </div>
        ${e.trackers.length===0?l:h`<div
                data-card-trackers-inline
                class="flex min-w-0 items-stretch"
              >
                ${e.trackers.map((e,t)=>h`<div
                      data-card-tracker=${e.stat}
                      class="flex min-w-0 max-w-[4.5rem] flex-col items-center justify-center px-1 ${t>0?`border-l border-white/15`:``}"
                    >
                      <span
                        class="text-sm font-black leading-none text-white tabular-nums"
                        >${K(e.stat,e.value,!0)}</span
                      >
                      <span
                        class="mt-0.5 max-w-full truncate text-[11px] leading-tight text-white/60"
                        >${i(`player_card.tracker_${e.stat}`)}</span
                      >
                    </div>`)}
              </div>`}
      </div>
    </section>`}render(){let e=this.view;if(e===null)return l;let t=e.background?.rarity??`common`,n=this.size===`thumb`?`h-16 w-40`:this.size===`account`?`min-h-[140px] w-full`:`min-h-[92px] w-full`;return this.size===`panel`?this.renderPanel(e,t):this.size===`thumb`?h`<section
        data-player-card="thumb"
        data-card-rarity=${t}
        class="player-card relative overflow-hidden rounded-lg border-2 ${n}"
      >
        <card-background .background=${e.background}></card-background>
        ${e.title===null?l:h`<div
                class="absolute inset-x-0 bottom-0 bg-black/45 px-2 py-0.5 text-center"
              >
                ${Z(e,`text-xs`)}
              </div>`}
      </section>`:h`<section
      data-player-card=${this.size}
      data-card-rarity=${t}
      class="player-card relative overflow-hidden rounded-xl border-2 text-white ${n}"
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
          ${e.badge===null?l:q(e.badge,!0)}
          ${Z(e,`text-sm`)}
          ${this.narrow?this.renderTrackers(e):l}
        </div>
        ${this.narrow?l:this.renderTrackers(e)}
      </div>
    </section>`}};n([c({attribute:!1})],Q.prototype,`view`,void 0),n([c({type:String})],Q.prototype,`size`,void 0),n([c({type:Boolean})],Q.prototype,`narrow`,void 0),n([c({type:Boolean})],Q.prototype,`animated`,void 0),Q=n([p(`player-card`)],Q);var $=!1;function pe(){if($||typeof document>`u`)return;$=!0;let e=document.createElement(`style`);e.textContent=`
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