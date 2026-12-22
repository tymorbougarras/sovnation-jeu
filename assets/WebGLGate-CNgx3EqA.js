import{$c as e,Fo as t,Ho as n,Io as r,Lo as i,il as a,ks as o,rl as s,wo as c}from"./index-CGh6BlUe.js";var l=[{name:`Google Chrome`,key:`chrome`,steps:8},{name:`Microsoft Edge`,key:`edge`,steps:6},{name:`Mozilla Firefox`,key:`firefox`,steps:4}],u=[{name:`Firefox / LibreWolf / Mullvad Browser`,key:`limited`,steps:4}],d=[{titleKey:`webgl_gate.blocked.restart`,key:`blocked`,steps:2}],f=[`desktop_webgl_gate.step_quit`,`desktop_webgl_gate.step_restart_steam`,`desktop_webgl_gate.step_restart_computer`,`desktop_webgl_gate.step_drivers`],p=class extends i{constructor(...e){super(...e),this.status=`software`}createRenderRoot(){return this}render(){if(this.status!==`limited`&&s())return this.renderDesktop();let e=this.status===`limited`,t=this.status===`blocked`,r=e?u:t?d:l,i=e?`limited`:t?`blocked`:`safari`;return n`
      <div
        class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 p-5"
      >
        <div
          class="w-full max-w-lg max-h-[85vh] overflow-y-auto p-6 sm:p-8 rounded-xl bg-surface text-white shadow-2xl"
        >
          <h2 class="text-xl font-bold mb-3">
            ${o(`webgl_gate.${this.status}.title`)}
          </h2>
          <p class="text-sm leading-relaxed text-white/85 mb-5">
            ${o(`webgl_gate.${this.status}.intro`)}
          </p>
          ${r.map(e=>n`
              <section class="mb-5">
                <h3 class="text-sm font-bold text-white mb-1.5">
                  ${e.name??o(e.titleKey??``)}
                </h3>
                <ol
                  class="pl-5 list-decimal text-sm leading-relaxed text-white/85 space-y-1.5"
                >
                  ${Array.from({length:e.steps},(t,r)=>n`<li>
                        ${o(`webgl_gate.${e.key}.step_${r+1}`,{host:window.location.hostname})}
                      </li>`)}
                </ol>
              </section>
            `)}
          <section class="mb-0">
            <h3 class="text-sm font-bold text-white mb-1.5">
              ${i===`safari`?`Safari`:o(`webgl_gate.notes`)}
            </h3>
            <ul
              class="pl-5 list-disc text-sm leading-relaxed text-white/85 space-y-1.5"
            >
              ${[1,2].map(e=>n`<li>
                    ${o(`webgl_gate.${i}.note_${e}`)}
                  </li>`)}
            </ul>
          </section>
          ${e?n`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>this.remove()}
                  >
                    ${o(`webgl_gate.continue`)}
                  </button>
                `:null}
        </div>
      </div>
    `}renderDesktop(){return n`
      <div
        class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 p-5"
      >
        <div
          class="w-full max-w-lg max-h-[85vh] overflow-y-auto p-6 sm:p-8 rounded-xl bg-surface text-white shadow-2xl"
        >
          <h2 class="text-xl font-bold mb-3">
            ${o(`desktop_webgl_gate.title`)}
          </h2>
          <p class="text-sm leading-relaxed text-white/85 mb-5">
            ${o(`desktop_webgl_gate.intro`)}
          </p>
          <ol
            class="pl-5 list-decimal text-sm leading-relaxed text-white/85 space-y-1.5"
          >
            ${f.map(e=>n`<li>${o(e)}</li>`)}
          </ol>
          ${e()===null?null:n`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>a()}
                  >
                    ${o(`desktop_webgl_gate.quit`)}
                  </button>
                `}
        </div>
      </div>
    `}};c([t()],p.prototype,`status`,void 0),p=c([r(`webgl-gate`)],p);export{p as WebGLGate};