import{Io as e,Lo as t,Ms as n,Ro as r,To as i,Uo as a,cl as o,rl as s,sl as c}from"./index-BXkuUgMe.js";var l=[{name:`Google Chrome`,key:`chrome`,steps:8},{name:`Microsoft Edge`,key:`edge`,steps:6},{name:`Mozilla Firefox`,key:`firefox`,steps:4}],u=[{name:`Firefox / LibreWolf / Mullvad Browser`,key:`limited`,steps:4}],d=[{titleKey:`webgl_gate.blocked.restart`,key:`blocked`,steps:2}],f=[`desktop_webgl_gate.step_quit`,`desktop_webgl_gate.step_restart_steam`,`desktop_webgl_gate.step_restart_computer`,`desktop_webgl_gate.step_drivers`],p=class extends r{constructor(...e){super(...e),this.status=`software`}createRenderRoot(){return this}render(){if(this.status!==`limited`&&c())return this.renderDesktop();let e=this.status===`limited`,t=this.status===`blocked`,r=e?u:t?d:l,i=e?`limited`:t?`blocked`:`safari`;return a`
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
          ${r.map(e=>a`
              <section class="mb-5">
                <h3 class="text-sm font-bold text-white mb-1.5">
                  ${e.name??n(e.titleKey??``)}
                </h3>
                <ol
                  class="pl-5 list-decimal text-sm leading-relaxed text-white/85 space-y-1.5"
                >
                  ${Array.from({length:e.steps},(t,r)=>a`<li>
                        ${n(`webgl_gate.${e.key}.step_${r+1}`,{host:window.location.hostname})}
                      </li>`)}
                </ol>
              </section>
            `)}
          <section class="mb-0">
            <h3 class="text-sm font-bold text-white mb-1.5">
              ${i===`safari`?`Safari`:n(`webgl_gate.notes`)}
            </h3>
            <ul
              class="pl-5 list-disc text-sm leading-relaxed text-white/85 space-y-1.5"
            >
              ${[1,2].map(e=>a`<li>
                    ${n(`webgl_gate.${i}.note_${e}`)}
                  </li>`)}
            </ul>
          </section>
          ${e?a`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>this.remove()}
                  >
                    ${n(`webgl_gate.continue`)}
                  </button>
                `:null}
        </div>
      </div>
    `}renderDesktop(){return a`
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
            ${f.map(e=>a`<li>${n(e)}</li>`)}
          </ol>
          ${s()===null?null:a`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>o()}
                  >
                    ${n(`desktop_webgl_gate.quit`)}
                  </button>
                `}
        </div>
      </div>
    `}};i([e()],p.prototype,`status`,void 0),p=i([t(`webgl-gate`)],p);export{p as WebGLGate};