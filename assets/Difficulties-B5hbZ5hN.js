import{Bo as e,Co as t,Fo as n,No as r,Po as i}from"./index-3kFF5ItG.js";var a={Easy:`leaf`,Medium:`shield`,Hard:`sword`,Impossible:`crown`},o=class extends n{constructor(...e){super(...e),this.difficultyKey=``}createRenderRoot(){return this}render(){return e`
      <div
        class="sn-difficulty-icon flex justify-center items-center h-12 mt-1"
        data-difficulty=${this.difficultyKey}
      >
        <of-icon
          name=${a[this.difficultyKey]??`help`}
          size="32"
        ></of-icon>
      </div>
    `}};t([r({type:String})],o.prototype,`difficultyKey`,void 0),o=t([i(`difficulty-display`)],o);