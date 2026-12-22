import{Co as e,Fo as t,Ho as n,Il as r,Io as i,Jo as a,Lo as o,Po as s,So as c,W as l,ks as u,qo as d,vc as f,wo as p,ws as m,xo as h,zo as g}from"./index-CGh6BlUe.js";import{t as _}from"./ProfileMenuModal-B2c2JLUi.js";var v=class extends o{constructor(...e){super(...e),this.draft=``,this.busy=!1,this.error=``}createRenderRoot(){return this}willUpdate(e){e.has(`player`)&&(this.draft=this.player?.usernameBase??``,this.error=``,this.draft===``&&!this.player?.username&&this.seedFromPersona())}async seedFromPersona(){let e=d(await h.getUser().then(e=>e?.name??null).catch(()=>null));e!==null&&this.draft===``&&(this.player?.usernameBase||this.player?.username||(this.draft=e))}cooldownEnd(){let e=this.player.nextUsernameChangeAt;if(!e)return null;let t=new Date(e);return t.getTime()>Date.now()?t:null}isTemporary(){let e=this.player.usernameStatus;return(e===`premium`||e===`indefinite`)&&r(this.player.usernameBase)}formatDate(e){return e.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`})}handleInput(e){this.draft=e.target.value;let t=this.draft.trim();if(t.length===0){this.error=``;return}let n=a(t);this.error=n.isValid?``:n.error??``}async handleSave(){if(this.busy)return;let t=this.draft.trim(),n=a(t);if(!n.isValid){this.error=n.error??``;return}let r=this.player.usernameBase,i=[u(`account_modal.username_confirm_body`)];r!=null&&(t.toLowerCase()===r.toLowerCase()&&i.push(u(`account_modal.username_confirm_case_only`)),this.player.usernameStatus===`claimed`&&i.push(u(`account_modal.username_confirm_abandon`,{name:r}))),await e(i.join(` `),{heading:u(`account_modal.username_confirm_heading`),variant:`warning`,confirmText:u(`account_modal.username_confirm_button`)})&&(this.busy=!0,await this.finishSave(t,await f(t),!1))}async finishSave(t,n,r){if(n.ok){r||await this.warnBareClaimUnavailable(t,n.data),m(u(`account_modal.username_saved`)),history.replaceState(history.state,``,window.location.pathname+window.location.search),window.location.reload();return}if(n.code===`bare_taken`&&!r){if(!await e(u(`account_modal.username_bare_taken_body`,{requested:n.base}),{heading:u(`account_modal.username_bare_taken_heading`),variant:`warning`,confirmText:u(`account_modal.username_bare_taken_confirm`)})){this.busy=!1;return}await this.finishSave(t,await f(t,{acceptSuffixed:!0}),!0);return}this.busy=!1,this.error=this.errorMessage(n)}async warnBareClaimUnavailable(e,t){if(t.bareClaim!==`unavailable`)return;let n=t.nextUsernameChangeAt;await c(n===null?u(`account_modal.username_bare_unavailable_no_date`,{requested:e,name:t.username}):u(`account_modal.username_bare_unavailable`,{requested:e,name:t.username,date:this.formatDate(new Date(n))}))}errorMessage(e){switch(e.code){case`profane`:return u(`account_modal.username_error_profane`);case`taken`:return u(`account_modal.username_error_taken`);case`bare_taken`:return u(`account_modal.username_error_taken`);case`cooldown`:return e.retryAfterSeconds===null?u(`account_modal.username_error_failed`):u(`account_modal.username_error_cooldown`,{days:Math.max(1,Math.ceil(e.retryAfterSeconds/86400))});case`invalid`:return e.message??u(`account_modal.username_error_failed`);default:return u(`account_modal.username_error_failed`)}}renderNotices(){if(this.isTemporary())return this.renderNotice(u(`account_modal.username_temporary_notice`));let e=this.player.usernameClaimExpiresAt;return this.player.usernameStatus===`claimed`&&e?this.renderNotice(u(`account_modal.username_grace_warning`,{name:this.player.usernameBase??``,date:this.formatDate(new Date(e))})):g}renderNotice(e){return n`
      <div
        class="flex items-start gap-2.5 px-3 py-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-200 text-sm"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="w-4 h-4 shrink-0 mt-0.5"
          aria-hidden="true"
        >
          <path
            d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"
          />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        <span>${e}</span>
      </div>
    `}renderCooldownPill(e){let t=`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border shrink-0`;return e===null?n`<span
        class="${t} bg-green-500/10 border-green-500/30 text-green-300"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-green-400"></span>
        ${u(`account_modal.username_change_ready`)}
      </span>`:n`<span
      class="${t} bg-amber-500/10 border-amber-500/30 text-amber-300"
    >
      <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
      ${u(`account_modal.username_locked_until`,{date:this.formatDate(e)})}
    </span>`}render(){if(!this.player||this.player.usernameStatus===void 0)return g;let e=this.cooldownEnd(),t=e!==null,r=this.draft.trim(),i=!t&&!this.busy&&r.length>=3&&this.error===``;return n`
      <div class="flex flex-col gap-4">
        <div
          class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
        >
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex flex-col gap-1 min-w-0">
              <span
                class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
              >
                ${u(`account_modal.username_current_label`)}
              </span>
              ${this.player.username?n`<div
                      class="text-xl font-bold text-white leading-tight break-all"
                    >
                      ${l(this.player.username,`text-white`)}
                    </div>`:n`<div class="text-sm text-white/50">
                      ${u(`account_modal.username_not_set`)}
                    </div>`}
            </div>
            ${this.renderCooldownPill(e)}
          </div>
          ${this.renderNotices()}

          <div class="border-t border-white/10 pt-4 flex flex-col gap-2">
            <label
              for="username-panel-input"
              class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
            >
              ${u(`account_modal.username_new_label`)}
            </label>
            <input
              id="username-panel-input"
              type="text"
              .value=${this.draft}
              @input=${this.handleInput}
              @keydown=${e=>{e.key===`Enter`&&i&&this.handleSave()}}
              placeholder=${u(`account_modal.username_placeholder`)}
              maxlength=${20}
              ?disabled=${t||this.busy}
              class="w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 transition-all font-medium hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5 ${this.error?`border-red-500/50 focus:ring-red-500/40 focus:border-red-500/50`:`border-white/10 focus:ring-malibu-blue/50 focus:border-malibu-blue/50`}"
            />
            <div class="flex items-start justify-between gap-3 min-h-[1.25rem]">
              <span class="text-sm text-red-400">${this.error}</span>
              <span
                class="text-xs text-white/30 tabular-nums shrink-0 leading-5"
              >
                ${r.length}/${20}
              </span>
            </div>
            <o-button
              variant="primary"
              width="block"
              size="md"
              translationKey="account_modal.username_save"
              .disable=${!i}
              @click=${this.handleSave}
            ></o-button>
          </div>
        </div>
      </div>
    `}};p([t({attribute:!1})],v.prototype,`player`,void 0),p([s()],v.prototype,`draft`,void 0),p([s()],v.prototype,`busy`,void 0),p([s()],v.prototype,`error`,void 0),v=p([i(`username-panel`)],v);var y=class extends _{constructor(...e){super(...e),this.routerName=`change-username`,this.titleKey=`change_username_modal.title`}renderSignedIn(e){let t=e.player;return t.usernameStatus===void 0?n`
        <div class="p-6">
          <div
            class="bg-white/5 rounded-xl border border-white/10 p-8 text-center"
          >
            <p class="text-white/60 text-sm">
              ${u(`change_username_modal.unavailable`)}
            </p>
          </div>
        </div>
      `:n`
      <div class="custom-scrollbar mr-1">
        <div class="p-6">
          <username-panel .player=${t}></username-panel>
        </div>
      </div>
    `}};y=p([i(`change-username-modal`)],y);export{y as ChangeUsernameModal};