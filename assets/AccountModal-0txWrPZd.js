const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PrestigeFlow-BJ-CdHQR.js","./index-3kFF5ItG.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-ca4zNeqz.css","./PlayerProfileModal-CGJBDxZO.js","./Format-Dhp90E0J.js","./GameStatsModal-DsUhiudG.js","./ProgressionAccount-CytRJBFE.js","./ModalHeader-CC5W4dCC.js","./CopyButton-Cz5uL7Rj.js","./LeaderboardModal-BlwEOFxX.js","./LeaderboardTribeTable-PXhCad23.js","./FfaSeason-Bi6C5tRv.js","./OfstatsCredit-CQDK5U2K.js","./RewardClaims-B7x09iW_.js","./CapIcon-en3TMYxL.js","./CosmeticPreview-DxPd1bUC.js","./PlutoniumIcon-uTvPrPy0.js","./ProfileShare-Dn85DVWl.js","./PlayerCard-BG8NAnnf.js","./SignedOutNotice-DGUHu3pH.js","./MomentShare-BBPSDl38.js","./Ceremony-B8DC1jTk.js"])))=>i.map(i=>d[i]);
import{$ as e,$o as t,Bo as n,Co as r,Ct as i,Ds as a,Ea as o,Fo as s,G as c,Gl as ee,Gn as l,Ho as u,Is as te,J as d,K as ne,Ks as re,Lo as f,Mi as ie,Mo as p,No as m,Oa as ae,Po as h,Q as oe,Rn as se,So as ce,Ti as g,Un as _,X as v,Xc as y,Xl as le,Y as b,Yc as ue,Ys as de,Z as x,Zi as fe,_o as pe,ac as S,au as me,bo as he,dc as ge,do as _e,el as C,fo as ve,ft as ye,gl as w,ho as be,ko as T,kr as E,ml as D,mo as xe,no as Se,nt as Ce,oc as O,oo as k,or as A,po as we,q as Te,rs as Ee,tl as j,to as De,wt as Oe,xo as M,xs as N,zo as ke}from"./index-3kFF5ItG.js";import{a as Ae,i as je}from"./PlayerCard-BG8NAnnf.js";import{n as Me,r as Ne}from"./ModalHeader-CC5W4dCC.js";import"./CopyButton-Cz5uL7Rj.js";import"./CosmeticPreview-DxPd1bUC.js";import"./Difficulties-B5hbZ5hN.js";import{n as Pe,t as Fe}from"./LinkResult-O6K0wX0G.js";import"./RewardsPanel-Dnc0lM10.js";import"./GameStatsModal-DsUhiudG.js";import{c as Ie,l as P,n as F,s as I}from"./PlayerProfileModal-CGJBDxZO.js";var Le=`https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js`,Re={"openfront.io":`io.openfront.web`,"openfront.dev":`io.openfront.web.staging`};function L(){if(C())return null;let e=window.location.hostname,t=Re[e];return t===void 0||window.location.origin!==`https://${e}`||w.jwtAudience()!==e?null:t}var R=null;function ze(){return window.AppleID?Promise.resolve():(R??=new Promise((e,t)=>{let n=document.createElement(`script`);n.src=Le,n.async=!0,n.onload=()=>e(),n.onerror=()=>{R=null,n.remove(),t(Error(`Failed to load Sign in with Apple`))},document.head.appendChild(n)}),R)}var Be=new Set([`popup_closed_by_user`,`user_cancelled_authorize`]);async function Ve(e){try{await ze();let t=window.AppleID;if(!t)return{status:`failed`};t.auth.init({clientId:e,scope:`email`,redirectURI:`https://${w.jwtAudience()}/`,usePopup:!0});let n=await t.auth.signIn();return{status:`ok`,code:n.authorization.code,hiddenEmail:z(n.authorization.id_token),firstTime:n.user!==void 0}}catch(e){let t=e?.error;return typeof t==`string`&&Be.has(t)?{status:`cancelled`}:(console.warn(`Sign in with Apple failed`,e),{status:`failed`})}}function z(e){try{let t=me(e).is_private_email;return t===!0||t===`true`}catch{return!1}}function B(){let e=ue();if(e!==null)return{client:`ios`,signIn:async()=>{let t=await e();return t.status===`ok`?{status:`ok`,code:t.authorizationCode,hiddenEmail:t.idToken!==void 0&&z(t.idToken),firstTime:t.firstTime}:t.status===`cancelled`?{status:`cancelled`}:{status:`failed`}}};let t=L();return t===null?null:{client:`web`,signIn:()=>Ve(t)}}function V(){return B()!==null}async function H(e){return(await e.json().catch(()=>null))?.reason}async function He(){let e=B();if(e===null)return;let t=await e.signIn();if(t.status!==`cancelled`){if(t.status===`failed`){M(a(`account_modal.apple_sign_in_failed`));return}try{let n=await fetch(`${D()}/auth/apple`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({code:t.code,client:e.client}),credentials:`include`});if(n.ok){t.hiddenEmail&&t.firstTime&&await M(a(`account_modal.apple_hidden_email_new_account`)),window.location.reload();return}console.error(`Apple sign-in failed`,n.status),M(a(n.status===409&&await H(n)===`email_exists`?`account_modal.login_email_exists`:`account_modal.apple_sign_in_failed`))}catch(e){console.warn(`Apple sign-in failed`,e),M(a(`account_modal.apple_sign_in_failed`))}}}async function Ue(){let e=B();if(e===null)return!1;let t=await Se();if(t===``)return!1;let n=await e.signIn();if(n.status===`cancelled`)return!0;if(n.status===`failed`)return M(a(`account_modal.link_apple_error`)),!0;try{let r=await fetch(`${D()}/auth/apple/link`,{method:`POST`,headers:{Authorization:t,"Content-Type":`application/json`},body:JSON.stringify({code:n.code,client:e.client})});if(r.ok){let e=new URLSearchParams(window.location.hash.slice(1));return e.set(`link`,`apple`),history.replaceState(null,``,`#${e}`),window.location.reload(),!0}console.error(`Apple link failed`,r.status),M(a(r.status===409&&await H(r)===`already_linked`?`account_modal.link_apple_already_linked`:`account_modal.link_apple_error`))}catch(e){console.warn(`Apple link failed`,e),M(a(`account_modal.link_apple_error`))}return!0}var U=class extends s{constructor(...e){super(...e),this._data=null}createRenderRoot(){return this}get data(){return this._data}set data(e){this._data=e,this.requestUpdate()}get avatarUrl(){let e=this._data;return e?Ee(e):null}get discordDisplayName(){return this._data?.username??``}render(){let e=`https://cdn.discordapp.com/embed/avatars/0.png`,t=this.avatarUrl??e;return n`
      <div class="flex items-center gap-2">
        ${this._data?n`
                <div class="p-[3px] rounded-full bg-gray-500">
                  <img
                    class="w-12 h-12 rounded-full block"
                    src="${t}"
                    alt="${a(`discord_user_header.avatar_alt`)}"
                    @error=${t=>{t.target.src=e}}
                  />
                </div>
              `:null}
        <span class="font-semibold text-white">${this.discordDisplayName}</span>
      </div>
    `}};r([p()],U.prototype,`_data`,void 0),r([m({attribute:!1})],U.prototype,`data`,null),U=r([h(`discord-user-header`)],U);var W=class extends s{constructor(...e){super(...e),this._data=null,this._avatarError=!1}createRenderRoot(){return this}get data(){return this._data}set data(e){this._data=e,this._avatarError=!1,this.requestUpdate()}render(){if(!this._data)return n``;let e=this._data.personaName?.trim()?this._data.personaName:a(`steam_user_header.default_name`),t=this._data.avatarUrl;return n`
      <div class="flex items-center gap-2">
        ${t&&!this._avatarError?n`
                <div class="p-[3px] rounded-full bg-gray-500">
                  <img
                    class="w-12 h-12 rounded-full block"
                    src="${t}"
                    alt="${a(`steam_user_header.avatar_alt`)}"
                    @error=${()=>{this._avatarError=!0}}
                  />
                </div>
              `:null}
        <span class="font-semibold text-white">${e}</span>
      </div>
    `}};r([p()],W.prototype,`_data`,void 0),r([p()],W.prototype,`_avatarError`,void 0),r([m({attribute:!1})],W.prototype,`data`,null),W=r([h(`steam-user-header`)],W);var G=class extends s{constructor(...e){super(...e),this.creator=void 0,this.draft=``,this.busy=!1,this.error=``,this.armed=null}createRenderRoot(){return this}willUpdate(e){if(e.has(`creator`)||e.has(`prefillCode`)){if(this.creator||this.prefillCode===void 0)this.draft=this.creator?``:this.prefillCode??``,this.error=``;else{let e=g(this.prefillCode);this.draft=e??this.prefillCode,this.error=e===null?a(`creator_code.errors.invalid`):``}this.armed=null}}cooldownEnd(){if(!this.creator)return null;let e=this.creator.canChangeAt;if(!e)return null;let t=new Date(e);return t.getTime()>Date.now()?t:null}daysUntil(e){return Math.max(1,Math.ceil((e.getTime()-Date.now())/864e5))}formatDate(e){return e.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`})}handleInput(e){this.draft=e.target.value,this.armed=null;let t=this.draft.trim();if(t.length===0){this.error=``;return}this.error=g(t)===null?a(`creator_code.errors.invalid`):``}async handleSet(){if(this.busy||this.cooldownEnd()!==null)return;let e=g(this.draft);if(e===null){this.error=a(`creator_code.errors.invalid`);return}if(this.armed!==`set`){this.armed=`set`;return}this.armed=null,this.busy=!0;let t=await ge(e);if(t.ok){await this.refreshAfterChange(),this.busy=!1;return}this.busy=!1,this.error=this.errorMessage(t)}async handleUnsupport(){if(this.busy)return;if(this.armed!==`unsupport`){this.armed=`unsupport`;return}this.armed=null,this.busy=!0;let e=await te();if(e.ok){await this.refreshAfterChange(),this.busy=!1;return}this.busy=!1,this.error=a(e.code===`rate_limited`?`creator_code.errors.rate_limited`:`creator_code.errors.failed`)}async refreshAfterChange(){let e=await S();e!==!1&&this.dispatchEvent(new CustomEvent(`creator-changed`,{detail:{creator:e.player.creator??null},bubbles:!0,composed:!0}))}errorMessage(e){switch(e.code){case`invalid`:return a(`creator_code.errors.invalid`);case`not_found`:return a(`creator_code.errors.not_found`);case`self_referral`:return a(`creator_code.errors.self_referral`);case`rate_limited`:return a(`creator_code.errors.rate_limited`);case`cooldown`:return e.retryAfterSeconds===null?a(`creator_code.errors.cooldown`):a(`creator_code.cooldown_days`,{days:Math.max(1,Math.ceil(e.retryAfterSeconds/86400))});default:return a(`creator_code.errors.failed`)}}renderStatus(e,t){return n`
      <div class="flex flex-col gap-1">
        <div class="text-xl font-bold text-white leading-tight break-all">
          ${a(`creator_code.supporting`,{name:e.displayName,code:e.code})}
        </div>
        <div class="text-xs text-white/50">
          ${a(`creator_code.since`,{date:this.formatDate(new Date(e.sinceAt))})}
        </div>
        ${t?n`<div class="text-xs text-amber-300">
                ${a(`creator_code.cooldown_days`,{days:this.daysUntil(this.cooldownEnd())})}
              </div>`:f}
      </div>
    `}render(){if(this.creator===void 0)return f;let e=this.cooldownEnd()!==null,t=g(this.draft),r=!e&&!this.busy&&t!==null,i=this.armed===`set`,o=this.armed===`unsupport`;return n`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex flex-col gap-1">
          <span
            class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
          >
            ${a(`creator_code.title`)}
          </span>
          ${this.creator?this.renderStatus(this.creator,e):f}
        </div>

        <div
          class="${this.creator?`border-t border-white/10 pt-4`:``} flex flex-col gap-2"
        >
          <label
            for="creator-code-panel-input"
            class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
          >
            ${a(`creator_code.input_label`)}
          </label>
          <div data-creator-code-row class="flex items-stretch gap-2">
            <input
              id="creator-code-panel-input"
              type="text"
              .value=${this.draft}
              @input=${this.handleInput}
              @keydown=${e=>{e.key===`Enter`&&r&&this.handleSet()}}
              placeholder=${a(`creator_code.input_placeholder`)}
              ?disabled=${e||this.busy}
              class="w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 transition-all font-medium hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5 ${this.error?`border-red-500/50 focus:ring-red-500/40 focus:border-red-500/50`:`border-white/10 focus:ring-malibu-blue/50 focus:border-malibu-blue/50`}"
            />
            <o-button
              variant=${i?`warning`:`primary`}
              width="auto"
              size="md"
              translationKey=${i?`creator_code.confirm_lock`:this.creator?`creator_code.change`:`creator_code.support`}
              .disable=${!r}
              @click=${this.handleSet}
            ></o-button>
          </div>
          <div class="text-sm text-red-400 min-h-[1.25rem]">${this.error}</div>
        </div>

        ${this.creator?n`<o-button
                class="self-start"
                variant=${o?`warning`:`dangerLink`}
                width="auto"
                size="sm"
                translationKey=${o?`creator_code.confirm_unsupport`:`creator_code.unsupport`}
                .disable=${this.busy}
                @click=${this.handleUnsupport}
              ></o-button>`:f}
      </div>
    `}};r([m({attribute:!1})],G.prototype,`creator`,void 0),r([m({attribute:!1})],G.prototype,`prefillCode`,void 0),r([p()],G.prototype,`draft`,void 0),r([p()],G.prototype,`busy`,void 0),r([p()],G.prototype,`error`,void 0),r([p()],G.prototype,`armed`,void 0),G=r([h(`creator-code-panel`)],G);var K=20;function q(e){if(!/^https?:\/\//i.test(e))return e;let t;try{t=new URL(e)}catch{return e}let n=i(t.pathname);if(n!==null)return n;let r=new URLSearchParams(t.hash.replace(/^#/,``)).get(`publicID`);return r===null||r===``?e:r}var J=class extends s{constructor(...e){super(...e),this.myPublicId=``,this.loading=!0,this.actionPending=!1,this.friends=[],this.friendsTotal=0,this.friendsPage=0,this.incoming=[],this.outgoing=[],this.addInput=``,this.requestsSeq=0,this.handleRequestsUpdated=e=>{let t=e.detail;t.seq<=this.requestsSeq||(this.requestsSeq=t.seq,this.incoming=t.incoming,this.outgoing=t.outgoing)}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(c,this.handleRequestsUpdated),this.loadAll()}disconnectedCallback(){document.removeEventListener(c,this.handleRequestsUpdated),super.disconnectedCallback()}async loadAll(){this.loading=!0;try{let e=E(),t=v(),[n,r]=await Promise.all([d(),b(1,K)]);if(await this.resyncIfAccountChanged(e))return;n&&x(n,t),r&&(this.friends=r.results,this.friendsTotal=r.total,this.friendsPage=r.page)}finally{this.loading=!1}}async resyncIfAccountChanged(e){return e===E()?!1:(await this.loadAll(),!0)}async loadMore(){if(!this.actionPending){this.actionPending=!0;try{let e=await b(this.friendsPage+1,K);if(!e){N(a(`friends.load_failed`),`red`);return}this.friends=[...this.friends,...e.results],this.friendsPage=e.page,this.friendsTotal=e.total}finally{this.actionPending=!1}}}async refreshFriends(){let e=Math.max(1,this.friendsPage),t=[],n=this.friendsTotal,r=0;for(let i=1;i<=e;i++){let e=await b(i,K);if(!e)return;if(t.push(...e.results),n=e.total,r=e.page,e.results.length<K)break}this.friends=t,this.friendsTotal=n,this.friendsPage=r}async handleSend(){let t=q(this.addInput.trim()).trim().replace(/\s*#\s*/g,`.`);if(t){if(t===this.myPublicId){N(a(`friends.cannot_friend_self`),`red`);return}if(!this.actionPending){this.actionPending=!0;try{let n=await e(t);if(typeof n==`string`){N(a(this.errorKey(n)),`red`);return}if(this.addInput=``,n.status===`accepted`)N(a(`friends.request_auto_accepted`),`green`),await this.loadAll();else{N(a(`friends.request_sent`),`green`);let e=E(),t=v(),n=await d();if(await this.resyncIfAccountChanged(e))return;n&&x(n,t)}}finally{this.actionPending=!1}}}}async handleAccept(e){if(!this.actionPending){this.actionPending=!0;try{let t=E(),n=await ne(e);if(await this.resyncIfAccountChanged(t))return;if(n!==!0){N(a(this.errorKey(n)),`red`);return}this.incoming=this.incoming.filter(t=>t.publicId!==e),x({incoming:this.incoming,outgoing:this.outgoing},v()),this.friends=[{publicId:e,createdAt:new Date().toISOString()},...this.friends],this.friendsTotal++,N(a(`friends.request_accepted`),`green`),await this.refreshFriends()}finally{this.actionPending=!1}}}async handleDenyOrWithdraw(e,t){if(!this.actionPending){this.actionPending=!0;try{let n=E(),r=await Te(e);if(await this.resyncIfAccountChanged(n))return;if(r!==!0){N(a(this.errorKey(r)),`red`);return}t===`incoming`?(this.incoming=this.incoming.filter(t=>t.publicId!==e),x({incoming:this.incoming,outgoing:this.outgoing},v()),N(a(`friends.request_denied`),`green`)):(this.outgoing=this.outgoing.filter(t=>t.publicId!==e),x({incoming:this.incoming,outgoing:this.outgoing},v()),N(a(`friends.request_withdrawn`),`green`))}finally{this.actionPending=!1}}}async handleRemove(e){if(!this.actionPending&&await ce(a(`friends.confirm_remove`,{publicId:e}))){this.actionPending=!0;try{let t=await oe(e);if(t!==!0){N(a(this.errorKey(t)),`red`);return}this.friends=this.friends.filter(t=>t.publicId!==e),this.friendsTotal=Math.max(0,this.friendsTotal-1),N(a(`friends.friend_removed`),`green`),await this.refreshFriends()}finally{this.actionPending=!1}}}errorKey(e){switch(e){case`not_found`:return`friends.error_not_found`;case`conflict`:return`friends.error_conflict`;case`bad_request`:return`friends.error_bad_request`;default:return`common.error_generic`}}formatDate(e){return new Date(e).toLocaleDateString()}render(){return this.loading?n`
        <div class="flex items-center justify-center p-12">
          <div
            class="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
          ></div>
        </div>
      `:n`
      <div class="flex flex-col gap-6">
        ${this.renderTeamInfo()} ${this.renderAddSection()}
        ${this.renderRequestsSection()} ${this.renderFriendsSection()}
      </div>
    `}renderTeamInfo(){return n`
      <div
        class="bg-blue-500/10 border border-blue-500/30 rounded-xl p-3 flex items-center gap-3"
      >
        <span class="text-blue-400 text-lg shrink-0">🛡️</span>
        <p class="text-sm text-white/80">
          ${a(`friends.team_info`)}
        </p>
      </div>
    `}renderAddSection(){return n`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="text-blue-400">➕</span>
          ${a(`friends.add_friend`)}
        </h3>
        <div class="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            .value=${this.addInput}
            @input=${e=>this.addInput=q(e.target.value)}
            @keydown=${e=>{e.key===`Enter`&&this.handleSend()}}
            class="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-mono text-sm"
            placeholder=${a(`friends.public_id_placeholder`)}
            maxlength="200"
            ?disabled=${this.actionPending}
          />
          <button
            @click=${()=>void this.handleSend()}
            ?disabled=${this.actionPending||this.addInput.trim().length===0}
            class="px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none"
          >
            ${a(`friends.send_request`)}
          </button>
        </div>
      </div>
    `}renderRequestsSection(){return this.incoming.length===0&&this.outgoing.length===0?``:n`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="text-blue-400">✉️</span>
          ${a(`friends.pending_requests`)}
        </h3>
        ${this.incoming.length>0?n`
                <div
                  class="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-2"
                >
                  ${a(`friends.incoming`)}
                </div>
                <div class="space-y-2 mb-4">
                  ${this.incoming.map(e=>this.renderRequestRow(e,`incoming`))}
                </div>
              `:``}
        ${this.outgoing.length>0?n`
                <div
                  class="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-2"
                >
                  ${a(`friends.outgoing`)}
                </div>
                <div class="space-y-2">
                  ${this.outgoing.map(e=>this.renderRequestRow(e,`outgoing`))}
                </div>
              `:``}
      </div>
    `}renderRequestRow(e,t){return n`
      <div
        class="flex items-center gap-3 bg-white/5 rounded-lg border border-white/10 p-3"
      >
        <div class="flex-1 min-w-0">
          ${I(this,e.username,e.publicId)}
          <div class="text-white/30 text-[10px] mt-0.5">
            ${this.formatDate(e.createdAt)}
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          ${t===`incoming`?n`
                  <button
                    @click=${()=>void this.handleAccept(e.publicId)}
                    ?disabled=${this.actionPending}
                    class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${a(`friends.accept`)}
                  </button>
                  <button
                    @click=${()=>void this.handleDenyOrWithdraw(e.publicId,`incoming`)}
                    ?disabled=${this.actionPending}
                    class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${a(`friends.deny`)}
                  </button>
                `:n`
                  <button
                    @click=${()=>void this.handleDenyOrWithdraw(e.publicId,`outgoing`)}
                    ?disabled=${this.actionPending}
                    class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-white/10 text-white/70 border border-white/10 hover:bg-white/20 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${a(`friends.withdraw`)}
                  </button>
                `}
        </div>
      </div>
    `}renderFriendsSection(){if(this.friendsTotal===0)return n`
        <div
          class="bg-white/5 rounded-xl border border-white/10 p-12 flex flex-col items-center justify-center text-center"
        >
          <div class="text-4xl mb-3">👥</div>
          <p class="text-white/60 text-sm">
            ${a(`friends.no_friends`)}
          </p>
        </div>
      `;let e=this.friends.length<this.friendsTotal;return n`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="text-blue-400">👥</span>
          ${a(`friends.your_friends`)}
          <span class="text-xs text-white/40 font-medium">
            (${this.friendsTotal})
          </span>
        </h3>
        <div class="space-y-2">
          ${this.friends.map(e=>n`
              <div
                class="flex items-center gap-3 bg-white/5 rounded-lg border border-white/10 p-3"
              >
                <div class="flex-1 min-w-0">
                  ${I(this,e.username,e.publicId)}
                  <div class="text-white/30 text-[10px] mt-0.5">
                    ${a(`friends.friends_since`,{date:this.formatDate(e.createdAt)})}
                  </div>
                </div>
                <button
                  @click=${()=>void this.handleRemove(e.publicId)}
                  ?disabled=${this.actionPending}
                  class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all disabled:opacity-50 disabled:pointer-events-none shrink-0"
                >
                  ${a(`friends.remove`)}
                </button>
              </div>
            `)}
        </div>
        ${e?n`
                <div class="flex justify-center mt-4">
                  <button
                    @click=${()=>void this.loadMore()}
                    ?disabled=${this.actionPending}
                    class="px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg bg-white/10 text-white/80 border border-white/10 hover:bg-white/20 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${a(`friends.load_more`)}
                  </button>
                </div>
              `:``}
      </div>
    `}};r([m({type:String})],J.prototype,`myPublicId`,void 0),r([p()],J.prototype,`loading`,void 0),r([p()],J.prototype,`actionPending`,void 0),r([p()],J.prototype,`friends`,void 0),r([p()],J.prototype,`friendsTotal`,void 0),r([p()],J.prototype,`friendsPage`,void 0),r([p()],J.prototype,`incoming`,void 0),r([p()],J.prototype,`outgoing`,void 0),r([p()],J.prototype,`addInput`,void 0),J=r([h(`friends-list`)],J);var We=`M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z`,Y=e=>n`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    class=${e}
    aria-hidden="true"
  >
    ${ke`<path d=${We}></path>`}
  </svg>
`,X=(e,t,r=`small`)=>n`
  <button
    @click=${e}
    class="w-full px-6 ${r===`large`?`py-4`:`py-3`} text-white bg-black hover:bg-[#1a1a1a] border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
  >
    ${Y(r===`large`?`w-6 h-6 shrink-0`:`w-5 h-5 shrink-0`)}
    <span class="font-bold tracking-wide">${a(t)}</span>
  </button>
`,Z=e=>n`
  <svg
    class=${e}
    viewBox="0 0 91.05 91.21"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M45.45,0C21.49,0,1.87,18.47,0,41.95l24.44,10.11c2.07-1.42,4.57-2.24,7.27-2.24,.24,0,.48,0,.72,.02l10.87-15.76c0-.07,0-.15,0-.22,0-9.48,7.72-17.2,17.2-17.2s17.2,7.72,17.2,17.2-7.72,17.2-17.2,17.2c-.13,0-.26,0-.39,0l-15.5,11.06c0,.2,.01,.41,.01,.61,0,7.12-5.79,12.91-12.91,12.91-6.25,0-11.47-4.46-12.66-10.37L1.57,58.03c5.41,19.14,23,33.18,43.88,33.18,25.19,0,45.6-20.42,45.6-45.6S70.63,0,45.45,0Z"
    />
    <path
      d="M28.58,69.2l-5.6-2.31c.99,2.07,2.71,3.8,4.99,4.75,4.93,2.05,10.61-.29,12.67-5.22,.99-2.39,1-5.02,.01-7.41-.98-2.39-2.84-4.26-5.23-5.25-2.37-.99-4.91-.95-7.14-.11l5.79,2.39c3.64,1.52,5.36,5.69,3.84,9.33-1.51,3.64-5.69,5.36-9.33,3.84Z"
    />
    <path
      d="M71.96,33.85c0-6.32-5.14-11.46-11.46-11.46s-11.46,5.14-11.46,11.46,5.14,11.46,11.46,11.46,11.46-5.14,11.46-11.46Zm-20.05-.02c0-4.75,3.86-8.61,8.61-8.61s8.61,3.85,8.61,8.61-3.85,8.61-8.61,8.61-8.61-3.85-8.61-8.61Z"
    />
  </svg>
`,Ge=(e,t=`account_modal.link_steam`)=>n`
  <button
    @click=${e}
    class="w-full px-6 py-3 text-white bg-[#1b2838] hover:bg-[#2a475e] border border-[#66c0f4]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#66c0f4] transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
  >
    ${Z(`w-5 h-5 shrink-0`)}
    <span class="font-bold tracking-wide">${a(t)}</span>
  </button>
`,Ke=[`email_exists`,`deleted`,`error`,`no_account`];function qe(e){let t=typeof e?.login==`string`?e.login:void 0;if(t===void 0)return;let n=new URLSearchParams(window.location.hash.slice(1));n.delete(`login`);let r=n.toString();return history.replaceState(null,``,r?`#${r}`:window.location.pathname+window.location.search),Ke.includes(t)?t:void 0}var Je={email_exists:`account_modal.login_email_exists`,deleted:`account_modal.login_deleted`,error:`account_modal.login_error`,no_account:`account_modal.login_no_account`},Q=null;function Ye(){return Q??=fe(()=>import(`./PrestigeFlow-BJ-CdHQR.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]),import.meta.url).catch(e=>{throw Q=null,e}),Q}var Xe=0,$=class extends Ne{constructor(){super(),this.routerName=`account`,this.email=``,this.isLoadingUser=!1,this.openCount=0,this.loadPrestigeFlow=Ye,this.progression=null,this.progressionFor=null,this.progressionLoad=0,this.requestedTab=null,this.portalUser=null,this.ffaGlobalPosition=null,this.userMeResponse=null,this.statsTree=null,this.displayClanTag=null,this.gameHistoryCache=null,this.gamesScrollTop=0,this.restoreGamesScrollAfterOpen=!1,this.cardCosmetics=null,this.cardCosmeticsRequested=!1,this.handleTrackRewardsChanged=e=>{this.handleRewardsChanged(e),this.refreshUserMe().then(()=>this.requestUpdate())},this.handleRewardsChanged=e=>{this.userMeResponse&&(this.userMeResponse.player.rewards=e.detail.rewards,e.detail.currency&&(this.userMeResponse.player.currency=e.detail.currency),this.requestUpdate())},this.handleCreatorChanged=e=>{this.userMeResponse&&(this.userMeResponse.player.creator=e.detail.creator,this.prefillCreatorCode=void 0,this.requestUpdate())},this.handlePrestigeRequest=async()=>{if(!this.userMeResponse?.player?.progress)return;try{await this.loadPrestigeFlow()}catch(e){console.warn(`AccountModal: prestige flow failed to load`,e),await M(a(`prestige.load_failed`));return}let e=this.userMeResponse?.player?.progress;e&&this.querySelector(`prestige-flow`)?.open(e)},this.handlePrestiged=e=>{if(!this.userMeResponse)return;let t=this.userMeResponse.player;t.progress=e.detail.progress;let n=new Set((t.rewards??[]).map(e=>e.id)),r=e.detail.rewards.filter(e=>!n.has(e.id));r.length>0&&(t.rewards=[...t.rewards??[],...r]),this.dropProgression(),this.requestUpdate(),this.refreshUserMe()},this.handlePrestigeStale=async()=>{await M(await this.refreshUserMe()===!1?a(`prestige.stale_failed`):a(`prestige.stale`))},this.handleLinkSteam=async()=>{await ve()||await M(a(`account_modal.link_steam_failed`))},this.handleLinkApple=async()=>{await Ue()||await M(a(`account_modal.link_apple_error`))},this.handleLinkGoogle=async()=>{await _e()||await M(a(`account_modal.link_google_failed`))},document.addEventListener(se,e=>{l(e).length>0&&this.rereadProgression(),this.requestUpdate()}),document.addEventListener(`userMeResponse`,e=>{this.refreshPortalUser();let t=e;if(t.detail){let e=this.userMeResponse?.player?.publicId;this.userMeResponse=t.detail,this.prefetchPrestigeFlow(),this.userMeResponse?.player?.publicId!==e&&(this.resetPlayerData(),this.requestUpdate())}else this.resetPlayerData(),this.requestUpdate()})}refreshPortalUser(){u.isOnGamePortal()&&u.getUserProfile().then(e=>{this.portalUser=e,this.requestUpdate()})}hasAnyStats(){return this.statsTree?Object.keys(this.statsTree).length>0&&Object.values(this.statsTree).some(e=>e&&Object.keys(e).length>0):!1}renderHeaderSlot(){let e=!!this.userMeResponse?.user,t=this.userMeResponse?.player?.publicId??``;return Me({title:a(`account_modal.title`),onBack:()=>this.close(),ariaLabel:a(`common.back`),rightContent:e&&!this.isLoadingUser&&t&&u.name()!==`poki`?n`
              <copy-button
                class="shrink-0"
                .copyText=${Oe(t)}
                .displayText=${a(`player_profile.share`)}
                .showVisibilityToggle=${!1}
              ></copy-button>
            `:void 0})}isLinkedAccount(){return o(this.userMeResponse?.user)||!!this.portalUser&&this.userMeResponse!==null}modalConfig(){return this.isLoadingUser||!this.isLinkedAccount()?{}:{tabs:[{key:`account`,label:a(`account_modal.tab_account`)},{key:`stats`,label:a(`account_modal.tab_stats`)},{key:`games`,label:a(`account_modal.tab_games`)},...this.hasProgress()?[{key:`progression`,label:a(`account_modal.tab_progression`)}]:[],{key:`friends`,label:a(`account_modal.tab_friends`)}]}}hasProgress(){let e=this.userMeResponse?.player;return!!e?.publicId&&!!e.progress}renderBody(e){return this.isLoadingUser?this.renderLoadingSpinner(a(`account_modal.fetching_account`)):this.isLinkedAccount()?n`
      <div class="custom-scrollbar mr-1">
        <div class="p-6">${this.renderTab(e)}</div>
      </div>
      <prestige-flow
        .publicId=${this.userMeResponse?.player?.publicId??``}
        @prestiged=${this.handlePrestiged}
        @prestige-stale=${this.handlePrestigeStale}
      ></prestige-flow>
    `:n`<div class="custom-scrollbar mr-1">
        ${u.isOnGamePortal()?this.renderPortalSignIn():this.renderLoginOptions()}
      </div>`}renderTab(e){switch(e){case`stats`:return this.renderStatsTab();case`games`:return this.renderGamesTab();case`progression`:return this.renderProgressionTab();case`friends`:return this.renderFriendsTab();default:return this.renderAccountTab()}}renderEmailField(){return n`
      <input
        type="email"
        .value=${this.email}
        @input=${this.handleEmailInput}
        placeholder=${a(`account_modal.email_placeholder`)}
        class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-medium hover:bg-white/10"
      />
      <o-button
        variant="primary"
        width="block"
        size="md"
        translationKey="account_modal.get_magic_link"
        @click=${this.handleSubmit}
      ></o-button>
    `}renderFriendsTab(){return n`<friends-list
      .myPublicId=${this.userMeResponse?.player?.publicId??``}
      @view-profile=${e=>this.openPlayerProfile(e.detail.publicId)}
    ></friends-list>`}openPlayerProfile(e){document.querySelector(`player-profile-modal`)?.openFromAccount(e)}returnToFriends(){this.open({tab:`friends`})}editCard(){window.location.hash=A}renderAccountTab(){return this.portalUser?this.renderPortalAccount(this.portalUser):n`
      <div class="flex flex-col gap-6">
        ${this.renderAccountHeader()}
        <div
          data-account-panels
          class="grid gap-6 md:grid-cols-2 md:items-start"
        >
          <div class="flex flex-col gap-6">
            <div class="bg-white/5 rounded-xl border border-white/10 p-6">
              <div class="flex flex-col items-center gap-4">
                <div
                  class="text-xs text-white/40 uppercase tracking-widest font-bold border-b border-white/5 pb-2 px-8"
                >
                  ${a(`account_modal.connected_as`)}
                </div>
                <div class="flex items-center gap-8 justify-center flex-wrap">
                  <discord-user-header
                    .data=${this.userMeResponse?.user?.discord??null}
                  ></discord-user-header>
                  ${this.userMeResponse?.user?.steam?n`<steam-user-header
                          .data=${this.userMeResponse.user.steam}
                        ></steam-user-header>`:null}
                  ${this.renderLoggedInAs()}
                </div>
              </div>
            </div>
            ${this.renderRewardsPanel()} ${this.renderDesktopLinkGateAction()}
          </div>
          ${this.renderCreatorCodePanel()}
        </div>
      </div>
    `}headerCosmetics(){return this.cardCosmeticsRequested||(this.cardCosmeticsRequested=!0,ie().then(e=>{this.cardCosmetics=e,this.requestUpdate()}).catch(()=>{})),this.cardCosmetics}renderAccountHeader(){let e=this.userMeResponse?.player;if(!e||!le(e.flares??[]))return n`<div class="flex flex-col gap-1.5">
        ${this.renderProfileCard(`compact`)}
        <button
          type="button"
          data-account-get-card
          class="self-end text-xs font-bold text-sky-300 hover:underline"
          @click=${()=>this.editCard()}
        >
          ${a(`account_modal.get_card_background`)}
        </button>
      </div>`;let t=e.progress&&e.publicId?_(e.publicId,e.progress):null,r=t?.progress??e.progress,i=this.headerCosmetics(),o=e.card??{trackers:[]},s={...o,background:ee(o.background,e.flares??[],e=>i?.cardBackgrounds?.[e]!==void 0)},c=Ae({username:e.username??e.publicId??``,clanTag:this.displayClanTag,badge:r?{level:r.level,prestige:r.prestige,legend:r.legend}:null,card:s},i),l=(r?.canPrestige===!0&&!t?.provisional?n`<button
            type="button"
            data-account-prestige
            class="self-end rounded-xl border border-yellow-300/70 bg-gradient-to-b from-yellow-300 to-amber-500 px-6 py-2.5 text-sm font-black uppercase tracking-widest text-zinc-900 transition-transform hover:-translate-y-0.5"
            @click=${this.handlePrestigeRequest}
          >
            ${a(`prestige.button`)}
          </button>`:null)??(r?.xpInLevel!==void 0&&r.xpForNext!==void 0?n`<div class="flex items-center gap-3 text-xs font-bold">
            <span class="shrink-0 uppercase text-white/60"
              >${a(`progression.level`,{level:r.level})}</span
            >
            ${je(r.legend?1:ye(r.xpInLevel,r.xpForNext),!0)}
            <span class="shrink-0 tabular-nums text-white/60"
              >${Ce(r.xpInLevel,r.xpForNext)}</span
            >
          </div>`:f),u=t?.provisional?n`<div
          data-account-provisional
          class="text-xs font-semibold text-amber-200/80"
        >
          ${a(`progression.provisional_label`)}
        </div>`:f;return n`<div data-account-card-header class="flex flex-col gap-2">
      <button
        type="button"
        data-account-edit-card
        class="self-end text-xs font-bold text-sky-300 hover:underline"
        @click=${()=>this.editCard()}
      >
        ${a(`account_modal.edit_card`)}
      </button>
      <player-card size="account" animated .view=${c}></player-card>
      ${l} ${u}
    </div>`}renderDesktopLinkGateAction(){return y()===null?f:n`
      <o-button
        variant="secondary"
        width="block"
        size="md"
        translationKey="account_modal.link_existing_account"
        @click=${this.handleShowLinkGate}
      ></o-button>
    `}handleShowLinkGate(){y()?.showLinkGate().catch(e=>{console.error(`AccountModal: showLinkGate failed`,e)})}renderPortalAccount(e){return n`
      <div class="flex flex-col gap-6">
        ${this.renderProfileCard(`compact`)}
        <div class="bg-white/5 rounded-xl border border-white/10 p-6">
          <div class="flex flex-col items-center gap-4">
            <div
              class="text-xs text-white/40 uppercase tracking-widest font-bold border-b border-white/5 pb-2 px-8"
            >
              ${a(`account_modal.connected_as`)}
            </div>
            <div class="flex flex-col items-center gap-3">
              ${e.profilePictureUrl===null?f:n`<img
                      src=${e.profilePictureUrl}
                      alt=${e.username}
                      class="w-16 h-16 rounded-full object-cover"
                      referrerpolicy="no-referrer"
                    />`}
              <div class="text-white text-lg font-medium">${e.username}</div>
              ${this.renderCurrency()}
            </div>
          </div>
        </div>
        ${this.renderRewardsPanel()}
      </div>
    `}renderPortalSignIn(){return n`
      <div class="flex items-center justify-center p-6 min-h-full">
        <div
          class="w-full max-w-md bg-white/5 rounded-2xl border border-white/10 p-8 text-center"
        >
          <p class="text-white/50 text-sm font-medium mb-6">
            ${a(`account_modal.sign_in_desc`)}
          </p>
          <o-button
            variant="primary"
            width="block"
            size="md"
            translationKey=${u.name()===`viverse`?`account_modal.sign_in_viverse`:`main.sign_in`}
            @click=${this.handlePortalSignIn}
          ></o-button>
        </div>
      </div>
    `}renderStatsTab(){return n`
      ${this.renderProfileCard(`full`)}
      ${this.hasAnyStats()?n`<player-stats-tree-view
              .statsTree=${this.statsTree}
            ></player-stats-tree-view>`:this.renderEmptyState(`📊`,a(`account_modal.no_stats`))}
    `}renderGamesTab(){let e=this.userMeResponse?.player?.publicId??``;return e?n`
      <player-game-history-view
        .publicId=${e}
        .cachedState=${this.gameHistoryCache?.publicId===e?this.gameHistoryCache:null}
        @history-updated=${e=>{this.gameHistoryCache=e.detail}}
        @view-stats=${e=>this.openGameStats(e.detail.gameId)}
        @view-game=${e=>void this.viewGame(e.detail.gameId)}
      ></player-game-history-view>
    `:this.renderEmptyState(`🎮`,a(`account_modal.no_games`))}renderProgressionTab(){let e=this.userMeResponse?.player?.publicId;if(!e||!this.hasProgress())return this.renderAccountTab();if(this.progression===null)return this.renderLoadingSpinner(a(`common.loading`));let t=_(e,this.progression);return n`<profile-progression
      .progress=${t.progress}
      .confirmedLevel=${t.confirmedLevel}
      .provisional=${t.provisional}
      .publicId=${e}
      .popKey=${`account-${this.openCount}`}
      @rewards-changed=${this.handleTrackRewardsChanged}
    ></profile-progression>`}updated(e){super.updated(e),this.ensureProgression()}ensureProgression(){if(this.activeTab!==`progression`||this.isLoadingUser||!this.isOpen()||!this.hasProgress())return;let e=this.userMeResponse.player.publicId;if(this.progressionFor===e)return;this.progressionFor=e,this.progression=null;let t=++this.progressionLoad;F(e).then(e=>{t===this.progressionLoad&&(this.progression=e??this.userMeResponse?.player?.progress??null)})}dropProgression(){this.progressionLoad++,this.progressionFor=null,this.progression=null}rereadProgression(){let e=this.progressionFor;if(e===null||this.progression===null||!this.isConnected||!this.isOpen())return;let t=++this.progressionLoad;F(e).then(e=>{t!==this.progressionLoad||e===null||(this.progression=e)})}renderEmptyState(e,t){return n`
      <div
        class="bg-white/5 rounded-xl border border-white/10 p-12 flex flex-col items-center justify-center text-center"
      >
        <div class="text-4xl mb-3">${e}</div>
        <p class="text-white/60 text-sm">${t}</p>
      </div>
    `}renderRewardsPanel(){let e=this.userMeResponse?.player?.rewards??[];return e.length===0?``:n`<rewards-panel
      .rewards=${e}
      .signedIn=${ae(this.userMeResponse??!1)||this.portalUser!==null}
      @rewards-changed=${this.handleRewardsChanged}
    ></rewards-panel>`}renderCreatorCodePanel(){return n`<creator-code-panel
      .creator=${this.userMeResponse?.player?.creator}
      .prefillCode=${this.prefillCreatorCode}
      @creator-changed=${this.handleCreatorChanged}
    ></creator-code-panel>`}renderProfileCard(e){let t=this.userMeResponse?.player,r=P(t?.leaderboard?.ffa),i=r?.kind===`rated`?{...r,globalPosition:this.ffaGlobalPosition}:r;if(t?.publicId&&!t.progress)return e===`full`?n`${i===null?f:n`<ffa-rating-summary
              class="mb-4 block"
              .rating=${i}
            ></ffa-rating-summary>`}
      ${Ie(t.seasonResults??[],`mb-4`)}`:f;if(!t?.publicId||!t.progress)return f;let a=_(t.publicId,t.progress);return n`<profile-card
      class=${e===`full`?`mb-4 block`:`block`}
      .variant=${e}
      .username=${t.username??t.publicId}
      .clanTag=${this.displayClanTag}
      .progress=${a.progress}
      .provisional=${a.provisional}
      .ffaRating=${i}
      .seasonResults=${t?.seasonResults??[]}
      .openKey=${`account-${this.openCount}`}
      prestigeable
      @prestige-request=${this.handlePrestigeRequest}
    ></profile-card>`}prefetchPrestigeFlow(){this.userMeResponse?.player?.progress?.canPrestige&&this.loadPrestigeFlow().catch(e=>console.warn(`AccountModal: prestige flow failed to load`,e))}async refreshUserMe(){O();let e=await S();return e===!1?!1:(document.dispatchEvent(new CustomEvent(`userMeResponse`,{detail:e,bubbles:!0,cancelable:!0})),e)}confirmBeforeClose(){return this.querySelector(`prestige-flow`)?.isOpen?!1:super.confirmBeforeClose()}renderCurrency(){let e=this.userMeResponse?.player?.currency;return e?n`
      <currency-display
        .hard=${e.hard}
        .soft=${e.soft}
      ></currency-display>
    `:n``}renderLoggedInAs(){let e=this.userMeResponse?.user;return e?.discord?n`
        <div class="flex flex-col items-center gap-3 w-full">
          ${this.renderCurrency()} ${this.renderGoogleLink()}
          ${this.renderAppleLink()} ${this.renderSteamLink()}
        </div>
      `:e?.google?n`
        <div class="flex flex-col items-center gap-3 w-full">
          <div class="text-white text-lg font-medium">
            ${a(`account_modal.linked_account`,{account_name:e.google.email})}
          </div>
          ${this.renderCurrency()} ${this.renderAppleLink()}
          ${this.renderSteamLink()}
        </div>
      `:e?.email?n`
        <div class="flex flex-col items-center gap-3 w-full">
          <div class="text-white text-lg font-medium">
            ${a(`account_modal.linked_account`,{account_name:e.email})}
          </div>
          ${this.renderCurrency()} ${this.renderGoogleLink()}
          ${this.renderAppleLink()} ${this.renderSteamLink()}
        </div>
      `:e?.apple?n`
        <div class="flex flex-col items-center gap-3 w-full">
          <div class="text-white text-lg font-medium">
            ${a(`account_modal.signed_in_with_apple`)}
          </div>
          ${this.renderCurrency()} ${this.renderGoogleLink()}
          ${this.renderSteamLink()}
        </div>
      `:e?.steam?n`
        <div class="flex flex-col items-center gap-3 w-full">
          ${this.renderCurrency()}
        </div>
      `:n``}renderGoogleLink(){let e=this.userMeResponse?.user?.google;if(e){let t=e.email?a(`account_modal.linked_to_google_email`,{email:e.email}):a(`account_modal.linked_to_google`);return n`
        <div class="flex items-center gap-2 text-white/70 text-sm">
          <img
            src=${T(`images/GoogleLogo.svg`)}
            alt=${a(`account_modal.google_alt`)}
            class="w-4 h-4"
          />
          <span>${t}</span>
        </div>
      `}return this.renderLinkGoogleButton()}renderLinkGoogleButton(){return this.userMeResponse?.user?.google?n``:Pe(this.handleLinkGoogle,j()?`account_modal.link_google_on_web`:`account_modal.link_google`)}renderAppleLink(){return this.userMeResponse?.user?.apple?n`
        <div class="flex items-center gap-2 text-white/70 text-sm">
          ${Y(`w-4 h-4`)}
          <span>${a(`account_modal.linked_to_apple`)}</span>
        </div>
      `:V()?X(this.handleLinkApple,`account_modal.link_apple`):n``}renderSteamLink(){return j()?n``:this.userMeResponse?.user?.steam?n`
        <div class="flex flex-col items-center gap-1">
          <div class="flex items-center gap-2 text-white/70 text-sm">
            ${Z(`w-4 h-4 shrink-0`)}
            <span>${a(`account_modal.linked_to_steam`)}</span>
          </div>
          <span class="text-white/40 text-xs text-center">
            ${a(`account_modal.link_steam_permanent`)}
          </span>
        </div>
      `:n`
      <div class="w-full flex flex-col gap-1">
        ${Ge(this.handleLinkSteam)}
        <span class="text-white/40 text-xs text-center">
          ${a(`account_modal.link_steam_permanent`)}
        </span>
      </div>
    `}async viewGame(e){this.close();let n=encodeURIComponent(e),r=t(w.gamePath(e));history.pushState({join:e},``,r),window.dispatchEvent(new CustomEvent(`join-changed`,{detail:{gameId:n}}))}openGameStats(e){this.gamesScrollTop=this.modalEl?.getScrollTop()??0,document.querySelector(`game-stats-modal`)?.openFromAccount(e)}returnToGames(){this.restoreGamesScrollAfterOpen=!0,this.open({tab:`games`})}async restoreGamesScroll(){await this.updateComplete,await this.modalEl?.updateComplete,await this.querySelector(`player-game-history-view`)?.updateComplete,this.modalEl?.setScrollTop(this.gamesScrollTop)}finishLoadingUser(e){if(e!==this.openCount)return;this.isLoadingUser=!1,this.requestUpdate();let t=this.requestedTab;this.requestedTab=null,t!==null&&this.isOpen()&&this.setActiveTab(t),this.restoreGamesScrollAfterOpen&&(this.restoreGamesScrollAfterOpen=!1,this.restoreGamesScroll())}resetPlayerData(){this.statsTree=null,this.displayClanTag=null,this.dropProgression(),this.gameHistoryCache=null,this.gamesScrollTop=0,this.restoreGamesScrollAfterOpen=!1}renderLoginError(){return this.loginError===void 0?n``:n`
      <div
        class="mb-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4"
      >
        <span class="text-red-400 text-lg leading-none" aria-hidden="true">
          &#9888;
        </span>
        <p class="flex-1 text-sm text-red-200">
          ${a(Je[this.loginError])}
        </p>
        <button
          class="grid place-items-center text-red-200/60 hover:text-red-200"
          aria-label=${a(`common.close`)}
          @click=${()=>this.loginError=void 0}
        >
          <of-icon name="close" size="14"></of-icon>
        </button>
      </div>
    `}renderLoginOptions(){let e=j();return n`
      <div class="flex items-center justify-center p-6 min-h-full">
        <div
          class="w-full max-w-md bg-white/5 rounded-2xl border border-white/10 p-8"
        >
          <div class="text-center mb-8">
            <div
              class="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-inner"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-8 h-8 text-blue-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                <polyline points="10 17 15 12 10 7"></polyline>
                <line x1="15" y1="12" x2="3" y2="12"></line>
              </svg>
            </div>
            <p class="text-white/50 text-sm font-medium">
              ${a(`account_modal.sign_in_desc`)}
            </p>
            ${e?n`<p class="text-white/40 text-xs">
                    ${a(`account_modal.desktop_sign_in_desc`)}
                  </p>`:f}
            ${this.renderCurrency()}
          </div>

          ${this.renderLoginError()}

          <div class="space-y-6">
            <!-- Discord Login Button -->
            <button
              @click="${this.handleDiscordLogin}"
              class="w-full px-6 py-4 text-white bg-[#5865F2] hover:bg-[#4752C4] border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5865F2] transition-colors duration-200 flex items-center justify-center gap-3 group relative overflow-hidden shadow-lg hover:shadow-[#5865F2]/20"
            >
              <img
                src=${T(`images/DiscordLogo.svg`)}
                alt="Discord"
                class="w-6 h-6 relative z-10"
              />
              <span class="font-bold relative z-10 tracking-wide"
                >${e?a(`account_modal.desktop_login_discord`):a(`main.login_discord`)||a(`account_modal.link_discord`)}</span
              >
            </button>

            <!-- Google Login Button (Google brand guidelines: white surface,
                 dark text, the multicolor "G" mark) -->
            <button
              @click="${this.handleGoogleLogin}"
              class="w-full px-6 py-4 text-[#1f1f1f] bg-white hover:bg-[#f7f8f8] border border-[#dadce0] rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4285F4] transition-colors duration-200 flex items-center justify-center gap-3 group relative overflow-hidden shadow-lg"
            >
              <img
                src=${T(`images/GoogleLogo.svg`)}
                alt=${a(`account_modal.google_alt`)}
                class="w-6 h-6 relative z-10"
              />
              <span class="font-bold relative z-10 tracking-wide"
                >${a(e?`account_modal.desktop_login_google`:`main.login_google`)}</span
              >
            </button>

            <!-- Sign in with Apple: on the website and in the iOS app only
                 (appleSignInAvailable). -->
            ${V()?X(this.handleAppleLogin,`main.login_apple`,`large`):f}

            <!-- Sign in through Steam. Hidden inside the desktop shell: the
                 player is already signed in there through the native Steam
                 ticket, so the button would be a no-op that looks like an
                 option. -->
            ${e?f:n`<button
                    @click="${this.handleSteamLogin}"
                    class="w-full px-6 py-4 text-white bg-[#1b2838] hover:bg-[#2a475e] border border-[#66c0f4]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#66c0f4] transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
                  >
                    ${Z(`w-6 h-6 shrink-0`)}
                    <span class="font-bold tracking-wide"
                      >${a(`main.login_steam`)}</span
                    >
                  </button>`}

            <!-- Divider -->
            <div class="flex items-center gap-4 py-2">
              <div class="h-px bg-white/10 flex-1"></div>
              <span
                class="text-[10px] uppercase tracking-widest text-white/30 font-bold"
              >
                ${a(`account_modal.or`)}
              </span>
              <div class="h-px bg-white/10 flex-1"></div>
            </div>

            <!-- Email Recovery -->
            <div class="space-y-3">${this.renderEmailField()}</div>
          </div>

          <!-- Not on Steam: the Steam ticket re-creates the session on reload. -->
          ${he.isOnSteam()?f:n`<div
                  class="mt-8 text-center border-t border-white/10 pt-6"
                >
                  <button
                    @click="${this.handleLogout}"
                    class="text-[10px] font-bold text-white/20 hover:text-red-400 transition-colors uppercase tracking-widest pb-0.5"
                  >
                    ${a(`account_modal.clear_session`)}
                  </button>
                </div>`}
        </div>
      </div>
    `}handleEmailInput(e){let t=e.target;this.email=t.value}async handleSubmit(){if(!this.email){await M(a(`account_modal.enter_email_address`));return}await M(await be(this.email)?a(`account_modal.recovery_email_sent`,{email:this.email}):a(`account_modal.failed_to_send_recovery_email`))}async handlePortalSignIn(){await u.showAuthPrompt();let e=await u.getUserProfile();if(!e)return;O(),await xe();let t=await S();t&&(this.userMeResponse=t,this.prefetchPrestigeFlow()),this.portalUser=e,this.requestUpdate()}handleDiscordLogin(){De()}handleGoogleLogin(){k()}handleSteamLogin(){pe()}handleAppleLogin(){He()}consumeCreatorCodeArg(e){let t=typeof e?.creatorCode==`string`?e.creatorCode:void 0;if(!t)return;let n=new URLSearchParams(window.location.hash.slice(1));n.delete(`creatorCode`);let r=n.toString();return history.replaceState(null,``,r?`#${r}`:window.location.pathname+window.location.search),t}onOpen(e){let t=this.openCount=++Xe;this.dropProgression(),this.cardCosmetics===null&&(this.cardCosmeticsRequested=!1),this.isLoadingUser=!0,this.requestedTab=typeof e?.tab==`string`?e.tab:null,Fe(e),this.loginError=qe(e),this.prefillCreatorCode=this.consumeCreatorCodeArg(e),this.refreshPortalUser(),S().then(e=>{e&&(this.userMeResponse=e,this.prefetchPrestigeFlow(),this.userMeResponse?.player?.publicId&&(this.loadPlayerProfile(this.userMeResponse.player.publicId),this.loadFfaGlobalPosition(this.userMeResponse))),this.finishLoadingUser(t)}).catch(e=>{console.warn(`Failed to fetch user info in AccountModal.open():`,e),this.finishLoadingUser(t)}),this.requestUpdate()}async loadFfaGlobalPosition(e){if(this.ffaGlobalPosition=null,P(e.player.leaderboard?.ffa)?.kind!==`rated`)return;let t=await re();this.userMeResponse?.player?.publicId===e.player.publicId&&(this.ffaGlobalPosition=t?.globalPosition??null)}onClose(){this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}async handleLogout(){await we(),this.close(),window.location.reload()}async loadPlayerProfile(e){try{let t=await de(e);if(!t){this.requestUpdate();return}this.statsTree=t.stats,this.displayClanTag=t.displayClanTag??null,this.requestUpdate()}catch(e){console.warn(`Failed to load player data:`,e),this.requestUpdate()}}};r([p()],$.prototype,`email`,void 0),r([p()],$.prototype,`isLoadingUser`,void 0),r([p()],$.prototype,`progression`,void 0),r([p()],$.prototype,`portalUser`,void 0),r([p()],$.prototype,`loginError`,void 0),r([p()],$.prototype,`prefillCreatorCode`,void 0),r([p()],$.prototype,`ffaGlobalPosition`,void 0),r([p()],$.prototype,`userMeResponse`,void 0),$=r([h(`account-modal`)],$);export{$ as AccountModal};