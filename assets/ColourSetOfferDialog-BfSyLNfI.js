import{Dc as e,Eo as t,Ha as n,Jo as r,Sa as i,So as a,Wa as o,X as s,Xo as c,Zi as l,cc as u,ds as d,fs as f,ms as p,pa as m,ps as h,qc as g,va as _,ys as v}from"./index-CQNKHKci.js";import"./CapIcon-LmRmvvQN.js";import"./PlutoniumIcon-g1RHelAH.js";var y=class extends p{constructor(...e){super(...e),this.palettes={},this.selected=new Set,this.busy=!1,this.quoted=null,this.shownAmount=0,this.onDone=()=>{},this.inFlight=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.selected=new Set(this.offer.remaining)}get currency(){return this.offer.currencyType}selectionKey(){return[...this.selected].sort().join(`,`)}price(){let e=i(this.pattern,this.currency),t=e?.price??0,r=e?.listPrice??t,a=this.offer.remaining.every(e=>this.selected.has(e)),o=n(r,t,this.selected.size,a);return this.quoted!==null&&this.quoted.key===this.selectionKey()?{...o,amount:this.quoted.amount}:o}toggle(e){if(this.busy)return;let t=new Set(this.selected);t.has(e)?t.delete(e):t.add(e),this.selected=t}finish(e){this.remove(),this.onDone(e)}dismiss(){this.busy||this.finish(`closed`)}async buy(){this.busy||this.selected.size===0||(this.busy=!0,this.inFlight=this.purchase().finally(()=>{this.busy=!1,this.inFlight=null}),await this.inFlight)}async repriceFromCatalog(){let e=(await m())?.patterns[this.pattern.name];e!==void 0&&(this.pattern=e)}async purchase(){let e=this.offer.remaining.filter(e=>this.selected.has(e)),n=this.selectionKey(),i=this.boughtAs,o=await g(this.pattern.name,e,this.currency,{expectedAmount:this.shownAmount,platform:a()},()=>t()===i);if(o.ok){await r(u(`store.colour_set.success`,{count:e.length,name:_(`territory_patterns.pattern`,this.pattern.name)})),this.finish(`bought`);return}switch(o.code){case`price_changed`:{this.quoted=o.amount===void 0?null:{key:n,amount:o.amount};let e=this.repriceFromCatalog();await r(u(`store.price_changed`)),await e;return}case`offer_unavailable`:await r(u(`store.colour_set.expired`)),this.finish(`closed`);return;case`insufficient_balance`:await r(u(`store.colour_set.insufficient`)),this.finish(`closed`);return;case`debt`:await r(u(`store.pack_debt`,{debt:o.debt})),this.finish(`closed`);return;case`cancelled`:{let e=await l(i);await r(u(e)),e===`store.account_changed`?this.finish(`bought`):e===`store.login_required`&&this.finish(`closed`);return}case`unconfirmed`:await r(u(`store.colour_set.unconfirmed`)),this.finish(`bought`);return;case`already_owned`:await r(u(`store.already_owned`)),this.finish(`bought`);return;default:await r(u(`store.purchase_failed`));return}}render(){let{amount:e,listAmount:t,percentOff:n}=this.price();this.shownAmount=e;let r=this.selected.size,i=this.offer.remaining.every(e=>this.selected.has(e)),a=_(`territory_patterns.pattern`,this.pattern.name),o=this.currency===`hard`?v`<plutonium-icon .size=${20}></plutonium-icon>`:v`<cap-icon .size=${20}></cap-icon>`;return v`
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
            ${u(`store.colour_set.title`,{name:a})}
          </h2>
          <p class="mb-4 text-sm text-white/70">
            ${u(`store.colour_set.subtitle`)}
          </p>
          <div class="mb-4 grid grid-cols-3 gap-2">
            ${this.offer.remaining.map(e=>v`<label
                  class="flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 ${this.selected.has(e)?`border-amber-400 bg-amber-400/10`:`border-white/10 bg-white/5`}"
                >
                  ${s({name:this.pattern.name,patternData:this.pattern.pattern,colorPalette:this.palettes[e]},64,64)}
                  <span class="flex items-center gap-1 text-xs text-white">
                    <input
                      type="checkbox"
                      data-offer-colour=${e}
                      .checked=${this.selected.has(e)}
                      ?disabled=${this.busy}
                      @change=${()=>this.toggle(e)}
                    />
                    ${_(`territory_patterns.color_palette`,e)}
                  </span>
                </label>`)}
          </div>
          <p data-offer-label class="mb-1 text-sm font-bold text-amber-300">
            ${i?u(`store.colour_set.all_off`,{count:r,percent:n}):u(`store.colour_set.each_off`,{percent:n})}
          </p>
          <p
            data-offer-price
            class="mb-5 flex items-center gap-2 text-lg font-black text-white"
          >
            ${o}<span>${e.toLocaleString()}</span>
            ${r>0&&t>e?v`<s
                    class="text-sm font-semibold text-white/55 decoration-aquarius decoration-2"
                    ><span class="sr-only"
                      >${u(`store.sale_was`)} </span
                    >${t.toLocaleString()}</s
                  >`:``}
          </p>
          <div class="flex gap-3">
            <button
              data-offer-dismiss
              ?disabled=${this.busy}
              @click=${()=>this.dismiss()}
              class="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white/60 transition-all hover:bg-white/10 hover:text-white/80 disabled:pointer-events-none disabled:opacity-50"
            >
              ${u(`store.colour_set.no_thanks`)}
            </button>
            <button
              data-offer-buy
              ?disabled=${r===0||this.busy}
              @click=${()=>void this.buy()}
              class="flex-1 rounded-xl border-0 bg-amber-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-700 disabled:pointer-events-none disabled:opacity-50"
            >
              ${u(`store.colour_set.buy`,{count:r})}
            </button>
          </div>
        </div>
      </div>
    `}};c([f({attribute:!1})],y.prototype,`offer`,void 0),c([f({attribute:!1})],y.prototype,`pattern`,void 0),c([f({attribute:!1})],y.prototype,`palettes`,void 0),c([f({attribute:!1})],y.prototype,`boughtAs`,void 0),c([d()],y.prototype,`selected`,void 0),c([d()],y.prototype,`busy`,void 0),c([d()],y.prototype,`quoted`,void 0),y=c([h(`colour-set-offer-dialog`)],y);var b=()=>document.querySelector(`colour-set-offer-dialog`);async function x(){for(let e=b();e?.inFlight;e=b())await e.inFlight}async function S(){return await x(),`closed`}async function C(e,t,n,r){await x(),b()?.dismiss();let i=document.createElement(`colour-set-offer-dialog`);return i.offer=e,i.pattern=t,i.palettes=n,i.boughtAs=r,new Promise(e=>{i.onDone=e,document.body.appendChild(i)})}async function w(t,n,r,i,a){let s=await e();if(s===!1)return S();let c=o(s,t.name,i);return c===null||c.currencyType!==n?S():C(c,t,r,a)}export{y as ColourSetOfferDialog,w as offerColourSetAfterPurchase,C as showColourSetOffer};