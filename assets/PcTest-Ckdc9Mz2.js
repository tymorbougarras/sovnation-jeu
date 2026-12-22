import{$o as e,Ho as t,Io as n,Lo as r,Po as i,To as a,bi as o,jo as s,ks as c,ns as l,wo as u}from"./index-CGh6BlUe.js";import{ht as d,o as f}from"./Transport-Bxa8Ns1X.js";var p={fps:50,speed:.9},m={fps:28,speed:.8};function h(e){let t=t=>e.fps>=t.fps&&e.speed>=t.speed;return t(p)?`smooth`:t(m)?`fair`:`weak`}var g=class{constructor(e){this.tickMs=e,this.gaps=[],this.firstFrame=null,this.lastFrame=0,this.ticks=0}frame(e){this.firstFrame===null?this.firstFrame=e:this.gaps.push(e-this.lastFrame),this.lastFrame=e}tick(){this.firstFrame!==null&&this.ticks++}read(){let e=this.lastFrame-(this.firstFrame??0);if(this.gaps.length===0||e<=0)return{fps:0,lowFps:0,speed:0};let t=[...this.gaps].sort((e,t)=>e-t),n=t[Math.floor(t.length*.95)];return{fps:Math.round(this.gaps.length*1e3/e),lowFps:Math.round(1e3/n),speed:Math.min(1,this.ticks*this.tickMs/e)}}};function _(e){let t=/^ANGLE \((.*)\)$/.exec(e)?.[1];if(t===void 0)return e;let[n,r]=t.split(/, (?=.)/);return(r??n).replace(/^ANGLE Metal Renderer: /,``).replace(/ \(0x[0-9a-f]+\)/i,``).replace(/ (Direct3D|OpenGL|Vulkan).*$/,``).trim()}var v=class extends r{constructor(...t){super(...t),this.secondsLeft=null,this.result=null,this.copied=!1,this.copy=async()=>{if(this.result===null)return;let t=c(`sovnation.pc_test.${h(this.result)}_title`),n=this.figures(this.result).map(([e,t])=>c(`sovnation.pc_test.copied_line`,{name:e,value:t}));try{await e([c(`sovnation.pc_test.copied_head`,{verdict:t}),...n].join(`
`),()=>this.copied=!0,()=>this.copied=!1)}catch{}}}createRenderRoot(){return this}figures(e){let t=(e,t)=>c(`sovnation.pc_test.${e}`,t);return[[t(`fps`),t(`fps_value`,{fps:e.fps,low:e.lowFps})],[t(`speed`),`${Math.round(e.speed*100)} %`],[c(`user_setting.map_quality_label`),c(`user_setting.map_quality_${e.quality}`)],[t(`graphics_card`),e.graphicsCard],[t(`processor`),t(`processor_value`,{n:e.processors})],[t(`screen`),e.screen]]}renderRunning(){return t`<div class="da-panel da-pc-test-run" role="status">
      ${a(`gauge`,22)}
      <div>
        <b>${c(`sovnation.pc_test.running`)}</b>
        <p>${c(`sovnation.pc_test.running_desc`)}</p>
      </div>
      <span class="da-pc-test-left"
        >${this.secondsLeft===null?`…`:c(`sovnation.pc_test.seconds`,{n:this.secondsLeft})}</span
      >
      <button type="button" class="da-btn" @click=${l}>
        ${c(`sovnation.pc_test.stop`)}
      </button>
    </div>`}renderResult(e){let n=h(e);return t`<div
      class="da-panel da-pc-test-card"
      role="dialog"
      aria-modal="true"
      aria-labelledby="da-pc-test-title"
      data-verdict=${n}
    >
      <span class="da-lab">${c(`sovnation.pc_test.button`)}</span>
      <h2 id="da-pc-test-title" class="da-title">
        ${c(`sovnation.pc_test.${n}_title`)}
      </h2>
      <p>${c(`sovnation.pc_test.${n}_desc`)}</p>
      <dl>
        ${this.figures(e).map(([e,n])=>t`<dt>${e}</dt>
              <dd>${n}</dd>`)}
      </dl>
      <div class="da-pc-test-actions">
        <button type="button" class="da-btn" @click=${this.copy}>
          ${a(this.copied?`check`:`share`,18)}
          ${c(this.copied?`sovnation.pc_test.copied`:`sovnation.pc_test.copy`)}
        </button>
        <button type="button" class="da-btn is-pri" @click=${l}>
          ${c(`sovnation.pc_test.back`)}
        </button>
      </div>
    </div>`}render(){return this.toggleAttribute(`data-done`,this.result!==null),this.result===null?this.renderRunning():this.renderResult(this.result)}};u([i()],v.prototype,`secondsLeft`,void 0),u([i()],v.prototype,`result`,void 0),u([i()],v.prototype,`copied`,void 0),v=u([n(`sov-pc-test`)],v);var y=`pc-test/late-game.snap.gz`,b=100,x=6e4;async function S(){let e=await fetch(s(y));if(!e.ok)throw Error(`late game: HTTP ${e.status}`);return o(new Uint8Array(await e.arrayBuffer()))}function C(e){let t=e/15e3*2*Math.PI;return{x:2150+260*Math.cos(t),y:600+110*Math.sin(t),scale:2.6+1.4*Math.sin(t/2)}}var w=class{constructor(e){this.game=e,this.panel=new v,this.startedAt=null,this.meter=new g(b),this.running=!1,this.done=!1,this.onTick=()=>{if(this.running){this.meter.tick();return}this.running=!0,this.game.eventBus.emit(new f(!1))},this.onVisibility=()=>{this.done||(this.startedAt=null,this.meter=new g(b))}}start(){this.game.eventBus.on(d,this.onTick),document.addEventListener(`visibilitychange`,this.onVisibility),document.body.appendChild(this.panel)}stop(){this.game.eventBus.off(d,this.onTick),document.removeEventListener(`visibilitychange`,this.onVisibility),this.panel.remove()}frame(e){if(!this.running||this.done)return;this.startedAt??=e;let t=e-this.startedAt,n=C(t);this.game.camera.lookAt(n.x,n.y,n.scale),this.panel.secondsLeft=Math.max(0,Math.ceil((x-t)/1e3)),t>=3e4&&this.meter.frame(e),t>=x&&this.finish()}finish(){this.done=!0,this.game.eventBus.emit(new f(!0));let e=window.devicePixelRatio,t=t=>Math.round(t*e);this.panel.result={...this.meter.read(),quality:this.game.quality(),graphicsCard:_(this.game.renderer()),processors:navigator.hardwareConcurrency,screen:`${t(window.innerWidth)} × ${t(window.innerHeight)}`}}};export{w as PcTest,S as loadPcTestGame};