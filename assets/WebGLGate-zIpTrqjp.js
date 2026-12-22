import{Es as e,Mo as t,No as n,Po as r,Xc as i,el as a,ko as o,tl as s,zo as c}from"./index-Bu1ed0zT.js";var l=[{name:`Google Chrome`,key:`chrome`,steps:8},{name:`Microsoft Edge`,key:`edge`,steps:6},{name:`Mozilla Firefox`,key:`firefox`,steps:4}],u=[{name:`Firefox / LibreWolf / Mullvad Browser`,key:`limited`,steps:4}],d=[{titleKey:`webgl_gate.blocked.restart`,key:`blocked`,steps:2}],f=[`desktop_webgl_gate.step_quit`,`desktop_webgl_gate.step_restart_steam`,`desktop_webgl_gate.step_restart_computer`,`desktop_webgl_gate.step_drivers`],p=class extends r{constructor(...e){super(...e),this.status=`software`}createRenderRoot(){return this}render(){if(this.status!==`limited`&&a())return this.renderDesktop();let t=this.status===`limited`,n=this.status===`blocked`,r=t?u:n?d:l,i=t?`limited`:n?`blocked`:`safari`;return c`
      <div
        class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 p-5"
      >
        <div
          class="w-full max-w-lg max-h-[85vh] overflow-y-auto p-6 sm:p-8 rounded-xl bg-surface text-white shadow-2xl"
        >
          <h2 class="text-xl font-bold mb-3">
            ${e(`webgl_gate.${this.status}.title`)}
          </h2>
          <p class="text-sm leading-relaxed text-white/85 mb-5">
            ${e(`webgl_gate.${this.status}.intro`)}
          </p>
          ${r.map(t=>c`
              <section class="mb-5">
                <h3 class="text-sm font-bold text-white mb-1.5">
                  ${t.name??e(t.titleKey??``)}
                </h3>
                <ol
                  class="pl-5 list-decimal text-sm leading-relaxed text-white/85 space-y-1.5"
                >
                  ${Array.from({length:t.steps},(n,r)=>c`<li>
                        ${e(`webgl_gate.${t.key}.step_${r+1}`,{host:window.location.hostname})}
                      </li>`)}
                </ol>
              </section>
            `)}
          <section class="mb-0">
            <h3 class="text-sm font-bold text-white mb-1.5">
              ${i===`safari`?`Safari`:e(`webgl_gate.notes`)}
            </h3>
            <ul
              class="pl-5 list-disc text-sm leading-relaxed text-white/85 space-y-1.5"
            >
              ${[1,2].map(t=>c`<li>
                    ${e(`webgl_gate.${i}.note_${t}`)}
                  </li>`)}
            </ul>
          </section>
          ${t?c`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>this.remove()}
                  >
                    ${e(`webgl_gate.continue`)}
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
            ${e(`desktop_webgl_gate.title`)}
          </h2>
          <p class="text-sm leading-relaxed text-white/85 mb-5">
            ${e(`desktop_webgl_gate.intro`)}
          </p>
          <ol
            class="pl-5 list-decimal text-sm leading-relaxed text-white/85 space-y-1.5"
          >
            ${f.map(t=>c`<li>${e(t)}</li>`)}
          </ol>
          ${i()===null?null:c`
                  <button
                    class="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition-colors"
                    @click=${()=>s()}
                  >
                    ${e(`desktop_webgl_gate.quit`)}
                  </button>
                `}
        </div>
      </div>
    `}};o([t()],p.prototype,`status`,void 0),p=o([n(`webgl-gate`)],p);export{p as WebGLGate};