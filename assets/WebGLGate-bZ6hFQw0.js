import{Bo as e,Co as t,Ds as n,Fo as r,No as i,Po as a,Zc as o,nl as s,tl as c}from"./index-3kFF5ItG.js";var l=[{name:`Google Chrome`,key:`chrome`,steps:8},{name:`Microsoft Edge`,key:`edge`,steps:6},{name:`Mozilla Firefox`,key:`firefox`,steps:4}],u=[{name:`Firefox / LibreWolf / Mullvad Browser`,key:`limited`,steps:4}],d=[{titleKey:`webgl_gate.blocked.restart`,key:`blocked`,steps:2}],f=[`desktop_webgl_gate.step_quit`,`desktop_webgl_gate.step_restart_steam`,`desktop_webgl_gate.step_restart_computer`,`desktop_webgl_gate.step_drivers`],p=class extends r{constructor(...e){super(...e),this.status=`software`}createRenderRoot(){return this}render(){if(this.status!==`limited`&&c())return this.renderDesktop();let t=this.status===`limited`,r=this.status===`blocked`,i=t?u:r?d:l,a=t?`limited`:r?`blocked`:`safari`;return e`
      <div
        class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 p-5"
      >
        <div
          class="w-full max-w-lg max-h-[85vh] overflow-y-auto p-6 sm:p-8 rounded-xl bg-surface text-white shadow-2xl"
        >
          <h2 class="text-xl font-bold mb-3">
            ${n(`webgl_gate.${this.status}.title`)}
          </h2>
          <p class="text-sm leading-relaxed text-white/85 mb-5">
            ${n(`webgl_gate.${this.status}.intro`)}
          </p>
          ${i.map(t=>e`
              <section class="mb-5">
                <h3 class="text-sm font-bold text-white mb-1.5">
                  ${t.name??n(t.titleKey??``)}
                </h3>
                <ol
                  class="pl-5 list-decimal text-sm leading-relaxed text-white/85 space-y-1.5"
                >
                  ${Array.from({length:t.steps},(r,i)=>e`<li>
                        ${n(`webgl_gate.${t.key}.step_${i+1}`,{host:window.location.hostname})}
                      </li>`)}
                </ol>
              </section>
            `)}
          <section class="mb-0">
            <h3 class="text-sm font-bold text-white mb-1.5">
              ${a===`safari`?`Safari`:n(`webgl_gate.notes`)}
            </h3>
            <ul
              class="pl-5 list-disc text-sm leading-relaxed text-white/85 space-y-1.5"
            >
              ${[1,2].map(t=>e`<li>
                    ${n(`webgl_gate.${a}.note_${t}`)}
                  </li>`)}
            </ul>
          </section>
          ${t?e`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>this.remove()}
                  >
                    ${n(`webgl_gate.continue`)}
                  </button>
                `:null}
        </div>
      </div>
    `}renderDesktop(){return e`
      <div
        class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 p-5"
      >
        <div
          class="w-full max-w-lg max-h-[85vh] overflow-y-auto p-6 sm:p-8 rounded-xl bg-surface text-white shadow-2xl"
        >
          <h2 class="text-xl font-bold mb-3">
            ${n(`desktop_webgl_gate.title`)}
          </h2>
          <p class="text-sm leading-relaxed text-white/85 mb-5">
            ${n(`desktop_webgl_gate.intro`)}
          </p>
          <ol
            class="pl-5 list-decimal text-sm leading-relaxed text-white/85 space-y-1.5"
          >
            ${f.map(t=>e`<li>${n(t)}</li>`)}
          </ol>
          ${o()===null?null:e`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>s()}
                  >
                    ${n(`desktop_webgl_gate.quit`)}
                  </button>
                `}
        </div>
      </div>
    `}};t([i()],p.prototype,`status`,void 0),p=t([a(`webgl-gate`)],p);export{p as WebGLGate};