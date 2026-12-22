import{Ao as e,Mo as t,Po as n,jo as r,ko as i,lr as a,zo as o}from"./index-Bu1ed0zT.js";var s=class e extends n{constructor(...t){super(...t),this.isModalOpen=!1,this.activeTab=``,this.inline=!1,this.closeConfirm=null,this.opening=!1,this.handleKeyDown=async t=>{if(t.key===`Escape`&&this.isModalOpen&&e.escapeStack[e.escapeStack.length-1]===this){if(t.preventDefault(),!await this.confirmBeforeClose()||!this.isModalOpen)return;this.close()}}}modalConfig(){return{}}renderHeaderSlot(){return null}renderBody(e){return o``}onOpen(e){}onClose(e){}onTabEnter(e){}confirmBeforeClose(){return!0}confirmClose(e){return this.closeConfirm?Promise.resolve(!1):new Promise(t=>{this.closeConfirm={message:e,resolve:t}})}settleCloseConfirm(e){let t=this.closeConfirm;this.closeConfirm=null,t?.resolve(e)}createRenderRoot(){return this}willUpdate(e){super.willUpdate(e);let t=this.modalConfig().tabs??[];t.length&&this.activeTab===``&&(this.activeTab=t[0].key)}render(){let e=this.modalConfig(),t=e.tabs??[],n=this.renderBody(this.activeTab),r=this.renderHeaderSlot();return o`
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
    `}isOpen(){return this.isModalOpen}open(e){if(!this.opening){this.opening=!0;try{let t=this.modalConfig().tabs??[];t.length&&this.activeTab===``&&(this.activeTab=t[0].key);let n=typeof e?.tab==`string`&&t.some(t=>t.key===e.tab)?e.tab:null,r=this.isModalOpen;if(r?(this.onOpen(e),n&&n!==this.activeTab&&this.setActiveTab(n)):(n&&(this.activeTab=n),this.registerEscapeHandler(),this.onOpen(e),this.activeTab&&this.onTabEnter(this.activeTab)),r)return;if(this.inline){if((this.classList.contains(`hidden`)||this.style.display===`none`)&&window.showPage){let e=this.id||this.tagName.toLowerCase();window.showPage?.(e)}this.style.pointerEvents=`auto`,this.modalEl?.syncScrollToTop()}else this.modalEl?.open();this.routerName&&a.syncOpened(this.routerName,e)}finally{this.opening=!1}}}close(e){this.settleCloseConfirm(!1),this.unregisterEscapeHandler(),this.onClose(e),this.inline?(this.style.pointerEvents=`none`,this.modalEl?.resetScrollToTop(),window.showPage&&window.showPage?.(`page-play`)):this.modalEl?.close(),this.routerName&&a.syncClosed(this.routerName)}setActiveTab(e){(this.modalConfig().tabs??[]).some(t=>t.key===e)&&this.activeTab!==e&&(this.activeTab=e,this.onTabEnter(e),this.routerName&&a.syncTab(this.routerName,e))}firstUpdated(){this.modalEl&&(this.modalEl.onClose=async()=>{if(this.isModalOpen){let e=await this.confirmBeforeClose();if(!this.isModalOpen)return;if(!e){this.modalEl?.open();return}this.close()}})}disconnectedCallback(){this.settleCloseConfirm(!1),this.unregisterEscapeHandler(),super.disconnectedCallback()}static{this.escapeStack=[]}registerEscapeHandler(){this.isModalOpen=!0,e.escapeStack=e.escapeStack.filter(e=>e!==this),e.escapeStack.push(this),window.addEventListener(`keydown`,this.handleKeyDown)}unregisterEscapeHandler(){this.isModalOpen=!1,e.escapeStack=e.escapeStack.filter(e=>e!==this),window.removeEventListener(`keydown`,this.handleKeyDown)}renderLoadingSpinner(e,t=`blue`){return l(e,t)}};i([r()],s.prototype,`isModalOpen`,void 0),i([r()],s.prototype,`activeTab`,void 0),i([t({type:Boolean})],s.prototype,`inline`,void 0),i([r()],s.prototype,`closeConfirm`,void 0),i([e(`o-modal`)],s.prototype,`modalEl`,void 0);var c={blue:`border-blue-500/30 border-t-blue-500`,green:`border-green-500/30 border-t-green-500`,yellow:`border-yellow-500/30 border-t-yellow-500`,white:`border-white/20 border-t-white`};function l(e,t=`blue`){return o`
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
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 text-gray-400 group-hover:text-white transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </button>
        ${t??o`<span class="sn-modal-title ${x}"
            >${e}</span
          >`}
      </div>
      ${i??``}
    </div>
  `};export{l as i,_ as n,s as r,h as t};