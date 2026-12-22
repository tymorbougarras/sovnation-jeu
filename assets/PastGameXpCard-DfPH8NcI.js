import{Fo as e,Ho as t,Io as n,Lo as r,Vo as i,_t as a,dt as o,et as s,ht as c,ks as l,mt as u,nt as d,st as f,tt as p,ut as m,wo as h,xt as g,yt as _,zo as v}from"./index-CGh6BlUe.js";var y=[`#bef264`,`#bef264`],b=30,x=class extends r{constructor(...e){super(...e),this.view={kind:`hidden`},this.gameType=null}createRenderRoot(){return this}frame(e,n){return t`<section
      data-past-xp
      data-past-xp-state=${n}
      class="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-4 py-3.5 text-left text-white sm:px-[18px]"
      aria-live="polite"
    >
      ${e}
    </section>`}heading(e=``){return t`<div
      class="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200/55 ${e}"
    >
      ${l(`progression.xp_heading`)}
    </div>`}renderNote(e,n,r,i){return this.frame(t`<div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        ${this.heading(`flex-none`)}
        <div
          class="flex min-w-0 flex-[1_1_240px] items-center gap-2 text-sm ${i}"
        >
          ${e}
          <span data-past-xp-note>${n}</span>
        </div>
      </div>`,r)}renderCalculating(){return this.renderNote(t`<span
        class="size-4 flex-none animate-spin rounded-full border-2 border-white/30 border-t-white/85"
        aria-hidden="true"
      ></span>`,l(`progression.calculating`),`calculating`,`text-white/70`)}circledIcon(e){return t`<svg
      viewBox="0 0 18 18"
      class="size-[18px] flex-none ${e===`info`?`text-white/40`:`text-white/30`}"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="8" stroke-width="1.5" />
      ${e===`info`?i`<path d="M9 8v5" stroke-width="1.8" stroke-linecap="round" />
            <circle
              cx="9"
              cy="5.3"
              r="1.05"
              fill="currentColor"
              stroke="none"
            />`:i`<path d="M5.5 9h7" stroke-width="1.8" stroke-linecap="round" />`}
    </svg>`}signed(e){return l(e<0?`progression.xp_minus`:`progression.xp_plus`,{xp:s(Math.abs(e))})}badge(e,n,r=!1){return t`<level-badge
      class="inline-block align-middle"
      .level=${e}
      .prestige=${n}
      .legend=${r}
      .size=${b}
    ></level-badge>`}renderLevel(e){let{before:n,after:r}=e,i=u(e);if(i.length===0)return t`<div
        data-past-xp-level=${r.level}
        class="flex flex-none items-center gap-2"
      >
        ${this.badge(r.level,r.prestige,r.legend)}
        <div class="leading-tight">
          <div class="text-[15px] font-extrabold">
            ${r.legend?l(`progression.legend`):l(`progression.level`,{level:r.level})}
          </div>
          <div class="text-xs tabular-nums text-white/55">
            ${d(r.xpInLevel,r.xpForNext)}
          </div>
        </div>
      </div>`;let s=i[i.length-1],c=a(e),f=i.some(e=>o(e.level));return t`<div
      data-past-xp-levelup=${s.level}
      class="flex flex-none flex-wrap items-center gap-2"
    >
      ${this.badge(n.level,n.prestige)}
      <span class="text-base font-bold text-white/45" aria-hidden="true"
        >→</span
      >
      <span
        data-past-xp-new-badge
        class="inline-grid place-items-center rounded-full ${f?`shadow-[0_0_14px_rgba(250,204,21,0.55)]`:``}"
      >
        ${this.badge(s.level,s.prestige,c&&s.level>=100)}
      </span>
      <span class="ml-1 text-[15px] font-extrabold tabular-nums">
        ${l(`progression.level_change`,{from:n.level,to:s.level})}
      </span>
      ${f?t`<span
              data-past-xp-milestone
              class="ml-1 rounded-full border border-yellow-400/45 bg-yellow-400/10 px-2 py-[3px] text-[10px] font-extrabold uppercase tracking-[0.14em] text-yellow-300"
            >
              ${l(`progression.milestone_chip`)}
            </span>`:v}
    </div>`}renderMultipliers(e){return t`${c(e.breakdown).map(e=>{let n=e.permille<1e3,r=e.key===`subscriber`?_(e.permille)?.colors??y:y;return t`<div
        data-past-xp-multiplier=${e.key}
        data-xp-tier=${e.key===`subscriber`?_(e.permille)?.tier??v:v}
        class="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13px] leading-relaxed"
      >
        <span
          class="font-extrabold uppercase italic tracking-[0.04em] ${n?`text-sky-300`:`bg-clip-text text-transparent`}"
          style=${n?v:`background-image: linear-gradient(90deg, ${r[0]}, ${r[1]})`}
          >${p(e.key,e.permille)}</span
        >
        ${e.amount===null?v:t`<span
                data-past-xp-multiplier-amount
                class="font-extrabold tabular-nums ${n?`text-sky-300`:``}"
                style=${n?v:`color: ${r[1]}`}
                >${this.signed(e.amount)}</span
              >`}
      </div>`})}`}renderResult(e){let n=g(e.breakdown);return this.frame(t`
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <div class="min-w-0 flex-auto">
            ${this.heading()}
            <div
              data-past-xp-total
              class="mt-0.5 text-2xl font-black leading-tight tabular-nums text-yellow-300 [text-shadow:0_0_10px_rgba(250,204,21,0.35)]"
            >
              ${l(`progression.xp_total`,{xp:s(e.breakdown.total)})}
            </div>
          </div>
          ${this.renderLevel(e)}
        </div>
        ${n.length>0?t`<div
                data-past-xp-lines
                class="mt-3 grid grid-cols-1 gap-x-7 gap-y-1 border-t border-white/[0.08] pt-2.5 sm:grid-cols-3"
              >
                ${n.map(e=>t`<div
                      data-past-xp-line=${e.key}
                      class="flex justify-between gap-3 text-[13px] leading-relaxed"
                    >
                      <span class="min-w-0 text-white/70"
                        >${l(f[e.key])}</span
                      >
                      <span class="font-bold tabular-nums text-yellow-300"
                        >${this.signed(e.amount)}</span
                      >
                    </div>`)}
              </div>`:v}
        ${this.renderMultipliers(e)}
        ${e.breakdown.leftEarly?t`<p
                data-past-xp-left-early
                class="m-0 mt-2 text-xs text-amber-300"
              >
                ${l(`progression.left_early`)}
              </p>`:v}
      `,`result`)}render(){let e=this.view;switch(e.kind){case`hidden`:return v;case`calculating`:return this.renderCalculating();case`result`:return e.data.eligible?this.renderResult(e.data):e.data.reason===`before_progression`?this.renderNote(this.circledIcon(`dash`),l(m(e.data.reason)),`before_levels`,`text-white/55`):this.renderNote(this.circledIcon(`info`),l(m(e.data.reason,this.gameType)),`ineligible`,`text-white/70`)}}};h([e({attribute:!1})],x.prototype,`view`,void 0),h([e({attribute:!1})],x.prototype,`gameType`,void 0),x=h([n(`past-game-xp-card`)],x);export{x as PastGameXpCard};