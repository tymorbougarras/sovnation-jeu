import{Eo as e,bo as t,fs as n,go as r,vl as i,vo as a}from"./index-Crl8wjaS.js";import{n as o,r as s}from"./ModalHeader-DQyczKYQ.js";import"./RewardsPanel-CEvL9Vi8.js";var c=class extends s{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(i)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return o({title:n(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:n(`common.back`)})}renderBody(){return e`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};r([a()],c.prototype,`rewards`,void 0),r([a()],c.prototype,`signedIn`,void 0),c=r([t(`rewards-modal`)],c);export{c as RewardsModal};