import{Eo as e,Es as t,Gi as n,Ha as r,Ii as i,Ka as a,Ks as o,O as s,Vi as c,bi as l,bo as u,da as d,fs as f,go as p,mo as m,pa as h,vo as g,xo as _,yo as v}from"./index-CuzJZcOD.js";import"./CapIcon-Bd1AKQdK.js";import"./PlutoniumIcon-DdM3j59o.js";var y=class extends _{constructor(...e){super(...e),this.palettes={},this.selected=new Set,this.busy=!1,this.quoted=null,this.shownAmount=0,this.onDone=()=>{},this.inFlight=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.selected=new Set(this.offer.remaining)}get currency(){return this.offer.currencyType}selectionKey(){return[...this.selected].sort().join(`,`)}price(){let e=n(this.pattern,this.currency),t=e?.price??0,r=e?.listPrice??t,i=this.offer.remaining.every(e=>this.selected.has(e)),a=d(r,t,this.selected.size,i);return this.quoted!==null&&this.quoted.key===this.selectionKey()?{...a,amount:this.quoted.amount}:a}toggle(e){if(this.busy)return;let t=new Set(this.selected);t.has(e)?t.delete(e):t.add(e),this.selected=t}finish(e){this.remove(),this.onDone(e)}dismiss(){this.busy||this.finish(`closed`)}async buy(){this.busy||this.selected.size===0||(this.busy=!0,this.inFlight=this.purchase().finally(()=>{this.busy=!1,this.inFlight=null}),await this.inFlight)}async repriceFromCatalog(){let e=(await i())?.patterns[this.pattern.name];e!==void 0&&(this.pattern=e)}async purchase(){let e=this.offer.remaining.filter(e=>this.selected.has(e)),t=this.selectionKey(),n=this.boughtAs,i=await o(this.pattern.name,e,this.currency,{expectedAmount:this.shownAmount,platform:r()},()=>a()===n);if(i.ok){await m(f(`store.colour_set.success`,{count:e.length,name:c(`territory_patterns.pattern`,this.pattern.name)})),this.finish(`bought`);return}switch(i.code){case`price_changed`:{this.quoted=i.amount===void 0?null:{key:t,amount:i.amount};let e=this.repriceFromCatalog();await m(f(`store.price_changed`)),await e;return}case`offer_unavailable`:await m(f(`store.colour_set.expired`)),this.finish(`closed`);return;case`insufficient_balance`:await m(f(`store.colour_set.insufficient`)),this.finish(`closed`);return;case`debt`:await m(f(`store.pack_debt`,{debt:i.debt})),this.finish(`closed`);return;case`cancelled`:{let e=await l(n);await m(f(e)),e===`store.account_changed`?this.finish(`bought`):e===`store.login_required`&&this.finish(`closed`);return}case`unconfirmed`:await m(f(`store.colour_set.unconfirmed`)),this.finish(`bought`);return;case`already_owned`:await m(f(`store.already_owned`)),this.finish(`bought`);return;default:await m(f(`store.purchase_failed`));return}}render(){let{amount:t,listAmount:n,percentOff:r}=this.price();this.shownAmount=t;let i=this.selected.size,a=this.offer.remaining.every(e=>this.selected.has(e)),o=c(`territory_patterns.pattern`,this.pattern.name),l=this.currency===`hard`?e`<plutonium-icon .size=${20}></plutonium-icon>`:e`<cap-icon .size=${20}></cap-icon>`;return e`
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
            ${f(`store.colour_set.title`,{name:o})}
          </h2>
          <p class="mb-4 text-sm text-white/70">
            ${f(`store.colour_set.subtitle`)}
          </p>
          <div class="mb-4 grid grid-cols-3 gap-2">
            ${this.offer.remaining.map(t=>e`<label
                  class="flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 ${this.selected.has(t)?`border-amber-400 bg-amber-400/10`:`border-white/10 bg-white/5`}"
                >
                  ${s({name:this.pattern.name,patternData:this.pattern.pattern,colorPalette:this.palettes[t]},64,64)}
                  <span class="flex items-center gap-1 text-xs text-white">
                    <input
                      type="checkbox"
                      data-offer-colour=${t}
                      .checked=${this.selected.has(t)}
                      ?disabled=${this.busy}
                      @change=${()=>this.toggle(t)}
                    />
                    ${c(`territory_patterns.color_palette`,t)}
                  </span>
                </label>`)}
          </div>
          <p data-offer-label class="mb-1 text-sm font-bold text-amber-300">
            ${a?f(`store.colour_set.all_off`,{count:i,percent:r}):f(`store.colour_set.each_off`,{percent:r})}
          </p>
          <p
            data-offer-price
            class="mb-5 flex items-center gap-2 text-lg font-black text-white"
          >
            ${l}<span>${t.toLocaleString()}</span>
            ${i>0&&n>t?e`<s
                    class="text-sm font-semibold text-white/55 decoration-aquarius decoration-2"
                    ><span class="sr-only"
                      >${f(`store.sale_was`)} </span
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
              ${f(`store.colour_set.no_thanks`)}
            </button>
            <button
              data-offer-buy
              ?disabled=${i===0||this.busy}
              @click=${()=>void this.buy()}
              class="flex-1 rounded-xl border-0 bg-amber-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-700 disabled:pointer-events-none disabled:opacity-50"
            >
              ${f(`store.colour_set.buy`,{count:i})}
            </button>
          </div>
        </div>
      </div>
    `}};p([v({attribute:!1})],y.prototype,`offer`,void 0),p([v({attribute:!1})],y.prototype,`pattern`,void 0),p([v({attribute:!1})],y.prototype,`palettes`,void 0),p([v({attribute:!1})],y.prototype,`boughtAs`,void 0),p([g()],y.prototype,`selected`,void 0),p([g()],y.prototype,`busy`,void 0),p([g()],y.prototype,`quoted`,void 0),y=p([u(`colour-set-offer-dialog`)],y);var b=()=>document.querySelector(`colour-set-offer-dialog`);async function x(){for(let e=b();e?.inFlight;e=b())await e.inFlight}async function S(){return await x(),`closed`}async function C(e,t,n,r){await x(),b()?.dismiss();let i=document.createElement(`colour-set-offer-dialog`);return i.offer=e,i.pattern=t,i.palettes=n,i.boughtAs=r,new Promise(e=>{i.onDone=e,document.body.appendChild(i)})}async function w(e,n,r,i,a){let o=await t();if(o===!1)return S();let s=h(o,e.name,i);return s===null||s.currencyType!==n?S():C(s,e,r,a)}export{y as ColourSetOfferDialog,w as offerColourSetAfterPurchase,C as showColourSetOffer};