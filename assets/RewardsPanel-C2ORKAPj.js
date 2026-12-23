import{Gc as e,Jo as t,Wc as n,Xo as r,bc as i,cc as a,ds as o,fs as s,ms as c,ps as l,wt as u,xs as d,yc as f,ys as p,yu as m}from"./index-CQNKHKci.js";import"./CapIcon-LmRmvvQN.js";import"./PlutoniumIcon-g1RHelAH.js";var h=class extends c{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(r){if(!this.claiming){this.claiming=!0;try{let o=await i(r.id);if(o===!1){await t(a(`account_modal.claim_failed`));return}if(e(),o!==`not_found`&&`held`in o){let e=await n(),t=e===!1?this.rewards:e.player.rewards??[];this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:t.map(e=>e.id===r.id&&m(e)?{...e,held:o.held}:e)});return}if(o===`not_found`){let e=await n();this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:e===!1?this.rewards.filter(e=>e.id!==r.id):e.player.rewards??[]});return}this.emitChanged({currency:o.currency,rewards:this.rewards.filter(e=>e.id!==r.id)})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let n=await f();if(n===!1){await t(a(`account_modal.claim_failed`));return}e(),this.emitChanged({currency:n.currency,rewards:n.held})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(e){let t=u(e.reason);return t===void 0?e.note?e.note:e.reason===`subscription_signup_bonus`?a(`account_modal.reward_signup_bonus`):e.reason===`subscription_monthly_bonus`?a(`account_modal.reward_monthly_bonus`):e.reason===`subscription_daily`?a(`account_modal.reward_daily`):e.reason:a(t)}renderReward(e){let t=e.currencyType===`hard`;return p`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${t?p`<plutonium-icon .size=${20}></plutonium-icon>`:p`<cap-icon .size=${20}></cap-icon>`}
          <div class="flex flex-col min-w-0">
            <span
              class="text-sm font-bold ${t?`text-green-400`:`text-amber-700`}"
              >+${this.formatAmount(e.amount)}</span
            >
            <span class="text-xs text-white/60 truncate"
              >${this.rewardLabel(e)}</span
            >
          </div>
        </div>
        ${m(e)?p`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(e)}
              ></o-button>`:p`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${e.held===`trust`?a(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=d.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let e=this.rewards.filter(e=>!m(e)),t=new Set;return e.some(e=>e.held===`trust`)&&t.add(this.trustNoteKey()),e.some(e=>e.held!==`trust`)&&t.add(this.otherHoldNoteKey()),[...t].map(e=>p`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${a(e)}
        </p>`)}render(){if(this.rewards.length===0)return p``;let e=this.rewards.filter(m);return p`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${a(`account_modal.unclaimed_rewards`)}
          </h3>
          ${e.length>1?p`<o-button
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
    `}};r([s({type:Array})],h.prototype,`rewards`,void 0),r([s({type:Boolean})],h.prototype,`signedIn`,void 0),r([o()],h.prototype,`claiming`,void 0),h=r([l(`rewards-panel`)],h);