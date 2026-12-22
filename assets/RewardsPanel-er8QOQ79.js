import{Bo as e,Co as t,Ds as n,Fo as r,Fs as i,Ho as a,Ml as o,Mo as s,No as c,Po as l,Ps as u,ac as d,oc as f,pt as p,xo as m}from"./index-DtSCwv6S.js";import"./CapIcon-CHFHpsrI.js";import"./PlutoniumIcon-B9ywxDGk.js";var h=class extends r{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(e){if(!this.claiming){this.claiming=!0;try{let t=await i(e.id);if(t===!1){await m(n(`account_modal.claim_failed`));return}if(f(),t!==`not_found`&&`held`in t){let n=await d(),r=n===!1?this.rewards:n.player.rewards??[];this.emitChanged({currency:n===!1?null:n.player.currency??null,rewards:r.map(n=>n.id===e.id&&o(n)?{...n,held:t.held}:n)});return}if(t===`not_found`){let t=await d();this.emitChanged({currency:t===!1?null:t.player.currency??null,rewards:t===!1?this.rewards.filter(t=>t.id!==e.id):t.player.rewards??[]});return}this.emitChanged({currency:t.currency,rewards:this.rewards.filter(t=>t.id!==e.id)})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let e=await u();if(e===!1){await m(n(`account_modal.claim_failed`));return}f(),this.emitChanged({currency:e.currency,rewards:e.held})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(e){let t=p(e.reason);return t===void 0?e.note?e.note:e.reason===`subscription_signup_bonus`?n(`account_modal.reward_signup_bonus`):e.reason===`subscription_monthly_bonus`?n(`account_modal.reward_monthly_bonus`):e.reason===`subscription_daily`?n(`account_modal.reward_daily`):e.reason:n(t)}renderReward(t){let r=t.currencyType===`hard`;return e`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${r?e`<plutonium-icon .size=${20}></plutonium-icon>`:e`<cap-icon .size=${20}></cap-icon>`}
          <div class="flex flex-col min-w-0">
            <span
              class="text-sm font-bold ${r?`text-green-400`:`text-amber-700`}"
              >+${this.formatAmount(t.amount)}</span
            >
            <span class="text-xs text-white/60 truncate"
              >${this.rewardLabel(t)}</span
            >
          </div>
        </div>
        ${o(t)?e`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(t)}
              ></o-button>`:e`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${t.held===`trust`?n(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=a.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let t=this.rewards.filter(e=>!o(e)),r=new Set;return t.some(e=>e.held===`trust`)&&r.add(this.trustNoteKey()),t.some(e=>e.held!==`trust`)&&r.add(this.otherHoldNoteKey()),[...r].map(t=>e`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${n(t)}
        </p>`)}render(){if(this.rewards.length===0)return e``;let t=this.rewards.filter(o);return e`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${n(`account_modal.unclaimed_rewards`)}
          </h3>
          ${t.length>1?e`<o-button
                  variant="primary"
                  size="xs"
                  translationKey="account_modal.claim_all"
                  .disable=${this.claiming}
                  @click=${this.handleClaimAll}
                ></o-button>`:``}
        </div>
        <div class="flex flex-col gap-2">
          ${this.rewards.map(e=>this.renderReward(e))}
        </div>
        ${this.renderHeldNotes()}
      </div>
    `}};t([c({type:Array})],h.prototype,`rewards`,void 0),t([c({type:Boolean})],h.prototype,`signedIn`,void 0),t([s()],h.prototype,`claiming`,void 0),h=t([l(`rewards-panel`)],h);