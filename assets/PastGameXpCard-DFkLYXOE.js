import{Bo as e,Ho as t,Io as n,Lo as r,Ms as i,Ro as a,St as o,To as s,Uo as c,bt as l,ct as u,dt as d,ft as f,gt as p,ht as m,nt as h,rt as g,tt as _,vt as v}from"./index-BXkuUgMe.js";var y=[`#bef264`,`#bef264`],b=30,x=class extends a{constructor(...e){super(...e),this.view={kind:`hidden`},this.gameType=null}createRenderRoot(){return this}frame(e,t){return c`<section
      data-past-xp
      data-past-xp-state=${t}
      class="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-4 py-3.5 text-left text-white sm:px-[18px]"
      aria-live="polite"
    >
      ${e}
    </section>`}heading(e=``){return c`<div
      class="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200/55 ${e}"
    >
      ${i(`progression.xp_heading`)}
    </div>`}renderNote(e,t,n,r){return this.frame(c`<div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        ${this.heading(`flex-none`)}
        <div
          class="flex min-w-0 flex-[1_1_240px] items-center gap-2 text-sm ${r}"
        >
          ${e}
          <span data-past-xp-note>${t}</span>
        </div>
      </div>`,n)}renderCalculating(){return this.renderNote(c`<span
        class="size-4 flex-none animate-spin rounded-full border-2 border-white/30 border-t-white/85"
        aria-hidden="true"
      ></span>`,i(`progression.calculating`),`calculating`,`text-white/70`)}circledIcon(e){return c`<svg
      viewBox="0 0 18 18"
      class="size-[18px] flex-none ${e===`info`?`text-white/40`:`text-white/30`}"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="8" stroke-width="1.5" />
      ${e===`info`?t`<path d="M9 8v5" stroke-width="1.8" stroke-linecap="round" />
            <circle
              cx="9"
              cy="5.3"
              r="1.05"
              fill="currentColor"
              stroke="none"
            />`:t`<path d="M5.5 9h7" stroke-width="1.8" stroke-linecap="round" />`}
    </svg>`}signed(e){return i(e<0?`progression.xp_minus`:`progression.xp_plus`,{xp:_(Math.abs(e))})}badge(e,t,n=!1){return c`<level-badge
      class="inline-block align-middle"
      .level=${e}
      .prestige=${t}
      .legend=${n}
      .size=${b}
    ></level-badge>`}renderLevel(t){let{before:n,after:r}=t,a=m(t);if(a.length===0)return c`<div
        data-past-xp-level=${r.level}
        class="flex flex-none items-center gap-2"
      >
        ${this.badge(r.level,r.prestige,r.legend)}
        <div class="leading-tight">
          <div class="text-[15px] font-extrabold">
            ${r.legend?i(`progression.legend`):i(`progression.level`,{level:r.level})}
          </div>
          <div class="text-xs tabular-nums text-white/55">
            ${g(r.xpInLevel,r.xpForNext)}
          </div>
        </div>
      </div>`;let o=a[a.length-1],s=v(t),l=a.some(e=>f(e.level));return c`<div
      data-past-xp-levelup=${o.level}
      class="flex flex-none flex-wrap items-center gap-2"
    >
      ${this.badge(n.level,n.prestige)}
      <span class="text-base font-bold text-white/45" aria-hidden="true"
        >→</span
      >
      <span
        data-past-xp-new-badge
        class="inline-grid place-items-center rounded-full ${l?`shadow-[0_0_14px_rgba(250,204,21,0.55)]`:``}"
      >
        ${this.badge(o.level,o.prestige,s&&o.level>=100)}
      </span>
      <span class="ml-1 text-[15px] font-extrabold tabular-nums">
        ${i(`progression.level_change`,{from:n.level,to:o.level})}
      </span>
      ${l?c`<span
              data-past-xp-milestone
              class="ml-1 rounded-full border border-yellow-400/45 bg-yellow-400/10 px-2 py-[3px] text-[10px] font-extrabold uppercase tracking-[0.14em] text-yellow-300"
            >
              ${i(`progression.milestone_chip`)}
            </span>`:e}
    </div>`}renderMultipliers(t){return c`${p(t.breakdown).map(t=>{let n=t.permille<1e3,r=t.key===`subscriber`?l(t.permille)?.colors??y:y;return c`<div
        data-past-xp-multiplier=${t.key}
        data-xp-tier=${t.key===`subscriber`?l(t.permille)?.tier??e:e}
        class="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13px] leading-relaxed"
      >
        <span
          class="font-extrabold uppercase italic tracking-[0.04em] ${n?`text-sky-300`:`bg-clip-text text-transparent`}"
          style=${n?e:`background-image: linear-gradient(90deg, ${r[0]}, ${r[1]})`}
          >${h(t.key,t.permille)}</span
        >
        ${t.amount===null?e:c`<span
                data-past-xp-multiplier-amount
                class="font-extrabold tabular-nums ${n?`text-sky-300`:``}"
                style=${n?e:`color: ${r[1]}`}
                >${this.signed(t.amount)}</span
              >`}
      </div>`})}`}renderResult(t){let n=o(t.breakdown);return this.frame(c`
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <div class="min-w-0 flex-auto">
            ${this.heading()}
            <div
              data-past-xp-total
              class="mt-0.5 text-2xl font-black leading-tight tabular-nums text-yellow-300 [text-shadow:0_0_10px_rgba(250,204,21,0.35)]"
            >
              ${i(`progression.xp_total`,{xp:_(t.breakdown.total)})}
            </div>
          </div>
          ${this.renderLevel(t)}
        </div>
        ${n.length>0?c`<div
                data-past-xp-lines
                class="mt-3 grid grid-cols-1 gap-x-7 gap-y-1 border-t border-white/[0.08] pt-2.5 sm:grid-cols-3"
              >
                ${n.map(e=>c`<div
                      data-past-xp-line=${e.key}
                      class="flex justify-between gap-3 text-[13px] leading-relaxed"
                    >
                      <span class="min-w-0 text-white/70"
                        >${i(u[e.key])}</span
                      >
                      <span class="font-bold tabular-nums text-yellow-300"
                        >${this.signed(e.amount)}</span
                      >
                    </div>`)}
              </div>`:e}
        ${this.renderMultipliers(t)}
        ${t.breakdown.leftEarly?c`<p
                data-past-xp-left-early
                class="m-0 mt-2 text-xs text-amber-300"
              >
                ${i(`progression.left_early`)}
              </p>`:e}
      `,`result`)}render(){let t=this.view;switch(t.kind){case`hidden`:return e;case`calculating`:return this.renderCalculating();case`result`:return t.data.eligible?this.renderResult(t.data):t.data.reason===`before_progression`?this.renderNote(this.circledIcon(`dash`),i(d(t.data.reason)),`before_levels`,`text-white/55`):this.renderNote(this.circledIcon(`info`),i(d(t.data.reason,this.gameType)),`ineligible`,`text-white/70`)}}};s([n({attribute:!1})],x.prototype,`view`,void 0),s([n({attribute:!1})],x.prototype,`gameType`,void 0),x=s([r(`past-game-xp-card`)],x);export{x as PastGameXpCard};