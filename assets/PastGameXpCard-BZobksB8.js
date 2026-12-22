import{Es as e,Io as t,Mo as n,No as r,Po as i,Ro as a,_t as o,dt as s,ht as c,ko as l,mt as u,nt as d,rt as f,st as p,tt as m,ut as h,xt as g,yt as _,zo as v}from"./index-Bu1ed0zT.js";var y=[`#bef264`,`#bef264`],b=30,x=class extends i{constructor(...e){super(...e),this.view={kind:`hidden`},this.gameType=null}createRenderRoot(){return this}frame(e,t){return v`<section
      data-past-xp
      data-past-xp-state=${t}
      class="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-4 py-3.5 text-left text-white sm:px-[18px]"
      aria-live="polite"
    >
      ${e}
    </section>`}heading(t=``){return v`<div
      class="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200/55 ${t}"
    >
      ${e(`progression.xp_heading`)}
    </div>`}renderNote(e,t,n,r){return this.frame(v`<div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        ${this.heading(`flex-none`)}
        <div
          class="flex min-w-0 flex-[1_1_240px] items-center gap-2 text-sm ${r}"
        >
          ${e}
          <span data-past-xp-note>${t}</span>
        </div>
      </div>`,n)}renderCalculating(){return this.renderNote(v`<span
        class="size-4 flex-none animate-spin rounded-full border-2 border-white/30 border-t-white/85"
        aria-hidden="true"
      ></span>`,e(`progression.calculating`),`calculating`,`text-white/70`)}circledIcon(e){return v`<svg
      viewBox="0 0 18 18"
      class="size-[18px] flex-none ${e===`info`?`text-white/40`:`text-white/30`}"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="8" stroke-width="1.5" />
      ${e===`info`?a`<path d="M9 8v5" stroke-width="1.8" stroke-linecap="round" />
            <circle
              cx="9"
              cy="5.3"
              r="1.05"
              fill="currentColor"
              stroke="none"
            />`:a`<path d="M5.5 9h7" stroke-width="1.8" stroke-linecap="round" />`}
    </svg>`}signed(t){return e(t<0?`progression.xp_minus`:`progression.xp_plus`,{xp:m(Math.abs(t))})}badge(e,t,n=!1){return v`<level-badge
      class="inline-block align-middle"
      .level=${e}
      .prestige=${t}
      .legend=${n}
      .size=${b}
    ></level-badge>`}renderLevel(n){let{before:r,after:i}=n,a=u(n);if(a.length===0)return v`<div
        data-past-xp-level=${i.level}
        class="flex flex-none items-center gap-2"
      >
        ${this.badge(i.level,i.prestige,i.legend)}
        <div class="leading-tight">
          <div class="text-[15px] font-extrabold">
            ${i.legend?e(`progression.legend`):e(`progression.level`,{level:i.level})}
          </div>
          <div class="text-xs tabular-nums text-white/55">
            ${f(i.xpInLevel,i.xpForNext)}
          </div>
        </div>
      </div>`;let c=a[a.length-1],l=o(n),d=a.some(e=>s(e.level));return v`<div
      data-past-xp-levelup=${c.level}
      class="flex flex-none flex-wrap items-center gap-2"
    >
      ${this.badge(r.level,r.prestige)}
      <span class="text-base font-bold text-white/45" aria-hidden="true"
        >→</span
      >
      <span
        data-past-xp-new-badge
        class="inline-grid place-items-center rounded-full ${d?`shadow-[0_0_14px_rgba(250,204,21,0.55)]`:``}"
      >
        ${this.badge(c.level,c.prestige,l&&c.level>=100)}
      </span>
      <span class="ml-1 text-[15px] font-extrabold tabular-nums">
        ${e(`progression.level_change`,{from:r.level,to:c.level})}
      </span>
      ${d?v`<span
              data-past-xp-milestone
              class="ml-1 rounded-full border border-yellow-400/45 bg-yellow-400/10 px-2 py-[3px] text-[10px] font-extrabold uppercase tracking-[0.14em] text-yellow-300"
            >
              ${e(`progression.milestone_chip`)}
            </span>`:t}
    </div>`}renderMultipliers(e){return v`${c(e.breakdown).map(e=>{let n=e.permille<1e3,r=e.key===`subscriber`?_(e.permille)?.colors??y:y;return v`<div
        data-past-xp-multiplier=${e.key}
        data-xp-tier=${e.key===`subscriber`?_(e.permille)?.tier??t:t}
        class="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13px] leading-relaxed"
      >
        <span
          class="font-extrabold uppercase italic tracking-[0.04em] ${n?`text-sky-300`:`bg-clip-text text-transparent`}"
          style=${n?t:`background-image: linear-gradient(90deg, ${r[0]}, ${r[1]})`}
          >${d(e.key,e.permille)}</span
        >
        ${e.amount===null?t:v`<span
                data-past-xp-multiplier-amount
                class="font-extrabold tabular-nums ${n?`text-sky-300`:``}"
                style=${n?t:`color: ${r[1]}`}
                >${this.signed(e.amount)}</span
              >`}
      </div>`})}`}renderResult(n){let r=g(n.breakdown);return this.frame(v`
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <div class="min-w-0 flex-auto">
            ${this.heading()}
            <div
              data-past-xp-total
              class="mt-0.5 text-2xl font-black leading-tight tabular-nums text-yellow-300 [text-shadow:0_0_10px_rgba(250,204,21,0.35)]"
            >
              ${e(`progression.xp_total`,{xp:m(n.breakdown.total)})}
            </div>
          </div>
          ${this.renderLevel(n)}
        </div>
        ${r.length>0?v`<div
                data-past-xp-lines
                class="mt-3 grid grid-cols-1 gap-x-7 gap-y-1 border-t border-white/[0.08] pt-2.5 sm:grid-cols-3"
              >
                ${r.map(t=>v`<div
                      data-past-xp-line=${t.key}
                      class="flex justify-between gap-3 text-[13px] leading-relaxed"
                    >
                      <span class="min-w-0 text-white/70"
                        >${e(p[t.key])}</span
                      >
                      <span class="font-bold tabular-nums text-yellow-300"
                        >${this.signed(t.amount)}</span
                      >
                    </div>`)}
              </div>`:t}
        ${this.renderMultipliers(n)}
        ${n.breakdown.leftEarly?v`<p
                data-past-xp-left-early
                class="m-0 mt-2 text-xs text-amber-300"
              >
                ${e(`progression.left_early`)}
              </p>`:t}
      `,`result`)}render(){let n=this.view;switch(n.kind){case`hidden`:return t;case`calculating`:return this.renderCalculating();case`result`:return n.data.eligible?this.renderResult(n.data):n.data.reason===`before_progression`?this.renderNote(this.circledIcon(`dash`),e(h(n.data.reason)),`before_levels`,`text-white/55`):this.renderNote(this.circledIcon(`info`),e(h(n.data.reason,this.gameType)),`ineligible`,`text-white/70`)}}};l([n({attribute:!1})],x.prototype,`view`,void 0),l([n({attribute:!1})],x.prototype,`gameType`,void 0),x=l([r(`past-game-xp-card`)],x);export{x as PastGameXpCard};