import{Do as e,_o as t,ps as n,xo as r,yl as i,yo as a}from"./index-Cx3QrU_r.js";import{n as o,r as s}from"./ModalHeader-BwPYEGRR.js";import"./RewardsPanel-DVjdcVM8.js";var c=class extends s{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(i)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return o({title:n(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:n(`common.back`)})}renderBody(){return e`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};t([a()],c.prototype,`rewards`,void 0),t([a()],c.prototype,`signedIn`,void 0),c=t([r(`rewards-modal`)],c);export{c as RewardsModal};