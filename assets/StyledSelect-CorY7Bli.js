import{Uo as e}from"./index-BXkuUgMe.js";var t=({options:t,value:n,onChange:r,ariaLabel:i,className:a=``})=>e`
  <div class="relative ${a}">
    <select
      class="w-full appearance-none py-1.5 pl-3 pr-9 border border-white/20 rounded-lg bg-black/40 text-white text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
      aria-label=${i}
      .value=${n}
      @change=${e=>r(e.target.value)}
    >
      ${t.map(t=>e`<option
            value=${t.value}
            ?selected=${t.value===n}
            class="bg-surface text-white"
          >
            ${t.label}
          </option>`)}
    </select>
    <span
      class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/60"
      aria-hidden="true"
    >
      <of-icon name="chevron-down" size="13"></of-icon>
    </span>
  </div>
`;export{t};