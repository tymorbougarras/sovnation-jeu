import{$a as e,Fo as t,Fs as n,Lo as r,Ms as i,Qa as a,To as o,Uo as s,Zc as c,Zu as l,is as u,js as d}from"./index-BXkuUgMe.js";import{n as f,r as p}from"./ModalHeader-uZLpX97G.js";import{c as m}from"./Climate-Bu_gtDD_.js";import"./Airlift-BKQD6sHM.js";import{t as h}from"./BuildCategories-B_SRgxPy.js";import{t as g}from"./StrikeRules-DxhLdXNS.js";import"./SovRules-PQPcQUG2.js";import{TroubleshootingModal as _}from"./TroubleshootingModal--9-LFl6v.js";l.Warship,l.AircraftCarrier;var v=class extends p{constructor(...e){super(...e),this.routerName=`help`,this.keybinds=this.getKeybinds(),this.keyboardLayout=new n(this),this.handleKeyboardDetected=()=>{this.requestUpdate()}}connectedCallback(){super.connectedCallback(),window.addEventListener(a,this.handleKeyboardDetected)}disconnectedCallback(){window.removeEventListener(a,this.handleKeyboardDetected),super.disconnectedCallback()}getKeybinds(){return new c().keybinds(e.isMac)}getKeyLabel(e){return u(e??``,this.keyboardLayout.map)}renderKey(e){return s`<span dir="ltr" class="da-key da-help-key mx-0.5"
      >${this.getKeyLabel(e)}</span
    >`}renderCombo(e){return(e??``).split(`+`).map(e=>this.renderKey(e))}renderHeaderSlot(){return f({title:i(`main.help`),onBack:()=>this.close(),ariaLabel:i(`common.back`)})}renderBody(){return s`
      <div dir=${d()} class="sov-help">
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
    `}chapter(e,t,n,r=!1){let i=n.map(e=>s`<li>${e}</li>`);return s`<section class="sov-help-chapter">
      <h3><of-icon name=${t}></of-icon>${this.say(`${e}.title`)}</h3>
      ${r?s`<ol>
              ${i}
            </ol>`:s`<ul>
              ${i}
            </ul>`}
    </section>`}say(e,t={}){return i(`help_modal.${e}`,t)}renderRules(){let e=e=>this.getKeyLabel(this.keybinds[e]);return s`
      ${this.chapter(`goal`,`target`,[this.say(`goal.win`,{pct:250/10,lead:50/10}),this.say(`goal.finale`,{minute:50}),this.say(`goal.lose`)])}
      ${this.chapter(`start`,`land`,[this.say(`start.spawn`),this.say(`start.land`,{truce:90}),this.say(`start.build`),this.say(`start.look`),this.say(`start.attack`)],!0)}
      ${this.chapter(`army`,`army`,[this.say(`army.shade`),this.say(`army.attack`),this.say(`army.defend`),`${this.say(`army.g`,{key:e(`groundAttack`)})} ${this.say(`army.h`,{key:e(`spreadArmy`)})}`,this.say(`army.boat`,{key:e(`boatAttack`)})])}
      ${this.chapter(`gold`,`gold`,[this.say(`gold.land`),this.say(`gold.trade`,{ships:350}),this.say(`gold.full`),this.say(`gold.price`)])}
      ${this.chapter(`nations`,`nation`,[this.say(`nations.moods`),this.say(`nations.powers`),this.say(`nations.idle`,{minute:10})])}
      ${this.chapter(`sea`,`warship`,[this.say(`sea.triangle`),this.say(`sea.move`,{key:e(`selectAllWarships`)}),this.say(`sea.continent`),this.say(`sea.blockade`,{ships:3}),this.say(`sea.orders`,{key:e(`operations`)})])}
      ${this.chapter(`strikes`,`carrier`,[this.say(`strikes.landing`,{boats:3}),this.say(`strikes.assault`,{planes:4}),this.say(`strikes.missiles`,{seconds:450/10}),this.say(`strikes.bombers`,{range:g}),this.say(`strikes.guard`)])}
      ${this.chapter(`bombs`,`atom-bomb`,[this.say(`bombs.silo`,{seconds:30}),this.say(`bombs.use`),this.say(`bombs.own`),this.say(`bombs.sam`,{minute:30})])}
    `}renderBuild(){let e=e=>s`<kbd>${e}</kbd>`;return s`<section class="sov-help-chapter is-wide">
      <h3><of-icon name="cat-economy"></of-icon>${this.say(`build.title`)}</h3>
      <p>${this.say(`build.rule`,{a:1,b:1})}</p>
      <p>
        ${this.say(`build.late`,{minute:30,uranium:20,carrier:Math.round(30*m)})}
      </p>
      <div class="sov-help-build">
        ${h.map((t,n)=>s`<h4>${i(`build_category.${t.key}`)}</h4>
              ${t.items.map((t,r)=>s`<div>
                    <span class="sov-help-keys">${e(n+1)}${e(r+1)}</span
                    ><of-icon name=${t.icon}></of-icon>
                    <p>
                      <b>${i(`unit_type.${t.key}`)}</b>
                      ${i(`build_menu.desc.${t.key}`)}
                    </p>
                  </div>`)}`)}
      </div>
    </section>`}renderHotkeys(){let t=e.isTouch&&!e.hasKeyboard,n=this.keybinds,r=[[`attack`,s`<span class="sov-help-mouse"
      >${this.say(`keys.click`)}</span
    >`],[`menu`,s`<span class="sov-help-mouse">${this.say(`keys.right`)}</span>`],[`g`,this.renderKey(n.groundAttack)],[`h`,this.renderKey(n.spreadArmy)],[`b`,this.renderKey(n.boatAttack)],[`ratio`,s`${this.renderKey(n.attackRatioDown)}${this.renderKey(n.attackRatioUp)}`],[`build`,s`${this.renderKey(`Digit1`)}${this.renderKey(`Digit1`)}`],[`operations`,this.renderKey(n.operations)],[`ships`,this.renderKey(n.selectAllWarships)],[`box`,s`${this.renderKey(n.boxSelectWarships)}<span class="sov-help-mouse"
            >${this.say(`keys.drag`)}</span
          >`],[`back`,this.renderCombo(n.retaliateAttack)],[`center`,this.renderKey(n.centerCamera)],[`move`,s`${this.renderKey(n.moveUp)}${this.renderKey(n.moveLeft)}${this.renderKey(n.moveDown)}${this.renderKey(n.moveRight)}`],[`zoom`,s`${this.renderKey(n.zoomOut)}${this.renderKey(n.zoomIn)}`],[`pause`,this.renderKey(n.pauseGame)],[`speed`,s`${this.renderKey(n.gameSpeedDown)}${this.renderKey(n.gameSpeedUp)}`],[`view`,this.renderKey(n.toggleView)],[`esc`,this.renderKey(`Escape`)]];return s`<section class="sov-help-chapter is-wide">
      <h3 id="help-hotkeys-heading" ?hidden=${t}>
        <of-icon name="settings"></of-icon>${this.say(`hotkeys`)}
      </h3>
      <dl id="help-hotkeys-content" class="sov-help-hotkeys" ?hidden=${t}>
        ${r.map(([e,t])=>s`<div>
              <dt>${t}</dt>
              <dd>${this.say(`keys.${e}`)}</dd>
            </div>`)}
      </dl>
    </section>`}renderTroubleshooting(){return s`<section class="sov-help-chapter is-wide">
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
    </section>`}openTroubleshooting(){let e=document.querySelector(`troubleshooting-modal`);if(!e||!(e instanceof _)){console.warn(`Troubleshooting modal element not found`);return}e.open()}onOpen(){this.keybinds=this.getKeybinds()}};o([t()],v.prototype,`keybinds`,void 0),v=o([r(`help-modal`)],v);export{v as HelpModal};