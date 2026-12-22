import{Bo as e,Co as t,Fo as n,Mo as r,No as i,ar as a,jo as o}from"./index-DtSCwv6S.js";var s=class t extends n{constructor(...e){super(...e),this.isModalOpen=!1,this.activeTab=``,this.inline=!1,this.closeConfirm=null,this.opening=!1,this.handleKeyDown=async e=>{if(e.key===`Escape`&&this.isModalOpen&&t.escapeStack[t.escapeStack.length-1]===this){if(e.preventDefault(),!await this.confirmBeforeClose()||!this.isModalOpen)return;this.close()}}}modalConfig(){return{}}renderHeaderSlot(){return null}renderBody(t){return e``}onOpen(e){}onClose(e){}onTabEnter(e){}confirmBeforeClose(){return!0}confirmClose(e){return this.closeConfirm?Promise.resolve(!1):new Promise(t=>{this.closeConfirm={message:e,resolve:t}})}settleCloseConfirm(e){let t=this.closeConfirm;this.closeConfirm=null,t?.resolve(e)}createRenderRoot(){return this}willUpdate(e){super.willUpdate(e);let t=this.modalConfig().tabs??[];t.length&&this.activeTab===``&&(this.activeTab=t[0].key)}render(){let t=this.modalConfig(),n=t.tabs??[],r=this.renderBody(this.activeTab),i=this.renderHeaderSlot();return e`
      <o-modal
        title=${t.title??``}
        ?inline=${this.inline}
        ?hideHeader=${t.hideHeader??!0}
        ?hideCloseButton=${t.hideCloseButton??!0}
        ?alwaysMaximized=${t.alwaysMaximized??!1}
        maxWidth=${t.maxWidth??``}
        ?sidePanel=${t.sidePanel??!1}
        ?showScrollToTop=${t.showScrollToTop??!1}
        .tabs=${t.hideTabs?[]:n}
        .activeTab=${this.activeTab}
        .onTabChange=${e=>this.setActiveTab(e)}
      >
        ${i?e`<div slot="header">${i}</div>`:null}
        ${r}
      </o-modal>
      ${this.closeConfirm?e`<confirm-dialog
              .message=${this.closeConfirm.message}
              variant="warning"
              @confirm=${()=>this.settleCloseConfirm(!0)}
              @cancel=${()=>this.settleCloseConfirm(!1)}
            ></confirm-dialog>`:null}
    `}isOpen(){return this.isModalOpen}open(e){if(!this.opening){this.opening=!0;try{let t=this.modalConfig().tabs??[];t.length&&this.activeTab===``&&(this.activeTab=t[0].key);let n=typeof e?.tab==`string`&&t.some(t=>t.key===e.tab)?e.tab:null,r=this.isModalOpen;if(r?(this.onOpen(e),n&&n!==this.activeTab&&this.setActiveTab(n)):(n&&(this.activeTab=n),this.registerEscapeHandler(),this.onOpen(e),this.activeTab&&this.onTabEnter(this.activeTab)),r)return;if(this.inline){if((this.classList.contains(`hidden`)||this.style.display===`none`)&&window.showPage){let e=this.id||this.tagName.toLowerCase();window.showPage?.(e)}this.style.pointerEvents=`auto`,this.modalEl?.syncScrollToTop()}else this.modalEl?.open();this.routerName&&a.syncOpened(this.routerName,e)}finally{this.opening=!1}}}close(e){this.settleCloseConfirm(!1),this.unregisterEscapeHandler(),this.onClose(e),this.inline?(this.style.pointerEvents=`none`,this.modalEl?.resetScrollToTop(),window.showPage&&window.showPage?.(`page-play`)):this.modalEl?.close(),this.routerName&&a.syncClosed(this.routerName)}setActiveTab(e){(this.modalConfig().tabs??[]).some(t=>t.key===e)&&this.activeTab!==e&&(this.activeTab=e,this.onTabEnter(e),this.routerName&&a.syncTab(this.routerName,e))}firstUpdated(){this.modalEl&&(this.modalEl.onClose=async()=>{if(this.isModalOpen){let e=await this.confirmBeforeClose();if(!this.isModalOpen)return;if(!e){this.modalEl?.open();return}this.close()}})}disconnectedCallback(){this.settleCloseConfirm(!1),this.unregisterEscapeHandler(),super.disconnectedCallback()}static{this.escapeStack=[]}registerEscapeHandler(){this.isModalOpen=!0,t.escapeStack=t.escapeStack.filter(e=>e!==this),t.escapeStack.push(this),window.addEventListener(`keydown`,this.handleKeyDown)}unregisterEscapeHandler(){this.isModalOpen=!1,t.escapeStack=t.escapeStack.filter(e=>e!==this),window.removeEventListener(`keydown`,this.handleKeyDown)}renderLoadingSpinner(e,t=`blue`){return l(e,t)}};t([r()],s.prototype,`isModalOpen`,void 0),t([r()],s.prototype,`activeTab`,void 0),t([i({type:Boolean})],s.prototype,`inline`,void 0),t([r()],s.prototype,`closeConfirm`,void 0),t([o(`o-modal`)],s.prototype,`modalEl`,void 0);var c={blue:`border-blue-500/30 border-t-blue-500`,green:`border-green-500/30 border-t-green-500`,yellow:`border-yellow-500/30 border-t-yellow-500`,white:`border-white/20 border-t-white`};function l(t,n=`blue`){return e`
    <div
      class="flex flex-col items-center justify-center p-12 text-white h-full min-h-[400px]"
    >
      <div
        class="w-12 h-12 border-4 ${c[n]} rounded-full animate-spin mb-4"
      ></div>
      ${t?e`<p
              class="text-white/60 font-medium tracking-wide animate-pulse"
            >
              ${t}
            </p>`:``}
    </div>
  `}var u=`flex flex-wrap items-center gap-2 shrink-0`,d=`border-b border-white/10`,f=`p-4 lg:p-6`,p=`flex items-center gap-4 flex-1`,m=`group flex items-center justify-center w-10 h-10 rounded-full shrink-0 bg-white/5 hover:bg-white/10 transition-all border border-white/10`,h=`text-white text-xl lg:text-2xl font-bold uppercase tracking-widest break-words hyphens-auto`,g=(...e)=>e.filter(Boolean).join(` `),_=({title:t,titleContent:n,onBack:r,ariaLabel:i=`Back`,rightContent:a,leftClassName:o,buttonClassName:s,titleClassName:c,padded:l=!0,showDivider:_=!0})=>{let v=g(u,_?d:void 0,l?f:void 0),y=g(p,o),b=g(m,s),x=g(h,c);return e`
    <div class="${v}">
      <div class="${y}">
        <button
          @click=${r}
          class="${b}"
          aria-label="${i}"
        >
          <of-icon
            name="back"
            size="16"
            class="text-gray-400 group-hover:text-white transition-colors"
          ></of-icon>
        </button>
        ${n??e`<span class="sn-modal-title ${x}"
            >${t}</span
          >`}
      </div>
      ${a??``}
    </div>
  `};export{l as i,_ as n,s as r,h as t};