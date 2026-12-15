import{$ as e,Do as t,G as n,Hi as r,K as i,Ri as a,So as o,St as s,Ti as c,W as l,Ws as u,X as d,Z as f,_o as p,bo as m,ct as h,et as g,gu as _,lt as v,ot as y,ps as b,rt as x,st as S,tt as C,ut as w,wi as T,wo as E,xo as D,yl as O,yo as k}from"./index-CZ22_98X.js";import"./CapIcon-BkZ1AqiX.js";import"./PlutoniumIcon-BHiPU-7e.js";import{c as ee,l as A}from"./CosmeticPreview-BdhLqlPv.js";import{t as j}from"./RewardClaims-CH4SjiSI.js";import{s as M}from"./SettingsModal-5UeeVTr6.js";function N(e){return!e.claimed&&!O(e)}function P(e,t){return t.size===0?e:e.map(e=>{let n=t.get(e.id);return n===void 0||e.claimed?e:{...e,held:n}})}function F(e){let t=[];for(let n of[`soft`,`hard`]){let r=e.filter(e=>e.currencyType===n);if(r.length===0)continue;let i=r.map(e=>S(e.amount)),a=i.reduce((e,t)=>e+t,0n),o=i.length>1&&i.every(e=>e===i[0])?i[0]:null;t.push({currency:n,total:a,count:r.length,each:o})}return t}function I(e){if(e.length===0)return null;let t=[...new Set(e.map(e=>e.level))].sort((e,t)=>e-t),n,r;t.length>1?(n=`progression.rewards_levels`,r={from:t[0],to:t[t.length-1]}):(n=e.length>1?`progression.rewards_level_many`:`progression.rewards_level_one`,r={level:t[0]});let i=e.filter(e=>!N(e)),a=e.filter(N),o=a.filter(e=>e.held===`trust`),s=a.filter(e=>e.held!==`trust`),c=[...F(o).map(e=>({...e,labelKey:`account_modal.reward_held_trust`})),...F(s).map(e=>({...e,labelKey:`account_modal.reward_held_other_info`}))];return{headingKey:n,headingParams:r,lines:F(i),heldLines:c,claimable:i.length>0,allClaimed:i.every(e=>e.claimed)}}async function L(e,t=new Set){let n=await j(e.filter(e=>!e.claimed&&!t.has(e.id)&&!N(e)));if(n.failed)return{ok:!1,claimedIds:n.claimedIds,held:n.held};let r={soft:0,hard:0};for(let t of e)n.creditedIds.includes(t.id)&&(r[t.currencyType]+=Number(S(t.amount)));return{ok:!0,currency:n.currency,credited:r,claimedIds:n.claimedIds,held:n.held}}var R={pattern:`territory_patterns.pattern`,skin:`territory_patterns.pattern`,flag:`flags`,crown:`crowns`,effect:`effects`},z={pattern:`cosmetics.type_skin`,skin:`cosmetics.type_skin`,flag:`cosmetics.type_flag`,crown:`cosmetics.type_crown`};function B(e,t){let[n=``,i=``,a]=e.flareName.split(`:`),o=[`pattern`,`flag`,`skin`,`crown`,`effect`].includes(n)?c({type:n,name:i,colorPalette:a},t)??null:null;if(o!==null)return{flare:e,resolved:o,name:ee(o),typeLabel:A(o)};let s=R[n],l=z[n];return{flare:e,resolved:null,name:s!==void 0&&i!==``?r(s,i):e.flareName,typeLabel:b(l??`progression.unlocked_cosmetic`)}}var V={win_added:`progression.reconcile_win`,win_removed:`progression.reconcile_win_removed`,feats:`progression.reconcile_feats`,daily_cap:`progression.reconcile_daily_cap`,multiplier:`progression.reconcile_multiplier`,reconnect:`progression.reconcile_reconnect`,other:`progression.reconcile_other`},H=`progression.reconcile_team_win`,U=10,te=300,ne=250,re=450,ie=140,ae=300,oe=1100,se=1900,ce=450,W=1e3,G=.4;function K(e,t){return t>1?e*(1-G)/(t-1):0}var le=400,ue=900,de=700,fe=300,pe=900,me=360,q=500,J=120,Y=600,he=e=>1-(1-e)**3,X=-1;function ge(e,t,n){return e>=100?100:e+Math.min(.999999,C(t,n))}function Z(e){return ge(e.after.level,e.after.xpInLevel,e.after.xpForNext)}function Q(e){return f(w(e.breakdown).map(e=>e.amount),e.breakdown.total)}var $=class extends o{constructor(...e){super(...e),this.view={kind:`hidden`},this.onScreen=!0,this.gameType=null,this.reveal=null,this.barAnimate=!1,this.barDurationMs=re,this.revealedProvisional=null,this.animationToken=0,this.announcedLegend=null,this.timers=[],this.settledView=null,this.claim={status:`idle`,failed:!1},this.claimPressed=!1,this.balanceCount=1,this.claimedIds=new Set,this.refusedHolds=new Map,this.claimToken=0,this.claimTimers=[],this.catalog=[],this.catalogRequested=!1}createRenderRoot(){return this}disconnectedCallback(){this.skipReveal(),this.clearClaimTimers(),this.balanceCount=1,super.disconnectedCallback()}willUpdate(e){if(e.has(`view`)){this.resetClaim();let t=this.view;t.kind===`result`&&t.data.eligible&&(t.data.flares??[]).length>0&&this.loadCatalog();let n=e.get(`view`);if(t.kind===`provisional`&&n?.kind===`provisional`&&n.provisional===t.provisional)return;if(!this.onScreen)this.skipReveal();else if(t.kind===`result`&&t.data.eligible){let e=t.reconciled,n=e?.provisional.response;if(e!==void 0&&n?.eligible&&this.revealedProvisional===e.provisional){if(e.outcome.matched)return;if(t.data.breakdown.total>n.breakdown.total){let e=n.before.prestige===t.data.before.prestige,r=this.reveal;this.startReveal(t.data,{kind:`celebrate`,from:e?r?.position??Z(n):0,countFrom:r?.counted??n.breakdown.total,celebrated:e?r?.level??n.after.level:0,celebratedLegend:e&&(r?.legend??n.after.legend)})}else this.skipReveal()}else this.startReveal(t.data,{kind:`full`})}else t.kind===`provisional`&&t.provisional.response.eligible?(this.revealedProvisional=t.provisional,this.startReveal(t.provisional.response,{kind:`full`})):this.skipReveal()}else e.has(`onScreen`)&&!this.onScreen&&(this.reveal!==null&&this.view.kind===`provisional`&&(this.revealedProvisional=null),this.skipReveal())}clearTimers(){this.animationToken++;for(let e of this.timers)clearTimeout(e);this.timers=[]}later(e,t){this.timers.push(setTimeout(t,e))}startReveal(e,t){if(this.clearTimers(),s()){this.reveal=null;return}let n=this.animationToken,r=(e,t)=>this.later(e,()=>{n===this.animationToken&&this.reveal!==null&&t()}),i=e=>{this.reveal!==null&&(this.reveal={...this.reveal,...e})},a=0,o=(e,t)=>{let n=++a;r(e,()=>i({step:n,caption:t,levelUp:null}))},{breakdown:c}=e,l=w(c),u=l.map(e=>e.amount),d=v(c),p=ge(e.before.level,e.before.xpInLevel,e.before.xpForNext),m=Z(e),h=t.kind===`celebrate`,g=h?Math.min(m,Math.max(p,t.from)):p;if(h&&g>=m&&t.countFrom===e.breakdown.total){this.reveal=null;return}let _=c.total,b=Math.max(1,c.subtotal),S=_<b?_/b:1,C=e=>_<=0?p:p+(m-p)*e/_,T=x(e),E=T.length>0?T[T.length-1].level:null,D=this.view.kind===`result`,O=D?I(e.rewards??[]):null,k=D&&(e.flares??[]).length>0,ee=y(e)||this.milestoneOf(e)!==void 0,A=e=>{if(k&&r(e+de,()=>i({unlockShown:!0})),O===null)return;let t=e+(k||ee?pe:fe);r(t,()=>i({rewardsShown:!0}));let n=t+me,a=Math.max(2,Math.round(q/40));for(let e=1;e<=a;e++)r(n+q*e/a,()=>i({rewardsCount:he(e/a)}))};this.barAnimate=!1,this.reveal={step:0,caption:h?{kind:`heading`}:null,position:g,level:Math.min(100,Math.floor(g)),levelUp:null,legend:e.after.legend&&(!y(e)||h&&t.celebratedLegend),counted:h?t.countFrom:0,xpText:h?`none`:`before`,linesShown:h?l.length:0,multipliersShown:h?d.length:0,lineValues:h?Q(e):[...u],applying:null,rewardsShown:!1,rewardsCount:0,unlockShown:!1,celebrated:h?t.celebrated:0,celebratedLegend:h&&t.celebratedLegend};let j=g,M=h?Math.max(e.before.level,t.celebrated):e.before.level,N=x(e).map(e=>e.level).filter(e=>e>M&&e<=100).sort((e,t)=>e-t);h&&E!==null&&E<=M&&A(te);let P=(t,n,o,s,c=!1,l=re)=>{let u=j,d=(e,t,n,a)=>{let o=Math.max(2,Math.round(t/40));for(let c=1;c<=o;c++){let l=n+(a-n)*c/o;r(e+t*c/o,()=>i(s(l)))}};if(n<=u)return c?(d(t,l,0,1),t+l):t;j=n;let f=[];for(;N.length>0&&N[0]<=n;)f.push(N.shift());let p=n-u,m=(e,t)=>Math.max(ie,Math.round(l*(t-e)/p)),h=u;for(let n of f){let s=m(h,n);d(t,s,(h-u)/p,(n-u)/p),r(t,()=>{this.barDurationMs=s,this.barAnimate=!0,i({position:n-1e-6,xpText:`none`})}),t+=s;let c=n,l=c>=100&&e.after.legend;r(t,()=>{if(this.barAnimate=!1,l&&this.announceLegend(e)){this.skipReveal();return}i({level:Math.min(100,c),levelUp:c,legend:l})}),c===E&&A(t),t+=l?se:oe;let f=a+1;a=f,r(t,()=>{this.barAnimate=!1,i({position:c,levelUp:null,step:f,caption:o})}),t+=60,h=n}if(n>h){let e=m(h,n);d(t,e,(h-u)/p,1),r(t,()=>{this.barDurationMs=e,this.barAnimate=!0,i({position:n})}),t+=e}return t},F=te,L=0,R=h?t.countFrom:0;(h?[]:l).forEach((e,t)=>{let n={kind:`line`,key:e.key,amount:e.amount};o(F,n),F+=ne,L=Math.min(_,L+e.amount*S);let a=R;R+=e.amount;let s=R;F=P(F,C(L),n,e=>({counted:Math.round(a+(s-a)*e)})),r(F,()=>i({counted:s,linesShown:t+1})),F+=ae});let z=[...u],B=1;(h?[]:d).forEach((e,t)=>{let n={kind:`multiplier`,key:e.key,permille:e.permille};o(F,n),F+=ce,B*=e.permille/1e3;let a=t===d.length-1?_:Math.round(b*B),s=z,c=f(u,a);z=c;let l=R;R=a;let p=e.permille>1e3?`boost`:`cut`;r(F,()=>i({applying:p})),L=Math.max(L,Math.min(_,a));let m=u.length,h=P(F,C(L),n,e=>({counted:Math.round(l+(a-l)*e),lineValues:s.map((t,n)=>{let r=Math.min(1,Math.max(0,(e-K(n,m))/G));return Math.round(t+(c[n]-t)*r)})}),!0,W);F=Math.max(h,F+W),r(F,()=>i({counted:a,lineValues:c,multipliersShown:t+1,applying:null})),F+=le});let V=d.length>0&&!h?{kind:`multiplier`,key:d[d.length-1].key,permille:d[d.length-1].permille}:null,H=R;F=P(F,m,V??{kind:`heading`},e=>({counted:Math.round(H+(_-H)*e)}),h&&H!==_);let U=Q(e);r(F,()=>i({counted:_,lineValues:U,xpText:`after`})),F+=ae;let J=this.payoffCaption(e);J!==null&&(r(F,()=>i({step:X,caption:J,levelUp:null})),F+=ue),r(F,()=>{this.barAnimate=!1,this.reveal=null})}announceSettled(){let e=this.view;e.kind!==`result`||this.reveal!==null||this.settledView!==e&&(this.settledView=e,this.dispatchEvent(new CustomEvent(`xp-reveal-settled`,{detail:e,bubbles:!0})))}announceLegend(e){if(this.announcedLegend===e)return!1;this.announcedLegend=e;let t=new CustomEvent(`xp-legend`,{detail:e,bubbles:!0,composed:!0,cancelable:!0});return!this.dispatchEvent(t)}updated(e){super.updated(e),this.announceSettled();let t=this.view;t.kind===`result`&&t.data.eligible&&this.reveal===null&&this.onScreen&&y(t.data)&&this.announceLegend(t.data)}skipReveal(){this.clearTimers(),this.barAnimate=!1,this.reveal=null}payoffCaption(e){let t=this.view;if(t.kind===`result`&&t.reconciled?.provisional===this.revealedProvisional&&this.adjustedLevel()!==null)return null;if(y(e))return{kind:`legend`};let n=x(e);return n.length===0?null:{kind:`level_up`,level:n[n.length-1].level}}accentOf(e){return e.key===`subscriber`?h(e.permille)?.colors??null:null}panelAccent(e){let t=v(e.breakdown),n=this.reveal,r=n!==null&&n.applying!==null?t[n.multipliersShown]:t.find(e=>this.accentOf(e)!==null),i=r===void 0?null:this.accentOf(r);return i===null?void 0:`--accent-a: ${i[0]}; --accent-b: ${i[1]}`}frame(e,n,r){let i=this.reveal!==null;return t`<section
      data-xp-panel
      data-xp-state=${n}
      data-xp-revealing=${i?`true`:E}
      style=${r??E}
      class="relative mb-4 rounded-lg bg-white/6 p-3 text-left text-white ${i?`cursor-pointer`:``}"
      aria-live="polite"
      aria-busy=${i?`true`:`false`}
      title=${i?b(`progression.tap_to_skip`):E}
      @click=${()=>this.skipReveal()}
    >
      ${i?t`<button
              type="button"
              data-xp-skip
              class="sr-only focus:not-sr-only focus:absolute focus:right-2 focus:top-2 focus:z-10 focus:rounded-sm focus:bg-black/80 focus:px-2 focus:py-1 focus:text-xs focus:font-bold focus:text-white"
              @click=${e=>{e.stopPropagation(),this.skipReveal()}}
            >
              ${b(`progression.skip_reveal`)}
            </button>`:E}
      ${e}
    </section>`}renderNote(e,n){return this.frame(t`<p class="m-0 text-sm text-white/80">${b(e)}</p>`,n)}renderIneligible(n,r){return this.frame(t`${this.renderStatus()}
        <p class="m-0 text-sm text-white/80">
          ${b(e(n,this.gameType))}
        </p>
        ${this.renderReconcileNotes()}`,r)}renderCalculating(){return this.frame(t`<div class="flex items-center gap-2 text-sm text-white/80">
        <span
          class="w-4 h-4 shrink-0 border-2 border-white/30 border-t-white/80 rounded-full animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        ></span>
        <span>${b(`progression.calculating`)}</span>
      </div>`,`calculating`)}captionContent(e){switch(e.kind){case`line`:return t`${b(d[e.key])}
          <span class="text-yellow-300"
            >${b(`progression.xp_total`,{xp:l(e.amount)})}</span
          >`;case`multiplier`:return t`${n(e.key,e.permille)}`;case`heading`:return t`${b(`progression.xp_heading`)}`;case`level_up`:return t`<span class="text-yellow-300"
          >${b(`progression.level_reached`,{level:e.level})}</span
        >`;case`legend`:return t`<span class="text-yellow-300"
          >${b(`progression.legend_reached_title`)}</span
        >`}}renderCaption(e){let n=this.reveal,r=n?.levelUp??null,i=E,a;if(r!==null&&n?.legend)a=`legend`,i=t`<div
        class="xp-levelup-in xp-legend-text text-center text-2xl font-black uppercase italic tracking-wide sm:text-3xl"
        data-xp-caption-levelup=${r}
        data-xp-caption-legend
      >
        ${b(`progression.legend_reached_title`)}
      </div>`;else if(r!==null)a=`lvl-${r}`,i=t`<div
        class="xp-levelup-in text-center text-2xl font-black uppercase italic tracking-wide text-yellow-300 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] sm:text-3xl"
        data-xp-caption-levelup=${r}
      >
        ${b(`progression.level_reached`,{level:r})}
      </div>`;else{a=`s-${n?.step??X}`;let r=n===null?this.payoffCaption(e)??{kind:`heading`}:n.caption;r?.kind===`multiplier`?i=t`<div
          class="xp-levelup-in xp-bonus-text ${r.permille>1e3?``:`xp-bonus-text-cut`} text-center text-xl font-black uppercase italic tracking-wide sm:text-2xl"
          data-xp-caption-step=${n?.step??X}
        >
          ${this.captionContent(r)}
        </div>`:r!==null&&(i=t`<div
          class="xp-caption-in text-center text-lg font-black uppercase italic tracking-wide sm:text-xl"
          data-xp-caption-step=${n?.step??X}
        >
          ${this.captionContent(r)}
        </div>`)}return t`<div
      class="flex h-9 items-end justify-center overflow-visible"
      data-xp-caption
    >
      ${M(a,i)}
    </div>`}renderSegmentedBar(e,n,r){return t`<div
      data-xp-bar
      class="relative h-3 w-full overflow-hidden rounded-sm bg-white/15 ${n?`xp-bar-flash`:``}"
      role="progressbar"
      aria-label=${b(`progression.xp_bar_label`)}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${Math.round(e)}
      aria-valuetext=${r===``?E:r}
    >
      <div
        data-xp-bar-fill
        class="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.7)] ${this.barAnimate?`xp-bar-filling transition-[width] ease-linear`:``}"
        style="width: ${e}%; transition-duration: ${this.barDurationMs}ms"
      ></div>
      ${Array.from({length:U-1},(e,n)=>t`<span
            aria-hidden="true"
            class="absolute top-0 h-full w-[3px] -translate-x-1/2 bg-zinc-900"
            style="left: ${(n+1)*100/U}%"
          ></span>`)}
    </div>`}renderFull(e){let{after:n}=e,r=this.reveal,a=this.view.kind===`provisional`,o=r?.position??Z(e),s=r?.level??Math.min(100,Math.floor(o)),c=r===null?n.legend:r.legend,u=o>=100?100:Math.max(0,(o-Math.floor(o))*100),d=r?.levelUp??null,f=r===null||r.xpText===`after`?i(n.xpInLevel,n.xpForNext):r.xpText===`before`?i(e.before.xpInLevel,e.before.xpForNext):``,p=r?.counted??e.breakdown.total,m=r?.applying??null,h=r===null?n.prestige:e.before.prestige,g=d===null?s:d-1,_=d??(s<100?s+1:null),v=(e,n)=>t`<level-badge
        .level=${e}
        .prestige=${h}
        .legend=${n}
        .size=${40}
      ></level-badge>`,y=r===null?``:`xp-badge-in`;return this.frame(t`
        ${this.renderStyles()} ${this.renderStatus()}
        ${this.renderCaption(e)}
        <!-- Every box here is a fixed size, so nothing moves while the
             numbers and the level change. -->
        <div class="mt-1 flex items-start gap-3">
          <!-- The level the player is on. The same width as the next level's
               badge on the right, so the bar, and the counter under it, are
               centred in the panel like the caption above. -->
          <div class="grid h-10 w-10 shrink-0 place-items-center">
            ${M(`${g}-${c&&g>=100}`,t`<span
                data-xp-current-badge
                data-level=${g}
                class="inline-block ${y}"
                >${v(g,c&&g>=100)}</span
              >`)}
          </div>
          <div class="@container min-w-0 flex-1 pt-3.5">
            ${this.renderSegmentedBar(u,d!==null,f)}
            <!-- The counter centred under the bar, the level's progress at
                 its right end. A bar too narrow for both side by side (a
                 phone) stacks them, centred, so they never run together.
                 Fixed heights either way: nothing moves during the reveal. -->
            <div
              data-xp-counter-row
              class="mt-1 flex h-9 flex-col items-center @min-[16rem]:grid @min-[16rem]:h-5 @min-[16rem]:grid-cols-[1fr_auto_1fr] @min-[16rem]:gap-x-2"
            >
              <span class="hidden @min-[16rem]:block"></span>
              <span
                data-xp-total
                class="text-sm font-bold tabular-nums transition-colors ${m===`boost`?`xp-accent-text`:m===`cut`?`text-sky-300`:`text-white/90`}"
              >
                ${b(`progression.xp_total`,{xp:l(p)})}
              </span>
              <span
                data-xp-header-level
                class="max-w-full truncate text-center text-[11px] tabular-nums text-white/60 @min-[16rem]:text-right"
              >
                ${f}
              </span>
            </div>
          </div>
          <div class="relative grid h-10 w-10 shrink-0 place-items-center">
            ${d===null?E:M(`${d}-${c}`,t`<span
                        aria-hidden="true"
                        class="xp-burst pointer-events-none absolute inset-0 rounded-full border-2 border-yellow-200 shadow-[0_0_12px_rgba(250,204,21,0.9)]"
                      ></span
                      ><span
                        aria-hidden="true"
                        class="xp-burst-late pointer-events-none absolute inset-0 rounded-full border border-white/80"
                      ></span>`)}
            ${_===null?E:M(`${_}-${d!==null}-${c}`,t`<span
                      data-xp-next-badge
                      data-level=${_}
                      class="relative inline-block ${d===null?`opacity-60 ${y}`:c?`xp-legend-pop`:`xp-badge-pop`}"
                      >${v(_,d!==null&&c&&_>=100)}</span
                    >`)}
          </div>
        </div>
        ${this.renderBonuses(e)}
        <div data-xp-recap>${this.renderRecap(e)}</div>
        ${this.renderReconcileNotes()}
      `,a?`provisional`:`result`,this.panelAccent(e))}renderStatus(){let e=this.view;return e.kind===`provisional`?t`<div
        data-xp-provisional
        class="mb-1 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-300"
      >
        ${e.confirming?t`<span
                data-xp-confirming
                class="h-3 w-3 shrink-0 animate-spin rounded-full border-2 border-amber-300/30 border-t-amber-300 motion-reduce:animate-none"
                aria-hidden="true"
              ></span>`:E}
        <span
          >${b(e.confirming?`progression.provisional_confirming`:`progression.provisional_label`)}</span
        >
      </div>`:e.kind===`result`&&e.reconciled?.outcome.matched?t`<div
        data-xp-confirmed
        class="mb-1 text-center text-[11px] font-bold uppercase tracking-wider text-green-400"
      >
        ${b(`progression.xp_confirmed`)}
      </div>`:E}adjustedLevel(){let e=this.view;if(e.kind!==`result`||e.reconciled===void 0)return null;let t=e.reconciled.provisional.response;return!t.eligible||x(t).length===0?null:e.data.eligible?e.data.after.prestige===t.after.prestige&&e.data.after.level<t.after.level?e.data.after.level:null:t.before.level}renderReconcileNotes(){let e=this.view,n=[];if(e.kind===`provisional`){if(!e.provisional.response.eligible)return E;e.provisional.teamWinPending&&n.push({key:`progression.provisional_team_win_pending`}),e.provisional.featsPending&&n.push({key:`progression.provisional_feats_pending`})}else if(e.kind===`result`&&e.reconciled!==void 0){let{outcome:t}=e.reconciled;if(t.matched)return E;t.provisionalTotal!==null&&n.push({key:`progression.provisional_was`,params:{xp:l(t.provisionalTotal)}});let r=e.reconciled.provisional.inputs.gameMode===_.Team;for(let i of t.differences){let t=i===`win_added`&&r?H:V[i];t===void 0||!e.data.eligible&&i===e.data.reason||n.push({key:t})}let i=this.adjustedLevel();i!==null&&n.push({key:`progression.reconcile_level_adjusted`,params:{level:String(i)}})}else return E;return n.length===0?E:t`<div data-xp-reconcile class="mt-3 space-y-0.5">
      ${n.map(e=>t`<p
            data-xp-note=${e.key}
            class="m-0 text-center text-xs text-white/60"
          >
            ${b(e.key,e.params)}
          </p>`)}
    </div>`}renderStyles(){return t`<style>
      @keyframes xp-caption-in {
        from {
          opacity: 0;
          transform: translateY(70%) skewX(-8deg);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .xp-caption-in {
        animation: xp-caption-in 220ms ease-out;
      }
      @keyframes xp-levelup-in {
        0% {
          opacity: 0;
          transform: scale(2.2) skewX(-8deg);
        }
        55% {
          opacity: 1;
          transform: scale(0.92) skewX(-8deg);
        }
        100% {
          transform: scale(1) skewX(0);
        }
      }
      .xp-levelup-in {
        animation: xp-levelup-in 420ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      @keyframes xp-bar-flash {
        0%,
        100% {
          filter: brightness(1);
          box-shadow: none;
        }
        50% {
          filter: brightness(1.9);
          box-shadow: 0 0 16px 2px rgba(255, 255, 255, 0.85);
        }
      }
      .xp-bar-flash {
        animation: xp-bar-flash 450ms ease-in-out 2;
      }
      /* While the bar fills, its leading edge glows white-hot and a sheen
         runs along the fill. Both are pseudo-elements clipped to the fill;
         the sheen moves by transform, one tile per loop. */
      [data-xp-panel] [data-xp-bar-fill] {
        position: relative;
        overflow: hidden;
      }
      [data-xp-panel] [data-xp-bar-fill]::after {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        right: 0;
        width: 42px;
        pointer-events: none;
        background: linear-gradient(
          90deg,
          rgba(255, 255, 255, 0),
          rgba(255, 250, 210, 0.95)
        );
        opacity: 0;
        transition: opacity 160ms ease-out;
      }
      [data-xp-panel] .xp-bar-filling::after {
        opacity: 1;
      }
      [data-xp-panel] .xp-bar-filling::before {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: -48px;
        right: 0;
        pointer-events: none;
        background-image: repeating-linear-gradient(
          115deg,
          rgba(255, 255, 255, 0) 0 10px,
          rgba(255, 255, 255, 0.28) 10px 14px,
          rgba(255, 255, 255, 0) 14px 24px
        );
        background-size: 48px 100%;
        animation: xp-bar-sheen 420ms linear infinite;
      }
      @keyframes xp-bar-sheen {
        to {
          transform: translateX(48px);
        }
      }
      @keyframes xp-badge-pop {
        0% {
          transform: scale(1);
        }
        30% {
          transform: scale(1.45);
        }
        60% {
          transform: scale(0.95);
        }
        100% {
          transform: scale(1);
        }
      }
      .xp-badge-pop {
        animation: xp-badge-pop 650ms ease-out;
      }
      /* A level badge moving on after a level-up. No end opacity, so the
         next level's badge settles at its own dimmed opacity. */
      @keyframes xp-badge-in {
        from {
          opacity: 0;
          transform: scale(0.6);
        }
        to {
          transform: none;
        }
      }
      .xp-badge-in {
        animation: xp-badge-in 280ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      @keyframes xp-legend-pop {
        0% {
          transform: scale(1) rotate(0);
          filter: brightness(1);
        }
        25% {
          transform: scale(1.8) rotate(-8deg);
          filter: brightness(2);
        }
        50% {
          transform: scale(1.3) rotate(6deg);
        }
        100% {
          transform: scale(1.15) rotate(0);
          filter: brightness(1.2);
        }
      }
      .xp-legend-pop {
        animation: xp-legend-pop 1100ms cubic-bezier(0.2, 0.9, 0.3, 1.2)
          forwards;
      }
      @keyframes xp-burst {
        from {
          transform: scale(0.6);
          opacity: 1;
        }
        to {
          transform: scale(2.4);
          opacity: 0;
        }
      }
      .xp-burst {
        animation: xp-burst 700ms ease-out forwards;
      }
      .xp-burst-late {
        opacity: 0;
        animation: xp-burst 700ms ease-out 180ms forwards;
      }
      /* A multiplier's wipe: a bright band runs across the caption, then
         across each card in turn (each card's own delay comes from its
         --wipe-delay), and the card's value turns over as it passes. In the
         bonus's colours: --accent-a to --accent-b, set on the panel for a
         subscription tier (Sovereign gold, Warlord cyan, Vanguard green),
         lime otherwise; blue for a cut. */
      @keyframes xp-wipe {
        from {
          background-position: 100% 0;
        }
        to {
          background-position: 0 0;
        }
      }
      @keyframes xp-text-wipe {
        from {
          background-position:
            100% 0,
            0 0;
        }
        to {
          background-position:
            0 0,
            0 0;
        }
      }
      .xp-bonus-text {
        background:
          linear-gradient(
            100deg,
            transparent 42%,
            #ffffff 50%,
            transparent 58%
          ),
          linear-gradient(
            90deg,
            var(--accent-a, #bef264),
            var(--accent-b, #bef264)
          );
        background-size:
          300% 100%,
          100% 100%;
        background-position:
          100% 0,
          0 0;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(
          0 0 8px color-mix(in srgb, var(--accent-a, #a3e635) 55%, transparent)
        );
      }
      .xp-bonus-text-cut {
        --accent-a: #7dd3fc;
        --accent-b: #7dd3fc;
      }
      .xp-levelup-in.xp-bonus-text {
        animation:
          xp-levelup-in 420ms cubic-bezier(0.2, 0.9, 0.3, 1.2),
          xp-text-wipe 900ms ease-in-out 250ms both;
      }
      /* The bonus line under the counter, in the same colours. */
      .xp-bonus-line {
        background: linear-gradient(
          90deg,
          var(--accent-a, #bef264),
          var(--accent-b, #bef264)
        );
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .xp-accent-text {
        color: var(--accent-b, #bef264);
      }
      .xp-card-wipe {
        --wipe-glow: color-mix(
          in srgb,
          var(--accent-a, #bef264) 60%,
          transparent
        );
      }
      .xp-card-wipe.xp-wipe-cut {
        --wipe-glow: rgba(125, 211, 252, 0.55);
      }
      .xp-card-wipe::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background: linear-gradient(
          100deg,
          transparent 36%,
          var(--wipe-glow) 46%,
          rgba(255, 255, 255, 0.7) 50%,
          var(--wipe-glow) 54%,
          transparent 64%
        );
        background-size: 300% 100%;
        background-position: 100% 0;
        animation: xp-wipe var(--wipe-ms, 400ms) ease-in-out
          var(--wipe-delay, 0ms) both;
      }
      .xp-card-boosted {
        border-color: color-mix(
          in srgb,
          var(--accent-a, #a3e635) 40%,
          transparent
        ) !important;
      }
      .xp-card-boosted [data-xp-card-value] {
        color: var(--accent-b, #d9f99d);
        text-shadow: 0 0 8px
          color-mix(in srgb, var(--accent-a, #a3e635) 50%, transparent);
      }
      .xp-card-cut {
        border-color: rgba(125, 211, 252, 0.35) !important;
      }
      .xp-card-cut [data-xp-card-value] {
        color: #bae6fd;
      }
      /* A card phasing in: it rises out of a blur, flares, overshoots a
         touch and settles, and a shine sweeps across it. */
      @keyframes xp-card-in {
        0% {
          opacity: 0;
          transform: translateY(18px) scale(0.82);
          filter: blur(8px) brightness(2.2);
        }
        55% {
          opacity: 1;
          transform: translateY(-3px) scale(1.05);
          filter: blur(0) brightness(1.7);
        }
        100% {
          opacity: 1;
          transform: none;
          filter: none;
        }
      }
      .xp-card-in {
        animation: xp-card-in 560ms cubic-bezier(0.2, 0.8, 0.3, 1) both;
      }
      @keyframes xp-card-shine {
        from {
          background-position: 100% 0;
        }
        to {
          background-position: 0 0;
        }
      }
      .xp-shine {
        position: relative;
      }
      .xp-card-in.xp-shine::after,
      .xp-card-in .xp-shine::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background: linear-gradient(
          100deg,
          transparent 40%,
          rgba(255, 255, 255, 0.4) 50%,
          transparent 60%
        );
        background-size: 300% 100%;
        animation: xp-card-shine 750ms ease-out 150ms both;
      }
      /* Inside a space that is sliding open: wait for it to open first. */
      .xp-card-in.xp-after-slide,
      .xp-after-slide .xp-badge-pop {
        animation-delay: 260ms;
      }
      .xp-card-in.xp-after-slide.xp-shine::after {
        animation-delay: 410ms;
      }
      /* A cosmetic unlocked: the divider draws, the half wipes in from it,
         its preview pops. The rewards row's claimed state rises in. */
      @keyframes xp-unlock-sep {
        from {
          transform: scaleY(0);
        }
      }
      .xp-unlock-sep {
        animation: xp-unlock-sep 220ms ease-out both;
      }
      @keyframes xp-unlock-in {
        from {
          clip-path: inset(0 100% 0 0);
        }
        to {
          clip-path: inset(0 0 0 0);
        }
      }
      .xp-unlock-in {
        animation: xp-unlock-in 480ms cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both;
      }
      @keyframes xp-unlock-pop {
        from {
          transform: scale(0.4);
          opacity: 0;
        }
      }
      .xp-unlock-pop {
        animation: xp-unlock-pop 420ms cubic-bezier(0.2, 0.9, 0.3, 1.35) 300ms
          both;
      }
      @keyframes xp-claimed-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      .xp-claimed-in {
        animation: xp-claimed-in 280ms ease-out both;
      }
      @keyframes xp-check-in {
        from {
          transform: scale(0.3);
          opacity: 0;
        }
      }
      .xp-check-in {
        animation: xp-check-in 380ms cubic-bezier(0.2, 0.9, 0.3, 1.5) both;
      }
      .xp-legend-text {
        background: linear-gradient(90deg, #fde047, #f0abfc, #fde047);
        background-size: 200% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(0 0 10px rgba(250, 204, 21, 0.8));
      }
      :where(:root.reduce-motion) [data-xp-panel] .xp-bar-filling::before,
      :where(:root.reduce-motion) [data-xp-panel] .xp-bar-filling::after {
        display: none;
      }
      :where(:root.reduce-motion) .xp-caption-in,
      :where(:root.reduce-motion) .xp-levelup-in,
      :where(:root.reduce-motion) .xp-bar-flash,
      :where(:root.reduce-motion) .xp-badge-pop,
      :where(:root.reduce-motion) .xp-badge-in,
      :where(:root.reduce-motion) .xp-legend-pop,
      :where(:root.reduce-motion) .xp-burst,
      :where(:root.reduce-motion) .xp-burst-late,
      :where(:root.reduce-motion) .xp-levelup-in.xp-bonus-text,
      :where(:root.reduce-motion) .xp-card-wipe::before,
      :where(:root.reduce-motion) .xp-card-in,
      :where(:root.reduce-motion) .xp-card-in.xp-shine::after,
      :where(:root.reduce-motion) .xp-card-in .xp-shine::after,
      :where(:root.reduce-motion) .xp-unlock-sep,
      :where(:root.reduce-motion) .xp-unlock-in,
      :where(:root.reduce-motion) .xp-unlock-pop,
      :where(:root.reduce-motion) .xp-claimed-in,
      :where(:root.reduce-motion) .xp-check-in {
        animation: none;
      }
    </style>`}renderRecap(e){let n=this.reveal;return t`
      ${this.renderLevelUp(e)} ${this.renderRewards(e)}
      ${this.renderBreakdown(e)}
      ${e.breakdown.leftEarly?this.collapsible(n===null,t`<p
                data-xp-left-early
                class="m-0 mt-3 text-xs text-amber-300"
              >
                ${b(`progression.left_early`)}
              </p>`):E}
    `}slotClass(e){return this.reveal===null?``:e?`xp-card-in`:`invisible`}slideSlotClass(e){return this.reveal===null?``:e?`xp-card-in xp-after-slide`:`invisible`}collapsible(e,n){return t`<div
      data-xp-collapsible=${e?`open`:`closed`}
      class="grid transition-[grid-template-rows] duration-300 ease-out ${e?`grid-rows-[1fr]`:`grid-rows-[0fr]`}"
    >
      <div class="min-h-0 ${e?``:`overflow-hidden`}">${n}</div>
    </div>`}renderLegendMoment(e){let n=this.reveal,r=n===null||n.legend,i=n?.celebratedLegend??!1;return this.collapsible(r,t`<div
        data-xp-legend
        data-xp-slot-hidden=${r?E:`true`}
        class="xp-shine mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-yellow-300/50 bg-gradient-to-r from-transparent via-fuchsia-500/15 to-transparent px-3 py-2.5 ${i?``:this.slideSlotClass(r)}"
      >
        <level-badge
          .level=${100}
          .prestige=${e.after.prestige}
          .legend=${!0}
          .size=${48}
        ></level-badge>
        <div class="min-w-0">
          <div
            class="text-[10px] font-bold uppercase tracking-[0.18em] text-yellow-300"
          >
            ${b(`progression.legend`)}
          </div>
          <div class="text-sm text-white/80">
            ${b(`progression.legend_reached_body`,{xp:l(e.after.lifetimeXp)})}
          </div>
        </div>
        ${this.renderUnlocks(e,!0)}
      </div>`)}milestoneOf(e){return[...x(e)].reverse().find(e=>g(e.level))}renderLevelUp(e){if(y(e))return this.renderLegendMoment(e);let n=x(e).filter(e=>g(e.level));if(n.length===0)return this.renderUnlockCard(e);let r=this.reveal,i=n.filter(e=>r===null||r.level>=e.level),a=i.length>0?i[i.length-1]:n[n.length-1],o=i.length>0,s=r!==null&&a.level<=r.celebrated;return this.collapsible(o,t`<div
        data-xp-levelup
        data-xp-milestone=${a.level}
        data-xp-slot-hidden=${o?E:`true`}
        class="xp-shine mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-yellow-400/30 bg-gradient-to-r from-transparent via-yellow-400/15 to-transparent px-3 py-2 ${s?``:this.slideSlotClass(o)}"
      >
        <span
          data-xp-level-reached=${a.level}
          class="grid h-11 w-11 shrink-0 place-items-center rounded-full shadow-[0_0_16px_rgba(250,204,21,0.55)] ${r!==null&&o&&!s?`xp-badge-pop`:``}"
        >
          <level-badge
            .level=${a.level}
            .prestige=${a.prestige}
            .size=${40}
          ></level-badge>
        </span>
        <div class="min-w-0">
          <div
            class="text-[10px] font-bold uppercase tracking-[0.18em] text-yellow-300"
          >
            ${b(`progression.new_milestone`)}
          </div>
          <div class="text-lg font-black leading-tight text-white">
            ${b(`progression.level`,{level:a.level})}
          </div>
        </div>
        ${this.renderUnlocks(e,!0)}
      </div>`)}unlocks(e){return this.view.kind===`result`?(e.flares??[]).map(e=>B(e,this.catalog)):[]}loadCatalog(){this.catalogRequested||(this.catalogRequested=!0,T().then(e=>{this.catalog=a(e,!1,null)}).catch(()=>{}))}renderUnlocks(e,n){let r=this.unlocks(e);if(r.length===0)return E;let i=this.reveal,a=i===null||i.unlockShown,o=i!==null&&a,s=a?``:`invisible`;return t`${r.map(e=>t`${n?t`<span
                  aria-hidden="true"
                  class="hidden w-px self-stretch bg-yellow-400/30 sm:block ${s} ${o?`xp-unlock-sep`:``}"
                ></span>`:E}
          <div
            data-xp-unlock=${e.flare.flareName}
            data-xp-slot-hidden=${a?E:`true`}
            class="flex min-w-0 basis-full items-center justify-center gap-2.5 sm:basis-auto ${s} ${o?`xp-unlock-in`:``}"
          >
            <span
              class="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg border border-purple-400/60 bg-white/5 p-0.5 shadow-[0_0_14px_rgba(192,132,252,0.45)] ${o?`xp-unlock-pop`:``}"
            >
              ${e.resolved===null?t`<span
                      aria-hidden="true"
                      class="text-xl text-purple-200"
                      >★</span
                    >`:t`<cosmetic-preview
                      class="block h-full w-full"
                      .resolved=${e.resolved}
                      size="card"
                    ></cosmetic-preview>`}
            </span>
            <div class="min-w-0 text-left">
              <div
                class="text-[10px] font-bold uppercase tracking-[0.18em] text-purple-300"
              >
                ${b(`progression.unlocked`)}
              </div>
              <div
                data-xp-unlock-name
                class="truncate text-base font-black leading-tight text-white"
              >
                ${e.name}
              </div>
              <div class="truncate text-[11px] text-white/55">
                ${b(`progression.unlock_in_locker`,{type:e.typeLabel})}
              </div>
            </div>
          </div>`)}`}renderUnlockCard(e){if((e.flares??[]).length===0)return E;let n=this.reveal,r=n===null||n.unlockShown;return this.collapsible(r,t`<div
        data-xp-unlock-card
        class="xp-shine mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-purple-400/30 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent px-3 py-2"
      >
        ${this.renderUnlocks(e,!1)}
      </div>`)}renderRewards(e){let n=I(this.rewardsOf(e));if(n===null)return E;let r=this.reveal,i=r===null||r.rewardsShown,a=r===null?1:r.rewardsCount;return this.collapsible(i,t`<div
        data-xp-rewards
        data-xp-slot-hidden=${i?E:`true`}
        class="xp-shine mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 ${this.slideSlotClass(i)}"
      >
        <div class="min-w-0 flex-[1_1_220px]">
          <div
            data-xp-rewards-heading
            class="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50"
          >
            ${b(n.headingKey,n.headingParams)}
          </div>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
            ${n.lines.map(e=>this.renderRewardLine(e,a))}
            ${n.heldLines.map(e=>this.renderRewardLine(e,a,e.labelKey))}
          </div>
        </div>
        <div data-xp-claim-area class="ml-auto flex items-center gap-2">
          ${this.renderClaim(e,n)}
        </div>
      </div>`)}renderRewardLine(e,n,r){let i=e.currency===`soft`,a=n>=1?e.total.toLocaleString():Math.round(Number(e.total)*n).toLocaleString();return t`<div
      data-xp-reward=${e.currency}
      ?data-xp-reward-held-line=${r!==void 0}
      class="flex items-center gap-1.5"
    >
      ${i?t`<cap-icon .size=${24}></cap-icon>`:t`<plutonium-icon .size=${20}></plutonium-icon>`}
      <span
        data-xp-reward-amount
        class="text-xl font-black tabular-nums ${i?`text-amber-700`:`text-green-400`}"
        >+${a}</span
      >
      <span class="text-[13px] font-bold text-white/80"
        >${b(i?`cosmetics.soft`:`cosmetics.hard`)}</span
      >
      ${e.each===null?E:t`<span data-xp-reward-each class="text-xs text-white/45"
              >${b(`progression.rewards_each`,{count:e.count,amount:e.each.toLocaleString()})}</span
            >`}
      ${r===void 0?E:t`<span
              data-xp-reward-held
              class="text-xs font-bold text-white/60"
              >${b(r)}</span
            >`}
    </div>`}renderClaim(e,n){let r=this.claim;if(!n.claimable)return E;if(r.status===`claimed`||r.status===`idle`&&n.allClaimed){let e=r.status===`claimed`?r.to:null,t=r.status===`claimed`?r.from:null;return this.renderClaimed(n,t,e)}let i=r.status===`claiming`;return t`<div class="flex flex-col items-end gap-1">
      <span
        data-xp-claim
        class="inline-flex transition-transform duration-75 ${this.claimPressed&&!i?`scale-95`:``}"
        @pointerdown=${e=>{e.stopPropagation(),this.claimPressed=!0}}
        @pointerup=${()=>this.claimPressed=!1}
        @pointerleave=${()=>this.claimPressed=!1}
        @pointercancel=${()=>this.claimPressed=!1}
        @click=${t=>{t.stopPropagation(),this.claimRewards(e)}}
      >
        <o-button
          variant="primary"
          size="sm"
          translationKey=${i?`progression.rewards_claiming`:`account_modal.claim`}
          .disable=${i}
          .icon=${i?t`<span
                  data-xp-claim-spinner
                  aria-hidden="true"
                  class="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-white/35 border-t-white motion-reduce:animate-none"
                ></span>`:void 0}
        ></o-button>
      </span>
      ${r.status===`idle`&&r.failed?t`<span
              data-xp-claim-error
              role="alert"
              class="text-xs text-red-300"
              >${b(`account_modal.claim_failed`)}</span
            >`:E}
    </div>`}renderClaimed(e,n,r){let i=this.balanceCount,a=e=>r===null?``:Math.round((n?.[e]??r[e])+(r[e]-(n?.[e]??r[e]))*i).toLocaleString(),o=e.lines.some(e=>e.currency===`hard`);return t`<div
      data-xp-claimed
      class="xp-claimed-in flex flex-col items-end gap-0.5"
    >
      <span
        class="inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-400"
      >
        <svg
          class="xp-check-in h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
        </svg>
        ${b(`progression.rewards_claimed`)}
      </span>
      ${r===null?E:t`<span
              data-xp-balance
              class="text-[11px] tabular-nums text-white/50"
              >${o?b(`progression.rewards_balance`,{caps:a(`soft`),plutonium:a(`hard`)}):b(`progression.rewards_balance_caps`,{caps:a(`soft`)})}</span
            >`}
    </div>`}resetClaim(){this.claimToken++,this.clearClaimTimers(),this.claim={status:`idle`,failed:!1},this.claimPressed=!1,this.balanceCount=1,this.claimedIds=new Set,this.refusedHolds=new Map}rewardsOf(e){return this.view.kind===`result`?P(e.rewards??[],this.refusedHolds):[]}clearClaimTimers(){for(let e of this.claimTimers)clearTimeout(e);this.claimTimers=[]}async claimRewards(e){if(this.claim.status!==`idle`)return;let t=this.claimToken;this.claim={status:`claiming`};let n=await L(this.rewardsOf(e),this.claimedIds);if(t!==this.claimToken)return;for(let e of n.claimedIds)this.claimedIds.add(e);if(n.held.length>0){let e=new Map(this.refusedHolds);for(let{id:t,held:r}of n.held)e.set(t,r);this.refusedHolds=e}if(!n.ok){this.claim={status:`idle`,failed:!0};return}let r=await u();if(t!==this.claimToken)return;let i=n.currency??(r===!1?null:r.player.currency??null),a=i===null||n.currency===null?i:{soft:i.soft-n.credited.soft,hard:i.hard-n.credited.hard};this.claim={status:`claimed`,from:a,to:i},this.countBalance(),r!==!1&&this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:{currency:i,rewards:r.player.rewards??[]},bubbles:!0,composed:!0}))}countBalance(){if(this.clearClaimTimers(),s()){this.balanceCount=1;return}this.balanceCount=0;let e=Math.max(2,Math.round(Y/30));for(let t=1;t<=e;t++)this.claimTimers.push(setTimeout(()=>this.balanceCount=he(t/e),J+Y*t/e))}renderXpCard(e,n,r,i){return t`<div
      class="w-[calc(50%-0.25rem)] min-w-0 sm:w-[calc(25%-0.375rem)] ${this.slotClass(i.shown)}"
      data-xp-slot-hidden=${i.shown?E:`true`}
    >
      <div
        data-xp-card
        title=${e}
        class="xp-shine h-full rounded-xl border bg-white/5 px-2 py-2.5 text-center ${r}"
        style=${i.style??E}
      >
        <div
          data-xp-line=${i.line??E}
          class="truncate text-[10px] font-bold uppercase tracking-wider text-blue-200/55"
        >
          ${e}
        </div>
        <div
          data-xp-card-value
          class="mt-1 truncate text-lg font-black leading-none tabular-nums"
        >
          ${n}
        </div>
      </div>
    </div>`}renderBonuses(e){let r=v(e.breakdown);if(r.length===0)return E;let i=this.reveal;return this.collapsible(i===null||i.multipliersShown>0,t`<div
        data-xp-bonuses
        class="mt-1 flex min-h-5 flex-wrap items-center justify-center gap-x-5"
      >
        ${r.map((e,r)=>{let a=i===null||r<i.multipliersShown,o=this.accentOf(e);return t`<span
            data-xp-multiplier=${e.key}
            data-xp-tier=${e.key===`subscriber`?h(e.permille)?.tier??E:E}
            data-xp-slot-hidden=${a?E:`true`}
            style=${o===null?E:`--accent-a: ${o[0]}; --accent-b: ${o[1]}`}
            class="inline-block text-sm font-bold uppercase italic tracking-wide ${e.permille>1e3?`xp-bonus-line`:`text-sky-300`} ${this.slideSlotClass(a)}"
            >${n(e.key,e.permille)}</span
          >`})}
      </div>`)}renderBreakdown(e){let n=w(e.breakdown);if(n.length===0)return t``;let r=this.reveal,i=r?.lineValues??Q(e),a=r?.applying??null;return t`<div
      data-xp-breakdown
      class="mt-3 flex flex-wrap justify-center gap-2"
    >
      ${n.map((e,t)=>{let o=r===null||t<r.linesShown,s=i[t]>e.amount?`xp-card-boosted`:i[t]<e.amount?`xp-card-cut`:``,c=a!==null&&o,u=c?`xp-card-wipe ${a===`cut`?`xp-wipe-cut`:``}`:``,f=c?`--wipe-delay: ${Math.round(K(t,n.length)*W)}ms; --wipe-ms: ${Math.round(G*W)}ms`:void 0;return this.renderXpCard(b(d[e.key]),b(`progression.xp_total`,{xp:l(i[t])}),`text-yellow-300 border-yellow-400/20 ${s} ${u}`,{line:e.key,shown:o,style:f})})}
    </div>`}render(){let e=this.view;switch(e.kind){case`hidden`:return E;case`signed_out`:return this.renderNote(`progression.sign_in_to_earn`,`signed_out`);case`awaiting_end`:return this.renderNote(`progression.awaiting_end`,`awaiting_end`);case`provisional`:return e.provisional.response.eligible?this.renderFull(e.provisional.response):this.renderIneligible(e.provisional.response.reason,`provisional_ineligible`);case`calculating`:return this.renderCalculating();case`result`:return e.data.eligible?this.renderFull(e.data):this.renderIneligible(e.data.reason,`ineligible`)}}};p([m({attribute:!1})],$.prototype,`view`,void 0),p([m({attribute:!1})],$.prototype,`onScreen`,void 0),p([m({attribute:!1})],$.prototype,`gameType`,void 0),p([k()],$.prototype,`reveal`,void 0),p([k()],$.prototype,`barAnimate`,void 0),p([k()],$.prototype,`barDurationMs`,void 0),p([k()],$.prototype,`claim`,void 0),p([k()],$.prototype,`claimPressed`,void 0),p([k()],$.prototype,`balanceCount`,void 0),p([k()],$.prototype,`catalog`,void 0),$=p([D(`game-xp-panel`)],$);export{$ as GameXpPanel};