import{$c as e,$i as t,Al as n,Do as r,Es as i,Fl as a,Ii as o,Il as s,Io as c,Ml as l,Mo as u,Ms as d,No as f,Oo as p,Po as m,ac as h,da as g,ea as _,el as v,jo as y,kl as b,ko as x,oc as S,zo as C}from"./index-Bu1ed0zT.js";import"./PlutoniumIcon-Bfl0igz_.js";import{t as w}from"./ProfileMenuModal-C42aGUWq.js";var T=[`free_play.full_game`,`free_play.ranked`,`free_play.custom_lobbies`,`free_play.account`];function E(e,t=!1){let n=[...T,...t?[`free_play.licence_public_lobbies`,`free_play.licence_verified_name`]:[],...v()?[`free_play.ad_free_steam`]:[]];return C`
    <div class="flex flex-col gap-1.5">
      <div class="text-[10px] uppercase tracking-wider text-white/50">
        ${i(e)}
      </div>
      <ul class="flex flex-col gap-1 text-sm text-white/70">
        ${n.map(e=>C`
            <li class="flex gap-2 leading-snug">
              <span class="text-emerald-400 shrink-0" aria-hidden="true"
                >✓</span
              >
              <span>${i(e)}</span>
            </li>
          `)}
      </ul>
    </div>
  `}var D=new Set([`canceled`,`expired`,`incomplete`,`incomplete_expired`,`past_due`,`paused`,`unpaid`]),O=class extends m{constructor(...e){super(...e),this.cosmetic=null,this.steamLicence=!1,this.stacked=null,this.handleManage=async()=>{let e=await S();if(e===!1){await r(i(`account_modal.subscription_portal_failed`));return}window.open(e,`_blank`,`noopener,noreferrer`)},this.handleChangeTier=()=>{this.dispatchEvent(new CustomEvent(`request-close`,{bubbles:!0,composed:!0})),window.location.hash=`modal=store&tab=subscriptions&from=subscription`},this.handleCancel=async()=>{if(await p(this.isSteam()?this.steamText(`account_modal.cancel_subscription_confirm_steam`,`account_modal.cancel_subscription_confirm_steam_no_date`):i(`account_modal.cancel_subscription_confirm`),{heading:i(`account_modal.cancel_subscription`)})){if(!await d()){await r(i(`account_modal.cancel_subscription_failed`));return}await r(this.isSteam()?this.steamText(`account_modal.cancel_subscription_success_steam`,`account_modal.cancel_subscription_success_steam_no_date`):i(`account_modal.cancel_subscription_success`)),h(),this.reloadPage()}},this.reloadPage=()=>{window.location.reload()}}createRenderRoot(){return this}steamText(e,t){let n=this.periodEnd();return n?i(e,{date:n}):i(t)}periodEnd(){return this.sub.currentPeriodEnd?this.sub.currentPeriodEnd.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`}):null}isGranted(){return n(this.sub)}isSteam(){return this.sub.provider===`steam`}renderStatusPill(){let e=`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border`;if(this.sub.cancelAtPeriodEnd)return C`<span
        class="${e} bg-amber-500/10 border-amber-500/30 text-amber-300"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        ${i(`account_modal.sub_status_canceling`)}
      </span>`;let t=!D.has(this.sub.status),n=i(`account_modal.sub_status_${this.sub.status}`),r=n.startsWith(`account_modal.sub_status_`)?this.sub.status:n;return C`<span
      class="${e} ${t?`bg-green-500/10 border-green-500/30 text-green-300`:`bg-white/5 border-white/15 text-white/60`}"
    >
      <span
        class="w-1.5 h-1.5 rounded-full ${t?`bg-green-400`:`bg-white/40`}"
      ></span>
      ${r}
    </span>`}renderPeriodLine(e){let t=this.periodEnd();if(!t)return c;if(this.isGranted())return this.renderDateLine(i(`account_modal.sub_granted_perks_end_on`,{tier:e,date:t}),!1);if(!this.sub.cancelAtPeriodEnd){let e=this.pushedLine(t);if(e!==null)return this.renderDateLine(e,!1)}let n=this.sub.cancelAtPeriodEnd?`account_modal.sub_status_canceling_on`:`account_modal.sub_renews_on`;return this.renderDateLine(i(n,{date:t}),this.sub.cancelAtPeriodEnd)}pushedLine(e){switch(s(this.sub)){case`dlc`:return i(`account_modal.sub_next_payment_pushed_dlc`,{date:e});case`base`:return i(`account_modal.sub_next_payment_pushed_base`,{date:e});case`gift`:return i(`account_modal.sub_next_payment_pushed_gift`,{date:e});case null:return null}}renderDateLine(e,t){return C`<div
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
    </div>`}renderPerk(e,t){return C`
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
            >${i(t)}</span
          >
        </div>
      </div>
    `}renderManageOnWeb(){return C`
      <p class="text-[11px] text-center text-white/40 leading-snug">
        ${i(`account_modal.manage_subscription_on_web`)}
      </p>
    `}renderGrantedNote(e){return l(this.sub)?C`
      <div class="flex flex-col gap-3">
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${i(`account_modal.sub_granted_from_purchase`,{tier:e})}
        </p>
        ${E(`free_play.after_grant_heading`,this.steamLicence)}
      </div>
    `:C`
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${i(`account_modal.sub_granted_indefinite`)}
        </p>
      `}renderSteamActions(){let e=C`<o-button
      class="flex-1 min-w-[8rem]"
      variant="secondary"
      width="block"
      size="md"
      translationKey="account_modal.manage_subscription"
      @click=${this.handleManage}
    ></o-button>`;return this.sub.cancelAtPeriodEnd?C`<div class="flex flex-col gap-2">
        ${e}
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${this.steamText(`account_modal.manage_subscription_on_steam_ending`,`account_modal.manage_subscription_on_steam_ending_no_date`)}
        </p>
      </div>`:C`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          ${c}
          ${e}
        </div>
        ${C`<p
      class="text-[11px] text-center text-white/40 leading-snug"
    >
      ${i(`account_modal.manage_subscription_on_steam_no_tier_change`)}
    </p>`}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${i(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}billingHidden(){return!this.isGranted()&&g()}renderActions(t){if(this.isGranted())return this.renderGrantedNote(t);if(this.isSteam())return this.renderSteamActions();let n=e();return this.sub.status===`past_due`?C`
        <div class="flex flex-col gap-2">
          <p class="text-sm text-amber-200/80 leading-snug">
            ${i(`account_modal.sub_past_due_note`,{tier:t})}
          </p>
          ${n?this.renderManageOnWeb():C`<o-button
                  variant="primary"
                  width="block"
                  size="md"
                  translationKey="store.manage_billing"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
      `:this.sub.cancelAtPeriodEnd?n?this.renderManageOnWeb():C`
        <o-button
          variant="primary"
          width="block"
          size="md"
          translationKey="account_modal.reactivate_subscription"
          @click=${this.handleManage}
        ></o-button>
      `:C`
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
          ${n?c:C`<o-button
                  class="flex-1 min-w-[8rem]"
                  variant="secondary"
                  width="block"
                  size="md"
                  translationKey="account_modal.manage_subscription"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
        ${n?this.renderManageOnWeb():c}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${i(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}paidSummary(e){let t=this.periodEnd();if(t===null||this.sub.cancelAtPeriodEnd||D.has(this.sub.status)||s(this.sub)!==null)return null;let n=g()?void 0:this.cosmetic?.product?.price;return[e,i(`account_modal.sub_next_payment`,{date:t}),...n?[i(`account_modal.sub_price_monthly`,{price:n})]:[]].join(` · `)}giftSummary(e){let t=this.periodEnd(),n=this.cosmetic?.dailyHardCurrency??0;return[l(this.sub)?i(`account_modal.sub_gift_from_steam`,{tier:e}):i(`account_modal.sub_gift_free`,{tier:e}),...t?[i(`account_modal.sub_gift_ends`,{date:t})]:[],...n>0?[i(`account_modal.sub_gift_daily`,{amount:n.toLocaleString()})]:[]].join(` · `)}renderStacked(e){let t=this.stacked===`paid`?this.paidSummary(e):this.giftSummary(e);return C`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <div class="text-base font-bold text-white leading-snug min-w-0">
            ${t??e}
          </div>
          ${this.renderStatusPill()}
        </div>
        ${t===null?this.renderPeriodLine(e):c}
        ${this.stacked===`paid`&&!this.billingHidden()?C`<div class="border-t border-white/10 pt-4">
                ${this.renderActions(e)}
              </div>`:c}
      </div>
    `}render(){let{sub:e,cosmetic:t}=this,n=_(`subscriptions`,t?.name??e.tier);return this.stacked===null?C`
      <div class="flex flex-col gap-4">
        <div
          class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
        >
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex flex-col gap-1 min-w-0">
              <div class="text-xl font-bold text-white leading-tight">
                ${n}
              </div>
              ${t?.product?.price&&!g()?C`<div class="text-sm text-white/50">
                      ${i(`account_modal.sub_price_monthly`,{price:t.product.price})}
                    </div>`:``}
            </div>
            ${this.renderStatusPill()}
          </div>

          ${t?.description?C`<p class="text-sm text-white/70 leading-relaxed">
                  ${t.description}
                </p>`:``}
          ${t?C`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${this.renderPerk(t.hardCurrencySignupBonus,`cosmetics.per_month`)}
                  ${this.renderPerk(t.dailyHardCurrency,`cosmetics.per_day`)}
                </div>`:``}
          ${this.renderPeriodLine(n)}
          ${this.billingHidden()?c:C`<div class="border-t border-white/10 pt-4">
                  ${this.renderActions(n)}
                </div>`}
        </div>
      </div>
    `:this.renderStacked(n)}};x([u({type:Object})],O.prototype,`sub`,void 0),x([u({type:Object})],O.prototype,`cosmetic`,void 0),x([u({type:Boolean})],O.prototype,`steamLicence`,void 0),x([u({type:String})],O.prototype,`stacked`,void 0),O=x([f(`subscription-panel`)],O);var k=class extends w{constructor(...e){super(...e),this.routerName=`subscription`,this.titleKey=`subscription_modal.title`,this.cosmetics=null}renderSignedIn(e){let n=e.player.pastDueSubscription,r=a(e.player)??(n?{tier:n.tier,status:`past_due`,currentPeriodEnd:null,cancelAtPeriodEnd:!1,provider:`stripe`}:null),o=b(e.player);if(!r&&!o)return C`
        <div class="p-6">
          <div
            class="bg-white/5 rounded-xl border border-white/10 p-8 text-center flex flex-col items-center gap-4"
          >
            <p class="text-white/60 text-sm">
              ${i(`subscription_modal.none`)}
            </p>
            <div class="w-full text-left rounded-lg bg-white/5 px-4 py-3">
              ${e.steamLicence?E(`free_play.licence_heading`,!0):E(`free_play.free_heading`)}
            </div>
            ${g()?c:C`<o-button
                    variant="primary"
                    size="md"
                    translationKey="subscription_modal.browse"
                    @click=${()=>{this.close(),window.location.hash=`modal=store&tab=subscriptions&from=subscription`}}
                  ></o-button>`}
          </div>
        </div>
      `;let s=r!==null&&o!==null,l=(n,r)=>C`
      <subscription-panel
        .sub=${n}
        .cosmetic=${t(this.cosmetics,n.tier)}
        .steamLicence=${e.steamLicence}
        .stacked=${s?r:null}
        @request-close=${()=>this.close()}
      ></subscription-panel>
    `;return C`
      <div class="custom-scrollbar mr-1">
        <div class="p-6 flex flex-col gap-4">
          ${r?l(r,`paid`):``} ${o?l(o,`gift`):``}
        </div>
      </div>
    `}onOpenExtra(){o().then(e=>{this.cosmetics=e})}};x([y()],k.prototype,`cosmetics`,void 0),k=x([f(`subscription-modal`)],k);export{k as SubscriptionModal};