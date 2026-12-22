import{Bo as e,Co as t,Ds as n,Es as r,Gc as i,Mo as a,Po as o,Xa as s,Za as c}from"./index-DtSCwv6S.js";import{n as l,r as u}from"./ModalHeader-0GjW6MK7.js";import"./Config-CN0mmS8b.js";import{t as d}from"./BuildCategories-B05TwIdt.js";import{t as f}from"./KeyboardLayout-BJVsBE3n.js";import{TroubleshootingModal as p}from"./TroubleshootingModal-B4lQ1s17.js";var m=class extends u{constructor(...e){super(...e),this.routerName=`help`,this.keybinds=this.getKeybinds(),this.keyboardLayout=new f(this),this.handleKeyboardDetected=()=>{this.requestUpdate()}}connectedCallback(){super.connectedCallback(),window.addEventListener(s,this.handleKeyboardDetected)}disconnectedCallback(){window.removeEventListener(s,this.handleKeyboardDetected),super.disconnectedCallback()}getKeybinds(){return new i().keybinds(c.isMac)}getKeyLabel(e){if(!e)return``;let t=this.keyboardLayout.map,r={ShiftLeft:`⇧ Shift`,ShiftRight:`⇧ Shift`,ControlLeft:`Ctrl`,ControlRight:`Ctrl`,AltLeft:`Alt`,AltRight:`Alt`,MetaLeft:`⌘`,MetaRight:`⌘`,Shift:`⇧ Shift`,Space:n(`help_modal.keys.space`),Escape:`Esc`,Enter:`↵ Return`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Period:`>`,Comma:`<`};return(e===`Period`||e===`Comma`)&&t?.has(e)?t.get(e).toUpperCase():r[e]?r[e]:t?.has(e)&&!e.startsWith(`Digit`)&&!e.startsWith(`Numpad`)?t.get(e).toUpperCase():e.startsWith(`Key`)&&e.length===4?e.slice(3):e.startsWith(`Digit`)?e.slice(5):e.startsWith(`Numpad`)?`Num ${e.slice(6)}`:e}renderKey(t){return e`<span dir="ltr" class="da-key da-help-key mx-0.5"
      >${this.getKeyLabel(t)}</span
    >`}renderCombo(e){return(e??``).split(`+`).map(e=>this.renderKey(e))}renderHeaderSlot(){return l({title:n(`main.help`),onBack:()=>this.close(),ariaLabel:n(`common.back`)})}renderBody(){return e`
      <div dir=${r()} class="sov-help">
        <p class="sov-help-intro">${n(`help_modal.intro`)}</p>
        <div class="sov-help-tutorial">
          <div>
            <h3>${n(`help_modal.tutorial_title`)}</h3>
            <p>${n(`help_modal.tutorial_desc`)}</p>
          </div>
          <button
            class="da-btn da-btn-primary"
            @click=${()=>document.dispatchEvent(new CustomEvent(`start-tutorial`))}
          >
            ${n(`help_modal.in_game_tutorial_start`)}
          </button>
        </div>
        <div class="sov-help-grid">
          ${this.renderRules()} ${this.renderBuild()} ${this.renderHotkeys()}
          ${this.renderTroubleshooting()}
        </div>
      </div>
    `}chapter(t,n,r,i=!1){let a=r.map(t=>e`<li>${t}</li>`);return e`<section class="sov-help-chapter">
      <h3><of-icon name=${n}></of-icon>${this.say(`${t}.title`)}</h3>
      ${i?e`<ol>
              ${a}
            </ol>`:e`<ul>
              ${a}
            </ul>`}
    </section>`}say(e,t={}){return n(`help_modal.${e}`,t)}renderRules(){let t=e=>this.getKeyLabel(this.keybinds[e]);return e`
      ${this.chapter(`goal`,`target`,[this.say(`goal.win`,{pct:250/10,lead:50/10}),this.say(`goal.finale`,{minute:50}),this.say(`goal.lose`)])}
      ${this.chapter(`start`,`land`,[this.say(`start.spawn`),this.say(`start.land`,{truce:90}),this.say(`start.build`),this.say(`start.look`),this.say(`start.attack`)],!0)}
      ${this.chapter(`army`,`army`,[this.say(`army.shade`),this.say(`army.attack`),this.say(`army.defend`),`${this.say(`army.g`,{key:t(`groundAttack`)})} ${this.say(`army.h`,{key:t(`spreadArmy`)})}`,this.say(`army.boat`,{key:t(`boatAttack`)})])}
      ${this.chapter(`gold`,`gold`,[this.say(`gold.land`),this.say(`gold.trade`,{ships:350}),this.say(`gold.full`),this.say(`gold.price`)])}
      ${this.chapter(`nations`,`nation`,[this.say(`nations.moods`),this.say(`nations.powers`),this.say(`nations.idle`,{minute:10})])}
      ${this.chapter(`sea`,`warship`,[this.say(`sea.triangle`),this.say(`sea.move`,{key:t(`selectAllWarships`)}),this.say(`sea.orders`)])}
      ${this.chapter(`bombs`,`atom-bomb`,[this.say(`bombs.silo`,{seconds:30}),this.say(`bombs.use`),this.say(`bombs.own`),this.say(`bombs.sam`,{minute:30})])}
    `}renderBuild(){let t=t=>e`<kbd>${t}</kbd>`;return e`<section class="sov-help-chapter is-wide">
      <h3><of-icon name="cat-economy"></of-icon>${this.say(`build.title`)}</h3>
      <p>${this.say(`build.rule`,{a:1,b:1})}</p>
      <p>
        ${this.say(`build.late`,{minute:30,uranium:20})}
      </p>
      <div class="sov-help-build">
        ${d.map((r,i)=>e`<h4>${n(`build_category.${r.key}`)}</h4>
              ${r.items.map((r,a)=>e`<div>
                    <span class="sov-help-keys">${t(i+1)}${t(a+1)}</span
                    ><of-icon name=${r.icon}></of-icon>
                    <p>
                      <b>${n(`unit_type.${r.key}`)}</b>
                      ${n(`build_menu.desc.${r.key}`)}
                    </p>
                  </div>`)}`)}
      </div>
    </section>`}renderHotkeys(){let t=c.isTouch&&!c.hasKeyboard,n=this.keybinds,r=[[`attack`,e`<span class="sov-help-mouse"
      >${this.say(`keys.click`)}</span
    >`],[`menu`,e`<span class="sov-help-mouse">${this.say(`keys.right`)}</span>`],[`g`,this.renderKey(n.groundAttack)],[`h`,this.renderKey(n.spreadArmy)],[`b`,this.renderKey(n.boatAttack)],[`ratio`,e`${this.renderKey(n.attackRatioDown)}${this.renderKey(n.attackRatioUp)}`],[`build`,e`${this.renderKey(`Digit1`)}${this.renderKey(`Digit1`)}`],[`ships`,this.renderKey(n.selectAllWarships)],[`box`,e`${this.renderKey(n.boxSelectWarships)}<span class="sov-help-mouse"
            >${this.say(`keys.drag`)}</span
          >`],[`back`,this.renderCombo(n.retaliateAttack)],[`center`,this.renderKey(n.centerCamera)],[`move`,e`${this.renderKey(n.moveUp)}${this.renderKey(n.moveLeft)}${this.renderKey(n.moveDown)}${this.renderKey(n.moveRight)}`],[`zoom`,e`${this.renderKey(n.zoomOut)}${this.renderKey(n.zoomIn)}`],[`pause`,this.renderKey(n.pauseGame)],[`speed`,e`${this.renderKey(n.gameSpeedDown)}${this.renderKey(n.gameSpeedUp)}`],[`view`,this.renderKey(n.toggleView)],[`esc`,this.renderKey(`Escape`)]];return e`<section class="sov-help-chapter is-wide">
      <h3 id="help-hotkeys-heading" ?hidden=${t}>
        <of-icon name="settings"></of-icon>${this.say(`hotkeys`)}
      </h3>
      <dl id="help-hotkeys-content" class="sov-help-hotkeys" ?hidden=${t}>
        ${r.map(([t,n])=>e`<div>
              <dt>${n}</dt>
              <dd>${this.say(`keys.${t}`)}</dd>
            </div>`)}
      </dl>
    </section>`}renderTroubleshooting(){return e`<section class="sov-help-chapter is-wide">
      <h3><of-icon name="warning"></of-icon>${this.say(`trouble.title`)}</h3>
      <p>${this.say(`troubleshooting_desc`)}</p>
      <button
        id="troubleshooting-button"
        class="da-btn w-full sm:w-fit max-w-full text-sm sm:text-xs whitespace-normal break-words"
        data-page="page-troubleshooting"
        @click=${this.openTroubleshooting}
      >
        <span>${n(`main.go_to_troubleshooting`)}</span>
      </button>
    </section>`}openTroubleshooting(){let e=document.querySelector(`troubleshooting-modal`);if(!e||!(e instanceof p)){console.warn(`Troubleshooting modal element not found`);return}e.open()}onOpen(){this.keybinds=this.getKeybinds()}};t([a()],m.prototype,`keybinds`,void 0),m=t([o(`help-modal`)],m);export{m as HelpModal};