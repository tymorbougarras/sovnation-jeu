import{Bo as e,Co as t,Ds as n,Ml as r,Mo as i,Po as a}from"./index-DtSCwv6S.js";import{n as o,r as s}from"./ModalHeader-0GjW6MK7.js";import"./RewardsPanel-er8QOQ79.js";var c=class extends s{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(r)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return o({title:n(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:n(`common.back`)})}renderBody(){return e`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};t([i()],c.prototype,`rewards`,void 0),t([i()],c.prototype,`signedIn`,void 0),c=t([a(`rewards-modal`)],c);export{c as RewardsModal};