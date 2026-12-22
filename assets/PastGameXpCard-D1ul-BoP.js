import{Bo as e,Co as t,Ds as n,Fo as r,Lo as i,No as a,Po as o,_t as s,dt as c,et as l,ht as u,mt as d,nt as f,st as p,tt as m,ut as h,xt as g,yt as _,zo as v}from"./index-DtSCwv6S.js";var y=[`#bef264`,`#bef264`],b=30,x=class extends r{constructor(...e){super(...e),this.view={kind:`hidden`},this.gameType=null}createRenderRoot(){return this}frame(t,n){return e`<section
      data-past-xp
      data-past-xp-state=${n}
      class="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-4 py-3.5 text-left text-white sm:px-[18px]"
      aria-live="polite"
    >
      ${t}
    </section>`}heading(t=``){return e`<div
      class="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200/55 ${t}"
    >
      ${n(`progression.xp_heading`)}
    </div>`}renderNote(t,n,r,i){return this.frame(e`<div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        ${this.heading(`flex-none`)}
        <div
          class="flex min-w-0 flex-[1_1_240px] items-center gap-2 text-sm ${i}"
        >
          ${t}
          <span data-past-xp-note>${n}</span>
        </div>
      </div>`,r)}renderCalculating(){return this.renderNote(e`<span
        class="size-4 flex-none animate-spin rounded-full border-2 border-white/30 border-t-white/85"
        aria-hidden="true"
      ></span>`,n(`progression.calculating`),`calculating`,`text-white/70`)}circledIcon(t){return e`<svg
      viewBox="0 0 18 18"
      class="size-[18px] flex-none ${t===`info`?`text-white/40`:`text-white/30`}"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="8" stroke-width="1.5" />
      ${t===`info`?v`<path d="M9 8v5" stroke-width="1.8" stroke-linecap="round" />
            <circle
              cx="9"
              cy="5.3"
              r="1.05"
              fill="currentColor"
              stroke="none"
            />`:v`<path d="M5.5 9h7" stroke-width="1.8" stroke-linecap="round" />`}
    </svg>`}signed(e){return n(e<0?`progression.xp_minus`:`progression.xp_plus`,{xp:l(Math.abs(e))})}badge(t,n,r=!1){return e`<level-badge
      class="inline-block align-middle"
      .level=${t}
      .prestige=${n}
      .legend=${r}
      .size=${b}
    ></level-badge>`}renderLevel(t){let{before:r,after:a}=t,o=d(t);if(o.length===0)return e`<div
        data-past-xp-level=${a.level}
        class="flex flex-none items-center gap-2"
      >
        ${this.badge(a.level,a.prestige,a.legend)}
        <div class="leading-tight">
          <div class="text-[15px] font-extrabold">
            ${a.legend?n(`progression.legend`):n(`progression.level`,{level:a.level})}
          </div>
          <div class="text-xs tabular-nums text-white/55">
            ${f(a.xpInLevel,a.xpForNext)}
          </div>
        </div>
      </div>`;let l=o[o.length-1],u=s(t),p=o.some(e=>c(e.level));return e`<div
      data-past-xp-levelup=${l.level}
      class="flex flex-none flex-wrap items-center gap-2"
    >
      ${this.badge(r.level,r.prestige)}
      <span class="text-base font-bold text-white/45" aria-hidden="true"
        >→</span
      >
      <span
        data-past-xp-new-badge
        class="inline-grid place-items-center rounded-full ${p?`shadow-[0_0_14px_rgba(250,204,21,0.55)]`:``}"
      >
        ${this.badge(l.level,l.prestige,u&&l.level>=100)}
      </span>
      <span class="ml-1 text-[15px] font-extrabold tabular-nums">
        ${n(`progression.level_change`,{from:r.level,to:l.level})}
      </span>
      ${p?e`<span
              data-past-xp-milestone
              class="ml-1 rounded-full border border-yellow-400/45 bg-yellow-400/10 px-2 py-[3px] text-[10px] font-extrabold uppercase tracking-[0.14em] text-yellow-300"
            >
              ${n(`progression.milestone_chip`)}
            </span>`:i}
    </div>`}renderMultipliers(t){return e`${u(t.breakdown).map(t=>{let n=t.permille<1e3,r=t.key===`subscriber`?_(t.permille)?.colors??y:y;return e`<div
        data-past-xp-multiplier=${t.key}
        data-xp-tier=${t.key===`subscriber`?_(t.permille)?.tier??i:i}
        class="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13px] leading-relaxed"
      >
        <span
          class="font-extrabold uppercase italic tracking-[0.04em] ${n?`text-sky-300`:`bg-clip-text text-transparent`}"
          style=${n?i:`background-image: linear-gradient(90deg, ${r[0]}, ${r[1]})`}
          >${m(t.key,t.permille)}</span
        >
        ${t.amount===null?i:e`<span
                data-past-xp-multiplier-amount
                class="font-extrabold tabular-nums ${n?`text-sky-300`:``}"
                style=${n?i:`color: ${r[1]}`}
                >${this.signed(t.amount)}</span
              >`}
      </div>`})}`}renderResult(t){let r=g(t.breakdown);return this.frame(e`
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <div class="min-w-0 flex-auto">
            ${this.heading()}
            <div
              data-past-xp-total
              class="mt-0.5 text-2xl font-black leading-tight tabular-nums text-yellow-300 [text-shadow:0_0_10px_rgba(250,204,21,0.35)]"
            >
              ${n(`progression.xp_total`,{xp:l(t.breakdown.total)})}
            </div>
          </div>
          ${this.renderLevel(t)}
        </div>
        ${r.length>0?e`<div
                data-past-xp-lines
                class="mt-3 grid grid-cols-1 gap-x-7 gap-y-1 border-t border-white/[0.08] pt-2.5 sm:grid-cols-3"
              >
                ${r.map(t=>e`<div
                      data-past-xp-line=${t.key}
                      class="flex justify-between gap-3 text-[13px] leading-relaxed"
                    >
                      <span class="min-w-0 text-white/70"
                        >${n(p[t.key])}</span
                      >
                      <span class="font-bold tabular-nums text-yellow-300"
                        >${this.signed(t.amount)}</span
                      >
                    </div>`)}
              </div>`:i}
        ${this.renderMultipliers(t)}
        ${t.breakdown.leftEarly?e`<p
                data-past-xp-left-early
                class="m-0 mt-2 text-xs text-amber-300"
              >
                ${n(`progression.left_early`)}
              </p>`:i}
      `,`result`)}render(){let e=this.view;switch(e.kind){case`hidden`:return i;case`calculating`:return this.renderCalculating();case`result`:return e.data.eligible?this.renderResult(e.data):e.data.reason===`before_progression`?this.renderNote(this.circledIcon(`dash`),n(h(e.data.reason)),`before_levels`,`text-white/55`):this.renderNote(this.circledIcon(`info`),n(h(e.data.reason,this.gameType)),`ineligible`,`text-white/70`)}}};t([a({attribute:!1})],x.prototype,`view`,void 0),t([a({attribute:!1})],x.prototype,`gameType`,void 0),x=t([o(`past-game-xp-card`)],x);export{x as PastGameXpCard};