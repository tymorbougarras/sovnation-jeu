import{Mo as e,No as t,Po as n,Ro as r,ko as i,zo as a}from"./index-Bu1ed0zT.js";var o={k:`#1c1424`,w:`#ffffff`,c:`#f1dca6`,g:`#d7b46a`,G:`#8f6d2e`,r:`#b3214d`,R:`#7d0f2f`,m:`#8b3fd9`,M:`#b57bff`,l:`#7fb069`,L:`#3f7a3a`,s:`#e4dcef`,S:`#8d82a3`,o:`#e36414`,y:`#ffd166`},s={Easy:[`................`,`...........kk...`,`..........kllk..`,`..........klLk..`,`...kk....kkLk...`,`..kllk..kGk.kk..`,`..kllLkkGk.kllk.`,`...kLLkGk..klLk.`,`....kkGk.kkLLk..`,`..kk.kGkkllkk...`,`.kllkkGk.kLk....`,`.kllLGk...k.....`,`..kLLGk.........`,`...kGk..........`,`..kGk...........`,`..kk............`],Medium:[`................`,`..kkkkkkkkkkkk..`,`..kcMMMMMMMMck..`,`..kMmmmmmmmmMk..`,`..kMmmmccmmmMk..`,`..kMmmmccmmmMk..`,`..kMmccccccmMk..`,`..kMmccccccmMk..`,`..kMmmmccmmmMk..`,`...kMmmccmmMk...`,`...kMmmccmmMk...`,`....kMmmmmMk....`,`.....kMmmMk.....`,`......kMMk......`,`.......kk.......`,`................`],Hard:[`................`,`.kk..........kk.`,`.kwk........kwk.`,`..ksk......ksk..`,`...ksk....ksk...`,`....ksk..ksk....`,`.....kskksk.....`,`......kssk......`,`......kSSk......`,`.....kSkkSk.....`,`..krrkk..kkrrk..`,`...kRk....kRk...`,`..kgk......kgk..`,`.kgk........kgk.`,`.kk..........kk.`,`................`],Impossible:[`................`,`..o.....o.....o.`,`.oyo...oyo...oyo`,`.kyk...kyk...kyk`,`.kgk...kgk...kgk`,`.kggk.kgggk.kggk`,`.kgggkgggggkgggk`,`.kgcgggggggggcgk`,`.kgggggrrrgggggk`,`.kggggrwrRrggggk`,`.kgggggRRRgggggk`,`.kcccccccccccccc`,`.kGGGGGGGGGGGGGk`,`.kkkkkkkkkkkkkkk`,`................`,`................`],Unknown:[`................`,`.....kkkkkk.....`,`....kcccccck....`,`...kcckkkkcck...`,`...kkk....kcck..`,`..........kcck..`,`.........kcck...`,`........kcck....`,`.......kcck.....`,`.......kcck.....`,`.......kkkk.....`,`................`,`.......kcck.....`,`.......kcck.....`,`.......kkkk.....`,`................`]};function c(e){let t=[];for(let n=0;n<e.length;n++){let i=e[n];for(let e=0;e<i.length;e++){let a=o[i[e]];a&&t.push(r`<rect x=${e} y=${n} width="1" height="1" fill=${a}></rect>`)}}return a`<svg
    viewBox="0 0 16 16"
    width="100%"
    height="100%"
    shape-rendering="crispEdges"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    ${t}
  </svg>`}var l=class extends n{constructor(...e){super(...e),this.difficultyKey=``}createRenderRoot(){return this}render(){return a`
      <div class="flex justify-center items-center h-12 mt-1 group">
        <div
          class="size-12 transition-transform duration-200 group-hover:-translate-y-[2px]"
        >
          ${c(s[this.difficultyKey]??s.Unknown)}
        </div>
      </div>
    `}};i([e({type:String})],l.prototype,`difficultyKey`,void 0),l=i([t(`difficulty-display`)],l);