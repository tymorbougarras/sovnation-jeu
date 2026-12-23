import{Co as e,Ps as t,Rl as n,Xo as r,cc as i,ds as a,mc as o,ps as s,sc as c,wo as l,ys as u}from"./index-CQNKHKci.js";import{n as d,r as f}from"./ModalHeader-BtDz5Nd0.js";import{t as p}from"./Format-Dhp90E0J.js";import{g as m,u as h}from"./Climate-BHHNLSz5.js";import{d as g,l as _,r as v}from"./Harvest-5dI4pjIY.js";import{i as y}from"./Seasons-CaPVXcRQ.js";import{i as b,r as x}from"./InfluenceRules-lifTNWan.js";import{c as S,t as C}from"./BuildCategories-BEjVAJSE.js";import{TroubleshootingModal as w}from"./TroubleshootingModal-Dg_rFGjz.js";var T=class extends f{constructor(...e){super(...e),this.routerName=`help`,this.keybinds=this.getKeybinds(),this.keyboardLayout=new o(this),this.handleKeyboardDetected=()=>{this.requestUpdate()}}connectedCallback(){super.connectedCallback(),window.addEventListener(e,this.handleKeyboardDetected)}disconnectedCallback(){window.removeEventListener(e,this.handleKeyboardDetected),super.disconnectedCallback()}getKeybinds(){return new n().keybinds(l.isMac)}getKeyLabel(e){return t(e??``,this.keyboardLayout.map)}renderKey(e){return u`<span dir="ltr" class="da-key da-help-key mx-0.5"
      >${this.getKeyLabel(e)}</span
    >`}renderCombo(e){return(e??``).split(`+`).map(e=>this.renderKey(e))}renderHeaderSlot(){return d({title:i(`main.help`),onBack:()=>this.close(),ariaLabel:i(`common.back`)})}renderBody(){return u`
      <div dir=${c()} class="sov-help">
        <p class="sov-help-intro">${i(`help_modal.intro`)}</p>
        <div class="sov-help-tutorial">
          <div>
            <h3>${i(`help_modal.tutorial_title`)}</h3>
            <p>${i(`help_modal.tutorial_desc`)}</p>
          </div>
          <button
            class="da-btn da-btn-primary"
            @click=${()=>document.dispatchEvent(new CustomEvent(`start-tutorial`))}
          >
            ${i(`help_modal.in_game_tutorial_start`)}
          </button>
        </div>
        <div class="sov-help-grid">
          ${this.renderRules()} ${this.renderBuild()} ${this.renderHotkeys()}
          ${this.renderTroubleshooting()}
        </div>
      </div>
    `}chapter(e,t,n,r=!1){let i=n.map(e=>u`<li>${e}</li>`);return u`<section class="sov-help-chapter">
      <h3><of-icon name=${t}></of-icon>${this.say(`${e}.title`)}</h3>
      ${r?u`<ol>
              ${i}
            </ol>`:u`<ul>
              ${i}
            </ul>`}
    </section>`}say(e,t={}){return i(`help_modal.${e}`,t)}renderRules(){let e=e=>this.getKeyLabel(this.keybinds[e]);return u`
      ${this.chapter(`goal`,`target`,[this.say(`goal.win`,{pct:250/10,lead:50/10}),this.say(`goal.finale`,{minute:50}),this.say(`goal.lose`)])}
      ${this.chapter(`start`,`land`,[this.say(`start.spawn`),this.say(`start.land`,{truce:90}),this.say(`start.build`),this.say(`start.look`),this.say(`start.attack`)],!0)}
      ${this.chapter(`army`,`army`,[this.say(`army.shade`),this.say(`army.attack`),this.say(`army.defend`),`${this.say(`army.g`,{key:e(`groundAttack`)})} ${this.say(`army.h`,{key:e(`spreadArmy`)})}`,this.say(`army.boat`,{key:e(`boatAttack`)})])}
      ${this.chapter(`gold`,`gold`,[this.say(`gold.land`),this.say(`gold.trade`,{ships:350}),this.say(`gold.full`),this.say(`gold.price`)])}
      ${this.chapter(`seasons`,`snowflake`,[this.say(`seasons.year`,{minutes:y/600}),this.say(`seasons.ice`,{tiles:_+1}),this.say(`seasons.open`),this.say(`seasons.ground`),this.say(`seasons.monsoon`),this.say(`seasons.harvest`,{gold:p(v)}),this.say(`seasons.weather`)])}
      ${this.chapter(`nations`,`nation`,[this.say(`nations.moods`),this.say(`nations.peace`,{minutes:m/600}),this.say(`nations.peace_when`),this.say(`nations.powers`),this.say(`nations.idle`,{minute:10})])}
      ${this.chapter(`sea`,`warship`,[this.say(`sea.triangle`),this.say(`sea.move`,{key:e(`selectAllWarships`)}),this.say(`sea.continent`),this.say(`sea.blockade`,{ships:3}),this.say(`sea.orders`,{key:e(`operations`)})])}
      ${this.chapter(`strikes`,`carrier`,[this.say(`strikes.landing`,{boats:3}),this.say(`strikes.assault`,{planes:4}),this.say(`strikes.missiles`,{seconds:450/10}),this.say(`strikes.bombers`,{range:g}),this.say(`strikes.guard`)])}
      ${this.chapter(`bombs`,`atom-bomb`,[this.say(`bombs.silo`,{seconds:30}),this.say(`bombs.use`),this.say(`bombs.own`),this.say(`bombs.sam`,{minute:30}),this.say(`bombs.emp`,{range:100,seconds:300/10})])}
      ${this.chapter(`influence`,`cat-influence`,[this.say(`influence.secret`),this.say(`influence.bounty`),this.say(`influence.home`,{levy:x.mobilization/10,minutes:b/600}),this.say(`influence.attack`,{seconds:x.cyberattack/10}),this.say(`influence.guard`)])}
    `}renderBuild(){let e=e=>u`<kbd>${e}</kbd>`;return u`<section class="sov-help-chapter is-wide">
      <h3><of-icon name="cat-economy"></of-icon>${this.say(`build.title`)}</h3>
      <p>${this.say(`build.rule`,{a:1,b:1})}</p>
      <p>
        ${this.say(`build.late`,{minute:30,uranium:20,carrier:Math.round(30*h)})}
      </p>
      <div class="sov-help-build">
        ${C.map((t,n)=>u`<h4>${i(`build_category.${t.key}`)}</h4>
              ${S(t).map((t,r)=>u`<div>
                    <span class="sov-help-keys">${e(n+1)}${e(r+1)}</span
                    ><of-icon name=${t.icon}></of-icon>
                    <p><b>${t.name}</b> ${t.desc}</p>
                  </div>`)}`)}
      </div>
    </section>`}renderHotkeys(){let e=l.isTouch&&!l.hasKeyboard,t=this.keybinds,n=[[`attack`,u`<span class="sov-help-mouse"
      >${this.say(`keys.click`)}</span
    >`],[`menu`,u`<span class="sov-help-mouse">${this.say(`keys.right`)}</span>`],[`g`,this.renderKey(t.groundAttack)],[`h`,this.renderKey(t.spreadArmy)],[`b`,this.renderKey(t.boatAttack)],[`ratio`,u`${this.renderKey(t.attackRatioDown)}${this.renderKey(t.attackRatioUp)}`],[`build`,u`${this.renderKey(`Digit1`)}${this.renderKey(`Digit1`)}`],[`operations`,this.renderKey(t.operations)],[`ships`,this.renderKey(t.selectAllWarships)],[`box`,u`${this.renderKey(t.boxSelectWarships)}<span class="sov-help-mouse"
            >${this.say(`keys.drag`)}</span
          >`],[`back`,this.renderCombo(t.retaliateAttack)],[`center`,this.renderKey(t.centerCamera)],[`move`,u`${this.renderKey(t.moveUp)}${this.renderKey(t.moveLeft)}${this.renderKey(t.moveDown)}${this.renderKey(t.moveRight)}`],[`zoom`,u`${this.renderKey(t.zoomOut)}${this.renderKey(t.zoomIn)}`],[`pause`,this.renderKey(t.pauseGame)],[`speed`,u`${this.renderKey(t.gameSpeedDown)}${this.renderKey(t.gameSpeedUp)}`],[`view`,this.renderKey(t.toggleView)],[`esc`,this.renderKey(`Escape`)]];return u`<section class="sov-help-chapter is-wide">
      <h3 id="help-hotkeys-heading" ?hidden=${e}>
        <of-icon name="settings"></of-icon>${this.say(`hotkeys`)}
      </h3>
      <dl id="help-hotkeys-content" class="sov-help-hotkeys" ?hidden=${e}>
        ${n.map(([e,t])=>u`<div>
              <dt>${t}</dt>
              <dd>${this.say(`keys.${e}`)}</dd>
            </div>`)}
      </dl>
    </section>`}renderTroubleshooting(){return u`<section class="sov-help-chapter is-wide">
      <h3><of-icon name="warning"></of-icon>${this.say(`trouble.title`)}</h3>
      <p>${this.say(`troubleshooting_desc`)}</p>
      <button
        id="troubleshooting-button"
        class="da-btn w-full sm:w-fit max-w-full text-sm sm:text-xs whitespace-normal break-words"
        data-page="page-troubleshooting"
        @click=${this.openTroubleshooting}
      >
        <span>${i(`main.go_to_troubleshooting`)}</span>
      </button>
    </section>`}openTroubleshooting(){let e=document.querySelector(`troubleshooting-modal`);if(!e||!(e instanceof w)){console.warn(`Troubleshooting modal element not found`);return}e.open()}onOpen(){this.keybinds=this.getKeybinds()}};r([a()],T.prototype,`keybinds`,void 0),T=r([s(`help-modal`)],T);export{T as HelpModal};