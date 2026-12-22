import{Bo as e,Co as t,Fo as n,Hl as r,Il as i,Io as a,Ll as o,Lo as s,Ms as c,Pi as l,Qi as u,Ro as d,To as f,Ul as p,Uo as m,Zi as h,fc as g,la as _,ol as v,pc as y,sl as b,wo as x,zl as S,zs as C}from"./index-BXkuUgMe.js";import"./PlutoniumIcon-1Cv-eeQ9.js";import{t as w}from"./ProfileMenuModal-BMZ-Y_SI.js";var T=[`free_play.full_game`,`free_play.ranked`,`free_play.custom_lobbies`,`free_play.account`];function E(e,t=!1){let n=[...T,...t?[`free_play.licence_public_lobbies`,`free_play.licence_verified_name`]:[],...b()?[`free_play.ad_free_steam`]:[]];return m`
    <div class="flex flex-col gap-1.5">
      <div class="text-[10px] uppercase tracking-wider text-white/50">
        ${c(e)}
      </div>
      <ul class="flex flex-col gap-1 text-sm text-white/70">
        ${n.map(e=>m`
            <li class="flex gap-2 leading-snug">
              <span class="text-emerald-400 shrink-0" aria-hidden="true"
                >✓</span
              >
              <span>${c(e)}</span>
            </li>
          `)}
      </ul>
    </div>
  `}var D=new Set([`canceled`,`expired`,`incomplete`,`incomplete_expired`,`past_due`,`paused`,`unpaid`]),O=class extends d{constructor(...e){super(...e),this.cosmetic=null,this.steamLicence=!1,this.stacked=null,this.handleManage=async()=>{let e=await y();if(e===!1){await t(c(`account_modal.subscription_portal_failed`));return}window.open(e,`_blank`,`noopener,noreferrer`)},this.handleChangeTier=()=>{this.dispatchEvent(new CustomEvent(`request-close`,{bubbles:!0,composed:!0})),window.location.hash=`modal=store&tab=subscriptions&from=subscription`},this.handleCancel=async()=>{if(await x(this.isSteam()?this.steamText(`account_modal.cancel_subscription_confirm_steam`,`account_modal.cancel_subscription_confirm_steam_no_date`):c(`account_modal.cancel_subscription_confirm`),{heading:c(`account_modal.cancel_subscription`)})){if(!await C()){await t(c(`account_modal.cancel_subscription_failed`));return}await t(this.isSteam()?this.steamText(`account_modal.cancel_subscription_success_steam`,`account_modal.cancel_subscription_success_steam_no_date`):c(`account_modal.cancel_subscription_success`)),g(),this.reloadPage()}},this.reloadPage=()=>{window.location.reload()}}createRenderRoot(){return this}steamText(e,t){let n=this.periodEnd();return n?c(e,{date:n}):c(t)}periodEnd(){return this.sub.currentPeriodEnd?this.sub.currentPeriodEnd.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`}):null}isGranted(){return o(this.sub)}isSteam(){return this.sub.provider===`steam`}renderStatusPill(){let e=`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border`;if(this.sub.cancelAtPeriodEnd)return m`<span
        class="${e} bg-amber-500/10 border-amber-500/30 text-amber-300"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        ${c(`account_modal.sub_status_canceling`)}
      </span>`;let t=!D.has(this.sub.status),n=c(`account_modal.sub_status_${this.sub.status}`),r=n.startsWith(`account_modal.sub_status_`)?this.sub.status:n;return m`<span
      class="${e} ${t?`bg-green-500/10 border-green-500/30 text-green-300`:`bg-white/5 border-white/15 text-white/60`}"
    >
      <span
        class="w-1.5 h-1.5 rounded-full ${t?`bg-green-400`:`bg-white/40`}"
      ></span>
      ${r}
    </span>`}renderPeriodLine(t){let n=this.periodEnd();if(!n)return e;if(this.isGranted())return this.renderDateLine(c(`account_modal.sub_granted_perks_end_on`,{tier:t,date:n}),!1);if(!this.sub.cancelAtPeriodEnd){let e=this.pushedLine(n);if(e!==null)return this.renderDateLine(e,!1)}let r=this.sub.cancelAtPeriodEnd?`account_modal.sub_status_canceling_on`:`account_modal.sub_renews_on`;return this.renderDateLine(c(r,{date:n}),this.sub.cancelAtPeriodEnd)}pushedLine(e){switch(p(this.sub)){case`dlc`:return c(`account_modal.sub_next_payment_pushed_dlc`,{date:e});case`base`:return c(`account_modal.sub_next_payment_pushed_base`,{date:e});case`gift`:return c(`account_modal.sub_next_payment_pushed_gift`,{date:e});case null:return null}}renderDateLine(e,t){return m`<div
      class="flex items-center gap-2 text-sm ${t?`text-amber-200/80`:`text-white/50`}"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="w-4 h-4 shrink-0"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="3" x2="8" y2="7" />
        <line x1="16" y1="3" x2="16" y2="7" />
      </svg>
      <span>${e}</span>
    </div>`}renderPerk(e,t){return m`
      <div
        class="flex items-center gap-3 rounded-lg bg-white/5 border border-white/10 px-3 py-2.5"
      >
        <plutonium-icon .size=${24}></plutonium-icon>
        <div class="flex flex-col min-w-0">
          <span class="text-sm font-bold text-white leading-tight"
            >${e.toLocaleString()}</span
          >
          <span
            class="text-[10px] uppercase tracking-wider text-white/50 leading-tight"
            >${c(t)}</span
          >
        </div>
      </div>
    `}renderManageOnWeb(){return m`
      <p class="text-[11px] text-center text-white/40 leading-snug">
        ${c(`account_modal.manage_subscription_on_web`)}
      </p>
    `}renderGrantedNote(e){return S(this.sub)?m`
      <div class="flex flex-col gap-3">
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${c(`account_modal.sub_granted_from_purchase`,{tier:e})}
        </p>
        ${E(`free_play.after_grant_heading`,this.steamLicence)}
      </div>
    `:m`
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${c(`account_modal.sub_granted_indefinite`)}
        </p>
      `}renderSteamActions(){let t=m`<o-button
      class="flex-1 min-w-[8rem]"
      variant="secondary"
      width="block"
      size="md"
      translationKey="account_modal.manage_subscription"
      @click=${this.handleManage}
    ></o-button>`;return this.sub.cancelAtPeriodEnd?m`<div class="flex flex-col gap-2">
        ${t}
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${this.steamText(`account_modal.manage_subscription_on_steam_ending`,`account_modal.manage_subscription_on_steam_ending_no_date`)}
        </p>
      </div>`:m`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          ${e}
          ${t}
        </div>
        ${m`<p
      class="text-[11px] text-center text-white/40 leading-snug"
    >
      ${c(`account_modal.manage_subscription_on_steam_no_tier_change`)}
    </p>`}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${c(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}billingHidden(){return!this.isGranted()&&_()}renderActions(t){if(this.isGranted())return this.renderGrantedNote(t);if(this.isSteam())return this.renderSteamActions();let n=v();return this.sub.status===`past_due`?m`
        <div class="flex flex-col gap-2">
          <p class="text-sm text-amber-200/80 leading-snug">
            ${c(`account_modal.sub_past_due_note`,{tier:t})}
          </p>
          ${n?this.renderManageOnWeb():m`<o-button
                  variant="primary"
                  width="block"
                  size="md"
                  translationKey="store.manage_billing"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
      `:this.sub.cancelAtPeriodEnd?n?this.renderManageOnWeb():m`
        <o-button
          variant="primary"
          width="block"
          size="md"
          translationKey="account_modal.reactivate_subscription"
          @click=${this.handleManage}
        ></o-button>
      `:m`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          <o-button
            class="flex-1 min-w-[8rem]"
            variant="primary"
            width="block"
            size="md"
            translationKey="account_modal.change_tier"
            @click=${this.handleChangeTier}
          ></o-button>
          ${n?e:m`<o-button
                  class="flex-1 min-w-[8rem]"
                  variant="secondary"
                  width="block"
                  size="md"
                  translationKey="account_modal.manage_subscription"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
        ${n?this.renderManageOnWeb():e}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${c(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}paidSummary(e){let t=this.periodEnd();if(t===null||this.sub.cancelAtPeriodEnd||D.has(this.sub.status)||p(this.sub)!==null)return null;let n=_()?void 0:this.cosmetic?.product?.price;return[e,c(`account_modal.sub_next_payment`,{date:t}),...n?[c(`account_modal.sub_price_monthly`,{price:n})]:[]].join(` · `)}giftSummary(e){let t=this.periodEnd(),n=this.cosmetic?.dailyHardCurrency??0;return[S(this.sub)?c(`account_modal.sub_gift_from_steam`,{tier:e}):c(`account_modal.sub_gift_free`,{tier:e}),...t?[c(`account_modal.sub_gift_ends`,{date:t})]:[],...n>0?[c(`account_modal.sub_gift_daily`,{amount:n.toLocaleString()})]:[]].join(` · `)}renderStacked(t){let n=this.stacked===`paid`?this.paidSummary(t):this.giftSummary(t);return m`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <div class="text-base font-bold text-white leading-snug min-w-0">
            ${n??t}
          </div>
          ${this.renderStatusPill()}
        </div>
        ${n===null?this.renderPeriodLine(t):e}
        ${this.stacked===`paid`&&!this.billingHidden()?m`<div class="border-t border-white/10 pt-4">
                ${this.renderActions(t)}
              </div>`:e}
      </div>
    `}render(){let{sub:t,cosmetic:n}=this,r=u(`subscriptions`,n?.name??t.tier);return this.stacked===null?m`
      <div class="flex flex-col gap-4">
        <div
          class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
        >
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex flex-col gap-1 min-w-0">
              <div class="text-xl font-bold text-white leading-tight">
                ${r}
              </div>
              ${n?.product?.price&&!_()?m`<div class="text-sm text-white/50">
                      ${c(`account_modal.sub_price_monthly`,{price:n.product.price})}
                    </div>`:``}
            </div>
            ${this.renderStatusPill()}
          </div>

          ${n?.description?m`<p class="text-sm text-white/70 leading-relaxed">
                  ${n.description}
                </p>`:``}
          ${n?m`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${this.renderPerk(n.hardCurrencySignupBonus,`cosmetics.per_month`)}
                  ${this.renderPerk(n.dailyHardCurrency,`cosmetics.per_day`)}
                </div>`:``}
          ${this.renderPeriodLine(r)}
          ${this.billingHidden()?e:m`<div class="border-t border-white/10 pt-4">
                  ${this.renderActions(r)}
                </div>`}
        </div>
      </div>
    `:this.renderStacked(r)}};f([a({type:Object})],O.prototype,`sub`,void 0),f([a({type:Object})],O.prototype,`cosmetic`,void 0),f([a({type:Boolean})],O.prototype,`steamLicence`,void 0),f([a({type:String})],O.prototype,`stacked`,void 0),O=f([s(`subscription-panel`)],O);var k=class extends w{constructor(...e){super(...e),this.routerName=`subscription`,this.titleKey=`subscription_modal.title`,this.cosmetics=null}renderSignedIn(t){let n=t.player.pastDueSubscription,a=r(t.player)??(n?{tier:n.tier,status:`past_due`,currentPeriodEnd:null,cancelAtPeriodEnd:!1,provider:`stripe`}:null),o=i(t.player);if(!a&&!o)return m`
        <div class="p-6">
          <div
            class="bg-white/5 rounded-xl border border-white/10 p-8 text-center flex flex-col items-center gap-4"
          >
            <p class="text-white/60 text-sm">
              ${c(`subscription_modal.none`)}
            </p>
            <div class="w-full text-left rounded-lg bg-white/5 px-4 py-3">
              ${t.steamLicence?E(`free_play.licence_heading`,!0):E(`free_play.free_heading`)}
            </div>
            ${_()?e:m`<o-button
                    variant="primary"
                    size="md"
                    translationKey="subscription_modal.browse"
                    @click=${()=>{this.close(),window.location.hash=`modal=store&tab=subscriptions&from=subscription`}}
                  ></o-button>`}
          </div>
        </div>
      `;let s=a!==null&&o!==null,l=(e,n)=>m`
      <subscription-panel
        .sub=${e}
        .cosmetic=${h(this.cosmetics,e.tier)}
        .steamLicence=${t.steamLicence}
        .stacked=${s?n:null}
        @request-close=${()=>this.close()}
      ></subscription-panel>
    `;return m`
      <div class="custom-scrollbar mr-1">
        <div class="p-6 flex flex-col gap-4">
          ${a?l(a,`paid`):``} ${o?l(o,`gift`):``}
        </div>
      </div>
    `}onOpenExtra(){l().then(e=>{this.cosmetics=e})}};f([n()],k.prototype,`cosmetics`,void 0),k=f([s(`subscription-modal`)],k);export{k as SubscriptionModal};