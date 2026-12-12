import{Eo as e,Wa as t,bo as n,fs as r,go as i,pa as a,yo as o}from"./index-DLsXRUlw.js";import{n as s,r as c}from"./ModalHeader-BA4kOE88.js";async function l(e){let n=navigator.userAgentData,r=t.os,i={engine:n?.brands?n.brands.map(e=>e.brand).join(`, `):navigator.userAgent,platform:navigator.platform,os:r,dpr:window.devicePixelRatio},a=`Canvas2D`,o=e.getContext(`webgl2`,{antialias:!0})??e.getContext(`webgl`,{antialias:!0});o&&(a=typeof WebGL2RenderingContext<`u`&&o instanceof WebGL2RenderingContext?`WebGL2`:`WebGL1`);let s={type:a};if(o){s.antialias=o.getContextAttributes()?.antialias??!1,s.maxTextureSize=o.getParameter(o.MAX_TEXTURE_SIZE);let e=o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT);s.shaderHighp=e!==null&&e.precision>0;let t=o.getExtension(`WEBGL_debug_renderer_info`);if(t){let e=o.getParameter(t.UNMASKED_RENDERER_WEBGL);s.gpu={vendor:o.getParameter(t.UNMASKED_VENDOR_WEBGL),renderer:e,software:/swiftshader|llvmpipe|software/i.test(e)}}else s.gpu={unavailable:!0}}let c;if(`getBattery`in navigator)try{let e=await navigator.getBattery();c={charging:e.charging,level:Math.round(e.level*100)+`%`}}catch{c={unavailable:!0}}else c={unavailable:!0};return{browser:i,rendering:s,power:c}}var u=a(`images/InfoIcon.svg`),d=class extends c{constructor(...e){super(...e),this.routerName=`troubleshooting`,this.markdown=`Loading...`,this.loading=!0,this.initialized=!1}async loadDiagnostics(){let e=document.createElement(`canvas`);this.diagnostics=await l(e),this.loading=!1,this.initialized=!0}renderHeaderSlot(){return s({titleContent:e` <div
        class="w-full flex flex-col sm:flex-row justify-between gap-2"
      >
        <span
          class="text-white text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-widest break-words hyphens-auto"
        >
          <a
            class="hover:text-blue-200 text-blue-400 cursor-pointer"
            @click=${this.close}
            >${r(`main.help`)}</a
          >
          / ${r(`troubleshooting.title`)}
        </span>
        <o-button
          variant="primary"
          size="sm"
          translationKey="common.copy"
          @click=${this.copyDiagnostics}
        ></o-button>
      </div>`,onBack:()=>this.close(),ariaLabel:r(`common.back`)})}renderBody(){return this.loading?e``:e`
      <div class="px-1">
        ${this.section(``,e`${this.infoTip(r(`troubleshooting.hardware_acceleration_tip`),!0)}`)}
        ${this.section(r(`troubleshooting.environment`),e`
            ${this.row(r(`troubleshooting.browser`),this.diagnostics.browser.engine)}
            ${this.row(r(`troubleshooting.platform`),this.diagnostics.browser.platform)}
            ${this.row(r(`troubleshooting.os`),this.diagnostics.browser.os)}
            ${this.row(r(`troubleshooting.device_pixel_ratio`),this.diagnostics.browser.dpr)}
            ${this.infoTip(r(`troubleshooting.chromium_tip`))}
          `)}
        ${this.section(r(`troubleshooting.rendering`),e`
            ${this.row(r(`troubleshooting.renderer`),this.describeRenderer(this.diagnostics.rendering))}
            ${this.row(r(`troubleshooting.max_texture_size`),this.diagnostics.rendering.maxTextureSize??r(`troubleshooting.unknown`))}
            ${this.row(r(`troubleshooting.high_precision_shaders`),this.diagnostics.rendering.shaderHighp===!0?r(`troubleshooting.yes`):r(`troubleshooting.no`))}${this.row(r(`troubleshooting.gpu`),!this.diagnostics.rendering.gpu||this.diagnostics.rendering.gpu.unavailable?r(`troubleshooting.unavailable`):`${this.diagnostics.rendering.gpu.vendor} — ${this.diagnostics.rendering.gpu.renderer}`)}
            ${this.infoTip(r(`troubleshooting.gpu_tip`))}
          `)}
        ${this.section(r(`troubleshooting.power`),e`
            ${this.diagnostics.power.unavailable?this.row(r(`troubleshooting.battery`),r(`troubleshooting.unavailable`)):e`
                    ${this.row(r(`troubleshooting.charging`),this.diagnostics.power.charging?r(`troubleshooting.yes`):r(`troubleshooting.no`))}
                    ${this.row(r(`troubleshooting.battery_level`),this.diagnostics.power.level)}
                  `}
            ${this.infoTip(r(`troubleshooting.power_saving_tip`))}
          `)}
      </div>
    `}infoTip(t,n){return e`
      <div
        class="mt-2 ${n?`bg-orange-500/10`:`bg-white/10`} flex gap-2 text-white py-1 px-3 rounded-sm  border-1 ${n?`border-orange-400`:`border-white/40`}"
      >
        <img src="${u}" class="w-4" />
        ${t}
      </div>
    `}onOpen(){this.initialized||(this.initialized=!0,this.loadDiagnostics())}section(t,n){return e`
      <div class="px-4 py-3">
        <h4
          class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400"
        >
          ${t}
        </h4>
        <div class="space-y-1">${n}</div>
      </div>
    `}row(t,n){return e`
      <div class="flex justify-between gap-4 text-sm">
        <span class="text-slate-400">${t}</span>
        <span class="text-right text-white max-w-100">${n}</span>
      </div>
    `}async copyDiagnostics(){if(!this.diagnostics)return;let t="```json\n"+JSON.stringify(this.diagnostics,null,2)+"\n```";await navigator.clipboard.writeText(t),window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:e`${r(`troubleshooting.copied_to_clipboard`)}`,type:`info`,duration:3e3}}))}describeRenderer(e){return e.gpu?.software?r(`troubleshooting.software_rendering`):e.type===`Canvas2D`?r(`troubleshooting.canvas_2d_no_gpu`):`${e.type}`}close(){let e=this.isOpen();this.unregisterEscapeHandler(),this.onClose(),this.inline?(this.style.pointerEvents=`none`,e&&window.showPage?.(`page-help`)):this.modalEl?.close()}};i([o({type:String})],d.prototype,`markdown`,void 0),i([o({type:Object})],d.prototype,`diagnostics`,void 0),i([o({type:Boolean})],d.prototype,`loading`,void 0),d=i([n(`troubleshooting-modal`)],d);export{d as TroubleshootingModal};