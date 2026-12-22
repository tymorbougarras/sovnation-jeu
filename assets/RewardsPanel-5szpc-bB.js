import{Do as e,Es as t,Mo as n,No as r,Ns as i,Po as a,Ps as o,Vo as s,ac as c,ic as l,jl as u,jo as d,ko as f,pt as p,zo as m}from"./index-Bu1ed0zT.js";import"./CapIcon-TWhvkFRv.js";import"./PlutoniumIcon-Bfl0igz_.js";var h=class extends a{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(n){if(!this.claiming){this.claiming=!0;try{let r=await o(n.id);if(r===!1){await e(t(`account_modal.claim_failed`));return}if(c(),r!==`not_found`&&`held`in r){let e=await l(),t=e===!1?this.rewards:e.player.rewards??[];this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:t.map(e=>e.id===n.id&&u(e)?{...e,held:r.held}:e)});return}if(r===`not_found`){let e=await l();this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:e===!1?this.rewards.filter(e=>e.id!==n.id):e.player.rewards??[]});return}this.emitChanged({currency:r.currency,rewards:this.rewards.filter(e=>e.id!==n.id)})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let n=await i();if(n===!1){await e(t(`account_modal.claim_failed`));return}c(),this.emitChanged({currency:n.currency,rewards:n.held})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(e){let n=p(e.reason);return n===void 0?e.note?e.note:e.reason===`subscription_signup_bonus`?t(`account_modal.reward_signup_bonus`):e.reason===`subscription_monthly_bonus`?t(`account_modal.reward_monthly_bonus`):e.reason===`subscription_daily`?t(`account_modal.reward_daily`):e.reason:t(n)}renderReward(e){let n=e.currencyType===`hard`;return m`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${n?m`<plutonium-icon .size=${20}></plutonium-icon>`:m`<cap-icon .size=${20}></cap-icon>`}
          <div class="flex flex-col min-w-0">
            <span
              class="text-sm font-bold ${n?`text-green-400`:`text-amber-700`}"
              >+${this.formatAmount(e.amount)}</span
            >
            <span class="text-xs text-white/60 truncate"
              >${this.rewardLabel(e)}</span
            >
          </div>
        </div>
        ${u(e)?m`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(e)}
              ></o-button>`:m`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${e.held===`trust`?t(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=s.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let e=this.rewards.filter(e=>!u(e)),n=new Set;return e.some(e=>e.held===`trust`)&&n.add(this.trustNoteKey()),e.some(e=>e.held!==`trust`)&&n.add(this.otherHoldNoteKey()),[...n].map(e=>m`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${t(e)}
        </p>`)}render(){if(this.rewards.length===0)return m``;let e=this.rewards.filter(u);return m`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${t(`account_modal.unclaimed_rewards`)}
          </h3>
          ${e.length>1?m`<o-button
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
    `}};f([n({type:Array})],h.prototype,`rewards`,void 0),f([n({type:Boolean})],h.prototype,`signedIn`,void 0),f([d()],h.prototype,`claiming`,void 0),h=f([r(`rewards-panel`)],h);