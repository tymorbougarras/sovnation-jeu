import{Xo as e,cc as t,dl as n,fs as r,gl as i,hl as a,ms as o,ps as s,ys as c}from"./index-CQNKHKci.js";var l=[{name:`Google Chrome`,key:`chrome`,steps:8},{name:`Microsoft Edge`,key:`edge`,steps:6},{name:`Mozilla Firefox`,key:`firefox`,steps:4}],u=[{name:`Firefox / LibreWolf / Mullvad Browser`,key:`limited`,steps:4}],d=[{titleKey:`webgl_gate.blocked.restart`,key:`blocked`,steps:2}],f=[`desktop_webgl_gate.step_quit`,`desktop_webgl_gate.step_restart_steam`,`desktop_webgl_gate.step_restart_computer`,`desktop_webgl_gate.step_drivers`],p=class extends o{constructor(...e){super(...e),this.status=`software`}createRenderRoot(){return this}render(){if(this.status!==`limited`&&a())return this.renderDesktop();let e=this.status===`limited`,n=this.status===`blocked`,r=e?u:n?d:l,i=e?`limited`:n?`blocked`:`safari`;return c`
      <div
        class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 p-5"
      >
        <div
          class="w-full max-w-lg max-h-[85vh] overflow-y-auto p-6 sm:p-8 rounded-xl bg-surface text-white shadow-2xl"
        >
          <h2 class="text-xl font-bold mb-3">
            ${t(`webgl_gate.${this.status}.title`)}
          </h2>
          <p class="text-sm leading-relaxed text-white/85 mb-5">
            ${t(`webgl_gate.${this.status}.intro`)}
          </p>
          ${r.map(e=>c`
              <section class="mb-5">
                <h3 class="text-sm font-bold text-white mb-1.5">
                  ${e.name??t(e.titleKey??``)}
                </h3>
                <ol
                  class="pl-5 list-decimal text-sm leading-relaxed text-white/85 space-y-1.5"
                >
                  ${Array.from({length:e.steps},(n,r)=>c`<li>
                        ${t(`webgl_gate.${e.key}.step_${r+1}`,{host:window.location.hostname})}
                      </li>`)}
                </ol>
              </section>
            `)}
          <section class="mb-0">
            <h3 class="text-sm font-bold text-white mb-1.5">
              ${i===`safari`?`Safari`:t(`webgl_gate.notes`)}
            </h3>
            <ul
              class="pl-5 list-disc text-sm leading-relaxed text-white/85 space-y-1.5"
            >
              ${[1,2].map(e=>c`<li>
                    ${t(`webgl_gate.${i}.note_${e}`)}
                  </li>`)}
            </ul>
          </section>
          ${e?c`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>this.remove()}
                  >
                    ${t(`webgl_gate.continue`)}
                  </button>
                `:null}
        </div>
      </div>
    `}renderDesktop(){return c`
      <div
        class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 p-5"
      >
        <div
          class="w-full max-w-lg max-h-[85vh] overflow-y-auto p-6 sm:p-8 rounded-xl bg-surface text-white shadow-2xl"
        >
          <h2 class="text-xl font-bold mb-3">
            ${t(`desktop_webgl_gate.title`)}
          </h2>
          <p class="text-sm leading-relaxed text-white/85 mb-5">
            ${t(`desktop_webgl_gate.intro`)}
          </p>
          <ol
            class="pl-5 list-decimal text-sm leading-relaxed text-white/85 space-y-1.5"
          >
            ${f.map(e=>c`<li>${t(e)}</li>`)}
          </ol>
          ${n()===null?null:c`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>i()}
                  >
                    ${t(`desktop_webgl_gate.quit`)}
                  </button>
                `}
        </div>
      </div>
    `}};e([r()],p.prototype,`status`,void 0),p=e([s(`webgl-gate`)],p);export{p as WebGLGate};