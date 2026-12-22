import{Ho as e,Io as t,Pl as n,Po as r,ks as i,wo as a}from"./index-CGh6BlUe.js";import{n as o,r as s}from"./ModalHeader-BQklqFXj.js";import"./RewardsPanel-wWLCXwg3.js";var c=class extends s{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(n)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return o({title:i(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:i(`common.back`)})}renderBody(){return e`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};a([r()],c.prototype,`rewards`,void 0),a([r()],c.prototype,`signedIn`,void 0),c=a([t(`rewards-modal`)],c);export{c as RewardsModal};