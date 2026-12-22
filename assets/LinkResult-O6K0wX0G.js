import{Bo as e,Cn as t,Ds as n,Kr as r,ko as i,xo as a}from"./index-3kFF5ItG.js";var o=(t,r=`account_modal.link_google`)=>e`
  <button
    @click=${t}
    class="w-full px-6 py-3 text-[#1f1f1f] bg-white hover:bg-[#f7f8f8] border border-[#dadce0] rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4285F4] transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
  >
    <img
      src=${i(`images/GoogleLogo.svg`)}
      alt=${n(`account_modal.google_alt`)}
      class="w-5 h-5"
    />
    <span class="font-bold tracking-wide">${n(r)}</span>
  </button>
`,s={google:`account_modal.link_google_success`,already_linked:`account_modal.link_google_already_linked`,apple:`account_modal.link_apple_success`,steam:`account_modal.link_steam_success`,account_already_has_steam:`steam_link_modal.reason_account_already_has_steam`,steam_linked_elsewhere:`steam_link_modal.reason_steam_linked_elsewhere`,steam_has_progress:`steam_link_modal.reason_steam_has_progress`,error:`account_modal.link_google_error`,steam_error:`account_modal.link_steam_error`};async function c(){let e=()=>void a(n(`steam_link_modal.reason_steam_has_progress`)),i=await t();if(!i.ok){if(i.reason===`rate_limited`){a(n(`steam_link_modal.reason_rate_limited`,{seconds:i.retryAfterSeconds??0}));return}return e()}let o=i.conflict;if(o===null)return e();if(!o.discardable){a(n(o.block===`paid`?`steam_link_modal.reason_discard_blocked_paid`:`steam_link_modal.reason_discard_blocked`));return}await r(`steam-link-modal`).catch(()=>{});let s=document.querySelector(`steam-link-modal`);if(s===null||typeof s.openForConflict!=`function`)return console.warn(`offerSteamConflictDiscard: steam-link-modal unavailable`),e();await s.openForConflict(o.account)}function l(e){let t=typeof e?.link==`string`?e.link:void 0;if(t===void 0)return;let r=new URLSearchParams(window.location.hash.slice(1));r.delete(`link`);let i=r.toString();if(history.replaceState(null,``,i?`#${i}`:window.location.pathname+window.location.search),!Object.prototype.hasOwnProperty.call(s,t))return;if(t===`steam_has_progress`){c();return}let o=s[t];a(n(o))}export{o as n,l as t};