import{Bs as e,Es as t,Hs as n,Io as r,No as i,Pa as a,To as o,Vo as s,ic as c,ii as l,jo as u,ko as d,ni as f,ti as p,zo as m}from"./index-Bu1ed0zT.js";import{n as h,r as g}from"./ModalHeader-CiG9nMCT.js";import{n as _}from"./FfaSeason-Bi6C5tRv.js";var v=class extends g{isRankedEligible(){return a(this.userMeResponse)||this.portalSignedIn}constructor(){super(),this.routerName=`ranked`,this.elo=`...`,this.elo2v2=`...`,this.userMeResponse=!1,this.errorMessage=null,this.loading=!0,this.showTrustRequired=!1,this.portalSignedIn=!1,this.casualHours=null,this.season=null,this.casualTimer=null,this.handleUserMeResponse=e=>{this.errorMessage=null,this.userMeResponse=e.detail,this.updateElo()},this.hoursRequest=0,this.id=`page-ranked`}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse)}disconnectedCallback(){this.stopCasualTimer(),document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}updateElo(){if(this.errorMessage){this.elo=t(`map_component.error`),this.elo2v2=t(`map_component.error`);return}if(this.isRankedEligible()){let e=this.userMeResponse?this.userMeResponse.player.leaderboard:void 0,n=t(`matchmaking_modal.no_elo`);this.elo=e?.oneVone?.elo??n,this.elo2v2=e?.twoVtwo?.elo??n}}onClose(){this.stopCasualTimer(),this.hoursRequest++}stopCasualTimer(){this.casualTimer!==null&&(clearInterval(this.casualTimer),this.casualTimer=null)}async loadCasualHours(){let t=++this.hoursRequest,n=await e();t===this.hoursRequest&&(this.casualHours=n)}async onOpen(){this.loadCasualHours(),n().then(e=>this.season=e),this.stopCasualTimer(),this.casualTimer=setInterval(()=>void this.loadCasualHours(),6e4),this.loading=!0,this.showTrustRequired=!1,this.elo=`...`,this.elo2v2=`...`,this.errorMessage=null;try{let e=await c();this.userMeResponse=e,this.portalSignedIn=s.isOnGamePortal()&&await s.getUserProfile()!==null}catch(e){console.warn(`Failed to fetch user profile for ranked modal`,e),this.userMeResponse=!1,this.errorMessage=t(`map_component.error`),this.elo=t(`map_component.error`),this.elo2v2=t(`map_component.error`)}finally{this.loading=!1,this.updateElo()}}createRenderRoot(){return this}renderHeaderSlot(){return h({title:t(`mode_selector.ranked_title`),onBack:()=>this.close(),ariaLabel:t(`common.back`)})}renderBody(){return m`
      <div class="custom-scrollbar p-6">
        ${this.renderSeasonLine()}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderCard(t(`mode_selector.ranked_1v1_title`),this.errorMessage??(this.isRankedEligible()?t(`matchmaking_modal.elo`,{elo:this.elo}):t(`mode_selector.ranked_title`)),()=>this.handleRanked(`1v1`))}
          ${this.renderCard(t(`mode_selector.ranked_2v2_title`),this.errorMessage??(this.isRankedEligible()?t(`matchmaking_modal.elo`,{elo:this.elo2v2}):t(`mode_selector.ranked_title`)),()=>this.handleRanked(`2v2`))}
          ${this.renderCard(t(`mode_selector.ranked_clanwars_title`),this.errorMessage??t(`mode_selector.ranked_clanwars_subtitle`),()=>this.handleRanked(`clanwars`),!0)}
        </div>
        <p class="mt-6 text-xs text-white/60 leading-relaxed text-center">
          ${t(`mode_selector.ranked_pairing_note`)}
        </p>
        ${this.renderCasual()}
        ${this.showTrustRequired?f(this.isRankedEligible(),()=>this.showTrustRequired=!1,`ranked`):``}
      </div>
    `}renderSeasonLine(){if(this.season===null)return r;let{number:e,startDate:n,endDate:i}=this.season;return m`<p
      data-season-line
      class="mb-4 text-center text-sm font-bold uppercase tracking-wider text-aquarius"
    >
      ${i===null?t(`ranked_modal.season_running`,{n:e}):t(`ranked_modal.season_days_left`,{n:e,days:_(n,i,new Date).daysLeft})}
    </p>`}renderCasual(){let e=this.casualHours,n=e?.open===!0,r=n?t(`ranked_modal.casual_open_until`,{time:b(e.closesAt)}):e?.opensAt?t(`ranked_modal.casual_opens_in`,{time:y(new Date(e.opensAt).getTime()-Date.now())}):t(`ranked_modal.casual_closed`);return m`
      <h3
        class="mt-8 mb-3 text-sm font-bold text-white/80 uppercase tracking-widest text-center"
      >
        ${t(`ranked_modal.casual_title`)}
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderCard(t(`ranked_modal.casual_1v1`),r,()=>this.handleRanked(`casual1v1`),!1,!n)}
        ${this.renderCard(t(`ranked_modal.casual_2v2`),r,()=>this.handleRanked(`casual2v2`),!1,!n)}
      </div>
    `}renderCard(e,n,i,a=!1,o){let s=this.trustKnown()?p(l(this.userMeResponse),{tooltipTitle:t(`mode_selector.ranked_trust_tooltip_title`)}):``;return m`
      <button
        @click=${i}
        ?disabled=${o===!0}
        data-casual=${o===void 0?r:``}
        class="${a?`sm:col-span-2 `:``}disabled:opacity-50 disabled:pointer-events-none relative flex flex-col w-full h-28 sm:h-32 rounded-2xl bg-malibu-blue border-0 transition-all duration-200 hover:bg-aquarius hover:scale-[1.03] hover:shadow-[var(--shadow-action-card-hover)] active:bg-malibu-blue/80 active:scale-[0.98] p-6 items-center justify-center gap-3"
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
            ${n}
          </p>
        </div>
        ${s}
      </button>
    `}trustKnown(){return!this.loading&&this.errorMessage===null}async handleRanked(e){if(this.trustKnown()&&!l(this.userMeResponse)){this.showTrustRequired=!0;return}if(await o()===!1){this.close(),window.showPage?.(`page-account`);return}document.dispatchEvent(new CustomEvent(`open-matchmaking`,{detail:{mode:e}}))}};d([u()],v.prototype,`elo`,void 0),d([u()],v.prototype,`elo2v2`,void 0),d([u()],v.prototype,`userMeResponse`,void 0),d([u()],v.prototype,`errorMessage`,void 0),d([u()],v.prototype,`loading`,void 0),d([u()],v.prototype,`showTrustRequired`,void 0),d([u()],v.prototype,`portalSignedIn`,void 0),d([u()],v.prototype,`casualHours`,void 0),d([u()],v.prototype,`season`,void 0),v=d([i(`ranked-modal`)],v);function y(e){let n=Math.max(1,Math.ceil(e/6e4)),r=Math.floor(n/60),i=n%60;return r>0?t(`ranked_modal.wait_hours_minutes`,{h:r,m:i}):t(`ranked_modal.wait_minutes`,{m:i})}function b(e){return e===null?``:t(`ranked_modal.time_utc`,{time:e.slice(11,16)})}export{v as RankedModal,y as formatWait};