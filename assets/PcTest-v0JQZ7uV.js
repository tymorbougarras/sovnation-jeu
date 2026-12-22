import{Eo as e,Fo as t,Lo as n,Mo as r,Ms as i,Ro as a,To as o,Uo as s,es as c,rs as l,xi as u,xs as d}from"./index-BXkuUgMe.js";import{_t as f,o as p}from"./Transport-DvZJQntg.js";var m={fps:50,speed:.9},h={fps:28,speed:.8};function g(e){let t=t=>e.fps>=t.fps&&e.speed>=t.speed;return t(m)?`smooth`:t(h)?`fair`:`weak`}var _=class{constructor(e){this.tickMs=e,this.gaps=[],this.firstFrame=null,this.lastFrame=0,this.ticks=0}frame(e){this.firstFrame===null?this.firstFrame=e:this.gaps.push(e-this.lastFrame),this.lastFrame=e}tick(){this.firstFrame!==null&&this.ticks++}read(){let e=this.lastFrame-(this.firstFrame??0);if(this.gaps.length===0||e<=0)return{fps:0,lowFps:0,speed:0};let t=[...this.gaps].sort((e,t)=>e-t),n=t[Math.floor(t.length*.95)];return{fps:Math.round(this.gaps.length*1e3/e),lowFps:Math.round(1e3/n),speed:Math.min(1,this.ticks*this.tickMs/e)}}};function v(e){let t=/^ANGLE \((.*)\)$/.exec(e)?.[1];if(t===void 0)return e;let[n,r]=t.split(/, (?=.)/);return(r??n).replace(/^ANGLE Metal Renderer: /,``).replace(/ \(0x[0-9a-f]+\)/i,``).replace(/ (Direct3D|OpenGL|Vulkan).*$/,``).trim()}var y=class extends a{constructor(...e){super(...e),this.secondsLeft=null,this.result=null,this.copied=!1,this.copy=async()=>{if(this.result===null)return;let e=i(`sovnation.pc_test.${g(this.result)}_title`),t=this.figures(this.result).map(([e,t])=>i(`sovnation.pc_test.copied_line`,{name:e,value:t}));try{await c([i(`sovnation.pc_test.copied_head`,{verdict:e}),...t].join(`
`),()=>this.copied=!0,()=>this.copied=!1)}catch{}}}createRenderRoot(){return this}figures(e){let t=(e,t)=>i(`sovnation.pc_test.${e}`,t);return[[t(`fps`),t(`fps_value`,{fps:e.fps,low:e.lowFps})],[t(`speed`),d(e.speed*100)],[i(`user_setting.map_quality_label`),i(`user_setting.map_quality_${e.quality}`)],[t(`graphics_card`),e.graphicsCard],[t(`processor`),t(`processor_value`,{n:e.processors})],[t(`screen`),e.screen]]}renderRunning(){return s`<div class="da-panel da-pc-test-run" role="status">
      ${e(`gauge`,22)}
      <div>
        <b>${i(`sovnation.pc_test.running`)}</b>
        <p>${i(`sovnation.pc_test.running_desc`)}</p>
      </div>
      <span class="da-pc-test-left"
        >${this.secondsLeft===null?`…`:i(`sovnation.pc_test.seconds`,{n:this.secondsLeft})}</span
      >
      <button type="button" class="da-btn" @click=${l}>
        ${i(`sovnation.pc_test.stop`)}
      </button>
    </div>`}renderResult(t){let n=g(t);return s`<div
      class="da-panel da-pc-test-card"
      role="dialog"
      aria-modal="true"
      aria-labelledby="da-pc-test-title"
      data-verdict=${n}
    >
      <span class="da-lab">${i(`sovnation.pc_test.button`)}</span>
      <h2 id="da-pc-test-title" class="da-title">
        ${i(`sovnation.pc_test.${n}_title`)}
      </h2>
      <p>${i(`sovnation.pc_test.${n}_desc`)}</p>
      <dl>
        ${this.figures(t).map(([e,t])=>s`<dt>${e}</dt>
              <dd>${t}</dd>`)}
      </dl>
      <div class="da-pc-test-actions">
        <button type="button" class="da-btn" @click=${this.copy}>
          ${e(this.copied?`check`:`share`,18)}
          ${i(this.copied?`sovnation.pc_test.copied`:`sovnation.pc_test.copy`)}
        </button>
        <button type="button" class="da-btn is-pri" @click=${l}>
          ${i(`sovnation.pc_test.back`)}
        </button>
      </div>
    </div>`}render(){return this.toggleAttribute(`data-done`,this.result!==null),this.result===null?this.renderRunning():this.renderResult(this.result)}};o([t()],y.prototype,`secondsLeft`,void 0),o([t()],y.prototype,`result`,void 0),o([t()],y.prototype,`copied`,void 0),y=o([n(`sov-pc-test`)],y);var b=`pc-test/late-game.snap.gz`,x=100,S=6e4;async function C(){let e=await fetch(r(b));if(!e.ok)throw Error(`late game: HTTP ${e.status}`);return u(new Uint8Array(await e.arrayBuffer()))}function w(e){let t=e/15e3*2*Math.PI;return{x:2150+260*Math.cos(t),y:600+110*Math.sin(t),scale:2.6+1.4*Math.sin(t/2)}}var T=class{constructor(e){this.game=e,this.panel=new y,this.startedAt=null,this.meter=new _(x),this.running=!1,this.done=!1,this.onTick=()=>{if(this.running){this.meter.tick();return}this.running=!0,this.game.eventBus.emit(new p(!1))},this.onVisibility=()=>{this.done||(this.startedAt=null,this.meter=new _(x))}}start(){this.game.eventBus.on(f,this.onTick),document.addEventListener(`visibilitychange`,this.onVisibility),document.body.appendChild(this.panel)}stop(){this.game.eventBus.off(f,this.onTick),document.removeEventListener(`visibilitychange`,this.onVisibility),this.panel.remove()}frame(e){if(!this.running||this.done)return;this.startedAt??=e;let t=e-this.startedAt,n=w(t);this.game.camera.lookAt(n.x,n.y,n.scale),this.panel.secondsLeft=Math.max(0,Math.ceil((S-t)/1e3)),t>=3e4&&this.meter.frame(e),t>=S&&this.finish()}finish(){this.done=!0,this.game.eventBus.emit(new p(!0));let e=window.devicePixelRatio,t=t=>Math.round(t*e);this.panel.result={...this.meter.read(),quality:this.game.quality(),graphicsCard:v(this.game.renderer()),processors:navigator.hardwareConcurrency,screen:`${t(window.innerWidth)} × ${t(window.innerHeight)}`}}};export{T as PcTest,C as loadPcTestGame};