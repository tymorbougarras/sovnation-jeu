import{Bo as e,Co as t,Ds as n,Fo as r,Io as i,Lo as a,Mo as o,No as s,Po as c,ma as l}from"./index-3kFF5ItG.js";var u=class extends r{constructor(...e){super(...e),this.info=null,this.returnFocus=null,this.leaving=!1,this.portal=null,this.onKeydown=e=>{if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),this.close();return}if(e.key!==`Tab`)return;let t=this.buttons();if(t.length===0)return;let n=t.indexOf(document.activeElement),r=e.shiftKey?n<=0?t.length-1:n-1:n===-1||n===t.length-1?0:n+1;e.preventDefault(),t[r].focus()}}createRenderRoot(){return this}disconnectedCallback(){super.disconnectedCallback(),this.dropPortal()}updated(e){e.has(`info`)&&(this.leaving=!1);let t=this.info;t?.leavesGame?(this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal)),i(this.renderBox(t),this.portal),(e.has(`info`)||e.has(`leaving`))&&this.focusFirst()):this.dropPortal()}dropPortal(){this.portal!==null&&(i(e``,this.portal),this.portal.remove(),this.portal=null,this.returnFocus?.isConnected&&this.returnFocus.focus())}buttons(){return[...this.portal?.querySelectorAll(`[data-shortfall-box] button`)??[]]}focusFirst(){(this.buttons().find(e=>e.dataset.shortfallAction)??this.buttons()[0])?.focus()}close(){this.dispatchEvent(new CustomEvent(`close`))}leaveForTopUp(e){this.close();let t=()=>{e.player&&e.itemKey&&l(e.player,e.itemKey)},n=()=>{t(),window.location.href=`/#modal=store&tab=packs&from=insufficient_currency`},r=new CustomEvent(`top-up`,{detail:{go:n,remember:t},bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(r)&&n()}button(t,n,r,i){return e`<button
      type="button"
      data-shortfall-action=${t}
      class="min-h-11 flex-1 rounded-xl px-4 py-2 text-sm font-bold transition-all ${i?`bg-amber-600 text-white hover:bg-amber-700`:`border border-white/10 bg-white/5 text-white/80 hover:bg-white/10`}"
      @click=${r}
    >
      ${n}
    </button>`}renderBox(t){let r=this.leaving,i=r?n(`store.top_up_leaves_game_title`):n(`store.insufficient_currency_title`,{currency:t.currency}),o=r?n(`store.top_up_leaves_game`,{item:t.item}):n(`store.insufficient_currency_body`,{amount:t.shortfall,currency:t.currency,item:t.item}),s=r?[this.button(`stay`,n(`store.top_up_stay`),()=>this.close(),!1),this.button(`leave`,n(`store.get_plutonium`),()=>this.leaveForTopUp(t),!0)]:t.canTopUp?[t.capsPrice===void 0?a:this.button(`caps`,n(`store.buy_for_caps`,{amount:t.capsPrice}),()=>this.dispatchEvent(new CustomEvent(`buy-caps`)),!1),this.button(`top-up`,n(`store.get_plutonium`),()=>this.leaving=!0,!0)]:[this.button(`close`,n(`common.close`),()=>this.close(),!0)];return e`<div
      class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
      @click=${e=>{e.target===e.currentTarget&&this.close()}}
      @keydown=${this.onKeydown}
    >
      <div
        data-shortfall-box
        role="dialog"
        aria-modal="true"
        class="relative mx-4 w-full max-w-md rounded-2xl border border-amber-500/50 bg-surface p-6 shadow-2xl"
      >
        <button
          type="button"
          aria-label=${n(`common.close`)}
          class="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-lg text-xl leading-none text-white/50 transition-all hover:bg-white/10 hover:text-white"
          @click=${()=>this.close()}
        >
          <of-icon name="close" size="14"></of-icon>
        </button>
        <h2 class="mb-2 pr-10 text-lg font-bold text-white">${i}</h2>
        <p class="mb-2 text-sm font-medium text-amber-300">${o}</p>
        ${!r&&!t.canTopUp?e`<p class="mb-2 text-sm text-white/70">
                ${n(`store.earn_caps_hint`)}
              </p>`:a}
        <div class="mt-4 flex flex-col gap-2 sm:flex-row">${s}</div>
      </div>
    </div>`}render(){let t=this.info;return!t||t.leavesGame?a:e`<confirm-dialog
      .heading=${n(`store.insufficient_currency_title`,{currency:t.currency})}
      .message=${n(`store.insufficient_currency_body`,{amount:t.shortfall,currency:t.currency,item:t.item})}
      variant="warning"
      .wide=${!0}
      .showClose=${!0}
      .buttons=${t.canTopUp?`confirmOnly`:`none`}
      .confirmText=${t.canTopUp?n(`store.purchase_currency`,{currency:t.currency}):``}
      @cancel=${()=>this.close()}
      @confirm=${()=>this.leaveForTopUp(t)}
    ></confirm-dialog>`}};t([s({attribute:!1})],u.prototype,`info`,void 0),t([s({attribute:!1})],u.prototype,`returnFocus`,void 0),t([o()],u.prototype,`leaving`,void 0),u=t([c(`insufficient-currency-dialog`)],u);