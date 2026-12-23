import{Xo as e,cc as t,ds as n,ps as r,ys as i,yu as a}from"./index-CQNKHKci.js";import{n as o,r as s}from"./ModalHeader-BtDz5Nd0.js";import"./RewardsPanel-C2ORKAPj.js";var c=class extends s{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(a)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return o({title:t(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:t(`common.back`)})}renderBody(){return i`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};e([n()],c.prototype,`rewards`,void 0),e([n()],c.prototype,`signedIn`,void 0),c=e([r(`rewards-modal`)],c);export{c as RewardsModal};