import{Fo as e,Ho as t,Io as n,Is as r,Lo as i,Ls as a,Pl as o,Po as s,So as c,Wo as l,cc as u,ks as d,pt as f,sc as p,wo as m}from"./index-CGh6BlUe.js";import"./CapIcon-aZ6x37aH.js";import"./PlutoniumIcon-BCaIXOFP.js";var h=class extends i{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(e){if(!this.claiming){this.claiming=!0;try{let t=await a(e.id);if(t===!1){await c(d(`account_modal.claim_failed`));return}if(u(),t!==`not_found`&&`held`in t){let n=await p(),r=n===!1?this.rewards:n.player.rewards??[];this.emitChanged({currency:n===!1?null:n.player.currency??null,rewards:r.map(n=>n.id===e.id&&o(n)?{...n,held:t.held}:n)});return}if(t===`not_found`){let t=await p();this.emitChanged({currency:t===!1?null:t.player.currency??null,rewards:t===!1?this.rewards.filter(t=>t.id!==e.id):t.player.rewards??[]});return}this.emitChanged({currency:t.currency,rewards:this.rewards.filter(t=>t.id!==e.id)})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let e=await r();if(e===!1){await c(d(`account_modal.claim_failed`));return}u(),this.emitChanged({currency:e.currency,rewards:e.held})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(e){let t=f(e.reason);return t===void 0?e.note?e.note:e.reason===`subscription_signup_bonus`?d(`account_modal.reward_signup_bonus`):e.reason===`subscription_monthly_bonus`?d(`account_modal.reward_monthly_bonus`):e.reason===`subscription_daily`?d(`account_modal.reward_daily`):e.reason:d(t)}renderReward(e){let n=e.currencyType===`hard`;return t`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${n?t`<plutonium-icon .size=${20}></plutonium-icon>`:t`<cap-icon .size=${20}></cap-icon>`}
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
        ${o(e)?t`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(e)}
              ></o-button>`:t`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${e.held===`trust`?d(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=l.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let e=this.rewards.filter(e=>!o(e)),n=new Set;return e.some(e=>e.held===`trust`)&&n.add(this.trustNoteKey()),e.some(e=>e.held!==`trust`)&&n.add(this.otherHoldNoteKey()),[...n].map(e=>t`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${d(e)}
        </p>`)}render(){if(this.rewards.length===0)return t``;let e=this.rewards.filter(o);return t`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${d(`account_modal.unclaimed_rewards`)}
          </h3>
          ${e.length>1?t`<o-button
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
    `}};m([e({type:Array})],h.prototype,`rewards`,void 0),m([e({type:Boolean})],h.prototype,`signedIn`,void 0),m([s()],h.prototype,`claiming`,void 0),h=m([n(`rewards-panel`)],h);