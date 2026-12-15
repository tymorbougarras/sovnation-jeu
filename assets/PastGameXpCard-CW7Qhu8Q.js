import{Co as e,Do as t,G as n,K as r,Oo as i,So as a,To as o,Z as s,at as c,dt as l,et as u,it as d,lt as f,ms as p,q as m,st as h,tt as g,vo as _,xo as v}from"./index-tn6Ekkl2.js";var y=[`#bef264`,`#bef264`],b=30,x=class extends e{constructor(...e){super(...e),this.view={kind:`hidden`},this.gameType=null}createRenderRoot(){return this}frame(e,t){return i`<section
      data-past-xp
      data-past-xp-state=${t}
      class="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-4 py-3.5 text-left text-white sm:px-[18px]"
      aria-live="polite"
    >
      ${e}
    </section>`}heading(e=``){return i`<div
      class="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200/55 ${e}"
    >
      ${p(`progression.xp_heading`)}
    </div>`}renderNote(e,t,n,r){return this.frame(i`<div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        ${this.heading(`flex-none`)}
        <div
          class="flex min-w-0 flex-[1_1_240px] items-center gap-2 text-sm ${r}"
        >
          ${e}
          <span data-past-xp-note>${t}</span>
        </div>
      </div>`,n)}renderCalculating(){return this.renderNote(i`<span
        class="size-4 flex-none animate-spin rounded-full border-2 border-white/30 border-t-white/85"
        aria-hidden="true"
      ></span>`,p(`progression.calculating`),`calculating`,`text-white/70`)}circledIcon(e){return i`<svg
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
    </svg>`}signed(e){return p(e<0?`progression.xp_minus`:`progression.xp_plus`,{xp:n(Math.abs(e))})}badge(e,t,n=!1){return i`<level-badge
      class="inline-block align-middle"
      .level=${e}
      .prestige=${t}
      .legend=${n}
      .size=${b}
    ></level-badge>`}renderLevel(e){let{before:t,after:n}=e,r=d(e);if(r.length===0)return i`<div
        data-past-xp-level=${n.level}
        class="flex flex-none items-center gap-2"
      >
        ${this.badge(n.level,n.prestige,n.legend)}
        <div class="leading-tight">
          <div class="text-[15px] font-extrabold">
            ${n.legend?p(`progression.legend`):p(`progression.level`,{level:n.level})}
          </div>
          <div class="text-xs tabular-nums text-white/55">
            ${m(n.xpInLevel,n.xpForNext)}
          </div>
        </div>
      </div>`;let a=r[r.length-1],s=h(e),c=r.some(e=>g(e.level));return i`<div
      data-past-xp-levelup=${a.level}
      class="flex flex-none flex-wrap items-center gap-2"
    >
      ${this.badge(t.level,t.prestige)}
      <span class="text-base font-bold text-white/45" aria-hidden="true"
        >→</span
      >
      <span
        data-past-xp-new-badge
        class="inline-grid place-items-center rounded-full ${c?`shadow-[0_0_14px_rgba(250,204,21,0.55)]`:``}"
      >
        ${this.badge(a.level,a.prestige,s&&a.level>=100)}
      </span>
      <span class="ml-1 text-[15px] font-extrabold tabular-nums">
        ${p(`progression.level_change`,{from:t.level,to:a.level})}
      </span>
      ${c?i`<span
              data-past-xp-milestone
              class="ml-1 rounded-full border border-yellow-400/45 bg-yellow-400/10 px-2 py-[3px] text-[10px] font-extrabold uppercase tracking-[0.14em] text-yellow-300"
            >
              ${p(`progression.milestone_chip`)}
            </span>`:o}
    </div>`}renderMultipliers(e){return i`${c(e.breakdown).map(e=>{let t=e.permille<1e3,n=e.key===`subscriber`?f(e.permille)?.colors??y:y;return i`<div
        data-past-xp-multiplier=${e.key}
        data-xp-tier=${e.key===`subscriber`?f(e.permille)?.tier??o:o}
        class="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13px] leading-relaxed"
      >
        <span
          class="font-extrabold uppercase italic tracking-[0.04em] ${t?`text-sky-300`:`bg-clip-text text-transparent`}"
          style=${t?o:`background-image: linear-gradient(90deg, ${n[0]}, ${n[1]})`}
          >${r(e.key,e.permille)}</span
        >
        ${e.amount===null?o:i`<span
                data-past-xp-multiplier-amount
                class="font-extrabold tabular-nums ${t?`text-sky-300`:``}"
                style=${t?o:`color: ${n[1]}`}
                >${this.signed(e.amount)}</span
              >`}
      </div>`})}`}renderResult(e){let t=l(e.breakdown);return this.frame(i`
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <div class="min-w-0 flex-auto">
            ${this.heading()}
            <div
              data-past-xp-total
              class="mt-0.5 text-2xl font-black leading-tight tabular-nums text-yellow-300 [text-shadow:0_0_10px_rgba(250,204,21,0.35)]"
            >
              ${p(`progression.xp_total`,{xp:n(e.breakdown.total)})}
            </div>
          </div>
          ${this.renderLevel(e)}
        </div>
        ${t.length>0?i`<div
                data-past-xp-lines
                class="mt-3 grid grid-cols-1 gap-x-7 gap-y-1 border-t border-white/[0.08] pt-2.5 sm:grid-cols-3"
              >
                ${t.map(e=>i`<div
                      data-past-xp-line=${e.key}
                      class="flex justify-between gap-3 text-[13px] leading-relaxed"
                    >
                      <span class="min-w-0 text-white/70"
                        >${p(s[e.key])}</span
                      >
                      <span class="font-bold tabular-nums text-yellow-300"
                        >${this.signed(e.amount)}</span
                      >
                    </div>`)}
              </div>`:o}
        ${this.renderMultipliers(e)}
        ${e.breakdown.leftEarly?i`<p
                data-past-xp-left-early
                class="m-0 mt-2 text-xs text-amber-300"
              >
                ${p(`progression.left_early`)}
              </p>`:o}
      `,`result`)}render(){let e=this.view;switch(e.kind){case`hidden`:return o;case`calculating`:return this.renderCalculating();case`result`:return e.data.eligible?this.renderResult(e.data):e.data.reason===`before_progression`?this.renderNote(this.circledIcon(`dash`),p(u(e.data.reason)),`before_levels`,`text-white/55`):this.renderNote(this.circledIcon(`info`),p(u(e.data.reason,this.gameType)),`ineligible`,`text-white/70`)}}};_([v({attribute:!1})],x.prototype,`view`,void 0),_([v({attribute:!1})],x.prototype,`gameType`,void 0),x=_([a(`past-game-xp-card`)],x);export{x as PastGameXpCard};