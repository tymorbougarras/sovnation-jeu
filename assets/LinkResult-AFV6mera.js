import{Co as e,Mo as t,Ms as n,Uo as r,qr as i,wn as a}from"./index-BXkuUgMe.js";var o=(e,i=`account_modal.link_google`)=>r`
  <button
    @click=${e}
    class="w-full px-6 py-3 text-[#1f1f1f] bg-white hover:bg-[#f7f8f8] border border-[#dadce0] rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4285F4] transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
  >
    <img
      src=${t(`images/GoogleLogo.svg`)}
      alt=${n(`account_modal.google_alt`)}
      class="w-5 h-5"
    />
    <span class="font-bold tracking-wide">${n(i)}</span>
  </button>
`,s={google:`account_modal.link_google_success`,already_linked:`account_modal.link_google_already_linked`,apple:`account_modal.link_apple_success`,steam:`account_modal.link_steam_success`,account_already_has_steam:`steam_link_modal.reason_account_already_has_steam`,steam_linked_elsewhere:`steam_link_modal.reason_steam_linked_elsewhere`,steam_has_progress:`steam_link_modal.reason_steam_has_progress`,error:`account_modal.link_google_error`,steam_error:`account_modal.link_steam_error`};async function c(){let t=()=>void e(n(`steam_link_modal.reason_steam_has_progress`)),r=await a();if(!r.ok){if(r.reason===`rate_limited`){e(n(`steam_link_modal.reason_rate_limited`,{seconds:r.retryAfterSeconds??0}));return}return t()}let o=r.conflict;if(o===null)return t();if(!o.discardable){e(n(o.block===`paid`?`steam_link_modal.reason_discard_blocked_paid`:`steam_link_modal.reason_discard_blocked`));return}await i(`steam-link-modal`).catch(()=>{});let s=document.querySelector(`steam-link-modal`);if(s===null||typeof s.openForConflict!=`function`)return console.warn(`offerSteamConflictDiscard: steam-link-modal unavailable`),t();await s.openForConflict(o.account)}function l(t){let r=typeof t?.link==`string`?t.link:void 0;if(r===void 0)return;let i=new URLSearchParams(window.location.hash.slice(1));i.delete(`link`);let a=i.toString();if(history.replaceState(null,``,a?`#${a}`:window.location.pathname+window.location.search),!Object.prototype.hasOwnProperty.call(s,r))return;if(r===`steam_has_progress`){c();return}let o=s[r];e(n(o))}export{o as n,l as t};