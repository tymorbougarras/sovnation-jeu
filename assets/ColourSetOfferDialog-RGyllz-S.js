import{$a as e,Bo as t,Co as n,Ds as r,Fo as i,Gi as a,Hs as o,Mo as s,No as c,Po as l,Sa as u,Xi as d,Ya as f,ba as p,cc as m,ea as h,ki as g,xo as _,z as v}from"./index-3kFF5ItG.js";import"./CapIcon-en3TMYxL.js";import"./PlutoniumIcon-uTvPrPy0.js";var y=class extends i{constructor(...e){super(...e),this.palettes={},this.selected=new Set,this.busy=!1,this.quoted=null,this.shownAmount=0,this.onDone=()=>{},this.inFlight=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.selected=new Set(this.offer.remaining)}get currency(){return this.offer.currencyType}selectionKey(){return[...this.selected].sort().join(`,`)}price(){let e=h(this.pattern,this.currency),t=e?.price??0,n=e?.listPrice??t,r=this.offer.remaining.every(e=>this.selected.has(e)),i=p(n,t,this.selected.size,r);return this.quoted!==null&&this.quoted.key===this.selectionKey()?{...i,amount:this.quoted.amount}:i}toggle(e){if(this.busy)return;let t=new Set(this.selected);t.has(e)?t.delete(e):t.add(e),this.selected=t}finish(e){this.remove(),this.onDone(e)}dismiss(){this.busy||this.finish(`closed`)}async buy(){this.busy||this.selected.size===0||(this.busy=!0,this.inFlight=this.purchase().finally(()=>{this.busy=!1,this.inFlight=null}),await this.inFlight)}async repriceFromCatalog(){let e=(await a())?.patterns[this.pattern.name];e!==void 0&&(this.pattern=e)}async purchase(){let t=this.offer.remaining.filter(e=>this.selected.has(e)),n=this.selectionKey(),i=this.boughtAs,a=await m(this.pattern.name,t,this.currency,{expectedAmount:this.shownAmount,platform:f()},()=>e()===i);if(a.ok){await _(r(`store.colour_set.success`,{count:t.length,name:d(`territory_patterns.pattern`,this.pattern.name)})),this.finish(`bought`);return}switch(a.code){case`price_changed`:{this.quoted=a.amount===void 0?null:{key:n,amount:a.amount};let e=this.repriceFromCatalog();await _(r(`store.price_changed`)),await e;return}case`offer_unavailable`:await _(r(`store.colour_set.expired`)),this.finish(`closed`);return;case`insufficient_balance`:await _(r(`store.colour_set.insufficient`)),this.finish(`closed`);return;case`debt`:await _(r(`store.pack_debt`,{debt:a.debt})),this.finish(`closed`);return;case`cancelled`:{let e=await g(i);await _(r(e)),e===`store.account_changed`?this.finish(`bought`):e===`store.login_required`&&this.finish(`closed`);return}case`unconfirmed`:await _(r(`store.colour_set.unconfirmed`)),this.finish(`bought`);return;case`already_owned`:await _(r(`store.already_owned`)),this.finish(`bought`);return;default:await _(r(`store.purchase_failed`));return}}render(){let{amount:e,listAmount:n,percentOff:i}=this.price();this.shownAmount=e;let a=this.selected.size,o=this.offer.remaining.every(e=>this.selected.has(e)),s=d(`territory_patterns.pattern`,this.pattern.name),c=this.currency===`hard`?t`<plutonium-icon .size=${20}></plutonium-icon>`:t`<cap-icon .size=${20}></cap-icon>`;return t`
      <div
        class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
        @click=${e=>{e.target===e.currentTarget&&this.dismiss()}}
      >
        <div
          role="dialog"
          aria-modal="true"
          class="relative mx-4 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-amber-500/50 bg-surface p-6 shadow-2xl"
        >
          <h2 class="mb-1 text-lg font-bold text-white">
            ${r(`store.colour_set.title`,{name:s})}
          </h2>
          <p class="mb-4 text-sm text-white/70">
            ${r(`store.colour_set.subtitle`)}
          </p>
          <div class="mb-4 grid grid-cols-3 gap-2">
            ${this.offer.remaining.map(e=>t`<label
                  class="flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 ${this.selected.has(e)?`border-amber-400 bg-amber-400/10`:`border-white/10 bg-white/5`}"
                >
                  ${v({name:this.pattern.name,patternData:this.pattern.pattern,colorPalette:this.palettes[e]},64,64)}
                  <span class="flex items-center gap-1 text-xs text-white">
                    <input
                      type="checkbox"
                      data-offer-colour=${e}
                      .checked=${this.selected.has(e)}
                      ?disabled=${this.busy}
                      @change=${()=>this.toggle(e)}
                    />
                    ${d(`territory_patterns.color_palette`,e)}
                  </span>
                </label>`)}
          </div>
          <p data-offer-label class="mb-1 text-sm font-bold text-amber-300">
            ${o?r(`store.colour_set.all_off`,{count:a,percent:i}):r(`store.colour_set.each_off`,{percent:i})}
          </p>
          <p
            data-offer-price
            class="mb-5 flex items-center gap-2 text-lg font-black text-white"
          >
            ${c}<span>${e.toLocaleString()}</span>
            ${a>0&&n>e?t`<s
                    class="text-sm font-semibold text-white/55 decoration-aquarius decoration-2"
                    ><span class="sr-only"
                      >${r(`store.sale_was`)} </span
                    >${n.toLocaleString()}</s
                  >`:``}
          </p>
          <div class="flex gap-3">
            <button
              data-offer-dismiss
              ?disabled=${this.busy}
              @click=${()=>this.dismiss()}
              class="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white/60 transition-all hover:bg-white/10 hover:text-white/80 disabled:pointer-events-none disabled:opacity-50"
            >
              ${r(`store.colour_set.no_thanks`)}
            </button>
            <button
              data-offer-buy
              ?disabled=${a===0||this.busy}
              @click=${()=>void this.buy()}
              class="flex-1 rounded-xl border-0 bg-amber-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-700 disabled:pointer-events-none disabled:opacity-50"
            >
              ${r(`store.colour_set.buy`,{count:a})}
            </button>
          </div>
        </div>
      </div>
    `}};n([c({attribute:!1})],y.prototype,`offer`,void 0),n([c({attribute:!1})],y.prototype,`pattern`,void 0),n([c({attribute:!1})],y.prototype,`palettes`,void 0),n([c({attribute:!1})],y.prototype,`boughtAs`,void 0),n([s()],y.prototype,`selected`,void 0),n([s()],y.prototype,`busy`,void 0),n([s()],y.prototype,`quoted`,void 0),y=n([l(`colour-set-offer-dialog`)],y);var b=()=>document.querySelector(`colour-set-offer-dialog`);async function x(){for(let e=b();e?.inFlight;e=b())await e.inFlight}async function S(){return await x(),`closed`}async function C(e,t,n,r){await x(),b()?.dismiss();let i=document.createElement(`colour-set-offer-dialog`);return i.offer=e,i.pattern=t,i.palettes=n,i.boughtAs=r,new Promise(e=>{i.onDone=e,document.body.appendChild(i)})}async function w(e,t,n,r,i){let a=await o();if(a===!1)return S();let s=u(a,e.name,r);return s===null||s.currencyType!==t?S():C(s,e,n,i)}export{y as ColourSetOfferDialog,w as offerColourSetAfterPurchase,C as showColourSetOffer};