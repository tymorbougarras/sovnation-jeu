import{Bo as e,Co as t,Fo as n,Go as r,Io as i,Ks as a,Lo as o,Ms as s,Ro as c,So as l,To as u,Uo as d,Us as f,Zc as p,_o as m,bc as h,eo as g,es as _,ka as v,lc as y,po as b,sl as x,vc as S,xc as C,zo as w}from"./index-BXkuUgMe.js";import{n as T,t as E}from"./LinkResult-AFV6mera.js";import{n as D}from"./OwnLevelBadge-BcynjrDn.js";import{t as O}from"./StyledSelect-CorY7Bli.js";import{t as k}from"./ProfileMenuModal-BMZ-Y_SI.js";var A=class extends c{constructor(...e){super(...e),this.typedWord=``,this.portal=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.portal=document.createElement(`div`),document.body.appendChild(this.portal)}disconnectedCallback(){super.disconnectedCallback(),this.portal&&=(w(d``,this.portal),this.portal.remove(),null)}render(){return this.portal&&w(this.renderOverlay(),this.portal),d``}confirmWord(){return s(`account_modal.delete_account_confirm_word`)}wordMatches(){return this.typedWord.trim().toUpperCase()===this.confirmWord().toUpperCase()}renderOverlay(){let e=this.confirmWord();return d`
      <div
        class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
        @click=${e=>{e.target===e.currentTarget&&this.handleCancel()}}
      >
        <div
          class="relative mx-4 w-full max-w-md max-h-[90vh] overflow-y-auto p-6 rounded-2xl border border-red-500/50 bg-surface shadow-2xl"
        >
          <h2 class="text-lg font-bold text-white mb-2">
            ${s(`account_modal.delete_account_title`)}
          </h2>
          <p class="text-sm font-medium text-red-300 mb-3">
            ${s(`account_modal.delete_account_warning`)}
          </p>
          <p class="text-sm font-medium text-red-300 mb-5">
            ${s(`account_modal.delete_account_purchases_warning`)}
          </p>
          <label class="block mb-5">
            <span class="text-white/50 text-xs">
              ${s(`account_modal.delete_account_type_to_confirm`,{word:e})}
            </span>
            <input
              type="text"
              .value=${this.typedWord}
              @input=${e=>this.typedWord=e.target.value}
              placeholder=${e}
              autocomplete="off"
              class="mt-1.5 w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-red-500/50 text-sm"
            />
          </label>
          <div class="flex gap-3">
            <button
              @click=${()=>this.handleCancel()}
              class="flex-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80 transition-all"
            >
              ${s(`common.cancel`)}
            </button>
            <button
              @click=${()=>this.handleConfirm()}
              ?disabled=${!this.wordMatches()}
              class="flex-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-red-600 text-white hover:bg-red-700 transition-all disabled:opacity-50 disabled:pointer-events-none border-0"
            >
              ${s(`account_modal.delete_account_confirm_button`)}
            </button>
          </div>
        </div>
      </div>
    `}handleConfirm(){this.wordMatches()&&this.dispatchEvent(new CustomEvent(`confirm`))}handleCancel(){this.dispatchEvent(new CustomEvent(`cancel`))}};u([n()],A.prototype,`typedWord`,void 0),A=u([o(`delete-account-dialog`)],A);var j=class extends c{constructor(...e){super(...e),this.audiences=[],this.audience=``,this.token=null,this.busy=!1,this.copied=!1,this.errorKey=null,this.expiryTimer=null,this.handleAudienceChange=e=>{this.audience=e,this.clearToken(),this.errorKey=null},this.handleGenerate=async()=>{if(this.busy)return;this.busy=!0,this.errorKey=null,this.clearToken();let e=this.audience,t=await f(e);if(this.busy=!1,e!==this.audience)return;if(!t.ok){this.errorKey=t.code===`rate_limited`?`account_modal.identity_token_rate_limited`:t.code===`logged_out`?`account_modal.identity_token_logged_out`:`account_modal.identity_token_failed`;return}this.token=t.data.token;let n=Date.parse(t.data.expiresAt)-Date.now();this.expiryTimer=setTimeout(()=>this.clearToken(),Math.max(n,0))},this.handleCopy=async()=>{if(this.token)try{await _(this.token,()=>this.copied=!0,()=>this.copied=!1)}catch{}}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.loadAudiences()}disconnectedCallback(){this.clearToken(),super.disconnectedCallback()}async loadAudiences(){let e=await y();this.audiences=e,e.includes(this.audience)||(this.audience=e[0]??``,this.clearToken())}render(){return this.audiences.length===0?e:d`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="text-white font-medium">
          ${s(`account_modal.identity_token_title`)}
        </div>
        <div class="text-white/50 text-sm mt-1">
          ${s(`account_modal.identity_token_desc`)}
        </div>
        <div class="mt-4 flex items-center gap-3">
          ${O({options:this.audiences.map(e=>({value:e,label:e})),value:this.audience,onChange:this.handleAudienceChange,ariaLabel:s(`account_modal.identity_token_site`),className:`flex-1`})}
          <o-button
            variant="primary"
            size="sm"
            translationKey="account_modal.identity_token_generate"
            .disable=${this.busy}
            @click=${this.handleGenerate}
          ></o-button>
        </div>
        ${this.errorKey?d`<div class="text-red-400 text-sm mt-3">
                ${s(this.errorKey)}
              </div>`:e}
        ${this.token?this.renderToken(this.token):e}
      </div>
    `}renderToken(e){return d`
      <div class="mt-4 flex items-center gap-3">
        <input
          type="text"
          readonly
          .value=${e}
          aria-label=${s(`account_modal.identity_token_title`)}
          @focus=${e=>e.target.select()}
          class="flex-1 min-w-0 px-3 py-1.5 bg-black/40 border border-white/20 rounded-lg text-white text-xs font-mono focus:outline-none focus:border-blue-500"
        />
        <o-button
          variant="secondary"
          size="sm"
          translationKey=${this.copied?`account_modal.identity_token_copied`:`account_modal.identity_token_copy`}
          @click=${this.handleCopy}
        ></o-button>
      </div>
      <div class="text-white/50 text-xs mt-2">
        ${s(`account_modal.identity_token_note`,{site:this.audience})}
      </div>
    `}clearToken(){this.expiryTimer!==null&&(clearTimeout(this.expiryTimer),this.expiryTimer=null),this.token=null,this.copied=!1}};u([n()],j.prototype,`audiences`,void 0),u([n()],j.prototype,`audience`,void 0),u([n()],j.prototype,`token`,void 0),u([n()],j.prototype,`busy`,void 0),u([n()],j.prototype,`copied`,void 0),u([n()],j.prototype,`errorKey`,void 0),j=u([o(`identity-token-card`)],j);var M={levelHidden:{save:e=>S(e),failedKey:`account_modal.level_visibility_failed`},searchHidden:{save:e=>C(e),failedKey:`account_modal.search_visibility_failed`}},N=class extends c{constructor(...e){super(...e),this.player=null,this.user=null,this.email=``,this.consentBusy=!1,this.privacyBusy={levelHidden:!1,searchHidden:!1},this.deleteDialogOpen=!1,this.deleteBusy=!1,this.handleDeleteAccount=async()=>{if(this.deleteDialogOpen=!1,this.deleteBusy)return;this.deleteBusy=!0;let e=await a();if(this.deleteBusy=!1,e.ok){g(),await t(s(`account_modal.delete_account_scheduled`)),window.location.replace(`/`);return}if(e.code===`logged_out`){g(),window.location.replace(`/`);return}e.code===`forbidden`&&e.message!==void 0?await t(e.message):e.code===`rate_limited`?await t(s(`account_modal.delete_account_rate_limited`)):await t(s(`account_modal.delete_account_failed`))},this.handleEmailInput=e=>{this.email=e.target.value},this.handleSubmit=async()=>{if(!this.email){await t(s(`account_modal.enter_email_address`));return}await t(await m(this.email)?s(`account_modal.recovery_email_sent`,{email:this.email}):s(`account_modal.failed_to_send_recovery_email`))},this.handleLinkGoogle=async()=>{await b()||await t(s(`account_modal.link_google_failed`))}}createRenderRoot(){return this}closeDialogs(){this.deleteDialogOpen=!1}disconnectedCallback(){this.closeDialogs(),super.disconnectedCallback()}isSteamPrimary(){return v(this.user??void 0)}render(){return d`
      <div class="flex flex-col gap-6">
        ${this.renderMarketingCard()} ${this.renderPrivacyCard()}
        ${this.renderStoreCard()}
        <identity-token-card></identity-token-card>
        ${this.renderDeleteAccountCard()}
      </div>
    `}renderMarketingCard(){let t=this.player?.marketingConsent;if(!t)return e;let n=t.hasEmail,r=t.consented===`approved`,i=!n&&this.isSteamPrimary();return d`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <!-- Centred against the title+description block, like the delete card. -->
        <div class="flex items-center justify-between gap-4">
          <div class="flex-1">
            <div class="text-white font-medium">
              ${s(`account_modal.marketing_title`)}
            </div>
            <div class="text-white/50 text-sm mt-1">
              ${s(n?`account_modal.marketing_desc`:i?`account_modal.marketing_no_email_steam`:`account_modal.marketing_no_email`)}
            </div>
          </div>
          ${n||i?d`<button
                  role="switch"
                  aria-checked=${r?`true`:`false`}
                  aria-label=${s(`account_modal.marketing_title`)}
                  ?disabled=${this.consentBusy||i}
                  @click=${()=>this.setConsent(!r)}
                  class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 disabled:opacity-60 ${r?`bg-malibu-blue shadow-[var(--shadow-malibu-blue-pill)]`:`bg-white/15`}"
                >
                  <span
                    class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-150 ${r?`translate-x-6`:`translate-x-1`}"
                  ></span>
                </button>`:e}
        </div>
        ${n||this.isSteamPrimary()?e:this.renderEmailBinding()}
      </div>
    `}renderPrivacyCard(){let t=this.player?.levelHidden,n=this.player?.searchHidden;return t===void 0&&n===void 0?e:d`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div
          class="text-xs text-white/40 uppercase tracking-widest font-bold mb-4"
        >
          ${s(`account_modal.privacy_title`)}
        </div>
        ${t===void 0?e:d`${this.renderPrivacySwitchRow(s(`account_modal.level_visibility_title`),s(`account_modal.level_visibility_desc`),!t,this.privacyBusy.levelHidden,e=>this.setPrivacyShown(`levelHidden`,e))}
              ${this.renderLevelPreview(!t)}`}
        ${n===void 0?e:d`<div
                class=${t===void 0?``:`mt-4 pt-4 border-t border-white/10`}
              >
                ${this.renderPrivacySwitchRow(s(`account_modal.search_visibility_title`),s(`account_modal.search_visibility_desc`),!n,this.privacyBusy.searchHidden,e=>this.setPrivacyShown(`searchHidden`,e))}
              </div>`}
      </div>
    `}renderStoreCard(){return x()?d`
      <div
        class="bg-white/5 rounded-xl border border-white/10 p-6"
        data-store-settings
      >
        <div
          class="text-xs text-white/40 uppercase tracking-widest font-bold mb-4"
        >
          ${s(`account_modal.store_settings_title`)}
        </div>
        ${this.renderPrivacySwitchRow(s(`account_modal.sale_banners_title`),s(`account_modal.sale_banners_desc`),!new p().hideSaleBanners(),!1,e=>this.setSaleBannersShown(e))}
      </div>
    `:e}setSaleBannersShown(e){new p().setHideSaleBanners(!e),this.requestUpdate()}renderPrivacySwitchRow(e,t,n,r,i){return d`
      <div class="flex items-center justify-between gap-4">
        <div class="flex-1">
          <div class="text-white font-medium">${e}</div>
          <div class="text-white/50 text-sm mt-1">${t}</div>
        </div>
        <button
          role="switch"
          aria-checked=${n?`true`:`false`}
          aria-label=${e}
          ?disabled=${r}
          @click=${()=>i(!n)}
          class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 disabled:opacity-60 ${n?`bg-malibu-blue shadow-[var(--shadow-malibu-blue-pill)]`:`bg-white/15`}"
        >
          <span
            class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-150 ${n?`translate-x-6`:`translate-x-1`}"
          ></span>
        </button>
      </div>
    `}renderLevelPreview(t){let n=this.player?.progress;return n===void 0?e:d`
      <div
        class="level-visibility-preview mt-4 flex items-center gap-3 rounded-lg bg-black/20 border border-white/5 px-4 py-3"
        aria-hidden="true"
      >
        <span
          class="text-[10px] uppercase tracking-widest font-bold text-white/40"
          >${s(`account_modal.level_visibility_others_see`)}</span
        >
        <span class="flex items-center gap-1.5 text-white font-semibold">
          ${t?d`<level-badge
                  class="shrink-0"
                  .level=${n.level}
                  .prestige=${n.prestige}
                  ?legend=${n.legend}
                  size="24"
                ></level-badge>`:e}
          ${this.player?.username??``}
        </span>
        ${t?e:d`<span class="ml-auto text-xs text-white/40"
                >${s(`account_modal.level_visibility_hidden`)}</span
              >`}
      </div>
    `}renderEmailBinding(){return d`
      <div class="mt-4 space-y-3">
        ${this.renderEmailField()}
        <div class="flex items-center gap-4 py-1">
          <div class="h-px bg-white/10 flex-1"></div>
          <span
            class="text-[10px] uppercase tracking-widest text-white/30 font-bold"
          >
            ${s(`account_modal.or`)}
          </span>
          <div class="h-px bg-white/10 flex-1"></div>
        </div>
        ${this.user?.google?e:T(this.handleLinkGoogle,x()?`account_modal.link_google_on_web`:`account_modal.link_google`)}
      </div>
    `}renderEmailField(){return d`
      <input
        type="email"
        .value=${this.email}
        @input=${this.handleEmailInput}
        placeholder=${s(`account_modal.email_placeholder`)}
        class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-medium hover:bg-white/10"
      />
      <o-button
        variant="primary"
        width="block"
        size="md"
        translationKey="account_modal.get_magic_link"
        @click=${this.handleSubmit}
      ></o-button>
    `}renderDeleteAccountCard(){return r.isOnGamePortal()||l.isOnSteam()?e:d`
      <div class="bg-white/5 rounded-xl border border-red-500/30 p-6">
        <!-- The button is one line against a two-line block, so centre it
             rather than pinning it to the first line. -->
        <div class="flex items-center justify-between gap-4">
          <div class="flex-1">
            <div class="text-white font-medium">
              ${s(`account_modal.delete_account_title`)}
            </div>
            <div class="text-white/50 text-sm mt-1">
              ${s(`account_modal.delete_account_desc`)}
            </div>
          </div>
          <o-button
            variant="danger"
            size="sm"
            translationKey="account_modal.delete_account_title"
            .disable=${this.deleteBusy}
            @click=${()=>{this.deleteDialogOpen=!0}}
          ></o-button>
        </div>
      </div>
      ${this.deleteDialogOpen?d`<delete-account-dialog
              @confirm=${this.handleDeleteAccount}
              @cancel=${()=>{this.deleteDialogOpen=!1}}
            ></delete-account-dialog>`:e}
    `}async setConsent(e){let t=this.player?.marketingConsent;if(!t||!t.hasEmail||this.consentBusy)return;let n=t.consented,r=e?`approved`:`denied`;n!==r&&(this.consentBusy=!0,t.consented=r,this.requestUpdate(),await h(e)||(t.consented=n),this.consentBusy=!1,this.requestUpdate())}async setPrivacyShown(e,n){let r=this.player;if(!r||r[e]===void 0||this.privacyBusy[e])return;let i=r[e],a=!n;if(i===a)return;let o=M[e];this.privacyBusy={...this.privacyBusy,[e]:!0},r[e]=a;let c=await o.save(a);r[e]=c.ok?c.hidden:i,this.privacyBusy={...this.privacyBusy,[e]:!1},c.ok&&e===`levelHidden`&&D(),!c.ok&&c.code===`failed`&&await t(s(o.failedKey))}};u([i({attribute:!1})],N.prototype,`player`,void 0),u([i({attribute:!1})],N.prototype,`user`,void 0),u([n()],N.prototype,`email`,void 0),u([n()],N.prototype,`consentBusy`,void 0),u([n()],N.prototype,`privacyBusy`,void 0),u([n()],N.prototype,`deleteDialogOpen`,void 0),u([n()],N.prototype,`deleteBusy`,void 0),N=u([o(`account-settings-panel`)],N);var P=class extends k{constructor(...e){super(...e),this.routerName=`account-settings`,this.titleKey=`account_settings_modal.title`}renderSignedIn(e){return d`
      <div class="custom-scrollbar mr-1">
        <div class="p-6">
          <account-settings-panel
            .player=${e.player}
            .user=${e.user}
          ></account-settings-panel>
        </div>
      </div>
    `}onOpenExtra(e){E(e)}onClose(){this.querySelector(`account-settings-panel`)?.closeDialogs()}};P=u([o(`account-settings-modal`)],P);export{P as AccountSettingsModal};