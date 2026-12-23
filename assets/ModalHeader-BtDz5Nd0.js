import{Tr as e,Xo as t,ds as n,fs as r,ms as i,us as a,ys as o}from"./index-CQNKHKci.js";var s=class t extends i{constructor(...e){super(...e),this.isModalOpen=!1,this.activeTab=``,this.inline=!1,this.closeConfirm=null,this.opening=!1,this.handleKeyDown=async e=>{if(e.key===`Escape`&&this.isModalOpen&&t.escapeStack[t.escapeStack.length-1]===this){if(e.preventDefault(),!await this.confirmBeforeClose()||!this.isModalOpen)return;this.close()}}}modalConfig(){return{}}renderHeaderSlot(){return null}renderBody(e){return o``}onOpen(e){}onClose(e){}onTabEnter(e){}confirmBeforeClose(){return!0}confirmClose(e){return this.closeConfirm?Promise.resolve(!1):new Promise(t=>{this.closeConfirm={message:e,resolve:t}})}settleCloseConfirm(e){let t=this.closeConfirm;this.closeConfirm=null,t?.resolve(e)}createRenderRoot(){return this}willUpdate(e){super.willUpdate(e);let t=this.modalConfig().tabs??[];t.length&&this.activeTab===``&&(this.activeTab=t[0].key)}render(){let e=this.modalConfig(),t=e.tabs??[],n=this.renderBody(this.activeTab),r=this.renderHeaderSlot();return o`
      <o-modal
        title=${e.title??``}
        ?inline=${this.inline}
        ?hideHeader=${e.hideHeader??!0}
        ?hideCloseButton=${e.hideCloseButton??!0}
        ?alwaysMaximized=${e.alwaysMaximized??!1}
        maxWidth=${e.maxWidth??``}
        ?sidePanel=${e.sidePanel??!1}
        ?showScrollToTop=${e.showScrollToTop??!1}
        .tabs=${e.hideTabs?[]:t}
        .activeTab=${this.activeTab}
        .onTabChange=${e=>this.setActiveTab(e)}
      >
        ${r?o`<div slot="header">${r}</div>`:null}
        ${n}
      </o-modal>
      ${this.closeConfirm?o`<confirm-dialog
              .message=${this.closeConfirm.message}
              variant="warning"
              @confirm=${()=>this.settleCloseConfirm(!0)}
              @cancel=${()=>this.settleCloseConfirm(!1)}
            ></confirm-dialog>`:null}
    `}isOpen(){return this.isModalOpen}open(t){if(!this.opening){this.opening=!0;try{let n=this.modalConfig().tabs??[];n.length&&this.activeTab===``&&(this.activeTab=n[0].key);let r=typeof t?.tab==`string`&&n.some(e=>e.key===t.tab)?t.tab:null,i=this.isModalOpen;if(i?(this.onOpen(t),r&&r!==this.activeTab&&this.setActiveTab(r)):(r&&(this.activeTab=r),this.registerEscapeHandler(),this.onOpen(t),this.activeTab&&this.onTabEnter(this.activeTab)),i)return;if(this.inline){if((this.classList.contains(`hidden`)||this.style.display===`none`)&&window.showPage){let e=this.id||this.tagName.toLowerCase();window.showPage?.(e)}this.style.pointerEvents=`auto`,this.modalEl?.syncScrollToTop()}else this.modalEl?.open();this.routerName&&e.syncOpened(this.routerName,t)}finally{this.opening=!1}}}close(t){this.settleCloseConfirm(!1),this.unregisterEscapeHandler(),this.onClose(t),this.inline?(this.style.pointerEvents=`none`,this.modalEl?.resetScrollToTop(),window.showPage&&window.showPage?.(`page-play`)):this.modalEl?.close(),this.routerName&&e.syncClosed(this.routerName)}setActiveTab(t){(this.modalConfig().tabs??[]).some(e=>e.key===t)&&this.activeTab!==t&&(this.activeTab=t,this.onTabEnter(t),this.routerName&&e.syncTab(this.routerName,t))}firstUpdated(){this.modalEl&&(this.modalEl.onClose=async()=>{if(this.isModalOpen){let e=await this.confirmBeforeClose();if(!this.isModalOpen)return;if(!e){this.modalEl?.open();return}this.close()}})}disconnectedCallback(){this.settleCloseConfirm(!1),this.unregisterEscapeHandler(),super.disconnectedCallback()}static{this.escapeStack=[]}registerEscapeHandler(){this.isModalOpen=!0,t.escapeStack=t.escapeStack.filter(e=>e!==this),t.escapeStack.push(this),window.addEventListener(`keydown`,this.handleKeyDown)}unregisterEscapeHandler(){this.isModalOpen=!1,t.escapeStack=t.escapeStack.filter(e=>e!==this),window.removeEventListener(`keydown`,this.handleKeyDown)}renderLoadingSpinner(e,t=`blue`){return l(e,t)}};t([n()],s.prototype,`isModalOpen`,void 0),t([n()],s.prototype,`activeTab`,void 0),t([r({type:Boolean})],s.prototype,`inline`,void 0),t([n()],s.prototype,`closeConfirm`,void 0),t([a(`o-modal`)],s.prototype,`modalEl`,void 0);var c={blue:`border-blue-500/30 border-t-blue-500`,green:`border-green-500/30 border-t-green-500`,yellow:`border-yellow-500/30 border-t-yellow-500`,white:`border-white/20 border-t-white`};function l(e,t=`blue`){return o`
    <div
      class="flex flex-col items-center justify-center p-12 text-white h-full min-h-[400px]"
    >
      <div
        class="w-12 h-12 border-4 ${c[t]} rounded-full animate-spin mb-4"
      ></div>
      ${e?o`<p
              class="text-white/60 font-medium tracking-wide animate-pulse"
            >
              ${e}
            </p>`:``}
    </div>
  `}var u=`flex flex-wrap items-center gap-2 shrink-0`,d=`border-b border-white/10`,f=`p-4 lg:p-6`,p=`flex items-center gap-4 flex-1`,m=`group flex items-center justify-center w-10 h-10 rounded-full shrink-0 bg-white/5 hover:bg-white/10 transition-all border border-white/10`,h=`text-white text-xl lg:text-2xl font-bold uppercase tracking-widest break-words hyphens-auto`,g=(...e)=>e.filter(Boolean).join(` `),_=({title:e,titleContent:t,onBack:n,ariaLabel:r=`Back`,rightContent:i,leftClassName:a,buttonClassName:s,titleClassName:c,padded:l=!0,showDivider:_=!0})=>{let v=g(u,_?d:void 0,l?f:void 0),y=g(p,a),b=g(m,s),x=g(h,c);return o`
    <div class="${v}">
      <div class="${y}">
        <button
          @click=${n}
          class="${b}"
          aria-label="${r}"
        >
          <of-icon
            name="back"
            size="16"
            class="text-gray-400 group-hover:text-white transition-colors"
          ></of-icon>
        </button>
        ${t??o`<span class="sn-modal-title ${x}"
            >${e}</span
          >`}
      </div>
      ${i??``}
    </div>
  `};export{l as i,_ as n,s as r,h as t};