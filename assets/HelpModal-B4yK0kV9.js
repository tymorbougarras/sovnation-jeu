import{Es as e,No as t,Ts as n,Wc as r,jo as i,ko as a,no as o,ro as s,zo as c}from"./index-Bu1ed0zT.js";import{n as l,r as u}from"./ModalHeader-CiG9nMCT.js";import"./OfIcon-BSkKY_Fd.js";import{t as d}from"./BuildCategories-BEtMPeWV.js";import{t as f}from"./KeyboardLayout-BJVsBE3n.js";import{TroubleshootingModal as p}from"./TroubleshootingModal-BHPJk5Nz.js";var m=class extends u{constructor(...e){super(...e),this.routerName=`help`,this.keybinds=this.getKeybinds(),this.keyboardLayout=new f(this),this.handleKeyboardDetected=()=>{this.requestUpdate()}}connectedCallback(){super.connectedCallback(),window.addEventListener(o,this.handleKeyboardDetected)}disconnectedCallback(){window.removeEventListener(o,this.handleKeyboardDetected),super.disconnectedCallback()}getKeybinds(){return new r().keybinds(s.isMac)}getKeyLabel(t){if(!t)return``;let n=this.keyboardLayout.map,r={ShiftLeft:`⇧ Shift`,ShiftRight:`⇧ Shift`,ControlLeft:`Ctrl`,ControlRight:`Ctrl`,AltLeft:`Alt`,AltRight:`Alt`,MetaLeft:`⌘`,MetaRight:`⌘`,Shift:`⇧ Shift`,Space:e(`help_modal.keys.space`),Escape:`Esc`,Enter:`↵ Return`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Period:`>`,Comma:`<`};return(t===`Period`||t===`Comma`)&&n?.has(t)?n.get(t).toUpperCase():r[t]?r[t]:n?.has(t)&&!t.startsWith(`Digit`)&&!t.startsWith(`Numpad`)?n.get(t).toUpperCase():t.startsWith(`Key`)&&t.length===4?t.slice(3):t.startsWith(`Digit`)?t.slice(5):t.startsWith(`Numpad`)?`Num ${t.slice(6)}`:t}renderKey(e){return c`<span dir="ltr" class="da-key da-help-key mx-0.5"
      >${this.getKeyLabel(e)}</span
    >`}renderCombo(e){return(e??``).split(`+`).map(e=>this.renderKey(e))}renderHeaderSlot(){return l({title:e(`main.help`),onBack:()=>this.close(),ariaLabel:e(`common.back`)})}renderBody(){return c`
      <div dir=${n()} class="sov-help">
        <p class="sov-help-intro">${e(`help_modal.intro`)}</p>
        <div class="sov-help-tutorial">
          <div>
            <h3>${e(`help_modal.tutorial_title`)}</h3>
            <p>${e(`help_modal.tutorial_desc`)}</p>
          </div>
          <button
            class="da-btn da-btn-primary"
            @click=${()=>document.dispatchEvent(new CustomEvent(`start-tutorial`))}
          >
            ${e(`help_modal.in_game_tutorial_start`)}
          </button>
        </div>
        <div class="sov-help-grid">
          ${this.renderRules()} ${this.renderBuild()} ${this.renderHotkeys()}
          ${this.renderTroubleshooting()}
        </div>
      </div>
    `}chapter(e,t,n,r=!1){let i=n.map(e=>c`<li>${e}</li>`);return c`<section class="sov-help-chapter">
      <h3><of-icon name=${t}></of-icon>${this.say(`${e}.title`)}</h3>
      ${r?c`<ol>
              ${i}
            </ol>`:c`<ul>
              ${i}
            </ul>`}
    </section>`}say(t,n={}){return e(`help_modal.${t}`,n)}renderRules(){let e=e=>this.getKeyLabel(this.keybinds[e]);return c`
      ${this.chapter(`goal`,`target`,[this.say(`goal.win`,{pct:250/10,lead:50/10}),this.say(`goal.finale`,{minute:50}),this.say(`goal.lose`)])}
      ${this.chapter(`start`,`land`,[this.say(`start.spawn`),this.say(`start.land`,{truce:90}),this.say(`start.build`),this.say(`start.look`),this.say(`start.attack`)],!0)}
      ${this.chapter(`army`,`army`,[this.say(`army.shade`),this.say(`army.attack`),this.say(`army.defend`),`${this.say(`army.g`,{key:e(`groundAttack`)})} ${this.say(`army.h`,{key:e(`spreadArmy`)})}`,this.say(`army.boat`,{key:e(`boatAttack`)})])}
      ${this.chapter(`gold`,`gold`,[this.say(`gold.land`),this.say(`gold.trade`,{ships:350}),this.say(`gold.full`),this.say(`gold.price`)])}
      ${this.chapter(`nations`,`nation`,[this.say(`nations.moods`),this.say(`nations.powers`),this.say(`nations.idle`,{minute:10})])}
      ${this.chapter(`sea`,`warship`,[this.say(`sea.triangle`),this.say(`sea.move`,{key:e(`selectAllWarships`)}),this.say(`sea.orders`)])}
      ${this.chapter(`bombs`,`atom-bomb`,[this.say(`bombs.silo`,{seconds:30}),this.say(`bombs.use`),this.say(`bombs.own`),this.say(`bombs.sam`,{minute:30})])}
    `}renderBuild(){let t=e=>c`<kbd>${e}</kbd>`;return c`<section class="sov-help-chapter is-wide">
      <h3><of-icon name="cat-economy"></of-icon>${this.say(`build.title`)}</h3>
      <p>${this.say(`build.rule`,{a:1,b:1})}</p>
      <p>
        ${this.say(`build.late`,{minute:30,uranium:20})}
      </p>
      <div class="sov-help-build">
        ${d.map((n,r)=>c`<h4>${e(`build_category.${n.key}`)}</h4>
              ${n.items.map((n,i)=>c`<div>
                    <span class="sov-help-keys">${t(r+1)}${t(i+1)}</span
                    ><of-icon name=${n.icon}></of-icon>
                    <p>
                      <b>${e(`unit_type.${n.key}`)}</b>
                      ${e(`build_menu.desc.${n.key}`)}
                    </p>
                  </div>`)}`)}
      </div>
    </section>`}renderHotkeys(){let e=s.isTouch&&!s.hasKeyboard,t=this.keybinds,n=[[`attack`,c`<span class="sov-help-mouse"
      >${this.say(`keys.click`)}</span
    >`],[`menu`,c`<span class="sov-help-mouse">${this.say(`keys.right`)}</span>`],[`g`,this.renderKey(t.groundAttack)],[`h`,this.renderKey(t.spreadArmy)],[`b`,this.renderKey(t.boatAttack)],[`ratio`,c`${this.renderKey(t.attackRatioDown)}${this.renderKey(t.attackRatioUp)}`],[`build`,c`${this.renderKey(`Digit1`)}${this.renderKey(`Digit1`)}`],[`ships`,this.renderKey(t.selectAllWarships)],[`box`,c`${this.renderKey(t.boxSelectWarships)}<span class="sov-help-mouse"
            >${this.say(`keys.drag`)}</span
          >`],[`back`,this.renderCombo(t.retaliateAttack)],[`center`,this.renderKey(t.centerCamera)],[`move`,c`${this.renderKey(t.moveUp)}${this.renderKey(t.moveLeft)}${this.renderKey(t.moveDown)}${this.renderKey(t.moveRight)}`],[`zoom`,c`${this.renderKey(t.zoomOut)}${this.renderKey(t.zoomIn)}`],[`pause`,this.renderKey(t.pauseGame)],[`speed`,c`${this.renderKey(t.gameSpeedDown)}${this.renderKey(t.gameSpeedUp)}`],[`view`,this.renderKey(t.toggleView)],[`esc`,this.renderKey(`Escape`)]];return c`<section class="sov-help-chapter is-wide">
      <h3 id="help-hotkeys-heading" ?hidden=${e}>
        <of-icon name="settings"></of-icon>${this.say(`hotkeys`)}
      </h3>
      <dl id="help-hotkeys-content" class="sov-help-hotkeys" ?hidden=${e}>
        ${n.map(([e,t])=>c`<div>
              <dt>${t}</dt>
              <dd>${this.say(`keys.${e}`)}</dd>
            </div>`)}
      </dl>
    </section>`}renderTroubleshooting(){return c`<section class="sov-help-chapter is-wide">
      <h3><of-icon name="warning"></of-icon>${this.say(`trouble.title`)}</h3>
      <p>${this.say(`troubleshooting_desc`)}</p>
      <button
        id="troubleshooting-button"
        class="da-btn w-full sm:w-fit max-w-full text-sm sm:text-xs whitespace-normal break-words"
        data-page="page-troubleshooting"
        @click=${this.openTroubleshooting}
      >
        <span>${e(`main.go_to_troubleshooting`)}</span>
      </button>
    </section>`}openTroubleshooting(){let e=document.querySelector(`troubleshooting-modal`);if(!e||!(e instanceof p)){console.warn(`Troubleshooting modal element not found`);return}e.open()}onOpen(){this.keybinds=this.getKeybinds()}};a([i()],m.prototype,`keybinds`,void 0),m=a([t(`help-modal`)],m);export{m as HelpModal};