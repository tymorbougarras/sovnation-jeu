import{Fo as e,Ho as t,Io as n,Lo as r,wo as i}from"./index-CGh6BlUe.js";var a={Easy:`leaf`,Medium:`shield`,Hard:`sword`,Impossible:`crown`},o=class extends r{constructor(...e){super(...e),this.difficultyKey=``}createRenderRoot(){return this}render(){return t`
      <div
        class="sn-difficulty-icon flex justify-center items-center h-12 mt-1"
        data-difficulty=${this.difficultyKey}
      >
        <of-icon
          name=${a[this.difficultyKey]??`help`}
          size="32"
        ></of-icon>
      </div>
    `}};i([e({type:String})],o.prototype,`difficultyKey`,void 0),o=i([n(`difficulty-display`)],o);