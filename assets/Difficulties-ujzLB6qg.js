import{Io as e,Lo as t,Ro as n,To as r,Uo as i}from"./index-BXkuUgMe.js";var a={Easy:`leaf`,Medium:`shield`,Hard:`sword`,Impossible:`crown`},o=class extends n{constructor(...e){super(...e),this.difficultyKey=``}createRenderRoot(){return this}render(){return i`
      <div
        class="sn-difficulty-icon flex justify-center items-center h-12 mt-1"
        data-difficulty=${this.difficultyKey}
      >
        <of-icon
          name=${a[this.difficultyKey]??`help`}
          size="32"
        ></of-icon>
      </div>
    `}};r([e({type:String})],o.prototype,`difficultyKey`,void 0),o=r([t(`difficulty-display`)],o);