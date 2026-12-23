import{Ec as e,Ko as t,Oc as n,Wc as r,Xo as i,_i as a,bi as o,cc as s,ds as c,gs as l,ps as u,to as d,vi as f,xs as p,ys as m}from"./index-CQNKHKci.js";import{n as h,r as g}from"./ModalHeader-BtDz5Nd0.js";import{n as _}from"./FfaSeason-Bi6C5tRv.js";var v=class extends g{isRankedEligible(){return d(this.userMeResponse)||this.portalSignedIn}constructor(){super(),this.routerName=`ranked`,this.elo=`...`,this.elo2v2=`...`,this.userMeResponse=!1,this.errorMessage=null,this.loading=!0,this.showTrustRequired=!1,this.portalSignedIn=!1,this.casualHours=null,this.season=null,this.casualTimer=null,this.handleUserMeResponse=e=>{this.errorMessage=null,this.userMeResponse=e.detail,this.updateElo()},this.hoursRequest=0,this.id=`page-ranked`}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse)}disconnectedCallback(){this.stopCasualTimer(),document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}updateElo(){if(this.errorMessage){this.elo=s(`map_component.error`),this.elo2v2=s(`map_component.error`);return}if(this.isRankedEligible()){let e=this.userMeResponse?this.userMeResponse.player.leaderboard:void 0,t=s(`matchmaking_modal.no_elo`);this.elo=e?.oneVone?.elo??t,this.elo2v2=e?.twoVtwo?.elo??t}}onClose(){this.stopCasualTimer(),this.hoursRequest++}stopCasualTimer(){this.casualTimer!==null&&(clearInterval(this.casualTimer),this.casualTimer=null)}async loadCasualHours(){let t=++this.hoursRequest,n=await e();t===this.hoursRequest&&(this.casualHours=n)}async onOpen(){this.loadCasualHours(),n().then(e=>this.season=e),this.stopCasualTimer(),this.casualTimer=setInterval(()=>void this.loadCasualHours(),6e4),this.loading=!0,this.showTrustRequired=!1,this.elo=`...`,this.elo2v2=`...`,this.errorMessage=null;try{let e=await r();this.userMeResponse=e,this.portalSignedIn=p.isOnGamePortal()&&await p.getUserProfile()!==null}catch(e){console.warn(`Failed to fetch user profile for ranked modal`,e),this.userMeResponse=!1,this.errorMessage=s(`map_component.error`),this.elo=s(`map_component.error`),this.elo2v2=s(`map_component.error`)}finally{this.loading=!1,this.updateElo()}}createRenderRoot(){return this}renderHeaderSlot(){return h({title:s(`mode_selector.ranked_title`),onBack:()=>this.close(),ariaLabel:s(`common.back`)})}renderBody(){return m`
      <div class="custom-scrollbar p-6">
        ${this.renderSeasonLine()}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderCard(s(`mode_selector.ranked_1v1_title`),this.errorMessage??(this.isRankedEligible()?s(`matchmaking_modal.elo`,{elo:this.elo}):s(`mode_selector.ranked_title`)),()=>this.handleRanked(`1v1`))}
          ${this.renderCard(s(`mode_selector.ranked_2v2_title`),this.errorMessage??(this.isRankedEligible()?s(`matchmaking_modal.elo`,{elo:this.elo2v2}):s(`mode_selector.ranked_title`)),()=>this.handleRanked(`2v2`))}
          ${this.renderCard(s(`mode_selector.ranked_clanwars_title`),this.errorMessage??s(`mode_selector.ranked_clanwars_subtitle`),()=>this.handleRanked(`clanwars`),!0)}
        </div>
        <p class="mt-6 text-xs text-white/60 leading-relaxed text-center">
          ${s(`mode_selector.ranked_pairing_note`)}
        </p>
        ${this.renderCasual()}
        ${this.showTrustRequired?f(this.isRankedEligible(),()=>this.showTrustRequired=!1,`ranked`):``}
      </div>
    `}renderSeasonLine(){if(this.season===null)return l;let{number:e,startDate:t,endDate:n}=this.season;return m`<p
      data-season-line
      class="mb-4 text-center text-sm font-bold uppercase tracking-wider text-aquarius"
    >
      ${n===null?s(`ranked_modal.season_running`,{n:e}):s(`ranked_modal.season_days_left`,{n:e,days:_(t,n,new Date).daysLeft})}
    </p>`}renderCasual(){let e=this.casualHours,t=e?.open===!0,n=t?s(`ranked_modal.casual_open_until`,{time:b(e.closesAt)}):e?.opensAt?s(`ranked_modal.casual_opens_in`,{time:y(new Date(e.opensAt).getTime()-Date.now())}):s(`ranked_modal.casual_closed`);return m`
      <h3
        class="mt-8 mb-3 text-sm font-bold text-white/80 uppercase tracking-widest text-center"
      >
        ${s(`ranked_modal.casual_title`)}
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderCard(s(`ranked_modal.casual_1v1`),n,()=>this.handleRanked(`casual1v1`),!1,!t)}
        ${this.renderCard(s(`ranked_modal.casual_2v2`),n,()=>this.handleRanked(`casual2v2`),!1,!t)}
      </div>
    `}renderCard(e,t,n,r=!1,i){let c=this.trustKnown()?a(o(this.userMeResponse),{tooltipTitle:s(`mode_selector.ranked_trust_tooltip_title`)}):``;return m`
      <button
        @click=${n}
        ?disabled=${i===!0}
        data-casual=${i===void 0?l:``}
        class="${r?`sm:col-span-2 `:``}disabled:opacity-50 disabled:pointer-events-none relative flex flex-col w-full h-28 sm:h-32 rounded-2xl bg-malibu-blue border-0 transition-all duration-200 hover:bg-aquarius hover:scale-[1.03] hover:shadow-[var(--shadow-action-card-hover)] active:bg-malibu-blue/80 active:scale-[0.98] p-6 items-center justify-center gap-3"
      >
        <div class="flex flex-col items-center gap-1 text-center">
          <h3
            class="text-lg sm:text-xl font-bold text-white uppercase tracking-widest leading-tight"
          >
            ${e}
          </h3>
          <p
            class="text-xs text-white/80 uppercase tracking-wider whitespace-pre-line leading-tight"
          >
            ${t}
          </p>
        </div>
        ${c}
      </button>
    `}trustKnown(){return!this.loading&&this.errorMessage===null}async handleRanked(e){if(this.trustKnown()&&!o(this.userMeResponse)){this.showTrustRequired=!0;return}if(await t()===!1){this.close(),window.showPage?.(`page-account`);return}document.dispatchEvent(new CustomEvent(`open-matchmaking`,{detail:{mode:e}}))}};i([c()],v.prototype,`elo`,void 0),i([c()],v.prototype,`elo2v2`,void 0),i([c()],v.prototype,`userMeResponse`,void 0),i([c()],v.prototype,`errorMessage`,void 0),i([c()],v.prototype,`loading`,void 0),i([c()],v.prototype,`showTrustRequired`,void 0),i([c()],v.prototype,`portalSignedIn`,void 0),i([c()],v.prototype,`casualHours`,void 0),i([c()],v.prototype,`season`,void 0),v=i([u(`ranked-modal`)],v);function y(e){let t=Math.max(1,Math.ceil(e/6e4)),n=Math.floor(t/60),r=t%60;return n>0?s(`ranked_modal.wait_hours_minutes`,{h:n,m:r}):s(`ranked_modal.wait_minutes`,{m:r})}function b(e){return e===null?``:s(`ranked_modal.time_utc`,{time:e.slice(11,16)})}export{v as RankedModal,y as formatWait};