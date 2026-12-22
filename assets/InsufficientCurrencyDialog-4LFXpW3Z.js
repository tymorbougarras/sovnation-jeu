import{Bo as e,Fo as t,Io as n,Lo as r,Ms as i,Ro as a,To as o,Uo as s,ga as c,zo as l}from"./index-BXkuUgMe.js";var u=class extends a{constructor(...e){super(...e),this.info=null,this.returnFocus=null,this.leaving=!1,this.portal=null,this.onKeydown=e=>{if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),this.close();return}if(e.key!==`Tab`)return;let t=this.buttons();if(t.length===0)return;let n=t.indexOf(document.activeElement),r=e.shiftKey?n<=0?t.length-1:n-1:n===-1||n===t.length-1?0:n+1;e.preventDefault(),t[r].focus()}}createRenderRoot(){return this}disconnectedCallback(){super.disconnectedCallback(),this.dropPortal()}updated(e){e.has(`info`)&&(this.leaving=!1);let t=this.info;t?.leavesGame?(this.portal===null&&(this.portal=document.createElement(`div`),document.body.appendChild(this.portal)),l(this.renderBox(t),this.portal),(e.has(`info`)||e.has(`leaving`))&&this.focusFirst()):this.dropPortal()}dropPortal(){this.portal!==null&&(l(s``,this.portal),this.portal.remove(),this.portal=null,this.returnFocus?.isConnected&&this.returnFocus.focus())}buttons(){return[...this.portal?.querySelectorAll(`[data-shortfall-box] button`)??[]]}focusFirst(){(this.buttons().find(e=>e.dataset.shortfallAction)??this.buttons()[0])?.focus()}close(){this.dispatchEvent(new CustomEvent(`close`))}leaveForTopUp(e){this.close();let t=()=>{e.player&&e.itemKey&&c(e.player,e.itemKey)},n=()=>{t(),window.location.href=`/#modal=store&tab=packs&from=insufficient_currency`},r=new CustomEvent(`top-up`,{detail:{go:n,remember:t},bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(r)&&n()}button(e,t,n,r){return s`<button
      type="button"
      data-shortfall-action=${e}
      class="min-h-11 flex-1 rounded-xl px-4 py-2 text-sm font-bold transition-all ${r?`bg-amber-600 text-white hover:bg-amber-700`:`border border-white/10 bg-white/5 text-white/80 hover:bg-white/10`}"
      @click=${n}
    >
      ${t}
    </button>`}renderBox(t){let n=this.leaving,r=n?i(`store.top_up_leaves_game_title`):i(`store.insufficient_currency_title`,{currency:t.currency}),a=n?i(`store.top_up_leaves_game`,{item:t.item}):i(`store.insufficient_currency_body`,{amount:t.shortfall,currency:t.currency,item:t.item}),o=n?[this.button(`stay`,i(`store.top_up_stay`),()=>this.close(),!1),this.button(`leave`,i(`store.get_plutonium`),()=>this.leaveForTopUp(t),!0)]:t.canTopUp?[t.capsPrice===void 0?e:this.button(`caps`,i(`store.buy_for_caps`,{amount:t.capsPrice}),()=>this.dispatchEvent(new CustomEvent(`buy-caps`)),!1),this.button(`top-up`,i(`store.get_plutonium`),()=>this.leaving=!0,!0)]:[this.button(`close`,i(`common.close`),()=>this.close(),!0)];return s`<div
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
          aria-label=${i(`common.close`)}
          class="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-lg text-xl leading-none text-white/50 transition-all hover:bg-white/10 hover:text-white"
          @click=${()=>this.close()}
        >
          <of-icon name="close" size="14"></of-icon>
        </button>
        <h2 class="mb-2 pr-10 text-lg font-bold text-white">${r}</h2>
        <p class="mb-2 text-sm font-medium text-amber-300">${a}</p>
        ${!n&&!t.canTopUp?s`<p class="mb-2 text-sm text-white/70">
                ${i(`store.earn_caps_hint`)}
              </p>`:e}
        <div class="mt-4 flex flex-col gap-2 sm:flex-row">${o}</div>
      </div>
    </div>`}render(){let t=this.info;return!t||t.leavesGame?e:s`<confirm-dialog
      .heading=${i(`store.insufficient_currency_title`,{currency:t.currency})}
      .message=${i(`store.insufficient_currency_body`,{amount:t.shortfall,currency:t.currency,item:t.item})}
      variant="warning"
      .wide=${!0}
      .showClose=${!0}
      .buttons=${t.canTopUp?`confirmOnly`:`none`}
      .confirmText=${t.canTopUp?i(`store.purchase_currency`,{currency:t.currency}):``}
      @cancel=${()=>this.close()}
      @confirm=${()=>this.leaveForTopUp(t)}
    ></confirm-dialog>`}};o([n({attribute:!1})],u.prototype,`info`,void 0),o([n({attribute:!1})],u.prototype,`returnFocus`,void 0),o([t()],u.prototype,`leaving`,void 0),u=o([r(`insufficient-currency-dialog`)],u);