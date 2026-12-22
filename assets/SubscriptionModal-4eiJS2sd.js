import{Al as e,Bo as t,Co as n,Ds as r,Fo as i,Il as a,Ll as o,Lo as s,Mi as c,Mo as l,Nl as u,No as d,Ns as f,Po as p,So as m,Xi as h,Yi as g,el as _,jl as v,oc as y,sa as b,sc as x,tl as S,xo as C}from"./index-DtSCwv6S.js";import"./PlutoniumIcon-B9ywxDGk.js";import{t as w}from"./ProfileMenuModal-BpTMC-QD.js";var T=[`free_play.full_game`,`free_play.ranked`,`free_play.custom_lobbies`,`free_play.account`];function E(e,n=!1){let i=[...T,...n?[`free_play.licence_public_lobbies`,`free_play.licence_verified_name`]:[],...S()?[`free_play.ad_free_steam`]:[]];return t`
    <div class="flex flex-col gap-1.5">
      <div class="text-[10px] uppercase tracking-wider text-white/50">
        ${r(e)}
      </div>
      <ul class="flex flex-col gap-1 text-sm text-white/70">
        ${i.map(e=>t`
            <li class="flex gap-2 leading-snug">
              <span class="text-emerald-400 shrink-0" aria-hidden="true"
                >✓</span
              >
              <span>${r(e)}</span>
            </li>
          `)}
      </ul>
    </div>
  `}var D=new Set([`canceled`,`expired`,`incomplete`,`incomplete_expired`,`past_due`,`paused`,`unpaid`]),O=class extends i{constructor(...e){super(...e),this.cosmetic=null,this.steamLicence=!1,this.stacked=null,this.handleManage=async()=>{let e=await x();if(e===!1){await C(r(`account_modal.subscription_portal_failed`));return}window.open(e,`_blank`,`noopener,noreferrer`)},this.handleChangeTier=()=>{this.dispatchEvent(new CustomEvent(`request-close`,{bubbles:!0,composed:!0})),window.location.hash=`modal=store&tab=subscriptions&from=subscription`},this.handleCancel=async()=>{if(await m(this.isSteam()?this.steamText(`account_modal.cancel_subscription_confirm_steam`,`account_modal.cancel_subscription_confirm_steam_no_date`):r(`account_modal.cancel_subscription_confirm`),{heading:r(`account_modal.cancel_subscription`)})){if(!await f()){await C(r(`account_modal.cancel_subscription_failed`));return}await C(this.isSteam()?this.steamText(`account_modal.cancel_subscription_success_steam`,`account_modal.cancel_subscription_success_steam_no_date`):r(`account_modal.cancel_subscription_success`)),y(),this.reloadPage()}},this.reloadPage=()=>{window.location.reload()}}createRenderRoot(){return this}steamText(e,t){let n=this.periodEnd();return n?r(e,{date:n}):r(t)}periodEnd(){return this.sub.currentPeriodEnd?this.sub.currentPeriodEnd.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`}):null}isGranted(){return v(this.sub)}isSteam(){return this.sub.provider===`steam`}renderStatusPill(){let e=`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border`;if(this.sub.cancelAtPeriodEnd)return t`<span
        class="${e} bg-amber-500/10 border-amber-500/30 text-amber-300"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        ${r(`account_modal.sub_status_canceling`)}
      </span>`;let n=!D.has(this.sub.status),i=r(`account_modal.sub_status_${this.sub.status}`),a=i.startsWith(`account_modal.sub_status_`)?this.sub.status:i;return t`<span
      class="${e} ${n?`bg-green-500/10 border-green-500/30 text-green-300`:`bg-white/5 border-white/15 text-white/60`}"
    >
      <span
        class="w-1.5 h-1.5 rounded-full ${n?`bg-green-400`:`bg-white/40`}"
      ></span>
      ${a}
    </span>`}renderPeriodLine(e){let t=this.periodEnd();if(!t)return s;if(this.isGranted())return this.renderDateLine(r(`account_modal.sub_granted_perks_end_on`,{tier:e,date:t}),!1);if(!this.sub.cancelAtPeriodEnd){let e=this.pushedLine(t);if(e!==null)return this.renderDateLine(e,!1)}let n=this.sub.cancelAtPeriodEnd?`account_modal.sub_status_canceling_on`:`account_modal.sub_renews_on`;return this.renderDateLine(r(n,{date:t}),this.sub.cancelAtPeriodEnd)}pushedLine(e){switch(o(this.sub)){case`dlc`:return r(`account_modal.sub_next_payment_pushed_dlc`,{date:e});case`base`:return r(`account_modal.sub_next_payment_pushed_base`,{date:e});case`gift`:return r(`account_modal.sub_next_payment_pushed_gift`,{date:e});case null:return null}}renderDateLine(e,n){return t`<div
      class="flex items-center gap-2 text-sm ${n?`text-amber-200/80`:`text-white/50`}"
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
    </div>`}renderPerk(e,n){return t`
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
            >${r(n)}</span
          >
        </div>
      </div>
    `}renderManageOnWeb(){return t`
      <p class="text-[11px] text-center text-white/40 leading-snug">
        ${r(`account_modal.manage_subscription_on_web`)}
      </p>
    `}renderGrantedNote(e){return u(this.sub)?t`
      <div class="flex flex-col gap-3">
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${r(`account_modal.sub_granted_from_purchase`,{tier:e})}
        </p>
        ${E(`free_play.after_grant_heading`,this.steamLicence)}
      </div>
    `:t`
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${r(`account_modal.sub_granted_indefinite`)}
        </p>
      `}renderSteamActions(){let e=t`<o-button
      class="flex-1 min-w-[8rem]"
      variant="secondary"
      width="block"
      size="md"
      translationKey="account_modal.manage_subscription"
      @click=${this.handleManage}
    ></o-button>`;return this.sub.cancelAtPeriodEnd?t`<div class="flex flex-col gap-2">
        ${e}
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${this.steamText(`account_modal.manage_subscription_on_steam_ending`,`account_modal.manage_subscription_on_steam_ending_no_date`)}
        </p>
      </div>`:t`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          ${s}
          ${e}
        </div>
        ${t`<p
      class="text-[11px] text-center text-white/40 leading-snug"
    >
      ${r(`account_modal.manage_subscription_on_steam_no_tier_change`)}
    </p>`}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${r(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}billingHidden(){return!this.isGranted()&&b()}renderActions(e){if(this.isGranted())return this.renderGrantedNote(e);if(this.isSteam())return this.renderSteamActions();let n=_();return this.sub.status===`past_due`?t`
        <div class="flex flex-col gap-2">
          <p class="text-sm text-amber-200/80 leading-snug">
            ${r(`account_modal.sub_past_due_note`,{tier:e})}
          </p>
          ${n?this.renderManageOnWeb():t`<o-button
                  variant="primary"
                  width="block"
                  size="md"
                  translationKey="store.manage_billing"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
      `:this.sub.cancelAtPeriodEnd?n?this.renderManageOnWeb():t`
        <o-button
          variant="primary"
          width="block"
          size="md"
          translationKey="account_modal.reactivate_subscription"
          @click=${this.handleManage}
        ></o-button>
      `:t`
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
          ${n?s:t`<o-button
                  class="flex-1 min-w-[8rem]"
                  variant="secondary"
                  width="block"
                  size="md"
                  translationKey="account_modal.manage_subscription"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
        ${n?this.renderManageOnWeb():s}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${r(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}paidSummary(e){let t=this.periodEnd();if(t===null||this.sub.cancelAtPeriodEnd||D.has(this.sub.status)||o(this.sub)!==null)return null;let n=b()?void 0:this.cosmetic?.product?.price;return[e,r(`account_modal.sub_next_payment`,{date:t}),...n?[r(`account_modal.sub_price_monthly`,{price:n})]:[]].join(` · `)}giftSummary(e){let t=this.periodEnd(),n=this.cosmetic?.dailyHardCurrency??0;return[u(this.sub)?r(`account_modal.sub_gift_from_steam`,{tier:e}):r(`account_modal.sub_gift_free`,{tier:e}),...t?[r(`account_modal.sub_gift_ends`,{date:t})]:[],...n>0?[r(`account_modal.sub_gift_daily`,{amount:n.toLocaleString()})]:[]].join(` · `)}renderStacked(e){let n=this.stacked===`paid`?this.paidSummary(e):this.giftSummary(e);return t`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <div class="text-base font-bold text-white leading-snug min-w-0">
            ${n??e}
          </div>
          ${this.renderStatusPill()}
        </div>
        ${n===null?this.renderPeriodLine(e):s}
        ${this.stacked===`paid`&&!this.billingHidden()?t`<div class="border-t border-white/10 pt-4">
                ${this.renderActions(e)}
              </div>`:s}
      </div>
    `}render(){let{sub:e,cosmetic:n}=this,i=h(`subscriptions`,n?.name??e.tier);return this.stacked===null?t`
      <div class="flex flex-col gap-4">
        <div
          class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
        >
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex flex-col gap-1 min-w-0">
              <div class="text-xl font-bold text-white leading-tight">
                ${i}
              </div>
              ${n?.product?.price&&!b()?t`<div class="text-sm text-white/50">
                      ${r(`account_modal.sub_price_monthly`,{price:n.product.price})}
                    </div>`:``}
            </div>
            ${this.renderStatusPill()}
          </div>

          ${n?.description?t`<p class="text-sm text-white/70 leading-relaxed">
                  ${n.description}
                </p>`:``}
          ${n?t`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${this.renderPerk(n.hardCurrencySignupBonus,`cosmetics.per_month`)}
                  ${this.renderPerk(n.dailyHardCurrency,`cosmetics.per_day`)}
                </div>`:``}
          ${this.renderPeriodLine(i)}
          ${this.billingHidden()?s:t`<div class="border-t border-white/10 pt-4">
                  ${this.renderActions(i)}
                </div>`}
        </div>
      </div>
    `:this.renderStacked(i)}};n([d({type:Object})],O.prototype,`sub`,void 0),n([d({type:Object})],O.prototype,`cosmetic`,void 0),n([d({type:Boolean})],O.prototype,`steamLicence`,void 0),n([d({type:String})],O.prototype,`stacked`,void 0),O=n([p(`subscription-panel`)],O);var k=class extends w{constructor(...e){super(...e),this.routerName=`subscription`,this.titleKey=`subscription_modal.title`,this.cosmetics=null}renderSignedIn(n){let i=n.player.pastDueSubscription,o=a(n.player)??(i?{tier:i.tier,status:`past_due`,currentPeriodEnd:null,cancelAtPeriodEnd:!1,provider:`stripe`}:null),c=e(n.player);if(!o&&!c)return t`
        <div class="p-6">
          <div
            class="bg-white/5 rounded-xl border border-white/10 p-8 text-center flex flex-col items-center gap-4"
          >
            <p class="text-white/60 text-sm">
              ${r(`subscription_modal.none`)}
            </p>
            <div class="w-full text-left rounded-lg bg-white/5 px-4 py-3">
              ${n.steamLicence?E(`free_play.licence_heading`,!0):E(`free_play.free_heading`)}
            </div>
            ${b()?s:t`<o-button
                    variant="primary"
                    size="md"
                    translationKey="subscription_modal.browse"
                    @click=${()=>{this.close(),window.location.hash=`modal=store&tab=subscriptions&from=subscription`}}
                  ></o-button>`}
          </div>
        </div>
      `;let l=o!==null&&c!==null,u=(e,r)=>t`
      <subscription-panel
        .sub=${e}
        .cosmetic=${g(this.cosmetics,e.tier)}
        .steamLicence=${n.steamLicence}
        .stacked=${l?r:null}
        @request-close=${()=>this.close()}
      ></subscription-panel>
    `;return t`
      <div class="custom-scrollbar mr-1">
        <div class="p-6 flex flex-col gap-4">
          ${o?u(o,`paid`):``} ${c?u(c,`gift`):``}
        </div>
      </div>
    `}onOpenExtra(){c().then(e=>{this.cosmetics=e})}};n([l()],k.prototype,`cosmetics`,void 0),k=n([p(`subscription-modal`)],k);export{k as SubscriptionModal};